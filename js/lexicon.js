/* 词库读取：把 tools/build_lexicon.js 生成的两个文件还原成词条对象。
   lex-core.js   基础（单词、词性、释义、同义替换、词表划分、不规则变形），加载完就能打开页面
   lex-detail.js 详情（音标、例句、搭配、记忆线索、义项例句、来源），在后台接着加载
   构建脚本用同一份代码读回来逐词比对，格式改动只改这里和 build_lexicon.js。 */
(function(){
const lines = s => s ? s.split("\n") : [];
const list = (s, sep) => s ? s.split(sep) : [];

// 来源网址缩写：前缀代码 + 词条名；词条名和单词相同时省略
const URLS = App.LEX_URLS = {
  C:"https://dictionary.cambridge.org/dictionary/english/",
  P:"https://dictionary.cambridge.org/pronunciation/english/",
  O:"https://www.oxfordlearnersdictionaries.com/definition/english/",
  L:"https://www.collinsdictionary.com/dictionary/english/"
};
const urls = (s, w) => list(s, "|").map(x => x[0]==="=" ? x.slice(1) : URLS[x[0]] + (x.slice(1) || w));

// 释义按「；」和词性分段，义项标签和某一段相同时只存编号
App.lexParts = cn => cn.split(/；|　/).map(s => s.trim());

App.readLexicon = data => {
  const [words, groups] = data;
  const WORDS = lines(words).map(line => {
    const [w, pos, cn, syn, flag, irr] = line.split("\t");
    const o = { w, ph:"", pos, cn, syn:list(syn, "|"), ex:"", exs:[], basic:flag ? flag.replace("r","") : "" };
    if(flag && flag.includes("r")) o.rich = true;
    if(irr){ const [past, pp, note] = irr.split("|"); o.irr = { past, pp, note } }
    return o;
  });
  const BY = {}, TOPIC = {}, exams = { toefl:new Set(), ielts:new Set() };
  WORDS.forEach(o => { BY[o.w] = o });
  const GROUPS = groups.map(g => Object.assign({}, g, { lists:g.lists.map(l => {
    // 连续的一段存 [起点, 个数]；否则存相邻编号之差
    let at = 0;
    const ws = l.run ? WORDS.slice(l.run[0], l.run[0]+l.run[1]) : l.ids.map(d => WORDS[at += d]);
    const L = { id:l.id, name:l.name, en:l.en, words:ws, group:g.id };
    ws.forEach(o => {
      exams[g.exam].add(o);
      if(!o.g) o.g = g.id;
      if(!o.t) o.t = L.id;
      if(g.exam==="ielts" && !o.ti) o.ti = L.id;
    });
    return TOPIC[L.id] = L;
  }) }));
  return { WORDS, BY, TOPIC, GROUPS, TOEFL_WORDS:[...exams.toefl], IELTS_WORDS:[...exams.ielts] };
};

const LAB = /^(n|vt|vi|v|adj|adv|prep|conj|pron|int)\.\s+/;
const readings = (s, pos) => list(s, "|").map(r => { const [label, uk, us] = r.split("¦"); return { label:label || pos, uk, us:us===undefined ? uk : us } });
// 把详情补到词条上；返回词库里没有收录、但核对过音标的词（自定义词表会用到）
App.readLexiconDetail = (data, WORDS) => {
  const [detail, extra] = data;
  lines(detail).forEach((line, i) => {
    const o = WORDS[i], [ph, exs, memo, phrases, senses, src, pron, psrc] = line.split("\t");
    o.ph = ph;
    o.exs = list(exs, "|").map(s => { const m = s.match(LAB); return m ? { pos:m[1]+".", text:s.slice(m[0].length) } : { pos:"", text:s } });
    o.ex = o.exs.length ? o.exs[0].text : "";
    if(memo){ const [split, note, rel] = memo.split("|"); o.memo = { split, note, rel:list(rel, ", ") } }
    if(phrases) o.phrases = phrases.split("|").map(p => p.split("="));
    if(senses){
      const parts = App.lexParts(o.cn);
      o.senses = senses.split("|").map(s => { const [label, text] = s.split("¦"); return [/^\d+$/.test(label) ? parts[+label] : label, text] });
    }
    if(src) o.src = urls(src, o.w);
    if(pron) o.pronunciationReview = { sources:urls(psrc || src, o.w), readings:readings(pron, o.pos) };
  });
  const more = {};
  lines(extra).forEach(line => { const [w, pron, src] = line.split("\t"); more[w] = { sources:urls(src, w), readings:readings(pron, "") } });
  return more;
};
})();
