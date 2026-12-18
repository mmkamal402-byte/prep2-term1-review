const C="s2t1-v11";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./img/ph_a.jpg","./img/ph_b.jpg","./img/ph_c.jpg","./img/ph_d.jpg","./img/ph_e.jpg","./img/ph_f.jpg","./img/ph_g.jpg","./img/ph_h.jpg","./img/ph_i.jpg","./img/ph_j.jpg","./img/ph_k.jpg"])));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
