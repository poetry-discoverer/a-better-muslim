const C="abm-v61";const A=["./","index.html","style.css","app.js","sfx.js","data.js","mh.js","games.js","manifest.json","fonts/scheherazade-400-arabic.woff2","fonts/scheherazade-400-latin.woff2","fonts/scheherazade-700-arabic.woff2","fonts/scheherazade-700-latin.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
