/* 词库合并：把 js/words-*.js、js/lexicon-review-*.js 等源文件合成最终词条。
   只在 tools/ 的构建和检查脚本里运行；网页用的是合并好的 js/lex-core.js 和 js/lex-detail.js。
   脚本会截取到 BASE_N 这一行，在后面接上自己的导出语句。 */
(function(){
/* ---------- 词表 ---------- */
// 分组 → 词表 → 单词。核心精编按话题；扩展词库按词频分层，每 200 词一组
const WORDS = [], BY = {}, TOPIC = {}, GROUPS = [];
const splitSyn = s => s ? s.split(",").map(x => x.trim()).filter(Boolean) : [];
const PHON = window.CORE_PHON || {};
const core = { id:"core", name:"核心精编", note:"按话题分组，每个词都有例句和同义替换", lists:[] };
window.TOPICS.forEach(t => {
  const L = { id:t.id, name:t.name, en:t.en, words:[], group:"core" };
  t.raw.trim().split(/\r?\n/).forEach(line => {
    const [w,pos,cn,syn,ex] = line.split("|").map(s => (s||"").trim());
    if(!w || BY[w]) return;
    const o = { w, ph:PHON[w]||"", pos, cn, syn:splitSyn(syn), ex, t:L.id, g:"core", basic:"" };
    WORDS.push(o); BY[w] = o; L.words.push(o);
  });
  core.lists.push(L); TOPIC[L.id] = L;
});
GROUPS.push(core);

const RICH = {};
// 精编补充分多批（RICH_WORDS、RICH_WORDS_2…），全部合并
Object.keys(window).filter(k => /^RICH_WORDS(_\d+)?$/.test(k)).map(k => window[k]).join("\n").trim().split(/\r?\n/).forEach(line => {
  const [w,pos,cn,syn,ex] = line.split("|").map(s => (s||"").trim());
  if(w) RICH[w.toLowerCase()] = { pos, cn, syn:splitSyn(syn), ex };
});
const TIERS = [["f1","高频","词频前 5000"],["f2","次高频","词频 5000–10000"],["f3","中频","词频 10000–20000"],["f4","低频","词频 20000 以后"]];
const CHUNK = 200, tierWords = { f1:[], f2:[], f3:[], f4:[] };
(window.EXT_WORDS || "").split("\n").forEach(line => {
  let [w,ph,pos,cn,tier,flag] = line.split("\t");
  if(!w || !tierWords[tier]) return;
  const r = RICH[w.toLowerCase()];
  if(r) w = w.toLowerCase();
  if(BY[w]) return;
  const o = r ? { w, ph, pos:r.pos, cn:r.cn, syn:r.syn, ex:r.ex, rich:true } : { w, ph, pos, cn, syn:[], ex:"" };
  o.basic = flag || ""; o.g = tier;
  BY[w] = o; tierWords[tier].push(o);
});
TIERS.forEach(([id,name,note]) => {
  const ws = tierWords[id], g = { id, name, note:`${note}，共 ${ws.length} 词`, lists:[] };
  for(let i=0;i<ws.length;i+=CHUNK){
    const k = i/CHUNK + 1;
    const L = { id:`${id}-${k}`, name:`${name} ${k}`, en:`第 ${i+1}–${Math.min(i+CHUNK, ws.length)} 词`, words:ws.slice(i, i+CHUNK), group:id };
    L.words.forEach(o => { o.t = L.id; WORDS.push(o) });
    g.lists.push(L); TOPIC[L.id] = L;
  }
  GROUPS.push(g);
});
// 例句：一个词可以有多个例句，每句以词性开头（如 "vt. ..."），用 ## 分隔；o.ex 保留第一句给测验用
const EX_LAB = /^(n|vt|vi|v|adj|adv|prep|conj|pron|int)\.\s+/;
function setExamples(o, raw){
  o.exs = (raw || "").split(" ## ").map(s => s.trim()).filter(Boolean).map(s => {
    const m = s.match(EX_LAB);
    return m ? { pos:m[1] + ".", text:s.slice(m[0].length) } : { pos:"", text:s };
  });
  o.ex = o.exs.length ? o.exs[0].text : "";
}
WORDS.forEach(o => setExamples(o, o.ex));
// 多词性补充：覆盖词性、释义和例句（每个词性一个例句）
Object.keys(window).filter(k => /^POS_WORDS_\d+$/.test(k)).map(k => window[k]).join("\n").trim().split(/\r?\n/).forEach(line => {
  const [w,pos,cn,exs] = line.split("|").map(s => (s||"").trim());
  const o = BY[w] || BY[(w||"").toLowerCase()];
  if(!o || !exs) return;
  o.pos = pos; o.cn = cn; setExamples(o, exs);
});
GROUPS.forEach(g => g.exam = "toefl");
const TOEFL_WORDS = WORDS.slice();

/* ---------- 雅思词库 ---------- */
// 和托福词库重复的词直接共用同一个对象：例句、同义替换和背词进度都通用
const ITIERS = [["i1","雅思高频","词频前 5000"],["i2","雅思次高频","词频 5000–10000"],["i3","雅思中频","词频 10000–20000"],["i4","雅思低频","词频 20000 以后"]];
const iTier = { i1:[], i2:[], i3:[], i4:[] }, IELTS_SET = new Set();
(window.IELTS_WORDS || "").split("\n").forEach(line => {
  const [w,ph,pos,cn,tier,flag] = line.split("\t");
  if(!w || !iTier[tier]) return;
  let o = BY[w] || BY[w.toLowerCase()];
  if(o && IELTS_SET.has(o)) return;
  if(!o){ o = { w, ph, pos, cn, syn:[], ex:"", exs:[], basic:flag||"", g:tier }; BY[w] = o; WORDS.push(o) }
  IELTS_SET.add(o); iTier[tier].push(o);
});
ITIERS.forEach(([id,name,note]) => {
  const ws = iTier[id], g = { id, name, note:`${note}，共 ${ws.length} 词`, lists:[], exam:"ielts" };
  for(let i=0;i<ws.length;i+=CHUNK){
    const k = i/CHUNK + 1;
    const L = { id:`${id}-${k}`, name:`${name} ${k}`, en:`第 ${i+1}–${Math.min(i+CHUNK, ws.length)} 词`, words:ws.slice(i, i+CHUNK), group:id };
    L.words.forEach(o => { if(!o.ti) o.ti = L.id; if(!o.t) o.t = L.id });
    g.lists.push(L); TOPIC[L.id] = L;
  }
  GROUPS.push(g);
});
const IELTS_WORDS = [...IELTS_SET];
// 补充例句（EX_WORDS_1、EX_WORDS_2…）：每行「单词 | 例句」，多词性时例句以词性开头、用 ## 分隔。只补原来没有例句的词，不改释义
Object.keys(window).filter(k => /^EX_WORDS_\d+$/.test(k)).map(k => window[k]).join("\n").trim().split(/\r?\n/).forEach(line => {
  const i = line.indexOf("|"); if(i<0) return;
  const w = line.slice(0,i).trim(), o = BY[w] || BY[w.toLowerCase()];
  if(o && !(o.exs && o.exs.length)) setExamples(o, line.slice(i+1).trim());
});
// 记忆线索（MEMO_WORDS_1、MEMO_WORDS_2…）：人工编写，只给词根真正能帮助理解的词。
// 每行：单词 | 拆分（用 · 分隔，可以留空）| 线索（各部分的意思 → 串起来 → 词义）| 同根词（逗号分隔，「单词 释义」）
Object.keys(window).filter(k => /^MEMO_WORDS_\d+$/.test(k)).map(k => window[k]).join("\n").trim().split(/\r?\n/).forEach(line => {
  const [w, split, note, rel] = line.split("|").map(x => (x||"").trim());
  const o = BY[w] || BY[(w||"").toLowerCase()];
  if(o && note) o.memo = { split, note, rel:rel ? rel.split(/\s*,\s*/).filter(Boolean) : [] };
});
// 不规则动词（IRREGULAR_VERBS）：每行「原形 | 过去式 | 过去分词 | 说明」，只挂到词库里有的词上
(window.IRREGULAR_VERBS || "").trim().split(/\r?\n/).forEach(line => {
  const [w, past, pp, note] = line.split("|").map(x => (x||"").trim());
  const o = BY[w];
  if(o && past && pp) o.irr = { past, pp, note };
});
// 常用搭配（PHRASE_WORDS_1…）：每行「单词 | 短语=释义; 短语=释义」
Object.keys(window).filter(k => /^PHRASE_WORDS_\d+$/.test(k)).map(k => window[k]).join("\n").trim().split(/\r?\n/).forEach(line => {
  const i = line.indexOf("|"); if(i < 0) return;
  const o = BY[line.slice(0, i).trim()]; if(!o) return;
  o.phrases = line.slice(i+1).split(/;\s+/).map(x => x.split("=").map(s => s.trim())).filter(x => x[0] && x[1]);
});
// 一词多义的例句（SENSE_WORDS_1…）：每行「单词 | 义项=例句 ## 义项=例句」，同一词性下意思差别大的才写
Object.keys(window).filter(k => /^SENSE_WORDS_\d+$/.test(k)).map(k => window[k]).join("\n").trim().split(/\r?\n/).forEach(line => {
  const i = line.indexOf("|"); if(i < 0) return;
  const o = BY[line.slice(0, i).trim()]; if(!o) return;
  o.senses = line.slice(i+1).split(" ## ").map(x => { const j = x.indexOf("="); return [x.slice(0, j).trim(), x.slice(j+1).trim()] }).filter(x => x[0] && x[1]);
});
// 经词典核对的修订最后应用，防止早先的精编数据再次覆盖。
(window.DEFINITION_REVIEWS || []).forEach(r => {
  const o = BY[r.w]; if(!o) return;
  o.pos = r.pos; o.cn = r.cn; o.definitionReview = r;
  if(r.senses) o.senses = r.senses;
});
const PRON_REVIEWS = Object.fromEntries((window.PRONUNCIATION_REVIEWS || []).map(r => [r.w, r]));
Object.values(PRON_REVIEWS).forEach(r => {
  const o = BY[r.w]; if(!o) return;
  o.pronunciationReview = r;
});
const BASE_N = WORDS.length;
})();
