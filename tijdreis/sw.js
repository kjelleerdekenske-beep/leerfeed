// Tijdreis: app offline, verhalen altijd vers als je online bent. Verhoog VERSIE bij een update van de app.
const VERSIE='tijdreis-v1';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tijdreis-')&&x!==VERSIE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url),same=u.origin===location.origin;
  if(same&&(req.mode==='navigate'||u.pathname.includes('/content/')||u.pathname.endsWith('index.html'))){
    e.respondWith(fetch(req).then(r=>{const c=r.clone();caches.open(VERSIE).then(x=>x.put(req,c));return r}).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(req).then(h=>h||fetch(req).then(r=>{if(r.ok&&(same||u.hostname.endsWith('gstatic.com')||u.hostname.endsWith('googleapis.com'))){const c=r.clone();caches.open(VERSIE).then(x=>x.put(req,c))}return r})))});
