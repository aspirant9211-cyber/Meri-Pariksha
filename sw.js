const CACHE='pariksha-phase8-v108';
const CORE=[
  './',
  './index.html',
  './app_core.js',
  './hindi_patch.js',
  './learning_modes.js',
  './magic_mode.js',
  './mains_tools.js',
  './pocket_swipe.js',
  './warmup.js',
  './mpsi_arena.js',
  './mpsi_syllabus.js',
  './mpsi_formulas.js',
  './current_affairs.js',
  './manifest.webmanifest',
  './pyq_mpsi_2026.js',
  './icon-192.png',
  './icon-512.png',
  './hanuman-logo.svg'
];
const BANKS=[
  './current_affairs_2026.js',
  './speedy_ca_2026.js',
  './speedy_monthly_2026.js',
  './bank_polity.js',
  './mpsi_polity_gemini.js',
  './mpsi_history_gemini.js',
  './mpsi_security_gemini.js',
  './mpsi_economy_gemini.js',
  './mpsi_environment_gemini.js',
  './hprof_unit1.js',
  './hprof_unit2.js',
  './hprof_unit3.js',
  './hprof_unit4.js',
  './hprof_unit5.js',
  './hprof_unit6.js',
  './hprof_unit7.js',
  './hprof_unit8.js',
  './hprof_unit10.js',
  './hprof_world1.js',
  './hprof_world2.js',
  './mpsi_economy.js',
  './mpsi_environment.js',
  './mpsi_history.js',
  './mpsi_modern_india.js',
  './mpsi_scitech.js',
  './mpsi_scitech_gemini.js',
  './mpsi_social_justice.js',
  './mpsi_society.js'
];

// Non-blocking background precache with bounded concurrency so slow networks never stall install
async function precacheBanks(){
  try{
    const cache=await caches.open(CACHE);
    const queue=BANKS.slice();
    const workers=Array.from({length:3},async()=>{
      while(queue.length){
        const url=queue.shift();
        try{
          const hit=await cache.match(url);
          if(hit)continue;
          const res=await fetch(url,{credentials:'same-origin'});
          if(res&&res.ok)await cache.put(url,res.clone());
        }catch(_){
          // Ignore individual failures; runtime cache-first handles retries when online
        }
      }
    });
    await Promise.allSettled(workers);
  }catch(_){}
}

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
      .then(()=>{precacheBanks();})
  );
});

self.addEventListener('message',e=>{
  if(!e.data)return;
  if(e.data.type==='SKIP_WAITING')self.skipWaiting();
  if(e.data.type==='PRECACHE_BANKS')e.waitUntil(precacheBanks());
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return;

  const isNav=e.request.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/manifest.webmanifest');

  if(isNav){
    e.respondWith(
      fetch(e.request)
        .then(r=>{
          if(r&&r.ok){
            const copy=r.clone();
            caches.open(CACHE).then(c=>c.put(e.request,copy));
          }
          return r;
        })
        .catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for banks, scripts, and icons; never return index.html for non-HTML assets
  e.respondWith(
    caches.match(e.request).then(cached=>{
      if(cached)return cached;
      return fetch(e.request)
        .then(r=>{
          if(r&&r.ok){
            const copy=r.clone();
            caches.open(CACHE).then(c=>c.put(e.request,copy));
          }
          return r;
        })
        .catch(()=>new Response('Offline: resource not cached yet.',{
          status:503,
          statusText:'Service Unavailable',
          headers:{'Content-Type':'text/plain; charset=utf-8'}
        }));
    })
  );
});
