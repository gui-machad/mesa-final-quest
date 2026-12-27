/* Mesa Final Quest: guarda o app inteiro no aparelho. VERSAO é trocada pelo build. */
const PREFIX="mesa-final-quest-",CACHE=PREFIX+"6d47c8cd874c";
const FILES=["fonts/OFL-Bricolage.txt", "fonts/OFL-IBM-Plex.txt", "fonts/display.woff2", "fonts/fonts.css", "fonts/mono-500.woff2", "fonts/mono-600.woff2", "fonts/sans-400.woff2", "fonts/sans-500.woff2", "fonts/sans-600.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==="navigate"?"index.html":e.request;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(key,{ignoreSearch:true});if(hit)return hit;
    const r=await fetch(e.request);if(r.ok)c.put(key,r.clone());return r;
  }));
});
