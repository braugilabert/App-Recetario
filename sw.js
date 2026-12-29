const CACHE="recetas-familia-github-v21";
const FILES=["./", "index.html", "recetas.json", "manifest.webmanifest", "icon.png?v=2", "adorno-portada.png", "fotos/tia-gracia.jpeg", "fotos/tia-maruja.jpeg", "paginas/9.webp", "paginas/10.webp", "paginas/11.webp", "paginas/12.webp", "paginas/13.webp", "paginas/14.webp", "paginas/15.webp", "paginas/16.webp", "paginas/17.webp", "paginas/18.webp", "paginas/19.webp", "paginas/20.webp", "paginas/21.webp", "paginas/22.webp", "paginas/23.webp", "paginas/24.webp", "paginas/25.webp", "paginas/26.webp", "paginas/29.webp", "paginas/30.webp", "paginas/31.webp", "paginas/32.webp", "paginas/33.webp", "paginas/34.webp", "paginas/35.webp", "paginas/36.webp", "paginas/37.webp", "paginas/40.webp", "paginas/41.webp", "paginas/42.webp", "paginas/43.webp", "paginas/44.webp", "paginas/45.webp", "paginas/46.webp", "paginas/47.webp", "paginas/48.webp", "paginas/49.webp", "paginas/50.webp", "paginas/51.webp", "paginas/52.webp", "paginas/53.webp", "paginas/54.webp", "paginas/55.webp", "paginas/58.webp", "paginas/59.webp", "paginas/62.webp", "paginas/63.webp", "paginas/64.webp", "paginas/65.webp", "paginas/66.webp", "paginas/69.webp", "paginas/70.webp", "paginas/71.webp", "paginas/72.webp", "paginas/73.webp", "paginas/74.webp", "paginas/77.webp", "paginas/78.webp", "paginas/79.webp", "paginas/80.webp", "paginas/81.webp", "paginas/82.webp", "paginas/83.webp", "paginas/84.webp", "paginas/85.webp", "paginas/86.webp", "paginas/87.webp", "paginas/88.webp", "paginas/89.webp", "paginas/90.webp", "paginas/91.webp", "paginas/92.webp", "paginas/93.webp", "paginas/94.webp", "paginas/95.webp", "paginas/96.webp", "paginas/97.webp", "paginas/98.webp", "paginas/99.webp", "paginas/100.webp", "paginas/101.webp", "paginas/102.webp", "paginas/103.webp", "paginas/104.webp", "paginas/105.webp", "paginas/106.webp", "paginas/107.webp", "paginas/108.webp", "paginas/109.webp", "paginas/110.webp", "paginas/111.webp", "paginas/112.webp", "paginas/113.webp", "paginas/114.webp", "paginas/115.webp", "paginas/116.webp", "paginas/117.webp", "paginas/118.webp", "paginas/119.webp", "paginas/120.webp", "paginas/121.webp"];
const fromScope=path=>new URL(path,self.registration.scope).href;
const homepage=fromScope("index.html");
const recipes=fromScope("recetas.json");

self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(FILES.map(path=>new Request(fromScope(path),{cache:"reload"})));
  await self.skipWaiting();
 })());
});

self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const oldCaches=(await caches.keys()).filter(key=>key.startsWith("recetas-familia-")&&key!==CACHE);
  await Promise.all(oldCaches.map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});

async function freshWithFallback(request,cacheKey){
 const cache=await caches.open(CACHE);
 try{
  const response=await fetch(request,{cache:"no-cache"});
  if(response.ok){
   await cache.put(cacheKey,response.clone()).catch(()=>{});
   return response;
  }
  return (await cache.match(cacheKey))||response;
 }catch(error){
  const cached=await cache.match(cacheKey);
  if(cached)return cached;
  throw error;
 }
}

self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 const path=url.origin+url.pathname;
 if(request.mode==="navigate"&&(path===self.registration.scope||path===homepage)){
  event.respondWith(freshWithFallback(request,homepage));
 }else if(path===recipes){
  event.respondWith(freshWithFallback(request,recipes));
 }else{
  event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(request))||fetch(request)));
 }
});

self.addEventListener("message",event=>{
 if(event.data&&event.data.type==="SKIP_WAITING")event.waitUntil(self.skipWaiting());
});
