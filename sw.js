// Offline support. Network first, so new lessons and fixes show up at once;
// the cached copy is used only when there is no connection.
const CACHE="grammatik-v27";
const SHELL=["./","./index.html","./style.css","./app.js","./manifest.webmanifest","./lessons/adjektivendungen.js","./lessons/praeteritum.js","./lessons/komparativ.js","./lessons/relativsatz.js","./lessons/konnektoren.js","./lessons/possessiv.js","./lessons/wofragen.js","./lessons/verbpraep.js","./lessons/passiv.js","./lessons/dativakk.js","./lessons/genitiv.js","./lessons/tr/adjektivendungen.js","./lessons/tr/praeteritum.js","./lessons/tr/komparativ.js","./lessons/tr/relativsatz.js","./lessons/tr/konnektoren.js","./lessons/tr/possessiv.js","./lessons/tr/wofragen.js","./lessons/tr/verbpraep.js","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  e.respondWith(fetch(r).then(res=>{
    if(res&&(res.ok||res.type==="opaque")){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true}).then(hit=>hit||caches.match("./index.html"))));
});
