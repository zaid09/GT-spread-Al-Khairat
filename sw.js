// يحفظ البرنامج على الجهاز ليفتح بدون إنترنت، ويحدّث نفسه عند توفر الإنترنت
const C='gt-bba6ec20a9',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='fonts').map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.host))return e.respondWith(caches.open('fonts').then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);c.put(e.request,r.clone());return r}));
 if(u.origin!==location.origin)return;
 const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(caches.match(key).then(h=>{const n=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(key,k))}return r});if(h){n.catch(()=>{});return h}return n}))});
