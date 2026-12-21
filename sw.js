"use strict";
const CACHE="study-note-shell-v1";
const ROOT=new URL("./",self.registration.scope).href;
const INDEX=new URL("index.html",ROOT).href;
const ASSETS=[INDEX,new URL("manifest.webmanifest",ROOT).href,new URL("study-icon.svg",ROOT).href];
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"})));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(n=>n.startsWith("study-note-shell-")&&n!==CACHE).map(n=>caches.delete(n)));
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin||!url.href.startsWith(ROOT))return;
 if(req.mode==="navigate"&&(url.pathname===new URL(ROOT).pathname||url.pathname===new URL(INDEX).pathname)){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   const controller=new AbortController();
   const timer=setTimeout(()=>controller.abort(),3500);
   try{
    const response=await fetch(req,{signal:controller.signal,cache:"no-cache"});
    if(!response.ok)throw new Error("Network response unavailable");
    if((response.headers.get("content-type")||"").includes("text/html"))await cache.put(INDEX,response.clone());
    return response;
   }catch(e){
    return (await cache.match(INDEX))||new Response("오프라인 자료가 아직 준비되지 않았습니다. 인터넷 연결 후 다시 열어 주세요.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
   }finally{clearTimeout(timer)}
  })());
 }else if(ASSETS.includes(url.href)&&url.href!==INDEX){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req,{cache:"no-cache"});if(response.ok){await cache.put(req,response.clone());return response}}catch(e){}return (await cache.match(req))||Response.error()})());
 }
});