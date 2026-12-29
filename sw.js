const C='bloom-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','bloom.png','manifest.json','icone-192.png']))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request)))});
