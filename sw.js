const F=['./','index.html','manifest.json','icon.png','nonna.jpg','titolo.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('v6').then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!='v6').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();if(r.ok)caches.open('v6').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
