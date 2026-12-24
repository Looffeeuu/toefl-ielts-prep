// node tools/build_lexicon.js          合并词库源文件，生成 js/lex-core.js、js/lex-detail.js，并更新 index.html 里的版本号
// node tools/build_lexicon.js --check  只检查生成的文件是不是最新的
// 生成后用网页的读取代码（js/lexicon.js）读回来，和合并结果逐词比对，不一致就报错。
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), assert = require('assert/strict');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');

const ctx = { window:{}, App:{} }; vm.createContext(ctx);
const files = [...read('tools/lexicon/sources.html').matchAll(/src="js\/([^"?]+)"/g)].map(m => m[1]).filter(f => f!=='pronunciation.js');
for(const f of files) vm.runInContext(read('js/'+f), ctx, { filename:f });
const merge = read('tools/lexicon/merge.js');
vm.runInContext(merge.slice(0, merge.indexOf('const BASE_N = WORDS.length;')) + 'globalThis.R = { WORDS, BY, GROUPS, TOEFL_WORDS, IELTS_WORDS, PRON_REVIEWS };})();', ctx);
// 从 vm 里取出来的对象转成普通对象，方便比对
const { WORDS, BY, GROUPS, TOEFL_WORDS, IELTS_WORDS, PRON_REVIEWS } = ctx.R;
vm.runInContext(read('js/lexicon.js'), ctx);
const App = ctx.App;

const SEP = /[\t\n|¦]/;
const safe = (s, w) => { assert(!SEP.test(s), `${w}：内容里有分隔符：${s}`); return s };
const at = new Map(WORDS.map((o,i) => [o,i]));
const url = (u, w) => {
  for(const [k,p] of Object.entries(App.LEX_URLS)) if(u.startsWith(p)){ const r = u.slice(p.length); return k + (r===w ? '' : r) }
  return '=' + u;
};
const urls = (r, w) => (r.sources || [r.source]).map(u => safe(url(u, w), w)).join('|');
const pron = (r, pos) => r.readings.map(p => [p.label===pos ? '' : p.label, p.uk, ...(p.us===p.uk ? [] : [p.us])].map(s => safe(s, r.w)).join('¦')).join('|');

const core = WORDS.map(o => [o.w, o.pos, o.cn, o.syn.map(s => safe(s, o.w)).join('|'), (o.basic || '') + (o.rich ? 'r' : ''),
  o.irr ? [o.irr.past, o.irr.pp, o.irr.note].map(s => safe(s, o.w)).join('|') : ''].join('\t').replace(/\t+$/, '')).join('\n');
const groups = GROUPS.map(g => ({ id:g.id, name:g.name, note:g.note, exam:g.exam, lists:g.lists.map(l => {
  const ids = [...l.words].map(o => at.get(o)), run = ids.every((n,i) => n===ids[0]+i);
  return Object.assign({ id:l.id, name:l.name, en:l.en }, run ? { run:[ids[0], ids.length] } : { ids:ids.map((n,i) => i ? n-ids[i-1] : n) });
}) }));
const detail = WORDS.map(o => {
  const parts = App.lexParts(o.cn), pr = o.pronunciationReview, dr = o.definitionReview;
  const src = dr ? urls(dr, o.w) : '', psrc = pr ? urls(pr, o.w) : '';
  return [
    pr ? '' : o.ph,   // 核对过音标的词不再显示原词库音标
    o.exs.map(e => safe((e.pos ? e.pos + ' ' : '') + e.text, o.w)).join('|'),
    o.memo ? [o.memo.split, o.memo.note, o.memo.rel.join(', ')].map(s => safe(s, o.w)).join('|') : '',
    (o.phrases || []).map(p => safe(p.slice(0,2).join('='), o.w)).join('|'),
    (o.senses || []).map(([l,t]) => { const i = parts.indexOf(l); return (i<0 ? safe(l, o.w) : i) + '¦' + safe(t, o.w) }).join('|'),
    src, pr ? pron(pr, o.pos) : '', psrc===src ? '' : psrc
  ].join('\t').replace(/\t+$/, '');
}).join('\n');
const extra = Object.values(PRON_REVIEWS).filter(r => !BY[r.w]).map(r => [r.w, pron(r, ''), urls(r, r.w)].join('\t')).join('\n');

const NOTE = '/* 自动生成，不要手改：node tools/build_lexicon.js。部分词条来自 ECDICT（MIT 许可），见 THIRD_PARTY_NOTICES.md */\n';
const out = {
  'js/lex-core.js': NOTE + 'window.LEX_CORE = ' + JSON.stringify([core, groups]) + ';\n',
  'js/lex-detail.js': NOTE + 'window.LEX_DETAIL = ' + JSON.stringify([detail, extra]) + ';\n'
};

/* 读回来逐词比对 */
for(const s of Object.values(out)) vm.runInContext(s, ctx);
const N = App.readLexicon(ctx.window.LEX_CORE), more = App.readLexiconDetail(ctx.window.LEX_DETAIL, N.WORDS);
const plain = x => JSON.parse(JSON.stringify(x));
const reading = r => r && { sources:r.sources || [r.source], readings:r.readings.map(p => ({ label:p.label, uk:p.uk, us:p.us })) };
const view = o => plain({ w:o.w, ph:o.pronunciationReview ? '' : o.ph || '', pos:o.pos, cn:o.cn, syn:o.syn, ex:o.ex || '', exs:o.exs, basic:o.basic || '', rich:!!o.rich, g:o.g, t:o.t, ti:o.ti || '',
  irr:o.irr, memo:o.memo, phrases:(o.phrases || []).map(p => p.slice(0,2)), senses:o.senses || [], src:o.src || (o.definitionReview ? o.definitionReview.sources || [o.definitionReview.source] : []), pron:reading(o.pronunciationReview) });
assert.equal(N.WORDS.length, WORDS.length);
WORDS.forEach((o,i) => assert.deepEqual(view(N.WORDS[i]), view(o), o.w));
const names = a => [...a].map(o => o.w);
assert.deepEqual(names(N.TOEFL_WORDS), names(TOEFL_WORDS)); assert.deepEqual(names(N.IELTS_WORDS), names(IELTS_WORDS));
const shape = gs => plain([...gs].map(g => [g.id, g.name, g.note, g.exam, [...g.lists].map(l => [l.id, l.name, l.en, l.group, names(l.words)])]));
assert.deepEqual(shape(N.GROUPS), shape(GROUPS));
Object.values(PRON_REVIEWS).filter(r => !BY[r.w]).forEach(r => assert.deepEqual(plain(reading(more[r.w])), plain(reading(r))));

let html = read('index.html');
for(const [f,s] of Object.entries(out)){
  const v = crypto.createHash('sha1').update(s).digest('hex').slice(0,10), re = new RegExp(f.replace(/[.]/g,'\\.') + '\\?v=[^"]*');
  assert(re.test(html), `index.html 里没有引用 ${f}`);
  html = html.replace(re, `${f}?v=${v}`);
}
if(process.argv.includes('--check')){
  for(const [f,s] of Object.entries(out)) assert(fs.existsSync(path.join(root,f)) && read(f)===s, `${f} 不是最新的，请运行 node tools/build_lexicon.js`);
  assert.equal(read('index.html'), html, 'index.html 里的词库版本号不是最新的，请运行 node tools/build_lexicon.js');
}else{
  for(const [f,s] of Object.entries(out)) fs.writeFileSync(path.join(root,f), s);
  fs.writeFileSync(path.join(root,'index.html'), html);
}
const gz = s => Math.round(require('zlib').gzipSync(s).length/1024);
console.log(`${WORDS.length} 词，逐词比对一致；压缩后基础 ${gz(out['js/lex-core.js'])} KB，详情 ${gz(out['js/lex-detail.js'])} KB`);
