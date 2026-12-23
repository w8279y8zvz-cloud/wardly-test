const prefix='wardly-'+self.registration.scope+'-',version=prefix+'9b54ca7a-3bfb-467b-a27b-c4f194ee1534'
const urls=["icon-180.png","icon-192.png","icon-512.png","app.webmanifest","index.html","vision0.bin","vision12000000.bin","vision24000000.bin","vision36000000.bin","vision48000000.bin","vision60000000.bin","vision72000000.bin","vision84000000.bin","wasm0.bin","u2netp0.bin"].map(f=>new URL(f,self.registration.scope).href)
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(urls.map(u=>new Request(u,{cache:'reload'})))
})())
self.onactivate=e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})())
self.onfetch=e=>{
 const url=e.request.url===self.registration.scope?urls.find(u=>u.endsWith('/index.html')):e.request.url
 if(e.request.method==='GET'&&urls.includes(url))e.respondWith(caches.open(version).then(async c=>await c.match(url)||fetch(e.request)))
}