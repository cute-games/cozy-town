'use strict';
/* ================= panels ================= */
function openPanel(html,o={}){if(PH.shopIn&&!o.bottom&&!o.lock&&!o.side&&html.indexOf('class="phone')<0)[html,o]=uiphWrap(html,o);   /* 📱 a shop opened from the phone's Shop app stays inside the phone (UI PHONE, 6 Dec) */
  UIPH_HIDE=/class="(phone|uibag)/.test(html);const p=$('panel'),fresh=p.hidden;p.classList.toggle('bottom',!!o.bottom);p.classList.toggle('side',!!o.side);$('card').className='card'+(o.cls?' '+o.cls:'');$('card').innerHTML=html;if(!KB.on){$('card').style.maxHeight='';delete $('card').dataset.mh;}p.hidden=false;if(fresh)$('card').scrollTop=0;   /* a card opened anew starts at its top (it used to keep the last card's scroll) */UI.open=true;UI.onClose=o.onClose||null;UI.lock=!!o.lock;
  IN.joy.id=null;IN.joy.x=IN.joy.y=0;IN.look.id=null;$('joy').classList.remove('on');$('knob').style.transform='';$('actWrap').hidden=true;TQ.card=performance.now();TQ.cev=toastEv();try{toastFit(1);cardMore();}catch(e){}setTimeout(()=>{try{cardMore();}catch(e){}},350);if(PH.shopIn)uiphFit();uiphHoldSync();}
/* ⬇️ a card taller than the screen shows a little bouncing arrow at its bottom until you scroll to the end (the clothes maker: a soft fade over its "That's me!" bar).
   The arrow sits on the card's edge, half outside (the right edge, or the bottom edge on a narrow screen), next to the buttons and words instead
   of on them (it used to cover a button's corner) */
/* 🃏 a card at the bottom of a short screen that reaches up into the top row or over the jump and run buttons: those pieces wait out of sight under it,
   as under a big card (run 4 finish: the bigger-house card ran under the round top buttons; the jump button poked out beside a card) */
function cardOver(){const pn=$('panel'),b=document.body,on=!pn.hidden&&pn.classList.contains('bottom')&&innerHeight<=500&&!b.classList.contains('shoot')&&!b.classList.contains('dancing'),r=on?cardBox():null;
  for(const id of['stats','topbtns','bChat','busTip','moveBtns','joy','jobTxt']){const e=$(id);if(!e)continue;let h=false;if(r){const q=e.getBoundingClientRect();h=q.width>1&&q.left<r.right+4&&q.right>r.left-4&&q.top<r.bottom+4&&q.bottom>r.top-4;}if(e.classList.contains('underCard')!==h)e.classList.toggle('underCard',h);}}
function cardMore(){try{cardOver();}catch(e){}const c=$('card');if($('panel').hidden)return;{const ps=c.querySelector('.ph-screen');if(ps)ps.classList.toggle('more',ps.scrollHeight-ps.clientHeight-ps.scrollTop>4);}   /* the phone's screen fades at its foot only while there is more below (run 4 finish: with nothing to scroll the fade let the dark phone through, a muddy band) */const m=!c.classList.contains('phonecard')&&/auto|scroll/.test(getComputedStyle(c).overflowY)&&c.scrollHeight-c.clientHeight-c.scrollTop>30,f=c.querySelector('.crsave');
  if(f){f.classList.toggle('more',m);c.classList.remove('more');}else c.classList.toggle('more',m);
  let a=$('moreHint');if(!a){a=document.createElement('div');a.id='moreHint';a.setAttribute('aria-hidden','true');a.textContent='⬇️';$('panel').appendChild(a);}
  let b=$('moreBand');if(!b){b=document.createElement('div');b.id='moreBand';b.setAttribute('aria-hidden','true');$('panel').appendChild(b);}b.hidden=a.hidden=!m||!!f;if(a.hidden)return;
  const r=c.getBoundingClientRect(),p=$('panel').getBoundingClientRect(),R=parseFloat(getComputedStyle(c).borderBottomLeftRadius)||0;
  b.style.left=Math.round(r.left+3-p.left)+'px';b.style.width=Math.round(r.width-6)+'px';b.style.top=Math.round(r.bottom-3-b.offsetHeight-p.top)+'px';b.style.borderRadius=`0 0 ${Math.max(0,R-3)}px ${Math.max(0,R-3)}px`;
  a.style.left=Math.round((r.left+r.right)/2-23-p.left)+'px';a.style.top=Math.round(r.bottom-54-p.top)+'px';}   /* run 4, stage 3: the ⬇️ sits inside the card, on a soft fade over its bottom (beside or under the card critics read it as a loose button, and a row cut by the card's edge with no fade as a mistake); it never takes a tap */
$('card').addEventListener('scroll',cardMore,{passive:true});$('card').addEventListener('scroll',e=>{if(e.target!==$('card'))try{cardMore();}catch(_){}},{passive:true,capture:true});if(window.ResizeObserver)new ResizeObserver(()=>{try{cardMore();}catch(e){}}).observe($('card'));
function closePanel(){const p=$('panel');UIPH_HIDE=false;if(p.hidden)return;p.hidden=true;uiphHoldSync();try{cardOver();}catch(e){}UI.open=false;UI.lock=false;const f=UI.onClose;UI.onClose=null;if(f)f();try{toastPlace();}catch(e){}}   /* (a message placed round the card moves to its own spot when the card goes: run 4, stage 3) */
$('panel').addEventListener('pointerdown',e=>{if(e.target===$('panel')&&!UI.lock)closePanel();});
/* ⌨️ typing on an iPad or phone: the keyboard covers the bottom of the screen (iOS only shrinks the "visual viewport"). While a text box in a card
   has focus, the card area fits the part of the screen above the keyboard and the text box scrolls into view; done typing = back to normal */
const KB={on:false,vv:null,iv:0};
function kbTyping(){const el=document.activeElement,p=$('panel');return!!(el&&el.matches&&el.matches('input,textarea')&&!p.hidden&&p.contains(el));}
function kbFit(){const vv=window.visualViewport,p=$('panel'),H=document.documentElement.clientHeight||innerHeight;
  if(vv&&KB.vv!==vv){if(KB.vv){KB.vv.removeEventListener('resize',kbFit);KB.vv.removeEventListener('scroll',kbFit);}KB.vv=vv;vv.addEventListener('resize',kbFit);vv.addEventListener('scroll',kbFit);}
  if(!(vv&&kbTyping()&&(vv.height<H-40||vv.offsetTop>1))){if(KB.on){KB.on=false;clearInterval(KB.iv);p.style.top=p.style.bottom=p.style.height=p.style.paddingTop=p.style.paddingBottom=$('card').style.maxHeight='';if(scrollX||scrollY)scrollTo(0,0);}return;}
  const t=Math.max(0,Math.round(vv.offsetTop)),h=Math.round(Math.min(vv.height,H-t));
  if(!KB.on){KB.on=true;KB.iv=setInterval(()=>{if(!kbTyping())kbFit();},400);}
  if(p.style.top!==t+'px'||p.style.height!==h+'px'){p.style.top=t+'px';p.style.height=h+'px';p.style.bottom='auto';p.style.paddingTop=p.style.paddingBottom='6px';$('card').style.maxHeight=(h-12)+'px';}
  const el=document.activeElement,c=el.closest('.card');if(c){const r=el.getBoundingClientRect(),cr=c.getBoundingClientRect(),f=c.querySelector('.crsave'),B=Math.min(cr.bottom,f&&f.offsetParent?f.getBoundingClientRect().top:1e9);   /* (not under the creator's sticky "That's me!" bar) */
    let d=r.bottom>B-8?r.bottom-B+8:0;if(r.top-d<cr.top+8)d=r.top-cr.top-8;if(Math.abs(d)>1)c.scrollTop+=d;}}   /* its top always shows */
document.addEventListener('focusin',()=>setTimeout(kbFit,0));document.addEventListener('focusout',()=>setTimeout(kbFit,60));kbFit();
/* 👀 a line that just changed in a card (an answer under a text box) scrolls into view: above the keyboard, and on a short screen too,
   without pushing the top of the text box (keep) out of sight */
function cardShow(el,keep){const c=$('card');if(!el||$('panel').hidden||!c.contains(el))return;const cr=c.getBoundingClientRect(),r=el.getBoundingClientRect();
  let d=r.bottom-(Math.min(cr.bottom,visH())-8);if(d<=1)return;if(keep)d=Math.min(d,keep.getBoundingClientRect().top-Math.max(cr.top,0)-8);if(d>1)c.scrollTop+=d;}
const ACT={};ACT.flesson=()=>farmActLesson();ACT.fsell=()=>farmActSell();   /* 🐴 the riding lesson and selling farm goods (stage 6, js/03-game.js) */
const quietCard=()=>!!(typeof FR!=='undefined'&&FR&&quietFriend(FR))||!!(typeof PH!=='undefined'&&PH.app==='msg'&&PH.chat==='ro');   /* 🤫 a card of Rosie's: even the button tap is silent */
$('card').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const [k,...r]=b.dataset.a.split(':');if(k!=='buy'&&!quietCard())SFX.tap();if(ACT[k]){uiphWhyAct(k);ACT[k](r.join(':'),b);}});
ACT.close=()=>closePanel();
ACT.tnGo=()=>{closePanel();tnStart();};
ACT.fbTeam=()=>fbStart('team');ACT.fbDuel=()=>fbStart('duel');ACT.fbJuice=()=>fbJuice();ACT.fbAgain=()=>fbStart(FB.lastM);
ACT.cloth=k=>{const c=CLOTHES[k];if(!c)return;SFX.tap();
  if(c.hat||c.gl){CLO.sel=k;CLO.col=c.cols.find(x=>!variants(k).some(v=>v.c===x))||c.cols[0];openClothes();return;}
  if(owns(k)){toast(c.i+' You have these already! Try them on at the 🪞 mirror.',3);return;}if(c.gift){toast('🐰 This one is a prize: find all 25 Easter eggs!',3);return;}if(c.oct&&HOL.cur!=='halloween'){toast('🎃 Costumes come back in October!',3);return;}if(shutBuy('clothes'))return;
  if(S.coins<c.p){SFX.no();toast('Not enough coins yet! 🪙');return;}S.coins-=c.p;S.wardrobe[k]=1;SFX.coin();SFX.yay();toast(c.i+' '+c.n+': it\'s yours! Try it on at the mirror. 🪞',3.2);qEvent('clothes');qEvent('buy:'+k);change();openClothes();};
ACT.clocol=c=>{CLO.col=c;CLO.ni=null;openClothes();};ACT.clopick=k=>{if(!CLOTHES[k])return;CLO.sel=k;CLO.ni=null;openClothes();};ACT.clopack=()=>{CLO.ni=null;openClothes();};   /* (UI SHOPS: a colour pack's view: its colours, Buy) */ACT.clonew=i=>{const it=newIn('clothes')[+i];if(!it)return;CLO.ni=+i;CLO.col=it.c;openClothes();};   /* (UI SHOPS: a New in! colour of this hat, picked in its view) */
ACT.cloback=()=>{CLO.sel=null;openClothes();};
ACT.clobuy=()=>{const k=CLO.sel,C=CLOTHES[k];if(!C||shutBuy('clothes'))return;if(variants(k).some(v=>v.c===CLO.col)){SFX.no();toast('✔ You already have this color!',2.4);return;}   /* (hunt 8 C02) no paying twice */if(S.coins<C.p){SFX.no();toast('Not enough coins yet! 🪙');return;}S.coins-=C.p;S.outfits.push({k,c:CLO.col});SFX.coin();SFX.yay();
  toast(C.i+' New '+C.n.toLowerCase()+'! Try it on at the 🪞 mirror.',3.2);qEvent('clothes');qEvent('buy:'+k);CLO.sel=null;change();openClothes();};
ACT.plant=k=>plantSeed(k);
const hearts=n=>'♥'.repeat(n)+'<span class="off">'+'♥'.repeat(5-n)+'</span>';
const fill=(s,f)=>String(s).replace(/\{name\}/g,S.name||'friend').replace(/\{food\}/g,f||'');

/* friends */
let FR=null;
const quietFriend=f=>!!f&&f.d.id==='rosie';   /* 🤫 Rosie makes no sound at all (night 3, job 2): no chat blip, no ding for her messages */
function openFriend(f,line){FR=f;if(f.mode!=='talk'){f.prev=f.mode;f.mode='talk';}f.face=Math.atan2(P.x-f.x,P.z-f.z);f.g.rotation.y=f.face;f.p.wave=1;if(!quietFriend(f))SFX.talk();const st=frSt(f.d.id);
  if(!line){if(!st.met){st.met=1;line=f.d.hello;addPts(f,3);}else line=bdRosie(f)||f.d.greet||pick(["Hi {name}! Nice to see you!","Hey {name}! What are you up to?","Oh, {name}! Hi hi!"]);}
  renderFriend(line);}
function renderFriend(line,sub){const f=FR,st=frSt(f.d.id),h=heartsOf(f.d.id),fol=f.prev==='follow';
  openPanel(`<div class="who" style="--c:${f.d.look.top}">${esc(f.d.name)}</div><div class="hearts" aria-label="${h} of 5 hearts">${hearts(h)}</div>
    <p class="line">${esc(fill(line))}</p>${sub||`<div class="row"><button class="btn mint" data-a="fchat">💬 Chat</button><button class="btn butter" data-a="fgift">🎁 Give a present</button>
    ${f.d.id==='rosie'?'<button class="btn lilac" data-a="fjob">💼 Jobs</button>':''}${fol?'<button class="btn sky" data-a="fstop">👋 See you later</button>':`<button class="btn sky" data-a="fhang" ${h<1?'disabled':''}>🤝 Hang out${h<1?' (needs 1 ♥)':''}</button>`}
    <button class="btn white" data-a="close">Bye!</button></div>`}`,{bottom:true,onClose:()=>{if(f.mode==='talk')f.mode=f.prev==='follow'?'follow':'walk';FR=null;}});}
ACT.fchat=()=>{const f=FR,st=frSt(f.d.id);if(!quietFriend(f))SFX.talk();qEvent('chat',1,f.d.id);qEvent('chat:'+f.d.id);const pk=a=>{const b=Math.random()<.75&&bdRosie(f);if(b&&b!==f.d._last)return f.d._last=b;const L=a.length>1?a.filter(x=>x!==f.d._last):a,r=pick(L.length?L:a);f.d._last=r;return r;};if(st.chat!==S.day){st.chat=S.day;addPts(f,4);addXP('friends',4);renderFriend(pk(f.d.lines));}else renderFriend(pk(f.d.only?f.d.lines:f.d.lines.concat(["We talked so much today! Let's hang out.","Hehe, you're fun to talk to!"])));};
ACT.fgift=()=>{const foods=Object.keys(S.bag).filter(k=>FOODS[k]&&S.bag[k]>0);
  if(!foods.length){renderFriend("You don't have any food in your bag. The market has yummy stuff!");return;}
  renderFriend(FR.d.giftAsk||'Ooh, a present? For me?',`<div class="grid" style="margin-top:12px">${foods.map(k=>`<button class="it" data-a="give:${k}"><span class="em">${FOODS[k].i}</span><span>${FOODS[k].n}</span><span class="have">×${S.bag[k]}</span></button>`).join('')}</div><div class="row"><button class="btn white" data-a="fback">Back</button></div>`);};
ACT.fback=()=>renderFriend('So, what do you want to do?');
ACT.give=k=>{const f=FR,st=frSt(f.d.id);if(st.gift===S.day){renderFriend("You're so sweet! But I'm full. Maybe tomorrow? 😊");return;}
  S.bag[k]--;st.gift=S.day;if(!quietFriend(f))SFX.pet();qEvent('gift');qEvent('gift:'+f.d.id);addXP('friends',5);const fav=f.d.fav===k;addPts(f,fav?10:5);floatText('💗',f.x,2.1,f.z,{h:.6});
  renderFriend(fav?`Wow, ${FOODS[k].n.toLowerCase()}! That's my FAVORITE! Thank you, {name}!`:`Ooh, ${FOODS[k].n.toLowerCase()}! Thank you, {name}!`);change();};
ACT.fhang=()=>{const f=FR;f.prev='follow';if(!quietFriend(f))SFX.yay();qEvent('hang');qEvent('hang:'+f.d.id);addXP('friends',3);renderFriend("Yay! Let's go! I'll follow you. Show me your house!");};
ACT.fstop=()=>{const f=FR;f.prev='walk';if(f.loc!=='city'){f.loc='city';f.node=f.d.home;f.x=WP[f.node][0];f.z=WP[f.node][1];}renderFriend('Okay! See you later, {name}! 👋');};

/* pets */
let PT=null;
function openPet(p){PT=p;p.face=Math.atan2(P.x-p.x,P.z-p.z);p.g.rotation.y=p.face;SFX[PET_TYPES[petKind(p.d)].snd]();renderPet();petLook(p);}
/* 👀 a pet card opened while the pet is out of sight (or behind the card) turns the camera to the pet; the old up/down look comes back after */
function petLook(p){const c=boxOf($('card'));if(!c||P.sit||P.ride||CUT)return;const v=new THREE.Vector3(p.x,.35,p.z).project(camera),W=innerWidth,H=innerHeight,sx=(v.x+1)/2*W,sy=(1-v.y)/2*H;
  if(v.z<1&&sx>W*.1&&sx<W*.9&&sy>H*.12&&sy<c.top-20)return;
  const dx=p.x-P.x,dz=p.z-P.z,d=Math.hypot(dx,dz);if(d<.25)return;const f=Math.tan(camera.fov*Math.PI/360),yT=Math.max(H*.22,c.top*.55),a=Math.atan((1-2*yT/H)*f);
  if(p.lk0==null)p.lk0=P.pitch;P.yaw=Math.atan2(-dx,-dz);P.pitch=clamp(Math.atan2(.35-1.5,d)-a,-1.2,.3);}
function petBye(){if(PT&&PT.lk0!=null){if(!CUT&&!P.sit)P.pitch=PT.lk0;PT.lk0=null;}PT=null;}
const petFeedItem=fav=>[fav,'treat',...PET_FOODS].find(k=>S.bag[k]>0),petToyItem=fav=>S.bag[fav]?fav:['ball','yarn','squeaky','frisbee','mouse'].find(k=>S.bag[k]);
function renderPet(msg){const p=PT,d=p.d,h=Math.round(d.happy/20),food=petFood(petKind(d)),toy=PET_TOY[petKind(d)]||PET_TOY[d.type];
  openPanel(`<div class="who" style="--c:${d.col}">${PET_TYPES[petKind(d)].icon} ${esc(d.name)}</div><div class="hearts">${hearts(clamp(h,0,5))}</div>
    <p class="line">${esc(msg||(d.happy>70?d.name+' is super happy!':d.happy>35?d.name+' wags happily at you.':d.name+' looks a little lonely. Some love would help!'))}</p>
    <div class="row"><button class="btn mint" data-a="ppet">💗 Pet</button>${(()=>{const n=PET_FOODS.reduce((s,k)=>s+(S.bag[k]||0),0);return`<button class="btn butter" data-a="pfeed">${PET_ITEMS[petFeedItem(food)||food].i} Feed${n?' ('+n+')':''}</button>`;})()}
    <button class="btn sky" data-a="pplay">${PET_ITEMS[petToyItem(toy)||toy].i} Play</button><button class="btn coral" data-a="pdress">🎀 Dress up</button><button class="btn lilac" data-a="pstay">${d.stay?'🐾 Follow me':'🏠 Stay here'}</button>${S.pets.length>PET_FOLLOW?'<button class="btn sky" data-a="mypets">🐾 My pets</button>':''}<button class="btn white" data-a="close">Bye!</button></div><p class="note trk">🎩 ${trLine(d)}</p>${d.sick?`<p class="note">🤧 ${esc(d.name)} feels sick. <button class="btn sky" data-a="phapp:vet">🩺 Vet</button></p>`:''}`,{bottom:true,onClose:petBye});}
ACT.ppet=()=>{const d=PT.d;d.happy=Math.min(100,d.happy+10);if(!PT.nap)petMove(PT,'pet.happyDance');qEvent('pet');if(cool('pet'+d.id,3))addXP('pets',2);SFX.pet();floatText('💗',PT.x,1.1,PT.z,{h:.55});renderPet(pick([d.name+' loves that!',d.name+' wiggles happily!','So soft!']));change();};
ACT.pfeed=()=>{const p=PT,d=p.d,fav=petFood(petKind(d)),k=petFeedItem(fav);   /* 🥩 its own group's food first, then a treat, then any food (stage 2: every pet eats every food) */
  if(!k){SFX.no();renderPet('No food in your bag. Ms. Paws sells meat, fish, fruit & veggies.');return;}
  const love=k===fav;S.bag[k]--;d.happy=Math.min(100,d.happy+(love?40:30));qEvent('pet');qEvent('feed');addXP('pets',3);petCare();SFX.eat();floatText(love?PET_ITEMS[k].i:'😋',p.x,1.1,p.z,{h:.55});
  if(!p.nap)petMove(p,'pet.takeFood',null,love?'pet.happyDance':null);   /* takes it from your hand; its favourite food: a happy dance after */
  renderPet(love?d.name+' LOVES '+PET_ITEMS[k].n.toLowerCase()+'! Yum yum!':'Munch munch! '+d.name+' loved it!');change();};
ACT.pplay=()=>{const d=PT.d,fav=(PET_TOY[petKind(d)]||PET_TOY[d.type]),toy=petToyItem(fav);if(!toy){SFX.no();renderPet('You need a toy! The pet shop has '+PET_ITEMS[fav].i+' '+PET_ITEMS[fav].n.toLowerCase()+'s.');return;}
  petCare();if(!PT.nap)petMove(PT,toy===fav?'pet.veryHappy':'pet.happyDance');
  if(toy===fav){d.happy=Math.min(100,d.happy+30);if(TOY_MV[petKind(d)])petMove(PT,TOY_MV[petKind(d)]);SFX[PET_TYPES[petKind(d)].snd]();floatText(PET_ITEMS[toy].i,PT.x,1.2,PT.z,{h:.55});qEvent('pet');qEvent('play');addXP('pets',3);renderPet(d.name+' LOVES the '+PET_ITEMS[toy].n.toLowerCase()+'! So much fun!');change();return;}
  d.happy=Math.min(100,d.happy+20);qEvent('pet');qEvent('play');addXP('pets',3);SFX[PET_TYPES[petKind(d)].snd]();floatText(PET_ITEMS[toy].i,PT.x,1.2,PT.z,{h:.55});renderPet(d.name+' plays with the '+PET_ITEMS[toy].n.toLowerCase()+'!');change();};
function starRow(n){n=clamp(Math.round(n),0,5);return'⭐'.repeat(n)+'<span class="st0">'+'★'.repeat(5-n)+'</span>';}
function petStyle(d){const o=petOutfit(d);return 1+PSLOTS.filter(([sl])=>o[sl]).length;}
ACT.pdress=msg=>{const p=PT;if(!p)return;const d=p.d,o=petOutfit(d),own=Object.keys(ACCS).filter(k=>S.bag[k]>0),st=petStyle(d);
  const slots=PSLOTS.map(([sl,ic,nm])=>o[sl]?`<button class="slot on" data-a="poff:${sl}" aria-label="Take off the ${ACCS[o[sl]].n}"><b>${nm}</b><span class="si">${ACCS[o[sl]].i}</span><i>✕ off</i></button>`:`<div class="slot"><b>${nm}</b><span class="si">${ic}</span><i>empty</i></div>`).join('');
  openPanel(`<div class="who" style="--c:${d.col}">${PET_TYPES[petKind(d)].icon} ${esc(d.name)}</div>
    <p class="line">${typeof msg==='string'&&msg?esc(msg):st>=5?esc(d.name)+' looks AMAZING! ✨':'What should '+esc(d.name)+' wear? Fill all 4 spots!'}</p>
    <div class="slots">${slots}</div><p class="pstyle">Style ${starRow(st)}</p>
    ${own.length?`<div class="row">${own.map(k=>`<button class="btn lilac" data-a="pwear:${k}">${ACCS[k].i} ${ACCS[k].n}${S.bag[k]>1?' ×'+S.bag[k]:''}</button>`).join('')}</div>`:'<p class="note">The 🐾 Pet Shop sells hats, crowns, bow ties, glasses, capes and wings!</p>'}
    <div class="row"><button class="btn white" data-a="pback">Back</button></div>`,{bottom:!pdressSide(),side:pdressSide(),cls:'pdress',onClose:petBye});};
const pdressSide=()=>innerHeight<=500&&innerWidth>innerHeight;
function pdressLook(p){if(P.sit||P.ride||CUT)return 0;const c=boxOf($('card'));if(!c)return 0;const v=new THREE.Vector3();if(p.m.head)p.m.head.getWorldPosition(v);else v.set(p.x,p.g.position.y+petTagY(petKind(p.d))*.8,p.z);
  const dx=v.x-P.x,dz=v.z-P.z;if(p.lk0==null)p.lk0=P.pitch;P.yaw=Math.atan2(-dx,-dz);P.pitch=Math.atan2(v.y+.14-camera.position.y,Math.hypot(dx,dz));
  return (1-c.left/innerWidth)*camera.getFilmWidth()*camera.aspect*Math.tan(camera.fov*Math.PI/360);}   /* aim at the hat, then shift the lens so it is centred in the open part of the screen */
ACT.pwear=k=>{const p=PT;if(!p||!S.bag[k]||!ACCS[k])return;const d=p.d,o=petOutfit(d),sl=ACCS[k].s;if(o[sl])S.bag[o[sl]]=(S.bag[o[sl]]||0)+1;S.bag[k]--;o[sl]=k;addOutfit(p.m,d);SFX.pet();floatText('✨',p.x,1.1,p.z,{h:.55});qEvent('dress');
  change();ACT.pdress(d.name+' looks so cute in the '+ACCS[k].n.toLowerCase()+'!');};
ACT.poff=sl=>{const p=PT;if(!p)return;const d=p.d,o=petOutfit(d);const list=sl?[sl]:PSLOTS.map(x=>x[0]);let any=false;for(const x of list)if(o[x]){S.bag[o[x]]=(S.bag[o[x]]||0)+1;delete o[x];any=true;}
  if(!any)return;addOutfit(p.m,d);SFX.pop();change();ACT.pdress('Taken off!');};
ACT.pback=()=>{renderPet();petLook(PT);};
ACT.pstay=()=>{const p=PT,d=p.d;if(d.stay&&petFollowers()>=PET_FOLLOW){SFX.no();renderPet(`${PET_FOLLOW} pets follow you already! Send one home in 🐾 My pets, then ${d.name} can come along.`);return;}d.stay=!d.stay;delete d.home;p.far=0;if(d.stay){[d.sx,d.sz]=toSave(p.loc,p.x,p.z);renderPet(d.name+' will stay here and wait for you.');}else renderPet(d.name+' will follow you!');change();};

/* adopting */
let AD=null;const ADOPT_COST=200;
/* 🪙 not enough coins? jobs pay the most, quests a little extra */
const earnTip=()=>S&&S.job?'Go to work and do your 📱 quests to earn more! 💼':'Get a job from Rosie to earn coins! 💼';
function openAdopt(type,col){if(S.pets.length>=PET_MAX){toast(`You have ${PET_MAX} pets already. That\'s a full house! 🏠`);return;}
  const T=PET_TYPES[type];AD={type,col,name:pick(T.names)};SFX[T.snd]();renderAdopt();}
function renderAdopt(){const T=PET_TYPES[AD.type];
  openPanel(`<div class="hd"><h2>${T.icon} Adopt ${anA(T.name)}</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div>${shutNote('pets')}
    <p class="note">Pick a color</p><div class="swrow">${T.cols.map(c=>`<button class="sw ${c===AD.col?'on':''}" style="background:${c}" data-a="acol:${c}" aria-label="Color"></button>`).join('')}</div>
    <p class="note">Give your ${T.name} a name</p><input class="inp" id="petName" maxlength="14" value="${esc(AD.name)}" autocomplete="off">
    <div class="row"><button class="btn mint" data-a="adopt" ${S.coins<adoptCost(AD.type)||!shopOpen('pets')?'disabled':''}>💗 Adopt for ${adoptCost(AD.type)} 🪙</button></div>${S.coins<adoptCost(AD.type)?`<p class="note">You need ${adoptCost(AD.type)} 🪙. ${earnTip()}</p>`:''}`);}
const adoptCost=t=>PET_TYPES[t]&&PET_TYPES[t].big?400:ADOPT_COST;   /* (economy-pfu-prices: monkey, seal, bear, snake 400) */
ACT.acol=c=>{const v=$('petName').value;AD.name=(v||AD.name);AD.col=c;renderAdopt();$('petName').value=v;};   /* (hunt r54 C01) a cleared name stays cleared; Adopt still falls back to the suggestion */
/* 🐾 a spot in front of you, a little to the side, with room for a pet (not inside a pen or a shelf) */
function petSpot(){const c=P.cy||0,ok=(q,x,z)=>{if(Math.hypot(q[0]-x,q[1]-z)>=.02)return false;if(!CUR.psh)return true;const h=psSupport(q[0]-CUR.ox,q[1]-CUR.oz,c);return h!==null&&Math.abs(h-c)<.3;};   /* (hunt r51 B01) Pet Shop: only a spot on your own floor, never over the atrium */
  for(const d of [1.7,1.4,1.1])for(const a of [.35,-.35,.7,-.7]){const x=P.x-Math.sin(P.yaw+a)*d,z=P.z-Math.cos(P.yaw+a)*d,q=collideXZ(x,z,.3,CUR);if(ok(q,x,z))return q;}
  for(const a of [1.2,-1.2,1.6,-1.6,2.2,-2.2]){const x=P.x-Math.sin(P.yaw+a)*1.2,z=P.z-Math.cos(P.yaw+a)*1.2,q=collideXZ(x,z,.3,CUR);if(ok(q,x,z))return q;}   /* no room in front (right at a pen): beside you */
  if(CUR.psh)return [P.x,P.z];
  return collideXZ(P.x+Math.sin(P.yaw)*1.2,P.z+Math.cos(P.yaw)*1.2,.3,CUR);}
ACT.adopt=()=>{if(shutBuy('pets')||S.pets.length>=PET_MAX)return;if(PET_TYPES[AD.type].big&&bigLock(AD.type)){bigPaws(AD.type);return;}const nm=($('petName').value||'').trim().slice(0,14)||AD.name,cost=adoptCost(AD.type);if(S.coins<cost)return;S.coins-=cost;
  const T=PET_TYPES[AD.type],[nx,nz]=petSpot(),full=petFollowers()>=PET_FOLLOW,d={id:uid(),type:T.base||AD.type,col:AD.col,name:nm,happy:80,stay:false,loc:CUR.id,x:nx,z:nz,sx:0,sz:0,sick:0,sad:0,tr:1,tp:0};   /* (sick, sad, tr, tp: save version 2, see saveMigrate) */if(T.base)d.kind=AD.type;S.pets.push(d);const pa=addPetActor(d);pa.cy=P.cy||0;   /* 🐾 saved as the old kind + the real kind */
  if(full)petGoHome(pa);   /* 🏡 3 pets follow you already: the new one waits at home in your yard */
  closePanel();SFX.yay();toast(full?`Welcome home, ${nm}! ${PET_TYPES[AD.type].icon} ${PET_FOLLOW} pets follow you already, so ${nm} waits for you at home in your yard 🏡`:`Welcome home, ${nm}! ${PET_TYPES[AD.type].icon} Look at ${nm} to play.`,4.6);doneTask('pet');change();};

/* 🐾 up to 10 pets (pet update 1). At most 3 follow you; the others wait at home in your yard (stay + home, at a spot in the yard; old versions
   see them as pets told to stay). 🐾 My pets picks who follows. Ms. Paws at the Pet Shop takes a pet you give away: it finds a new family and frees a spot */
const PET_MAX=10,PET_FOLLOW=3;
const PET_HOME=[[-22.4,-8.4],[-18.4,-8.5],[-17.0,-8.9],[-15.6,-8.4],[-13.0,-8.6],[-21.6,-9.3],[-16.3,-9.4],[-12.4,-8.8],[-19.2,-8.0]];   /* spots in your front yard, clear of the flower beds and the bench (the old town-yard frame, like every yard spot in a save) */
const petFollowers=()=>S.pets.filter(d=>!d.stay).length;
const petAtHome=d=>!!d.stay&&!!d.home&&d.loc==='city'&&inYardR(d.sx,d.sz);
function petGoHome(p){const d=p.d,taken=S.pets.filter(q=>q!==d&&petAtHome(q)),s=PET_HOME.find(([x,z])=>!taken.some(q=>Math.hypot(q.sx-x,q.sz-z)<1))||PET_HOME[taken.length%PET_HOME.length];
  d.stay=true;d.home=1;d.loc=p.loc='city';[d.sx,d.sz]=s;[d.x,d.z]=s;[p.x,p.z]=petFrom(d,s[0],s[1]);p.tx=p.x;p.tz=p.z;p.wt=rand(1,3);p.far=0;}
/* an old version can let more than 3 follow (its 🐾 Bring my pets calls them all): the first 3 keep following, the others go home */
function petsCap(){let n=0;for(const p of PET_ACTORS)if(!p.d.stay&&++n>PET_FOLLOW)petGoHome(p);}
let PETPICS=new Map(),GV=null;
function petPic(d){const k=[d.id,petKind(d),d.col,JSON.stringify(petOutfit(d))].join('|');if(PETPICS.has(k))return PETPICS.get(k);let url='';
  try{const sc=shotScene(),m=makePet(petKind(d),d.col);addOutfit(m,d);m.root.rotation.y=.55;sc.add(m.root);m.root.updateMatrixWorld(true);
    const b=new THREE.Box3().setFromObject(m.root),c=b.getCenter(new THREE.Vector3()),z=b.getSize(new THREE.Vector3()),r=Math.max(z.x,z.y,z.z);
    const cam=new THREE.PerspectiveCamera(30,1,.05,30);cam.position.set(c.x,c.y+r*.45,c.z+r*2.2);cam.lookAt(c.x,c.y,c.z);url=offShot(sc,cam,200,200,0xfff0f6);}catch(e){console.warn(e);}
  PETPICS.set(k,url);return url;}
const petImg=(d,cls)=>{const u=petPic(d);return u?`<img class="${cls}" src="${u}" alt="">`:`<span class="${cls} none">${PET_TYPES[petKind(d)].icon}</span>`;};
const petWhere=d=>!d.stay?'🐾 Follows you':petAtHome(d)?'🏡 At home':'📍 Waits where you left it';
function openMyPets(msg){const n=petFollowers();
  openPanel(`<div class="hd"><h2>🐾 My pets</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div>
    <p class="note">${msg?esc(msg):`Pick up to ${PET_FOLLOW} pets to follow you. The others wait for you at home in your yard 🏡`} <b>(${n}/${PET_FOLLOW} follow you)</b></p>
    <div class="petlist">${S.pets.map((d,i)=>`<div class="petrow">${petImg(d,'petpic')}<span><b>${esc(d.name)}</b><small>${petWhere(d)}</small></span>${d.stay?`<button class="btn mint" data-a="mpfol:${i}">🐾 Follow me</button>`:`<button class="btn lilac" data-a="mphome:${i}">🏡 Go home</button>`}</div>`).join('')}</div>
    <button class="licstrip" data-a="lic">🪪 <b>ANIMAL LICENSE</b> · ${(S.lic&&S.lic.lv)?'Level '+S.lic.lv:'No level yet'} <span>${licStars(S.lic?S.lic.lv|0:0)}</span> ›</button>
    <div class="row"><button class="btn white" data-a="close">Done</button></div>`);$('card').scrollTop=0;}
ACT.mypets=()=>{petBye();openMyPets();};
ACT.mpfol=i=>{const d=S.pets[+i],p=d&&PET_ACTORS.find(a=>a.d===d);if(!p)return;if(petFollowers()>=PET_FOLLOW){SFX.no();openMyPets(`${PET_FOLLOW} pets follow you already! Send one home first.`);return;}
  d.stay=false;delete d.home;p.far=0;SFX[PET_TYPES[petKind(d)].snd]();change();openMyPets(`${d.name} will follow you!`);};
ACT.mphome=i=>{const d=S.pets[+i],p=d&&PET_ACTORS.find(a=>a.d===d);if(!p)return;petGoHome(p);SFX.tap();change();openMyPets(`${d.name} runs home to your yard 🏡`);};
/* 💔 giving a pet to Ms. Paws: pick the pet, one yes with its name and picture, no coins back, gone for good */
function openGiveAway(){if(!S.pets.length){toast('You don\'t have any pets yet! 🐾',3);return;}
  openPanel(`<div class="hd"><h2>💔 Give a pet to Ms. Paws</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div>
    <p class="note">Ms. Paws finds a loving new family for a pet you can't look after. Which one?</p>
    <div class="petlist">${S.pets.map((d,i)=>`<div class="petrow">${petImg(d,'petpic')}<span><b>${esc(d.name)}</b><small>${petWhere(d)}</small></span><button class="btn white" data-a="gvpick:${i}">Pick</button></div>`).join('')}</div>
    <div class="row"><button class="btn white" data-a="gvback">Back</button></div>`);$('card').scrollTop=0;}
ACT.giveaway=()=>openGiveAway();
ACT.gvback=()=>openShop('pets');
ACT.gvpick=i=>{const d=S.pets[+i];if(!d)return;if(d.sick){SFX.no();toast(`💗 Ms. Paws: “Let's get ${d.name} well first.”`,3.4);return;}GV=d;   /* 🩺 never a sick pet (stage 2) */
  openPanel(`<div class="hd"><h2>${PET_TYPES[petKind(d)].icon} ${esc(d.name)}</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div>${petImg(d,'gvpic')}
    <p class="line">Give <b>${esc(d.name)}</b> to Ms. Paws? She will find ${esc(d.name)} a loving new family.</p>
    <p class="note">You don't get coins back, and ${esc(d.name)} won't come back.</p>
    <div class="row"><button class="btn coral" data-a="gvyes">💔 Yes, give ${esc(d.name)} away</button><button class="btn mint" data-a="giveaway">💗 No, keep ${esc(d.name)}</button></div>`);$('card').scrollTop=0;};
ACT.gvyes=()=>{const d=GV;GV=null;const i=d?S.pets.indexOf(d):-1;if(i<0){closePanel();return;}
  const p=PET_ACTORS.find(a=>a.d===d);if(p){scene.remove(p.g);PET_ACTORS.splice(PET_ACTORS.indexOf(p),1);}S.pets.splice(i,1);
  const K=KEEPERS.find(k=>k.name==='Ms. Paws');if(K)K.p.wave=1.2;SFX.talk();change();saveLocal();closePanel();
  toast(`💗 Ms. Paws: “I will find ${d.name} a wonderful new family. Thank you!” Now you have room for ${PET_MAX-S.pets.length} more ${PET_MAX-S.pets.length===1?'pet':'pets'}.`,5);};

/* shops */
let SHOP=null;
/* ===== UI SHOPS (6 Dec): every shop in one shop frame (owner 6 Dec: "shops keep their own design but are unified").
   The frame: the shop's painted sign under its striped awning (a CLOSED board hangs from it after hours), coins, close; tabs when a shop has
   kinds; shelves on the shop's own back wall, as many rows as the shop needs (2 or 3; 2 on a phone on its side), tiles of one size, filled
   evenly over pages; one footer layout: Back, the page arrows and dots (only with more pages), the action (Buy, Sell all).
   A tile: picture on a disc, name, price tag; top-left one stamp (padlock + level, moon = closed, a coin with a red X = you can't pay, SOLD);
   top-right three colour dots when it comes in more colours (two squares for a second style); bottom-left a bag with how many you have.
   Colour versions (New in!) open the item's own view (big picture in that colour, swatches with their names, Buy). Buying, prices, coins,
   New in! and every button's data-a are as before. Used by openShop (here) and openClothes (js/03-game.js). */
const SHOPUI_LOOK={market:'#3f9a56',pizza:'#d9483b',bakery:'#b8742e',icecream:'#e0609a',toys:'#7d5ce0',cafe:'#8a5a3c',pets:'#21a08f',flowers:'#d94f86',seeds:'#6f9a2e',beach:'#2e94d0',truck:'#e0761c',clothes:'#c0509f'};
const SHOPUI_TAB1={pizza:'Pizza',bakery:'Bread & cakes',icecream:'Ice cream',toys:'Toys',cafe:'Coffee & treats',flowers:'Plants',seeds:'Seeds',beach:'Snacks',truck:'Street food'};   /* (a shop without kinds shows one tab with its kind: the same tab row in every shop) */
const SHOPUI_P1={pizza:'herbs',market:'crate',bakery:'jar',icecream:'cone',toys:'ball',cafe:'mug',pets:'bone',flowers:'flower',seeds:'can',beach:'shell',truck:'napkin',clothes:'spool'};   /* (one little prop per shop, for a single free slot) */
const SHOPUI_PALE=new Set(['seed_christmasrose','seed_snowdrops','cape','wings','halo','bow','unicorn','hglasses','tulips','lavender']);   /* (pale pictures sit on a darker disc) */
const SHOPUI_CATS={market:[['Fruit','apple banana orange grapes cherries watermelon corn lemon'],['Pantry','bread milk cheese eggs flour honey'],
    ['Sweets','chocolate popcorn candy lollipop pudding cake icecream'],['Meals','pizza sushi riceball noodles dumplings']],
  pets:[['Food','petfood catfood bunnyfood treat'],['Toys','ball frisbee yarn mouse squeaky'],['Dress','bow hat collar scarf pcrown shades tophat flowerc pflower bowtie hglasses monocle cape wings bpack'],
    ['Furniture','*furn'],['Yard','*bhome *gear'],['Give away','*give']]};   /* (the big pets' homes first, then the yard gear) */
let SHUI={k:null,pg:0,first:[],cat:[],n:1,sw:0,rs:0,open:null,pick:null};
const shopOn=()=>!$('panel').hidden&&$('card').classList.contains('shopUI');
/* 🎩 little 3D pictures of hats, glasses and pet clothes, made with the game's own models (hatFor, glassesFor, addAcc), like the furniture's
   thumb(); '' when one can't be drawn (then the tile keeps its emoji) */
function shopModelThumb(key,build){if(THUMBS.has(key))return THUMBS.get(key);let url='';
  try{const sc=shotScene(),g=new THREE.Group();build(g);sc.add(g);const b=new THREE.Box3().setFromObject(g);if(!b.isEmpty()){const ct=b.getCenter(new THREE.Vector3()),r=b.getSize(new THREE.Vector3()).length()/2;
    const cam=new THREE.PerspectiveCamera(32,1,.01,60);cam.position.copy(ct).addScaledVector(new THREE.Vector3(.35,.45,1).normalize(),r/Math.sin(16*Math.PI/180)*(String(key).startsWith('acc2:')?1.05:.82));cam.lookAt(ct);url=offShot(sc,cam,288,288);}}catch(e){console.warn(e);}
  THUMBS.set(key,url);return url;}
const hatThumb=(k,c)=>{const C=CLOTHES[k];return shopModelThumb('hat:'+k+'|'+(c||''),g=>{if(C&&C.gl)glassesFor(g,k,c);else hatFor(g,k,c);});};
const accThumb=k=>shopModelThumb('acc2:'+k,g=>{const p={head:g,type:'dog',b:g};addAcc(p,k);});
/* how many you own: food and gear in your bag, furniture in My stuff and placed at home (the tile shows a bag and ×N) */
const shopHave=(id,f)=>f?S.home.store.filter(i=>furnOf(i)===id).length+(S.home.items||[]).filter(i=>furnOf(i)===id).length:(S.bag[id]|0);
const shopHaveTxt=(id,f)=>{const n=shopHave(id,f);return n?'×'+n:'';};
/* one tile: o.a action, o.img or o.i picture, o.n name, o.pr price words, o.p price in coins (o.p: "you can't pay" when short), o.have, o.hv
   id of the count, o.nu NEW, o.lock level ("Lv 2"), o.sr words for screen readers, o.dis owned, o.cls, o.t full name, o.lv an extra mark */
function shopTile(o){const poor=o.p!=null&&S.coins<o.p;return `<button class="it shT${o.cls?' '+o.cls:''}${SHOPUI_PALE.has(String(o.a).split(':')[1])?' pale':''}${o.lock?' lk':''}${poor?' poor':''}" data-a="${o.a}"${o.p!=null?` data-p="${o.p}"`:''}${o.t?` title="${o.t}"`:''}${o.dis?' disabled':''}>${o.nu?'<span class="nbadge">NEW</span>':''}${o.sr?`<span class="shSr">${o.sr}</span>`:''}<span class="shPic">${o.img?`<img src="${o.img}" alt="">`:`<span class="em">${o.i}</span>`}</span><span class="shNm">${o.n}</span>${o.lv||''}<span class="pr">${o.lock?`<i class="shLkI" aria-hidden="true">🔒</i>${o.lock}`:o.pr}</span><span class="have"${o.hv?` id="hv-${o.hv}"`:''}>${o.have||''}</span></button>`;}
function shopItemTile(k,id,info){return shopTile({a:'buy:'+id,i:id==='pizza'?'<b class="shPz">🍕🍕🍕</b>':info.i,img:k==='pets'&&ACCS[id]?accThumb(id):'',n:k==='seeds'?info.n.replace(/ seeds$/,''):info.n,t:info.n,hv:id,have:shopHaveTxt(id),pr:info.p+' 🪙',p:info.p,
  lv:k==='pets'&&PET_LOVE[id]?`<i class="shLove" title="${PET_LOVE[id][1]}" aria-label="${PET_LOVE[id][1]}">${PET_LOVE[id][0].split(' ')[0]}</i>`:''});}   /* (who loves it: one small mark in the top-right corner, the animal of its food group; kit line P5) */
/* "this comes in more": three colour dots (or two little squares for a second style) in the tile's top-right corner; a button when it does
   something (a=data-a), else a mark */
function shopCb(o){const A=o.sw||(o.cols||[]).map(c=>({c})),C=A.slice(0,3),ic=o.two?'<i class="shTwo"></i>':`<i class="shDot3">${C.map(x=>`<i${/^#[0-9a-f]{6}$/i.test(x.c)&&hexRGB(x.c).every(v=>v>215)?' class="w"':''} style="background:${x.c}"></i>`).join('')}${A.length>3?`<b class="shMore">+${A.length-3}</b>`:''}</i>`;   /* (exactly the colours its view offers: o.sw = the view's swatch list) */
  return o.a?`<button class="shCb" data-a="${o.a}" aria-label="${o.l||''}"${o.dis?' disabled':''}>${ic}</button>`:`<span class="shCb" aria-label="${o.l||''}">${ic}</span>`;}
/* colour names: the nearest named colour; in one view no two swatches share a name or a colour (names given by New in! come first) */
const hexRGB=x=>/^#[0-9a-f]{6}$/i.test(x)?[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)):[0,0,0];
const shopColName=c=>{const p=hexRGB(c);let b=NEWCOLS[0],d=1e9;for(const q of NEWCOLS){const r=hexRGB(q[0]),e=Math.hypot(p[0]-r[0],p[1]-r[1],p[2]-r[2]);if(e<d){d=e;b=q;}}return b[1];};
function shopSwatches(L){const seen=new Set(),out=[];for(const x of L){const h=String(x.c).toLowerCase();if(seen.has(h))continue;seen.add(h);out.push(x);}   /* L: [{c, name?}], the same colour once */
  const used=new Set(out.filter(x=>x.name).map(x=>x.name));for(const x of out){if(x.name)continue;const p=hexRGB(x.c);const by=NEWCOLS.map(q=>{const r=hexRGB(q[0]);return [Math.hypot(p[0]-r[0],p[1]-r[1],p[2]-r[2]),q[1]];}).sort((a,b)=>a[0]-b[0]);
    x.name=by[0][1];if(used.has(x.name)){const alt=by.find(q=>!used.has(q[1]));if(alt&&alt[0]<by[0][0]+60)x.name=alt[1];}used.add(x.name);}return out;}   /* (the nearest name; another close one only when two swatches would share it) */
function shopSwatchRow(L,sel,act){return `<div class="swrow" style="--sc:${Math.min(4,Math.max(1,Math.ceil(L.length/(L.length>4?2:1))))}">${L.map(x=>`<button class="sw${x.k===sel?' on':''}${/^#[0-9a-f]{6}$/i.test(x.c)&&hexRGB(x.c).every(v=>v>215)?' pale':''}" style="background:${x.c}" data-a="${act(x)}" aria-label="${x.name}">${x.mark||''}${x.k===sel?'<i class="shTick">✓</i>':''}</button>`).join('')}<b class="shCn">${(L.find(x=>x.k===sel)||L[0]||{}).name||''}</b></div>`;}   /* (even rows: 3+3 for six; the picked one has a ✓ and its name) */   /* (the picked one's name sits under it) */
const shopDayCol=t=>{const C=FURN[t]&&FURN[t].cols;if(!C||!C.length)return null;if(t==='snaketank')return C[0];return C[hashStr(String(S.pid||S.name||'')+'|'+(S.day|0)+'|'+t)%C.length];};   /* (the usual colour of a piece today: shown on its tile and given when you buy it; the snake tank always comes in its first colour, as before) */
/* the New in! colour versions of one piece of furniture in this shop: [{it, i}] */
const shopVars=(k,t)=>NEWIN_SHOPS[k]?newIn(k).map((it,i)=>({it,i})).filter(x=>x.it&&x.it.kind==='furn'&&x.it.k===t):[];
function shopFurnTile(t,V){const F=FURN[t],T=shopTile({a:'buy:'+t,img:thumb(t,shopDayCol(t)),i:F.i,n:F.n,hv:t,have:shopHaveTxt(t,1),pr:F.p+' 🪙',p:F.p});
  return V&&V.length?`<div class="shGrp">${T}${shopCb({a:'shpick:'+t,sw:shopSwatches([{k:'base',c:shopDayCol(t)||'#ffffff'}].concat(V.map(x=>({k:String(x.i),c:x.it.c,name:colName(x.it.c)})))),l:'More colours'})}</div>`:T;}
/* a New in! tile's label: "Cat tree · violet" (the shop label only; the item and its saved name stay as they are) */
function shopNewNm(it){const base=it.kind==='furn'?FURN[it.k]&&FURN[it.k].n:it.kind==='hat'?CLOTHES[it.k]&&CLOTHES[it.k].n:{top:'Sweater',bottom:'Pants',shoes:'Shoes'}[it.k];
  if(!base)return it.n;const l=base+' · '+colName(it.c).toLowerCase();return l.length>20?base:l;}   /* (too long: the name alone, the colour ring shows the colour) */
function shopNewTile(k,it,i){const p=niP(it);return shopTile({a:`nbuy:${k}:${i}`,nu:1,cls:'ni'+(NEWPOP===k+i?' nipop':''),img:it.kind==='furn'?thumb(it.k,it.c):'',i:it.i,n:esc(shopNewNm(it)),t:esc(it.n),pr:p+' 🪙',p});}
function shopNewTiles(k,skip){if(!NEWIN_SHOPS[k])return[];return newIn(k).map((it,i)=>it&&!(it.kind==='furn'&&skip&&skip.includes(it.k))?shopNewTile(k,it,i):'').filter(Boolean);}   /* (a colour version of a piece this shop sells sits on that piece's tile instead) */
const shopStyle=n=>{const m=/ \(style (\d+)\)$/.exec(n);return m?[n.slice(0,m.index),m[1]]:[n,''];};   /* "Dog agility course (style 2)" -> the name and the style mark */
const shopShortNm=n=>n.split(/ (?:and|with) /)[0];   /* "Cat tower with feather wand" -> "Cat tower" on the tile (the full name on hover) */
/* 🏋️ yard gear: one tile per piece; a piece that also comes in a second style ("… (style 2)", its own item) gets the style mark (two squares,
   top-right): tap it to buy style 2 (both stay for sale, each with its own data-a) */
function shopGearTile(id){const G=GEAR[id],own=gearOwned(id),lk=!own&&yLv('pet')<G.lv,n=shopStyle(G.n)[0];
  return shopTile({a:'gear:'+id,dis:own,i:G.i,n:shopShortNm(n),t:G.n,lock:lk?'Lv '+G.lv:'',sr:lk?'🔒 Pet yard level '+G.lv:own?'In your yard':'',have:own?'×1':'',pr:G.p+' 🪙',p:own||lk?null:G.p});}
function shopGearTiles(){return GEAR_IDS.filter(id=>!(/2$/.test(id)&&GEAR[id.slice(0,-1)])).map(id=>{const a2=GEAR[id+'2']?id+'2':null;if(!a2)return shopGearTile(id);
  const own=gearOwned(a2);return `<div class="shGrp">${shopGearTile(id)}${shopCb({a:'gear:'+a2,cols:['#ffffff',SHOPUI_LOOK.pets],l:GEAR[a2].n+(own?', in your yard':''),dis:own})}</div>`;});}
function shopBhomeTiles(){return BHOME_IDS.map(id=>{const H=BHOME[id],own=S.yard&&S.yard.home&&S.yard.home.includes(id),lk=!own&&yLv('pet')<3;
  return shopTile({a:'bhome:'+id,dis:own,i:H.i,n:H.n,lock:lk?'Lv 3':'',sr:lk?'🔒 Pet yard level 3':own?'In your yard':'',have:own?'×1':'',pr:H.p+' 🪙',p:own||lk?null:H.p});});}
/* 🧺 the Market's Sell tab: one tile per farm good you have (tap = sell that good); Sell all sits in the footer */
function shopSellTiles(){const f=S.farm||{},e=f.eggs|0,m=f.milk|0,T=[];
  if(e)T.push(shopTile({a:'fsell1:eggs',cls:'sell',i:'🥚',n:'Farm eggs',sr:`Farm eggs × ${e}`,have:'×'+e,pr:`Sell · ${e*FARM_PAY} 🪙`}));
  if(m)T.push(shopTile({a:'fsell1:milk',cls:'sell',i:'🥛',n:'Farm milk',sr:`Farm milk × ${m}`,have:'×'+m,pr:`Sell · ${m*FARM_PAY} 🪙`}));return T;}
ACT.fsell1=w=>{if(shutBuy('market'))return;const f=S.farm||{},n=(w==='eggs'||w==='milk')?f[w]|0:0;if(!n)return;f[w]=0;uiphWhy(w==='eggs'?'Sold eggs':'Sold milk');S.coins+=n*FARM_PAY;SFX.coin();change();toast('🧺 Sold! +'+n*FARM_PAY+' 🪙',2.4);
  const t=shopOn()&&$('card').querySelector(`[data-a="fsell1:${w}"]`);if(t){t.classList.add('sold');t.disabled=true;{const h=t.querySelector('.have');if(h)h.textContent='';}{const r=((f.eggs|0)+(f.milk|0))*FARM_PAY,sa=$('card').querySelector('[data-a="fsell"]');if(sa){if(r)sa.innerHTML=`Sell all · ${r} 🪙`;else sa.disabled=true;}}setTimeout(()=>{if(shopOn()&&SHOP==='market')openShop('market');},700);}else openShop(SHOP);};   /* (the tile says SOLD for a moment, then the shelf closes up) */
/* the shop's tiles by kind: [[kind name, tiles, page class, page extra, keep when empty], ...]; anything without a kind goes to the last kind */
function shopGroups(k){const sh=SHOPS[k],winter=k==='seeds'&&gardenWinter();
  const stock=k==='seeds'?seasonSeeds(winter).map(seed=>'seed_'+seed):sh.items||[],furn=sh.furn||[],C=SHOPUI_CATS[k],ni=shopNewTiles(k,furn),ft=t=>shopFurnTile(t,shopVars(k,t));
  const item=id=>{const info=itemInfo(id);return info?shopItemTile(k,id,info):'';};
  if(!C)return[[SHOPUI_TAB1[k]||sh.title,ni.concat(stock.map(item),furn.map(ft)).filter(Boolean)]];
  const seen=new Set(),out=C.map(([n,ids])=>{let T;
    if(ids==='*furn'){T=ni.concat(furn.map(ft));furn.forEach(t=>seen.add(t));}else if(ids==='*bhome *gear')T=shopBhomeTiles().concat(shopGearTiles());
    else if(ids==='*give')T=S.pets.map((d,i)=>shopTile({a:'gvpick:'+i,cls:'give',i:PET_TYPES[petKind(d)].icon,n:esc(d.name),pr:'<span aria-label="Give to Ms. Paws">♥ Give</span>'}));
    else{const L=ids.split(' ').filter(id=>stock.includes(id)&&!seen.has(id));L.forEach(id=>seen.add(id));T=L.map(item);}return [n,T.filter(Boolean)];});
  const rest=stock.filter(id=>!seen.has(id)).map(item).concat(furn.filter(t=>!seen.has(t)).map(ft)).filter(Boolean);
  if(rest.length)out[out.length-1][1].push(...rest);
  if(k==='market'){const s=shopSellTiles(),f=S.farm||{},tot=((f.eggs|0)+(f.milk|0))*FARM_PAY;out.push(['Sell',s,tot?'farmsell':'',tot?`<span class="shSr">Sell all (${tot} 🪙)</span>`:'',1]);}   /* (always there, so the tabs never shift) */
  for(const g of out)g[1]=g[1].map((h,i)=>[/ lk[ "]/.test(h.slice(0,220))?1:0,i,h]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);   /* (things you can buy first, locked ones after) */
  return out.filter(g=>g[1].length||g[4]);}
function openShop(k){const sh=SHOPS[k],f=S.farm||{},tot=((f.eggs|0)+(f.milk|0))*FARM_PAY;if(!(SHUI.k===k&&shopOn()))SHUI.pick=null;SHOP=k;
  if(k==='seeds')SHUI.ssn=gardenWinter();   /* (the season the seed shelves show: seedShopTick re-draws them when winter starts or ends; hunt r12 B03) */
  if(SHUI.pick&&FURN[SHUI.pick.t]){shopFrame(k,sh.title,[],{shut:k,tab:k==='pets'?'Furniture':SHOPUI_TAB1[k]||sh.title,tabs:SHOPUI_CATS[k]?SHOPUI_CATS[k].map(c=>c[0]):null,...shopPickView(k,SHUI.pick.t)});return;}
  shopFrame(k,sh.title,shopGroups(k),{shut:k,right:k==='market'&&tot?{tab:'Sell',html:`<button class="btn shAct" data-a="fsell">Sell all · ${tot} 🪙</button>`}:''});}
function seedShopTick(){if(SHOP==='seeds'&&SHUI.k==='seeds'&&shopOn()&&SHUI.ssn!==gardenWinter())openShop('seeds');}   /* (an open seed shop follows the season; it stays on its page, no sound) */
/* one piece of furniture and its colour versions: the big picture in the picked colour; the first swatch is today's colour (what you get),
   then one per New in! colour; Buy on the right of the footer (buy:… or nbuy:…, the same buttons as on the tiles) */
function shopPickView(k,t){const F=FURN[t],V=shopVars(k,t);let sel=SHUI.pick.sel;if(sel!=='base'&&!V.some(x=>x.i===+sel))sel=SHUI.pick.sel='base';
  const v=sel==='base'?null:V.find(x=>x.i===+sel),p=v?niP(v.it):F.p,dc=shopDayCol(t)||'#ffffff';
  const L=shopSwatches([{k:'base',c:dc}].concat(V.map(x=>({k:String(x.i),c:x.it.c,name:colName(x.it.c)}))));
  return {detail:`<div class="it shT shOneT"><span class="shPic"><img src="${thumb(t,v?v.it.c:shopDayCol(t))}" alt=""></span><span class="shNm">${esc(F.n)}</span><span class="pr">${p} 🪙</span><span class="have" id="hv-${t}">${shopHaveTxt(t,1)}</span></div>${shopSwatchRow(L,String(sel),x=>'shpc:'+x.k)}`,
    back:'shback',right:`<button class="btn shAct" data-a="${v?`nbuy:${k}:${v.i}`:'buy:'+t}"${S.coins<p?' disabled':''}>Buy · ${p} 🪙</button>`};}
ACT.shpick=t=>{SHUI.pick={t,sel:'base'};openShop(SHOP);};
ACT.shpc=s=>{if(SHUI.pick){SHUI.pick.sel=s;openShop(SHOP);}};
ACT.shback=()=>{SHUI.pick=null;openShop(SHOP);};
/* the frame: k shop key, title, G groups; o.shut = SHUT key, o.detail = one item's own view instead of tiles, o.back = the Back button's
   action (default: close the shop), o.right = the footer's right slot (html, or {tab, html} for one tab only), o.onClose. A shop opened again
   while it is open (after a buy) stays on its page. The shelf area is as tall as the rows the shop needs: 2 or 3 (a phone on its side: 2) */
function shopFrame(k,title,G,o={}){const keep=SHUI.k===k&&shopOn();if(!SHUI.rs&&!keep)SFX.talk();SHUI.rs=0;SHUI.open=()=>shopFrame(k,title,G,o);
  const shut=o.shut&&!shopOpen(o.shut),tabs=!o.detail&&G.length>0||!!o.tab,R=o.right||'',rt=typeof R==='object'?R:null;
  const sign=`<h2 class="shSign">${title}</h2>${shut?'<i class="shOpen shCl" aria-hidden="true">CLOSED</i>':'<i class="shOpen" aria-hidden="true">OPEN</i>'}`;
  openPanel(`<div class="hd shHd">${sign}<span class="shMsg" aria-live="polite"></span><div class="chip">🪙 <b id="pc">${S.coins}</b></div><button class="btn x" data-a="close" aria-label="Close">✕</button></div>
    ${o.detail&&o.tab?`<div class="shTabs2">${o.tabs?o.tabs.map(n=>`<span class="shTb${n===o.tab?' on':' dim'}">${n}</span>`).join(''):`<span class="shTb on solo">${o.tab}</span>`}</div>`:tabs&&G.length===1?`<div class="shTabs2"><span class="shTb on solo">${G[0][0]}</span></div>`:tabs?`<div class="shTabs2" role="tablist">${G.map((g,i)=>`<button class="shTb" data-a="shcat:${i}" role="tab">${g[0]}</button>`).join('')}</div>`:'<div class="shTabs2 none" aria-hidden="true"></div>'}
    <div class="shBody${o.detail?' det':''}"></div>${shut?`<div class="shShutter" aria-label="Closed, opens at ${opensAt(o.shut)}:00"><i class="shHandle"></i><b class="shPlate">${opensAt(o.shut)}:00</b></div>`:''}
    <div class="shFoot"><div class="shFL"><button class="btn white shBack" data-a="${o.back||'close'}">Back</button></div><div class="shPgr"><button class="btn white shArr" data-a="shpg:-1" aria-label="Page back">‹</button><span class="shDots"></span><button class="btn white shArr" data-a="shpg:1" aria-label="Next page">›</button></div><div class="shFR">${rt?`<span data-tab="${G.findIndex(g=>g[0]===rt.tab)}">${rt.html}</span>`:R}</div></div>`,
    {cls:'shopUI shop-'+k+(shut?' shut':''),onClose:o.onClose});
  shopHoldSync();
  {const sg=$('card').querySelector('.shSign');let f=parseFloat(getComputedStyle(sg).fontSize);while(sg.scrollWidth>sg.clientWidth+1&&f>12){f-=1;sg.style.fontSize=f+'px';}}   /* (a long name shrinks to fit its sign) */
  const c=$('card'),body=c.querySelector('.shBody');c.style.setProperty('--shc',SHOPUI_LOOK[k]||'#7d5ce0');SHUI.k=k;
  const sm=matchMedia('(max-height:500px)').matches,gp=sm?10:16,pt=6;let tw=sm?0:136,th=sm?0:152;
  body.style.height='0px';const pn=$('panel'),ps=getComputedStyle(pn),room=pn.clientHeight-parseFloat(ps.paddingTop)-parseFloat(ps.paddingBottom)-c.offsetHeight-4,W=body.clientWidth-(sm?6:8);   /* (the room the shelves can have) */
  const rowsFit=n=>Math.floor((room-pt+gp)/(n+gp));
  if(sm){tw=Math.floor((W-3*gp)/4);th=Math.max(72,Math.min(112,Math.floor((room-pt-2*gp)/2)));}
  const cols=sm?4:Math.max(2,Math.floor((W+gp)/(tw+gp))||4),maxR=sm?2:Math.max(1,Math.min(3,rowsFit(th)));
  const rows=Math.min(2,maxR),per=cols*rows;   /* (one fixed panel: two shelf rows in every shop and tab) */
  body.style.cssText=`--tw:${tw}px;--th:${th}px;--gp:${gp}px;--pt:${pt}px;--cols:${cols};height:${pt+rows*(th+gp)}px`;   /* (a board under every row, right above the footer) */
  {const su=c.querySelector('.shShutter'),tr=c.querySelector('.shTabs2'),ft=c.querySelector('.shFoot');if(su)su.style.cssText=`left:${body.offsetLeft}px;top:${body.offsetTop}px;width:${body.offsetWidth}px;height:${body.offsetHeight}px`;}   /* (the shutter over the shelf area; header and tabs stay) */
  if(o.detail){body.innerHTML=`<div class="shPage shOne"><div class="shVBox">${o.detail}</div></div>`;SHUI.n=1;shopPager(1,0);return;}   /* (an item's own view: Back and Buy only) */
  const pages=[];SHUI.first=[];SHUI.cat=[];G.forEach((g,ci)=>{SHUI.first.push(pages.length);const n=Math.max(1,Math.ceil(g[1].length/per)),q=per;   /* (every page full before the next: 9 at 8 a page = 8 + 1) */
    for(let i=0;i<Math.max(1,g[1].length);i+=q){pages.push([g[1].slice(i,i+q),g[2],g[3]]);SHUI.cat.push(ci);}});
  const scene=ci=>{const tab=(G[ci]||[])[0]||'';if(tab==='Sell')return'stall';if(tab==='Pantry')return'jars';const P={Food:'bowls',Toys:'balls',Dress:'collars',Furniture:'rug',Yard:'doghouse','Give away':'basket'};
    return {pizza:'oven',icecream:'freezer',cafe:'coffee',beach:'beach',truck:'menu',seeds:'seeds',bakery:'bread',market:'crates',clothes:'rail',toys:'toybox',flowers:'pots'}[k]||(k==='pets'&&P[tab])||'pots';};
  /* 🏪 the space a page leaves on its second shelf shows the shop's own display (scenery: no tag, no tap); only where it has two columns or more */
  const sc1=(c0,r,span,name)=>`<div class="shScene${span<2||name==='prop1'?' one':''}" style="grid-column:${c0}/span ${span};grid-row:${r}" aria-hidden="true"><div class="shSc sc-${span<2||name==='prop1'?'p1-'+(SHOPUI_P1[k]||'plant'):name}"><i></i><i></i><i></i><i></i></div></div>`;
  /* 🏪 every free area of a page's shelves shows something of the shop: its display where there are two slots or more, a little plant in one slot */
  const sceneAt=(T,ci)=>{if(!T.length||T.length>=per)return'';const name=scene(ci);
    if(rows<2)return sc1(T.length+1,1,cols-T.length,name);
    const a=Math.ceil(T.length/2),b=T.length-a,f1=cols-a,f2=cols-b;   /* (the tiles fill row 1 to a, then row 2 to b: the scenes hold the cells after them) */
    return (f1?sc1(a+1,1,f1,f1>f2?name:'prop1'):'')+sc1(b+1,2,f2,f1>f2?'prop1':name);};
  body.innerHTML=pages.map(([T,cl,x],pi)=>`<div class="shPage${cl?' '+cl:''}" hidden>${T.join('')}${sceneAt(T,SHUI.cat[pi])}${x||''}</div>`).join('');
  SHUI.n=pages.length;SHUI.pg=keep?Math.min(SHUI.pg,pages.length-1):0;SHUI.pg0=-1;shopGo(SHUI.pg);shopPoor();
  body.addEventListener('pointerdown',e=>{SHUI.px=e.clientX;SHUI.py=e.clientY;},{passive:true});
  body.addEventListener('pointerup',e=>{if(SHUI.px==null)return;const dx=e.clientX-SHUI.px,dy=e.clientY-SHUI.py;SHUI.px=null;if(Math.abs(dx)>50&&Math.abs(dx)>1.4*Math.abs(dy)){SHUI.sw=performance.now();if(shopStep(dx<0?1:-1))SFX.tap();}});
  body.addEventListener('click',e=>{if(performance.now()-SHUI.sw<400){e.stopPropagation();e.preventDefault();}},true);}   /* a swipe never buys the tile it started on */
/* the footer's middle: the arrows and one dot per page of the open tab, only when it has more than one page; an arrow dims at its end */
function shopPager(n,at){const c=$('card'),d=c.querySelector('.shDots');if(d)d.innerHTML=Array.from({length:n},(_,i)=>`<i${i===at?' class="on"':''}></i>`).join('');
  const g=c.querySelector('.shPgr');if(g)g.classList.toggle('one',n<2);const A=c.querySelectorAll('.shArr');if(A[0])A[0].disabled=at<=0;if(A[1])A[1].disabled=at>=n-1;}
/* show page p; dots and arrows belong to the open tab only */
function shopGo(p){const c=$('card'),P=c.querySelectorAll('.shBody>.shPage');if(!P.length||c.querySelector('.shOne'))return false;p=clamp(p|0,0,P.length-1);const moved=p!==SHUI.pg;SHUI.pg=p;
  const t=SHUI.cat[p],mine=SHUI.cat.map((x,i)=>x===t?i:-1).filter(i=>i>=0);
  P.forEach((e,i)=>{e.hidden=i!==p;});c.querySelectorAll('.shTb').forEach((b,i)=>{const on=t===i;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);});
  c.querySelectorAll('.shFR [data-tab]').forEach(e=>{e.hidden=+e.dataset.tab!==t;});shopPager(mine.length,mine.indexOf(p));shopSceneFit();return moved;}
/* a display scene is drawn at 320×140 and scaled to fill its free shelf space, standing on the board */
function shopSceneFit(){for(const e of $('card').querySelectorAll('.shPage:not([hidden]) .shScene')){const s=e.firstElementChild,w=e.clientWidth,h=e.clientHeight;s.style.setProperty('transform','translateX(-50%)','important');
  const b=s.getBoundingClientRect(),Q=[...s.children].filter(i=>i.offsetWidth).map(i=>i.getBoundingClientRect());if(!Q.length)continue;
  const top=Math.min(...Q.map(q=>q.top))-b.top,l=Math.min(...Q.map(q=>q.left))-b.left,r=Math.max(...Q.map(q=>q.right))-b.left,ch=b.height-top,one=e.classList.contains('one'),room=one?Math.min(w,parseFloat(getComputedStyle(e.parentNode.parentNode).getPropertyValue('--tw'))||w):w,k=Math.max(.3,Math.min(.8*h/Math.max(ch,b.height*.7),(room-4)/(r-l))),off=((l+r)/2-b.width/2)*k;
  s.style.setProperty('transform',`translateX(-50%) translateX(${(-off).toFixed(1)}px) scale(${k.toFixed(3)})`,'important');}}   /* (the drawing's own height is 80% of the row (a flat one counts as 70% of its frame; a prop never wider than one slot), its foot on the shelf line, centred in its free slots) */
const shopStep=d=>{const p=SHUI.pg+d;return SHUI.cat[p]===SHUI.cat[SHUI.pg]?shopGo(p):false;};   /* arrows, swipes and keys turn pages inside the open tab */
ACT.shpg=d=>shopStep(+d||0);
ACT.shcat=i=>shopGo(SHUI.first[+i]||0);
addEventListener('keydown',e=>{if(!shopOn()||e.target&&e.target.tagName==='INPUT')return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(shopStep(e.key==='ArrowRight'?1:-1))SFX.tap();}});
addEventListener('resize',()=>{clearTimeout(SHUI.rt);SHUI.rt=setTimeout(()=>{if(shopOn()&&SHUI.open){SHUI.rs=1;SHUI.open();}},200);});   /* a turned iPad gets pages that fit again */
/* feedback, the same in every shop. A buy that went through: its words are not shown (the ×N count says it), the count grows, the coin counter
   pulses with "−N" beside it ("+N" for a sale). A refused buy: the tile shakes; "you can't pay" and "closed" are said by the tile's stamp;
   any other reason ("no room in your yard"…) shows in a short red line in the header, so nothing is lost */
function shopShort(m){m=String(m).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,'').replace(/\s+/g,' ').trim();
  if(/already/i.test(m))return'You have it already';const s=(m.match(/^[^.!?]*[.!?]?/)||[m])[0].trim();return s.length>42?s.slice(0,40)+'…':s;}
function shopMsg(t){const m=$('card').querySelector('.shMsg');if(!m)return false;if(/not enough coins|closed/i.test(String(t)))return true;   /* (the stamp says it) */
  m.textContent=shopShort(t);m.classList.remove('on');void m.offsetWidth;m.classList.add('on');clearTimeout(SHUI.mt);SHUI.mt=setTimeout(()=>m.classList.remove('on'),3000);return true;}
function shopPoor(){const c=$('card'),P=[...c.querySelectorAll('.shT[data-p]')];for(const t of P)t.classList.toggle('poor',S.coins<+t.dataset.p);c.classList.toggle('broke',P.length>0&&P.every(t=>S.coins<+t.dataset.p));}   /* (the coin pill turns red-ish when it can't pay for anything here) */
function shopFx(el,cls){if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);setTimeout(()=>el.classList.remove(cls),1200);}
function shopFloat(n){const ch=$('pc')&&$('pc').closest('.chip'),c=$('card');if(!ch||!c)return;const r=ch.getBoundingClientRect(),q=c.getBoundingClientRect(),f=document.createElement('span');
  f.className='shFloat'+(n<0?' minus':'');f.textContent=(n<0?'−'+(-n):'+'+n)+' 🪙';f.style.left=(r.left-q.left+r.width/2)+'px';f.style.top=(r.bottom-q.top+4)+'px';c.appendChild(f);setTimeout(()=>f.remove(),1300);ch.classList.remove('shCoin');void ch.offsetWidth;ch.classList.add('shCoin');}   /* (under the coin counter; 🪙 is drawn with the game's coin font) */
/* 📬 news that comes while a shop is open waits and shows right after the shop closes, in order (the game's one toast hold: TQ.shop, like the
   magazine's TQ.mag and the away box's TQ.aw) */
function shopHoldSync(){const w=shopOn();if(w===!!TQ.shop)return;TQ.shop=w;toastHold(TQ.aw);}
new MutationObserver(shopHoldSync).observe($('panel'),{attributes:true,attributeFilter:['hidden']});new MutationObserver(shopHoldSync).observe($('card'),{attributes:true,attributeFilter:['class']});
function shopWrapActs(){for(const a of['buy','nbuy','gear','bhome','fsell','fsell1','cloth','clobuy','gvpick']){const f=ACT[a];if(!f||f.shop)continue;
  ACT[a]=function(x,b){if(!shopOn())return f.apply(this,arguments);const t0=window.toast,cap=[],c0=S.coins,da=b&&b.dataset&&b.dataset.a;window.toast=(...m)=>{cap.push(m);};
    try{f.apply(this,arguments);}finally{window.toast=t0;}const ok=S.coins!==c0,on=shopOn(),c=on&&$('card'),t=c&&da&&c.querySelector(`[data-a="${da}"]`);
    if(ok)cap.shift();else if(cap.length&&on&&shopMsg(cap[0][0])){cap.shift();shopFx(t,'shNo');}
    for(const m of cap)toast(...m);   /* other news (a quest done) goes on as before */
    if(ok&&on){if(t)shopFx(t.querySelector('.have'),'shGrow');shopFloat(S.coins-c0);shopPoor();}};
  ACT[a].shop=1;}}
/* 🏋️ training gear for your yard at Ms. Paws (stage 3; prices economy-pfu-prices): one of each, it stands in your backyard at once */
const gearOwned=id=>!!(S.yard&&S.yard.gear&&S.yard.gear.includes(id));
ACT.bhome=id=>{if(shutBuy('pets'))return;const H=BHOME[id];if(!H||(S.yard.home||[]).includes(id))return;
  if(yLv('pet')<3){SFX.no();toast(`🔒 The ${H.n.toLowerCase()} needs 🐾 Pet yard level 3. Get it at the 🏡 sign by your yard gate.`,4.2);return;}
  if(S.coins<H.p){SFX.no();toast('Not enough coins yet! 🪙 '+earnTip(),3.6);return;}
  S.coins-=H.p;S.yard.home=(S.yard.home||[]).concat(id);yardLv();SFX.coin();toast(`${H.i} The ${H.n.toLowerCase()} is in the big-pets area of your yard!`,4.2);qEvent('buy:home');change();openShop('pets');};
ACT.gear=id=>{if(shutBuy('pets'))return;const G=GEAR[id];if(!G||gearOwned(id))return;
  if(yLv('pet')<G.lv){SFX.no();toast(`🔒 The ${gearNm(id)} needs 🐾 Pet yard level ${G.lv}. Get it at the 🏡 sign by your yard gate.`,4.2);return;}
  const list=((S.yard.gear)||[]).concat(id);if(!gearPlace(list,yLv('pet')).every(Boolean)){SFX.no();toast(yLv('pet')<3?'🏡 No room left in your yard! A bigger 🐾 Pet yard has room for more gear.':'🏡 No room left in your yard for more gear!',4.2);return;}
  if(S.coins<G.p){SFX.no();toast('Not enough coins yet! 🪙 '+earnTip(),3.6);return;}
  S.coins-=G.p;S.yard.gear=list;yardLv();SFX.coin();toast(`${G.i} The ${gearNm(id)} is in your backyard! Tap it there and your pet plays on it.`,4.4);qEvent('buy:gear');change();openShop('pets');};
/* 🏡 My yard (stage 3, screens-yard-sign): the sign by your yard gate sells the next garden and pet yard level (prices economy-pfu-prices) */
const YARD_UP={garden:{i:'🌱',n:'Garden',sk:'garden',p:[0,600,1500]},pet:{i:'🐾',n:'Pet yard',sk:'pets',p:[0,800,2000]}},yardNeed=lv=>lv>=3?40:20;
function openYardSign(){SFX.talk();openPanel(`<div class="hd"><h2>🏡 My yard</h2><div class="chip">🪙 <b id="pc">${S.coins}</b></div><button class="btn x" data-a="close" aria-label="Close">✕</button></div>
  ${Object.keys(YARD_UP).map(k=>{const U=YARD_UP[k],lv=yLv(k),nx=lv+1,need=yardNeed(nx),ok=sk(U.sk).lv>=need;
    return `<div class="row" style="justify-content:space-between;align-items:center;margin-top:10px"><span><b>${U.i} ${U.n}</b> · level ${lv}</span>${lv>=3?'<span><b>Top level! ⭐</b></span>':
      ok?`<button class="btn mint" data-a="yardup:${k}">Level ${nx} · ${U.p[nx-1].toLocaleString('en')} 🪙</button>`:`<button class="btn white" disabled>🔒 ${SKILLS[U.sk].n} level ${need}</button>`}</div>`;}).join('')}
  <p class="note" style="margin-top:12px">A new level makes your yard bigger at once: fence, gate and path come with it. Garden levels add 3 new beds each.</p>`);}
ACT.yardup=k=>{const U=YARD_UP[k];if(!U)return;const lv=yLv(k),nx=lv+1;if(nx>3||sk(U.sk).lv<yardNeed(nx))return;const pr=U.p[nx-1];
  if(S.coins<pr){SFX.no();toast('Not enough coins yet! 🪙 '+earnTip(),3.6);return;}
  S.coins-=pr;S.yard[k]=nx;yardLv();SFX.yay();toast(k==='garden'?`🌱 Garden level ${nx}! Your garden is bigger, with 3 new beds at the back.`:nx>=3?'🐾 Pet yard level 3! The big-pets area behind the new gate is yours.':'🐾 Pet yard level 2! A play corner behind the shed, and room for the agility course.',4.6);change();openYardSign();};
ACT.buy=(id,b)=>{if(shutBuy(SHOP))return;const sh=SHOPS[SHOP];if(!sh)return;
  if(SHOP==='seeds'&&(!id.startsWith('seed_')||!seasonSeeds(gardenWinter()).includes(id.slice(5)))){openShop('seeds');return;}
  const F=(sh.furn&&sh.furn.includes(id))?FURN[id]:null,info=F||itemInfo(id);if(!info)return;
  if(S.coins<info.p){SFX.no();toast('Not enough coins yet! 🪙 '+earnTip(),3.6);return;}
  S.coins-=info.p;SFX.coin();
  if(F){S.home.store.push({u:uid(),t:id,c:F.cols?shopDayCol(id):null,x:0,z:0,r:0});toast(F.i+' '+F.n+' is waiting in 📦 My stuff at home!');const hv=$('hv-'+id);if(hv)hv.textContent=shopHaveTxt(id,1);}
  else{S.bag[id]=(S.bag[id]||0)+1;const hv=$('hv-'+id);if(hv)hv.textContent=shopHaveTxt(id);if(FOODS[id])doneTask('buy');}
  qEvent({market:'market',cafe:'cafe',flowers:'flower'}[SHOP]||'none');if(id.startsWith('seed_'))qEvent('buy:seed');if(ACCS[id])qEvent('buyacc');if(SHOP==='flowers')addXP('garden',1);qEvent('buy:'+id);if(id==='petfood'||id==='catfood'||id==='bunnyfood')qEvent('buy:food');
  if($('pc'))$('pc').textContent=S.coins;change();};   /* (UI SHOPS: the bought tile gets an outline pulse, it never changes size) */

/* ✨ "New in!" shelves: buy one and a brand-new thing pops up in its place, so the shops never run out */
const NEWCOLS=[['#ff8fab','Bubblegum'],['#ff6f61','Coral'],['#ffa45c','Mango'],['#ffe066','Lemon'],['#c5e86c','Lime'],['#6ee7b7','Mint'],['#4dd4c6','Teal'],['#7dd3fc','Sky'],['#3b82f6','Ocean'],['#a78bfa','Grape'],['#e9b8ff','Lilac'],['#f0abfc','Orchid'],
  ['#ffc4a8','Peach'],['#fde68a','Butter'],['#9ff0d0','Seafoam'],['#e8ecf3','Cloud'],['#334155','Midnight'],['#c2843a','Caramel'],['#ff3d9a','Hot pink'],['#8b5cf6','Violet'],['#22c55e','Leaf'],['#ef4444','Cherry'],['#fbbf24','Sunny'],['#94a3b8','Silver']];
const colName=c=>{const f=NEWCOLS.find(x=>x[0]===c);return f?f[1]:'Special';};
const colNear=(a,b)=>{if(a===b)return true;const h=c=>/^#[0-9a-f]{6}$/i.test(c)?[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)):null,p=h(a),q=h(b);return!!p&&!!q&&Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<90;};   /* two colours that look the same on a little picture (run 4 finish: "Grape" and "Violet") */
const NEWIN_SHOPS={clothes:1,toys:1,flowers:1,pets:1,home:1};let NEWPOP=null;
/* a "New in!" thing costs today's price (one saved before the coins balance keeps its old number in the save, but costs the same as in the shop) */
const NI_COLP={top:40,bottom:35,shoes:30},niP=it=>(it.kind==='furn'?FURN[it.k]&&FURN[it.k].p:it.kind==='hat'?CLOTHES[it.k]&&CLOTHES[it.k].p:NI_COLP[it.k])||it.p;
function niFurnPool(sh){return(sh==='home'?BUY_FURN:(SHOPS[sh]&&SHOPS[sh].furn)||[]).filter(t=>FURN[t]&&FURN[t].cols&&!FURN[t].gold);}
function niMake(sh,avoid){
  for(let k=0;k<80;k++){let it=null;
    if(sh==='clothes'){
      if(Math.random()<.75){const key=pick(Object.keys(CLOTHES).filter(x=>CLOTHES[x].hat||CLOTHES[x].gl)),C=CLOTHES[key],c=pick(NEWCOLS.map(x=>x[0]).concat(C.cols));
        if(!variants(key).some(v=>v.c===c))it={kind:'hat',k:key,c,n:colName(c)+' '+C.n.toLowerCase(),i:C.i,p:C.p};}
      else{const sl=pick(['top','bottom','shoes']),c=pick(NEWCOLS)[0];if(!lookOpts(sl).includes(c))it={kind:'col',k:sl,c,n:colName(c)+' '+{top:'sweater',bottom:'pants',shoes:'shoes'}[sl],i:{top:'👚',bottom:'👖',shoes:'👟'}[sl],p:NI_COLP[sl]};}}
    else{const pool=niFurnPool(sh);if(!pool.length)return null;const t=pick(pool),F=FURN[t],c=pick(NEWCOLS)[0];if(!F.cols.includes(c))it={kind:'furn',k:t,c,n:colName(c)+' '+F.n.toLowerCase(),i:F.i,p:F.p};}
    if(it&&!(avoid||[]).some(a=>a&&a.k===it.k&&colNear(a.c,it.c)))return it;}
  return null;}
function newIn(sh){S.newin=S.newin||{};let L=S.newin[sh];if(!Array.isArray(L))L=S.newin[sh]=[];
  for(let i=0;i<3;i++){const it=L[i];if(!it||(it.kind==='hat'&&variants(it.k).some(v=>v.c===it.c))||(it.kind==='col'&&lookOpts(it.k).includes(it.c))||(it.kind==='furn'&&!FURN[it.k]))L[i]=niMake(sh,L);}
  return L;}
function newInHTML(sh){if(!S||!NEWIN_SHOPS[sh])return'';const L=newIn(sh);if(!L.some(Boolean))return'';
  return`<div class="sec">✨ New in! <small class="nisub">Buy one and something new pops up!</small></div><div class="grid newin">${L.map((it,i)=>{if(!it)return'';const img=it.kind==='furn'?thumb(it.k,it.c):'';
    return`<button class="it ni${NEWPOP===sh+i?' nipop':''}" data-a="nbuy:${sh}:${i}"><span class="nbadge">NEW</span>${img?`<img class="nimg" src="${img}" alt="">`:`<span class="em">${it.i}</span>`}<span>${esc(it.n)}&nbsp;<i class="dot" style="background:${it.c}"></i></span><span class="pr">${niP(it)} 🪙</span></button>`;}).join('')}</div>`;}
ACT.nbuy=(sh,i)=>{if(typeof sh==='string'&&sh.includes(':')){const p=sh.split(':');sh=p[0];i=p[1];}if(shutBuy(sh))return;const L=newIn(sh),it=L[+i];if(!it)return;const ip=niP(it);if(S.coins<ip){SFX.no();toast('Not enough coins yet! 🪙');return;}
  S.coins-=ip;SFX.coin();SFX.yay();
  if(it.kind==='hat'){S.outfits=S.outfits||[];S.outfits.push({k:it.k,c:it.c});toast(it.i+' '+it.n+'! Try it on at the 🪞 mirror.',3.2);qEvent('clothes');}
  else if(it.kind==='col'){S.xcol=S.xcol||{};(S.xcol[it.k]=S.xcol[it.k]||[]).push(it.c);toast(it.i+' '+it.n+'! Try it on at the 🪞 mirror.',3.2);qEvent('clothes');}
  else{S.home.store.push({u:uid(),t:it.k,c:it.c,x:0,z:0,r:0});toast(it.i+' '+it.n+' is waiting in 📦 My stuff at home!',3.2);}
  if(sh==='flowers'){qEvent('flower');addXP('garden',1);}   /* (hunt 9, C03) New in! at the Flower Shop counts like the shelves */
  L[+i]=niMake(sh,L);NEWPOP=sh+i;setTimeout(()=>{NEWPOP=null;},1400);setTimeout(()=>popText('✨ Something new popped up!'),350);change();
  if(sh==='clothes')openClothes();else if(sh==='home'){CAT.ni=null;renderCatalog();}else openShop(sh);};
/* bag */
/* 🎒 the backpack (UI PHONE, 6 Dec; owner: "only stuff you carry on you"): a fixed grid of slots with count badges, in the phone's frame style.
   Friends' and pets' hearts are in the phone (Contacts, Pets), the look in the phone's Me app and the mirror at home */
const BAG_ORD=k=>FOODS[k]?0:PET_FOODS.includes(k)?1:PET_ITEMS[k]?2:k.startsWith('seed_')?3:4;
function openBag(){const L=Object.keys(S.bag).filter(k=>S.bag[k]>0&&itemInfo(k)).sort((a,b)=>BAG_ORD(a)-BAG_ORD(b)),cw=innerWidth>innerHeight&&innerHeight<500?10:5,n=(Math.ceil(L.length/cw)+1)*cw;   /* (round 19) one row of empty slots after your things */
  const slots=L.map(k=>{const it=itemInfo(k);return`<button class="uislot" data-a="eat:${k}" aria-label="${esc(it.n)}, ${S.bag[k]}"><span class="em">${it.i}</span><span class="uislot-n">${esc(it.n)}</span><b class="uicnt">${S.bag[k]}</b></button>`;}).join('')+'<span class="uislot e"></span>'.repeat(n-L.length);
  openPanel(`<div class="uibag" role="dialog" aria-label="Backpack" style="${uiphCase()}"><i class="uibag-strap" aria-hidden="true"></i><div class="uibag-in"><div class="uibag-hd"><button class="uibag-x" data-a="close" aria-label="Close">‹</button><b>Backpack</b><span class="uibagn">${L.length}</span></div><div class="uibag-grid">${slots}</div></div><i class="uibag-pocket" aria-hidden="true"></i></div>`,{cls:'bagcard'});uiphFit();}
ACT.eat=k=>{const it=itemInfo(k);if(!FOODS[k]){toast(k==='petfood'||k==='catfood'||k==='bunnyfood'?'That\'s for your pets! Look at a pet and tap Feed. 🐾':k.startsWith('seed_')?'Plant these in your garden behind your house! 🌱':PET_ITEMS[k]?'That\'s for your pet! Look at your pet to use it. 🐾':'Look at your pet and tap 🎾 Play!');return;}
  if(S.hunger>=99){toast("You're full! Save it for later.");return;}S.bag[k]--;S.hunger=Math.min(100,S.hunger+it.f);SFX.eat();toast('Yum! '+it.i);qEvent('eat');qEvent('eat:'+k);doneTask('eat');change();openBag();};

/* decorate catalog */
let CAT={tab:'buy',sel:null,col:null,cat:null};
/* 🛍️ 4 Dec 2026 (owner: "organised and categorised, and look good"): the Home shop's furniture on shelves by kind, each with a little picture of its own 3D model and a price tag */
const SHOP_CATS=[['seat','🛋️','Seats','sofa armchair chair cornersofa loveseat stool barstool rocking eggchair woodbench pouf beanbag'],['table','🪑','Tables','table desk computer coffeetable sidetable diningtable roundtable nightstand vanity'],
  ['bed','🛏️','Beds','bed bunkbed canopybed daybed crib carbed'],['store','🗄️','Storage','shelf shellshelf wardrobe dresser cubeshelf cornershelf chest coatrack shoerack laddershelf toybox'],
  ['kitchen','🍳','Kitchen','fridge stove sink cupboard cupboardn drawers cornercup tallcup wallcup island oven dishwasher coffeecorner trolley spicerack'],['bath','🛁','Bath','bath shower toilet towelrack bathmat washer laundry'],
  ['lamp','💡','Lamps','lamp floorlamp tablelamp starlamp ceillamp chandelier paperglobe mushpendant neon lantern'],['rug','🟣','Rugs','rug rugsq rughearts rugstripe rugstar doormat'],['plant','🪴','Plants','palm monstera orchid herbs bamboo hangplant'],
  ['play','🧸','Toys & fun','teddy slide playtent blocks toytrain drumkit piano tv gaming discofloor discoball'],['decor','🖼️','Decor','mirror clock easel fireplace chalkboard bigvase candles photoframe wallclock bunting snowglobe cuckoo poster xmastree'],
  ['pet','🐾','Pets','petbed tank'],['garden','🌳','Garden','sunlounger parasol birdbath bbq flamingo picnictable']];
function shopCats(){const seen=new Set(),out=[];for(const [k,i,n,ids] of SHOP_CATS){const L=ids.split(' ').filter(t=>BUY_FURN.includes(t)&&FURN[t]&&!seen.has(t));L.forEach(t=>seen.add(t));out.push([k,i,n,L]);}
  const rest=BUY_FURN.filter(t=>FURN[t]&&!seen.has(t));if(rest.length)out.find(c=>c[0]==='decor')[3].push(...rest);   /* nothing is left out: a new piece without a shelf goes to Decor */
  return out.filter(c=>c[3].length);}
const shopCol=k=>{const C=FURN[k].cols;return C&&C.length?C[hashStr(k)%C.length]:null;};   /* each piece shows in one of its own colours, so the shelf is colourful */
ACT.ccat=k=>{CAT.cat=k;const c=magPages().sec.find(x=>x.id===k);if(c)magGo(c.p>>1);};   /* 📖 an old shelf tab: turns to that section of the magazine */
/* 📖 ===== UI magazine (6 Dec 2026, owner: "redo the Home shop and furniture control as a furniture magazine; no sliders; the magazine keeps one size across pages").
   One fixed-size magazine, always open on two pages: the inside cover and the cover, the contents, then New in, every shelf of furniture (MAG_N cards a page; an empty
   slot holds a little room photo), Walls & floor (inside on the left page, the outside colour of the house on the right) and My stuff. Pages turn with the arrows,
   a swipe or the arrow keys; every page is in the card at once (only the open spread shows), so nothing ever scrolls. A card opens a feature spread with the big
   action (Buy / Place). CAT.pg = the open spread; the feature spread: CAT.sel (a piece for sale), CAT.ni (a New in piece), CAT.mu (a piece of My stuff) */
const MAG_N=innerHeight<=500?2:4,MAG_FLOOR={},MAG_WALLN={'#ffd6e0':'Pink','#fff1b8':'Yellow','#c9f2e3':'Mint','#d9e8ff':'Blue','#e6dbff':'Lilac','#ffe0c4':'Peach','#ffffff':'White','#b8e3c8':'Green'};
function magPages(){const P=[{k:'inside'},{k:'cover'},{k:'toc',h:0},{k:'toc',h:1}],sec=[];
  const add=(id,nm,L,k,sc)=>{if(P.length%2){P[P.length-1].noPh=1;P.push({k:'ad',sc:P[P.length-1].sc});}sec.push({id,nm,p:P.length});   /* every section starts on a fresh spread */if(!L.length)P.push({k,id,nm,L,sc});for(let i=0;i<L.length;i+=MAG_N)P.push({k,id,nm,L:L.slice(i,i+MAG_N),sc});};
  const ni=NEWIN_SHOPS.home?newIn('home'):[];if(ni.some(Boolean))add('new','New in',ni.map((it,i)=>it&&{it,i}).filter(Boolean),'new',ni.filter(x=>x&&x.kind==='furn').map(x=>[x.k,x.c]));
  let sc=null;for(const [k,,n,L] of shopCats()){sc=L.slice(0,2).map(t=>[t,shopCol(t)]);add(k,n,L,'buy',sc);}
  if(P.length%2){P[P.length-1].noPh=1;P.push({k:'ad',sc:P[P.length-1].sc});}sec.push({id:'quiz',nm:'Quiz',p:P.length});P.push({k:'quiz'},{k:'quizr'});sec.push({id:'letters',nm:'Letters',p:P.length});P.push({k:'letter',h:0},{k:'letter',h:1});sec.push({id:'plan',nm:'My room plan',p:P.length});P.push({k:'plan'},{k:'planl'});sec.push({id:'room',nm:'Walls & floor',p:P.length},{id:'outside',nm:'Outside',p:P.length+2});P.push({k:'walls'},{k:'floor'},{k:'house'},{k:'outside'});
  add('mine','In storage',S.home.store.map((it,i)=>({it,i})),'mine');if(P.length%2)P.push({k:'ad',sc:null});sec.push({id:'board',nm:'My board',p:P.length});P.push({k:'board'},{k:'pinned'});sec.push({id:'poster',nm:'Poster',p:P.length});P.push({k:'poster',h:0},{k:'poster',h:1});sec.push({id:'spot',nm:'Spot it',p:P.length});P.push({k:'spot',h:0},{k:'spot',h:1});P.push({k:'end'},{k:'back'});
  const scOf=q=>q.k==='buy'?q.L.slice(0,2).map(t=>[t,shopCol(t)]):q.k==='new'?q.L.filter(x=>x.it.kind==='furn').slice(0,2).map(x=>[x.it.k,x.it.c]):null;   /* a photo shows only pieces from its own spread, numbered like their cards */
  for(let i=0;i<P.length;i+=2){const a=P[i],b=P[i+1];for(const q of [a,b])if(q&&(q.k==='buy'||q.k==='new'))q.sc=scOf(q);
    if(b&&b.k==='ad'){b.sc=a.sc;b.id=a.id;if(a.sc&&a.sc.length)a.pins=1;}}   /* a numbered photo always fills the facing page */
  return{P,sec};}
const MAG_SHORT={eggchair:'Egg chair',diningtable:'Dining table',mushpendant:'Mushroom lamp',washer:'Washer',cornercup:'Corner unit',laundry:'Laundry basket',blocks:'Blocks',flamingo:'Flamingo',island:'Island',trolley:'Trolley',chandelier:'Chandelier',chest:'Chest',snaketank:'Snake tank',gstar:'Star lamp',gunicorn:'Unicorn',christmasrose:'Rose pot',cupboardn:'Tall cabinet',loveseat:'Small sofa'};
const MAG_NEWEST=new Set(BUY_FURN.filter(t=>FURN[t]).slice(-8));   /* NEW only on the 8 pieces added last to the shop (the game's own NEW flag sits on all four ceiling lamps) */
const magNm=t=>MAG_SHORT[t]||(FURN[t]?FURN[t].n:t);   /* short names, in the magazine only */
const magImg=(t,c,cls)=>`<img class="${cls||'mgTh'}" data-t="${t}" data-c="${c||''}" alt="">`;
const magCoin=n=>`<span class="mgPr">🪙 ${n}</span>`;
const MAG_ROOMN={seat:'in the living room',table:'in the dining corner',bed:'in the bedroom',store:'in the hallway',kitchen:'in the kitchen',bath:'in the bathroom',lamp:'in the reading nook',rug:'in the living room',plant:'by the window',play:'in the playroom',decor:'in the living room',pet:'in the pet corner',garden:'in the garden',new:'in the new room'};
const magCap=sc=>{if(!(sc&&sc[0]&&FURN[sc[0][0]]))return'';const r=MAG_ROOMN[magSecOf(sc[0][0])]||'at home',two=sc[1]&&FURN[sc[1][0]]?magNm(sc[0][0])+' & '+magNm(sc[1][0]).toLowerCase():'';return`<span class="mgPhCap">${two&&two.length<=22?two:magNm(sc[0][0])} ${r}</span>`;};   /* a photo's caption */
function magRoom(sc,id){const a=sc&&sc[0],b=sc&&sc[1];   /* a little room picture with pieces from the section */
  const num=(x,n,c)=>x&&BUY_FURN.includes(x[0])?`<button class="mgNum ${c}" data-a="csel:${x[0]}" aria-label="${esc(magNm(x[0]))}">${n}</button>`:'';   /* catalogue-style numbers on the pieces: tap one to open it */
  const dim=x=>{const F=FURN[x[0]],h=furnH(x[0]),r=Math.hypot(F.w,h,F.d)/2;return{F,h,r};},D=[a,b].filter(Boolean).map(dim),S=.47/(2.07*Math.max(...D.map(d=>d.r),.4));   /* one scale for every piece in the photo: a piece's picture frames its own size, so its box grows with it */
  const ob=(x,n,i)=>{if(!x)return'';const d=dim(x),side=2.07*d.r*S*100*(FURN[x[0]].hang?.65:1),fb=.5+d.h/(4.14*d.r)*.9,top=Math.max(2,(d.F.hang?40:80)-fb*side),cx=Math.max(side*.68+2,Math.min(i?74:27,98-side*.68)),sw=Math.min(95,d.F.w/(2.07*d.r)*100);   /* the piece's foot on the floor line (80%), its shadow right under it */
    const pt=d.F.hang?28:(fb-d.h/(2.07*d.r)*.95)*100;   /* the pin just above the piece's own top */
    return`<span class="mgOb" style="top:${top.toFixed(1)}%;height:${side.toFixed(1)}%;left:${cx}%;--pt:${pt.toFixed(1)}%">${d.F.hang?'':`<i class="sh" style="top:${(fb*100).toFixed(1)}%;width:${sw.toFixed(0)}%"></i>`}${magImg(x[0],x[1],'mgObI')}${num(x,n,'')}</span>`;};   /* the number sits on a stick just above the piece */
  return`<span class="mgRoom r-${id||'seat'}"><i class="win"></i>${ob(a,1,0)}${ob(b,2,1)}</span>`;}
const magTop=()=>{const L=BUY_FURN.filter(k=>FURN[k]);return L[hashStr('magtop'+clockNow().day)%L.length];};   /* one piece a day gets the TOP star (the game clock, so friends see the same) */
const MAG_NOTE='<svg class="mgNote" viewBox="0 0 48 40" aria-hidden="true"><rect width="48" height="40" fill="#fff17a"/><text x="24" y="17" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="12" fill="#e0245e" transform="rotate(-6 24 14)">Dream!</text><path d="M24 35s-7-4-7-9a3.8 3.8 0 0 1 7-2 3.8 3.8 0 0 1 7 2c0 5-7 9-7 9z" fill="none" stroke="#e0245e" stroke-width="2" stroke-linecap="round"/></svg>';   /* a sticky note on your dream pick */
const MAG_PEN='<svg class="mgPen" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 6C22 4 5 22 6 48s20 46 46 45 43-20 42-47S70 5 40 9"/></svg>';   /* the pen circle round your dream pick */
function magHouseCols(){const lane=laneOwnCol(),L=HOUSE_COLS.map(x=>x.slice());if(L.some(x=>x[0]===lane))return L;   /* always 12: the lane's own colour (free) takes the place of the nearest one */
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=rgb(lane);let bi=0,bd=1e9;L.forEach((x,i)=>{const B=rgb(x[0]),d=A.reduce((s,v,j)=>s+(v-B[j])**2,0);if(d<bd){bd=d;bi=i;}});L[bi]=[lane,L[bi][1]];return L;}
function magFloorPic(k){if(!MAG_FLOOR[k]){try{MAG_FLOOR[k]=floorTex(k).image.toDataURL();}catch(e){MAG_FLOOR[k]='';}}return MAG_FLOOR[k];}
function magPage(pg,n,sec){const hd=t=>`<div class="mgHd">${t}</div>`,no=`<div class="mgNo">${n}</div>`;let b='';
  if(pg.k==='cover'){const seas=['Winter','Winter','Spring','Spring','Spring','Summer','Summer','Summer','Autumn','Autumn','Autumn','Winter'][realDate().getMonth()];
    return`<button class="mgCover" data-a="mgo:1" aria-label="Open the magazine"><span class="mgMast">COZY HOME</span><span class="mgIss">${seas} ${realDate().getFullYear()}</span><span class="mgHero">${magImg('sofa','#b79cff','mgBig')}${magImg('floorlamp','','mgSm a')}${magImg('monstera','','mgSm b')}</span><span class="mgTag">Furniture</span><span class="mgCode" aria-hidden="true"></span><span class="mgIssNo">No. ${realDate().getMonth()+1}</span></button>`;}
  if(pg.k==='inside'){const seas=['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][realDate().getMonth()];   /* the editor's letter */
    return`<div class="mgLetter"><svg class="mgFace" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="#ffe3ec" stroke="#3d2c5e" stroke-width="2.5"/><path d="M10 28c2-14 12-20 22-19 11 1 18 9 18 19-6-6-14-9-22-9-7 0-13 3-18 9z" fill="#8a5a3b" stroke="#3d2c5e" stroke-width="2"/><circle cx="23" cy="33" r="2.6" fill="#3d2c5e"/><circle cx="37" cy="33" r="2.6" fill="#3d2c5e"/><path d="M24 42q6 5 12 0" fill="none" stroke="#3d2c5e" stroke-width="2.4" stroke-linecap="round"/><circle cx="17" cy="40" r="3.4" fill="#ff8fb8" opacity=".6"/><circle cx="43" cy="40" r="3.4" fill="#ff8fb8" opacity=".6"/></svg>
      <div class="mgDear">Dear reader,</div><p>This ${seas} we fell in love with soft colours, warm lamps and comfy corners. We hope you find something that feels like home.</p><div class="mgSign">Mia Rose, editor</div></div>`;}
  if(pg.k==='ad')return pg.sc&&pg.sc.length?`<div class="mgAd">${magRoom(pg.sc,pg.id)}${magCap(pg.sc)}</div>`+no:`<div class="mgInside end"><span class="mgMast">COZY</span><span class="mgMast">HOME</span></div>`;
  if(pg.k==='poster'){const t=magTop(),c=shopCol(t),own=magOwned().has(t);   /* 🖼️ a pull-out poster: today's TOP piece, one picture across both pages */
    return`<div class="mgPoster ${pg.h?'r':'l'}"><img class="mgPosterI" data-t="${t}" data-c="${c||''}" alt="">${pg.h?`<div class="mgPosterF"><span class="mgPosterT">${magNm(t)}</span><button class="btn mint" data-a="csel:${t}">${own?'Yours ✓':'Buy · '+magCoin(FURN[t].p)}</button></div>`:`<div class="mgPosterK">Pull-out poster</div><div class="mgPosterH">Piece of the day</div>`}</div>`+no;}
  if(pg.k==='board')return magBoard(hd)+no;
  if(pg.k==='pinned')return magPinned(hd)+no;
  if(pg.k==='spot')return magSpot(pg.h,hd)+no;
  if(pg.k==='back')return`<div class="mgBackC2"><span class="mgMast">COZY HOME</span><span class="mgSee">See you next week!</span><span class="mgCode" aria-hidden="true"></span></div>`;
  if(pg.k==='plan'||pg.k==='planl')return magPlan(pg.k==='planl',hd)+no;
  if(pg.k==='letter')return magLetter(pg.h,n,hd)+no;
  if(pg.k==='quiz'||pg.k==='quizr')return magQuiz(pg.k==='quizr',n,hd)+no;
  if(pg.k==='end')return`<div class="mgInside end"><span class="mgMast">COZY</span><span class="mgMast">HOME</span></div>`;
  if(pg.k==='toc'){const L=sec.slice(pg.h?Math.ceil(sec.length/2):0,pg.h?sec.length:Math.ceil(sec.length/2));
    return hd(pg.h?'More inside':'Contents')+`<div class="mgToc">${L.map(c=>`<button class="mgTi" data-a="mgo:${c.p>>1}"><span class="nm">${({'Walls & floor':'Walls','Toys & fun':'Toys','My room plan':'Room plan','In storage':'Stored','My board':'Board'})[c.nm]||c.nm}</span><span class="pn">${c.p}</span></button>`).join('')}</div>`+no;}
  if(pg.k==='walls')return hd('Walls <small class="mgFree">free</small>')+`<div class="mgSw">${WALLS.map(c=>`<button class="mgSwb${c===S.home.wall?' on':''}" data-a="wall:${c}"><span class="mgDot" style="background:${c}"></span><span class="nm">${MAG_WALLN[c]||''}</span></button>`).join('')}</div>${magFan(WALLS)}`+no;
  if(pg.k==='floor')return hd('Floor <small class="mgFree">free</small>')+`<div class="mgFl">${Object.entries(FLOORS).map(([k,f])=>`<button class="mgSwb${k===S.home.floor?' on':''}" data-a="floor:${k}"><span class="mgDot" style="background-image:url(${magFloorPic(k)});background-size:140px"></span><span class="nm">${({wood:'Light',dark:'Dark',pink:'Pink',mint:'Mint',check:'Check',carpet:'Carpet'})[k]||f}</span></button>`).join('')}</div>${magTip('floor',n,null,'foot')}`+no;
  const lane=laneOwnCol(),pick=HP.pick,show=pick||lane,now=houseColNow();
  const chg=(pick||lane)!==houseColNow()||(!pick&&!!houseCol()),cost=pick&&chg?PAINT_PRICE:0;   /* Paint only when the house would change */
  if(pg.k==='house')return hd('Outside')+`<div class="mgHouseBox"><svg class="mgHouse" viewBox="0 0 80 70" aria-hidden="true"><rect x="2" y="64" width="76" height="4" rx="2" fill="#3d2c5e" opacity=".18"/><rect x="54" y="8" width="8" height="16" fill="#c0396b" stroke="#3d2c5e" stroke-width="2.5"/><path d="M12 32h56v32H12z" fill="${show}" stroke="#3d2c5e" stroke-width="3" stroke-linejoin="round"/><path d="M12 32h56v6H12z" fill="#3d2c5e" opacity=".12"/><path d="M4 34L40 6l36 28z" fill="#ff8fb8" stroke="#3d2c5e" stroke-width="3" stroke-linejoin="round"/><path d="M14 30L40 10l26 20" fill="none" stroke="#fff" stroke-width="1.5" opacity=".5"/><rect x="33" y="44" width="14" height="20" rx="2" fill="#5fd4b0" stroke="#3d2c5e" stroke-width="2.5"/><circle cx="43.5" cy="55" r="1.4" fill="#3d2c5e"/><rect x="17" y="41" width="11" height="10" rx="1.5" fill="#bfe6ff" stroke="#3d2c5e" stroke-width="2.5"/><path d="M22.5 41v10M17 46h11" stroke="#3d2c5e" stroke-width="1.5"/><rect x="52" y="41" width="11" height="10" rx="1.5" fill="#bfe6ff" stroke="#3d2c5e" stroke-width="2.5"/><path d="M57.5 41v10M52 46h11" stroke="#3d2c5e" stroke-width="1.5"/><path d="M16 64q4-6 8 0M56 64q4-6 8 0" fill="#7fdcb5" stroke="#3d2c5e" stroke-width="2"/></svg></div>${magFan(magHouseCols().map(x=>x[0]))}`+no;
  if(pg.k==='outside')return hd('House colours')+`<div class="mgOut">${magHouseCols().map(([c,f])=>`<button class="mgSwb${show===c?' on':''}${now===c?' cur':''}" data-a="mhcol:${c===lane?'':c}"><span class="mgDot" style="background:${c}"></span><span class="nm">${f}</span></button>`).join('')}</div><div class="mgPaySlot">${chg?`<button class="btn mint mgPaint" data-a="mhpaint" ${S.coins<cost?'disabled':''}><i class="mgChip" style="background:${show}"></i>Paint${cost?' · '+magCoin(cost):''}</button>`:''}</div>`+no;
  const L=pg.L,k=L.length;
  if(pg.k==='buy'){const top=magTop(),own=magOwned();b=L.map(t=>{const F=FURN[t],poor=S.coins<F.p,o=own.get(t);return`<button class="mgCard${poor&&!o?' poor':''}" data-a="csel:${t}"><span class="mgPic">${magImg(t,o?o.c:shopCol(t))}${MAG_NEWEST.has(t)?`<span class="mgNew">NEW${o?' ✓':''}</span>`:o?'<span class="mgNew own">✓ Yours</span>':''}${t===top?'<span class="mgTop">TOP</span>':''}${S.home.dream===t&&!o?MAG_PEN:''}${pg.pins&&pg.sc&&pg.sc.findIndex(x=>x[0]===t)>=0?`<span class="mgPin">${pg.sc.findIndex(x=>x[0]===t)+1}</span>`:''}</span><span class="mgCap"><b class="mgNm">${magNm(t)}</b>${magCoin(F.p)}</span></button>`;}).join('');}
  else if(pg.k==='new')b=L.map(({it,i})=>{const p=niP(it),poor=S.coins<p;return`<button class="mgCard${poor?' poor':''}" data-a="mni:${i}"><span class="mgPic">${it.kind==='furn'?magImg(it.k,it.c):`<span class="em">${it.i}</span>`}<span class="mgNew">NEW</span>${pg.pins&&pg.sc&&it.kind==='furn'&&pg.sc.findIndex(x=>x[0]===it.k)>=0?`<span class="mgPin">${pg.sc.findIndex(x=>x[0]===it.k)+1}</span>`:''}</span><span class="mgCap"><b class="mgNm">${it.kind==='furn'?magNm(it.k):esc(it.n)}</b>${magCoin(p)}</span></button>`;}).join('');
  else if(pg.k==='mine')b=L.map(({it,i})=>`<div class="mgCard" data-a="mmi:${it.u}" role="button" aria-label="${esc(FURN[furnOf(it)].n)}"><span class="mgPic${sellLocked(it)?' gift':''}">${magImg(furnOf(it),it.sh?'':it.c)}</span><span class="mgCap"><b class="mgNm">${magNm(furnOf(it))}</b></span><button class="mgPlaceI" data-a="cplace:${i}" aria-label="Place"><svg viewBox="0 0 24 24"><path d="M3 20h18"/><path d="M7 10l4 4 7-8"/></svg></button></div>`).join('');
  const tip=cls=>magTip(pg.id,n,pg.sc&&pg.sc.length?pg.sc[pg.sc.length-1]:null,cls);
  if(k&&k<MAG_N&&pg.id!=='mine')b+=k===1?tip('one tall'):tip('one');   /* a gap gets the spread's photo and one designer's note, each one card in size */
  const first=pg.id==='mine'&&L[0]&&L[0].i===0;
  return hd(`<span>${pg.nm}${first?` · ${S.home.store.length} piece${S.home.store.length===1?'':'s'}`:''}</span>`)+`<div class="mgGrid${k===1&&pg.id!=='mine'?' n1':''}">${b}</div>`+no;}
const MAG_TIPS={seat:'Comfy seats make friends stay longer.',table:'Every table loves a little vase.',bed:'Soft colours, sweet dreams.',store:'A tidy shelf is a happy shelf.',kitchen:'The best kitchens smell of pancakes.',
  bath:'Fluffy towels make every bath better.',lamp:'Two lamps are cosier than one.',rug:'A rug makes a room feel warm.',plant:'One more plant is never too many.',play:'Every room needs one silly thing.',decor:'Small things make a room yours.',
  pet:'Pets pick the comfiest spot first.',garden:'A garden is a holiday at home.',new:'New things bring new smiles.',mine:'Every piece waits for its perfect spot.',floor:'Wood floors feel warm under socks.'};   /* one designer's line per section, never repeated */
const MAG_TIPPIC={bath:['towelrack',''],floor:['rug','#b79cff'],mine:['teddy',''],new:['candles','']};
function magTip(id,n,sc,cls){const q=MAG_TIPS[id]||MAG_TIPS.mine;let p=MAG_TIPPIC[id]||sc||['candles',''];
  if(id==='mine'){const have=new Set(S.home.store.map(furnOf));p=[['candles',''],['orchid',''],['snowglobe',''],['bigvase','']].find(x=>FURN[x[0]]&&!have.has(x[0]))||p;}   /* never a piece already on the page */
  const pic=id==='floor'?`<span class="mgTipPic mgBoards" style="background-image:url(${magFloorPic('wood')})"></span>`:FURN[p[0]]?magImg(p[0],p[1],'mgTipPic'):'';
  return`<div class="mgTip ${cls}" aria-hidden="true">${cls.includes('one')?'':pic}<q>${q}</q></div>`;}
const MAG_BLURB={seat:['Deep cushions and soft arms, made for long chats.','A friendly seat that fits any corner.'],table:['Smooth edges and sturdy legs for games, snacks and homework.','Room for a lamp, a book and a cup of cocoa.'],
  bed:['Plump pillows and a cosy frame for the sweetest dreams.','Soft, snug and ready for sleepovers.'],store:['Clever space for books, toys and treasures.','Keeps every little thing in its happy place.'],
  kitchen:['Bright, easy to clean and ready for pancakes.','Made to fit snugly next to its kitchen friends.'],bath:['Splash-proof and cheerful for bubbly evenings.','Soft on toes, bright on mornings.'],
  lamp:['A warm glow for cosy evenings.','Soft light that makes every corner shine.'],rug:['Soft underfoot and lovely to sit on.','Brings warmth and colour to any floor.'],plant:['Fresh green leaves in a sweet little pot.','A happy plant that loves a sunny spot.'],
  play:['Made for giggles and big imaginations.','Fun for every day of the week.'],decor:['A little detail that makes a room feel finished.','Small, charming and full of character.'],pet:['Snug and soft for furry friends.','A cosy corner your pet will love.'],
  garden:['Made for sunny days outside.','Brings the holiday feeling to your garden.']};
const MAG_MAT={seat:'Velvet',table:'Oak',bed:'Cotton',store:'Pine',kitchen:'Enamel',bath:'Ceramic',lamp:'Brass & linen',rug:'Wool',plant:'Clay',play:'Soft plush',decor:'Mixed',pet:'Fleece',garden:'Outdoor wood'};
const MAG_COLN=[['#ff9ec4','Rose'],['#ffd6e0','Blush'],['#7fdcb5','Mint'],['#5fd4b0','Jade'],['#7cc8ff','Sky'],['#9fd0ff','Sky'],['#bfe6ff','Ice'],['#ffd45c','Butter'],['#fff1b8','Lemon'],['#b79cff','Lilac'],['#d9c8ff','Lavender'],['#ff8a6b','Coral'],['#ffb3a7','Peach'],['#fff7e6','Cream'],['#ffffff','Snow'],['#c48552','Oak'],['#8a5a3b','Walnut'],['#3d2c5e','Plum'],['#6e6e6e','Stone'],['#2f2f3a','Charcoal'],['#a2e48a','Leaf']];
function magColName(c){if(!c||!/^#[0-9a-f]{6}$/i.test(c))return'';const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=rgb(c);let b=MAG_COLN[0],bd=1e9;for(const x of MAG_COLN){const B=rgb(x[0]),d=A.reduce((s,v,j)=>s+(v-B[j])**2,0);if(d<bd){bd=d;b=x;}}return b[1];}
const MAG_ADJ=['Soft','Sweet','Cosy','Cheerful','Charming','Comfy','Friendly','Pretty','Snug','Happy'];
function magBlurb(t,c){const sec=magSecOf(t),L=MAG_BLURB[sec]||MAG_BLURB.decor,h=hashStr('bl'+t),nm=magNm(t).toLowerCase();   /* a printed catalogue line, its own for every piece: the piece's name, a word and a line from its section */
  return`<p class="mgBlurb">${MAG_ADJ[h%MAG_ADJ.length]} ${nm}. ${L[(h>>4)%L.length]}</p>`;}
const magMat=(t,c)=>{const cn=magColName(c||(FURN[t].cols&&FURN[t].cols[0]));return`<span class="mgMat">${MAG_MAT[magSecOf(t)]||'Mixed'}${cn?' · '+cn:''}</span>`;};
/* 🎲 wildcard (round 14): a quiz corner. Three quick picks choose a piece for you (no luck in it: the same answers always give the same piece) */
/* ✉️ wildcard (round 15): readers' letters. Two townsfolk write in about a piece; the letters change with the game day (the clock, so friends read the same) */
const MAG_LET=['I put the {p} by my window and now my cat never leaves it!','My little brother calls the {p} his castle. I call it mine.','We bought the {p} and suddenly everyone wants to come over.','The {p} makes my room feel like a hug.','I painted my door to match the {p}. Worth it!','Every morning I say hello to the {p}. Is that strange?'];
function magLetter(h,n,hd){const day=clockNow().day,fr=FRIENDS.filter(f=>f&&f.name),L=BUY_FURN.filter(k=>FURN[k]);let out='';
  const per=innerHeight<=500?2:3;for(let i=0;i<per;i++){const k=h*3+i,f=fr[hashStr('lt'+day+k)%fr.length],t=L[hashStr('lp'+day+k)%L.length],q=MAG_LET[(hashStr('lq'+day)+k)%MAG_LET.length].replace('{p}',magNm(t).toLowerCase());
    out+=`<button class="mgMail" data-a="csel:${t}"><span class="mgStampP" aria-hidden="true">${magImg(t,shopCol(t),'mgStI')}</span><span class="mgMailX"><span class="mgMailT">Dear Cozy Home,</span><span class="mgMailP">${q}</span><span class="mgMailS">${esc(f.name)}</span></span></button>`;}
  return hd(h?'More letters':'Letters')+`<div class="mgMails">${out}</div>`;}
/* 📐 wildcard (round 16): a fold-out plan of your own room, drawn from where your pieces really stand (ground floor) */
function magPlan(list,hd){const W=HOMEW*2,D=HOMED*2,it=S.home.items.filter(o=>!(o.f|0)&&FURN[furnOf(o)]),k=100/W,col=o=>{const F=FURN[furnOf(o)];return(o.sh?null:o.c)||(F.cols&&F.cols[0])||'#d9c8ff';};
  const kinds=[];for(const o of it){const t=furnOf(o);if(!kinds.includes(t))kinds.push(t);}const num=t=>kinds.indexOf(t)+1;   /* one number per kind of piece, the same on the plan and in the list */
  if(list)return hd('Placed in my room')+`<div class="mgPlanL">${kinds.slice(0,12).map(t=>{const os=it.filter(o=>furnOf(o)===t);return`<button class="mgPlanI" data-a="csel:${t}"><span class="pn">${num(t)}</span><span class="sw" style="background:${col(os[0])}"></span><b>${magNm(t)}</b>${os.length>1?`<span>×${os.length}</span>`:''}</button>`;}).join('')}</div><div class="mgPlanN">${it.length} pieces · ${W} × ${D} m</div>`;
  const r=it.map(o=>{const t=furnOf(o),F=FURN[t],R=fpRect(t,o.x,o.z,o.r),w0=(R.x2-R.x1)*k,h0=(R.z2-R.z1)*k,w=Math.max(w0,9),h=Math.max(h0,9),x=(R.x1+W/2)*k-(w-w0)/2,y=(R.z1+D/2)*k-(h-h0)/2,round=/^(rug|rughearts|roundtable|pouf|beanbag|lamp|floorlamp|palm|monstera|orchid|bamboo|herbs|plant)$/.test(t)||t.startsWith('round');
    const sh=round?`<ellipse cx="${(x+w/2).toFixed(1)}" cy="${(y+h/2).toFixed(1)}" rx="${(w/2).toFixed(1)}" ry="${(h/2).toFixed(1)}"`:`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx=".8"`;
    const cx=x+w/2,cy=y+h/2,gl=/lamp/.test(t)?`<path d="M${cx-2} ${cy+.5}h4l-1-3h-2z" fill="#fff8d6" stroke="#3d2c5e" stroke-width=".4"/>`:/palm|monstera|orchid|bamboo|herbs|plant/.test(t)?`<path d="M${cx} ${cy+2}c-3-1-3-4 0-5c3 1 3 4 0 5z" fill="#5fd4b0" stroke="#3d2c5e" stroke-width=".4"/>`:'';
    return`${sh} fill="${col(o)}" stroke="#3d2c5e" stroke-width=".5" opacity="${F.flat?.7:1}"/>${gl}<circle cx="${(x+w/2).toFixed(1)}" cy="${(y+h/2).toFixed(1)}" r="2.6" fill="#fff" stroke="#3d2c5e" stroke-width=".4"/><text x="${(x+w/2).toFixed(1)}" y="${(y+h/2+1.3).toFixed(1)}" text-anchor="middle" font-size="3.6" font-weight="900" fill="#3d2c5e" font-family="Baloo 2,sans-serif">${num(t)}</text>`;}).join('');
  const H=D*k;return hd('My room plan')+`<div class="mgPlan"><svg viewBox="-3 -3 106 ${(H+14).toFixed(1)}" aria-hidden="true"><rect x="0" y="0" width="100" height="${H.toFixed(1)}" fill="${S.home.wall}" stroke="#3d2c5e" stroke-width="2"/><rect x="${(W/2-.6)*k}" y="${(H-1).toFixed(1)}" width="${1.2*k}" height="3" fill="#5fd4b0"/>${r}<path d="M2 ${(H+7).toFixed(1)}h${k.toFixed(1)}M2 ${(H+5).toFixed(1)}v4M${(2+k).toFixed(1)} ${(H+5).toFixed(1)}v4" stroke="#3d2c5e" stroke-width="1.4"/><text x="${(k+4).toFixed(1)}" y="${(H+9).toFixed(1)}" font-size="5" font-weight="900" fill="#3d2c5e" font-family="Baloo 2,sans-serif">1 m</text></svg></div>`;}
/* 📌 wildcard (round 17): a pin board on the back page: your dream pick, today's TOP piece and your quiz piece as pinned photos */
/* 🔍 wildcard (round 20): spot the difference. The same room twice; three things changed on the right. Tap them to circle them */
const MAG_SD=[['win','The window'],['col','The sofa colour'],['ted','The teddy']];
function magSpot(h,hd){const F=CAT.sd||(CAT.sd=[]),scene=(alt)=>`<span class="mgRoom r-seat mgSdR">${alt?'':'<i class="win"></i>'}<span class="mgOb" style="top:42%;height:44%;left:38%">${magImg('sofa',alt?'#7fdcb5':'#ff9ec4','mgObI')}</span><span class="mgOb" style="top:40%;height:44%;left:76%">${magImg('floorlamp','','mgObI')}</span>${alt?`<span class="mgOb" style="top:66%;height:20%;left:14%">${magImg('teddy','','mgObI')}</span>`:''}</span>`;
  if(!h)return hd('Spot the difference')+`<div class="mgSd">${scene(0)}</div><div class="mgSdN">Found ${F.length} of 3</div>`;
  const spot=(k,x,y,w,hh)=>`<button class="mgSdS${F.includes(k)?' on':''}" style="left:${x}%;top:${y}%;width:${w}%;height:${hh}%" data-a="msd:${k}" aria-label="Difference"></button>`;
  return hd(F.length===3?'All found!':'Three things changed')+`<div class="mgSd">${scene(1)}${spot('win',34,6,32,36)}${spot('col',23,44,42,40)}${spot('ted',1,62,21,28)}</div><div class="mgSdN">${F.length===3?MAG_SD.map(x=>x[1]).join(' · '):''}</div>`;}
ACT.msd=k=>{CAT.sd=CAT.sd||[];if(!CAT.sd.includes(k)){CAT.sd.push(k);SFX.pop();if(CAT.sd.length===3)SFX.yay();}renderCatalog();};
function magPins(){const q=CAT.qz&&CAT.qz.filter(x=>x!=null).length===3&&CAT.qgo?MAG_QZT[CAT.qz.join('')]:null;return[[S.home.dream,'My dream',S.home.dreamC],[magTop(),'Top today',shopCol(magTop())],[q,'My quiz piece']].filter(x=>x[0]&&FURN[x[0]]);}
function magBoard(hd){const L=magPins();
  return hd('My board')+`<div class="mgBoard">${L.map(([t,l,c],i)=>`<button class="mgPin${i}" data-a="csel:${t}"><i class="tack"></i><span class="ph">${magImg(t,c||(FURN[t].cols?FURN[t].cols[0]:''))}</span><span class="lb"><b>${magNm(t)}</b><br>${l}</span></button>`).join('')}</div>`;}
function magPinned(hd){const m=magPages(),L=magPins();   /* the pins as a list, with the page each piece is on */
  return hd('Pinned this week')+`<div class="mgPinL">${L.map(([t,l,c])=>{const i=m.P.findIndex(p=>p.k==='buy'&&p.L.includes(t));return`<button class="mgPinI" data-a="csel:${t}"><span class="ph">${magImg(t,c||(FURN[t].cols?FURN[t].cols[0]:''))}</span><span class="tx"><small>${l}</small><b>${magNm(t)}</b>${magCoin(FURN[t].p)}</span><span class="pg">${i>=0?'p. '+i:''}</span></button>`;}).join('')}</div>`;}
const MAG_QZ=[['Cosy','Bright'],['Big','Small'],['Read','Play']],MAG_QZT={'000':'sofa','001':'beanbag','010':'armchair','011':'teddy','100':'floorlamp','101':'discofloor','110':'tablelamp','111':'toytrain'};   /* every answer has its own piece */
const MAG_QZV=[['Cosy','Bright'],['big','small'],['loves a story','loves to play']];
function magQuiz(res,n,hd){const A=CAT.qz||(CAT.qz=[]),done=A.filter(x=>x!=null).length===3;
  if(!res)return hd('Which piece are you?')+`<div class="mgQz">${MAG_QZ.map((q,i)=>`<div class="mgQr">${q.map((w,j)=>`<button class="mgQb${A[i]===j?' on':''}" data-a="mqz:${i}:${j}">${w}</button>`).join('<span class="or">or</span>')}</div>`).join('')}<button class="btn mint mgFind" data-a="mqgo" ${done?'':'disabled'}>Find out!</button></div>`;
  if(!done||!CAT.qgo)return hd('You are…')+`<div class="mgQq"><svg viewBox="0 0 80 56" aria-hidden="true"><rect x="2" y="2" width="76" height="52" rx="4" fill="#fff" stroke="#3d2c5e" stroke-width="3"/><path d="M2 6l38 26 38-26" fill="none" stroke="#3d2c5e" stroke-width="3"/><text x="40" y="47" text-anchor="middle" font-size="16" font-weight="900" fill="#ff5d97" font-family="Baloo 2,sans-serif">?</text></svg></div>`;
  let t=MAG_QZT[A.join('')];if(!FURN[t]||!BUY_FURN.includes(t))t=BUY_FURN.find(k=>FURN[k]);
  return hd('Your piece is…')+`<div class="mgQres"><div class="mgVerd">${MAG_QZV[0][A[0]]}, ${MAG_QZV[1][A[1]]} and ${MAG_QZV[2][A[2]]}: the ${magNm(t)}!</div><div class="mgCard mgQc"><button class="mgPic" data-a="csel:${t}">${magImg(t,FURN[t].cols?FURN[t].cols[0]:'')}</button>${magHeart(t,magOwned().has(t))}<span class="mgCap"><b class="mgNm">${magNm(t)}</b></span></div></div>`;}
ACT.mqgo=()=>{CAT.qgo=1;SFX.yay();renderCatalog();};
ACT.mqz=a=>{const [i,j]=a.split(':').map(Number);CAT.qz=CAT.qz||[];CAT.qz[i]=j;CAT.qgo=0;SFX.pop();renderCatalog();};
function magFan(cols){const n=cols.length,st=n>1?84/(n-1):0;let g='';for(let i=0;i<n;i++)g+=`<g transform="rotate(${(-42+i*st).toFixed(1)} 60 92)"><rect x="52" y="10" width="16" height="80" rx="3" fill="#fff" stroke="#3d2c5e" stroke-width="1.6"/><rect x="54" y="13" width="12" height="44" rx="2" fill="${cols[i]}"/></g>`;   /* a fan deck of paint chips */
  return`<svg class="mgFan" viewBox="0 0 120 96" aria-hidden="true">${g}<circle cx="60" cy="88" r="3.5" fill="#3d2c5e"/></svg>`;}
function magGoes(t){const sec=magSecOf(t),L=BUY_FURN.filter(k=>FURN[k]&&magSecOf(k)!==sec),h=hashStr('goes'+t),ks=[0,1,2].map(i=>L[(h+i*37)%L.length]).filter((k,i,a)=>k&&a.indexOf(k)===i);   /* up to three pieces from other sections, the same every time */
  return`<div class="mgGoes3"><span class="lb">Goes with</span><div class="row">${ks.map(k=>`<button class="mgGoesI" data-a="csel:${k}">${magImg(k,shopCol(k),'mgGoesPic mgTh')}<b>${magNm(k)}</b></button>`).join('')}</div></div>`;}
const magSecOf=t=>{const c=shopCats().find(c=>c[3].includes(t));return c?c[0]:'mine';};
function magOwned(){const o=new Map(),col=it=>{const F=FURN[furnOf(it)];return it.sh?null:it.c||(F&&F.cols&&F.cols[0])||null;};S.home.store.forEach((it,i)=>{const t=furnOf(it);if(!o.has(t))o.set(t,{c:col(it),i});});for(const it of S.home.items){const t=furnOf(it);if(!o.has(t))o.set(t,{c:col(it),i:-1});}return o;}   /* pieces you have: their colour, and one waiting in My stuff (i) */
function magOwnC(t,c){const F=FURN[t];if(!F||!F.cols||!c)return null;const col=it=>it.sh?null:it.c||F.cols[0],i=S.home.store.findIndex(it=>furnOf(it)===t&&col(it)===c);if(i>=0)return{c,i};return S.home.items.some(it=>furnOf(it)===t&&col(it)===c)?{c,i:-1}:null;}   /* (hunt r59 C01) a piece of this colour you already have: its dot shows that piece instead of recolouring another one */
/* the feature spread: the big picture on the left page; on the right the name, the price, the colours with their label, the big action, then Sell / Back */
const magHeart=(t,own)=>t&&!own?`<button class="mgHeart pic${S.home.dream===t?' on':''}" data-a="mdream:${t}" aria-label="Dream pick"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg></button>`:'';
function magFeature(o){const pn=2*CAT.pg,fp=o.t?magSize(o.t,o.c):'',dr=o.t&&!o.ownAny&&S.home.dream===o.t;   /* the insert: the same rows in the same places on every detail page */
  return`<div class="mgDet"><div class="mgPg L"><div class="mgDetPic">${o.pic}${dr?MAG_NOTE:''}${magHeart(o.t,o.ownAny)}</div>${fp.replace('mgSize','mgSize lo')}<div class="mgNo">${pn}</div></div><div class="mgPg R">
    <div class="sl sHead"><button class="mgBackC" data-a="cback" aria-label="Back">‹</button><div class="mgHT"><div class="mgKick">${o.kick||''}</div><div class="mgHd"><span class="tt">${o.title}</span></div></div></div>
    <div class="sl sYours">${o.own?'<span class="mgYours">✓ Yours</span>':o.price?`<span class="mgPr mgPrBig">🪙 ${o.price}</span>`:''}${o.t?magMat(o.t,o.c):''}</div><div class="sl sBlurb">${o.t?magBlurb(o.t,o.c):''}</div>
    <div class="sBtns3"><div class="b1">${o.main||''}</div>${o.more||''}</div>
    <div class="sl sCols${o.cols?'':' none'}"><div class="mgSub">Colour · ${o.colP?magCoin(o.colP):'free'}</div><div class="mgCols">${o.cols||''}</div></div>
    <div class="sl sGoes">${o.t?magGoes(o.t):''}</div>${fp.replace('mgSize','mgSize hi')}<div class="mgNo">${pn+1}</div></div></div>`;}
const MAG_PXM=22;
function magSize(t,c0){const F=FURN[t];if(!F||!F.w||!F.d)return'';const k=MAG_PXM,w=F.w*k,d=F.d*k,x=(100-w)/2,y=(60-d)/2,g=k/4,cb=c0||(F.cols&&F.cols[0])||'#d9c8ff',c=/^#(f[a-f0-9]){3}$/i.test(cb)?'#e6dbf0':cb;   /* a near-white piece is drawn light lilac so its footprint shows */   /* a floor plan: the piece from above at one scale (MAG_PXM units a metre, 25 cm grid) in one fixed box; the biggest piece (2.6 x 2.4 m) fits */
  let L='';for(let i=50%g;i<100;i+=g)L+=`M${i.toFixed(1)} 0V60`;for(let j=30%g;j<60;j+=g)L+=`M0 ${j.toFixed(1)}H100`;
  return`<div class="mgSize"><svg viewBox="0 0 100 60" aria-hidden="true"><rect class="bg" width="100" height="60" rx="4"/><path d="M4 55h${k.toFixed(1)}M4 52.5v5M${(4+k).toFixed(1)} 52.5v5" stroke="#3d2c5e" stroke-width="2"/><text x="${(8+k).toFixed(1)}" y="57.5" font-size="7.5" font-weight="900" fill="#3d2c5e" font-family="Baloo 2,sans-serif">1 m</text><path class="gr" d="${L}" stroke-width=".6"/><rect class="fp" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${d.toFixed(1)}" rx="${Math.min(w,d)*.12}" fill="${c}" stroke="#3d2c5e" stroke-width="1.6"/><rect x="${(x+w*.08).toFixed(1)}" y="${(y+d*.1).toFixed(1)}" width="${(w*.84).toFixed(1)}" height="${(d*.22).toFixed(1)}" rx="1.5" fill="#3d2c5e" opacity=".15"/></svg><span>${F.w.toFixed(1)} × ${F.d.toFixed(1)} m</span></div>`;}
function magDetail(){
  if(CAT.mu){const i=S.home.store.findIndex(x=>x.u===CAT.mu),it=S.home.store[i];if(!it){CAT.mu=null;return'';}const F=FURN[furnOf(it)],sp=sellPrice(it),arm=SELL.u===it.u&&performance.now()-SELL.t<3000;
    return magFeature({pic:magImg(furnOf(it),it.sh?'':it.c,'mgTh'),title:F.n,t:furnOf(it),c:it.sh?null:it.c,kick:'In storage',ownAny:true,cols:canRecol(it)?F.cols.map(c=>`<button class="mgDot sm${c===(it.c||F.cols[0])?' on':''}" style="background:${c}" data-a="mrecol:${c}" aria-label="Colour" ${c===(it.c||F.cols[0])||S.coins<RECOL_P?'disabled':''}></button>`).join(''):'',colP:RECOL_P,
      main:`<button class="btn mint mgMain" data-a="cplace:${i}">Place</button>`,more:sp?`<button class="btn ${arm?'coral':'white'} mgSell${arm?' arm':''}" data-a="csell:${i}">${arm?'Sure?':'Sell'} · ${magCoin(sp)}</button>${arm?'<button class="mgSellX" data-a="msellx" aria-label="Cancel">✕</button>':'<span></span>'}`:''});}
  if(CAT.ni!=null){const it=newIn('home')[CAT.ni];if(!it){CAT.ni=null;return'';}const p=niP(it);
    return magFeature({pic:it.kind==='furn'?magImg(it.k,it.c,'mgTh'):`<span class="em">${it.i}</span>`,title:esc(it.n),t:it.kind==='furn'?it.k:null,c:it.c,price:p,kick:'New in',ownAny:it.kind==='furn'&&magOwned().has(it.k),main:`<button class="btn mint mgMain" data-a="nbuy:home:${CAT.ni}" ${S.coins<p?'disabled':''}>Buy · ${magCoin(p)}</button>`});}
  if(!CAT.sel)return'';const F=FURN[CAT.sel],o0=magOwned().get(CAT.sel),o=o0&&(!F.cols||o0.c===CAT.col)?o0:magOwnC(CAT.sel,CAT.col),poor=S.coins<F.p,rc=o&&o.i>=0&&canRecol(S.home.store[o.i]);   /* "Yours" only while your own colour is picked; your waiting piece can be recoloured here */
  const dots=F.cols?F.cols.map(c=>rc&&!(c!==CAT.col&&magOwnC(CAT.sel,c))?`<button class="mgDot sm${c===CAT.col?' on':''}" style="background:${c}" data-a="mrecolu:${S.home.store[o.i].u}:${c}" aria-label="Colour" ${c===CAT.col||S.coins<RECOL_P?'disabled':''}></button>`:`<button class="mgDot sm${c===CAT.col?' on':''}" style="background:${c}" data-a="ccol:${c}" aria-label="Colour"></button>`).join(''):'';
  return magFeature({pic:magImg(CAT.sel,CAT.col,'mgTh'),title:F.n,t:CAT.sel,c:CAT.col,price:o?0:F.p,own:!!o,ownAny:!!o0,kick:(shopCats().find(c=>c[3].includes(CAT.sel))||[,,'Shop'])[2],cols:dots,colP:rc?RECOL_P:0,
    main:o?(o.i>=0?`<button class="btn mint mgMain" data-a="cplace:${o.i}">Place</button>`:''):`<button class="btn mint mgMain" data-a="cbuy" ${poor?'disabled':''}>Buy · ${magCoin(F.p)}</button>`,
    more:o?`<button class="btn white" data-a="cbuy" ${poor?'disabled':''}><span class="lg">Buy another</span><span class="sh">Buy</span> · ${magCoin(F.p)}</button>`+(o.i>=0&&sellPrice(S.home.store[o.i])?(it=>{const arm=SELL.u===it.u&&performance.now()-SELL.t<3000;return`<button class="btn ${arm?'coral':'white'} mgSell${arm?' arm':''}" data-a="csell:${o.i}">${arm?'Sure?':'Sell'} · ${magCoin(sellPrice(it))}</button>`;})(S.home.store[o.i]):''):''});}
function openCatalog(tab){if(tab==='mine'||tab==='room'){const m=magPages();const c=m.sec.find(x=>x.id===tab);if(c)CAT.pg=c.p>>1;}else if(CAT.pg==null)CAT.pg=0;
  CAT.tab='buy';CAT.sel=null;CAT.mu=null;CAT.ni=null;CAT.qz=[];CAT.qgo=0;HP.pick=houseCol();renderCatalog();}
function renderCatalog(){const m=magPages(),ns=m.P.length>>1;CAT.pg=clamp(CAT.pg|0,0,ns-1);
  const pages=m.P.map((pg,i)=>`<section class="mgPg ${i%2?'R':'L'} mg-${pg.k}${i>=m.P.length-2?' last':''}" data-p="${i}"${i>>1===CAT.pg?'':' hidden'}>${magPage(pg,i,m.sec)}</section>`).join('');
  openPanel(`<div class="mag${CAT.sel||CAT.mu||CAT.ni!=null?' det':''}" id="mag"><div class="mgCoins">🪙 <b>${S.coins}</b></div><button class="btn x mgX" data-a="close" aria-label="Close">✕</button>
    <button class="mgTab" data-a="mgo:1">Contents</button>${(()=>{const m=magPages();return[['seat','Seats','#ff8fb8'],['store','Storage','#7fdcb5'],['play','Fun','#ffd45c']].map(([id,l,c],i)=>{const x=m.sec.find(q=>q.id===id);return x?`<button class="mgBm b${i}" style="--bc:${c}" data-a="mgo:${x.p>>1}">${l}</button>`:'';}).join('');})()}<button class="mgArr l" data-a="mgo:${CAT.pg-1}" aria-label="Page back" ${CAT.pg?'':'disabled'}>‹</button><button class="mgArr r" data-a="mgo:${CAT.pg+1}" aria-label="Next page" ${CAT.pg<ns-1?'':'disabled'}>›</button><button class="mgCurl" data-a="mgo:${CAT.pg+1}" aria-label="Next page" ${CAT.pg&&CAT.pg<ns-1?'':'hidden'}></button>
    <div class="mgSp">${pages}${magDetail()}</div></div>`,{cls:'magCard'});
  magShow();magBind();}
/* the magazine's own pictures: a 3/4 view, a strong key light from the side and a soft fill, so light pieces show their shape; some pieces get their own camera */
const MAG_TH=new Map(),MAG_CAMS={neon:[0,.15,1],neonsign:[0,.15,1],poster:[0,.1,1],eggchair:[.7,.25,1],slide:[1,.55,.5],chalkboard:[.2,.15,1],wallclock:[0,.1,1],cuckoo:[.2,.1,1],bunting:[0,.15,1]};
function magThumb(t,c){const k=t+'|'+(c||'');if(MAG_TH.has(k))return MAG_TH.get(k);let url='',g;const clones=[];   /* (hunt r59 A01: the picture's pieces are freed after the shot, like thumb()) */
  try{const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight('#ffffff','#8f7cae',.5));const d=new THREE.DirectionalLight('#fff3e0',.5);d.position.set(4,5,2.5);sc.add(d);
    g=buildFurn(t,c||undefined);sc.add(g);g.traverse(o=>{const m=o.material;if(m&&!Array.isArray(m)&&m.emissive&&m.emissive.getHex()&&m.emissiveIntensity>.3){o.material=m.clone();clones.push(o.material);o.material.emissiveIntensity=m.emissiveIntensity*.35;}});const b=new THREE.Box3().setFromObject(g),ct=b.getCenter(new THREE.Vector3()),r=b.getSize(new THREE.Vector3()).length()/2,v=MAG_CAMS[t]||[.85,.5,1];
    const cam=new THREE.PerspectiveCamera(30,1,.05,60);cam.position.copy(ct).addScaledVector(new THREE.Vector3(...v).normalize(),r/Math.sin(15*Math.PI/180)*1.0);cam.lookAt(ct);url=offShot(sc,cam,200,200);}catch(e){console.warn(e);url=thumb(t,c);}finally{if(g)mpFreeAv(g);for(const m of clones)m.dispose();}
  MAG_TH.set(k,url);return url;}
function magShow(){for(const im of document.querySelectorAll('#mag .mgPg:not([hidden]) img[data-t]:not([src]), #mag .mgDet img[data-t]:not([src])')){const u=magThumb(im.dataset.t,im.dataset.c||undefined);
    if(u)im.src=u;else{const F=FURN[im.dataset.t];im.outerHTML=`<span class="em">${F?F.i:''}</span>`;}}}
function magGo(n,dir){const mg=$('mag');if(!mg)return;const ps=[...mg.querySelectorAll('.mgSp>.mgPg')],ns=ps.length>>1;n=clamp(n|0,0,ns-1);const det=CAT.sel||CAT.mu||CAT.ni!=null;if(n===CAT.pg&&!det)return;
  if(det){CAT.sel=null;CAT.mu=null;CAT.ni=null;CAT.pg=n;renderCatalog();return;}
  const fw=dir!=null?dir>0:n>CAT.pg;CAT.pg=n;SFX.swish();ps.forEach((p,i)=>{p.hidden=i>>1!==n;p.classList.remove('turn');});
  const t=ps[fw?2*n:2*n+1];if(t){void t.offsetWidth;t.classList.add('turn');setTimeout(()=>t.classList.remove('turn'),360);}
  const a=mg.querySelector('.mgArr.l'),b=mg.querySelector('.mgArr.r');a.dataset.a='mgo:'+(n-1);a.disabled=!n;b.dataset.a='mgo:'+(n+1);b.disabled=n>=ns-1;const cu=mg.querySelector('.mgCurl');cu.dataset.a='mgo:'+(n+1);cu.hidden=!n||n>=ns-1;magShow();}
function magBind(){const mg=$('mag');if(!mg)return;
  mg.addEventListener('click',e=>{if(SELL.u&&!e.target.closest('.mgSell,.mgSellX')){SELL.u=null;setTimeout(()=>{if(UI.open&&$('mag'))renderCatalog();},0);}});   /* "Sure?" goes back to Sell on a tap anywhere else */
  let sx=null,sy=0;mg.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;});   /* a swipe turns the page */
  mg.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)magGo(CAT.pg+(dx<0?1:-1));});}
addEventListener('keydown',e=>{if(!UI.open||!$('mag')||e.target&&e.target.tagName==='INPUT')return;if(e.key==='ArrowRight')magGo(CAT.pg+1);else if(e.key==='ArrowLeft')magGo(CAT.pg-1);else return;e.preventDefault();},true);
ACT.mgo=n=>magGo(+n);
ACT.msellx=()=>{SELL.u=null;renderCatalog();};
ACT.mdream=t=>{if(!FURN[t])return;if(S.home.dream===t){delete S.home.dream;delete S.home.dreamC;}else{S.home.dream=t;if(CAT.sel===t&&CAT.col)S.home.dreamC=CAT.col;else delete S.home.dreamC;}SFX.pop();change();renderCatalog();};
ACT.mni=i=>{{const j=magPages().P.findIndex(p=>p.k==='new');if(j>=0)CAT.pg=j>>1;}CAT.ni=+i;CAT.sel=null;CAT.mu=null;renderCatalog();};
ACT.mmi=u=>{{const i=magPages().P.findIndex(p=>p.k==='mine'&&p.L.some(x=>x.it.u===u));if(i>=0)CAT.pg=i>>1;}CAT.mu=u;CAT.sel=null;CAT.ni=null;renderCatalog();};
ACT.mrecolu=a=>{const [u,c]=[a.slice(0,a.indexOf(':')),a.slice(a.indexOf(':')+1)],it=S.home.store.find(x=>x.u===u);if(!it||!canRecol(it)||c===it.c||S.coins<RECOL_P){SFX.no();return;}S.coins-=RECOL_P;SFX.coin();it.c=c;CAT.col=c;change();renderCatalog();};
ACT.mrecol=c=>{const it=S.home.store.find(x=>x.u===CAT.mu);if(!it||!canRecol(it)||c===it.c||S.coins<RECOL_P){SFX.no();return;}S.coins-=RECOL_P;SFX.coin();it.c=c;change();renderCatalog();};
ACT.mhcol=c=>{HP.pick=c||null;SFX.pop();renderCatalog();};
ACT.mhpaint=()=>{const c=HP.pick;hpPay();if(!UI.open&&houseCol()===c){openCatalog('room');magGo(CAT.pg+1);}};   /* back on the Outside spread */
/* ===== end UI magazine */
ACT.recol=c=>{const it=RECOL.it;if(!it||c===it.c||S.coins<RECOL_P){SFX.no();return;}S.coins-=RECOL_P;SFX.coin();it.c=c;
  if(RECOL.from==='room'){const X=DX();if(X===HOMEX&&X.map().get(it.u)){X.rm(it.u);X.add(it);if(FURN[it.t].use==='lamp'){const r=X.map().get(it.u);if(r)setLamp(r);}selMark(it);}}
  change();if(RECOL.from==='mine'){openCatalog('mine');}else{closePanel();renderBar();}};
ACT.crecol=i=>{const it=S.home.store[+i];if(it)recolOpen(it,'mine');};
ACT.csell=i=>{const it=S.home.store[+i];if(it)sellTap(it,'mine');};
ACT.ctab=t=>openCatalog(t);
ACT.csel=k=>{CAT.sel=k;{const i=magPages().P.findIndex(p=>p.k==='buy'&&p.L.includes(k));if(i>=0)CAT.pg=i>>1;}const o=magOwned().get(k);CAT.col=FURN[k].cols?(o&&o.c&&FURN[k].cols.includes(o.c)?o.c:BUY_FURN.includes(k)?shopCol(k):FURN[k].cols[0]):null;renderCatalog();};   /* 📖 a piece you have opens in your colour */
ACT.ccol=c=>{CAT.col=c;renderCatalog();};
ACT.cback=()=>{CAT.sel=null;CAT.mu=null;CAT.ni=null;renderCatalog();};
ACT.cbuy=()=>{const F=FURN[CAT.sel];if(S.coins<F.p)return;S.coins-=F.p;SFX.coin();const it=shopItem(CAT.sel,CAT.col);CAT.sel=null;
  if(!DECO.on&&CUR.id==='home')decoStart();   /* 📖 at home a piece bought from the magazine goes straight into your hands */
  if(!(CUR.id==='home'&&DECO.on&&DX()===HOMEX)){S.home.store.push(it);change();renderCatalog();toast('Bought!',2.4);return;}
  closePanel();startPlacing(it);change();};
ACT.cplace=i=>{if(!DECO.on&&CUR.id==='home')decoStart();if(!(CUR.id==='home'&&DECO.on&&DX()===HOMEX)){SFX.no();toast('🏠 Go home to place it! Tap 🛋️ in your house.',3.2);return;}const it=S.home.store.splice(+i,1)[0];if(!it)return;closePanel();startPlacing(it);change();};
ACT.bighouse=()=>{const n=homeFloors();if(n>=6||sk('decor').lv<10*n||S.coins<BIG_PRICE)return;S.coins-=BIG_PRICE;let mv=0;if(n===1){S.bighouse=true;S.home.shrunk=1;S.home.shrinkTold=1;   /* a new big house is already the current size: the old-save shrink never runs on it (hunt 11 C02) */
    const keep=[];for(const it of S.home.items){const F=FURN[furnOf(it)],R=F&&fpRect(it.t,it.x,it.z,it.r);if(R&&!F.flat&&!F.hang&&!(it.f|0)&&R.x1<-HOMEW+3&&R.z1<1.4&&R.z2>-1.4){it.mv=1;S.home.store.push(it);mv++;}else keep.push(it);}S.home.items=keep;}   /* only a piece standing on the new stairs' landing waits in 📦 My stuff; everything else stays put (hunt 11 C01 again: the old test also took the doorways' rule, so a lamp by the garden door moved and kit N12 failed) */
  else S.home.xf=(S.home.xf|0)+1;closePanel();
  applyHouse();rebuildHome();SFX.coin();SFX.yay();change();toast(n===1?'🎉 You got the big house! Go inside: the stairs are in the west wall! 🪜'+(mv?' '+mv+' thing'+(mv>1?'s wait':' waits')+' in 📦 My stuff to clear the stairs.':''):'🎉 Floor '+(n+1)+' is yours! The stairs go on up 🪜',4.5);
  laneRefresh(true);const [hx,hz]=yardPt(-17,-10.5);for(let i=0;i<8;i++)setTimeout(()=>floatText(pick(['🎉','⭐','✨','🏡']),hx+rand(-3,3),4.5+rand(0,3),hz+rand(-1,1),{h:.8}),i*150);};
ACT.wall=c=>{S.home.wall=c;WALL_M.color.set(c);SFX.pop();change();renderCatalog();magPeek();};
ACT.floor=k=>{S.home.floor=k;setFloor(k);SFX.pop();change();renderCatalog();magPeek();};
function magPeek(){const p=$('panel');if(!$('mgBackBook')){const b=document.createElement('button');b.id='mgBackBook';b.setAttribute('aria-label','Back to the magazine');b.innerHTML=`<svg viewBox="0 0 24 24">${MGB_IC.mag}</svg>`;b.onclick=()=>{clearTimeout(magPeek.t);magPeek.end();};$('mag').appendChild(b);}if(!$('mag')||CUR.id!=='home')return;if(magPeek.pi==null){magPeek.pi=P.pitch;P.pitch=-.22;}p.classList.add('mgPeek');clearTimeout(magPeek.t);magPeek.end=()=>{p.classList.remove('mgPeek');if(magPeek.pi!=null){P.pitch=magPeek.pi;magPeek.pi=null;}};magPeek.t=setTimeout(magPeek.end,1600);}   /* (a small tilt so the wall and the floor both show; put back after) */   /* 📖 the book slides down for a moment so you see the room change */

/* the phone */
const PH={app:null,tab:'daily'};
const PLACES=[
  {id:'home',n:'My House',nt:1,i:'🏠',x:-17,z:-15,w:9,d:7,c:'#d9c8ff',door:[-17,-10.4]},{id:'garden',n:'My Garden',nt:1,i:'🌱',x:-16.75,z:-21.5,w:12,d:6,c:'#a2e48a',door:[-9.8,-20.3],flat:1},
  {id:'market',n:'Market',i:'🍎',x:18,z:-15,w:12,d:8,c:'#fff1b8',door:[18,-10.1]},{id:'cafe',n:'Café',i:'☕',x:32,z:-14,w:7,d:6,c:'#ffd6e0',door:[32,-10.1]},
  {id:'pets',n:'Pet Shop',i:'🐾',x:18,z:15,w:11,d:8,c:'#c9f2e3',door:[18,10.1]},{id:'flowers',n:'Flower Shop',i:'🌷',x:31.5,z:14,w:7,d:6,c:'#e6dbff',door:[31.5,10.1]},
  {id:'park',n:'Cozy Park',nt:1,i:'🌳',x:-24.4,z:24.5,w:32,d:32,c:'#78cc6c',door:[-22,7.6],flat:1},{id:'fountain',n:'Fountain',i:'⛲',x:-22,z:22,r:4.8,c:'#cfe9ff',door:[-22,16.6],flat:1},
  {id:'school',n:'Cozy Town School',nt:1,i:'🏫',x:-25,z:-64.5,w:28,d:11,c:'#ffe7a3',door:[-25,-58.2]},{id:'toys',n:'Toy Store',i:'🧸',x:64,z:-31,w:9,d:12,c:'#ffd6e0',door:[58.7,-31]},
  {id:'bakery',n:'Bakery',i:'🥐',x:63,z:-14,w:7,d:8,c:'#fff1b8',door:[58.7,-14]},{id:'library',n:'Library',i:'📚',x:65,z:20,w:10,d:14,c:'#c7e6ff',door:[59.2,20]},
  {id:'icecream',n:'Ice Cream Shop',i:'🍦',x:62,z:36,w:6,d:7,c:'#e6dbff',door:[58.4,36]},{id:'fire',n:'Fire Station',i:'🚒',x:-65,z:-25,w:10,d:14,c:'#ff8f8f',door:[-59.2,-25]},
  {id:'clothes',n:'Clothes Shop',i:'👗',x:-63.5,z:-12.5,w:7,d:8,c:'#ffe3ef',door:[-59.2,-12.5]},{id:'salon',n:'Hair Salon',i:'✂️',x:-63.5,z:40.5,w:7,d:8,c:'#ffe6f5',door:[-59.2,40.5]},{id:'field',n:'Football Field',i:'⚽',x:-25,z:68.5,w:28,d:18,c:'#6fc45f',door:[-25,59.8],flat:1},
  {id:'lake',n:'Lake',i:'🦆',x:69,z:69,r:7.6,c:'#7fd8ff',door:[61.2,61.2],flat:1},{id:'pond',n:'Duck Pond',i:'🦆',x:36.2,z:-36.2,r:2.1,c:'#7fd8ff',door:[33.6,-38.8],flat:1},
  {id:'pizza',n:'Pizzeria',i:'🍕',x:63,z:8.6,w:6,d:7,c:'#ffd2bd',door:[59.2,8.6]}];
/* nq: not used for quests (old saves must get the same quests as before) */
PLACES.push({id:'beach',n:'Beach',i:'🏖️',x:80,z:0,w:8,d:14,c:'#f6dfa9',door:[77.4,0],flat:1,nq:1});
PLACES.push({id:'bus',n:'Bus stop',i:'🚌',x:-16.2,z:7.6,w:4,d:1.5,c:'#ffd9c2',door:[-14.3,5.2],flat:1,nq:1});
PLACES.push({id:'treepark',n:'Tree Park',i:'🌲',x:118,z:-45.5,w:52,d:29,c:'#9fd88a',door:[93,-36],flat:1,nq:1});   /* 🌲 the clearing in the woods past the gate behind the Toy Store (in town since 24 Nov 2026; run 4: the gate, x 75.6 z -40.6) */
PLACES.push({id:'vet',n:'Vet Station',i:'🩺',x:14.2,z:-77.2,w:9,d:12,c:'#e6dbff',door:[9.4,-77.2],nq:1});   /* 🩺 pets and farm update, stage 4 */
const theN=pl=>pl.nt?pl.n:'the '+pl.n;
const BLDS=[[-31,-15,7,7,'#bff0dc'],[-22,-31,18,8,'#ffd0b5'],[23,-31,20,8,'#c7e6ff'],[24,31,18,8,'#ffe0c4'],[13,-61.5,8,7,'#ffd6e0'],[25,-61.5,8,7,'#c9f2e3'],[37,-61.5,8,7,'#fff1b8'],[13,61.5,8,7,'#e6dbff'],[25,61.5,8,7,'#d9e8ff'],[37,61.5,8,7,'#ffe0c4'],[-66,25,10,20,'#ffd0b5']];
const INSIDE_AT={beach:'beach',home:'home',market:'market',pets:'pets',flowers:'flowers',cafe:'cafe',clothes:'clothes',toys:'toys',bakery:'bakery',icecream:'icecream',library:'library',school:'school',fire:'fire',pizza:'pizza',treepark:'treepark',vet:'vet'};
/* 🔒 big-needs pets (stage 4: rules-big-needs-pets, screens-shop-locks, story-paws-locked): the monkey, the seal and the bear need Pet care 40, pet yard level 3,
   their home and an animal license (the bear level 3, the others 1); the snake its glass tank and license 1. Ms. Paws names only the first thing missing, in
   that order (never the word "exotic"). The license comes from the Pet Show (stage 5); the four animals and their homes come with the stage that brings
   their models (bigHome then reads what you own) */
const BIGP={monkey:['🐒','monkey','Monkeys','climbing tree',1,1],seal:['🦭','seal','Seals','pond',1,1],bear:['🐻','bear','Bears','cave den',3,1],snake:['🐍','snake','Snakes','glass tank in your house',1,0]};
function bigHome(k){if(k==='snake')return S.home.items.concat(S.home.store).some(i=>i.t==='snaketank');return !!(S.yard&&S.yard.home&&S.yard.home.includes(BHOME_OF[k]));}   /* (stage 4b: the homes are sold; the snake's tank is furniture in your house or in My stuff) */
function bigLock(k){const [,n,N,h,lv,y]=BIGP[k];
  if(y&&sk('pets').lv<40)return['Pet care 40',`${N} need a lot of care. Reach Pet care 40 first!`];
  if(y&&yLv('pet')<3)return['Pet yard level 3',`A ${n} needs lots of space. Grow your pet yard to level 3!`];
  if(!bigHome(k))return[h[0].toUpperCase()+h.slice(1).replace(' in your house',''),`Where would it live? Get a ${h} first!`];
  if((S.lic.lv|0)<lv)return['Animal license '+lv,lv>=3?`A ${n} needs an animal license level 3. Finish top 3 at 3 Pet Shows, once in 1st place!`:lv===2?`A ${n} needs an animal license level 2. Finish top 3 at 2 Pet Shows and have 2 healthy weeks!`:`A ${n} needs an animal license level ${lv}. Finish top 3 at a Pet Show and have a healthy week!`];   /* (stage 5: rules-animal-license line 8) */
  return null;}
function openBig(){SFX.talk();openPanel(`<div class="who" style="--c:#ffd45c">🐾 Ms. Paws</div><p class="line">Big pets need a little more. Tap one!</p><div class="row">${Object.keys(BIGP).map(k=>{const l=bigLock(k);
  return`<button class="btn ${l?'white':'mint'}" data-a="bigp:${k}">${BIGP[k][0]} ${l?'🔒 '+l[0]:'Ready!'}</button>`;}).join('')}<button class="btn white" data-a="close">Bye!</button></div>`,{bottom:true});}
function bigPaws(k){const l=bigLock(k),K=KEEPERS.find(q=>q.name==='Ms. Paws');if(K)K.p.wave=1.2;SFX.talk();toast(`🐾 Ms. Paws: “${l?l[1]:`Everything is ready. A ${BIGP[k][1]} will love your home!`}”`,4);if(!l)openAdopt(k,PET_TYPES[k].cols[0]);}   /* (stage 4b: everything ready: the adoption card opens) */
/* 💗 a friend's pet, 🩺 the vet booking (the pet brain, stage 2: js/03-game.js) */
ACT.fpet=k=>{if(!FPT)return;const {a,q:old}=FPT,q=a.pets?.find(p=>old.pid?p.pid===old.pid:p.i===old.i&&p.wn===old.wn&&p.kind===old.kind&&p.col===old.col);if(!MP.peers.has(a.peer)||!q?.g.visible){closePanel();toast('That pet has gone.');return;}PBR.pc={to:a.peer,i:q.i,nm:String(q.wn||'').slice(0,14),kd:q.kind,c:q.col,k:k==='y'?'y':'p',n:++PBR.pcN};if(q.pid)PBR.pc.id=q.pid;   /* the pet's own id when the owner sends one (hunt 18 C01) */   /* the pet's name goes too: the owner's follower list can change while the card is open (hunt 16 C01) */PBR.pcT=performance.now();
  if(cool('fpet'+a.peer,4))addXP('pets',1);SFX[k==='y'?PET_TYPES[q.kind].snd:'pet']();floatText(k==='y'?PET_ITEMS[PET_TOY[q.kind]||'ball'].i:'💗',q.x,1.1,q.z,{h:.55});
  renderFPet(k==='y'?q.nm+' plays with you! So much fun!':pick([q.nm+' loves that!',q.nm+' wiggles happily!','So soft!']));};
ACT.vetbk=i=>{const k=String(i).split(','),sl=vetSlots(),s=k.length>1?sl.find(q=>q[0]===+k[0]&&q[1]===+k[1]):sl[+i],sick=vetSick();   /* (hunt 10, C02) the button books the time it shows; a time that has gone meanwhile is not swapped for the next one */
  if(!s&&k.length>1){SFX.no();toast('🩺 That time has gone. Pick another one!',3);renderPhone();return;}if(!s||!sick.length||VX){renderPhone();return;}if(vetTaken(s[0],s[1])){SFX.no();toast('🩺 A friend just took that time. Pick another one!',3);renderPhone();return;}S.vet.bk={d:s[0],h:s[1],ids:sick.map(d=>d.id)};SFX.ding();change();
  toast(`🩺 Nurse Penny: “Come back between ${clockStr(s[1])} and ${clockStr(s[1]+2)}. Dr. Rūta will see you!”`,4);renderPhone();};
ACT.tank=k=>{if(!TK)return;const it=TK.it,F=FURN.snaketank;let c=it.c;if(k==='off'){if(c!=='#5a5f72')it.lc=c;c='#5a5f72';}else if(k==='on')c=it.lc&&it.lc!=='#5a5f72'?it.lc:F.cols[0];else c=F.cols[+k]||c;
  if(c===it.c){SFX.click();return;}it.c=c;removeHomeItem(it.u);TK=addHomeItem(it);SFX.click();change();renderTank();};
ACT.vdesk=k=>vetDesk(k);ACT.bigp=k=>bigPaws(k);
ACT.vetx=()=>{if(VX)return;S.vet.bk=null;SFX.tap();change();renderPhone();};
shopWrapActs();   /* (UI SHOPS, 6 Dec: after every shop action above is defined) */
