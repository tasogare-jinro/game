// オフラインでも遊べるように、ページと画像をスマホに保存しておく
const C='tasogare-v1';
const CORE=['./','index.html','bg-night.jpg','bg-day.jpg',"av/1.jpg","av/2.jpg","av/3.jpg","av/4.jpg","av/5.jpg","av/6.jpg","av/7.jpg","av/8.jpg","av/9.jpg","av/10.jpg","av/11.jpg","av/12.jpg","av/13.jpg","av/14.jpg","av/15.jpg","cards/agitator.jpg","cards/amanojaku.jpg","cards/apprentice.jpg","cards/arson.jpg","cards/baker.jpg","cards/bat.jpg","cards/bigwolf.jpg","cards/blackcat.jpg","cards/bounty.jpg","cards/coroner.jpg","cards/crush.jpg","cards/cub.jpg","cards/cult.jpg","cards/cupid.jpg","cards/cursed.jpg","cards/cursewolf.jpg","cards/detective.jpg","cards/doctor.jpg","cards/dreamer.jpg","cards/eavesdrop.jpg","cards/elder.jpg","cards/fanatic.jpg","cards/fox.jpg","cards/gambler.jpg","cards/gawker.jpg","cards/heir.jpg","cards/hunter.jpg","cards/illusion.jpg","cards/immoral.jpg","cards/jester.jpg","cards/judge.jpg","cards/killer.jpg","cards/kitsune.jpg","cards/knight.jpg","cards/lawyer.jpg","cards/lone.jpg","cards/madman.jpg","cards/mayor.jpg","cards/medium.jpg","cards/mimic.jpg","cards/nekomata.jpg","cards/powerful.jpg","cards/prince.jpg","cards/pseer.jpg","cards/redhood.jpg","cards/sage.jpg","cards/scapegoat.jpg","cards/seer.jpg","cards/silencer.jpg","cards/swindler.jpg","cards/twin.jpg","cards/villager.jpg","cards/watcher.jpg","cards/whisper.jpg","cards/wisewolf.jpg","cards/witch.jpg","cards/wolf.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(/firebase|googleapis\.com\/identitytoolkit|securetoken/.test(u.href)&&!/fonts/.test(u.href))return;
  if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));
});
