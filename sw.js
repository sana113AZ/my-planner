const F=['./','index.html','manifest.json','icon.png'];
oninstall=e=>e.waitUntil(caches.open('p27-1').then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('p27-1').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
