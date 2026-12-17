/* Виртуалдык устакана — service worker.
   Бет (index.html) адегенде интернеттен алынат (жаңы версия дароо келет),
   интернет жок болсо гана сакталган нускасы ачылат. */
const C='trk-lab-v9';
const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','logo.svg',...['d3','diag','pc','lap','print','net','soft','theory','hwp','level','mission','trophy','rank','medal','time','xp','miss','ok','empty','teacher','build','cards','review','blitz','netsim','cup','demo','fire','verify'].map(k=>'img/'+k+'.webp')];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('api.php'))return; // Google Script жана башка сайттарга тийбейт
  const isPage=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
  if(isPage){
    e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl))}return res})
      .catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl))}return res})));
});
