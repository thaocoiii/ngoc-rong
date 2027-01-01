// Giữ trang trong máy để lần sau mở không cần mạng. Hình của game do trang tự nhớ riêng.
const BAN='84c3d1bf23',TEP=['./','index.html','game.js','may-chu.js','muc-luc.json','them.bin','phong.json','manifest.webmanifest','bieu-tuong.png'];
addEventListener('install',e=>{e.waitUntil(caches.open('trang-'+BAN).then(c=>Promise.all(TEP.map(t=>fetch(t,{cache:'reload'}).then(r=>{if(!r.ok){if(t.endsWith('.png'))return;throw r.status}return c.put(t,r)})))).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trang-')&&x!=='trang-'+BAN).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open('trang-'+BAN).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
