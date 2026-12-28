const C="calendario2-v2",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("calendario2-")&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request))));
self.addEventListener("notificationclick",e=>e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(registration.scope));return c?c.focus():clients.openWindow("./")})));
