/* Only the app shell is cached; no photo data is transmitted. */
var CACHE='photo-frame-shell-v150';
var FILES=['./','./index.html','./style.css?v=150','./app.js?v=150','./manifest.json','./icon.png'];
var ALLOWED=FILES.map(function(p){return new URL(p,self.registration.scope).href;});
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES.map(function(p){return new Request(new URL(p,self.registration.scope).href,{cache:'reload',credentials:'omit',redirect:'error'}); }));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k.indexOf('photo-frame-shell-')===0&&k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(u.protocol!=='http:'&&u.protocol!=='https:')return;if(r.method!=='GET'||ALLOWED.indexOf(u.href)<0){e.respondWith(Promise.resolve(new Response('Blocked by PhotoFrame', {status:403})));return;}e.respondWith(caches.open(CACHE).then(function(c){return c.match(r).then(function(hit){return hit||fetch(r,{redirect:'error',credentials:'omit',referrerPolicy:'no-referrer'});});}));});
