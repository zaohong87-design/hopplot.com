const STASH="hopplot-shanhe-web-v3-1";
const CORE=["./","./app.js","./assets/noto-font-license.txt","./assets/seal.svg","./assets/shanhe-serif-bold.woff2","./assets/shanhe-serif-regular.woff2","./assets/web-icon-180.png","./assets/web-icon-192.png","./assets/web-icon-512.png","./atlas.js","./catalog.js","./combat.js","./economy-view.js","./economy.css","./economy.js","./encounters.js","./engine.js","./index.html","./install-web.js","./landscapes.js","./lexicon.js","./manifest.webmanifest","./navigation.js","./pool-art.js","./scene-expansion.js","./style.css","./unit-art.js","./word-shape.js","./word-workshop.js","./words.css","./world-catalog.js","./world-stories-extra.js"];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    await (await caches.open(STASH)).addAll(CORE);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('hopplot-shanhe-web-') && key!==STASH) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req=event.request, u=new URL(req.url), scope=new URL(self.registration.scope);
  if(req.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)) return;
  if (req.mode === 'navigate') {
    event.respondWith((async()=> (await (await caches.open(STASH)).match('./index.html')) || await fetch(req))());
    return;
  }
  event.respondWith((async()=> (await (await caches.open(STASH)).match(req)) || await fetch(req))());
});
