/* 게임 화면은 항상 서버의 최신을 먼저, 인터넷이 없거나 느리면 저장해 둔 것을 쓴다. 무거운 파일은 저장해 둔 것을 쓴다. */
const C='lp-0c0be9c06cbc',F=["./", "manifest.webmanifest", "assets/apple-180.png", "assets/bhs-korean.woff2", "assets/bhs-latin.woff2", "assets/icon-192.png", "assets/icon-512.png", "assets/maskable-192.png", "assets/maskable-512.png", "assets/plex-korean-400.woff2", "assets/plex-korean-600.woff2", "assets/plex-korean-700.woff2", "assets/plex-latin-400.woff2", "assets/plex-latin-600.woff2", "assets/plex-latin-700.woff2", "assets/three-r128.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lp-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
 if(q.mode==='navigate'){e.respondWith((async()=>{const old=await caches.match('./');
  const net=fetch(u.href,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r});
  if(!old)return net;
  return Promise.race([net,new Promise(r=>setTimeout(r,6000,old))]).catch(()=>old)})());return}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)))});
