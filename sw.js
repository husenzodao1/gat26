const V='gat-dd3a2484';
const PRE=['./','b/0.bin?v=dd3a2484','b/1.bin?v=dd3a2484','b/2.bin?v=dd3a2484','b/3.bin?v=dd3a2484','b/4.bin?v=dd3a2484','b/5.bin?v=dd3a2484','img/ru11-poet.webp','img/ru12-writer.webp','img/ru13-plant.webp','img/ru14-picture.webp','icon.svg','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(PRE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
const ext=/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname);
if(u.origin!==location.origin&&!ext)return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('./',c));return res}).catch(()=>caches.match('./')));return}
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}))});
