const VERSION_URL=new URL('./version.json',self.location.href);
const CACHE_PREFIX='tu-academic-test-shell-';
const VERSION_READY=fetch(VERSION_URL,{cache:'no-store'}).then(response=>{if(!response.ok)throw new Error('version.json unavailable');return response.json();}).then(data=>{if(!/^\\d+\\.\\d+\\.\\d+$/.test(String(data.version||'')))throw new Error('Invalid version metadata');return String(data.version);});
const CACHE_NAME_PROMISE=VERSION_READY.then(version=>CACHE_PREFIX+version);
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./version.json','./generator.js','./curriculum-generator.js','./advanced-generator.js','./data-package-a-generator.js','./algebra-package-b-generator.js','./algebra-package-c-generator.js','./data-package-b-generator.js','./data-package-c-generator.js','./spatial-package-generator.js','./answer-format.js','./error-bank.js','./diagnostic-d0.js'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(await CACHE_NAME_PROMISE);await cache.addAll(FILES);})()));
// Updates wait for explicit user action in the app's update control.
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('tu-academic-test-shell-')&&k!==await CACHE_NAME_PROMISE).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==location.origin)return;
 if(url.pathname.endsWith('/version.json')){event.respondWith(fetch(req,{cache:'no-store'}).catch(()=>caches.match(req)));return;}
 event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok){const copy=res.clone();CACHE_NAME_PROMISE.then(name=>caches.open(name)).then(c=>c.put(req,copy));}return res;}).catch(()=>caches.match('./index.html'))));
});
