const V='yyg-v3';
const FILES=["./", "index.html", "manifest.webmanifest", "sprites/anim_mage.png", "sprites/anim_sword.png", "sprites/boss.webp", "sprites/f_badge.webp", "sprites/f_banner.webp", "sprites/f_bar.webp", "sprites/f_btnpur.webp", "sprites/f_btnred.webp", "sprites/f_panel.webp", "sprites/f_round.webp", "sprites/f_slot.webp", "sprites/f_tab.webp", "sprites/face_mage.png", "sprites/face_sword.png", "sprites/fx.png", "sprites/items.png", "sprites/mon2.png", "sprites/mon3.webp", "sprites/monsters.png", "sprites/port_mage.webp", "sprites/port_sword.webp", "sprites/rank_A.webp", "sprites/rank_B.webp", "sprites/rank_C.webp", "sprites/rank_S.webp", "sprites/rank_win.webp", "sprites/town.webp", "sprites/ui.webp", "sprites/vfx.jpg", "sprites/vfx2.jpg", "sprites/dmgnum.webp", "sprites/combo.webp", "sprites/cut_sword.webp", "sprites/cut_mage.webp", "icons/apple180.png", "icons/icon192.png", "icons/icon512.png", "icons/mask512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('/index.html'))){
  // 게임 본체: 온라인이면 최신 버전, 오프라인이면 저장본
  e.respondWith(fetch(u.href,{cache:'no-cache',credentials:'same-origin'}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ca=>ca.put('index.html',c))}return res}).catch(()=>caches.match('index.html')));return}
 // 그림·폰트: 저장본 먼저, 없으면 받아서 저장
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c))}return res})))});
