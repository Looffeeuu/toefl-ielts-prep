/* 离线使用与添加到主屏幕：注册 sw.js，设置页显示离线状态和添加方法，有新版本时提醒刷新 */
(function(){
const { $ } = App, UA = navigator.userAgent;
const iOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints>1);
App.standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone===true;
App.iOS = iOS;
// 本地调试时不启用（否则改了文件看不到），需要测试离线时在网址后加 ?sw=1
const supported = "serviceWorker" in navigator && (location.protocol==="https:" || /[?&]sw=1/.test(location.search));
let state = supported ? "preparing" : "unsupported", prompt = null;

function render(){
  const el = $("#offlinePanel"); if(!el) return;
  const st = { ready:["ok","已可离线使用：没有网络也能打开、背单词和做题。"], preparing:["no","正在保存离线文件（约 1.7 MB），请保持联网，稍等片刻。"],
    failed:["no","离线文件没有保存成功，下次联网打开时会自动重试。"], unsupported:["no","当前浏览器不支持离线使用，请换用 Safari、Chrome 或 Edge 打开。"] }[state];
  const how = App.standalone ? '<p class="note" style="margin:0">你正在使用主屏幕上的版本。</p>'
    : App.inApp ? `<p class="note" style="margin:0">你正在${App.inApp}里打开，不能添加到主屏幕。请先点右上角的「…」，选择在浏览器中打开。</p>`
    : prompt ? '<div class="row"><button class="btn" id="installBtn">添加到主屏幕</button></div>'
    : iOS ? '<p class="note" style="margin:0"><b>添加方法：</b>用 Safari 打开本站，点「分享」按钮，选择「添加到主屏幕」。</p>'
    : '<p class="note" style="margin:0"><b>添加方法：</b>手机上用 Chrome 或 Edge 打开本站，点浏览器菜单，选择「添加到主屏幕」或「安装应用」；电脑上点地址栏右侧的安装图标。</p>';
  // iPhone 主屏幕版和 Safari 的本地存储是分开的
  const ios = iOS ? `<p class="note" style="margin:0"><b>注意：</b>iPhone 和 iPad 上，主屏幕版和 Safari 的学习记录是分开保存的。${App.standalone ? "之前在 Safari 里背过的话，在 Safari 中导出备份，再到这里的「学习数据」导入。" : "已经有学习记录的话，先在下面「学习数据」导出备份，添加后打开主屏幕版，再导入一次。以后固定用主屏幕版就行。"}</p>` : "";
  el.innerHTML = `<h3>离线使用 · 添加到主屏幕</h3>
    <div class="status-list"><div><span class="dot ${st[0]}"></span><span>${st[1]}</span></div></div>
    ${how}${ios}
    <p class="note" style="margin:0">AI 讲解和语音识别需要联网。离线时能不能朗读，取决于手机自带的声音。</p>`;
}
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); prompt = e; render() });
window.addEventListener("appinstalled", () => { prompt = null; render() });
document.addEventListener("click", async e => {
  if(e.target.closest("#installBtn") && prompt){ const p = prompt; prompt = null; p.prompt(); await p.userChoice; render() }
  if(e.target.closest("[data-update]")) location.reload();
});

function updated(){ App.updateReady = true; if(App.renderNotices) App.renderNotices() }
if(supported) navigator.serviceWorker.addEventListener("message", e => { if(e.data && e.data.type==="updated") updated() });
// 更新可能在页面准备好之前就下载完，通知会错过：对比本页用的文件和缓存里最新的 index.html
async function checkCached(){
  try{
    const r = await caches.match(new URL("./", location.href).href); if(!r) return;
    const html = await r.text(), mine = [...document.querySelectorAll('script[src*="?v="],link[href*="?v="]')].map(x => x.getAttribute("src") || x.getAttribute("href"));
    if(mine.some(u => /^(js|assets)\//.test(u) && !html.includes(u))) updated();
  }catch(e){}
}

function start(){
  render();
  // 从主屏幕打开时，请求浏览器不要在空间不足时清掉学习记录
  if(App.standalone && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if(!supported) return;
  const sw = navigator.serviceWorker;
  checkCached();
  sw.register("sw.js").then(reg => {
    const w = reg.installing; if(!w || reg.active){ state = "ready"; render(); return }
    w.addEventListener("statechange", () => { if(w.state==="activated") state = "ready"; else if(w.state==="redundant") state = "failed"; render() });
  }).catch(() => { state = "failed"; render() });
  // 主屏幕版可能好几天不关：切回来时隔一小时以上就检查一次更新
  let last = Date.now();
  document.addEventListener("visibilitychange", () => {
    if(document.visibilityState==="visible" && Date.now()-last>36e5 && sw.controller){ last = Date.now(); sw.controller.postMessage("check") }
  });
}
// 等页面和各模块都加载完再保存离线文件，不抢网速
App.onStart = App.onStart || [];
App.onStart.push(() => { render(); App.whenLoaded.then(start) });
})();
