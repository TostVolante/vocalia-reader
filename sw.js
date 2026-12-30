const prefix="vocalia-reader-pwa-",version=prefix+"3";
const assets=["./","./index.html","./icon.png","./small.png","./app.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets.map(x=>new Request(x,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=="GET"||!url.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(version);
 const saved=await c.match(e.request,{ignoreSearch:true});
 return saved||fetch(e.request)
 })())
});
