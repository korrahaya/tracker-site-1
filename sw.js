// Lets the app open from the phone icon even with no internet (page shell + Firebase library cached).
const C="tracker-fb-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  const ok=u.origin===location.origin||u.hostname==="www.gstatic.com";
  if(e.request.method!=="GET"||!ok)return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./"))));
});
