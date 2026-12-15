const VERSION='2026-12-15.11';
const CACHE='japanisch-'+VERSION, FONTS='japanisch-fonts', KIC='japanisch-ki';
const CORE=['./','index.html','manifest.webmanifest','kanji.json','strokes.json','kana.json','piper.bundle.js','grammar.json','speak.json','mnem.json','words.json','kmap.json','kx.json','xlsx.full.min.js','icon-180.png','icon-192.png','icon-512.png','icon-512-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==FONTS&&k!==KIC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin){
    e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}).catch(()=>c.match('index.html')))));
    return;
  }
  if(((u.hostname==='unpkg.com'||u.hostname==='cdn.jsdelivr.net')&&/\/(piper-plus|@piper-plus|onnxruntime-web)@/.test(u.pathname))||(u.hostname==='huggingface.co'&&/^\/ayousanz\/piper-plus-(css10-ja-6lang|tsukuyomi-chan)\/resolve\//.test(u.pathname))){
    e.respondWith(caches.open(KIC).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}))));
    return;
  }
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open(FONTS).then(c=>c.match(e.request).then(r=>{const f=fetch(e.request).then(res=>{c.put(e.request,res.clone());return res}).catch(()=>r);return r||f})));
  }
});



//bump

//bump
