/* Keeps Meridian on the phone. Change V whenever any file changes, so phones fetch the new version. */
const V='meridian-4-5',NET='meridian-net';
const FILES=["./", "anton.woff", "app.js", "bio.js", "data.js", "field.js", "flags.webp", "fx.js", "geo.js", "globe.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "icons.js", "lifedata.js", "manifest.webmanifest", "money.js", "place.js", "poppins-bold.woff", "poppins-light.woff", "poppins-medium.woff", "poppins-regular.woff", "pwa.js", "t/cloud.jpg", "t/coast.png", "t/height.jpg", "t/land.jpg", "t/night.jpg", "sys.js", "tense.js", "tour.js", "w/eyewise.webp", "w/itihas.webp", "w/meridian.webp", "w/noor.webp", "w/parsec.webp", "w/torque.webp", "w/writ.webp"];
const MAPS=["https://cdn.jsdelivr.net/npm/@iconify-json/flag@1.2.19/icons.json/+esm", "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json/+esm", "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json/+esm"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{for(let i=0;i<FILES.length;i+=8)await c.addAll(FILES.slice(i,i+8).map(f=>new Request(f,{cache:'reload'})));}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('meridian-')&&x!==V&&x!==NET).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>x.ok?x:caches.match('./').then(c=>c||x)).catch(()=>caches.match('./')));return;}
 if(u.origin===location.origin){e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r)));return;}
 if(/(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(u.hostname))e.respondWith(caches.open(NET).then(c=>c.match(r.url).then(h=>h||fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r.url,x.clone());return x;}))));});
/* country borders and flags, so the globe opens without internet */
self.addEventListener('message',e=>{if(e.data!=='maps')return;e.waitUntil(caches.open(NET).then(async c=>{for(const q of MAPS){if(await c.match(q))continue;try{const x=await fetch(q,{mode:'cors'});if(!x.ok)return;await c.put(q,x);}catch(x){return;}}}));});
