

const C='addah*2*;self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json','./FB_IMG_17981820779299654.jpg'])))}) ;self.addEventListener('activate',e=>e.waitUntil(clients.claim()));self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{let x=n.clone();caches.open(C).then(c=>c.put(e.request,x));return n}).catch(()=>caches.match('./index.html'))))})
