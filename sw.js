// Harf service worker. Bump VERSION on every deploy so phones and laptops pick up the new files.
const VERSION='harf-v30';
const CORE=['./','index.html','data.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/icon-maskable-512.png','icons/favicon-32.png','fonts/fonts.css','fonts/IBMPlexSansArabic-400-arabic.woff2','fonts/IBMPlexSansArabic-500-arabic.woff2','fonts/IBMPlexSansArabic-600-arabic.woff2','fonts/IBMPlexSansArabic-700-arabic.woff2','fonts/PlusJakartaSans-400-700-latin.woff2','fonts/PlusJakartaSans-400-700-latin-ext.woff2',
  'audio-words/aalam.mp3',
  'audio-words/kitab.mp3',
  'audio-words/walad.mp3',
  'audio-words/bint.mp3',
  'audio-words/islam.mp3',
  'audio-words/nur.mp3',
  'audio-words/fil.mp3',
  'audio-words/yawm.mp3',
  'audio-words/kabir.mp3',
  'audio-words/khubz.mp3',
  'audio-words/dayf.mp3',
  'audio-words/madrasa.mp3',
  'audio-words/hukuma.mp3',
  'audio-words/ala.mp3',
  'audio-words/mustashfa.mp3',
  'audio-words/samaa.mp3',
  'audio-words/rais.mp3',
  'audio-words/akhir.mp3',
  'audio-words/al-umam-al-muttahida.mp3',
  'audio-words/amn.mp3',
  'audio-words/bab.mp3',
  'audio-words/bahr.mp3',
  'audio-words/bayt.mp3',
  'audio-words/dawla.mp3',
  'audio-words/dhahab.mp3',
  'audio-words/gharb.mp3',
  'audio-words/harb.mp3',
  'audio-words/hukm.mp3',
  'audio-words/jamia.mp3',
  'audio-words/jamil.mp3',
  'audio-words/jaysh.mp3',
  'audio-words/kitabun.mp3',
  'audio-words/layl.mp3',
  'audio-words/malik.mp3',
  'audio-words/milh.mp3',
  'audio-words/naft.mp3',
  'audio-words/qalam.mp3',
  'audio-words/qamar.mp3',
  'audio-words/saghir.mp3',
  'audio-words/shaab.mp3',
  'audio-words/shams.mp3',
  'audio-words/sharq.mp3',
  'audio-words/shukran.mp3',
  'audio-words/siyasa.mp3',
  'audio-words/suaal.mp3',
  'audio-words/suq.mp3',
  'audio-words/tabib.mp3',
  'audio-words/wazir.mp3',
  'audio-words/zayt.mp3',
  'audio/Aaaudio.mp3',
  'audio/Alif_A.mp3',
  'audio/Baaudio.mp3',
  'audio/Dalaudio.mp3',
  'audio/Ddadaudio.mp3',
  'audio/Dddaudio.mp3',
  'audio/Dzalaudio.mp3',
  'audio/Faaudio.mp3',
  'audio/Ghaudio.mp3',
  'audio/Haaaudio.mp3',
  'audio/Haaudio.mp3',
  'audio/Jeemaudio.mp3',
  'audio/Kafaudio.mp3',
  'audio/Khaaudio.mp3',
  'audio/Lamudio.mp3',
  'audio/Maudio.mp3',
  'audio/Naudio.mp3',
  'audio/Qafaudio.mp3',
  'audio/RAAUDIO.mp3',
  'audio/Sadaudio.mp3',
  'audio/Senaudio.mp3',
  'audio/Shenaudio.mp3',
  'audio/Taaudio.mp3',
  'audio/Thaaudio.mp3',
  'audio/Ttaaudio.mp3',
  'audio/Wawaudio.mp3',
  'audio/Yaaudio.mp3',
  'audio/ZaiAUDIO.mp3',
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=='harf-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  // Never cache GitHub API calls (progress sync).
  if(u.hostname==='api.github.com'||u.hostname.endsWith('githubusercontent.com'))return;
  // Google Fonts: cache on first use so the app looks right offline.
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open('harf-fonts').then(async c=>{const hit=await c.match(r);const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);return hit||net}));return}
  if(u.origin!==location.origin)return;
  // The page itself: network first so updates show up, cache when offline.
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  // Content file: network first too, so a new page never runs against old word data.
  if(u.pathname.endsWith('/data.js')){
    e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put('data.js',cp))}return res}).catch(()=>caches.match('data.js')));return}
  // Audio and icons: cache first. Safari asks for audio in byte ranges, so answer those with a 206 slice.
  const range=r.headers.get('range');
  if(range){e.respondWith((async()=>{let res=await caches.match(u.pathname.replace(/^.*?\/(audio(?:-words)?\/)/,'$1'))||await caches.match(r.url,{ignoreSearch:true});if(!res)return fetch(r);
    const buf=await res.arrayBuffer(),m=/bytes=(\d*)-(\d*)/.exec(range)||[],a=m[1]?+m[1]:0,b=m[2]?Math.min(+m[2],buf.byteLength-1):buf.byteLength-1;
    return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${b}/${buf.byteLength}`,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}})})());return}
  // Audio and icons: cache first.
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res})));
});

// Daily reminder pushes, sent by .github/workflows/reminder.yml
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data&&e.data.text()}}
 e.waitUntil(self.registration.showNotification(d.title||'Harf',{body:d.body||'Time for your Arabic.',icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'harf-daily',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data||{}).url||'./',self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)&&'focus' in c)return c.focus()}return clients.openWindow(url)}))});
