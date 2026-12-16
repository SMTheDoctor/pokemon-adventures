const prefix='pokemon-adventures-tavolo-'
const current=prefix+'10e77be544ec'
const files=['./','./invito.png','./manifest.webmanifest','./icona-180.png','./icona-192.png','./icona-512.png','./licenze.txt']
const addresses=new Set(files.map(item=>new URL(item,self.registration.scope).href))
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(current)
    await cache.addAll(files.map(item=>new Request(item,{cache:'reload'})))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const old=(await caches.keys()).filter(key=>key.startsWith(prefix)&&key!==current)
    await Promise.all(old.map(key=>caches.delete(key)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const url=new URL(event.request.url)
  url.search=''
  url.hash=''
  const home=self.registration.scope
  const address=url.href===home+'index.html'?home:url.href
  if(!addresses.has(address))return
  event.respondWith((async()=>{
    const cache=await caches.open(current)
    return await cache.match(address)||fetch(event.request)
  })())
})
