// Offline cache voor Finance opfrissing. Verhoog VERSIE bij elke update.
const VERSIE='fin-v3';
const BESTANDEN=['./','index.html','core.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon-32.png',"01-tvm.js","02-inv.js","03-bond.js","04-eq.js","05-port.js","06-capm.js","07-wacc.js","08-ratio.js","09-deriv.js","10-emh.js","11-ma.js","12-ro.js","13-fx.js","14-credit.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIE).then(c=>c.addAll(BESTANDEN)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSIE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(VERSIE).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
    return hit||net;}))});
