const C='mi-oido-v9',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','icono.svg'],
MP3=['2menor','2mayor','3menor','3mayor','4justa','tritono','5justa','6menor','6mayor','7menor','7mayor','8justa'].map(n=>n+'.mp3');
// 'reload' skips the browser's HTTP cache, so a new version is never built from old copies
const add=(c,f)=>c.add(new Request(f,{cache:'reload'}));
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await Promise.all(F.map(f=>add(c,f)));await Promise.all(MP3.map(f=>add(c,f).catch(()=>{})))}).then(()=>self.skipWaiting())));
// keep whatever older caches had and this one lacks (fonts, audio), then delete them
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C);for(const k of await caches.keys()){if(k===C||!k.startsWith('mi-oido-'))continue;const o=await caches.open(k);for(const q of await o.keys())if(!await c.match(q)){const r=await o.match(q);if(r)await c.put(q,r)}await caches.delete(k)}await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.cache==='no-store')return;e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request);const net=fetch(e.request).then(r=>{if(r.status===200||r.type==='opaque')c.put(e.request,r.clone());return r});if(hit){net.catch(()=>{});return hit}return net}))});
