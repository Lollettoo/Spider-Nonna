const F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('v2').then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();if(r.ok)caches.open('v2').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
