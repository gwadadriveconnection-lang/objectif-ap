// Pour une mise à jour du contenu : le réseau passe en premier, le cache sert hors connexion.
const PRE='objectif-ap-',C=PRE+'v5',F=['./','index.html','data.js','app.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// Ne supprime que les caches de cette appli : les autres applis du même compte partagent l'adresse.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Audio : gardé après la première écoute, et découpé à la demande (exigé par l'iPhone).
const son=async q=>{const u=q.url.split('?')[0],c=await caches.open(C);let r=await c.match(u);if(!r){r=await fetch(u);if(r.status!==200)return r;await c.put(u,r.clone())}
const m=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||'');if(!m)return r;const b=await r.arrayBuffer(),s=+m[1],f=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
if(s>f)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.byteLength}});
return new Response(b.slice(s,f+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(f-s+1),'Content-Range':`bytes ${s}-${f}/${b.byteLength}`}})};
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(e.request.url.includes('/audio/'))return e.respondWith(son(e.request).catch(()=>Response.error()));e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||Response.error())))});
