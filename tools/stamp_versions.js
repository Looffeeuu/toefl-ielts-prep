// node tools/stamp_versions.js          按文件内容更新 index.html 里所有 js、css 的版本号
// node tools/stamp_versions.js --check  只检查
// 离线缓存按「网址 + 版本号」保存文件：改了 js 或 css 却没更新版本号，用户会一直用旧文件。每次改完都要运行。
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
module.exports = html => html.replace(/((?:js|assets)\/[^"'?\s]+\.(?:js|css))\?v=[^"']*/g, (_, f) =>
  `${f}?v=${crypto.createHash('sha1').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0,10)}`);
if(require.main===module){
  const p = path.join(root, 'index.html'), html = fs.readFileSync(p, 'utf8'), next = module.exports(html);
  if(process.argv.includes('--check')){ if(html!==next){ console.error('index.html 里的版本号不是最新的，请运行 node tools/stamp_versions.js'); process.exit(1) } console.log('版本号都是最新的') }
  else { fs.writeFileSync(p, next); console.log(html===next ? '没有变化' : '已更新版本号') }
}
