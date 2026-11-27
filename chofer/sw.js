var CACHE='street-v1';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||/firebaseio|firebasedatabase|nominatim|osrm|open-meteo|arcgisonline/.test(u.host)) return;
  e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open(CACHE).then(function(ch){ch.put(r,c);});return res;}).catch(function(){return caches.match(r);}));
});
