const V='cando-v2.5.0',SHELL=['./','./index.html','./manifest.json','./sync.js','./fonts/Vazirmatn.woff2','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const put=(k,x)=>{if(x&&(x.ok||x.type==='opaque')){const c=x.clone();caches.open(V).then(h=>h.put(k,c))}return x};
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // app code: network first so updates show up right away; cache only when offline
  if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-store'}).then(x=>put('./index.html',x)).catch(()=>caches.match('./index.html')));return}
  if(u.origin===location.origin){e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>put(r,x)).catch(()=>caches.match(r)));return}
  // fonts: cache first
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>put(r,x))))}
});
