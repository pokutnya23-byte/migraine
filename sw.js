const C='md-v1',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r,{ignoreSearch:true}),n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x});if(h){n.catch(()=>{});return h}return n}))});
