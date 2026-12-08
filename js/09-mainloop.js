'use strict';
/* ================= main loop ================= */
/* ================= 🎃🎄🐣 Holidays from the real calendar (night 3, job 1) =================
   The real date is read in ONE small function (realDate), so a test copy can fake it by replacing that function. There is no date setting
   and no address switch in the game. Decorations come and go when the game loads and when the real date changes while playing. */
/* realDate() and nyeParty() are in models, just above PARTY: the party hats read them while the game loads */
/* Western Easter Sunday of a year (the calendar rule) */
function easterOf(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da);}
/* 🗓️ run 4, job 11 (the owner's design 17 Oct): every holiday fills its whole month. 'halloween' all of October · 'valentine' all of February · 'easter' the month of Easter Sunday · 'xmas' 1 to 31 December · null in other months.
   New Year and the school party are days, not months: nyeFireworks (the nights of 28 to 31 Dec), nyeParty (31 Dec and 1 Jan: party hats and confetti), schoolParty (1 Sep) */
function holidayOf(d){const y=d.getFullYear(),m=d.getMonth()+1;
  if(m===10)return'halloween';if(m===12)return'xmas';if(m===2)return'valentine';
  if(m===easterOf(y).getMonth()+1)return'easter';return null;}
function nyeFireworks(d){return d.getMonth()===11&&d.getDate()>=28;}
function schoolParty(d){return d.getMonth()===8&&d.getDate()===1;}
/* 🌼 a season of the real calendar (job 11 uses it for the trees and the weather): spring March to May, summer June to August, autumn September to November, winter December to February */
function seasonOf(d){const m=d.getMonth()+1;return m<=2||m===12?'winter':m<=5?'spring':m<=8?'summer':'autumn';}
const HOL={cur:undefined,key:undefined,g:null,n:0,t:0,anim:[],cols:[],pieces:[],ghosts:[],eggs:null,eggG:null,eggN:0,petals:null,santa:null};
/* 🧱 run 4 (item 13): every holiday piece sits on the ground (or a flower bed / mound it stands on) or hangs on posts or a wall. RAISED = the raised beds and mounds in town;
   supportAt(x,z) = the height a piece standing there sits on; holPiece() writes down each piece's bottom and support for the check (gap under 2 cm), hanging pieces their ends */
const RAISED=[];
function supportAt(x,z){let h=0;for(const r of RAISED){if(r.R!==undefined){const d=Math.hypot(x-r.x,z-r.z);if(d<r.R)h=Math.max(h,r.h*Math.sqrt(1-(d/r.R)*(d/r.R)));}else if(Math.abs(x-r.x)<=r.w/2&&Math.abs(z-r.z)<=r.d/2)h=Math.max(h,r.h);}return h;}
function holPiece(k,x,z,bottom,hang){HOL.pieces.push(hang?{k,x,z,hang}:{k,x,z,b:bottom,s:supportAt(x,z)});}
function holCheck(){if(!LOC.city)return;const d=realDate(),h=holidayOf(d),key=h?h+':'+d.getFullYear():null;if(key===HOL.key)return;holClear();HOL.key=key;HOL.cur=h;if(h){try{holBuild(h);}catch(e){console.error(e);}}fcGate(!!h);}   /* the year is part of the key: a new year's Easter deals new egg spots (run 4, job 11) */   /* 🚪 the Flower Corner's gate opens in a holiday month (run 4, job 4) */
function holTick(dt){HOL.t+=dt;if(HOL.t<2)return;HOL.t=0;holCheck();extraCheck();freezeGarden(realDate());seedShopTick();}   /* 🎉 extraCheck: New Year and the school party (run 4, job 11) */
function holClear(){const L=LOC.city;if(HOL.g){L.g.remove(HOL.g);HOL.g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&o.material.userData.hol)o.material.dispose();});HOL.g=null;}
  for(const c of HOL.cols){const i=L.cols.indexOf(c);if(i>=0)L.cols.splice(i,1);}HOL.cols=[];L.inter=L.inter.filter(t=>!t.hol);HOL.n=0;HOL.anim=[];HOL.pieces=[];HOL.ghosts=[];HOL.bulbs?.forEach(m=>m.dispose());HOL.bulbs=null;HOL.eggs=null;HOL.eggG=null;HOL.eggN=0;HOL.petals=null;HOL.santa=null;HOL.santaXZ=null;HOL.bunny=null;HOL.bunnyXZ=null;spookClear();}
/* ===== 🎉 run 4, job 17 (item 32): house parties and the dance game. At your mailbox: 📬 Check mail or 🎉 Host a party (pick a time on the one clock). Everyone playing hears about
   it (a note and a card with the host's name: ✅ I'll come / 🙅 Not this time); a yes gets the way to the host's house when the party starts. During a party the host's door opens by
   itself for knocks. A 🪩 disco floor and a disco ball in the house make it a dance party: the floor flashes and the ball spins; "Dance!" on the floor asks another player there to a
   dance-off (others watch and can take the next round): arrows fall down the screen, you press the matching arrow at the right moment (arrow keys, or four big buttons), each hit
   makes your dancer do a move, the two dancers dance side by side on the floor, and a score bar with both faces slides smoothly between you. Shared only through optional presence
   fields (py: my party, pa: my answer, dn: my dance round): old versions ignore them. HPT = the parties' state, DANCE = the dance game's (the update guard of job 2 knows DANCE.on) ===== */
const HP_LEN=20*60000;   /* a party lasts 20 real minutes from its start */
{const st=document.createElement('style');st.textContent=`#dnHud{position:fixed;inset:0;z-index:7;pointer-events:none;font-family:var(--font);color:#3d2c5e}#dnHud[hidden]{display:none}
#dnTop{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 68px);transform:translateX(-50%);width:min(440px,94vw);display:flex;align-items:center;gap:8px;background:#fff;border:3px solid #3d2c5e;border-radius:22px;box-shadow:0 5px 0 #3d2c5e;padding:6px 10px}
.dnFace{display:flex;flex-direction:column;align-items:center;min-width:64px;font-size:15px;font-weight:900;line-height:1.1}.dnFace.me b{background:#5fd4b0;color:#fff;border-radius:999px;padding:1px 9px}.dnFace .em{font-size:28px;line-height:1}.dnFace i{font-style:normal;font-size:17px}
#dnBar{flex:1;height:22px;border:3px solid #3d2c5e;border-radius:999px;background:#ffd6e0;position:relative;overflow:hidden}#dnFill{position:absolute;left:0;top:0;bottom:0;background:#5fd4b0;width:50%}#dnMid{position:absolute;left:50%;top:0;bottom:0;width:3px;background:#3d2c5e;transform:translateX(-50%)}
#dnLane{position:absolute;left:50%;top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 104px);transform:translateX(-50%);width:min(336px,80vw);height:min(44vh,330px);background:rgba(255,250,253,.92);border:3px solid #3d2c5e;border-radius:20px;overflow:hidden}
#card.hpcard .note{font-size:17px}#card.hpcard .hpbtns{justify-content:center;gap:12px}#card.hpcard .hpbtns .btn{min-height:60px;font-size:19px;padding:10px 20px;flex:1 1 200px;max-width:280px}   /* (run 4, stage 3: bigger words and buttons for a child; the buttons in the middle) */
.dnCol{position:absolute;top:0;bottom:0;width:25%;border-right:2px dashed rgba(61,44,94,.18)}.dnCol:last-child{border:0}#dnLine{position:absolute;left:0;right:0;bottom:48px;height:4px;background:#ff4d8d}.dnHit{position:absolute;bottom:28px;width:25%;display:flex;justify-content:center;opacity:.4}.dnHit svg,.dnArr svg{display:block}
.dnArr{position:absolute;width:25%;height:52px;display:flex;justify-content:center;margin-top:-26px;transition:none}.dnArr.hit{opacity:0;transform:scale(1.8);transition:opacity .35s,transform .35s}
#dnMsg{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 162px);transform:translateX(-50%);font-size:44px;font-weight:900;color:#ffd45c;white-space:nowrap;text-shadow:-2px -2px 0 #3d2c5e,2px -2px 0 #3d2c5e,-2px 2px 0 #3d2c5e,2px 2px 0 #3d2c5e,0 5px 0 #3d2c5e;pointer-events:none}
#dnHud.dnCount #dnMsg[data-cue]{left:34%;right:auto;top:40%;bottom:auto;transform:translate(-50%,-50%);min-width:1.3em;padding:0 .22em;text-align:center;font-size:clamp(38px,7vw,72px);line-height:1.15;color:#ffe192}
#dnHud.dnCount #dnMsg[data-cue="1"],#dnHud.dnCount #dnMsg[data-cue="3"]{animation:dnCue .22s cubic-bezier(.2,.8,.35,1) both}
#dnHud.dnCount #dnMsg[data-cue="2"],#dnHud.dnCount #dnMsg[data-cue="GO!"]{animation:dnCueNext .22s cubic-bezier(.2,.8,.35,1) both}
@keyframes dnCue{from{transform:translate(-50%,-50%) scale(.64);opacity:.57}65%{transform:translate(-50%,-50%) scale(1.13)}to{transform:translate(-50%,-50%) scale(1);opacity:1}}
@keyframes dnCueNext{from{transform:translate(-50%,-50%) scale(.64);opacity:.57}65%{transform:translate(-50%,-50%) scale(1.13)}to{transform:translate(-50%,-50%) scale(1);opacity:1}}
@media (orientation:landscape) and (max-height:500px){#dnHud.dnCount #dnMsg[data-cue]{top:27%;font-size:46px}}
@media (prefers-reduced-motion:reduce){#dnHud.dnCount #dnMsg[data-cue]{animation:none}}

#dnBtns{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);transform:translateX(-50%);display:flex;gap:8px;pointer-events:none}#dnBtns .btn{width:66px;height:66px;min-height:66px;padding:0;display:flex;align-items:center;justify-content:center}#dnBtns .btn[data-a="dnp:0"]{background:#ffe6ef}#dnBtns .btn[data-a="dnp:1"]{background:#e3f3ff}#dnBtns .btn[data-a="dnp:2"]{background:#e4f8f0}#dnBtns .btn[data-a="dnp:3"]{background:#fff5d6}
@media (orientation:portrait){body.dancing #stats{visibility:hidden}}
body.dancing #joy,body.dancing #moveBtns,body.dancing #actWrap,body.dancing #pad,body.dancing #job,body.dancing #note,body.dancing #toast{visibility:hidden}
@media (orientation:portrait){#dnLane{height:min(36vh,300px)}}
@media (orientation:landscape) and (max-height:500px){#dnMsg{right:auto;left:3%;top:calc(env(safe-area-inset-top,0px) + 12px);bottom:auto;transform:none;font-size:34px}}body:has(#panel:not([hidden]) #card.dnres) #joy{visibility:hidden}body:has(#panel:not([hidden]) #card.ptres) :is(#joy,#moveBtns){visibility:hidden}
@media (orientation:landscape){#dnLane{left:auto;right:3%;transform:none;width:min(300px,30vw);top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 96px);height:min(62vh,420px)}#dnBtns{left:auto;right:3%;transform:none;width:min(300px,30vw);justify-content:space-between;gap:0}#dnBtns .btn{width:62px;height:62px;min-height:62px}#dnTop{top:calc(env(safe-area-inset-top,0px) + 64px);left:33%}#dnMsg{left:auto;right:calc(3% + min(300px,30vw) + 14px);top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 140px);transform:none;font-size:40px}}@media (orientation:landscape) and (max-height:500px){#dnLane{top:calc(env(safe-area-inset-top,0px) + 6px);height:auto}body.dancing #topbtns,body.dancing #stats{visibility:hidden}#dnTop{top:calc(env(safe-area-inset-top,0px) + 8px)}#dnMsg{left:3%;right:auto;top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);font-size:34px}}   /* (run 4 finish: the pop-up under the dancers, not on them: its ✨ covered the left dancer's face) */   /* wide screens: the lane on the right with its four buttons right under it, the dancers in view (run 4, stage 3) */
@media (orientation:portrait){body:has(#hpCard:not([hidden])) #mmBtn,body:has(#hpCard:not([hidden])) #pad,body:has(#dnCard:not([hidden])) #mmBtn,body:has(#dnCard:not([hidden])) #pad{visibility:hidden}}   /* (run 4, stage 3: the card sat on the map and the notepad) */
#hpCard,#dnCard{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 74px);transform:translateX(-50%);z-index:9500;background:var(--paper);border:3px solid var(--line);border-radius:22px;padding:14px 16px 16px;box-shadow:0 6px 0 #3d2c5e;text-align:center;width:min(410px,92vw);color:var(--ink);animation:kcPop .2s ease-out}#hpCard .kc-b,#dnCard .kc-b{display:flex;gap:10px;justify-content:center}#hpCard .kc-t,#dnCard .kc-t{font-size:28px;line-height:1.15}#hpCard[hidden],#dnCard[hidden]{display:none}@media (orientation:portrait){#hpCard,#dnCard{top:calc(env(safe-area-inset-top,0px) + 150px)}}#hpCard .kc-b,#dnCard .kc-b{flex-wrap:wrap}#hpCard .kc-b .btn,#dnCard .kc-b .btn{min-height:48px;font-size:17px;padding:8px 14px;white-space:nowrap}
#dnFunkyHud{display:none}
#dnHud.dnFunky #dnLane{display:none}
#dnHud.dnFunky #dnFunkyHud,#dnFunkyCanvas{display:block;position:absolute;inset:0;width:100%;height:100%}
#dnFunkyHud{background:radial-gradient(ellipse at 50% 49%,transparent 54%,#4d204120 84%,#361b3e54)}
#dnFunkyHud .dnEdgeHit{position:absolute;bottom:0;width:48%;height:68%;opacity:0;pointer-events:none;background:radial-gradient(ellipse at 0 100%,#fff5c5e8, #ffdbae7a 33%,#ffdbae00 71%)}
#dnEdgeR{right:0;transform:scaleX(-1)}#dnEdgeL{left:0}
#dnComboPulse{position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse at 50% 49%,transparent 50%,#ffc161 87%,#fb9cc3);pointer-events:none}
#dnHud.dnFunky #dnTop{top:calc(env(safe-area-inset-top,0px) + 14px);left:50%;width:min(440px,calc(100% - 24px))}
#dnHud.dnFunky #dnTop{transform:translateX(calc(-50% + var(--dn-tug,0px)))}
#dnHud.dnFunky #dnMid{left:var(--dn-notch,50%)}
@media (min-width:1360px) and (min-height:680px){
  #dnHud.dnFunky #dnTop{width:min(710px,39vw);gap:16px;padding:10px 18px}
  .dnFunky .dnFace{min-width:106px;font-size:clamp(18px,1.32vw,27px)}.dnFunky .dnFace .em{font-size:36px}
  .dnFunky .dnFace i{font-size:clamp(24px,1.66vw,32px)}.dnFunky #dnBar{height:31px;border-width:4px}
}
#dnHud.dnFunky #dnMsg[data-cue]{left:50%;top:36%;z-index:1}
.dnFunky .dnFace.me b{color:#174b3b}
#dnHud.dnFunky #dnBtns{display:none;position:absolute;inset:0;width:auto;transform:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}
#dnHud.dnFunky.dnTouch #dnBtns{display:block}
#dnHud.dnFunky #dnBtns .btn{position:absolute;width:var(--dn-key,44px);height:var(--dn-key,44px);min-height:44px;transform:translate(-50%,-50%);border:0;padding:0;background:transparent;box-shadow:none;border-radius:50%}
#dnHud.dnFunky #dnBtns .btn svg{display:none}
#dnHud.dnFunky #dnBtns .btn:focus-visible{outline:3px solid #3d2c5e;outline-offset:-3px}
.dnKeys{display:flex;gap:8px;pointer-events:none}
#dnBtns .btn{pointer-events:auto;touch-action:none}
body.dnOverlay #hud{visibility:hidden}
@media (orientation:landscape) and (max-height:500px){#dnHud.dnFunky #dnTop{top:calc(env(safe-area-inset-top,0px) + 8px);width:min(348px,calc(100% - 24px));padding:3px 8px}.dnFunky .dnFace{font-size:12px}.dnFunky .dnFace .em{font-size:18px}.dnFunky .dnFace i{font-size:13px}}
#panel.bottom #card.dnres{align-self:flex-start;width:min(730px,100%);padding:6px 12px;margin:0;animation:dnResultArrival .16s .45s backwards}
@keyframes dnResultArrival{from{visibility:hidden;opacity:0}to{visibility:visible;opacity:1}}
.dnResultHeader{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px}
.dnres .who{position:static;display:inline-block;transform:rotate(-2deg);padding:2px 9px;margin:0;font-size:clamp(21px,2.3vw,29px);line-height:1.05}
.dnResults{width:100%;border-collapse:separate;border-spacing:0 2px;table-layout:fixed;color:#291d39;font-size:13px;line-height:1}
.dnResults th,.dnResults td{text-align:center;padding:2px 4px;background:#fff8ef}
.dnResults th:first-child{width:18%;text-align:left;padding-left:8px;border-radius:8px 0 0 8px}
.dnResults :is(th,td):last-child{border-radius:0 8px 8px 0}
.dnResults tbody th{overflow-wrap:anywhere}
.dnResults td{font-size:17px;font-weight:900;font-variant-numeric:tabular-nums}
.dnResults tbody tr:nth-child(2)>:not(.dnScore){background:#eee6f3}
.dnResults thead th,.dnResults tbody .dnScore{color:#fff;background:#3d2c5e}
.dnResults .dnScore{font-size:20px}
.dnResultChip{display:inline-block;padding:2px 5px;border-radius:6px;color:#281b36;white-space:nowrap;text-align:center;font-size:inherit;font-weight:900;box-shadow:inset 0 -2px #3d2c5e28}
.dnResultNote{font-size:12px;line-height:1.15;margin:4px 0 0;color:var(--ink)}
.dnResultActions{flex:0 0 auto;flex-wrap:nowrap;margin:0;gap:7px}
.dnResultActions .btn{min-height:44px;padding:4px 13px;white-space:nowrap}
.dnWinCrown{display:inline-block;transform-origin:50% 85%;padding:0 2px}
.dnResultsWin .dnWinCrown{animation:dnCrownPop .52s .45s cubic-bezier(.23,.75,.32,1) both}
@keyframes dnCrownPop{0%{transform:translateY(12px) scale(.2) rotate(-32deg)}58%{transform:translateY(-7px) scale(1.46) rotate(11deg)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){
  #panel.bottom #card.dnres{animation-duration:0s}
  .dnResultsWin .dnWinCrown{animation:none}
}
@media (min-width:1360px){
  #panel.bottom #card.dnres{width:min(820px,100%);padding:7px 14px}
  .dnResults{font-size:15px}.dnResults td{font-size:19px}.dnResults .dnScore{font-size:22px}
}
@media (max-width:600px),(max-height:500px){
  #panel.bottom #card.dnres{align-self:flex-end;padding:5px 7px}
  .dnResults{font-size:11px}.dnResults th,.dnResults td{padding:1px 2px}
  .dnResults td{font-size:16px}.dnResults .dnScore{font-size:19px}
  .dnResultChip{padding:2px 3px}
  .dnres .who{font-size:20px;padding:2px 5px}.dnResultNote{font-size:11px}
  .dnResultActions .btn{padding:3px 7px;font-size:14px}
}
@media (orientation:landscape) and (max-height:500px){
  body:not(.shoot):not(.dancing) #panel.bottom:has(#card.dnres){padding-left:calc(env(safe-area-inset-left,0px) + 14px)}
  #panel.bottom #card.dnres{display:grid;grid-template-columns:clamp(155px,27vw,228px) minmax(0,1fr);gap:4px 8px;align-items:center}
  .dnResultHeader{display:grid;gap:2px;margin:0}
  .dnResultHeader>div:first-child{display:flex;flex-wrap:wrap;align-items:center;gap:2px 6px}
  .dnres .who{font-size:17px}
  .dnResultNote{font-size:10px;margin:0}
  .dnres>.dnResultNote{grid-column:1/-1}
}
`;document.head.appendChild(st);}   /* the cards' and the dance HUD's looks, in at load time */
const HPT={seen:new Set(),queue:[],cur:null,rem:{},noted:{},ans:null,tiles:null,mats:null,balls:null,room:null,items:0,palette:null,lit:false,t:0,ct:0};
function hpOn(h){h=h===undefined?S&&S.hp:h;return !!(h&&gameMs()>=h.at&&gameMs()<h.at+HP_LEN);}   /* (a party's time is on the one clock: gameMs, so a night skip brings it closer) */
function hpSoon(h){h=h===undefined?S&&S.hp:h;return !!(h&&gameMs()<h.at+HP_LEN);}
function hpWhen(h){const d=clockAt(h.at),n=clockNow();return (d.day===n.day?'today':d.day===n.day+1?'tomorrow':'on '+wdName(d.day))+' at '+clockStr(h.h!=null?h.h:d.time);}
function hpDisco(){return !!(S&&S.home&&S.home.items.some(it=>it.t==='discofloor'));}   /* 🪩 3 Dec (owner): the floor alone makes a dance party; balls add lights */
/* 📬 the mailbox: mail, or a party */
function hpMailMenu(){SFX.tap();const h=S.hp,soon=hpSoon(h),on=hpOn(h),yes=h?Object.values(S.rsvpIn||{}).filter(Boolean).length:0;
  openPanel(`<div class="hd"><h2>📬 Mailbox</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div>
    ${h&&soon?`<p class="note">🎉 Your party is ${on?'on right now!':hpWhen(h)+'.'} ${yes?yes+(yes===1?' friend has':' friends have')+' said yes. ':''}${hpDisco()?'🪩 You have a disco floor: a dance party!':'Tip: a 🪩 disco floor makes it a dance party!'}</p>`:''}
    <div class="row wrap hpbtns"><button class="btn butter" data-a="hpmail">📬 Check mail</button>${h&&soon?`<button class="btn white" data-a="hpcancel">❌ Cancel the party</button>`:`<button class="btn mint" data-a="hpplan">🎉 Host a party</button>`}</div>`,{bottom:true,cls:'hpcard'});}
ACT.hpmail=()=>{closePanel();checkMail();};
ACT.hpplan=()=>{SFX.tap();const n=clockNow(),opts=[];for(let h=Math.max(8,Math.floor(n.time)+1);h<=21&&opts.length<4;h++)opts.push([n.day,h]);if(opts.length<2)for(const h of[9,10,11,12])opts.push([n.day+1,h]);
  openPanel(`<div class="hd"><h2>🎉 Host a party</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div><p class="note">Pick a time. Your friends get an invitation, and when it starts they can come&nbsp;over!</p>
    <div class="grid">${opts.map(([d,h])=>`<button class="it" data-a="hpset:${d}:${h}"><span class="em">${h>=18?'🌙':'☀️'}</span><span>${d===n.day?'Today':'Tomorrow'}<br>${clockStr(h)}</span></button>`).join('')}</div>`,{bottom:true,cls:'hpcard'});};
ACT.hpset=v=>{const [d,h]=v.split(':').map(Number);if(!Number.isFinite(d)||!Number.isFinite(h))return;S.hp={id:uid(),at:msAt(d,h),h,d};S.rsvpIn={};change();closePanel();SFX.yay();
  toast(`🎉 Party ${d===clockNow().day?'today':'tomorrow'} at ${clockStr(h)}! Everyone playing hears about it. ${hpDisco()?'🪩 It will be a dance party!':'A 🪩 disco floor would make it a dance party!'}`,5);};
ACT.hpcancel=()=>{S.hp=null;S.rsvpIn=null;change();closePanel();toast('The party is called off. Maybe another day! 💛',3);};
/* what I send: my party, my answer, my dance round (optional fields: old versions ignore them) */
function hpStamp(st){const h=S.hp;st.py=h&&hpSoon(h)?{id:h.id,at:h.at,h:h.h}:null;st.pa=HPT.ans||null;st.dn=DANCE.mine?Object.assign({},DANCE.mine):null;const pet=DANCE.bot?.pet;if(pet&&st.dn?.pp)st.dn.pp=[...st.dn.pp,S.pets.filter(d=>!d.stay&&PET_TYPES[d.type]).slice(0,3).indexOf(pet.d)];st.dp=DN_PITCH?1:null;mfStamp(st);dtStamp(st);}   /* 🎯 dtStamp: Darts 2 */
function hpFields(a,pr){const obj=v=>v&&typeof v==='object'?v:null;a.py=obj(pr.py);a.pa=obj(pr.pa);a.dn=obj(pr.dn);dnLateStars(a);a.dp=pr.dp===1;mfFields(a,pr);dtFields(a,pr);}
/* 💌 the invitation card, like the knock card */
function hpCard(){if(HPT.cur||!HPT.queue.length)return;const q=HPT.queue.shift();if(!hpLive(q)){hpCard();return;}HPT.cur=q;const when=hpWhen({at:q.at,h:q.h});
  SFX.ding();   /* (run 4, stage 3: the card says it all; the note that used to show behind it is gone) */
  let el=$('hpCard');if(!el){el=document.createElement('div');el.id='hpCard';document.body.appendChild(el);}
  el.innerHTML=`<div class="kc-t">🎉 A party!</div><div class="kc-m"><b>${esc(q.nm)}</b> is hosting a party ${esc(when)}!<br>Go check it out?</div><div class="kc-b"><button class="btn mint" id="hpYes">✅ I'll come!</button><button class="btn" id="hpNo">🙅 Not this time</button></div>`;
  el.hidden=false;$('hpYes').onclick=()=>hpAnswer(true);$('hpNo').onclick=()=>hpAnswer(false);clearTimeout(HPT.ct);HPT.ct=setTimeout(()=>{if(HPT.cur===q)hpAnswer(false,true);},40000);}
/* is this invitation's party still on at the host's? (hunt round 4 C01: a card left open after the host called it off) */
function hpLive(q){const a=MP.peers.get(q.peer),py=a&&a.py;return!!(py&&py.id===q.id&&gameMs()<q.at+HP_LEN);}
function hpDrop(){HPT.cur=null;const el=$('hpCard');if(el)el.hidden=true;clearTimeout(HPT.ct);setTimeout(hpCard,600);}
function hpAnswer(ok,quiet){const q=HPT.cur;if(!q)return;if(!hpLive(q)){hpDrop();if(!quiet)toast('💛 That party was called off.',2.6);return;}HPT.cur=null;const el=$('hpCard');if(el)el.hidden=true;clearTimeout(HPT.ct);S.rsvp=S.rsvp||{};S.rsvp[q.id]=ok?'yes':'no';HPT.ans={id:q.id,ok:ok?1:0};change();
  const a=MP.peers.get(q.peer);if(ok){SFX.yay();if(gameMs()>=q.at){HPT.noted[q.id]=1;if(a&&hpNav(a))HPT.rem[q.id]=1;}else if(!quiet)toast('🎉 Yay! I will tell you when '+q.nm+"'s party starts.",3.4);}else if(!quiet)toast('💛 Okay, maybe next time.',2.4);setTimeout(hpCard,600);}
function hpNav(a,quiet){const j=LANE.slotOf.get(a.peer),ln=LOC.city.lane;if(j==null||!ln||!ln[j]){if(!quiet)toast('🏠 '+a.nm+"'s house is not on Friends Lane right now.",3);return false;}const d=ln[j].door;
  setNavTo({id:'party',n:a.nm+"'s party",i:'🎉',x:d[0],z:d[1],w:4,d:4,door:[d[0],d[1]],flat:1,nq:1,peer:a.peer,pid:a.py&&a.py.id},true);toast('🎉 Follow the arrow to '+a.nm+"'s house!",3.2);return true;}
/* 🪩 the disco floor flashes and the ball spins at a party, or while a round is on */
function hpLights(dt){const L=CUR&&(CUR.id==='home'||CUR.id==='visit')?CUR:null;let on=false;
  if(DANCE.spots&&DANCE.spots.userData.funky&&DANCE.spots.userData.funky.room===L)return;
  if(L){if(CUR.id==='home')on=hpOn()||DANCE.on;else{const a=MP.peers.get(VIS.host);on=DANCE.on||!!(a&&a.py&&hpOn(a.py));}}
  if(L!==HPT.room||L&&L.danceFurniture!==HPT.items){
    HPT.room=L;HPT.items=L?.danceFurniture;
    HPT.tiles=[];HPT.mats=[];HPT.balls=[];
    if(L)L.items.traverse(o=>{
      if(o.userData.ball)HPT.balls.push(o);
      if(o.isMesh&&o.userData.tile!==undefined){
        HPT.tiles.push(o);HPT.mats[o.userData.tile]||=o.material;
      }
    });
    HPT.palette=HPT.mats.filter(Boolean);HPT.lit=false;
  }
  if(HPT.balls)for(const ball of HPT.balls)ball.rotation.y+=dt*.33;
  if(!HPT.tiles||!HPT.tiles.length)return;const M=HPT.palette;
  const stage=DANCE.spots?.userData.funky,owned=stage?.room===L?stage.tileSet:null;
  if(on){HPT.t+=dt;const step=Math.floor(HPT.t*3);for(const o of HPT.tiles){if(owned?.has(o))continue;const m=M[(o.userData.tile+step)%M.length];if(m&&o.material!==m)o.material=m;}HPT.lit=true;}
  else if(HPT.lit){for(const o of HPT.tiles){if(owned?.has(o))continue;const m=HPT.mats[o.userData.tile];if(m)o.material=m;}HPT.lit=false;}}
function hpTick(dt){if(!S)return;
  if(S.hp&&gameMs()>=S.hp.at+HP_LEN){S.hp=null;S.rsvpIn=null;change();if(PLAYING)toast('🎉 Your party is over. What a day!',3);}
  if(MP.grp)for(const a of MP.peers.values()){const py=a.py;
    if(py&&typeof py.id==='string'&&Number.isFinite(py.at)&&gameMs()<py.at+HP_LEN){const key=a.peer+'|'+py.id,r=S.rsvp&&S.rsvp[py.id];
      if(!HPT.seen.has(key)&&!r){HPT.seen.add(key);HPT.queue.push({peer:a.peer,id:py.id,at:py.at,h:py.h,nm:a.nm});}
      if(r==='yes'&&gameMs()>=py.at){if(!HPT.noted[py.id]){HPT.noted[py.id]=1;SFX.ding();showNote('🎉 Party time!',a.nm+"'s party is starting! Follow the arrow to their house.",true,'🎉');}
        if(!HPT.rem[py.id]&&CUR&&CUR.id==='city'&&hpNav(a,true))HPT.rem[py.id]=1;}}   /* (the way is set as soon as the host's house is on Friends Lane) */
    if(S.hp&&a.pa&&a.pa.id===S.hp.id){S.rsvpIn=S.rsvpIn||{};if(S.rsvpIn[a.peer]!==a.pa.ok){S.rsvpIn[a.peer]=a.pa.ok;if(a.pa.ok&&PLAYING)toast('💌 '+a.nm+' is coming to your party!',3);}}}
  if(HPT.cur&&!hpLive(HPT.cur))hpDrop();   /* the party on the open card is over or called off */
  if(NAV&&NAV.id==='party'&&NAV.pid){const a=MP.peers.get(NAV.peer),py=a&&a.py;if(!a){clearNav();if(PLAYING)toast('🎉 The party is off: your friend left the game.',3);}else if(!py||py.id!==NAV.pid||gameMs()>=py.at+HP_LEN){clearNav();if(PLAYING)toast('🎉 '+a.nm+"'s party is over.",3);}}   /* (hunt 8 C04) the host went offline: no arrow to an empty house */   /* (hunt round 4 C06: no way to a party that has ended) */
  if(!HPT.cur&&HPT.queue.length&&PLAYING&&!CUT&&!fading&&!DANCE.on)hpCard();
  hpLights(dt);dnTick(dt);
  if(!DN_TEST&&DANCE.bot&&(DANCE.on||DANCE.res)){animPerson(DANCE.bot.av,dt,false,1);dnPeer(DANCE.bot,dt);}}   /* 🎵 3 Dec: practice with the Dance Buddy in the game */
/* ================= 🕺💃 the dance game ================= */
/* BEGIN DANCE SOURCES — generated by tools/dance-lab/tools/embed-game.js */
(function (root) {
  'use strict';

  function seedFor(text) {
    let seed = 2166136261;
    for (let i = 0; i < text.length; i++) {
      seed = Math.imul(seed ^ text.charCodeAt(i), 16777619);
    }
    return seed >>> 0;
  }

  function seeded(seed) {
    let state = seed >>> 0;
    return function () {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function makeChart(grid, level, seed) {
    const random = seeded(seed);
    const period = 60 / grid.bpm;
    const notes = [];
    const first = Math.ceil((0.46 - grid.firstBeat) / period);
    const last = Math.floor((grid.duration - 0.64 - grid.firstBeat) / period);
    const span = Math.max(1, last - first);
    let previous = -1;
    function add(time, double) {
      const lane = previous < 0 ? Math.floor(random() * 4) : (previous + 1 + Math.floor(random() * 3)) % 4;
      notes.push({ time, lane });
      if (double) notes.push({ time, lane: (lane + 2) % 4 });
      previous = lane;
    }

    for (let beat = first; beat <= last; beat++) {
      const progress = (beat - first) / span;
      const time = grid.firstBeat + beat * period;
      // Level one stays on alternate beats. At higher levels, extra
      // subdivisions and doubles enter progressively over the round.
      const primary = (beat - first) % 2 === 0 ||
        (level > 1 && (level >= 4 || random() < (level - 1) * (0.21 + progress * 0.22)));
      if (primary) add(time, level === 5 && (beat - first) % (progress < 0.5 ? 8 : 4) === 2);
      if (beat < last && level >= 3 &&
          (level === 5 && progress >= 0.67 || random() < (level - 2) * (0.10 + progress * 0.16))) {
        add(time + period / 2, false);
      }
    }
    return notes;
  }

  const api = { seedFor, seeded, makeChart };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DanceChart = api;
}(typeof window === 'object' ? window : globalThis));
(function (root) {
  'use strict';

  const perfect = { key: 'perfect', label: 'Perfect', points: 15 };
  const good = { key: 'good', label: 'Good', points: 10 };
  const late = { key: 'late', label: 'Late-but-OK', points: 10 };
  const miss = { key: 'miss', label: 'Miss', points: 0 };

  function judge(error, window = 0.28) {
    const distance = Math.abs(error);
    if (distance > window) return miss;
    if (distance <= Math.min(window, 0.10)) return perfect;
    if (distance <= Math.min(window, 0.19)) return good;
    return late;
  }

  function emptyScore() {
    return { total: 0, combo: 0, best: 0, perfect: 0 };
  }

  function score(previous, result) {
    const combo = result.points ? previous.combo + 1 : 0;
    return {
      total: previous.total + result.points,
      combo,
      best: Math.max(previous.best, combo),
      perfect: previous.perfect + Number(result.key === 'perfect')
    };
  }

  const api = { judge, emptyScore, score };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DanceJudge = api;
}(typeof window === 'object' ? window : globalThis));
const DN_TRACK={"id":"alley-cat","src":"music/alley-cat-dumpster-divin.mp3","bpm":112.994,"firstBeat":0.27,"duration":16.991};
const DN_LOOP={"bpm":112.99996,"firstBeat":0,"beats":32,"duration":85,"preroll":1.5,"profiles":{"steady":{"src":"music/alley-cat-round-steady.mp3","segments":[[0,16.991156,1],[16.991156,33.982313,1],[33.982313,50.973469,1],[50.973469,67.964626,1],[67.964626,84.955782,1],[84.955782,85,1]],"accents":[[0.625,25,"snare"],[0.69,22,"snare"],[0.8,64,"snare"],[0.955,50,"melody"],[1.05,39,"kick"],[1.185,25,"kick"],[1.2625,40,"meow"],[1.595,100,"snare"],[1.8675,43,"kick"],[1.905,33,"kick"],[2.0075,25,"snare"],[2.0825,30,"snare"],[2.15,44,"snare"],[2.24,31,"snare"],[2.3,26,"snare"],[2.35,32,"snare"],[2.435,25,"snare"],[2.5325,28,"snare"],[2.66,69,"snare"],[2.74,17,"melody"],[2.925,61,"melody"],[3.0175,47,"kick"],[3.0775,41,"melody"],[3.19,32,"snare"],[3.315,23,"snare"],[3.575,16,"melody"],[3.7075,89,"snare"],[3.8625,34,"snare"],[3.9575,30,"snare"],[3.9925,57,"snare"],[4.15,19,"snare"],[4.205,29,"snare"],[4.285,37,"melody"],[4.3375,24,"snare"],[4.3875,31,"snare"],[4.485,36,"snare"],[4.63,17,"kick"],[4.77,42,"snare"],[5.0475,100,"snare"],[5.2025,31,"kick"],[5.2675,43,"kick"],[5.3,60,"melody"],[5.335,35,"kick"],[5.3975,22,"melody"],[5.59,22,"melody"],[5.8425,100,"snare"],[6.1075,100,"melody"],[6.155,56,"snare"],[6.235,30,"snare"],[6.3375,26,"snare"],[6.3975,40,"snare"],[6.4625,34,"snare"],[6.55,34,"snare"],[6.635,35,"snare"],[6.7325,34,"melody"],[6.8175,38,"snare"],[6.8525,38,"kick"],[6.8925,25,"snare"],[7.17,100,"snare"],[7.2975,36,"snare"],[7.345,28,"snare"],[7.4425,36,"snare"],[7.7025,100,"melody"],[7.7975,42,"kick"],[7.8575,42,"snare"],[7.955,43,"snare"],[7.99,35,"kick"],[8.1225,40,"snare"],[8.1825,42,"melody"],[8.2675,51,"kick"],[8.385,47,"snare"],[8.475,38,"snare"],[8.505,33,"snare"],[8.545,23,"snare"],[8.605,31,"snare"],[8.64,20,"melody"],[8.675,16,"melody"],[8.7225,29,"melody"],[8.7875,29,"kick"],[9.02,100,"melody"],[9.295,59,"snare"],[9.3975,36,"snare"],[9.47,21,"melody"],[9.515,24,"melody"],[9.5825,27,"snare"],[9.6875,35,"snare"],[9.7975,37,"melody"],[9.8675,39,"melody"],[9.9125,23,"melody"],[9.9475,34,"melody"],[10.09,87,"snare"],[10.195,24,"melody"],[10.265,28,"snare"],[10.31,20,"snare"],[10.3875,49,"melody"],[10.6675,38,"melody"],[10.755,25,"snare"],[10.79,38,"meow"],[10.8375,44,"meow"],[10.895,26,"snare"],[10.9675,24,"melody"],[11.005,30,"snare"],[11.1075,24,"melody"],[11.2675,22,"snare"],[11.33,81,"meow"],[11.3975,50,"meow"],[11.435,20,"kick"],[11.51,17,"kick"],[11.55,18,"melody"],[11.605,23,"kick"],[11.685,83,"snare"],[11.9475,16,"melody"],[11.9875,28,"melody"],[12.0825,25,"snare"],[12.1725,18,"snare"],[12.26,19,"melody"],[12.295,22,"melody"],[12.3425,22,"snare"],[12.5175,30,"kick"],[12.6075,27,"snare"],[12.655,29,"snare"],[12.7225,22,"snare"],[12.7775,40,"melody"],[12.8325,26,"snare"],[12.8825,27,"snare"],[12.98,29,"snare"],[13.0175,27,"snare"],[13.15,18,"kick"],[13.285,28,"snare"],[13.4425,39,"snare"],[13.5425,100,"meow"],[13.5925,52,"meow"],[13.64,30,"kick"],[13.8025,29,"melody"],[13.9175,19,"melody"],[14.34,100,"snare"],[14.6025,100,"melody"],[14.65,53,"melody"],[14.7375,30,"snare"],[14.8325,21,"snare"],[14.8675,19,"melody"],[14.9125,33,"kick"],[14.96,31,"snare"],[15.02,31,"kick"],[15.1425,54,"melody"],[15.225,36,"snare"],[15.2775,29,"snare"],[15.315,32,"snare"],[15.395,36,"snare"],[15.4925,29,"snare"],[15.565,31,"snare"],[15.675,48,"snare"],[15.7875,38,"melody"],[15.9225,24,"kick"],[16.0425,22,"kick"],[16.1975,100,"melody"],[16.295,58,"melody"],[16.455,49,"melody"],[16.575,69,"kick"],[16.7575,64,"melody"],[16.875,36,"snare"],[17.03,29,"snare"],[17.09,33,"snare"],[17.1375,36,"snare"],[17.2475,28,"snare"],[17.4125,37,"snare"],[17.4975,33,"snare"],[17.6325,25,"snare"],[17.665,22,"snare"],[17.79,64,"snare"],[17.945,50,"melody"],[18.0425,39,"kick"],[18.1625,25,"kick"],[18.2175,40,"meow"],[18.5875,100,"snare"],[18.86,43,"kick"],[18.895,33,"kick"],[18.9775,25,"snare"],[19.06,30,"snare"],[19.1525,44,"snare"],[19.2325,31,"snare"],[19.2975,26,"snare"],[19.3775,32,"snare"],[19.415,25,"snare"],[19.56,28,"snare"],[19.65,69,"snare"],[19.9175,61,"melody"],[20.01,47,"kick"],[20.07,41,"melody"],[20.165,32,"snare"],[20.27,23,"snare"],[20.7,89,"snare"],[20.8875,34,"snare"],[20.9825,57,"snare"],[21.175,29,"snare"],[21.2625,37,"melody"],[21.33,24,"snare"],[21.39,31,"snare"],[21.4275,36,"snare"],[21.5975,17,"kick"],[21.7625,42,"snare"],[22.0375,100,"snare"],[22.195,31,"kick"],[22.2925,60,"melody"],[22.325,35,"kick"],[22.355,22,"melody"],[22.58,22,"melody"],[22.835,100,"snare"],[23.1,100,"melody"],[23.145,56,"snare"],[23.2125,30,"snare"],[23.315,26,"snare"],[23.39,40,"snare"],[23.455,34,"snare"],[23.51,34,"snare"],[23.6375,35,"snare"],[23.735,34,"melody"],[23.8425,38,"kick"],[23.89,25,"snare"],[24.16,100,"snare"],[24.2575,36,"snare"],[24.3375,28,"snare"],[24.3975,36,"snare"],[24.6925,100,"melody"],[24.8175,42,"kick"],[24.8575,42,"snare"],[24.9475,43,"snare"],[24.9825,35,"kick"],[25.1125,40,"snare"],[25.1975,42,"melody"],[25.2675,51,"kick"],[25.3375,47,"snare"],[25.4975,38,"snare"],[25.5375,23,"snare"],[25.605,31,"snare"],[25.645,20,"melody"],[25.705,29,"melody"],[25.7775,29,"kick"],[26.01,100,"melody"],[26.285,59,"snare"],[26.3825,36,"snare"],[26.46,21,"melody"],[26.55,27,"snare"],[26.725,35,"snare"],[26.7875,37,"melody"],[26.8575,39,"melody"],[26.905,23,"melody"],[26.9375,34,"melody"],[27.08,87,"snare"],[27.1875,24,"melody"],[27.255,28,"snare"],[27.36,49,"melody"],[27.6375,38,"melody"],[27.74,25,"snare"],[27.7875,38,"meow"],[27.8225,44,"meow"],[27.8875,26,"snare"],[27.9575,24,"melody"],[28.02,30,"snare"],[28.0775,24,"melody"],[28.245,22,"snare"],[28.3225,81,"meow"],[28.3875,50,"meow"],[28.4475,20,"kick"],[28.4875,17,"kick"],[28.5275,18,"melody"],[28.5625,23,"kick"],[28.675,83,"snare"],[28.9525,16,"melody"],[28.9875,28,"melody"],[29.0475,25,"snare"],[29.195,18,"snare"],[29.2925,22,"melody"],[29.3275,22,"snare"],[29.5175,30,"kick"],[29.5975,29,"snare"],[29.7675,40,"melody"],[29.825,26,"snare"],[29.88,27,"snare"],[29.96,29,"snare"],[30.045,27,"snare"],[30.105,18,"kick"],[30.2775,28,"snare"],[30.385,24,"melody"],[30.4325,39,"snare"],[30.5325,100,"meow"],[30.6075,52,"meow"],[30.7475,29,"melody"],[30.8875,19,"melody"],[31.33,100,"snare"],[31.595,100,"melody"],[31.7225,30,"snare"],[31.81,21,"snare"],[31.865,19,"melody"],[31.905,33,"kick"],[31.9775,31,"snare"],[32.025,31,"kick"],[32.1325,54,"melody"],[32.22,36,"snare"],[32.27,29,"snare"],[32.305,32,"snare"],[32.3625,36,"snare"],[32.52,31,"snare"],[32.665,48,"snare"],[32.7525,38,"melody"],[32.915,24,"kick"],[33.0575,22,"kick"],[33.1875,100,"melody"],[33.31,58,"melody"],[33.445,49,"melody"],[33.59,69,"kick"],[33.7675,64,"melody"],[33.8525,36,"snare"],[34.01,29,"snare"],[34.0775,33,"snare"],[34.1275,36,"snare"],[34.21,28,"snare"],[34.275,27,"snare"],[34.355,37,"snare"],[34.5,33,"snare"],[34.6125,25,"snare"],[34.6725,22,"snare"],[34.7825,64,"snare"],[34.9375,50,"melody"],[35.0325,39,"kick"],[35.19,25,"kick"],[35.245,40,"meow"],[35.5775,100,"snare"],[35.85,43,"kick"],[35.8875,33,"kick"],[35.99,25,"snare"],[36.0375,30,"snare"],[36.1325,44,"snare"],[36.2225,31,"snare"],[36.2825,26,"snare"],[36.3375,32,"snare"],[36.4175,25,"snare"],[36.49,28,"snare"],[36.6425,69,"snare"],[36.7225,17,"melody"],[36.9075,61,"melody"],[37,47,"kick"],[37.06,41,"melody"],[37.1575,32,"snare"],[37.32,23,"snare"],[37.69,89,"snare"],[37.865,34,"snare"],[37.975,57,"snare"],[38.1325,19,"snare"],[38.1875,29,"snare"],[38.2625,37,"melody"],[38.32,24,"snare"],[38.37,31,"snare"],[38.4675,36,"snare"],[38.6125,17,"kick"],[38.7525,42,"snare"],[39.0275,100,"snare"],[39.185,31,"kick"],[39.25,43,"kick"],[39.2825,60,"melody"],[39.3175,35,"kick"],[39.38,22,"melody"],[39.5725,22,"melody"],[39.825,100,"snare"],[40.09,100,"melody"],[40.1375,56,"snare"],[40.2175,30,"snare"],[40.32,26,"snare"],[40.38,40,"snare"],[40.445,34,"snare"],[40.53,34,"snare"],[40.6175,32,"melody"],[40.665,35,"snare"],[40.715,34,"melody"],[40.8,38,"kick"],[40.875,25,"snare"],[41.0325,16,"kick"],[41.1525,100,"snare"],[41.28,36,"snare"],[41.3275,28,"snare"],[41.4225,36,"snare"],[41.6825,100,"melody"],[41.78,42,"kick"],[41.84,42,"snare"],[41.9375,43,"snare"],[41.9725,35,"kick"],[42.105,40,"snare"],[42.165,42,"melody"],[42.2475,51,"kick"],[42.3675,47,"snare"],[42.4575,38,"snare"],[42.5275,23,"snare"],[42.5875,31,"snare"],[42.705,29,"melody"],[42.77,29,"kick"],[43.0025,100,"melody"],[43.2775,59,"snare"],[43.38,36,"snare"],[43.445,21,"melody"],[43.49,24,"melody"],[43.565,27,"snare"],[43.67,35,"snare"],[43.7825,37,"melody"],[43.85,39,"melody"],[43.895,23,"melody"],[43.93,34,"melody"],[44.0725,87,"snare"],[44.1775,24,"melody"],[44.2475,28,"snare"],[44.31,20,"snare"],[44.37,49,"melody"],[44.65,38,"melody"],[44.73,25,"snare"],[44.7725,38,"meow"],[44.8175,44,"meow"],[44.8775,26,"snare"],[44.95,24,"melody"],[45,30,"snare"],[45.0575,24,"melody"],[45.2675,22,"snare"],[45.3125,81,"meow"],[45.38,50,"meow"],[45.4375,20,"kick"],[45.4775,17,"kick"],[45.5325,18,"melody"],[45.5875,23,"kick"],[45.665,83,"snare"],[45.91,16,"melody"],[45.97,28,"melody"],[46.065,25,"snare"],[46.1725,18,"snare"],[46.2425,19,"melody"],[46.2775,22,"melody"],[46.33,22,"snare"],[46.5,30,"kick"],[46.6375,29,"snare"],[46.705,22,"snare"],[46.7575,40,"melody"],[46.815,26,"snare"],[46.865,27,"snare"],[46.9625,29,"snare"],[47.1325,18,"kick"],[47.2675,28,"snare"],[47.4275,39,"snare"],[47.525,100,"meow"],[47.6225,30,"kick"],[47.785,29,"melody"],[47.9025,19,"melody"],[48.3225,100,"snare"],[48.585,100,"melody"],[48.6325,53,"melody"],[48.7125,30,"snare"],[48.815,21,"snare"],[48.85,19,"melody"],[48.92,33,"kick"],[49.0025,31,"kick"],[49.125,54,"melody"],[49.2075,36,"snare"],[49.2975,32,"snare"],[49.395,36,"snare"],[49.475,29,"snare"],[49.5475,31,"snare"],[49.65,48,"snare"],[49.77,38,"melody"],[49.93,24,"kick"],[50.025,22,"kick"],[50.18,100,"melody"],[50.2775,58,"melody"],[50.435,49,"melody"],[50.5575,69,"kick"],[50.74,64,"melody"],[50.8575,36,"snare"],[51.0125,29,"snare"],[51.0675,33,"snare"],[51.12,36,"snare"],[51.23,28,"snare"],[51.3825,37,"snare"],[51.5025,33,"snare"],[51.615,25,"snare"],[51.7725,64,"snare"],[51.9275,50,"melody"],[52.025,39,"kick"],[52.16,25,"kick"],[52.2725,40,"meow"],[52.57,100,"snare"],[52.8425,43,"kick"],[52.88,33,"kick"],[52.96,25,"snare"],[53.0425,30,"snare"],[53.135,44,"snare"],[53.2025,31,"snare"],[53.28,26,"snare"],[53.3225,32,"snare"],[53.3975,25,"snare"],[53.53,28,"snare"],[53.6325,69,"snare"],[53.9,61,"melody"],[53.99,47,"kick"],[54.0525,41,"melody"],[54.1475,32,"snare"],[54.275,23,"snare"],[54.68,89,"snare"],[54.87,34,"snare"],[54.965,57,"snare"],[55.085,19,"snare"],[55.1775,29,"snare"],[55.245,37,"melody"],[55.3125,24,"snare"],[55.3725,31,"snare"],[55.4575,36,"snare"],[55.64,17,"kick"],[55.745,42,"snare"],[56.02,100,"snare"],[56.1775,31,"kick"],[56.275,60,"melody"],[56.3075,35,"kick"],[56.3375,22,"melody"],[56.5625,22,"melody"],[56.8175,100,"snare"],[57.0825,100,"melody"],[57.1275,56,"snare"],[57.215,30,"snare"],[57.2975,26,"snare"],[57.3725,40,"snare"],[57.4375,34,"snare"],[57.5225,34,"snare"],[57.6075,35,"snare"],[57.7175,34,"melody"],[57.825,38,"kick"],[57.8725,25,"snare"],[58.1425,100,"snare"],[58.24,36,"snare"],[58.32,28,"snare"],[58.38,36,"snare"],[58.675,100,"melody"],[58.77,42,"kick"],[58.84,42,"snare"],[58.93,43,"snare"],[58.965,35,"kick"],[59.095,40,"snare"],[59.18,42,"melody"],[59.25,51,"kick"],[59.32,47,"snare"],[59.48,38,"snare"],[59.5175,23,"snare"],[59.6275,31,"snare"],[59.6875,29,"melody"],[59.76,29,"kick"],[59.9925,100,"melody"],[60.2675,59,"snare"],[60.3725,36,"snare"],[60.4425,21,"melody"],[60.4825,24,"melody"],[60.555,27,"snare"],[60.7075,35,"snare"],[60.77,37,"melody"],[60.84,39,"melody"],[60.8875,23,"melody"],[60.915,34,"melody"],[61.0625,87,"snare"],[61.17,24,"melody"],[61.2375,28,"snare"],[61.27,20,"snare"],[61.3425,49,"melody"],[61.62,38,"melody"],[61.7225,25,"snare"],[61.77,38,"meow"],[61.81,44,"meow"],[61.87,26,"snare"],[61.94,24,"melody"],[62.0025,30,"snare"],[62.06,24,"melody"],[62.2275,22,"snare"],[62.3,81,"meow"],[62.37,50,"meow"],[62.4275,20,"kick"],[62.51,23,"kick"],[62.6575,83,"snare"],[62.935,16,"melody"],[62.97,28,"melody"],[63.0275,25,"snare"],[63.1775,18,"snare"],[63.2725,22,"melody"],[63.315,22,"snare"],[63.5,30,"kick"],[63.58,27,"snare"],[63.6625,29,"snare"],[63.75,40,"melody"],[63.8075,27,"snare"],[63.9425,29,"snare"],[64.015,27,"snare"],[64.0875,18,"kick"],[64.26,28,"snare"],[64.3675,24,"melody"],[64.415,39,"snare"],[64.515,100,"meow"],[64.59,52,"meow"],[64.73,29,"melody"],[64.8925,19,"melody"],[65.3125,100,"snare"],[65.5775,100,"melody"],[65.6225,53,"melody"],[65.71,30,"snare"],[65.7925,21,"snare"],[65.8475,19,"melody"],[65.8875,33,"kick"],[65.9575,31,"snare"],[66.0075,31,"kick"],[66.115,54,"melody"],[66.2025,36,"snare"],[66.2525,29,"snare"],[66.2875,32,"snare"],[66.345,36,"snare"],[66.49,29,"snare"],[66.575,31,"snare"],[66.6475,48,"snare"],[66.735,38,"melody"],[66.895,24,"kick"],[67.04,22,"kick"],[67.17,100,"melody"],[67.2925,58,"melody"],[67.4275,49,"melody"],[67.5725,69,"kick"],[67.75,64,"melody"],[67.835,36,"snare"],[67.985,29,"snare"],[68.06,33,"snare"],[68.16,36,"snare"],[68.24,27,"snare"],[68.3375,37,"snare"],[68.4825,33,"snare"],[68.595,25,"snare"],[68.6425,22,"snare"],[68.765,64,"snare"],[68.92,50,"melody"],[69.015,39,"kick"],[69.1125,25,"kick"],[69.195,40,"meow"],[69.56,100,"snare"],[69.8325,43,"kick"],[70.02,30,"snare"],[70.115,44,"snare"],[70.205,31,"snare"],[70.265,26,"snare"],[70.3025,32,"snare"],[70.425,25,"snare"],[70.4725,28,"snare"],[70.625,69,"snare"],[70.6675,17,"melody"],[70.89,61,"melody"],[70.9825,47,"kick"],[71.0425,41,"melody"],[71.14,32,"snare"],[71.3025,23,"snare"],[71.6725,89,"snare"],[71.8475,34,"snare"],[71.9225,30,"snare"],[71.955,57,"snare"],[72.115,19,"snare"],[72.17,29,"snare"],[72.2375,37,"melody"],[72.3025,24,"snare"],[72.345,31,"snare"],[72.45,36,"snare"],[72.5825,17,"kick"],[72.735,42,"snare"],[73.01,100,"snare"],[73.1675,31,"kick"],[73.23,43,"kick"],[73.265,60,"melody"],[73.3,35,"kick"],[73.3275,22,"melody"],[73.5525,22,"melody"],[73.8075,100,"snare"],[74.0725,100,"melody"],[74.12,56,"snare"],[74.2,30,"snare"],[74.3025,26,"snare"],[74.3625,40,"snare"],[74.4275,34,"snare"],[74.5175,34,"snare"],[74.6475,35,"snare"],[74.72,34,"melody"],[74.7825,38,"kick"],[74.8575,25,"snare"],[75.135,100,"snare"],[75.2625,36,"snare"],[75.31,28,"snare"],[75.405,36,"snare"],[75.665,100,"melody"],[75.7625,42,"kick"],[75.8325,42,"snare"],[75.92,43,"snare"],[75.955,35,"kick"],[76.0875,40,"snare"],[76.1475,42,"melody"],[76.23,51,"kick"],[76.35,47,"snare"],[76.44,38,"snare"],[76.51,23,"snare"],[76.57,31,"snare"],[76.6875,29,"melody"],[76.7525,29,"kick"],[76.985,100,"melody"],[77.26,59,"snare"],[77.3625,36,"snare"],[77.4275,21,"melody"],[77.4725,24,"melody"],[77.5475,27,"snare"],[77.6525,35,"snare"],[77.765,37,"melody"],[77.8325,39,"melody"],[77.9125,34,"melody"],[78.055,87,"snare"],[78.16,24,"melody"],[78.23,28,"snare"],[78.3525,49,"melody"],[78.6375,38,"melody"],[78.7125,25,"snare"],[78.795,44,"meow"],[78.86,26,"snare"],[78.9325,24,"melody"],[78.9825,30,"snare"],[79.04,24,"melody"],[79.25,22,"snare"],[79.295,81,"meow"],[79.36,50,"meow"],[79.42,20,"kick"],[79.46,17,"kick"],[79.515,18,"melody"],[79.57,23,"kick"],[79.6475,83,"snare"],[79.9525,28,"melody"],[80.0475,25,"snare"],[80.1925,19,"melody"],[80.26,22,"melody"],[80.305,22,"snare"],[80.455,30,"kick"],[80.5925,29,"snare"],[80.6875,22,"snare"],[80.74,40,"melody"],[80.7975,26,"snare"],[80.8475,27,"snare"],[80.945,29,"snare"],[81.115,18,"kick"],[81.2475,28,"snare"],[81.42,39,"snare"],[81.5075,100,"meow"],[81.605,30,"kick"],[81.7675,29,"melody"],[81.885,19,"melody"],[82.305,100,"snare"],[82.5675,100,"melody"],[82.615,53,"melody"],[82.695,30,"snare"],[82.7975,21,"snare"],[82.8325,19,"melody"],[82.9025,33,"kick"],[82.985,31,"kick"],[83.1075,54,"melody"],[83.1925,36,"snare"],[83.28,32,"snare"],[83.37,36,"snare"],[83.445,29,"snare"],[83.5175,31,"snare"],[83.6325,48,"snare"],[83.75,38,"melody"],[83.9125,24,"kick"],[84.0075,22,"kick"],[84.1625,100,"melody"],[84.235,58,"melody"],[84.4175,49,"melody"],[84.5375,69,"kick"]]},"fast":{"src":"music/alley-cat-round-fast.mp3","segments":[[0,16.991156,1],[16.991156,33.982313,1],[33.982313,50.011701,1.06],[50.011701,65.182381,1.12],[65.182381,80.353061,1.12],[80.353061,85,1.12]],"accents":[[0.625,25,"snare"],[0.69,22,"snare"],[0.8,64,"snare"],[0.955,50,"melody"],[1.05,39,"kick"],[1.185,25,"kick"],[1.2625,40,"meow"],[1.595,100,"snare"],[1.8675,43,"kick"],[1.905,33,"kick"],[2.0075,25,"snare"],[2.0825,30,"snare"],[2.15,44,"snare"],[2.24,31,"snare"],[2.3,26,"snare"],[2.35,32,"snare"],[2.435,25,"snare"],[2.5325,28,"snare"],[2.66,69,"snare"],[2.74,17,"melody"],[2.925,61,"melody"],[3.0175,47,"kick"],[3.0775,41,"melody"],[3.19,32,"snare"],[3.315,23,"snare"],[3.575,16,"melody"],[3.7075,89,"snare"],[3.8625,34,"snare"],[3.9575,30,"snare"],[3.9925,57,"snare"],[4.15,19,"snare"],[4.205,29,"snare"],[4.285,37,"melody"],[4.3375,24,"snare"],[4.3875,31,"snare"],[4.485,36,"snare"],[4.63,17,"kick"],[4.77,42,"snare"],[5.0475,100,"snare"],[5.2025,31,"kick"],[5.2675,43,"kick"],[5.3,60,"melody"],[5.335,35,"kick"],[5.3975,22,"melody"],[5.59,22,"melody"],[5.8425,100,"snare"],[6.1075,100,"melody"],[6.155,56,"snare"],[6.235,30,"snare"],[6.3375,26,"snare"],[6.3975,40,"snare"],[6.4625,34,"snare"],[6.55,34,"snare"],[6.635,35,"snare"],[6.7325,34,"melody"],[6.8175,38,"snare"],[6.8525,38,"kick"],[6.8925,25,"snare"],[7.17,100,"snare"],[7.2975,36,"snare"],[7.345,28,"snare"],[7.4425,36,"snare"],[7.7025,100,"melody"],[7.7975,42,"kick"],[7.8575,42,"snare"],[7.955,43,"snare"],[7.99,35,"kick"],[8.1225,40,"snare"],[8.1825,42,"melody"],[8.2675,51,"kick"],[8.385,47,"snare"],[8.475,38,"snare"],[8.505,33,"snare"],[8.545,23,"snare"],[8.605,31,"snare"],[8.64,20,"melody"],[8.675,16,"melody"],[8.7225,29,"melody"],[8.7875,29,"kick"],[9.02,100,"melody"],[9.295,59,"snare"],[9.3975,36,"snare"],[9.47,21,"melody"],[9.515,24,"melody"],[9.5825,27,"snare"],[9.6875,35,"snare"],[9.7975,37,"melody"],[9.8675,39,"melody"],[9.9125,23,"melody"],[9.9475,34,"melody"],[10.09,87,"snare"],[10.195,24,"melody"],[10.265,28,"snare"],[10.31,20,"snare"],[10.3875,49,"melody"],[10.6675,38,"melody"],[10.755,25,"snare"],[10.79,38,"meow"],[10.8375,44,"meow"],[10.895,26,"snare"],[10.9675,24,"melody"],[11.005,30,"snare"],[11.1075,24,"melody"],[11.2675,22,"snare"],[11.33,81,"meow"],[11.3975,50,"meow"],[11.435,20,"kick"],[11.51,17,"kick"],[11.55,18,"melody"],[11.605,23,"kick"],[11.685,83,"snare"],[11.9475,16,"melody"],[11.9875,28,"melody"],[12.0825,25,"snare"],[12.1725,18,"snare"],[12.26,19,"melody"],[12.295,22,"melody"],[12.3425,22,"snare"],[12.5175,30,"kick"],[12.6075,27,"snare"],[12.655,29,"snare"],[12.7225,22,"snare"],[12.7775,40,"melody"],[12.8325,26,"snare"],[12.8825,27,"snare"],[12.98,29,"snare"],[13.0175,27,"snare"],[13.15,18,"kick"],[13.285,28,"snare"],[13.4425,39,"snare"],[13.5425,100,"meow"],[13.5925,52,"meow"],[13.64,30,"kick"],[13.8025,29,"melody"],[13.9175,19,"melody"],[14.34,100,"snare"],[14.6025,100,"melody"],[14.65,53,"melody"],[14.7375,30,"snare"],[14.8325,21,"snare"],[14.8675,19,"melody"],[14.9125,33,"kick"],[14.96,31,"snare"],[15.02,31,"kick"],[15.1425,54,"melody"],[15.225,36,"snare"],[15.2775,29,"snare"],[15.315,32,"snare"],[15.395,36,"snare"],[15.4925,29,"snare"],[15.565,31,"snare"],[15.675,48,"snare"],[15.7875,38,"melody"],[15.9225,24,"kick"],[16.0425,22,"kick"],[16.1975,100,"melody"],[16.295,58,"melody"],[16.455,49,"melody"],[16.575,69,"kick"],[16.7575,64,"melody"],[16.875,36,"snare"],[17.03,29,"snare"],[17.09,33,"snare"],[17.1375,36,"snare"],[17.2475,28,"snare"],[17.4125,37,"snare"],[17.4975,33,"snare"],[17.6325,25,"snare"],[17.665,22,"snare"],[17.79,64,"snare"],[17.945,50,"melody"],[18.0425,39,"kick"],[18.1625,25,"kick"],[18.2175,40,"meow"],[18.5875,100,"snare"],[18.86,43,"kick"],[18.895,33,"kick"],[18.9775,25,"snare"],[19.06,30,"snare"],[19.1525,44,"snare"],[19.2325,31,"snare"],[19.2975,26,"snare"],[19.3775,32,"snare"],[19.415,25,"snare"],[19.56,28,"snare"],[19.65,69,"snare"],[19.9175,61,"melody"],[20.01,47,"kick"],[20.07,41,"melody"],[20.165,32,"snare"],[20.27,23,"snare"],[20.7,89,"snare"],[20.8875,34,"snare"],[20.9825,57,"snare"],[21.175,29,"snare"],[21.2625,37,"melody"],[21.33,24,"snare"],[21.39,31,"snare"],[21.4275,36,"snare"],[21.5975,17,"kick"],[21.7625,42,"snare"],[22.0375,100,"snare"],[22.195,31,"kick"],[22.2925,60,"melody"],[22.325,35,"kick"],[22.355,22,"melody"],[22.58,22,"melody"],[22.835,100,"snare"],[23.1,100,"melody"],[23.145,56,"snare"],[23.2125,30,"snare"],[23.315,26,"snare"],[23.39,40,"snare"],[23.455,34,"snare"],[23.51,34,"snare"],[23.6375,35,"snare"],[23.735,34,"melody"],[23.8425,38,"kick"],[23.89,25,"snare"],[24.16,100,"snare"],[24.2575,36,"snare"],[24.3375,28,"snare"],[24.3975,36,"snare"],[24.6925,100,"melody"],[24.8175,42,"kick"],[24.8575,42,"snare"],[24.9475,43,"snare"],[24.9825,35,"kick"],[25.1125,40,"snare"],[25.1975,42,"melody"],[25.2675,51,"kick"],[25.3375,47,"snare"],[25.4975,38,"snare"],[25.5375,23,"snare"],[25.605,31,"snare"],[25.645,20,"melody"],[25.705,29,"melody"],[25.7775,29,"kick"],[26.01,100,"melody"],[26.285,59,"snare"],[26.3825,36,"snare"],[26.46,21,"melody"],[26.55,27,"snare"],[26.725,35,"snare"],[26.7875,37,"melody"],[26.8575,39,"melody"],[26.905,23,"melody"],[26.9375,34,"melody"],[27.08,87,"snare"],[27.1875,24,"melody"],[27.255,28,"snare"],[27.36,49,"melody"],[27.6375,38,"melody"],[27.74,25,"snare"],[27.7875,38,"meow"],[27.8225,44,"meow"],[27.8875,26,"snare"],[27.9575,24,"melody"],[28.02,30,"snare"],[28.0775,24,"melody"],[28.245,22,"snare"],[28.3225,81,"meow"],[28.3875,50,"meow"],[28.4475,20,"kick"],[28.4875,17,"kick"],[28.5275,18,"melody"],[28.5625,23,"kick"],[28.675,83,"snare"],[28.9525,16,"melody"],[28.9875,28,"melody"],[29.0475,25,"snare"],[29.195,18,"snare"],[29.2925,22,"melody"],[29.3275,22,"snare"],[29.5175,30,"kick"],[29.5975,29,"snare"],[29.7675,40,"melody"],[29.825,26,"snare"],[29.88,27,"snare"],[29.96,29,"snare"],[30.045,27,"snare"],[30.105,18,"kick"],[30.2775,28,"snare"],[30.385,24,"melody"],[30.4325,39,"snare"],[30.5325,100,"meow"],[30.6075,52,"meow"],[30.7475,29,"melody"],[30.8875,19,"melody"],[31.33,100,"snare"],[31.595,100,"melody"],[31.7225,30,"snare"],[31.81,21,"snare"],[31.865,19,"melody"],[31.905,33,"kick"],[31.9775,31,"snare"],[32.025,31,"kick"],[32.1325,54,"melody"],[32.22,36,"snare"],[32.27,29,"snare"],[32.305,32,"snare"],[32.3625,36,"snare"],[32.52,31,"snare"],[32.665,48,"snare"],[32.7525,38,"melody"],[32.915,24,"kick"],[33.0575,22,"kick"],[33.1875,100,"melody"],[33.31,58,"melody"],[33.445,49,"melody"],[33.59,69,"kick"],[33.7675,64,"melody"],[33.8525,36,"snare"],[34.025,29,"snare"],[34.0725,33,"snare"],[34.1275,36,"snare"],[34.2075,28,"snare"],[34.28,27,"snare"],[34.365,37,"snare"],[34.45,33,"snare"],[34.585,25,"snare"],[34.6375,22,"snare"],[34.74,64,"snare"],[34.8925,50,"melody"],[34.985,39,"kick"],[35.0775,25,"kick"],[35.1275,40,"meow"],[35.4975,100,"snare"],[35.7825,43,"kick"],[35.8625,25,"snare"],[35.9175,30,"snare"],[36.01,44,"snare"],[36.1025,31,"snare"],[36.1875,32,"snare"],[36.2475,25,"snare"],[36.3575,28,"snare"],[36.4975,69,"snare"],[36.5775,17,"melody"],[36.7425,61,"melody"],[36.835,47,"kick"],[36.895,41,"melody"],[36.985,32,"snare"],[37.135,23,"snare"],[37.4875,89,"snare"],[37.6275,34,"snare"],[37.75,57,"snare"],[37.8825,19,"snare"],[37.95,29,"snare"],[38.0175,37,"melody"],[38.0825,31,"snare"],[38.2175,36,"snare"],[38.3375,17,"kick"],[38.49,42,"snare"],[38.745,100,"snare"],[38.9,31,"kick"],[38.99,60,"melody"],[39.05,22,"melody"],[39.2675,22,"melody"],[39.49,100,"snare"],[39.745,100,"melody"],[39.7925,56,"snare"],[39.9,30,"snare"],[39.955,26,"snare"],[40.0225,40,"snare"],[40.075,34,"snare"],[40.165,34,"snare"],[40.295,35,"snare"],[40.3325,34,"melody"],[40.4175,38,"kick"],[40.4875,25,"snare"],[40.745,100,"snare"],[40.83,36,"snare"],[40.92,28,"snare"],[40.9675,36,"snare"],[41.255,100,"melody"],[41.35,42,"kick"],[41.42,42,"snare"],[41.5025,43,"snare"],[41.5975,40,"snare"],[41.73,42,"melody"],[41.8,51,"kick"],[41.8575,47,"snare"],[41.96,38,"snare"],[42.01,33,"snare"],[42.055,23,"snare"],[42.1425,31,"snare"],[42.21,29,"melody"],[42.2825,29,"kick"],[42.5025,100,"melody"],[42.7475,59,"snare"],[42.85,36,"snare"],[42.915,21,"melody"],[42.96,24,"melody"],[43.035,27,"snare"],[43.09,35,"snare"],[43.235,37,"melody"],[43.305,39,"melody"],[43.3525,34,"melody"],[43.51,87,"snare"],[43.6125,24,"melody"],[43.6675,28,"snare"],[43.7825,49,"melody"],[44.035,38,"melody"],[44.1225,25,"snare"],[44.165,38,"meow"],[44.21,44,"meow"],[44.27,26,"snare"],[44.3425,30,"snare"],[44.4475,24,"melody"],[44.6375,22,"snare"],[44.6775,81,"meow"],[44.745,50,"meow"],[44.7825,20,"kick"],[44.83,17,"kick"],[44.87,18,"melody"],[44.905,23,"kick"],[45.005,83,"snare"],[45.2925,28,"melody"],[45.3875,25,"snare"],[45.4625,18,"snare"],[45.59,22,"melody"],[45.6325,22,"snare"],[45.8,30,"kick"],[45.8875,29,"snare"],[46.0425,40,"melody"],[46.1375,27,"snare"],[46.235,29,"snare"],[46.3925,18,"kick"],[46.5275,28,"snare"],[46.635,24,"melody"],[46.6725,39,"snare"],[46.76,100,"meow"],[46.8575,30,"kick"],[47.015,29,"melody"],[47.085,19,"melody"],[47.5225,100,"snare"],[47.7575,100,"melody"],[47.805,53,"melody"],[47.885,30,"snare"],[47.9875,21,"snare"],[48.055,33,"kick"],[48.125,31,"snare"],[48.27,54,"melody"],[48.345,36,"snare"],[48.395,29,"snare"],[48.4275,32,"snare"],[48.5225,36,"snare"],[48.585,29,"snare"],[48.6575,31,"snare"],[48.7775,48,"snare"],[48.89,38,"melody"],[49.04,24,"kick"],[49.13,22,"kick"],[49.27,100,"melody"],[49.3675,58,"melody"],[49.515,49,"melody"],[49.61,69,"kick"],[49.82,64,"melody"],[49.9175,36,"snare"],[50.0425,29,"snare"],[50.1,33,"snare"],[50.15,36,"snare"],[50.2175,28,"snare"],[50.3025,27,"snare"],[50.3875,37,"snare"],[50.4825,33,"snare"],[50.56,25,"snare"],[50.62,22,"snare"],[50.725,64,"snare"],[50.88,50,"melody"],[50.98,39,"kick"],[51.0475,25,"kick"],[51.0975,40,"meow"],[51.43,100,"snare"],[51.7175,43,"kick"],[51.8075,25,"snare"],[51.855,30,"snare"],[51.9475,44,"snare"],[52.015,31,"snare"],[52.1,32,"snare"],[52.185,25,"snare"],[52.2575,28,"snare"],[52.385,69,"snare"],[52.625,61,"melody"],[52.7175,47,"kick"],[52.855,32,"snare"],[52.9375,23,"snare"],[53.325,89,"snare"],[53.48,34,"snare"],[53.575,57,"snare"],[53.72,19,"snare"],[53.775,29,"snare"],[53.8275,37,"melody"],[53.98,36,"snare"],[54.1375,17,"kick"],[54.2675,42,"snare"],[54.5225,100,"snare"],[54.6675,31,"kick"],[54.7525,60,"melody"],[55.0125,22,"melody"],[55.2425,100,"snare"],[55.4725,100,"melody"],[55.5975,30,"snare"],[55.6525,26,"snare"],[55.7325,40,"snare"],[55.785,34,"snare"],[55.8625,34,"snare"],[55.945,32,"melody"],[55.98,35,"snare"],[56.1025,38,"snare"],[56.1375,38,"kick"],[56.1725,25,"snare"],[56.42,100,"snare"],[56.5025,36,"snare"],[56.5825,28,"snare"],[56.665,36,"snare"],[56.89,100,"melody"],[57.045,42,"snare"],[57.1,43,"snare"],[57.155,35,"kick"],[57.25,40,"snare"],[57.3225,42,"melody"],[57.3975,51,"kick"],[57.5,47,"snare"],[57.59,38,"snare"],[57.6475,23,"snare"],[57.715,31,"snare"],[57.8025,29,"melody"],[57.86,29,"kick"],[58.0775,100,"melody"],[58.31,59,"snare"],[58.4125,36,"snare"],[58.47,24,"melody"],[58.57,27,"snare"],[58.7075,35,"snare"],[58.77,37,"melody"],[58.8275,39,"melody"],[58.8725,23,"melody"],[58.9075,34,"melody"],[59.0275,87,"snare"],[59.1275,24,"melody"],[59.1825,28,"snare"],[59.2925,49,"melody"],[59.54,38,"melody"],[59.6075,38,"meow"],[59.69,44,"meow"],[59.7425,26,"snare"],[59.8,24,"melody"],[59.8475,30,"snare"],[59.9175,24,"melody"],[60.09,22,"snare"],[60.1325,81,"meow"],[60.1975,50,"meow"],[60.235,20,"kick"],[60.2825,18,"melody"],[60.3775,23,"kick"],[60.445,83,"snare"],[60.68,16,"melody"],[60.725,28,"melody"],[60.785,25,"snare"],[60.905,18,"snare"],[61.0025,22,"melody"],[61.195,30,"kick"],[61.285,29,"snare"],[61.36,22,"snare"],[61.4275,40,"melody"],[61.4775,27,"snare"],[61.595,29,"snare"],[61.655,27,"snare"],[61.7275,18,"kick"],[61.875,28,"snare"],[62.0325,39,"snare"],[62.1075,100,"meow"],[62.1575,52,"meow"],[62.205,30,"kick"],[62.345,29,"melody"],[62.4325,19,"melody"],[62.81,100,"snare"],[63.045,100,"melody"],[63.1725,30,"snare"],[63.26,21,"snare"],[63.3075,19,"melody"],[63.34,33,"kick"],[63.375,31,"snare"],[63.4475,31,"kick"],[63.5325,54,"melody"],[63.6075,36,"snare"],[63.6575,32,"snare"],[63.7375,36,"snare"],[63.8825,31,"snare"],[64.015,48,"snare"],[64.115,38,"melody"],[64.2775,24,"kick"],[64.3725,22,"kick"],[64.485,100,"melody"],[64.57,58,"melody"],[64.7175,49,"melody"],[64.825,69,"kick"],[64.955,64,"melody"],[65.0675,36,"snare"],[65.225,29,"snare"],[65.27,33,"snare"],[65.32,36,"snare"],[65.425,28,"snare"],[65.4975,37,"snare"],[65.6425,33,"snare"],[65.75,25,"snare"],[65.895,64,"snare"],[66.075,50,"melody"],[66.13,39,"kick"],[66.245,25,"kick"],[66.6,100,"snare"],[66.8525,43,"kick"],[66.9575,25,"snare"],[67.04,30,"snare"],[67.1075,44,"snare"],[67.185,31,"snare"],[67.235,26,"snare"],[67.2825,32,"snare"],[67.3675,25,"snare"],[67.465,28,"snare"],[67.5575,69,"snare"],[67.6375,17,"melody"],[67.7975,61,"melody"],[67.8875,47,"kick"],[67.9725,41,"melody"],[68.0375,32,"snare"],[68.14,23,"snare"],[68.495,89,"snare"],[68.61,34,"snare"],[68.745,57,"snare"],[68.865,19,"snare"],[68.945,29,"snare"],[69,37,"melody"],[69.095,31,"snare"],[69.15,36,"snare"],[69.3075,17,"kick"],[69.4475,42,"snare"],[69.6925,100,"snare"],[69.8375,31,"kick"],[69.925,60,"melody"],[69.9575,35,"kick"],[70.1825,22,"melody"],[70.4125,100,"snare"],[70.6425,100,"melody"],[70.6875,56,"snare"],[70.755,30,"snare"],[70.8575,26,"snare"],[70.9025,40,"snare"],[70.9575,34,"snare"],[71.03,34,"snare"],[71.115,35,"snare"],[71.1875,34,"melody"],[71.3075,38,"kick"],[71.355,25,"snare"],[71.59,100,"snare"],[71.705,36,"snare"],[71.7475,28,"snare"],[71.8375,36,"snare"],[72.0625,100,"melody"],[72.1575,42,"kick"],[72.205,42,"snare"],[72.325,43,"snare"],[72.455,40,"snare"],[72.4925,42,"melody"],[72.575,51,"kick"],[72.645,47,"snare"],[72.735,38,"snare"],[72.7725,33,"snare"],[72.8175,23,"snare"],[72.8725,31,"snare"],[72.9725,29,"melody"],[73.0325,29,"kick"],[73.2475,100,"melody"],[73.48,59,"snare"],[73.585,36,"snare"],[73.635,21,"melody"],[73.6675,24,"melody"],[73.74,27,"snare"],[73.87,35,"snare"],[73.945,37,"melody"],[73.9975,39,"melody"],[74.045,34,"melody"],[74.1975,87,"snare"],[74.2625,24,"melody"],[74.3525,28,"snare"],[74.445,49,"melody"],[74.69,38,"melody"],[74.82,38,"meow"],[74.8675,44,"meow"],[74.9125,26,"snare"],[74.9825,30,"snare"],[75.11,24,"melody"],[75.2425,22,"snare"],[75.3025,81,"meow"],[75.3675,50,"meow"],[75.4525,17,"kick"],[75.5075,23,"kick"],[75.615,83,"snare"],[75.8875,28,"melody"],[75.955,25,"snare"],[76.0175,18,"snare"],[76.1,19,"melody"],[76.1675,22,"melody"],[76.375,30,"kick"],[76.4625,29,"snare"],[76.545,22,"snare"],[76.5975,40,"melody"],[76.6975,27,"snare"],[76.7775,29,"snare"],[76.9225,18,"kick"],[77.045,28,"snare"],[77.19,39,"snare"],[77.2775,100,"meow"],[77.3275,52,"meow"],[77.515,29,"melody"],[77.6025,19,"melody"],[77.9825,100,"snare"],[78.215,100,"melody"],[78.2625,53,"melody"],[78.39,30,"snare"],[78.425,21,"snare"],[78.51,33,"kick"],[78.6075,31,"kick"],[78.705,54,"melody"],[78.7775,36,"snare"],[78.8275,29,"snare"],[78.8625,32,"snare"],[78.9125,36,"snare"],[79.005,29,"snare"],[79.0775,31,"snare"],[79.18,48,"snare"],[79.2875,38,"melody"],[79.4475,24,"kick"],[79.5175,22,"kick"],[79.655,100,"melody"],[79.74,58,"melody"],[79.8875,49,"melody"],[79.97,69,"kick"],[80.125,64,"melody"],[80.2375,36,"snare"],[80.395,29,"snare"],[80.4375,33,"snare"],[80.5225,36,"snare"],[80.6,27,"snare"],[80.68,37,"snare"],[80.825,33,"snare"],[80.925,25,"snare"],[80.9775,22,"snare"],[81.0675,64,"snare"],[81.2225,50,"melody"],[81.3,39,"kick"],[81.4525,40,"meow"],[81.7725,100,"snare"],[82.0225,43,"kick"],[82.06,33,"kick"],[82.1275,25,"snare"],[82.21,30,"snare"],[82.2775,44,"snare"],[82.3675,31,"snare"],[82.41,26,"snare"],[82.49,32,"snare"],[82.5425,25,"snare"],[82.575,28,"snare"],[82.7275,69,"snare"],[82.8075,17,"melody"],[82.9675,61,"melody"],[83.06,47,"kick"],[83.195,32,"snare"],[83.2925,23,"snare"],[83.5475,16,"melody"],[83.6675,89,"snare"],[83.835,34,"snare"],[83.8825,30,"snare"],[83.9175,57,"snare"],[84.0225,19,"snare"],[84.095,29,"snare"],[84.1825,37,"melody"],[84.2725,31,"snare"],[84.3575,36,"snare"],[84.5275,17,"kick"]]}}};
const DN_AUTHORED={"steady":[[0.543,0,0],[1.101,3,0],[2.68,0,0],[5.861,0,0],[7.207,0,0],[7.742,3,0],[8.531,0,0],[9.042,2,0],[9.599,3,0],[10.11,0,0],[11.178,1,0],[11.712,2,0],[13.291,1,0],[14.359,2,0],[15.706,3,0],[16.24,0,0],[17.03,1,0],[17.54,2,0],[18.608,0,0],[19.677,0,0],[20.211,3,0],[20.721,1,0],[21.79,1,0],[22.858,3,0],[24.971,3,0],[26.039,2,0],[27.107,3,0],[28.175,0,0],[28.709,1,0],[29.22,1,0],[30.288,1,0],[31.356,2,0],[32.703,3,0],[33.469,3,0],[34.537,3,0],[35.071,0,0],[35.605,0,0],[36.14,1,0],[36.674,2,0],[37.208,3,0],[37.719,1,0],[38.787,1,0],[39.855,3,1],[41.968,3,0],[43.036,2,1],[44.104,3,0],[44.638,1,0],[45.172,1,0],[46.217,1,0],[47.564,2,0],[48.353,2,1],[50.211,2,0],[52.068,3,0],[52.602,0,1],[53.137,1,0],[54.716,1,0],[56.852,3,1],[58.175,0,0],[58.709,3,0],[59.499,0,0],[60.567,1,0],[61.101,2,0],[63.214,2,0],[64.561,2,0],[65.606,3,0],[66.674,3,0],[67.208,0,0],[67.997,1,0],[68.508,2,0],[69.065,3,0],[70.644,0,0],[73.826,0,0],[75.172,0,0],[75.706,3,0],[76.496,0,0],[77.007,2,0],[77.564,3,0],[78.075,0,0],[79.143,1,0],[79.677,2,0],[81.256,1,0],[82.324,2,0],[83.671,3,0],[84.205,3,0],[84.994,1,0]],"fast":[[0.543,0,0],[1.101,3,0],[2.68,0,0],[5.861,0,0],[7.207,0,0],[7.742,3,0],[8.531,0,0],[9.042,2,0],[10.11,3,0],[11.178,0,0],[11.712,1,0],[13.291,1,0],[14.359,2,0],[15.706,3,0],[16.24,0,0],[17.03,1,0],[17.54,2,0],[18.608,0,0],[19.677,0,0],[20.211,3,0],[20.721,1,0],[21.79,1,0],[22.858,3,0],[24.971,3,0],[26.039,2,1],[27.107,3,0],[28.175,0,0],[28.709,1,0],[29.22,1,0],[30.288,1,0],[31.356,2,1],[32.703,3,0],[33.469,3,0],[34.514,3,0],[35.025,0,0],[36.023,1,0],[37.51,1,0],[38.787,3,0],[39.785,0,0],[40.784,0,0],[41.527,0,0],[42.037,0,0],[42.525,2,0],[43.547,3,0],[44.545,0,0],[45.033,1,0],[45.52,1,0],[46.542,1,0],[47.541,2,0],[49.305,2,0],[50.048,1,0],[50.513,2,0],[51,0,0],[51.465,0,1],[52.417,0,0],[52.904,3,0],[54.298,1,0],[55.273,3,1],[56.457,0,0],[57.154,0,0],[58.106,2,1],[59.058,3,0],[60.474,0,0],[60.938,1,0],[61.89,1,0],[62.842,2,1],[64.05,2,0],[64.514,2,0],[65.675,0,0],[66.627,0,0],[67.579,0,0],[68.067,3,0],[68.531,1,0],[70.435,3,0],[71.62,0,0],[72.316,0,0],[72.804,0,0],[73.268,2,0],[73.756,3,0],[74.22,0,0],[75.172,1,0],[77.053,1,0],[78.005,2,0],[79.213,2,0],[81.349,3,0],[83.694,1,0],[84.901,3,0]]};
/* END DANCE SOURCES */
const DANCE={streak:{},spin:null,spinNext:null,spinTick:-1,on:false,mine:null,ask:null,said:new Set(),card:null,t:0,s:0,r:'',pat:null,partner:null,partnerNm:'',left:1,sc:0,osc:0,bar:.5,mvT:0,mvK:-1,floor:null,cam:null,me:null,hud:null,arrows:[],ended:0,res:null,lastHit:-1,pats:new Map(),gone:0,tg:null,dt:0,serial:0,beat:false,bot:null,style:null,combo:0,first:0};
const DN_N=20,DN_LEAD=1.6,DN_WIN=.28,DN_T0=2.0,DN_GAP=1.15,DN_NAMES=['⬅️','⬇️','⬆️','➡️'],DN_COL=['#ff7aa8','#7cc8ff','#7fdcb5','#ffd45c'],DN_ROT=[270,180,0,90];
function dnArrow(d,sz){return '<svg viewBox="0 0 48 48" width="'+sz+'" height="'+sz+'" aria-hidden="true"><path d="M24 5 L43 26 H32 V43 H16 V26 H5 Z" fill="'+DN_COL[d]+'" stroke="#3d2c5e" stroke-width="3.5" stroke-linejoin="round" transform="rotate('+DN_ROT[d]+' 24 24)"/></svg>';}   /* 🕺 big drawn arrows, one colour per column, the same on every device (run 4, stage 3: the emoji arrows were small grey glyphs without a colour emoji font) */
function dnHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function dnClassic(r){const q=seeded(dnHash(String(r))),out=[];for(let i=0;i<DN_N;i++)out.push({t:DN_T0+i*DN_GAP,d:(q()*4)|0,j:0});return out;}
function dnPattern(r){let p=DANCE.pats.get(r);if(p)return p;p=dnClassic(r);if(DANCE.pats.size>=64)DANCE.pats.delete(DANCE.pats.keys().next().value);DANCE.pats.set(r,p);return p;}
const DN_BEAT_BUILD=2026112506,DN_BEAT_PREFIX='beat1-',DN_FX_BUILD=2026112507,DN_FX_PREFIX='beat2-';
const DN_LOOP_BUILD=2026112508,DN_FAST_PREFIX='beat3s-',DN_STEADY_PREFIX='beat3n-';
const DN_CHART_BUILD=2026112601,DN_AUTHORED_FAST='beat4s-',DN_AUTHORED_STEADY='beat4n-';
/* 🎵 (27 Nov 2026, owner: map the arrows to the music's accents) charts made by tools/dance-map/chart2.py from the song's own accent list: every big accent has an arrow at its exact time, loud bars get more, meow = up, on the beat the pad goes round (left, down, right, up), between beats the tune's way. New round ids beat5n-/beat5s- once both dancers have this version; older partners keep beat4 */
const DN_MAP_BUILD=2026112710,DN_MAPPED_FAST='beat5s-',DN_MAPPED_STEADY='beat5n-',DN_MAPPED={"steady":[[0.624,0,0],[0.889,1,0],[2.748,2,1],[4.075,1,0],[5.403,2,0],[6.199,1,0],[7.261,1,0],[8.058,2,0],[8.588,2,0],[9.385,3,0],[10.447,3,0],[10.978,0,0],[11.243,3,0],[11.509,0,0],[11.774,3,0],[12.571,3,0],[14.695,0,0],[15.226,0,0],[16.022,2,0],[16.553,2,0],[16.819,1,0],[17.615,2,0],[18.942,1,0],[19.739,2,0],[21.066,1,0],[22.394,2,0],[23.19,1,0],[24.252,1,0],[25.049,2,0],[25.58,2,0],[27.173,0,0],[27.438,0,0],[27.969,3,0],[28.235,0,0],[28.5,3,0],[28.765,1,0],[29.562,1,0],[30.624,2,0],[31.686,1,0],[32.748,0,0],[33.544,2,0],[33.81,1,0],[34.606,2,0],[34.872,1,0],[36.73,2,1],[38.058,1,0],[39.119,2,0],[40.181,1,0],[41.243,1,0],[42.04,2,0],[42.571,2,0],[43.367,3,0],[44.429,3,0],[44.96,0,0],[45.226,3,0],[45.491,0,0],[45.757,3,0],[46.553,3,0],[48.412,2,0],[48.677,1,0],[50.004,2,0],[50.535,2,0],[50.801,1,0],[51.597,2,0],[52.925,1,0],[53.721,2,0],[55.049,1,0],[56.376,2,0],[57.173,1,0],[58.235,1,0],[59.031,2,0],[59.562,2,0],[61.155,0,0],[61.42,0,0],[61.951,3,0],[62.217,0,0],[62.482,3,0],[62.748,1,0],[63.544,1,0],[64.606,2,0],[65.668,1,0],[67.261,2,0],[67.527,2,0],[67.792,1,0],[68.589,2,0],[68.854,1,0],[70.712,2,1],[71.243,2,0],[73.367,1,0],[74.164,1,0],[75.226,2,0],[76.022,2,0],[76.553,1,0],[77.35,0,0],[78.412,0,0],[78.943,3,0],[79.208,0,0],[79.473,3,0],[79.739,0,0],[80.535,0,0],[82.394,2,0],[82.659,1,0],[83.987,2,0],[84.518,2,0]],"fast":[[0.624,0,0],[0.889,1,0],[1.022,3,0],[1.951,1,0],[2.748,2,0],[3.279,2,0],[3.942,1,0],[4.075,2,0],[5.137,2,0],[5.403,0,0],[6.199,1,0],[6.465,1,0],[6.863,2,0],[6.996,2,0],[7.261,1,0],[8.058,1,0],[8.323,2,0],[8.588,2,0],[9.385,3,0],[9.518,0,0],[9.783,2,0],[10.447,1,0],[10.978,3,0],[11.243,0,0],[11.376,3,0],[11.509,0,0],[11.774,3,0],[12.571,3,0],[13.102,0,0],[13.5,0,0],[14.695,3,0],[15.093,3,0],[15.226,0,0],[15.358,0,0],[16.022,2,0],[16.553,2,0],[16.819,1,0],[17.615,2,0],[18.677,1,0],[18.942,2,0],[19.208,2,0],[19.739,1,0],[20.668,2,0],[20.934,1,0],[21.066,2,0],[22.394,2,0],[22.925,1,0],[23.19,2,0],[23.854,2,0],[24.252,1,0],[24.783,0,0],[25.049,0,0],[25.314,3,0],[25.58,3,0],[26.509,0,0],[26.774,3,0],[27.173,0,0],[27.438,3,0],[27.969,0,0],[28.235,3,0],[28.367,0,0],[28.5,3,0],[28.765,1,0],[29.562,1,0],[29.827,2,0],[30.624,2,0],[31.553,1,0],[31.686,2,0],[32.084,2,0],[32.35,1,0],[33.544,2,0],[33.677,0,0],[33.81,1,0],[34.739,2,0],[35.004,1,0],[35.535,1,0],[35.801,2,0],[36.996,2,0],[37.527,1,0],[37.792,2,0],[39.518,2,0],[39.783,1,0],[40.049,1,0],[40.447,2,0],[41.509,3,0],[41.774,3,0],[42.04,0,0],[42.571,2,0],[42.836,0,0],[43.5,1,0],[43.766,3,0],[44.031,1,0],[44.296,1,0],[44.562,0,0],[45.093,0,0],[45.491,3,0],[45.757,3,0],[46.553,0,0],[46.819,2,0],[47.748,1,0],[48.279,1,0],[48.81,2,0],[49.208,1,0],[49.341,1,0],[49.606,2,0],[50.535,1,0],[50.801,2,0],[51.465,2,0],[51.73,1,0],[53.323,2,0],[53.589,1,0],[54.252,1,0],[54.518,2,0],[55.314,2,0],[56.111,1,0],[56.509,1,0],[56.907,3,0],[57.173,3,0],[57.305,2,0],[57.438,1,0],[58.102,2,0],[58.367,0,0],[58.5,1,0],[59.031,3,0],[59.296,0,0],[59.96,3,0],[60.226,0,0],[60.358,0,0],[60.491,3,0],[61.155,3,0],[62.084,0,0],[62.881,3,0],[63.544,3,0],[64.075,0,0],[64.473,2,0],[65.004,1,0],[65.934,2,0],[66.199,1,0],[66.597,2,0],[66.863,1,0],[68.058,2,0],[68.589,1,0],[68.721,0,0],[69.783,2,0],[70.447,2,0],[70.58,1,0],[70.712,3,1],[71.642,3,0],[71.907,0,0],[72.305,0,0],[72.571,3,0],[72.836,3,0],[73.235,2,0],[73.5,0,0],[73.766,1,0],[74.429,3,0],[74.96,0,0],[75.358,3,0],[75.491,0,0],[75.624,0,0],[75.889,3,0],[76.553,3,0],[77.084,0,0],[77.35,2,0],[78.013,3,0],[78.279,1,0],[79.208,1,0],[80.137,2,0],[80.403,2,0],[81.066,1,0],[81.332,2,0],[82.261,1,0],[82.792,2,0],[83.19,2,0],[83.721,1,0],[83.987,2,0],[84.385,2,0],[84.65,1,0]]};
/* 🎵 (27 Nov 2026, owner: 1 a b c) charts from tools/dance-map/chart3.py: each of the 5 loops lays the arrows out its own way and gets a little busier, long sounds are hold arrows
   ([t,lane,double,hold seconds]), and an Easy and a Hard chart per song. The player who starts the dance picks the level (Settings › Dance level) and both get the same chart;
   a partner on an older version gets the beat5 chart as before. */
const DN_HOLD_BUILD=2026112720,DN_CHARTS6={"steady":{"easy":[[1.595,0,0,0],[3.708,1,0,0],[5.048,2,0,0],[5.843,0,0,0],[7.17,1,0,0],[7.702,0,0,0],[9.02,2,0,0],[10.09,0,0,0],[11.685,1,0,0],[13.543,2,0,0],[14.34,2,0,0],[15.143,1,0,0.58],[16.198,2,0,0],[16.758,1,0,0.766],[18.587,2,0,0],[20.7,1,0,0],[22.038,2,0,0],[22.835,3,0,0],[24.16,1,0,0],[24.692,2,0,0],[26.01,2,0,0],[27.08,1,0,0],[28.675,1,0,0],[30.532,2,0,0],[31.33,2,0,0],[32.133,1,0,0.58],[33.188,2,0,0],[33.767,1,0,0.766],[35.578,2,0,0],[37.69,3,0,0],[39.028,1,0,0],[39.825,1,0,0],[41.153,3,0,0],[41.682,2,0,0],[43.002,2,0,0],[44.072,1,0,0],[45.665,3,0,0],[47.525,2,0,0],[48.322,2,0,0],[49.125,3,0,0.557],[50.18,2,0,0],[50.74,3,0,0.789],[52.57,2,0,0],[54.68,3,0,0],[56.02,0,0,0],[56.818,1,0,0],[58.142,3,0,0],[58.675,0,0,0],[59.992,2,0,0],[61.062,3,0,0],[62.657,3,0,0],[64.515,2,0,0],[65.312,0,0,0],[66.115,3,0,0.58],[67.17,2,0,0],[67.75,3,0,0.766],[69.56,2,0,0],[71.672,0,0,0],[73.01,2,0,0],[73.808,3,0,0],[75.135,0,0,0],[75.665,1,0,0],[76.985,2,0,0],[78.055,3,0,0],[79.647,0,0,0],[81.507,2,0,0],[82.305,2,0,0],[83.108,0,0,0.58],[84.162,2,0,0]],"hard":[[1.595,0,0,0],[3.708,1,0,0],[5.048,2,0,0],[5.843,0,0,0],[6.107,1,0,0.511],[7.17,0,0,0],[7.702,3,0,0],[9.02,2,0,0],[10.09,0,0,0],[10.387,1,0,0.58],[11.33,2,0,0],[11.685,0,0,0],[13.543,2,0,0],[14.34,2,0,0],[14.602,1,0,0],[15.143,0,0,0.58],[16.198,2,0,0.511],[18.587,1,0,0],[20.7,1,0,0],[22.038,2,0,0],[22.835,3,0,0],[23.1,1,0,0.488],[24.16,3,0,0],[24.692,2,0,0],[26.01,2,0,0],[27.08,1,0,0],[28.323,2,0,0],[28.675,1,0,0],[30.532,2,0,0],[31.33,2,0,0],[31.595,1,0,0],[32.133,3,0,0.58],[33.188,2,0,0],[33.767,1,0,0.766],[35.578,2,0,0],[37.69,3,0,0],[39.028,1,0,0],[39.825,1,0,0],[40.09,3,0,0.488],[41.153,1,0,0],[41.682,2,0,0],[43.002,2,0,0],[44.072,1,0,0],[44.37,3,0,0.557],[45.312,2,0,0],[45.665,1,0,0],[47.525,2,0,0],[48.322,2,0,0],[48.585,3,0,0],[49.125,1,0,0.557],[50.18,2,0,0.511],[52.57,3,0,0],[54.68,3,0,0],[56.02,0,0,0],[56.818,1,0,0],[57.083,3,0,0.511],[58.142,0,0,0],[58.675,1,0,0],[59.992,2,0,0],[61.062,3,0,0],[61.343,3,0,0.58],[62.3,2,0,0],[62.657,0,0,0],[64.515,2,0,0],[65.312,0,0,0],[65.578,3,0,0],[66.115,0,0,0.58],[67.17,2,0,0.511],[69.56,0,0,0],[71.672,0,0,0],[73.01,2,0,0],[73.808,3,0,0],[74.073,0,0,0.511],[75.135,1,0,0],[75.665,3,0,0],[76.985,2,0,0],[78.055,3,0,0],[78.353,0,0,0.58],[79.295,2,0,0],[79.647,3,0,0],[81.507,2,0,0],[82.305,2,0,0],[82.567,0,0,0],[83.108,1,0,0.58],[84.162,2,0,0.488]]},"fast":{"easy":[[1.595,0,0,0],[3.708,1,0,0],[5.048,2,0,0],[5.843,0,0,0],[7.17,1,0,0],[7.702,0,0,0],[9.02,2,0,0],[10.09,0,0,0],[11.685,1,0,0],[13.543,2,0,0],[14.34,2,0,0],[15.143,1,0,0.58],[16.198,2,0,0],[16.758,1,0,0.766],[18.587,2,0,0],[20.7,1,0,0],[22.038,2,0,0],[22.835,3,0,0],[24.16,1,0,0],[24.692,2,0,0],[26.01,2,0,0],[27.08,1,0,0],[28.675,1,0,0],[30.532,2,0,0],[31.33,2,0,0],[32.133,1,0,0.58],[33.188,2,0,0],[33.767,1,0,0.743],[35.498,2,0,0],[37.487,3,0,0],[38.745,2,0,0],[39.49,1,0,0],[40.745,3,0,0],[41.255,2,0,0],[42.502,2,0,0],[43.51,1,0,0],[45.005,3,0,0],[46.76,2,0,0],[47.523,1,0,0],[48.27,3,0,0.557],[49.27,2,0,0],[49.82,3,0,0.673],[51.43,2,0,0],[53.325,3,0,0],[54.523,2,0,0],[55.242,0,0,0],[56.42,3,0,0],[56.89,1,0,0],[58.078,2,0,0],[59.028,1,0,0],[60.445,3,0,0],[62.108,2,0,0],[62.81,3,0,0],[63.532,3,0,0.557],[64.485,0,0,0],[66.6,2,0,0],[68.495,0,0,0],[69.692,1,0,0],[70.412,3,0,0],[71.59,0,0,0],[72.062,2,0,0],[73.248,2,0,0],[74.198,3,0,0],[75.615,0,0,0],[77.278,2,0,0],[77.983,2,0,0],[79.655,1,0,0],[81.772,0,0,0],[83.668,0,0,0]],"hard":[[0.8,0,0,0],[1.595,1,0,0],[2.66,1,0,0],[3.708,2,0,0],[5.048,2,1,0],[5.843,0,0,0],[6.107,1,0,0.511],[7.17,0,1,0],[7.702,3,0,0],[8.268,0,0,0],[9.02,2,0,0],[9.295,1,0,0],[10.09,0,0,0],[10.387,1,0,0.58],[11.33,2,0,0],[11.685,0,0,0],[13.543,2,0,0],[14.34,2,0,0],[14.602,1,0,0],[15.143,0,0,0.58],[16.198,2,0,0.511],[17.79,2,0,0],[18.587,1,0,0],[19.65,1,0,0],[20.7,2,0,0],[22.038,2,1,0],[22.835,3,0,0],[23.1,1,0,0.488],[24.16,3,1,0],[24.692,2,0,0],[25.267,1,0,0],[26.01,2,0,0],[26.285,1,0,0],[27.08,1,0,0],[27.823,2,0,0],[28.323,2,0,0],[28.675,3,0,0],[30.532,2,0,0],[31.33,2,0,0],[31.595,1,0,0],[32.133,3,0,0.58],[33.188,2,0,0],[33.767,1,0,0.743],[34.74,2,0,0],[35.498,3,0,0],[36.498,3,0,0],[36.742,1,0,0],[37.487,3,0,0],[38.745,2,1,0],[39.49,1,0,0],[39.745,3,0,0.464],[40.745,1,1,0],[41.255,2,0,0],[41.8,3,0,0],[42.502,2,0,0],[42.748,3,0,0],[43.51,1,0,0],[43.782,3,0,0.534],[44.678,2,0,0],[45.005,1,0,0],[46.042,1,0,0],[46.76,2,0,0],[47.523,1,1,0],[47.758,3,0,0],[48.27,1,0,0.557],[49.27,2,0,0.488],[51.43,3,1,0],[52.385,3,0,0],[53.325,2,0,0],[54.523,2,0,0],[55.242,0,0,0],[55.472,3,0,0],[56.42,3,0,0],[56.89,1,0,0],[57.398,2,0,0],[58.078,2,0,0],[58.31,3,0,0],[59.028,1,0,0],[59.292,3,0,0.488],[60.133,2,0,0],[60.445,0,0,0],[61.428,1,0,0],[62.108,2,0,0],[62.81,3,0,0],[63.045,3,0,0],[63.532,0,0,0.557],[64.485,1,0,0],[64.825,3,0,0],[65.895,2,0,0],[66.6,0,1,0],[67.558,1,0,0],[68.495,2,0,0],[69.692,1,0,0],[69.925,3,0,0],[70.412,0,0,0],[70.642,0,0,0.464],[71.59,1,0,0],[72.062,2,0,0],[72.575,0,0,0],[73.248,2,0,0],[73.48,0,0,0],[74.198,1,0,0],[74.445,2,0,0],[74.868,2,0,0],[75.302,1,0,0],[75.615,3,0,0],[77.278,2,0,0],[77.983,2,0,0],[78.215,0,0,0],[78.705,2,0,0.511],[79.655,2,0,0],[79.97,3,0,0],[81.067,2,0,0],[81.772,0,0,0],[82.728,0,0,0],[82.968,2,0,0],[83.668,0,0,0],[83.918,0,0,0]]}};
/* 🎵 3 Dec 2026 (owner): the song list. A round id 'beat7'+song+speed+level+'-' names its song (a = Alley Cat, p = Piecemeal);
   a partner on an older version gets Alley Cat on the beat6 ids as before. Piecemeal: tools/dance-lab/tools/build-song.py + tools/dance-map/chart3.py */
const DN_SONG_BUILD=2026120301,DN_PM_LOOP={"bpm":100.0,"firstBeat":0.0,"beats":48,"duration":85,"preroll":1.5,"profiles":{"steady":{"src":"music/piecemeal-round-steady.mp3","segments":[[0.0,28.8,1],[28.8,57.6,1],[57.6,85.0,1]],"accents":[[0.575,36,"snare"],[0.6125,38,"snare"],[0.7225,17,"melody"],[0.7675,14,"melody"],[0.9225,13,"kick"],[1.0075,13,"kick"],[1.2,100,"melody"],[1.32,31,"snare"],[1.38,17,"melody"],[1.4925,60,"snare"],[1.64,19,"melody"],[1.695,20,"snare"],[1.8025,28,"snare"],[1.965,15,"snare"],[2.07,25,"melody"],[2.1425,12,"kick"],[2.225,11,"kick"],[2.4,100,"melody"],[2.495,13,"kick"],[2.5625,16,"melody"],[2.695,12,"melody"],[2.7325,11,"kick"],[2.8675,23,"snare"],[3.005,18,"snare"],[3.1225,16,"melody"],[3.25,18,"snare"],[3.305,46,"kick"],[3.6025,19,"kick"],[3.64,23,"snare"],[3.73,19,"snare"],[3.85,30,"snare"],[3.8975,79,"snare"],[4.1,58,"snare"],[4.1525,35,"snare"],[4.2,82,"snare"],[4.3975,75,"melody"],[4.5125,25,"melody"],[4.64,25,"snare"],[4.7625,29,"snare"],[4.8025,90,"melody"],[4.9075,17,"snare"],[4.94,27,"melody"],[4.9775,23,"snare"],[5.06,24,"kick"],[5.1125,17,"melody"],[5.2325,24,"snare"],[5.2775,15,"snare"],[5.4125,47,"snare"],[5.435,17,"kick"],[5.5225,16,"melody"],[5.57,12,"melody"],[5.8175,11,"kick"],[6.0,100,"melody"],[6.12,33,"snare"],[6.18,16,"melody"],[6.3,71,"snare"],[6.4425,12,"melody"],[6.605,33,"melody"],[6.7325,21,"melody"],[6.7925,18,"melody"],[6.8975,12,"kick"],[7.2,100,"melody"],[7.39,30,"melody"],[7.515,21,"kick"],[7.6125,15,"melody"],[7.66,15,"melody"],[7.6975,96,"snare"],[7.785,21,"melody"],[7.8425,12,"snare"],[7.935,18,"kick"],[8.1,93,"melody"],[8.2325,25,"snare"],[8.265,19,"snare"],[8.36,19,"snare"],[8.3975,25,"snare"],[8.44,25,"snare"],[8.5325,22,"snare"],[8.5675,22,"melody"],[8.685,29,"snare"],[8.8025,36,"melody"],[8.995,20,"snare"],[9.0275,21,"kick"],[9.1975,30,"snare"],[9.2425,17,"melody"],[9.32,12,"melody"],[9.425,25,"snare"],[9.4975,27,"melody"],[9.605,65,"melody"],[9.7075,25,"snare"],[9.7425,25,"melody"],[9.7775,20,"snare"],[9.86,23,"melody"],[9.905,15,"melody"],[10.0325,23,"snare"],[10.0675,27,"snare"],[10.2125,33,"snare"],[10.3325,13,"kick"],[10.8,100,"melody"],[10.92,32,"snare"],[10.98,18,"snare"],[11.0925,59,"melody"],[11.2425,21,"melody"],[11.385,28,"melody"],[11.565,17,"snare"],[11.67,22,"kick"],[11.7425,12,"kick"],[11.8475,12,"melody"],[11.965,11,"kick"],[12.0,100,"melody"],[12.1175,13,"kick"],[12.1625,20,"melody"],[12.295,11,"melody"],[12.405,19,"melody"],[12.4775,12,"kick"],[12.5775,22,"melody"],[12.6025,20,"melody"],[12.85,19,"snare"],[12.905,42,"kick"],[13.02,20,"snare"],[13.2025,17,"kick"],[13.24,26,"snare"],[13.33,17,"snare"],[13.4975,87,"snare"],[13.675,41,"snare"],[13.8,81,"snare"],[13.995,69,"melody"],[14.0575,39,"snare"],[14.1125,26,"melody"],[14.24,24,"snare"],[14.365,29,"snare"],[14.4025,90,"melody"],[14.5075,19,"snare"],[14.54,26,"snare"],[14.5775,21,"snare"],[14.66,18,"kick"],[14.7125,19,"melody"],[14.8325,20,"snare"],[14.9775,33,"snare"],[15.0125,34,"snare"],[15.1225,16,"melody"],[15.17,13,"melody"],[15.6,100,"melody"],[15.72,31,"snare"],[15.8,48,"snare"],[15.8525,43,"snare"],[15.9075,50,"snare"],[16.0475,10,"kick"],[16.2075,30,"snare"],[16.32,16,"melody"],[16.38,15,"melody"],[16.6175,27,"melody"],[16.8,100,"melody"],[16.955,24,"melody"],[16.985,19,"melody"],[17.115,25,"kick"],[17.215,13,"kick"],[17.2975,100,"snare"],[17.4025,14,"kick"],[17.4375,13,"snare"],[17.535,17,"kick"],[17.7,100,"melody"],[17.8425,21,"kick"],[18.01,18,"kick"],[18.1025,23,"kick"],[18.1975,84,"snare"],[18.2725,30,"snare"],[18.305,53,"snare"],[18.4,24,"snare"],[18.5,55,"snare"],[18.605,27,"snare"],[18.7975,42,"snare"],[18.85,12,"kick"],[18.9025,28,"snare"],[19.03,14,"kick"],[19.21,53,"snare"],[19.325,25,"snare"],[19.3575,22,"snare"],[19.505,24,"snare"],[19.615,17,"snare"],[19.6525,21,"snare"],[19.7,34,"melody"],[19.7575,20,"melody"],[19.795,34,"snare"],[19.9225,22,"kick"],[19.965,11,"melody"],[20.215,13,"melody"],[20.36,14,"melody"],[20.4,100,"melody"],[20.52,32,"snare"],[20.58,18,"snare"],[20.6925,59,"snare"],[20.8425,27,"melody"],[20.895,13,"snare"],[21.0025,30,"snare"],[21.0475,24,"kick"],[21.165,12,"snare"],[21.27,24,"melody"],[21.425,12,"kick"],[21.6,100,"melody"],[21.7125,15,"kick"],[21.7725,15,"kick"],[21.8575,19,"melody"],[21.895,13,"snare"],[21.95,15,"melody"],[22.005,17,"melody"],[22.0975,15,"melody"],[22.305,16,"melody"],[22.45,14,"snare"],[22.505,44,"kick"],[22.62,16,"snare"],[22.8025,14,"snare"],[22.93,22,"snare"],[23.0975,77,"snare"],[23.3,56,"snare"],[23.3525,35,"snare"],[23.4,81,"snare"],[23.5975,80,"snare"],[23.6675,29,"snare"],[23.7025,75,"melody"],[23.815,18,"snare"],[23.8975,88,"melody"],[24.0025,100,"melody"],[24.105,16,"snare"],[24.1425,19,"snare"],[24.2575,17,"melody"],[24.305,65,"snare"],[24.455,24,"melody"],[24.5,38,"snare"],[24.5575,25,"snare"],[24.5925,14,"melody"],[24.905,83,"melody"],[25.055,16,"kick"],[25.2,100,"melody"],[25.32,33,"snare"],[25.38,19,"snare"],[25.5,66,"snare"],[25.615,12,"melody"],[25.6525,24,"melody"],[25.75,19,"kick"],[25.8,51,"snare"],[25.9025,16,"melody"],[26.105,25,"melody"],[26.3,76,"melody"],[26.4,100,"melody"],[26.57,34,"melody"],[26.715,27,"kick"],[26.8175,14,"melody"],[26.86,16,"kick"],[26.8975,100,"snare"],[26.985,22,"melody"],[27.135,18,"kick"],[27.3,91,"melody"],[27.4075,22,"snare"],[27.475,20,"snare"],[27.5625,20,"snare"],[27.5975,27,"snare"],[27.6425,29,"melody"],[27.715,25,"kick"],[27.8875,22,"snare"],[28.04,24,"kick"],[28.0975,94,"snare"],[28.2275,25,"snare"],[28.31,19,"kick"],[28.3475,19,"snare"],[28.3825,25,"melody"],[28.455,29,"snare"],[28.52,16,"melody"],[28.63,23,"snare"],[28.8025,78,"kick"],[28.905,15,"snare"],[28.9425,31,"snare"],[28.9775,21,"snare"],[29.06,22,"kick"],[29.1125,15,"kick"],[29.2325,22,"snare"],[29.375,36,"snare"],[29.4125,38,"snare"],[29.5225,17,"melody"],[29.5675,14,"melody"],[29.7225,13,"kick"],[29.8075,13,"kick"],[30.0,100,"melody"],[30.12,31,"snare"],[30.18,17,"melody"],[30.2925,60,"snare"],[30.44,19,"melody"],[30.495,20,"snare"],[30.6025,28,"snare"],[30.765,15,"snare"],[30.87,25,"melody"],[30.9425,12,"kick"],[31.025,11,"kick"],[31.2,100,"melody"],[31.3125,13,"kick"],[31.3625,16,"melody"],[31.495,12,"melody"],[31.6675,23,"snare"],[31.805,18,"snare"],[31.9225,16,"melody"],[32.05,18,"snare"],[32.105,46,"kick"],[32.4025,19,"kick"],[32.44,23,"snare"],[32.53,19,"snare"],[32.65,30,"snare"],[32.6975,79,"snare"],[32.9,58,"snare"],[32.9525,35,"snare"],[33.0,82,"snare"],[33.1975,75,"melody"],[33.3125,25,"melody"],[33.44,25,"snare"],[33.5625,29,"snare"],[33.6025,90,"melody"],[33.7075,17,"snare"],[33.74,27,"melody"],[33.7775,23,"snare"],[33.86,24,"kick"],[33.9125,17,"melody"],[34.0325,24,"snare"],[34.0775,15,"snare"],[34.2125,47,"snare"],[34.2375,17,"kick"],[34.3225,16,"melody"],[34.37,12,"melody"],[34.6175,11,"kick"],[34.8,100,"melody"],[34.92,33,"snare"],[34.98,16,"melody"],[35.1,71,"snare"],[35.2425,12,"melody"],[35.405,33,"melody"],[35.5325,21,"melody"],[35.5925,18,"melody"],[35.6975,12,"kick"],[36.0,100,"melody"],[36.19,30,"melody"],[36.315,21,"kick"],[36.4125,15,"melody"],[36.46,15,"melody"],[36.4975,96,"snare"],[36.585,21,"melody"],[36.645,12,"snare"],[36.735,18,"kick"],[36.9,93,"melody"],[37.0325,25,"snare"],[37.065,19,"snare"],[37.16,19,"snare"],[37.1975,25,"snare"],[37.24,25,"snare"],[37.3325,22,"snare"],[37.3675,22,"melody"],[37.485,29,"snare"],[37.6025,36,"melody"],[37.795,20,"snare"],[37.8275,21,"kick"],[37.9975,30,"snare"],[38.0425,17,"melody"],[38.12,12,"melody"],[38.225,25,"snare"],[38.2975,27,"melody"],[38.4025,65,"melody"],[38.5075,25,"snare"],[38.5425,25,"melody"],[38.5775,20,"snare"],[38.66,23,"melody"],[38.705,15,"melody"],[38.8325,23,"snare"],[38.8675,27,"snare"],[39.0125,33,"snare"],[39.1325,13,"kick"],[39.6,100,"melody"],[39.72,32,"snare"],[39.78,18,"snare"],[39.8925,59,"melody"],[40.0425,21,"melody"],[40.185,28,"melody"],[40.3275,17,"snare"],[40.47,22,"kick"],[40.5425,12,"kick"],[40.6475,12,"melody"],[40.765,11,"kick"],[40.8,100,"melody"],[40.9175,13,"kick"],[40.9625,20,"melody"],[41.095,11,"melody"],[41.205,19,"melody"],[41.2675,12,"kick"],[41.3775,22,"melody"],[41.4025,20,"melody"],[41.65,19,"snare"],[41.705,42,"kick"],[41.82,20,"snare"],[42.0025,17,"kick"],[42.04,26,"snare"],[42.13,17,"snare"],[42.2975,87,"snare"],[42.475,41,"snare"],[42.6,81,"snare"],[42.795,69,"melody"],[42.8575,39,"snare"],[42.9125,26,"melody"],[43.04,24,"snare"],[43.165,29,"snare"],[43.2025,90,"melody"],[43.3075,19,"snare"],[43.34,26,"snare"],[43.3775,21,"snare"],[43.46,18,"kick"],[43.5125,19,"melody"],[43.6325,20,"snare"],[43.7775,33,"snare"],[43.8125,34,"snare"],[43.9225,16,"melody"],[43.97,13,"melody"],[44.4,100,"melody"],[44.52,31,"snare"],[44.6,48,"snare"],[44.6525,43,"snare"],[44.7075,50,"snare"],[44.8475,10,"kick"],[45.0075,30,"snare"],[45.12,16,"melody"],[45.18,15,"melody"],[45.4175,27,"melody"],[45.6,100,"melody"],[45.755,24,"melody"],[45.785,19,"melody"],[45.915,25,"kick"],[46.015,13,"kick"],[46.0975,100,"snare"],[46.2025,14,"kick"],[46.2375,13,"snare"],[46.335,17,"kick"],[46.5,100,"melody"],[46.6425,21,"kick"],[46.81,18,"kick"],[46.9025,23,"kick"],[46.9975,84,"snare"],[47.0725,30,"snare"],[47.105,53,"snare"],[47.2,24,"snare"],[47.3,55,"snare"],[47.405,27,"snare"],[47.5975,42,"snare"],[47.65,12,"kick"],[47.7025,28,"snare"],[47.83,14,"kick"],[48.01,53,"snare"],[48.125,25,"snare"],[48.1575,22,"snare"],[48.305,24,"snare"],[48.415,17,"snare"],[48.4525,21,"snare"],[48.5,34,"melody"],[48.5575,20,"melody"],[48.595,34,"snare"],[48.7225,22,"kick"],[48.765,11,"melody"],[49.015,13,"melody"],[49.16,14,"melody"],[49.2,100,"melody"],[49.32,32,"snare"],[49.38,18,"snare"],[49.4925,59,"snare"],[49.6425,27,"melody"],[49.695,13,"snare"],[49.8025,30,"snare"],[49.8475,24,"kick"],[49.965,12,"snare"],[50.07,24,"melody"],[50.225,12,"kick"],[50.4,100,"melody"],[50.5125,15,"kick"],[50.5725,15,"kick"],[50.6575,19,"melody"],[50.695,13,"snare"],[50.75,15,"melody"],[50.805,17,"melody"],[50.8975,15,"melody"],[51.0875,16,"melody"],[51.25,14,"snare"],[51.305,44,"kick"],[51.42,16,"snare"],[51.6025,14,"snare"],[51.73,22,"snare"],[51.8975,77,"snare"],[52.1,56,"snare"],[52.1525,35,"snare"],[52.2,81,"snare"],[52.3975,80,"snare"],[52.4675,29,"snare"],[52.5025,75,"melody"],[52.615,18,"snare"],[52.6975,88,"melody"],[52.8025,100,"melody"],[52.905,16,"snare"],[52.9425,19,"snare"],[53.0575,17,"melody"],[53.105,65,"snare"],[53.255,24,"melody"],[53.3,38,"snare"],[53.3575,25,"snare"],[53.3925,14,"melody"],[53.705,83,"melody"],[53.855,16,"kick"],[54.0,100,"melody"],[54.12,33,"snare"],[54.18,19,"snare"],[54.3,66,"snare"],[54.415,12,"melody"],[54.4525,24,"melody"],[54.55,19,"kick"],[54.6,51,"snare"],[54.7025,16,"melody"],[54.905,25,"melody"],[55.1,76,"melody"],[55.2,100,"melody"],[55.37,34,"melody"],[55.515,27,"kick"],[55.615,14,"melody"],[55.66,16,"kick"],[55.6975,100,"snare"],[55.785,22,"melody"],[55.935,18,"kick"],[56.1,91,"melody"],[56.2075,22,"snare"],[56.275,20,"snare"],[56.3625,20,"snare"],[56.3975,27,"snare"],[56.4425,29,"melody"],[56.515,25,"kick"],[56.6875,22,"snare"],[56.84,24,"kick"],[56.8975,94,"snare"],[57.0275,25,"snare"],[57.11,19,"kick"],[57.1475,19,"snare"],[57.1825,25,"melody"],[57.255,29,"snare"],[57.375,16,"melody"],[57.43,23,"snare"],[57.6025,78,"kick"],[57.705,15,"snare"],[57.7425,31,"snare"],[57.7775,21,"snare"],[57.86,22,"kick"],[57.9125,15,"kick"],[58.0325,22,"snare"],[58.175,36,"snare"],[58.2125,38,"snare"],[58.3225,17,"melody"],[58.3675,14,"melody"],[58.5225,13,"kick"],[58.6075,13,"kick"],[58.8,100,"melody"],[58.92,31,"snare"],[58.98,17,"melody"],[59.0925,60,"snare"],[59.24,19,"melody"],[59.295,20,"snare"],[59.4025,28,"snare"],[59.565,15,"snare"],[59.67,25,"melody"],[59.7425,12,"kick"],[59.825,11,"kick"],[60.0,100,"melody"],[60.095,13,"kick"],[60.1625,16,"melody"],[60.295,12,"melody"],[60.3325,11,"kick"],[60.4675,23,"snare"],[60.605,18,"snare"],[60.7225,16,"melody"],[60.85,18,"snare"],[60.905,46,"kick"],[61.2025,19,"kick"],[61.24,23,"snare"],[61.33,19,"snare"],[61.45,30,"snare"],[61.4975,79,"snare"],[61.7,58,"snare"],[61.7525,35,"snare"],[61.8,82,"snare"],[61.9975,75,"melody"],[62.1125,25,"melody"],[62.24,25,"snare"],[62.3625,29,"snare"],[62.4025,90,"melody"],[62.5075,17,"snare"],[62.54,27,"melody"],[62.5775,23,"snare"],[62.66,24,"kick"],[62.7125,17,"melody"],[62.8325,24,"snare"],[62.8775,15,"snare"],[63.0125,47,"snare"],[63.035,17,"kick"],[63.1225,16,"melody"],[63.17,12,"melody"],[63.4175,11,"kick"],[63.6,100,"melody"],[63.72,33,"snare"],[63.78,16,"melody"],[63.9,71,"snare"],[64.0425,12,"melody"],[64.205,33,"melody"],[64.3325,21,"melody"],[64.3925,18,"melody"],[64.4975,12,"kick"],[64.8,100,"melody"],[64.99,30,"melody"],[65.115,21,"kick"],[65.2125,15,"melody"],[65.26,15,"melody"],[65.2975,96,"snare"],[65.385,21,"melody"],[65.4425,12,"snare"],[65.535,18,"kick"],[65.7,93,"melody"],[65.8325,25,"snare"],[65.865,19,"snare"],[65.96,19,"snare"],[65.9975,25,"snare"],[66.04,25,"snare"],[66.1325,22,"snare"],[66.1675,22,"melody"],[66.285,29,"snare"],[66.4025,36,"melody"],[66.595,20,"snare"],[66.6275,21,"kick"],[66.7975,30,"snare"],[66.8425,17,"melody"],[66.92,12,"melody"],[67.025,25,"snare"],[67.0975,27,"melody"],[67.205,65,"melody"],[67.3075,25,"snare"],[67.3425,25,"melody"],[67.3775,20,"snare"],[67.46,23,"melody"],[67.505,15,"melody"],[67.6325,23,"snare"],[67.6675,27,"snare"],[67.8125,33,"snare"],[67.9325,13,"kick"],[68.4,100,"melody"],[68.52,32,"snare"],[68.58,18,"snare"],[68.6925,59,"melody"],[68.8425,21,"melody"],[68.985,28,"melody"],[69.165,17,"snare"],[69.27,22,"kick"],[69.3425,12,"kick"],[69.4475,12,"melody"],[69.565,11,"kick"],[69.6,100,"melody"],[69.7175,13,"kick"],[69.7625,20,"melody"],[69.895,11,"melody"],[70.005,19,"melody"],[70.0775,12,"kick"],[70.1775,22,"melody"],[70.2025,20,"melody"],[70.45,19,"snare"],[70.505,42,"kick"],[70.62,20,"snare"],[70.8025,17,"kick"],[70.84,26,"snare"],[70.93,17,"snare"],[71.0975,87,"snare"],[71.275,41,"snare"],[71.4,81,"snare"],[71.595,69,"melody"],[71.6575,39,"snare"],[71.7125,26,"melody"],[71.84,24,"snare"],[71.965,29,"snare"],[72.0025,90,"melody"],[72.1075,19,"snare"],[72.14,26,"snare"],[72.1775,21,"snare"],[72.26,18,"kick"],[72.3125,19,"melody"],[72.4325,20,"snare"],[72.5775,33,"snare"],[72.6125,34,"snare"],[72.7225,16,"melody"],[72.77,13,"melody"],[73.2,100,"melody"],[73.32,31,"snare"],[73.4,48,"snare"],[73.4525,43,"snare"],[73.5075,50,"snare"],[73.6475,10,"kick"],[73.8075,30,"snare"],[73.92,16,"melody"],[73.98,15,"melody"],[74.2175,27,"melody"],[74.4,100,"melody"],[74.555,24,"melody"],[74.585,19,"melody"],[74.715,25,"kick"],[74.815,13,"kick"],[74.8975,100,"snare"],[75.0025,14,"kick"],[75.0375,13,"snare"],[75.135,17,"kick"],[75.3,100,"melody"],[75.4425,21,"kick"],[75.61,18,"kick"],[75.7025,23,"kick"],[75.7975,84,"snare"],[75.8725,30,"snare"],[75.905,53,"snare"],[76.0,24,"snare"],[76.1,55,"snare"],[76.205,27,"snare"],[76.3975,42,"snare"],[76.45,12,"kick"],[76.5025,28,"snare"],[76.63,14,"kick"],[76.81,53,"snare"],[76.925,25,"snare"],[76.9575,22,"snare"],[77.105,24,"snare"],[77.215,17,"snare"],[77.2525,21,"snare"],[77.3,34,"melody"],[77.3575,20,"melody"],[77.395,34,"snare"],[77.5225,22,"kick"],[77.565,11,"melody"],[77.815,13,"melody"],[77.96,14,"melody"],[78.0,100,"melody"],[78.12,32,"snare"],[78.18,18,"snare"],[78.2925,59,"snare"],[78.4425,27,"melody"],[78.495,13,"snare"],[78.6025,30,"snare"],[78.6475,24,"kick"],[78.765,12,"snare"],[78.87,24,"melody"],[79.025,12,"kick"],[79.2,100,"melody"],[79.3125,15,"kick"],[79.3725,15,"kick"],[79.4575,19,"melody"],[79.495,13,"snare"],[79.55,15,"melody"],[79.605,17,"melody"],[79.6975,15,"melody"],[79.905,16,"melody"],[80.05,14,"snare"],[80.105,44,"kick"],[80.22,16,"snare"],[80.4025,14,"snare"],[80.53,22,"snare"],[80.6975,77,"snare"],[80.9,56,"snare"],[80.9525,35,"snare"],[81.0,81,"snare"],[81.1975,80,"snare"],[81.2675,29,"snare"],[81.3025,75,"melody"],[81.415,18,"snare"],[81.4975,88,"melody"],[81.6025,100,"melody"],[81.705,16,"snare"],[81.7425,19,"snare"],[81.8575,17,"melody"],[81.905,65,"snare"],[82.055,24,"melody"],[82.1,38,"snare"],[82.1575,25,"snare"],[82.1925,14,"melody"],[82.505,83,"melody"],[82.655,16,"kick"],[82.8,100,"melody"],[82.92,33,"snare"],[82.98,19,"snare"],[83.1,66,"snare"],[83.215,12,"melody"],[83.2525,24,"melody"],[83.35,19,"kick"],[83.4,51,"snare"],[83.5025,16,"melody"],[83.705,25,"melody"],[83.9,76,"melody"],[84.0,100,"melody"],[84.17,34,"melody"],[84.315,27,"kick"],[84.4175,14,"melody"],[84.46,16,"kick"],[84.4975,100,"snare"]]},"fast":{"src":"music/piecemeal-round-fast.mp3","segments":[[0.0,28.8,1],[28.8,57.6,1],[57.6,84.769819,1.06],[84.769819,85.0,1.12]],"accents":[[0.575,36,"snare"],[0.6125,38,"snare"],[0.7225,17,"melody"],[0.7675,14,"melody"],[0.9225,13,"kick"],[1.0075,13,"kick"],[1.2,100,"melody"],[1.32,31,"snare"],[1.38,17,"melody"],[1.4925,60,"snare"],[1.64,19,"melody"],[1.695,20,"snare"],[1.8025,28,"snare"],[1.965,15,"snare"],[2.07,25,"melody"],[2.1425,12,"kick"],[2.225,11,"kick"],[2.4,100,"melody"],[2.495,13,"kick"],[2.5625,16,"melody"],[2.695,12,"melody"],[2.7325,11,"kick"],[2.8675,23,"snare"],[3.005,18,"snare"],[3.1225,16,"melody"],[3.25,18,"snare"],[3.305,46,"kick"],[3.6025,19,"kick"],[3.64,23,"snare"],[3.73,19,"snare"],[3.85,30,"snare"],[3.8975,79,"snare"],[4.1,58,"snare"],[4.1525,35,"snare"],[4.2,82,"snare"],[4.3975,75,"melody"],[4.5125,25,"melody"],[4.64,25,"snare"],[4.7625,29,"snare"],[4.8025,90,"melody"],[4.9075,17,"snare"],[4.94,27,"melody"],[4.9775,23,"snare"],[5.06,24,"kick"],[5.1125,17,"melody"],[5.2325,24,"snare"],[5.2775,15,"snare"],[5.4125,47,"snare"],[5.435,17,"kick"],[5.5225,16,"melody"],[5.57,12,"melody"],[5.8175,11,"kick"],[6.0,100,"melody"],[6.12,33,"snare"],[6.18,16,"melody"],[6.3,71,"snare"],[6.4425,12,"melody"],[6.605,33,"melody"],[6.7325,21,"melody"],[6.7925,18,"melody"],[6.8975,12,"kick"],[7.2,100,"melody"],[7.39,30,"melody"],[7.515,21,"kick"],[7.6125,15,"melody"],[7.66,15,"melody"],[7.6975,96,"snare"],[7.785,21,"melody"],[7.8425,12,"snare"],[7.935,18,"kick"],[8.1,93,"melody"],[8.2325,25,"snare"],[8.265,19,"snare"],[8.36,19,"snare"],[8.3975,25,"snare"],[8.44,25,"snare"],[8.5325,22,"snare"],[8.5675,22,"melody"],[8.685,29,"snare"],[8.8025,36,"melody"],[8.995,20,"snare"],[9.0275,21,"kick"],[9.1975,30,"snare"],[9.2425,17,"melody"],[9.32,12,"melody"],[9.425,25,"snare"],[9.4975,27,"melody"],[9.605,65,"melody"],[9.7075,25,"snare"],[9.7425,25,"melody"],[9.7775,20,"snare"],[9.86,23,"melody"],[9.905,15,"melody"],[10.0325,23,"snare"],[10.0675,27,"snare"],[10.2125,33,"snare"],[10.3325,13,"kick"],[10.8,100,"melody"],[10.92,32,"snare"],[10.98,18,"snare"],[11.0925,59,"melody"],[11.2425,21,"melody"],[11.385,28,"melody"],[11.565,17,"snare"],[11.67,22,"kick"],[11.7425,12,"kick"],[11.8475,12,"melody"],[11.965,11,"kick"],[12.0,100,"melody"],[12.1175,13,"kick"],[12.1625,20,"melody"],[12.295,11,"melody"],[12.405,19,"melody"],[12.4775,12,"kick"],[12.5775,22,"melody"],[12.6025,20,"melody"],[12.85,19,"snare"],[12.905,42,"kick"],[13.02,20,"snare"],[13.2025,17,"kick"],[13.24,26,"snare"],[13.33,17,"snare"],[13.4975,87,"snare"],[13.675,41,"snare"],[13.8,81,"snare"],[13.995,69,"melody"],[14.0575,39,"snare"],[14.1125,26,"melody"],[14.24,24,"snare"],[14.365,29,"snare"],[14.4025,90,"melody"],[14.5075,19,"snare"],[14.54,26,"snare"],[14.5775,21,"snare"],[14.66,18,"kick"],[14.7125,19,"melody"],[14.8325,20,"snare"],[14.9775,33,"snare"],[15.0125,34,"snare"],[15.1225,16,"melody"],[15.17,13,"melody"],[15.6,100,"melody"],[15.72,31,"snare"],[15.8,48,"snare"],[15.8525,43,"snare"],[15.9075,50,"snare"],[16.0475,10,"kick"],[16.2075,30,"snare"],[16.32,16,"melody"],[16.38,15,"melody"],[16.6175,27,"melody"],[16.8,100,"melody"],[16.955,24,"melody"],[16.985,19,"melody"],[17.115,25,"kick"],[17.215,13,"kick"],[17.2975,100,"snare"],[17.4025,14,"kick"],[17.4375,13,"snare"],[17.535,17,"kick"],[17.7,100,"melody"],[17.8425,21,"kick"],[18.01,18,"kick"],[18.1025,23,"kick"],[18.1975,84,"snare"],[18.2725,30,"snare"],[18.305,53,"snare"],[18.4,24,"snare"],[18.5,55,"snare"],[18.605,27,"snare"],[18.7975,42,"snare"],[18.85,12,"kick"],[18.9025,28,"snare"],[19.03,14,"kick"],[19.21,53,"snare"],[19.325,25,"snare"],[19.3575,22,"snare"],[19.505,24,"snare"],[19.615,17,"snare"],[19.6525,21,"snare"],[19.7,34,"melody"],[19.7575,20,"melody"],[19.795,34,"snare"],[19.9225,22,"kick"],[19.965,11,"melody"],[20.215,13,"melody"],[20.36,14,"melody"],[20.4,100,"melody"],[20.52,32,"snare"],[20.58,18,"snare"],[20.6925,59,"snare"],[20.8425,27,"melody"],[20.895,13,"snare"],[21.0025,30,"snare"],[21.0475,24,"kick"],[21.165,12,"snare"],[21.27,24,"melody"],[21.425,12,"kick"],[21.6,100,"melody"],[21.7125,15,"kick"],[21.7725,15,"kick"],[21.8575,19,"melody"],[21.895,13,"snare"],[21.95,15,"melody"],[22.005,17,"melody"],[22.0975,15,"melody"],[22.305,16,"melody"],[22.45,14,"snare"],[22.505,44,"kick"],[22.62,16,"snare"],[22.8025,14,"snare"],[22.93,22,"snare"],[23.0975,77,"snare"],[23.3,56,"snare"],[23.3525,35,"snare"],[23.4,81,"snare"],[23.5975,80,"snare"],[23.6675,29,"snare"],[23.7025,75,"melody"],[23.815,18,"snare"],[23.8975,88,"melody"],[24.0025,100,"melody"],[24.105,16,"snare"],[24.1425,19,"snare"],[24.2575,17,"melody"],[24.305,65,"snare"],[24.455,24,"melody"],[24.5,38,"snare"],[24.5575,25,"snare"],[24.5925,14,"melody"],[24.905,83,"melody"],[25.055,16,"kick"],[25.2,100,"melody"],[25.32,33,"snare"],[25.38,19,"snare"],[25.5,66,"snare"],[25.615,12,"melody"],[25.6525,24,"melody"],[25.75,19,"kick"],[25.8,51,"snare"],[25.9025,16,"melody"],[26.105,25,"melody"],[26.3,76,"melody"],[26.4,100,"melody"],[26.57,34,"melody"],[26.715,27,"kick"],[26.8175,14,"melody"],[26.86,16,"kick"],[26.8975,100,"snare"],[26.985,22,"melody"],[27.135,18,"kick"],[27.3,91,"melody"],[27.4075,22,"snare"],[27.475,20,"snare"],[27.5625,20,"snare"],[27.5975,27,"snare"],[27.6425,29,"melody"],[27.715,25,"kick"],[27.8875,22,"snare"],[28.04,24,"kick"],[28.0975,94,"snare"],[28.2275,25,"snare"],[28.31,19,"kick"],[28.3475,19,"snare"],[28.3825,25,"melody"],[28.455,29,"snare"],[28.52,16,"melody"],[28.63,23,"snare"],[28.8025,78,"kick"],[28.905,15,"snare"],[28.9425,31,"snare"],[28.9775,21,"snare"],[29.06,22,"kick"],[29.1125,15,"kick"],[29.2325,22,"snare"],[29.375,36,"snare"],[29.4125,38,"snare"],[29.5225,17,"melody"],[29.5675,14,"melody"],[29.7225,13,"kick"],[29.8075,13,"kick"],[30.0,100,"melody"],[30.12,31,"snare"],[30.18,17,"melody"],[30.2925,60,"snare"],[30.44,19,"melody"],[30.495,20,"snare"],[30.6025,28,"snare"],[30.765,15,"snare"],[30.87,25,"melody"],[30.9425,12,"kick"],[31.025,11,"kick"],[31.2,100,"melody"],[31.3125,13,"kick"],[31.3625,16,"melody"],[31.495,12,"melody"],[31.6675,23,"snare"],[31.805,18,"snare"],[31.9225,16,"melody"],[32.05,18,"snare"],[32.105,46,"kick"],[32.4025,19,"kick"],[32.44,23,"snare"],[32.53,19,"snare"],[32.65,30,"snare"],[32.6975,79,"snare"],[32.9,58,"snare"],[32.9525,35,"snare"],[33.0,82,"snare"],[33.1975,75,"melody"],[33.3125,25,"melody"],[33.44,25,"snare"],[33.5625,29,"snare"],[33.6025,90,"melody"],[33.7075,17,"snare"],[33.74,27,"melody"],[33.7775,23,"snare"],[33.86,24,"kick"],[33.9125,17,"melody"],[34.0325,24,"snare"],[34.0775,15,"snare"],[34.2125,47,"snare"],[34.2375,17,"kick"],[34.3225,16,"melody"],[34.37,12,"melody"],[34.6175,11,"kick"],[34.8,100,"melody"],[34.92,33,"snare"],[34.98,16,"melody"],[35.1,71,"snare"],[35.2425,12,"melody"],[35.405,33,"melody"],[35.5325,21,"melody"],[35.5925,18,"melody"],[35.6975,12,"kick"],[36.0,100,"melody"],[36.19,30,"melody"],[36.315,21,"kick"],[36.4125,15,"melody"],[36.46,15,"melody"],[36.4975,96,"snare"],[36.585,21,"melody"],[36.645,12,"snare"],[36.735,18,"kick"],[36.9,93,"melody"],[37.0325,25,"snare"],[37.065,19,"snare"],[37.16,19,"snare"],[37.1975,25,"snare"],[37.24,25,"snare"],[37.3325,22,"snare"],[37.3675,22,"melody"],[37.485,29,"snare"],[37.6025,36,"melody"],[37.795,20,"snare"],[37.8275,21,"kick"],[37.9975,30,"snare"],[38.0425,17,"melody"],[38.12,12,"melody"],[38.225,25,"snare"],[38.2975,27,"melody"],[38.4025,65,"melody"],[38.5075,25,"snare"],[38.5425,25,"melody"],[38.5775,20,"snare"],[38.66,23,"melody"],[38.705,15,"melody"],[38.8325,23,"snare"],[38.8675,27,"snare"],[39.0125,33,"snare"],[39.1325,13,"kick"],[39.6,100,"melody"],[39.72,32,"snare"],[39.78,18,"snare"],[39.8925,59,"melody"],[40.0425,21,"melody"],[40.185,28,"melody"],[40.3275,17,"snare"],[40.47,22,"kick"],[40.5425,12,"kick"],[40.6475,12,"melody"],[40.765,11,"kick"],[40.8,100,"melody"],[40.9175,13,"kick"],[40.9625,20,"melody"],[41.095,11,"melody"],[41.205,19,"melody"],[41.2675,12,"kick"],[41.3775,22,"melody"],[41.4025,20,"melody"],[41.65,19,"snare"],[41.705,42,"kick"],[41.82,20,"snare"],[42.0025,17,"kick"],[42.04,26,"snare"],[42.13,17,"snare"],[42.2975,87,"snare"],[42.475,41,"snare"],[42.6,81,"snare"],[42.795,69,"melody"],[42.8575,39,"snare"],[42.9125,26,"melody"],[43.04,24,"snare"],[43.165,29,"snare"],[43.2025,90,"melody"],[43.3075,19,"snare"],[43.34,26,"snare"],[43.3775,21,"snare"],[43.46,18,"kick"],[43.5125,19,"melody"],[43.6325,20,"snare"],[43.7775,33,"snare"],[43.8125,34,"snare"],[43.9225,16,"melody"],[43.97,13,"melody"],[44.4,100,"melody"],[44.52,31,"snare"],[44.6,48,"snare"],[44.6525,43,"snare"],[44.7075,50,"snare"],[44.8475,10,"kick"],[45.0075,30,"snare"],[45.12,16,"melody"],[45.18,15,"melody"],[45.4175,27,"melody"],[45.6,100,"melody"],[45.755,24,"melody"],[45.785,19,"melody"],[45.915,25,"kick"],[46.015,13,"kick"],[46.0975,100,"snare"],[46.2025,14,"kick"],[46.2375,13,"snare"],[46.335,17,"kick"],[46.5,100,"melody"],[46.6425,21,"kick"],[46.81,18,"kick"],[46.9025,23,"kick"],[46.9975,84,"snare"],[47.0725,30,"snare"],[47.105,53,"snare"],[47.2,24,"snare"],[47.3,55,"snare"],[47.405,27,"snare"],[47.5975,42,"snare"],[47.65,12,"kick"],[47.7025,28,"snare"],[47.83,14,"kick"],[48.01,53,"snare"],[48.125,25,"snare"],[48.1575,22,"snare"],[48.305,24,"snare"],[48.415,17,"snare"],[48.4525,21,"snare"],[48.5,34,"melody"],[48.5575,20,"melody"],[48.595,34,"snare"],[48.7225,22,"kick"],[48.765,11,"melody"],[49.015,13,"melody"],[49.16,14,"melody"],[49.2,100,"melody"],[49.32,32,"snare"],[49.38,18,"snare"],[49.4925,59,"snare"],[49.6425,27,"melody"],[49.695,13,"snare"],[49.8025,30,"snare"],[49.8475,24,"kick"],[49.965,12,"snare"],[50.07,24,"melody"],[50.225,12,"kick"],[50.4,100,"melody"],[50.5125,15,"kick"],[50.5725,15,"kick"],[50.6575,19,"melody"],[50.695,13,"snare"],[50.75,15,"melody"],[50.805,17,"melody"],[50.8975,15,"melody"],[51.0875,16,"melody"],[51.25,14,"snare"],[51.305,44,"kick"],[51.42,16,"snare"],[51.6025,14,"snare"],[51.73,22,"snare"],[51.8975,77,"snare"],[52.1,56,"snare"],[52.1525,35,"snare"],[52.2,81,"snare"],[52.3975,80,"snare"],[52.4675,29,"snare"],[52.5025,75,"melody"],[52.615,18,"snare"],[52.6975,88,"melody"],[52.8025,100,"melody"],[52.905,16,"snare"],[52.9425,19,"snare"],[53.0575,17,"melody"],[53.105,65,"snare"],[53.255,24,"melody"],[53.3,38,"snare"],[53.3575,25,"snare"],[53.3925,14,"melody"],[53.705,83,"melody"],[53.855,16,"kick"],[54.0,100,"melody"],[54.12,33,"snare"],[54.18,19,"snare"],[54.3,66,"snare"],[54.415,12,"melody"],[54.4525,24,"melody"],[54.55,19,"kick"],[54.6,51,"snare"],[54.7025,16,"melody"],[54.905,25,"melody"],[55.1,76,"melody"],[55.2,100,"melody"],[55.37,34,"melody"],[55.515,27,"kick"],[55.615,14,"melody"],[55.66,16,"kick"],[55.6975,100,"snare"],[55.785,22,"melody"],[55.935,18,"kick"],[56.1,91,"melody"],[56.2075,22,"snare"],[56.275,20,"snare"],[56.3625,20,"snare"],[56.3975,27,"snare"],[56.4425,29,"melody"],[56.515,25,"kick"],[56.6875,22,"snare"],[56.84,24,"kick"],[56.8975,94,"snare"],[57.0275,25,"snare"],[57.11,19,"kick"],[57.1475,19,"snare"],[57.1825,25,"melody"],[57.255,29,"snare"],[57.375,16,"melody"],[57.43,23,"snare"],[57.615,78,"kick"],[57.7025,15,"snare"],[57.7375,31,"snare"],[57.7725,21,"snare"],[57.855,22,"kick"],[57.8975,15,"kick"],[58.015,22,"snare"],[58.1475,36,"snare"],[58.18,38,"snare"],[58.295,17,"melody"],[58.725,100,"melody"],[58.8425,31,"snare"],[58.9025,17,"melody"],[59.015,60,"snare"],[59.165,19,"melody"],[59.2175,20,"snare"],[59.315,28,"snare"],[59.58,25,"melody"],[59.63,12,"kick"],[59.7125,11,"kick"],[59.86,100,"melody"],[59.9725,13,"kick"],[60.0225,16,"melody"],[60.135,12,"melody"],[60.175,11,"kick"],[60.32,23,"snare"],[60.44,18,"snare"],[60.5575,16,"melody"],[60.685,18,"snare"],[60.72,46,"kick"],[61.0,19,"kick"],[61.0375,23,"snare"],[61.1275,19,"snare"],[61.2025,30,"snare"],[61.285,79,"snare"],[61.485,58,"snare"],[61.56,82,"snare"],[61.7575,75,"melody"],[61.8725,25,"melody"],[61.945,25,"snare"],[62.105,29,"snare"],[62.145,90,"melody"],[62.23,17,"snare"],[62.265,27,"melody"],[62.3025,23,"snare"],[62.3375,24,"kick"],[62.4725,17,"melody"],[62.545,24,"snare"],[62.7125,47,"snare"],[62.7875,16,"melody"],[62.8325,12,"melody"],[63.145,11,"kick"],[63.2525,100,"melody"],[63.3725,33,"snare"],[63.4325,16,"melody"],[63.5525,71,"snare"],[63.6825,12,"melody"],[63.735,11,"melody"],[63.845,33,"melody"],[63.9475,21,"melody"],[64.02,18,"melody"],[64.1325,12,"kick"],[64.395,100,"melody"],[64.5625,30,"melody"],[64.7075,21,"kick"],[64.8025,15,"melody"],[64.855,96,"snare"],[64.9425,21,"melody"],[65.0925,18,"kick"],[65.255,93,"melody"],[65.3275,25,"snare"],[65.4075,19,"snare"],[65.5,25,"snare"],[65.5725,25,"snare"],[65.635,22,"snare"],[65.69,22,"melody"],[65.78,29,"snare"],[65.9175,36,"melody"],[66.08,20,"snare"],[66.13,21,"kick"],[66.2825,30,"snare"],[66.345,17,"melody"],[66.51,25,"snare"],[66.555,27,"melody"],[66.6625,65,"melody"],[66.765,25,"snare"],[66.8,25,"melody"],[66.835,20,"snare"],[66.8725,23,"melody"],[66.9325,15,"melody"],[67.0425,23,"snare"],[67.1375,27,"snare"],[67.235,33,"snare"],[67.3575,13,"kick"],[67.78,100,"melody"],[67.8875,32,"snare"],[67.9825,18,"snare"],[68.07,59,"melody"],[68.325,28,"melody"],[68.4825,17,"snare"],[68.615,22,"kick"],[68.6875,12,"kick"],[68.8725,11,"kick"],[68.915,100,"melody"],[69.03,13,"kick"],[69.1025,20,"melody"],[69.175,11,"melody"],[69.3,19,"melody"],[69.395,12,"kick"],[69.475,22,"melody"],[69.5,20,"melody"],[69.73,19,"snare"],[69.785,42,"kick"],[69.875,20,"snare"],[70.0675,17,"kick"],[70.1125,26,"snare"],[70.19,17,"snare"],[70.3325,87,"snare"],[70.495,41,"snare"],[70.615,81,"snare"],[70.8125,69,"melody"],[70.875,39,"snare"],[71.02,24,"snare"],[71.1625,29,"snare"],[71.2,90,"melody"],[71.2875,19,"snare"],[71.3225,26,"snare"],[71.3575,21,"snare"],[71.395,18,"kick"],[71.4925,19,"melody"],[71.61,20,"snare"],[71.7325,33,"snare"],[71.77,34,"snare"],[71.88,16,"melody"],[72.31,100,"melody"],[72.4175,31,"snare"],[72.51,48,"snare"],[72.5775,43,"snare"],[72.6175,50,"snare"],[72.7375,10,"kick"],[72.905,30,"snare"],[72.9925,16,"melody"],[73.0525,15,"melody"],[73.29,27,"melody"],[73.45,100,"melody"],[73.605,24,"melody"],[73.635,19,"melody"],[73.765,25,"kick"],[73.86,13,"kick"],[73.9125,100,"snare"],[74.025,14,"kick"],[74.1475,17,"kick"],[74.3,100,"melody"],[74.415,21,"kick"],[74.595,18,"kick"],[74.6875,23,"kick"],[74.77,84,"snare"],[74.83,30,"snare"],[74.875,53,"snare"],[74.965,24,"snare"],[75.055,55,"snare"],[75.16,27,"snare"],[75.3375,42,"snare"],[75.39,12,"kick"],[75.44,28,"snare"],[75.505,14,"kick"],[75.73,53,"snare"],[75.8125,25,"snare"],[75.85,22,"snare"],[76.0075,24,"snare"],[76.1125,21,"snare"],[76.19,34,"melody"],[76.2475,20,"melody"],[76.285,34,"snare"],[76.4125,22,"kick"],[76.7,13,"melody"],[76.8375,100,"melody"],[76.955,32,"snare"],[77.015,18,"snare"],[77.1275,59,"snare"],[77.2275,27,"melody"],[77.33,13,"snare"],[77.4275,30,"snare"],[77.47,24,"kick"],[77.605,12,"snare"],[77.6925,24,"melody"],[77.79,12,"kick"],[77.975,100,"melody"],[78.055,15,"kick"],[78.1475,15,"kick"],[78.215,19,"melody"],[78.275,13,"snare"],[78.33,17,"melody"],[78.4875,15,"melody"],[78.7975,14,"snare"],[78.8325,44,"kick"],[78.925,16,"snare"],[79.1625,14,"snare"],[79.24,22,"snare"],[79.395,77,"snare"],[79.5975,56,"snare"],[79.6725,81,"snare"],[79.855,80,"snare"],[79.905,29,"snare"],[79.955,75,"melody"],[80.0925,18,"snare"],[80.135,88,"melody"],[80.235,100,"melody"],[80.3375,16,"snare"],[80.375,19,"snare"],[80.5325,65,"snare"],[80.7175,38,"snare"],[80.765,25,"snare"],[80.8125,14,"melody"],[81.1075,83,"melody"],[81.2475,16,"kick"],[81.3825,100,"melody"],[81.4975,33,"snare"],[81.5575,19,"snare"],[81.6675,66,"snare"],[81.7325,12,"melody"],[81.815,24,"melody"],[81.9525,51,"snare"],[82.0425,16,"melody"],[82.2375,25,"melody"],[82.415,76,"melody"],[82.505,100,"melody"],[82.695,34,"melody"],[82.82,27,"kick"],[82.915,16,"kick"],[82.9925,100,"snare"],[83.0625,22,"melody"],[83.2125,18,"kick"],[83.355,91,"melody"],[83.4875,22,"snare"],[83.52,20,"snare"],[83.565,20,"snare"],[83.67,29,"melody"],[83.75,25,"kick"],[83.9225,22,"snare"],[84.055,24,"kick"],[84.105,94,"snare"],[84.235,25,"snare"],[84.29,19,"kick"],[84.345,25,"melody"],[84.4175,29,"snare"],[84.4925,16,"melody"]]}}};
const DN_PM_CHARTS={"steady":{"easy":[[1.2,0,0,0],[2.4,3,0,1.068],[4.803,0,0,0],[6.0,2,0,0],[7.2,2,0,0],[7.697,0,0,0],[10.8,1,0,0],[12.0,0,0,1.078],[13.498,1,0,0],[14.402,1,0,0],[15.6,2,0,0],[16.8,0,0,0],[17.297,1,0,0],[20.4,0,0,0],[21.6,3,0,1.324],[24.003,0,0,0],[25.2,2,0,0],[26.4,2,0,0],[26.898,1,0,0],[28.098,0,0,0],[30.0,0,0,0],[31.2,3,0,1.3],[33.602,3,0,0],[34.8,2,0,0],[36.0,2,0,0],[36.498,3,0,0],[39.6,1,0,0],[40.8,3,0,1.078],[42.297,1,0,0],[43.203,1,0,0],[44.4,2,0,0],[45.6,2,0,0],[46.097,1,0,0],[49.2,3,0,0],[50.4,3,0,1.324],[52.803,0,0,0],[54.0,2,0,0],[55.2,2,0,0],[55.697,1,0,0],[56.898,3,0,0],[58.8,1,0,0],[60.0,1,0,1.3],[62.403,2,0,0],[63.6,2,0,0],[64.8,1,0,0],[65.297,1,0,0],[68.4,3,0,0],[69.6,1,0,1.078],[71.097,3,0,0],[72.002,3,0,0],[73.2,2,0,0],[74.4,3,0,0],[74.897,1,0,0],[78.0,1,0,0],[79.2,2,0,1.324],[81.603,1,0,0],[82.8,2,0,0],[84.0,2,0,0],[84.498,3,0,0]],"hard":[[1.2,0,0,0],[2.4,3,0,1.068],[4.2,2,0,0],[4.803,1,0,0],[6.0,2,0,0],[7.2,2,0,0],[7.697,0,0,0],[8.1,0,0,0.929],[10.8,1,0,0],[12.0,0,0,1.238],[13.498,1,0,0],[14.402,1,0,0],[15.6,2,0,0],[16.8,0,0,0],[17.297,1,0,0],[17.7,0,0,0],[20.4,3,0,0],[21.6,0,0,1.324],[24.003,3,0,0],[25.2,2,0,0],[26.4,2,0,0],[26.898,1,0,0],[27.3,0,0,0.537],[28.098,1,0,0],[30.0,3,0,0],[31.2,3,0,1.3],[33.0,2,0,0],[33.602,1,0,0],[34.8,2,0,0],[36.0,2,0,0],[36.498,3,0,0],[36.9,3,0,1.068],[39.6,1,0,0],[40.8,3,0,1.238],[42.297,1,0,0],[43.203,1,0,0],[44.4,2,0,0],[45.6,2,0,0],[46.097,1,0,0],[46.5,3,0,0],[49.2,3,0,0],[50.4,0,0,1.324],[52.2,2,0,0],[52.803,1,0,0],[54.0,2,0,0],[55.2,2,0,0],[55.697,1,0,0],[56.1,3,0,0.537],[56.898,1,0,0],[58.8,1,0,0],[60.0,2,0,1.3],[61.8,1,0,0],[62.403,1,0,0],[63.6,2,0,0],[64.8,2,0,0],[65.297,1,0,0],[65.7,1,0,0.906],[67.205,2,0,0],[68.4,3,0,0],[69.6,1,0,1.238],[71.097,3,0,0],[71.4,3,0,0],[72.002,1,0,0],[73.2,2,0,0],[73.507,3,0,0],[74.4,3,0,0],[74.897,1,0,0],[75.3,1,0,0],[78.0,2,0,0],[79.2,1,0,1.324],[81.0,2,0,0],[81.603,3,0,0],[82.8,2,0,0],[84.0,2,0,0],[84.498,3,0,0]]},"fast":{"easy":[[1.2,0,0,0],[2.4,3,0,1.068],[4.803,0,0,0],[6.0,2,0,0],[7.2,2,0,0],[7.697,0,0,0],[8.1,0,0,0.929],[10.8,1,0,0],[12.0,0,0,1.158],[13.498,1,0,0],[14.402,1,0,0],[15.6,2,0,0],[16.8,0,0,0],[17.297,1,0,0],[17.7,0,0,0],[20.4,3,0,0],[21.6,0,0,1.324],[24.003,3,0,0],[25.2,2,0,0],[26.4,2,0,0],[26.898,1,0,0],[27.3,0,0,0],[28.098,1,0,0],[30.0,3,0,0],[31.2,3,0,1.3],[33.602,0,0,0],[34.8,2,0,0],[36.0,2,0,0],[36.498,3,0,0],[36.9,3,0,1.068],[39.6,1,0,0],[40.8,3,0,1.158],[42.297,1,0,0],[43.203,1,0,0],[44.4,2,0,0],[45.6,2,0,0],[46.097,1,0,0],[46.5,3,0,0],[49.2,3,0,0],[50.4,0,0,1.324],[52.803,0,0,0],[54.0,2,0,0],[55.2,2,0,0],[55.697,1,0,0],[56.1,3,0,0],[56.898,1,0,0],[58.725,1,0,0],[59.86,2,0,1.254],[62.145,0,0,0],[63.252,1,0,0],[64.395,2,0,0],[64.855,1,0,0],[65.255,3,0,0.882],[67.78,3,0,0],[68.915,1,0,1.077],[70.332,2,0,0],[71.2,3,0,0],[72.31,2,0,0],[73.45,3,0,0],[73.912,1,0,0],[74.3,1,0,0.65],[76.838,2,0,0],[77.975,1,0,1.277],[80.235,1,0,0],[81.382,2,0,0],[82.505,1,0,0],[82.993,3,0,0],[83.355,2,0,0],[84.105,3,0,0]],"hard":[[1.2,0,0,0],[1.492,1,0,0],[2.4,0,0,1.068],[3.897,1,0,0],[4.2,1,0,0],[4.803,2,0,0],[6.0,2,0,0],[7.2,1,0,0],[7.697,0,0,0],[8.1,0,0,0.929],[9.605,3,0,0],[10.8,1,0,0],[12.0,0,0,1.308],[13.498,1,0,0],[13.8,1,0,0],[14.402,0,0,0],[15.6,2,0,0],[15.908,1,0,0],[16.8,0,0,0],[17.297,1,0,0],[17.7,0,0,0],[20.4,3,0,0],[20.692,1,0,0],[21.6,0,0,1.324],[23.4,3,0,0],[24.003,0,0,0],[25.2,2,0,0],[26.4,2,0,0],[26.898,1,0,0],[27.3,0,0,0.607],[28.098,1,0,0],[28.802,3,0,0],[30.0,3,0,0],[31.2,0,0,1.3],[32.697,1,0,0],[33.0,3,0,0],[33.602,1,0,0],[34.8,2,0,0],[35.1,1,0,0],[36.0,2,0,0],[36.498,3,0,0],[36.9,3,0,1.068],[38.403,0,0,0],[39.6,1,0,0],[40.8,3,0,1.308],[42.297,1,0,0],[42.6,1,0,0],[43.203,3,0,0],[44.4,2,0,0],[44.708,1,0,0],[45.6,2,0,0],[46.097,1,0,0],[46.5,3,0,0],[49.2,3,0,0],[49.492,1,0,0],[50.4,3,0,1.324],[52.2,2,0,0],[52.398,1,0,0],[52.803,3,0,0],[54.0,2,0,0],[55.2,2,0,0],[55.697,1,0,0],[56.1,3,0,0.607],[56.898,1,0,0],[57.615,1,0,0],[58.725,2,0,0],[59.86,1,0,1.254],[61.56,3,0,0],[61.758,3,0,0],[62.145,0,0,0],[63.252,1,0,0],[63.553,2,0,0],[64.395,1,0,0],[64.855,1,0,0],[65.255,3,0,0.882],[66.662,1,0,0],[67.78,3,0,0],[68.07,1,0,0],[68.915,1,0,1.227],[70.332,2,0,0],[70.615,3,0,0],[70.812,2,0,0],[71.2,3,0,0],[72.31,2,0,0],[73.45,3,0,0],[73.912,1,0,0],[74.3,1,0,0.65],[75.338,2,0,0],[75.73,1,0,0],[76.838,1,0,0],[77.127,2,0,0],[77.975,1,0,1.277],[80.235,1,0,0],[81.382,2,0,0],[82.505,1,0,0],[82.993,3,0,0],[83.355,2,0,0.56],[84.105,3,0,0]]}};
/* 🐱 3 Dec 2026 (owner): Alley Cat v2 (song c): 4 loops instead of 5, faster after each one (1, 1.08, 1.16, 1.25; top speed above the old 1.12), 61 s.
   The old Alley Cat (a) stays for partners on an older version. */
const DN_C_BUILD=2026120402,DN_AC2_LOOP={"bpm":112.99996,"firstBeat":0,"beats":32,"duration":61,"preroll":1.5,"profiles":{"steady":{"src":"music/alley-cat2-round-steady.mp3","segments":[[0.0,16.991156,1.0],[16.991156,32.723719,1.08],[32.723719,47.37127,1.16],[47.37127,60.964195,1.25],[60.964195,61.0,1.25]],"accents":[[0.625,25,"snare"],[0.69,22,"snare"],[0.8,64,"snare"],[0.955,50,"melody"],[1.05,39,"kick"],[1.185,25,"kick"],[1.2625,40,"meow"],[1.595,100,"snare"],[1.8675,43,"kick"],[1.905,33,"kick"],[2.0075,25,"snare"],[2.0825,30,"snare"],[2.15,44,"snare"],[2.24,31,"snare"],[2.3,26,"snare"],[2.35,32,"snare"],[2.435,25,"snare"],[2.5325,28,"snare"],[2.66,69,"snare"],[2.74,17,"melody"],[2.925,61,"melody"],[3.0175,47,"kick"],[3.0775,41,"melody"],[3.19,32,"snare"],[3.315,23,"snare"],[3.575,16,"melody"],[3.7075,89,"snare"],[3.8625,34,"snare"],[3.9575,30,"snare"],[3.9925,57,"snare"],[4.15,19,"snare"],[4.205,29,"snare"],[4.285,37,"melody"],[4.3375,24,"snare"],[4.3875,31,"snare"],[4.485,36,"snare"],[4.63,17,"kick"],[4.77,42,"snare"],[5.0475,100,"snare"],[5.2025,31,"kick"],[5.2675,43,"kick"],[5.3,60,"melody"],[5.335,35,"kick"],[5.3975,22,"melody"],[5.59,22,"melody"],[5.8425,100,"snare"],[6.1075,100,"melody"],[6.155,56,"snare"],[6.235,30,"snare"],[6.3375,26,"snare"],[6.3975,40,"snare"],[6.4625,34,"snare"],[6.55,34,"snare"],[6.635,35,"snare"],[6.7325,34,"melody"],[6.8175,38,"snare"],[6.8525,38,"kick"],[6.8925,25,"snare"],[7.17,100,"snare"],[7.2975,36,"snare"],[7.345,28,"snare"],[7.4425,36,"snare"],[7.7025,100,"melody"],[7.7975,42,"kick"],[7.8575,42,"snare"],[7.955,43,"snare"],[7.99,35,"kick"],[8.1225,40,"snare"],[8.1825,42,"melody"],[8.2675,51,"kick"],[8.385,47,"snare"],[8.475,38,"snare"],[8.505,33,"snare"],[8.545,23,"snare"],[8.605,31,"snare"],[8.64,20,"melody"],[8.675,16,"melody"],[8.7225,29,"melody"],[8.7875,29,"kick"],[9.02,100,"melody"],[9.295,59,"snare"],[9.3975,36,"snare"],[9.47,21,"melody"],[9.515,24,"melody"],[9.5825,27,"snare"],[9.6875,35,"snare"],[9.7975,37,"melody"],[9.8675,39,"melody"],[9.9125,23,"melody"],[9.9475,34,"melody"],[10.09,87,"snare"],[10.195,24,"melody"],[10.265,28,"snare"],[10.31,20,"snare"],[10.3875,49,"melody"],[10.6675,38,"melody"],[10.755,25,"snare"],[10.79,38,"meow"],[10.8375,44,"meow"],[10.895,26,"snare"],[10.9675,24,"melody"],[11.005,30,"snare"],[11.1075,24,"melody"],[11.2675,22,"snare"],[11.33,81,"meow"],[11.3975,50,"meow"],[11.435,20,"kick"],[11.51,17,"kick"],[11.55,18,"melody"],[11.605,23,"kick"],[11.685,83,"snare"],[11.9475,16,"melody"],[11.9875,28,"melody"],[12.0825,25,"snare"],[12.1725,18,"snare"],[12.26,19,"melody"],[12.295,22,"melody"],[12.3425,22,"snare"],[12.5175,30,"kick"],[12.6075,27,"snare"],[12.655,29,"snare"],[12.7225,22,"snare"],[12.7775,40,"melody"],[12.8325,26,"snare"],[12.8825,27,"snare"],[12.98,29,"snare"],[13.0175,27,"snare"],[13.15,18,"kick"],[13.285,28,"snare"],[13.4425,39,"snare"],[13.5425,100,"meow"],[13.5925,52,"meow"],[13.64,30,"kick"],[13.8025,29,"melody"],[13.9175,19,"melody"],[14.34,100,"snare"],[14.6025,100,"melody"],[14.65,53,"melody"],[14.7375,30,"snare"],[14.8325,21,"snare"],[14.8675,19,"melody"],[14.9125,33,"kick"],[14.96,31,"snare"],[15.02,31,"kick"],[15.1425,54,"melody"],[15.225,36,"snare"],[15.2775,29,"snare"],[15.315,32,"snare"],[15.395,36,"snare"],[15.4925,29,"snare"],[15.565,31,"snare"],[15.675,48,"snare"],[15.7875,38,"melody"],[15.9225,24,"kick"],[16.0425,22,"kick"],[16.1975,100,"melody"],[16.295,58,"melody"],[16.455,49,"melody"],[16.575,69,"kick"],[16.7575,64,"melody"],[16.875,36,"snare"],[17.0425,29,"snare"],[17.0775,33,"snare"],[17.1325,36,"snare"],[17.2125,28,"snare"],[17.285,27,"snare"],[17.37,37,"snare"],[17.455,33,"snare"],[17.59,25,"snare"],[17.6225,22,"snare"],[17.7325,64,"snare"],[17.8875,50,"melody"],[17.9925,39,"kick"],[18.0875,25,"kick"],[18.125,40,"meow"],[18.48,100,"snare"],[18.7225,43,"kick"],[18.76,33,"kick"],[18.8475,25,"snare"],[18.9225,30,"snare"],[18.99,44,"snare"],[19.0675,31,"snare"],[19.1275,26,"snare"],[19.19,32,"snare"],[19.25,25,"snare"],[19.3225,28,"snare"],[19.4625,69,"snare"],[19.5325,17,"melody"],[19.7025,61,"melody"],[19.795,47,"kick"],[19.855,41,"melody"],[19.935,32,"snare"],[20.0975,23,"snare"],[20.3025,16,"melody"],[20.425,89,"snare"],[20.5875,34,"snare"],[20.69,57,"snare"],[20.835,19,"snare"],[20.89,29,"snare"],[20.9575,37,"melody"],[21.1075,31,"snare"],[21.1425,36,"snare"],[21.2775,17,"kick"],[21.405,42,"snare"],[21.6625,100,"snare"],[21.8175,31,"kick"],[21.88,60,"melody"],[21.94,35,"kick"],[22.175,22,"melody"],[22.405,100,"snare"],[22.655,100,"melody"],[22.7025,56,"snare"],[22.77,30,"snare"],[22.8425,26,"snare"],[22.9175,40,"snare"],[22.985,34,"snare"],[23.0575,34,"snare"],[23.1425,35,"snare"],[23.24,34,"melody"],[23.3125,38,"kick"],[23.3775,25,"snare"],[23.63,100,"snare"],[23.755,36,"snare"],[23.795,28,"snare"],[23.89,36,"snare"],[24.1225,100,"melody"],[24.2175,42,"kick"],[24.2875,42,"snare"],[24.3425,43,"snare"],[24.4,35,"kick"],[24.5175,40,"snare"],[24.555,42,"melody"],[24.66,51,"kick"],[24.73,47,"snare"],[24.82,38,"snare"],[24.8775,33,"snare"],[24.915,23,"snare"],[24.9975,31,"snare"],[25.075,29,"melody"],[25.13,29,"kick"],[25.35,100,"melody"],[25.5975,59,"snare"],[25.7025,36,"snare"],[25.785,24,"melody"],[25.8475,27,"snare"],[25.9625,35,"snare"],[26.0725,37,"melody"],[26.1425,39,"melody"],[26.2075,34,"melody"],[26.335,87,"snare"],[26.4425,28,"snare"],[26.5625,20,"snare"],[26.6025,49,"melody"],[26.8625,38,"melody"],[26.9525,38,"meow"],[27.02,44,"meow"],[27.085,26,"snare"],[27.155,30,"snare"],[27.2825,24,"melody"],[27.4425,22,"snare"],[27.4875,81,"meow"],[27.5525,50,"meow"],[27.68,23,"kick"],[27.815,83,"snare"],[28.075,28,"melody"],[28.1825,25,"snare"],[28.29,18,"snare"],[28.3875,22,"melody"],[28.4275,22,"snare"],[28.5975,30,"kick"],[28.685,29,"snare"],[28.8325,40,"melody"],[28.8775,26,"snare"],[28.9275,27,"snare"],[29.0125,29,"snare"],[29.17,18,"kick"],[29.29,28,"snare"],[29.3525,24,"melody"],[29.45,39,"snare"],[29.53,100,"meow"],[29.575,52,"meow"],[29.7825,29,"melody"],[29.85,19,"melody"],[30.275,100,"snare"],[30.5125,100,"melody"],[30.56,53,"melody"],[30.625,30,"snare"],[30.73,21,"snare"],[30.765,19,"melody"],[30.81,33,"kick"],[30.905,31,"kick"],[31.015,54,"melody"],[31.09,36,"snare"],[31.14,29,"snare"],[31.175,32,"snare"],[31.255,36,"snare"],[31.365,31,"snare"],[31.51,48,"snare"],[31.5975,38,"melody"],[31.74,24,"kick"],[31.86,22,"kick"],[31.9975,100,"melody"],[32.07,58,"melody"],[32.235,49,"melody"],[32.345,69,"kick"],[32.505,64,"melody"],[32.6125,36,"snare"],[32.7275,29,"snare"],[32.8,33,"snare"],[32.855,36,"snare"],[32.9225,28,"snare"],[33.0075,27,"snare"],[33.0925,37,"snare"],[33.165,33,"snare"],[33.2525,25,"snare"],[33.3325,22,"snare"],[33.4175,64,"snare"],[33.56,50,"melody"],[33.64,39,"kick"],[33.7475,25,"kick"],[33.7875,40,"meow"],[34.11,100,"snare"],[34.3325,43,"kick"],[34.39,33,"kick"],[34.425,25,"snare"],[34.5325,30,"snare"],[34.5925,44,"snare"],[34.64,31,"snare"],[34.7,26,"snare"],[34.785,32,"snare"],[34.8225,25,"snare"],[34.8825,28,"snare"],[35.0225,69,"snare"],[35.065,17,"melody"],[35.2475,61,"melody"],[35.3375,47,"kick"],[35.3875,41,"melody"],[35.4675,32,"snare"],[35.57,23,"snare"],[35.925,89,"snare"],[36.06,34,"snare"],[36.135,30,"snare"],[36.1675,57,"snare"],[36.275,19,"snare"],[36.355,29,"snare"],[36.4075,37,"melody"],[36.5225,31,"snare"],[36.595,36,"snare"],[36.705,17,"kick"],[36.8325,42,"snare"],[37.065,100,"snare"],[37.2225,31,"kick"],[37.305,60,"melody"],[37.3875,22,"melody"],[37.555,22,"melody"],[37.76,100,"snare"],[37.9925,100,"melody"],[38.1175,30,"snare"],[38.1725,26,"snare"],[38.24,40,"snare"],[38.2925,34,"snare"],[38.3675,34,"snare"],[38.44,32,"melody"],[38.525,35,"snare"],[38.6325,38,"kick"],[38.68,25,"snare"],[38.9025,100,"snare"],[39.0125,36,"snare"],[39.055,28,"snare"],[39.115,36,"snare"],[39.36,100,"melody"],[39.455,42,"kick"],[39.5125,42,"snare"],[39.595,43,"snare"],[39.7125,40,"snare"],[39.7625,42,"melody"],[39.8675,51,"kick"],[39.925,47,"snare"],[40.015,38,"snare"],[40.0975,23,"snare"],[40.1525,31,"snare"],[40.1925,16,"melody"],[40.2475,29,"melody"],[40.2975,29,"kick"],[40.505,100,"melody"],[40.7325,59,"snare"],[40.825,36,"snare"],[40.8875,21,"melody"],[40.92,24,"melody"],[40.9925,27,"snare"],[41.085,35,"snare"],[41.18,37,"melody"],[41.2375,39,"melody"],[41.3025,34,"melody"],[41.43,87,"snare"],[41.495,24,"melody"],[41.6225,28,"snare"],[41.6725,49,"melody"],[41.9175,38,"melody"],[41.985,25,"snare"],[42.0325,38,"meow"],[42.0725,44,"meow"],[42.1175,26,"snare"],[42.2375,30,"snare"],[42.3025,24,"melody"],[42.435,22,"snare"],[42.49,81,"meow"],[42.56,50,"meow"],[42.6475,18,"melody"],[42.7225,23,"kick"],[42.795,83,"snare"],[43.0675,28,"melody"],[43.12,25,"snare"],[43.23,18,"snare"],[43.285,19,"melody"],[43.36,22,"melody"],[43.495,30,"kick"],[43.5975,29,"snare"],[43.7425,40,"melody"],[43.84,27,"snare"],[43.9075,29,"snare"],[44.065,18,"kick"],[44.175,28,"snare"],[44.26,24,"melody"],[44.32,39,"snare"],[44.3975,100,"meow"],[44.495,30,"kick"],[44.6275,29,"melody"],[44.73,19,"melody"],[45.0975,100,"snare"],[45.31,100,"melody"],[45.3575,53,"melody"],[45.43,30,"snare"],[45.5125,21,"snare"],[45.5475,19,"melody"],[45.5925,33,"kick"],[45.675,31,"kick"],[45.7725,54,"melody"],[45.8475,36,"snare"],[45.8975,29,"snare"],[45.9325,32,"snare"],[46.015,36,"snare"],[46.0625,29,"snare"],[46.135,31,"snare"],[46.2375,48,"snare"],[46.345,38,"melody"],[46.475,24,"kick"],[46.5825,22,"kick"],[46.69,100,"melody"],[46.7875,58,"melody"],[46.93,49,"melody"],[47.0175,69,"kick"],[47.1825,64,"melody"],[47.2575,36,"snare"],[47.38,29,"snare"],[47.495,36,"snare"],[47.5625,28,"snare"],[47.6475,37,"snare"],[47.78,33,"snare"],[47.9,25,"snare"],[47.9325,22,"snare"],[48.01,64,"snare"],[48.145,50,"melody"],[48.2175,39,"kick"],[48.36,40,"meow"],[48.6475,100,"snare"],[48.8725,43,"kick"],[48.965,25,"snare"],[49.045,30,"snare"],[49.0975,44,"snare"],[49.1525,31,"snare"],[49.2175,32,"snare"],[49.3275,25,"snare"],[49.395,28,"snare"],[49.5,69,"snare"],[49.57,17,"melody"],[49.7125,61,"melody"],[49.7925,47,"kick"],[49.8425,41,"melody"],[49.93,32,"snare"],[50.05,23,"snare"],[50.3475,89,"snare"],[50.495,34,"snare"],[50.57,57,"snare"],[50.675,19,"snare"],[50.7425,29,"snare"],[50.825,37,"melody"],[50.8975,31,"snare"],[50.995,36,"snare"],[51.0675,17,"kick"],[51.185,42,"snare"],[51.4125,100,"snare"],[51.545,31,"kick"],[51.625,60,"melody"],[51.855,22,"melody"],[52.0475,100,"snare"],[52.255,100,"melody"],[52.3675,30,"snare"],[52.4425,26,"snare"],[52.4875,40,"snare"],[52.5425,34,"snare"],[52.6075,34,"snare"],[52.6775,35,"snare"],[52.7625,34,"melody"],[52.8225,38,"snare"],[52.8575,38,"kick"],[52.8925,25,"snare"],[53.1025,100,"snare"],[53.18,36,"snare"],[53.2525,28,"snare"],[53.3,36,"snare"],[53.5275,100,"melody"],[53.5875,42,"kick"],[53.6725,42,"snare"],[53.7375,43,"snare"],[53.7725,35,"kick"],[53.855,40,"snare"],[53.9275,42,"melody"],[53.9825,51,"kick"],[54.08,47,"snare"],[54.175,38,"snare"],[54.215,23,"snare"],[54.2875,31,"snare"],[54.4,29,"melody"],[54.5925,100,"melody"],[54.8075,59,"snare"],[54.9075,36,"snare"],[54.955,24,"melody"],[55.04,27,"snare"],[55.145,35,"snare"],[55.2175,39,"melody"],[55.3375,34,"melody"],[55.4525,87,"snare"],[55.5075,24,"melody"],[55.585,28,"snare"],[55.6775,49,"melody"],[55.9,38,"melody"],[55.97,38,"meow"],[56.0375,44,"meow"],[56.09,26,"snare"],[56.1475,24,"melody"],[56.195,30,"snare"],[56.2525,24,"melody"],[56.41,22,"snare"],[56.4425,81,"meow"],[56.485,50,"meow"],[56.5325,20,"kick"],[56.58,17,"kick"],[56.62,18,"melody"],[56.655,23,"kick"],[56.7125,83,"snare"],[56.9925,28,"melody"],[57.12,18,"snare"],[57.21,22,"melody"],[57.37,30,"kick"],[57.46,29,"snare"],[57.535,22,"snare"],[57.5775,40,"melody"],[57.6775,27,"snare"],[57.7575,29,"snare"],[57.9275,18,"kick"],[58.0,28,"snare"],[58.085,24,"melody"],[58.135,39,"snare"],[58.1975,100,"meow"],[58.2725,52,"meow"],[58.44,29,"melody"],[58.495,19,"melody"],[58.8425,100,"snare"],[59.05,100,"melody"],[59.17,30,"snare"],[59.2325,21,"snare"],[59.305,33,"kick"],[59.4125,31,"kick"],[59.4875,54,"melody"],[59.56,36,"snare"],[59.6425,32,"snare"],[59.69,36,"snare"],[59.8,31,"snare"],[59.9025,48,"snare"],[59.9975,38,"melody"],[60.1325,24,"kick"],[60.235,22,"kick"],[60.3275,100,"melody"],[60.375,58,"melody"],[60.545,49,"melody"]]},"fast":{"src":"music/alley-cat2-round-steady.mp3","segments":[[0.0,16.991156,1.0],[16.991156,32.723719,1.08],[32.723719,47.37127,1.16],[47.37127,60.964195,1.25],[60.964195,61.0,1.25]],"accents":[[0.625,25,"snare"],[0.69,22,"snare"],[0.8,64,"snare"],[0.955,50,"melody"],[1.05,39,"kick"],[1.185,25,"kick"],[1.2625,40,"meow"],[1.595,100,"snare"],[1.8675,43,"kick"],[1.905,33,"kick"],[2.0075,25,"snare"],[2.0825,30,"snare"],[2.15,44,"snare"],[2.24,31,"snare"],[2.3,26,"snare"],[2.35,32,"snare"],[2.435,25,"snare"],[2.5325,28,"snare"],[2.66,69,"snare"],[2.74,17,"melody"],[2.925,61,"melody"],[3.0175,47,"kick"],[3.0775,41,"melody"],[3.19,32,"snare"],[3.315,23,"snare"],[3.575,16,"melody"],[3.7075,89,"snare"],[3.8625,34,"snare"],[3.9575,30,"snare"],[3.9925,57,"snare"],[4.15,19,"snare"],[4.205,29,"snare"],[4.285,37,"melody"],[4.3375,24,"snare"],[4.3875,31,"snare"],[4.485,36,"snare"],[4.63,17,"kick"],[4.77,42,"snare"],[5.0475,100,"snare"],[5.2025,31,"kick"],[5.2675,43,"kick"],[5.3,60,"melody"],[5.335,35,"kick"],[5.3975,22,"melody"],[5.59,22,"melody"],[5.8425,100,"snare"],[6.1075,100,"melody"],[6.155,56,"snare"],[6.235,30,"snare"],[6.3375,26,"snare"],[6.3975,40,"snare"],[6.4625,34,"snare"],[6.55,34,"snare"],[6.635,35,"snare"],[6.7325,34,"melody"],[6.8175,38,"snare"],[6.8525,38,"kick"],[6.8925,25,"snare"],[7.17,100,"snare"],[7.2975,36,"snare"],[7.345,28,"snare"],[7.4425,36,"snare"],[7.7025,100,"melody"],[7.7975,42,"kick"],[7.8575,42,"snare"],[7.955,43,"snare"],[7.99,35,"kick"],[8.1225,40,"snare"],[8.1825,42,"melody"],[8.2675,51,"kick"],[8.385,47,"snare"],[8.475,38,"snare"],[8.505,33,"snare"],[8.545,23,"snare"],[8.605,31,"snare"],[8.64,20,"melody"],[8.675,16,"melody"],[8.7225,29,"melody"],[8.7875,29,"kick"],[9.02,100,"melody"],[9.295,59,"snare"],[9.3975,36,"snare"],[9.47,21,"melody"],[9.515,24,"melody"],[9.5825,27,"snare"],[9.6875,35,"snare"],[9.7975,37,"melody"],[9.8675,39,"melody"],[9.9125,23,"melody"],[9.9475,34,"melody"],[10.09,87,"snare"],[10.195,24,"melody"],[10.265,28,"snare"],[10.31,20,"snare"],[10.3875,49,"melody"],[10.6675,38,"melody"],[10.755,25,"snare"],[10.79,38,"meow"],[10.8375,44,"meow"],[10.895,26,"snare"],[10.9675,24,"melody"],[11.005,30,"snare"],[11.1075,24,"melody"],[11.2675,22,"snare"],[11.33,81,"meow"],[11.3975,50,"meow"],[11.435,20,"kick"],[11.51,17,"kick"],[11.55,18,"melody"],[11.605,23,"kick"],[11.685,83,"snare"],[11.9475,16,"melody"],[11.9875,28,"melody"],[12.0825,25,"snare"],[12.1725,18,"snare"],[12.26,19,"melody"],[12.295,22,"melody"],[12.3425,22,"snare"],[12.5175,30,"kick"],[12.6075,27,"snare"],[12.655,29,"snare"],[12.7225,22,"snare"],[12.7775,40,"melody"],[12.8325,26,"snare"],[12.8825,27,"snare"],[12.98,29,"snare"],[13.0175,27,"snare"],[13.15,18,"kick"],[13.285,28,"snare"],[13.4425,39,"snare"],[13.5425,100,"meow"],[13.5925,52,"meow"],[13.64,30,"kick"],[13.8025,29,"melody"],[13.9175,19,"melody"],[14.34,100,"snare"],[14.6025,100,"melody"],[14.65,53,"melody"],[14.7375,30,"snare"],[14.8325,21,"snare"],[14.8675,19,"melody"],[14.9125,33,"kick"],[14.96,31,"snare"],[15.02,31,"kick"],[15.1425,54,"melody"],[15.225,36,"snare"],[15.2775,29,"snare"],[15.315,32,"snare"],[15.395,36,"snare"],[15.4925,29,"snare"],[15.565,31,"snare"],[15.675,48,"snare"],[15.7875,38,"melody"],[15.9225,24,"kick"],[16.0425,22,"kick"],[16.1975,100,"melody"],[16.295,58,"melody"],[16.455,49,"melody"],[16.575,69,"kick"],[16.7575,64,"melody"],[16.875,36,"snare"],[17.0425,29,"snare"],[17.0775,33,"snare"],[17.1325,36,"snare"],[17.2125,28,"snare"],[17.285,27,"snare"],[17.37,37,"snare"],[17.455,33,"snare"],[17.59,25,"snare"],[17.6225,22,"snare"],[17.7325,64,"snare"],[17.8875,50,"melody"],[17.9925,39,"kick"],[18.0875,25,"kick"],[18.125,40,"meow"],[18.48,100,"snare"],[18.7225,43,"kick"],[18.76,33,"kick"],[18.8475,25,"snare"],[18.9225,30,"snare"],[18.99,44,"snare"],[19.0675,31,"snare"],[19.1275,26,"snare"],[19.19,32,"snare"],[19.25,25,"snare"],[19.3225,28,"snare"],[19.4625,69,"snare"],[19.5325,17,"melody"],[19.7025,61,"melody"],[19.795,47,"kick"],[19.855,41,"melody"],[19.935,32,"snare"],[20.0975,23,"snare"],[20.3025,16,"melody"],[20.425,89,"snare"],[20.5875,34,"snare"],[20.69,57,"snare"],[20.835,19,"snare"],[20.89,29,"snare"],[20.9575,37,"melody"],[21.1075,31,"snare"],[21.1425,36,"snare"],[21.2775,17,"kick"],[21.405,42,"snare"],[21.6625,100,"snare"],[21.8175,31,"kick"],[21.88,60,"melody"],[21.94,35,"kick"],[22.175,22,"melody"],[22.405,100,"snare"],[22.655,100,"melody"],[22.7025,56,"snare"],[22.77,30,"snare"],[22.8425,26,"snare"],[22.9175,40,"snare"],[22.985,34,"snare"],[23.0575,34,"snare"],[23.1425,35,"snare"],[23.24,34,"melody"],[23.3125,38,"kick"],[23.3775,25,"snare"],[23.63,100,"snare"],[23.755,36,"snare"],[23.795,28,"snare"],[23.89,36,"snare"],[24.1225,100,"melody"],[24.2175,42,"kick"],[24.2875,42,"snare"],[24.3425,43,"snare"],[24.4,35,"kick"],[24.5175,40,"snare"],[24.555,42,"melody"],[24.66,51,"kick"],[24.73,47,"snare"],[24.82,38,"snare"],[24.8775,33,"snare"],[24.915,23,"snare"],[24.9975,31,"snare"],[25.075,29,"melody"],[25.13,29,"kick"],[25.35,100,"melody"],[25.5975,59,"snare"],[25.7025,36,"snare"],[25.785,24,"melody"],[25.8475,27,"snare"],[25.9625,35,"snare"],[26.0725,37,"melody"],[26.1425,39,"melody"],[26.2075,34,"melody"],[26.335,87,"snare"],[26.4425,28,"snare"],[26.5625,20,"snare"],[26.6025,49,"melody"],[26.8625,38,"melody"],[26.9525,38,"meow"],[27.02,44,"meow"],[27.085,26,"snare"],[27.155,30,"snare"],[27.2825,24,"melody"],[27.4425,22,"snare"],[27.4875,81,"meow"],[27.5525,50,"meow"],[27.68,23,"kick"],[27.815,83,"snare"],[28.075,28,"melody"],[28.1825,25,"snare"],[28.29,18,"snare"],[28.3875,22,"melody"],[28.4275,22,"snare"],[28.5975,30,"kick"],[28.685,29,"snare"],[28.8325,40,"melody"],[28.8775,26,"snare"],[28.9275,27,"snare"],[29.0125,29,"snare"],[29.17,18,"kick"],[29.29,28,"snare"],[29.3525,24,"melody"],[29.45,39,"snare"],[29.53,100,"meow"],[29.575,52,"meow"],[29.7825,29,"melody"],[29.85,19,"melody"],[30.275,100,"snare"],[30.5125,100,"melody"],[30.56,53,"melody"],[30.625,30,"snare"],[30.73,21,"snare"],[30.765,19,"melody"],[30.81,33,"kick"],[30.905,31,"kick"],[31.015,54,"melody"],[31.09,36,"snare"],[31.14,29,"snare"],[31.175,32,"snare"],[31.255,36,"snare"],[31.365,31,"snare"],[31.51,48,"snare"],[31.5975,38,"melody"],[31.74,24,"kick"],[31.86,22,"kick"],[31.9975,100,"melody"],[32.07,58,"melody"],[32.235,49,"melody"],[32.345,69,"kick"],[32.505,64,"melody"],[32.6125,36,"snare"],[32.7275,29,"snare"],[32.8,33,"snare"],[32.855,36,"snare"],[32.9225,28,"snare"],[33.0075,27,"snare"],[33.0925,37,"snare"],[33.165,33,"snare"],[33.2525,25,"snare"],[33.3325,22,"snare"],[33.4175,64,"snare"],[33.56,50,"melody"],[33.64,39,"kick"],[33.7475,25,"kick"],[33.7875,40,"meow"],[34.11,100,"snare"],[34.3325,43,"kick"],[34.39,33,"kick"],[34.425,25,"snare"],[34.5325,30,"snare"],[34.5925,44,"snare"],[34.64,31,"snare"],[34.7,26,"snare"],[34.785,32,"snare"],[34.8225,25,"snare"],[34.8825,28,"snare"],[35.0225,69,"snare"],[35.065,17,"melody"],[35.2475,61,"melody"],[35.3375,47,"kick"],[35.3875,41,"melody"],[35.4675,32,"snare"],[35.57,23,"snare"],[35.925,89,"snare"],[36.06,34,"snare"],[36.135,30,"snare"],[36.1675,57,"snare"],[36.275,19,"snare"],[36.355,29,"snare"],[36.4075,37,"melody"],[36.5225,31,"snare"],[36.595,36,"snare"],[36.705,17,"kick"],[36.8325,42,"snare"],[37.065,100,"snare"],[37.2225,31,"kick"],[37.305,60,"melody"],[37.3875,22,"melody"],[37.555,22,"melody"],[37.76,100,"snare"],[37.9925,100,"melody"],[38.1175,30,"snare"],[38.1725,26,"snare"],[38.24,40,"snare"],[38.2925,34,"snare"],[38.3675,34,"snare"],[38.44,32,"melody"],[38.525,35,"snare"],[38.6325,38,"kick"],[38.68,25,"snare"],[38.9025,100,"snare"],[39.0125,36,"snare"],[39.055,28,"snare"],[39.115,36,"snare"],[39.36,100,"melody"],[39.455,42,"kick"],[39.5125,42,"snare"],[39.595,43,"snare"],[39.7125,40,"snare"],[39.7625,42,"melody"],[39.8675,51,"kick"],[39.925,47,"snare"],[40.015,38,"snare"],[40.0975,23,"snare"],[40.1525,31,"snare"],[40.1925,16,"melody"],[40.2475,29,"melody"],[40.2975,29,"kick"],[40.505,100,"melody"],[40.7325,59,"snare"],[40.825,36,"snare"],[40.8875,21,"melody"],[40.92,24,"melody"],[40.9925,27,"snare"],[41.085,35,"snare"],[41.18,37,"melody"],[41.2375,39,"melody"],[41.3025,34,"melody"],[41.43,87,"snare"],[41.495,24,"melody"],[41.6225,28,"snare"],[41.6725,49,"melody"],[41.9175,38,"melody"],[41.985,25,"snare"],[42.0325,38,"meow"],[42.0725,44,"meow"],[42.1175,26,"snare"],[42.2375,30,"snare"],[42.3025,24,"melody"],[42.435,22,"snare"],[42.49,81,"meow"],[42.56,50,"meow"],[42.6475,18,"melody"],[42.7225,23,"kick"],[42.795,83,"snare"],[43.0675,28,"melody"],[43.12,25,"snare"],[43.23,18,"snare"],[43.285,19,"melody"],[43.36,22,"melody"],[43.495,30,"kick"],[43.5975,29,"snare"],[43.7425,40,"melody"],[43.84,27,"snare"],[43.9075,29,"snare"],[44.065,18,"kick"],[44.175,28,"snare"],[44.26,24,"melody"],[44.32,39,"snare"],[44.3975,100,"meow"],[44.495,30,"kick"],[44.6275,29,"melody"],[44.73,19,"melody"],[45.0975,100,"snare"],[45.31,100,"melody"],[45.3575,53,"melody"],[45.43,30,"snare"],[45.5125,21,"snare"],[45.5475,19,"melody"],[45.5925,33,"kick"],[45.675,31,"kick"],[45.7725,54,"melody"],[45.8475,36,"snare"],[45.8975,29,"snare"],[45.9325,32,"snare"],[46.015,36,"snare"],[46.0625,29,"snare"],[46.135,31,"snare"],[46.2375,48,"snare"],[46.345,38,"melody"],[46.475,24,"kick"],[46.5825,22,"kick"],[46.69,100,"melody"],[46.7875,58,"melody"],[46.93,49,"melody"],[47.0175,69,"kick"],[47.1825,64,"melody"],[47.2575,36,"snare"],[47.38,29,"snare"],[47.495,36,"snare"],[47.5625,28,"snare"],[47.6475,37,"snare"],[47.78,33,"snare"],[47.9,25,"snare"],[47.9325,22,"snare"],[48.01,64,"snare"],[48.145,50,"melody"],[48.2175,39,"kick"],[48.36,40,"meow"],[48.6475,100,"snare"],[48.8725,43,"kick"],[48.965,25,"snare"],[49.045,30,"snare"],[49.0975,44,"snare"],[49.1525,31,"snare"],[49.2175,32,"snare"],[49.3275,25,"snare"],[49.395,28,"snare"],[49.5,69,"snare"],[49.57,17,"melody"],[49.7125,61,"melody"],[49.7925,47,"kick"],[49.8425,41,"melody"],[49.93,32,"snare"],[50.05,23,"snare"],[50.3475,89,"snare"],[50.495,34,"snare"],[50.57,57,"snare"],[50.675,19,"snare"],[50.7425,29,"snare"],[50.825,37,"melody"],[50.8975,31,"snare"],[50.995,36,"snare"],[51.0675,17,"kick"],[51.185,42,"snare"],[51.4125,100,"snare"],[51.545,31,"kick"],[51.625,60,"melody"],[51.855,22,"melody"],[52.0475,100,"snare"],[52.255,100,"melody"],[52.3675,30,"snare"],[52.4425,26,"snare"],[52.4875,40,"snare"],[52.5425,34,"snare"],[52.6075,34,"snare"],[52.6775,35,"snare"],[52.7625,34,"melody"],[52.8225,38,"snare"],[52.8575,38,"kick"],[52.8925,25,"snare"],[53.1025,100,"snare"],[53.18,36,"snare"],[53.2525,28,"snare"],[53.3,36,"snare"],[53.5275,100,"melody"],[53.5875,42,"kick"],[53.6725,42,"snare"],[53.7375,43,"snare"],[53.7725,35,"kick"],[53.855,40,"snare"],[53.9275,42,"melody"],[53.9825,51,"kick"],[54.08,47,"snare"],[54.175,38,"snare"],[54.215,23,"snare"],[54.2875,31,"snare"],[54.4,29,"melody"],[54.5925,100,"melody"],[54.8075,59,"snare"],[54.9075,36,"snare"],[54.955,24,"melody"],[55.04,27,"snare"],[55.145,35,"snare"],[55.2175,39,"melody"],[55.3375,34,"melody"],[55.4525,87,"snare"],[55.5075,24,"melody"],[55.585,28,"snare"],[55.6775,49,"melody"],[55.9,38,"melody"],[55.97,38,"meow"],[56.0375,44,"meow"],[56.09,26,"snare"],[56.1475,24,"melody"],[56.195,30,"snare"],[56.2525,24,"melody"],[56.41,22,"snare"],[56.4425,81,"meow"],[56.485,50,"meow"],[56.5325,20,"kick"],[56.58,17,"kick"],[56.62,18,"melody"],[56.655,23,"kick"],[56.7125,83,"snare"],[56.9925,28,"melody"],[57.12,18,"snare"],[57.21,22,"melody"],[57.37,30,"kick"],[57.46,29,"snare"],[57.535,22,"snare"],[57.5775,40,"melody"],[57.6775,27,"snare"],[57.7575,29,"snare"],[57.9275,18,"kick"],[58.0,28,"snare"],[58.085,24,"melody"],[58.135,39,"snare"],[58.1975,100,"meow"],[58.2725,52,"meow"],[58.44,29,"melody"],[58.495,19,"melody"],[58.8425,100,"snare"],[59.05,100,"melody"],[59.17,30,"snare"],[59.2325,21,"snare"],[59.305,33,"kick"],[59.4125,31,"kick"],[59.4875,54,"melody"],[59.56,36,"snare"],[59.6425,32,"snare"],[59.69,36,"snare"],[59.8,31,"snare"],[59.9025,48,"snare"],[59.9975,38,"melody"],[60.1325,24,"kick"],[60.235,22,"kick"],[60.3275,100,"melody"],[60.375,58,"melody"],[60.545,49,"melody"]]}}};
const DN_AC2_CHARTS={"steady":{"easy":[[1.595,0,0,0],[3.708,1,0,0],[5.048,2,0,0],[5.843,0,0,0],[7.17,1,0,0],[7.702,0,0,0],[9.02,2,0,0],[10.09,0,0,0],[11.685,1,0,0],[13.543,2,0,0],[14.34,2,0,0],[15.143,1,0,0.58],[16.198,2,0,0],[16.758,1,0,0.743],[18.48,2,0,0],[20.425,1,0,0],[21.663,3,0,0],[22.405,1,0,0],[23.63,1,0,0],[24.122,2,0,0],[25.35,2,0,0],[26.335,3,0,0],[29.53,2,0,0],[30.275,2,0,0],[31.997,1,0,0],[32.505,3,0,0.697],[34.11,2,0,0],[35.925,3,0,0],[37.065,3,0,0],[37.76,0,0,0],[38.903,1,0,0],[39.36,3,0,0],[40.505,2,0,0],[41.43,1,0,0],[44.398,2,0,0],[45.097,2,0,0],[46.69,1,0,0],[47.182,3,0,0.627],[48.648,2,0,0],[50.347,3,0,0],[51.413,3,0,0],[52.047,0,0,0],[53.102,3,0,0],[53.528,0,0,0],[54.593,2,0,0],[55.453,0,0,0],[58.197,2,0,0],[58.843,2,0,0],[60.328,1,0,0]],"hard":[[1.595,0,0,0],[3.708,1,0,0],[5.048,2,0,0],[5.843,0,0,0],[6.107,1,0,0.511],[7.17,0,0,0],[7.702,3,0,0],[9.02,2,0,0],[10.09,0,0,0],[10.387,1,0,0.58],[11.33,2,0,0],[11.685,0,0,0],[13.543,2,0,0],[14.34,2,0,0],[14.602,1,0,0],[15.143,0,0,0.58],[16.198,2,0,0.511],[18.48,1,0,0],[20.425,1,0,0],[21.663,3,0,0],[22.405,1,0,0],[23.63,1,0,0],[24.122,2,0,0],[25.35,2,0,0],[26.335,3,0,0],[26.602,1,0,0.534],[27.488,2,0,0],[27.815,3,0,0],[29.53,2,0,0],[30.275,2,0,0],[31.015,1,0,0.534],[31.997,2,0,0.464],[34.11,2,0,0],[35.925,3,0,0],[37.065,3,0,0],[37.76,0,0,0],[38.903,1,0,0],[39.36,3,0,0],[40.505,2,0,0],[41.43,1,0,0],[42.795,3,0,0],[44.398,2,0,0],[45.097,2,0,0],[45.773,3,0,0.534],[46.69,2,0,0],[47.182,3,0,0.627],[48.648,2,0,0],[49.5,0,0,0],[50.347,2,0,0],[51.413,3,0,0],[52.047,0,0,0],[53.102,3,0,0],[53.528,0,0,0],[54.593,2,0,0],[55.453,0,0,0],[56.443,2,0,0],[56.712,3,0,0],[58.197,2,0,0],[58.843,2,0,0],[59.487,3,0,0.464],[60.328,2,0,0]]},"fast":{"easy":[[1.595,0,0,0],[3.708,1,0,0],[5.048,2,0,0],[5.843,0,0,0],[7.17,1,0,0],[7.702,0,0,0],[9.02,2,0,0],[10.09,0,0,0],[11.685,1,0,0],[13.543,2,0,0],[14.34,2,0,0],[15.143,1,0,0.58],[16.198,2,0,0],[16.758,1,0,0.743],[18.48,2,0,0],[20.425,1,0,0],[21.663,3,0,0],[22.405,1,0,0],[23.63,1,0,0],[24.122,2,0,0],[25.35,2,0,0],[26.335,3,0,0],[29.53,2,0,0],[30.275,2,0,0],[31.997,1,0,0],[32.505,3,0,0.697],[34.11,2,0,0],[35.925,3,0,0],[37.065,3,0,0],[37.76,0,0,0],[38.903,1,0,0],[39.36,3,0,0],[40.505,2,0,0],[41.43,1,0,0],[44.398,2,0,0],[45.097,2,0,0],[46.69,1,0,0],[47.182,3,0,0.627],[48.648,2,0,0],[50.347,3,0,0],[51.413,3,0,0],[52.047,0,0,0],[53.102,3,0,0],[53.528,0,0,0],[54.593,2,0,0],[55.453,0,0,0],[58.197,2,0,0],[58.843,2,0,0],[60.328,1,0,0]],"hard":[[0.8,0,0,0],[1.595,1,0,0],[2.66,1,0,0],[3.708,2,0,0],[5.048,2,1,0],[5.843,0,0,0],[6.107,1,0,0.511],[7.17,0,1,0],[7.702,3,0,0],[8.268,0,0,0],[9.02,2,0,0],[9.295,1,0,0],[10.09,0,0,0],[10.387,1,0,0.58],[11.33,2,0,0],[11.685,0,0,0],[13.543,2,0,0],[14.34,2,0,0],[14.602,1,0,0],[15.143,0,0,0.58],[16.198,2,0,0.511],[17.733,3,0,0],[18.48,3,0,0],[19.462,1,0,0],[20.425,2,0,0],[21.663,3,1,0],[22.405,1,0,0],[22.655,1,0,0.464],[23.63,3,0,0],[24.122,2,0,0],[25.35,2,0,0],[25.598,1,0,0],[26.335,3,0,0],[26.602,1,0,0.534],[27.488,2,0,0],[27.815,3,0,0],[28.832,3,0,0],[29.53,2,0,0],[30.275,2,1,0],[30.512,1,0,0],[31.015,3,0,0.534],[31.997,2,0,0.464],[34.11,2,0,0],[35.925,3,0,0],[37.065,3,0,0],[37.76,0,0,0],[37.992,3,0,0],[38.903,1,1,0],[39.36,3,0,0],[39.595,1,0,0],[39.867,0,0,0],[40.505,2,0,0],[40.733,1,0,0],[41.43,1,0,0],[41.672,3,0,0.488],[42.49,2,0,0],[42.795,1,0,0],[43.742,1,0,0],[44.398,2,0,0],[45.097,2,1,0],[45.31,3,0,0],[45.773,3,0,0.534],[46.69,2,0,0],[47.182,3,0,0.627],[48.01,2,0,0],[48.648,3,0,0],[49.5,0,0,0],[49.712,2,0,0],[50.347,3,0,0],[51.413,3,1,0],[52.047,0,0,0],[52.255,3,0,0],[53.102,0,0,0],[53.528,1,0,0],[54.593,2,0,0],[54.807,1,0,0],[55.453,0,0,0],[55.678,3,0,0.488],[56.443,2,0,0],[56.712,0,0,0],[58.197,2,0,0],[58.843,2,0,0],[59.05,1,0,0],[59.487,0,0,0.464],[60.328,2,0,0],[60.545,0,0,0]]}};
const DN_SONGS={c:{key:'c',id:'alley-cat',nm:'Alley Cat',by:'Tallbeard',kind:'Funky',loop:DN_AC2_LOOP,charts:DN_AC2_CHARTS},a:{key:'a',id:'alley-cat',nm:'Alley Cat',by:'Tallbeard',kind:'Funky',loop:DN_LOOP,charts:DN_CHARTS6},p:{key:'p',id:'piecemeal',nm:'Piecemeal',by:'Tallbeard',kind:'Sweet',loop:DN_PM_LOOP,charts:DN_PM_CHARTS}};
const DN_SONG_KEYS=['c','p'],DN_PROF_LOOP=new WeakMap();
for(const k of Object.keys(DN_SONGS)){const L=DN_SONGS[k].loop;for(const p of Object.values(L.profiles))DN_PROF_LOOP.set(p,L);}
const DN_SONG_RE=/^beat7[a-z][ns][eh]-/;
const dnSongOf=r=>typeof r==='string'&&DN_SONG_RE.test(r)&&DN_SONGS[r[5]]||DN_SONGS.a;
const dnLoopNow=()=>DANCE.profile&&DN_PROF_LOOP.get(DANCE.profile)||DN_LOOP;
const dnLoopOf=p=>p&&DN_PROF_LOOP.get(p)||DN_LOOP;   /* the round's length comes from its song (3 Dec: Alley Cat v2 is 61 s) */
const dnSolo=()=>DN_TEST||!!DANCE.bot;   /* a round with the Dance Buddy: the test page, or practice in the game (3 Dec) */
const dnLevelOf=r=>typeof r!=='string'?null:/^beat6[ns][eh]-/.test(r)?{song:r[5]==='s'?'fast':'steady',hard:r[6]==='h',k:'a'}:
  DN_SONG_RE.test(r)&&DN_SONGS[r[5]]?{song:r[6]==='s'?'fast':'steady',hard:r[7]==='h',k:r[5]}:null;
const DN_PITCH=typeof HTMLMediaElement!=='undefined'&&
  ('preservesPitch' in HTMLMediaElement.prototype?'preservesPitch':
    'webkitPreservesPitch' in HTMLMediaElement.prototype?'webkitPreservesPitch':'');
function dnProfile(r){
  if(typeof r!=='string')return null;
  if(DN_SONG_RE.test(r)){const song=DN_SONGS[r[5]];return song?song.loop.profiles[r[6]==='s'?'fast':'steady']:null;}
  if(r.startsWith(DN_FAST_PREFIX)||r.startsWith(DN_AUTHORED_FAST)||r.startsWith(DN_MAPPED_FAST)||r.startsWith('beat6s'))return DN_LOOP.profiles.fast;
  return r.startsWith(DN_STEADY_PREFIX)||r.startsWith(DN_AUTHORED_STEADY)||r.startsWith(DN_MAPPED_STEADY)||r.startsWith('beat6n')?DN_LOOP.profiles.steady:null;
}
const dnOnBeat=r=>typeof r==='string'&&(r.startsWith(DN_BEAT_PREFIX)||r.startsWith(DN_FX_PREFIX)||!!dnProfile(r));
function dnRoundId(a,pitch=!!DN_PITCH,pick=null){
  const base=realMs().toString(36)+'-'+dnHash(MP.me).toString(36)+'-'+(++DANCE.serial);
  if(!(a.v>=DN_BEAT_BUILD))return base;
  // Older spectators can still index the 20-arrow classic chart to read a move.
  const fast=pitch&&a.dp;
  const hard=pick?!!pick.hard:!SET.danceEasy;   /* 🎵 3 Dec: the song and level come from the song screen */
  const pk=pick&&pick.k==='c'&&!(a.v>=DN_C_BUILD)?'a':pick&&pick.k;   /* a partner older than Alley Cat v2 gets the old one */
  const prefix=a.v>=DN_SONG_BUILD&&pick?'beat7'+(DN_SONGS[pk]?pk:'a')+(fast?'s':'n')+(hard?'h':'e')+'-':a.v>=DN_HOLD_BUILD?'beat6'+(fast?'s':'n')+(hard?'h':'e')+'-':a.v>=DN_MAP_BUILD?(fast?DN_MAPPED_FAST:DN_MAPPED_STEADY):a.v>=DN_CHART_BUILD?(fast?DN_AUTHORED_FAST:DN_AUTHORED_STEADY):
    a.v>=DN_LOOP_BUILD?(fast?DN_FAST_PREFIX:DN_STEADY_PREFIX):a.v>=DN_FX_BUILD?DN_FX_PREFIX:DN_BEAT_PREFIX;
  let r=prefix+base,n=0;
  while(new Set(dnClassic(r).map(note=>note.d)).size<4)r=prefix+base+'-'+(++n);
  return r;
}
function dnBeatAt(t,profile){
  if(!profile)return (t-DN_TRACK.firstBeat)/DN_PERIOD;
  const parts=profile.segments;
  let i=parts.length-1;
  while(i>0&&t<parts[i][0])i--;
  const part=parts[i];
  const L=DN_PROF_LOOP.get(profile)||DN_LOOP;
  return i*L.beats+((t-part[0])*part[2]-L.firstBeat)*L.bpm/60;
}
function dnAccents(profile,seed){
  const random=DanceChart.seeded(seed^0x7b31d),out=[];
  let previous=-.2,lastDouble=-4,slot=-1,choices=[];
  function flush(){
    if(!choices.length)return;
    choices.sort((a,b)=>b.rank-a.rank);
    const first=choices[0],run=random()<.37;
    let second=null,rank=-Infinity;
    for(const candidate of choices){
      const gap=Math.abs(candidate.at-first.at);
      if(gap<.124)continue;
      const priority=candidate.rank+(run&&gap<.31?30:0);
      if(priority>rank){second=candidate;rank=priority;}
    }
    const selected=second&&second.power>=20?[first,second].sort((a,b)=>a.at-b.at):[first];
    for(const note of selected){
      if(note.at-previous<.122)continue;
      const lane=out.length?(out[out.length-1].lane+1+Math.floor(random()*3))%4:Math.floor(random()*4);
      out.push({time:note.at,lane,kind:note.kind});previous=note.at;
      if(note.power>=86&&note.at-lastDouble>3.15&&random()<.16){
        out.push({time:note.at,lane:(lane+2)%4,kind:note.kind});
        lastDouble=note.at;
      }
    }
    choices=[];
  }
  for(const [at,power,kind] of profile.accents){
    const bucket=Math.floor(dnBeatAt(at,profile)/2);
    if(bucket!==slot){flush();slot=bucket;}
    choices.push({at,power,kind,rank:power+(kind==='meow'?39:kind==='kick'?6:0)+random()*45});
  }
  flush();
  return out;
}
function dnChartRows(r){
  const lv=dnLevelOf(r);if(lv)return DN_SONGS[lv.k].charts[lv.song][lv.hard?'hard':'easy'];
  return r.startsWith(DN_MAPPED_FAST)?DN_MAPPED.fast:r.startsWith(DN_MAPPED_STEADY)?DN_MAPPED.steady:r.startsWith(DN_AUTHORED_FAST)?DN_AUTHORED.fast:r.startsWith(DN_AUTHORED_STEADY)?DN_AUTHORED.steady:null;
}
function dnChart(r){
  if(!dnOnBeat(r))return dnPattern(r);
  const classic=dnPattern(r),seed=DanceChart.seedFor(r),style=dnStyle(r),profile=dnProfile(r);
  const starts=seed>>>10,seen=[0,0,0,0];
  const chart=dnChartRows(r);
  // Chart timestamps and dnClock are both relative to the end of the MP3 preroll.
  const notes=chart?chart.flatMap(([time,lane,double,len])=>double?[{time,lane},{time,lane:3-lane}]:[{time,lane,len}]):
    profile?dnAccents(profile,seed):DanceChart.makeChart(DN_TRACK,3,seed);
  return notes.map((note,i)=>{
    const d=note.lane;
    let move=i%DN_N;
    for(let n=0;n<DN_N;n++,move=(move+1)%DN_N)if(classic[move].d===d)break;
    const variant=style?style.moves[d][((starts>>>d)+seen[d]++)&1]:d;
    return {t:note.time,d,move,variant,kind:note.kind,len:note.len||0};
  });
}
/* Only Funky is playable in this slice. The catalogue groups the remaining songs for later rounds. */
const DN_TYPES={
  'alley-cat':'Funky','crushing-it':'Funky','hella-bumps':'Funky',
  'heart-shaped':'Sweet','piecemeal':'Sweet',
  'talking-cute':'Pixel','dance-field':'Pixel','penguin-town':'Pixel',
  'cloak-of-darkness':'Mystery','ludum-dare-30-04':'Mystery','never-miss':'Fast'
};
const DN_STYLES={
  Funky:{moves:[[4,5],[6,7],[8,9],[10,11]],arrow:'funky',spark:['#ff7aa8','#7cc8ff','#7fdcb5','#ffd45c'],
    perfect:'#ffe192',lights:['#ff76ac','#64e7d7']}
};
const DN_PERIOD=60/DN_TRACK.bpm;
const DN_REDUCED=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
const DN_COARSE=window.matchMedia&&window.matchMedia('(pointer:coarse)');
const DN_KEYS={ArrowLeft:0,ArrowDown:1,ArrowUp:2,ArrowRight:3,KeyD:0,KeyF:1,KeyJ:2,KeyK:3};
function dnCalm(){return SET.danceCalm===true||!!DN_REDUCED?.matches;}
const dnStyle=r=>typeof r==='string'&&(r.startsWith(DN_FX_PREFIX)||dnProfile(r))?DN_STYLES[DN_TYPES[DN_TRACK.id]]:null;
function dnMoveKind(variant,combo){return combo===10?13:combo===5?12:variant;}
function dnMoveTime(k){return k===13?1.03:k===12?.79:.58;}
function dnRememberMove(wire,note,index,combo,time,profile,chart){
  wire.mv=note.move;
  // A busy run still scores every arrow while a dancer finishes the phrase.
  // A combo milestone can take over immediately on its own musical accent.
  if(combo!==5&&combo!==10&&Number.isFinite(wire.at)){
    const start=wire.at/1000;
    if(profile){
      const k=dnMoveKind(chart[wire.m].variant,wire.c);
      if(dnBeatAt(note.t,profile)-dnBeatAt(start,profile)<DN_PHRASE_BEATS[k-4])return;
    }else if((wire.c===5||wire.c===10)&&time-start<dnMoveTime(dnMoveKind(4,wire.c)))return;
  }
  wire.m=index;wire.c=combo;wire.at=Math.round((profile?note.t:time)*1000);
}

/* Funky moves work on the same limbs the classic dance uses. t is the shared
   playback position; countdown and missed notes leave the dancer step-touching. */
function dnFunkyPoseLegacy(p,k,u,t){
  const b=p.b,l=p.legs[0],r=p.legs[1],a=p.arms[0],z=p.arms[1];
  const beat=(Math.max(0,t)-DN_TRACK.firstBeat)/DN_PERIOD;
  const side=Math.sin(beat*Math.PI),bounce=Math.abs(Math.sin(beat*Math.PI*2));
  b.position.x=.11*side;b.position.y=.027*bounce;b.rotation.set(.02,.12*side,-.12*side);
  p.head.rotation.set(0,0,.10*side);
  a.rotation.set(-.28*side,0,-.51-.26*side);z.rotation.set(.28*side,0,.51-.26*side);
  l.position.y=.62;r.position.y=.62;
  l.rotation.set(-.29*Math.max(0,side),-.12,-.16*Math.max(0,-side));
  r.rotation.set(.29*Math.min(0,side),.12,.16*Math.max(0,side));
  if(k<4)return;
  const s=Math.sin(Math.PI*u),wave=Math.sin(Math.PI*2*u),calm=DN_REDUCED&&DN_REDUCED.matches;
  switch(k){
    case 4: // Point up and pop the opposite hip.
      b.position.x-=.18*s;b.rotation.z=.26*s;p.head.rotation.z=.25*s;
      a.rotation.set(-.28*s,0,-2.67*s-.25);z.rotation.set(-.75*s,0,.70*s+.26);r.rotation.z=.31*s;break;
    case 5: // Turn on the spot with one foot tucked.
      b.rotation.y=(calm?1.5:Math.PI*2)*u*u*(3-2*u);b.position.y=.09*s;
      a.rotation.z=-1.28*s-.4;z.rotation.z=2.04*s+.3;l.rotation.x=-.58*s;r.rotation.y=.36*s;break;
    case 6: { // Sink into a low groove, keeping the shoes on the floor.
      const down=.29*s;b.position.y=-down;b.rotation.x=.25*s;
      l.position.y+=down/(b.scale.y||1);r.position.y+=down/(b.scale.y||1);
      l.rotation.set(.74*s,-.23*s,-.25*s);r.rotation.set(.74*s,.23*s,.25*s);
      a.rotation.set(-.86*s,0,-.55);z.rotation.set(-.86*s,0,.55);break;
    }
    case 7: { // Alternating shoulders and an angled jazz step.
      const roll=Math.sin(Math.PI*5*u)*s;
      b.rotation.set(-.08*s,.52*roll,.18*roll);p.head.rotation.z=-.24*roll;
      a.rotation.set(-1.18*s-.6*roll,0,-1.42*s);z.rotation.set(-1.18*s+.6*roll,0,1.42*s);
      l.rotation.z=-.27*s;r.rotation.z=.27*s;break;
    }
    case 8: // Clap high, then sweep the hands back down.
      a.rotation.set(-.3*s,.09*s,-3.12*s-.16);z.rotation.set(-.3*s,-.09*s,3.12*s+.16);
      b.position.y=.09*s;p.head.rotation.x=-.20*s;b.rotation.y=-.09*s;break;
    case 9: // Wide star jump.
      b.position.y=(calm?.16:.38)*s;a.rotation.z=-2.10*s-.32;z.rotation.z=2.10*s+.32;
      l.rotation.z=-.62*s;r.rotation.z=.62*s;b.rotation.z=-.08*s;break;
    case 10: // Kick forward and counterbalance with the opposite arm.
      r.rotation.set(-1.36*s,.36*s,.39*s);l.rotation.x=.17*s;b.rotation.z=-.16*s;
      b.position.x-=.11*s;a.rotation.set(-.90*s,0,-1.46*s);z.rotation.set(.67*s,0,.46*s+.32);break;
    case 11: { // Pass the wave across the shoulders and out the second hand.
      const sweep=Math.sin(Math.PI*clamp(u*1.5,0,1)),echo=Math.sin(Math.PI*clamp(u*1.5-.5,0,1));
      a.rotation.set(.4*echo,0,-.36-1.84*sweep);z.rotation.set(.4*sweep,0,.36+1.84*echo);
      b.rotation.z=.32*(sweep-echo);p.head.rotation.z=-.19*(sweep-echo);break;
    }
    case 12: // Five combo: two heel-toe steps with alternating high fists.
      b.position.x=.23*wave;b.rotation.y=.43*wave;b.rotation.z=-.23*wave;
      a.rotation.z=-.43-2.22*Math.max(0,wave);z.rotation.z=.43-2.22*Math.min(0,wave);
      l.rotation.x=wave*-.75;r.rotation.x=wave*.75;b.position.y=.13*Math.abs(wave);break;
    case 13: // Ten combo: a rising full turn, then a wide-legged landing.
      b.position.y=(calm?.17:.49)*s;b.rotation.y=(calm?1.5:Math.PI*2)*u*u*(3-2*u);
      a.rotation.z=-.44-1.83*s;z.rotation.z=.44+1.83*s;l.rotation.z=-.52*s;r.rotation.z=.52*s;
      b.rotation.x=-.11*s;p.head.rotation.z=.17*wave;break;
  }
}
const DN_PHRASE_BEATS=[2,2,1,2,1,2,1,2,2,2];
function dnEase(value){const x=clamp(value,0,1);return x*x*(3-2*x);}
function dnPhrasePose(p,k,u,beat){
  const b=p.b,l=p.legs[0],r=p.legs[1],a=p.arms[0],z=p.arms[1],h=p.head;
  const bounce=.5-.5*Math.cos(Math.PI*2*Math.max(0,beat)),knee=.12*bounce,drop=.037*bounce;
  const hip=.62+drop/b.scale.y+.62*(Math.cos(knee)-1)+.03*Math.sin(knee);
  const foot=.62*Math.sin(knee)+.03*(1-Math.cos(knee));
  b.position.set(0,-drop,0);b.rotation.set(0,0,0);
  l.position.set(-.105,hip,foot);r.position.set(.105,hip,foot);
  l.rotation.set(knee,0,0);r.rotation.set(knee,0,0);
  a.rotation.set(-.045*bounce,0,-.22-.038*bounce);z.rotation.set(-.045*bounce,0,.22+.038*bounce);
  h.rotation.set(.027*bounce,0,0);
  if(k<4)return;
  const hold=dnEase(u*7)*dnEase((1-u)*3.8),step=hold*Math.sin(Math.PI*2*u);
  const second=dnEase((u-.37)*6),early=hold*(1-second),late=hold*second;
  switch(k){
    case 4: // Saturday Night Fever: point high, then diagonally across the torso.
      b.position.x=.065*step;b.rotation.set(-.035*hold,.20*hold,-.18*early+.12*late);
      a.rotation.set(-.22*early-.78*late,.35*late,-.22-2.23*early+.31*late);
      z.rotation.set(.10*hold,0,.23+.74*hold);h.rotation.set(-.17*early,.20*hold,-.19*early+.11*late);
      l.rotation.z=-.20*early;r.rotation.set(knee-.22*late,.31*hold,.14*late);break;
    case 5: // Hustle: back rock, recover and turn across the supporting foot.
      b.position.z=-.12*early+.10*late;b.position.x=.09*step;b.rotation.set(.10*early,1.13*step,-.15*step);
      l.rotation.set(knee+.35*early-.25*late,-.21*late,-.14*hold);
      r.rotation.set(knee-.35*early+.16*late,.49*late,.12*hold);
      a.rotation.set(-.41*late,0,-.22-.92*early);z.rotation.set(-.58*early,0,.22+1.11*late);
      h.rotation.set(.08*early,-.47*step,.13*step);break;
    case 6: // The Bump: sink onto the right foot and push the hip out.
      b.position.x=.19*hold;b.position.y-=.065*hold;b.rotation.set(-.11*hold,-.10*hold,.27*hold);
      l.position.y+=.11*hold;r.position.y+=.075*hold;
      l.rotation.set(knee-.29*early,-.26*hold,-.31*hold);r.rotation.set(knee+.23*hold,.18*hold,-.08*hold);
      a.rotation.set(-.45*hold,0,-.22-1.22*hold);z.rotation.set(.15*hold,0,.25+.53*hold);
      h.rotation.set(.06*hold,-.13*hold,-.20*hold);break;
    case 7: { // Funky Chicken: two shoulder pumps, elbows out, alternating taps.
      const pump=.5-.5*Math.cos(Math.PI*4*u);
      b.rotation.set(.17*hold,.14*step,.12*step);b.position.x=.074*step;
      a.rotation.set(-.72*pump*hold,.38*hold,-.22-(.90+.58*pump)*hold);
      z.rotation.set(-.72*pump*hold,-.38*hold,.22+(.90+.58*pump)*hold);
      l.rotation.set(knee-.41*early,-.20*hold,-.19*early);r.rotation.set(knee-.41*late,.20*hold,.19*late);
      h.rotation.set(-.13*pump*hold,-.14*step,-.12*step);break;
    }
    case 8: // Locking point and wrist roll: circular reach, then a firm stop.
      b.position.x=-.13*hold;b.rotation.set(.09*hold,-.29*hold,.19*hold);
      a.rotation.set(-.59*early-.87*late,.83*step,-.22-1.2*hold);
      z.rotation.set(-.50*early,.52*early,.22+.71*late);h.rotation.set(.07*early,-.34*late,.12*hold);
      l.rotation.set(knee+.16*hold,-.23*hold,-.18*hold);r.rotation.set(knee-.44*early,.24*late,.23*hold);break;
    case 9: { // Bus Stop: side, cross behind, side, tap in, compressed to two beats.
      const cross=dnEase((u-.16)*12)*dnEase((.55-u)*10),tap=dnEase((u-.62)*12)*dnEase((1-u)*9);
      b.position.x=-.23*hold;b.rotation.set(.04*hold,.24*cross,-.19*early+.24*tap);
      l.position.x-=.14*early;r.position.x-=.29*cross+.09*tap;r.position.z-=.19*cross;
      l.rotation.set(knee-.23*tap,-.16*hold,-.27*early);
      r.rotation.set(knee+.35*cross-.33*tap,.18*hold,.37*cross);
      a.rotation.set(-.63*late,0,-.22-.86*early);z.rotation.set(-.55*early,0,.22+.83*late);
      h.rotation.set(-.07*tap,-.29*cross,.14*hold);break;
    }
    case 10: // Kick-ball-change: flick, ball of foot down, rock onto the other leg.
      b.position.x=-.13*early+.10*late;b.rotation.set(-.16*early,.25*hold,.18*step);
      r.rotation.set(knee-1.17*early+.27*late,.24*hold,.26*early);
      l.rotation.set(knee+.18*early-.37*late,-.15*hold,-.18*late);
      a.rotation.set(-.80*early,0,-.22-1.07*early);z.rotation.set(-.69*late,0,.22+.88*late);
      h.rotation.set(.12*early,-.09*step,.12*step);break;
    case 11: { // Robot arm wave: close one joint at a time from shoulder to shoulder.
      const from=dnEase(u*8)*dnEase((.66-u)*6),to=dnEase((u-.27)*7)*dnEase((1-u)*9);
      b.position.x=.088*(to-from);b.rotation.set(.12*hold,.22*step,.27*(from-to));
      a.rotation.set(-.71*from-.14*to,.38*to,-.22-1.38*from-.43*to);
      z.rotation.set(-.15*from-.71*to,-.38*from,.22+.43*from+1.38*to);
      l.rotation.set(knee+.22*from,-.18*from,-.11*hold);r.rotation.set(knee-.25*to,.27*to,.12*hold);
      h.rotation.set(.10*hold,-.24*step,-.28*(from-to));break;
    }
    case 12: // Scoo B Doo: little kick, switch, and a two-arm lock.
      b.position.x=-.11*step;b.position.y+=.06*early;b.rotation.set(.12*late,.28*step,-.17*step);
      l.rotation.set(knee-.65*early,-.13*hold,-.19*hold);r.rotation.set(knee-.74*late,.13*hold,.19*hold);
      a.rotation.set(-.48*early-.82*late,0,-.22-1.24*late);
      z.rotation.set(-.53*early-.82*late,0,.22+1.24*late);h.rotation.set(-.14*late,.10*step,.16*step);break;
    case 13: { // Hustle spot turn into a disco point.
      const turn=dnEase(u*1.55),point=hold*dnEase((u-.57)*8);
      b.rotation.set(-.08*point,DN_REDUCED&&DN_REDUCED.matches?1.05*step:Math.PI*2*turn,-.17*point);
      b.position.y+=.13*early;b.position.x=-.10*point;
      l.rotation.set(knee-.32*early,-.26*hold,-.19*point);r.rotation.set(knee+.34*early,.25*hold,.23*point);
      a.rotation.set(-.25*early,0,-.22-1.52*early-2.11*point);
      z.rotation.set(-.67*early,0,.22+1.26*early+.58*point);h.rotation.set(-.22*point,-.31*early,-.15*point);break;
    }
  }
}
const DN_RATINGS=[
  {label:'Perfect',ink:'#ffe184',dark:'#813c36',points:15},
  {label:'Good',ink:'#b2f4c5',dark:'#295846',points:10},
  {label:'OK',ink:'#a5e6ff',dark:'#2e4f79',points:5},
  {label:'What?',ink:'#ffc3df',dark:'#763364',points:0},
  {label:'Dude...',ink:'#e4d9fa',dark:'#524168',points:0},
  {label:'Hit',ink:'#fff3e7',dark:'#5a446c',points:0}
];
const DN_PERFECT=0,DN_GOOD=1,DN_OK=2,DN_WHAT=3,DN_DUDE=4,DN_HIT=5,DN_RATINGS_BUILD=2026112510;
function dnRating(error){
  const n=Math.abs(error);
  return n<=.10?DN_PERFECT:n<=.19?DN_GOOD:n<=DN_WIN?DN_OK:DN_WHAT;
}
function dnTally(){return {counts:new Uint16Array(5),combo:0,best:0};}
function dnTallyRating(tally,grade){
  tally.counts[grade]++;
  tally.combo=grade<=DN_OK?tally.combo+1:0;
  if(tally.combo>tally.best)tally.best=tally.combo;
}
function dnPeerGrade(delta,count,newRules){
  if(count!==1)return DN_HIT;
  if(delta===15)return DN_PERFECT;
  if(delta===10&&newRules)return DN_GOOD;
  if(delta===5&&newRules)return DN_OK;
  return DN_HIT;
}
function dnLeadTarget(mine,other){
  return Math.max(-1,Math.min(1,(mine-other)/480));
}
/* The new profile is a continuous stereo file, so a loop boundary never
   needs a media seek. The shared time disciplines the audible media cursor. */
const DN_MEDIA={el:null,primed:false,tried:false,blocked:false,next:0,profile:null,start:0,
  goTimer:0,syncTimer:0,lastRateAt:0,lastSeekAt:-2,countQueued:false,run:0,playing:false,clockAt:0,clockTime:0,clockSource:-1};
function dnAudio(){
  const A=DN_MEDIA;
  if(!A.el){
    A.el=new Audio();A.el.playsInline=true;A.el.preload='auto';
    A.el.addEventListener('seeking',()=>{A.clockAt=0;});
    A.el.addEventListener('playing',()=>{
      if(A.profile&&!A.playing){
        A.playing=true;
        dnDiscipline(true);
      }
    });
  }
  return A.el;
}
function dnPrime(){
  const A=DN_MEDIA;
  if(!SET.sound||A.primed)return;
  const el=dnAudio();
  if(!el.hasAttribute('src'))el.src='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
  A.primed=true;
  el.play()?.catch(()=>{A.primed=false;});
}
function dnOutputDelay(){
  return AC&&AC.state==='running'?Math.max(0,AC.outputLatency||0)+Math.max(0,AC.baseLatency||0):0;
}
function dnLatency(){
  return clamp(Number(SET.danceLatency)||0,-200,200);
}
function dnClock(shared){
  const A=DN_MEDIA,el=A.el;
  if(shared< -DN_LOOP.preroll||!SET.sound||!A.playing||!el||el.paused||el.seeking||el.readyState<3){
    A.clockAt=0;return shared;
  }
  // Media cursors update in batches. Interpolate between reads from the
  // audible cursor so tiny output-buffer steps do not jerk the receptors.
  const now=performance.now(),raw=el.currentTime;
  if(!A.clockAt||now-A.clockAt>105){
    A.clockTime=raw;A.clockAt=now;A.clockSource=raw;
  }else if(raw!==A.clockSource){
    const elapsed=(now-A.clockAt)/1000*el.playbackRate,predicted=A.clockTime+elapsed;
    const delta=raw-predicted;
    A.clockTime=predicted+delta*(Math.abs(delta)>.018?.16:.32);
    A.clockAt=now;A.clockSource=raw;
  }
  const cursor=A.clockTime+(now-A.clockAt)/1000*el.playbackRate;
  return clamp(cursor,raw-.030,raw+.030)-DN_LOOP.preroll-dnOutputDelay()-dnLatency()/1000;
}
function dnLoadTrack(profile,start){
  dnStopTrack();
  if(!SET.sound)return;
  const A=DN_MEDIA,el=dnAudio();
  A.profile=profile;A.start=start;
  if(DN_PITCH)el[DN_PITCH]=true;
  el.playbackRate=1;
  el.src=profile?profile.src:DN_TRACK.src;el.load();
  if(profile){
    A.goTimer=setTimeout(dnStartMedia,Math.max(0,start-realMs()-(DN_LOOP.preroll+dnOutputDelay())*1000));
    A.syncTimer=setInterval(dnDiscipline,63);
  }
}
function dnStopTrack(){
  const A=DN_MEDIA,el=A.el;
  clearTimeout(A.goTimer);clearInterval(A.syncTimer);
  A.profile=null;A.run++;A.playing=false;A.clockAt=0;A.lastRateAt=-DN_LOOP.preroll;A.lastSeekAt=-DN_LOOP.preroll-1;A.tried=false;A.blocked=false;A.next=0;A.countQueued=false;
  if(el&&el.hasAttribute('src')){el.pause();el.removeAttribute('src');el.load();}
}
function dnStartMedia(){
  const A=DN_MEDIA;
  if(A.profile&&!A.tried)dnPlayTrack(Math.max(0,(realMs()-A.start)/1000+DN_LOOP.preroll+dnOutputDelay()));
}
function dnPlayTrack(t){
  const A=DN_MEDIA,el=A.el;
  if(!SET.sound||!el||!el.hasAttribute('src'))return;
  if(t<el.duration&&Math.abs(el.currentTime-t)>(A.profile?.045:.005)&&dnCanSeek(el,t))el.currentTime=t;
  A.tried=true;A.blocked=false;
  const run=A.run;
  el.play()?.catch(e=>{if(A.run===run&&e.name==='NotAllowedError')A.blocked=true;});
}
function dnCanSeek(el,t){return el.seekable.length>0&&t>=el.seekable.start(0)&&t<=el.seekable.end(el.seekable.length-1);}
function dnDiscipline(immediate){
  const A=DN_MEDIA,el=A.el;
  if(!A.profile||!el||el.paused||el.seeking||el.readyState<2)return;
  if(!SET.sound){el.pause();return;}
  const shared=(realMs()-A.start)/1000,latency=dnOutputDelay(),goal=shared+DN_LOOP.preroll+latency;
  if(goal<0||goal>=DN_LOOP.preroll+dnLoopOf(A.profile).duration-.12)return;
  const silent=shared<-.15&&el.currentTime<DN_LOOP.preroll-.13;
  if((silent&&immediate===true||shared>.6&&shared-A.lastSeekAt>1)&&
    Math.abs(el.currentTime-goal)>(silent?.022:.19)&&dnCanSeek(el,goal)){
    A.lastSeekAt=shared;el.currentTime=goal;
  }else if(DN_PITCH&&shared-A.lastRateAt>=(silent?.10:.17)){
    // The decoder can catch up during silence. Use gentler pitch-preserving
    // corrections once the song is audible and leave room for timer jitter.
    A.lastRateAt=shared;
    const error=dnClock(shared)+dnLatency()/1000-shared,limit=silent?.13:.035;
    const rate=Math.abs(error)<.006?1:Math.round(clamp(1-error*(silent?5:2.6),1-limit,1+limit)*200)/200;
    if(el.playbackRate!==rate)el.playbackRate=rate;
  }
}
function dnTrackTick(t){
  const A=DN_MEDIA,el=A.el;
  if(A.profile){
    if(t>=-DN_LOOP.preroll&&!A.tried)dnStartMedia();
    return;
  }
  if(t<0||!el)return;
  if(!SET.sound){el.pause();return;}
  if(!A.tried)dnPlayTrack(t);
  if(t<A.next||el.paused||el.seeking||el.readyState<2)return;
  A.next=t+.45;
  if(t<el.duration&&Math.abs(el.currentTime-t)>.08)el.currentTime=t;
}
function dnCountSound(){
  const A=DN_MEDIA,D=DANCE;
  if(A.countQueued||!SET.sound||!AC||AC.state!=='running')return;
  A.countQueued=true;
  const go=(D.s-realMs())/1000-dnOutputDelay(),beat=60/dnLoopNow().bpm;
  for(let n=3;n>=1;n--){
    const at=go-n*beat;if(at<0)continue;
    const f=630+(3-n)*155;
    tone(f,.07,'triangle',.13,at,f*.84);
    tone(1690+(3-n)*380,.041,'square',.042,at,930);
    tone(3400,.034,'triangle',.055,at+.015,1050);
  }
  if(go>=0){
    const lead=Math.max(0,go-.18);
    if(go>.05)tone(220,.16,'sine',.068,lead,630);
    tone(138,.16,'triangle',.19,go,65);
    tone(783,.20,'triangle',.10,go,1047);
    tone(2430,.071,'square',.041,go+.021,950);
  }
}
function dnHere(){const out=[];if(!MP.grp||!CUR)return out;for(const a of MP.peers.values()){if(!a.av)continue;if(CUR.id==='home'&&a.loc==='visit'&&a.ho===MP.me)out.push(a);else if(CUR.id==='visit'&&VIS.st==='in'&&((a.loc==='home'&&a.peer===VIS.host)||(a.loc==='visit'&&a.ho===VIS.host&&a.peer!==MP.me)))out.push(a);}return out;}
/* the disco floor of this house (world x,z and its floor), only with a disco ball in the house too */
function dnFloor(){if(!CUR||!S)return null;
  if(CUR.id==='bloom')return bbFloor();   /* 👶 the Bloom house's disco floor, only once Pip asked to dance */
  if(CUR.id==='home'){const mf=dnMyFloor(),fs=S.home.items.filter(it=>it.t==='discofloor'),f=fs.find(it=>(it.f|0)===mf)||fs[0];   /* (hunt 8 C05) the disco floor on your storey */if(!f)return null;const L=LOC.home;return{x:L.ox+f.x,z:L.oz+UPZ*(f.f|0)+f.z,fl:f.f|0,L,item:HOME_ITEMS.get(f.u)?.g};}
  if(CUR.id==='visit'&&LOC.visit&&LOC.visit.items){let f=null;for(const g of LOC.visit.items.children){const r=g.userData.row;if(!r)continue;if(r.t==='discofloor'&&(!f||(f.userData.fl|0)!==dnMyFloor()&&(g.userData.fl|0)===dnMyFloor()))f=g;}if(!f)return null;return{x:f.position.x,z:f.position.z,fl:f.userData.fl|0,L:LOC.visit,item:f};}
  return null;}
function dnMyFloor(){const L=CUR;return L?Math.round((P.z-L.oz)/UPZ):0;}
function dnCan(){if(DANCE.on||DANCE.ask||DANCE.mine||DANCE.res||P.ride||CUT)return false;const f=dnFloor();return !!f&&f.fl===dnMyFloor();}   /* 🎵 3 Dec (owner): practice with the Dance Buddy is always possible, friends or not */
/* 🎵 3 Dec 2026 (owner): Dance! → practice with the Dance Buddy or a friend here → the song screen (song + Easy/Hard) → Ready.
   With a friend on this version both pick; the asker's game spins between the two picks (dnVote) and sends the result. */
const DN_PICK={mode:'solo',peer:null,k:'c',hard:true,set:false,hear:null};
const DN_SPIN_MS=4500;
function dnPickOf(){if(!DN_PICK.set){DN_PICK.hard=!SET.danceEasy;DN_PICK.set=true;}return {k:DN_SONG_KEYS.includes(DN_PICK.k)?DN_PICK.k:'c',hard:DN_PICK.hard};}
function dnAsk(){const here=dnHere();
  if(!here.length){dnSongScreen('solo',null);return;}
  openPanel(`<div class="hd"><h2>🕺 Dance!</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div><div class="row wrap dnWho"><button class="btn butter" data-a="dnwho:">🐾 Practice (just me or my pet)</button>${here.map(a=>`<button class="btn mint" data-a="dnwho:${esc(a.peer)}">💃 ${esc(a.nm)}</button>`).join('')}</div><p class="dnSongNote">Practice gives no coins.</p>`,{bottom:true});}
ACT.dnwho=p=>{closePanel();if(!p){dnSongScreen('solo',null);return;}const a=MP.peers.get(p);if(a&&dnHere().includes(a))dnSongScreen('host',p);else toast('💛 They are not here anymore.',2.4);};
ACT.dnask=ACT.dnwho;
function dnSongLen(song){return fmtClock(song.loop.duration);}
function fmtClock(sec){sec=Math.round(sec);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');}
function dnSongScreen(mode,peer){
  DN_PICK.mode=mode;DN_PICK.peer=peer;const pick=dnPickOf(),a=peer?MP.peers.get(peer):null,old=mode==='host'&&a&&!(a.v>=DN_SONG_BUILD);
  if(old)DN_PICK.k='c';
  const bloom=CUR&&CUR.id==='bloom',pets=mode==='solo'&&!DN_TEST&&!bloom?dnPets():[];if(DN_PICK.pet&&!pets.some(p=>p.d.id===DN_PICK.pet))DN_PICK.pet=null;
  const petRow=mode==='solo'&&!DN_TEST&&!bloom?`<div class="row wrap dnPetRow"><span>Practise with</span>${pets.map(p=>`<button class="btn ${DN_PICK.pet===p.d.id?'butter':'white'}" data-a="dnpet:${esc(p.d.id)}" aria-pressed="${DN_PICK.pet===p.d.id}">${PET_TYPES[petKind(p.d)].icon} ${esc(dnNm(p.d.name))}</button>`).join('')}<button class="btn ${!DN_PICK.pet?'butter':'white'}" data-a="dnpet:" aria-pressed="${!DN_PICK.pet}">🙋 Just me</button></div>`:'';
  const sub=mode==='solo'&&bloom?`Dance with ${BB_KID}!`:mode==='solo'?(DN_TEST?'Practice with the Dance Buddy. No coins.':pets.length?'Practice round, no coins. Your pet always dances perfectly!':'Practice round, just you. No coins.'):mode==='host'?(old?`${esc(dnNm(a.nm))} has an older game, so you dance to Alley Cat.`:`You and ${esc(dnNm(a?a.nm:'your friend'))} both pick. The spinner decides!`):
    `${esc(dnNm(a?a.nm:'Your friend'))} picked too. The spinner decides!`;
  const rows=DN_SONG_KEYS.map(k=>{const g=DN_SONGS[k],on=DN_PICK.k===k,off=old&&k!=='c';
    return `<div class="dnSong${on?' on':''}${off?' off':''}"><button class="dnHear" data-a="dnhear:${k}" aria-label="Hear a bit of ${esc(g.nm)}"${off?' disabled':''}>${DN_PICK.hear&&DN_PICK.hear.k===k?'■':'▶'}</button>
      <button class="dnSongPick" data-a="dnsong:${k}" aria-pressed="${on}"${off?' disabled':''}><b>${esc(g.nm)}</b><span>${esc(g.kind)} · ${dnSongLen(g)} · ${esc(g.by)}</span></button>${on?'<i class="dnPicked">PICKED</i>':''}</div>`;}).join('');
  openPanel(`<div class="hd"><h2>🎵 Pick a song</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div><p class="dnSongNote">${sub}</p>${petRow}<div class="dnSongs">${rows}</div>
    <div class="row dnLvl"><span>Level</span><button class="btn ${!pick.hard?'butter':'white'}" data-a="dnlvl:easy" aria-pressed="${!pick.hard}">Easy</button><button class="btn ${pick.hard?'butter':'white'}" data-a="dnlvl:hard" aria-pressed="${pick.hard}">Hard</button>
    <span class="dnGrow"></span><button class="btn mint dnReady" data-a="dnready">💃 Ready!</button></div>`,{bottom:true,cls:'dnSongCard',onClose:dnSongClosed});}
function dnSongClosed(){dnHearStop();if(DN_PICK.mode==='guest'&&DANCE.mine&&DANCE.mine.st==='pk'){DANCE.mine.st='no';const r=DANCE.mine.r;setTimeout(()=>{if(DANCE.mine&&DANCE.mine.r===r&&DANCE.mine.st==='no')DANCE.mine=null;},6000);}}
function dnSongRedraw(){if(UI.open&&$('card').classList.contains('dnSongCard')){const st=$('card').scrollTop;UI.onClose=null;dnSongScreen(DN_PICK.mode,DN_PICK.peer);$('card').scrollTop=st;}}
/* 🐾 4 Dec (owner): practice with a pet you choose (it always dances perfectly) or alone; no Dance Buddy in the game any more. No contest: you see only your own score. */
function dnPets(){return PET_ACTORS.filter(p=>p.d&&p.d.type!=='horse'&&!p.ps&&p.loc===(CUR&&CUR.id)&&p.g&&p.g.visible!==false);}
ACT.dnpet=id=>{DN_PICK.pet=id||null;SFX.tap();dnSongRedraw();};
const dnPractice=()=>!DN_TEST&&!!DANCE.bot;
function dnPetPose(){const D=DANCE,b=D.bot,p=b&&b.pet;if(!p||!(D.on||D.res)||!b.av)return;const R=b.av.root,now=performance.now(),k=Math.max(0,1-(now-(D.petHop||0))/260);
  {const M=D.me&&D.me.root?D.me.root.position:R.position,rx=camera.matrixWorld.elements[0],rz=camera.matrixWorld.elements[2],l=Math.hypot(rx,rz)||1,a=[M.x+rx/l,M.z+rz/l],b=[M.x-rx/l,M.z-rz/l],far=Math.hypot(a[0]-R.position.x,a[1]-R.position.z)>Math.hypot(b[0]-R.position.x,b[1]-R.position.z)?b:a;p.x=far[0];p.z=far[1];}   /* a metre beside your dancer, towards the empty partner spot (your score card sits on the other side) */p.tx=p.x;p.tz=p.z;p.moving=false;p.g.position.set(p.x,(p.g.userData.baseY||0)+.35*Math.sin(k*Math.PI)*(k>0?1:0),p.z);
  p.g.visible=true;p.g.rotation.y=Math.atan2(camera.position.x-p.x,camera.position.z-p.z)+(D.petSpin||0);D.petSpin=(D.petSpin||0)*.9;}
ACT.dnsong=k=>{if(!DN_SONGS[k])return;DN_PICK.k=k;SFX.tap();dnSongRedraw();};
ACT.dnlvl=v=>{dnPickOf();DN_PICK.hard=v==='hard';SET.danceEasy=!DN_PICK.hard;saveSet();SFX.tap();dnSongRedraw();};
ACT.dnhear=k=>{const was=DN_PICK.hear&&DN_PICK.hear.k;dnHearStop();if(was===k||!DN_SONGS[k]){dnSongRedraw();return;}
  if(!SET.sound){toast('🔇 Sound is off (⚙️ Settings)',2.4);dnSongRedraw();return;}   /* no preview with Sound off (hunt 13 C04) */
  try{const el=new Audio(DN_SONGS[k].loop.profiles.steady.src+'#t='+DN_SONGS[k].loop.preroll);el.volume=.8;el.play().catch(()=>{});DN_PICK.hear={k,el,t:setTimeout(()=>{dnHearStop();dnSongRedraw();},12000)};}catch(e){}
  dnSongRedraw();};
function dnHearStop(){const h=DN_PICK.hear;if(!h)return;DN_PICK.hear=null;clearTimeout(h.t);try{h.el.pause();h.el.removeAttribute('src');h.el.load();}catch(e){}}
ACT.dnready=()=>{const pick=dnPickOf(),mode=DN_PICK.mode,peer=DN_PICK.peer;dnHearStop();UI.onClose=null;closePanel();
  if(mode==='solo'){const f=dnFloor();if(f&&!DANCE.on&&!DANCE.mine)dnTestRound(f,pick);return;}
  const a=peer&&MP.peers.get(peer);
  if(mode==='host'){if(a&&dnHere().includes(a))dnAskPeer(a,pick,true);else toast('💛 They are not here anymore.',2.4);return;}
  const m=DANCE.mine;   /* guest: send my pick; the asker's game spins and starts */
  if(m&&m.st==='pk'&&a&&a.dn&&a.dn.r===m.r&&a.dn.st==='ask'){m.pk=pick.k+(pick.hard?'h':'e');m.st='vote';m.t0=performance.now();toast('🎰 Waiting for '+dnNm(a.nm)+'…',3);}
  else{if(m&&m.st==='pk')DANCE.mine=null;toast('💛 Too late, the music stopped. Ask them!',2.6);}};
/* the vote: equal picks need no spin; otherwise a seeded coin, and one dancer's pick never wins 3 times in a row (per partner, this session) */
function dnVote(hp,gp,peer,seed){const q=seeded(dnHash(seed)),st=DANCE.streak[peer]||(DANCE.streak[peer]={s:[-1,0],l:[-1,0]});
  const one=(a,b,key)=>{if(a===b)return 2;let w=q()<.5?0:1;const t=st[key];if(t[0]===w&&t[1]>=2)w=1-w;t[1]=t[0]===w?t[1]+1:1;t[0]=w;return w;};
  const ws=one(hp[0],gp[0],'s'),wl=one(hp[1],gp[1],'l');
  return {k:(ws===1?gp:hp)[0],hard:(wl===1?gp:hp)[1]==='h',ws,wl};}
function dnAskPeer(a,pick,vote){if(DANCE.mine||DANCE.on)return;audioInit();SFX.tap();pick=pick||dnPickOf();
  if(vote&&a.v>=DN_SONG_BUILD){const r='vote-'+realMs().toString(36)+'-'+dnHash(MP.me).toString(36)+'-'+(++DANCE.serial);dnPrime();
    DANCE.ask={r,w:a.peer,t0:performance.now(),nm:a.nm,pick};DANCE.mine={r,w:a.peer,st:'ask',vt:1,pk:pick.k+(pick.hard?'h':'e'),s:0,sc:0,mv:-1,k:0,ld:1};toast('🕺 Asking '+a.nm+' to dance…',3);return;}
  const r=dnRoundId(a,!!DN_PITCH,pick);if(dnOnBeat(r))dnPrime();DANCE.ask={r,w:a.peer,t0:performance.now(),nm:a.nm};DANCE.mine={r,w:a.peer,st:'ask',s:0,sc:0,mv:-1,k:0,ld:1};toast('🕺 Asking '+a.nm+' to dance…',3);}
function dnCardShow(a){if(DANCE.card)return;DANCE.card={peer:a.peer,r:a.dn.r,nm:a.nm};SFX.ding();let el=$('dnCard');if(!el){el=document.createElement('div');el.id='dnCard';document.body.appendChild(el);}
  el.innerHTML=`<div class="kc-t">🕺 Dance-off!</div><div class="kc-m"><b>${esc(a.nm)}</b> wants to dance with you!<br>${a.dn.vt?'You both pick a song. The spinner decides!':DN_SONG_RE.test(a.dn.r)?'🎵 '+esc(dnSongOf(a.dn.r).nm)+' · '+(dnLevelOf(a.dn.r).hard?'Hard':'Easy'):'Press each arrow as it reaches its target!'}</div><div class="kc-b"><button class="btn mint" id="dnYes">💃 Let's dance!</button><button class="btn" id="dnNo">🙅 Not now</button></div>`;
  el.hidden=false;$('dnYes').onclick=()=>dnCardAnswer(true);$('dnNo').onclick=()=>dnCardAnswer(false);}
function dnCardAnswer(ok){const c=DANCE.card;if(!c)return;DANCE.card=null;const el=$('dnCard');if(el)el.hidden=true;DANCE.said.add(c.peer+'|'+c.r);const a=MP.peers.get(c.peer);
  if(ok&&a&&a.dn&&a.dn.r===c.r&&a.dn.st==='ask'&&a.dn.vt){audioInit();dnPrime();SFX.tap();DANCE.mine={r:c.r,w:c.peer,st:'pk',s:0,sc:0,mv:-1,k:0,ld:0};DANCE.partner=c.peer;DANCE.partnerNm=c.nm;dnSongScreen('guest',c.peer);}   /* 🎵 3 Dec: pick a song first */
  else if(ok&&a&&a.dn&&a.dn.r===c.r&&a.dn.st==='ask'){audioInit();if(dnOnBeat(c.r))dnPrime();SFX.yay();DANCE.mine={r:c.r,w:c.peer,st:'go',s:0,sc:0,mv:-1,k:0,ld:0};DANCE.partner=c.peer;DANCE.partnerNm=c.nm;toast('💃 Get ready…',2);}
  else{DANCE.mine={r:c.r,w:c.peer,st:'no',s:0,sc:0,mv:-1,k:0,ld:0};setTimeout(()=>{if(DANCE.mine&&DANCE.mine.st==='no')DANCE.mine=null;},6000);if(ok)toast('💛 Too late, the music stopped. Ask them!',2.6);}}
function dnBegin(s,a,left){if(DANCE.res)dnLeave();const f=dnFloor();if(!f){dnCancel();return;}DANCE.on=true;DANCE.spin=DANCE.spinNext||null;DANCE.spinNext=null;DANCE.spinTick=-1;DANCE.s=s;if(DANCE.mine)DANCE.mine.s=s;DANCE.r=DANCE.mine.r;DANCE.partner=a.peer;DANCE.partnerNm=a.nm;DANCE.left=left;DANCE.beat=dnOnBeat(DANCE.r);DANCE.style=dnStyle(DANCE.r);DANCE.profile=dnProfile(DANCE.r);
  DANCE.pat=dnChart(DANCE.r).map(q=>({t:q.t,d:q.d,move:q.move,variant:q.variant,kind:q.kind,len:q.len||0,j:0}));
  DANCE.combo=0;DANCE.first=0;DANCE.popT=0;DANCE.didGo=false;DANCE.holds={};
  DANCE.tallies=[dnTally(),dnTally()];DANCE.otherNotes=new Uint8Array(DANCE.pat.length);
  DANCE.peerRead={hits:0,score:0,note:-1};
  DANCE.newPoints=dnSolo()||a.v>=DN_RATINGS_BUILD;
  DANCE.push=DANCE.shove=0;DANCE.result=0;DANCE.pushAt=-4;
  const last=DANCE.pat[DANCE.pat.length-1].t;
  DANCE.length=DANCE.profile?(dnChartRows(DANCE.r)?Math.max(dnLoopOf(DANCE.profile).duration,last+DN_WIN+.01):dnLoopOf(DANCE.profile).duration):
    DANCE.beat?DN_TRACK.duration:last+1.8;
  if(DANCE.beat)dnLoadTrack(DANCE.profile,s);
  DANCE.t=(realMs()-s)/1000;DANCE.shared=DANCE.t;DANCE.sc=0;DANCE.osc=0;DANCE.bar=.5;DANCE.mvT=0;DANCE.mvK=-1;DANCE.lastHit=-1;DANCE.ended=0;DANCE.gone=0;DANCE.floor=f;DANCE.ask=null;
  const L=f.L,W=L.W||HOMEW,D=L.D||HOMED,cx=L.ox,cz=L.oz+UPZ*f.fl;let dx=cx-f.x,dz=cz-f.z;const dl=Math.hypot(dx,dz);if(dl<1){dx=0;dz=1;}else{dx/=dl;dz/=dl;}
  {const overlay=!!DANCE.style,cd=innerWidth>innerHeight?(visH()<=500?(overlay?3.4:3.5):(overlay?(innerWidth/innerHeight>1.6?3.3:3.7):4.4)):5.6,sd=overlay?0:(left?-1:1)*.6;   /* (an upright phone sees a narrow slice: from 5.6 m both dancers fit; run 4, stage 3) */DANCE.cam={x:clamp(f.x+dx*cd+dz*sd,cx-W+.7,cx+W-.7),z:clamp(f.z+dz*cd-dx*sd,cz-D+.7,cz+D-.7),dx,dz};}   /* (run 4, stage 3: nearer on a short sideways screen; the two players' views 1.2 m apart, so after the round they never stand inside each other) */
  if(P.sit)standUp();if(DECO.on)decoEnd();closePanel();P.ride={kind:'dance'};P.jy=0;P.vy=0;document.body.classList.add('dancing');
  const me=makePerson(lookToPerson(packLook()));bakePerson(me);scene.add(me.root);DANCE.me=me;DANCE.watchFloor=null;DANCE.watchCam=null;dnSpots(f,DANCE.style,DANCE.r);dnHud(true);if(DANCE.profile)dnCountSound();else SFX.ding();}
/* A small shared projector paints the same soft mirror flecks onto the
   local walls, floor and character materials. The cones never cast shadows. */
function dnDiscoTexture(){
  const cv=document.createElement('canvas');cv.width=cv.height=64;
  const g=cv.getContext('2d');
  for(const [x,y,r] of [[32,32,9],[17,23,5],[46,22,6],[22,46,6],[44,43,5],[36,14,4],[14,36,3],[50,36,4]]){
    const halo=g.createRadialGradient(x,y,0,x,y,r);
    halo.addColorStop(0,'#fff');halo.addColorStop(.38,'#fffaeecc');halo.addColorStop(1,'#fff0');
    g.fillStyle=halo;g.fillRect(x-r,y-r,r*2,r*2);
    g.fillStyle='#fff0dfb5';g.beginPath();g.moveTo(x,y-r*.58);g.lineTo(x+1,y-1);
    g.lineTo(x+r*.46,y);g.lineTo(x+1,y+1);g.lineTo(x,y+r*.58);
    g.lineTo(x-1,y+1);g.lineTo(x-r*.46,y);g.lineTo(x-1,y-1);g.fill();
  }
  return new THREE.CanvasTexture(cv);
}
/* 🪩 3 Dec 2026 (owner): any number of disco balls. The 4 nearest the dancers each throw their own flecks and rays (DN_BALLS);
   up to 9 fleck slots (first ball 3, the others 2 each), worked out per pixel from one world-position varying (literal indices only). */
const DN_BALLS=4,DN_SLOTS=9;
function dnDiscoMaterial(base,disco){
  const mat=base.clone(),key=base.customProgramCacheKey();
  mat.customProgramCacheKey=()=>key+':dance-mirror9';
  mat.onBeforeCompile=shader=>{
    base.onBeforeCompile(shader);
    Object.assign(shader.uniforms,disco.project);
    shader.vertexShader=`
      varying vec3 mirrorWorld;
    `+shader.vertexShader.replace('#include <project_vertex>',`
      mirrorWorld=(modelMatrix*vec4(transformed,1.)).xyz;
      #include <project_vertex>
    `);
    shader.fragmentShader=`
      varying vec3 mirrorWorld;
      uniform vec3 mirrorOrigin[9],mirrorAim[9],mirrorRight[9],mirrorUp[9],mirrorInk[9];
      uniform float mirrorPower;
      uniform sampler2D mirrorFlecks;
      vec3 mirrorSpot(vec3 lit,vec3 ray,vec3 aim,vec3 right,vec3 up,vec3 ink,float first){
        float reach=dot(ray,aim);
        float width=max(.15,.32*reach);
        if(reach<=.18)return lit;
        vec2 cell=vec2(dot(ray,right),dot(ray,up));
        if(abs(cell.x)>width||abs(cell.y)>width)return lit;
        cell/=width;
        float fleck=texture2D(mirrorFlecks,cell*.5+.5).a;
        float spot=.32*(1.-smoothstep(.07,.66,length(cell)))+fleck*.86;
        float alpha=spot*smoothstep(.18,.82,reach)*mirrorPower;
        if(first>.5)return mix(lit,lit*.49+ink*.88,clamp(alpha,0.,.74));
        return lit+ink*clamp(alpha,0.,.74)*.42;   /* (3 Dec: the other balls only add light, so overlapping flecks never go dark) */
      }
    `+shader.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
      outgoingLight=mirrorSpot(outgoingLight,mirrorWorld-mirrorOrigin[0],mirrorAim[0],mirrorRight[0],mirrorUp[0],mirrorInk[0],1.);
      outgoingLight=mirrorSpot(outgoingLight,mirrorWorld-mirrorOrigin[1],mirrorAim[1],mirrorRight[1],mirrorUp[1],mirrorInk[1],1.);
      outgoingLight=mirrorSpot(outgoingLight,mirrorWorld-mirrorOrigin[2],mirrorAim[2],mirrorRight[2],mirrorUp[2],mirrorInk[2],1.);
      outgoingLight=mirrorSpot(outgoingLight,mirrorWorld-mirrorOrigin[3],mirrorAim[3],mirrorRight[3],mirrorUp[3],mirrorInk[3],0.);
      outgoingLight=mirrorSpot(outgoingLight,mirrorWorld-mirrorOrigin[4],mirrorAim[4],mirrorRight[4],mirrorUp[4],mirrorInk[4],0.);
      outgoingLight=mirrorSpot(outgoingLight,mirrorWorld-mirrorOrigin[5],mirrorAim[5],mirrorRight[5],mirrorUp[5],mirrorInk[5],0.);
      outgoingLight=mirrorSpot(outgoingLight,mirrorWorld-mirrorOrigin[6],mirrorAim[6],mirrorRight[6],mirrorUp[6],mirrorInk[6],0.);
      outgoingLight=mirrorSpot(outgoingLight,mirrorWorld-mirrorOrigin[7],mirrorAim[7],mirrorRight[7],mirrorUp[7],mirrorInk[7],0.);
      outgoingLight=mirrorSpot(outgoingLight,mirrorWorld-mirrorOrigin[8],mirrorAim[8],mirrorRight[8],mirrorUp[8],mirrorInk[8],0.);
      gl_FragColor=vec4(outgoingLight,diffuseColor.a);
    `);
  };
  return mat;
}
function dnDiscoStart(f,balls,style,soft){
  if(!balls||!balls.length)return null;
  const group=new THREE.Group(),geo=new THREE.CylinderGeometry(.025,1,1,20,1,true);
  geo.translate(0,-.5,0);
  const ink=style.lights.map(c=>new THREE.Color(c));ink.push(new THREE.Color('#ffd78e'));
  const vectorSet=()=>Array.from({length:DN_SLOTS},()=>new THREE.Vector3());
  const flecks=dnDiscoTexture(),origin=new THREE.Vector3();
  /* the slots: ball 0 gets shapes 0,1,2; each other full ball gets shapes 0 and 2 (its own phase); soft balls get one faint ray, no flecks */
  const slots=[];balls.forEach((b,k)=>{for(const i of k?[0,2]:[0,1,2])slots.push({b,k,i,ink:k?(i===0?(k%2):2):i,soft:false});});
  (soft||[]).forEach((b,n)=>slots.push({b,k:DN_BALLS+n,i:2,ink:n%3,soft:true}));
  const inks=vectorSet();slots.forEach((q,n)=>{if(n<DN_SLOTS&&!q.soft){const c=ink[q.ink];inks[n].set(c.r,c.g,c.b);}});   /* (a Color has r,g,b, not x,y,z) */
  const disco={group,geo,flecks,room:[],materials:new Map(),rays:[],slots,balls,soft:soft||[],share:1/(1+.22*(balls.length-1)),up:new THREE.Vector3(0,1,0),
    down:new THREE.Vector3(0,-1,0),origin,strike:-100,
    project:{mirrorOrigin:{value:vectorSet()},mirrorAim:{value:vectorSet()},mirrorRight:{value:vectorSet()},
      mirrorUp:{value:vectorSet()},mirrorInk:{value:inks},mirrorPower:{value:0},mirrorFlecks:{value:flecks}}};
  const vertexShader=`
    varying vec3 rayPoint,raySide;
    varying float rayLength;
    void main(){
      rayPoint=(modelMatrix*vec4(position,1.)).xyz;
      raySide=normalize(mat3(modelMatrix)*vec3(position.x,0.,position.z));
      rayLength=-position.y;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;
  const fragmentShader=`
    uniform vec3 ink;
    uniform float power;
    varying vec3 rayPoint,raySide;
    varying float rayLength;
    void main(){
      float axial=smoothstep(.012,.105,rayLength)*(1.-smoothstep(.75,1.,rayLength));
      float across=pow(abs(dot(normalize(raySide),normalize(cameraPosition-rayPoint))),2.4);
      gl_FragColor=vec4(ink,min(.9,axial*across*power*.75));
    }`;
  for(const q of slots){
    const material=new THREE.ShaderMaterial({vertexShader,fragmentShader,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      uniforms:{ink:{value:ink[q.ink]},power:{value:0}}});
    const mesh=new THREE.Mesh(geo,material);mesh.frustumCulled=false;group.add(mesh);disco.rays.push(mesh);
  }
  const room=f.L,wall=room.wallM||WALL_M,floor=room.floorM||FLOOR_M;
  disco.ceiling=room.fls?.[f.fl]?.ceiling;
  disco.ceilingDay=disco.ceiling?.material.color.clone();
  disco.ceilingNight=new THREE.Color('#545079');
  room.fls?.[f.fl]?.g.traverse(o=>{
    const base=o.material;
    if(!o.isMesh||(base!==wall&&base!==floor))return;
    let mat=disco.materials.get(base);
    if(!mat){mat=dnDiscoMaterial(base,disco);disco.materials.set(base,mat);}
    disco.room.push({o,base,mat});o.material=mat;
  });
  scene.add(group);
  return disco;
}
function dnDiscoOff(disco){
  if(!disco)return;
  if(disco.ceiling)disco.ceiling.material.color.copy(disco.ceilingDay);
  for(const {o,base,mat} of disco.room)if(o.material===mat)o.material=base;
  for(const material of disco.materials.values())material.dispose();
  for(const ray of disco.rays)ray.material.dispose();
  scene.remove(disco.group);disco.flecks.dispose();disco.geo.dispose();
}
function dnDiscoTick(fx,t,calm,wave,down){
  const D=DANCE,disco=fx.disco,c=D.on||D.res?D.cam:D.watchCam;
  if(!disco||!c)return;
  const p=disco.project,room=fx.room,W=room.W||HOMEW,H=room.D||HOMED;
  const hit=clamp(1-(t-disco.strike)/.75,0,1);
  const combo=clamp(1-(t-(D.stageFx?.celebrate??-100))/1.5,0,1);
  const night=fx.night;
  const after=D.res&&!D.on?.4:1;   /* (27 Nov: on the score screen the rays go soft so they don't wash out the dancers) */
  p.mirrorPower.value=(calm?.39+.17*wave:.86+.48*wave+.36*down+hit*.22+combo*.18)*(1+.66*night)*after;
  const beam=(calm?.28+.14*wave:1.15+.55*wave+.5*down+hit*.25+combo*.2)*(1+.65*night)*after;   /* (27 Nov, owner: the rays show in daylight too) */
  if(disco.ceiling&&night!==disco.lastNight){
    disco.ceiling.material.color.copy(disco.ceilingDay).lerp(disco.ceilingNight,night);
    disco.lastNight=night;
  }
  const where=new Map(),dir=disco.down.clone(),right=new THREE.Vector3(),up=new THREE.Vector3();
  for(let n=0;n<disco.slots.length;n++){
    const q=disco.slots[n],i=q.i;
    let pos=where.get(q.b);if(!pos){pos=q.b.getWorldPosition(new THREE.Vector3());where.set(q.b,pos);}
    const oz=room.oz+UPZ*(q.b.parent.userData.fl|0);
    const when=Math.max(0,t)*(calm?.23:.92)+q.k*1.37;   /* each ball its own phase */
    const a=when*(i===1?.86:1)+i*2.04;
    const x=i===0?-.86+.27*Math.sin(a):i===1?.87+.30*Math.sin(a):.66*Math.sin(a*.91);
    const z=i===2?.51+.26*Math.cos(a):-.71-.23*Math.sin(a*.83);
    const y=i===2?-.88:-.28-.16*Math.cos(a);
    const flip=q.k%2?-1:1;   /* the next ball mirrors the pattern so the balls don't aim the same way */
    dir.set(c.dz*x*flip+c.dx*z,y,c.dz*z-c.dx*x*flip).normalize();
    right.crossVectors(dir,disco.up).normalize();up.crossVectors(right,dir);
    if(n<DN_SLOTS&&!q.soft){p.mirrorOrigin.value[n].copy(pos);p.mirrorAim.value[n].copy(dir);p.mirrorRight.value[n].copy(right);p.mirrorUp.value[n].copy(up);}
    const dx=(room.ox+(dir.x<0?-W:W)-pos.x)/dir.x;
    const dz=(oz+(dir.z<0?-H:H)-pos.z)/dir.z;
    const length=Math.max(.1,Math.min(dx,dz,(.06-pos.y)/dir.y));
    const ray=disco.rays[n],width=length*(i===2?.28:.24);   /* (27 Nov: wider, brighter rays that read by day) */
    ray.position.copy(pos);ray.quaternion.setFromUnitVectors(disco.down,dir);
    ray.scale.set(width,length,width);
    ray.material.uniforms.power.value=beam*(i===2?.72:1)*(q.soft?.22:q.k?.42:1)*disco.share;   /* (3 Dec: more balls share the glow, so the room never washes out) */
  }
}
/* The existing mirror-ball spots use two instanced palettes in a Funky round. */
function dnSpots(f,style,id){
  dnSpotsOff();
  const g=new THREE.Group();g.position.set(f.x,0,f.z);
  if(style){
    const geo=new THREE.CircleGeometry(1,12),scratch=new THREE.Object3D();
    const tiles=[],original=[];
    if(f.item)f.item.traverse(o=>{
      if(o.isMesh&&o.userData.tile!==undefined){
        tiles.push(o);original.push(HPT.lit&&HPT.mats[o.userData.tile]||o.material);
      }
    });
    const spotM=style.lights.map(color=>new THREE.MeshBasicMaterial({color,transparent:true,opacity:.42,depthWrite:false}));
    const tileM=style.lights.map(color=>{const m=new THREE.MeshBasicMaterial({color:new THREE.Color(color).offsetHSL(0,.25,.02)});m.userData.base=m.color.clone();return m;});   /* (27 Nov: lit tiles shine at full colour, not shaded) */
    const dimM=original.map(m=>{const c=m.clone();if(c.color)c.color.multiplyScalar(.62);return c;});   /* the dark beat tiles */
    for(let side=0;side<2;side++){
      const spots=new THREE.InstancedMesh(geo,spotM[side],11);spots.frustumCulled=false;
      for(let i=0;i<11;i++){
        const index=i*2+side,a=index*2.39996,r=.63+(index*.37)%2.7;
        scratch.position.set(Math.cos(a)*r,.046+index*.00015,Math.sin(a)*r);
        scratch.rotation.x=-Math.PI/2;scratch.scale.setScalar(.11+(index%3)*.045);
        scratch.updateMatrix();spots.setMatrixAt(i,scratch.matrix);
      }
      spots.instanceMatrix.needsUpdate=true;g.add(spots);
    }
    /* 🪩 3 Dec (owner): every ball stays where it hangs; the 4 nearest the floor give full lights, the rest spin with one soft ray */
    const balls=[],v=new THREE.Vector3();
    f.L.items.traverse(o=>{if(o.userData.ball===1&&(o.parent.userData.fl|0)===f.fl){o.getWorldPosition(v);balls.push({o,d:Math.hypot(v.x-f.x,v.z-f.z)});}});
    balls.sort((a,b)=>a.d-b.d);
    const full=balls.slice(0,DN_BALLS).map(b=>b.o),soft=balls.slice(DN_BALLS,DN_BALLS+8).map(b=>b.o);
    g.userData.funky={id,room:f.L,geo,tiles,tileSet:new Set(tiles),original,dimM,spotM,tileM,step:-1,ball:full[0]||null,balls:balls.map(b=>b.o),
      night:nightF(clockNow().time),clockSample:0,down:0,disco:dnDiscoStart(f,full,style,soft)};
  }else{
    const colors=['#ff4d8d','#7cc8ff','#ffd45c','#5fd4b0','#b79cff'];
    for(let i=0;i<22;i++){
      const a=i*2.39996,r=1.4+(i*.37)%2.4;
      const m=new THREE.Mesh(new THREE.CircleGeometry(.13+(i%3)*.04,14),new THREE.MeshBasicMaterial({color:colors[i%5],transparent:true,opacity:.55,depthWrite:false}));
      m.rotation.x=-Math.PI/2;m.position.set(Math.cos(a)*r,.012+i*.0004,Math.sin(a)*r);g.add(m);
    }
  }
  scene.add(g);DANCE.spots=g;
}
function dnSpotsOff(){
  const D=DANCE,g=D.spots;if(!g)return;
  scene.remove(g);
  const fx=g.userData.funky;
  if(fx){
    dnDiscoOff(fx.disco);
    for(let i=0;i<fx.tiles.length;i++)fx.tiles[i].material=fx.original[i];
    for(const m of fx.spotM)m.dispose();
    for(const m of fx.tileM)m.dispose();
    if(fx.dimM)for(const m of fx.dimM)m.dispose();   /* the dark beat tiles' copies too (hunt 13 A01) */
    for(const spot of g.children)spot.dispose();
    fx.geo.dispose();
  }else g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});
  D.spots=null;
}
function dnBeatPulse(beat){
  if(beat<0)return 0;
  const tail=1-(beat-Math.floor(beat));
  return tail*tail*tail*tail;
}
function dnFunkyLights(t,profile){
  const g=DANCE.spots,fx=g&&g.userData.funky;if(!fx)return;
  const calm=dnCalm(),position=dnBeatAt(t,profile),beat=Math.floor(position);
  const wave=dnBeatPulse(position),down=beat%4===0?wave:0;
  fx.down=down;
  { const ph=position-4*Math.round(position/4);fx.push=position<-1?0:Math.exp(-ph*ph/.36); }   /* (27 Nov, owner: the camera move read as a bug) a soft push in that rises before each bar's first beat and settles after it, like a real camera move */
  const now=performance.now();
  if(now>=fx.clockSample){fx.clockSample=now+750;fx.night=nightF(clockNow().time);}
  g.rotation.y=Math.max(0,t)*(calm?.12:.52);
  for(let k=0;k<fx.balls.length;k++)fx.balls[k].rotation.y=Math.max(0,t)*(calm?.10:.33)+k*.9;
  dnDiscoTick(fx,t,calm,wave,down);
  const streak=DANCE.on&&!calm?Math.max(DANCE.combo,DANCE.tallies[1].combo):0;
  const boost=streak>=50?.33:streak>=25?.24:streak>=10?.15:0;
  const flash=calm?.24*wave:(.78+boost)*wave+.56*down;
  fx.spotM[0].opacity=Math.min(.96,.38+flash*.5);fx.spotM[1].opacity=Math.min(.96,.42+flash*.46);   /* (3 Dec, owner: a bit more floor light) */
  for(let k=0;k<2;k++){const m=fx.tileM[k];m.color.copy(m.userData.base).multiplyScalar(Math.min(1.4,.84+.58*flash));}   /* (27 Nov, owner: the floor gives off more light) */
  const step=calm?0:Math.max(0,beat);
  if(step!==fx.step){
    fx.step=step;
    for(let i=0;i<fx.tiles.length;i++){
      const col=i%6,row=Math.floor(i/6),lane=(row+col+step)%4;
      fx.tiles[i].material=lane<2?fx.tileM[lane]:(fx.dimM?fx.dimM[i]:fx.original[i]);
    }
  }
}
function dnRoomLight(){
  const fx=DANCE.spots?.userData.funky;
  if(!fx||fx.room!==CUR)return;
  const n=fx.night||0,party=DANCE.on&&!dnCalm()?.32:0;   /* (27 Nov: a dance-off dims the room a little even by day, so the disco light shows) */
  hemi.intensity*=1-Math.max(.54*n,party);
  sun.intensity*=1-Math.max(.70*n,party*1.2);
  lamp.intensity*=1-Math.max(.43*n,party);
}
/* Watching a round in this house uses the same stage clock as both dancers. */
function dnWatch(){
  const D=DANCE;
  let dn=null;
  if(MP.grp&&CUR&&(CUR.id==='home'||CUR.id==='visit')){
    for(const a of MP.peers.values()){
      const p=a.dn;
      if(p&&p.st==='go'&&p.s>0&&dnStyle(p.r)&&dnRoomPeer(a)){dn=p;if(p.ld)break;}
    }
  }
  const profile=dn&&dnProfile(dn.r);
  if(!dn||(realMs()-dn.s)/1000>(profile?dnLoopOf(profile).duration:DN_TRACK.duration)+1){
    if(D.watchFloor){dnSpotsOff();D.watchFloor=null;D.watchCam=null;}
    return;
  }
  const fx=D.spots&&D.spots.userData.funky;
  if(!fx||fx.id!==dn.r||fx.room!==CUR){
    const f=dnFloor();if(!f){dnSpotsOff();D.watchFloor=D.watchCam=null;return;}
    let dx=f.L.ox-f.x,dz=f.L.oz+UPZ*f.fl-f.z;
    const len=Math.hypot(dx,dz);if(len<1){dx=0;dz=1;}else{dx/=len;dz/=len;}
    D.watchFloor=f;D.watchCam={dx,dz};
    dnSpots(f,dnStyle(dn.r),dn.r);
  }
  dnFunkyLights((realMs()-dn.s)/1000,profile);
}
/* 🎰 3 Dec 2026 (owner): the spinner before a two-player round. Both picks show; a pointer ticks between them, slows down and lands
   ("boom"); then the level the same way; then 3-2-1. Every game draws the same ticks from the same numbers (sent by the asker). */
function dnSpinTicks(w,t0,t1,n){const out=[];let g=1,sum=0;for(let i=0;i<n;i++){out.push(g);sum+=g;g*=1.22;}let at=t0;return out.map(x=>(at+=x/sum*(t1-t0)));}
function dnSpinState(times,w,t){let i=-1;for(let k=0;k<times.length;k++)if(t>=times[k])i=k;const n=times.length,at=i<0?0:(w+(n-1-i))%2;return {at,done:i===n-1,i};}
function dnSpinShow(){const D=DANCE,sp=D.spin,el0=$('dnSpin');
  const t=(realMs()-(sp.s-4000-DN_SPIN_MS))/1000;   /* seconds since the spinner opened */
  if(t>=DN_SPIN_MS/1000||t<0){if(t>=DN_SPIN_MS/1000){D.spin=null;dnSpinHide();}return;}
  let el=el0;if(!el){el=document.createElement('div');el.id='dnSpin';el.setAttribute('role','status');document.body.appendChild(el);}
  const songT=dnSpinTicks(sp.ws,.35,2.55,11),lvT=dnSpinTicks(sp.wl,2.75,3.75,7);
  const a=sp.ws===2?{at:0,done:true,i:0}:dnSpinState(songT,sp.ws,t),b=sp.wl===2?{at:0,done:true,i:0}:dnSpinState(lvT,sp.wl,t);
  const key=a.at+'|'+a.done+'|'+b.at+'|'+b.done+'|'+(t>=2.75?1:0);
  if(el.dataset.k===key)return;el.dataset.k=key;
  if(D.spinTick>=0&&!dnCalm()&&SET.sound){try{(a.done&&!el.dataset.boomS)||(b.done&&t>=2.75&&!el.dataset.boomL)?SFX.ding():SFX.tap();}catch(e){}}
  D.spinTick=1;if(a.done)el.dataset.boomS=1;if(b.done&&t>=2.75)el.dataset.boomL=1;
  const song=k=>DN_SONGS[k]||DN_SONGS.a,lv=c=>c==='h'?'Hard':'Easy';
  const card=i=>{const pk=sp.pk[i],on=sp.ws===2||a.at===i,win=sp.ws===2||a.done&&a.at===i;
    return `<div class="sp-c${on?' on':''}${win?' win':''}"><small>${esc(dnNm(sp.nm[i]))}</small><b>${esc(song(pk[0]).nm)}</b><span>${lv(pk[1])}</span></div>`;};
  const lvl=t<2.75&&sp.wl!==2?'':`<div class="sp-l">${sp.wl===2?`<span class="on win">${lv(sp.pk[0][1])}</span>`:[0,1].map(i=>`<span class="${b.at===i?'on':''}${b.done&&b.at===i?' win':''}">${lv(sp.pk[i][1])} <small>${esc(dnNm(sp.nm[i]))}</small></span>`).join('')}</div>`;
  const res=a.done?`<div class="sp-r">🎵 ${esc(song(sp.pk[sp.ws===1?1:0][0]).nm)}${b.done&&(t>=2.75||sp.wl===2)?' · '+lv(sp.pk[sp.wl===1?1:0][1]):''}</div>`:'';
  el.innerHTML=`<div class="sp-t">${sp.ws===2?'You both picked it!':'Whose song?'}</div><div class="sp-row">${card(0)}${card(1)}</div>${lvl}${res}`;}
function dnSpinHide(){const el=$('dnSpin');if(el)el.remove();}
function dnCancel(msg){if(msg)toast(msg,3);DANCE.ask=null;DANCE.mine=null;dnStopTrack();}
function dnTick(dt){const D=DANCE;if(!S)return;if(D.spots&&!D.spots.userData.funky)D.spots.rotation.y+=dt*.5;
  {const pa=D.partner&&MP.peers.get(D.partner),tg=pa&&pa.av&&pa.av.tag;if((D.on||D.res)&&tg){tg.visible=false;D.hidTag=tg;}else if(D.hidTag&&!(D.on||D.res)){D.hidTag.visible=true;D.hidTag=null;}}   /* (run 4, stage 3: the partner's tag rests during the round and its result: it hid the mirror ball, and the score bar names both) */
  if(D.res){
    if(CUR!==D.floor.L)dnLeave();
    else{
      dnKeepResults();
      if(D.style)dnFunkyLights(D.t+(performance.now()-D.ended)*.001,D.profile);
      if(D.stageFx)dnConfettiTick(D.stageFx,D.result===1&&!dnCalm()?(performance.now()-D.resultAt)*.001:-1,2.25);
    }
    return;
  }
  /* the asking: the partner answers through presence */
  if(D.ask){const a=MP.peers.get(D.ask.w);const an=a&&a.dn&&a.dn.r===D.ask.r?a.dn:null;
    if(!a)dnCancel('💛 '+D.ask.nm+' left.');else if(an&&an.st==='go'&&!D.on){const s=realMs()+4000;D.mine.st='go';D.mine.s=s;dnBegin(s,a,1);}
    else if(an&&an.st==='vote'&&D.ask.pick&&typeof an.pk==='string'&&!D.on){   /* 🎵 3 Dec: both picked: spin, then the round */
      const hp=D.mine.pk,gp=/^[a-z][eh]$/.test(an.pk)&&DN_SONGS[an.pk[0]]?an.pk:'ae',v=dnVote(hp,gp,a.peer,D.ask.r+'|'+hp+'|'+gp),r=dnRoundId(a,!!DN_PITCH,v),s=realMs()+4000+DN_SPIN_MS;
      D.mine={r,w:a.peer,st:'go',s,sc:0,mv:-1,k:0,ld:1,sp:[hp,gp,v.ws,v.wl,D.ask.r]};D.spinNext={nm:[S.name||'You',a.nm],pk:[hp,gp],ws:v.ws,wl:v.wl,s};dnBegin(s,a,1);}
    else if(an&&an.st==='no')dnCancel('💛 '+D.ask.nm+': maybe later!');else if(performance.now()-D.ask.t0>(an&&(an.st==='pk'||an.st==='vote')?90000:30000))dnCancel('💛 '+D.ask.nm+' did not answer. Maybe later!');}
  else if(D.mine&&(D.mine.st==='pk'||D.mine.st==='vote')&&!D.on){const a=MP.peers.get(D.mine.w),h=a&&a.dn;   /* 🎵 the guest: wait for the asker's spin */
    if(h&&h.st==='go'&&h.w===MP.me&&Array.isArray(h.sp)&&h.sp[4]===D.mine.r&&D.mine.st==='vote'){D.spinNext={nm:[a.nm,S.name||'You'],pk:[h.sp[0],h.sp[1]],ws:h.sp[2],wl:h.sp[3],s:h.s};D.mine={r:h.r,w:a.peer,st:'go',s:0,sc:0,mv:-1,k:0,ld:0};}
    else if(!a||!h||h.r!==D.mine.r&&!(h.st==='go'&&h.w===MP.me)||h.st==='no'||D.mine.st==='vote'&&performance.now()-D.mine.t0>20000){if(D.mine.st==='pk'&&$('card').classList.contains('dnSongCard')){UI.onClose=null;closePanel();}dnHearStop();dnCancel('💛 '+(a?a.nm:'Your friend')+': maybe later!');}}
  else if(D.mine&&D.mine.st==='go'&&!D.on&&!D.mine.ld){const a=MP.peers.get(D.mine.w);if(!a||!a.dn||a.dn.r!==D.mine.r||a.dn.st==='no'||a.dn.st==='done'){dnCancel();}else if(a.dn.st==='go'&&a.dn.s>0)dnBegin(a.dn.s,a,0);}
  if(!D.on&&!D.card&&MP.grp&&!D.mine&&PLAYING&&!CUT&&!fading&&dnFloor()){for(const a of MP.peers.values()){if(a.dn&&a.dn.st==='ask'&&a.dn.w===MP.me&&!D.said.has(a.peer+'|'+a.dn.r)&&dnHere().includes(a)){dnCardShow(a);break;}}}
  if(D.card){const a=MP.peers.get(D.card.peer);if(!a||!a.dn||a.dn.r!==D.card.r||a.dn.st!=='ask'){D.card=null;const el=$('dnCard');if(el)el.hidden=true;}}
  /* the dance-off itself */
  if(D.tg){const f=D.on?D.floor:D.watchFloor&&D.watchFloor.L===CUR?D.watchFloor:dnFloor();if(f){D.tg.x=f.x;D.tg.z=f.z;const L=CUR;if(L&&(L.id==='home'||L.id==='visit')&&!L.inter.includes(D.tg))L.inter.push(D.tg);}}
  if(!D.on){if($('dnSpin'))dnSpinHide();if(!D.res&&!DN_TEST)dnWatch();return;}
  if(D.spin)dnSpinShow();
  const shared=D.beat?(realMs()-D.s)/1000:D.t+dt;
  D.shared=shared;D.dt=dt;
  if(D.beat)dnTrackTick(shared);
  D.t=D.profile?dnClock(shared):shared;
  if(D.profile&&shared<0)dnCountSound();
  const a=dnSolo()?D.bot:MP.peers.get(D.partner);
  if(dnSolo()&&a)dnBotTick(a,shared>=D.length?Math.max(D.t,D.length):D.t);
  if(a&&a.dn&&a.dn.r===D.r){
    if(Number.isFinite(a.dn.sc))D.osc=a.dn.sc;
    if(D.style&&!dnSolo())dnPeerFeedback(a.dn,D.t);
    D.gone=0;
  }else D.gone+=dt;
  if(D.style){
    dnExpire(D.t);
    const elapsed=clamp(shared-D.pushAt,0,.35);D.pushAt=shared;
    const before=D.push;
    D.push+=(dnLeadTarget(D.sc,D.osc)-D.push)*(1-Math.exp(-elapsed*1.65));
    D.shove+=((D.push-before)/Math.max(.016,elapsed)-D.shove)*(1-Math.exp(-elapsed*10));
    dnFunkyLights(D.t,D.profile);dnStageTick(D.t);
  }
  else for(const q of D.pat)if(!q.j&&D.t>q.t+DN_WIN)q.j=-1;
  const target=(D.sc+1)/(D.sc+D.osc+2);D.bar+=clamp((target-D.bar)*Math.min(1,dt*2.5),-.025,.025);   /* the bar slides: never more than 2.5% a frame, even after a hitch */
  if(D.mvT>0)D.mvT-=dt;
  dnHudTick();
  if(!a||D.gone>6||(CUR.id!=='home'&&CUR.id!=='visit'&&CUR.id!=='bloom'))dnEnd('gone');   /* (👶 8 Dec: and the Bloom house's floor) */
  else if(shared>=D.length){
    // The round still stops accepting inputs at its original end. Let any
    // final unhit arrows finish leaving the screen before hiding the lane.
    if(D.style&&shared<D.length+1.1){
      const F=D.laneFx,tail=Math.max(D.t,shared-.03);
      if(F.sides.some(dnPerfectPending)||dnNotesLeaving(F,tail))return;
    }
    dnEnd();
  }
}
function dnNotesLeaving(F,t){
  const D=DANCE;
  for(let i=D.pat.length-1;i>=0;i--){
    const note=D.pat[i];
    if(note.t+F.exitAge<t)break;
    if(note.j!==1||D.otherNotes[i]!==1)return true;
  }
  return false;
}
function dnPerfectPending(L){
  for(const b of L.bursts)if(b.at===-1&&b.grade===DN_PERFECT)return true;
  return false;
}
/* A press reads the playback clock directly, including between animation frames. */
function dnExpire(t){
  const D=DANCE;
  if(D.holds)for(const d in D.holds)if(t>=D.holds[d].end)dnHoldDone(+d,t);
  for(;D.first<D.pat.length;D.first++){
    const q=D.pat[D.first];
    if(q.j)continue;
    if(t<=q.t+DN_WIN)break;
    q.j=-1;dnRate(0,DN_DUDE,q.d,t);
  }
}
function dnRate(side,grade,d,t,knownCombo=0,offset=0){
  const D=DANCE;let combo=knownCombo;
  if(!side||dnSolo()){
    const tally=D.tallies[side];
    dnTallyRating(tally,grade);
    combo=tally.combo;
    if(!side)D.combo=combo;
  }
  dnLaneFeedback(side,grade,d,t,combo,offset);
}
function dnPeerFeedback(wire,t){
  const D=DANCE,read=D.peerRead,hits=wire.k,score=wire.sc,hb=Number.isFinite(wire.hb)?wire.hb:0;
  if(!Number.isInteger(hits)||!Number.isFinite(score)||hits<=read.hits||hits>D.pat.length)return;
  const count=hits-read.hits,delta=score-read.score-(hb-(read.hb||0));read.hb=hb;
  const note=D.pat[wire.m];
  const fresh=note&&wire.m!==read.note&&Math.abs(t-note.t)<1.5;
  if(fresh){
    D.otherNotes[wire.m]=1;
  }
  const lane=dnPattern(D.r)[wire.mv];
  if(lane){
    const grade=dnPeerGrade(delta,count,D.newPoints);
    if(grade<DN_WHAT)D.tallies[1].counts[grade]++;
    const combo=fresh&&Number.isInteger(wire.c)&&wire.c>0&&wire.c<=hits?wire.c:0;
    dnRate(1,grade,lane.d,t,combo,fresh&&Math.abs(t-note.t)<=DN_WIN?t-note.t:0);
  }
  if(Number.isInteger(wire.c)&&wire.c>0&&wire.c<=hits)D.tallies[1].best=Math.max(D.tallies[1].best,wire.c);
  read.hits=hits;read.score=score;read.note=wire.m;
}
function dnPress(d){
  const D=DANCE;if(!D.on)return;
  const shared=D.beat?(realMs()-D.s)/1000:D.t;
  if(D.profile&&shared<0){audioInit();dnCountSound();return;}
  if(shared<0||shared>=D.length)return;
  if(D.beat&&DN_MEDIA.blocked)dnPlayTrack(shared+(D.profile?DN_LOOP.preroll+dnOutputDelay():0));
  const t=D.profile?dnClock(shared):shared;
  if(D.style)dnExpire(t);
  let best=-1,bd=DN_WIN;
  for(let i=D.first;i<D.pat.length;i++){
    const q=D.pat[i],delta=t-q.t;
    if(delta<-DN_WIN)break;
    if(!q.j&&q.d===d&&(Math.abs(delta)<bd||D.style&&best<0&&Math.abs(delta)===DN_WIN)){bd=Math.abs(delta);best=i;}
  }
  if(best<0){if(D.style)dnRate(0,DN_WHAT,d,t);return;}
  const grade=D.style?dnRating(bd):-1;
  const note=D.pat[best],pts=D.style?(grade===DN_OK&&!D.newPoints?10:DN_RATINGS[grade].points):
    D.beat?DanceJudge.judge(bd,DN_WIN).points:bd<.1?15:10;
  note.j=1;D.sc+=pts;D.mine.sc=D.sc;D.mine.k++;D.lastHit=best;
  if(D.style&&note.len>0){note.h=1;D.holds[d]={note,end:note.t+note.len};}   /* 🎵 a hold arrow: keep holding to the end of its tail */
  if(D.style){
    dnRate(0,grade,d,t,0,t-note.t);
    dnRememberMove(D.mine,note,best,D.combo,t,D.profile,D.pat);
  }else{
    D.mine.mv=D.beat?note.move:best;D.mvT=.65;D.mvK=d;dnHudPop(d,pts,pts===15);
  }
  if(D.style&&grade===DN_PERFECT){
    tone(720,.051,'triangle',.083,0,410);
    tone(1047,.095,'triangle',.091,.008,1568);
    tone(2093,.075,'sine',.043,.015,2637);
  }else if(D.style&&grade===DN_OK)tone(437,.052,'sine',.046,0,363);
  else SFX.pop();
}
/* 🎵 (27 Nov 2026, owner: hold notes) a hold is pressed like any arrow; held to the end of its tail it gives 10 points a second and keeps the combo,
   let go early and it is a What? (the combo stops). Keys: the arrow key held down. Touch: the finger stays on the button. */
const DN_HOLD_POINTS=10;
function dnDanceNow(){const D=DANCE,shared=D.beat?(realMs()-D.s)/1000:D.t;return D.profile?dnClock(shared):shared;}
function dnHoldDone(d,t){
  const D=DANCE,h=D.holds&&D.holds[d];if(!h)return;delete D.holds[d];
  const pts=Math.round(h.note.len*DN_HOLD_POINTS);h.note.h=2;D.sc+=pts;if(D.mine){D.mine.sc=D.sc;D.mine.hb=(D.mine.hb||0)+pts;}   /* hb: hold points, so a partner can tell them from a hit's points */
  tone(880,.06,'triangle',.07,0,1320);tone(1320,.09,'sine',.05,.03,1760);
}
function dnRelease(d){
  const D=DANCE,h=D.holds&&D.holds[d];if(!D.on||!h)return;
  const t=dnDanceNow();
  if(t>=h.end-.12){dnHoldDone(d,t);return;}
  delete D.holds[d];h.note.h=-1;dnRate(0,DN_WHAT,d,t);
}
/* the moves: a lean left or right, a crouch, both arms up (u = how far into the move) */
function dnPose(p,k,u,t,type){if(type){dnFunkyPoseLegacy(p,k,u,t);return;}const s=Math.sin(Math.PI*clamp(u,0,1)),b=p.b;b.rotation.z=0;b.position.y=.03*Math.sin(t*7);p.head.rotation.z=0;for(const l of p.legs)l.position.y=.62;
  if(k===0){b.rotation.z=.35*s;p.arms[0].rotation.z=-2.4*s;p.arms[1].rotation.z=.4*s;p.head.rotation.z=.3*s;}
  else if(k===3){b.rotation.z=-.35*s;p.arms[1].rotation.z=2.4*s;p.arms[0].rotation.z=-.4*s;p.head.rotation.z=-.3*s;}
  else if(k===1){const dy=.2*s;b.position.y=-dy;p.arms[0].rotation.z=-1.3*s;p.arms[1].rotation.z=1.3*s;for(const l of p.legs){l.position.y=.62+dy/(b.scale.y||1);l.rotation.x=.6*s;}}   /* (run 4 finish: the legs slide up into the body as it goes down, so the shoes stay on the floor; they went down with it and sank 13 cm into the dance floor) */
  else if(k===2){b.position.y=.18*s;p.arms[0].rotation.z=-2.7*s;p.arms[1].rotation.z=2.7*s;}
  else{p.arms[0].rotation.z=-.35+.3*Math.sin(t*7);p.arms[1].rotation.z=.35-.3*Math.sin(t*7);}}
/* 💃 an upright phone sees a narrow slice: when the room is too small for the view to stand 5.6 m back, it widens until both dancers and their lean fit (run 4 finish: the host's crown and arm went off the edge) */
function dnFov(){
  const D=DANCE;
  if(!(D.on||D.res)||!D.cam||!D.floor)return 0;
  const d=Math.max(1,Math.hypot(D.cam.x-D.floor.x,D.cam.z-D.floor.z)),a=innerWidth/innerHeight;
  if(D.style)return a<1?96:92;
  return a<1?Math.min(95,2*Math.atan(1.6/(d*a))*180/Math.PI):0;
}
const DN_KNEE=.50;
function dnDesktop(w=innerWidth,h=innerHeight){return w>=1360&&h>=680;}
function dnCameraHeight(){return dnDesktop()?.44:DN_KNEE;}
function dnCameraAim(){return innerWidth<innerHeight?.82:visH()<=500||dnDesktop()?.72:.89;}
function dnCameraPosition(c,f,dist,strafe=0){
  const L=f.L,ox=L.ox,oz=L.oz+UPZ*f.fl,w=(L.W||HOMEW)-.32,d=(L.D||HOMED)-.32;
  c.x=clamp(f.x+c.dx*dist+c.dz*strafe,ox-w,ox+w);
  c.z=clamp(f.z+c.dz*dist-c.dx*strafe,oz-d,oz+d);
}
function dnDancerSide(side){
  const D=DANCE,sign=(side?!D.left:!!D.left)?-1:1;
  const narrow=camera.aspect<.60;
  const base=D.style?narrow?.42:camera.aspect<1?.64:dnDesktop()?.86:.77:.83;
  if(!D.on||dnCalm())return sign*base;
  const amount=Math.max(0,side?D.push:-D.push);if(!amount)return sign*base;
  const c=D.cam,f=D.floor,dist=Math.hypot(c.x-f.x,c.z-f.z);
  const half=dist*Math.tan(Math.max(BASEFOV,dnFov())*Math.PI/360)*camera.aspect;
  const L=f.L,dx=c.dz*sign,dz=-c.dx*sign,fx=f.x-L.ox,fz=f.z-(L.oz+UPZ*f.fl);
  let max=half*(narrow?.74:dnDesktop()?.64:.60)-(dnDesktop()?.51:.44);
  if(Math.abs(dx)>.001)max=Math.min(max,((L.W||HOMEW)-.59-Math.sign(dx)*fx)/Math.abs(dx));
  if(Math.abs(dz)>.001)max=Math.min(max,((L.D||HOMED)-.59-Math.sign(dz)*fz)/Math.abs(dz));
  return sign*lerp(base,Math.max(base,max),amount);
}
function dnPoseFeedback(person,t,side){
  dnStumble(person,t,side);
  const L=DANCE.laneFx.sides[side],a=(t-L.perfectAt)/.25;
  if(a>=0&&a<1&&!dnCalm()){
    const punch=Math.min(a*12,1)*Math.pow(1-a,1.28),arm=L.perfectDir&1,sign=arm?1:-1;
    person.arms[arm].rotation.x-=punch*1.33;
    person.arms[arm].rotation.z+=sign*punch*1.96;
    person.arms[1-arm].rotation.z-=(sign*punch*.64);
    person.b.rotation.z+=sign*punch*.18;person.b.position.y+=punch*.14;
    person.head.rotation.x-=punch*.14;
  }
  const D=DANCE,pressure=Math.max(0,side?D.push:-D.push);
  const which=(side?!D.left:!!D.left)?1:-1;
  const skid=dnCalm()?0:Math.min(.48,Math.max(0,side?D.shove:-D.shove));
  person.b.rotation.z+=which*((dnCalm()?.085:.35)*pressure+skid*.24);
  person.b.position.y-=skid*.075;
  person.legs[which<0?0:1].rotation.z+=which*(pressure*.13+skid*.26);
  person.head.rotation.z-=which*.06*pressure;
}
/* Keep the last rendered dance view for the results. Only its height changes. */
function dnCam(dt){
  const D=DANCE;
  if(!(D.on||D.res)||!D.cam){updateCamera(dt);return;}
  const c=D.cam,f=D.floor;
  if(D.res){
    const view=D.resultCamera,rise=dnEase((performance.now()-D.ended)/570);
    camera.position.set(view.x,lerp(view.y,Math.max(view.y,.87),rise),view.z);
    camera.quaternion.copy(view.rotation);
    if(camera.fov!==view.fov||camera.zoom!==view.zoom){
      camera.fov=view.fov;camera.zoom=view.zoom;camera.updateProjectionMatrix();
    }
  }else{
    const wide=innerWidth>innerHeight,short=visH()<=500;
    if(D.style){
      const a=innerWidth/innerHeight;
      const dist=wide?(short?1.73:dnDesktop()?2.01:1.94):clamp(1.18/a,1.85,2.62);
      dnCameraPosition(c,f,dist);
      const aimX=f.x,aimZ=f.z,targetY=dnCameraAim();
      const ease=1-Math.exp(-dt*8);
      P.x=lerp(P.x,c.x,ease);P.z=lerp(P.z,c.z,ease);
      const dx=aimX-P.x,dz=aimZ-P.z;
      P.yaw=angLerp(P.yaw,Math.atan2(-dx,-dz),ease);
      P.pitch=lerp(P.pitch,Math.atan2(targetY-dnCameraHeight(),Math.hypot(dx,dz)),ease);
      P.moving=false;
    }else{
      const ty=!wide?.03:short?1.3:1.0,lo=wide?.6:0;
      psCamTo(c.x,c.z,f.x+c.dz*lo,ty,f.z-c.dx*lo,dt,4);
    }
    P.cy=0;P.jy=0;updateCamera(dt);
    if(D.style)camera.position.y=dnCameraHeight();
    const zoom=D.style&&!dnCalm()?1+.022*(D.spots?.userData.funky?.push||0):1;
    if(camera.zoom!==zoom){camera.zoom=zoom;camera.updateProjectionMatrix();}
  }
  for(const q of PET_ACTORS)if(q.loc===CUR.id)q.g.visible=false;   /* the pets wait out of the picture during a round (they show again by themselves) */
  if(D.me){
    const m=D.me,side=D.style?dnDancerSide(0):(D.left?-1:1)*.75;
    m.root.position.set(f.x+c.dz*side,0,f.z-c.dx*side);m.root.rotation.y=Math.atan2(c.dx,c.dz);
    animPerson(m,dt,false,1);
    if(D.style)dnSharedPose(m,D.mine,D.pat,D.t,D.profile);
    else dnPose(m,D.mvT>0?D.mvK:-1,D.mvT>0?1-D.mvT/.65:0,D.t);
    if(D.style&&D.on)dnPoseFeedback(m,D.t,0);
    if(D.res)dnResultPose(m,0);
  }}
function dnSharedPose(person,wire,chart,t,profile){
  const note=wire&&chart[wire.m],started=note&&Number.isFinite(wire.at);
  const beat=dnBeatAt(t,profile);
  const k=started?dnMoveKind(note.variant,wire.c):-1;
  if(profile){
    const u=started?(beat-dnBeatAt(wire.at/1000,profile))/DN_PHRASE_BEATS[k-4]:-1;
    if(u>=0&&u<1)dnPhrasePose(person,k,u,beat);
    else dnPhrasePose(person,-1,0,beat);
  }else{
    const u=started?(t-wire.at/1000)/dnMoveTime(k):-1;
    if(u>=0&&u<1)dnPose(person,k,u,t,true);
    else dnPose(person,-1,0,t,true);
  }
  const lift=(dnCalm()?.010:.045)*dnBeatPulse(beat);
  person.b.position.y+=lift;
  // Add the bounce at the hips without lifting the planted feet.
  const compensation=lift/person.b.scale.y;
  for(const leg of person.legs)leg.position.y-=compensation;
}
function dnRoomPeer(a){
  return CUR.id==='home'?a.loc==='visit'&&a.ho===MP.me:
    CUR.id==='visit'&&VIS.st==='in'&&(a.loc==='home'&&a.peer===VIS.host||a.loc==='visit'&&a.ho===VIS.host);
}
/* A friend's dancer: legacy packets still carry mv; Funky packets add a chart index
   and shared move time so a watching friend sees the same variant and combo move. */
function dnPeer(a,dt){
  const D=DANCE,dn=a.dn&&a.dn.st==='go'?a.dn:null,res=D.res&&a.peer===D.partner;
  const funky=(dn||res)&&dnStyle(dn?dn.r:D.r);
  if(!a.av)return;
  if(a.dnPosed&&(!funky||!CUR||!dnSolo()&&!dnRoomPeer(a))){
    a.av.b.position.x=0;a.av.b.rotation.set(0,0,0);a.av.head.rotation.set(0,0,0);
    a.av.legs[0].position.set(-.105,.62,0);a.av.legs[1].position.set(.105,.62,0);a.dnPosed=false;
  }
  if(!(dn||res)||!CUR||(CUR.id!=='home'&&CUR.id!=='visit')||funky&&!dnSolo()&&!dnRoomPeer(a))return;
  const f=D.on||res?D.floor:funky?D.watchFloor:dnFloor();if(!f)return;
  let c=D.on||res?D.cam:funky?D.watchCam:null;
  if(!c){const L=f.L,cx=L.ox,cz=L.oz+UPZ*f.fl;let dx=cx-f.x,dz=cz-f.z;const dl=Math.hypot(dx,dz);if(dl<1){dx=0;dz=1;}else{dx/=dl;dz/=dl;}c={dx,dz};}
  if(dn)a.dnLd=dn.ld;
  const ours=a.peer===D.partner&&(D.on||res);
  const side=funky&&ours?dnDancerSide(1):(a.dnLd?-1:1)*(funky?.83:.75);
  a.av.root.position.set(f.x+c.dz*side,0,f.z-c.dx*side);
  a.av.root.rotation.y=Math.atan2(c.dx,c.dz);a.av.root.visible=true;
  if(a.pets){const d=dn&&Array.isArray(dn.pp)&&dn.pp,pet=d&&a.pets.find(q=>q.kind===d[0]&&q.col===d[1]&&(d.length<3||q.i===d[2]));for(const q of a.pets){const pp=q===pet;q.g.visible=pp;   /* the pet they practise with dances beside them; their other pets wait */
    if(pp){const hop=Math.abs(Math.sin(performance.now()/260));q.x=f.x-c.dz*side;q.z=f.z+c.dx*side;q.g.position.set(q.x,(q.g.userData.baseY||0)+.25*hop,q.z);q.g.rotation.y=a.av.root.rotation.y;}}}
  if(funky){
    if(dn&&a.dnR!==dn.r){a.dnR=dn.r;a.dnChart=D.r===dn.r?D.pat:dnChart(dn.r);a.dnProfile=dnProfile(dn.r);}
    const start=dn&&dn.s>0?dn.s:res?D.s:0;
    if(start&&a.dnChart){dnSharedPose(a.av,a.dn,a.dnChart,D.on&&a.dnR===D.r?D.t:(realMs()-start)/1000,a.dnProfile);a.dnPosed=true;}
    if(ours&&D.on)dnPoseFeedback(a.av,D.t,1);
    if(res)dnResultPose(a.av,1);
    return;
  }
  if(dn&&(dn.r!==a.dnR||dn.k!==a.dnCount||dn.mv!==a.dnMv)){a.dnR=dn.r;a.dnCount=dn.k;a.dnMv=dn.mv;const move=dnPattern(dn.r)[dn.mv];if(move){a.dnT=.65;a.dnK=move.d;}}
  if(a.dnT>0)a.dnT-=dt;
  a.dnTime=(a.dnTime||0)+dt;dnPose(a.av,a.dnT>0?a.dnK:-1,a.dnT>0?1-a.dnT/.65:0,a.dnTime);if(res)dnResultPose(a.av,1);}
function dnResultPose(p,side){
  const D=DANCE,win=D.result===(side?-1:1),tie=!D.result;
  const age=Math.max(0,(performance.now()-D.ended)/1000);
  const beat=dnCalm()?0:Math.sin(age*8);
  const portrait=innerWidth<innerHeight;
  p.b.rotation.set(0,0,win?(portrait?.025:.05)*beat:0);
  p.b.position.set(0,win?Math.max(0,beat)*.12:0,0);
  p.head.rotation.set(win?-.12:tie?0:.17,0,win?.09*beat:tie?0:-.09);
  // Raise the victory wave in portrait so the outside hand stays in frame.
  const reach=portrait?2.96:1.96,swing=(portrait?.10:.28)*beat;
  p.arms[0].rotation.set(0,0,win?-reach-swing:tie?-.57:-.27);
  p.arms[1].rotation.set(0,0,win?reach-swing:tie?.57:.27);
  for(let i=0;i<2;i++){p.legs[i].position.set(i?.105:-.105,.62,0);p.legs[i].rotation.set(0,0,0);}
}
function dnResultTable(a,why){
  const D=DANCE,ours=D.tallies[0],other=D.tallies[1],nm=esc(dnNm(D.partnerNm));
  const wire=a?.dn,finished=!why&&wire?.r===D.r&&wire.st==='done'&&Number.isInteger(wire.k)&&wire.k>=0&&wire.k<=D.pat.length;
  const cols=[['Score',D.sc,D.osc,'dnScore']];
  for(let i=0;i<5;i++){
    const r=DN_RATINGS[i];
    let count='—';
    if(dnSolo())count=other.counts[i];
    else if(i===DN_DUDE&&finished&&D.profile)count=D.pat.length-wire.k;
    else if(i<DN_WHAT&&other.counts[i])count='≥'+other.counts[i];
    cols.push([`<span class="dnResultChip" style="background:${r.ink}">${r.label}</span>`,ours.counts[i],count,'']);
  }
  cols.push(['Best combo',ours.best,dnSolo()?other.best:other.best?'≥'+other.best:'—','']);
  const header=cols.map(([label])=>`<th scope="col">${label}</th>`).join('');
  const row=(name,side)=>`<tr><th scope="row">${name}</th>${cols.map(col=>`<td class="${col[3]}">${col[side]}</td>`).join('')}</tr>`;
  return `<table class="dnResults" aria-label="Dance results"><thead><tr><th scope="col">Dancer</th>${header}</tr></thead>
    <tbody>${row('You',1)}${dnPractice()?'':row(nm,2)}</tbody></table>`;
}
/* 🏆 (27 Nov 2026, owner: the score screen) a banner over the dancers' heads and one card each at the sides of the room, never over a face or a body */
function dnStars(c){c=c.slice(0,5).map(v=>typeof v==='number'?v:parseInt(String(v).replace('≥',''))||0);const n=c.reduce((x,y)=>x+y,0);if(!n)return 0;const q=(c[0]+.7*c[1]+.4*c[2])/n;return q>=.9?5:q>=.75?4:q>=.55?3:q>=.35?2:1;}
function dnResultCards(a,why){
  const D=DANCE,ours=D.tallies[0],other=D.tallies[1],nm=esc(dnNm(D.partnerNm));
  const wire=a?.dn,finished=!why&&wire?.r===D.r&&wire.st==='done'&&Number.isInteger(wire.k)&&wire.k>=0&&wire.k<=D.pat.length;
  const theirs=i=>{if(dnSolo())return other.counts[i];if(i===DN_DUDE&&finished&&D.profile)return D.pat.length-wire.k;if(i<DN_WHAT&&other.counts[i])return '≥'+other.counts[i];return '—';};
  const card=(who,score,counts,best,win,side,ss)=>{
    const st=ss===undefined?dnStars(counts):ss,hid=st===null;   /* (hunt r24 B02) a friend's stars come from their own game: partial counts (≥, —) gave 1 star on one screen and 5 on the other */
    const chips=DN_RATINGS.slice(0,5).map((r,i)=>`<span class="dnc${counts[i]===0?' zero':''}" style="--i:${r.ink};--d:${r.dark}"><b>${counts[i]}</b>${r.label}</span>`).join('');
    return `<div class="dnRC ${side}${win?' win':''}">${win?'<span class="ribbon">WINNER</span>':''}<div class="nm">${who}</div><div class="sc">${score}</div>
      <div class="st"${hid?' style="visibility:hidden" aria-hidden="true"':` aria-label="${st} of 5 stars"`}>${'★'.repeat(st||0)}<i>${'★'.repeat(5-(st||0))}</i></div><div class="cb">🔥 Best combo <b>${best}</b></div><div class="chips">${chips}</div></div>`;};
  const mine=ours.counts.slice(0,5),yours=[0,1,2,3,4].map(theirs);
  const ob=dnSolo()?other.best:other.best?'≥'+other.best:'—';
  if(dnPractice())return card('You',D.sc,mine,ours.best,false,'me');   /* 🐾 practice: only your own score */
  return card('You',D.sc,mine,ours.best,D.result>0,'me')+card(nm,D.osc,yours,ob,D.result<0,'you',dnSolo()?undefined:finished&&Number.isInteger(wire.ss)&&wire.ss>=0&&wire.ss<=5?wire.ss:null);
}
function dnLateStars(a){const D=DANCE,v=a.dn;if(!D.res||!D.style||D.resultWhy||a.peer!==D.partner||v?.r!==D.r||v.st!=='done'||!Number.isInteger(v.k)||v.k<0||v.k>D.pat.length||!Number.isInteger(v.ss)||v.ss<0||v.ss>5)return;
  const c=$('card'),row=UI.open&&c.classList.contains('dnres')&&c.querySelector('.dnRC.you .st[aria-hidden]');if(!row)return;
  row.style.removeProperty('visibility');row.removeAttribute('aria-hidden');row.setAttribute('aria-label',v.ss+' of 5 stars');row.innerHTML='★'.repeat(v.ss)+'<i>'+'★'.repeat(5-v.ss)+'</i>';D.resultHtml=c.innerHTML;}
function dnKeepResults(){
  if(!UI.open||!UI.lock||$('panel').hidden||!$('card').classList.contains('dnres')){
    openPanel(DANCE.resultHtml,{bottom:true,lock:true,cls:'dnres'});
  }
}
function dnEnd(why){
  const D=DANCE;if(!D.on)return;
  const id=D.r,a=dnSolo()?D.bot:MP.peers.get(D.partner),nm=D.partnerNm;
  if(D.style){
    if(!why&&dnSolo()&&a){dnBotTick(a,D.length);D.osc=a.dn.sc;}
    dnExpire(why?D.t:Math.max(D.t,D.length));
  }
  // dnTick runs before the camera update. This is still the rendered dance view, including any beat or hit punch.
  const {x,y,z}=camera.position;
  D.resultCamera={x,y,z,rotation:camera.quaternion.clone(),fov:camera.fov,zoom:camera.zoom};
  D.spin=null;dnSpinHide();D.on=false;D.res=true;D.resultWhy=why;D.ended=performance.now();D.resultAt=Infinity;dnStopTrack();
  D.result=Math.sign(D.sc-D.osc);
  if(D.mine){D.mine.st='done';D.mine.sc=D.sc;if(D.style&&D.tallies)D.mine.ss=dnStars(D.tallies[0].counts);}   /* ⭐ my stars, so my friend's card shows the same */
  document.body.classList.remove('dancing');dnHud(false);
  const fin=()=>{
    if(!D.res||D.r!==id)return;
    if(a?.dn?.r===id&&Number.isFinite(a.dn.sc)){
      D.osc=a.dn.sc;
      if(D.style&&!dnSolo())dnPeerFeedback(a.dn,D.t);
    }
    D.result=Math.sign(D.sc-D.osc);
    let coins=0;
    if(!dnSolo()&&!(why&&!D.sc&&!D.osc)){   /* a duet cut short before anyone scored pays nothing and uses no round (hunt 15 C01) */
      S.dance=S.dance||{rounds:0,wins:0};S.dance.rounds++;if(D.result>0)S.dance.wins++;
      if(S.dance.pd!==S.day){S.dance.pd=S.day;S.dance.pn=0;}
      coins=S.dance.pn<3?15:0;S.dance.pn++;S.coins+=coins;
      addXP('sport',3);hardEvent('dance',1);qEvent('dance');change();
    }
    D.resultAt=performance.now();
    const pr=dnPractice(),pet=pr&&D.bot&&D.bot.pet;if(pr)D.result=0;
    const title=pr?'🪩 Practice done!':D.result>0?'<span class="dnWinCrown" aria-hidden="true">👑</span> You win!':D.result<0?'🏆 '+esc(dnNm(nm))+' wins!':'🤝 A tie!';
    const note=pet?esc(dnNm(pet.d.name))+' danced along perfectly! '+(pet.baby?'💗':'🐾'):dnSolo()?'Practice round.':coins?`You got ${coins} 🪙!`:'Great dancing!';
    const details=D.style?dnResultCards(a,why):`<p class="line">You <b>${D.sc}</b> · ${esc(nm)} <b>${D.osc}</b></p>`;
    const limits=!dnSolo()&&D.style?'<p class="dnResultNote">≥ counts the hits your game saw. A dash means the detail wasn’t shared.</p>':'';
    SFX.yay();
    D.resultHtml=`<div class="dnResultHeader dnRB ${D.result>0?'win':D.result<0?'lose':'tie'}"><div><div class="who${D.result>0&&!dnCalm()?' dnResultsWin':''}${pr?' dnPr':''}" style="--c:${D.result>0?'#ffe08a':'#ffb7d6'}">${title}<small class="dnSub">${why==='gone'?esc(nm)+' had to go. ':D.result<0?'💛 Nice try! ':''}${note}</small></div></div>
      ${dnCalm()?'':'<i class="dnConf" aria-hidden="true">'+'<i></i>'.repeat(18)+'</i>'}<div class="row dnResultActions"><button class="btn mint" data-a="dnagain">↻ Again</button><button class="btn butter" data-a="dnother">🎵 Other song</button><button class="btn white" data-a="dnbye">👋 Done</button></div>${limits}</div>${details}`;   /* (hunt r24 B01) the ≥/dash note sits under the buttons, where its style is, not in the screen corner */
    openPanel(D.resultHtml,{bottom:true,lock:true,cls:'dnres'});
    setTimeout(()=>{if(D.mine?.r===id&&D.mine.st==='done')D.mine=null;},5000);
  };
  if(dnSolo())fin();
  else{
    D.resultHtml='<div class="who">🪩 Dance results</div><p class="line">Finishing the round…</p>';
    openPanel(D.resultHtml,{bottom:true,lock:true,cls:'dnres'});
    setTimeout(fin,1200);
  }
}
ACT.dnagain=()=>{   /* 🎵 3 Dec: the same song and level again (a friend gets an ask for it) */
  const D=DANCE;if(!D.res)return;
  const solo=dnSolo(),a=solo?null:MP.peers.get(D.partner),lv=dnLevelOf(D.r),pick=lv?{k:lv.k,hard:lv.hard}:dnPickOf();
  dnLeave();
  if(D.mine?.st==='done')D.mine=null;
  if(solo){const f=dnFloor();if(f)dnTestRound(f,pick);return;}
  if(a&&dnRoomPeer(a)&&dnFloor())dnAskPeer(a,pick,false);
  else toast('💛 Your dance partner has left.',2.6);
};
ACT.dnother=()=>{   /* 🎵 3 Dec: back to the song screen */
  const D=DANCE;if(!D.res)return;
  const solo=dnSolo(),p=D.partner;
  dnLeave();
  if(D.mine?.st==='done')D.mine=null;
  if(solo){dnSongScreen('solo',null);return;}
  const a=MP.peers.get(p);if(a&&dnRoomPeer(a)&&dnFloor())dnSongScreen('host',p);else toast('💛 Your dance partner has left.',2.6);
};
ACT.dnbye=()=>{dnLeave();if(!DN_TEST)toast('🪩 Another round? Tap Dance! on the floor.',2.6);};
function dnLeave(){const D=DANCE;D.spin=null;dnSpinHide();D.res=false;D.resultCamera=null;D.resultHtml='';dnStageOff();dnSpotsOff();
  if($('card').classList.contains('dnres'))closePanel();
  if(D.bot){dnDropPerson(D.bot.av);D.bot=null;D.mine=null;}document.body.classList.remove('dnPractice');
  if(P.ride&&P.ride.kind==='dance')P.ride=null;if(D.me){dnDropPerson(D.me);D.me=null;}camera.zoom=1;resize();}   /* (27 Nov: the dance's wide lens and zoom went back to normal only on the next screen resize: the view stayed stretched) */   /* back from the dance view */
function dnDropPerson(person){scene.remove(person.root);person.root.traverse(o=>{if(o.isMesh)o.geometry.dispose();});}
function dnNm(n){n=String(n||'');return n.length>13?n.slice(0,12)+'…':n;}   /* a long name ends in … in the score bar */
/* the HUD: the faces and the score bar on top, the falling arrows, four big buttons */
function dnTouchInput(event){
  if(!DANCE.on||!DANCE.style||DANCE.touchKeys||(event.pointerType!=='touch'&&event.pointerType!=='pen'))return;
  DANCE.touchKeys=true;
  $('dnHud').classList.add('dnTouch');
  if(DANCE.laneFx)DANCE.laneFx.dirty=true;
}
function dnTouchButton(i){
  return `<button class="btn white" data-a="dnp:${i}" aria-label="${['Left','Down','Up','Right'][i]} arrow">${dnArrow(i,40)}</button>`;
}
function dnHud(show){
  let h=$('dnHud');
  if(!h){
    h=document.createElement('div');h.id='dnHud';h.hidden=true;
    h.innerHTML=`<div id="dnFunkyHud"><div id="dnComboPulse" aria-hidden="true"></div><div id="dnEdgeL" class="dnEdgeHit" aria-hidden="true"></div><div id="dnEdgeR" class="dnEdgeHit" aria-hidden="true"></div><canvas id="dnFunkyCanvas" aria-hidden="true"></canvas></div>
<div id="dnTop"><div class="dnFace me"><span class="em">😄</span><b id="dnMeN">You</b><i id="dnMeS">0</i></div><div id="dnBar"><i id="dnFill"></i><i id="dnMid"></i></div><div class="dnFace"><span class="em">🙂</span><b id="dnYouN"></b><i id="dnYouS">0</i></div></div>
<div id="dnLane">${DN_NAMES.map((n,i)=>`<div class="dnCol" style="left:${i*25}%"></div>`).join('')}<div id="dnLine"></div>${DN_NAMES.map((n,i)=>`<div class="dnHit" style="left:${i*25}%">${dnArrow(i,48)}</div>`).join('')}</div><div id="dnMsg"></div>
<div id="dnBtns"><div class="dnKeys">${dnTouchButton(0)}${dnTouchButton(1)}</div><div class="dnKeys">${dnTouchButton(2)}${dnTouchButton(3)}</div></div>`;
    document.body.appendChild(h);
    addEventListener('pointerdown',dnTouchInput,true);
    const lift=e=>{const m=DANCE.fingers,lane=m&&m.get(e.pointerId);if(lane===undefined)return;m.delete(e.pointerId);dnRelease(lane);};
    addEventListener('pointerup',lift,true);addEventListener('pointercancel',lift,true);
    h.addEventListener('pointerdown',e=>{
      const b=e.target.closest('[data-a^="dnp:"]');if(!b)return;
      e.preventDefault();e.stopPropagation();audioInit();const lane=Number(b.dataset.a[4]);dnPress(lane);
      DANCE.fingers=DANCE.fingers||new Map();DANCE.fingers.set(e.pointerId,lane);
      b.classList.add('on');setTimeout(()=>b.classList.remove('on'),120);
    });
  }
  h.hidden=!show;
  document.body.classList.toggle('dnOverlay',show&&!!DANCE.style);
  if(!show){
    if(DANCE.res&&DANCE.stageFx){
      const fx=DANCE.stageFx;
      for(const tile of fx.tiles)if(tile)tile.mesh.visible=false;
      for(const ring of fx.rings)ring.mesh.visible=false;
      fx.sparks.visible=fx.confetti.visible=false;dnStageNeutral(fx);
    }else dnStageOff();
    return;
  }
  const lane=$('dnLane');for(const a of DANCE.arrows)a.remove();
  const funky=DANCE.style&&DANCE.style.arrow==='funky';
  h.classList.toggle('dnFunky',!!funky);
  h.classList.toggle('dnTouch',!!(DANCE.touchKeys||DN_COARSE?.matches));
  h.classList.toggle('dnCalm',dnCalm());
  h.classList.toggle('dnCount',!!DANCE.profile);
  DANCE.arrows=funky?[]:DANCE.pat.map(q=>{
    const el=document.createElement('div');el.className='dnArr';
    el.style.left=(q.d*25)+'%';el.style.top='-60px';el.innerHTML=dnArrow(q.d,52);lane.appendChild(el);
    return el;
  });
  const top=$('dnTop'),fill=$('dnFill');
  top.style.removeProperty('--dn-tug');top.style.removeProperty('--dn-notch');
  top.style.flexDirection=funky&&!DANCE.left?'row-reverse':'';
  fill.style.left=funky&&!DANCE.left?'auto':'';fill.style.right=funky&&!DANCE.left?'0':'';
  if(funky){dnLaneStart();dnStageStart();}
  $('dnMeN').textContent='You';$('dnYouN').textContent=dnNm(DANCE.partnerNm);
  $('dnMeS').textContent='0';$('dnYouS').textContent='0';$('dnFill').style.width='50%';
  $('dnMsg').textContent='';$('dnMsg').removeAttribute('data-cue');
}
function dnHudTick(){
  const D=DANCE,lane=$('dnLane');if(!lane)return;
  if(!D.style){
    const H=lane.clientHeight,line=H-48;
    D.pat.forEach((q,i)=>{
      const el=D.arrows[i],until=q.t-D.t,y=line-until/DN_LEAD*line;
      if(!el)return;
      if(until>DN_LEAD||y>H+26){el.style.visibility='hidden';return;}
      el.style.visibility='visible';el.style.top=y+'px';
      if(q.j===1){if(!el.classList.contains('hit'))el.classList.add('hit');}
      else if(q.j===-1)el.style.opacity=String(1-dnEase((y-H+26)/52)*.85);
    });
  $('dnMeS').textContent=D.sc;$('dnYouS').textContent=D.osc;$('dnFill').style.width=(D.bar*100).toFixed(2)+'%';
  }
  const m=$('dnMsg');
  // The final cue uses the same audible time as the receptors.
  if(D.profile&&D.t>=0&&D.shared>-.22)D.didGo=true;
  const cueTime=D.shared<-.22?D.shared:D.didGo?Math.max(0,D.t):Math.min(-.0001,D.t);
  const txt=D.profile?dnCountCue(cueTime):D.t<-.2?DN_COUNT[Math.min(5,Math.ceil(-D.t))]:D.t<.6?'Dance!':
    !D.style&&D.popT&&performance.now()<D.popT?D.popTxt:'';
  if(m.textContent!==txt){
    m.textContent=txt;
    if(D.profile&&txt)m.dataset.cue=txt;else m.removeAttribute('data-cue');
  }
}
const DN_COUNT=['','1','2','3','4','5'];
function dnCountCue(t){
  if(t>=0)return t<.42?'GO!':'';
  const count=Math.ceil(-t*dnLoopNow().bpm/60);
  return count<=3?DN_COUNT[count]:'';
}
/* One transparent canvas. Only the strips touched by sprites need clearing. */
const DN_BAR_WIDTH=Array.from({length:1001},(_,i)=>i/10+'%');
const DN_NOTE_INK=['#ed427d','#279cef','#26ba87','#ffb437'];
function dnGlyph(color,direction){
  const icon=document.createElement('canvas');icon.width=icon.height=96;
  const g=icon.getContext('2d');
  g.translate(48,48);g.rotate(DN_ROT[direction]*Math.PI/180);
  g.beginPath();g.moveTo(0,-34);g.lineTo(34,-4);g.quadraticCurveTo(37,0,31,1);
  g.lineTo(15,1);g.lineTo(15,28);g.quadraticCurveTo(15,32,11,32);g.lineTo(-11,32);
  g.quadraticCurveTo(-15,32,-15,28);g.lineTo(-15,1);g.lineTo(-31,1);
  g.quadraticCurveTo(-37,0,-34,-4);g.closePath();
  g.lineJoin='round';g.lineCap='round';
  g.fillStyle=color;g.fill();
  g.strokeStyle='#fff1e9';g.lineWidth=13;g.stroke();
  g.strokeStyle='#32213f';g.lineWidth=9;g.stroke();
  g.beginPath();g.moveTo(-16,-6);g.lineTo(0,-21);g.lineTo(12,-10);
  g.strokeStyle='#fff4e8c9';g.lineWidth=4;g.stroke();
  return icon;
}
function dnReceptorArt(color,arrow,quiet=false){
  const art=document.createElement('canvas');art.width=art.height=128;
  const g=art.getContext('2d'),halo=g.createRadialGradient(64,64,15,64,64,64);
  halo.addColorStop(0,'#fffbe9');halo.addColorStop(.61,color+'c9');halo.addColorStop(1,color+'00');
  if(!quiet){g.fillStyle=halo;g.fillRect(0,0,128,128);}
  dnCircle(g,64,64,55);g.fillStyle=quiet?'#fff4e0':color;g.fill();
  g.strokeStyle='#fff4e6';g.lineWidth=4.5;g.stroke();
  dnCircle(g,64,64,43);g.strokeStyle='#4d325e99';g.lineWidth=2;g.stroke();
  g.drawImage(arrow,12,12,104,104);
  return art;
}
function dnNoteTrail(color,up){
  const art=document.createElement('canvas');art.width=72;art.height=96;
  const g=art.getContext('2d'),fade=g.createLinearGradient(0,0,0,96);
  if(up){g.translate(0,96);g.scale(1,-1);}
  fade.addColorStop(0,color+'00');fade.addColorStop(.38,color+'3d');
  fade.addColorStop(.80,color+'b2');fade.addColorStop(1,'#fff9e8');
  g.fillStyle=fade;g.beginPath();g.moveTo(36,0);
  g.bezierCurveTo(38,33,55,64,58,82);g.quadraticCurveTo(58,95,45,96);
  g.lineTo(27,96);g.quadraticCurveTo(14,95,14,82);g.bezierCurveTo(17,64,34,33,36,0);
  g.fill();return art;
}
function dnSparkSprite(color){
  const art=document.createElement('canvas');art.width=art.height=32;
  const g=art.getContext('2d');
  g.fillStyle=color;g.strokeStyle='#533061';g.lineWidth=1.5;g.lineJoin='round';
  g.beginPath();g.moveTo(16,2);g.lineTo(19,12);g.lineTo(30,16);g.lineTo(19,20);
  g.lineTo(16,30);g.lineTo(13,20);g.lineTo(2,16);g.lineTo(13,12);g.closePath();
  g.stroke();g.fill();return art;
}
function dnLetterArt(word,ink,edge){
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  const font='italic 900 72px "Baloo 2","Trebuchet MS",sans-serif';
  g.font=font;
  canvas.width=Math.ceil(g.measureText(word).width)+46;canvas.height=102;
  g.font=font;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  const x=canvas.width*.5;
  g.lineWidth=24;g.strokeStyle='#342042';g.strokeText(word,x,56);
  g.lineWidth=17;g.strokeStyle='#fff7ef';g.strokeText(word,x,48);
  g.lineWidth=10;g.strokeStyle=edge;g.strokeText(word,x,48);
  const fill=g.createLinearGradient(0,21,0,78);
  fill.addColorStop(0,'#fffdf4');fill.addColorStop(.37,ink);fill.addColorStop(1,ink);
  g.fillStyle=fill;g.fillText(word,x,49);
  return canvas;
}
function dnGoodArt(){
  const art=document.createElement('canvas');art.width=238;art.height=110;
  const g=art.getContext('2d');
  g.beginPath();g.moveTo(51,11);g.lineTo(192,11);
  g.bezierCurveTo(242,11,244,86,190,86);g.lineTo(156,86);g.lineTo(135,101);
  g.lineTo(121,86);g.lineTo(49,86);g.bezierCurveTo(0,86,0,11,51,11);g.closePath();
  g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#215544';g.stroke();g.fillStyle='#b7f4ae';g.fill();
  g.font='italic 900 61px "Baloo 2","Trebuchet MS",sans-serif';
  g.textAlign='center';g.textBaseline='middle';g.lineWidth=5;
  g.strokeStyle='#f5ffdf';g.strokeText('GOOD',119,48);
  g.fillStyle='#255841';g.fillText('GOOD',119,48);return art;
}
function dnImpactArt(color){
  const art=document.createElement('canvas');art.width=art.height=192;
  const g=art.getContext('2d'),fade=g.createRadialGradient(96,96,8,96,96,94);
  fade.addColorStop(0,'#ffffff');fade.addColorStop(.40,'#fffadc');
  fade.addColorStop(.76,color);fade.addColorStop(1,color+'00');
  g.fillStyle=fade;g.fillRect(0,0,192,192);
  g.beginPath();
  for(let i=0;i<28;i++){
    const a=i*TAU/28,r=i%2?29:54+(i%5)*8;
    g.lineTo(96+Math.cos(a)*r,96+Math.sin(a)*r);
  }
  g.closePath();g.lineJoin='round';g.strokeStyle='#59305c';g.lineWidth=5;g.stroke();
  g.strokeStyle=color;g.lineWidth=2;g.stroke();
  g.fillStyle='#fffeee';g.fill();
  return art;
}
function dnPerfectRays(color){
  const art=document.createElement('canvas');art.width=360;art.height=216;
  const g=art.getContext('2d'),originX=180,originY=194;
  for(let i=0;i<9;i++){
    const a=-Math.PI+.22+i*(Math.PI-.44)/8,dx=Math.cos(a),dy=Math.sin(a);
    const length=136+(i%3)*23,x=originX+dx*length,y=originY+dy*length;
    const ray=g.createLinearGradient(originX,originY,x,y),ink=i%3===1?'#ffdc79':color;
    ray.addColorStop(0,'#fff5cd');ray.addColorStop(.28,ink+'f2');ray.addColorStop(.70,ink+'af');ray.addColorStop(1,ink+'00');
    const spread=i%2?8:15;
    g.fillStyle=ray;g.beginPath();g.moveTo(originX-dy*3,originY+dx*3);
    g.lineTo(x-dy*spread,y+dx*spread);g.lineTo(x+dy*spread,y-dx*spread);
    g.lineTo(originX+dy*3,originY-dx*3);g.fill();
  }
  return art;
}
const DN_COMBO_EFFECTS=[
  {ink:'#ffe060',alt:'#ff77b6'},
  {ink:'#71fff1',alt:'#b18cff'},
  {ink:'#ffadee',alt:'#89f6ff'}
];
const DN_MILESTONES=[10,25,50],DN_PERFECT_LIFE=.84,DN_RATING_HOLD=.66;
function dnLaneStart(){
  const D=DANCE;
  if(!D.laneFx){
    const cv=$('dnFunkyCanvas'),art=DN_NOTE_INK.map(dnGlyph);
    D.laneFx={cv,g:cv.getContext('2d'),art,
      receptors:D.style.spark.map((c,i)=>dnReceptorArt(c,art[i])),quiet:D.style.spark.map((c,i)=>dnReceptorArt(c,art[i],true)),
      trails:[D.style.spark.map(c=>dnNoteTrail(c,false)),D.style.spark.map(c=>dnNoteTrail(c,true))],
      stars:DN_RATINGS.map(r=>dnSparkSprite(r.ink)),
      colors:D.style.spark.map(dnSparkSprite),glow:D.style.spark.map(dnGlowSprite),impacts:D.style.spark.map(dnImpactArt),
      rays:DN_NOTE_INK.map(dnPerfectRays),comboPulse:$('dnComboPulse'),
      words:DN_RATINGS.map((r,i)=>i===DN_GOOD?dnGoodArt():dnLetterArt(
        i===DN_PERFECT?'PERFECT!':i===DN_DUDE?'dude...':r.label,
        i===DN_DUDE?'#bab4cd':i===DN_WHAT?'#e0c1a4':r.ink,
        i===DN_DUDE?'#5b536d':i===DN_WHAT?'#754f65':r.dark)),
      milestones:DN_MILESTONES.map((n,i)=>dnLetterArt('COMBO '+n+'!',DN_COMBO_EFFECTS[i].ink,'#633658')),
      gold:dnSparkSprite(D.style.perfect),edges:[$('dnEdgeL'),$('dnEdgeR')],
      crown:dnCrownArt(),parts:new WeakMap(),projector:new THREE.Matrix4(),keys:$('dnBtns'),
      buttons:$('dnBtns').querySelectorAll('button'),top:$('dnTop'),
      captions:new Float32Array(24),notes:new Float32Array(128),captionUsed:0,noteUsed:0,
      sides:Array.from({length:2},()=>({x:new Float32Array(4),near:new Float32Array(4),dim:new Float32Array(4),
        bursts:Array.from({length:12},()=>({at:-100,d:0,grade:0,offset:0})),step:0,at:-100,shownAt:-100,grade:0,missAt:-100,
        combo:0,comboArt:null,milestone:0,milestoneAt:-100,perfectAt:-100,pulseAt:-100,pulseLight:0,
        hitAt:new Float32Array(4),hitGrade:new Uint8Array(4)})),
      pt:new THREE.Vector3(),width:0,height:0,dirty:true,me:$('dnMeS'),you:$('dnYouS'),bar:$('dnFill')};
  }
  const F=D.laneFx;
  const damageSize=(D.pat.length*3+96)*4;   /* (27 Nov: hold tails add one box each) */
  if(!F.damage||F.damage.length<damageSize)F.damage=new Int32Array(damageSize);
  F.damageUsed=0;F.first=0;F.lastMe=-1;F.lastYou=-1;F.lastBar='';F.tug=0;F.dirty=true;
  F.comboSeen=F.comboShown=-100;F.comboOpacity=0;F.comboPulse.style.opacity='0';
  for(const edge of F.edges)edge.style.opacity='0';
  for(const L of F.sides){
    L.step=0;L.at=L.shownAt=L.missAt=-100;L.combo=0;L.milestoneAt=L.perfectAt=L.pulseAt=-100;L.pulseLight=0;
    L.dim.fill(-100);L.hitAt.fill(-100);
    for(const b of L.bursts)b.at=-100;
  }
}
function dnCrownArt(){
  const art=document.createElement('canvas');art.width=112;art.height=80;
  const g=art.getContext('2d'),gold=g.createLinearGradient(0,14,0,68);
  gold.addColorStop(0,'#fff9bf');gold.addColorStop(.58,'#ffd158');gold.addColorStop(1,'#efa55d');
  g.beginPath();g.moveTo(12,24);g.lineTo(35,40);g.lineTo(56,12);g.lineTo(77,40);
  g.lineTo(100,24);g.lineTo(88,64);g.quadraticCurveTo(56,75,24,64);g.closePath();
  g.lineJoin='round';g.strokeStyle='#452c56';g.lineWidth=9;g.stroke();g.fillStyle=gold;g.fill();
  g.strokeStyle='#fff7dd';g.lineWidth=2.5;g.stroke();
  g.fillStyle='#fa82b0';dnCircle(g,56,49,6);g.fill();g.strokeStyle='#754051';g.stroke();
  return art;
}
function dnComboArt(L,combo){
  if(L.combo===combo)return;
  L.combo=combo;
  if(!combo)return;
  if(!L.comboArt){
    L.comboArt=document.createElement('canvas');L.comboArt.width=284;L.comboArt.height=180;
    L.comboArt.getContext('2d').scale(2,2);
  }
  const g=L.comboArt.getContext('2d'),text=String(combo),center=combo>=5?83:71;
  const label=combo>=5?(combo>=50?'✨':'🔥'):'';
  g.clearRect(0,0,142,90);g.font='900 69px "Baloo 2","Trebuchet MS",sans-serif';
  g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';g.lineWidth=11;
  g.strokeStyle='#39264e';g.strokeText(text,center,34);
  g.lineWidth=5;g.strokeStyle='#fff4de';g.strokeText(text,center,34);
  g.fillStyle=combo>=50?'#f487e0':combo>=25?'#5feec8':combo>=10?'#ffb737':'#fff0ce';g.fillText(text,center,34);
  g.font='900 19px "Baloo 2","Trebuchet MS",sans-serif';g.lineWidth=6;g.strokeStyle='#39264e';g.strokeText('COMBO',71,76);
  g.fillStyle='#fff6e9';g.fillText('COMBO',71,76);
  if(label){g.font='26px sans-serif';g.fillText(label,25,33);}
}
function dnLaneFeedback(side,grade,d,t,combo,offset=0){
  const L=DANCE.laneFx?.sides[side];if(!L)return;
  const b=L.bursts[L.step];
  // The effect starts when a frame can show it, even after a slow audio or GPU frame.
  b.at=-1;b.d=d;b.grade=grade;b.offset=offset;
  L.step=(L.step+1)%L.bursts.length;
  if(L.shownAt!==-1||L.grade!==DN_PERFECT||grade===DN_PERFECT){L.at=t;L.grade=grade;L.shownAt=-1;}
  if(grade===DN_DUDE||grade===DN_WHAT){L.missAt=t;L.missDir=d;}
  if(grade<=DN_OK){
    if(grade===DN_PERFECT){L.perfectAt=t;L.perfectDir=d;}
  }
  dnComboArt(L,combo||0);
  const tier=DN_MILESTONES.indexOf(combo);
  if(tier>=0){L.milestone=tier;L.milestoneAt=-1;}
  if(grade<=DN_OK)dnStageHit(side,d,t,grade===DN_PERFECT,combo);
}
function dnStumble(m,t,side){
  const L=DANCE.laneFx.sides[side],phase=(t-L.missAt)/.24;
  if(phase<0||phase>=1||dnCalm())return;
  const bob=Math.sin(Math.PI*phase);
  m.b.rotation.z+=(L.missDir<2?-1:1)*bob*.105;
  m.b.position.y-=bob*.029;
}
function dnCircle(g,x,y,r){g.beginPath();g.arc(x,y,r,0,TAU);}
function dnLaneLayout(F){
  const w=F.cv.clientWidth,h=F.cv.clientHeight;
  if(!w||!h)return false;
  F.cv.width=w;F.cv.height=h;F.damageUsed=0;F.width=w;F.height=h;
  const D=DANCE,portrait=w<h,up=!!SET.danceUp,short=!portrait&&h<=500,big=dnDesktop(w,h);
  const compact=portrait&&w<620,touch=$('dnHud').classList.contains('dnTouch');
  F.up=up;F.touch=touch;
  const insets=getComputedStyle(F.keys),safe=Math.max(9,parseFloat(insets.paddingLeft)||0,parseFloat(insets.paddingRight)||0);
  const safeTop=Math.max(8,parseFloat(insets.paddingTop)||0);
  const safeBottom=Math.max(12,parseFloat(insets.paddingBottom)||0);
  const score=F.top.getBoundingClientRect(),halfWidth=w*.5;
  const inset=up?Math.max(safe+2,w*.032):safe+w*(portrait?.009:big?.082:.019);
  const span=w*(big?.194:short?.218:portrait?.223:.203);
  const step=Math.max(15,up?Math.min(w*.062,(halfWidth-inset-8)/4):Math.min(w*.088,(halfWidth-safe*2)/4.3));   /* (27 Nov, owner's sketch: falling arrows, one row low in the middle of each half) */
  const besideScore=up&&Math.min(score.left,w-score.right)>inset+step*4+Math.min(46,w*.025)+8;
  for(let side=0;side<2;side++){
    const L=F.sides[side],left=side?!D.left:!!D.left;
    const pitch=touch&&(up||!side)?Math.max(step,44):step;
    const start=up?(left?inset:w-inset-pitch*4):clamp((left?w*.27:w*.73)-pitch*2,safe,w-safe-pitch*4);
    const originalPitch=up?Math.max(15,(span-safe)/4,touch&&(up||!side)?44:0):Math.max(15,step*.68,touch&&!side?44:0);
    L.size=Math.min(originalPitch*1.39,h*(up?.144:.17));
    L.noteSize=Math.min(originalPitch*1.91,h*.183)*(SET.danceSmall?.79:1);
    L.laneEdge=start+(left?pitch*4:0);
    L.key=Math.min(76,pitch);
    L.left=left;L.edge=F.edges[left?0:1];
    for(let d=0;d<4;d++)L.x[d]=start+(d+.5)*pitch;
  }
  const half=Math.max(F.sides[0].size*.5,F.sides[0].key*.5);
  F.wordHeight=clamp(Math.min(h*.090,w*.090),23,big?69:62);
  F.comboHeight=clamp(Math.min(h*.14,w*.15),50,120);   /* (27 Nov: the combo count reads from across the room) */
  F.safe=safe;
  F.bandBottom=up?h:h-safeBottom;
  F.scoreBottom=score.bottom;
  const f=D.floor,c=D.cam,dist=Math.max(1.15,Math.hypot(c.x-f.x,c.z-f.z));
  const eye=dnCameraHeight(),pitch=Math.atan2(dnCameraAim()-eye,dist);
  const cos=Math.cos(pitch),sin=Math.sin(pitch);
  const y=(-eye*cos-dist*sin)/(dist*cos-eye*sin);
  const foot=(.5-.5*y/Math.tan(dnFov()*Math.PI/360))*h;
  F.bandTop=up?0:compact?Math.max(score.bottom+7,foot+h*.045):score.bottom+9;
  if(up){
    // At narrow widths the original scoreboard spans the screen. Use a
    // second, still upper row for the targets and their 44 px touch areas.
    F.line=Math.max(h*.182,safeTop+half+3,besideScore?0:score.bottom+half+8);
  }else{
    F.line=Math.min(F.bandBottom-half-2,h*(short?.84:.82));
  }
  const arrow=F.sides[0].noteSize;
  F.spawn=up?h+arrow*.53:F.bandTop+arrow*.66;
  const runway=up?Math.abs(F.line-F.spawn):Math.abs(F.line-F.bandTop);
  F.lead=clamp(runway/(up?355:340),short?.94:1.15,DN_LEAD);
  F.travel=(F.line-F.spawn)/F.lead;
  const past=up?F.line-F.bandTop:F.bandBottom-F.line;
  F.exitAge=(past+Math.max(F.sides[0].noteSize,F.sides[1].noteSize)*.5+3)/Math.abs(F.travel);
  F.keys.style.setProperty('--dn-key',F.sides[0].key+'px');
  for(let d=0;d<4;d++){
    F.buttons[d].style.left=F.sides[0].x[d]+'px';
    F.buttons[d].style.top=F.line+'px';
  }
  F.dirty=false;return true;
}
function dnLaneDamage(F,x,y,rx,ry=rx){
  const hit=F.damage,i=F.damageUsed,left=Math.floor(x-rx),top=Math.floor(y-ry);
  hit[i]=left;hit[i+1]=top;hit[i+2]=Math.ceil(x+rx)-left;hit[i+3]=Math.ceil(y+ry)-top;
  F.damageUsed=i+4;
}
const DN_RAY_X=Array.from({length:24},(_,i)=>Math.cos(i*TAU/24));
const DN_RAY_Y=Array.from({length:24},(_,i)=>Math.sin(i*TAU/24));
function dnGlowSprite(color){
  const art=document.createElement('canvas');art.width=art.height=64;
  const g=art.getContext('2d'),fade=g.createRadialGradient(32,32,3,32,32,31);
  fade.addColorStop(0,color+'b8');fade.addColorStop(.39,color+'64');fade.addColorStop(1,color+'00');
  g.fillStyle=fade;g.fillRect(0,0,64,64);return art;
}
function dnShatter(g,F,size,x,y,d,q,alpha){
  const art=F.art[d];
  g.globalAlpha=alpha*(1-q)*.97;
  for(let i=0;i<9;i++){
    if(i===0||i===2||i===6||i===8)continue;
    const cx=i%3-1,cy=(i/3|0)-1,distance=size*(.60+q*(1.75+(i%3)*.23)),piece=size*(.50-q*.25);
    const px=x+cx*distance,py=y+cy*distance-q*.41*size;
    g.save();g.translate(px,py);g.rotate((i-4)*q*.59);
    g.drawImage(art,(cx+1)*32,(cy+1)*32,32,32,-piece*.5,-piece*.5,piece,piece);g.restore();
  }
}
function dnLaneBurst(g,F,L,b,t,calm,side){
  const grade=b.grade,perfect=grade===DN_PERFECT,good=grade===DN_GOOD;
  const life=perfect?DN_PERFECT_LIFE:good?.32:grade===DN_DUDE?.25:.29,q=(t-b.at)/life;
  if(q<0||q>=1)return;
  const x=L.x[b.d],y=F.line,size=Math.min(L.noteSize,F.height*.168,L.size*1.48),rating=DN_RATINGS[grade],strength=side?.97:1;
  const fade=1-dnEase((q-.58)/.42),flare=1-dnEase(q/.28),wave=Math.sqrt(q);
  dnLaneDamage(F,x,y,size*(perfect?2.44:1.38)+20);
  if(perfect){
    const glow=size*(1.75+wave*.52),impact=size*(.86+q*.57);
    g.globalAlpha=strength*fade*.83;g.drawImage(F.glow[b.d],x-glow*.5,y-glow*.5,glow,glow);
    g.globalAlpha=strength*(.72*flare+.28*fade);
    g.drawImage(F.impacts[b.d],x-impact*.5,y-impact*.5,impact,impact);
    const radius=size*(.50+wave*(calm?.35:1.04));
    const rise=calm?0:wave*size*.34;
    g.beginPath();g.ellipse(x,y-rise,radius,Math.min(radius*.73,F.height*.071),0,0,TAU);
    g.globalAlpha=strength*fade*.97;g.strokeStyle='#38264b';g.lineWidth=Math.max(5,size*.082);
    g.stroke();
    g.strokeStyle='#fffcef';g.lineWidth=Math.max(3,size*.052);
    g.stroke();
    g.strokeStyle=DN_COL[b.d];g.lineWidth=Math.max(2,size*.036);
    g.beginPath();g.ellipse(x,y-rise,radius+size*.076,Math.min(radius*.73+size*.03,F.height*.075),0,0,TAU);g.stroke();

  }
  // The receptor confirms the lane. The arrow itself breaks where it was hit,
  // including an early or late hit while it is still in flight.
  const arrowY=y+b.offset*F.travel;
  if(perfect&&!calm&&q<.44){
    dnLaneDamage(F,x,arrowY,size*2.1+4);
    dnShatter(g,F,size*.70,x,arrowY,b.d,q/.44,strength);
  }else if(grade<=DN_OK&&Math.abs(arrowY-y)>4&&q<.54){
    const burst=size*(.44+wave*.41);
    dnLaneDamage(F,x,arrowY,burst*.5+3);
    g.globalAlpha=(.68*(1-q/.54))*strength;
    g.drawImage(F.impacts[b.d],x-burst*.5,arrowY-burst*.5,burst,burst);
  }
  // The small ring stays on the socket while the bright shockwave opens out.
  const radius=L.size*(.36+(calm?0:wave*(perfect?.24:good?.18:.075)));
  g.globalAlpha=fade*strength*(grade>=DN_WHAT&&grade!==DN_HIT?.40:.92);
  g.strokeStyle=rating.dark;g.lineWidth=perfect?4:2.7;
  dnCircle(g,x,y,radius);g.stroke();
  g.strokeStyle=perfect?'#fffcef':rating.ink;g.lineWidth=perfect?4.3:good?2.9:1.6;
  dnCircle(g,x,y,radius);g.stroke();
  if(!perfect&&(good||grade===DN_OK||grade===DN_HIT)){
    const f=L.size*(1.05+wave*.38);
    g.globalAlpha=.58*fade*strength;g.drawImage(good?F.glow[b.d]:F.art[b.d],x-f/2,y-f/2,f,f);
  }
  if((calm&&!perfect)||grade===DN_DUDE||grade===DN_WHAT)return;
  const n=perfect?(calm?12:24):good?7:grade===DN_OK?3:2;
  for(let i=0;i<n;i++){
    const a=i+b.d*3,ix=(perfect?a:a*3)%24,dx=DN_RAY_X[ix],dy=DN_RAY_Y[ix];
    const r=size*(.53+wave*(perfect?(calm?.42:1.42):.43))*(.79+(i%5)*.082);
    const px=x+dx*r,py=y+dy*r*.77-wave*size*.47,s=size*(perfect?(i%3?.32:.45):good?.19:.13)*fade;
    const star=perfect?(i%3?F.colors[a%4]:F.gold):F.stars[grade];
    if(perfect&&!calm){
      const drag=size*(.29+q*.28);
      g.globalAlpha=fade*.65*strength;g.strokeStyle=i%2?'#fffdf2':DN_COL[a%4];
      g.lineWidth=1.5+3*fade;g.beginPath();g.moveTo(px-dx*drag,py-dy*drag);g.lineTo(px,py);g.stroke();
    }
    g.globalAlpha=fade*strength;
    g.drawImage(star,px-s/2,py-s/2,s,s);
  }
}
function dnLaneRays(g,F,L,b,now){
  const q=(now-b.at)/DN_PERFECT_LIFE;
  if(b.grade!==DN_PERFECT||q<0||q>=1)return;
  const w=Math.min(F.height*.48,L.noteSize*2.7)*(1+q*.22),h=w*.60;
  const x=L.x[b.d],y=F.line-h*.90+(F.up?h*.45:0);
  dnLaneDamage(F,x,y+h*.5,w*.5+1,h*.5+1);
  g.globalAlpha=.76*(1-dnEase((q-.34)/.66));
  g.drawImage(F.rays[b.d],x-w*.5,y,w,h);
}
function dnCaptionPop(age){
  if(age<.078)return .44+.98*age/.078;
  const tail=Math.max(0,1-(age-.085)/.52);
  return 1+.36*tail*Math.cos((age-.085)*20);
}
// Cache local bounds once per baked rig. Pose them with the same transforms as
// the dancers so even a wide sleeve or a leaning head cannot catch a note.
function dnBodyParts(actor){
  const groups=[actor.b,actor.head,...actor.arms,...actor.legs],parts=[],box=new THREE.Box3();
  function add(group,head){
    const bounds=new THREE.Box3();
    for(const child of group.children){
      if(child.isMesh){
        if(!child.geometry.boundingBox)child.geometry.computeBoundingBox();
        child.updateMatrix();
        bounds.union(box.copy(child.geometry.boundingBox).applyMatrix4(child.matrix));
      }else if(!groups.includes(child))add(child,head);
    }
    if(!bounds.isEmpty())parts.push({group,bounds,head});
  }
  for(const group of groups)add(group,group===actor.head);
  return parts;
}
function dnProjectBody(F,L,actor){
  L.bodyUsed=0;
  L.headTop=F.height*.33;L.headBottom=F.height*.49;L.headX=L.left?F.width*.38:F.width*.62;L.headLeft=L.headRight=L.headX;
  if(!actor)return;
  let parts=F.parts.get(actor);
  if(!parts){parts=dnBodyParts(actor);F.parts.set(actor,parts);}
  if(!L.body||L.body.length<parts.length*4)L.body=new Float32Array(parts.length*4);
  const p=F.pt,w=F.width,h=F.height;
  actor.head.getWorldPosition(p).applyMatrix4(F.projector);
  L.headX=(.5+.5*p.x)*w;
  L.headTop=h;L.headBottom=0;L.headLeft=L.headRight=L.headX;
  for(const {group,bounds,head} of parts){
    if(!group.visible)continue;
    group.updateWorldMatrix(true,false);
    const lo=bounds.min,hi=bounds.max;
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    for(let k=0;k<8;k++){
      p.set(k&1?hi.x:lo.x,k&2?hi.y:lo.y,k&4?hi.z:lo.z).applyMatrix4(group.matrixWorld).applyMatrix4(F.projector);
      const x=(.5+.5*p.x)*w,y=(.5-.5*p.y)*h;
      x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
    }
    if(head){
      L.headTop=Math.min(L.headTop,y0);L.headBottom=Math.max(L.headBottom,y1);
      L.headLeft=Math.min(L.headLeft,x0);L.headRight=Math.max(L.headRight,x1);
    }
    const n=L.bodyUsed;
    const pad=head?12:7;
    L.body[n]=x0-pad;L.body[n+1]=x1+pad;L.body[n+2]=y0-pad;L.body[n+3]=y1+pad;L.bodyUsed=n+4;
  }
}
function dnBoxIntersects(x0,x1,y0,y1,boxes,used){
  for(let i=0;i<used;i+=4){
    if(x0<boxes[i+1]&&x1>boxes[i]&&y0<boxes[i+3]&&y1>boxes[i+2])return true;
  }
  return false;
}
function dnStoreBox(boxes,i,x,y,hw,hh){
  boxes[i]=x-hw;boxes[i+1]=x+hw;boxes[i+2]=y-hh;boxes[i+3]=y+hh;
  return i+4;
}
function dnNoteClear(F,x,y,hw,hh){
  const x0=x-hw,x1=x+hw,y0=y-hh,y1=y+hh;
  for(const a of F.sides){
    if(dnBoxIntersects(x0,x1,y0,y1,a.body,a.bodyUsed))return false;
  }
  return !dnBoxIntersects(x0,x1,y0,y1,F.captions,F.captionUsed);
}
function dnLaneSide(g,F,L,side,t,now,calm){
  const D=DANCE,notes=D.pat,size=L.size,line=F.line,near=L.near;
  const start=F.first;
  const trailing=Math.max(0,side?D.push:-D.push),quiet=F.touch;
  const dim=1-.12*trailing;
  near.fill(0);
  let i=start;
  for(;i<notes.length;i++){
    const n=notes[i],until=n.t-t;
    if(until>F.lead)break;
    if(until>=-DN_WIN&&(side?D.otherNotes[i]!==1:n.j!==1))
      near[n.d]=Math.max(near[n.d],1-Math.abs(until)*(until>=0?2.2:4));
  }
  if(!F.up){   /* 🎸 (27 Nov, owner: more Guitar Hero) a see-through dark runway behind this row's four lanes, lane lines and a glowing hit line */
    const x0=L.x[0]-size*.62,x1=L.x[3]+size*.62,y0=F.bandTop,y1=line+size*.62,cx=(x0+x1)/2,cy=(y0+y1)/2;
    dnLaneDamage(F,cx,cy,(x1-x0)/2+3,(y1-y0)/2+3);
    const beatGlow=calm?0:Math.max(0,1-((t*(dnLoopNow().bpm||113)/60)%1)*3),lw=(L.x[1]-L.x[0])*.86;
    for(let d=0;d<4;d++){const gr=g.createLinearGradient(0,y0+(y1-y0)*.35,0,line);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,DN_NOTE_INK[d]);
      g.globalAlpha=(.55+.35*beatGlow)*dim;g.fillStyle=gr;g.fillRect(L.x[d]-1.5,y0+(y1-y0)*.35,3,line-(y0+(y1-y0)*.35)-size*.5);}   /* a thin glowing guide line down each lane */
    g.globalAlpha=(.45+.5*beatGlow)*dim;g.fillStyle='#fffbe8';g.fillRect(x0+size*.1,line-2.5,x1-x0-size*.2,5);
  }
  for(let d=0;d<4;d++){
    const x=L.x[d],pulse=near[d],miss=now-L.dim[d]<.25;
    const age=now-L.hitAt[d],pop=calm||age<0||age>.43?0:(1-age/.43)*(L.hitGrade[d]===DN_PERFECT?.22:L.hitGrade[d]===DN_GOOD?.12:.06);
    const f=size*(.96+pop*(quiet?.52:1));
    dnLaneDamage(F,x,line,f*.73+2);
    if(!F.up&&!calm){const bg=Math.max(0,1-((t*(dnLoopNow().bpm||113)/60)%1)*3);g.globalAlpha=(.38+.32*bg)*dim;g.drawImage(F.glow[d],x-f*.68,line-f*.68,f*1.36,f*1.36);}   /* (27 Nov) each target glows in its colour, brighter on the beat */
    g.globalAlpha=(miss?.55:.96+pulse*.04)*dim;
    g.drawImage(quiet&&F.up?F.quiet[d]:F.receptors[d],x-f/2,line-f/2,f,f);   /* (27 Nov: the coloured targets on every device) */
    if(age>=0&&age<.24){
      const hot=1-dnEase(age/.24);
      g.globalAlpha=hot*(L.hitGrade[d]===DN_PERFECT?.86:.56);
      g.fillStyle='#fffcee';dnCircle(g,x,line,f*.34);g.fill();
      g.drawImage(F.art[d],x-f*.29,line-f*.29,f*.58,f*.58);
    }
    if(pulse>0&&!miss&&age>.16){
      g.globalAlpha=pulse*.72;
      g.drawImage(F.glow[d],x-f*.70,line-f*.70,f*1.40,f*1.40);
      g.strokeStyle=DN_NOTE_INK[d];g.lineWidth=Math.max(4,size*.070);
      dnCircle(g,x,line,f*.415);g.stroke();
      g.strokeStyle='#fffce7';g.lineWidth=Math.max(2,size*.034);g.stroke();
    }
  }
  const note=L.noteSize;
  for(let j=start;j<i;j++){
    const n=notes[j],until=n.t-t;
    if(n.len>0){   /* 🎵 a hold arrow's tail runs to the end of the long sound; while you hold it the tail drains into the target */
      const held=!side&&n.j===1&&n.h===1,gone=side?D.otherNotes[j]===1:n.j===1&&!held;
      if(!gone&&until+n.len>-.05){
        const f=L.size,x=L.x[n.d],y0=held?line:line-until*F.travel,y1=line-(until+n.len)*F.travel,top=Math.min(y0,y1),h=Math.abs(y1-y0),w=f*.56,r=w/2;
        dnLaneDamage(F,x,(y0+y1)/2,w/2+6,h/2+f*.3);
        g.globalAlpha=(held?1:.85)*dim*(side?.85:1);g.beginPath();g.roundRect?g.roundRect(x-w/2,top-r,w,h+r,r):g.rect(x-w/2,top-r,w,h+r);
        g.fillStyle=DN_NOTE_INK[n.d];g.fill();g.lineWidth=Math.max(3,f*.06);g.strokeStyle='#3d2c5e';g.stroke();   /* the same dark outline as the arrows */
        g.globalAlpha=(held?.95:.6)*dim;g.fillStyle='#fffcee';g.fillRect(x-w*.1,top,w*.2,Math.max(0,h-f*.3));
      }
    }
    if(side?D.otherNotes[j]===1:n.j===1)continue;
    const y=line-until*F.travel,x=L.x[n.d];
    if(y+note*.5<F.bandTop||y-note*.5>F.bandBottom)continue;
    /* (27 Nov, owner: arrows vanished just before the targets and never passed through) every arrow is drawn the whole way, the same size as its target, and keeps going past it; nothing hides it */
    const f=L.size;F.noteUsed=dnStoreBox(F.notes,F.noteUsed,x,y,f*.5+2,f*.5+2);
    dnLaneDamage(F,x,y,f*.51+4,f*.82+3);
    if(!calm&&until>.045){
      const tail=f*.61,ty=F.up?y+f*.09:y-f*.69;
      g.globalAlpha=(side?.63:.76)*dim;
      g.drawImage(F.trails[F.up?1:0][n.d],x-f*.19,ty,f*.38,tail);
    }
    const edgeGap=F.up?y-F.bandTop:F.bandBottom-y;
    const fade=until< -DN_WIN?(1-dnEase((f*.5-edgeGap)/f)*.78):1;
    const alpha=fade*(1-.11*clamp(until/F.lead,0,1))*(until>0?.62+.38*clamp(1-until/.4,0,1):1);   /* (27 Nov, owner) a falling arrow is see-through until it reaches its target */
    g.globalAlpha=alpha*(side?.95:1)*dim;
    g.drawImage(F.art[n.d],x-f/2,y-f/2,f,f);
  }
}
function dnLaneLabel(g,F,L,side,now,calm){
  const D=DANCE,age=now-L.shownAt,show=age>=0&&age<DN_RATING_HOLD+.23;
  const milestoneAge=now-L.milestoneAt;
  const milestone=milestoneAge>=0&&milestoneAge<1.32;
  const combo=milestone?F.milestones[L.milestone]:L.combo?L.comboArt:null;
  const leading=(side?D.osc-D.sc:D.sc-D.osc)>=25;
  if(!show&&!combo&&!leading)return;
  if(show||combo){
    const grade=L.grade,word=F.words[grade],dude=grade===DN_DUDE,wrong=grade===DN_WHAT;
    const ease=dnEase(age/.30),entry=calm||!show?1:1+(dnCaptionPop(age+.020)-1)*.79*(1-ease);
    const drift=calm||!show?0:dnEase(age/.38);
    const sag=show&&!calm&&dude?drift:0;
    const tilt=!show||calm?0:dude?.09*sag+Math.sin(age*35)*.058*(1-ease):
      wrong?-.075+Math.sin(age*46)*.14*(1-ease):-.045*(1-ease);
    const w=F.width,mid=w*.5,margin=8,gutter=7;
    const a=F.sides[0],b=F.sides[1],left=a.left?a:b,right=a.left?b:a;
    const openLeft=F.up?left.laneEdge+gutter:F.safe;
    const openRight=F.up?right.laneEdge-gutter:w-F.safe;
    const outRoom=L.left?L.headLeft-margin-openLeft:openRight-L.headRight-margin;
    const inRoom=L.left?Math.min(mid-gutter,openRight)-L.headRight-margin:L.headLeft-margin-Math.max(mid+gutter,openLeft);
    const naturalH=show?F.wordHeight*(grade===DN_GOOD?.91:1):0;
    const naturalW=naturalH*word.width/word.height;
    const comboH=combo?F.comboHeight*(milestone?.63:.70):0;
    const comboW=combo?comboH*(milestone?combo.width/combo.height:1.30):0;
    const desired=Math.max(naturalW*1.30,comboW*1.12);
    const outside=outRoom>inRoom,space=Math.max(outRoom,inRoom);
    // On narrow screens with no cheek-height gap, tuck the feedback by
    // this dancer's shoulder. Reserve that footprint before drawing notes.
    const shoulder=space<Math.min(200,w*.17);
    const cap=shoulder?Math.min(w*.37,Math.max(L.headRight-L.headLeft+14,w*.14)):space;
    const scale=Math.min(1,Math.max(.75,(cap-9)/desired));   /* (27 Nov: the combo count and the word stay a readable size) */
    const wordW=naturalW*scale*entry,wordH=naturalH*scale*entry*(1-.19*sag);
    const pop=calm?1:1+.12*(1-dnEase((milestone?milestoneAge:age)/.25));
    const cw=comboW*scale*pop,ch=comboH*scale*pop;
    const width=Math.max(wordW,cw)*.5+3;
    const height=wordH+ch+(show&&combo?4:0);
    const dir=(L.left===outside)?-1:1;
    const x=shoulder?clamp((L.headLeft+L.headRight)*.5+(L.left?-1:1)*w*.036,
      (L.left?F.safe:mid+gutter)+width,(L.left?mid-gutter:w-F.safe)-width):
      dir<0?L.headLeft-margin-width:L.headRight+margin+width;
    const tiltPad=show?Math.abs(tilt)*wordW*.5:0;
    const rise=show?(dude?9*sag:wrong?4*drift:-6*drift):0;
    let top=shoulder?L.headBottom+10+tiltPad:lerp(L.headTop,L.headBottom,.37)-height*.38;
    top=Math.max(top,F.scoreBottom+7+(F.up&&shoulder?0:tiltPad));
    if(!shoulder)top=Math.min(top,F.bandBottom-height-12);
    // A wide accessory, fast turn or wobbling word may reach across a
    // nominal side gap. Keep the whole stack below any face it could touch.
    const reach=width+Math.abs(tilt)*wordH*.5+4;
    for(const actor of F.sides){
      if(x+reach>actor.headLeft&&x-reach<actor.headRight&&top+height>=actor.headTop)
        top=Math.max(top,actor.headBottom+11+tiltPad);
    }
    if(show){
      const rx=x+(wrong&&!calm?3*Math.sin(age*47)*(1-ease):0);
      const ry=top+wordH*.5+rise,pad=tiltPad+5;
      F.captionUsed=dnStoreBox(F.captions,F.captionUsed,rx,ry,wordW*.5+6,wordH*.5+pad);
      dnLaneDamage(F,rx,ry,wordW*.5+8,wordH*.5+pad+2);
      g.globalAlpha=1-dnEase((age-DN_RATING_HOLD)/.23);
      if(tilt){g.save();g.translate(rx,ry);g.rotate(tilt);g.drawImage(word,-wordW*.5,-wordH*.5,wordW,wordH);g.restore();}
      else g.drawImage(word,rx-wordW*.5,ry-wordH*.5,wordW,wordH);
      top+=wordH+4+Math.max(0,rise+tiltPad*.45);
    }
    if(combo){
      F.captionUsed=dnStoreBox(F.captions,F.captionUsed,x,top+ch*.5,cw*.5+3,ch*.5+3);
      dnLaneDamage(F,x,top+ch*.5,cw*.52+4,ch*.55+3);
      g.globalAlpha=milestone?1-dnEase((milestoneAge-1)/.32):1;
      g.drawImage(combo,x-cw*.5,top,cw,ch);
    }
  }
  if(leading){
    const s=F.comboHeight*.37,cx=L.headX,cy=L.headTop-s*.36;
    if(cy-s*.5>F.scoreBottom+5){
      dnLaneDamage(F,cx,cy,s*.75,s*.55);
      g.globalAlpha=1;g.drawImage(F.crown,cx-s*.7,cy-s*.5,s*1.4,s);
    }
  }
}
function dnComboBurst(g,F,t){
  const fx=DANCE.stageFx,age=t-fx.celebrate,life=1.05;
  if(age<0||age>=life)return;
  const q=age/life,alpha=1-dnEase((q-.43)/.57),y=F.height*.59,x=F.width*.5;
  const palette=DN_COMBO_EFFECTS[fx.tier];
  // The rays start outside the camera's centre, leaving faces and arrows clear.
  const radius=Math.hypot(x,y),inner=radius*(.48+q*.45),outer=radius*1.15;
  dnLaneDamage(F,x,y,x,y+F.height*.43);
  for(let i=0;i<24;i++){
    const dx=DN_RAY_X[i],dy=DN_RAY_Y[i],wx=DN_RAY_Y[i]*13,wy=-dx*13;
    g.globalAlpha=alpha*(i%2?.43:.67);g.fillStyle=i%2?palette.ink:palette.alt;
    g.beginPath();g.moveTo(x+dx*inner,y+dy*inner);
    g.lineTo(x+dx*outer+wx,y+dy*outer+wy);g.lineTo(x+dx*outer-wx,y+dy*outer-wy);
    g.closePath();g.fill();
    const reach=radius*(.38+q*.66)*(i%3?.89:1.11),s=(i%2?26:42)*(1-q*.47);
    g.globalAlpha=alpha*.86;
    g.drawImage(i%2?F.gold:F.colors[i%4],x+dx*reach-s/2,y+dy*reach-s/2,s,s);
  }
}
function dnLaneDraw(now=performance.now()/1000){
  const D=DANCE,F=D.laneFx,g=F.g,t=D.t;
  if(F.dirty&&!dnLaneLayout(F))return;
  const damage=F.damage,calm=dnCalm();
  for(let k=0;k<F.damageUsed;k+=4)g.clearRect(damage[k],damage[k+1],damage[k+2],damage[k+3]);
  F.damageUsed=F.noteUsed=0;
  // The score bar is a DOM layer above this canvas, so an overshooting
  // arrow can slide behind its edge without a discontinuity.
  F.captionUsed=0;
  while(F.first<D.pat.length&&D.pat[F.first].t+(D.pat[F.first].len||0)+F.exitAge<t)F.first++;
  if(!calm)dnComboBurst(g,F,t);
  const celebration=D.stageFx.celebrate;
  if(celebration!==F.comboSeen){F.comboSeen=celebration;F.comboShown=now;}
  const comboAge=now-F.comboShown;
  const colorPulse=calm||comboAge>=.42?0:.24*(1-dnEase(comboAge/.42));
  if(colorPulse!==F.comboOpacity){F.comboOpacity=colorPulse;F.comboPulse.style.opacity=colorPulse;}
  for(let side=0;side<2;side++){
    const L=F.sides[side];
    if(L.shownAt===-1)L.shownAt=now;
    if(L.milestoneAt===-1)L.milestoneAt=now;
    for(const b of L.bursts){
      if(b.at!==-1)continue;
      b.at=now;
      if(b.grade===DN_PERFECT)L.pulseAt=now;
      if(b.grade<=DN_OK){L.hitAt[b.d]=now;L.hitGrade[b.d]=b.grade;}
      else if(b.grade===DN_DUDE||b.grade===DN_WHAT)L.dim[b.d]=now;
    }
    if(!calm)for(const b of L.bursts)dnLaneRays(g,F,L,b,now);
    // A hit renews only its dancer's feathered edge pulse. Close hits share
    // a continuous glow, and there is no white full-screen flash.
    const age=now-L.pulseAt,light=calm||age>.34?0:.51*(1-dnEase(age/.34));
    if(light!==L.pulseLight){L.pulseLight=light;L.edge.style.opacity=light;}
  }
  if(!calm){
    const hit=now-F.sides[0].pulseAt,buddy=now-F.sides[1].pulseAt,age=Math.min(hit,buddy);
    if(age>=0&&age<.28){
      const c=D.cam,punch=Math.sin(Math.PI*age/.28),shake=(hit<=buddy?.012:.009)*punch;   /* (27 Nov) a smooth nudge on a perfect hit: no snap, no tilt */
      camera.position.x+=c.dz*shake;camera.position.z-=c.dx*shake;
      camera.zoom*=1+.01*punch;camera.updateProjectionMatrix();
    }
  }
  camera.updateMatrixWorld();
  F.projector.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  dnProjectBody(F,F.sides[0],D.me);
  dnProjectBody(F,F.sides[1],(dnSolo()?D.bot:MP.peers.get(D.partner))?.av);
  for(let side=D.bot?.alone?0:1;side>=0;side--)dnLaneLabel(g,F,F.sides[side],side,now,calm);
  g.save();g.beginPath();g.rect(0,F.bandTop,F.width,Math.max(1,F.bandBottom-F.bandTop));g.clip();
  if(!D.bot?.alone)dnLaneSide(g,F,F.sides[1],1,t,now,calm);dnLaneSide(g,F,F.sides[0],0,t,now,calm);
  g.restore();
  for(let side=1;side>=0;side--){
    const L=F.sides[side];
    for(const b of L.bursts)dnLaneBurst(g,F,L,b,now,calm,side);
  }
  g.globalAlpha=1;
  if(F.lastMe!==D.sc){F.lastMe=D.sc;F.me.textContent=D.sc;}
  if(F.lastYou!==D.osc){F.lastYou=D.osc;F.you.textContent=D.osc;}
  const bar=DN_BAR_WIDTH[Math.floor(D.bar*1000)];
  if(F.lastBar!==bar){F.lastBar=bar;F.bar.style.width=bar;}
  const share=(D.left?1:-1)*D.push,tug=calm?0:Math.round(-share*Math.min(46,F.width*.025));
  if(tug!==F.tug){
    F.tug=tug;
    F.top.style.setProperty('--dn-tug',tug+'px');
    F.top.style.setProperty('--dn-notch',(50-share*12)+'%');
  }
}
/* Impact feedback is attached to the existing floor and lives only for the round. */
function dnStageStart(){
  dnStageOff();
  const D=DANCE,f=D.floor,c=D.cam,group=new THREE.Group();
  group.position.set(f.x,0,f.z);scene.add(group);
  const stage=D.stageFx={group,ceiling:f.L.ceiling||3.2,celebrate:-100,sweepAt:-100,
    tier:0,tint:-1,slot:0,tiles:[],rings:[],scratch:new THREE.Object3D()};
  stage.comboAt=[-100,-100];stage.comboTier=[0,0];
  stage.comboInk=DN_COMBO_EFFECTS.map(p=>new THREE.Color(p.ink));
  // A feathered pool on the floor with local actor tints, so the spotlight
  // never draws a translucent wall across the moving dancers.
  const light=new THREE.Mesh(new THREE.PlaneGeometry(2.9,2.9),new THREE.ShaderMaterial({
    uniforms:{strength:{value:0}},
    vertexShader:'varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform float strength; varying vec2 coord; void main(){float v=1.-smoothstep(.12,.50,length(coord-.5));gl_FragColor=vec4(1.,.88,.61,v*v*strength);}',
    transparent:true,depthWrite:false}));
  light.rotation.x=-Math.PI/2;light.visible=false;group.add(light);
  stage.light=light;stage.actorTints=[null,null];
  const tileGeo=new THREE.PlaneGeometry(.369,.369),tileCenter=new THREE.Vector3(),chosen=new Set();
  const tiles=D.spots?.userData.funky?.tiles||[];
  for(let i=0;i<8;i++){
    const d=i%4,side=(i<4?D.left:!D.left)?-.83:.83;
    const x=(d<2?-.16:.17)+side,z=d%2?.18:-.18;
    let nearest=null,best=Infinity;
    for(const tile of tiles){
      if(chosen.has(tile))continue;
      tile.getWorldPosition(tileCenter);
      const dx=tileCenter.x-f.x-(c.dz*x+c.dx*z),dz=tileCenter.z-f.z-(-c.dx*x+c.dz*z);
      const dist=dx*dx+dz*dz;
      if(dist<best){best=dist;nearest=tile;}
    }
    if(!nearest)break;
    chosen.add(nearest);nearest.getWorldPosition(tileCenter);
    const mat=new THREE.ShaderMaterial({uniforms:{ink:{value:new THREE.Color(D.style.spark[d])},light:{value:0}},
      vertexShader:'varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'uniform vec3 ink; uniform float light; varying vec2 coord; void main(){vec2 edge=abs(coord-.5)*2.;float trim=smoothstep(.79,.90,max(edge.x,edge.y));gl_FragColor=vec4(mix(ink,vec3(1.,.96,.88),trim*.68),light*(.82+.18*trim));}',
      transparent:true,depthWrite:false});
    const mesh=new THREE.Mesh(tileGeo,mat);mesh.rotation.x=-Math.PI/2;
    mesh.position.set(tileCenter.x-f.x,tileCenter.y+.021,tileCenter.z-f.z);
    mesh.visible=false;group.add(mesh);stage.tiles[i]={mesh,at:-100,perfect:false};
  }
  if(!stage.tiles.length)tileGeo.dispose();
  const ringGeo=new THREE.RingGeometry(.90,1,38);
  for(let i=0;i<6;i++){
    const mat=new THREE.MeshBasicMaterial({color:D.style.perfect,transparent:true,depthWrite:false,opacity:0});
    const mesh=new THREE.Mesh(ringGeo,mat);mesh.rotation.x=-Math.PI/2;
    mesh.position.y=.053+i*.0008;mesh.visible=false;group.add(mesh);
    stage.rings.push({mesh,at:-100,side:0});
  }
  const sparkTex=new THREE.CanvasTexture(D.laneFx.gold);
  const sparkGeo=new THREE.BufferGeometry(),sparkPos=new Float32Array(stage.rings.length*12*3);
  sparkGeo.setAttribute('position',new THREE.BufferAttribute(sparkPos,3).setUsage(THREE.DynamicDrawUsage));
  const sparks=new THREE.Points(sparkGeo,new THREE.PointsMaterial({map:sparkTex,size:.17,color:'#fff5da',
    transparent:true,alphaTest:.13,depthWrite:false}));
  sparks.frustumCulled=false;sparks.visible=false;group.add(sparks);
  stage.sparks=sparks;stage.sparkPos=sparkPos;stage.sparkTex=sparkTex;
  const confetti=new THREE.InstancedMesh(new THREE.PlaneGeometry(.108,.164),
    new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide}),40);
  confetti.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const colors=D.style.lights.map(color=>new THREE.Color(color));
  const scatter=new Float32Array(confetti.count*2);
  for(let i=0;i<confetti.count;i++){
    const a=i*2.399963,r=.32+(i*.173)%1.72;
    scatter[i*2]=Math.sin(a)*r;scatter[i*2+1]=Math.cos(a)*r*.76;
    confetti.setColorAt(i,colors[i%2]);
  }
  confetti.visible=false;confetti.frustumCulled=false;group.add(confetti);
  stage.confetti=confetti;stage.scatter=scatter;
}
function dnStageOff(){
  const D=DANCE,fx=D.stageFx;if(!fx)return;
  dnStageNeutral(fx);scene.remove(fx.group);
  const geometries=new Set();
  for(const item of fx.group.children){geometries.add(item.geometry);item.material.dispose();}
  for(const geometry of geometries)geometry.dispose();
  fx.confetti.dispose();fx.sparkTex.dispose();D.stageFx=null;
}
function dnRestoreTint(state){
  if(!state)return;
  for(const {mesh,original} of state.meshes)mesh.material=original;
  for(const [,mat] of state.materials)mat.dispose();
}
function dnStageNeutral(fx){
  fx.light.visible=false;
  for(let side=0;side<2;side++){dnRestoreTint(fx.actorTints[side]);fx.actorTints[side]=null;}
}
function dnPressureLights(fx,t,calm){
  const D=DANCE,p=D.push,other=(dnSolo()?D.bot:MP.peers.get(D.partner))?.av;
  const leader=p>=0?0:1,strength=Math.abs(p);
  const light=fx.light,c=D.cam;
  light.visible=strength>.014;
  if(light.visible){
    const stance=dnDancerSide(leader);
    light.position.set(c.dz*stance,.075,-c.dx*stance);
    light.material.uniforms.strength.value=strength*.68;
  }
  for(let side=0;side<2;side++){
    const actor=side?other:D.me;
    const age=t-fx.comboAt[side],glow=calm||age<0||age>=1.66?0:1-dnEase(age/1.66);
    let state=fx.actorTints[side];
    if(state&&state.actor!==actor){dnRestoreTint(state);state=fx.actorTints[side]=null;}
    if(!actor)continue;
    if(!state){
      const disco=D.spots?.userData.funky?.disco;
      if(!light.visible&&!glow&&!disco)continue;
      const meshes=[],materials=new Map();
      actor.root.traverse(mesh=>{
        const original=mesh.material;
        if(!mesh.isMesh||!original?.color||original.side===THREE.BackSide)return;
        if(!materials.has(original)){
          const mat=disco?dnDiscoMaterial(original,disco):original.clone();
          if(!disco)mat.onBeforeCompile=original.onBeforeCompile;
          materials.set(original,mat);
        }
        meshes.push({mesh,original});mesh.material=materials.get(original);
      });
      state=fx.actorTints[side]={actor,meshes,materials:[...materials]};
    }
    const shade=(side===leader?1+.14*strength:1-.24*strength)+glow*.24;
    const ink=fx.comboInk[fx.comboTier[side]];
    for(let i=0;i<state.materials.length;i++){
      const pair=state.materials[i],base=pair[0],mat=pair[1];
      mat.color.copy(base.color).multiplyScalar(shade);
      if(mat.emissive)mat.emissive.copy(base.emissive).lerp(ink,glow*.21);
    }
  }
}
function dnStageHit(side,d,t,perfect,combo){
  const D=DANCE,fx=D.stageFx;if(!fx)return;
  const tile=fx.tiles[side*4+d];if(tile){tile.at=t;tile.perfect=perfect;}
  if(perfect){
    const disco=D.spots?.userData.funky?.disco;
    if(disco)disco.strike=t;
    const ring=fx.rings[fx.slot];ring.at=t;ring.side=side;
    ring.mesh.material.color.set(D.style.spark[d]);fx.slot=(fx.slot+1)%fx.rings.length;
    for(let i=0;i<4;i++){
      const neighbour=fx.tiles[side*4+i];
      if(neighbour){neighbour.at=t+(i===d?0:.029+i*.016);neighbour.perfect=true;}
    }
  }
  const tier=DN_MILESTONES.indexOf(combo);
  if(tier>=0){
    fx.tier=tier;fx.celebrate=fx.sweepAt=fx.comboAt[side]=t;fx.comboTier[side]=tier;
  }
  if(combo>=10&&(combo%10===0||combo===25)&&t-fx.sweepAt>.42)fx.sweepAt=t;
}
function dnStageTick(t){
  const D=DANCE,fx=D.stageFx;if(!fx)return;
  const calm=dnCalm();
  dnPressureLights(fx,t,calm);
  for(const tile of fx.tiles){
    const a=(t-tile.at)/(tile.perfect?.74:.29);
    tile.mesh.visible=a>=0&&a<1;
    if(tile.mesh.visible)tile.mesh.material.uniforms.light.value=(1-a)*(tile.perfect?1:.61);
  }
  const positions=fx.sparkPos;
  let offset=0;
  for(const ring of fx.rings){
    const a=(t-ring.at)/.74;
    ring.mesh.visible=!calm&&a>=0&&a<1;
    if(!ring.mesh.visible)continue;
    const c=D.cam,stance=dnDancerSide(ring.side),cx=c.dz*stance,cz=-c.dx*stance;
    ring.mesh.position.x=cx;ring.mesh.position.z=cz;
    ring.mesh.scale.setScalar(.31+Math.sqrt(a)*2.43);ring.mesh.material.opacity=(1-a)*.96;
    if(a>.77)continue;
    for(let i=0;i<12;i++){
      const theta=i*2.399963+ring.at*.69,reach=(.38+.95*a)*(.64+(i%3)*.23);
      positions[offset++]=cx+Math.cos(theta)*reach;
      positions[offset++]=.44+(i%4)*.28+a*.72;
      positions[offset++]=cz+Math.sin(theta)*reach;
    }
  }
  const sparks=fx.sparks;
  sparks.visible=offset>0;
  if(offset){
    sparks.geometry.setDrawRange(0,offset/3);sparks.geometry.attributes.position.needsUpdate=true;
  }
  const win=t-fx.celebrate;
  const tint=win>=0&&win<1.65?fx.tier:-1;
  if(tint!==fx.tint){
    fx.tint=tint;
    const lit=D.spots.userData.funky,theme=DN_COMBO_EFFECTS[tint];
    for(let i=0;i<2;i++){
      const ink=theme?(i?theme.alt:theme.ink):D.style.lights[i];
      lit.spotM[i].color.set(ink);lit.tileM[i].color.set(ink).offsetHSL(0,.25,.02);lit.tileM[i].userData.base=lit.tileM[i].color.clone();
    }
  }
  dnConfettiTick(fx,calm?-1:t-fx.sweepAt,1.62);
}
function dnConfettiTick(fx,age,length){
  const confetti=fx.confetti;confetti.visible=age>=0&&age<length;
  if(!confetti.visible)return;
  const part=age/length,o=fx.scratch;
  confetti.material.opacity=Math.min(1,age*12)*(1-part*.87);
  for(let i=0;i<confetti.count;i++){
    const drift=Math.sin(i*1.73+age*3.8)*age*.31;
    o.position.set(fx.scatter[i*2]+drift,fx.ceiling-.15-(i%7)*.065-age*(1.13+(i%4)*.26),fx.scatter[i*2+1]+drift*.65);
    o.rotation.set(i*.47+age*4.8,age*4+i,age*3+i*.91);
    o.updateMatrix();confetti.setMatrixAt(i,o.matrix);
  }
  confetti.instanceMatrix.needsUpdate=true;
}
function dnHudPop(d,pts,perfect){DANCE.popTxt=(perfect?'✨ Perfect +':'+')+pts;DANCE.popT=performance.now()+420;}
/* #dancetest uses the player's actual home and look from this device. Missing
   dance furniture is supplied in memory, and a bot uses the same avatar path. */
function dnTestBoot(){
  SAVEOFF=true;
  const fresh=freshState(),local=readLocal();
  S=Object.assign(fresh,local||{});
  S.home=Object.assign(freshState().home,S.home);
  S.home.items=S.home.items.slice();
  const items=S.home.items;
  let floor=items.find(it=>it.t==='discofloor');
  if(!floor){
    const spots=[[0,-2.85],[2.5,-2],[-2.5,-2],[0,2.25],[2.5,2.25],[-2.5,2.25]];
    const [x,z]=spots.find(([x,z])=>!items.some(it=>!it.f&&FURN[it.t]&&
      Math.abs(it.x-x)<1.2+FURN[it.t].w/2&&Math.abs(it.z-z)<1.2+FURN[it.t].d/2))||spots[0];
    floor={u:'dancetest-floor',t:'discofloor',x,z,r:0,f:0};
    items.push(floor);
  }
  if(!items.some(it=>it.t==='discoball')){
    const dx=-floor.x,dz=-floor.z,len=Math.hypot(dx,dz);
    const ry=len<1?0:Math.atan2(dx,dz);
    items.push({u:'dancetest-ball',t:'discoball',x:clamp(floor.x-Math.sin(ry)*1.15,-5.3,5.3),
      z:clamp(floor.z-Math.cos(ry)*1.15,-4.3,4.3),r:ry,f:floor.f|0,on:1});
  }
  applyHouse();rebuildHome();setLoc('home');
  $('title').hidden=true;$('touch').hidden=true;
  PLAYING=true;
  const f=dnFloor();if(f)dnSongScreen('solo',null);   /* 🎵 3 Dec: the test page starts at the song screen too */
}
function dnTestRound(f,pick){   /* 🎵 3 Dec: also practice in the game (pick = song + level from the song screen) */
  if(DN_TEST){P.x=f.x;P.z=f.z;P.yaw=Math.PI;}
  audioInit();
  const r=dnRoundId({v:COZY_BUILD,dp:!!DN_PITCH},!!DN_PITCH,pick||dnPickOf()),bot={peer:'dancetest-bot',nm:'Dance Buddy',av:null,v:COZY_BUILD,
    dn:{r,st:'go',sc:0,mv:-1,ld:0,k:0}};
  bot.av=makePerson(lookToPerson({hair:'#704d2d',top:'#7fdcb5',style:'short',eyes:'happy',bottom:'#37a4fc'}));
  bakePerson(bot.av);scene.add(bot.av.root);
  if(!DN_TEST){scene.remove(bot.av.root);const pet=CUR.id==='bloom'?bbDancePet():DN_PICK.pet&&dnPets().find(p=>p.d.id===DN_PICK.pet);bot.pet=pet||null;bot.nm=pet?pet.d.name:'';bot.perfect=!!pet;bot.alone=!pet;}   /* 🐾 the partner is your pet (seen) or nobody */
  DANCE.bot=bot;
  const s=realMs()+4000;
  DANCE.mine={r,w:bot.peer,st:'go',s,sc:0,mv:-1,ld:1,k:0};if(bot.pet&&!bot.pet.baby)DANCE.mine.pp=[bot.pet.d.kind||bot.pet.d.type,bot.pet.d.col];   /* 🐾 (5 Dec) friends watching see which pet dances with you */
  dnBegin(s,bot,1);
  bot.next=0;bot.dn.s=s;bot.events=bot.alone?[]:bot.perfect?DANCE.pat.map((n,i)=>({i,d:n.d,t:n.t,grade:0})):dnBotPlan(r,DANCE.pat);
  document.body.classList.toggle('dnPractice',dnPractice());
}
function dnTestTick(dt){
  hpLights(dt);dnTick(dt);
  floorVis();dnCam(dt);
  const bot=DANCE.bot;
  if(bot&&(DANCE.on||DANCE.res)){
    animPerson(bot.av,dt,false,1);dnPeer(bot,dt);
  }
}
function dnBotPlan(r,chart){
  const random=DanceChart.seeded(DanceChart.seedFor(r+'-bot'));
  const hits=chart.map((_,i)=>i<Math.round(chart.length*.8)),events=[];
  for(let i=hits.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1)),hit=hits[i];hits[i]=hits[j];hits[j]=hit;
  }
  for(const [i,n] of chart.entries()){
    if(hits[i]){
      const roll=random(),error=roll<.68?.025:roll<.89?.146:.23;
      events.push({i,d:n.d,t:n.t+error,grade:dnRating(error)});
    }else{
      const wrong=(n.d+1+(i%3))%4,at=n.t-.04;
      if(i%3!==2&&!chart.some(q=>q.d===wrong&&Math.abs(q.t-at)<=DN_WIN)){
        events.push({i:-1,d:wrong,t:at,grade:DN_WHAT});
      }
      events.push({i,d:n.d,t:n.t+DN_WIN,grade:DN_DUDE});
    }
  }
  return events.sort((a,b)=>a.t-b.t);
}
function dnBotTick(bot,t){
  const D=DANCE,dn=bot.dn;
  while(bot.next<bot.events.length&&bot.events[bot.next].t<=t){
    const e=bot.events[bot.next++],note=D.pat[e.i];
    if(note)D.otherNotes[e.i]=e.grade<=DN_OK?1:2;
    if(e.grade>DN_OK){dnRate(1,e.grade,e.d,t);continue;}
    dnRate(1,e.grade,e.d,t,0,e.t-note.t);if(bot.pet){D.petHop=performance.now();D.petSpin=(e.i%2?.7:-.7);}   /* 🐾 your pet hops on every beat it hits */
    dn.sc+=DN_RATINGS[e.grade].points;
    dn.k++;
    if(note.len>0){const hp=Math.round(note.len*DN_HOLD_POINTS);dn.sc+=hp;dn.hb=(dn.hb||0)+hp;}   /* the test buddy always holds to the end */
    dnRememberMove(dn,note,e.i,D.tallies[1].combo,e.t,D.profile,D.pat);
  }
}
/* the Dance! spot on the floor of your house and of a house you visit (its place follows the floor) */
DANCE.tg={x:0,z:0,r:2.0,icon:'🕺',label:'Dance!',pri:()=>true,when:()=>dnCan(),act:dnAsk,dnc:1};
/* ===== 🌲 the Tree Park, IN TOWN (24 Nov 2026, the owner: "the monkey trees challenge needs to be in the same world as the real game ... a parkour challenge like we do in Roblox").
   No teleport any more: through the wooden gate in the woods behind the Toy Store (x 74, z -38) a dirt trail leads east into a fenced clearing in the forest (x 92-144, z -60 to -31;
   the town's walkable area reaches out there and only there: walls keep the rest of the east edge at x 80 as before). Three obby paths start side by side at the clearing's west end:
   🟢 Easy, 🟡 Medium, 🔴 Hard. Real jumps (the game's own jump, P.vy/P.jy, the ⬆️ button or Space) from stump to deck to log, a rope bridge, a moving deck, the Hard path's tree tower.
   Checkpoint flags light up when you land on them; touch the ground during a run and you are back on your last checkpoint at once. The timer starts when you leave the start pad and
   stops when you land on the finish; your best time per path is saved (S.tp.best, a new field: old saves simply have none yet). Coins the first time, hardEvent and qEvent at every finish
   as before. A zip line at each finish takes you down to the meadow. The gaps come from the measured jump (run speed, sport level 1, not hungry: 4.26 m on the level; easy at most 60 %,
   medium 80 %, hard 92 % of the most you can jump at that height step; tools/obby/design.py). TP = the park's state; tpTick (every frame after updatePlayer) is the platforms' floor
   physics: where you stand is your floor (P.cy), their sides are solid, walking off one is a fall. Friends see you up there (your floor height P.cy goes with your place: presence cy, main 24 Nov). The old separate place (LOC.treepark,
   run 4) stays as an empty place: a game saved inside it starts at the gate in town ===== */
const TP_Z=-1000,TP={g:null,pl:[],zips:[],signs:[],flags:[],mv:[],run:null,on:null,last:null,pf:0,zone:0,hand:null,mark:null,done:null,el:null,gk:''};
const TP_PATHS={easy:{n:'Easy path',e:'🟢',c:'#5fd4b0',coins:20},medium:{n:'Medium path',e:'🟡',c:'#ffd45c',coins:30},hard:{n:'Hard path',e:'🔴',c:'#ff6b6b',coins:40}};
function tp(){const d=S.tp||(S.tp={done:{},falls:0});if(!d.done)d.done={};if(!d.best||typeof d.best!=='object')d.best={};return d;}
/* the course (from tools/obby/design.py): [kind, x, z, width (x), depth (z), top height, flags, moving]. Kinds: p start pad, s stump (round), d deck, l log, m moving deck.
   Flags: c checkpoint flag, f finish, b a rope bridge from the platform before, t on the Hard path's tree tower. Moving: [axis, how far each way, seconds for a full swing] */
const TP_COURSE={easy:[['p',94,-38.2,2.4,2.4,0.35],
  ['s',97.1,-37.6,1.4,1.4,0.65],['s',99.8,-38.5,1.4,1.4,0.9],['d',103.0,-38.2,2.2,2.2,1.1,'c'],['d',107.4,-38.2,2.2,2.2,1.1,'b'],['l',111.2,-38.7,2.8,0.9,1.35],
  ['s',114.6,-38.1,1.4,1.4,1.6],['d',117.8,-37.1,2.2,2.2,1.85,'c'],['s',121.0,-36.7,1.4,1.4,2.1],['d',124.4,-36.9,2.4,2.4,2.4,'f']],
 medium:[['p',94,-45.4,2.4,2.4,0.35],
  ['s',97.85,-44.6,1.3,1.3,0.7],['s',101.35,-46.1,1.3,1.3,1.05],['d',105.3,-45.4,2.0,2.0,1.4,'c'],['l',110.0,-45.4,3.0,0.7,1.7],['s',114.5,-44.5,1.2,1.2,2.0],
  ['m',117.8,-45.1,1.8,1.8,2.0,'',['x',1.2,6]],['d',121.5,-45.0,2.0,2.0,2.3,'c'],['s',125.6,-45.3,1.2,1.2,2.65],['d',129.8,-43.9,2.4,2.4,3.0,'f']],
 hard:[['p',94,-53.6,2.4,2.4,0.35],
  ['s',98.5,-52.7,1.0,1.0,0.75],['s',102.5,-54.1,1.0,1.0,1.1],['d',106.7,-53.5,1.6,1.6,1.55,'c'],['l',112.0,-53.5,2.6,0.5,1.85],['s',117.05,-52.6,0.9,0.9,2.05],
  ['m',121.2,-53.5,1.4,1.4,2.35,'',['z',1.4,5]],['d',125.3,-53.3,1.6,1.6,2.65,'c'],['s',128.2,-54.3,1.1,1.1,3.05,'t'],['s',130.62,-57.63,1.1,1.1,3.45,'t'],
  ['d',134.53,-56.36,1.1,1.1,3.85,'t'],['s',134.53,-52.24,1.1,1.1,4.25,'ct'],['s',130.62,-50.97,1.1,1.1,4.65,'t'],['d',129.95,-54.3,2.0,2.0,5.1,'ft']]};
const TP_LAND={easy:[139.5,-36.6,.9,.85],medium:[139.5,-44.6,.9,.85],hard:[121.6,-49.3,-.45,.65]},TP_TOWER=[131.7,-54.3];   /* each finish's zip line: where it lands (a low pad), where it starts (from the finish deck's middle); the tower's trunk */
const TP_MATS={};function tpCrown(c){return TP_MATS[c]||(TP_MATS[c]=toon({color:c,emissive:new THREE.Color(c),emissiveIntensity:.28}));}   /* 🌳 the park's crowns keep their colour on the shady side too (run 4, stage 3) */
function tpTallTree(g,x,z,hh,c,k=1){cyl(g,.42*k,.52*k,hh,'#8f6244',x,0,z,{seg:8,ol:.03});const m=tpCrown(c);sph(g,2.1*k,c,x,hh+.7*k,z,{ws:9,hs:6,mat:m});sph(g,1.5*k,c,x+1.4*k,hh+.1*k,z+.3*k,{ws:8,hs:5,mat:m});sph(g,1.4*k,c,x-1.3*k,hh+.2*k,z-.5*k,{ws:8,hs:5,mat:m});}
function tpIn(x,z){return(x>79.6&&x<=92&&z>-42&&z<-31)||(x>92&&x<144&&z>-60&&z<-31);}   /* in the park (the trail from the gate, then the clearing) */
function tpInside(p,x,z){return p.r?Math.hypot(x-p.x,z-p.z)<=p.r:Math.abs(x-p.x)<=p.w/2&&Math.abs(z-p.z)<=p.d/2;}
function tpNext(p){return p&&p.i>=0?TP.pl.find(q=>q.k===p.k&&q.i===p.i+1)||null:null;}
const tpTime=t=>{const n=Math.round(t*10);return Math.floor(n/600)+':'+((n%600)/10).toFixed(1).padStart(4,'0');};
/* a rope bridge between two decks in a row along x (the plank strip is a platform you walk on) */
function tpBridge(st,a,b){const h=a.h,x0=a.x+a.w/2,x1=b.x-b.w/2,gap=x1-x0,mx=(x0+x1)/2,z=a.z;box(st,gap,.1,.9,'#c99a66',mx,h-.1,z,{ol:.02});
  for(let k=0;k<Math.floor(gap/.5);k++)box(st,.03,.012,.8,'#8f6244',x0+(k+.5)*.5,h,z,{ol:false});
  for(const sd of[-1,1]){for(const u of[.15,gap/2,gap-.15])cyl(st,.05,.05,.95,'#8f6244',x0+u,h,z+sd*.46,{seg:6,ol:.01});box(st,gap,.07,.07,'#e8d7b0',mx,h+.9,z+sd*.46,{ol:.01});box(st,gap,.05,.05,'#e8d7b0',mx,h+.45,z+sd*.46,{ol:false});}
  TP.pl.push({k:a.k,i:-2,t:'w',x:mx,z,w:gap,d:.9,h,r:0,th:.1,posts:[]});}
function tpZipLine(L,st,f,k){const [lx,lz,sx,sz]=TP_LAND[k],lh=.6,ax=f.x+sx,az=f.z+sz,ul=Math.hypot(lx-ax,lz-az),bx=lx-(lx-ax)/ul*.9,bz=lz-(lz-az)/ul*.9;
  for(const [x,z,h] of[[ax,az,f.h],[bx,bz,lh]])cyl(st,.07,.08,2.3,'#8f6244',x,h,z,{seg:7,ol:.012});
  const A=new THREE.Vector3(ax,f.h+2.3,az),B=new THREE.Vector3(bx,lh+2.3,bz),D=B.clone().sub(A),cab=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,D.length(),5),mat('#5a5f8c'));
  cab.position.copy(A).add(B).multiplyScalar(.5);cab.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),D.clone().normalize());st.add(cab);
  /* the landing pad on the meadow */
  cyl(st,1.1,1.15,lh,'#c99a66',lx,0,lz,{seg:18,ol:.02});cyl(st,1.13,1.13,.08,TP_PATHS[k].c,lx,lh-.12,lz,{seg:18,ol:false});
  const pad={k,i:-1,t:'z',x:lx,z:lz,w:2.2,d:2.2,h:lh,r:1.1,th:lh,posts:[]};TP.pl.push(pad);
  const len=D.length(),ux=(bx-ax)/Math.hypot(bx-ax,bz-az),uz=(bz-az)/Math.hypot(bx-ax,bz-az);
  const Z={ax,az,ay:f.h+2.3,bx,bz,by:lh+2.3,T:len/5.5,to:pad,from:f};TP.zips.push(Z);
  inter(L,{x:ax-ux*.9,z:az-uz*.9,r:1.5,icon:'🪢',label:'Ride the zip line!',pri:()=>true,when:()=>TP.on===f&&!P.ride,act:()=>tpZipGo(Z)});}
function buildTreePark(){
  makeLoc('treepark','out',0,TP_Z,[-4,-4,4,4]);   /* the old place (run 4), now empty: an old save made in it starts at the gate in town (tpTick) */
  const L=LOC.city,st=new THREE.Group();L.g.add(st);TP.g=st;const r=seeded(31),TC=()=>TREE_COLS[(r()*TREE_COLS.length)|0];
  /* the walkable area reaches into the park, and only there: walls keep the rest of the town's east edge at x 80 */
  L.bounds.x2=Math.max(L.bounds.x2,144);col(L,80,-200,92,-42);col(L,92,-200,200,-60);col(L,80,-31,200,200);
  /* the forest's own trees in the park get trunks you bump into (they were only scenery out there) */
  for(const [x,z] of [...mapTrees(),...FAR_TREES])if(tpIn(x,z)||tpIn(x+.6,z)||tpIn(x-.6,z)||tpIn(x,z+.6)||tpIn(x,z-.6))colC(L,x,z,.42);
  /* the dirt trail from the gate's path into the park, and the clearing where the three paths start */
  const T=[[79.4,-38],[85.2,-35.2],[92,-35.4]];for(let i=0;i<T.length-1;i++){const [a,b]=[T[i],T[i+1]],len=Math.hypot(b[0]-a[0],b[1]-a[1]);flat(st,2.4,len,'#d9b98a',(a[0]+b[0])/2,.046,(a[1]+b[1])/2,{ry:Math.atan2(b[0]-a[0],b[1]-a[1])});disc(st,1.2,'#d9b98a',b[0],.047,b[1]);}
  flat(st,6.4,21.8,'#d9b98a',95.2,.045,-45.6);
  /* a low log fence round the park (gaps where a forest tree stands in its line) */
  const trees=[...mapTrees(),...FAR_TREES].filter(([x,z])=>x>78&&x<146&&z>-62&&z<-29),clear=(x,z,d)=>!trees.some(([a,b])=>Math.hypot(a-x,b-z)<d);
  for(const [x0,z0,x1,z1] of [[80,-42,92,-42],[92,-42,92,-60],[92,-60,144,-60],[144,-60,144,-31],[144,-31,80.4,-31]]){const len=Math.hypot(x1-x0,z1-z0),n=Math.ceil(len/2.6);let prev=null;
    for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n,ok=clear(x,z,.75);if(ok)cyl(st,.07,.08,1.0,'#8f6244',x,0,z,{seg:5,ol:false});
      if(prev&&ok&&prev[2]&&clear((x+prev[0])/2,(z+prev[1])/2,.7)){const mx=(x+prev[0])/2,mz=(z+prev[1])/2,l=Math.hypot(x-prev[0],z-prev[1]),ry=Math.atan2(z-prev[1],x-prev[0]);for(const y of[.5,.85])box(st,l,.07,.07,'#b98a5e',mx,y,mz,{ry:-ry,ol:false});}
      prev=[x,z,ok];}}
  /* the Hard path's tree tower: one big tree, its decks on beams round the trunk */
  {const [tx,tz]=TP_TOWER;tpTallTree(st,tx,tz,9.8,TC(),1.35);colC(L,tx,tz,.72);}
  const keys=['easy','medium','hard'],all=[];for(const k of keys)TP_COURSE[k].forEach((q,i)=>all.push([k,i,...q]));
  const near=(x,z,me)=>Math.min(...all.filter(a=>!(a[0]===me[0]&&a[1]===me[1])).map(a=>{const dx=Math.max(0,Math.abs(x-a[3])-a[5]/2),dz=Math.max(0,Math.abs(z-a[4])-a[6]/2);return Math.hypot(dx,dz);}));
  for(const k of keys){const PA=TP_PATHS[k],C=TP_COURSE[k];C.forEach((q,i)=>{const [t,x,z,w,d,h,f='',mv]=q,p={k,i,t,x,z,w,d,h,r:t==='s'||t==='p'?w/2:0,cp:f.includes('c'),fin:f.includes('f'),tw:f.includes('t'),dx:0,dz:0,th:.3,posts:[]};TP.pl.push(p);
    const pc=PA.c,prev=TP.pl.find(o=>o.k===k&&o.i===i-1);
    if(f.includes('b')&&prev)tpBridge(st,prev,p);
    if(p.tw){const [tx,tz]=TP_TOWER,dx=x-tx,dz=z-tz,l=Math.hypot(dx,dz);box(st,l,.16,.16,'#8f6244',tx+dx/2,h-.36,tz+dz/2,{ry:-Math.atan2(dz,dx),ol:.012});}   /* the beam from the trunk */
    if(t==='p'){cyl(st,1.2,1.25,h,'#c99a66',x,0,z,{seg:22,ol:.02});cyl(st,1.22,1.22,.08,pc,x,h-.1,z,{seg:22,ol:false});disc(st,.62,pc,x,h+.004,z,{seg:22});
      const sg=signPlane(PA.e+' '+PA.n,k==='medium'?2.75:2.3,.56,pc,'#3d2c5e');const sz=z+(k==='easy'?1.9:1.02);sg.position.set(x-1.62,1.75,sz);sg.rotation.y=-Math.PI*(k==='easy'?.87:.5);L.g.add(sg);TP.signs.push(sg);const pz=sz+(k==='easy'?.10:0);cyl(st,.07,.08,2.0,'#8f6244',x-1.5,0,pz,{seg:7,ol:.012});colC(L,x-1.5,pz,.12);}
    else if(t==='s'){const rr=w/2;if(!p.tw){cyl(st,.13,.16,h-.2,'#8f6244',x,0,z,{seg:7,ol:.015});p.posts.push([x,z,.16]);}
      cyl(st,rr,rr,.22,'#c99a66',x,h-.22,z,{seg:16,ol:.02});cyl(st,rr+.02,rr+.02,.07,pc,x,h-.15,z,{seg:16,ol:false});disc(st,rr*.55,'#b08257',x,h+.004,z,{seg:16});p.th=.22;}
    else if(t==='l'){const ax=w>d,len=Math.max(w,d),rr=Math.min(w,d)/2;cyl(st,rr,rr,len,'#9b6b4a',x,h-rr,z,{rz:ax?Math.PI/2:0,rx:ax?0:Math.PI/2,center:true,seg:10,ol:.02});
      cyl(st,rr+.015,rr+.015,.14,pc,x,h-rr,z,{rz:ax?Math.PI/2:0,rx:ax?0:Math.PI/2,center:true,seg:10,ol:false});
      for(const s of[-1,1]){const px=ax?x+s*(len/2-.35):x,pz=ax?z:z+s*(len/2-.35);cyl(st,.1,.12,h-2*rr+.06,'#8f6244',px,0,pz,{seg:6,ol:false});p.posts.push([px,pz,.12]);}p.th=2*rr;}
    else if(t==='d'||t==='m'){const g=t==='m'?new THREE.Group():st,ox=t==='m'?0:x,oz=t==='m'?0:z;
      box(g,w,.16,d,'#c99a66',ox,h-.16,oz,{ol:.02});for(let n=1;n<5;n++)box(g,w-.1,.016,.06,'#a06e45',ox,h,oz-d/2+n*d/5,{ol:false});box(g,w+.05,.07,d+.05,pc,ox,h-.23,oz,{ol:false});
      if(t==='m'){g.position.set(x,0,z);bake(g,true);g.userData.keep=1;L.g.add(g);p.mv={ax:mv[0],amp:mv[1],per:mv[2],x0:x,z0:z,g};TP.mv.push(p);p.th=.25;
        const a=mv[0]==='x',e=mv[1]+(a?w:d)/2+.15;box(st,a?2*e:.08,.08,a?.08:2*e,'#8f6244',x,h-.55,z,{ol:false});for(const s of[-1,1])cyl(st,.08,.1,h-.5,'#8f6244',a?x+s*e:x,0,a?z:z+s*e,{seg:6,ol:false});}   /* (its track: a beam with a post at each end) */
      else if(!p.tw){/* a tall tree beside it, on the side farthest from every other platform (never in a jump), else four posts */
        const off=Math.max(w,d)/2+.85,cs=[[off,0],[-off,0],[0,off],[0,-off]].filter(([a])=>!p.fin||!a).map(([a,b])=>[a,b,near(x+a,z+b,[k,i])]).sort((u,v)=>v[2]-u[2]),[a,b,dd]=cs[0];
        if(dd>=1.4){const tx=x+a,tz=z+b;tpTallTree(st,tx,tz,h+4.6+(i%3)*.5,TC());colC(L,tx,tz,.56);box(st,Math.max(.16,Math.abs(a)),.16,Math.max(.16,Math.abs(b)),'#8f6244',(x+tx)/2,h-.32,(z+tz)/2,{ol:.012});}
        else for(const [sx,sz] of[[-1,-1],[1,-1],[-1,1],[1,1]]){const px=x+sx*(w/2-.15),pz=z+sz*(d/2-.15);cyl(st,.08,.1,h-.16,'#8f6244',px,0,pz,{seg:6,ol:false});p.posts.push([px,pz,.1]);}}}
    if(p.cp){/* 🚩 the checkpoint flag: grey until you land here, then your path's colour */
      const fx=x-w/2+.16,fz=z+d/2-.16,q=k==='hard'&&i===11?.95:0;cyl(st,.035,.04,1.75+q,'#8f6244',fx,h,fz,{seg:6,ol:false});sph(st,.06,'#ffd45c',fx,h+1.78+q,fz,{ws:6,hs:5,ol:false});
      const fg=new THREE.Group();fg.userData.keep=1;L.g.add(fg);const m=cone(fg,.27,.72,null,fx+.37,h+1.42+q,fz,{rz:-Math.PI/2,center:true,seg:3,ol:false,s:[1,1,.14],mat:mat('#dcd6cc')});TP.flags.push({p,m,on:mat(pc),off:m.material});p.flag=TP.flags[TP.flags.length-1];}
    if(p.fin){/* 🔔 the finish: a golden bell under a little red roof, the 🏁 banner behind it, and the zip line down to the meadow */
      const bx=x-.25,bz=z+d/2-.35;cyl(st,.06,.07,1.95,'#8f6244',bx,h,bz,{seg:6,ol:false});cone(st,.42,.3,'#d3262f',bx,h+2.05,bz,{seg:6,ol:.012});sph(st,.17,'#ffd45c',bx,h+1.8,bz,{s:[1,.8,1],ws:12,hs:8,ol:.015});cyl(st,.16,.33,.5,'#ffd45c',bx,h+1.3,bz,{seg:16,ol:.02});cyl(st,.37,.37,.07,'#e0a800',bx,h+1.25,bz,{seg:16,ol:.012});
      const fs=signPlane('🏁 Finish',1.4,.46,pc,'#3d2c5e');fs.position.set(x-w/2+.12,h+2.62,z);fs.rotation.y=-Math.PI/2;L.g.add(fs);TP.signs.push(fs);for(const s of[-.65,.65])cyl(st,.05,.05,2.62,'#8f6244',x-w/2+.1,h,z+s,{seg:5,ol:false});
      tpZipLine(L,st,p,k);}
    if(p.cp)inter(L,{x,z,r:Math.max(w,d)/2+.4,icon:'🪜',label:'Climb down (stop the run)',when:()=>TP.on===p&&!P.ride,act:()=>tpDown(p)});});}
  bake(st,true,0,null,5);
  /* the zip-line handle you hang from (shows during a ride), and the turning star over your next platform */
  const hd=tpHandle();hd.visible=false;hd.userData.keep=1;L.g.add(hd);TP.hand=hd;
  const mk=new THREE.Group();{const m=new THREE.Mesh(starGeo(.42,0,.12),STARM);mk.add(m);hull(mk,starGeo(.42,.042,.12),m,{});}mk.visible=false;mk.userData.keep=1;L.g.add(mk);TP.mark=mk;
  return LOC.treepark;}
/* 🐾 the new Pet Shop's floors (stage 4b; js/02-world.js PSH): you walk up and down the stairs, the floor under you is your height (P.cy); a stair's side,
   the rails round the open middle and the stair holes stop you (you never fall). Pieces on a floor collide only on that floor (CFL) */
function psTick(dt){const L=LOC.pets;if(!L||CUR!==L||!L.psh){PSH.in=0;CFL=0;return;}
  if(!PSH.in){PSH.in=1;PSH.px=P.x;PSH.pz=P.z;}
  if(!PLAYING||CUT||fading||P.sit){PSH.px=P.x;PSH.pz=P.z;CFL=psFl(P.cy||0);return;}
  const c=P.cy||0;let h=psSupport(P.x-L.ox,P.z-L.oz,c);
  if(h===null){const hx=psSupport(P.x-L.ox,PSH.pz-L.oz,c),hz=hx===null?psSupport(PSH.px-L.ox,P.z-L.oz,c):null;if(hx!==null){P.z=PSH.pz;h=hx;}else if(hz!==null){P.x=PSH.px;h=hz;}else{P.x=PSH.px;P.z=PSH.pz;}}   /* (24 Nov: brushing a stair side or a rail slides you along it instead of stopping you dead) */
  if(h!==null)P.cy=Math.abs(h-c)<.01?h:lerp(c,h,Math.min(1,dt*18));
  PSH.px=P.x;PSH.pz=P.z;CFL=psFl(P.cy||0);}
/* ---- the Tree Park's floor physics (in town, 24 Nov 2026) ---- */
function tpMove(){const t=gameMs()/1000;for(const p of TP.mv){const m=p.mv,o=m.amp*Math.sin(t/m.per*TAU),nx=m.ax==='x'?m.x0+o:m.x0,nz=m.ax==='z'?m.z0+o:m.z0;p.dx=nx-p.x;p.dz=nz-p.z;p.x=nx;p.z=nz;m.g.position.set(nx,0,nz);}}   /* the moving decks follow the one clock: friends see them in the same place */
function tpMark(){const mk=TP.mark;if(!mk)return;const R=TP.run,nx=R&&R.go&&CUR&&CUR.id==='city'?tpNext(R.last):null;mk.visible=!!nx;
  if(nx){mk.position.set(nx.x,nx.h+2.3+Math.sin(performance.now()/260)*.14,nx.z);mk.rotation.y=Math.atan2(camera.position.x-nx.x,camera.position.z-nx.z)+Math.sin(performance.now()/500)*.35;}}
function tpTick(dt){const T=TP;
  if(CUR&&CUR.id==='treepark'){if(!fading&&!CUT)exitTo('treepark');return;}   /* the old separate park (a save made inside it): out at the gate in town */
  const city=!!CUR&&CUR.id==='city';if(city&&P.x>60)tpMove();tpMark();
  if(T.hand&&T.hand.visible&&!(P.ride&&P.ride.kind==='zip'))T.hand.visible=false;
  const inz=city&&tpIn(P.x,P.z);T.zone=inz?1:0;
  if(!inz||P.horse||CLIMB){if(T.run)T.run=null;T.on=null;T.pf=(P.cy||0)+P.jy;tpGuide();return;}
  if(P.ride&&P.ride.kind==='zip'){tpZip(dt);tpGuide();return;}
  if(!PLAYING||CUT||fading||P.sit||P.ride){T.pf=(P.cy||0)+P.jy;tpGuide();return;}
  if(T.on&&T.on.mv&&P.jy<=0&&P.vy<=0)[P.x,P.z]=collideXZ(P.x+T.on.dx,P.z+T.on.dz,.3,CUR);   /* a moving deck takes you along */
  const c=P.cy||0,f0=Math.max(T.pf,c+P.jy),grounded=P.jy<=0&&P.vy<=0;let feet=c+P.jy;
  /* solid sides: a platform whose top is above your knees and whose underside is below your head; under a platform, its posts */
  for(const p of T.pl){if(Math.abs(p.x-P.x)>4.5||Math.abs(p.z-P.z)>4.5)continue;
    const bot=p.h-p.th;if(bot>=T.pf+1.6-.001){if(feet+1.6>bot&&tpInside(p,P.x,P.z)){P.jy=Math.max(0,bot-1.6-c);P.vy=Math.min(P.vy,0);feet=c+P.jy;}   /* under it: you bump your head, and its posts are solid */
      for(const [x,z,rr] of p.posts){const q=pushOut(P.x,P.z,.3,{cx:x,cz:z,cr:rr});if(q){P.x=q[0];P.z=q[1];}}}
    else if(p!==T.on&&p.h>feet+.36&&bot<feet+1.6){const q=p.r?pushOut(P.x,P.z,.3,{cx:p.x,cz:p.z,cr:p.r}):pushOut(P.x,P.z,.3,{x1:p.x-p.w/2,x2:p.x+p.w/2,z1:p.z-p.d/2,z2:p.z+p.d/2});if(q){P.x=q[0];P.z=q[1];}}}
  /* the floor under you: the highest platform top you are over that you were above a moment ago (or can step up onto) */
  let best=0,bp=null;for(const p of T.pl){if(Math.abs(p.x-P.x)>3.5||Math.abs(p.z-P.z)>3.5||!tpInside(p,P.x,P.z))continue;const r=p.th/2,u=p.w>p.d?P.z-p.z:P.x-p.x,h=p.t==='l'?p.h-r+Math.sqrt(Math.max(0,r*r-u*u)):p.h;if(h>best&&h<=f0+(grounded?.36:.02)){best=h;bp=p;}}
  if(best>c){if(grounded||feet<=best+.001){const air=P.jy>.05||P.vy<0;P.cy=best;P.jy=0;P.vy=0;if(air){P.dip=.07;SFX.land();}}else{P.jy=feet-best;P.cy=best;}}
  else if(best<c){P.jy=grounded&&bp===T.on?0:feet-best;P.cy=best;}   /* walked off an edge (or the deck moved away): the same height, but a lower floor: down you go */
  const on=P.jy<=0&&P.vy<=0?bp:null;T.on=on;
  const R=T.run;if(R&&!R.go&&on!==R.pad)R.go=true;   /* ⏱ the timer starts when you leave the start pad */
  if(on)tpLand(on);
  if(T.run&&T.run.go&&!on&&(P.cy||0)===0&&P.jy<=0)tpFall();
  if(T.run&&T.run.go&&!UI.open)T.run.t+=dt;
  T.pf=(P.cy||0)+P.jy;tpGuide();}
function tpLand(p){const T=TP;let R=T.run;
  if(p.t==='p'){if(!R||R.k!==p.k||R.go){T.run={k:p.k,t:0,go:false,pad:p,cp:p,last:p,cpn:0,n:T.flags.filter(f=>f.p.k===p.k).length,lit:new Set()};T.done=null;for(const f of T.flags)if(f.p.k===p.k)f.m.material=f.off;if(S.hunger<=0)toast('😋 Too hungry to jump far! Eat something from your 🎒 bag first.',3.2);}else R.t=0;return;}   /* on a start pad: ready (the timer waits at 0:00) */
  if(!R||R.k!==p.k||p.i<0)return;   /* another path's platform, a bridge or a landing pad: nothing */
  if(p.i>R.last.i)R.last=p;
  if(p.cp&&!R.lit.has(p)){R.lit.add(p);R.cp=p;R.cpn=R.lit.size;p.flag.m.material=p.flag.on;SFX.ding();toast('🚩 Checkpoint '+R.cpn+' of '+R.n+'!',1.6);}
  if(p.fin)tpFinish(R);}
function tpPut(p){const n=tpNext(p);P.x=p.x;P.z=p.z;P.cy=p.h;P.jy=0;P.vy=0;P.pitch=-.05;if(n)P.yaw=Math.atan2(-(n.x-p.x),-(n.z-p.z));TP.pf=p.h;TP.on=p;}
function tpFall(){const R=TP.run,p=R.cp,s=tp();if(R.last===R.pad&&p===R.pad){TP.run=null;if(R.t>.12)toast('🍃 Missed the first platform. Try again from the start pad!',2);return;}   /* stepped off the start pad: no run yet */
  s.falls=(s.falls||0)+1;R.last=p;SFX.pop();tpPut(p);toast(p===R.pad?'Whoops! 🍃 Back to the start!':'Whoops! 🍃 Back to checkpoint '+R.cpn+'!',1.8);}   /* a fall: straight back to your last checkpoint (no fade) */
function tpDown(p){if(P.ride)return;SFX.tap();TP.run=null;let at=null;
  for(const [ux,uz] of[[0,1],[0,-1],[-1,0],[1,0]]){const x=p.x+ux*(p.w/2+.7),z=p.z+uz*(p.d/2+.7),q=collideXZ(x,z,.3,CUR);if(Math.hypot(q[0]-x,q[1]-z)<.02&&!TP.pl.some(o=>o.h<2.2&&tpInside(o,x,z))){at=[x,z];break;}}
  if(!at)at=[p.x,p.z+p.d/2+.7];P.x=at[0];P.z=at[1];P.cy=0;P.jy=0;P.vy=0;TP.on=null;TP.pf=0;toast('🪜 Down you go! Jump on a start pad to try again.',2.4);}
function tpFinish(R){const k=R.k,PA=TP_PATHS[k],s=tp(),first=!s.done[k],t=Math.round(R.t*10)/10,old=s.best[k],nb=!(old>0)||t<old;TP.run=null;s.done[k]=1;if(nb)s.best[k]=t;
  TP.done={k,t,nb,old,at:performance.now()};SFX.ding();setTimeout(()=>SFX.yay(),250);addXP('sport',4);
  if(first){S.coins+=PA.coins;popText('+'+PA.coins+' 🪙','coin');}hardEvent('treepark',1);qEvent('treepark');change();
  const all=['easy','medium','hard'].every(q=>s.done[q]);
  toast('🏁 '+PA.n+' in '+tpTime(t)+'!'+(nb&&old>0?' A new best time! 🏆':'')+(first?' +'+PA.coins+' coins.':'')+(all?' All three paths done, you are a tree-top champion! 🏆':' Ride the zip line down! 🪢'),4.5);}
function tpHandle(){const g=new THREE.Group();box(g,.6,.05,.05,'#5a5f8c',0,.5,0,{ol:false});for(const x of[-.22,.22])box(g,.04,.5,.04,'#e8d7b0',x,0,0,{ol:false});box(g,.5,.04,.04,'#8f6244',0,0,0,{ol:false});bake(g,false);return g;}
function tpPeerZip(a,p,on){if(on){if(!p.zh){p.zh=tpHandle();p.b.add(p.zh);p.zh.position.y=1.53;}
    const Z=TP.zips[a.zi];if(Z){const dx=Z.bx-Z.ax,dz=Z.bz-Z.az,u=clamp(((a.x-Z.ax)*dx+(a.z-Z.az)*dz)/(dx*dx+dz*dz),0,1),h=lerp(Z.ay,Z.by,u);p.zh.scale.y=clamp((h-p.root.position.y-p.b.position.y)/p.b.scale.y-1.53,.1,1.3)*2;}
    for(const l of p.arms)l.rotation.set(-3.1,0,0);}if(p.zh)p.zh.visible=on;}
function tpZipGo(Z){if(P.ride||!Z)return;TP.run=null;SFX.pop();P.ride={kind:'zip',Z,t:0};P.jy=0;P.vy=0;if(TP.hand)TP.hand.visible=true;toast('🪢 Hold on tight! Wheee!',1.8);}
function tpZip(dt){const r=P.ride,Z=r.Z;r.t+=dt;const u=Math.min(1,r.t/Z.T),e=u<.15?u*u/.15*.5+u*.5:u;   /* a soft start */
  const x=lerp(Z.ax,Z.bx,e),z=lerp(Z.az,Z.bz,e),y=lerp(Z.ay,Z.by,e)-.35*4*e*(1-e);P.x=x;P.z=z;P.cy=y-2.05;P.jy=0;P.vy=0;P.yaw=Math.atan2(-(Z.bx-Z.ax),-(Z.bz-Z.az));P.moving=false;
  if(TP.hand){TP.hand.position.set(x,y-.58,z);TP.hand.rotation.y=P.yaw;}
  if(u>=1){P.ride=null;if(TP.hand)TP.hand.visible=false;const d=Z.to;P.x=Z.bx;P.z=Z.bz;P.cy=d.h;TP.on=d;P.dip=.07;SFX.land();TP.pf=d.h;qEvent('zip');}   /* (hunt r43 B01) you land where the cable ends, on the pad: no 0.9 m jump to its centre */
  TP.pf=(P.cy||0)+P.jy;}
/* the box at the top of the screen (like the riding lesson's): your path, the timer, checkpoints and your best time */
function tpGuide(){const T=TP;if(!T.el){const d=document.createElement('div');d.id='obGuide';d.hidden=true;d.innerHTML='<div class="lgl"></div><div class="lgd"></div>';document.body.appendChild(d);T.el=d;}
  const R=T.run,D=T.done&&performance.now()-T.done.at<6000?T.done:null,show=PLAYING&&!UI.open&&!CUT&&CUR&&CUR.id==='city'&&(R||D)&&S;let a='',b='',now=false;
  if(show){const best=k=>{const v=S.tp&&S.tp.best&&S.tp.best[k];return v>0?'Best '+tpTime(v):'No best time yet';};
    if(R){const PA=TP_PATHS[R.k];if(!R.go){a=PA.e+' '+PA.n+': ready!';b='Jump off the pad to start the timer · '+best(R.k);}else{a=PA.e+' '+PA.n+' · ⏱ '+tpTime(R.t);b='🚩 Checkpoint '+R.cpn+' of '+R.n+' · '+best(R.k);}}
    else{const PA=TP_PATHS[D.k];a='🏁 '+PA.n+': '+tpTime(D.t);b=D.nb&&D.old>0?'🏆 A new best time!':D.nb?'🏆 Your first best time!':best(D.k);now=true;}}
  const key=show?a+'|'+b+'|'+now:'';if(key===T.gk)return;T.gk=key;const was=T.el.hidden;T.el.hidden=!show;if(!show)return;T.el.querySelector('.lgl').textContent=a;T.el.querySelector('.lgd').textContent=b;T.el.classList.toggle('now',now);if(was)notePlace();}   /* (hunt 2, B02) an open message moves off the guide */
/* ===== 📸 run 4, job 15 (item 9): the Photographer job. Rosie offers it like the others. A booking arrives as a text message (a family, a wedding, a birthday, pets with their owners) with the
   place; the map shows the way. At the spot: pick the background (2 or 3 per spot: one button cycles them, the group walks over), tap a person (or walk up and use the action button) for pose
   buttons, then frame, zoom and snap. Pay by how good the photo is (stars 1 to 5, pay 15/35/60/90/120 like the hairstylist): everyone inside the dashed frame and nobody cut off, faces towards
   the camera, everyone posed, the people filling the frame well, the background the client asked for. The client's thank-you message shows the photo. 4 bookings a game day. Touch and
   keyboard (Space snaps, + and - zoom, N = next background, E or a tap on a person = poses). The state object is PHO (PHO.on while a shoot is on; the update guard of job 2 knows it) ===== */
const PT_MAX=4,PT_PAY=[0,30,35,60,90,120],PT_IN=[.88,.84];   /* PT_IN: inside these screen limits (the dashed viewfinder) counts as "in the picture" */
const PT_SPOTS={
  park:{n:'Cozy Park',at:[-22,11.6],bgs:[{id:'fountain',n:'the fountain',g:[-22,15.0],face:Math.PI},{id:'flowers',n:'the flower beds',g:[-28.6,13.6],face:Math.PI*.7},{id:'stage',n:'the Pet Show stage',g:[-33.6,19.4],face:Math.PI*.5}]},
  pond:{n:'Duck Pond',at:[34.6,-31.4],bgs:[{id:'pond',n:'the duck pond',g:[36.2,-33.3],face:0},{id:'bench',n:'the bench',g:[32.6,-37.9],face:Math.PI}]},
  school:{n:'Cozy Town School',at:[-25,-53.2],bgs:[{id:'school',n:'the school door',g:[-25,-56.6],face:0},{id:'flag',n:'the school sign',g:[-22.2,-55.2],face:-.25,at:[-21.6,3.3,-57.5]}]},
  corner:{n:'Flower Corner',at:[-17,-3.6],bgs:[{id:'gate',n:'the garden gate',g:[-17,-6.1],face:0},{id:'hedge',n:'the hedge',g:[-19.8,-6.0],face:.2}]}};   /* (run 4, stage 3: the hedge spot moved 1.8 m east: the pavement tree stood right between the family and the photographer) */
const PT_KINDS={family:{n:'family photo',i:'👨‍👩‍👧',who:3,l:'our family photo'},wedding:{n:'wedding photo',i:'💒',who:2,grown:1,l:'our wedding photo'},birthday:{n:'birthday photo',i:'🎂',who:3,hats:1,l:"my birthday photo with my friends"},pets:{n:'photo with our pets',i:'🐾',who:2,pet:1,l:'a photo with our pet'}};
const PT_POSES=[['smile','😊','Smile'],['wave','👋','Wave'],['peace','✌️','Peace sign'],['jump','🦘','Jump'],['hug','🤗','Hug'],['sit','🧘','Sit']];
const PHO={group:[],on:0,zoom:1,bg:null,inters:0,t:0,last:null,flash:null};
function pt(){const d=S.pt||(S.pt={});if(d.day!==S.day){d.day=S.day;d.done=0;d.wait=rand(4,9);}return d;}
function ptNew(){const d=pt();if(d.o||d.done>=PT_MAX)return false;const kind=pick(Object.keys(PT_KINDS).filter(k=>k!==d.lk)),spot=pick(Object.keys(PT_SPOTS).filter(k=>k!==d.ls)),K=PT_KINDS[kind],Sp=PT_SPOTS[spot],bg=pick(Sp.bgs);
  const pool=Object.keys(WHO).filter(k=>!K.grown||!/^(Grandma|Grandpa|Mrs?\.|Ms\.)/.test(WHO[k].nm)),names=pool.sort(()=>Math.random()-.5).slice(0,K.who),W=WHO[names[0]];
  d.o={id:uid(),kind,spot,bg:bg.id,who:names,pet:K.pet?pick(['dog','cat','bunny']):null,st:'go'};d.lk=kind;d.ls=spot;
  const oth=names.slice(1).map(k=>WHO[k].nm).concat(d.o.pet?['our '+PET_TYPES[d.o.pet].name]:[]),who=oth.length?oth.join(', ')+' and I':'I';   /* (run 4 finish: the writer is "I": "Leo, Zoe and I") */
  const x=`Hi! It's ${W.nm} 😊 Could you take ${K.l} at ${Sp.n}, with ${bg.n} behind us? ${who[0].toUpperCase()+who.slice(1)} will be waiting there! 📸`;
  addMsg('pc','pc',x,{t2:'📸 New booking: '+W.nm});SFX.ding();try{if(navigator.vibrate)navigator.vibrate([120,80,120]);}catch(e){}
  showNote('📸 New booking!',x,false,'📸','pc');change();jobHud(true);return true;}
function ptSpotOf(o){return o&&PT_SPOTS[o.spot];}
function ptTarget(){const o=S.pt&&S.pt.o,Sp=ptSpotOf(o);return Sp?{x:Sp.at[0],z:Sp.at[1]}:null;}
/* the 📸 spot at every photo place: it shows only when your booking is there and not set up yet */
function ptInters(){if(PHO.inters||!LOC.city)return;PHO.inters=1;for(const k in PT_SPOTS){const Sp=PT_SPOTS[k];inter(LOC.city,{x:Sp.at[0],z:Sp.at[1],r:2.4,icon:'📸',label:'Set up the photo',pri:()=>true,when:()=>!!(S&&S.job==='photo'&&S.pt&&S.pt.o&&S.pt.o.spot===k&&S.pt.o.st==='go'),act:()=>ptSetup()});}}
function ptLookOf(id,K,i){const l=Object.assign({},(WHO[id]&&WHO[id].look)||pick(TOWNFOLK));if(K.hats){l.hat='party';l.hatc=pick(['#ff6b6b','#7cc8ff','#ffd45c','#5fd4b0']);}if(K.grown&&i===0){l.top='#ffffff';l.bottom='#ffffff';}return l;}
/* the people (and the pet) of the booking appear at the first background, in a row, facing where the photo is taken from */
function ptSetup(){const d=pt(),o=d.o;if(!o||o.st!=='go')return;o.st='shoot';PHO.bg=null;PHO.zoom=1;if(!PHO.group.length)ptGroup(o);   /* the clients already waiting there are the ones in the photo */
  PHO.on=1;document.body.classList.add('shoot');$('ptvf').hidden=false;$('note').hidden=true;ptPlace(o.bg);ptAside(true);ptMarks();SFX.pop();toast('📸 Pose everyone, then\u00a0Snap!',3.6);change();jobHud(true);}
/* 📸 the booking's people (and its pet), made once: they wait at the place from the moment the booking comes (24 Nov 2026, the owner: "no people actually waiting for the photo": they were made only when you pressed Set up the photo) */
function ptGroup(o){const K=PT_KINDS[o.kind];PHO.group=[];
  o.who.forEach((id,i)=>{const look=ptLookOf(id,K,i),p=makePerson(look);bakePerson(p);scene.add(p.root);const nm=(WHO[id]&&WHO[id].nm)||'Friend';const tg=label(nm,.3);tg.position.y=1.95*(look.scale||1)+.1;tg.material.depthTest=false;tg.renderOrder=30;p.root.add(tg);   /* (run 4, stage 3: a name tag is drawn over anyone nearer the camera, so it is always readable) */
    const m={p,root:p.root,nm,pose:null,t:Math.random()*6,party:look.hat==='party',kind:'person',lab:tg};PHO.group.push(m);
    m.tg=inter(LOC.city,{x:0,z:0,r:2.4,pri:()=>true,icon:'🧍',label:()=>(m.pose?PT_POSES.find(q=>q[0]===m.pose)[1]+' ':'')+'Pose: '+nm,act:()=>PHO.on?ptPoseCard(PHO.group.indexOf(m)):ptSetup(),obj:p.root,pt:1,when:()=>!!PHO.on});});   /* (waiting: no button by them, the 📸 spot has it; a tap on one sets the photo up) */
  if(o.pet){const pm=makePet(o.pet,PET_TYPES[o.pet].cols[0]);scene.add(pm.root);const m={p:pm,root:pm.root,nm:PET_TYPES[o.pet].name,pose:'sit',t:0,kind:'pet'};PHO.group.push(m);}}
function ptPlace(bg){const B=ptLine(bg);PHO.bg=B.id;ptBar();ptCamGo(B);}
function ptLine(bg){const o=pt().o,Sp=ptSpotOf(o),B=Sp.bgs.find(b=>b.id===bg)||Sp.bgs[0];const n=PHO.group.length,sx=Math.cos(B.face),sz=-Math.sin(B.face);
  PHO.group.forEach((m,i)=>{const k=i-(n-1)/2,x=B.g[0]+sx*k*1.0,z=B.g[1]+sz*k*1.0;   /* (1 m apart: waving arms went into the next head; run 4, stage 3) */m.x=x;m.z=z;m.y=groundY(x,z);m.root.position.set(x,m.y,z);m.root.rotation.y=B.face;m.face=B.face;if(m.tg){m.tg.x=x;m.tg.z=z;}});return B;}
function ptNextBg(){const o=pt().o,Sp=ptSpotOf(o);if(!PHO.on||!Sp)return;const i=Sp.bgs.findIndex(b=>b.id===PHO.bg);ptPlace(Sp.bgs[(i+1)%Sp.bgs.length].id);SFX.tap();}   /* (the bar shows the background's name; run 4, stage 3: a toast with it sat on the family's legs) */
/* the photo bar (bottom right, where the run and jump buttons are: those hide during a shoot) */
function ptBar(){const o=pt().o,Sp=ptSpotOf(o),bar=$('ptbar');if(!PHO.on||!Sp){bar.hidden=true;bar.innerHTML='';return;}const B=Sp.bgs.find(b=>b.id===PHO.bg)||Sp.bgs[0];
  bar.hidden=false;bar.innerHTML=`<div class="prow"><button class="btn white bg" data-a="ptbg" aria-label="Next background">🏞️ <span>${esc(B.n)}</span> ▸</button><button class="btn white sq" data-a="ptposes" aria-label="Poses">🧍<small>Pose</small></button></div>
    <div class="prow"><button class="btn white sq zm" data-a="ptzoom:-" aria-label="Zoom out">−<small>Zoom out</small></button><button class="btn white sq zm" data-a="ptzoom:+" aria-label="Zoom in">+<small>Zoom in</small></button><button class="btn butter snap" data-a="ptsnap">📸 Snap!</button></div>`;}
ACT.ptbg=()=>ptNextBg();
ACT.ptlater=()=>{const o=pt().o;if(!PHO.on||!o)return;if(PHO.res||o.st==='done'){ACT.ptbye();return;}   /* (r74 C01: Escape on the paid result card made the booking wait again: paid twice) */PHO.on=0;o.st='go';document.body.classList.remove('shoot');$('ptvf').hidden=true;ptAside(false);if(UI.open&&document.querySelector('#card [data-a^="ptpose"]'))closePanel();ptLine(o.bg);ptBar();SFX.tap();toast('📸 They wait here. Come back to take the photo!',3);change();jobHud(true);};   /* step out of the viewfinder; the booking waits (hunt 13 C05) */
ACT.ptzoom=w=>{if(!PHO.on)return;PHO.zoom=clamp(w==='+'?PHO.zoom*.82:PHO.zoom/.82,.42,1);SFX.tap();};
function ptPoseCard(i){const m=PHO.group[i];if(!m||m.kind!=='person')return;SFX.tap();toastOff();ptPoseView();   /* (the shoot's hint goes: the card says what to do; run 4, stage 3) */
  const _v=m.root.position.clone();_v.y+=1;_v.project(camera);const right=_v.x<0&&innerWidth>innerHeight;   /* (on a wide screen the card opens on the side away from the person: run 4, stage 3) */
  openPanel(`<div class="hd"><h2>🧍 ${esc(m.nm)}</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div><p class="note">Pick a pose</p><div class="grid">${PT_POSES.map(([k,ic,n])=>`<button class="it${m.pose===k?' on':''}" data-a="ptpose:${i}:${k}"><span class="em">${ic}</span><span>${n}</span></button>`).join('')}</div>`,{bottom:true,cls:'ptpose'+(right?' pright':'')});}
/* 📸 on an upright phone a pose card fills the bottom: the camera steps back to where the whole group fits in the frame above it (run 4, stage 3: next to the person only their chin showed above the card) */
function ptPoseView(){if(innerWidth>=innerHeight)return;const Sp=ptSpotOf(pt().o),B=Sp&&Sp.bgs.find(b=>b.id===PHO.bg);if(B)ptCamGo(B);}
ACT.ptposes=()=>{if(!PHO.on)return;SFX.tap();toastOff();ptPoseView();openPanel(`<div class="hd"><h2>🧍 Poses</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div><p class="note">A pose for everyone</p>${PHO.group.filter(m=>m.kind==='person').map(m=>{const i=PHO.group.indexOf(m);return`<div class="ptrow"><b>${esc(m.nm)}</b><div class="ptp">${PT_POSES.map(([k,ic,n])=>`<button class="btn ${m.pose===k?'mint':'white'} sq" data-a="ptpose:${i}:${k}" aria-label="${n}">${ic}</button>`).join('')}</div></div>`;}).join('')}`,{bottom:true});};
ACT.ptpose=v=>{const [i,k]=v.split(':'),m=PHO.group[+i];if(!m)return;m.pose=k;SFX.pop();ptRefit();const all=PHO.group.every(q=>q.pose);
  if(document.querySelector('#card .ptrow')){ACT.ptposes();if(all)toast('📸 Everyone is posed! Frame them and\u00a0Snap!',3);return;}
  closePanel();toast(PT_POSES.find(q=>q[0]===k)[1]+' '+m.nm+' will '+PT_POSES.find(q=>q[0]===k)[2].toLowerCase()+'!',2);if(all)setTimeout(()=>toast('📸 Everyone is posed! Frame them and\u00a0Snap!',3),900);};
function ptRefit(){ptAnim(0);if(ptFits(ptFrame()))return;const Sp=ptSpotOf(pt().o),B=Sp&&Sp.bgs.find(b=>b.id===PHO.bg);if(B)ptCamGo(B);}   /* 📸 a new pose that no longer fits the frame (hunt round 3 C02: Sit dropped a client under the frame the camera had picked for them standing, 3 stars) steps the camera back the same way as at the start */
/* the poses, every frame while the shoot is on */
function ptAnim(dt){for(const m of PHO.group){m.t+=dt;if(m.kind==='pet'){animPet(m.p,dt,false);continue;}const p=m.p,k=m.pose;animPerson(p,dt,false,.6);p.root.position.y=m.y||0;
    if(k==='wave'){p.arms[1].rotation.z=2.8+Math.sin(m.t*9)*.22;p.arms[1].rotation.x=.6;}   /* (run 4 finish: a little forward, in front of the hair: straight up the arm went through Mia's pigtail) */   /* (run 4 finish: a higher wave; the arm swung out into the next person's hair) */else if(k==='peace'){p.arms[1].rotation.z=2.9;p.arms[1].rotation.x=.6;p.head.rotation.z=.12;}
    else if(k==='jump'){const u=Math.max(0,Math.sin(m.t*5));p.root.position.y=(m.y||0)+u*u*.35;p.arms[0].rotation.z=-1.2*u;p.arms[1].rotation.z=1.2*u;}
    else if(k==='hug'){p.arms[0].rotation.z=-1.1;p.arms[1].rotation.z=1.1;p.arms[0].rotation.x=-.5;p.arms[1].rotation.x=-.5;}
    else if(k==='sit'){sitPose(p);p.root.position.y=(m.y||0)-.45;}else if(k==='smile'){p.head.rotation.z=Math.sin(m.t*1.5)*.08;}}}
/* 📸 the snap: the score, the picture, the pay, the thank-you message with the photo */
function ptFrame(){const el=$('ptvf'),R=el&&!el.hidden?el.getBoundingClientRect():null,W=innerWidth,H=innerHeight;if(!R||!R.width)return{x1:-PT_IN[0],x2:PT_IN[0],y1:-PT_IN[1],y2:PT_IN[1]};return{x1:R.left/W*2-1,x2:R.right/W*2-1,y1:1-R.bottom/H*2,y2:1-R.top/H*2};}   /* the frame as it is drawn on this screen, in the camera's -1..1 space */
const PT_RC=new THREE.Raycaster();
/* the four points of a person (or the pet) the photo must hold: the feet, the head and the raised arms at both sides, along the row (run 4, stage 3: a waving hand at the frame's edge was cut off in the photo and still got five stars) */
function ptPts(m,h){const r=m.root,v=new THREE.Vector3(),sx=Math.cos(m.face||0),sz=-Math.sin(m.face||0),w2=m.kind==='pet'?.25:.45;
  const pts=[[0,0],[0,h],[-w2,h*.8],[w2,h*.8]].map(([k,dy])=>v.set(r.position.x+sx*k,r.position.y+dy,r.position.z+sz*k).project(camera).clone()),hat=m.party&&m.p.head.children.find(o=>o.visible&&o.userData.keep);if(hat){hat.updateWorldMatrix(true,false);pts.push(hat.localToWorld(v.set(0,.96,0)).project(camera));}return pts;}
function ptBgIn(B,F){const at=B&&(B.at||(B.g?[B.g[0]-Math.sin(B.face||0)*2,1,B.g[1]-Math.cos(B.face||0)*2]:null));if(!at)return true;const v=new THREE.Vector3(at[0],at[1],at[2]).project(camera);   /* (run 4 finish: a background with no point of its own: 2 m behind where the group stands, 1 m up; only the school sign had one, so the bench was "in" a photo of a blue wall) */return v.z<1&&v.x>F.x1&&v.x<F.x2&&v.y>F.y1&&v.y<F.y2;}   /* the background's middle is inside the frame */
function ptSolid(o,own){o=o.userData.src||o;for(let q=o;q;q=q.parent){if(q===own)return false;if(q.visible===false||q.userData.aside)return false;}   /* (run 4 finish: nor a grandma, who steps out of a shoot) */return !o.isSprite&&!!o.material&&!o.material.transparent&&o.material.side!==THREE.BackSide;}   /* a thing the camera cannot see through (not a name tag, glass or an outline) */
/* nothing between the camera and anyone's chest or head */
/* 📸 the rays test only the town's triangles near the shoot: a town piece of over 3,000 triangles is cut once per place to the triangles inside the box (r74 A01: every ray went
   through all the town batches' triangles, 109-273 ms per framing). Kept for the next ray while the batch has not moved and the box holds the new one */
const PT_OCC=new WeakMap(),PT_IV=new THREE.Matrix4(),PT_LB=new THREE.Box3();
function ptOcc(b){const out=[];CUR.g.traverse(o=>{if(!(o.isMesh||o.isSprite||o.isLine||o.isPoints))return;const G=o.geometry,A=G&&G.attributes&&G.attributes.position;
    if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||!A||A.isInterleavedBufferAttribute||G.morphAttributes.position||(G.index?G.index.count:A.count)<9000){out.push(o);return;}
    let c=PT_OCC.get(o);if(!c||c.v!==A.version+'/'+(G.index?G.index.version:0)||!c.b.containsBox(b)||!c.m.equals(o.matrixWorld)){PT_LB.copy(b).applyMatrix4(PT_IV.copy(o.matrixWorld).invert());const p=A.array,I=G.index&&G.index.array,n=I?I.length:A.count,k=[],
        lo=PT_LB.min.toArray(),hi=PT_LB.max.toArray(),out3=(a,b2,d,j)=>(p[a+j]<lo[j]&&p[b2+j]<lo[j]&&p[d+j]<lo[j])||(p[a+j]>hi[j]&&p[b2+j]>hi[j]&&p[d+j]>hi[j]);
      for(let t=0;t+2<n;t+=3){const a=(I?I[t]:t)*3,b2=(I?I[t+1]:t+1)*3,d=(I?I[t+2]:t+2)*3;if(out3(a,b2,d,0)||out3(a,b2,d,1)||out3(a,b2,d,2))continue;k.push(p[a],p[a+1],p[a+2],p[b2],p[b2+1],p[b2+2],p[d],p[d+1],p[d+2]);}
      let q=null;if(k.length){const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(k,3));q=new THREE.Mesh(g2,o.material);q.layers.mask=o.layers.mask;q.matrixAutoUpdate=false;q.matrix.copy(o.matrixWorld);q.matrixWorld.copy(o.matrixWorld);q.userData.src=o;}
      if(c&&c.p)c.p.geometry.dispose();c={b:b.clone(),m:o.matrixWorld.clone(),v:A.version+'/'+(G.index?G.index.version:0),p:q};PT_OCC.set(o,c);}
    if(c.p)out.push(c.p);});
  return out;}
function ptRays(occ,roots){return PT_RC.intersectObjects(occ,false).concat(PT_RC.intersectObjects(roots,true));}
function ptView(g,occ){const C=camera.position,objs=g.map(k=>k.root);PT_RC.camera=camera;
  for(const m of g){const h=m.kind==='pet'?.6:1.75*(m.p.b?m.p.b.scale.x:1),r=m.root;
    for(const y of[h*.55,h*.92]){const T=new THREE.Vector3(r.position.x,r.position.y+y,r.position.z),dir=T.clone().sub(C),len=dir.length();dir.normalize();PT_RC.set(C,dir);PT_RC.near=.3;PT_RC.far=Math.max(.4,len-.35);
      if(ptRays(occ,objs).some(x=>ptSolid(x.object,r)))return false;}}
  return true;}
/* everyone inside the frame (a little in from its edges) and big enough */
function ptFits(F){let minx=1,maxx=-1,miny=1,maxy=-1;for(const m of PHO.group){const h=m.kind==='pet'?.6:1.75*(m.p.b?m.p.b.scale.x:1);
    for(const q of ptPts(m,h)){if(!(q.z<1&&q.x>F.x1+.03&&q.x<F.x2-.03&&q.y>F.y1+.03&&q.y<F.y2-.03))return false;minx=Math.min(minx,q.x);maxx=Math.max(maxx,q.x);miny=Math.min(miny,q.y);maxy=Math.max(maxy,q.y);}}
  return maxy-miny>=.45||maxx-minx>=.5;}
/* 📸 at the start and with every new background the camera steps to a clear spot in front of the group, back just far enough that everyone fits in the frame
   on this screen, tilted so the background shows above them (run 4, stage 3: a tree trunk or the gate stood in front of the family, and an upright phone began
   with the row cut off). You can still walk and zoom from there */
function ptCamGo(B){const g=PHO.group;if(!PHO.on||!g.length||!CUR||CUR.id!=='city')return false;const n=g.length,cx=g.reduce((a,m)=>a+m.x,0)/n,cz=g.reduce((a,m)=>a+m.z,0)/n,F=ptFrame(),
    tv=Math.tan(BASEFOV*PHO.zoom*Math.PI/360),aim=Math.atan(tv*(F.y1+.42*(F.y2-F.y1))),keep=[P.x,P.z,P.yaw,P.pitch];camera.fov=BASEFOV*PHO.zoom;camera.updateProjectionMatrix();
  let fb=null,occ=null;for(let d=3.4;d<8.05;d+=.3)for(const da of[0,.2,-.2,.4,-.4]){const a=B.face+da,x=cx+Math.sin(a)*d,z=cz+Math.cos(a)*d,q=collideXZ(x,z,.3,CUR);if(Math.hypot(q[0]-x,q[1]-z)>.05)continue;
    P.x=x;P.z=z;P.yaw=a;P.pitch=clamp(Math.atan2(.95-1.5,d)-aim,-.3,.05);updateCamera(0);camera.updateMatrixWorld();
    if(ptFits(F)&&ptBgIn(B,F)){if(!occ)occ=ptOcc(new THREE.Box3(new THREE.Vector3(cx-10.5,-1e4,cz-10.5),new THREE.Vector3(cx+10.5,1e4,cz+10.5)));if(ptView(g,occ))return true;if(!fb)fb=[P.x,P.z,P.yaw,P.pitch];}}
  if(fb){[P.x,P.z,P.yaw,P.pitch]=fb;updateCamera(0);camera.updateMatrixWorld();return true;}   /* (run 4 finish: no spot with a clear view: the nearest where everyone fits; the camera stayed where you stood and the feet were out of the frame) */
  [P.x,P.z,P.yaw,P.pitch]=keep;updateCamera(0);camera.updateMatrixWorld();return false;}
function ptHid(m,h){const r=m.root,vis=o=>{for(let q=o.userData.src||o;q;q=q.parent)if(q.visible===false)return false;return true;},own=o=>{for(let q=o.userData.src||o;q;q=q.parent)if(q===r)return true;return false;};   /* 🌳 someone the photo cannot see: a tree, a post or another of them between the camera and both their chest and their head (run 4, stage 3: a trunk hid one of the family and the photo still got five stars) */
  const objs=[...PHO.group.filter(k=>k!==m).map(k=>k.root),...[...MP.peers.values()].filter(a=>a.av).map(a=>a.av.root)],C=camera.position,occ=ptOcc(new THREE.Box3(new THREE.Vector3(Math.min(C.x,r.position.x)-1,-1e4,Math.min(C.z,r.position.z)-1),new THREE.Vector3(Math.max(C.x,r.position.x)+1,1e4,Math.max(C.z,r.position.z)+1)));let n=0;PT_RC.camera=camera;   /* (hunt r28 C01: a friend walking in front hid a client and it still got five stars) */
  for(const y of [h*.6,h*.9]){const T=new THREE.Vector3(r.position.x,r.position.y+y,r.position.z),dir=T.clone().sub(C),len=dir.length();dir.normalize();PT_RC.set(C,dir);PT_RC.near=.4;PT_RC.far=Math.max(.5,len-.3);
    if(ptRays(occ,objs).some(x=>!x.object.isSprite&&x.object.material&&!x.object.material.transparent&&x.object.material.side!==THREE.BackSide&&vis(x.object)&&!own(x.object)))n++;}
  return n===2;}
function ptScore(){const o=pt().o,v=new THREE.Vector3(),F=ptFrame();let cut=0,back=0,unposed=0,hid=0,minx=1,maxx=-1,miny=1,maxy=-1;
  for(const m of PHO.group){const r=m.root,h=m.kind==='pet'?.6:1.75*(m.p.b?m.p.b.scale.x:1);
    const pts=ptPts(m,h);
    const inside=pts.every(q=>q.z<1&&q.x>F.x1&&q.x<F.x2&&q.y>F.y1&&q.y<F.y2);if(!inside)cut++;else if(ptHid(m,h))hid++;
    for(const q of pts){minx=Math.min(minx,q.x);maxx=Math.max(maxx,q.x);miny=Math.min(miny,q.y);maxy=Math.max(maxy,q.y);}
    if(m.kind==='person'){const fx=Math.sin(m.face),fz=Math.cos(m.face),dx=camera.position.x-r.position.x,dz=camera.position.z-r.position.z,d=Math.hypot(dx,dz)||1;if((fx*dx+fz*dz)/d<.3)back++;if(!m.pose)unposed++;}}
  const w=Math.max(0,maxx-minx),hh=Math.max(0,maxy-miny),fill=cut?0:(hh>=.45||w>=.5)?1:0;   /* big enough: the people at least 45% of the frame's height (about 5.5 m away) or the row half its width */
  const B=(ptSpotOf(o)||{bgs:[]}).bgs.find(b=>b.id===PHO.bg),bgOk=PHO.bg===o.bg&&ptBgIn(B,F);   /* (run 4, stage 3: the asked background has to be in the photo: the school sign was above the frame and the photo still got five stars) */
  let st=5;if(cut)st--;if(hid)st--;if(back)st--;if(unposed)st--;if(!fill)st--;if(!bgOk)st--;st=Math.max(1,st);
  return {st,cut,hid,back,unposed,fill,bgOk,w:+w.toFixed(2),h:+hh.toFixed(2)};}
function ptFlash(){let f=PHO.flash;if(!f){f=document.createElement('div');f.className='ptflash';document.body.appendChild(f);PHO.flash=f;}f.classList.remove('on');void f.offsetWidth;f.classList.add('on');}
ACT.ptsnap=()=>{if(!PHO.on||CUT||fading)return;const d=pt(),o=d.o;if(!o)return;const sc=ptScore(),pay=PT_PAY[sc.st];
  let pic='',big='';for(const q of PHO.group)if(q.lab)q.lab.visible=false;   /* (hunt round 3 B02: the name badges were in the photo) */try{const a=camera.aspect||1.6,w=a>=1?960:Math.round(960*a),h=clamp(Math.round(w/a),150,1800);const tg=[...MP.peers.values()].map(a=>a.av&&a.av.tag).filter(t=>t&&t.visible);for(const t of tg)t.visible=false;offShot(scene,camera,w,h,0x9fd8ff);for(const t of tg)t.visible=true;   /* (r28 C01: a friend's name badge was in the photo) */const vf=boxOf($('ptvf'));let sx=0,sy=0,sw=w,sh=h;if(vf){sx=clamp(vf.left/innerWidth*w,0,w-8);sy=clamp(vf.top/innerHeight*h,0,h-8);sw=Math.min(w-sx,vf.width/innerWidth*w);sh=Math.min(h-sy,vf.height/innerHeight*h);}
    const cut=(mw,mh,q)=>{const k=Math.min(1,mw/sw,mh/sh),cv=document.createElement('canvas');cv.width=Math.max(8,Math.round(sw*k));cv.height=Math.max(8,Math.round(sh*k));cv.getContext('2d').drawImage(THR.cv,sx,sy,sw,sh,0,0,cv.width,cv.height);return cv.toDataURL('image/jpeg',q);};
    pic=cut(320,400,.7);big=cut(760,900,.86);}catch(e){}   /* (run 4 finish: the card shows a sharp copy, the phone keeps the small one: the photo was 400 px across for the whole screen, then blown up about four times on the card) */   /* the picture is what the dashed frame shows (run 4, stage 3: it was the whole screen) */
  S.ptPics=(S.ptPics||[]).filter(p=>p&&p.id);S.ptPics.push({id:o.id,u:pic});if(pic){PT_DEC=new Image();PT_DEC.src=pic;}   /* (run 4 finish: the phone's copy decoded now, ready when the phone opens: the card shows the sharp one) */
  SFX.pop();ptFlash();uiphWhy('Photos');S.coins+=pay;d.done++;S.ptTotal=(S.ptTotal||0)+1;PHO.last={stars:sc.st,pay,sc};o.st='done';hardEvent('photo',1);qEvent('photo');addXP('friends',3);popText('+'+pay+' 🪙','coin');if(sc.st>=4)setTimeout(()=>SFX.yay(),300);
  const W=WHO[o.who[0]],nm=W?W.nm:'Your client',why=[];if(sc.cut)why.push('someone was cut off');if(sc.hid)why.push('someone was hidden behind something');if(sc.back)why.push('someone was not facing you');if(sc.unposed)why.push('someone had no pose');if(!sc.fill&&!sc.cut)why.push('we are a bit small in the picture');if(!sc.bgOk)why.push('we wanted '+ptSpotOf(o).bgs.find(b=>b.id===o.bg).n+' behind us');
  const line=sc.st===5?pick(['Perfect! We love it! 😍','Wow, what a photo! Thank you! 💕','Just beautiful! Five stars! ✨']):sc.st>=3?'Thank you! Nice photo! 😊'+(why.length?' (Next time: '+why.join(', ')+'.)':''):'Thanks! Hmm… '+why.join(', ')+'. 😅';
  addMsg('pc','pc',line,{t2:'📸 From '+nm,img:o.id});const keep=new Set(msgs().pc.map(m=>m.img));S.ptPics=S.ptPics.filter(p=>keep.has(p.id));
  openPanel(`<div class="who" style="--c:#ffd45c">📸 ${esc(nm)}</div>${pic?`<img class="ptpic" src="${big||pic}" alt="The photo">`:''}<p class="line">${esc(line).replace(/ (\S+)$/,'\u00a0$1')}</p><p class="earn">${starsHalf5(sc.st)}<br>You got <b>${pay} 🪙</b>!</p><div class="row"><button class="btn mint" data-a="ptbye">👋 Bye!</button></div>`,{bottom:true,lock:true,cls:'ptres'});PHO.res=1;
  $('ptvf').hidden=true;$('ptbar').hidden=true;toastOff();for(const q of PHO.group)if(q.lab)q.lab.visible=false;   /* 📸 the photo is taken: the frame, the bar and the background toast go, the result card has the screen (run 4, stage 3) */
  change();jobHud(true);};
ACT.ptbye=()=>{if(document.querySelector('#card [data-a="ptbye"]'))closePanel();ptLeave();ptClear();const d=pt();d.o=null;d.wait=rand(18,40);change();jobHud(true);setTimeout(()=>{if(PLAYING)toast(d.done>=PT_MAX?`🌟 That's ${PT_MAX} photos today! Great job! More bookings tomorrow.`:'📸 Nice work! The next booking will come soon.',3.4);},400);};
function ptInFan(x,z){if(!FAN.on||!CUR||FAN.loc!==CUR.id)return false;const cx=camera.position.x,cz=camera.position.z;for(const f of FRIEND_ACTORS){if(!f.fan||f.loc!==CUR.id)continue;const dx=f.fan[0]-cx,dz=f.fan[1]-cz,L2=dx*dx+dz*dz||1,u=((x-cx)*dx+(z-cz)*dz)/L2;if(u>.08&&u<.92&&Math.hypot(x-(cx+dx*u),z-(cz+dz*u))<.7)return true;}return false;}   /* 👫 between you and a friend standing round you? A passer-by there steps out of view, like out of a photo (run 4 finish: one stood in front of Luna and Theo) */
function ptInShot(x,z){if(!PHO.on||!PHO.group.length)return false;const m=PHO.group[0],cx=camera.position.x,cz=camera.position.z,dx=m.x-cx,dz=m.z-cz,L2=dx*dx+dz*dz||1;const u=clamp(((x-cx)*dx+(z-cz)*dz)/L2,-.4,1.4);return Math.hypot(x-(cx+dx*u),z-(cz+dz*u))<3;}   /* within 3 m of the line from the camera to the family? */
function ptAside(on){for(const w of PET_ACTORS)if(w.loc==='city'||!on)w.g.visible=!on;for(const f of FRIEND_ACTORS)if(f.mode==='follow'||!on)f.g.visible=!on;}   /* 🐾 your pets and the friends who follow you wait out of the picture during a shoot (run 4, stage 3: they photobombed every photo) */
function ptClear(){ptAside(false);for(const m of PHO.group)ptDrop(m);PHO.group=[];PHO.on=0;PHO.res=0;PHO.zoom=1;PHO.bg=null;if(LOC.city)LOC.city.inter=LOC.city.inter.filter(t=>!t.pt);
  document.body.classList.remove('shoot');$('ptvf').hidden=true;ptBar();if(UI.open&&document.querySelector('#card [data-a="ptbye"],#card [data-a^="ptpose"]'))closePanel();}
/* 📸 the photo place you are booked at shows: a cream mat with a pink edge where you stand and a 📸 bobbing above it, while the booking waits (24 Nov 2026, the owner: "an invisible zone":
   the Set up the photo button came up 3.4 m round an empty spot; now it comes up 1.2 m round the mat's edge) */
const PT_MK={},PT_LEAVE=[];
function ptMarks(){const o=S&&S.job==='photo'&&S.pt&&S.pt.o,on=!!(o&&o.st==='go'&&!PHO.on&&LOC.city);
  for(const k in PT_SPOTS){let M=PT_MK[k];const show=on&&o.spot===k;if(!M){if(!show)continue;const Sp=PT_SPOTS[k];M=new THREE.Group();M.position.set(Sp.at[0],groundY(Sp.at[0],Sp.at[1]),Sp.at[1]);
      const d=new THREE.Mesh(new THREE.CircleGeometry(1.0,32),new THREE.MeshBasicMaterial({color:'#fff3c4',transparent:true,opacity:.92,depthWrite:false}));d.rotation.x=-Math.PI/2;d.position.y=.04;M.add(d);
      const r=new THREE.Mesh(new THREE.RingGeometry(1.0,1.16,40),new THREE.MeshBasicMaterial({color:'#ff7aa8',transparent:true,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.y=.045;M.add(r);
      const pin=label('📸',1.0,{bg:null,bw:0,pad:6});pin.position.y=2.9;M.add(pin);M.pin=pin;LOC.city.dyn.add(M);PT_MK[k]=M;}
    M.visible=show;if(show)M.pin.position.y=2.9+Math.sin(performance.now()/300)*.2;}}
/* 📸 while they wait: they stand where the photo will be taken, facing the street; the one who booked waves when you come near */
function ptWaitAnim(dt){const m0=PHO.group[0],near=m0&&Math.hypot(m0.x-P.x,m0.z-P.z)<14;
  for(const m of PHO.group){m.t+=dt;if(m.kind==='pet'){animPet(m.p,dt,false);continue;}const p=m.p;animPerson(p,dt,false,.6);p.root.position.y=m.y||0;
    if(m===m0&&near){p.arms[1].rotation.z=2.8+Math.sin(m.t*9)*.22;p.arms[1].rotation.x=.6;}}}
/* 📸 after Bye they wave, then walk off along the pavement and are gone */
function ptLeave(){for(const m of PHO.group.splice(0)){if(m.lab)m.lab.visible=false;m.lt=0;PT_LEAVE.push(m);}}
function ptDrop(m){scene.remove(m.root);if(m.lab){mpFreeAv(m.lab);m.root.remove(m.lab);m.lab=null;}m.root.traverse(o=>{if(o.geometry&&!o.userData.keep)o.geometry.dispose();});}
function ptLeaveTick(dt){for(let i=PT_LEAVE.length-1;i>=0;i--){const m=PT_LEAVE[i],p=m.p;m.lt+=dt;m.t=(m.t||0)+dt;
  if(!CUR||CUR.id!=='city'||m.lt>7){ptDrop(m);PT_LEAVE.splice(i,1);continue;}
  if(m.lt<1.2){if(m.kind==='pet'){animPet(p,dt,false);continue;}animPerson(p,dt,false,.6);p.root.position.y=m.y||0;p.arms[1].rotation.z=2.8+Math.sin(m.t*9)*.22;p.arms[1].rotation.x=.6;continue;}
  const f=m.face||0,dx=Math.cos(f),dz=-Math.sin(f),q=collideXZ(m.x+dx*1.3*dt,m.z+dz*1.3*dt,.3,LOC.city);m.x=q[0];m.z=q[1];m.y=groundY(m.x,m.z);
  m.root.position.set(m.x,m.y,m.z);m.root.rotation.y=f+Math.PI/2;if(m.kind==='pet')animPet(p,dt,true);else animPerson(p,dt,true,1);}}
function ptTick(dt){const d=pt();ptInters();ptMarks();ptLeaveTick(dt);if(PHO.on&&PHO.res&&!(UI.open&&document.querySelector('#card [data-a="ptbye"]'))){ACT.ptbye();return;}   /* 📸 the result card went another way (the phone or the bag opened over it): the shoot ends as with Bye (run 4 finish: it stayed on, the map and the notepad hidden) */if(S.job!=='photo'){if(PHO.on||PHO.group.length)ptClear();return;}
  if(d.o&&d.o.st==='done'&&!PHO.on){d.o=null;d.wait=rand(18,40);change();jobHud(true);}   /* (hunt 10, C01) a photo already taken and paid (a reload on the result card): the booking ends as with Bye, so new bookings come */
  if(!d.o&&d.done<PT_MAX&&!CUT&&isDaytime()&&CUR&&CUR.id==='city'){d.wait-=dt;if(d.wait<=0)ptNew();}
  if(PHO.on){if(CUR.id!=='city'){ptClear();if(d.o)d.o.st='go';}else{ptAnim(dt);tagsApart(PHO.group.filter(m=>m.lab&&m.lab.visible).map(m=>({tag:m.lab})));}}
  else if(d.o&&d.o.st==='go'&&CUR.id==='city'){if(!PHO.group.length){ptGroup(d.o);ptLine(d.o.bg);}ptWaitAnim(dt);}else if(PHO.group.length)ptClear();   /* 📸 the clients wait at the place (they go when you leave town, and come back with you) */   /* (the family's name tags step apart on screen) */
  if(d.o&&d.o.st==='shoot'&&!PHO.on)d.o.st='go';   /* (a shoot that was cut short, e.g. by a reload: set it up again) */
  if(S.intro&&!S.ptTut&&!TUT&&!DTUT&&!UI.open&&!CUT&&!fading&&PLAYING){PHO.t+=dt;if(PHO.t>.8)ptTutStart();}else PHO.t=0;}
const PT_TUT=[{t:'Photographer 📸',x:'A booking comes as a message.',pic:'f1'},{t:'Go there 🗺️',x:'Follow the dot to the place.',pic:'f2'},{t:'Poses 🧍',x:'Pick a background, tap each person for a pose.',pic:'f3'},{t:'Snap! 📸',x:'Everyone in, nobody cut off.',pic:'f4'}];
function ptTutStart(){if(TUT||!PLAYING)return;if(UI.open)closePanel();TUT={i:0,pt:1,steps:PT_TUT};$('tut').hidden=false;tutShow();}
$('ptbar').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;e.stopPropagation();const [k,...r]=b.dataset.a.split(':');if(ACT[k])ACT[k](r.join(':'));});
$('ptx').addEventListener('click',e=>{e.stopPropagation();ACT.ptlater();});   /* ✖ on the frame's corner: not now (hunt 13 C05) */
let PT_DEC=null;
function ptImg(id){const p=(S&&S.ptPics||[]).find(q=>q.id===id);return p&&p.u?`<img class="mimg" src="${p.u}" alt="The photo">`:'<span class="mimg none">📷</span>';}
/* ===== 🎅💗🐰 run 4, job 11: the other holidays at the Flower Corner (the holiday spot of job 4), New Year and the school party ===== */
const HOL_SPOT=[-19.6,-12.6];   /* the holiday spot inside the Flower Corner: the big tree in December, the heart fountain in February; clear of the stepping stones, the mounds and the bushes */
/* 🎅 Santa stands by the tree and gives coins once per real day: 10 on 1 Dec, a little more each day, 300 on 31 Dec */
function santaSleeve(arm,elbow,wrist,color){
  const A=new THREE.Vector3(),E=new THREE.Vector3(...elbow),W=new THREE.Vector3(...wrist),up=new THREE.Vector3(0,1,0);
  const sleeve=(from,to,r0,r1,ink,outline)=>{
    const dir=to.clone().sub(from),mid=from.clone().lerp(to,.5);
    const m=cyl(arm,r1,r0,dir.length(),ink,mid.x,mid.y,mid.z,{seg:12,center:true,ol:outline});
    m.quaternion.setFromUnitVectors(up,dir.normalize());
    if(outline)arm.children[arm.children.length-1].quaternion.copy(m.quaternion);
  };
  sleeve(A,E,.105,.093,color,.018);sph(arm,.099,color,E.x,E.y,E.z,{ws:10,hs:8,ol:false});
  sleeve(E,W,.092,.068,color,.015);
  sleeve(E.clone().lerp(W,.78),W.clone().lerp(E,-.10),.078,.075,'#fff5ed',.011);
  sph(arm,.073,'#fff5ed',W.x,W.y+.035,W.z+.006,{s:[1,1,.85],ws:12,hs:8,ol:.012});
}
function santaBuild(L,G,XT){
  const red='#d3262f',trim='#fff7ee',belt='#241e2a';
  const p=makePerson({skin:'#ffe0c2',hair:'#ffffff',style:'short',eyes:'happy',mouth:'smile',top:red,bottom:red,shoes:'#2e2347',
    hat:'beanie',hatc:red,scale:1.12,nohat:1,round:true,customBody:true});
  const h=p.head;
  box(h,.34,.17,.1,'#ffffff',0,-.07,.2,{ol:false});box(h,.22,.06,.05,'#ffffff',0,.1,.225,{ol:false});
  box(h,.62,.08,.54,'#ffffff',0,.41,0,{ol:false});box(h,.4,.22,.14,'#ffffff',0,-.13,.22,{ol:false});
  for(const side of[-1,1])sph(h,.05,'#ff8a8a',side*.14,-.02,.25,{ws:6,hs:5,ol:false});

  // Keep the head and feet at their original heights while rounding out the coat.
  sph(p.b,.42,red,0,.81,.045,{s:[1.13,.72,.85],ws:24,hs:16,ol:.023});
  cyl(p.b,1,.87,.059,trim,0,.54,.045,{seg:24,s:[.31,1,.235],ol:.012});
  cyl(p.b,1,.94,.085,belt,0,.698,.045,{seg:28,s:[.50,1,.382],ol:.012});
  box(p.b,.181,.126,.040,'#ffd45c',0,.677,.437,{ol:.013});
  box(p.b,.101,.063,.013,belt,0,.707,.462,{ol:false});
  box(p.b,.065,.016,.018,'#ffdfa0',-.021,.73,.474,{ol:false});
  p.legs[0].position.x=-.158;p.legs[1].position.x=.158;
  p.arms[0].position.set(-.365,1.015,.036);p.arms[1].position.set(.365,1.025,.022);
  santaSleeve(p.arms[0],[-.047,-.173,.192],[.26,-.170,.398],red);
  santaSleeve(p.arms[1],[.223,.116,.032],[.328,.338,.058],red);

  const coin=p.coin=new THREE.Group();coin.position.set(.335,.385,.134);coin.userData.keep=1;p.arms[1].add(coin);
  cyl(coin,.144,.144,.052,'#e3a728',0,0,0,{center:true,rx:Math.PI/2,seg:22,ol:.010});
  for(const side of[-1,1]){
    cyl(coin,.119,.119,.012,'#ffd868',0,0,side*.028,{center:true,rx:Math.PI/2,seg:22,ol:false});
    const stamp=new THREE.Mesh(starGeo(.064,0,.006),mat('#e6a526'));
    stamp.position.z=side*.034;stamp.rotation.y=side<0?Math.PI:0;coin.add(stamp);
  }
  p.root.traverse(m=>{if(m.isMesh&&m.material===OL)m.material=OLP;});
  const joints=[...p.legs,...p.arms,h];
  for(const joint of joints)joint.userData.keep=1;
  bake(p.b,false);for(const joint of joints)bake(joint,false);bake(coin,false);

  const x=XT[0]+2.95,z=XT[1]-.5;
  p.root.position.set(x,0,z);p.root.rotation.y=.06;G.add(p.root);HOL.santa=p;HOL.santaXZ=[L.ox+x,L.oz+z];holPiece('santa',x,z,0);HOL.n++;
  inter(L,{x,z,r:2.2,icon:'🎅',label:'Talk to Santa',act:santaTalk,obj:p.root,hol:1});
}
function santaWave(p,t){
  const shoulder=p.arms[1];
  shoulder.rotation.z=Math.sin(t*5)*.24;
  shoulder.rotation.y=Math.sin(t*5+.62)*.14;
}
function santaCoins(d){return Math.round(10+(d.getDate()-1)*290/30);}
function santaTalk(){const d=realDate(),key=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();SFX.talk();
  if(S.santa===key){toast('🎅 “Ho ho ho! You had your coins today. Come back tomorrow for a few more!”',3.6);return;}
  const n=santaCoins(d);S.santa=key;uiphWhy('Santa');S.coins+=n;SFX.coin();SFX.yay();popText('+'+n+' 🪙','coin');
  toast('🎅 “Ho ho ho! Merry Christmas! Here are '+n+' coins for you 🪙 Come again tomorrow!”',4);qEvent('santa');change();}
/* 💗 February: a heart fountain at the holiday spot, hearts on sticks, pink petals drifting over the corner */
function valentineBuild(L,G,st,glows){const [x,z]=HOL_SPOT,PK='#ff9ec4',RD='#ff4d8d';
  cyl(st,1.15,1.25,.42,'#f6e2ee',x,0,z,{seg:24,ol:.02});disc(st,1.05,'#9fd8f2',x,.43,z,{seg:24});cyl(st,.14,.18,.9,'#f6e2ee',x,.42,z,{seg:10,ol:.015});
  heartShape(st,.62,RD,x,1.6,z,0);for(let i=0;i<6;i++){const a=i/6*TAU;heartShape(st,.16,PK,x+Math.cos(a)*.95,.6,z+Math.sin(a)*.95,-a+Math.PI/2);}   /* little hearts round the rim */
  for(let i=0;i<10;i++){const a=i/10*TAU;sph(st,.05,'#bfe9ff',x+Math.cos(a)*.45,.95+(i%2)*.18,z+Math.sin(a)*.45,{ws:6,hs:5,ol:false});}   /* water drops */
  {const c={cx:L.ox+x,cz:L.oz+z,cr:1.3};L.cols.push(c);HOL.cols.push(c);}holPiece('heart fountain',x,z,0);HOL.n++;glows.push([x,1.5,z,1.6,[1,.45,.7]]);
  for(const [hx,hz] of [[-21,-9.4],[-13,-9.4],[-22.3,-16],[-12.1,-15.8]]){heartShape(st,.22,RD,hx,1.1,hz,0);cyl(st,.03,.03,1.0,'#ffffff',hx,0,hz,{seg:6,ol:.01});holPiece('heart',hx,hz,0);HOL.n++;}   /* hearts on sticks by the mounds and bushes */
  garland(st,-32.2,1.9,8.3,-24.2,8.3,[PK,RD,'#ffffff']);garland(st,-19.8,1.9,8.3,-18.6,8.3,[PK,RD,'#ffffff']);garland(st,-13.8,1.9,8.3,-8.3,8.3,[PK,RD,'#ffffff']);HOL.n+=3;   /* (run 4 finish: in two pieces, either side of the park's bus shelter: it ran along the shelter's back, its string through the roof's rim) */
  HOL.petals=petalCloud();HOL.petals.position.set(-17,0,-16);G.add(HOL.petals);}
/* a heart standing up: two round lobes and a turned square for the point (s = size, ry = which way it faces) */
function heartShape(g,s,c,x,y,z,ry){const q=new THREE.Group();q.position.set(x,y,z);q.rotation.y=ry;g.add(q);const o={ol:.012};
  box(q,s*.72,s*.72,s*.3,c,0,0,0,{rz:Math.PI/4,center:true,...o});for(const k of[-1,1])sph(q,s*.37,c,k*s*.26,s*.26,0,{ws:10,hs:8,...o});}
/* pink petals in one Points mesh, drifting across the corner with the breeze (holAnim moves its clock) */
function petalCloud(){const n=140,H=6,W=13,D=17,pos=new Float32Array(n*3),spd=new Float32Array(n),ph=new Float32Array(n),r=seeded(14);
  for(let i=0;i<n;i++){pos.set([(r()-.5)*W,r()*H,(r()-.5)*D],i*3);spd[i]=.35+r()*.35;ph[i]=r()*6.28;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('spd',new THREE.BufferAttribute(spd,1));g.setAttribute('ph',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({uniforms:{tm:{value:0},H:{value:H},W:{value:W},pr:{value:Math.min(2,window.devicePixelRatio||1)}},
    vertexShader:`uniform float tm,H,W,pr;attribute float spd,ph;varying float vr;void main(){vec3 p=position;p.y=mod(p.y-tm*spd,H);p.x=mod(p.x+W*.5+tm*.9+sin(tm*.7+ph)*.6,W)-W*.5;p.z+=cos(tm*.5+ph)*.4;vr=ph;vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp(55.0/max(1.0,-mv.z),2.0,7.0)*pr;gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying float vr;void main(){vec2 c=gl_PointCoord-.5;if(dot(c,c)>.25)discard;gl_FragColor=vec4(1.0,.62+.2*sin(vr),.8,.85);}`,transparent:true,depthWrite:false,fog:false});m.userData.hol=1;
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.userData.keep=1;return pts;}
/* 🥚 the Easter egg hunt: a bunny at the Flower Corner asks you to find 25 eggs hidden around town; the same spots for everyone that year (dealt by the year), each player finds their own.
   All 25: the Bunny costume and 50 coins, once a year. Hunt eggs are bigger, banded with gold and sit in a little nest, so no decorative egg looks like one */
const EGG_SPOTS=[[-33.5,12.2],[-30.2,17.8],[-24.6,16.4],[-19.2,18.6],[-12.6,22.4],[-11.4,27.2],[-16.2,31.4],[-23.8,33.2],[-30.6,33.6],[-35.6,24.4],[-36.2,17.6],[-27.4,27.2],
  [-21.6,-10.2],[-12.6,-12.4],[-20.8,-20.8],[-13.2,-22.6],[-16.4,-21.2],[31.4,-33.4],[38.6,-33.8],[30.2,-40.4],[39.4,-39.6],[34.8,-42.6],
  [6.2,-6.4],[9.4,6.6],[-6.8,6.4],[-6.6,-6.6],[52.8,-29.4],[52.6,-12.6],[53.4,21.6],[53.2,37.4],[-52.8,-23.6],[-52.6,-11.2],[-52.4,37.6],
  [-27.6,-55.2],[-20.4,-55.4],[-32.6,-55.6],[-24.6,55.4],[-20.2,56.2],[-30.4,56.8],[-90.2,6.6],[-104.4,-6.6],[-118.6,6.4],[-91.4,-6.8],[-105.2,6.8],[-119.4,-6.4]];
function eggYear(){return realDate().getFullYear();}
function eggSpots(y){const r=seeded(y*977+5),a=EGG_SPOTS.map((p,i)=>[i,p]);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,25);}
function eggState(){const y=eggYear();if(!S)return{y,f:[]};if(!S.egg||S.egg.y!==y)S.egg={y,f:[]};return S.egg;}   /* 🥚 the title's town is decorated before any save is read: then no egg is found yet (run 4, stage 3, G4-001) */
function eggFound(i){return eggState().f.indexOf(i)>=0;}
function eggHuntBuild(L,G){const list=eggSpots(eggYear());HOL.eggs=list.map(([i,[x,z]])=>{const q=collideXZ(x,z,.3,L);return{i,x:q[0],z:q[1]};});
  for(const e of HOL.eggs)inter(L,{x:e.x,z:e.z,r:1.6,icon:'🥚',label:()=>'Pick up the egg ('+eggState().f.length+'/25)',when:()=>!eggFound(e.i),act:()=>eggGet(e.i),hol:1});
  eggsRebuild();
  const m=makePet('bunny','#ffffff'),b=m.root;b.scale.setScalar(2.1);const bx=-16.6,bz=-12.7;   /* (a step aside from the blossom tree: its crown sat on the bunny's head like a hat; run 4, stage 3) */b.position.set(bx,supportAt(bx,bz),bz);b.rotation.y=.3;G.add(b);HOL.bunny=b;HOL.bunnyXZ=[L.ox+bx,L.oz+bz];holPiece('easter bunny',bx,bz,b.position.y);HOL.n++;
  const bw=new THREE.Group();bw.position.set(0,.31,.1);bw.rotation.set(0,0,-.2);m.head.add(bw);bowShape(bw,.7,'#ffd45c',{ol:.006});
  inter(L,{x:bx,z:bz,r:2.3,icon:'🐰',label:'Talk to the Easter Bunny',act:bunnyTalk,obj:b,hol:1});}
function eggsRebuild(){const G=HOL.g;if(!G||!HOL.eggs)return;if(HOL.eggG){G.remove(HOL.eggG);HOL.eggG.traverse(o=>{if(o.geometry)o.geometry.dispose();});}
  const g=new THREE.Group();HOL.eggG=g;G.add(g);const PC=['#ffb3c7','#bfe6ff','#fff1b8','#c9f2e3','#e6dbff','#ffd9b8'];let n=0;
  for(const e of HOL.eggs){if(eggFound(e.i))continue;const y=supportAt(e.x,e.z),c=PC[e.i%6];n++;
    for(let k=0;k<8;k++){const a=k/8*TAU;sph(g,.1,k%2?'#e2c27a':'#cfa95e',e.x+Math.cos(a)*.23,y+.05,e.z+Math.sin(a)*.23,{s:[1.35,.55,1],ry:-a,ws:6,hs:4,ol:false});}   /* the nest: straw tufts in a ring (run 4, stage 3: green cones read as spikes) */
    sph(g,.27,c,e.x,y+.33,e.z,{s:[1,1.3,1],ws:10,hs:8,ol:.014});cyl(g,.28,.28,.08,'#ffc93c',e.x,y+.3,e.z,{seg:14,ol:false});cyl(g,.21,.21,.07,'#ffc93c',e.x,y+.54,e.z,{seg:12,ol:false});}   /* (run 4, stage 3: the white shine ball bulged out of the egg) */   /* 🥚 bigger, golden-banded and nested, so a hunt egg never looks like a decoration (run 4, stage 3) */
  bake(g,true);HOL.eggN=n;}
function eggGet(i){const st=eggState();if(st.f.indexOf(i)>=0)return;st.f.push(i);SFX.pop();SFX.coin();const e=HOL.eggs&&HOL.eggs.find(q=>q.i===i);if(e)floatText('🥚 '+st.f.length+'/25',e.x,1.2,e.z,{h:.6});
  toast(st.f.length>=25?'🥚 That was the last egg! All 25! Go and tell the Easter Bunny at the Flower Corner 🐰':'🥚 Egg '+st.f.length+' of 25! '+(25-st.f.length)+' to go 🐰',3.2);eggsRebuild();qEvent('egg');change();}
function bunnyTalk(){const st=eggState(),y=st.y;SFX.talk();
  if(st.f.length<25){toast(st.f.length?'🐰 “'+st.f.length+' of my 25 eggs found! Keep looking all around town. The prize is a secret! 🤫”':'🐰 “Happy Easter! I hid 25 eggs all around town. Find them all and I have a surprise for you! 🤫”',4);return;}
  if(S.eggDone===y){toast('🐰 “You found them all! Enjoy your Bunny costume 🐰 See you next year!”',3.6);return;}
  S.eggDone=y;S.wardrobe=S.wardrobe||{};S.wardrobe.co_bunny=1;S.coins+=50;SFX.yay();SFX.coin();floatText('🐰 +50 🪙',P.x-Math.sin(P.yaw)*1.4,1.8,P.z-Math.cos(P.yaw)*1.4,{h:.6});
  toast('🐰 “All 25! Hooray! Here is the surprise: a Bunny costume 🐰 and 50 coins 🪙 Try it on at the mirror!”',4.6);qEvent('eggsdone');change();}
/* 🎈 the school party on 1 Sep: balloon bunches around the school and in its hall; the teacher gives a little globe once a year */
const SCH={on:false,g:null,gin:null,cols:[],pieces:0};
function balloonBunch(g,x,z,cols){cyl(g,.025,.03,1.3,'#ffffff',x,0,z,{seg:6,ol:.008});
  cols.forEach((c,k)=>{const a=k/cols.length*TAU+.4,bx=x+Math.cos(a)*.26,bz=z+Math.sin(a)*.26,by=1.78+(k%2)*.22;sph(g,.24,c,bx,by,bz,{s:[1,1.18,1],ws:10,hs:8,ol:.012});cone(g,.035,.07,c,bx,by-.36,bz,{seg:4,ol:false});box(g,.012,by-.36,.012,'#8a8aa0',bx,0,bz,{ol:false});});}
function schoolBuild(){const L=LOC.city,g=new THREE.Group(),C=['#ff6b6b','#ffd45c','#7cc8ff','#5fd4b0','#ff9ec4','#b79cff'],c0=L.cols.length;L.g.add(g);SCH.g=g;SCH.pieces=0;
  [[-28.6,-58.9],[-21.4,-58.9],[-38.6,-58.9],[-11.4,-58.9],[-33.6,-56.0],[-16.4,-56.0],[-31.6,-57.4],[-18.4,-57.4]].forEach(([x,z],k)=>{balloonBunch(g,x,z,[0,1,2,3,4].map(j=>C[(j+k)%6]));colC(L,x,z,.3);SCH.pieces++;holPiece('balloons',x,z,0);});
  bake(g,true);SCH.cols=L.cols.slice(c0);
  {const b=signPlane('🎈 School party today! 🎈',4.2,.7,'#ff6b6b','#ffffff');b.position.set(-26.3,3.25,-57.72);   /* (run 4 finish: a little higher, clear of the little roof over the door: its end covered the roof's front) */g.add(b);SCH.pieces++;}   /* 🎈 a banner from the left door balloons to the school's name board, read from the street (run 4, stage 3; run 4 finish: shorter, clear of the board on its posts right of the door) */
  const I=LOC.school;if(I){const gi=new THREE.Group();I.g.add(gi);SCH.gin=gi;[[-5.0,3.6],[5.0,3.6],[-2.45,-3.98],[2.45,-3.98]].forEach(([x,z],k)=>{balloonBunch(gi,x,z,[4,1,2,5].map(j=>C[(j+k)%6]));SCH.pieces++;});   /* (run 4 finish: the back two stood in front of the 🌈 and 🚀 posters; now between the posters, a step nearer the middle door, and the side doors: seen as you come in) */bake(gi,true);}}
function schoolClear(){const L=LOC.city;for(const G of [SCH.g,SCH.gin]){if(!G)continue;if(G.parent)G.parent.remove(G);G.traverse(o=>{if(o.geometry)o.geometry.dispose();});}SCH.g=null;SCH.gin=null;
  for(const c of SCH.cols){const i=L.cols.indexOf(c);if(i>=0)L.cols.splice(i,1);}SCH.cols=[];SCH.pieces=0;}
function schoolGift(){const d=realDate();if(!schoolParty(d))return false;const y=d.getFullYear();if(S.globe===y)return false;
  S.globe=y;S.home.store=S.home.store||[];S.home.store.push({u:uid(),t:'globe',c:null,x:0,z:0,r:0});SFX.yay();
  toast('👩‍🏫 “Happy first day of school! 🎈 Here is a little globe for your desk 🌍 It is waiting at home in 📦 My stuff.”',4.4);qEvent('globe');change();return true;}
/* 🥳 New Year: the party hats swap in and out at midnight (31 Dec, 1 Jan), confetti falls outdoors on those days, fireworks on the nights of 28 to 31 Dec */
function partySet(on){if(PARTY.on===on)return;PARTY.on=on;PARTY.hats=PARTY.hats.filter(h=>h.parent);PARTY.own=PARTY.own.filter(h=>h.parent);for(const h of PARTY.hats)h.visible=on;for(const h of PARTY.own)h.visible=!on;}
function extraCheck(){if(!LOC.city)return;const d=realDate();partySet(nyeParty(d));const sp=schoolParty(d);if(sp!==SCH.on){SCH.on=sp;schoolClear();if(sp)schoolBuild();}
  FW.want=nyeFireworks(d)&&!!S&&(S.time>=19||S.time<5.5);}
const FW={m:null,want:false,t:0,k:0,next:0,n:0,c:new Float32Array(18),t0:new Float32Array(6).fill(-99)};
function fwBuild(){if(FW.m)return;const B=6,N=130,P2=new Float32Array(B*N*3),Dd=new Float32Array(B*N*3),C=new Float32Array(B*N*3),BI=new Float32Array(B*N),r=seeded(99),cols=[[1,.45,.5],[1,.85,.35],[.5,.8,1],[.55,1,.7],[.8,.6,1],[1,.6,.3]];
  for(let b=0;b<B;b++)for(let i=0;i<N;i++){const k=b*N+i,u=r()*2-1,ph=r()*TAU,s=Math.sqrt(1-u*u),sp=5.5+r()*4.5;Dd.set([s*Math.cos(ph)*sp,u*sp,s*Math.sin(ph)*sp],k*3);C.set(cols[(b+(i%7===0?1:0))%6],k*3);BI[k]=b;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P2,3));g.setAttribute('dir',new THREE.BufferAttribute(Dd,3));g.setAttribute('col',new THREE.BufferAttribute(C,3));g.setAttribute('bi',new THREE.BufferAttribute(BI,1));
  const m=new THREE.ShaderMaterial({uniforms:{tm:{value:0},c:{value:FW.c},t0:{value:FW.t0},pr:{value:Math.min(2,window.devicePixelRatio||1)}},
    vertexShader:`uniform float tm,pr;uniform vec3 c[6];uniform float t0[6];attribute vec3 dir,col;attribute float bi;varying vec3 vc;varying float va;
      void main(){int b=int(bi+.5);float age=(tm-t0[b])/2.0;vc=col;if(age<0.0||age>1.0){gl_Position=vec4(2.0,2.0,2.0,1.0);gl_PointSize=0.0;va=0.0;return;}
      vec3 p=c[b]+dir*age*(1.0-.35*age);p.y-=4.0*age*age;va=(1.0-age*age*age*age)*smoothstep(0.0,.16,age);vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp(820.0/max(1.0,-mv.z),4.0,16.0)*pr*(1.0-.45*age);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying vec3 vc;varying float va;void main(){vec2 q=gl_PointCoord-.5;float d=dot(q,q);if(d>.25)discard;gl_FragColor=vec4(vc+.25*(1.0-d*4.0),va);}`,
    transparent:true,depthWrite:false,fog:false});
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.visible=false;scene.add(pts);FW.m=pts;}   /* (run 4 finish: plain blending: sparks lying on each other keep their colour; added up they made a young burst a white blob) */
function fwTick(dt){const on=FW.want&&!!CUR&&CUR.type!=='in';if(!on){if(FW.m)FW.m.visible=false;return;}fwBuild();FW.m.visible=true;FW.t+=dt;FW.m.material.uniforms.tm.value=FW.t;
  if(FW.t>=FW.next){FW.k=(FW.k+1)%6;const a=Math.atan2(-Math.cos(P.yaw),-Math.sin(P.yaw))+rand(-1.05,1.05),d=rand(34,58);FW.c.set([P.x+Math.cos(a)*d,rand(24,36),P.z+Math.sin(a)*d],FW.k*3);FW.t0[FW.k]=FW.t;FW.next=FW.t+rand(.8,1.5);   /* (run 4, stage 3: where you look and more often: most bursts went off behind you) */FW.n++;
    if(cool('fw',.9))tone(rand(70,110),.18,'sine',.035);}}
const CONF={m:null,op:0};
function confBuild(){if(CONF.m)return;const n=560,H=14,W=24,pos=new Float32Array(n*3),spd=new Float32Array(n),ph=new Float32Array(n),col=new Float32Array(n*3),r=seeded(77),cols=[[1,.42,.42],[1,.83,.36],[.49,.78,1],[.37,.83,.69],[.72,.61,1],[1,.62,.77]];
  for(let i=0;i<n;i++){pos.set([(r()-.5)*W,r()*H,(r()-.5)*W],i*3);spd[i]=1.1+r()*1.1;ph[i]=r()*TAU;col.set(cols[i%6],i*3);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('spd',new THREE.BufferAttribute(spd,1));g.setAttribute('ph',new THREE.BufferAttribute(ph,1));g.setAttribute('col',new THREE.BufferAttribute(col,3));
  const m=new THREE.ShaderMaterial({uniforms:{tm:{value:0},op:{value:0},H:{value:H},pr:{value:Math.min(2,window.devicePixelRatio||1)}},
    vertexShader:`uniform float tm,H,pr;attribute float spd,ph;attribute vec3 col;varying vec3 vc;varying float vr;void main(){vec3 p=position;p.y=mod(p.y-tm*spd,H);p.x+=sin(tm*1.3+ph)*.7;p.z+=cos(tm*.9+ph)*.5;vc=col;vr=tm*3.0+ph;vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp(150.0/max(1.0,-mv.z),3.0,13.0)*pr;gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform float op;varying vec3 vc;varying float vr;void main(){vec2 q=gl_PointCoord-.5;float c=cos(vr),s=sin(vr);vec2 r=vec2(q.x*c-q.y*s,q.x*s+q.y*c);if(abs(r.x)>.42||abs(r.y)>.22)discard;gl_FragColor=vec4(vc,op);}`,transparent:true,depthWrite:false,fog:false});
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.visible=false;scene.add(pts);CONF.m=pts;}
function confTick(dt){const on=PARTY.on&&!!CUR&&CUR.type!=='in';if(!on&&!CONF.m)return;confBuild();CONF.op=clamp(CONF.op+(on?dt:-dt)*.8,0,1);const m=CONF.m;m.visible=CONF.op>0;if(!m.visible)return;
  m.position.set(camera.position.x,camera.position.y-7,camera.position.z);const u=m.material.uniforms;u.tm.value+=dt;u.op.value=CONF.op*.9;}
/* 🦇🐦🦋 a flock: many little creatures in ONE mesh, each flying its own slow loop and flapping, all worked out on the graphics chip.
   items: [{geo (a vertex-coloured, non-indexed geometry built with the usual box/sph helpers), x,y,z (the middle of its loop), ra (loop size), sp (speed), ph (phase), ya (up-down), fl (flap speed)}] */
function flockGeo(build){const g=new THREE.Group();build(g);g.updateMatrixWorld(true);const parts=[];g.traverse(o=>{if(!o.isMesh||o.material.side===THREE.BackSide)return;const src=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();src.applyMatrix4(o.matrixWorld);
    const n=src.attributes.position.count,C=new Float32Array(n*3),c=o.material.color||new THREE.Color('#ffffff');for(let i=0;i<n;i++){C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b;}src.setAttribute('color',new THREE.BufferAttribute(C,3));parts.push(src);});
  let n=0;for(const p of parts)n+=p.attributes.position.count;const P=new Float32Array(n*3),C=new Float32Array(n*3);let off=0;for(const p of parts){P.set(p.attributes.position.array,off*3);C.set(p.attributes.color.array,off*3);off+=p.attributes.position.count;p.dispose();}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('color',new THREE.BufferAttribute(C,3));return geo;}
function flockMesh(items,o){o=o||{};let n=0;for(const it of items)n+=it.geo.attributes.position.count;
  const P=new Float32Array(n*3),C=new Float32Array(n*3),K=new Float32Array(n*3),F=new Float32Array(n*4),W=new Float32Array(n),G=new Float32Array(n);let off=0;
  for(const it of items){const g=it.geo,m=g.attributes.position.count,pa=g.attributes.position.array;P.set(pa,off*3);C.set(g.attributes.color.array,off*3);
    for(let i=0;i<m;i++){const j=off+i;K[j*3]=it.x;K[j*3+1]=it.y;K[j*3+2]=it.z;F[j*4]=it.ph;F[j*4+1]=it.sp;F[j*4+2]=it.ra;F[j*4+3]=it.ya;W[j]=it.wing?(Math.abs(pa[i*3])>.1?1:0)*it.wing:0;G[j]=it.fl||0;}off+=m;g.dispose();}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('color',new THREE.BufferAttribute(C,3));geo.setAttribute('ctr',new THREE.BufferAttribute(K,3));geo.setAttribute('fly',new THREE.BufferAttribute(F,4));geo.setAttribute('wing',new THREE.BufferAttribute(W,1));geo.setAttribute('flp',new THREE.BufferAttribute(G,1));
  let mx=0;for(const it of items)mx=Math.max(mx,Math.hypot(it.x,it.z)+it.ra+3);geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,0,0),mx+40);
  const m=new THREE.ShaderMaterial({uniforms:{tm:{value:0},op:{value:1},cp:{value:new THREE.Vector3(0,-999,0)},cr:{value:o.cr||1.3}},transparent:!!o.fade,depthWrite:!o.fade,
    vertexShader:'attribute vec3 ctr;attribute vec4 fly;attribute float wing;attribute float flp;uniform float tm;uniform vec3 cp;uniform float cr;varying vec3 vC;varying float vY;void main(){float th=tm*fly.y+fly.x;vec3 c=ctr+vec3(sin(th)*fly.z,sin(th*1.7+fly.x*2.0)*fly.w,cos(th)*fly.z);vec2 dv=c.xz-cp.xz;float dl=length(dv);if(dl<cr&&dl>0.001)c.xz+=dv/dl*(cr-dl);'+
      'float yaw=atan(cos(th),-sin(th));vec3 p=position;p.y+=wing*sin(tm*flp+fly.x*3.0)*abs(position.x)*0.9;float cs=cos(yaw),sn=sin(yaw);vec3 r=vec3(p.x*cs+p.z*sn,p.y,-p.x*sn+p.z*cs);vC=color;vY=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(c+r,1.0);}',
    fragmentShader:'uniform float op;varying vec3 vC;varying float vY;void main(){gl_FragColor=vec4(vC*(0.82+0.5*clamp(vY,-0.2,0.2)),op);}',vertexColors:true});
  m.userData.hol=1;const mesh=new THREE.Mesh(geo,m);mesh.userData.keep=1;mesh.frustumCulled=false;const cv=new THREE.Vector3();mesh.onBeforeRender=(r,sc,cam)=>{cv.copy(cam.position);mesh.worldToLocal(cv);m.uniforms.cp.value.copy(cv);};   /* 👻 ghosts glide round you 3 m away, butterflies, bats and birds a little nearer: never through the camera (run 4, stage 3) */return mesh;}
/* several quads with a picture (uv kept: bake() would drop it): [x,y,z,w,h,ry] */
function quadsMesh(list,material){const P=[],U=[],I=[],m=new THREE.Matrix4();list.forEach(([x,y,z,w,h,ry],k)=>{const g=new THREE.PlaneGeometry(w,h);m.makeRotationY(ry||0).setPosition(x,y,z);g.applyMatrix4(m);
    const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));U.push(u.getX(i),u.getY(i));}for(const i of g.index.array)I.push(i+k*4);g.dispose();});
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));geo.setIndex(I);geo.computeBoundingSphere();const mesh=new THREE.Mesh(geo,material);mesh.userData.keep=1;return mesh;}
/* 🎏 a garland of little flags on a sagging string between two points */
function garland(g,x1,y1,z1,x2,z2,cols){y1=Math.max(y1,2.4);const len=Math.hypot(x2-x1,z2-z1),n=Math.max(3,Math.round(len/.55)),a=Math.atan2(x2-x1,z2-z1);   /* (run 4, stage 3: at least 2.4 m at its posts, so the flags never hang at your eyes: it sagged to 1.55 m right in front of the camera) */
  for(const [x,z] of[[x1,z1],[x2,z2]])cyl(g,.035,.045,y1+.02,'#5a4634',x,0,z,{seg:6,ol:.01});holPiece('garland',(x1+x2)/2,(z1+z2)/2,0,[[x1,y1,z1],[x2,y1,z2]]);   /* 🪵 it hangs between two posts of its own (run 4, item 13: no garland floats in the air) */
  for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t,z=z1+(z2-z1)*t,y=y1-Math.sin(t*Math.PI)*.35;if(i<n){const t2=(i+1)/n,X=x1+(x2-x1)*t2,Z=z1+(z2-z1)*t2,Y=y1-Math.sin(t2*Math.PI)*.35,hl=Math.hypot(X-x,Z-z),sg=box(g,.03,.03,Math.hypot(hl,Y-y)+.02,'#f4ecff',(x+X)/2,(y+Y)/2,(z+Z)/2,{ol:false,center:true});sg.rotation.order='YXZ';sg.rotation.set(Math.atan2(y-Y,hl),a,0);}   /* (run 4, stage 3: every piece of string runs from point to point, one sagging line, and the flags hang right from it) */
    if(i>0&&i<n)cone(g,.14,.3,cols[i%cols.length],x,y-.17,z,{rx:Math.PI,ry:a,center:true,seg:3,ol:false,s:[1,1,.55]});}}   /* (run 4, stage 3: a flag thick enough not to vanish edge-on) */
/* the doors in town: shops (the same list as the Closed signs), the pizzeria, the school, the fire station */
const HOL_DOORS=[[18,-10.98,0],[32,-10.98,0],[18,10.60,Math.PI],[31.5,10.98,Math.PI],[59.48,-31,-Math.PI/2],[59.48,-14,-Math.PI/2],[59.98,20,-Math.PI/2],[58.98,36,-Math.PI/2],[-59.98,-12.5,Math.PI/2],[59.98,8.6,-Math.PI/2],[-25,-59.0,0],[-59.9,-29.6,Math.PI/2],[-59.98,40.5,Math.PI/2],[64,-57.86,0]];   /* (8 Dec 2026: the Bloom house) */   /* (run 4, stage 3: the Hair Salon too) */   /* (the school's door is on its front wall at z -59: its wreath used to hang 1.1 m in front of it: run 4, item 13) */
function pumpkin(g,x,z,ry,s){s=s||1;const p=new THREE.Group();p.position.set(x,supportAt(x,z),z);p.rotation.y=ry;g.add(p);sph(p,.27*s,'#ff8a2b',0,.226*s,0,{s:[1,.84,1],ws:10,hs:7,ol:.02});holPiece('pumpkin',x,z,p.position.y-.0008*s);   /* (it used to hover 2.3 cm: run 4, item 13) */cyl(p,.035*s,.045*s,.1*s,'#5fae64',0,.46*s,0,{seg:6,ol:.01});
  for(const sd of[-1,1])cone(p,.05*s,.07*s,'#2e2347',sd*.09*s,.3*s,.255*s,{rx:Math.PI/2,center:true,seg:3,ol:false});box(p,.16*s,.045*s,.02*s,'#2e2347',0,.18*s,.26*s,{ol:false});for(const sd of[-1,1])box(p,.03*s,.035*s,.02*s,'#2e2347',sd*.055*s,.21*s,.262*s,{ol:false});HOL.n++;}
function holBuild(h){const L=LOC.city,G=new THREE.Group(),st=new THREE.Group();G.add(st);L.g.add(G);HOL.g=G;const glows=[];
  if(h==='halloween'){
    for(const [x,z,ry] of HOL_DOORS){const fx=Math.sin(ry),fz=Math.cos(ry),px=x+fx*.75+Math.cos(ry)*.85,pz=z+fz*.75-Math.sin(ry)*.85;pumpkin(st,px,pz,ry,1);glows.push([px,.3,pz,.5,[.9,.42,.08]],[px,supportAt(px,pz)+.03,pz,1.5,1.5,[.5,.23,.05]]);}
    for(const lp of L.lane||[]){const ry=lp.ry,px=lp.sx+Math.cos(ry)*.55,pz=lp.sz-Math.sin(ry)*.55;pumpkin(st,px,pz,ry,.8);glows.push([px,.26,pz,.42,[.9,.42,.08]],[px,supportAt(px,pz)+.03,pz,1.3,1.3,[.5,.23,.05]]);}   /* 🏡 by every sign on Friends Lane */
    for(const [x,z] of [[-84.6,-4.45],[-84.6,4.45]]){pumpkin(st,x+.55,z,Math.PI/2,1.1);glows.push([x+.55,.32,z,.55,[.9,.42,.08]],[x+.55,supportAt(x+.55,z)+.03,z,1.6,1.6,[.5,.23,.05]]);}
    const OP=['#ff8a2b','#8a4de0'];garland(st,-32.2,1.9,8.3,-24.2,8.3,OP);   /* (run 4, stage 3: it starts east of the food truck; it used to hang across the truck's front) */garland(st,-19.8,1.9,8.3,-18.6,8.3,OP);garland(st,-13.8,1.9,8.3,-8.3,8.3,OP);garland(st,-84.6,3.7,-4.45,-84.6,4.45,OP);garland(st,-37.8,3.9,19.85,-37.8,24.15,OP);HOL.n+=5;   /* (run 4 finish: in two pieces, either side of the park's bus shelter: it ran along the shelter's back, its string through the roof's rim) */   /* the stage's garland hangs from the post tops: its pendants used to hang over the Pet Show sign (run 4, job 5) */
    for(const [x,z] of [[-30,-8.3],[-24,-8.3]])garland(st,x-2.6,2.0,z,x+2.6,z,OP);
    /* 🕸️ cobwebs in corners: the Pet Show stage, the lane gate, the bus shelter */
    {const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=2.2;for(let i=0;i<6;i++){x.beginPath();x.moveTo(0,0);const a=i/5*Math.PI/2;x.lineTo(Math.cos(a)*96,Math.sin(a)*96);x.stroke();}
      for(let r=16;r<96;r+=16){x.beginPath();for(let i=0;i<=10;i++){const a=i/10*Math.PI/2,k=r*(1-.08*(i%2));x.lineTo(Math.cos(a)*k,Math.sin(a)*k);}x.stroke();}
      const tx=new THREE.CanvasTexture(c),wm=new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,side:THREE.DoubleSide});wm.userData.hol=1;
      const webs=[[-37.72,3.3,19.95,.95,.95,Math.PI/2],[-37.72,3.3,24.05,.95,.95,-Math.PI/2],[-84.3,4.3,-4.3,.9,.9,Math.PI/2],[-84.3,4.3,4.3,.9,.9,-Math.PI/2],[-14.8,1.65,7.05,.7,.7,Math.PI],[-17.6,1.65,7.05,.7,.7,0]];   /* (run 4 finish: the bus shelter's two webs hang in its front corners under the roof: they stood up through the roof, a white zig-zag on it) */G.add(quadsMesh(webs,wm));HOL.n+=6;for(const w of webs)holPiece('cobweb',w[0],w[2],0,[[w[0],w[1],w[2]]]);}
    /* 🦇 bats over the park and the lane gate, 👻 little friendly ghosts floating in the park (one mesh each) */
    const bat=()=>flockGeo(g=>{sph(g,.09,'#2e2347',0,0,0,{s:[1,.8,1.3],ws:7,hs:5,ol:false});for(const s of[-1,1]){box(g,.34,.02,.16,'#3d2c5e',s*.25,0,0,{ol:false});box(g,.12,.02,.1,'#3d2c5e',s*.44,0,-.04,{ol:false});}for(const s of[-1,1])cone(g,.03,.06,'#2e2347',s*.05,.09,.02,{seg:3,ol:false});});
    const bats=[];for(let i=0;i<9;i++){const park=i<6;bats.push({geo:bat(),x:park?-24+(i%3)*5:-80,y:5.5+i*.4,z:park?24+Math.floor(i/3)*3:(i-6)*2-2,ra:3+(i%4),sp:.5+(i%3)*.15,ph:i*1.3,ya:.5,wing:1,fl:14+i});}
    G.add(flockMesh(bats));HOL.n+=bats.length;
    const ghost=c=>flockGeo(g=>{sph(g,.26,c,0,.3,0,{ws:10,hs:8,ol:false});cyl(g,.26,.34,.42,c,0,-.12,0,{seg:10,ol:false});for(let i=0;i<5;i++){const a=i/5*TAU;sph(g,.09,c,Math.cos(a)*.27,-.14,Math.sin(a)*.27,{ws:6,hs:5,ol:false});}
      for(const s of[-1,1])sph(g,.045,'#2e2347',s*.09,.34,.24,{ws:6,hs:5,ol:false});sph(g,.05,'#2e2347',0,.2,.25,{s:[1.2,.6,.5],ws:6,hs:5,ol:false});for(const s of[-1,1])sph(g,.04,'#ffb3c7',s*.17,.25,.22,{ws:6,hs:5,ol:false});});
    /* 👻 little friendly ghosts float all over town (run 4, item 31): over the pavements (the walkers' paths, so never inside a building), the park, Friends Lane and the Flower Corner; one batch */
    const GP=[];for(let i=0;i<WE.length;i+=4){const [a,b]=WE[i],A=WP[a],B=WP[b];GP.push([(A[0]+B[0])/2,(A[1]+B[1])/2,.9]);}
    for(const p of [[-30,16,1.6],[-26,30,1.6],[-14,26,1.6],[-34,36,1.4],[-18.2,18.2,1.6],[-92,-3,1.4],[-104,3,1.4],[-118,-3,1.4],[-132,3,1.4],[-20,-11,1.2],[-14,-14,1.2],[-19,-20,1.2],[-13,-22,1.2]])GP.push(p);
    const gh=GP.map((p,i)=>({geo:ghost(i%2?'#f4f2ff':'#e8f6ff'),x:p[0],y:1.4+(i%4)*.22,z:p[1],ra:p[2],sp:.3+(i%5)*.05,ph:i*2.1,ya:.25,wing:0,fl:0}));
    const gm=flockMesh(gh,{cr:3.2});G.add(gm);HOL.n+=gh.length;HOL.ghosts=GP.map(p=>[p[0],p[1]]);
    spookBuild(L,G,st,glows);}
  else if(h==='xmas'){
    /* 🎄 the big tree at the edge of the park plaza, presents under it, lights, wreaths */
    const XT=HOL_SPOT;const T=buildFurn('xmastree');
    for(const m of T.children)if(m.geometry?.type==='ConeGeometry'&&m.material.userData.plain)snowMark(m,SNOW_CROWN);
    T.scale.setScalar(4.2);T.position.set(XT[0],0,XT[1]);st.add(T);HOL.n++;holPiece('christmas tree',XT[0],XT[1],0);{const c={cx:L.ox+XT[0],cz:L.oz+XT[1],cr:1.7};L.cols.push(c);HOL.cols.push(c);}   /* 🎄 run 4, job 11: the big tree stands at the Flower Corner (the holiday spot) with its presents; Santa beside it */
    santaBuild(L,G,XT);
    {const LM=HOL_BULB_COLS.map(c=>new THREE.MeshBasicMaterial({color:c}));HOL.bulbs=LM;const prof=y=>{let r=0;for(const [cy,cr,ch] of [[.25,.5,.7],[.65,.4,.6],[1.0,.28,.5]]){const b=cy*4.2,t=(cy+ch)*4.2;if(y>=b&&y<=t)r=Math.max(r,cr*4.2*(1-(y-b)/(t-b)));}return r;};   /* the tree's own three cones (the holiday tree furniture, 4.2 times its size) */
    for(let i=0;i<40;i++){const u=i/40,a=u*TAU*3.4,y=1.2+u*4.75,r=prof(y)+.05;   /* (run 4, stage 3: on the branches; a straight spiral hung up to 30 cm off them between the tiers and at the tip) */const m=new THREE.Mesh(new THREE.SphereGeometry(.13,7,6),LM[i%4]);m.position.set(XT[0]+Math.cos(a)*r,y,XT[1]+Math.sin(a)*r);st.add(m);if(i%2===0&&!(y<2.6&&Math.hypot(m.position.x-XT[0]-2.95,m.position.z-XT[1]+.5)<1.3))glows.push([m.position.x+Math.cos(a)*.06,y,m.position.z+Math.sin(a)*.06,.26,new THREE.Color(HOL_BULB_COLS[i%4]).toArray()]);}}   /* (5 Dec, owner: the glows floated off the tree) a small glow on every second bulb, nowhere else */   /* 💡 a string of bright bulbs winding up the tree, seen by day too (run 4, stage 3) */
    for(let i=0;i<10;i++){const a=i/10*TAU+.3,r=1.85+(i%2)*.4,x=XT[0]+Math.cos(a)*r,z=XT[1]+Math.sin(a)*r,s=.44+(i%3)*.1,c=['#ff4d6d','#7cc8ff','#ffd45c','#5fd4b0','#b79cff'][i%5];box(st,s,s,s,c,x,0,z,{ry:a,ol:.012});holPiece('present',x,z,0);box(st,s*1.04,s*1.04,s*.18,'#ffffff',x,-s*.02,z,{ry:a,ol:false});box(st,s*.18,s*1.04,s*1.04,'#ffffff',x,-s*.02,z,{ry:a,ol:false});for(const k of[-1,1])sph(st,s*.13,'#ffffff',x+Math.cos(a)*k*s*.12,s*1.08,z-Math.sin(a)*k*s*.12,{ws:6,hs:5,ol:false});   /* (ribbons over the top and a bow: run 4, stage 3) */HOL.n++;}
    /* (5 Dec) the 24 big loose glows round the tree are gone: they hung off the branches */
    const LC=[[1,.3,.3],[.3,.9,.4],[1,.85,.3],[.4,.6,1]];let k=0;
    for(const [hx,hz,f] of [[13,-58,1],[25,-58,1],[37,-58,1],[13,58,-1],[25,58,-1],[37,58,-1]])for(let x=hx-4;x<=hx+4.01;x+=.65)glows.push([x,3.55,hz+f*.12,.42,LC[k++%4]]);
    /* (5 Dec, owner: 'wtf is with these lamps') no coloured blobs round the street lamps any more */
    for(const H of HOUSES){if(isApt(H.id))continue;const fx=Math.sin(H.ry),fz=Math.cos(H.ry),x=H.x+fx*.14,z=H.z+fz*.14,w=new THREE.Group();w.position.set(x,1.95,z);w.rotation.y=H.ry;st.add(w);holPiece('wreath',x,z,0,[[x,1.95,z]]);
      const t=new THREE.Mesh(new THREE.TorusGeometry(.3,.07,7,18),mat('#2f7a4a'));w.add(t);for(let i=0;i<6;i++){const a=i/6*TAU;sph(w,.035,i%2?'#ff4d4d':'#ffd45c',Math.cos(a)*.3,Math.sin(a)*.3,.04,{ws:6,hs:5,ol:false});}bowShape(w,.9,'#ff3b4d',{ol:false});w.children[w.children.length-1].position.set(0,.33,.03);HOL.n++;}
    for(const [x,z,ry] of HOL_DOORS){const fx=Math.sin(ry),fz=Math.cos(ry),w=new THREE.Group();w.position.set(x+fx*.1,2.0,z+fz*.1);w.rotation.y=ry;st.add(w);holPiece('wreath',x+fx*.1,z+fz*.1,0,[[x+fx*.1,2.0,z+fz*.1]]);const t=new THREE.Mesh(new THREE.TorusGeometry(.26,.06,7,18),mat('#2f7a4a'));w.add(t);sph(w,.07,'#ff3b4d',0,-.26,.03,{ws:8,hs:6,ol:false});HOL.n++;}
    garland(st,-38.0,1.9,8.3,-24.2,8.3,['#ff4d6d','#5fd4b0','#ffd45c']);garland(st,-19.8,1.9,8.3,-18.6,8.3,['#ff4d6d','#5fd4b0','#ffd45c']);garland(st,-13.8,1.9,8.3,-8.3,8.3,['#ff4d6d','#5fd4b0','#ffd45c']);HOL.n+=3;}   /* (run 4 finish: in two pieces, either side of the park's bus shelter: it ran along the shelter's back, its string through the roof's rim) */
  else if(h==='valentine'){valentineBuild(L,G,st,glows);}   /* 💗 run 4, job 11 */
  else if(h==='easter'){
    const PC=['#ffb3c7','#bfe6ff','#fff1b8','#c9f2e3','#e6dbff','#ffd9b8'],r=seeded(17);
    const egg=(x,z,i)=>{const c=PC[i%6],e=new THREE.Group();e.position.set(x,supportAt(x,z),z);e.rotation.y=r()*TAU;st.add(e);holPiece('egg',x,z,e.position.y-.009);sph(e,.13,c,0,.16,0,{s:[1,1.3,1],ws:9,hs:7,ol:.012});cyl(e,.135,.135,.05,PC[(i+2)%6],0,.14,0,{seg:12,ol:false});for(let k=0;k<4;k++){const a=k/4*TAU;sph(e,.025,PC[(i+4)%6],Math.cos(a)*.125,.23,Math.sin(a)*.125,{ws:5,hs:4,ol:false});}HOL.n++;};
    let i=0;for(const [x,z] of [[-35,14],[-33,17.5],[-30.5,11.5],[-13,16.5],[-11,19],[-12.5,29.5],[-10.5,31],[-15,33],[-34,34],[-32,31.5],[-36,27.5],[-19,36.5],[-24,13],[-18,13.5],[-25.5,34],[-28,36.5]])egg(x,z,i++);
    for(const [x,z] of [[-21,-11],[-13,-11],[-15.5,-19],[-20.5,-21.5],[-12,-21],[-22,-15.5],[-18.3,-13.3]])egg(x,z,i++);   /* 🌸 the Flower Corner garden */
    for(const [x,z,ry,c] of [[-26.5,11.8,.6,'#ffffff'],[-17.2,12.2,-.5,'#ffc9dc'],[-33.3,30.8,2.2,'#f8f5f0']]){const m=makePet('bunny',c),b=m.root;b.scale.setScalar(1.7);b.position.set(x,supportAt(x,z),z);b.rotation.y=ry;st.add(b);holPiece('bunny',x,z,b.position.y);const bw=new THREE.Group();bw.position.set(0,.31,.1);bw.rotation.set(0,0,-.2);m.head.add(bw);bowShape(bw,.6,PC[(i++)%6],{ol:.006});HOL.n++;}
    garland(st,-38.0,1.9,8.3,-24.2,8.3,PC);garland(st,-19.8,1.9,8.3,-18.6,8.3,PC);garland(st,-13.8,1.9,8.3,-8.3,8.3,PC);garland(st,-84.6,3.7,-4.45,-84.6,4.45,PC);HOL.n+=4;   /* (run 4 finish: in two pieces, either side of the park's bus shelter: it ran along the shelter's back, its string through the roof's rim) */
    eggHuntBuild(L,G);}   /* 🥚 run 4, job 11: the Easter Bunny and the 25 hunt eggs */
  bake(st,true,64,null,h==='xmas'?4:0);if(glows.length)G.add(glowMesh(glowGeo(glows)));}   /* (64 m chunks: fewer pieces with Halloween on, within the agreed town limit) */
const HOL_BULB_COLS=['#ff4d6d','#ffd45c','#7cc8ff','#5fd4b0'],BULB_PALE=new THREE.Color('#fff8e8');   /* (a bulb that is off goes pale, never dark: dark ones read as holes; run 4, stage 3) */
function holAnim(now){if(!HOL.g)return;const t=(now/1000)%1e4;
  if(HOL.bulbs){const k=Math.floor(t*2.5)%4;HOL.bulbs.forEach((m,i)=>{m.color.set(HOL_BULB_COLS[i]);if((i+k)%4===0)m.color.lerp(BULB_PALE,.62);});}   /* 💡 the tree's bulbs blink in turn, by day too (run 4, stage 3) */HOL.g.traverse(o=>{if(o.material&&o.material.uniforms&&o.material.uniforms.tm)o.material.uniforms.tm.value=t;});
  for(const [o,xz,r0] of [[HOL.santa&&HOL.santa.root,HOL.santaXZ,.06],[HOL.bunny,HOL.bunnyXZ,.3]]){if(!o||!xz||CUR!==LOC.city)continue;const d=Math.hypot(P.x-xz[0],P.z-xz[1]),want=d<7?Math.atan2(P.x-xz[0],P.z-xz[1]):r0;o.rotation.y=angLerp(o.rotation.y,want,.08);}   /* 🎅🐰 they turn to you when you come close (run 4, stage 3) */
  if(HOL.santa)santaWave(HOL.santa,t);}
/* 👻 the Spooky path (run 4, job 3): a winding purple-lit trail through the Flower Corner (the holiday spot, job 4), 21 m long (the park's old path was 13.6 m),
   open after 18:00 in October. 6 scare spots with 5 kinds of soft scares: a ghost, a skeleton, a zombie, a bat swarm and a pumpkin head. When one pops up you stop
   and turn smoothly to face it, the view shakes a little and a soft spooky sound plays (only with sound on). Each spot once per night per player; never in jobs,
   class, scenes, sleep, the bus or the Pet Show (SPOOK.ok) */
const SPOOK_WAY=[[-17.35,-14.6],[-19.6,-15.9],[-16.3,-17.6],[-19.8,-19.4],[-15.6,-20.9],[-18.6,-22.6],[-15.2,-24.2]];   /* run 4, stage 3: the purple trail starts where the garden's white stepping stones end (it used to run beside them: a double row) and winds 21.9 m deeper into the corner */
const SPOOK={spots:[{x:-15.5,z:-11.2,px:-13.3,pz:-11.9,k:'ghost'},{x:-18.8,z:-13.2,px:-21.1,pz:-12.9,k:'skel'},{x:-19.3,z:-16.3,px:-21.5,pz:-16.8,k:'zombie'},{x:-16.5,z:-18.2,px:-14.6,pz:-17.0,k:'bats'},{x:-18.3,z:-21.0,px:-20.5,pz:-21.7,k:'pumpkin'},{x:-15.2,z:-23.3,px:-13.0,pz:-22.6,k:'ghost'}],   /* (run 4, stage 3: 2.3 m off the path, beside it, not in your face) */
  kinds:['ghost','skel','zombie','bats','pumpkin'],m:{},cur:null,t:0,len:0,
  open(){return HOL.cur==='halloween'&&!!S&&(S.time>=18||S.time<6);},
  ok(){return!CUT&&!P.sit&&!P.ride&&!UI.open&&!DECO.on&&!fading&&!CLIMB&&!TUT&&!DTUT&&!CR&&!!CUR&&CUR.id==='city'&&!(typeof dlCarrying==='function'&&dlCarrying())&&!(typeof PSX!=='undefined'&&PSX.on&&Math.hypot(P.x+34,P.z-22)<9);},
  near(){return!!S&&!!CUR&&CUR.id==='city'&&P.x>-23.4&&P.x<-10.6&&P.z>-24.5&&P.z<-7;}};
function spookBuild(L,G,st,glows){glows=glows||[];const r=seeded(41),W=SPOOK_WAY;let len=0;
  for(let i=1;i<W.length;i++){const [ax,az]=W[i-1],[bx,bz]=W[i],d=Math.hypot(bx-ax,bz-az),n=Math.max(2,Math.round(d/.9));len+=d;for(let k=0;k<n;k++){const t=k/n,x=ax+(bx-ax)*t+(r()-.5)*.16,z=az+(bz-az)*t+(r()-.5)*.16;disc(st,.36,k%2?'#8a6cc4':'#7a5ab4',x,.044,z,{seg:12});}}
  SPOOK.len=len;
  for(const [x,z] of [[-14.2,-9.6],[-20.3,-14.6],[-15.0,-15.6],[-19.8,-19.6],[-16.9,-23.6]]){cyl(st,.03,.035,.9,'#3d2c5e',x,0,z,{seg:6,ol:.01});box(st,.2,.05,.2,'#2e2347',x,.86,z,{ol:.012});box(st,.15,.2,.15,null,x,.91,z,{ol:.01,mat:new THREE.MeshBasicMaterial({color:'#ffd36b'})});cone(st,.17,.12,'#2e2347',x,1.11,z,{seg:4,ry:Math.PI/4,ol:.012});glows.push([x,1.0,z,.9,[1,.75,.3]]);holPiece('path lamp',x,z,0);}   /* (run 4, stage 3: the lamp glass is lit on its own, so it reads as a lamp at night) */
  /* the signs by the gate: two posts, a board for each sign, the text in front of the board (no post can cross the words) */
  const sp=new THREE.Group();sp.position.set(-13.2,0,-7.32);st.add(sp);for(const s of[-1,1])box(sp,.1,1.9,.1,'#3d2c5e',s*1.02,0,0,{ol:.015});
  box(sp,2.1,.56,.08,'#2e2347',0,1.36,0,{ol:.02});box(sp,1.7,.32,.08,'#d9c4ff',0,.94,0,{ol:.015});
  const sg=signPlane('👻 Spooky path',1.95,.5,'#2e2347','#d9c4ff');sg.position.set(-13.2,1.64,-7.26);G.add(sg);
  const sg2=signPlane('Open after 18:00 🌙',1.58,.28,'#d9c4ff','#2e2347');sg2.position.set(-13.2,1.1,-7.27);G.add(sg2);holPiece('spooky sign',-13.2,-7.32,0);
  /* the five kinds (each one group, hidden until it pops up): built in the holiday group so they go away with October */
  const M={};
  {const gh=new THREE.Group();G.add(gh);sph(gh,.42,'#f4f2ff',0,1.1,0,{ws:12,hs:9});cyl(gh,.42,.55,.7,'#f4f2ff',0,.4,0,{seg:12});for(let i=0;i<6;i++){const a=i/6*TAU;sph(gh,.14,'#f4f2ff',Math.cos(a)*.44,.38,Math.sin(a)*.44,{ws:7,hs:5,ol:.012});}
    for(const s of[-1,1])sph(gh,.08,'#2e2347',s*.15,1.18,.38,{ws:7,hs:5,ol:false});sph(gh,.1,'#2e2347',0,.95,.4,{s:[1.3,1,.5],ws:7,hs:5,ol:false});for(const s of[-1,1])sph(gh,.065,'#ffb3c7',s*.27,1.0,.33,{ws:6,hs:5,ol:false});bake(gh,false);M.ghost=gh;}
  {const sk=new THREE.Group();G.add(sk);sph(sk,.3,'#fbf7ff',0,1.55,0,{ws:12,hs:9});box(sk,.34,.26,.3,'#fbf7ff',0,1.1,0,{ol:.015});for(let i=0;i<3;i++)box(sk,.42,.05,.3,'#fbf7ff',0,.78+i*.14,0,{ol:.01});box(sk,.1,.6,.1,'#fbf7ff',0,.5,0,{ol:.01});
    for(const s of[-1,1]){box(sk,.08,.7,.08,'#fbf7ff',s*.14,0,0,{ol:.01});box(sk,.08,.62,.08,'#fbf7ff',s*.36,.86,0,{rz:s*.7,ol:.01});sph(sk,.07,'#2e2347',s*.11,1.6,.26,{ws:7,hs:5,ol:false});}box(sk,.22,.05,.05,'#2e2347',0,1.4,.29,{ol:false});bake(sk,false);M.skel=sk;}
  {const z=makePerson({skin:'#9fd49a',hair:'#3d2c5e',style:'short',top:'#6b4fa3',sleeve:'#4e3a7a',bottom:'#4a5a6a',shoes:'#2e2347',eyes:'sleepy',mouth:'small',round:true});for(const a of z.arms)a.rotation.x=-1.35;z.head.rotation.z=.18;bakePerson(z);z.root.userData.keep=1;G.add(z.root);M.zombie=z.root;}
  {const bat=()=>flockGeo(g=>{sph(g,.08,'#2e2347',0,0,0,{s:[1,.8,1.3],ws:7,hs:5,ol:false});for(const s of[-1,1]){box(g,.3,.02,.14,'#3d2c5e',s*.22,0,0,{ol:false});}for(const s of[-1,1])cone(g,.03,.05,'#2e2347',s*.05,.08,.02,{seg:3,ol:false});});
    const bats=[];for(let i=0;i<7;i++)bats.push({geo:bat(),x:0,y:1.2+i*.12,z:0,ra:.6+(i%3)*.25,sp:2.2+(i%2)*.6,ph:i*.9,ya:.3,wing:1,fl:16+i});const bm=flockMesh(bats);G.add(bm);M.bats=bm;}
  {const pk=new THREE.Group();G.add(pk);cone(pk,.46,1.35,'#2e2347',0,0,0,{seg:10,ol:.015});for(const s of[-1,1])box(pk,.1,.1,.4,'#2e2347',s*.3,1.05,.2,{ol:.01});pumpkin(pk,0,0,0,1.25);pk.children[pk.children.length-1].position.y=1.3;HOL.n--;bake(pk,false);M.pumpkin=pk;}
  for(const k in M){M[k].visible=false;M[k].userData.keep=1;}SPOOK.m=M;}
function spookClear(){if(SPOOK.cur){SPOOK.cur.g.visible=false;SPOOK.cur=null;}SPOOK.m={};}
function spookNight(){return S.time>=18?S.day:S.day-1;}   /* a night runs from 18:00 over midnight to the morning */
const SPOOK_SAY={ghost:'BOO! 👻',skel:'Rattle rattle! 💀',zombie:'Braaains… 🧟',bats:'Flap flap! 🦇',pumpkin:'Hee hee! 🎃'};
function spookTick(dt){const c=SPOOK.cur;if(c){c.t+=dt;const g=c.g,k=c.t<.3?c.t/.3:c.t>2.0?Math.max(0,1-(c.t-2.0)/.35):1;g.scale.set(k,k*(1+Math.sin(c.t*22)*.08*(c.t<.9?1:0)),k);if(c.k!=='bats')g.rotation.z=Math.sin(c.t*18)*.14*Math.max(0,1-c.t);g.rotation.y=c.yaw;g.position.y=c.k==='bats'?0:.1+Math.sin(c.t*6)*.06;
    if(c.t<.7)P.yaw=angLerp(P.yaw,c.face,Math.min(1,dt*7));   /* you turn smoothly to face it */
    if(c.t>2.35){g.visible=false;SPOOK.cur=null;}return;}
  if(!SPOOK.m.ghost||!SPOOK.open()||!SPOOK.ok())return;const n=spookNight();if(!S.spook||S.spook.d!==n||!Array.isArray(S.spook.s)||S.spook.s.length<SPOOK.spots.length)S.spook={d:n,s:SPOOK.spots.map(()=>0)};
  SPOOK.spots.forEach((q,i)=>{if(SPOOK.cur||S.spook.s[i])return;if(Math.hypot(P.x-q.x,P.z-q.z)>1.4)return;S.spook.s[i]=1;change();
    const g=SPOOK.m[q.k];if(!g)return;g.position.set(q.px,.1,q.pz);g.visible=true;g.scale.setScalar(.01);const yaw=Math.atan2(P.x-q.px,P.z-q.pz);SPOOK.cur={g,t:0,yaw,k:q.k,face:Math.atan2(-(q.px-P.x),-(q.pz-P.z))};
    P.freeze=1.0;SHAKE.t=.4;floatText(SPOOK_SAY[q.k],q.px,1.4,q.pz,{h:.5,life:1.6});SFX.spook(q.k);P.pitch=clamp(P.pitch*.5,-1.2,1.2);});}

/* ⚡ auto speed: when the game stays slow for a few seconds it draws a bit less: first less sharp, then softer shadows and none under small things, then no shadows, last not so far.
   When it runs well again it steps back up. Only this device: kept in its own key (not in the save, nothing sent online). Graphics 'Fast' in Settings starts lower. */
const AQ_STEPS=[{pr:2,sh:2048},{pr:1.5,sh:2048},{pr:1.25,sh:1024},{pr:1,sh:0},{pr:1,sh:0,far:130}];
const AQ={lv:0,n:0,acc:0,pt:0,good:0,hold:0,lock:20000,tryT:0,farT:0,farL:null,farList:null};
try{AQ.lv=Math.min(AQ_STEPS.length-1,Math.max(0,parseInt(localStorage.getItem('cozytown-q'))||0));}catch(e){}
function aqKey(lv){const q=AQ_STEPS[lv],nice=SET.gfx!=='fast';return [nice?Math.min(devicePixelRatio||1,q.pr):1,nice?q.sh:0,q.far||0].join('|');}
function aqStep(dir){const k=aqKey(AQ.lv);for(let l=AQ.lv+dir;l>=0&&l<AQ_STEPS.length;l+=dir)if(aqKey(l)!==k){AQ.lv=l;if(!DN_TEST)try{localStorage.setItem('cozytown-q',String(l));}catch(e){}applyGfx();return true;}return false;}
function aqTick(){if(navigator.webdriver&&!window.__aqTest)return;   /* (test browsers step the game by hand: their frame times say nothing about speed) */
  const t=performance.now(),d=t-(AQ.pt||t);AQ.pt=t;if(!PLAYING||d<=0||d>1500||document.hidden){AQ.acc=AQ.n=0;return;}   /* (a very long stop, like the app coming back from the background, is not counted) */
  AQ.acc+=d;AQ.n++;if(AQ.acc<3000)return;const fps=AQ.n*1000/AQ.acc;AQ.acc=AQ.n=0;
  if(fps<27){AQ.good=0;const tried=AQ.tryT&&t-AQ.tryT<12000;if(aqStep(1)){if(tried)AQ.lock=Math.min(600000,AQ.lock*2);AQ.tryT=0;AQ.hold=t;}}   /* (a step up that was too much: wait twice as long before the next try) */
  else if(fps>50){if(++AQ.good>=4&&t-AQ.hold>AQ.lock){AQ.good=0;if(aqStep(-1)){AQ.tryT=t;AQ.hold=t;}}}else AQ.good=0;}
function aqFar(){const f=AQ_STEPS[AQ.lv].far,L=CUR&&CUR.type==='out'&&f?CUR:null;   /* the last step: far-away things in the place you are in are not drawn (they sit in the fog) */
  if(AQ.farL!==L){if(AQ.farList)for(const o of AQ.farList)o.layers.mask=o.__lm;AQ.farList=null;AQ.farL=L;}if(!L)return;
  if(!AQ.farList){AQ.farList=[];L.g.traverse(o=>{if(!o.isMesh||!o.geometry)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()<40){o.__lm=o.layers.mask;AQ.farList.push(o);}});}
  const c=camera.position,v=_aqV;for(const o of AQ.farList){v.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld);o.layers.mask=Math.hypot(v.x-c.x,v.z-c.z)>f+o.geometry.boundingSphere.radius?0:o.__lm;}}
const _aqV=new THREE.Vector3();
function applyGfx(){const nice=SET.gfx!=='fast',q=AQ_STEPS[AQ.lv],sh=nice&&q.sh>0;renderer.setPixelRatio(Math.min(devicePixelRatio||1,nice?q.pr:1));
  if(sh&&sun.shadow.mapSize.x!==q.sh){sun.shadow.mapSize.set(q.sh,q.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}
  if(renderer.shadowMap.enabled!==sh||sun.castShadow!==sh){renderer.shadowMap.enabled=sh;sun.castShadow=sh;
    scene.traverse(o=>{if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.needsUpdate=true);}});}
  const sm=sh&&AQ.lv>=2;if(AQ.small!==sm){AQ.small=sm;scene.traverse(o=>{if(!o.isMesh)return;   /* from the third step small things (under 1 m across: lamps, cups, pet and people parts) cast no shadow */
    if(sm){if(o.castShadow&&o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()<.5){o.castShadow=false;o.__cs=1;}}}else if(o.__cs){o.castShadow=true;o.__cs=0;}});}
  AQ.farT=0;aqFar();resize();}
function resize(){if(DANCE.laneFx)DANCE.laneFx.dirty=true;const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;BASEFOV=w<h?80:70;camera.fov=DANCE.res?DANCE.resultCamera.fov:BASEFOV;camera.updateProjectionMatrix();}
let last=performance.now(),saveT=0,titleT=0,hardT=0,navT=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;
  if(PLAYING&&DN_TEST){dnTestTick(dt);}
  else if(PLAYING){
    {if(clockSync()){newDay();change();}   /* 🕰️ the one clock (run 4, job 1): the time and the day come from the real time, the same for everyone */
      S.hunger=Math.max(0,S.hunger-dt/HOUR*4);if(S.hunger<20&&!hungryWarn){hungryWarn=true;toast('Your tummy is rumbling! Eat something from your 🎒 bag.',4);}if(S.hunger>30)hungryWarn=false;}
    updatePlayer(dt);farmTick(dt);tpTick(dt);psTick(dt);   /* 🐴 the farm (stage 6): nothing runs while you are far from it */
      /* 🌲 the Tree Park's floor physics (run 4, job 16) */
    fanTick(dt);let fi=0;for(const f of FRIEND_ACTORS)f.update(dt,f.mode==='follow'?fi++:0);PET_ACTORS.forEach((p,i)=>p.update(dt,fi+i+(fi?0:1)));petTick(dt);tagsApart([...FRIEND_ACTORS,...PET_ACTORS].filter(f=>f.g.visible&&f.loc===CUR.id&&f.tag).map(f=>({tag:f.tag,bub:f.bub||null})));   /* (run 4 finish: your pets' tags too; indoors three of them piled up) */
    if(CUR.id==='pets')updatePen(dt);
    if(CUR.id==='toys'&&CUR.train){const T=CUR.train;T.userData.t=(T.userData.t||0)+dt*.9;T.children.forEach((c,i)=>{const a=T.userData.t-i*.58;c.position.set(Math.cos(a)*.88,0,Math.sin(a)*.55);c.rotation.y=Math.atan2(-Math.sin(a)*.88,Math.cos(a)*.55);});}
    wkStat();for(const w of WALKERS)w.update(dt);walkersApart(dt);granTick(dt);   /* 🚶 townspeople give way to each other and walk round people who stand or sit about */
    updateCars(dt);mpTick(dt);hpTick(dt);laneTick(dt);zzTick(dt);for(const s of SHOPPERS)s.update(dt);
    updGarden(dt);bdTick(dt);
    fbTick(dt);   /* ⚽ the football friends */
    {const vis=CUR.id==='city'&&sittersOut();for(const s of SITTERS){s.p.root.visible=vis;if(vis){s.t+=dt;s.p.head.rotation.y=Math.sin(s.t*.5)*.35;if(s.p.wave>0){s.p.wave-=dt;s.p.arms[1].rotation.z=2.5+Math.sin(s.p.wave*14)*.35;}else s.p.arms[1].rotation.z*=.85;}}}
    psUpdate(dt);dayTick();holTick(dt);fwTick(dt);confTick(dt);spookTick(dt);wxTick(dt);hsTick(dt);hsTutTick(dt);   /* 🎃 holidays from the real calendar; 👻 the spooky path; 🌦️ the weather */
    for(const k of KEEPERS)if(k.L===CUR){const f=k.lk||[P.x,P.z];k.p.root.rotation.y=angLerp(k.p.root.rotation.y,Math.atan2(f[0]-k.x,f[1]-k.z),.05);if(k.mv)COZY_MOVES.play(k.p,k.mv,(gameMs()-k.mv0)/1000,{kind:'person'});else animPerson(k.p,dt,false);}   /* (🩺 the vet and the nurse: their moves at the exam table, facing it: stage 4) */
    if(CUR&&CUR.id==='studio'&&!CR&&!fading){setLoc('city');P.x=-17;P.z=-4.6;P.yaw=0;P.pitch=0;P.sit=null;P.ride=null;$('hud').hidden=false;camera.clearViewOffset();resize();saveLocal();}
    if(CUT)cutUpdate(dt);if(PS.sign)PS.sign.visible=!(CUT&&CUT.show);   /* 🏆 'Every Saturday!' hides during a show (picture pass 2: the big words sat on it, a stray pink 'Ev' showed) */if(CLIMB)climbUpdate(dt);floorVis();
    if(CR)crCam(dt);else if(P.ride)updateRide(dt);else updateCamera(dt);if(CUT)cutCam(dt);swingUI();
    if(DECO.on)decoUpdate();
    TARGET=(UI.open||DECO.on||CUT||CLIMB||TUT||DTUT)?null:findTarget();showAction();jobTick(dt);
    hudT+=dt;if(hudT>.5||Math.floor(S.time*6)!==hudM){hudT=0;hudM=Math.floor(S.time*6);updHud(false);padSize();jobPhoneLive();}   /* (run 4 finish: and at once when the shown time steps on 10 minutes; the chip and the phone trailed it by up to half a second) */
    saveT+=dt;if(saveT>10){saveT=0;saveLocal();}
    hardT+=dt;if(hardT>1){hardT=0;hardCheck();}
    navT+=dt;if(navT>.15){navT=0;updNav();}if(BEACON&&BEACON.visible&&BEACON.pin)BEACON.pin.position.y=3.4+Math.sin(performance.now()/300)*.25;
    if(MAPV.on){mapT+=dt;if(mapT>=.1){mapT=0;mapTick();}}   /* 🗺️ the open map: your arrow, the dotted way and friends move */
    awTick(dt);netTick(dt);mfTick(dt);dtTick(dt);   /* 🎯 Darts 2 */
  }else{titleT+=dt*.05;
    if(CUR&&CUR.id==='city'){wkStat();for(const w of WALKERS)w.update(dt);walkersApart(dt);updateCars(dt);}
    if(!S||!CUR||CUR.id==='city'){const cx=FTN?FTN.fx:0,cz=FTN?FTN.fz:0;camera.position.set(cx+Math.cos(titleT)*30,14,cz+Math.sin(titleT)*30);camera.lookAt(cx,1,cz);}}
  if(CUR&&CUR.type==='out'){const L=LOC.city,tt=now/1000;
    updFountain(dt);updDucks(dt,tt);brTick(dt);updFlies(tt);   /* 🌉 up and over the pond bridge; ✨ fireflies in the park at night */
    updBall(dt);holAnim(now);wildTick(dt,now);   /* 🦇 bats and 👻 ghosts drift on the graphics chip; 🦋 the wild animals too */
    L.swings.forEach((s,i)=>{if(!(P.ride&&P.ride.kind==='swing'&&P.ride.i===i))s.rotation.x=lerp(s.rotation.x,Math.sin(tt*1.3+i*1.7)*.18,.05);});
    for(const c of clouds){c.position.x+=c.userData.sp*dt;if(c.position.x>230)c.position.x=-230;c.scale.setScalar(clamp(Math.min(230-c.position.x,c.position.x+230)/40,.01,1));}   /* ☁️ shrink away before the wrap, grow back after it */
    for(const l of LITTER)l.sp.position.y=.45+Math.sin(tt*3+l.k)*.06;}
  updTVs(dt);updFloats(dt);updBeach(dt);popFades();
  const tx=Math.round(camera.position.x),tz=Math.round(camera.position.z);sun.target.position.set(tx,0,tz);sun.position.set(tx+SUND.x*70,SUND.y*70,tz+SUND.z*70);
  skyMesh.position.copy(camera.position);stars.position.copy(camera.position);
  updSky();lampTick();dnRoomLight();mfRoomLight();if(AQ_STEPS[AQ.lv].far&&CUR&&CUR.type==='out'){const f=AQ_STEPS[AQ.lv].far;FOG.far=Math.min(FOG.far,f);FOG.near=Math.min(FOG.near,f*.45);}
  aqTick();AQ.farT+=dt;if(AQ.farT>.5||AQ.farL!==(AQ_STEPS[AQ.lv].far&&CUR&&CUR.type==='out'?CUR:null)){AQ.farT=0;aqFar();}
  if(DANCE.on&&DANCE.style)dnLaneDraw();
  mfPeers();dnPetPose();if(mfIn())mfArtLoad();if(MFM.anim.length&&mfIn()){const n=performance.now(),d=Math.min(.05,(n-(MFM.t||n))/1000);MFM.t=n;for(const f of MFM.anim)f(d);}if(!BUS_COVER)mapWorldDraw();
}
/* ================= 🎩 MAFIA: the Velvet Room (4 Dec 2026, owner) =================
   A secret club in flat 31 (floor 3, the apartments by the park). A round table for 7: real friends in the room plus townspeople bots in hats.
   Classic roles: 🎩 Mafia, 🩺 Doctor, 🔍 Detective, 🏮 Townsfolk. Kid words: the Mafia "catches" someone, who becomes a 👻 ghost and watches.
   Night: the Mafia picks, the Doctor protects, the Detective checks. Day: talk with ready-made phrases, then vote someone out.
   The town wins when every Mafia is out; the Mafia wins when they are as many as the rest.
   Online: the player who starts runs the game (the host) and sends it in presence (mf); the others send their picks, votes and phrases.
   Everything shared comes from the host (seeded by the game id), never from each game's own Math.random. */
const MF_SEATS=7,MF_R=1.95,MF_BUILD=2026120403;
const MF_T={gather:10,roles:9,night:30,dawn:7,day:50,vote:22,verdict:7};   /* seconds per phase */
const MF_ROLES={m:{n:'Mafia',i:'🎩',c:'#ff5d6c',t:'Each night, pick someone to catch. Don\'t get found out!'},d:{n:'Doctor',i:'🩺',c:'#5fd4b0',t:'Each night, pick someone to protect (yourself too).'},
  c:{n:'Detective',i:'🔍',c:'#7cc8ff',t:'Each night, check someone: you learn if they are Mafia.'},t:{n:'Townsfolk',i:'🏮',c:'#ffd45c',t:'Find the Mafia by talking, then vote them out!'}};
const MF_BOTS=[['Tony Meatball','#c98a5a','#2b1d14','short','tophat','#1c1c26','#3b5aa8'],['Lucky Lucia','#f2c7a0','#1a1a1a','long','beret','#7a1f2e','#e05a8a'],
  ['Big Sal','#e0a77a','#4a3426','short','cap','#2b2b3a','#4f9a6a'],['Nonna Rosa','#f6d3b3','#d8d8d8','bun','none','','#9a6ad0'],['Vinny Cannoli','#d49a6a','#2a1a10','short','tophat','#3b1520','#d9a441'],
  ['Gina Gelato','#f5cfae','#8a3b1c','long','beret','#1c1c26','#5fc0c8'],['Paulie Pasta','#c48b5f','#151515','short','cap','#3a2a1a','#d0703a'],['Mama Mozzarella','#f3cba6','#6b3b22','bun','none','','#f0e0c0']];
/* 💬 ready-made phrases ({p} = a player you pick). Categories as tabs. */
const MF_PH=[
 ['👉 Accuse',['I think it\'s {p}! 👉','{p} is acting very sus… 🤨','{p} was too quiet last night.','My gut says {p}. 🕵️','{p}, where were you last night?!','{p} keeps changing their story!','I saw {p} sneaking around! 👀','{p} has a mafia hat vibe. 🎩','Vote {p}! Trust me.','{p} smiled too much this morning. 😬','{p} is protecting someone…','Everyone look at {p}! 👇','🔍 I checked {p}… MAFIA!','🔍 I checked {p}. Not Mafia!']],
 ['🛡️ Defend',['It wasn\'t me! 🙅','I\'m just a baker, I swear! 🥐','I was asleep all night! 😴','Why would I do that?!','Check me, Detective! 🔍','I\'m on the town\'s side! 🏮','You\'re making a big mistake!','I have nothing to hide.','{p} is innocent, I know it.','Leave {p} alone!','Don\'t vote me, please! 🥺','Look at the facts, not at me!']],
 ['👍 Agree',['Yes! I agree. 👍','Good point!','Exactly what I thought.','You\'re right about {p}.','Same! 🙌','Let\'s do it!','Makes sense to me.','I\'m with you!']],
 ['🤔 Doubt',['Hmm, I\'m not sure… 🤔','That sounds fishy. 🐟','Wait, wait, wait!','No way, not {p}!','Let\'s not rush. ⏳','I don\'t believe it.','Prove it! 🧐','That\'s what the Mafia would say!']],
 ['❓ Ask',['Who did you check, Detective? 🔍','Doctor, who did you save? 🩺','Who should we vote for?','{p}, what do you think?','Anyone see anything? 👀','Why so quiet, {p}?','Who do YOU think it is?','What happened last night?!']],
 ['🧠 Plan',['Let\'s vote {p}.','Let\'s skip voting this time.','Detective, tell us now!','Doctor, keep {p} safe tonight.','Let\'s stick together! 🤝','Watch who votes for who…','The Mafia is still here! 😱','We need to be smart this round.']],
 ['😱 Feel',['Oh no!! 😱','Nooo! 😭','Yay! 🎉','I\'m scared… 😨','Phew! 😅','Hehe 😏','Hmm… 🤨','Wow! 🤯','Brrr, spooky. 👻','Good game! 🤝']],
 ['😂 Fun',['Pass the spaghetti 🍝','This room smells like cannoli 🥐','Nice hat, {p}! 🎩','I want my mama! 🤌','Fuggedaboutit! 🤌','Somebody call the cops! 🚓','Mamma mia! 🍕','I\'m just here for the snacks. 🍪']],
 ['👻 Ghost',['Boo! 👻','I knew it was {p}!','Good luck, everyone!','Ghost life is cozy. 🛋️','Avenge me!! ⚔️','Woooo… 👻']]];
const MF_GHOST_CAT=MF_PH.length-1;
const MF={rel:{},hacc:[],g:null,mine:{c:[]},ui:{cat:0,need:null,pi:-1},seen:new Set(),log:[],bubbles:[],bots:{},n:0,lastPh:'',lastAct:0,coins:{}};
const mfMe=()=>MP.me||'me';
const mfIn=()=>!!CUR&&CUR.id==='mafia';
function mfHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function mfRand(...k){return seeded(mfHash(k.join('|')))();}
/* --- the room --- */
/* ================= 🎨 4 Dec (owner: "inspect each model on its own from all angles, only then place it"): the club's own models.
   Each is built facing +z, standing on y=0, centred; tools/mafia/model-studio.py photographs each one alone from 6 sides for the critic. ================= */
const MFM={anim:[]};
function mfLathe(pts,c,opts){const g=new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),opts&&opts.seg||28);const m=mat(c).clone();m.side=THREE.DoubleSide;return new THREE.Mesh(g,m);}
const mfBasic=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
function mfCanvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;}
function mfDisc(r,tex,col){return new THREE.Mesh(new THREE.CircleGeometry(r,40),new THREE.MeshBasicMaterial({map:tex,color:col||'#ffffff'}));}
/* 🎵 gramophone on a turned walnut side table */
function mfMGramophone(){const g=new THREE.Group(),W='#7a3e1e',B='#e0ad4a';
  const stem=new THREE.Path();
  stem.moveTo(0,0);
  stem.lineTo(.255,0);
  stem.bezierCurveTo(.28,0,.29,.012,.29,.031);
  stem.bezierCurveTo(.29,.061,.272,.072,.237,.076);
  stem.bezierCurveTo(.135,.089,.092,.146,.092,.247);
  stem.bezierCurveTo(.092,.34,.102,.456,.125,.539);
  stem.bezierCurveTo(.139,.589,.16,.609,.16,.638);
  stem.bezierCurveTo(.16,.652,.153,.66,.14,.66);
  stem.lineTo(0,.66);
  const stemGeo=new THREE.LatheGeometry(stem.getPoints(3),20);
  const stemInk=new THREE.Mesh(stemGeo,OL);
  stemInk.scale.set(1.4,1,1.4);
  {const sm=new THREE.Mesh(stemGeo,mat('#5a2e14'));sm.scale.set(1.35,1,1.35);g.add(sm,stemInk);}
  cyl(g,.5,.5,.05,'#a0602e',0,.655,0,{seg:28,ol:.01});cyl(g,.52,.52,.018,'#e0ad4a',0,.645,0,{seg:28,ol:false});   /* a table big enough for the gramophone (4 Dec, owner) */
  box(g,.64,.26,.54,W,0,.705,0,{ol:.012});box(g,.68,.035,.58,'#5a2e14',0,.705,0,{ol:.006});box(g,.68,.03,.58,B,0,.96,0,{ol:.005});
  for(const [sx,sz] of[[-1,-1],[1,-1],[-1,1],[1,1]])box(g,.05,.26,.05,B,sx*.31,.705,sz*.26,{ol:false});
  box(g,.44,.18,.032,B,0,.74,.27,{ol:.004});
  box(g,.385,.14,.014,'#502414',0,.76,.284,{ol:false});
  for(const y of [.773,.817,.861])box(g,.39,.026,.022,'#e8b65b',0,y,.289,{ol:false});
  cyl(g,.022,.022,.06,B,.32,.8,.08,{seg:8,ol:false,rz:Math.PI/2,center:true});box(g,.025,.11,.025,B,.355,.76,.08,{ol:false});sph(g,.025,'#5a2e14',.355,.71,.08,{ws:8,hs:6,ol:false});
  const tt=new THREE.Group();tt.position.set(-.04,.995,.02);g.add(tt);cyl(tt,.2,.2,.016,'#1c1c26',0,0,0,{seg:32,ol:.005});
  {const lb=mfDisc(.06,mfCanvasTex(64,64,(x)=>{x.fillStyle='#c0392b';x.fillRect(0,0,64,64);x.fillStyle='#ffd45c';x.beginPath();x.arc(32,32,6,0,7);x.fill();}));lb.rotation.x=-Math.PI/2;lb.position.y=.017;tt.add(lb);}
  for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.09+i*.026,.0025,4,36),mfBasic('#3a3a4a'));r.rotation.x=Math.PI/2;r.position.y=.017;tt.add(r);}MFM.anim.push(dt=>{tt.rotation.y+=dt*3.5;});
  cyl(g,.04,.045,.08,B,.19,.99,-.15,{seg:10,ol:.004});
  {const a=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(.19,1.07,-.15),new THREE.Vector3(.14,1.07,-.04),new THREE.Vector3(.04,1.045,.06)]),12,.012,8),mat(B));g.add(a);cyl(g,.05,.05,.03,'#cfa860',.02,1.015,.07,{seg:16,ol:.004,rx:Math.PI/2,center:true});}
  // Follow the outside up, around the rolled lip, then back down into the throat.
  const bellProfile=[],bellColors=[];
  const brass=new THREE.Color(B),lip=new THREE.Color('#f0c060'),throat=new THREE.Color('#70391d');
  const bellPoint=(r,y,color)=>{bellProfile.push(new THREE.Vector2(r,y));bellColors.push(color);};
  const lipR=.399,lipY=.603,roll=.019,startAngle=-1.07;
  const outerR=lipR+roll*Math.cos(startAngle),outerY=lipY+roll*Math.sin(startAngle);
  const innerR=lipR-roll*Math.cos(startAngle),innerY=lipY-roll*Math.sin(startAngle);
  const flareSteps=11,rollSteps=8;
  for(let i=0;i<=flareSteps;i++){
    const t=i/flareSteps;
    bellPoint(.038+.05*t+(outerR-.088)*t**3.2,outerY*t,brass);
  }
  for(let i=1;i<=rollSteps;i++){
    const a=startAngle+Math.PI*i/rollSteps;
    bellPoint(lipR+roll*Math.cos(a),lipY+roll*Math.sin(a),lip);
  }
  for(let i=1;i<=flareSteps;i++){
    const t=1-i/flareSteps;
    bellPoint(.022+(innerR-.022)*t**3.15,.048+(innerY-.048)*t,throat.clone().lerp(lip,t*t));
  }
  bellPoint(.013,.035,throat);
  bellPoint(0,.035,throat);

  const bellSeg=32,bellGeo=new THREE.LatheGeometry(bellProfile,bellSeg);
  const normals=bellGeo.getAttribute('normal'),colors=new Float32Array(normals.count*3);
  // Revolve the profile normals too, so both sides of the lathe seam shade alike.
  for(let row=0;row<bellProfile.length;row++){
    const before=bellProfile[Math.max(0,row-1)],after=bellProfile[Math.min(row+1,bellProfile.length-1)];
    const normal=new THREE.Vector2(after.y-before.y,before.x-after.x).normalize();
    for(let i=0;i<=bellSeg;i++){
      const a=i%bellSeg*Math.PI*2/bellSeg,index=i*bellProfile.length+row;
      normals.setXYZ(index,normal.x*Math.sin(a),normal.y,normal.x*Math.cos(a));
      bellColors[row].toArray(colors,index*3);
    }
  }
  bellGeo.setAttribute('color',new THREE.BufferAttribute(colors,3));
  const bellBase=mat('#ffffff'),bellMat=bellBase.clone();
  bellMat.vertexColors=true;
  bellMat.onBeforeCompile=bellBase.onBeforeCompile;
  const bell=new THREE.Mesh(bellGeo,bellMat);
  bell.position.set(.02,1.26,-.2);
  bell.rotation.x=1.2;
  g.add(bell);
  {const n=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(.19,1.07,-.15),new THREE.Vector3(.15,1.17,-.24),new THREE.Vector3(.02,1.26,-.2)]),14,.04,10),mat(B));g.add(n);}
  return g;}
/* 🕰️ a grand grandfather clock */
function mfMClock(){
  const g=new THREE.Group(),W='#552a20',W2='#773c24',G='#daa043',ink='#302038';
  const face={rx:Math.PI/2,center:true};
  box(g,.86,.11,.56,W,0,.01,0,{ol:.01});
  box(g,.78,.27,.48,W2,0,.12,0,{ol:.008});
  box(g,.81,.065,.52,W,0,.385,0,{ol:.007});
  box(g,.62,1.18,.38,W2,0,.45,-.04,{ol:.01});
  for(const s of[-1,1]){
    box(g,.035,.94,.31,W,s*.313,.57,-.04,{ol:.005});
    box(g,.026,.81,.238,'#a85e30',s*.335,.635,-.04,{ol:.004});
    cyl(g,.051,.056,1.07,G,s*.343,.49,.178,{seg:24,ol:.005});
    cyl(g,.057,.071,.067,G,s*.343,.445,.178,{seg:24,ol:.005});
    cyl(g,.071,.052,.065,G,s*.343,1.555,.178,{seg:24,ol:.005});
  }

  // The brass reveal sits behind the dark window and the moving pendulum.
  box(g,.562,1.07,.062,G,0,.505,.178,{ol:.005});
  box(g,.50,1.01,.028,'#402129',0,.535,.207,{ol:false});
  const pd=new THREE.Group();
  pd.position.set(0,1.47,.243);g.add(pd);
  box(pd,.027,.61,.013,G,0,-.61,0,{ol:false});
  cyl(pd,.124,.129,.034,'#bc7f30',0,-.60,0,{...face,seg:32,ol:.005});
  const brass=mat('#ffda71').clone();
  brass.emissive.set('#ff9f36');brass.emissiveIntensity=.22;
  cyl(pd,.102,.115,.016,'#ffda71',0,-.60,.022,{...face,seg:32,mat:brass,ol:false});
  const glassT=mfCanvasTex(128,256,(x,w,h)=>{
    const tint=x.createLinearGradient(0,0,0,h);
    tint.addColorStop(0,'rgba(255,214,144,.20)');
    tint.addColorStop(1,'rgba(226,141,52,.09)');
    x.fillStyle=tint;x.fillRect(0,0,w,h);
    x.fillStyle='rgba(255,236,190,.13)';
    x.beginPath();x.moveTo(0,70);x.lineTo(w,25);x.lineTo(w,45);x.lineTo(0,90);x.fill();
  });
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(.50,1.01),mfBasic('#ffffff',{
    map:glassT,transparent:true,depthWrite:false
  }));
  glass.position.set(0,1.04,.284);g.add(glass);

  box(g,.87,.055,.53,W,0,1.615,0,{ol:.007});
  box(g,.94,.915,.50,W2,0,1.665,0,{ol:.009});
  cyl(g,.396,.396,.416,W2,0,2.35,-.025,{...face,seg:48,ol:.009});
  box(g,.96,.052,.55,W,0,2.576,0,{ol:.007});
  box(g,.932,.029,.557,G,0,2.586,0,{ol:false});
  cyl(g,.034,.039,.02,G,0,2.704,.184,{...face,seg:20,ol:.004});

  const dialY=2.118;
  cyl(g,.416,.441,.06,G,0,dialY,.276,{...face,seg:64,ol:.006});
  const dialT=mfCanvasTex(512,512,(x,w,h)=>{
    const mid=w/2;
    x.fillStyle='#fff2d6';x.fillRect(0,0,w,h);
    x.strokeStyle='#dca751';x.lineWidth=7;
    x.beginPath();x.arc(mid,mid,244,0,Math.PI*2);x.stroke();
    x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';
    x.font='900 78px sans-serif';
    for(let i=0;i<12;i++){
      const a=i/12*Math.PI*2,s=Math.sin(a),c=Math.cos(a);
      x.fillText(i||12,mid+s*178,mid-c*178);
      x.beginPath();x.arc(mid+s*228,mid-c*228,5,0,Math.PI*2);x.fill();
    }
  });
  const dial=mfDisc(.413,dialT);
  dial.position.set(0,dialY,.307);g.add(dial);
  const hh=new THREE.Group(),mh=new THREE.Group();
  hh.position.set(0,dialY,.311);mh.position.set(0,dialY,.316);g.add(hh,mh);
  const handMat=mfBasic(ink);
  for(const [hand,width,shoulder,tip] of[[hh,.036,.143,.193],[mh,.023,.213,.245]]){
    const shape=new THREE.Shape();
    shape.moveTo(-width*.65,-.04);shape.lineTo(width*.65,-.04);
    shape.lineTo(width,shoulder);shape.lineTo(0,tip);
    shape.lineTo(-width,shoulder);shape.closePath();
    hand.add(new THREE.Mesh(new THREE.ShapeGeometry(shape),handMat));
  }
  cyl(g,.026,.028,.018,G,0,dialY,.326,{...face,seg:20,ol:false});
  MFM.anim.push(()=>{const t=performance.now()/1000;pd.rotation.z=.2*Math.sin(t*Math.PI);let c=0;try{c=clockNow().time||0;}catch(e){}hh.rotation.z=-((c%12)/12)*Math.PI*2;mh.rotation.z=-(((c*60)%60)/60)*Math.PI*2;});
  return g;}
/* 🔥 a stone fireplace: arched opening, brass fender, a stack of logs and big layered flames that move */
function mfMFireplace(){const g=new THREE.Group();
  const stone=['#ad9381','#bda48d','#a48b79'],mortar='#8a7164';
  const spring=.55,innerX=.50,innerY=.48,outerX=.66,outerY=.62;
  const surround=new THREE.Shape();
  surround.moveTo(-.9,0);surround.lineTo(.9,0);surround.lineTo(.9,1.2);surround.lineTo(-.9,1.2);surround.closePath();
  const opening=new THREE.Path();
  opening.moveTo(-.492,.07);opening.lineTo(.492,.07);opening.lineTo(.492,spring);
  for(let i=1;i<=36;i++){
    const a=i*Math.PI/36;
    opening.lineTo(.492*Math.cos(a),spring+.472*Math.sin(a));
  }
  opening.closePath();surround.holes.push(opening);
  const faceGeo=new THREE.ExtrudeGeometry(surround,{depth:.432,bevelEnabled:false});
  const face=new THREE.Mesh(faceGeo,mat(mortar));
  face.position.z=-.172;g.add(face);
  const faceInk=new THREE.Mesh(faceGeo,OL);
  faceInk.position.copy(face.position);faceInk.scale.set(1.013,1,1.022);g.add(faceInk);
  box(g,1.8,1.2,.088,mortar,0,0,-.216,{ol:.012});
  box(g,1.02,1.05,.023,'#2d1919',0,.066,-.167,{ol:false});

  // All the voussoirs follow the same inner and outer arcs and sit in the stone face.
  const stones=9;
  for(let i=0;i<stones;i++){
    const a0=i*Math.PI/stones+.013,a1=(i+1)*Math.PI/stones-.013;
    const wedge=new THREE.Shape();
    wedge.absellipse(0,spring,outerX,outerY,a0,a1,false);
    wedge.lineTo(innerX*Math.cos(a1),spring+innerY*Math.sin(a1));
    wedge.absellipse(0,spring,innerX,innerY,a1,a0,true);
    wedge.closePath();
    // Sample each short ellipse arc with four edges.
    const geo=new THREE.ExtrudeGeometry(wedge,{depth:.018,bevelEnabled:false,curveSegments:2});
    const block=new THREE.Mesh(geo,mat(i===4?'#d1b598':stone[i%2]));
    block.position.z=.252;g.add(block);
  }
  const shoulderX=y=>outerX*Math.sqrt(Math.max(0,1-(Math.max(0,y-spring)/outerY)**2))+.01;
  for(const s of [-1,1])for(let i=0;i<3;i++)box(g,.16,.149,.018,stone[i%2],s*.58,.078+i*.16,.261,{ol:false});
  // Stagger the joints of the broad courses around the sides and rear.
  for(let row=0;row<5;row++){
    const y=.012+row*.237;
    for(const s of [-1,1]){
      const shoulder=new THREE.Shape();
      shoulder.moveTo(s*.888,y);shoulder.lineTo(s*.888,y+.221);
      for(let i=8;i>=0;i--){
        const h=y+.221*i/8;
        shoulder.lineTo(s*shoulderX(h),h);
      }
      shoulder.closePath();
      const course=new THREE.Mesh(new THREE.ShapeGeometry(shoulder),mat(stone[(row+1)%3]));
      course.position.z=.265;g.add(course);
    }
    const sideCuts=row%2?[-.25,-.12,.12,.25]:[-.25,0,.25];
    for(let i=1;i<sideCuts.length;i++){
      const a=sideCuts[i-1],b=sideCuts[i];
      for(const s of [-1,1])box(g,.018,.221,b-a-.012,stone[(row+i)%3],s*.9,y,(a+b)/2,{ol:false});
    }
    const backCuts=row%2?[-.888,-.66,-.22,.22,.66,.888]:[-.888,-.444,0,.444,.888];
    for(let i=1;i<backCuts.length;i++){
      const a=backCuts[i-1],b=backCuts[i];
      box(g,b-a-.012,.221,.018,stone[(row+i)%3],(a+b)/2,y,-.26,{ol:false});
    }
  }
  box(g,2.04,.11,.66,'#5a2e14',0,1.2,.02,{ol:.01});box(g,1.96,.04,.62,'#e0ad4a',0,1.31,.02,{ol:false});
  box(g,2.0,.07,.5,'#6b5a50',0,0,.46,{ol:.008});
  box(g,1.2,.04,.04,'#e0ad4a',0,.2,.62,{ol:false});for(const x of[-.58,-.29,0,.29,.58])box(g,.025,.2,.025,'#e0ad4a',x,0,.62,{ol:false});
  for(const [x,y,z,ry] of[[-.13,.07,.2,.3],[.14,.07,.22,-.25],[0,.17,.18,0]]){cyl(g,.095,.095,.66,'#6b3a1e',x,y+.02,z,{seg:12,rz:Math.PI/2,center:true,ol:.006});const e=new THREE.Mesh(new THREE.RingGeometry(.03,.09,14),mfBasic('#ffb070'));e.position.set(x+.31*Math.cos(ry),y,z);e.rotation.y=Math.PI/2;g.add(e);}
  const flameProfile=[[0,0],[.64,.08],[1,.23],[.96,.39],[.78,.56],[.55,.72],[.29,.87],[.11,.96],[0,1]];
  const flameGeo=new THREE.LatheGeometry(flameProfile.map(([r,y])=>new THREE.Vector2(r,y)),12);
  const flamePos=flameGeo.getAttribute('position'),flameColors=[];
  for(let i=0;i<flamePos.count;i++){
    const y=flamePos.getY(i),heat=1-.17*y*y;
    flamePos.setX(i,flamePos.getX(i)+.42*y*y);
    flameColors.push(1,heat,heat);
  }
  flameGeo.setAttribute('color',new THREE.Float32BufferAttribute(flameColors,3));
  const fl=[];
  {const ig=mfCanvasTex(64,64,(x)=>{const gr=x.createLinearGradient(0,64,0,0);gr.addColorStop(0,'rgba(255,140,50,.85)');gr.addColorStop(1,'rgba(120,30,10,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);});const ip=new THREE.Mesh(new THREE.PlaneGeometry(.96,.8),new THREE.MeshBasicMaterial({map:ig,transparent:true,depthWrite:false}));ip.position.set(0,.45,-.12);g.add(ip);}
  for(const [color,z,tongues] of [
    ['#e84d2a',.015,[[-.27,.20,.63,-.25],[0,.225,.8,.03],[.26,.196,.65,.15]]],
    ['#ff8a25',.135,[[-.135,.174,.67,.10],[.135,.165,.61,-.12]]],
    ['#ffcf55',.25,[[-.107,.11,.44,.07],[.10,.115,.49,-.13]]],
  ]){
    const material=mfBasic(color,{vertexColors:true});
    for(const [x,r,h,lean] of tongues){
      const mesh=new THREE.Mesh(flameGeo,material),phase=fl.length*1.83;
      mesh.position.set(x,.17,z);
      mesh.scale.set(r,h,r*.7);
      mesh.rotation.set(0,lean>0?Math.PI:0,lean);
      g.add(mesh);fl.push({mesh,x,r,h,lean,phase});
    }
  }
  const glowT=mfCanvasTex(64,64,(x)=>{const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,170,80,1)');gr.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);});
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending}));glow.scale.set(1.6,1.2,1);glow.position.set(0,.45,.54);g.add(glow);
  MFM.anim.push(()=>{
    const t=performance.now()/1000;
    for(const {mesh,x,r,h,lean,phase} of fl){
      const flicker=Math.sin(t*8+phase)*Math.sin(t*4.9+phase*1.3);
      const spread=r*(1-.06*flicker);
      mesh.scale.set(spread,h*(.96+.12*flicker),spread*.7);
      mesh.rotation.z=lean+.045*Math.sin(t*5+phase);
      mesh.position.x=x+.012*Math.sin(t*6+phase);
    }
    glow.material.opacity=.45+.15*Math.sin(t*10)*Math.sin(t*4.3);
  });
  for(const s of[-1,1]){cyl(g,.06,.07,.03,'#e0ad4a',s*.78,1.33,.05,{seg:12,ol:false});cyl(g,.022,.03,.12,'#e0ad4a',s*.78,1.36,.05,{seg:10,ol:false});cyl(g,.045,.045,.2,'#fff3dc',s*.78,1.48,.05,{seg:12,ol:.004});const f=new THREE.Mesh(new THREE.ConeGeometry(.028,.08,8),mfBasic('#ffd45c'));f.position.set(s*.78,1.72,.05);g.add(f);}
  box(g,.28,.04,.12,'#e0ad4a',.32,1.33,.05,{ol:false});cyl(g,.11,.11,.08,'#5a2e14',.32,1.48,.05,{seg:20,rx:Math.PI/2,center:true,ol:.004});const cf=mfDisc(.085,mfCanvasTex(64,64,(x)=>{x.fillStyle='#fff6dc';x.fillRect(0,0,64,64);x.strokeStyle='#2b1d14';x.lineWidth=4;x.beginPath();x.moveTo(32,32);x.lineTo(32,12);x.moveTo(32,32);x.lineTo(46,36);x.stroke();}));cf.position.set(.32,1.48,.095);g.add(cf);
  sph(g,.05,'#e0ad4a',.32,1.6,.05,{ws:10,hs:6,ol:false});
  return g;}
/* 💡 a brass wall lamp: oval back plate, S-shaped arm, a tulip glass shade with a glowing bulb */
function mfMSconce(){const g=new THREE.Group(),B='#e0ad4a';
  {const p=cyl(g,.085,.085,.025,B,0,1.62,.012,{seg:16,rx:Math.PI/2,center:true,ol:.005});p.scale.set(.8,1,1.4);const r=new THREE.Mesh(new THREE.TorusGeometry(.085,.012,5,16),mat('#c8913a'));r.position.set(0,1.62,.026);r.scale.set(.8,1.4,1);g.add(r);sph(g,.022,B,0,1.62,.03,{ws:8,hs:6,ol:false});}
  {const a=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0,1.62,.03),new THREE.Vector3(0,1.56,.1),new THREE.Vector3(0,1.6,.18),new THREE.Vector3(0,1.7,.2)]),10,.014,6),mat(B));g.add(a);}
  cyl(g,.04,.028,.05,B,0,1.69,.2,{seg:10,ol:false});
  const pr=[];for(let i=0;i<=10;i++){const t=i/10;pr.push([.035+.075*Math.sin(t*Math.PI*.55)+.03*t*t,t*.19]);}const sh=mfLathe(pr,'#f6cf8e',{seg:20});sh.material.side=THREE.DoubleSide;sh.userData.shade=1;g.userData.sconce=1;sh.position.set(0,1.72,.2);g.add(sh);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(pr[10][0],.011,6,20),mat('#c8913a'));rim.rotation.x=Math.PI/2;rim.position.set(0,1.91,.2);g.add(rim);
  const inn=mfLathe(pr.map(([r,y])=>[r*.94,y]),'#fff1c8',{seg:20});inn.material=mfBasic('#ffe6a8',{side:THREE.BackSide});inn.position.set(0,1.72,.2);g.add(inn);
  sph(g,.05,null,0,1.79,.2,{mat:mfBasic('#fffbe6'),ol:false,ws:14,hs:10});sh.material.emissive=new THREE.Color('#7a4a10');return g;}
/* 🎯 a real dartboard */
function mfMDart(){const g=new THREE.Group();
  const t=mfCanvasTex(512,512,(x)=>{const C=256,N=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];x.fillStyle='#141414';x.beginPath();x.arc(C,C,256,0,7);x.fill();
    const ring=(r1,r2,ca,cb)=>{for(let i=0;i<20;i++){const a0=(i-.5)/20*Math.PI*2-Math.PI/2,a1=(i+.5)/20*Math.PI*2-Math.PI/2;x.fillStyle=i%2?cb:ca;x.beginPath();x.arc(C,C,r2,a0,a1);x.arc(C,C,r1,a1,a0,true);x.fill();}};
    ring(170,200,'#c0392b','#2f8f5a');ring(110,170,'#1c1c26','#f1e4c8');ring(95,110,'#c0392b','#2f8f5a');ring(22,95,'#1c1c26','#f1e4c8');
    x.fillStyle='#2f8f5a';x.beginPath();x.arc(C,C,22,0,7);x.fill();x.fillStyle='#c0392b';x.beginPath();x.arc(C,C,10,0,7);x.fill();
    x.strokeStyle='#c9c9c9';x.lineWidth=1.5;for(let i=0;i<20;i++){const a=(i-.5)/20*Math.PI*2-Math.PI/2;x.beginPath();x.moveTo(C+Math.cos(a)*22,C+Math.sin(a)*22);x.lineTo(C+Math.cos(a)*200,C+Math.sin(a)*200);x.stroke();}
    x.fillStyle='#ffffff';x.font='700 30px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<20;i++){const a=i/20*Math.PI*2-Math.PI/2;x.fillText(N[i],C+Math.cos(a)*228,C+Math.sin(a)*228);}});
  cyl(g,.27,.27,.05,'#4a2812',0,0,0,{seg:40,rx:Math.PI/2,center:true,ol:.008});const d=mfDisc(.25,t);d.position.z=.027;g.add(d);
  return g;}
/* 🎯 one dart, pointing along -z (its tip at 0,0,0) */
function mfDartMesh(c){const dg=new THREE.Group();cyl(dg,0,.0045,.03,'#eef0f6',0,0,-.015,{seg:8,rx:-Math.PI/2,center:true,ol:false});   /* (owner 6 Dec) a sharp point */
  cyl(dg,.004,.004,.03,'#c9c9d0',0,0,.015,{seg:6,rx:Math.PI/2,center:true,ol:false});cyl(dg,.008,.006,.05,'#9a9aa8',0,0,.055,{seg:8,rx:Math.PI/2,center:true,ol:false});cyl(dg,.004,.004,.03,'#1c1c26',0,0,.095,{seg:6,rx:Math.PI/2,center:true,ol:false});
  for(const r of[0,Math.PI/2]){const s=new THREE.Shape();s.moveTo(0,-.02);s.lineTo(.018,-.005);s.lineTo(.022,.02);s.lineTo(0,.012);s.lineTo(-.022,.02);s.lineTo(-.018,-.005);s.closePath();const f=new THREE.Mesh(new THREE.ShapeGeometry(s),mfBasic(c,{side:THREE.DoubleSide}));f.position.z=.115;f.rotation.set(Math.PI/2,0,0);const fg=new THREE.Group();fg.rotation.z=r;fg.add(f);dg.add(fg);}
  dg.scale.setScalar(3.2);return dg;}
/* 🟩 the chalk scoreboard */
function mfMChalk(){const g=new THREE.Group();box(g,1.3,1.0,.05,'#6b3f22',0,-.5,0,{ol:.01});
  const cv=document.createElement('canvas');cv.width=512;cv.height=390;const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;const p=new THREE.Mesh(new THREE.PlaneGeometry(1.18,.9),new THREE.MeshBasicMaterial({map:t}));p.position.z=.03;g.add(p);
  box(g,1.2,.04,.1,'#6b3f22',0,-.52,.05,{ol:.006});g.userData.cv=cv;g.userData.tex=t;return g;}
/* 🖼️ real paintings drawn on a canvas (no words), in clean bevelled gold frames */
const MF_PAINT={
  don(x,w,h){let gr=x.createRadialGradient(w*.5,h*.4,10,w*.5,h*.5,w*.7);gr.addColorStop(0,'#3a6b4e');gr.addColorStop(1,'#0f2a1e');x.fillStyle=gr;x.fillRect(0,0,w,h);
    x.fillStyle='#1c1c26';x.beginPath();x.moveTo(w*.12,h);x.bezierCurveTo(w*.18,h*.6,w*.82,h*.6,w*.88,h);x.fill();x.fillStyle='#f4ead2';x.beginPath();x.moveTo(w*.4,h);x.lineTo(w*.5,h*.66);x.lineTo(w*.6,h);x.fill();
    x.fillStyle='#b3283c';x.beginPath();x.moveTo(w*.46,h*.7);x.lineTo(w*.54,h*.7);x.lineTo(w*.52,h*.95);x.lineTo(w*.48,h*.95);x.fill();x.fillStyle='#e8213a';x.beginPath();x.arc(w*.7,h*.8,w*.035,0,7);x.fill();x.fillStyle='#2f8f5a';x.fillRect(w*.695,h*.83,w*.01,h*.06);
    x.fillStyle='#e8b088';x.beginPath();x.ellipse(w*.5,h*.45,w*.19,h*.24,0,0,7);x.fill();x.fillStyle='#d49a6a';x.beginPath();x.ellipse(w*.5,h*.52,w*.05,h*.06,0,0,7);x.fill();
    x.fillStyle='#2b1d14';x.beginPath();x.ellipse(w*.43,h*.4,w*.025,h*.035,0,0,7);x.ellipse(w*.57,h*.4,w*.025,h*.035,0,0,7);x.fill();x.beginPath();x.moveTo(w*.36,h*.6);x.quadraticCurveTo(w*.43,h*.55,w*.5,h*.59);x.quadraticCurveTo(w*.57,h*.55,w*.64,h*.6);x.quadraticCurveTo(w*.57,h*.62,w*.5,h*.61);x.quadraticCurveTo(w*.43,h*.62,w*.36,h*.6);x.fill();
    x.fillStyle='#1c1c26';x.beginPath();x.ellipse(w*.5,h*.25,w*.27,h*.05,0,0,7);x.fill();x.fillRect(w*.35,h*.04,w*.3,h*.21);x.fillStyle='#b3283c';x.fillRect(w*.35,h*.18,w*.3,h*.04);},
  napoli(x,w,h){let gr=x.createLinearGradient(0,0,0,h*.6);gr.addColorStop(0,'#ff8a6b');gr.addColorStop(1,'#ffe0a8');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#fff3c4';x.beginPath();x.arc(w*.8,h*.4,h*.09,0,7);x.fill();
    x.fillStyle='#6b4a7a';x.beginPath();x.moveTo(w*.0,h*.6);x.lineTo(w*.3,h*.2);x.lineTo(w*.38,h*.24);x.lineTo(w*.46,h*.21);x.lineTo(w*.78,h*.6);x.fill();x.fillStyle='#8a6a9a';x.beginPath();x.moveTo(w*.3,h*.2);x.lineTo(w*.38,h*.24);x.lineTo(w*.46,h*.21);x.lineTo(w*.5,h*.32);x.lineTo(w*.24,h*.32);x.fill();
    x.fillStyle='rgba(120,110,120,.75)';for(const [a,b,r] of[[.38,.15,.05],[.42,.09,.06],[.48,.04,.07]]){x.beginPath();x.arc(w*a,h*b,w*r,0,7);x.fill();}
    gr=x.createLinearGradient(0,h*.6,0,h);gr.addColorStop(0,'#4a90d0');gr.addColorStop(1,'#1d3f7a');x.fillStyle=gr;x.fillRect(0,h*.6,w,h*.4);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;for(let i=0;i<9;i++){x.beginPath();x.moveTo(w*((i*.13)%1),h*(.68+(i%3)*.09));x.lineTo(w*((i*.13)%1+.06),h*(.68+(i%3)*.09));x.stroke();}
    const hc=['#ffd45c','#ff9ec4','#f4ead2','#ff7a5a','#a8e0d0'];for(let i=0;i<8;i++){x.fillStyle=hc[i%5];x.fillRect(w*(.54+i*.057),h*(.47-(i%3)*.05),w*.05,h*(.14+(i%3)*.05));x.fillStyle='#b3402a';x.fillRect(w*(.54+i*.057),h*(.45-(i%3)*.05),w*.05,h*.025);}
    x.fillStyle='#f4ead2';x.beginPath();x.moveTo(w*.2,h*.8);x.lineTo(w*.32,h*.8);x.lineTo(w*.3,h*.84);x.lineTo(w*.22,h*.84);x.fill();x.fillRect(w*.255,h*.7,w*.008,h*.1);x.beginPath();x.moveTo(w*.263,h*.7);x.lineTo(w*.31,h*.78);x.lineTo(w*.263,h*.78);x.fill();},
  cat(x,w,h){let gr=x.createRadialGradient(w*.5,h*.5,10,w*.5,h*.5,w*.7);gr.addColorStop(0,'#a8dcff');gr.addColorStop(1,'#4a8ac4');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#ff9a3c';x.beginPath();x.ellipse(w*.5,h*.64,w*.3,h*.32,0,0,7);x.fill();x.beginPath();x.moveTo(w*.26,h*.46);x.lineTo(w*.3,h*.22);x.lineTo(w*.42,h*.38);x.moveTo(w*.74,h*.46);x.lineTo(w*.7,h*.22);x.lineTo(w*.58,h*.38);x.fill();
    x.fillStyle='#fff3e0';x.beginPath();x.ellipse(w*.5,h*.74,w*.14,h*.1,0,0,7);x.fill();x.fillStyle='#1c1c26';x.beginPath();x.ellipse(w*.4,h*.57,w*.032,h*.055,0,0,7);x.ellipse(w*.6,h*.57,w*.032,h*.055,0,0,7);x.fill();x.fillStyle='#ff5d9e';x.beginPath();x.moveTo(w*.47,h*.67);x.lineTo(w*.53,h*.67);x.lineTo(w*.5,h*.71);x.fill();
    x.strokeStyle='#5a3a2a';x.lineWidth=2;for(const s of[-1,1])for(let i=0;i<3;i++){x.beginPath();x.moveTo(w*(.5+s*.06),h*.7);x.lineTo(w*(.5+s*.22),h*(.66+i*.04));x.stroke();}
    x.fillStyle='#1c1c26';x.beginPath();x.ellipse(w*.5,h*.27,w*.22,h*.04,0,0,7);x.fill();x.fillRect(w*.37,h*.06,w*.26,h*.21);x.fillStyle='#b3283c';x.fillRect(w*.37,h*.2,w*.26,h*.04);},
  ship(x,w,h){let gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1b2a52');gr.addColorStop(1,'#4a6aa8');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#fff3c4';x.beginPath();x.arc(w*.2,h*.2,h*.08,0,7);x.fill();
    x.fillStyle='#24406e';x.fillRect(0,h*.68,w,h*.32);x.strokeStyle='rgba(255,243,196,.5)';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.moveTo(w*(.15+i*.03),h*(.72+i*.05));x.lineTo(w*(.25+i*.03),h*(.72+i*.05));x.stroke();}
    x.fillStyle='#6b3a1e';x.beginPath();x.moveTo(w*.28,h*.62);x.lineTo(w*.76,h*.62);x.lineTo(w*.67,h*.73);x.lineTo(w*.35,h*.73);x.fill();x.fillStyle='#4a2812';x.fillRect(w*.505,h*.16,w*.012,h*.46);x.fillRect(w*.38,h*.28,w*.01,h*.34);
    x.fillStyle='#f4ead2';x.beginPath();x.moveTo(w*.52,h*.18);x.quadraticCurveTo(w*.66,h*.38,w*.7,h*.58);x.lineTo(w*.52,h*.58);x.fill();x.beginPath();x.moveTo(w*.5,h*.24);x.quadraticCurveTo(w*.42,h*.42,w*.4,h*.58);x.lineTo(w*.5,h*.58);x.fill();x.beginPath();x.moveTo(w*.39,h*.3);x.quadraticCurveTo(w*.33,h*.45,w*.31,h*.58);x.lineTo(w*.38,h*.58);x.fill();x.fillStyle='#b3283c';x.fillRect(w*.52,h*.12,w*.07,h*.04);},
  pasta(x,w,h){x.fillStyle='#d94a3a';x.fillRect(0,0,w,h);x.fillStyle='#f4ead2';for(let i=0;i<8;i++)for(let j=0;j<6;j++)if((i+j)%2)x.fillRect(i*w/8,j*h/6,w/8,h/6);
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(w*.52,h*.62,w*.37,h*.25,0,0,7);x.fill();x.fillStyle='#ffffff';x.beginPath();x.ellipse(w*.5,h*.58,w*.36,h*.25,0,0,7);x.fill();x.strokeStyle='#e8e0d0';x.lineWidth=3;x.beginPath();x.ellipse(w*.5,h*.58,w*.28,h*.19,0,0,7);x.stroke();
    x.strokeStyle='#f2c45a';x.lineWidth=w*.016;for(let i=0;i<16;i++){x.beginPath();x.ellipse(w*.5+Math.sin(i*2.3)*w*.06,h*.56+Math.cos(i)*h*.02,w*.17-i*.004*w,h*.09,i*.4,0,5.2);x.stroke();}
    x.fillStyle='#c0392b';x.globalAlpha=.75;x.beginPath();x.ellipse(w*.5,h*.54,w*.12,h*.06,0,0,7);x.fill();x.globalAlpha=1;for(const [a,b] of[[.42,.5],[.56,.52],[.5,.6]]){x.fillStyle='#7a2e14';x.beginPath();x.arc(w*a,h*b,w*.045,0,7);x.fill();x.fillStyle='#a0442a';x.beginPath();x.arc(w*a-3,h*b-3,w*.015,0,7);x.fill();}
    x.fillStyle='#3a9a4a';x.beginPath();x.ellipse(w*.47,h*.47,w*.025,h*.012,.5,0,7);x.ellipse(w*.53,h*.47,w*.025,h*.012,-.5,0,7);x.fill();},
  jazz(x,w,h){let gr=x.createRadialGradient(w*.5,h*.5,10,w*.5,h*.5,w*.7);gr.addColorStop(0,'#7a5ab8');gr.addColorStop(1,'#1b1530');x.fillStyle=gr;x.fillRect(0,0,w,h);
    x.fillStyle='rgba(255,212,92,.25)';x.beginPath();x.arc(w*.5,h*.45,w*.32,0,7);x.fill();x.strokeStyle='#ffd45c';x.fillStyle='#ffd45c';x.lineWidth=w*.03;x.lineCap='round';x.beginPath();x.moveTo(w*.14,h*.66);x.lineTo(w*.6,h*.44);x.stroke();
    x.beginPath();x.moveTo(w*.58,h*.45);x.lineTo(w*.86,h*.2);x.quadraticCurveTo(w*.95,h*.38,w*.9,h*.55);x.closePath();x.fill();x.lineWidth=w*.012;x.beginPath();x.ellipse(w*.42,h*.6,w*.12,h*.06,-.4,0,7);x.stroke();
    for(let i=0;i<3;i++){x.fillRect(w*(.32+i*.07),h*(.43-i*.033),w*.025,h*.11);x.beginPath();x.arc(w*(.3325+i*.07),h*(.43-i*.033),w*.018,0,7);x.fill();}
    x.fillStyle='#ff9ec4';x.font=`bold ${h*.22}px serif`;x.fillText('♪',w*.15,h*.32);x.fillText('♫',w*.64,h*.88);x.fillStyle='#7cc8ff';x.fillText('♪',w*.38,h*.22);},
  aces(x,w,h){x.fillStyle='#1f5d3f';x.fillRect(0,0,w,h);const S=['♠','♥','♣','♦'],C=['#1c1c26','#c0392b','#1c1c26','#c0392b'];
    for(let i=0;i<4;i++){x.save();x.translate(w*.5,h*1.0);x.rotate((i-1.5)*.36);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-w*.13+4,-h*.82+4,w*.26,h*.58);x.fillStyle='#fffaf0';x.strokeStyle='#c9a25a';x.lineWidth=3;x.fillRect(-w*.13,-h*.82,w*.26,h*.58);x.strokeRect(-w*.13,-h*.82,w*.26,h*.58);
      x.fillStyle=C[i];x.textAlign='center';x.textBaseline='middle';x.font=`900 ${h*.24}px serif`;x.fillText(S[i],0,-h*.52);x.font=`900 ${h*.1}px serif`;x.fillText('A',-w*.085,-h*.75);x.font=`900 ${h*.07}px serif`;x.fillText(S[i],-w*.085,-h*.67);x.restore();}},
  dogs(x,w,h){let gr=x.createRadialGradient(w*.5,h*.2,10,w*.5,h*.4,w*.7);gr.addColorStop(0,'#8a5a3a');gr.addColorStop(1,'#2b1810');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#ffe9a0';x.beginPath();x.moveTo(w*.42,0);x.lineTo(w*.58,0);x.lineTo(w*.54,h*.1);x.lineTo(w*.46,h*.1);x.fill();
    const dog=(cx,body,ear,hat)=>{x.fillStyle=body;x.beginPath();x.ellipse(w*cx,h*.62,w*.11,h*.15,0,0,7);x.fill();x.beginPath();x.ellipse(w*cx,h*.38,w*.09,h*.11,0,0,7);x.fill();
      x.fillStyle=ear;x.beginPath();x.ellipse(w*(cx-.08),h*.38,w*.03,h*.09,.4,0,7);x.ellipse(w*(cx+.08),h*.38,w*.03,h*.09,-.4,0,7);x.fill();x.fillStyle='#fff3e0';x.beginPath();x.ellipse(w*cx,h*.43,w*.045,h*.04,0,0,7);x.fill();
      x.fillStyle='#1c1c26';x.beginPath();x.arc(w*(cx-.035),h*.35,w*.012,0,7);x.arc(w*(cx+.035),h*.35,w*.012,0,7);x.fill();x.beginPath();x.ellipse(w*cx,h*.415,w*.018,h*.014,0,0,7);x.fill();
      if(hat){x.fillStyle=hat;x.fillRect(w*(cx-.06),h*.2,w*.12,h*.07);x.fillRect(w*(cx-.085),h*.265,w*.17,h*.02);}};
    dog(.2,'#e0a060','#8a5a2a','#1c1c26');dog(.5,'#f4ead2','#c09070',null);dog(.8,'#5a3a2a','#2b1810','#b3283c');
    x.fillStyle='#1f6a45';x.beginPath();x.ellipse(w*.5,h*.86,w*.48,h*.13,0,0,7);x.fill();x.lineWidth=4;x.strokeStyle='#e0ad4a';x.stroke();
    x.fillStyle='#fffaf0';for(let i=0;i<5;i++){x.save();x.translate(w*(.3+i*.1),h*.85);x.rotate((i-2)*.2);x.fillRect(-w*.025,-h*.04,w*.05,h*.07);x.restore();}x.fillStyle='#c0392b';for(let i=0;i<4;i++){x.beginPath();x.arc(w*(.45+i*.03),h*(.9-i*.012),w*.018,0,7);x.fill();}},
  moon(x,w,h){let gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0f1530');gr.addColorStop(1,'#3a4a8b');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#fff3c4';x.beginPath();x.arc(w*.62,h*.3,h*.17,0,7);x.fill();x.fillStyle='#0f1530';x.beginPath();x.arc(w*.69,h*.25,h*.15,0,7);x.fill();
    x.fillStyle='#fff';for(let i=0;i<18;i++){x.beginPath();x.arc(((i*73)%97)/97*w,((i*41)%61)/61*h*.55,1.6,0,7);x.fill();}x.fillStyle='#141a33';for(let i=0;i<8;i++)x.fillRect(w*i/8,h*(.55+((i*7)%4)*.06),w*.11,h*.5);x.fillStyle='#ffd45c';for(let i=0;i<22;i++)x.fillRect(w*((i*37%100)/100),h*(.66+(i%4)*.07),w*.018,h*.025);},
  dice(x,w,h){let gr=x.createRadialGradient(w*.5,h*.5,10,w*.5,h*.5,w*.7);gr.addColorStop(0,'#2f8f5a');gr.addColorStop(1,'#0f3a24');x.fillStyle=gr;x.fillRect(0,0,w,h);for(const [cx,cy,rot,n] of[[.36,.55,-.3,5],[.64,.48,.25,3]]){x.save();x.translate(w*cx,h*cy);x.rotate(rot);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(-w*.14+5,-w*.14+5,w*.28,w*.28);x.fillStyle='#fffaf0';x.strokeStyle='#3d2c5e';x.lineWidth=3;x.fillRect(-w*.14,-w*.14,w*.28,w*.28);x.strokeRect(-w*.14,-w*.14,w*.28,w*.28);
      x.fillStyle='#c0392b';const P={5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],3:[[-1,-1],[0,0],[1,1]]}[n];for(const [a,b] of P){x.beginPath();x.arc(a*w*.08,b*w*.08,w*.025,0,7);x.fill();}x.restore();}},
  trophy(x,w,h){let gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8a2a3a');gr.addColorStop(1,'#3a0f18');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,212,92,.2)';x.beginPath();x.arc(w*.5,h*.4,w*.3,0,7);x.fill();x.fillStyle='#ffd45c';x.beginPath();x.moveTo(w*.32,h*.2);x.lineTo(w*.68,h*.2);x.quadraticCurveTo(w*.66,h*.58,w*.5,h*.6);x.quadraticCurveTo(w*.34,h*.58,w*.32,h*.2);x.fill();
    x.lineWidth=w*.03;x.strokeStyle='#ffd45c';x.beginPath();x.arc(w*.3,h*.32,w*.07,1.3,4.8);x.stroke();x.beginPath();x.arc(w*.7,h*.32,w*.07,-1.7,1.8);x.stroke();x.fillRect(w*.46,h*.6,w*.08,h*.14);x.fillRect(w*.36,h*.74,w*.28,h*.07);x.fillStyle='#fff3c4';x.beginPath();x.arc(w*.42,h*.3,w*.03,0,7);x.fill();x.fillStyle='#b3283c';x.fillRect(w*.36,h*.78,w*.28,h*.02);}};
const MF_PTEX={};
function mfPaintTex(kind){if(MF_PTEX[kind])return MF_PTEX[kind];const t=mfCanvasTex(320,250,(x,w,h)=>{MF_PAINT[kind](x,w,h);x.globalAlpha=.06;x.fillStyle='#ffffff';for(let i=0;i<50;i++)x.fillRect((i*53)%w,(i*29)%h,34,2);x.globalAlpha=1;});MF_PTEX[kind]=t;return t;}
/* 🐱 real old paintings by Louis Wain (public domain), picked by the owner 4 Dec; files in img/, loaded when the club is built; the code painting shows until (or if not) it loads */
const MF_ART={'wain-at-the-play':'cat','wain-top-hats':'jazz','wain-ginger-cat':'cat','wain-fan-and-bow':'cat','ronner-kittens':'cat'},MF_ARTQ=[];
function mfArtLoad(){if(!MF_ARTQ.length)return;for(const [pm,kind] of MF_ARTQ.splice(0))new THREE.TextureLoader().load('img/'+kind+'.png',t=>{t.encoding=pm.map.encoding;pm.map=t;pm.needsUpdate=true;},undefined,()=>{});}   /* only once you walk into the club */
function mfMPainting(kind,w,h){const g=new THREE.Group(),F=.075;
  const pm=new THREE.MeshBasicMaterial({map:mfPaintTex(MF_ART[kind]||kind),color:MF_ART[kind]?'#fff8f0':'#ece4dc'}),p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),pm);p.position.z=.048;g.add(p);
  if(MF_ART[kind])MF_ARTQ.push([pm,kind]);
  box(g,w+.02,h+.02,.02,'#3a2416',0,-h/2-.01,.01,{ol:false});
  const fr=new THREE.Shape();fr.moveTo(-w/2-F,-h/2-F);fr.lineTo(w/2+F,-h/2-F);fr.lineTo(w/2+F,h/2+F);fr.lineTo(-w/2-F,h/2+F);fr.closePath();const hole=new THREE.Path();hole.moveTo(-w/2,-h/2);hole.lineTo(-w/2,h/2);hole.lineTo(w/2,h/2);hole.lineTo(w/2,-h/2);hole.closePath();fr.holes.push(hole);
  g.add(new THREE.Mesh(new THREE.ExtrudeGeometry(fr,{depth:.04,bevelEnabled:true,bevelThickness:.012,bevelSize:.008,bevelSegments:3}),mat('#d9a441')));
  const ln=new THREE.Shape();ln.moveTo(-w/2-.012,-h/2-.012);ln.lineTo(w/2+.012,-h/2-.012);ln.lineTo(w/2+.012,h/2+.012);ln.lineTo(-w/2-.012,h/2+.012);ln.closePath();ln.holes.push(hole);
  return g;}
/* 🍾 fancy soda bottles */
const MF_LBL={};function mfMBottle(c,kind=0){
  const k=kind%4,H=[.3,.27,.33,.29][k],top=H+.014,key=c+':'+k,g=new THREE.Group();
  // The label, glass tint and cap share the same curved surface.
  const profile=[[0,0],[.045,0],[.050,.008],[.0515,.018],[.0515,H*.58],[.049,H*.64],[.043,H*.70],[.034,H*.76],
    [.027,H*.82],[.026,H-.006],[.030,H-.006],[.030,H+.008],[.025,top],[0,top]];
  const geo=new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),16),uv=geo.attributes.uv,p=geo.attributes.position;
  for(let i=0;i<uv.count;i++)uv.setY(i,clamp(p.getY(i)/top,0,1));
  if(!MF_LBL[key])MF_LBL[key]=mfCanvasTex(128,128,(x,w,h)=>{
    const Y=y=>h*(1-y/top),tint=x.createLinearGradient(0,0,0,h);
    tint.addColorStop(0,shade(c,.19));tint.addColorStop(.25,shade(c,.10));
    tint.addColorStop(.52,c);tint.addColorStop(1,shade(c,-.13));
    x.fillStyle=tint;x.fillRect(0,0,w,h);
    for(const u of [.09,.59]){
      x.save();x.translate(u*w,Y(H*.68));x.scale(.043*w,.085*h);
      const shine=x.createRadialGradient(0,0,0,0,0,1);
      shine.addColorStop(0,'rgba(255,255,255,.66)');shine.addColorStop(1,'rgba(255,255,255,0)');
      x.fillStyle=shine;x.fillRect(-1,-1,2,2);x.restore();
    }
    const y=Y(H*.32+.0375),band=.075*h/top;
    x.fillStyle='#fffaf0';x.fillRect(0,y,w,band);
    x.fillStyle=c;x.fillRect(0,y+band*.09,w,band*.13);x.fillRect(0,y+band*.78,w,band*.13);
    const icon=['★','♥','♣','✿'][k],cy=y+band/2;
    x.font=`900 ${band*.32}px sans-serif`;x.textAlign='center';x.textBaseline='middle';
    for(const cx of [0,w/2,w]){
      x.fillStyle='#b3283c';x.beginPath();x.arc(cx,cy,band*.23,0,TAU);x.fill();
      x.fillStyle='#ffd45c';x.fillText(icon,cx,cy+band*.02);
    }
    x.fillStyle=['#d9a441','#c0392b','#2f8f5a','#7cc8ff'][k];x.fillRect(0,0,w,Y(H-.006));
    x.fillStyle='#e2b45a';x.fillRect(0,Y(H+.003),w,.004*h/top);
  });
  g.add(new THREE.Mesh(geo,toon({map:MF_LBL[key]})));
  return g;
}

/* 🪑 a simple bar stool (4 Dec, owner: simpler): a round red cushion, a brass pole and a round foot, nothing more */
function mfMStool(){const g=new THREE.Group();cyl(g,.2,.22,.05,'#5a2e14',0,0,0,{seg:16,ol:.008});cyl(g,.035,.035,.62,'#e0ad4a',0,.05,0,{seg:10,ol:.006});
  cyl(g,.21,.21,.1,'#c0392b',0,.67,0,{seg:18,ol:.01});return g;}
function mfMBoothTable(){   /* a diner booth table: soft rounded top with a brass band, one pedestal; napkins, salt and pepper (simple rebuild, 4 Dec) */
  const g=new THREE.Group(),wood='#5e3a26',gold='#e0ad4a',add=(geo,c,e,x,y,z)=>{const m=new THREE.Mesh(geo(0),mat(c));m.position.set(x,y,z);g.add(m);if(e)hull(g,geo(e),m,{});return m;};
  cyl(g,.2,.22,.06,wood,0,0,0,{seg:16,ol:.01});
  cyl(g,.085,.1,.56,wood,0,.06,0,{seg:12,ol:.008});
  cyl(g,.16,.09,.06,wood,0,.62,0,{seg:12,ol:false});
  add(e=>rboxGeo(.95,.06,.7,.13,.02,e,2),'#a8673a',.012,0,.68,0);   /* top .68 to .74 */
  add(e=>rboxGeo(.97,.026,.72,.14,.004,e,2),gold,0,0,.697,0);          /* the band sits 1 cm out from the straight part of the edge */
  const x0=.27;
  add(e=>rboxGeo(.2,.08,.07,.025,.012,e,1),'#c94a5c',.006,x0,.74,-.06);   /* napkin holder */
  add(e=>rboxGeo(.17,.125,.04,.03,.015,e,2),'#ffffff',.006,x0,.74,-.06);   /* white napkins stick out of it */
  for(const [dx,c] of [[-.06,'#fff3dc'],[.06,'#8a6a58']]){
    cyl(g,.032,.036,.08,c,x0+dx,.74,.085,{seg:10,ol:.006});
    cyl(g,.027,.034,.03,'#e0ad4a',x0+dx,.82,.085,{seg:10,ol:.006});
  }
  return g;
}
function mfMBoothBench(c='#9a2a3a'){
  const g=new THREE.Group(),wood='#4a2c1c',gold='#d8a44d',seat=shade(c,.11),piping=shade(c,.17),seamColor=shade(c,-.11);
  // Seat the cushion and brass strip well inside the plinth while leaving their faces proud.
  rbox(g,.888,.329,.480,wood,0,.006,.0095,{r:.067,b:.022,q:2,ol:.006});
  box(g,.764,.033,.028,gold,0,.062,.253,{ol:false});
  rbox(g,.860,1.062,.084,wood,0,.024,-.205,{r:.034,b:.013,q:1,ol:.008});
  const shape=rrPath(new THREE.Shape(),-.185,-.439,.185,.439,.028);
  const inset=rrPath(new THREE.Path(),-.152,-.406,.152,.406,.022);
  shape.holes.push(inset);
  const frameGeo=new THREE.ExtrudeGeometry(shape,{depth:.027,bevelEnabled:true,bevelThickness:.004,bevelSize:.006,bevelSegments:1,curveSegments:2});
  const inlayGeo=new THREE.PlaneGeometry(.347,.854);
  for(const x of [-.204,.204]){
    const inlay=new THREE.Mesh(inlayGeo,mat('#5b3724'));
    inlay.rotation.y=Math.PI;inlay.position.set(x,.545,-.263);g.add(inlay);
    const frame=new THREE.Mesh(frameGeo.clone(),mat('#794a2f'));frame.rotation.y=Math.PI;frame.position.set(x,.545,-.244);g.add(frame);
  }
  frameGeo.dispose();
  rbox(g,.888,.076,.128,gold,0,1.068,-.205,{r:.038,b:.012,q:2,ol:.006});
  const cushionMap=mfCanvasTex(256,64,(ctx,w,h)=>{
    ctx.fillStyle=seat;ctx.fillRect(0,0,w,h);
    ctx.strokeStyle=piping;ctx.lineWidth=4;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(23,27);ctx.quadraticCurveTo(35,21,64,21);
    ctx.lineTo(192,21);ctx.quadraticCurveTo(221,21,233,27);ctx.stroke();
  });
  const cushionHeight=.131;
  const cushion=rbox(g,.860,cushionHeight,.440,seat,0,.319,.0486,{r:.073,b:.036,q:2,ol:.006,mat:toon({map:cushionMap})});
  const cushionPos=cushion.geometry.attributes.position,cushionUV=cushion.geometry.attributes.uv;
  const cushionNormals=cushion.geometry.attributes.normal;
  for(let i=0;i<cushionPos.count;i++){
    if(cushionNormals.getZ(i)>.15)cushionUV.setXY(i,cushionPos.getX(i)/.860+.5,cushionPos.getY(i)/cushionHeight);
    else cushionUV.setXY(i,0,0);
  }
  cushion.userData.keep=1;cushion.castShadow=true;cushion.receiveShadow=true;

  // The channels, border and stitched seams share a single upholstered surface.
  const w=.833,h=.730,channelWidth=.793,channelHeight=.612,baseY=.370;
  const columns=[-w/2,-.405];
  for(let i=0;i<=30;i++)columns.push(channelWidth*(i/30-.5));
  columns.push(.405,w/2);
  const rows=[baseY,.388,.419,.443];
  for(let i=0;i<=10;i++)rows.push(.768+channelHeight*(i/10-.5));
  rows.push(1.088,baseY+h);
  const geo=new THREE.PlaneGeometry(w,h,columns.length-1,rows.length-1),p=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<p.count;i++){
    const column=columns[i%columns.length],y=rows[rows.length-1-Math.floor(i/columns.length)];
    const endDistance=h/2-Math.abs(y-baseY-h/2),corner=Math.max(0,.028-endDistance);
    const x=column*(1-(.028-Math.sqrt(Math.max(0,.028**2-corner**2)))/(w/2));
    const border=clamp(Math.min(w/2-Math.abs(column),endDistance)/.030,0,1);
    const pad=-.195+.123*Math.sqrt(border*(2-border));
    const channel=(x/channelWidth+.5)*5,roll=Math.pow(Math.abs(Math.sin(Math.PI*channel)),.67);
    const edge=clamp(Math.min((channelWidth/2-Math.abs(x))/.031,(channelHeight/2-Math.abs(y-.768))/.051),0,1);
    p.setXYZ(i,x,y,pad+edge*(.004+.074*roll));
    uv.setXY(i,x/w+.5,(y-baseY)/h);
  }
  geo.computeVertexNormals();
  const backMap=mfCanvasTex(256,256,(ctx,width,height)=>{
    ctx.fillStyle=c;ctx.fillRect(0,0,width,height);
    ctx.strokeStyle=seamColor;ctx.lineWidth=2.6;ctx.lineCap='round';
    for(let i=1;i<5;i++){
      const x=width*(.5+(i/5-.5)*channelWidth/w);
      ctx.beginPath();ctx.moveTo(x,height*(1-(1.056-baseY)/h));
      ctx.lineTo(x,height*(1-(.480-baseY)/h));ctx.stroke();
    }
  });
  const back=new THREE.Mesh(geo,toon({map:backMap}));
  back.material.shadowSide=THREE.DoubleSide;
  back.userData.keep=1;back.castShadow=true;back.receiveShadow=true;g.add(back);
  return g;
}

function mfMPiano(){
  const g=new THREE.Group(),wood='#3a1c12',frame='#52291b',panel='#6e3c26',brass='#d5a04b';
  rbox(g,1.396,1.183,.393,wood,0,.074,-.097,{r:.045,b:.024,q:1,ol:.008});
  box(g,1.386,.074,.410,wood,0,0,-.087,{ol:false});
  box(g,1.379,.016,.018,brass,0,.078,.115,{ol:false});
  rbox(g,1.433,.057,.414,wood,0,1.243,-.089,{r:.039,b:.014,q:1,ol:.007});
  box(g,1.34,.014,.019,brass,0,1.231,.117,{ol:false});
  rbox(g,1.230,.459,.040,frame,0,.143,.098,{r:.027,b:.013,q:1,ol:.005});
  rbox(g,1.136,.376,.030,panel,0,.185,.115,{r:.022,b:.009,q:1,ol:false});
  box(g,1.295,.338,.043,frame,0,.899,.107,{ol:false});
  for(const s of [-1,1])box(g,.346,.239,.034,panel,s*.448,.949,.128,{ol:false});

  rbox(g,1.409,.093,.259,wood,0,.681,.161,{r:.036,b:.018,q:1,ol:.008});
  box(g,1.367,.013,.018,brass,0,.713,.286,{ol:false});
  box(g,1.256,.014,.195,'#271818',0,.765,.178,{ol:false});
  for(const s of [-1,1])rbox(g,.080,.090,.223,frame,s*.666,.759,.175,{r:.023,b:.011,q:1,ol:false});

  // Three octaves of ivory keys, with the raised ebony keys in groups of two and three.
  const keys=new THREE.Group(),keyStep=1.225/21;
  for(let i=0;i<21;i++){
    const x=(i-10)*keyStep;
    box(keys,keyStep-.004,.037,.188,'#fff2d6',x,.777,.179,{ol:false});
    if(i%7!==2&&i%7!==6)box(keys,.031,.035,.108,'#251b26',x+keyStep/2,.812,.144,{ol:false});
  }
  for(const mesh of bake(keys,false))mesh.receiveShadow=false;
  g.add(keys);
  const fallboard=new THREE.Group();
  fallboard.position.set(0,.855,.172);fallboard.rotation.x=-.30;g.add(fallboard);
  box(fallboard,1.251,.145,.030,wood,0,0,0,{ol:.005});
  box(fallboard,1.169,.087,.013,panel,0,.024,.015,{ol:false});
  box(fallboard,1.184,.015,.017,brass,0,.011,.016,{ol:false});

  const legGeo=new THREE.LatheGeometry(
    [[0,.066],[.053,.066],[.054,.097],[.037,.139],[.034,.456],[.044,.55],[.061,.618],[.061,.708],[0,.708]]
      .map(([r,y])=>new THREE.Vector2(r,y)),8);
  for(const s of [-1,1]){
    const x=s*.631,z=.215;
    box(g,.141,.074,.153,wood,x,.006,z,{ol:.006});
    const leg=new THREE.Mesh(legGeo,mat(wood)),ink=new THREE.Mesh(legGeo,OL);
    leg.position.set(x,0,z);ink.position.copy(leg.position);ink.scale.set(1.09,1,1.09);
    g.add(leg,ink);
    cyl(g,.062,.060,.024,brass,x,.617,z,{seg:10,ol:false});
  }
  box(g,.318,.120,.102,frame,0,.015,.133,{ol:.007});
  for(const x of [-.091,0,.091]){
    box(g,.042,.026,.097,brass,x,.044,.216,{ol:false,rx:-.10});
    cyl(g,.029,.026,.024,brass,x,.044,.25,{seg:8,s:[1,1,1.32],ol:false});
  }

  const rack=new THREE.Group();
  rack.position.set(0,1.012,.164);rack.rotation.x=-.15;g.add(rack);
  box(rack,.476,.222,.025,frame,0,0,0,{ol:.005});
  box(rack,.493,.023,.070,brass,0,-.011,.020,{ol:false});
  const score=mfCanvasTex(256,128,x=>{
    x.fillStyle='#ffedcd';x.fillRect(0,0,256,128);
    const fold=x.createLinearGradient(116,0,140,0);
    fold.addColorStop(0,'#ffedcd');fold.addColorStop(.5,'#c69c6d');fold.addColorStop(1,'#ffedcd');
    x.fillStyle=fold;x.fillRect(116,0,24,128);
    x.strokeStyle='#553829';x.fillStyle='#553829';
    const pitches=[[14,9,13,6,9],[8,12,16,12,7],[15,11,7,5,11],[8,11,6,12,17]];
    for(let page=0;page<2;page++)for(let row=0;row<2;row++){
      const left=16+page*128,top=28+row*50;
      x.lineWidth=1.5;x.beginPath();
      for(let line=0;line<5;line++){x.moveTo(left,top+line*5);x.lineTo(left+96,top+line*5);}
      x.moveTo(left+95,top);x.lineTo(left+95,top+20);x.stroke();
      pitches[page*2+row].forEach((pitch,i)=>{
        const px=left+12+i*16,py=top+pitch;
        x.beginPath();x.ellipse(px,py,4.2,2.7,-.35,0,Math.PI*2);x.fill();
        x.lineWidth=2;x.beginPath();x.moveTo(px+3,py);x.lineTo(px+3,py-13);x.stroke();
      });
    }
  });
  const pageGeo=new THREE.PlaneGeometry(.438,.199,8,1),pagePos=pageGeo.getAttribute('position');
  for(let i=0;i<pagePos.count;i++){
    const t=Math.abs(pagePos.getX(i))/.219;
    pagePos.setY(i,pagePos.getY(i)+.004*t);
    pagePos.setZ(i,.017+.022*t+.006*Math.sin(Math.PI*t));
  }
  const sheets=new THREE.Mesh(pageGeo,mfBasic('#ffffff',{map:score}));
  sheets.position.y=.108;rack.add(sheets);

  for(const s of [-1,1]){
    const x=s*.474;
    cyl(g,.040,.044,.018,brass,x,1.065,.149,{seg:10,rx:Math.PI/2,center:true,ol:.004});
    const arm=new THREE.CatmullRomCurve3([
      new THREE.Vector3(x,1.065,.153),new THREE.Vector3(x,1.045,.202),new THREE.Vector3(x,1.083,.235),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(arm,5,.015,5),mat(brass)));
    cyl(g,.052,.034,.022,brass,x,1.078,.235,{seg:10,ol:.004});
    cyl(g,.026,.029,.125,'#fff1d2',x,1.098,.235,{seg:8,ol:false});
    const flame=new THREE.Mesh(new THREE.ConeGeometry(.013,.052,8),mfBasic('#ffd065'));
    flame.position.set(x,1.245,.235);g.add(flame);
  }
  return g;
}

function mfMJukebox(){
  const g=new THREE.Group(),wood='#653322',brass='#c28d49',chrome='#a6bdce',ink='#352537';
  const bare={ol:false};
  const arch=(p,w,bottom,shoulder,rise,round=.024)=>{
    const inset=round*(1-Math.sqrt(3)/2);
    p.moveTo(-w+round,bottom);p.lineTo(w-round,bottom);
    p.lineTo(w-round/2,bottom+inset);p.lineTo(w-inset,bottom+round/2);
    p.lineTo(w,bottom+round);p.lineTo(w,shoulder);
    p.absellipse(0,shoulder,w,rise,0,Math.PI,false);
    p.lineTo(-w,bottom+round);p.lineTo(-w+inset,bottom+round/2);
    p.lineTo(-w+round/2,bottom+inset);p.closePath();
    return p;
  };
  const extrude=(shape,material,back,front,segments=8,bevel=0)=>{
    const geo=new THREE.ExtrudeGeometry(shape,{
      depth:front-back,curveSegments:segments,bevelEnabled:bevel>0,
      bevelThickness:bevel,bevelSize:bevel,bevelSegments:1
    });
    const mesh=new THREE.Mesh(geo,material);
    mesh.position.z=back;g.add(mesh);return mesh;
  };

  // The cutout goes through the case. Its inset backing leaves room for the mechanism.
  const body=arch(new THREE.Shape(),.432,.014,1.147,.382,.047);
  body.holes.push(arch(new THREE.Path(),.273,.777,1.114,.227));
  extrude(body,mat(wood),-.281,.181,12,.008);
  extrude(arch(new THREE.Shape(),.448,0,1.147,.398,.053),OL,-.300,.197,12);
  extrude(arch(new THREE.Shape(),.283,.768,1.114,.236),mat('#774454'),-.278,-.156);

  box(g,.852,.072,.558,'#492734',0,.013,.003,bare);
  box(g,.782,.024,.028,chrome,0,.038,.286,bare);
  const sideFrame=rrPath(new THREE.Shape(),-.174,0,.174,.924,.061);
  const sidePanel=rrPath(new THREE.Shape(),-.145,0,.145,.84,.049);
  for(const s of [-1,1]){
    const frame=extrude(sideFrame,mat('#4b2824'),0,.017,2);
    frame.position.set(s*.428,.186,-.046);frame.rotation.y=s*Math.PI/2;
    const panel=extrude(sidePanel,mat('#a45e37'),0,.014,2);
    panel.position.set(s*.439,.229,-.046);panel.rotation.y=s*Math.PI/2;
  }

  // Give each overlapping front surface at least 6 mm of depth separation.
  const grille=arch(new THREE.Shape(),.306,.118,.487,.133,.066);
  extrude(grille,mat(chrome),.182,.215);
  extrude(arch(new THREE.Shape(),.267,.154,.475,.111,.048),mat(ink),.209,.233);
  for(const [y,width] of [[.194,.430],[.251,.488],[.308,.500],[.365,.500],[.422,.488],[.479,.458],[.531,.394]]){
    cyl(g,.013,.013,width,chrome,0,y,.249,{rz:Math.PI/2,center:true,seg:8,ol:false});
  }
  box(g,.541,.102,.049,'#99523b',0,.642,.208,bare);
  for(let i=0;i<6;i++){
    const color=i===0?'#febf70':i===5?'#90dac0':'#ffebcc';
    cyl(g,.022,.028,.033,color,(i-2.5)*.084,.694,.244,{
      rx:Math.PI/2,center:true,seg:10,ol:false
    });
  }

  const frame=arch(new THREE.Shape(),.300,.752,1.114,.254,.037);
  frame.holes.push(arch(new THREE.Path(),.260,.786,1.114,.214));
  extrude(frame,mat(brass),.183,.219);
  const glassGeo=new THREE.ShapeGeometry(arch(new THREE.Shape(),.268,.780,1.114,.222),10);
  const glassPos=glassGeo.attributes.position,glassUV=glassGeo.attributes.uv;
  for(let i=0;i<glassPos.count;i++)glassUV.setXY(i,.5+glassPos.getX(i)/.536,(glassPos.getY(i)-.780)/.556);
  const glassTex=mfCanvasTex(128,128,(x,w,h)=>{
    const tint=x.createLinearGradient(0,0,0,h);
    tint.addColorStop(0,'rgba(255,230,179,.20)');
    tint.addColorStop(1,'rgba(255,193,113,.07)');
    x.fillStyle=tint;x.fillRect(0,0,w,h);
    x.fillStyle='rgba(255,242,212,.18)';
    x.beginPath();x.moveTo(0,40);x.lineTo(w,11);x.lineTo(w,27);x.lineTo(0,56);x.fill();
  });
  const glass=new THREE.Mesh(glassGeo,mfBasic('#ffffff',{map:glassTex,transparent:true,depthWrite:false}));
  glass.position.z=.241;g.add(glass);

  box(g,.531,.060,.353,'#cf985b',0,.778,.024,bare);
  for(const x of [-.135,0,.135])box(g,.104,.035,.022,'#d7a16e',x,1.086,-.133,bare);
  for(let i=0;i<6;i++){
    const color=i%2?'#40304a':'#64354c';
    cyl(g,.084,.084,.019,color,-.144+(i%2)*.007,.837+i*.018,.055+i*.006,{seg:14,ol:false});
  }
  cyl(g,.040,.040,.007,'#e7ab67',-.137,.945,.085,{seg:12,ol:false});

  const deck=new THREE.Group();
  deck.position.set(.108,.869,.067);deck.rotation.x=.23;g.add(deck);
  box(deck,.265,.040,.279,'#663343',0,-.041,0,bare);
  cyl(deck,.126,.123,.021,chrome,0,0,0,{seg:24,ol:false});
  const recordTex=mfCanvasTex(128,128,(x,w,h)=>{
    const mid=w/2;
    x.fillStyle='#302740';x.fillRect(0,0,w,h);
    x.strokeStyle='#665272';x.lineWidth=2;
    for(const r of [36,44,52,59]){x.beginPath();x.arc(mid,mid,r,0,Math.PI*2);x.stroke();}
    x.fillStyle='#ffd185';x.beginPath();x.arc(mid,mid,24,0,Math.PI*2);x.fill();
    x.fillStyle='#b84563';x.beginPath();x.arc(mid,mid,24,-.35,1.9);x.lineTo(mid,mid);x.fill();
    x.fillStyle='#34273d';x.beginPath();x.arc(mid,mid,5,0,Math.PI*2);x.fill();
  });
  const record=cyl(deck,.117,.117,.009,ink,0,.022,0,{
    seg:24,ol:false,mat:[mat(ink),mfBasic('#ffffff',{map:recordTex}),mat(ink)]
  });
  cyl(deck,.019,.021,.050,brass,.107,0,-.106,{seg:10,ol:false});
  const arm=new THREE.CatmullRomCurve3([
    new THREE.Vector3(.107,.050,-.106),new THREE.Vector3(.098,.061,-.036),new THREE.Vector3(.057,.046,.048)
  ]);
  deck.add(new THREE.Mesh(new THREE.TubeGeometry(arm,7,.011,5),mat(brass)));
  box(deck,.029,.017,.031,chrome,.057,.032,.048,bare);

  const lightPath=new THREE.CurvePath(),r=.369,y=1.145,rise=.307,k=.55228475;
  const left=new THREE.Vector3(-r,y,0),crown=new THREE.Vector3(0,y+rise,0),right=new THREE.Vector3(r,y,0);
  lightPath.add(new THREE.LineCurve3(new THREE.Vector3(-r,.178,0),left));
  lightPath.add(new THREE.CubicBezierCurve3(left,new THREE.Vector3(-r,y+k*rise,0),new THREE.Vector3(-k*r,y+rise,0),crown));
  lightPath.add(new THREE.CubicBezierCurve3(crown,new THREE.Vector3(k*r,y+rise,0),new THREE.Vector3(r,y+k*rise,0),right));
  lightPath.add(new THREE.LineCurve3(right,new THREE.Vector3(r,.178,0)));
  const rail=new THREE.Mesh(new THREE.TubeGeometry(lightPath,40,.040,6,false),mat(brass));
  rail.position.z=.210;g.add(rail);

  const tubeGeo=new THREE.TubeGeometry(lightPath,40,.028,8,false);
  const colors=[],tubePos=tubeGeo.attributes.position;
  const amber=new THREE.Color('#ffb45c'),mint=new THREE.Color('#a2ecc7'),pink=new THREE.Color('#ff8cb4');
  const warmWhite=new THREE.Color('#fff5d5'),tint=new THREE.Color();
  for(let i=0;i<tubePos.count;i++){
    const y=tubePos.getY(i),glint=clamp(tubePos.getZ(i)/.028,0,1);
    tint.copy(amber).lerp(mint,clamp((y-.79)/.30,0,1)).lerp(pink,clamp((y-1.11)/.25,0,1));
    tint.lerp(warmWhite,glint*.35).multiplyScalar(.69+.31*glint);
    colors.push(tint.r,tint.g,tint.b);
  }
  tubeGeo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const lamp=mfBasic('#ffffff',{vertexColors:true,toneMapped:false});
  const tube=new THREE.Mesh(tubeGeo,lamp);
  tube.position.z=.254;g.add(tube);
  for(const x of [-r,r])box(g,.110,.062,.083,chrome,x,.143,.234,bare);

  let on=true;
  g.userData.setOn=value=>{
    on=Boolean(value);
    lamp.color.setScalar(on?1:.24);
  };
  g.userData.tick=dt=>{if(on)record.rotation.y+=dt*Math.PI*4/3;};
  MFM.anim.push(g.userData.tick);
  return g;
}

function buildMafia(){const W=10,D=8,H=3.2,hx=W/2,hz=D/2,L=makeLoc('mafia','in',5200,0,[-hx,-10.6,13.6,hz]),sh=new THREE.Group();L.g.add(sh);
  const flat=(w,d,x,z,c,y,down)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(c));p.rotation.x=down?Math.PI/2:-Math.PI/2;p.position.set(x,y||0,z);p.userData.keep=1;if(!down)p.receiveShadow=true;sh.add(p);};
  flat(W,D,0,0,'#5a3826');flat(W,D,0,0,'#3a2230',H,true);
  for(const [w,d,x,z] of[[W,.12,0,-hz+.06],[W,.12,0,hz-.06],[.12,D,-hx+.06,0],[.12,D,hx-.06,0]])box(sh,w,.16,d,'#c9a25a',x,H-.16,z,{ol:.01});   /* gold crown moulding: a clean edge where walls meet the ceiling */
  for(let i=-4;i<=4;i++)box(sh,.03,.006,D,'#3e2619',i*1.1,0,0,{ol:false});   /* floor boards */
  for(const [w,d,x,z] of[[W+.6,.3,0,-hz-.15],[W+.6,.3,0,hz+.15],[.3,D,-hx-.15,0],[.3,3.5,hx+.15,-2.25],[.3,.7,hx+.15,3.65]])box(sh,w,H,d,'#5b1f2e',x,0,z,{ol:false});box(sh,.3,H-2.7,3.8,'#5b1f2e',hx+.15,2.7,1.4,{ol:false});   /* (4 Dec: the arch twice as wide, z -0.5 to 3.3) */   /* the right wall has an arch to the Back Bar (z .3 to 2.7) */
  for(const [w,d,x,z] of[[W,.05,0,-hz+.03],[W,.05,0,hz-.03],[.05,D,-hx+.03,0],[.05,3.5,hx-.03,-2.25],[.05,.7,hx-.03,3.65]]){box(sh,w,1.0,d,'#2e1a14',x,0,z,{ol:false});box(sh,w+.02,.07,d+.04,'#c9a25a',x,.98,z,{ol:.01});}
  col(L,-hx-1,-hz-1,hx,-hz);col(L,-hx-1,hz,hx,hz+1);col(L,-hx-1,-hz,-hx,hz);col(L,hx,-hz,hx+.3,-.5);col(L,hx,3.3,hx+.3,hz);
  mfBuildRooms(L,sh,H);mfLamps(L);mfSitAndBar(L);
  /* the round table: green felt, gold rim, one leg */
  cyl(sh,1.32,1.32,.08,'#1f5d3f',0,.74,0,{seg:28});cyl(sh,1.36,1.36,.06,'#c9a25a',0,.7,0,{seg:28,ol:.012});cyl(sh,1.26,1.26,.12,'#6b4026',0,.6,0,{seg:28,ol:.01});cyl(sh,.16,.24,.7,'#2e1a14',0,0,0,{seg:12});cyl(sh,.55,.6,.06,'#2e1a14',0,0,0,{seg:16});
  L.seats=[];for(let i=0;i<MF_SEATS;i++){const a=i/MF_SEATS*Math.PI*2+Math.PI,x=Math.sin(a)*MF_R,z=Math.cos(a)*MF_R,c=buildFurn('chair','#7a1f2e');c.position.set(x*1.04,0,z*1.04);c.rotation.y=a+Math.PI;   /* (4 Dec fix, owner: the chairs faced away) seat towards the table */sh.add(c);
    L.seats.push({x:L.ox+x,z:L.oz+z,yaw:a+Math.PI});}
  col(L,-2.3,-2.3,2.3,2.3);   /* table and chairs: pets and people walk round them, not into them */
  /* one warm lamp low over the table (its light comes from the room light, moved there in mfRoomLight) */
  cyl(sh,.02,.02,.6,'#111111',0,H-.6,0,{ol:false});cyl(sh,.12,.55,.36,'#2a5a3a',0,H-.95,0,{seg:18,ol:.012});sph(sh,.14,null,0,H-.85,0,{mat:GLOW,ol:false,ws:12,hs:8});   /* (4 Dec) hung higher: above the people's heads */
  {const cone=new THREE.Mesh(new THREE.CylinderGeometry(.55,1.5,1.3,24,1,true),new THREE.MeshBasicMaterial({color:'#ffcf7a',transparent:true,opacity:.05,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));cone.scale.y=.7;cone.position.set(0,H-.95-.18-.455,0);cone.raycast=()=>{};sh.add(cone);L.cone=cone;}
  windowIn(sh,0,1.0,-hz+.02,0,'#8c1c2c');   /* 4 Dec (owner): the same window as everywhere else in the game */
  /* furniture: piano, fireplace, clock, coat rack, bookshelf, plants, sofa, rug */
  const put=(t,c,x,z,ry,s)=>{const f=buildFurn(t,c);f.position.set(x,0,z);f.rotation.y=ry||0;if(s)f.scale.setScalar(s);sh.add(f);return f;};
  if(typeof mfMPiano!=='function')put('piano','#1c1c26',-3.6,-3.68,0);put('shelf',null,-4.75,-.6,Math.PI/2);put('plant',null,-4.55,3.45,0);put('plant',null,4.55,-3.62,0);
  put('sofa','#9a2a3a',-4.5,1.2,Math.PI/2,.95);   /* the game's own sofa (4 Dec, owner: the Chesterfield had too many triangles and looked out of this game) */   /* back against the wall */
  {const r=put('rug','#4a1820',0,0,0);r.scale.set(1.45,1,1.45);r.position.y=.005;}
  col(L,-4.6,-4,-2.6,-3.15);col(L,1.6,-4,3.6,-3.0);col(L,4.45,-3.35,5,-2.45);col(L,-5,-1.2,-4.5,0);col(L,-5,.2,-4.05,2.2);col(L,-4.95,-2.45,-4.25,-1.75);
  /* the door back to the hallway */
  doorAt(sh,-2.6,hz,Math.PI,'#7a1f2e',false,true);
  L.cone.userData.keep=1;bake(sh,true,0,null,1.5);
  /* the club's own models (they move, glow or carry pictures, so they stay out of the merge) */
  const own=(m,x,y,z,ry)=>{m.position.set(x,y,z);m.rotation.y=ry||0;m.userData.keep=1;sh.add(m);return m;};
  own(mfMFireplace(),2.6,0,-3.67,0);if(typeof mfMPiano==='function')own(mfMPiano(),-3.6,0,-3.58,0).scale.setScalar(1.35);   /* sized to the people (they are 2.2 m with their big heads) */own(mfMClock(),4.71,0,-2.9,-Math.PI/2);own(mfMGramophone(),-4.6,0,-2.1,Math.PI/2);
  
  own(mfMPainting('wain-ginger-cat',.9,1.17),-hx+.01,1.95,1.2,Math.PI/2);own(mfMPainting('wain-fan-and-bow',.6,.45),-hx+.01,2.38,-2.1,Math.PI/2);own(mfMPainting('wain-at-the-play',1.12,.7),hx-.01,1.55,-1.6,-Math.PI/2);own(mfMPainting('ship',.9,.68),3.4,1.45,hz-.01,Math.PI);
  
  
  for(const [x,z,ry] of[[-hx+.01,-.1,Math.PI/2],[-hx+.01,2.55,Math.PI/2],[-.9,hz-.01,Math.PI],[1.9,hz-.01,Math.PI],[-1.6,-hz+.01,0],[1.5,-hz+.01,0]])own(mfMSconce(),x,0,z,ry);
  mfRoomSigns(sh);mfSconceLamps(L);
  inter(L,{x:-2.6,z:hz-1.0,r:1.4,icon:'🚪',label:'Back to the hallway',act:()=>mfExit()});
  inter(L,{x:0,z:0,rect:{x1:L.ox-1.4,x2:L.ox+1.4,z1:L.oz-1.4,z2:L.oz+1.4},r:1.7,icon:'🎩',label:()=>mfLabel(),pri:()=>true,act:()=>mfOpen()});
  L.botG=new THREE.Group();L.g.add(L.botG);
}
function mfEnter(){SFX.door();SFX.knock&&SFX.knock();fade(()=>{setLoc('mafia');const L=LOC.mafia;P.x=L.ox-.9;P.z=L.oz+2.7;P.yaw=.25;P.pitch=0;P.sit=null;bringFollowers();saveLocal();
  setTimeout(()=>{if(mfIn())showNote('🎩 The Velvet Room','Psst… welcome to the club. Tap the table to play Mafia with your friends (and a few shady regulars).',false,'🎩');},700);});}
function mfExit(){mfLeaveGame(true);SFX.door();fade(()=>{const L=LOC.apt3;setLoc('apt3');const [dx,side]=FLAT_POS[0];P.x=L.ox+dx;P.z=L.oz+side*(2.2-1.1);P.yaw=side<0?Math.PI:0;P.pitch=0;P.sit=null;bringFollowers();saveLocal();});}
function mfLabel(){const v=mfView();if(v&&v.ph!=='end'&&v.seats.some(s=>s.k===mfMe()))return'🎩 Your game';return v&&v.ph==='gather'?'🎩 Grab a seat! ('+Math.max(0,Math.ceil((v.t-realMs())/1000))+'s)':v&&v.ph==='lobby'?'🎩 Join the game':'🎩 Play Mafia';}
/* --- the view of the game: the host's own game, or the host's presence --- */
function mfHostView(){if(!MP.grp)return null;let best=null;for(const a of MP.peers.values()){const m=a.mf;if(!m||!m.h||a.loc!=='mafia'||!Array.isArray(m.s))continue;
    const mine=m.s.some(s=>s[0]===mfMe());if(!best||mine)best={a,m};if(mine)break;}
  if(!best)return null;const m=best.m;
  return{id:m.g,host:best.a.peer,hostNm:best.a.nm,ph:m.ph,t:m.t,d:m.d|0,seats:m.s.map(s=>({k:s[0],nm:s[1],b:!!s[2],al:!!s[3],r:s[4],how:s[5]==='v'?'v':s[5]==='n'?'n':null})),out:m.o||null,sv:!!m.sv,win:m.w||null,ck:m.ck||[],bc:m.bc||[],vt:m.vt||[],mp:m.mp||[],ev:m.ev||'',rd:m.rd||[],gb:Array.isArray(m.gb)?m.gb:[],hi:Array.isArray(m.hi)?m.hi.filter(x=>typeof x==='string').slice(0,20):[]};}
function mfView(){const G=MF.g;if(G)return{id:G.id,host:mfMe(),hostNm:S.name||'You',ph:G.ph,t:G.t,d:G.d,seats:G.seats,out:G.out,sv:G.sv,win:G.win,ck:G.ck,bc:G.bc,vt:Object.entries(G.vt),mp:Object.entries(G.np).filter(([k])=>mfSeat(G,k)&&mfSeat(G,k).r==='m'),ev:G.ev,rd:Object.keys(G.rd),gb:G.gb||[],hi:G.hi||[]};return mfHostView();}
function mfSeat(G,k){return G.seats.find(s=>s.k===k);}
/* --- opening the table --- */
function mfOpen(){audioInit();SFX.tap();const v=mfView();
  if(!v||v.ph==='end'&&!MF.g){mfNew();return;}
  if((v.ph==='lobby'||v.ph==='gather')&&!v.seats.some(s=>s.k===mfMe())){if(v.seats.filter(s=>!s.b).length>=MF_SEATS){toast('🎩 The table is full!',2.4);return;}MF.left=null;MF.mine={g:v.id,j:1,c:[]};MF.join=v.id;toast('🎩 You sit down. '+dnNm(v.hostNm)+' starts the game.',3);return;}
  mfUiShow(true);}
function mfNew(){const id=realMs().toString(36)+'-'+mfHash(mfMe()).toString(36);
  MF.g={id,ph:'lobby',t:0,d:0,seats:[{k:mfMe(),nm:S.name||'You',b:false,al:true,r:''}],np:{},vt:{},rd:{},out:null,sv:false,win:null,ck:[],bc:[],ev:'',bn:0,gb:[],n:0,rid:id};
  MF.left=null;MF.mine={g:id,c:[]};MF.join=id;MF.seen.clear();MF.log=[];SFX.pop();mfUiShow(true);}
function mfStart(){const G=MF.g;if(!G||G.ph!=='lobby')return;G.ph='gather';G.t=realMs()+MF_T.gather*1000;G.gb=[];mfGatherFill(G,realMs());SFX.ding();}
function mfPhase(G,ph){G.ph=ph;G.t=realMs()+MF_T[ph]*1000;if(ph==='night'){G.d++;G.np={};G.out=null;G.sv=false;}if(ph==='vote')G.vt={};if(ph==='day'){G.rd={};G.vt={};}
  if(ph==='night'||ph==='day')MF.botPlan=mfBotPlan(G,ph);}
/* --- the host's clock --- */
function mfHostTick(){const G=MF.g;if(!G)return;const now=realMs();
  /* joiners in the lobby; real players who left the room are ghosts (lobby: removed) */
  if(MP.grp){for(const a of MP.peers.values()){const m=a.mf;if((G.ph==='lobby'||G.ph==='gather')&&m&&m.j&&m.g===G.id&&a.loc==='mafia'&&!mfSeat(G,a.peer)&&G.seats.length<MF_SEATS)G.seats.push({k:a.peer,nm:a.nm,b:false,al:true,r:''});}
    for(const s of G.seats.slice())if(!s.b&&s.k!==mfMe()){const a=MP.peers.get(s.k),here=a&&a.loc==='mafia'&&a.mf&&a.mf.g===G.id;if(!here){if(G.ph==='lobby'||G.ph==='gather')G.seats.splice(G.seats.indexOf(s),1);else if(s.al){s.al=false;G.ev=dnNm(s.nm)+' left the table.';}}}}
  if(G.ph==='gather'){mfGatherFill(G,now);const late=(G.gb||[]).some(e=>now<e[2]+mfRoute(mfIdle(e[0],e[2]).spot,mfSeatPlace(e[1])).len/MF_WALK*1000);if(now>=G.t&&(!late||now>=G.t+12000))mfDeal(G);return;}   /* the round starts when every regular has sat down (12 s at most extra) */
  if(G.ph==='lobby'||G.ph==='end')return;
  /* gather real players' actions */
  for(const s of G.seats){if(s.b||!s.al)continue;const act=s.k===mfMe()?MF.act:(MP.peers.get(s.k)||{}).mf;if(!act)continue;
    if(G.ph==='night'&&s.r!=='t'&&typeof act.np==='string'&&mfSeat(G,act.np))G.np[s.k]=act.np;
    if(G.ph==='vote'&&typeof act.vt==='string'&&(act.vt==='skip'||mfSeat(G,act.vt)))G.vt[s.k]=act.vt;   /* 🙅 Skip counts as an answer (hunt 13 C02) */
    if(G.ph==='day'&&act.rd)G.rd[s.k]=1;}
  mfBotTick(G,now);
  const real=G.seats.filter(s=>!s.b&&s.al),done=G.ph==='night'?real.filter(s=>s.r!=='t').every(s=>G.np[s.k])&&G.seats.filter(s=>s.b&&s.al&&s.r!=='t').every(s=>G.np[s.k]):
    G.ph==='vote'?G.seats.filter(s=>s.al).every(s=>G.vt[s.k]):G.ph==='day'?real.length>0&&real.every(s=>G.rd[s.k]):false;
  if(done&&G.t-now>3000)G.t=now+3000;   /* everyone acted: 3 seconds and go */
  if(now<G.t)return;
  if(G.ph==='roles')mfPhase(G,'night');
  else if(G.ph==='night'){mfResolveNight(G);mfPhase(G,'dawn');}
  else if(G.ph==='dawn'){if(!mfWin(G))mfPhase(G,'day');}
  else if(G.ph==='day')mfPhase(G,'vote');
  else if(G.ph==='vote'){mfResolveVote(G);mfPhase(G,'verdict');}
  else if(G.ph==='verdict'){if(!mfWin(G))mfPhase(G,'night');}}
function mfResolveNight(G){const al=G.seats.filter(s=>s.al),maf=al.filter(s=>s.r==='m'),tally={};
  for(const m of maf){const t=G.np[m.k];if(t&&mfSeat(G,t)&&mfSeat(G,t).al&&mfSeat(G,t).r!=='m')tally[t]=(tally[t]||0)+1;}
  let tgt=null,best=0;for(const s of G.seats)if(tally[s.k]>best){best=tally[s.k];tgt=s.k;}
  const doc=al.find(s=>s.r==='d'),saved=doc&&G.np[doc.k];const det=al.find(s=>s.r==='c');
  if(det&&G.np[det.k]){const t=mfSeat(G,G.np[det.k]);if(t)G.ck.push([det.k,t.k,t.r==='m'?1:0]);}
  if(tgt&&saved===tgt){(G.hi=G.hi||[]).push('🩺 Round '+G.d+', night: the Doctor saved someone');G.sv=true;G.out=null;G.ev='The Mafia came for someone… but the Doctor saved them! 🩺';}
  else if(tgt){const s=mfSeat(G,tgt);s.al=false;s.how='n';(G.hi=G.hi||[]).push('👻 Round '+G.d+', night: '+dnNm(s.nm)+' was caught');G.out=tgt;G.ev=dnNm(s.nm)+' was caught by the Mafia! 👻';}
  else{G.out=null;G.ev='A quiet night. Nobody was caught.';}}
function mfResolveVote(G){const tally={};for(const [v,t] of Object.entries(G.vt)){const vs=mfSeat(G,v);if(vs&&vs.al&&t!=='skip')tally[t]=(tally[t]||0)+1;}
  let tgt=null,best=0,tie=false;for(const k in tally){if(tally[k]>best){best=tally[k];tgt=k;tie=false;}else if(tally[k]===best)tie=true;}
  if(!tgt||tie){G.out=null;const tn=Object.keys(tally).filter(k=>tally[k]===best).map(k=>{const q=mfSeat(G,k);return q?dnNm(q.nm).split(' ')[0]:'';}).filter(Boolean);G.ev=tie?'A tie between '+(tn.length>2?tn.slice(0,-1).join(', ')+' and '+tn[tn.length-1]:tn.join(' and '))+'! Nobody is voted out.':'Nobody is voted out.';return;}
  const s=mfSeat(G,tgt);s.al=false;s.how='v';(G.hi=G.hi||[]).push('🗳️ Round '+G.d+', vote: '+dnNm(s.nm)+' voted out'+(s.r==='m'?' (Mafia!)':' (not Mafia)'));G.out=tgt;G.ev=dnNm(s.nm)+' is voted out… and was '+(s.r==='m'?'MAFIA! 🎩':'NOT Mafia. 😬');}
function mfWin(G){const al=G.seats.filter(s=>s.al),m=al.filter(s=>s.r==='m').length,o=al.length-m;
  if(m===0)G.win='town';else if(m>=o)G.win='mafia';else return false;
  G.ph='end';G.t=realMs();G.ev=G.win==='town'?'The town wins! Every Mafia is caught. 🏮':'The Mafia wins! '+(m===1?'1 Mafia is':m+' Mafia are')+' still hiding and only '+o+' town '+(o===1?'player is':'players are')+' left, so the town can\'t outvote them. 🎩';return true;}
/* --- the bots: simple, seeded, a bit sneaky --- */
function mfBotPlan(G,ph){const plan=[];let n=0;
  for(const s of G.seats){if(!s.b||!s.al)continue;const r=(...k)=>mfRand(G.rid||G.id,G.d,ph,s.k,...k);
    if(ph==='night'&&s.r!=='t')plan.push({at:G.t-MF_T.night*1000+4000+r('w')*14000,k:s.k,kind:'np'});
    if(ph==='day'){const lines=1+Math.floor(r('n')*3);for(let i=0;i<lines;i++)plan.push({at:G.t-MF_T.day*1000+3000+r('t',i)*(MF_T.day-8)*1000,k:s.k,kind:'say',i});}}
  return plan.sort((a,b)=>a.at-b.at);}
function mfSuspect(G,s,salt){const al=G.seats.filter(x=>x.al&&x.k!==s.k);if(!al.length)return null;
  if(s.r==='m'){const t0=al.filter(x=>x.r!=='m'),bots=t0.filter(x=>x.b),t=G.d<=1&&bots.length?bots:t0.length?t0:al;   /* (owner 5 Dec: 'why am I always killed first') the Mafia bots never catch a real player on the first night, and pick real players less after */
    const w=t.map(x=>x.b?1:.45),sum=w.reduce((a,b)=>a+b,0);let r=mfRand(G.rid||G.id,G.d,salt,s.k)*sum;for(let i=0;i<t.length;i++){r-=w[i];if(r<0)return t[i].k;}return t[t.length-1].k;}
  if(s.r==='c'){const hit=G.ck.find(c=>c[0]===s.k&&c[2]&&mfSeat(G,c[1])&&mfSeat(G,c[1]).al);if(hit)return hit[1];}
  /* townsfolk: whoever was accused most today, else someone random (not the ones the detective cleared) */
  const acc={};for(const b of G.bc)if(b[3]&&(b[4]==='acc'||b[4]==='acc3'))acc[b[3]]=(acc[b[3]]||0)+(b[4]==='acc3'?3:1);for(const b of G.bc)if(b[3]&&b[4]==='clr')acc[b[3]]=(acc[b[3]]||0)-3;for(const [d,t,w] of MF.hacc)if(d===G.d)acc[t]=(acc[t]||0)+w;let best=null,bv=0;for(const x of al)if((acc[x.k]||0)>bv){bv=acc[x.k];best=x.k;}
  if(best&&mfRand(G.rid||G.id,G.d,salt,s.k,'f')<.7)return best;
  return al[Math.floor(mfRand(G.rid||G.id,G.d,salt,s.k,'r')*al.length)].k;}
function mfBotTick(G,now){if(!MF.botPlan)return;
  while(MF.botPlan.length&&MF.botPlan[0].at<=now){const p=MF.botPlan.shift(),s=mfSeat(G,p.k);if(!s||!s.al)continue;
    if(p.kind==='np'&&G.ph==='night'){const al=G.seats.filter(x=>x.al&&x.k!==s.k);
      if(s.r==='m')G.np[s.k]=mfSuspect(G,s,'night');
      else if(s.r==='d')G.np[s.k]=mfRand(G.rid||G.id,G.d,s.k,'self')<.35?s.k:al[Math.floor(mfRand(G.rid||G.id,G.d,s.k,'doc')*al.length)].k;
      else if(s.r==='c'){const un=al.filter(x=>!G.ck.some(c=>c[0]===s.k&&c[1]===x.k));const L=un.length?un:al;G.np[s.k]=L[Math.floor(mfRand(G.rid||G.id,G.d,s.k,'det')*L.length)].k;}}
    if(p.kind==='say'&&G.ph==='day'){const tgt=mfSuspect(G,s,'say'+p.i),r=mfRand(G.rid||G.id,G.d,s.k,'line',p.i);
      const hit=s.r==='c'&&G.ck.find(c=>c[0]===s.k&&mfSeat(G,c[1])&&mfSeat(G,c[1]).al);
      if(hit&&p.i===0&&r<.75){G.bc.push([++G.bn,s.k,hit[2]?12:13,hit[1],hit[2]?'acc3':'clr']);if(G.bc.length>10)G.bc.shift();continue;}   /* the detective speaks up (and the town listens) */
      let cat,kind='';if(p.i===0&&G.out&&r<.4){cat=6;}else if(r<.55){cat=0;kind='acc';}else if(r<.7){cat=1;}else if(r<.85){cat=3;}else{cat=4;}
      const list=MF_PH[cat][1];let pi=Math.floor(mfRand(G.rid||G.id,G.d,s.k,'pi',p.i)*list.length);if(cat===0&&(pi===12||pi===13)&&s.r!=='m')pi-=4;   /* only the real Detective (or a bluffing Mafia) says "I checked" */
      G.bc.push([++G.bn,s.k,cat*100+pi,list[pi].includes('{p}')?tgt:null,kind]);if(G.bc.length>10)G.bc.shift();}}
  if(G.ph==='vote'){for(const s of G.seats)if(s.b&&s.al&&!G.vt[s.k]&&now>G.t-MF_T.vote*1000+2500+mfRand(G.rid||G.id,G.d,s.k,'vw')*9000)G.vt[s.k]=mfSuspect(G,s,'vote');}}
/* --- what I send online --- */
function mfStamp(st){if(!mfIn()){st.mf=null;return;}const G=MF.g;
  if(G){st.mf={g:G.id,h:1,ph:G.ph,t:G.t,d:G.d,s:G.seats.map(s=>s.how?[s.k,s.nm,s.b?1:0,s.al?1:0,s.r,s.how]:[s.k,s.nm,s.b?1:0,s.al?1:0,s.r]),o:G.out,sv:G.sv?1:null,w:G.win,ck:G.ck,bc:G.bc,vt:Object.entries(G.vt),
    mp:Object.entries(G.np).filter(([k])=>(mfSeat(G,k)||{}).r==='m'),ev:G.ev,rd:Object.keys(G.rd),gb:G.gb||[],hi:G.hi||[],c:MF.mine.c};return;}
  if(MF.join){const a=MF.act||{};st.mf={g:MF.join,j:1,np:a.np||null,vt:a.vt||null,rd:a.rd?1:null,c:MF.mine.c};return;}
  st.mf=null;}
function mfFields(a,pr){const m=pr.mf;a.mf=m&&typeof m==='object'&&typeof m.g==='string'?m:null;}
/* --- my actions (the host acts through MF.act too) --- */
MF.act={};
function mfAct(kind,v){const view=mfView();if(!view)return;const me=view.seats.find(s=>s.k===mfMe());if(!me||!me.al){toast('👻 Ghosts can only watch (and say Boo).',2.4);return;}
  if(kind==='np'||kind==='vt'){const b=$('mfBanner');if(b&&!b.classList.contains('say'))b.className='';}   /* the phase's ask goes once you answered it */
  if(kind==='np'){if(view.ph!=='night'||me.r==='t')return;MF.act.np=v;SFX.tap();}
  else if(kind==='vt'){if(view.ph!=='vote')return;MF.act.vt=v;SFX.tap();}
  else if(kind==='rd'){if(view.ph!=='day')return;MF.act.rd=1;SFX.tap();}
  mfUiDraw(true);}
function mfSay(pi,tgt){const view=mfView();if(!view)return;const me=view.seats.find(s=>s.k===mfMe());if(!me)return;
  const cat=Math.floor(pi/100);if(!me.al&&cat!==MF_GHOST_CAT){toast('👻 Ghosts can only use the Ghost phrases.',2.2);return;}if(me.al&&cat===MF_GHOST_CAT)return;
  if(view.ph==='night'&&me.al){toast('🤫 Shh, it\'s night. Talk in the morning!',2.2);return;}
  if(performance.now()-MF.lastAct<1200)return;MF.lastAct=performance.now();
  MF.n++;MF.mine.c.push([MF.n,pi,tgt||null]);if(MF.mine.c.length>4)MF.mine.c.shift();SFX.talk();MF.ui.need=null;mfUiDraw(true);}
function mfLeaveGame(quiet){const v0=mfView();if(v0)MF.left=v0.id;if(MF.g&&MF.g.ph!=='end'&&MF.g.ph!=='lobby'&&!quiet)toast('🎩 You left the game.',2);MF.g=null;MF.join=null;MF.act={};MF.mine={c:[]};MF.botPlan=null;mfUiShow(false);}
/* --- the tick --- */
function mfTick(dt){if(!LOC.mafia)return;
  if(!mfIn()){if(MF.g||MF.join)mfLeaveGame(true);return;}
  mfHostTick();const v=mfView();
  if(MF.join&&!MF.g&&(!v||v.id!==MF.join)){if(v&&v.ph!=='lobby'){}else if(!v){MF.join=null;toast('🎩 The game ended (the host left the table).',3);mfUiShow(false);}}
  /* the game left me out (lobby full) or a new game: drop my join */
  if(v&&v.id!==MF.lastId){MF.lastId=v.id;MF.act={};MF.seen.clear();MF.log=[];MF.coinDone=false;}
  if(v&&v.ph==='roles'&&MF.lastPh!=='roles'){MF.coinDone=false;MF.log=[];}
  if(v&&v.ph!==MF.lastPh){mfPhaseFx(v,MF.lastPh);MF.lastPh=v.ph;if(v.ph==='night'||v.ph==='vote'||v.ph==='day'){MF.act={};}}
  const seated=v&&MF.left!==v.id&&v.seats.some(s=>s.k===mfMe());
  if(seated&&!$('mfUi'))mfUiShow(true);
  if(seated){const i=v.seats.findIndex(s=>s.k===mfMe()),s=LOC.mafia.seats[i];const L=LOC.mafia,gm=mfGameOn(v),bk=gm?-.04:.2,bx=s&&s.x+(s.x-L.ox)*bk,bz=s&&s.z+(s.z-L.oz)*bk;   /* (owner 5 Dec) in a game you see from your own eyes, in your chair */   /* the eye sits a little back and up from the chair, so the whole table and the faces round it fit beside the panel */
    if(s&&gm){const b=s.yaw+Math.PI,k=v.id+':'+i;if(MF.lookK!==k){MF.lookK=k;P.yaw=b;P.pitch=-.24;}let d=P.yaw-b;d=Math.atan2(Math.sin(d),Math.cos(d));if(!TOUCHY&&MF.mx!=null){const dz=u=>Math.sign(u)*Math.max(0,Math.abs(u)-.18)/.32,ty=-dz(MF.mx-.5)*1.3,tp=-.24-dz(MF.my-.5)*.35;d=lerp(d,ty,.08);P.pitch=lerp(P.pitch,tp,.08);}   /* (owner 6 Dec) on a PC the view follows the mouse: move it to a side to look there, the middle keeps the table; no button to hold */
    P.yaw=b+clamp(d,-1.35,1.35);P.pitch=clamp(P.pitch,-.8,.35);}   /* (owner 6 Dec) drag to look around from your chair (the friends beside you too); it starts facing the table */
    if(s&&v.ph==='end'&&MF.endCam!==v.id+':'+v.d){MF.endCam=v.id+':'+v.d;P.yaw=s.yaw+Math.PI-(innerWidth>innerHeight?.32:0);P.pitch=-.3;}   /* the result: back to the table view beside the panel */
    if(s&&(!P.sit||Math.abs(P.sit.x-bx)>.01||Math.abs(P.sit.z-bz)>.01)){P.sit={x:bx,z:bz,yaw:s.yaw+Math.PI,h:gm?1.38:1.42,tg:MF_LEAVE_T};P.x=bx;P.z=bz;if(!MF.satOnce){P.yaw=s.yaw+Math.PI-(innerWidth>innerHeight?.32:0);P.pitch=-.3;MF.satOnce=true;}}}else MF.satOnce=false;
  mfNpcs(v,dt);mfChat(v);mfBubbles(dt);mfSheepTick(dt);if($('mfUi'))mfUiDraw(false);mfPlay(v);}
/* 🎬 a big banner for every new phase, so a kid always knows what just happened (4 Dec, owner: "needs to be much better") */
/* 🐑 counting sheep (owner 6 Dec: "work on it better"): sheep trot in one by one and hop the fence; tap a sheep while it is in the air to count it.
   Every 5 counted = a star. Gaps and speed change from sheep to sheep; it gets a little quicker. Only you see it (nothing shared). */
const SH={on:false,t:0,next:.6,n:0,live:[],els:[]};
function mfSheepCnt(){const L=$('mfLids');if(!L)return;const c=MF.sheep||0;L.querySelector('.cnt b').textContent=c;L.querySelector('.cnt .go').textContent=Math.floor(c/5);L.querySelector('.cnt .pips').innerHTML='<u></u>'.repeat(c%5)+'<s></s>'.repeat(5-c%5);}
let SH_RAF=0;function mfSheepRaf(ts){requestAnimationFrame(mfSheepRaf);const t=ts/1000,dt=SH_RAF?t-SH_RAF:0;SH_RAF=t;mfSheepStep(dt);}requestAnimationFrame(mfSheepRaf);   /* (owner 6 Dec: the sheep looked laggy) every screen frame, not the game's step */
addEventListener('mousemove',e=>{if(TOUCHY)return;MF.mx=e.clientX/innerWidth;MF.my=e.clientY/innerHeight;});
function mfSheepTick(dt){if(performance.now()/1000-SH_RAF>.25)mfSheepStep(dt);}
function mfSheepStep(dt){const L=$('mfLids');if(!L)return;const on=document.body.classList.contains('mfSleep');dt=Math.min(.05,dt);
  if(!on){if(SH.on){SH.on=false;for(const q of SH.live)q.el.remove();SH.live=[];}return;}if(!SH.on){SH.on=true;SH.t=0;SH.next=.6;const gid=(mfView()||{}).id;if(SH.gid!==gid){SH.gid=gid;MF.sheep=0;}mfSheepCnt();}
  SH.t+=dt;const fld=L.querySelector('.fld');if(!fld)return;const W=fld.clientWidth,H=fld.clientHeight,ph=innerHeight<500;
  if(SH.t>=SH.next&&SH.live.length<3){const k=SH.n++,el=document.createElement('button');el.className='sh';el.type='button';el.textContent='🐑';fld.appendChild(el);
    SH.live.push({el,u:0,T:Math.max(2.4,4.4-k*.06)*(1+((k*7)%5-2)*.06),k,hit:false});SH.next=SH.t+.7+((k*37)%10)/10*1.0;}   /* the next one comes a little sooner or later */
  for(let i=SH.live.length-1;i>=0;i--){const q=SH.live[i];q.u+=dt/q.T;const x=-.02+q.u*1.1,a=(x-.4)/.2,jh=(ph?.8:.8)*H,y=a>0&&a<1?Math.sin(a*Math.PI)*jh:Math.abs(Math.sin(q.u*40))*(ph?3:5);q.air=a>.12&&a<.88;
    q.el.style.transform=`translate(${(x*W).toFixed(1)}px,${(-y).toFixed(1)}px) rotate(${a>0&&a<1?(-18+a*36):0}deg)`;q.el.classList.toggle('air',q.air&&!q.hit);if(q.u>=1){q.el.remove();SH.live.splice(i,1);}}}
function mfSheepTap(e){const b=e.target.closest('.sh');if(!b)return;e.preventDefault();const q=SH.live.find(o=>o.el===b);if(!q||q.hit)return;const L=$('mfLids'),pf=document.createElement('span');pf.className='pf';pf.style.left=e.clientX+'px';pf.style.top=e.clientY+'px';
  if(q.air){q.hit=true;b.classList.add('got');L.classList.add('shGot');MF.sheep=(MF.sheep||0)+1;mfSheepCnt();SFX.pop();pf.textContent='+1';pf.classList.add('ok');if(MF.sheep%5===0){const w=document.createElement('div');w.className='ms';w.textContent='⭐ +1 star!';L.appendChild(w);SFX.yay();setTimeout(()=>w.remove(),1600);}}
  else{SFX.tap();pf.textContent=q.u<.5?'Wait for the jump!':'Too late!';pf.classList.add('no');}L.appendChild(pf);setTimeout(()=>pf.remove(),900);}
function mfCardMs(v){const k=v.id+':'+v.t;if(MF.cardK!==k){MF.cardK=k;MF.cardAt=performance.now()-clamp(realMs()-v.t,0,4000);}return performance.now()-MF.cardAt;}   /* (owner 6 Dec: the role card kept flipping) the card's age counts on this device's own clock from the moment it first showed, so a redraw never starts the flip again */
function mfBanner(icon,big,small,cls){let b=$('mfBanner');if(!b){b=document.createElement('div');b.id='mfBanner';document.body.appendChild(b);}
  b.className='show '+(cls||'');b.innerHTML=`<div class="mfBI">${icon}</div><div class="mfBB">${big}</div>${small?`<div class="mfBS">${small}</div>`:''}`;clearTimeout(MF.banT);MF.banT=setTimeout(()=>{b.className=cls||'';},2300);}   
function mfPhaseFx(v,was){const me=v.seats.find(s=>s.k===mfMe());if(!me)return;MF.bubbles=[];MF.ui.need=null;MF.react=null;MF.arrow=null;   /* a new phase: old speech bubbles and an open 'Who?' picker go */
  {const R=me.r&&MF_ROLES[me.r],nm=k=>{const s=v.seats.find(x=>x.k===k);return s?esc(dnNm(s.nm)):'';};
    if(v.ph==='roles'&&R)mfBanner(R.i,'You are the '+R.n+'!',R.t,'role');
    else if(v.ph==='night')mfBanner('🌙','Night falls…',!me.al?'You watch from the shadows 👻':me.r==='t'?'Close your eyes. Shh!':me.r==='m'?'Mafia, pick who to catch!':me.r==='d'?'Doctor, who will you protect?':'Detective, who will you check?','night');
    else if(v.ph==='dawn')mfBanner(v.out?'👻':v.sv?'🩺':'🌅','Good morning!',esc(v.ev),'dawn');
    else if(v.ph==='vote')mfBanner(me.al?'🗳️':'👻',me.al?'Vote time!':'The others vote',!me.al?'You watch from the shadows 👻':me.r==='m'?'Vote someone out. Don\'t get caught! 🤫':'Who is the Mafia? Tap them!','vote');
    else if(v.ph==='verdict'&&!v.out)mfBanner('🤷',/tie/i.test(v.ev||'')?'TIE!':'Nobody is out',esc(v.ev),'verdict');   /* a vote-out is told by the big stamp over the person; a tie gets the strip */
    else if(v.ph==='end'){const b=$('mfBanner');if(b)b.className='';mfReveal(v,me);}if(v.ph==='end'&&(me.r==='m')===(v.win==='mafia'))mfConfetti();}
  if(v.ph==='roles'){SFX.yay();}
  if(v.ph==='gather'){SFX.ding();}
  if(v.ph==='night'){SFX.door();}
  if(v.ph==='dawn'){if(v.out===mfMe())SFX.no();else SFX.ding();}
  if(v.ph==='verdict')SFX.pop();
  if(v.ph==='end'){const won=me&&(v.win==='town'?me.r!=='m':me.r==='m');if(won)SFX.yay();else SFX.no();
    if(!MF.coinDone&&S){MF.coinDone=true;S.mf=S.mf||{day:0,n:0};if(S.mf.day!==S.day){S.mf.day=S.day;S.mf.n=0;}if(S.mf.n<3){const c=won?20:5;S.mf.n++;S.coins+=c;popText('+'+c+' 🪙','coin');change();}}}}

/* ================= 🎷🃏 4 Dec (owner): the club grows: the Back Bar through an arch in the Velvet Room's right wall, and the Card Room behind the bar.
   The regulars hang about in all three rooms before a game; at Start they walk to the empty chairs (10 s countdown; real players can grab a seat). ================= */
const MF_VH=[4.35,1.5],MF_BH=[5.9,1.5],MF_BCH=[8.7,-3.4],MF_CH=[8.7,-5.0],MF_RING=2.75,MF_WALK=1.25,MF_SLOT=45000;
const mfFace=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);function mfRoomOf(x,z){return x<5?'V':z<-4.3?'C':'B';}
/* where the regulars hang out. [x,z,ry,pose,h,via,group] — pose s=sit t=stand; h = seat height; via = the way into a spot behind a table;
   group = people in the same group face each other and chat (4 Dec, owner: "they need to interact with each other") */
const MF_GRP={fire:[2.6,-2.95],gram:[-4.1,-2.1],door:[-.6,2.6],trio:[8.55,-1.25],juke:[6.4,3.1],dart:[8.8,-10.3],bar:[12.2,0],booth1:[8.2,3.3],booth2:[10.55,3.3],sofa:[-3.6,1.2]};
const MF_SPOTS=[
  [-4.22,.8,Math.PI/2,'s',0,null,'sofa'],[-4.22,1.62,Math.PI/2,'s',0,null,'sofa'],[2.05,-2.6,0,'t',0,null,'fire'],[3.15,-2.55,0,'t',0,null,'fire'],[-3.75,-1.55,0,'t',0,null,'gram'],[-3.55,-2.6,0,'t',0,null,'gram'],
  [-1.05,3.3,0,'t',0,null,'door'],[-.15,3.35,0,'t',0,null,'door'],[3.6,-.4,mfFace(3.6,-.4,0,0),'t',0,null,null],
  [11.1,-1.8,Math.PI/2,'s',.3,[[10.35,-1.8]],'bar'],[11.1,-.6,Math.PI/2,'s',.3,[[10.35,-.6]],'bar'],[11.1,.6,Math.PI/2,'s',.3,[[10.35,.6]],'bar'],[11.1,1.8,Math.PI/2,'s',.3,[[10.35,1.8]],'bar'],
  [7.6,3.25,Math.PI/2,'s',0,[[7.6,2.35]],'booth1'],[8.8,3.25,-Math.PI/2,'s',0,[[8.8,2.35]],'booth1'],[10.0,3.25,Math.PI/2,'s',0,[[10.0,2.35]],'booth2'],[11.15,3.25,-Math.PI/2,'s',0,[[10.45,2.4],[11.15,2.4]],'booth2'],
  [6.0,2.35,0,'t',0,null,'juke'],[6.85,2.3,0,'t',0,null,'juke'],[8.0,-1.2,0,'t',0,null,'trio'],[8.85,-1.75,0,'t',0,null,'trio'],[8.95,-.75,0,'t',0,null,'trio'],
  [9.55,-4.95,0,'t',0,[[8.7,-5.4]],'dart'],[11.0,-6.5,0,'t',0,[[8.7,-5.4]],'dart']].map(([x,z,ry,pose,h,via,grp])=>{
    if(pose==='t'&&grp){const c=MF_GRP[grp];ry=mfFace(x,z,c[0],c[1]);}return{x,z,ry,pose,h,room:mfRoomOf(x,z),ra:Math.atan2(x,z),via:via||[],grp};});
const mfRing=a=>[Math.sin(a)*MF_RING,Math.cos(a)*MF_RING];
function mfArc(pts,a1,a2){let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;const n=Math.ceil(Math.abs(d)/.4);for(let i=1;i<n;i++)pts.push(mfRing(a1+d*i/n));}
const MF_AH=Math.atan2(MF_VH[0],MF_VH[1]);
/* the way from one place to another: round the table (never across it) and through the arches */
function mfRoute(A,B){const pts=[[A.x,A.z]];if(A.via)for(let i=A.via.length-1;i>=0;i--)pts.push(A.via[i]);
  if(A.room===B.room){if(A.room==='V'){pts.push(mfRing(A.ra));mfArc(pts,A.ra,B.ra);pts.push(mfRing(B.ra));}}
  else{if(A.room==='V'){pts.push(mfRing(A.ra));mfArc(pts,A.ra,MF_AH);pts.push(mfRing(MF_AH),MF_VH,MF_BH);}
    else if(A.room==='C')pts.push(MF_CH,MF_BCH);
    if(B.room==='V'){pts.push(MF_BH,MF_VH,mfRing(MF_AH));mfArc(pts,MF_AH,B.ra);pts.push(mfRing(B.ra));}
    else if(B.room==='C')pts.push(MF_BCH,MF_CH);}
  if(B.via)pts.push(...B.via);pts.push([B.x,B.z]);let len=0;const seg=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(l);len+=l;}return{pts,seg,len};}
function mfAlong(R,d){for(let i=0;i<R.seg.length;i++){if(d<=R.seg[i]||i===R.seg.length-1){const a=R.pts[i],b=R.pts[i+1],k=R.seg[i]?Math.min(1,d/R.seg[i]):1;return{x:a[0]+(b[0]-a[0])*k,z:a[1]+(b[1]-a[1])*k,ry:Math.atan2(b[0]-a[0],b[1]-a[1])};}d-=R.seg[i];}return{x:R.pts[0][0],z:R.pts[0][1],ry:0};}
function mfPerm(s){const r=seeded(mfHash('mfidle'+s)),a=MF_SPOTS.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function mfSeatPlace(c){const a=c/MF_SEATS*Math.PI*2+Math.PI;return{x:Math.sin(a)*MF_R,z:Math.cos(a)*MF_R,ry:a+Math.PI,pose:'s',h:0,room:'V',ra:a};}
/* where regular i is at time t when nothing else is going on: a spot per 45 s slot (staggered per person), walking between them */
function mfIdle(i,t){const s=Math.floor((t-i*2600)/MF_SLOT),st=s*MF_SLOT+i*2600,A=MF_SPOTS[mfPerm(s-1)[i]],B=MF_SPOTS[mfPerm(s)[i]];
  if(A===B)return{x:B.x,z:B.z,ry:B.ry,pose:B.pose,h:B.h,spot:B};const R=mfRoute(A,B),d=(t-st)/1000*MF_WALK;
  if(d>=R.len)return{x:B.x,z:B.z,ry:B.ry,pose:B.pose,h:B.h,spot:B};const p=mfAlong(R,Math.max(0,d));return{x:p.x,z:p.z,ry:p.ry,pose:'w',h:0,spot:B};}
/* a regular walking from where he was to a chair (from the host's list), or back from a chair */
function mfWalk(from,to,t0,t){const R=mfRoute(from,to),d=(t-t0)/1000*MF_WALK;if(d>=R.len)return{x:to.x,z:to.z,ry:to.ry,pose:to.pose,h:to.h,done:1};const p=mfAlong(R,Math.max(0,d));return{x:p.x,z:p.z,ry:p.ry,pose:'w',h:0};}
function mfNpcState(i,now,v){const nm=MF_BOTS[i][0];
  const g=v&&v.gb&&v.gb.find(e=>e[0]===i),seat=v?v.seats.findIndex(s=>s.b&&s.nm===nm):-1;
  if(g||seat>=0){const c=g?g[1]:seat,t0=g?g[2]:0,to=mfSeatPlace(c);if(now<t0)return mfIdle(i,now);const st=g?mfWalk(mfIdle(i,t0).spot,to,t0,now):Object.assign({done:1},to);st.game=1;st.chair=c;return st;}
  const r=MF.rel[i];if(r){const to=mfIdle(i,r.t).spot,st=mfWalk(r.from,to,r.t,now);if(!st.done)return st;if(now-r.t>MF_SLOT)delete MF.rel[i];}
  return mfIdle(i,now);}
/* the host picks the regulars closest to the table for the empty chairs, one after another */
function mfGatherFill(G,now){const r=G.seats.length;G.gb=(G.gb||[]).filter(e=>e[1]>=r);const used=new Set(G.gb.map(e=>e[0]));let k=0;
  for(let c=r;c<MF_SEATS;c++){if(G.gb.some(e=>e[1]===c))continue;let best=-1,bd=1e9;for(let i=0;i<MF_BOTS.length;i++){if(used.has(i))continue;const sp=mfIdle(i,now).spot,d=mfRoute(sp,mfSeatPlace(c)).len;if(d<bd){bd=d;best=i;}}
    if(best<0)break;used.add(best);G.gb.push([best,c,now+400+k*1100]);k++;}}
function mfDeal(G){G.n=(G.n||0)+1;G.rid=G.id+'.'+G.n;G.d=0;G.hi=[];
  for(const e of G.gb.slice().sort((a,b)=>a[1]-b[1]))G.seats.push({k:'b'+e[0],nm:MF_BOTS[e[0]][0],b:true,al:true,r:''});
  const roles=['m','m','d','c','t','t','t'],order=G.seats.map((s,i)=>[mfRand(G.rid,'role',i),i]).sort((a,b)=>a[0]-b[0]);
  order.forEach(([,i],j)=>{if(G.seats[i])G.seats[i].r=roles[j];});mfPhase(G,'roles');}
/* 🛑 the host ends the game: back to the table with the real players, so others can join again */
function mfEndGame(){const G=MF.g;if(!G)return;G.seats=G.seats.filter(s=>!s.b).map(s=>Object.assign(s,{al:true,r:'',how:null}));G.ph='lobby';G.t=0;G.d=0;G.gb=[];G.np={};G.vt={};G.rd={};G.out=null;G.sv=false;G.win=null;G.ck=[];G.bc=[];G.ev='';MF.botPlan=null;MF.act={};SFX.pop();}
/* the people: 8 regulars and the barman, drawn the same for everyone (shared clock + the host's list) */
function mfNpcs(v,dt){const L=LOC.mafia,now=realMs();if(!L.npc){L.npc=[];MF_BOTS.forEach((b,i)=>{const p=makePerson(Object.assign({},DEFAULT_LOOK,{skin:b[1],hair:b[2],style:b[3],hat:b[4],hatc:b[5]||'#1c1c26',top:b[6],bottom:'#4a3d5c',shoes:'#2e2347',outfit:'sweater',nohat:true}));bakePerson(p);p.ghost=false;L.botG.add(p.root);L.npc.push(p);});
    const bm=makePerson(Object.assign({},DEFAULT_LOOK,{skin:'#e0a77a',hair:'#2a1a10',style:'short',hat:'none',top:'#f4ead2',bottom:'#1c1c26',shoes:'#111111',outfit:'sweater',nohat:true}));bakePerson(bm);bm.root.position.set(12.7,.42,0);box(L.botG,.55,.42,5,'#3a2216',12.7,0,0,{ol:false});bm.root.rotation.y=-Math.PI/2;L.botG.add(bm.root);L.barman=bm;box(bm.arms[0],.16,.03,.12,'#ffffff',0,-.62,.02,{ol:.004});}   /* his cleaning cloth */
  const inGame=new Set();MF.npcPos=MF.npcPos||[];
  L.npc.forEach((p,i)=>{const st=mfNpcState(i,now,v);if(st.game)inGame.add(i);
    if(MF.wasIn&&MF.wasIn.has(i)&&!st.game){const q=MF.npcPos[i]||st;MF.rel[i]={from:{x:q.x,z:q.z,room:mfRoomOf(q.x,q.z),ra:Math.atan2(q.x,q.z)},t:now};}   /* got up from the table: walks back */
    const seat=st.game&&st.done&&v?v.seats.find(s=>s.b&&s.nm===MF_BOTS[i][0]):null,ghost=!!(seat&&!seat.al);
    if(p.ghost!==ghost){p.ghost=ghost;p.root.traverse(o=>{if(o.isMesh&&o.material){if(!o.material.userData.mfOwn){o.material=o.material.clone();o.material.userData.mfOwn=1;}if(o.material.color){if(!o.material.userData.mfC)o.material.userData.mfC=o.material.color.clone();o.material.color.copy(o.material.userData.mfC);if(ghost)o.material.color.lerp(_mfGhostC,.9);}o.material.transparent=ghost;o.material.opacity=ghost?.82:1;o.material.depthWrite=true;if(o.material.emissive){if(!o.material.userData.mfE)o.material.userData.mfE=o.material.emissive.clone();o.material.emissive.copy(ghost?_mfGhostE:o.material.userData.mfE);}if(o.material.side===THREE.BackSide){if(o.userData.mfV==null)o.userData.mfV=o.visible;o.visible=ghost?false:o.userData.mfV;}}});}   /* (critic 68) a ghost is one clean shape: no outline shell showing through */
    p.root.visible=Math.hypot(L.ox+st.x-P.x,L.oz+st.z-P.z)>(document.body.classList.contains('mfGame')?2.2:.75);   /* a regular walking through you is not drawn in your face */
    const sit=st.pose==='s',walk=st.pose==='w';p.root.position.set(st.x,(sit?-.07+st.h:0)+(ghost?.15+.05*Math.sin(performance.now()/500+i):0),st.z);
    p.root.rotation.y=walk?st.ry:lerpAngle(p.root.rotation.y,st.ry,.2);animPerson(p,dt,walk,1);if(sit){sitPose(p);p.b.position.y=0;}
    p.head.rotation.x*=.8;MF.npcPos[i]={x:st.x,z:st.z,sit,grp:!walk&&!st.game&&st.spot?st.spot.grp:null,p};});
  MF.wasIn=inGame;
  /* 🗣️ people in the same group chat: one talks (hands moving, head nodding), the others listen, now and then they all laugh */
  {const t=now/1000,grps={};MF.npcPos.forEach((q,i)=>{if(q&&q.grp)(grps[q.grp]=grps[q.grp]||[]).push(i);});
    for(const g in grps){const m=grps[g];if(m.length<2&&g!=='bar')continue;const turn=Math.floor(t/2.8+mfHash(g)%7),sp=m[turn%m.length],laugh=(turn%5)===4;
      for(const i of m){const p=MF.npcPos[i].p,talk=i===sp;
        if(laugh){p.head.rotation.x=-.18+.08*Math.sin(t*14);p.b.position.y+=.015*Math.abs(Math.sin(t*14));}
        else if(talk){p.arms[0].rotation.x=-.7+.35*Math.sin(t*6.5);p.arms[1].rotation.x=-.4+.25*Math.sin(t*5.1+1);p.head.rotation.x=.06*Math.sin(t*7);}
        else{p.head.rotation.x=.05+.04*Math.sin(t*1.3+i);p.head.rotation.z=.08*Math.sin(t*.7+i);}}}}
  if(L.barman){const B=L.barman,ph=performance.now()/1000,nowBar=gameMs(),sv=nowBar-(MF.served||0)<2600||[...MP.peers.values()].some(a=>a.loc==='mafia'&&a.bar&&nowBar-a.bar<2600);   /* he wipes the counter with a cloth, looks up at the room; serving, he holds the glass out */
    B.arms[0].rotation.x=sv?-1.5:-1.05+.06*Math.sin(ph*5);B.arms[0].rotation.z=sv?0:.32*Math.sin(ph*2.6);B.arms[1].rotation.x=sv?-1.2:-.25;B.arms[1].rotation.z=0;B.head.rotation.x=sv?0:.28+.05*Math.sin(ph*2.6);B.head.rotation.y=sv?0:.3*Math.sin(ph*.35);}   /* he wipes a glass; serving, he holds it up */
  /* 💬 now and then a regular who is not at the table says something (seeded, so everyone sees the same) */
  const k=Math.floor(now/4200);if(k!==MF.chatK){MF.chatK=k;const gs=MF.npcPos.map((q,j)=>q&&q.grp?j:-1).filter(j=>j>=0),i=gs.length&&mfHash('mfg'+k)%3?gs[Math.floor(now/2800+mfHash(MF.npcPos[gs[0]].grp)%7)%gs.length]:mfHash('mfchat'+k)%MF_BOTS.length,q=MF.npcPos[i];
    if(q&&!inGame.has(i)&&!document.body.classList.contains('mfGame')&&mfRoomOf(q.x,q.z)===mfRoomOf(P.x-L.ox,P.z-L.oz)){const LN=q.grp==='bar'?MF_BARL:q.grp?MF_GRPL:MF_IDLE,t=LN[mfHash('mfline'+k)%LN.length];MF.bubbles=MF.bubbles.filter(b=>b.n!==i);MF.bubbles.push({n:i,txt:t,t:performance.now()});if(MF.bubbles.length>3)MF.bubbles.shift();}}}
const MF_GRPL=['Ha! Good one! 😂','No way! Really?','And then Big Sal says…','You should\'ve seen it!','Shh, listen to this…','Ha ha ha! 🤣','I knew it!','Same thing happened to me!','Mamma mia! 🤌','Tell me more!'],MF_BARL=['Another soda, please! 🥤','Cheers! 🥂','Make it a lemonade 🍋','This cocoa is the best ☕','Put it on my tab 😎'];
const MF_IDLE=['Nice hat! 🎩','Who wants a game?','This lemonade is great 🍋','Shh… the Don is watching 👀','Ha ha ha! 😂','Did you hear that?','One more round!','Fuggedaboutit 🤌','Mamma mia! 🍕','Psst… over here','I always win at cards 😎','Play me a tune! 🎷','Bring the cannoli! 🥐','Who took my chair?!'];
function lerpAngle(a,b,k){let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*k;}
/* the Back Bar (x 5.3-13.3, z -4..4) and the Card Room (x 6.3-11.3, z -10.3..-4.3) */
function mfBuildRooms(L,sh,H){const flat=(w,d,x,z,c,y,down)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(c));p.rotation.x=down?Math.PI/2:-Math.PI/2;p.position.set(x,y||0,z);p.userData.keep=1;sh.add(p);};
  const wall=(w,d,x,z,y0,h)=>box(sh,w,h||H,d,'#5b1f2e',x,y0||0,z,{ol:false}),wains=(w,d,x,z)=>{box(sh,w,1.0,d,'#2e1a14',x,0,z,{ol:false});box(sh,w+.02,.07,d+.04,'#c9a25a',x,.98,z,{ol:.01});};
  const mould=(w,d,x,z)=>box(sh,w,.16,d,'#c9a25a',x,H-.16,z,{ol:.01});
  flat(.32,3.8,5.15,1.4,'#4a2c1c');flat(2.2,.32,8.7,-4.15,'#4a2c1c');   /* floor under the arches (no black gap) */
  /* the arch: gold posts and a beam */
  for(const z of[-.5,3.3])box(sh,.42,2.7,.14,'#c9a25a',5.15,0,z,{ol:.01});box(sh,.42,.12,3.94,'#c9a25a',5.15,2.64,1.4,{ol:.01});
  /* Back Bar */
  flat(8,8,9.3,0,'#4a2c1c');flat(8,8,9.3,0,'#3a2230',H,true);for(let i=0;i<7;i++)box(sh,.03,.006,8,'#3a2216',6.0+i*1.1,0,0,{ol:false});
  wall(.3,8.6,13.45,0);wall(8.3,.3,9.45,4.15);wall(2.3,.3,6.45,-4.15);wall(3.8,.3,11.7,-4.15);wall(2.2,.3,8.7,-4.15,2.7,H-2.7);
  for(const z of[-4.3+.06+.3,]){}
  wains(.05,8,13.27,0);wains(8,.05,9.3,3.97);wains(2.3,.05,6.45,-3.97);wains(3.5,.05,11.55,-3.97);mould(.12,8,13.24,0);mould(8,.12,9.3,3.94);mould(8,.12,9.3,-3.94);
  for(const x of[7.6,9.8])box(sh,.12,2.7,.42,'#c9a25a',x,0,-4.15,{ol:.01});box(sh,2.32,.12,.42,'#c9a25a',8.7,2.64,-4.15,{ol:.01});
  col(L,13.3,-4.5,14,4.5);col(L,5,4,13.6,4.5);col(L,5.3,-4.3,7.6,-4);col(L,9.8,-4.3,13.6,-4);
  /* the bar: counter, gold top, foot rail; shelves of fizzy drinks; stools */
  box(sh,.7,1.05,5.4,'#4a2c1c',11.95,0,0,{ol:.012});box(sh,.86,.08,5.6,'#c9a25a',11.95,1.05,0,{ol:.01});box(sh,.06,.06,5.2,'#c9a25a',11.55,.25,0,{ol:false});col(L,11.6,-2.8,12.3,2.8);col(L,12.3,-4,13.3,4);   /* behind the bar is the barman's: guests stay out (4 Dec) */
  for(const y of[1.25,1.75])box(sh,.3,.05,4.6,'#6b4026',13.15,y,0,{ol:.008});

  /* two booths by the front wall */
  for(const bx of[8.2,10.55]){{const t=mfMBoothTable();t.position.set(bx,0,3.3);t.rotation.y=Math.PI/2;t.userData.keep=1;sh.add(t);}   /* Codex booth table, long side between the walls */
    for(const s of[-1,1]){if(typeof mfMBoothBench==='function'){const b=mfMBoothBench();b.position.set(bx+s*.68,0,3.3);b.rotation.y=-s*Math.PI/2;sh.add(b);}else{box(sh,.45,.42,.9,'#9a2a3a',bx+s*.68,0,3.3,{ol:.01});box(sh,.12,.55,.9,'#9a2a3a',bx+s*.86,.42,3.3,{ol:.01});}}col(L,bx-.95,2.8,bx+.95,4);}
  /* the jukebox: just a glowing decoration (4 Dec, owner: no music, not interactable) */
  {const jb=mfMJukebox();jb.position.set(6.2,0,3.66);jb.rotation.y=Math.PI;jb.userData.keep=1;sh.add(jb);}
  col(L,5.7,3.3,6.7,4);
  {const r=buildFurn('rug','#3a1820');r.position.set(8.2,.005,-.6);r.scale.set(1.3,1,1);sh.add(r);}
  {const f=buildFurn('plant',null);f.position.set(5.75,0,-3.55);sh.add(f);}
  /* Card Room */
  flat(5,6,8.8,-7.3,'#4a2c1c');flat(5,6,8.8,-7.3,'#3a2230',H,true);
  wall(.3,6.6,6.15,-7.3);wall(.3,6.6,11.45,-7.3);wall(5.6,.3,8.8,-10.45);
  wains(.05,6,6.33,-7.3);wains(.05,6,11.27,-7.3);wains(5,.05,8.8,-10.27);mould(.12,6,6.36,-7.3);mould(.12,6,11.24,-7.3);mould(5,.12,8.8,-10.24);mould(5,.12,8.8,-4.36);
  col(L,5.6,-10.6,6.3,-4.3);col(L,11.3,-10.6,12,-4.3);col(L,6,-11,11.6,-10.3);

  {const s=buildFurn('shelf',null);s.position.set(6.6,0,-4.95);s.rotation.y=Math.PI/2;sh.add(s);col(L,6.3,-5.55,7.0,-4.36);}   /* 🎯 Darts 2: the shelf moved to the front corner, out of the darts view */
  {const a=buildFurn('armchair','#7a1f2e');if(a){a.position.set(10.6,0,-5.2);a.rotation.y=-Math.PI*.75;sh.add(a);col(L,10.1,-5.7,11.1,-4.7);}}
  {const f=buildFurn('plant',null);f.position.set(10.8,0,-10.0);sh.add(f);}
  for(const x of DT_LX)box(sh,1.1,.012,.08,'#ffd45c',x,0,-7.34,{ol:false});   /* 🎯 Darts 2: a throw line for each board */
}
/* 💡 4 Dec (owner: "lights and lamps like we do in the game, with real lighting"): the game's own lamps (the Decorate shop's), switched on.
   lampTick lights them like at home: a soft pool of light in the lamp's colour, a glow round the shade, and the 4 nearest give real light (you, people, furniture, shadows). */
function mfLamps(L){const it=new THREE.Group();L.g.add(it);L.items=it;   /* 4 Dec (owner: "only wall and ceiling lights, delete the rest"): no floor or table lamps; wall lamps see mfSconceLamps */
  for(const [t,c,x,z] of[['ceillamp','#ffb070',8.8,-7.3]]){const g=buildFurn(t,c,3.2);g.position.set(x,0,z);g.userData.fl=0;it.add(g);lampPool(g,true,c);}}
function mfSconceLamps(L){const list=[];L.g.traverse(o=>{if(o.userData.sconce)list.push(o);});
  for(const o of list){L.items.attach(o);o.userData.fl=0;lampPool(o,true,'#ffcf80');if(o.userData.pool)o.userData.pool.visible=false;}}
/* 🪑 sit anywhere: the sofa, the bar stools, the booths, the card table (a seat a regular sits on says "Taken");
   🍹 order at the bar: the barman's menu card (4 Dec, owner: "why can't I buy anything or sit on chairs") */
/* ===== 🎯 DARTS 2 (5 Dec, owner): two boards, play together; 3 taps a dart (↔, ↕, 💪 power), 3 rounds x 3 darts, faster each round.
   You stand (P.sit.stand). Online st.dt {l,g,k,f,h,rs,ph,e}; friends see you aim, throw and score. No Math.random. ===== */
const MF_DBS=2.1,MF_DBY=1.75,DT_LX=[7.55,10.05],DT_BZ=-10.29,DT_SZ=-7.12,DT_PITCH=Math.atan2(MF_DBY-1.5,DT_SZ-DT_BZ-.06);
const DT_SPD=[1.7,2.4,3.1],DT_SWAY=.34,DT_SWEET=.6,DT_COLS=['#e0306e','#1f78d1','#7a3cff'];
const MFD={board:[],chalk:null,top:null};
const DT={on:false,l:-1,ph:'',mt:0,h:0,y:0,p:0,cur:[],rs:[],k:0,g:0,e:0,f:null,best:0,wait:0,after:null,fly:[],stuck:[],hand:null,ht:0,pv:{},ck:'',hk:'',ckT:0,rk:'',tk:'',top:0};
const MF_DN=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
function mfDartScore(dx,dy){const px=Math.hypot(dx,dy)/.25*256;if(px>200)return 0;if(px<=10)return 50;if(px<=22)return 25;
  const a=Math.atan2(-dy,dx),i=((Math.round((a+Math.PI/2)/(Math.PI*2/20))%20)+20)%20,n=MF_DN[i];return px>=170?n*2:px>=95&&px<=110?n*3:n;}
function dtVal(){return DT.ph==='h'?DT_SWAY*Math.sin(DT.mt):DT.h;}   /* 🎯 (owner 6 Dec, like Coolmath darts) the dart sways side to side past both edges of the board, its speed wobbling */
function dtShake(){const t=DT.hold||0,a=.006+.012*Math.min(1,t/2.2);return[a*Math.sin(t*9.1)+a*.6*Math.sin(t*14.3+1),a*Math.sin(t*7.7+2)+a*.5*Math.sin(t*12.9)];}   /* a held dart shakes a little, more the longer you hold */
function dtAim(){const sh=DT.ph==='p'?dtShake():[0,0];return[DT.h-(DT.sx||0)*.3+sh[0],(DT.p-DT_SWEET)*.62+sh[1]];}   /* (owner 6 Dec) like a slingshot: the way you pull and how far = where it flies */   /* pull length = height (too little: low, too much: high); pulling sideways bends it a bit */
function dtSum(a){return(a||[]).reduce((s,x)=>s+(+x||0),0);}
function dtMineSc(){return dtSum(DT.rs)+dtSum(DT.cur.map(d=>d[2]));}
function dtPeerSc(d){return dtSum(d.rs)+dtSum((d.h||[]).map(x=>x[2]));}
function dtBoard(l){const L=LOC.mafia;return new THREE.Vector3(L.ox+DT_LX[l],MF_DBY,L.oz+DT_BZ+.027*MF_DBS);}
function dtPeerOn(a){const d=a&&a.dt;return a&&a.loc==='mafia'&&d&&(d.l===0||d.l===1)?d:null;}
function dtTaken(l){if(!MP.peers)return'';for(const a of MP.peers.values()){const d=dtPeerOn(a);if(d&&d.l===l)return a.nm||'a friend';}return'';}
function dtRoomFriend(){if(!MP.peers)return null;for(const a of MP.peers.values())if(a.loc==='mafia'&&!dtPeerOn(a))return a.nm||'Friend';return null;}
function dtFriend(){if(!MP.peers||!mfIn()||!DT.on)return null;for(const a of MP.peers.values()){const d=dtPeerOn(a);if(d&&d.l!==DT.l)return a;}return null;}
function dtLanes(){const c=[null,null];if(MP.peers&&mfIn())for(const a of MP.peers.values()){const d=dtPeerOn(a);if(d&&!c[d.l])c[d.l]={nm:a.nm||'Friend',rs:d.rs,cur:dtSum((d.h||[]).map(x=>x[2])),e:d.e,h:d.h};}
  if(DT.on)c[DT.l]={nm:S.name||'You',rs:DT.rs,cur:dtSum(DT.cur.map(d=>d[2])),e:DT.e,h:DT.cur};return c;}
/* 🏆 the Top 10 of all time, shared online (like the Ideas Board: only where the game has its shared database; offline and inside Claude: your own best only).
   One entry per player (S.pid): {n name, s score, d day}; it only ever goes up. Firebase rules for worlds/cozy-town/darts: tools/social/firebase-rules.json */
const DTOP={on:false,ref:null,list:{},tried:false,PATH:'worlds/cozy-town/darts/top'};
async function dtTopInit(){if(DTOP.tried||!(window.WEBNET&&WEBNET.on)||typeof window.WEBROOM!=='function')return;DTOP.tried=true;
  try{await WEBROOM();DTOP.ref=window.firebase.database().ref(DTOP.PATH);DTOP.ref.on('value',s=>{DTOP.list=(s&&s.val())||{};DTOP.on=true;DT.tk='';},()=>{DTOP.on=false;});}catch(e){DTOP.on=false;}}
function dtTop(){const L=[];for(const [k,v] of Object.entries(DTOP.list||{}))if(v&&typeof v==='object'&&Number.isFinite(v.s)&&v.s>0)L.push({k,n:String(v.n||'?').slice(0,24),s:v.s|0,d:typeof v.d==='string'?v.d.slice(0,10):''});
  return L.sort((a,b)=>b.s-a.s||(a.d<b.d?-1:1)).slice(0,10);}
function dtTopSave(s){if(!DTOP.on||!DTOP.ref||!(s>0))return 0;const me=bdMe(),old=DTOP.list[me];if(old&&old.s>=s)return 0;const d=realDate(),day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const v={n:String(S.name||'Player').slice(0,24),s,d:day};DTOP.list=Object.assign({},DTOP.list,{[me]:v});try{DTOP.ref.child(me).set(v).catch(()=>{});}catch(e){}DT.tk='';
  const L=dtTop();return L.some(e=>e.k===me)?1+L.filter(e=>e.s>s).length:0;}
function dtTopDraw(){const c=MFD.top;if(!c)return;const L=dtTop(),key=JSON.stringify([DTOP.on,L,DT.best]);if(key===DT.tk)return;DT.tk=key;
  const cv=c.userData.cv,x=cv.getContext('2d'),W=cv.width,H=cv.height;dtSlate(x,W,H);dtChalkTxt(x,'TOP 10',W/2,40,46);x.beginPath();x.moveTo(110,70);x.lineTo(W-110,70);x.stroke();x.globalAlpha=1;
  if(!DTOP.on){dtChalkTxt(x,'Your best',W/2,190,34);dtChalkTxt(x,String(DT.best),W/2,260,72);c.userData.tex.needsUpdate=true;return;}
  const me=S&&S.pid;for(let i=0;i<10;i++){const e=L[i],y=104+i*41;x.textAlign='left';dtChalkTxt(x,(i+1)+'.',40,y,28);
    if(e){let n=e.n;x.font='30px '+DT_CHALK;while(x.measureText(n).width>230&&n.length>3)n=n.slice(0,-2)+'…';dtChalkTxt(x,n,82,y,30);x.textAlign='right';dtChalkTxt(x,String(e.s),W-24,y,32);
      if(e.k===me){x.beginPath();x.moveTo(80,y+17);x.lineTo(W-24,y+17);x.stroke();}}}   /* your own line underlined in chalk */
  x.textAlign='center';x.globalAlpha=1;c.userData.tex.needsUpdate=true;}
function dtMTop(){const g=new THREE.Group();box(g,1.0,1.36,.05,'#6b3f22',0,-.68,0,{ol:.01});const cv=document.createElement('canvas');cv.width=400;cv.height=520;const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.17),new THREE.MeshBasicMaterial({map:t}));p.position.z=.03;g.add(p);g.userData.cv=cv;g.userData.tex=t;return g;}
function dtStamp(st){st.dt=DT.on&&mfIn()?{l:DT.l,g:DT.g,k:DT.k,f:DT.f,h:DT.cur.map(d=>[Math.round(d[0]*1000)/1000,Math.round(d[1]*1000)/1000,d[2]]),rs:DT.rs.slice(),ph:DT.ph,e:DT.e?1:null}:null;}
function dtFields(a,pr){const d=pr.dt;a.dt=d&&typeof d==='object'&&(d.l===0||d.l===1)&&Number.isFinite(d.k)?{l:d.l,g:d.g|0,k:d.k|0,f:Array.isArray(d.f)&&d.f.length===3&&d.f.every(Number.isFinite)?d.f:null,
  h:Array.isArray(d.h)?d.h.slice(0,3).filter(x=>Array.isArray(x)&&x.length===3&&x.every(Number.isFinite)):[],rs:Array.isArray(d.rs)?d.rs.slice(0,3).map(x=>+x||0):[],ph:typeof d.ph==='string'?d.ph.slice(0,1):'',e:d.e===1}:null;}
/* --- the room: two boards, two throw lines, the two "Play darts" spots --- */
const DT_W={icon:'👀',label:'Stop watching',act:()=>{P.sit=null;}};
function dtPip(){let p=$('dtPip');const h=$('dtHud');if(!h)return;if(!p){p=document.createElement('div');p.id='dtPip';p.innerHTML='<div><canvas width="220" height="200"></canvas><i></i><b></b></div><div><canvas width="220" height="200"></canvas><i></i><b></b></div>';h.appendChild(p);}
  const L=dtLanes(),key=JSON.stringify(L.map(o=>o&&[o.nm,o.h]));p.hidden=!document.body.classList.contains('dtWatch');if(p.hidden||key===DT.pk)return;DT.pk=key;
  [...p.children].forEach((el,l)=>{const o=L[l],x=el.querySelector('canvas').getContext('2d'),C=100,R=96,r=k=>k/256*R*1.28;el.hidden=!o;if(!o)return;el.querySelector('b').textContent=dnNm(o.nm);el.className='l'+l;
    x.clearRect(0,0,220,200);x.fillStyle='#141414';x.beginPath();x.arc(C,C,R,0,7);x.fill();
    for(const [r1,r2,a,b2] of[[170,200,'#c0392b','#2f8f5a'],[110,170,'#1c1c26','#f1e4c8'],[95,110,'#c0392b','#2f8f5a'],[22,95,'#1c1c26','#f1e4c8']])for(let i=0;i<20;i++){const a0=(i-.5)/20*Math.PI*2-Math.PI/2,a1=(i+.5)/20*Math.PI*2-Math.PI/2;x.fillStyle=i%2?b2:a;x.beginPath();x.arc(C,C,r(r2),a0,a1);x.arc(C,C,r(r1),a1,a0,true);x.fill();}
    x.fillStyle='#2f8f5a';x.beginPath();x.arc(C,C,r(22),0,7);x.fill();x.fillStyle='#c0392b';x.beginPath();x.arc(C,C,r(10),0,7);x.fill();
    DT.plh=DT.plh||[];DT.pln=DT.pln||[];if(DT.pln[l]!==o.nm){DT.pln[l]=o.nm;DT.plh[l]=null;}if(o.h&&o.h.length)DT.plh[l]=o.h;const hs=(o.h&&o.h.length?o.h:DT.plh[l])||[];hs.forEach((d,i)=>{const px=clamp(C+d[0]/.25*R*1.28,20,200),py=clamp(C-d[1]/.25*R*1.28,20,180);x.fillStyle=DT_COLS[i%3];x.strokeStyle='#3d2c5e';x.lineWidth=4;x.beginPath();x.arc(px,py,10,0,7);x.fill();x.stroke();
      x.font='900 24px "Baloo 2",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=5;x.strokeStyle='#fff';x.strokeText(String(i+1),px+16,py-14);x.fillStyle='#3d2c5e';x.fillText(String(i+1),px+16,py-14);});
    el.querySelector('i').innerHTML=hs.map((d,i)=>'Dart '+(i+1)+': <em>'+d[2]+'</em>'+(d[2]>=25?'!':'')).join('<br>')||'&nbsp;';});}   /* 👀 close-ups of both boards: numbered darts, their points underneath */
function dtWatchEnd(){const L=dtLanes(),on=L.filter(Boolean);if(!on.length||!on.every(o=>o.e)){DT.wk='';return;}const key=JSON.stringify(on);if(key===DT.wk||UI.open)return;DT.wk=key;
  const sc=o=>dtSum(o.rs),best=Math.max(...on.map(sc)),win=on.filter(o=>sc(o)===best),draw=on.length>1&&win.length>1;
  const title=on.length<2?''+esc(dnNm(on[0].nm))+': '+best:draw?'Draw!':''+esc(dnNm(win[0].nm))+' wins!';
  const card=(o,l)=>o?`<div class="dnRC dtRC ${l?'you':'me'}${!draw&&on.length>1&&sc(o)===best?' win':''}">${!draw&&on.length>1&&sc(o)===best?'<span class="crown"></span><span class="ribbon">WINNER</span>':''}<div class="nm">${esc(dnNm(o.nm))}</div><div class="sc">${sc(o)}</div><div class="dtRs">${[0,1,2].map(i=>`<span><b>${o.rs[i]!=null?o.rs[i]:'·'}</b>R${i+1}</span>`).join('')}</div></div>`:'';
  openPanel(`<div class="dnResultHeader dnRB ${draw?'tie':'win'}"><div><div class="who">${title}<small class="dnSub">You watched the game</small></div></div>${dnCalm()?'':'<i class="dnConf" aria-hidden="true">'+'<i></i>'.repeat(24)+'</i>'}<div class="row dnResultActions"><button class="btn white" data-a="close">Close</button></div></div>${card(L[0],0)}${card(L[1],1)}`,{bottom:true,cls:'dnres dtres'});SFX.yay();}   /* 👀 watchers get the same score screen (read only) */
function dtAside(on){on=on&&mfIn();for(const q of PET_ACTORS)if(q.g){if(on&&q.loc==='mafia'){q.g.visible=false;q.dtHid=1;}else if(q.dtHid){q.g.visible=true;q.dtHid=0;}}
  if(MP.peers)for(const a of MP.peers.values()){if(DT.on&&a.av&&a.loc==='mafia'&&!dtPeerOn(a)&&a.z<LOC.mafia.oz-7.4)a.av.root.visible=false;   /* a watcher standing in front of the boards is not drawn for the players */
    if(on&&a.loc==='mafia'&&a.pets)for(const q of a.pets)if(q.g)q.g.visible=false;if(a.av)a.av.root.children.forEach(c=>{if(c.userData&&c.userData.txt!=null){if(on&&dtPeerOn(a)){c.visible=false;c.userData.dtHid=1;}else if(c.userData.dtHid){c.visible=true;c.userData.dtHid=0;}}});}}   /* 🐾 pets and the players' floating names step aside while darts are on (like the Mafia table) */
function dtWatch(){if(!dtLanes().some(Boolean)){SFX.no();toast('Nobody is playing darts right now.',2.2);return;}const L=LOC.mafia;
  P.sit={x:L.ox+11.0,z:L.oz-5.0,yaw:.68,h:3.2,tg:DT_W,stand:1};P.x=P.sit.x;P.z=P.sit.z;P.yaw=.68;P.pitch=-.42;SFX.pop();toast('Watching the darts!',1.6);}   /* a camera up high by the door: both players and both boards */
function dtSpots(L){inter(L,{x:8.8,z:-5.3,r:1.0,icon:'👀',label:()=>dtLanes().some(Boolean)?'Watch darts':'Darts: nobody playing',act:dtWatch});for(const l of[0,1])inter(L,{x:DT_LX[l],z:-7.0,r:.95,icon:'🎯',label:()=>{const w=dtTaken(l);return w?'Taken by '+w:'Play darts';},act:()=>dtStart(l)});}
/* --- start, tap, throw, leave --- */
function dtStart(l){const L=LOC.mafia,w=dtTaken(l);if(w){SFX.no();toast(''+w+' is playing on this board!',2.4);return;}
  if(UI.open&&$('card').classList.contains('dtres'))closePanel();dtClear();
  Object.assign(DT,{place:0,all:[],on:true,l,ph:'h',mt:0,h:0,y:0,p:0,cur:[],rs:[],e:0,f:null,wait:0,after:null,ht:0});DT.g++;
  P.sit={x:L.ox+DT_LX[l],z:L.oz+DT_SZ,yaw:0,h:1.5,tg:DT_T,stand:1};P.x=P.sit.x;P.z=P.sit.z;P.yaw=0;P.pitch=DT_PITCH;
  try{if(document.pointerLockElement)document.exitPointerLock();}catch(e){}
  document.body.classList.add('dtOn');dtHud(true);SFX.pop();}
function dtTap(){if(!DT.on||UI.open)return;
  if(DT.ph==='h'){DT.h=dtVal();SFX.tap();DT.ph='v';DT.p=0;DT.sx=0;DT.hold=0;dtHudDraw(true);return;}
  if(DT.ph==='v'){DT.ph='p';DT.kb=1;DT.p=0;DT.sx=0;DT.hold=0;dtHudDraw(true);}}   /* the keyboard: Space held fills the pull, let go throws */
function dtLet(){if(DT.ph!=='p')return;DT.pull=null;DT.kb=0;if(DT.p<.06){DT.ph='v';DT.p=0;dtHudDraw(true);return;}SFX.tap();dtThrow();}
function dtMove(e){const q=DT.pull;if(!q||e.pointerId!==q.id||DT.ph!=='p')return;const u=innerHeight*.32,X=e.clientX-q.x,Y=e.clientY-q.y;DT.p=clamp(Math.hypot(X,Y)/u,0,1);DT.sx=clamp(X/u,-1,1);}
addEventListener('pointermove',dtMove);addEventListener('pointerup',e=>{if(DT.pull&&e.pointerId===DT.pull.id)dtLet();});addEventListener('pointercancel',e=>{if(DT.pull&&e.pointerId===DT.pull.id){DT.pull=null;if(DT.ph==='p'){DT.ph='v';DT.p=0;}}});
addEventListener('keyup',e=>{if(DT.on&&DT.kb&&(e.code==='Space'||e.code==='KeyE'||e.code==='Enter'))dtLet();});
addEventListener('keydown',e=>{if(DT.on&&e.code==='Escape'&&!UI.open){ACT.dtbye();}});   /* (owner 6 Dec) leave any time */
const DT_DS=6;   /* a stuck dart's size: big enough to see from the doorway */
function dtLabel(dx,dy,sc){const px=Math.hypot(dx,dy)/.25*256;if(!sc)return px<=276?'Just off the board!':'Missed the board!';if(sc===50)return'BULL!';if(sc===25)return'Outer bull';return px>=170?'Double '+sc/2:px>=95&&px<=110?'Triple '+sc/3:'Single '+sc;}
let DT_TG=null;
function dtTrail(m){if(!DT_TG){DT_TG=new THREE.CylinderGeometry(1,1,1,8,1,true);DT_TG.translate(0,.5,0);}
  const s=new THREE.Mesh(DT_TG,new THREE.MeshBasicMaterial({color:'#fff6b8',transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));s.visible=false;scene.add(s);m.userData.tr=s;m.userData.th=[];}   /* a thin glowing streak behind a flying dart */
function dtTrailTick(m,end){const s=m.userData.tr;if(!s)return;if(end){scene.remove(s);s.material.dispose();m.userData.tr=null;dtSpark(m.position);return;}const H=m.userData.th;H.push(m.position.clone());if(H.length>5)H.shift();
  const a=H[0],b=m.position,d=b.clone().sub(a),L=d.length();s.visible=L>.02;if(!s.visible)return;s.position.copy(a);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());s.scale.set(.012,L,.012);}
function dtSpark(p){const r=new THREE.Mesh(new THREE.RingGeometry(.045,.062,24),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:1,depthWrite:false}));r.position.copy(p);r.position.z+=.03;scene.add(r);(DT.fx=DT.fx||[]).push({m:r,t:0});}   /* a ring of sparks where the dart goes in */
function dtYay(s){const e=$('dtYay');if(!e)return;e.textContent=s;e.hidden=!s;e.style.animation='none';void e.offsetWidth;e.style.animation='';}
function dtThrow(){const A=dtAim(),dx=A[0],dy=A[1];DT.ph='f';DT.k++;DT.f=[DT.k,Math.round(dx*1000)/1000,Math.round(dy*1000)/1000];DT.ht=0;dtHudDraw(true);
  const sc=mfDartScore(dx,dy),c=DT_COLS[DT.cur.length%3];
  DT.wait=.16;DT.after=()=>{const a=dtHandPos(),b=dtHit(DT.l,dx,dy),m=mfDartMesh(c);m.scale.setScalar(1.2);m.position.copy(a);scene.add(m);dtTrail(m);if(DT.hand)DT.hand.visible=false;SFX.swish();
    DT.fly.push({m,t:0,a,b,s0:1.2,rx:-.12,ry:0,done:()=>{m.position.z-=.02;DT.stuck.push(m);DT.cur.push([dx,dy,sc]);DT.all.push([dx,dy,sc]);
      if(sc>=50)SFX.yay();else if(sc>0)SFX.hit();else SFX.no();DT.hit={p:b.clone(),t:1.6,txt:dtLabel(dx,dy,sc)+(sc?'':Math.abs(dx)>.2?' Stop nearer the middle':DT.p<DT_SWEET?' Pull more!':' Pull less!'),sc};
      if(DT.cur.length<3){DT.wait=.55;DT.after=()=>{DT.ph='h';DT.mt=0;dtHudDraw(true);};return;}
      const tot=dtSum(DT.cur.map(d=>d[2]));DT.wait=1.3;DT.ph='d';dtHudDraw(true);
      DT.after=()=>{DT.rs.push(tot);DT.cur=[];for(const d of DT.stuck)dtFree(d);DT.stuck=[];
        if(DT.rs.length>=3){DT.ph='e';DT.e=1;const s=dtSum(DT.rs);if(s>DT.best)DT.best=s;DT.place=dtTopSave(s);dtHudDraw(true);dtResult(true);}
        else if(dtBehind()){DT.ph='w';dtHudDraw(true);}else dtNextRound();};
}});};}
function dtBehind(){const fr=dtFriend(),d=fr&&fr.dt;return!!d&&!d.e&&d.rs.length<DT.rs.length;}   /* (owner 6 Dec) 2 players go round by round: wait until your friend has finished this round too */
function dtNextRound(){DT.ph='h';DT.mt=0;dtYay('Round '+(DT.rs.length+1)+' · faster! ');dtHudDraw(true);}
function dtHit(l,dx,dy){const L=LOC.mafia,c=dtBoard(l),p=c.clone();p.x+=dx*MF_DBS;p.y+=dy*MF_DBS;
  if(Math.hypot(dx,dy)>.27){p.x=clamp(p.x,L.ox+6.45,L.ox+11.15);p.y=.05;p.z=L.oz+DT_BZ+.3;}return p;}
function dtFree(m){if(!m)return;m.parent&&m.parent.remove(m);m.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material&&o.material.side===THREE.DoubleSide)o.material.dispose();}});}
function dtClear(){for(const d of DT.stuck)dtFree(d);for(const f of DT.fly){dtTrailTick(f.m,true);dtFree(f.m);}DT.hit=null;DT.stuck=[];DT.fly=[];}
function dtLeave(){DT.on=false;DT.ph='';DT.e=0;dtClear();if(DT.hand)DT.hand.visible=false;document.body.classList.remove('dtOn');dtHud(false);
  if(UI.open&&$('card').classList.contains('dtres'))closePanel();}
function dtDown(e){if(!DT.on||!PLAYING||UI.open)return false;if(e.pointerType==='mouse'&&e.button!==0)return false;e.preventDefault();
  if(DT.ph==='v'){DT.ph='p';DT.pull={id:e.pointerId,x:e.clientX,y:e.clientY};DT.p=0;DT.sx=0;DT.hold=0;dtHudDraw(true);return true;}if(DT.ph==='h')dtTap();return true;}   /* a tap stops the sway; then press, pull down, let go */
const DT_T={icon:'🎯',label:()=>DT.ph==='h'?'STOP ↔':DT.ph==='w'?'…':'…',act:()=>dtTap()};
ACT.dtagain=()=>{if(DT.l>=0)dtStart(DT.l);};
ACT.dtbye=()=>{closePanel();if(P.sit&&P.sit.tg===DT_T){P.sit=null;P.z+=.35;}dtLeave();};
/* --- your hand: a dart held at the bottom right of your view; it pulls back, then flies --- */
function dtHandPos(){camera.updateMatrixWorld();const t=DT.ph==='f'?Math.min(1,DT.ht/.16):0,pl=DT.ph==='p'?DT.p:0,sh=DT.ph==='p'?dtShake():[0,0],dx=(DT.ph==='h'?dtVal():DT.h)+sh[0]*.5-(DT.sx||0)*.05*pl;
  const A=dtBoard(DT.l);A.x+=dx*MF_DBS;const c=camera.position,d=A.sub(c).normalize(),up=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion);
  return c.clone().addScaledVector(d,.5-.09*pl+.12*t).addScaledVector(up,-.105-.05*pl+.06*t+sh[1]*.5);}   /* (owner 6 Dec) the dart in your hand lines up with where it will go, big in front of the board; it pulls back as you pull */   /* the hand comes up step by step and leans with the slider */
function dtHandTick(dt){if(!DT.hand){const g=new THREE.Group(),d=mfDartMesh('#ff5d6c');d.scale.setScalar(1.5);g.add(d);g.userData.d=d;const sk=mat(Object.assign({},DEFAULT_LOOK,S.look||{}).skin||'#f2c7a5');
    scene.add(g);DT.hand=g;}   /* (owner 6 Dec) just the dart, no hand */   /* a small fist under the barrel, the thumb on the side; the dart points at the board */   /* a small toon hand pinching the barrel, a short sleeve cuff */
  const H=DT.hand,show=DT.on&&(DT.ph==='h'||DT.ph==='v'||DT.ph==='p'||(DT.ph==='f'&&!DT.fly.length&&DT.ht<.16));H.visible=show;if(!show)return;
  DT.ht+=dt;const c=DT_COLS[DT.cur.length%3];if(H.userData.c!==c){H.userData.c=c;H.userData.d.traverse(o=>{if(o.isMesh&&o.material&&o.material.side===THREE.DoubleSide)o.material.color.set(c);});}
  H.scale.setScalar(innerHeight<500?.45:.6);H.position.copy(dtHandPos());H.quaternion.copy(camera.quaternion);H.rotateY(.42);H.rotateX(.22);if(DT.ph==='f')H.rotateX(.7*Math.min(1,DT.ht/.16));}
/* --- every frame (from the main loop, after the friends are posed) --- */
function dtTick(dt){if(!LOC.mafia)return;dtPeers(dt);if(mfIn()&&!DTOP.tried)dtTopInit();
  const w=!!(P.sit&&P.sit.tg===DT_W&&mfIn());if(w){P.yaw=.68;P.pitch=-.42;}dtAside(w||DT.on);if(w!==!!DT.wt){DT.wt=w;DT.pk='';if(!DT.on)dtHud(w);}if(w&&!DT.on){dtWatchEnd();dtPip();if(DT.hit){DT.hit.t-=dt;if(DT.hit.t<=0)DT.hit=null;}dtHudDraw(false);}document.body.classList.toggle('dtWatch',w);document.body.classList.toggle('dtBusy',mfIn()&&dtLanes().some(o=>o&&!o.e));document.body.classList.toggle('dtAiming',DT.on&&'hvp'.includes(DT.ph||'x'));document.body.classList.toggle('dtPullOn',DT.on&&(DT.ph==='v'||DT.ph==='p'));document.body.classList.toggle('dtSway',DT.on&&DT.ph==='h');
  if(DT.on&&(!mfIn()||!(P.sit&&P.sit.tg===DT_T)))dtLeave();
  if(DT.on&&MP.peers)for(const a of MP.peers.values()){const d=dtPeerOn(a);if(d&&d.l===DT.l&&String(a.peer)<String(MP.me)){P.sit=null;P.z+=.35;dtLeave();SFX.no();toast(''+dnNm(a.nm||'A friend')+' took this board first. Try the other one!',3);break;}}   /* (hunt) two friends pressed Play at once: one keeps the board, the same on both screens */
  for(let k=DT.fly.length-1;k>=0;k--){const f=DT.fly[k];f.t+=dt/.38;const u=Math.min(1,f.t);f.m.position.lerpVectors(f.a,f.b,u);f.m.position.y+=.07*Math.sin(u*Math.PI);
    f.m.scale.setScalar(f.s0+(DT_DS-f.s0)*u);f.m.rotation.set(f.rx*u+(1-u)*.15,f.ry*u,0);dtTrailTick(f.m,u>=1);if(u>=1){DT.fly.splice(k,1);f.done&&f.done();}}
  if(DT.hit){DT.hit.t-=dt;if(DT.hit.t<=0)DT.hit=null;}
  if(DT.fx)for(let k=DT.fx.length-1;k>=0;k--){const f=DT.fx[k];f.t+=dt/1.5;f.m.scale.setScalar(1+Math.min(1,f.t*4)*.6);f.m.material.opacity=Math.max(0,.95*(1-f.t));if(f.t>=1){dtFree(f.m);f.m.material.dispose();DT.fx.splice(k,1);}}
  if(DT.on){P.yaw=0;P.pitch=DT_PITCH;const sp=DT_SPD[Math.min(2,DT.rs.length)];DT.tt=(DT.tt||0)+dt;
    if(DT.ph==='h')DT.mt+=dt*sp*Math.max(.25,1+.55*Math.sin(DT.tt*1.7+DT.k*1.3)+.3*Math.sin(DT.tt*4.9+DT.k));   /* uneven speed: hard to time, like a real hand */
    else if(DT.ph==='p'){DT.hold+=dt;if(DT.kb)DT.p=1-Math.abs(1-((DT.hold/1.4)%2));}
    else if(DT.ph==='w'&&!dtBehind())dtNextRound();
    if(DT.wait>0){DT.wait-=dt;if(DT.wait<=0){DT.wait=0;const f=DT.after;DT.after=null;if(f)f();}}
    dtHandTick(dt);dtHudDraw(false);}
  else if(DT.hand)DT.hand.visible=false;
  DT.ckT-=dt;if(DT.ckT<=0&&mfIn()){DT.ckT=.3;dtChalk();if(DT.e&&UI.open&&$('card').classList.contains('dtres'))dtResult(false);}}
/* --- friends on the other board: stand, aim (arm up, a dart in the hand), flick, the dart flies and sticks --- */
function dtPeers(dt){const seen=new Set();
  if(MP.peers)for(const a of MP.peers.values()){const d=mfIn()?dtPeerOn(a):null;if(!d||!a.av)continue;seen.add(a.peer);let q=DT.pv[a.peer];
    if(!q||q.av!==a.av){if(q)dtPeerDrop(q);q=DT.pv[a.peer]={av:a.av,k:d.k,g:d.g,ft:-1,fly:null,stuck:[],hk:''};const hd=mfDartMesh('#ff5d6c');hd.scale.setScalar(1.4);hd.position.set(0,-.58,.05);a.av.arms[0].add(hd);q.hand=hd;}
    const p=a.av,aim=d.ph==='h'||d.ph==='v'||d.ph==='p';
    if(d.k!==q.k){const nw=d.k>q.k&&d.g===q.g&&d.f&&d.f[0]===d.k;q.k=d.k;q.g=d.g;if(nw){q.ft=0;q.tgt=[d.f[1],d.f[2]];}}
    let ax=null;if(q.ft>=0){q.ft+=dt;const t=q.ft;ax=t<.16?lerp(-2.5,-3.05,t/.16):t<.28?lerp(-3.05,-1.0,(t-.16)/.12):t<.75?lerp(-1.0,-2.0,(t-.28)/.47):null;
      if(t>=.24&&!q.fly&&q.tgt){q.hand.visible=false;const s=q.hand.getWorldPosition(new THREE.Vector3()),m=mfDartMesh(DT_COLS[Math.min(2,(d.h||[]).length)]);m.scale.setScalar(1.6);m.position.copy(s);scene.add(m);dtTrail(m);q.fly={m,t:0,a:s,b:dtHit(d.l,q.tgt[0],q.tgt[1])};}
      if(t>=.7)q.ft=-1;}
    if(q.fly){const f=q.fly;f.t+=dt/.38;const u=Math.min(1,f.t);f.m.position.lerpVectors(f.a,f.b,u);f.m.position.y+=.22*Math.sin(u*Math.PI);f.m.scale.setScalar(1.6+(DT_DS-1.6)*u);f.m.rotation.set(-.3*u,0,0);dtTrailTick(f.m,u>=1);if(u>=1){dtFree(f.m);q.fly=null;q.hk='';if(!DT.on){const s=mfDartScore(q.tgt[0],q.tgt[1]);DT.hit={l:d.l,p:f.b.clone(),t:2.2,txt:dtLabel(q.tgt[0],q.tgt[1],s),sc:s};}}}
    if(ax==null&&aim)ax=-2.5;
    if(ax!=null&&!a.mv){p.arms[0].rotation.x=ax;p.arms[0].rotation.z=-.12;p.arms[1].rotation.x=-.35;p.arms[1].rotation.z=.25;p.legs[0].rotation.x=-.18;p.legs[1].rotation.x=.12;p.head.rotation.z=0;}
    q.hand.visible=aim&&q.ft<0&&!a.mv;if(q.hand.visible)q.hand.rotation.set(-p.arms[0].rotation.x-.15,Math.PI,0);
    const hk=JSON.stringify([d.l,d.g,d.h]);if(hk!==q.hk&&!q.fly){q.hk=hk;for(const m of q.stuck)dtFree(m);q.stuck=(d.h||[]).map((x,i)=>{const m=mfDartMesh(DT_COLS[i%3]);m.scale.setScalar(DT_DS);m.position.copy(dtHit(d.l,x[0],x[1]));m.position.z-=.02;m.rotation.set(-.12,0,0);scene.add(m);return m;});}}
  for(const k of Object.keys(DT.pv))if(!seen.has(k)){dtPeerDrop(DT.pv[k]);delete DT.pv[k];}}
function dtPeerDrop(q){for(const m of q.stuck)dtFree(m);if(q.fly){dtTrailTick(q.fly.m,true);dtFree(q.fly.m);}dtFree(q.hand);}
/* --- the chalk scoreboard on the wall: both lanes --- */
const DT_CHALK="'Chalkboard SE','Chalkduster','Marker Felt','Comic Sans MS','Baloo 2',sans-serif";   /* (owner 6 Dec) white chalk on a black board, written like a real darts board */
function dtSlate(x,W,H){x.fillStyle='#1b1d1c';x.fillRect(0,0,W,H);for(let i=0;i<60;i++){const a=(i*97%W),b=(i*53%H);x.fillStyle='rgba(255,255,255,'+(.02+(i%5)*.006)+')';x.beginPath();x.ellipse(a,b,40+(i%7)*9,8+(i%3)*5,i,0,7);x.fill();}   /* old chalk smudges */
  x.strokeStyle='#d9d4c7';x.lineWidth=3;x.globalAlpha=.85;x.textBaseline='middle';x.textAlign='center';}
function dtChalkTxt(x,t,cx,cy,fz){x.font=fz+'px '+DT_CHALK;x.fillStyle='rgba(246,244,236,.92)';x.fillText(t,cx,cy);x.fillStyle='rgba(246,244,236,.25)';x.fillText(t,cx+1,cy+1);}
function dtChalk(){dtTopDraw();const c=MFD.chalk;if(!c)return;const cols=dtLanes();const key=JSON.stringify([cols,DT.best]);if(key===DT.ck)return;DT.ck=key;
  const cv=c.userData.cv,x=cv.getContext('2d'),W=cv.width,H=cv.height;dtSlate(x,W,H);
  x.beginPath();x.moveTo(W/2,18);x.lineTo(W/2,H-16);x.moveTo(26,82);x.lineTo(W-26,82);x.stroke();x.globalAlpha=1;
  for(let l=0;l<2;l++){const o=cols[l],cx=l?W*.75:W*.25;let nm=o?String(dnNm(o.nm)):'-',fz=40;x.font=fz+'px '+DT_CHALK;while(x.measureText(nm).width>W*.42&&fz>18){fz-=2;x.font=fz+'px '+DT_CHALK;}dtChalkTxt(x,nm,cx,48,fz);
    if(!o)continue;let run=0;const rows=o.rs.slice();if(o.rs.length<3&&o.cur)rows.push(o.cur);
    rows.forEach((v,i)=>{const y=122+i*64;run+=v;dtChalkTxt(x,String(v),cx-46,y,36);dtChalkTxt(x,String(run),cx+46,y,40);
      if(i<rows.length-1){x.globalAlpha=.8;x.beginPath();x.moveTo(cx+14,y+3);x.lineTo(cx+80,y-5);x.stroke();x.globalAlpha=1;}});   /* the old total crossed out, the new one under it, like real chalk scoring */
    if(o.e){const y=122+rows.length*64-30;x.beginPath();x.moveTo(cx-80,y);x.lineTo(cx+80,y);x.stroke();}}
  c.userData.tex.needsUpdate=true;}
function mfDartDraw(){DT.ck='';dtChalk();}
/* --- the screen: a score bar like the dance-off's, the three meters, an aim ring on the board, Leave --- */
function dtHud(on){let h=$('dtHud');if(!h&&on){h=document.createElement('div');h.id='dtHud';h.hidden=true;
    h.innerHTML=`<div id="dtTop"><div class="dtFace l0"><b class="nm"></b><i class="sc"></i><small class="r"></small></div><div class="dtMid"><span class="rd"></span><span class="ds"></span></div><div class="dtFace l1"><b class="nm"></b><i class="sc"></i><small class="r"></small></div></div>
      <div id="dtsCard"><div class="st"><b class="n"></b><span class="lb"></span></div><div class="tp"></div><div id="dtsM"><div class="dtsBar"><i class="g"></i><b></b></div></div></div>
      <div id="dtTip"></div><div id="dtYay" hidden></div><div id="dtAim"></div><div id="dtPull" hidden><i></i><b></b></div><div id="dtArr" hidden></div><div id="dtHitB" hidden></div><b class="dtBn l0" hidden></b><b class="dtBn l1" hidden></b><button class="btn white" id="dtBye">Leave</button>`;document.body.appendChild(h);h.querySelector('#dtBye').onclick=()=>ACT.dtbye();}
  if(h)h.hidden=!on;DT.hk='';}
function dtScr(p){camera.updateMatrixWorld();p.project(camera);return[(p.x*.5+.5)*innerWidth,(-p.y*.5+.5)*innerHeight];}
function dtHudDraw(force){const h=$('dtHud');if(!h||h.hidden)return;const v=dtVal(),ph=DT.ph,lanes=dtLanes();
  const k=JSON.stringify([ph,DT.rs,DT.cur.length,lanes,DT.on&&dtRoomFriend(),innerWidth,innerHeight]);
  if(force||k!==DT.hk){DT.hk=k;
    for(let l=0;l<2;l++){const f=h.querySelector('.dtFace.l'+l),o=lanes[l];f.classList.toggle('mine',l===DT.l);f.classList.toggle('empty',!o);const fw=!o&&DT.on&&l!==DT.l?dtRoomFriend():null;f.hidden=!o&&!fw&&!(DT.on&&l===DT.l);
      f.querySelector('.nm').textContent=o?dnNm(o.nm):fw?dnNm(fw):'Board '+(l+1);f.querySelector('.sc').textContent=o?dtSum(o.rs)+(o.rs.length<3?o.cur:0):fw?'waiting…':'free';f.querySelector('.r').textContent=o?(o.e?(lanes.every(q=>!q||q.e)?'Final':'Done ✓'):'R'+(o.rs.length+1)+' · '+Math.min(3,(o.h||[]).length+1)):'';}
    const sm=innerHeight<500,rn=Math.min(3,DT.rs.length+1),dn=Math.min(3,DT.cur.length+(ph==='d'?0:1));h.querySelector('.rd').textContent=!DT.on?(lanes.some(o=>o&&!o.e)?'Watching':'Final'):ph==='e'?'Final':sm?'R'+rn+'/3 · '+dn+'/3':'Round '+rn+'/3 · dart '+dn+' of 3';h.querySelector('.ds').innerHTML=[0,1,2].map(i=>`<u class="${i<DT.cur.length?'used':''}" style="--c:${DT_COLS[i]}"></u>`).join('');
    const S2=null,cd=$('dtsCard');cd.hidden=!S2;if(S2){cd.querySelector('.n').textContent=S2[0];cd.querySelector('.lb').textContent=S2[1];cd.querySelector('.tp').textContent=S2[2];$('dtsM').className=S2[3];cd.className=ph==='v'?'side':'hz';}
    const tip=$('dtTip');const fr=dtFriend();tip.textContent=ph==='h'?(DT.all.length<3&&!DT.rs.length?'Tap to stop the dart':''):ph==='v'?'Pull down, then let go!':ph==='p'?'Let go in the green! ':ph==='w'?'Waiting for '+dnNm(fr?fr.nm||'your friend':'your friend')+' to finish round '+DT.rs.length:ph==='d'?'Round '+(DT.rs.length+1)+': '+dtSum(DT.cur.map(d=>d[2]))+' points':'';tip.hidden=!tip.textContent;}
  $('dtsCard').hidden=true;$('dtAim').hidden=true;
  const ar=$('dtArr');if(ar){const on=ph==='p'&&DT.p>.04;ar.hidden=!on;if(on){const hp=dtScr(dtHandPos()),a=Math.atan2(-(DT.sx||0),1);ar.style.left=hp[0]+'px';ar.style.top=hp[1]+'px';ar.style.height=Math.round(40+DT.p*innerHeight*.28)+'px';ar.style.transform='translate(-50%,-100%) rotate('+a+'rad)';ar.classList.toggle('in',Math.abs(DT.p-DT_SWEET)<.12);}}   /* the way the dart will go, longer the harder you pull */
  const pg=$('dtPull');if(pg){const on=ph==='v'||ph==='p';pg.hidden=!on;pg.classList.toggle('lf',DT.l===0);if(on){pg.querySelector('b').style.height=Math.round((ph==='p'?DT.p:0)*100)+'%';pg.classList.toggle('in',ph==='p'&&Math.abs(DT.p-DT_SWEET)<.12);}}   /* the pull gauge by your hand: the green band = the middle of the board */
  const hb=$('dtHitB');if(DT.hit&&ph!=='d'){const s=dtScr(DT.hit.p.clone());hb.hidden=false;hb.className=DT.hit.sc>=50?'bull':DT.hit.sc>=25?'gold':DT.hit.sc?'':'miss';hb.innerHTML=esc(DT.hit.txt)+'<b>+'+DT.hit.sc+'</b>';let X=s[0]+22,Y=s[1];hb.classList.toggle('own',DT.on);if(DT.on){const ph2=innerHeight<500,e=dtScr(dtBoard(DT.l).add(new THREE.Vector3(0,-(.27*MF_DBS+.04),0)));X=e[0];Y=e[1];hb.classList.toggle('low',true);}if(!DT.on){const pc=$('dtPip'),el=pc&&pc.children[DT.hit.l|0];if(el&&!el.hidden){const r=el.getBoundingClientRect();X=r.left+r.width/2;Y=r.top-6;}}const hw=hb.offsetWidth||200;X=clamp(X,hw/2+8,innerWidth-hw/2-8);hb.style.left=X+'px';hb.style.top=Y+'px';}else hb.hidden=true;
  const ln=dtLanes();h.querySelectorAll('.dtBn').forEach((el,l)=>{const o=ln[l];el.hidden=!o;if(!o)return;const s2=dtScr(dtBoard(l).add(new THREE.Vector3(0,.27*MF_DBS+.06,0)));el.textContent=''+(l===DT.l&&DT.on?'You':dnNm(o.nm));el.style.left=s2[0]+'px';el.style.top=s2[1]+'px';});}   /* each board's owner, over the board */   /* the watcher sees the bubble beside that board's close-up */
/* --- the end: a score screen in the dance-off style; board 1 on the left, board 2 on the right on every screen; a draw is a draw --- */
function dtResult(fresh){const fr=dtFriend(),d=fr&&fr.dt,mine=dtSum(DT.rs),th=d?dtPeerSc(d):0,both=!!d&&d.e,res=!both?0:mine>th?1:mine<th?-1:2;
  const key=JSON.stringify([mine,d?[fr.nm,th,d.e,d.rs]:0,DTOP.on&&dtTop()]);if(!fresh&&key===DT.rk)return;DT.rk=key;
  const TL=dtTop();if(DT.place)DT.place=TL.some(e=>e.k===bdMe())?1+TL.filter(e=>e.s>mine).length:0;const nm=d?esc(dnNm(fr.nm||'Friend')):'',shared=DT.place&&TL.filter(e=>e.s===mine).length>1;   /* my place, live: a friend's higher score can arrive later */
  const title=!d?''+mine+' points!':!both?'You: '+mine:res===1?'<span class="dnWinCrown" aria-hidden="true"></span> You win!':res===-1?''+nm+' wins!':'Draw!';
  const top0=DT.place;const top=DT.place?'<b class="dtTopLine">'+(shared?'Top 10: you share #'+DT.place+'!':'Your '+mine+' is #'+DT.place+' in the Top 10!')+'</b>':'';const note=(!d?(mine>=DT.best&&mine>0?'Your best yet!':'Best: '+DT.best):!both?nm+' is still throwing… ':res===-1?'Great try! Play again?':res===2?'':'Great throwing!');
  const card=(who,sc,rs,rib,l,wait)=>`<div class="dnRC dtRC ${l?'you':'me'}${rib==='WINNER'?' win':''}${rib==='DRAW'?' draw':''}">${rib==='WINNER'?'<span class="crown"></span>':''}${rib?'<span class="ribbon">'+rib+'</span>':''}<div class="nm">${who}</div><div class="sc">${sc}</div>
    <div class="cb">${wait?'throwing…':'Best round <b>'+Math.max(0,...rs.map(x=>+x||0))+'</b>'}</div><div class="dtRs">${[0,1,2].map(i=>`<span><b>${rs[i]!=null?rs[i]:'·'}</b>R${i+1}</span>`).join('')}</div></div>`;
  const rib=w=>w?'WINNER':'';
  const cs=[card(esc(dnNm(S.name||'You'))+' <small>(you)</small>',mine,DT.rs,rib(res===1),DT.l,false)];if(d)cs.push(card(nm,th,d.rs,rib(res===-1),d.l,!d.e));
  const html=`<div class="dnResultHeader dnRB ${res===1?'win':res===-1?'lose':'tie'}"><div><div class="who${res===1&&!dnCalm()?' dnResultsWin':''}" style="--c:${res===-1?'#ffb7d6':'#ffe08a'}">${title}${top0&&res!==-1?'':'<small class="dnSub">'+note+'</small>'}</div>${top}</div>
    ${dnCalm()||!(res===1||res===2||!d)?'':'<i class="dnConf" aria-hidden="true">'+'<i></i>'.repeat(72)+'</i>'}<div class="row dnResultActions"><button class="btn mint" data-a="dtagain">↻ Again</button><button class="btn white" data-a="dtbye">Done</button></div></div>${cs.join('')}`;
  if(fresh){SFX.yay();openPanel(html,{bottom:true,lock:true,cls:'dnres dtres',onClose:()=>{if(MFD.top)MFD.top.visible=true;}});if(MFD.top)MFD.top.visible=false;}else $('card').innerHTML=html;}
/* ===== end of DARTS 2 ===== */
const MF_LEAVE_T={icon:'👋',label:'Leave the table',act:()=>{mfLeaveGame();P.sit=null;}};   /* (Codex 04) at the Mafia table the action button leaves, it doesn't 'stand up' and sit you back down */
function mfSeatTaken(sp){if((MF.npcPos||[]).some(q=>q&&q.sit&&Math.hypot(q.x-sp.x,q.z-sp.z)<.3))return'a regular';const L=LOC.mafia;
  for(const a of MP.peers.values())if(a.loc==='mafia'&&a.st&&Math.hypot(a.rx-(L.ox+sp.x),a.rz-(L.oz+sp.z))<.3)return a.nm;return'';}   /* (hunt 7 C01) a friend sitting there takes the seat too */
function mfSitAndBar(L){for(const sp of MF_SPOTS){if(sp.pose!=='s')continue;const fx=Math.sin(sp.ry),fz=Math.cos(sp.ry),bar=sp.grp==='bar';
    inter(L,{x:sp.x+(bar?0:fx*.45),z:sp.z+(bar?0:fz*.45),r:bar?.95:1.05,y:bar?.7:undefined,icon:'🪑',label:()=>{const w=mfSeatTaken(sp);return w?'Taken by '+w:'Sit down';},act:()=>{if(mfSeatTaken(sp)){SFX.no();toast('Somebody\'s sitting there! 🎩',2);return;}
      const bk=sp.via&&sp.via.length?sp.via[0]:[sp.x+fx*.6,sp.z+fz*.6];P.sit={x:L.ox+sp.x,z:L.oz+sp.z,yaw:sp.ry+Math.PI,h:sp.h?1.4:undefined,lift:bar?.22:undefined,bk:[L.ox+bk[0],L.oz+bk[1],sp.ry+Math.PI]};   /* (Codex N01) standing up puts you back in the aisle, never inside the counter */P.x=P.sit.x;P.z=P.sit.z;P.yaw=P.sit.yaw;P.pitch=-.12;SFX.pop();
      if(sp.grp==='bar'){toast('🍹 "What\'ll it be, kid?"',2.4);setTimeout(()=>{if(P.sit&&mfIn())mfMenu();},700);}else toast('Comfy! Move to stand up.',2);}});}
  inter(L,{x:12.5,z:0,r:2.8,y:1.7,icon:'🍹',label:'Order at the bar',act:()=>mfMenu()});
  dtSpots(L);   /* 🎯 Darts 2: two boards */
  for(const z of[-1.8,-.6,.6,1.8])col(L,10.88,z-.2,11.3,z+.2);   /* you can't walk through the bar stools */
  inter(L,{x:10.6,z:-5.2,r:1.1,icon:'🪑',label:'Sit down',act:()=>{P.sit={x:L.ox+10.55,z:L.oz-5.15,yaw:-Math.PI*.75+Math.PI};P.x=P.sit.x;P.z=P.sit.z;P.yaw=P.sit.yaw;P.pitch=-.1;SFX.pop();toast('Comfy! Move to stand up.',2);}});   /* the darts room armchair */}   /* look at the barman to order, at a stool to sit */
const MF_MENU=[['soda','🥤','Fizzy Soda','Cherry, lime or grape',4,8],['lemonade','🍋','Lemonade','Fresh squeezed, lots of ice',5,12],['cocoa','☕','Hot Cocoa','With whipped cream',6,14],
  ['cannoli','🥐','Cannoli','Crispy shell, sweet filling',8,16],['gelato','🍨','Gelato','Pistachio & strawberry',9,18],['meatballs','🍝','Spaghetti & Meatballs','Nonna Rosa\'s recipe',14,32]];
function mfMenu(msg=''){SFX.tap();openPanel(`<div class="mfMenu"><div class="mfMenuTop"><span class="mfMenuNeon">🎷 The Back Bar</span><button class="btn x" data-a="close" aria-label="Close">✕</button></div>
  <p class="mfMenuSay">Tony the barman wipes a glass: <i>"What'll it be, kid?"</i></p><div class="mfMenuList">${MF_MENU.map(([k,i,n,d,p,f])=>{const poor=S.coins<p;return`<button class="mfMenuIt${poor?' poor':''}" data-a="mfbuy:${k}"><span class="mfMenuI">${i}</span><span class="mfMenuN"><b>${n}</b><small>${d}</small></span><span class="mfMenuDots"></span><span class="mfMenuP">${p} 🪙</span></button>`;}).join('')}</div>
  <p class="mfMenuFoot" role="status">${msg||'🍽️ Eat it right here · fills you up'} · you have ${S.coins} 🪙</p></div>`,{cls:'mfMenuCard'});}
ACT.mfbuy=k=>{const it=MF_MENU.find(m=>m[0]===k);if(!it)return;const [,i,n,,p,f]=it;if(S.coins<p){SFX.no();toast('Not enough coins for '+n+' 🪙',2.4);return;}if(S.hunger>=99){toast("You're full! Maybe later. 😊",2.4);return;}
  S.coins-=p;S.hunger=Math.min(100,S.hunger+f);SFX.eat();change();MF.served=Math.round(gameMs());mfMenu('Yum! '+i+' '+n);$('card').scrollTop=$('card').scrollHeight;};
/* the new rooms' signs (pictures stay out of the piece merge) */
function mfRoomSigns(sh){const own=(m,x,y,z,ry)=>{m.position.set(x,y,z);m.rotation.y=ry||0;m.userData.keep=1;sh.add(m);return m;};
  /* 🎷 Back Bar: a big neon over the bottles, fancy soda bottles, bar stools, paintings */
  
  const BOT=['#5fd4b0','#ff5d6c','#ffd45c','#7cc8ff','#ff9a3c','#b98cff'];for(const y of[1.28,1.78])for(let i=0;i<9;i++)own(mfMBottle(BOT[(i+(y>1.5?3:0))%6],i+(y>1.5?1:0)),13.12,y,-1.95+i*.49,-Math.PI/2);
  for(const z of[-1.8,-.6,.6,1.8])own(mfMStool(),11.1,0,z,Math.PI/2);
  own(mfMPainting('pasta',.8,.62),5.31,1.55,-1.9,Math.PI/2);own(mfMPainting('wain-top-hats',1.0,.77),9.3,1.6,3.99,Math.PI);
  
  for(const [x,z,ry] of[[13.29,-3.0,-Math.PI/2],[5.31,-3.0,Math.PI/2],[7.0,3.99,Math.PI],[11.6,3.99,Math.PI]])own(mfMSconce(),x,0,z,ry);
  /* 🃏 Card Room: a real dartboard, cards on the table, paintings */
  for(const x of DT_LX){const d=own(mfMDart(),x,MF_DBY,DT_BZ,0);d.scale.setScalar(MF_DBS);MFD.board.push(d);}   /* 🎯 Darts 2: two boards side by side (owner 5 Dec) */
  MFD.chalk=own(mfMChalk(),8.8,2.25,-10.24,0);MFD.chalk.scale.setScalar(.9);MFD.top=own(dtMTop(),11.24,1.7,-6.75,-Math.PI/2);MFD.top.scale.setScalar(1.25);mfDartDraw();   /* 🏆 Darts 2: the Top 10 board between the two dartboards */
  own(mfMPainting('ronner-kittens',1.2,.74),6.31,1.65,-6.6,Math.PI/2);
  for(const [x,z,ry] of[[11.29,-5.3,-Math.PI/2],[6.31,-7.65,Math.PI/2]])own(mfMSconce(),x,0,z,ry);}

/* --- the bots in the room (everyone draws them from the shared seats) --- */
/* --- chat: everyone's phrases into the log and as bubbles --- */
function mfPhrase(pi,tgt,v){const cat=MF_PH[Math.floor(pi/100)],t=cat&&cat[1][pi%100];if(!t)return'';const s=tgt&&v.seats.find(x=>x.k===tgt);return t.replace('{p}',s?dnNm(s.nm):'someone');}
function mfChat(v){if(!v)return;const add=(who,n,pi,tgt)=>{const key=who+'|'+n;if(MF.seen.has(key))return;MF.seen.add(key);const s=v.seats.find(x=>x.k===who);if(!s)return;
    const txt=mfPhrase(pi,tgt,v);if(!txt)return;MF.log.push({who:s.nm,txt,ghost:!s.al,t:performance.now()});if(MF.log.length>40)MF.log.shift();
    if(tgt&&v.ph==='day'){const c=Math.floor(pi/100);if(c===0)MF.arrow={a:v.seats.indexOf(s),b:v.seats.findIndex(x=>x.k===tgt),t:performance.now()};if(c<=1)MF.react={k:tgt,t:performance.now(),e:c===0?['😱','😱','🙀'][pi%3]:['😊','🥹','😌'][pi%3]};}   /* the accused gasps, the defended smiles */
    if(!s.b&&tgt&&Math.floor(pi/100)===0)MF.hacc.push([v.d,tgt,pi%100===12?3:pi%100===13?-3:1]);   /* the regulars listen to real players too */
    const i=v.seats.indexOf(s);MF.bubbles=MF.bubbles.filter(b=>b.i!==i);MF.bubbles.push({i,txt,t:performance.now()});if(MF.bubbles.length>3)MF.bubbles.shift();   /* one bubble per seat, 3 at most */if(who!==mfMe())SFX.talk();};
  for(const b of v.bc)add(b[1],'b'+b[0],b[2],b[3]);
  for(const s of v.seats){if(s.b)continue;const c=s.k===mfMe()?MF.mine.c:s.k===v.host?((MP.peers.get(v.host)||{}).mf||{}).c:((MP.peers.get(s.k)||{}).mf||{}).c;if(Array.isArray(c))for(const m of c)if(Array.isArray(m))add(s.k,m[0],m[1],m[2]);}}
function mfBubbles(){let host=$('mfBub');if(!host){host=document.createElement('div');host.id='mfBub';document.body.appendChild(host);}
  if(!mfIn()){host.innerHTML='';return;}const now=performance.now(),L=LOC.mafia,v3=new THREE.Vector3();
  MF.bubbles=MF.bubbles.filter(b=>now-b.t<5200);
  const phoneGame=innerHeight<500&&document.body.classList.contains("mfGame");   /* a sideways phone in a game: only the newest 2 bubbles, so they don't pile up */
  host.innerHTML=(phoneGame?MF.bubbles.slice(-1):MF.bubbles).map(b=>{const q=b.n!=null?MF.npcPos&&MF.npcPos[b.n]:null,s=q?{x:L.ox+q.x,z:L.oz+q.z}:L.seats[b.i];if(!s)return'';v3.set(s.x,q&&!q.sit?2.05:(document.body.classList.contains('mfGame')?2.3:1.75),s.z).project(camera);if(v3.z>1||Math.abs(v3.x)>1.1||Math.abs(v3.y)>1.1)return'';
    const ui=$('mfUi'),r=ui&&ui.offsetParent&&ui.getBoundingClientRect(),maxX=r&&r.left>innerWidth*.3?r.left-110:innerWidth-110,maxY=r&&r.left<=innerWidth*.3?r.top-10:innerHeight-10;let x=clamp((v3.x*.5+.5)*innerWidth,110,maxX),y=clamp((-v3.y*.5+.5)*innerHeight,96,maxY);const tg=b.n==null&&document.body.classList.contains('mfGame')&&document.querySelector(`#mfTags [data-i="${b.i}"]`);if(tg&&tg.style.display!=='none'){const r=tg.getBoundingClientRect();x=clamp(r.left+r.width/2,innerHeight<500?100:135,innerWidth-(innerHeight<500?100:135));y=tg.classList.contains('edge')?r.top-2:Math.max(r.bottom,innerHeight<500?150:170);b._tg=tg;}   /* in a game a bubble sits right on its speaker's name tag */   /* bubbles stay off the top bar and the panel */const k=MF.bubbles.indexOf(b),yy=y+(MF.bubbles.slice(0,k).filter(o=>Math.abs((o._x||0)-x)<200&&Math.abs((o._y||0)-y)<40).length)*(tg?-34:40);b._x=x;b._y=y;const vv=b._tg&&mfView(),sn=vv&&vv.seats[b.i];return`<div class="mfB${b._tg?' nm':''}" style="left:${Math.round(x)}px;top:${Math.round(yy)}px;opacity:${Math.min(1,(5200-(now-b.t))/600)}">${sn?`<b>${esc(dnNm(sn.nm).split(' ')[0])}</b>`:''}${esc(b.txt)}</div>`;}).join('');
  if(document.body.classList.contains('mfGame')){const on=new Set(MF.bubbles.filter(b=>b._tg).map(b=>String(b.i)));for(const t of document.querySelectorAll('#mfTags .mfTag'))t.classList.toggle('talk',on.has(t.dataset.i));}}
/* --- the panel --- */
function mfUiShow(on){let el=$('mfUi');if(!on){if(el)el.remove();const b=$('mfBub');if(b)b.innerHTML='';document.body.classList.remove('mfNight','mfOn','mfPlaying','mfGame','mfSleep');mfPlayOff();return;}
  if(!el){el=document.createElement('div');el.id='mfUi';document.body.appendChild(el);el.addEventListener('click',mfUiClick);}document.body.classList.add('mfOn');mfUiDraw(true);}
function mfUiClick(e){const b=e.target.closest('[data-mf]');if(!b)return;e.stopPropagation();const [k,v]=b.dataset.mf.split(':');
  if(k==='start'){if(MF.g&&MF.g.ph==='lobby')mfStart();}
  else if(k==='again'||k==='end'){if(MF.g)mfEndGame();else mfNew();}
  else if(k==='leave'){mfLeaveGame();P.sit=null;}
  else if(k==='close'){mfUiShow(false);}
  else if(k==='cat'){MF.ui.cat=+v;MF.ui.need=null;SFX.tap();}
  else if(k==='ph'){const pi=+v,t=MF_PH[Math.floor(pi/100)][1][pi%100];if(t.includes('{p}')){MF.ui.need=pi;SFX.tap();}else mfSay(pi);}
  else if(k==='pt'){if(MF.ui.need!=null)mfSay(MF.ui.need,v);}
  else if(k==='np'||k==='vt'||k==='rd')mfAct(k,v);
  mfUiDraw(true);}
function mfUiDraw(force){const el=$('mfUi');if(!el)return;const v=mfView();if(!v){el.innerHTML=`<div class="mfTop"><b>🎩 The Velvet Room</b></div><div class="mfBtns"><button class="btn butter" data-mf="close">OK</button></div>`;return;}
  const now=realMs(),left=Math.max(0,Math.ceil((v.t-now)/1000)),me=v.seats.find(s=>s.k===mfMe()),R=me&&me.r&&MF_ROLES[me.r];
  const sig=[v.id,v.ph,left,v.seats.map(s=>s.k+s.al+(v.vt.find(x=>x[0]===s.k)||[''])[1]).join(),JSON.stringify(MF.act),MF.ui.cat,MF.ui.need,MF.log.length,v.ev,v.mp.join()].join('|');
  if(!force&&sig===MF.ui.sig)return;MF.ui.sig=sig;
  document.body.classList.toggle('mfNight',v.ph==='night');
  document.body.classList.toggle('mfPlaying',v.ph!=='lobby'&&v.ph!=='end');   /* the look-around tip stays off the table during a game */
  const host=!!MF.g,ph=v.ph,mafia=me&&me.r==='m',iAmGhost=me&&!me.al;
  const title={gather:left>0?'⏳ Starting in '+left+'s':'🚶 The regulars are sitting down…',lobby:'🎩 Waiting at the table',roles:'🃏 Your secret role',night:'🌙 Night, round '+v.d+(me&&me.al?'':' · 👻'),dawn:'🌅 Morning',day:'☀️ Talk time, round '+v.d,vote:'🗳️ Vote!',verdict:'⚖️ The town decides',end:'🏁 Game over'}[ph]||'';
  let hint='';
  if(ph==='gather')hint='Grab a seat: tap the table! The regulars are coming over…';
  else if(ph==='lobby')hint=host?`${v.seats.length} at the table. Tap <b>🎩 Start the game</b>: the regulars walk over and fill the empty seats.`:`Waiting for ${esc(dnNm(v.hostNm))} to start…`;
  else if(ph==='roles')hint=R?`You are <b style="color:${R.c}">${R.i} ${R.n}</b>. ${R.t}${mafia?' Your partner: '+v.seats.filter(s=>s.r==='m'&&s.k!==mfMe()).map(s=>esc(dnNm(s.nm))).join(', '):''}`:'';
  else if(ph==='night')hint=(MF.act.np&&!iAmGhost?`✔ You picked <b>${esc(dnNm((v.seats.find(s=>s.k===MF.act.np)||{}).nm||''))}</b>. `:'')+(!me?'👀 A game is on. You can watch, and join the next one.':iAmGhost?'👻 You watch from the shadows.':me.r==='t'?'Close your eyes… 😴 The town sleeps.':me.r==='m'?'🎩 Pick someone to catch (your partner sees your pick).':me.r==='d'?'🩺 Pick someone to protect.':'🔍 Pick someone to check.');
  else if(ph==='dawn'||ph==='verdict'||ph==='end')hint=esc(v.ev);
  else if(ph==='day')hint=(v.ev?esc(v.ev)+' ':'')+(me&&!me.al?'👻 Watch the talk.':'Talk, then tap <b>Ready to vote</b>.');
  else if(ph==='vote')hint='Tap who you think is Mafia (or Skip).';
  if(ph==='end'&&v.hi&&v.hi.length)hint+=`<div class="mfStory">${v.hi.map(h=>`<div>${esc(h)}</div>`).join('')}</div>`;   /* the story of the game */
  {const lc=me&&me.r==='c'&&(ph==='dawn'||ph==='day')?v.ck.filter(c=>c[0]===mfMe()).slice(-1)[0]:null,ls=lc&&v.seats.find(s=>s.k===lc[1]);if(ls)hint+=`<div class="mfCheck ${lc[2]?'bad':'ok'}">🔍 Your check: <b>${esc(dnNm(ls.nm))}</b> ${lc[2]?'is MAFIA! 🎩':'is not Mafia ✅'}</div>`;}
  const myCk=me&&me.r==='c'?v.ck.filter(c=>c[0]===mfMe()):[];
  const tally={},voters={};for(const [a,t] of v.vt){const s=v.seats.find(x=>x.k===a);if(s&&s.al){tally[t]=(tally[t]||0)+1;(voters[t]=voters[t]||[]).push(dnNm(s.nm).split(' ')[0]);}}
  const shown=ph==='gather'?v.seats.concat(v.gb.slice().sort((a,b)=>a[1]-b[1]).map(e=>({k:'b'+e[0],nm:MF_BOTS[e[0]][0],b:true,al:true,r:'',walk:realMs()<e[2]+((mfRoute(mfIdle(e[0],e[2]).spot,mfSeatPlace(e[1])).len/MF_WALK)*1000)}))):v.seats;
  const seats=shown.map(s=>{const mine=s.k===mfMe(),showRole=mine&&s.r||ph==='end'||(mafia&&s.r==='m');   /* the dead keep their role secret until the end (4 Dec, owner) */const r=showRole&&s.r&&MF_ROLES[s.r];
    const ck=myCk.find(c=>c[1]===s.k);const picked=ph==='night'&&MF.act.np===s.k||ph==='vote'&&MF.act.vt===s.k;const mp=mafia&&ph==='night'?v.mp.filter(x=>x[1]===s.k&&x[0]!==mfMe()).length:0;
    const can=!iAmGhost&&s.al&&((ph==='night'&&me&&me.r!=='t'&&(me.r==='d'||!mine)&&!(me.r==='m'&&s.r==='m'))||(ph==='vote'&&!mine));
    return`<button class="mfSeat${s.al?'':' ghost'}${mine?' me':''}${picked?' picked':''}" ${can?`data-mf="${ph==='night'?'np':'vt'}:${esc(s.k)}"`:'disabled'}><span class="mfN">${s.al?'':s.how==='v'?'🗳️ ':'👻 '}${esc(dnNm(s.nm))}${mine?' (you)':''}</span>${s.walk?'<span class="mfR"><i>🚶 coming…</i></span>':''}
      <span class="mfR">${r?`<i style="color:${r.c}">${r.i} ${r.n}</i>`:''}${ck?`<i class="${ck[2]?'bad':'ok'}">${ck[2]?'🎩 Mafia!':'✅ Not Mafia'}</i>`:''}${mp?`<i class="bad">🎩×${mp}</i>`:''}${(ph==='vote'||ph==='verdict')&&tally[s.k]?`<i class="vote">🗳️ ${tally[s.k]}: ${esc(voters[s.k].join(', '))}</i>`:''}</span></button>`;}).join('');
  let actions='';
  if(ph==='gather')actions=host?`<button class="btn white" data-mf="end">✋ Stop the countdown</button>`:`<button class="btn white" data-mf="leave">Leave</button>`;
  else if(ph==='lobby')actions=host?`<button class="btn mint" data-mf="start">🎩 Start the game</button><button class="btn white" data-mf="leave">Leave</button>`:`<button class="btn white" data-mf="leave">Leave</button>`;
  else if(ph==='day'&&me&&me.al)actions=MF.act.rd?`<span class="mfWait">✅ Ready. Waiting for the others…</span>`:`<button class="btn butter" data-mf="rd:1">🗳️ Ready to vote</button>`;
  else if(ph==='vote'&&me&&me.al)actions=`<button class="btn white${MF.act.vt==='skip'?' picked':''}" data-mf="vt:skip">🙅 Skip</button>`;
  else if(ph==='end')actions=`${host?'<button class="btn mint" data-mf="again">🔁 Back to the table</button>':''}<button class="btn white" data-mf="leave">👋 Leave the table</button>`;
  if(!me&&!['lobby','gather','end'].includes(ph))actions+=`<button class="btn white" data-mf="close">👀 Close</button>`;   /* (hunt 8 C07) someone watching without a seat can close the panel */
  /* the phrases */
  if(host&&!['lobby','gather','end'].includes(ph))actions+=`<button class="btn white mfEnd" data-mf="end">🛑 End game</button>`;   /* the host can stop a game, so others can join again */
  let chat='';if(me&&ph!=='lobby'&&ph!=='roles'&&ph!=='end'&&!(ph==='night'&&me.al)){
    const cats=iAmGhost?[MF_GHOST_CAT]:MF_PH.map((c,i)=>i).filter(i=>i!==MF_GHOST_CAT);if(!cats.includes(MF.ui.cat))MF.ui.cat=cats[0];
    if(MF.ui.need!=null){chat=`<div class="mfPick"><span>Who? →</span>${v.seats.filter(s=>s.al&&s.k!==mfMe()).map(s=>`<button class="mfChip" data-mf="pt:${esc(s.k)}">${esc(dnNm(s.nm))}</button>`).join('')}<button class="mfChip x" data-mf="cat:${MF.ui.cat}">✕</button></div>`;}
    else chat=`<div class="mfCats">${cats.map(i=>`<button class="mfTab${i===MF.ui.cat?' on':''}" data-mf="cat:${i}">${MF_PH[i][0]}</button>`).join('')}</div><div class="mfPh">${MF_PH[MF.ui.cat][1].map((t,j)=>`<button class="mfChip" data-mf="ph:${MF.ui.cat*100+j}">${esc(t.replace('{p}','…'))}</button>`).join('')}</div>`;}
  const log=MF.log.slice(-8).map(l=>`<div class="mfL${l.ghost?' ghost':''}"><b>${esc(dnNm(l.who))}:</b> ${esc(l.txt)}</div>`).join('');
  el.className=(ph==='roles'?'roles ':ph==='end'?'end ':'')+'ph-'+ph;
  const wme=ph==='end'&&v.win&&v.seats.find(s=>s.k===mfMe()),won=wme&&(wme.r==='m')===(v.win==='mafia');
  el.innerHTML=`${wme?`<div class="mfWinHd ${won?'win':'lose'}"><i>${v.win==='town'?'🏮':'🎩'}</i><div><b>${won?'You win! 🎉':'Good game! 💪'}</b><span>${v.win==='town'?'The town wins!':'The Mafia wins!'}</span></div></div>`:''}<div class="mfTop"><div><b>${title}</b>${left&&ph!=='lobby'&&ph!=='end'&&ph!=='gather'?`<span class="mfTime">${left}s</span>`:''}</div><div class="mfHint">${hint}</div></div>
    <div class="mfMid"><div class="mfSeats">${seats}</div><div class="mfLog">${log||'<div class="mfL dim">The room is quiet…</div>'}</div></div>
    ${chat?`<div class="mfChat">${chat}</div>`:''}<div class="mfBtns">${actions}</div>`;}
/* --- the room's light: one warm lamp over the table, darker at night in the game --- */
function mfRoomLight(){if(!mfIn()){if(MF.lc){lamp.color.copy(MF.lc);MF.lc=null;}return;}if(!MF.lc&&lamp.color)MF.lc=lamp.color.clone();const v=mfView(),night=v&&v.ph==='night'?1:0;MF.nk=lerp(MF.nk||0,night,.05);
  hemi.intensity=Math.min(hemi.intensity,.42)*(1-.55*MF.nk);hemi.color.lerp(MF.warm||(MF.warm=new THREE.Color('#ffd9b0')),.6);hemi.groundColor.set('#3a1e2c');sun.intensity=Math.min(sun.intensity,.3);
  lamp.intensity=1.75-.6*MF.nk;lamp.color&&lamp.color.set(MF.nk>.5?'#9fb4ff':'#ffcf8a');{const rm=mfRoomOf(P.x-CUR.ox,P.z-CUR.oz),c=rm==='V'?[0,0]:rm==='B'?[9.25,0]:[8.7,-7.4];const tx=CUR.ox+c[0],tz=CUR.oz+c[1],q=MF.lp||(MF.lp={x:tx,z:tz});if(Math.abs(q.x-tx)>30){q.x=tx;q.z=tz;}else{q.x+=(tx-q.x)*.06;q.z+=(tz-q.z)*.06;}lamp.position.set(q.x,2.1,q.z);}   /* (Codex N03) its own position, so the glide finishes */   /* glides between rooms (no sudden switch) */   /* the room light hangs over the room you are in */if(CUR.cone)CUR.cone.material.opacity=.05-.03*MF.nk;}
function mfPeers(){if(!mfIn()||!MP.grp)return;const v=mfView();if(!v)return;const L=LOC.mafia;
  v.seats.forEach((s,i)=>{if(s.b||s.k===mfMe())return;const a=MP.peers.get(s.k);if(!a||!a.av||a.loc!=='mafia')return;const st=L.seats[i],R=a.av.root;
    R.position.set(st.x,-.07+(s.al?0:.15),st.z);R.rotation.y=st.yaw;sitPose(a.av);a.av.b.position.y=0;});}
/* --- the game without menus (owner 4 Dec): the view locked at your seat, tap a person to pick them, votes over heads, eyes shut at night --- */
const MF_EMO=[[0,'👉'],[1,'🛡️'],[2,'👍'],[3,'🤔']];
function mfGameOn(v){if(!v||!mfIn()||MF.left===v.id)return false;return v.seats.some(s=>s.k===mfMe())&&['roles','night','dawn','day','vote','verdict'].includes(v.ph);}
function mfCanPick(v,s){const me=v.seats.find(x=>x.k===mfMe());if(!me||!me.al||!s||!s.al)return false;const mine=s.k===mfMe();
  if(MF.ui.need!=null)return v.ph==='day'&&!mine;
  if(v.ph==='night')return me.r!=='t'&&(me.r==='d'||!mine)&&!(me.r==='m'&&s.r==='m')&&!MF.act.np;
  if(v.ph==='vote')return !mine&&!MF.act.vt;return false;}
function mfReveal(v,me){const old=$('mfRev');if(old)old.remove();const won=(me.r==='m')===(v.win==='mafia'),d=document.createElement('div');d.id='mfRev';   /* the big reveal: every secret role flips over, then the result panel slides in */
  d.innerHTML=`<div class="rh ${won?'win':'lose'}"><i>${v.win==='town'?'🏮':'🎩'}</i><b>${won?'You win! 🎉':'You lose! 🥲'}</b><span>${v.win==='town'?'The town wins!':'The Mafia wins!'}</span></div>${v.ev?`<div class="rw">${esc(v.ev.replace(/^The (town|Mafia) wins! */,''))}</div>`:''}<div class="rr">${v.seats.map((s,j)=>{const R=MF_ROLES[s.r]||{i:'❔',n:'',c:'#fff'};return`<div class="rc${s.r==='m'?' m':''}${s.k===mfMe()?' me':''}${s.al?'':' out'}${(s.r==='m')===(v.win!=='town')?' w':' l'}" style="animation-delay:${.15+j*.07}s;--rc:${R.c}">${s.k===mfMe()?'<u>YOU</u>':''}<i>${R.i}</i>${s.al?'<s class="in">✅ still in</s>':`<s>${s.how==='v'?'🗳️ voted out':'🌙 caught'}</s>`}<b>${esc(dnNm(s.nm).split(' ')[0])}</b><em>${R.n}</em></div>`;}).join('')}</div>`;
  document.body.appendChild(d);document.body.classList.add('mfRevOn');setTimeout(()=>{d.classList.add('out');document.body.classList.remove('mfRevOn');setTimeout(()=>d.remove(),600);},4200);}
function mfConfetti(){const old=$('mfConf');if(old)old.remove();const d=document.createElement('div');d.id='mfConf';d.innerHTML=Array.from({length:44},(_,j)=>`<i style="left:${(j*23%100)}%;background:${['#ffd45c','#ff5d6c','#5fd0ff','#7ee08a','#c58cff'][j%5]};animation-delay:${(j%11)*.12}s;animation-duration:${2.2+(j%5)*.3}s"></i>`).join('');document.body.appendChild(d);setTimeout(()=>d.remove(),4500);}
MF.hid=new Set();const _mfR=new THREE.Vector3(),_mfV=new THREE.Vector3(),_mfGhostC=new THREE.Color('#9fd0ff'),_mfGhostE=new THREE.Color('#4f86c6');   /* (critic 73) baked people keep their colours in the vertices, so a ghost also glows blue */
function mfPick(k){const v=mfView();if(!v)return false;const s=v.seats.find(x=>x.k===k);if(!mfCanPick(v,s))return false;
  if(MF.ui.need!=null){const pi=MF.ui.need;MF.ui.need=null;mfSay(pi,k);if(Math.floor(pi/100)===0&&v.ph==='day'){MF.arrow={a:v.seats.findIndex(x=>x.k===mfMe()),b:v.seats.findIndex(x=>x.k===k),t:performance.now()};MF.react={k,t:performance.now(),e:'😱'};}mfBanner('👉','You accused '+esc(dnNm(s.nm))+'!','','say');}else{mfAct(v.ph==='night'?'np':'vt',k);mfBanner('✅',(v.ph==='night'?'Your pick: ':'You voted: ')+esc(dnNm(s.nm).split(' ')[0]),'','say');}SFX.pop();MF.hudSig='';return true;}
function mfEmo(c){const v=mfView();if(!v)return;const me=v.seats.find(s=>s.k===mfMe());if(!me)return;const ghost=!me.al;if(ghost)c=MF_GHOST_CAT;
  const L=MF_PH[c][1],want=c===0,js=L.map((t,j)=>t.includes('{p}')===want?j:-1).filter(j=>j>=0),j=js[(MF.n+v.d)%js.length];   /* a different line each time, same kind */
  if(want){MF.ui.need=c*100+j;SFX.tap();}else{MF.ui.need=null;mfSay(c*100+j);}MF.hudSig='';}
function mfPlayOff(){if(MF.hid){for(const r of MF.hid)r.visible=true;MF.hid.clear();}for(const id of['mfHud','mfTags','mfLids','mfFly','mfArr']){const e=$(id);if(e)e.remove();}mfShutEyes(null);const L=LOC.mafia;if(L&&L.mfRing)for(const m of L.mfRing)m.visible=false;if(L&&L.mfSpot)L.mfSpot.visible=false;}
function mfPlayClick(e){const b=e.target.closest('[data-mfp]');if(!b)return;e.preventDefault();e.stopPropagation();const [k,a]=b.dataset.mfp.split(':');const v=mfView();
  if(k==='pick')mfPick(a);else if(k==='emo')mfEmo(+a);else if(k==='rd')mfAct('rd',1);else if(k==='skip')mfAct('vt','skip');else if(k==='end'){if(!MF.g);else if(MF.endSure&&performance.now()-MF.endSure<3000){MF.endSure=0;mfEndGame();}else{MF.endSure=performance.now();MF.hudSig='';setTimeout(()=>{MF.hudSig='';},3100);}}   /* End game asks once: tap again within 3 s */else if(k==='leave'){mfLeaveGame();P.sit=null;}else if(k==='x'){MF.ui.need=null;}
  MF.hudSig='';}
function mfTapScene(e){if(!document.body.classList.contains('mfGame')||(e.target.id!=='c'&&e.target.id!=='touch'))return;const v=mfView(),L=LOC.mafia;if(!v||!L)return;   /* (owner 5 Dec) tap the PERSON: a ray from your eye to whoever you touched */
  const objs=[],key=new Map();v.seats.forEach(s=>{if(s.k===mfMe())return;let root=null;if(s.b){const i=MF_BOTS.findIndex(b=>b[0]===s.nm);root=L.npc&&L.npc[i]&&L.npc[i].root;}else{const a=MP.peers.get(s.k);root=a&&a.av&&a.av.root;}if(root&&root.visible){objs.push(root);key.set(root,s.k);}});
  const r=new THREE.Raycaster(),c=renderer.domElement.getBoundingClientRect();r.setFromCamera({x:(e.clientX-c.left)/c.width*2-1,y:-(e.clientY-c.top)/c.height*2+1},camera);
  let k=null;for(const h of r.intersectObjects(objs,true)){let o=h.object;while(o&&!key.has(o))o=o.parent;if(o){k=key.get(o);break;}}
  if(k){const s=v.seats.find(x=>x.k===k);if(mfCanPick(v,s)){e.preventDefault();e.stopPropagation();mfPick(k);}}}
addEventListener('pointerdown',mfTapScene,true);
function mfShutEyes(keys){const L=LOC.mafia;if(!L)return;const want=new Set(keys||[]);   /* awake at night (Mafia, Doctor, Detective): everyone else sleeps with eyes shut */
  const lid=(p,on)=>{if(!p||!p.head)return;let g=p.head.userData.mfLid;if(!g&&on){g=new THREE.Group();const sk=p.skin||'#f2c4a0';for(const x of[-.11,.11]){const b=new THREE.Mesh(new THREE.BoxGeometry(.11,.135,.016),mat(sk));b.position.set(x,.23,.238);g.add(b);const l=new THREE.Mesh(new THREE.BoxGeometry(.085,.016,.01),mat('#1d1622'));l.position.set(x,.212,.249);g.add(l);}p.head.add(g);p.head.userData.mfLid=g;}if(g)g.visible=on;};
  if(L.npc)L.npc.forEach((p,i)=>lid(p,want.has('b'+i)));
  for(const a of MP.peers.values())if(a.av)lid(a.av,want.has(a.peer));}
function mfPlay(v){const on=mfGameOn(v);document.body.classList.toggle('mfGame',on);const hp=on||!!(v&&v.ph==='gather'&&v.seats.some(s=>s.k===mfMe()));   /* the gathering too: pets and their tags out of the way */
  for(const q of PET_ACTORS)if(q.g){if(hp&&q.loc==='mafia'){q.g.visible=false;q.mfHid=1;}else if(q.mfHid){q.g.visible=true;q.mfHid=0;}}   /* your pets wait out of view while you play */
  for(const a of MP.peers.values()){if(a.av)a.av.root.children.forEach(c=>{if(c.userData&&c.userData.txt!=null)c.visible=!(hp&&a.loc==='mafia');});if(hp&&a.loc==='mafia'&&a.pets)for(const q of a.pets)if(q.g)q.g.visible=false;}   /* a friend's floating name and pets: out of the way while you play */   /* a friend's floating name: the game shows its own tag */
  if(!on){if($('mfHud')||$('mfTags'))mfPlayOff();document.body.classList.remove('mfSleep');return;}
  if(document.pointerLockElement)document.exitPointerLock();   /* the mouse is for tapping people now */
  const me=v.seats.find(s=>s.k===mfMe()),ph=v.ph,L=LOC.mafia,now=realMs(),left=Math.max(0,Math.ceil((v.t-now)/1000)),R=me.r&&MF_ROLES[me.r],ghost=!me.al;
  const sleep=ph==='night'&&me.al&&me.r==='t';document.body.classList.toggle('mfSleep',sleep);document.body.classList.toggle('mfVote',ph==='vote'||ph==='verdict');
  {let lids=$('mfLids');if(!lids){lids=document.createElement('div');lids.id='mfLids';lids.innerHTML='<i></i><i></i><div class="sky">'+Array.from({length:28},(_,j)=>`<s style="left:${(j*37%100)}%;top:${(j*53%46)+3}%;animation-delay:${(j%7)*.4}s;font-size:${10+j%4*5}px">✦</s>`).join('')+'<s class="shoot">☄️</s></div><span class="mn">🌙</span><b>😴</b><em>Zzz… the Mafia is choosing.<br>Wait for morning!</em><span class="st">✦ ✧ ✦ ✧ ✦</span><div class="fld"><div class="fence"><i></i><i></i><i></i><i></i></div><div class="grass"></div></div><div class="shTip">👆 Tap the sheep in the air!</div><div class="aw">Awake now: <u>🎩 Mafia</u><u>🩺 Doctor</u><u>🔍 Detective</u></div><div class="cnt">🐑 <b>0</b> <span class="sp">·</span> ⭐ <span class="go">0</span><i class="pips"></i></div>';lids.addEventListener('pointerdown',mfSheepTap);document.body.appendChild(lids);}}
  mfShutEyes(ph==='night'&&me.al&&me.r!=='t'?v.seats.filter(s=>s.k!==mfMe()).map(s=>s.b?'b'+MF_BOTS.findIndex(b=>b[0]===s.nm):s.k):null);
  let hud=$('mfHud'),tags=$('mfTags');if(!$('mfFly')){const f=document.createElement('div');f.id='mfFly';f.innerHTML=Array.from({length:14},(_,j)=>`<i style="left:${(j*29%92)+4}%;top:${(j*41%60)+18}%;animation-delay:${(j%5)*.7}s;animation-duration:${5+j%4}s"></i>`).join('');document.body.appendChild(f);}
  if(!hud){hud=document.createElement('div');hud.id='mfHud';document.body.appendChild(hud);hud.addEventListener('pointerdown',mfPlayClick);}
  if(!tags){tags=document.createElement('div');tags.id='mfTags';document.body.appendChild(tags);tags.addEventListener('pointerdown',mfPlayClick);}
  const tally={};for(const [a,t] of v.vt){const s=v.seats.find(x=>x.k===a);if(s&&s.al)(tally[t]=tally[t]||[]).push(dnNm(s.nm).slice(0,1).toUpperCase());}
  const myCk=me.r==='c'?v.ck.filter(c=>c[0]===mfMe()):[],mafia=me.r==='m';
  const sig=[v.id,ph,left,me.al,JSON.stringify(MF.act),MF.ui.need,v.vt.join(),v.mp.join(),v.seats.map(s=>s.k+s.al).join()].join('|');
  if(sig!==MF.hudSig){MF.hudSig=sig;
    const icon={roles:'🃏',night:'🌙',dawn:'🌅',day:'☀️',vote:'🗳️',verdict:'⚖️'}[ph];
    let tip='';
    if(ph==='night')tip=ghost?'👻 Ghost: watch':me.r==='t'?'😴 Eyes closed':MF.act.np?'✅ Done':me.r==='m'?'👆 Tap who to catch':me.r==='d'?'👆 Tap who to protect':'👆 Tap who to check';
    else if(ph==='day')tip=MF.ui.need!=null?'👆 Tap who to accuse':ghost?'👻 You\'re out: say Boo!':MF.act.rd?'✅ Waiting…':'Talk!';
    else if(ph==='verdict')tip='⚖️ The verdict';
    else if(ph==='dawn')tip='🌅 Morning news';
    else if(ph==='vote')tip=ghost?'👻 Ghost: watch':MF.act.vt?'✅ Voted':'👆 Tap who to vote out';
    if(R)tip=`<span class="mfRole" style="color:${R.c}">${ph==='roles'?'Your role: ':''}${R.i} ${R.n}</span>`+(tip?' · '+tip:'');   /* your role always shows in the pill */
    let btns='';
    if(ph==='day'&&!ghost){btns=MF.ui.need!=null?`<button class="mfE x" data-mfp="x">✕<small>Back</small></button>`:MF_EMO.map(([c,e])=>`<button class="mfE" data-mfp="emo:${c}">${e}<small>${['Accuse','Defend','Agree','Hmm…'][c]}</small></button>`).join('');btns+=MF.act.rd?'':`<button class="mfE go" data-mfp="rd">✅<small>Ready</small></button>`;}
    else if(ph==='day'&&ghost)btns=`<button class="mfE" data-mfp="emo:${MF_GHOST_CAT}">👻<small>Boo</small></button>`;
    else if(ph==='vote'&&!ghost&&!MF.act.vt)btns=`<button class="mfE" data-mfp="skip">🙅<small>Skip</small></button>`;
    else if(ph==='night'&&!ghost&&me.r==='d'&&!MF.act.np)btns=`<button class="mfE" data-mfp="pick:${esc(mfMe())}">🛡️<small>Me</small></button>`;   /* the Doctor can protect themself, as the role card says (hunt 13 C03) */
    const endB=`<div class="mfTop">${MF.g?`<button class="mfE end" data-mfp="end">🛑 ${MF.endSure&&performance.now()-MF.endSure<3000?'Sure? Tap again':'End game'}</button>`:''}<button class="mfE end" data-mfp="leave">👋 Leave</button></div>`;
    hud.innerHTML=`<div class="mfPill">${icon}${left>0?`<b class="${left<=10&&(ph==='day'||ph==='vote'||ph==='night')?'hurry':''}">⏱ ${left}s</b>`:''}${tip?`<i>${tip}</i>`:''}</div>${mafia&&ph==='night'&&v.mp.length?`<div class="mfNote team"><b>🤫 Mafia team</b>${v.mp.map(x=>{const a=v.seats.find(q=>q.k===x[0]),b=v.seats.find(q=>q.k===x[1]);return a&&b?`<span>${x[0]===mfMe()?'Your pick':esc(dnNm(a.nm).split(' ')[0])+' picks'}: 🎯 ${esc(dnNm(b.nm).split(' ')[0])}</span>`:'';}).join('')}${new Set(v.mp.map(x=>x[1])).size>1?`<span class="dif">⚖️ Different picks: the one sitting first at the table counts</span>`:''}</div>`:''}${myCk.length&&ph!=='roles'?`<div class="mfNote"><b>🔍 My notes</b>${myCk.map(c=>{const t=v.seats.find(x=>x.k===c[1]);return t?`<span class="${c[2]?'bad':'ok'}">${esc(dnNm(t.nm).split(' ')[0])}: ${c[2]?'🎩 Mafia!':'✅ not Mafia'}</span>`:'';}).join('')}</div>`:''}${ph==='verdict'&&v.out?(()=>{const o=v.seats.find(x=>x.k===v.out),mf=/MAFIA!/.test(v.ev||'');return o?`<div class="mfStamp ${mf?'m':'t'}" style="animation-delay:-${Math.max(0,Math.round(realMs()-v.t))}ms"><small>${esc(dnNm(o.nm).split(' ')[0])} is voted out…</small>${mf?'🎩 MAFIA!':'😇 Not Mafia'}</div>`:'';})():''}${ph==='dawn'&&v.ev?`<div class="mfNews">${esc(v.ev)}</div>`:''}${btns?`<div class="mfBar">${btns}</div>`:''}${ph==='roles'&&R?`<div class="mfCard" style="--rc:${R.c};animation-delay:-${Math.round(mfCardMs(v))}ms,${3600-Math.round(mfCardMs(v))}ms"><div class="ci">${R.i}</div><div class="cy">You are the</div><div class="cn">${R.n}</div><div class="ct">${R.t}</div>${mafia?`<div class="cp">🤫 Your partner: ${v.seats.filter(s=>s.r==='m'&&s.k!==mfMe()).map(s=>esc(dnNm(s.nm))).join(', ')||'none'}</div>`:''}<div class="cs">🤐 Keep it secret!</div></div>`:''}${endB}`;
    tags.innerHTML=v.seats.map((s,i)=>{if(s.k===mfMe())return'';const picked=ph==='night'&&MF.act.np===s.k||ph==='vote'&&MF.act.vt===s.k,can=mfCanPick(v,s);
      const ck=myCk.find(c=>c[1]===s.k),mp=mafia&&ph==='night'?v.mp.filter(x=>x[1]===s.k&&x[0]!==mfMe()).length:0,mate=mafia&&s.r==='m';
      const toks=(ph==='vote'||ph==='verdict')&&tally[s.k]?`<span class="mfToks"><b>🗳️ ${tally[s.k].length}</b></span>`:'';
      const rx=MF.react&&MF.react.k===s.k&&performance.now()-MF.react.t<2600?`<i class="rx" style="animation-delay:-${Math.round(performance.now()-MF.react.t)}ms">${MF.react.e}</i>`:'';const stp=false?`<i class="stamp ${/MAFIA!/.test(v.ev||'')?'m':'t'}" style="animation-delay:-${Math.max(0,Math.round(realMs()-v.t))}ms">${/MAFIA!/.test(v.ev||'')?'🎩 MAFIA!':'😇 Not Mafia'}</i>`:'';const talk=ph==="day"&&MF.bubbles.some(b=>b.n==null&&b.i===i&&performance.now()-b.t<5200);return`<button class="mfTag${talk?' talk':''}${picked?' on':''}${can?' can':''}${s.al?'':' ghost'}" data-mfp="pick:${esc(s.k)}" data-i="${i}">${toks}${rx}${stp}<span>${picked?`<i class="pk">${ph==='night'?({d:'🛡️',c:'🔍',m:'🤫'}[me.r]||''):''}</i>`:''}${mate?'🎩':''}${ck?(ck[2]?'🎩':'✅'):''}${mp?'👉'.repeat(mp):''}</span>${picked?'<i class="mine">'+(ph==='vote'?'Your vote':ph==='night'?'Your pick':'')+'</i>':''}<em>${s.al?'':'👻 '}${esc(dnNm(s.nm).split(' ')[0])}${s.al?'':' (out)'}</em></button>`;}).join('');}
  {if(!L.mfSpot){const g=new THREE.Group(),c=new THREE.Mesh(new THREE.ConeGeometry(.75,2.6,24,1,true),new THREE.MeshBasicMaterial({color:'#fff3b0',transparent:true,opacity:.14,depthWrite:false,side:THREE.FrontSide,blending:THREE.AdditiveBlending}));c.position.y=1.3;g.add(c);g.visible=false;scene.add(g);L.mfSpot=g;}   /* the spotlight on whoever has the most votes */
   const tl={};if(ph==='vote'||ph==='verdict')for(const [a2,t] of v.vt){const vs=v.seats.find(x=>x.k===a2);if(vs&&vs.al&&t!=='skip')tl[t]=(tl[t]||0)+1;}
   let top=null,tn=0,tie=false;for(const [k2,n] of Object.entries(tl)){if(n>tn){top=k2;tn=n;tie=false;}else if(n===tn)tie=true;}
   const ti=top&&!tie?v.seats.findIndex(x=>x.k===top):-1;L.mfSpot.visible=ti>=0&&!!L.seats[ti];if(L.mfSpot.visible){L.mfSpot.position.set(L.seats[ti].x,.2,L.seats[ti].z);L.mfSpot.children[0].material.opacity=.11+.04*Math.sin(performance.now()/300);}}
  {if(!L.mfRing){L.mfRing=[];for(let i=0;i<L.seats.length;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.46,.05,8,40),new THREE.MeshBasicMaterial({color:'#ffd45c',transparent:true,opacity:.8,depthWrite:false,depthTest:false}));m.position.set(L.seats[i].x,.7,L.seats[i].z);m.scale.setScalar(.8);{const o=new THREE.Mesh(new THREE.TorusGeometry(.46,.065,8,40),new THREE.MeshBasicMaterial({color:'#3a1f26',transparent:true,opacity:.55,depthWrite:false,depthTest:false}));o.renderOrder=2;m.add(o);}m.visible=false;m.renderOrder=3;scene.add(m);L.mfRing.push(m);}}
   const pulse=.55+.35*Math.sin(performance.now()/220);v.seats.forEach((s,i)=>{const m=L.mfRing[i];if(!m)return;const picked=ph==='night'&&MF.act.np===s.k||ph==='vote'&&MF.act.vt===s.k,can=s.k!==mfMe()&&mfCanPick(v,s),faint=false;m.visible=picked||can||faint;m.quaternion.copy(camera.quaternion);if(m.visible){_mfV.copy(m.position).project(camera);if(Math.abs(_mfV.x)>.84)m.visible=false;else m.userData.d=m.position.distanceTo(camera.position);}m.material.color.set(picked?'#ff3d52':'#ffd21f');m.material.opacity=picked?1:faint?.28:.9+.1*Math.sin(performance.now()/220);m.scale.setScalar(.52*(m.userData.d||2.6)/3.2*(picked?1:1+.06*Math.sin(performance.now()/220)));   /* the same size on screen, near or far */});}
  {const inG=new Set(v.seats.filter(x=>x.b).map(x=>MF_BOTS.findIndex(q=>q[0]===x.nm)));L.npc.forEach((q,i)=>{if(q&&q.root&&!inG.has(i)){q.root.visible=false;MF.hid.add(q.root);}});}   /* (critic 65) regulars who are not playing stay out of sight while the game runs */
  const v3=new THREE.Vector3(),eN={l:0,r:0};for(const b of tags.children){const st=L.seats[+b.dataset.i];if(!st)continue;v3.set(st.x,1.9,st.z);_mfV.copy(v3).sub(camera.position);_mfR.setFromMatrixColumn(camera.matrixWorld,0);const sx=_mfV.dot(_mfR);v3.project(camera);const behind=v3.z>=1;if(behind){v3.x=Math.sign(sx)||1;v3.y=0;}   /* someone beside or behind you still gets an edge chip */
  const edge=behind||Math.abs(v3.x)>=.86,vis=edge||Math.abs(v3.y)<1.05;b.style.display=vis?'':'none';b.classList.toggle('edge',edge);b.classList.toggle('el',edge&&v3.x<0);{const sv=v.seats[+b.dataset.i],rt=sv&&(sv.b?(L.npc[MF_BOTS.findIndex(q=>q[0]===sv.nm)]||{}).root:((MP.peers.get(sv.k)||{}).av||{}).root);if(rt&&!rt.visible&&MF.hid.has(rt))rt.visible=true;}   /* (owner 6 Dec: "players disappear") the people beside you are always drawn; the chip only points to them */   /* (critic 57) the people right beside you are only their edge chip: no giant arms or faces at the screen sides */
    if(edge){v3.x=Math.sign(v3.x)*.84;const sd=v3.x<0?'l':'r';b.style.marginTop=(eN[sd]++*64)+'px';}else b.style.marginTop='';   /* two people on one side: stacked chips */
    if(vis){b.style.left=Math.round((v3.x*.5+.5)*innerWidth)+'px';b.style.top=Math.max(innerHeight<500?150:176,Math.round((-v3.y*.5+.5)*innerHeight))+'px';}}
   {let ar=$('mfArr');if(!ar){ar=document.createElementNS('http://www.w3.org/2000/svg','svg');ar.id='mfArr';document.body.appendChild(ar);}   /* an accusing arrow flies from the speaker to the accused */
    const A=MF.arrow,age=A?performance.now()-A.t:1e9,pos=i=>{if(i===v.seats.findIndex(x=>x.k===mfMe()))return[innerWidth/2,innerHeight-(innerHeight<500?110:170)];const e=tags.querySelector(`[data-i="${i}"]`);if(!e||e.style.display==='none')return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];};
    const p1=A&&age<3400&&ph==="day"&&pos(A.a),p2=A&&age<3400&&ph==='day'&&pos(A.b);
    if(p1&&p2){const k=Math.min(1,age/500),mx=(p1[0]+p2[0])/2,my=Math.min(p1[1],p2[1])-70,x2=p1[0]+(p2[0]-p1[0])*k,y2=p1[1]+(p2[1]-p1[1])*k;ar.setAttribute('viewBox',`0 0 ${innerWidth} ${innerHeight}`);ar.innerHTML=`<path d="M${p1[0]},${p1[1]} Q${mx},${my} ${p2[0]},${p2[1]}" pathLength="1" style="stroke-dashoffset:${1-k}" /><text x="${x2}" y="${y2}">👉</text>`;ar.style.opacity=age>2800?String(1-(age-2800)/600):'1';}else ar.innerHTML='';}}   /* never under the top pill */
async function boot(){
  if(!DN_TEST)capsEarly();
  try{
    const cv=$('c');renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});RENDER0=renderer.render.bind(renderer);
    renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    {const K=THREE.ShaderChunk,f=K.shadowmap_pars_fragment;if(f.includes('return shadow;'))K.shadowmap_pars_fragment=f.replace('return shadow;','return mix(shadow,1.0,smoothstep(.72,.98,max(abs(shadowCoord.x-.5),abs(shadowCoord.y-.5))*2.));');}   /* 🌳 shadows fade out softly far away instead of popping in */
    initMaterials(renderer.capabilities.isWebGL2);
    scene=new THREE.Scene();
    scene.updateMatrixWorld=function(force){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||force){this.matrixWorld.copy(this.matrix);this.matrixWorldNeedsUpdate=false;force=true;}
      for(const c of this.children)if(c.visible||force||!c.__mw0){c.updateMatrixWorld(force);c.__mw0=1;}};   /* ⚡ speed: hidden places (the rooms you are not in, about 4,000 parts) are not re-sized every frame; each is done once, and again when shown */
    FOG=new THREE.Fog('#c4ecff',55,270);scene.fog=FOG;
    camera=new THREE.PerspectiveCamera(70,1,.1,700);camera.rotation.order='YXZ';
    hemi=new THREE.HemisphereLight('#ffffff','#a8c69a',.75);scene.add(hemi);
    sun=new THREE.DirectionalLight('#fff4e0',.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-30;sc.right=30;sc.top=30;sc.bottom=-30;sc.near=1;sc.far=150;sun.shadow.bias=-.0006;sun.shadow.normalBias=.09;scene.add(sun);scene.add(sun.target);
    lamp=new THREE.PointLight('#ffe2b8',0,20,1.4);scene.add(lamp);
    try{await Promise.race([document.fonts.load('800 40px "CozyCoin","Baloo 2"'),new Promise(r=>setTimeout(r,2000))]);}catch(e){}
    seasonSet();buildSky();buildCity();buildHome();buildMarket();buildPetShop();buildVet();buildFlowerShop();buildCafe();buildSalon();buildClothesShop();buildToyStore();buildBakery();buildIceCream();buildLibrary();buildSchool();buildClassrooms();buildFireStation();buildPizzeria();buildApts();buildMafia();buildClientRoom();buildBloom();buildVisit();buildBeach();buildTreePark();buildStudio();buildActors();buildTownfolk();buildPetShow();buildCars();buildBall();buildShoppers();
    S=freshState();setLoc('city');S=null;holCheck();   /* 🎃 decorations for today's real date */
    setupInput();applyGfx();addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,350));
    requestAnimationFrame(t=>{last=t;frame(t);});
    if(DN_TEST){dnTestBoot();return;}
    cloudInit();
    const b=$('tPlay');b.disabled=false;b.textContent='Play';b.focus({preventScroll:true});
  }catch(e){console.error(e);const d=document.createElement('div');d.id='err';d.textContent='Oops, the game could not start on this device. ('+(e&&e.message||e)+')';document.body.appendChild(d);}
}
boot();


