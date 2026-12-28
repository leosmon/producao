const C='alec-v5',ASSETS=['./','./index.html','./fita.html','./vendas.html','./admin.html','./js/hub.js','./icons/icon-admin-192.png','./css/app.css','./img/logo.png','./icons/icon-192.png','./icons/icon-fita-192.png','./icons/icon-vendas-192.png','./js/config.js','./js/utils.js','./js/state.js','./js/api.js','./js/employee.js','./js/admin.js','./js/reports.js','./js/tape-admin.js','./js/actions.js','./js/main.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(ASSETS.map(a=>c.add(a).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'ALEC',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'ALEC',{body:d.body||'',icon:'./icons/icon-192.png',badge:'./icons/icon-192.png',tag:'alec-'+Date.now(),data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
 const norm=u=>u.split(/[?#]/)[0].replace(/index\.html$/,'');
 const target=new URL(e.notification.data&&e.notification.data.url||'./',self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
  const c=l.find(x=>norm(x.url)===norm(target));if(c&&'focus' in c)return c.focus();return clients.openWindow(target)}))});
