// 앱 설치용. 화면 파일은 항상 새 것을 먼저 받고, 인터넷이 없을 때만 저장본을 씁니다.
const C="app-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("app-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return; // Firebase 등 바깥 주소는 건드리지 않음
  const save=x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)).catch(()=>{}))}return x};
  if(/\/(img|icons)\//.test(u.pathname))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(save)));
  else e.respondWith(fetch(r,{cache:"no-cache"}).then(save).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||Response.error())));
});
