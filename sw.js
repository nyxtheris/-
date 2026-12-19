self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(x){}
  e.waitUntil((async()=>{
    const cl=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    if(cl.some(c=>c.visibilityState==='visible'&&c.focused))return; /* site açık ve ön plandaysa rahatsız etme */
    await self.registration.showNotification(d.baslik||'Bildirim',{body:d.metin||'',tag:d.etiket||undefined,renotify:!!d.etiket,data:{u:self.registration.scope}});
  })());
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const cl=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    if(cl.length){try{await cl[0].focus();return}catch(x){}}
    await self.clients.openWindow((e.notification.data&&e.notification.data.u)||'./');
  })());
});
