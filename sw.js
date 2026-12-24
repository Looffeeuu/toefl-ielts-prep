/* 离线使用：打开时直接用本机保存的版本，同时在后台检查更新。
   新版本的文件全部下载成功后才换上，不会新旧混用；换上后通知页面，下次打开或刷新时生效。
   文件清单从 index.html 里读（所有带 ?v= 的 js、css），这里不用维护。
   文件按「网址 + 版本号」保存，所以改了文件必须更新版本号：运行 node tools/stamp_versions.js。 */
const CACHE = "toefl-ielts-prep-v1", FONTS = "toefl-ielts-prep-fonts";
const PAGE = new URL("./", self.registration.scope).href;
const ON_DEMAND = /dict-lookup/;   // 只在导入词表时用到，用过一次才保存

const assetsOf = html => [...new Set([...html.matchAll(/["']((?:js|assets)\/[^"'?\s]+\.(?:js|css)\?v=[^"']+)["']/g)].map(m => new URL(m[1], PAGE).href))];
// 公共 Wi-Fi 的登录页等会对任何网址返回网页，内容类型不对的不保存
const usable = r => r && r.ok && /javascript|css/.test(r.headers.get("content-type") || "");

let running = null;
const update = () => running || (running = doUpdate().finally(() => { running = null }));
async function doUpdate(){
  const cache = await caches.open(CACHE);
  const res = await fetch(PAGE, { cache:"no-cache" });
  if(!res.ok) throw new Error("index " + res.status);
  const html = await res.clone().text(), files = assetsOf(html);
  if(!html.includes("App.start()") || !files.length) throw new Error("not our page");
  const old = await cache.match(PAGE), oldHtml = old ? await old.text() : "";
  if(oldHtml===html) return false;
  await Promise.all(files.filter(u => !ON_DEMAND.test(u)).map(async u => {
    if(await cache.match(u)) return;
    const r = await fetch(u);
    if(!usable(r)) throw new Error("asset " + u);
    await cache.put(u, r);
  }));
  await cache.put(PAGE, res);
  // 上一个版本的文件留着，正开着旧页面的标签可能还要用；更早的删掉
  const keep = new Set([PAGE, ...files, ...assetsOf(oldHtml)]);
  await Promise.all((await cache.keys()).filter(q => !keep.has(q.url)).map(q => cache.delete(q)));
  if(oldHtml) (await self.clients.matchAll({ type:"window" })).forEach(c => c.postMessage({ type:"updated" }));
  return true;
}

self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(update()) });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("message", e => { if(e.data==="check") e.waitUntil(update().catch(() => {})) });

self.addEventListener("fetch", e => {
  const q = e.request, u = new URL(q.url);
  if(q.method!=="GET") return;
  if(u.host==="fonts.googleapis.com" || u.host==="fonts.gstatic.com"){ e.respondWith(font(q)); return }
  if(u.origin!==location.origin || !u.href.startsWith(PAGE)) return;
  if(q.mode==="navigate"){
    const path = u.origin + u.pathname;
    if(path!==PAGE && path!==PAGE + "index.html") return;
    e.respondWith(caches.open(CACHE).then(c => c.match(PAGE)).then(r => r || fetch(q)));
    e.waitUntil(update().catch(() => {}));
    return;
  }
  if(u.searchParams.has("v") && /\.(js|css)$/.test(u.pathname)) e.respondWith(asset(q));
});
async function asset(q){
  const cache = await caches.open(CACHE), hit = await cache.match(q.url);
  if(hit) return hit;
  const r = await fetch(q);
  if(usable(r)) await cache.put(q.url, r.clone());
  return r;
}
async function font(q){
  const cache = await caches.open(FONTS), hit = await cache.match(q);
  if(hit) return hit;
  const r = await fetch(q);
  if(r.ok || r.type==="opaque") await cache.put(q, r.clone());
  return r;
}
