
'use strict';
/* ================= core ================= */
/* 📱↔ phones play sideways only (27 Nov 2026, owner: "run game in horizontal only, no pause, no other choice").
   A phone held upright still shows the game sideways: the whole page is turned a quarter, and the sizes, touches, boxes and screen-size rules the game reads are turned with it, so all the code below sees a sideways screen. iPads and computers are never turned. */
const ROT=(()=>{const R={on:false,W:0},find=(o,k)=>{while(o){const d=Object.getOwnPropertyDescriptor(o,k);if(d)return d;o=Object.getPrototypeOf(o);}return null;};
  const iw=find(window,'innerWidth'),ih=find(window,'innerHeight'),rw=()=>iw.get.call(window),rh=()=>ih.get.call(window);
  const phone=()=>{try{return matchMediaRaw('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=500;}catch(e){return false;}};
  const matchMediaRaw=window.matchMedia.bind(window);
  const swap=t=>t.replace(/width|height|portrait|landscape|pan-x|pan-y|(d|s|l)?v(w|h)\b/g,m=>({width:'height',height:'width',portrait:'landscape',landscape:'portrait','pan-x':'pan-y','pan-y':'pan-x'})[m]||m.replace(/v([wh])$/,(a,b)=>'v'+(b==='w'?'h':'w')));
  Object.defineProperty(window,'innerWidth',{configurable:true,get:()=>R.on?rh():rw()});
  Object.defineProperty(window,'innerHeight',{configurable:true,get:()=>R.on?rw():rh()});
  window.matchMedia=q=>matchMediaRaw(R.on?swap(q):q);
  for(const P of [MouseEvent.prototype,window.Touch&&Touch.prototype].filter(Boolean)){const gx=find(P,'clientX').get,gy=find(P,'clientY').get;
    Object.defineProperty(P,'clientX',{configurable:true,get(){return R.on?gy.call(this):gx.call(this);}});
    Object.defineProperty(P,'clientY',{configurable:true,get(){return R.on?R.W-gx.call(this):gy.call(this);}});}
  const gbr=Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect=function(){const r=gbr.call(this);return R.on?new DOMRect(r.top,R.W-r.right,r.height,r.width):r;};
  {const cw=find(Element.prototype,'clientWidth').get,ch=find(Element.prototype,'clientHeight').get,de=()=>document.documentElement;   /* the page's own size (the panel's room above the keyboard) */
    Object.defineProperty(Element.prototype,'clientWidth',{configurable:true,get(){return R.on&&this===de()?ch.call(this):cw.call(this);}});
    Object.defineProperty(Element.prototype,'clientHeight',{configurable:true,get(){return R.on&&this===de()?cw.call(this):ch.call(this);}});}
  const efp=document.elementFromPoint.bind(document);document.elementFromPoint=(x,y)=>R.on?efp(R.W-y,x):efp(x,y);
  function css(){for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules;}catch(e){continue;}walk(rs);}}
  function walk(rs){for(const r of rs){if(r.media&&r.cssRules){try{r.media.mediaText=swap(r.media.mediaText);}catch(e){}walk(r.cssRules);}else if(r.cssRules)walk(r.cssRules);
    if(r.style)for(let i=0;i<r.style.length;i++){const k=r.style[i],v=r.style.getPropertyValue(k);if(/v[wh]\b|pan-[xy]/.test(v))r.style.setProperty(k,swap(v),r.style.getPropertyPriority(k));}}}
  function apply(){const on=phone()&&rh()>rw(),b=document.body;R.W=rw();
    if(on!==R.on){R.on=on;css();document.documentElement.classList.toggle('rot',on);}
    if(b)b.style.cssText=on?`position:fixed;left:0;top:0;width:${rh()}px;height:${rw()}px;transform-origin:0 0;transform:translate(${rw()}px,0) rotate(90deg)`:'';}
  try{new MutationObserver(ms=>{if(!R.on)return;for(const m of ms)for(const n of m.addedNodes)if(n.sheet){try{walk(n.sheet.cssRules);}catch(e){}}}).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}   /* a style the game adds later is turned too */
  apply();window.addEventListener('resize',()=>{const was=R.on;apply();},true);window.addEventListener('orientationchange',()=>setTimeout(apply,0),true);
  R.apply=apply;return R;})();
const LAMP_TEST=location.hash==='#lamptest';   /* 💡 lamp test door (test copy only): evening clock, 4 demo lamps at home, nothing saved, offline */
if(LAMP_TEST&&window.WEBNET)window.WEBNET.on=false;
const DN_TEST=location.hash==='#dancetest';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const rand=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[(Math.random()*a.length)|0];
const TAU=Math.PI*2;
const FONT='"CozyCoin","Baloo 2","Trebuchet MS","Arial Rounded MT Bold",sans-serif';
try{document.fonts&&document.fonts.load('16px CozyCoin','🪙');}catch(e){}
const INK='#2e2347';
function angLerp(a,b,t){const d=((b-a+Math.PI)%TAU+TAU)%TAU-Math.PI;return a+d*t;}
function seeded(seed){let s=(Math.imul((seed|0)+7,2654435761)>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function shade(c,k){const o=new THREE.Color(c);o.offsetHSL(0,0,k);return '#'+o.getHexString();}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}

let renderer,scene,camera,hemi,sun,lamp,skyMesh,skyU,stars,sunSprite,moonSprite,FOG,outside,clouds=[];
const TREES=[];   /* 🌳 every round tree in town (x, z, size, its group): the autumn leaves fall from the crowns near you (run 4, item 18) */
let GRAD=null,OL=null,OLP=null,WIN,LAMP,WATER,PANE,GLOW,CLOUD,OLC,SWIN,WINM;
/* 🖼️ the painted view in a window seen from inside (24 Nov, the owner: "fake, but painterly"; 25 Nov, the owner: it shows what really stands outside that wall, painted simply).
   One canvas of 4 x 4 pictures and one material (one draw per room, like the plain glass before): across = the wall the window is in (its turn), down = the floor (0 to 3).
   The windows of one wall share one wide picture, each a little further along it, like one landscape seen through several windows. paneLook paints the pictures of the place you
   step into (flats, a friend's house and the houses you decorate are one room for many buildings, so it cannot be done once at the start): sky, clouds, mountains, hills, then
   the real roads, park, field, water, trees and buildings that stand that way (the game's own lists; the park, the yards on the lane and the Tree Park piece by piece), near ones big, far ones small, seen from higher on upper floors; soft brush
   dabs over every shape. The glass itself (sheen, the slide of the picture as you move) is PANE's shader. Nothing per frame in the game loop; updSky tints the material for the time of day */
let PANE_LV=0;   /* the floor being built, where floors stand side by side (houses, the vet, the flats) */
const PV={x:null,t:null};
function paneAtlas(){const c=document.createElement('canvas');c.width=2048;c.height=1024;PV.x=c.getContext('2d');PV.x.fillStyle='#bfe3f7';PV.x.fillRect(0,0,2048,1024);PV.t=new THREE.CanvasTexture(c);PV.t.anisotropy=4;return PV.t;}
const paneFor=(m,x,y,z,ry,w=1.4)=>{const di=(Math.round(ry/(Math.PI/2))%4+4)%4,lv=clamp(PANE_LV+Math.round((y-1)/3.2),0,3),uw=.5*w/1.4,u0=.5+clamp((x*Math.cos(ry)-z*Math.sin(ry))*.027,-.24,.24)-uw/2,u=m.geometry.attributes.uv;m.geometry.setAttribute('pane',u.clone());   /* (pane: the glass's own 0..1 across and up, for the sheen and the frame's shade) */
  for(let i=0;i<u.count;i++)u.setXY(i,(di+u0+u.getX(i)*uw)/4,(3-lv+.002+u.getY(i)*.996)/4);return m;};   /* this window's part of its wall's picture */
/* what really stands in town, on the lane and at the farm: buildings [x,z,w,d,h,wall,accent,kind: 0 block, 1 shop with an awning, 2 house with a roof, 3 block with a sign], trees, ground shapes [corners, colour, white lines, grass] */
function paneWorld(){const B=[],T=[],G=[],M=[],Q=[],FN=[[-38,8.4,-24.2,8.4],[-19.8,8.4,-8.3,8.4],[-8.3,8.4,-8.3,19.4],[-8.3,24.6,-8.3,37.8],[-40.4,10,-40.4,38.6],[-38.6,40.6,-9.4,40.6]],C=LOC.city,
    bx=(x,z,w,d,h,c,y=0)=>Q.push([0,x,z,w,d,h,c,y]),rf=(x,z,w,d,h,c,y)=>Q.push([3,x,z,w,d,h,c,y]),ln=(x1,y1,z1,x2,y2,z2,wd,c)=>Q.push([1,x1,y1,z1,x2,y2,z2,wd,c]),bl=(x,y,z,r,c)=>Q.push([2,x,y,z,r,c]),   /* props: a box, a pointed roof, a pole or bar, a ball */
    R=(x1,z1,x2,z2)=>[[x1,z1],[x2,z1],[x2,z2],[x1,z2]],D=(cx,cz,rad)=>{const p=[];for(let i=0;i<14;i++)p.push([cx+Math.cos(i/14*TAU)*rad,cz+Math.sin(i/14*TAU)*rad]);return p;};
  const PX={market:[4.6,'#ff7aa8',1],cafe:[4.2,'#5fd4b0',1],pets:[9.6,'#ffd45c',1],flowers:[4.2,'#b79cff',1],school:[7.2,'#ff7aa8',3],toys:[4.6,'#7cc8ff',1],bakery:[4.4,'#ffd45c',1],library:[6.6,'#5fa8ff',3],icecream:[4.2,'#ff9ec4',1],
    fire:[5.2,'#ffffff',3],clothes:[4.4,'#b79cff',1],salon:[4.4,'#ff9ec4',1],pizza:[4.4,'#ff6b6b',1],vet:[6.6,'#8a5fd6',1]};
  const BX=[[3.6,'#6aa9ff',2],[9.6,0,0],[12.6,0,0],[9.6,0,0],[3.6,'#ff7aa8',2],[3.6,'#5fa8ff',2],[3.6,'#ff8a6b',2],[3.6,'#9b7cf0',2],[3.6,'#ff9ec4',2],[3.6,'#5fd4b0',2],[9.6,0,0]];
  for(const p of PLACES)if(PX[p.id])B.push([p.x,p.z,p.w,p.d,PX[p.id][0],p.id==='fire'?'#ff6b6b':p.c,PX[p.id][1],PX[p.id][2]]);
  BLDS.forEach((b,i)=>B.push([b[0],b[1],b[2],b[3],BX[i][0],b[4],BX[i][1],BX[i][2]]));
  for(const lp of(C&&C.lane)||[]){const o=LANE.own[lp.j];if(o){const pal=LANE_PAL[hashStr(o.nm.toLowerCase())%LANE_PAL.length],fl=clamp(o.fl||(o.big?2:1),1,6);B.push([lp.hx,lp.hz,9,7,3.8+3.2*(fl-1),o.col||pal[0],pal[1],2]);}}
  for(const [k,x,z,,s] of FARMD.p){if(k==='farm.barn')B.push([x,z,7.9,6.2,6,'#e0675d','#b8473f',2]);else if(k==='farm.stable')B.push([x,z,9,4.4,3.4,'#c98f5e','#9a6a43',2]);else if(k==='mtn')M.push([x,z]);
    else if(k==='pine'||k==='tree'||k.startsWith('nat.'))T.push([x,z,s*1.2,k==='pine'||k.startsWith('nat.fir')]);}
  mapTrees().forEach(([x,z,r],i)=>{if(!farmZone(x,z))T.push([x,z,clamp(r/1.9,.9,2.4),i%9<4]);});   /* the forest belt round the town */
  for(let t=-78;t<=78;t+=6)if(t%12&&[-50,0,50].every(c=>Math.abs(t-c)>=8))for(const c of[-50,0,50])for(const s of[-1,1])T.push([t,c+s*4.75,1,0],[c+s*4.75,t,1,0]);   /* the street trees */
  for(const [x,z] of[[-37.6,9.2],[-11.5,16],[-39.2,13.4],[-37.6,27.7],[-11.5,28],[-16,37.5],[-26,37.5],[-20,35.5],[-36,37.5],[-12.5,37.5]])T.push([x,z,1,0]);   /* the park's trees */
  G.push([R(-40.4,8.4,-8.3,40.6),'#7fd070',0,1],[D(-22,22,10),'#f6e2b8'],[R(-23.5,8.2,-20.5,14.2),'#f6e2b8'],[R(-13.8,20.5,-7.8,23.5),'#f6e2b8'],[R(-40,59,-10,78),'#79cf68',1,1],[D(69,69,8),'#b9a98f'],[D(69,69,7.5),'#8fd3f0'],[D(36.2,-36.2,2.1),'#8fd3f0']);   /* the park, its fountain square and gate paths, the football field, the lake, the duck pond (FN: the park's iron fence) */
  for(let i=1;i<MAP_FROAD.length;i++){const [ax,az]=MAP_FROAD[i-1],[bx,bz]=MAP_FROAD[i],l=Math.hypot(bx-ax,bz-az)/2.2,nx=(bz-az)/l,nz=(ax-bx)/l;G.push([[[ax+nx,az+nz],[bx+nx,bz+nz],[bx-nx,bz-nz],[ax-nx,az-nz]],'#e6d2a8']);}   /* the farm road */
  for(const c of[-50,0,50])G.push([R(c?-84:laneEnd(),c-4,84,c+4),'#8c90b4'],[R(c-4,c<0?-93:-84,c+4,84),'#8c90b4']);   /* the roads (the middle one goes on as Friends Lane) */
  /* 🌳 OUR park (25 Nov, the owner): every piece where buildCity, buildFountain, foodTruck, buildBoard and the Pet Show area put it, in its own colours */
  {const S1='#ece4f6',W1='#d6f2ff';G.push([D(-22,22,4.85),S1]);bx(-22,22,9.4,9.4,.66,S1);Q.push([4,D(-22,22,4.4),'#8fd3f0',.62]);bx(-22,22,4.3,4.3,1.12,W1,.6);bx(-22,22,3.6,3.6,.45,S1,1.3);bx(-22,22,2.1,2.1,1.45,W1,1.72);bx(-22,22,1.9,1.9,.3,S1,2.9);bl(-22,3.7,22,.24,'#ff9ec4');}   /* the fountain: basin, water, two bowls with their water curtains, the pink ball */
  for(const [x,z] of[[-24.2,8.4],[-19.8,8.4],[-8.3,19.4],[-8.3,24.6]]){bx(x,z,.5,.5,1.6,'#e9e0f7');bl(x,1.8,z,.22,'#ff9ec4');}   /* the gate posts */
  for(const [a,b] of[[22,25],[23,26],[24,26]]){const [ax,az]=WP[a],[ex,ez]=WP[b],l=Math.hypot(ex-ax,ez-az)/.9,nx=(ez-az)/l,nz=(ax-ex)/l;G.push([[[ax+nx,az+nz],[ex+nx,ez+nz],[ex-nx,ez-nz],[ax-nx,az-nz]],'#f6e2b8']);}   /* its three sand paths */
  T.push([-14.2,10.4,1.45,0]);bx(-17.3,10.6,2.3,.4,1.25,'#b77a4c',.8);rf(-17.3,10.6,2.7,.6,.66,'#ff8a6b',2.41);for(const s of[-1,1])ln(-17.3+s,0,10.6,-17.3+s,2.3,10.6,.15,'#9b6b4a');   /* the old oak and the ideas board */
  {const x=TRUCK.x,z=TRUCK.z;bx(x-.5,z,5,2.2,1.9,'#ff8a6b',.5);bx(x-.5,z,5.1,2.3,.12,'#ffffff',2.4);bx(x+.35,z+1.05,2.3,.1,.95,'#7cc8ff',1.15);bx(x+.35,z+1.62,2.5,1,.1,'#ff6b6b',2.2);bx(x+.35,z+1,2.6,.1,.96,'#ff6b6b',2.5);for(const a of[-1.75,1.45])bl(x+a,.38,z+1.1,.38,'#3d2c5e');}   /* the food truck: body, roof, window, awning, sign, wheels */
  bx(-39,31.9,1.2,1.2,1.8,'#ffd45c');ln(-39,1.8,32.5,-39,.05,35.2,.9,'#ff7aa8');   /* the slide */
  for(const a of[-30.8,-27.2])ln(a,0,37.4,a,2.5,37.4,.12,'#7cc8ff');ln(-30.9,2.5,37.4,-27.1,2.5,37.4,.14,'#7cc8ff');for(const a of[-29.8,-28.2]){ln(a,2.45,37.4,a,.55,37.4,.05,'#3d2c5e');bx(a,37.4,.6,.3,.08,'#ff8a6b',.5);}   /* the swings */
  {const e=[];for(let i=0;i<16;i++)e.push([-35+Math.cos(i/16*TAU)*5.46,22+Math.sin(i/16*TAU)*7.8]);G.push([e,'#f2dcae']);const sh=(C&&C.show)||{},bb=(k,c,y,h)=>{const b=sh[k];if(b)bx((b[0]+b[1])/2,(b[2]+b[3])/2,b[1]-b[0],b[3]-b[2],h||b[4]-(y||0),c,y);};
    bb('show.stage','#b77a4c',0,.55);bb('show.stage','#2a3a8c',.55);if(sh['show.stage']){const b=sh['show.stage'];bx(b[1]+.05,22,.1,2.5,.55,'#ffd45c',2.35);for(const a of[-.8,.8])bl(b[1]+.06,1.45,22+a,.3,'#1d2866');}bb('show.podium','#2f47b0');bb('show.judges','#2f47b0');   /* the Pet Show: sand lawn, stage with its yellow banner and paws, podium, judges' table */
    for(let i=0;i<=8;i++){const a=-Math.PI*.3+i/8*Math.PI*.6,x=-36.2+Math.cos(a)*5.2,z=22+Math.sin(a)*5.2;if(Math.abs(z-22)>=1.2){ln(x,0,z,x,.75,z,.11,'#ffd45c');if(i<8){const a2=a+Math.PI*.075,z2=22+Math.sin(a2)*5.2;if(Math.abs(z2-22)>=1.2)ln(x,.6,z,-36.2+Math.cos(a2)*5.2,.6,z2,.04,'#ff7aa8');}}}}   /* its gold posts and pink rope */
  bx(-16.2,8.15,3.7,.14,2.2,'#fff6e8');bx(-16.2,7.6,4.1,1.7,.3,'#ffc4a3',2.2);for(const s of[-1,1])ln(-16.2+s*1.8,0,7,-16.2+s*1.8,2.25,7,.14,'#8fe3c4');   /* the bus stop by the north gate */
  for(const b of BENCHES)if(b.loc==='city'){const t=Math.abs(Math.sin(b.ry))>.7;bx(b.x,b.z,t?.5:1.6,t?1.6:.5,.52,'#e0905e',.42);}   /* every bench in town */
  for(const [x,z] of LAMPXZ){ln(x,0,z,x,3,z,.14,'#5a5f8c');bl(x,3.21,z,.19,'#fff1b8');}   /* every street lamp */
  for(const b of(C&&C.beds)||[])if(!b.yard){bx(b.x,b.z,1.8,1,.22,'#9b6b4a');for(const [a,c] of[[-.55,'#ff7aa8'],[0,'#ffd45c'],[.55,'#ffffff']])bl(b.x+a,.46,b.z,.13,c);}   /* the park's flower beds */
  /* 🌲 the Tree Park: its log fence, the platforms on their tall trees, the tower tree, the checkpoint flags */
  if(typeof TP!=='undefined'&&TP.pl.length){for(const [a,b,c,d] of[[80,-42,92,-42],[92,-42,92,-60],[92,-60,144,-60],[144,-60,144,-31],[144,-31,80.4,-31]])FN.push([a,b,c,d,'#b98a5e']);G.push([R(92,-56.5,98.4,-34.7),'#d9b98a']);T.push([TP_TOWER[0],TP_TOWER[1],3.2,0,2.8]);
    for(const p of TP.pl){if(p.i>=0&&!p.posts.length)T.push([p.x,p.z,(p.h+4.6)/3.1,0,2.1]);bx(p.x,p.z,p.w,p.d,.3,'#c99a66',Math.max(0,p.h-.3));if(p.cp){ln(p.x,p.h,p.z,p.x,p.h+1.75,p.z,.08,'#8f6244');bx(p.x+.3,p.z,.7,.1,.5,'#ffd45c',p.h+1.2);}}}
  /* 🚜 the farm's windmill and its FARM arch (the barn and stables are in the buildings) */
  for(const [k,x,z] of FARMD.p){if(k==='farm.windmill'){bx(x,z,2.6,2.6,5.2,'#c98f5e');rf(x,z,3,3,1.6,'#b8473f',5.2);for(const [a,b] of[[1,1],[1,-1]])ln(x-2.6*a,5.2-2.6*b,z,x+2.6*a,5.2+2.6*b,z,.35,'#f7efe2');}
    else if(k==='farm.arch'){for(const s of[-1,1])ln(x,0,z+s*3.05,x,4.2,z+s*3.05,.4,'#9a6a43');bx(x,z,.3,6.6,.9,'#c98f5e',3.6);}}
  /* 🏡 the yards on Friends Lane: fences, garden beds with what grows, the shed, the big pets' homes, training gear, from the save (yours) or the friend's presence (theirs) */
  for(const lp of(C&&C.lane)||[]){const o=LANE.own[lp.j];if(!o)continue;const me=o.k===laneMe(),yd=me?null:/^[1-3][1-3][a-o]{0,15}[TPD]{0,3}$/.test(o.yd||'')?o.yd:'11',gl=me?yLv('garden'):+yd[0],pl=me?yLv('pet'):+yd[1],
      homes=me?(S.yard&&S.yard.home)||[]:[...yd.replace(/[^TPD]/g,'')].map(c=>BHOME_IDS[BHOME_L.indexOf(c)]),ng=me?((S.yard&&S.yard.gear)||[]).length:yd.slice(2).replace(/[TPD]/g,'').length,grow={};
    if(me)(S.garden||[]).forEach((p,i)=>{if(p&&p.seed)grow[i]=1;});else for(const row of(o.gd||'').split(';')){const [i,seed]=row.split(',');if(SEEDS[seed]?.h)grow[+i]=1;}
    const P=(x,z)=>lotPt(lp.j,x,z),back=yardBack(gl,pl),GC=['#ffffff','#ffd6e0','#fff1b8'][gl-1],PC=['#ffffff','#c9f2e3','#c9f2e3'][pl-1],fn=(a,b,c,d,col)=>FN.push([...P(a,b),...P(c,d),col]),gq=(x1,z1,x2,z2,c)=>G.push([[P(x1,z1),P(x2,z1),P(x2,z2),P(x1,z2)],c,0,1]);
    gq(-22.9,Math.min(back,-24.55),-10.6,-18.55,'#a2e48a');for(const [a,b,c,d] of[[-21.6,-8.2,-17.9,-8.2],[-16.1,-8.2,-12.4,-8.2],[-21.6,-8.2,-21.6,-11.3],[-12.4,-8.2,-12.4,-11.3],[-23,-18.5,-21.6,-18.5]])fn(a,b,c,d,'#ffffff');
    if(pl>=3){fn(-23,-18.5,-23,-29,GC);fn(-23,-29,-13.3,-29,GC);fn(-11.5,-29,-10.5,-29,PC);fn(-10.5,-29,-10.5,-18.5,PC);fn(-23,-29,-23,-35);fn(-23,-35,-10.5,-35);fn(-10.5,-35,-10.5,-29);gq(-22.95,-34.95,-10.55,-29.05,'#9fd98a');}
    else{fn(-23,-18.5,-23,back,GC);fn(-23,back,-17.2,back,GC);fn(-17.2,back,-10.5,back,PC);fn(-10.5,back,-10.5,-18.5,PC);}
    for(const [i,x,z] of YARD_PLOTS.concat(YARD_BEDS2)){if(i>=36&&gl<(i<39?2:3))continue;const [a,b]=P(x,z),h=BED_TOP[gl-1];bx(a,b,1.8,1.2,h,['#b07a52','#e0905e','#d9645a'][gl-1]);Q.push([4,[[a-.8,b-.5],[a+.8,b-.5],[a+.8,b+.5],[a-.8,b+.5]],'#8a5a3c',h]);if(grow[i])for(const k of[-.55,0,.55])bl(a+k,h+.14,b,.14,'#5fbf74');}
    {const [a,b]=P(-13.4,-23.3);bx(a,b,1.6,1.4,2,'#ffd6e0');rf(a,b,1.9,1.8,.75,'#ff7aa8',2);const [c,d]=P(-13.75,-22.56);bx(c,d,.7,.06,1.6,'#5fd4b0');}   /* the seed shed and its door */
    for(const [x,z] of[[-19.8,-10.6],[-14.2,-10.6]]){const [a,b]=P(x,z);bx(a,b,3,.9,.22,'#9b6b4a');for(const [k,c] of[[-1,'#ff7aa8'],[0,'#ffd45c'],[1,'#ffffff']])bl(a+k,.46,b,.13,c);}   /* the two flower beds by the door */
    for(const id of homes){const H=BHOME[id];if(!H)continue;const [a,b]=P(H.x,H.z);if(id==='tree'){ln(a,0,b,a,6.6,b,1.1,'#7a4a32');for(const [dx,dy,r] of[[0,7.6,2.7],[-2,6.8,1.7],[2.1,6.9,1.8]])bl(a+dx,dy,b,r,'#2e8b3d');}
      else if(id==='pond'){G.push([D(a,b,2),'#b8b4c4'],[D(a,b,1.6),'#8fd3f0']);}else{bx(a,b,2.6,2.2,1,'#a7a3b5');bl(a,1,b,1.3,'#a7a3b5');bl(a,.5,b+(lp.s<0?1:-1)*1.1,.5,'#3d3550');}}   /* the climbing tree, the pond, the cave den */
    for(let k=0;k<Math.min(ng,3);k++){const sl=GEAR_SLOTS[k],[a,b]=P(sl.x,sl.z);for(const s of[-1,1])ln(a+s*sl.w*.35,0,b,a+s*sl.w*.35,.9,b,.1,'#7cc8ff');ln(a-sl.w*.35,.7,b,a+sl.w*.35,.7,b,.1,'#ffd45c');}}   /* training gear: one small frame per piece (not each piece's own shape) */
  return{B,T,G,M,FN,Q};}
/* one wall's picture: seen from (vx,vz), looking along (ox,oz) with (rx,rz) to the right, from floor lv */
function paneView(x,ci,lv,vx,vz,ox,oz,rx,rz,W,own){const N=256,F=183,e=1.6+3.2*lv,hy=150+14*lv,r=seeded(41+ci*17+Math.round(vx)*7+Math.round(vz)*13),sn=WX.cover||0,gc=c=>sn?mixC(c,'#eef4f8',sn*.85):c;x.save();   /* (gc: the ground under snow) */
  x.translate(ci*512,lv*N);x.beginPath();x.rect(0,0,512,N);x.clip();
  const dab=(cx,cy,rw,rh,col,n,a,sz)=>{x.fillStyle=col;for(let i=0;i<n;i++){x.globalAlpha=a*(.5+r()*.5);x.beginPath();x.ellipse(cx+(r()-.5)*rw*2,cy+(r()-.5)*rh*2,sz*(.6+r()*.8),sz*(.35+r()*.4),r()*Math.PI,0,Math.PI*2);x.fill();}x.globalAlpha=1;};
  const blob=(cx,cy,rad,col,hi,lo)=>{x.fillStyle=col;x.beginPath();x.arc(cx,cy,rad,0,Math.PI*2);x.fill();const n=clamp(rad/1.5|0,1,10);dab(cx-rad*.25,cy-rad*.3,rad*.45,rad*.35,hi,n,.5,rad*.28);dab(cx+rad*.2,cy+rad*.35,rad*.5,rad*.25,lo,n,.45,rad*.26);};
  const hill=(y0,amp,f,ph,col,hi)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,N);for(let i=0;i<=512;i+=8)x.lineTo(i,y0-amp*Math.sin(i/N*Math.PI*f+ph)-amp*.4*Math.sin(i/N*Math.PI*f*2.3+ph*2));x.lineTo(512,N);x.fill();for(let i=0;i<40;i++){const px=r()*512;dab(px,y0-amp*Math.sin(px/N*Math.PI*f+ph)+10+r()*20,6,6,hi,2,.4,7);}};
  const pr=(wx,wz)=>[(wx-vx)*rx+(wz-vz)*rz,(wx-vx)*ox+(wz-vz)*oz],Y=(h,d)=>hy+F*(e-h)/d;   /* a spot in the world: [metres to the right, metres away]; how high on the picture */
  let g=x.createLinearGradient(0,0,0,hy);g.addColorStop(0,'#8fcdf3');g.addColorStop(1,'#e9f7ff');x.fillStyle=g;x.fillRect(0,0,512,N);
  for(let i=0;i<5;i++){const cx=20+i*100+r()*70,cy=18+r()*(hy-90);for(let j=0;j<6;j++)blob(cx+(j-2.5)*13+r()*6,cy+(r()-.5)*8,11+r()*9,'#ffffff','#ffffff','#e4eef9');}
  for(const [mx,mz] of W.M){const [l,d]=pr(mx,mz);if(d<30)continue;const s=F/d,cx=256+l*s,yb=Y(0,d);for(const [dx,rw,h,c] of[[0,15,17,'#9fb59a'],[5,9,10,'#b3c4ad']]){x.fillStyle=c;x.beginPath();x.moveTo(cx+(dx-rw)*s,yb);x.lineTo(cx+dx*s,yb-h*s);x.lineTo(cx+(dx+rw)*s,yb);x.fill();}
    dab(cx,yb-13*s,3*s,3*s,'#ffffff',4,.35,2.5*s);}   /* the mountains north of the town and the farm */
  hill(hy-4,14,1.3,r()*3,gc('#b8dfb0'),gc('#cdeac4'));hill(hy+8,9,1.8,r()*3,gc('#94cf8e'),gc('#a9dc9f'));x.fillStyle=gc('#7cc679');x.fillRect(0,hy+12,512,N);dab(256,hy+60,256,44,gc('#94d68a'),90,.5,6);
  if(sn<.3)for(let i=0;i<30;i++)dab(r()*512,hy+50+r()*(N-hy-50),1,1,['#ffffff','#ffd45c','#ff9ec4'][i%3],1,.9,2.4);
  for(const [pts,col,line,grass] of W.G){const q=pts.map(p=>pr(p[0],p[1])),o=[];for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];if(a[1]>=1.5)o.push(a);if((a[1]>=1.5)!==(b[1]>=1.5)){const t=(1.5-a[1])/(b[1]-a[1]);o.push([a[0]+(b[0]-a[0])*t,1.5]);}}
    if(o.length<3)continue;x.fillStyle=grass?gc(col):col;x.beginPath();for(const [l,d] of o)x.lineTo(256+F*l/d,Y(0,d));x.closePath();x.fill();if(line){x.strokeStyle='#ffffff';x.lineWidth=1.5;x.stroke();}}
  const th=[];let ti=0;   /* trees (in the season's colours) and buildings, the far ones first */
  for(const [tx,tz,ts,pine,cr] of W.T){const tc=pine?PINE_COLS[ti++%PINE_COLS.length]:TREE_COLS[ti++%TREE_COLS.length],[l,d]=pr(tx,tz);if(d<7||d>150)continue;const s=F/d,cx=256+l*s;if(cx<-40||cx>552)continue;th.push([d,()=>{const yb=Y(0,d),h=ts*s;x.fillStyle='#8a5a3c';x.fillRect(cx-(cr?.45*s:.18*h),yb-2.4*h,cr?.9*s:.36*h,2.4*h);
      if(pine){x.fillStyle=tc;for(const [w,a,b] of[[1.5,.8,2.7],[1.15,1.8,3.6],[.8,2.7,4.4]]){x.beginPath();x.moveTo(cx-w*h,yb-a*h);x.lineTo(cx,yb-b*h);x.lineTo(cx+w*h,yb-a*h);x.fill();}dab(cx,yb-2.6*h,.5*h,h,mixC(tc,'#ffffff',.25),clamp(h/2|0,1,6),.4,.4*h);}
      else blob(cx,yb-3.1*h,cr?cr*s:1.45*h,tc,mixC(tc,'#ffffff',.3),mixC(tc,'#3d2c5e',.22));}]);}
  for(const [x1,z1,x2,z2,fc] of W.FN){let a=pr(x1,z1),b=pr(x2,z2);if(a[1]<b[1])[a,b]=[b,a];if(a[1]<3||b[1]>150)continue;if(b[1]<3)b=[b[0]+(a[0]-b[0])*(3-b[1])/(a[1]-b[1]),3];
    th.push([b[1],()=>{x.strokeStyle=fc||'#3c6b58';const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/1.4);for(let i=0;i<=n;i++){const l=b[0]+(a[0]-b[0])*i/n,d=b[1]+(a[1]-b[1])*i/n,X=256+F*l/d;x.lineWidth=clamp(F/d*.07,.5,3);x.beginPath();x.moveTo(X,Y(0,d));x.lineTo(X,Y(1.2,d));x.stroke();}
      for(const h of[.2,1.05]){x.lineWidth=clamp(F/b[1]*.06,.5,2.5);x.beginPath();x.moveTo(256+F*b[0]/b[1],Y(h,b[1]));x.lineTo(256+F*a[0]/a[1],Y(h,a[1]));x.stroke();}}]);}
  for(const q of W.Q){const k=q[0];
    if(k===1){const a=pr(q[1],q[3]),b=pr(q[4],q[6]),d=Math.min(a[1],b[1]);if(d<1.2||d>110)continue;th.push([d,()=>{x.strokeStyle=q[8];x.lineWidth=Math.max(.7,q[7]*F/d);x.beginPath();x.moveTo(256+F*a[0]/a[1],Y(q[2],a[1]));x.lineTo(256+F*b[0]/b[1],Y(q[5],b[1]));x.stroke();}]);}
    else if(k===2){const [l,d]=pr(q[1],q[3]);if(d<1.2||d>110)continue;th.push([d-.02,()=>{x.fillStyle=q[5];x.beginPath();x.arc(256+F*l/d,Y(q[2],d),Math.max(.8,q[4]*F/d),0,TAU);x.fill();}]);}
    else if(k===4){const p=q[1].map(v=>pr(v[0],v[1]));if(p.some(v=>v[1]<1.5))continue;th.push([p.reduce((s,v)=>s+v[1],0)/p.length,()=>{x.fillStyle=q[2];x.beginPath();for(const [l,d] of p)x.lineTo(256+F*l/d,Y(q[3],d));x.fill();}]);}
    else{const [l,dc]=pr(q[1],q[2]),d=dc-(Math.abs(ox)*q[3]+Math.abs(oz)*q[4])/2,er=(Math.abs(rx)*q[3]+Math.abs(rz)*q[4])/2;if(d<1.2||d>150)continue;const s=F/d,x0=256+(l-er)*s,w=2*er*s;if(x0>530||x0+w<-18||w<.7)continue;
      th.push([d,()=>{const yb=Y(q[7],d),yt=Y(q[7]+q[5],d);x.fillStyle=q[6];x.strokeStyle='rgba(61,44,94,.3)';x.lineWidth=.8;x.beginPath();if(k===3){x.moveTo(x0,yb);x.lineTo(x0+w/2,yt);x.lineTo(x0+w,yb);}else x.rect(x0,yt,w,yb-yt);x.closePath();x.fill();if(w>5)x.stroke();if(w>12)dab(x0+w/2,(yt+yb)/2,w/2,(yb-yt)/2,'#ffffff',3,.2,clamp(w/9,2,10));}]);}}
  for(const b of W.B){if(b===own)continue;const [l,dc]=pr(b[0],b[1]),eo=(Math.abs(ox)*b[2]+Math.abs(oz)*b[3])/2,er=(Math.abs(rx)*b[2]+Math.abs(rz)*b[3])/2;if(dc<1.5||dc-eo>150)continue;const d=Math.max(dc-eo,1.5),s=F/d,x0=256+(l-er)*s,w=2*er*s;if(x0>542||x0+w<-30)continue;
    th.push([d,()=>{const [,,,,h,c,a,k]=b,yb=Y(0,d),yt=Y(h,d),H=m=>Y(m,d),mid=x0+w/2,wm=2*er,ink='rgba(61,44,94,.3)';
      const win=(cx,h0,ww,hh)=>{x.fillStyle='#ffffff';x.fillRect(cx-ww*s/2-1,H(h0+hh)-1,ww*s+2,hh*s+2);x.fillStyle='#9fd4f2';x.fillRect(cx-ww*s/2,H(h0+hh),ww*s,hh*s);};
      x.fillStyle=c;x.fillRect(x0,yt,w,yb-yt);dab(mid,(yt+yb)/2,w/2,(yb-yt)/2,'#ffffff',clamp(w/10|0,3,22),.22,clamp(w/9,3,14));x.strokeStyle=ink;x.lineWidth=1.2;x.strokeRect(x0,yt,w,yb-yt);
      const n=Math.max(1,Math.round(wm/3.2));if(w>=14)for(let h0=k===1?4.6:1;h0+1.5<h;h0+=3.2)for(let i=0;i<n;i++)win(x0+(i+.5)*w/n,h0,1,1.25);
      if(k===2){x.fillStyle=a;x.beginPath();x.moveTo(x0-.5*s,yt);x.lineTo(mid,H(h+2.5));x.lineTo(x0+w+.5*s,yt);x.closePath();x.fill();x.stroke();dab(mid,H(h+.9),w*.25,.5*s,'#ffffff',4,.25,clamp(w/12,2,10));}
      else{x.fillStyle=ink;x.fillRect(x0,yt,w,Math.max(1.5,.3*s));}
      if(k===1){x.fillStyle='#ffffff';x.fillRect(mid-.9*s,H(2.3),1.8*s,2.3*s);x.fillStyle='#9fd4f2';x.fillRect(mid-.75*s,H(2.15),1.5*s,2.15*s);if(wm>6)for(const sd of[-1,1])win(mid+sd*wm*.32*s,.8,wm*.2,1.4);
        x.fillStyle=a;x.fillRect(x0-.3*s,H(3.2),w+.6*s,.75*s);dab(mid,H(2.85),w/2,.2*s,'#ffffff',clamp(w/14|0,2,10),.3,clamp(.3*s,1.5,8));if(h>=4.2){x.fillStyle='#ffffff';x.fillRect(mid-Math.min(wm-1,7)*s/2,H(4.2),Math.min(wm-1,7)*s,.85*s);}}
      if(k===3){const sw=Math.min(wm*.5,7)*s;x.fillStyle='#ffffff';x.fillRect(mid-sw/2-1,H(h*.82)-1,sw+2,1.1*s+2);x.fillStyle=a;x.fillRect(mid-sw/2,H(h*.82),sw,1.1*s);}}]);}
  th.sort((p,q)=>q[0]-p[0]);for(const t of th)t[1]();
  dab(256,128,256,128,'#ffffff',90,.035,10);   /* the painter's soft brush over all of it (lighter since 25 Nov: it read as canvas) */
  x.restore();}
/* paint the views of the place you are in: which real building it is (mapMe: the door you came in by), which way each of its walls faces out there */
function paneLook(){const L=CUR,x=PV.x;if(!L||L.type!=='in'||!x)return;
  const use=new Set();for(const g of[L.g,...(L.fls||[]).map(f=>f.g)])g.traverse(o=>{if(o.material===PANE){const u=o.geometry.attributes.uv;for(let i=0;i<u.count;i++)use.add((u.getX(i)*4|0)+4*(3-(u.getY(i)*4|0)));}});
  if(!use.size)return;
  const id=L.id,dk=DOORS[id.startsWith('apt')?'apt1':id.startsWith('cl_')?'school':id],A=mapMe(),dl=A.yaw-(dk&&dk.inside?dk.inside[2]:0)-Math.PI,W=paneWorld();   /* dl: the turn from the room to the real building (the room's door wall is the building's door side) */
  let own=null,od=6;for(const b of W.B){const d=Math.hypot(A.x-clamp(A.x,b[0]-b[2]/2,b[0]+b[2]/2),A.z-clamp(A.z,b[1]-b[3]/2,b[1]+b[3]/2));if(d<od){od=d;own=b;}}
  const o=own||[A.x+Math.sin(A.yaw)*4,A.z+Math.cos(A.yaw)*4,8,8];
  for(const c of use){const ci=c%4,lv=c>>2,yw=ci*Math.PI/2+dl,ox=Math.round(-Math.sin(yw)),oz=Math.round(-Math.cos(yw)),vx=o[0]+ox*o[2]/2,vz=o[1]+oz*o[3]/2;paneView(x,ci,lv,vx,vz,ox,oz,-oz,ox,W,own);}
  PV.t.needsUpdate=true;}
const MATS=new Map();
/* 🧱 a wall almost edge-on to the sun (run 4, item 17): the shadow map cannot tell lit from shadowed there and drew pale diagonal streaks on it (the "white smear"), while the toon shade
   would light it at the middle tone; so within 7° of edge-on the side facing the sun counts as lit and the side facing away as shadowed, blending into the real shadow test beyond that */
const SHLIFT={value:1},OLR={value:new THREE.Vector4(-1e5,-1e5,1e5,1e5)},OLK={value:0};   /* OLK: the ink push on (1, indoors) or off (0, outdoors: the town keeps its old lines) */   /* 1 outdoors: a face turned away from the sun takes no cast shadow (run 4 finish) */
const SHADE_FIX=sh=>{sh.uniforms.shLift=SHLIFT;sh.fragmentShader='uniform float shLift;\n'+sh.fragmentShader.replace('#include <lights_fragment_begin>',THREE.ShaderChunk.lights_fragment_begin.replace('? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;',
  '? ( shLift > 0.5 && dot( geometry.normal, directLight.direction ) < 0.0 ) ? 1.0 : mix( dot( geometry.normal, directLight.direction ) > 0.0 ? 1.0 : 0.0, getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ), smoothstep( 0.0, 0.12, abs( dot( geometry.normal, directLight.direction ) ) ) ) : 1.0;'));};   /* (the include is still unresolved when onBeforeCompile runs, so the chunk is pasted in patched) */
function mat(c){c=String(c).toLowerCase();let m=MATS.get(c);if(!m){m=new THREE.MeshToonMaterial({color:c,gradientMap:GRAD});m.userData.plain=1;m.onBeforeCompile=SHADE_FIX;MATS.set(c,m);}return m;}
let TOONVC=null;
function toon(o){const m=new THREE.MeshToonMaterial(Object.assign({gradientMap:GRAD},o));m.onBeforeCompile=SHADE_FIX;return m;}
function initMaterials(gl2){
  const tones=[120,200,255],data=new Uint8Array(tones.length*4);tones.forEach((v,i)=>data.set([v,v,v,255],i*4));
  GRAD=new THREE.DataTexture(data,tones.length,1,THREE.RGBAFormat);
  GRAD.minFilter=THREE.NearestFilter;GRAD.magFilter=THREE.NearestFilter;GRAD.generateMipmaps=false;GRAD.needsUpdate=true;
  OL=new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide});
  /* ✏️ (home polish, round 4; the root of the uneven outlines) the ink hull is drawn 3 cm further away along each eye ray: on screen it stays exactly where it was,
     but wherever a surface lies within 3 cm behind it (a seat beside an arm, the floor under a sofa, a rug under a rug, a knob on a door) that surface now wins,
     so only real silhouettes keep their line, the same width on every side. A flat ink line drawn ON a wall (inkRing, the wall pieces' plates) has zero normals
     and is not pushed, or the wall right behind it would hide it. (round 5) Not pushed near the floor (under 10-25 cm) or near the room's walls (OLR, the room you
     are in, set by updSky): there the floor or wall behind ate the true outer edge of a rug, a sofa's base or a wardrobe's side */
  OL.onBeforeCompile=sh=>{sh.uniforms.olR=OLR;sh.uniforms.olK=OLK;sh.vertexShader='uniform vec4 olR;uniform float olK;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n  vec3 wp=(modelMatrix*vec4(transformed,1.0)).xyz;float dw=min(min(wp.x-olR.x,olR.z-wp.x),min(wp.z-olR.y,olR.w-wp.z));\n  mvPosition.xyz+=normalize(mvPosition.xyz)*0.03*olK*smoothstep(.1,.25,wp.y)*smoothstep(.05,.15,dw)*step(.25,dot(normal,normal));gl_Position=projectionMatrix*mvPosition;');};
  /* people's ink shells sit a hair behind the surfaces, so thin slivers can't poke through hair and faces (no shimmer) */
  OLP=new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2});TOONVC=new THREE.MeshToonMaterial({color:'#ffffff',vertexColors:true,gradientMap:GRAD});TOONVC.onBeforeCompile=SHADE_FIX;   /* (run 4 finish: the baked pieces, most walls, too: without it their shadow test still drew the noon streaks) */
  OLC=new THREE.MeshBasicMaterial({color:'#6d5fa0',side:THREE.BackSide,fog:false});
  WIN=toon({color:'#9fd4f2',emissive:new THREE.Color('#ffc66b'),emissiveIntensity:0});SWIN=toon({color:'#9fd4f2',emissive:new THREE.Color('#ffc66b'),emissiveIntensity:0});WINM=WIN;   /* SWIN: shop glass, dim at night while closed */
  LAMP=toon({color:'#fff6d6',emissive:new THREE.Color('#ffd27a'),emissiveIntensity:0});
  WATER=toon({color:'#7fd8ff',emissive:new THREE.Color('#3aa6e0'),emissiveIntensity:.3,transparent:true,opacity:.9});
  PANE=new THREE.MeshBasicMaterial({color:'#ffffff',map:paneAtlas()});PANE.userData.uv=1;PANE.userData.n={value:0};
  /* 🪟 glass, not a painting (25 Nov, the owner): the picture lies far behind the pane, so it slides against the frame as you move or look (worked out in the shader from where
     the camera is, nothing per window in the game loop); on the pane itself a cool tint, two soft sheen streaks that slide a little with the view, a brighter top, the frame's
     shade along the inner edge, paler when seen from the side, and at night a faint warm glow of the room low on the glass (paneN: how much night, set by updSky) */
  PANE.onBeforeCompile=sh=>{sh.uniforms.paneN=PANE.userData.n;   /* (the camera's place comes from viewMatrix: three sets no cameraPosition for this kind of material) */
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 pane;varying vec3 vPane;').replace('#include <uv_vertex>',`#include <uv_vertex>
      {vec3 wp=(modelMatrix*vec4(position,1.)).xyz,wn=normalize(mat3(modelMatrix)*normal),vt=viewMatrix[3].xyz,dv=wp+vec3(dot(viewMatrix[0].xyz,vt),dot(viewMatrix[1].xyz,vt),dot(viewMatrix[2].xyz,vt));
       vec2 t=clamp(vec2(dot(dv.xz,vec2(wn.z,-wn.x)),dv.y)/max(-dot(dv,wn),.6),-1.3,1.3),c0=floor(vUv*4.)*.25;
       vUv=clamp(vUv+t*vec2(.049,.098),c0+.003,c0+.247);vPane=vec3(pane,t.x);}`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPane;uniform float paneN;').replace('#include <map_fragment>',`#include <map_fragment>
      {vec2 q=vPane.xy;float e=min(min(q.x,1.-q.x),min(q.y,1.-q.y)),d=q.x*.8+q.y*.55-vPane.z*.22,day=1.-.75*paneN;vec3 c=diffuseColor.rgb*vec3(.93,.975,1.);
       c=mix(c,vec3(.86,.94,1.)*(1.-.8*paneN),clamp(abs(vPane.z)*.22,0.,.3));
       c+=day*((1.-smoothstep(0.,.09,abs(d-.45)))*.14+(1.-smoothstep(0.,.035,abs(d-.64)))*.1+.05*smoothstep(.55,1.,q.y));
       c+=vec3(1.,.74,.42)*paneN*.2*(1.-smoothstep(0.,.42,length((q-vec2(.5-vPane.z*.12,.16))*vec2(1.,1.5))));
       diffuseColor.rgb=c*(1.-.28*(1.-smoothstep(0.,.09,e)));}`);};   /* 🖼️ windows inside show a painted storybook view of outside (24 Nov, owner) */
  GLOW=new THREE.MeshBasicMaterial({color:'#fff3c4'});
  CLOUD=new THREE.ShaderMaterial({uniforms:{top:{value:new THREE.Color('#ffffff')},bot:{value:new THREE.Color('#dde4f0')}},   /* ☁️ soft puffs (run 4, item 18): a gentle top-to-bottom shade set by updSky, no outline, no hard dark faces */
    vertexShader:'varying float vy;void main(){vy=normalize(mat3(modelMatrix)*normal).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:'uniform vec3 top,bot;varying float vy;void main(){gl_FragColor=vec4(mix(bot,top,smoothstep(-.55,.75,vy)),1.0);}',fog:false});
}

/* ---- primitive builders: y is the bottom unless o.center; every solid gets an ink outline hull ---- */
const OT=.03;
const SNOW_GROUND=1,SNOW_CROWN=2,SNOW_DUST=4,SNOW_SAND=6,SNOW_HILL=7,SNOW_DECK=8,SNOW_GARDEN=9,SNOW_PALM=10;
const WINTER_SNOW={level:{value:0},patches:null,surfaces:null,caps:null};
function snowPatches(){
  // Periodic value noise makes the same rounded drifts at the same world coordinates.
  const size=128,r=seeded(120326),data=new Uint8Array(size*size*4);
  const octave=(cells)=>{
    const grid=Float32Array.from({length:cells*cells},()=>r());
    const at=(x,z)=>grid[((z+cells)%cells)*cells+(x+cells)%cells];
    return (x,z)=>{
      const u=x*cells/size,v=z*cells/size,i=Math.floor(u),j=Math.floor(v);
      const a=u-i,b=v-j,tx=a*a*(3-2*a),tz=b*b*(3-2*b);
      return lerp(lerp(at(i,j),at(i+1,j),tx),lerp(at(i,j+1),at(i+1,j+1),tx),tz);
    };
  };
  const broad=octave(17),fine=octave(43);
  for(let z=0;z<size;z++)for(let x=0;x<size;x++)data[(z*size+x)*4]=255*(.78*broad(x,z)+.22*fine(x,z));
  const map=new THREE.DataTexture(data,size,size,THREE.RGBAFormat);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.generateMipmaps=true;map.minFilter=THREE.LinearMipmapLinearFilter;map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}
function snowMaterial(material,kind){
  const snow=WINTER_SNOW;
  snow.patches||=snowPatches();
  const coat=kind==='cap'?'snowLip':kind==='mixed'?'snowCoat':kind==='sand'?'6.0':kind==='garden'?'9.0':'1.0';
  material.customProgramCacheKey=()=>SHADE_FIX.toString()+':winter-'+kind;
  material.onBeforeCompile=shader=>{
    SHADE_FIX(shader);
    shader.uniforms.winterLevel=snow.level;
    shader.uniforms.winterPatches={value:snow.patches};
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      varying vec4 winterSurface;
      uniform float winterLevel;
      ${kind==='cap'?'attribute float snowLift, snowLip;':kind==='mixed'?'attribute float snowCoat;':''}
      ${kind==='garden'?'varying vec2 winterBedUV;':''}
    `).replace('#include <begin_vertex>',`#include <begin_vertex>
      vec4 winterPosition=vec4(transformed,1.0);
      vec3 winterNormal=normal;
      #ifdef USE_INSTANCING
        winterPosition=instanceMatrix*winterPosition;
        winterNormal=mat3(instanceMatrix)*winterNormal;
      #endif
      vec3 winterWorld=(modelMatrix*winterPosition).xyz;
      winterSurface=vec4(winterWorld.xz,normalize(mat3(modelMatrix)*winterNormal).y,${coat});
      ${kind==='garden'?'winterBedUV=uv;':''}
      ${kind==='cap'?'transformed.y+=snowLift*(0.30+0.70*winterLevel);':''}
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
      varying vec4 winterSurface;
      uniform float winterLevel;
      uniform sampler2D winterPatches;
      ${kind==='garden'?'varying vec2 winterBedUV;':''}
    `).replace('#include <color_fragment>',`#include <color_fragment>
      float deepSnow=smoothstep(0.69,0.90,winterLevel),snowWeight=0.0;
      if(winterSurface.w>0.5&&winterLevel>0.0){
        float up=clamp(winterSurface.z,0.0,1.0);
        vec3 blueSnow=vec3(0.839,0.886,0.941);
        vec3 whiteSnow=vec3(0.949,0.965,0.984);
        ${kind==='cap'?`
          float drift=texture2D(winterPatches,winterSurface.xy/56.0).r;
          if(drift>mix(0.36,1.08,winterLevel))discard;
          float lip=winterSurface.w,ink=smoothstep(1.87,1.99,lip);
          float edge=smoothstep(0.75,1.82,lip)*0.82;
          vec3 top=mix(whiteSnow,whiteSnow*vec3(0.94,0.96,1.0),deepSnow);
          vec3 snowColor=mix(top,blueSnow*mix(1.0,0.92,deepSnow),max(edge,deepSnow*(1.0-up)*0.84));
          diffuseColor.rgb=mix(snowColor,vec3(0.29,0.32,0.43),ink);
          snowWeight=deepSnow*(1.0-ink);
        `:`
          float coat=winterSurface.w,surface=floor(coat+0.001);
          float shape=(coat-surface)/0.9;
          float scale=surface==7.0?128.0:surface==6.0||surface==8.0?68.0:31.0;
          float drift=texture2D(winterPatches,winterSurface.xy/scale).r;
          vec3 snowColor=mix(blueSnow,whiteSnow,smoothstep(0.0,0.93,up));
          float cover;
          if(surface==6.0){
            float buildUp=clamp((winterLevel-0.34)/0.58,0.0,1.0);
            float spread=0.28+0.78*buildUp*buildUp*buildUp;
            cover=smoothstep(drift-.13,drift+.13,spread);
            snowColor=mix(blueSnow*0.90,whiteSnow,0.18+0.58*smoothstep(0.17,0.86,drift));
            vec3 settled=mix(blueSnow*0.88,whiteSnow*vec3(0.94,0.98,1.0),0.12+0.76*drift);
            snowColor=mix(snowColor,settled,deepSnow);
          }else if(surface==7.0){
            // A continuous pale coat on the hills, with bluer slopes and no hard patch boundaries.
            float crown=smoothstep(0.43,0.99,up);
            float dust=0.12+0.20*crown+0.075*drift;
            cover=mix(dust,1.0,smoothstep(0.52,0.91,winterLevel));
            snowColor=mix(blueSnow*0.88,whiteSnow,crown*0.88);
            float ridge=smoothstep(0.70,0.99,0.82*shape+0.18*up);
            vec3 slope=mix(blueSnow*vec3(0.70,0.79,0.91),whiteSnow*vec3(0.94,0.97,1.0),ridge);
            snowColor=mix(snowColor,slope,deepSnow);
          }else if(surface==8.0){
            // Snow stays near the edges of the deck. The walking line has even, light dust.
            float depth=smoothstep(0.48,0.91,winterLevel),edge=abs(shape*2.0-1.0);
            float bank=mix(1.02,0.65,depth)+0.06*(drift-0.5);
            float rim=smoothstep(bank,bank+0.16,edge);
            cover=mix(0.14*depth,0.96,rim)*smoothstep(0.08,0.86,up);
            snowColor=mix(blueSnow*0.91,whiteSnow*vec3(0.94,0.97,1.0),rim*0.68);
          }else if(surface==10.0){
            // A narrow dusting on the upper ribs, with the green fronds showing underneath.
            float rib=smoothstep(0.52,0.88,shape)*smoothstep(0.10,0.68,up);
            cover=rib*mix(0.26,0.93,smoothstep(0.46,0.93,winterLevel));
            snowColor=mix(blueSnow,whiteSnow,smoothstep(0.38,0.94,up));
          }else{
            cover=smoothstep(drift-.055,drift+.055,mix(-.03,1.08,winterLevel));
            if(coat<1.5||surface==9.0)cover=mix(cover,1.0,smoothstep(0.76,0.89,winterLevel));
            else{
              float top=up*.64+shape*.36;
              cover*=smoothstep(.64-.32*winterLevel,.77-.32*winterLevel,top);
              if(coat>=4.0)cover*=.30;
            }
            if(surface==9.0){
              float edge=1.0;
              ${kind==='garden'?`vec2 margin=min(winterBedUV,1.0-winterBedUV);
                edge=smoothstep(0.0,0.17,min(margin.x,margin.y));`:''}
              snowColor=mix(blueSnow*0.90,whiteSnow,0.50*smoothstep(0.25,0.83,drift)+0.50*edge);
              float crown=${kind==='garden'?'edge*(0.78+0.22*drift)':'0.34+0.42*drift'};
              vec3 settled=mix(blueSnow*vec3(0.85,0.90,0.98),whiteSnow*vec3(0.94,0.97,1.0),crown);
              snowColor=mix(snowColor,settled,deepSnow);
              cover*=smoothstep(0.20,0.75,up);
            }
          }
          ${kind==='ground'?'cover*=smoothstep(0.20,0.75,up);':''}
          diffuseColor.rgb=mix(diffuseColor.rgb,snowColor,cover);
          snowWeight=deepSnow*cover;
        `}
      }
      ${kind==='cap'?'else discard;':''}
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <tonemapping_fragment>',`
      ${kind==='cap'?'gl_FragColor.rgb*=mix(1.18,1.0,smoothstep(1.85,2.0,winterSurface.w));':''}
      // Roll off strong direct light before it clips the snow to white. Leave moonlight intact.
      float bright=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
      float excess=max(0.0,bright-0.82);
      if(snowWeight>0.0&&excess>0.0){
        float soft=0.82+0.162*excess/(excess+0.095);
        gl_FragColor.rgb*=mix(1.0,min(1.0,soft/bright),snowWeight);
      }
      #include <tonemapping_fragment>
    `);
  };
  return material;
}
function snowGroundMaterial(material,kind='ground'){return SEASON==='winter'?snowMaterial(material,kind):material;}
function snowMark(mesh,kind){if(kind&&SEASON==='winter')mesh.userData.snowCoat=kind;return mesh;}
/* Trace the roof's upper faces and add a single overhanging lip around the perimeter. */
function snowRoof(mesh,depth,parent=mesh.parent,drop=0){
  if(SEASON!=='winter')return;
  const snow=WINTER_SNOW;
  if(!snow.caps){snow.caps=snowMaterial(toon({}),'cap');snow.caps.userData.snowCap=true;}
  mesh.updateMatrix();
  const g=mesh.geometry,positions=g.attributes.position,index=g.index;
  const faces=[],edges=new Map(),rim=new Map();
  const points=[],normals=[],heights=[],lips=[];
  const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),n=new THREE.Vector3(),d=new THREE.Vector3();
  const key=v=>[v.x,v.y,v.z].map(x=>Math.round(x*10000)).join(',');
  const vertex=(v,normal,lift,lip)=>{
    points.push(v.x,v.y+.003,v.z);normals.push(normal.x,normal.y,normal.z);heights.push(lift);lips.push(lip);
  };
  const edge=(u,v)=>{
    const x=key(u),y=key(v),id=x<y?x+'|'+y:y+'|'+x;
    if(edges.has(id))edges.delete(id);
    else edges.set(id,[u,v,x,y]);
  };
  const count=index?index.count:positions.count;
  for(let i=0;i<count;i+=3){
    a.fromBufferAttribute(positions,index?index.getX(i):i).applyMatrix4(mesh.matrix);
    b.fromBufferAttribute(positions,index?index.getX(i+1):i+1).applyMatrix4(mesh.matrix);
    c.fromBufferAttribute(positions,index?index.getX(i+2):i+2).applyMatrix4(mesh.matrix);
    n.subVectors(b,a).cross(d.subVectors(c,a)).normalize();
    if(n.y<=.20)continue;
    const A=a.clone(),B=b.clone(),C=c.clone();
    faces.push([A,B,C,n.clone()]);edge(A,B);edge(B,C);edge(C,A);
  }
  if(!faces.length)return;
  for(const [u,v,x,y] of edges.values()){
    n.set(u.z-v.z,0,v.x-u.x).normalize();
    for(const id of [x,y]){
      if(rim.has(id))rim.get(id).add(n);else rim.set(id,n.clone());
    }
  }
  for(const out of rim.values())out.normalize().multiplyScalar(depth*.48);
  const extended=v=>{const out=rim.get(key(v));return out?v.clone().add(out):v;};
  for(const [A,B,C,normal] of faces){
    vertex(extended(A),normal,depth,.65);vertex(extended(B),normal,depth,.65);vertex(extended(C),normal,depth,.65);
  }
  const down=new THREE.Vector3(0,-1,0);
  for(const [u,v] of edges.values()){
    n.set(u.z-v.z,0,v.x-u.x).normalize();
    if(n.lengthSq()<.5)continue;
    const U=extended(u),V=extended(v),A=U.clone(),B=V.clone();
    A.y-=drop;B.y-=drop;
    vertex(A,n,0,2);vertex(B,n,0,2);vertex(U,n,depth,.65);
    vertex(B,n,0,2);vertex(V,n,depth,.65);vertex(U,n,depth,.65);
    // The thin underside makes the white eave visible from the street.
    vertex(A,down,0,1.77);vertex(u,down,0,1.12);vertex(B,down,0,1.77);
    vertex(u,down,0,1.12);vertex(v,down,0,1.12);vertex(B,down,0,1.77);
  }
  const cap=new THREE.BufferGeometry();
  cap.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  cap.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  cap.setAttribute('snowLift',new THREE.Float32BufferAttribute(heights,1));
  cap.setAttribute('snowLip',new THREE.Float32BufferAttribute(lips,1));
  cap.computeBoundingSphere();cap.boundingSphere.radius+=depth;
  const top=new THREE.Mesh(cap,snow.caps);top.receiveShadow=true;parent.add(top);
}
function snowCanopy(g,w,h,d,x,y,z,rx,rz,depth){
  if(SEASON!=='winter')return;
  const guide=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat('#ffffff'));
  guide.position.set(x,y,z);guide.rotation.set(rx,0,rz);snowRoof(guide,depth,g);guide.geometry.dispose();
}
function place(g,m,o,x,y,z){m.position.set(x,y,z);if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;if(o.rz)m.rotation.z=o.rz;if(o.s)m.scale.set(o.s[0],o.s[1],o.s[2]);g.add(m);return snowMark(m,o.snow);}
function hull(g,geo,m,o){const h=new THREE.Mesh(geo,o.olMat||OL);h.position.copy(m.position);h.rotation.copy(m.rotation);h.scale.copy(m.scale);g.add(h);return h;}
function box(g,w,h,d,c,x=0,y=0,z=0,o={}){const m=place(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),o.mat||mat(c)),o,x,o.center?y:y+h/2,z);if(o.ol!==false){const t=o.ol||OT;hull(g,new THREE.BoxGeometry(w+2*t,h+2*t,d+2*t),m,o);}if(o.cap)snowRoof(m,o.cap,g,o.capDrop);return m;}
function cyl(g,rt,rb,h,c,x=0,y=0,z=0,o={}){const n=o.seg||14;const m=place(g,new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),o.mat||mat(c)),o,x,o.center?y:y+h/2,z);if(o.ol!==false){const t=o.ol||OT;hull(g,new THREE.CylinderGeometry(rt+t,rb+t,h+2*t,n),m,o);}if(o.cap)snowRoof(m,o.cap);return m;}
function sph(g,r,c,x=0,y=0,z=0,o={}){const a=o.ws||14,b=o.hs||10,G=(q)=>o.top?new THREE.SphereGeometry(q,a,o.top,0,TAU,0,Math.PI*o.top/b):new THREE.SphereGeometry(q,a,b);const m=place(g,new THREE.Mesh(G(r),o.mat||mat(c)),o,x,y,z);if(o.top)m.userData.snowLow=-r;if(o.ol!==false){const t=o.ol||OT;hull(g,G(r+t),m,o);}return m;}   /* (o.top: only the top o.top rows of the hs rows, the same points as the whole ball; hunt lag 6 Dec: the far hills' buried halves. snowLow: winter snow still measured from the whole ball's bottom, hunt r42 B01) */
function cone(g,r,h,c,x=0,y=0,z=0,o={}){const n=o.seg||12;const m=place(g,new THREE.Mesh(new THREE.ConeGeometry(r,h,n),o.mat||mat(c)),o,x,o.center?y:y+h/2,z);if(o.ol!==false){const t=o.ol||OT;hull(g,new THREE.ConeGeometry(r+t*1.6,h+t*3,n),m,o);}if(o.cap)snowRoof(m,o.cap);return m;}
function flat(g,w,d,c,x,y,z,o={}){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),o.mat||mat(c));m.rotation.x=-Math.PI/2;if(o.ry)m.rotation.z=o.ry;m.position.set(x,y,z);g.add(m);return snowMark(m,o.snow);}
function disc(g,r,c,x,y,z,o={}){const m=new THREE.Mesh(new THREE.CircleGeometry(r,o.seg||28),o.mat||mat(c));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);g.add(m);return snowMark(m,o.snow);}
function prismGeo(len,base,height,t=0){const s=new THREE.Shape(),b=base/2+t*1.8;s.moveTo(-b,-t);s.lineTo(b,-t);s.lineTo(0,height+t*1.8);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:len+2*t,bevelEnabled:false});g.rotateY(Math.PI/2);g.translate(-(len/2+t),0,0);return g;}
function starGeo(r,t,d){const s=new THREE.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,q=(i%2?r*.45:r)+t,x=Math.cos(a)*q,y=Math.sin(a)*q;if(i)s.lineTo(x,y);else s.moveTo(x,y);}s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:d+2*t,bevelEnabled:false});g.translate(0,0,-(d/2+t));return g;}
/* the holiday tree's outline: its three cones' radius at a height (the furniture's own size; the town's big tree is it scaled up) */
function xmasProf(y){let r=0;for(const [cy,cr,ch] of [[.25,.5,.7],[.65,.4,.6],[1.0,.28,.5]])if(y>=cy&&y<=cy+ch)r=Math.max(r,cr*(1-(y-cy)/ch));return r;}
const STARM=new THREE.MeshBasicMaterial({color:'#ffd45c',fog:false});   /* ⭐ a star shines by itself (run 4, stage 3: the tree's star was dark at night) */
function starOn(g,x,y,z,r,c){for(const ry of[0,Math.PI/2]){const m=new THREE.Mesh(starGeo(r,0,r*.22),c?mat(c):STARM);m.position.set(x,y,z);m.rotation.y=ry;g.add(m);hull(g,starGeo(r,r*.1,r*.22),m,{});}}   /* ⭐ two crossed flat stars: a star from every side (run 4, stage 3) */
function prism(g,len,base,height,c,x,y,z,o={}){const m=place(g,new THREE.Mesh(prismGeo(len,base,height),o.mat||mat(c)),o,x,y,z);if(o.ol!==false)hull(g,prismGeo(len,base,height,o.ol||OT),m,o);if(o.cap)snowRoof(m,o.cap);return m;}

/* ---- merge all static meshes of a group into one mesh per material (few draw calls on iPad) ---- */
function bake(root,shadow=true,chunk=0,frame=null,clip=0){const _v=new THREE.Vector3();   /* frame: bake the shapes in that object's frame (the merged piece sits in root, moved back by the frame's offset: 24 Nov, the horse's joints look exactly as before) */
  root.updateMatrixWorld(true);
  const inv=new THREE.Matrix4().copy((frame||root).matrixWorld).invert(),rel=frame?new THREE.Matrix4().copy(root.matrixWorld).invert().multiply(frame.matrixWorld):null;
  const buckets=new Map(),kill=[];
  root.traverse(o=>{
    if(!o.isMesh||o.userData.keep)return;
    for(let p=o.parent;p&&p!==root;p=p.parent)if(p.userData.keep)return;
    const src=o.geometry.index?o.geometry.toNonIndexed():o.geometry;
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',src.attributes.position.clone());
    g.setAttribute('normal',src.attributes.normal.clone());
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));if(o.material.userData.uv){g.setAttribute('uv',src.attributes.uv.clone());g.setAttribute('pane',src.attributes.pane.clone());}   /* (the painted window views keep their picture when baked) */
    const coat=o.userData.snowCoat,hasColors=o.userData.frostTips||o.material===WINTER_SNOW.surfaces,vc=!!o.material.userData.plain||hasColors;
    if(vc){
      const p=src.attributes.position,n=p.count,c=o.material.color;
      if(hasColors)g.setAttribute('color',src.attributes.color.clone());
      else{const C=new Float32Array(n*3);for(let i=0;i<n;i++){C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b;}g.setAttribute('color',new THREE.BufferAttribute(C,3));}
      if(src.attributes.snowCoat)g.setAttribute('snowCoat',src.attributes.snowCoat.clone());
      else if(coat){
        const weights=new Float32Array(n);
        if(coat===SNOW_GROUND||coat===SNOW_SAND||coat===SNOW_GARDEN)weights.fill(coat);
        else{
          if(!src.boundingBox)src.computeBoundingBox();
          const across=coat===SNOW_DECK,axis=across?'z':'y';
          const low=!across&&o.userData.snowLow!=null?o.userData.snowLow:src.boundingBox.min[axis],range=Math.max(.001,src.boundingBox.max[axis]-low);
          for(let i=0;i<n;i++)weights[i]=coat+.9*((across?p.getZ(i):p.getY(i))-low)/range;
        }
        g.setAttribute('snowCoat',new THREE.BufferAttribute(weights,1));
      }
    }
    if(src.attributes.snowLift){g.setAttribute('snowLift',src.attributes.snowLift.clone());g.setAttribute('snowLip',src.attributes.snowLip.clone());}
    let k=vc?'vc':o.material.uuid;if(chunk){o.getWorldPosition(_v);k+=':'+Math.floor(_v.x/chunk)+','+Math.floor(_v.z/chunk);}
    if(!buckets.has(k))buckets.set(k,{m:vc?TOONVC:o.material,l:[],vc});
    buckets.get(k).l.push(g);kill.push(o);
  });
  for(const o of kill){o.parent.remove(o);o.geometry.dispose();}
  const out=[];
  for(let {m,l,vc} of buckets.values()){
    const spans=[];
    if(clip&&!m.transparent&&!m.userData.snowCap){const cells=new Map();for(const g of l){g.computeBoundingBox();const b=g.boundingBox,k=Math.floor((b.min.z+b.max.z)/(2*clip))*100+Math.floor((b.min.x+b.max.x)/(2*clip));if(!cells.has(k))cells.set(k,[]);cells.get(k).push(g);}
      l=[];let start=0;for(const k of [...cells.keys()].sort((a,b)=>a-b)){const box=new THREE.Box3(),items=cells.get(k);let end=start;for(const g of items){box.union(g.boundingBox);end+=g.attributes.position.count;l.push(g);}spans.push({box,start,end});start=end;}}
    let n=0;for(const g of l)n+=g.attributes.position.count;
    const seasonal=vc&&l.some(g=>g.attributes.snowCoat);
    const coat=seasonal?new Float32Array(n):null,lift=m.userData.snowCap?new Float32Array(n):null,lip=lift?new Float32Array(n):null;
    if(seasonal){
      WINTER_SNOW.surfaces||=snowMaterial(TOONVC.clone(),'mixed');
      m=WINTER_SNOW.surfaces;
    }
    const P=new Float32Array(n*3),N=new Float32Array(n*3),Cc=vc?new Float32Array(n*3):null,U=m.userData.uv?new Float32Array(n*2):null,U2=U?new Float32Array(n*2):null;let off=0;
    for(const g of l){P.set(g.attributes.position.array,off*3);N.set(g.attributes.normal.array,off*3);if(Cc)Cc.set(g.attributes.color.array,off*3);if(U){U.set(g.attributes.uv.array,off*2);U2.set(g.attributes.pane.array,off*2);}if(coat&&g.attributes.snowCoat)coat.set(g.attributes.snowCoat.array,off);if(lift){lift.set(g.attributes.snowLift.array,off);lip.set(g.attributes.snowLip.array,off);}off+=g.attributes.position.count;g.dispose();}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('normal',new THREE.BufferAttribute(N,3));if(Cc)geo.setAttribute('color',new THREE.BufferAttribute(Cc,3));if(U){geo.setAttribute('uv',new THREE.BufferAttribute(U,2));geo.setAttribute('pane',new THREE.BufferAttribute(U2,2));}geo.computeBoundingSphere();
    if(coat)geo.setAttribute('snowCoat',new THREE.BufferAttribute(coat,1));
    if(lift){geo.setAttribute('snowLift',new THREE.BufferAttribute(lift,1));geo.setAttribute('snowLip',new THREE.BufferAttribute(lip,1));geo.boundingSphere.radius+=.25;}
    const mesh=new THREE.Mesh(geo,m);const isOL=m.side===THREE.BackSide;if(rel)rel.decompose(mesh.position,mesh.quaternion,mesh.scale);
    clipDrawRanges(mesh,spans);
    mesh.castShadow=shadow&&!isOL&&!m.transparent&&!m.userData.snowCap;mesh.receiveShadow=!isOL;root.add(mesh);out.push(mesh);
  }
  return out;
}

/* The camera gets a conservative range. Shadows and the next camera start with the whole mesh. */
function clipDrawRanges(mesh,spans){if(spans.length<2)return;const geo=mesh.geometry,F=new THREE.Frustum(),M=new THREE.Matrix4(),n=geo.attributes.position.count;
  mesh.onBeforeRender=(r,s,cam)=>{F.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(mesh.matrixWorld));let lo=n,hi=0;for(const q of spans)if(F.intersectsBox(q.box)){lo=Math.min(lo,q.start);hi=q.end;}geo.setDrawRange(lo,Math.max(0,hi-lo));};
  mesh.onAfterRender=()=>geo.setDrawRange(0,Infinity);}
/* ---- text: name tags, signs, floating numbers ---- */
function rr(x,X,Y,W,H,R){R=Math.min(R,H/2,W/2);x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath();}
function textCanvas(text,o={}){
  const size=o.size||44,pad=o.pad??20,bw=o.bw??6;
  const c=document.createElement('canvas'),x=c.getContext('2d');
  const f=`800 ${size}px ${FONT}`;x.font=f;
  const ink=inkOf(text,f,'middle'),tw=Math.max(Math.ceil(ink.w),4);   /* the pixels the text really covers (run 4, job 5: an emoji can draw wider than it measures) */
  c.width=tw+pad*2+bw*2;c.height=Math.ceil(size*1.36)+bw*2;
  x.font=f;x.textAlign='left';x.textBaseline='middle';
  if(o.bg!==null){x.fillStyle=o.bg||'#fff7fb';rr(x,bw/2,bw/2,c.width-bw,c.height-bw,999);x.fill();if(bw){x.lineWidth=bw;x.strokeStyle=o.border||'#3d2c5e';x.stroke();}}
  const ty=c.height/2+size*.07;
  const tx=c.width/2-ink.cx;if(o.stroke){x.lineJoin='round';x.lineWidth=o.strokeW||10;x.strokeStyle=o.stroke;x.strokeText(text,tx,ty);}
  x.fillStyle=o.fg||'#3d2c5e';x.fillText(text,tx,ty);
  return c;
}
/* 💬 a two-line bubble: the same pill style, rounder corners; lines centred by their inked pixels like textCanvas (run 4 finish) */
function textCanvas2(lines,o={}){const size=o.size||44,pad=o.pad??20,bw=o.bw??6,lh=size*1.18,c=document.createElement('canvas'),x=c.getContext('2d'),f=`800 ${size}px ${FONT}`;x.font=f;
  const inks=lines.map(t=>inkOf(t,f,'middle')),tw=Math.max(4,...inks.map(k=>Math.ceil(k.w)));c.width=tw+pad*2+bw*2;c.height=Math.ceil(lh*lines.length+size*.36)+bw*2;
  x.font=f;x.textAlign='left';x.textBaseline='middle';x.fillStyle=o.bg||'#fff7fb';rr(x,bw/2,bw/2,c.width-bw,c.height-bw,size*.62);x.fill();if(bw){x.lineWidth=bw;x.strokeStyle=o.border||'#3d2c5e';x.stroke();}
  x.fillStyle=o.fg||'#3d2c5e';lines.forEach((t,i)=>x.fillText(t,c.width/2-inks[i].cx,bw+size*.18+lh*(i+.5)+size*.07));return c;}
function spriteOf(c,h){const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false}));s.scale.set(h*c.width/c.height,h,1);s.userData.keep=1;s.onBeforeRender=uiphSprHide;return s;}
function label(text,h=.3,o){const s=spriteOf(textCanvas(text,o),h);if(h<=.45&&!(o&&o.fit===false)){s.userData.w0=s.scale.x;s.userData.h0=h;s.onBeforeRender=tagFit;}return s;}
/* 🏷️ name tags and bubbles: never taller on screen than a HUD button (close up they grew huge and covered the buttons),
   and they fade away when you stand right next to someone, and when they are too far away to read (a line under 15 px tall; gone under 11 px: run 4 finish,
   far tags piled into unreadable stacks, and a far grandma's bubble, drawn over everything, sat on a near face). Worked out just before drawing: no extra drawing work */
let UIPH_HIDE=false;
/* world sprites (floating words, marks, sparkles) wait while the phone or the bag is open */
function uiphSprHide(){const u=this.userData;if(UIPH_HIDE){if(u.op0==null)u.op0=this.material.opacity;this.material.opacity=0;}else if(u.op0!=null){this.material.opacity=u.op0;u.op0=null;}}
   /* (UI PHONE, 6 Dec) speech bubbles wait while the phone or the backpack is open */
function tagFit(r,sc,cam){const u=this.userData,e=this.matrixWorld.elements,c=cam.matrixWorld.elements,d=Math.max(.05,Math.hypot(e[12]-c[12],e[13]-c[13],e[14]-c[14]));
  const nat=u.h0*innerHeight/(2*d*Math.tan((cam.fov||70)*Math.PI/360)),mx=clamp(Math.min(innerWidth,innerHeight)*.065,26,48)*(u.lines||1),k=nat>mx?mx/nat:1;
  if(k!==u.k){u.k=k;this.scale.set(u.w0*k,u.h0*k,1);this.updateMatrix();if(this.parent)this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);}
  const ln=nat/(u.lines||1);this.material.opacity=Math.min(d<1.4?clamp((d-.95)/.45,0,1):1,clamp((ln-11)/4,0,1));
  if(u.top===undefined)u.top=!this.material.depthTest;if(u.top)this.material.depthTest=d>10||ln<15;if(u.bub)bubDodge(this,cam);if(UIPH_HIDE)this.material.opacity=0;}   /* (run 4 finish: one drawn over everything, a grandma's bubble or a photo family's tag, is so only within 10 m and while it can be read: further, a wall in front hides it; a far grandma's bubble floated over the bus shelter, she stood behind it) */
/* 🏠 a house's name label on Friends Lane: it fades out far away (with many friends online the far labels piled up)
   and slides down from under the HUD (the clock, the buttons, the map column) onto its house */
function laneTagR(r,sc,cam){const e=this.matrixWorld.elements,c=cam.matrixWorld.elements,d=Math.hypot(e[12]-c[12],e[14]-c[14]);   /* (along the ground: a six-floor house's tag hangs 24 m up and faded out from anywhere the whole house shows; run 4, stage 3) */
  this.material.opacity=clamp((34-d)/8,0,1);hudDodge(this,cam);}
const HUDK={f:-1,r:[]},_hv=new THREE.Vector3(),_hw=new THREE.Vector3();
function hudRects(){const f=renderer.info.render.frame;if(HUDK.f===f)return HUDK.r;HUDK.f=f;const R=HUDK.r;R.length=0;   /* (looked up once per drawn frame) */
  if(!$('hud').hidden){for(const el of $('left').children){const b=boxOf(el);if(b)R.push(b);}for(const id of['topbtns','updBtn']){const b=boxOf($(id));if(b)R.push(b);}
    const t=hudLow();if(t)R.push({left:-1e4,right:1e4,top:-1e4,bottom:t});}   /* (the whole top row band, and above the screen's top) */
  return R;}
function hudDodge(s,cam){s.center.y=.5;s.material.depthTest=true;if(s.material.opacity<=0)return;const R=hudRects();if(!R.length)return;
  _hv.setFromMatrixPosition(s.matrixWorld);const z=-_hw.copy(_hv).applyMatrix4(cam.matrixWorldInverse).z;if(z<.2)return;_hv.project(cam);
  const W=innerWidth,H=innerHeight,f=H/(2*Math.tan(cam.fov*Math.PI/360)),h=s.scale.y*f/z,w=s.scale.x*f/z,x=(_hv.x+1)/2*W,y=(1-_hv.y)/2*H;let dn=0;
  if(x+w/2<0||x-w/2>W||y+h/2<0||y-h/2>H)return;   /* (off the screen anyway) */
  for(let n=0;n<4;n++){let more=0;for(const b of R)if(x+w/2>b.left&&x-w/2<b.right&&y-h/2+dn<b.bottom+4&&y+h/2+dn>b.top){dn=b.bottom+4-(y-h/2);more=1;}if(!more)break;}
  if(dn>Math.max(h*2.5,H*.22))s.material.opacity=0;else if(dn>0){s.center.y=.5+dn/h;s.material.depthTest=false;}}   /* (moved down onto its house: drawn on top of it; too far under the HUD: not shown) */
/* 💬 a speech bubble slides sideways, still over its speaker (who stays inside it, at worst near its end), to stay clear of the map and notepad
   column, the buttons and the screen's edges (run 4 finish: a grandma's bubble ran under the corner map: "eding the ducks is the best part of my day.") */
function bubDodge(s,cam){const u=s.userData;if(u.cy0===undefined)u.cy0=s.center.y;s.center.x=.5;s.center.y=u.cy0;if(s.material.opacity<=0)return;const R=hudRects();
  _hv.setFromMatrixPosition(s.matrixWorld);const z=-_hw.copy(_hv).applyMatrix4(cam.matrixWorldInverse).z;if(z<.2)return;_hv.project(cam);
  const W=innerWidth,H=innerHeight,f=H/(2*Math.tan(cam.fov*Math.PI/360)),h=s.scale.y*f/z,w=s.scale.x*f/z,x=(_hv.x+1)/2*W,y=(1-_hv.y)/2*H;let t=y-h*(1-s.center.y),bt=y+h*s.center.y;
  for(const b of R)if(b.left<-1e3&&t<b.bottom+4){const dn=Math.min(h,b.bottom+4-t);s.center.y=u.cy0+dn/h;t+=dn;bt+=dn;}   /* (run 4 finish: below the top row too: on a sideways phone a bubble ran under the clock chip and the buttons) */
  let lo=6,hi=W-6;for(const b of R)if(b.left>-1e3&&t<b.bottom&&bt>b.top){if(b.left+b.right<W)lo=Math.max(lo,b.right+6);else hi=Math.min(hi,b.left-6);}   /* (the top row's band is not a side: it stays as it is) */
  let cx=.5;if(x-w/2<lo)cx=(x-lo)/w;else if(x+w/2>hi)cx=1-(hi-x)/w;const fr=x<lo||x>hi;
  if(fr&&w>hi-lo&&hi-lo>40){const k=(hi-lo)/w;s.scale.x*=k;s.scale.y*=k;u.k=-1;s.updateMatrix();if(s.parent)s.matrixWorld.multiplyMatrices(s.parent.matrixWorld,s.matrix);cx=x<lo?(x-lo)/(hi-lo):1-(hi-x)/(hi-lo);}   /* (run 4 finish: wider than the space beside the column: drawn smaller to fit; a bubble ran past the screen's edge) */
  s.center.x=fr?cx:clamp(cx,.05,.95);}   /* (run 4 finish: a speaker under the HUD column or off the edge: the bubble clears it all, readable) */
/* 🔤 run 4, job 5 (item 7), the root cause of off-centre and cut-off signs: the text was placed by measureText, but a colour emoji (iPad) can draw wider than it
   measures, so "🏖 To the beach" or "🏰 Knights & castles" slid off centre or past the edge (the test machine had no colour emoji, so the checks never saw it).
   Now every sign, plate and label draws the text once on a scratch canvas, finds the pixels it REALLY covers (inkOf) and scales and centres by those */
let INKC=null;const INKM=new Map();   /* ⏱️ stage-1 check (N15): measuring took 0.4 s a sign on a tablet-like browser (the pixels came back from the graphics chip); now the scratch canvas lives in main memory, the text is measured at 48 px and scaled, and a text is measured once */
function inkBox(x,W,H,bgc){const d=x.getImageData(0,0,W,H).data;let x1=W,y1=H,x2=-1,y2=-1;for(let j=0;j<H;j++){const row=j*W*4;for(let i=0;i<W;i++){const k=row+i*4;if(bgc?Math.abs(d[k]-bgc[0])+Math.abs(d[k+1]-bgc[1])+Math.abs(d[k+2]-bgc[2])>90:d[k+3]>40){if(i<x1)x1=i;if(i>x2)x2=i;if(j<y1)y1=j;if(j>y2)y2=j;}}}return x2<0?null:{x1,y1,x2:x2+1,y2:y2+1};}
/* the ink of a text drawn with this font: its size and its middle, relative to the text's origin (textAlign left, the given baseline) */
function inkOf(text,font,baseline){const key=text+'|'+font+'|'+(baseline||'');const hit=INKM.get(key);if(hit)return hit;
  const S0=parseInt(font.match(/(\d+)px/)[1],10)||40,q=S0>48?S0/48:1,s=Math.round(S0/q),f=q>1?font.replace(/(\d+)px/,s+'px'):font;   /* big text is measured at 48 px and scaled back up */
  const c=INKC||(INKC=document.createElement('canvas')),x=c.getContext('2d',{willReadFrequently:true});x.font=f;const tw=Math.ceil(x.measureText(text).width);
  const W=Math.min(2048,Math.ceil(tw*1.3+s*1.4+24)),H=Math.min(256,Math.ceil(s*2.2));if(c.width!==W||c.height!==H){c.width=W;c.height=H;}
  x.clearRect(0,0,W,H);x.font=f;x.textAlign='left';x.textBaseline=baseline||'alphabetic';x.fillStyle='#000';const ox=Math.floor(s*.6),oy=Math.floor(H*(baseline==='middle'?.5:.66));x.fillText(text,ox,oy);
  const b=inkBox(x,W,H),r=!b?{w:tw*q,h:S0,cx:tw*q/2,cy:baseline==='middle'?0:-S0*.35,x1:0}:{w:(b.x2-b.x1)*q,h:(b.y2-b.y1)*q,cx:((b.x1+b.x2)/2-ox)*q,cy:((b.y1+b.y2)/2-oy)*q,x1:(b.x1-ox)*q};
  if(INKM.size>400)INKM.clear();INKM.set(key,r);return r;}
function signPlane(text,w,h,bg,fg,pad){text=String(text).replace(/️/g,'');   /* 🧹 no hidden character after an emoji: some tablets drew it as a little box (night 3, job 18) */
  const H=160,W=Math.round(H*w/h),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});
  const draw=()=>{x.fillStyle=bg;x.fillRect(0,0,W,H);let s=104,f=()=>`800 ${s}px ${FONT}`,b=inkOf(text,f(),'alphabetic');
    const mx=Math.max(12,W*(pad||.06)),my=Math.max(8,H*.1),k=Math.min((W-2*mx)/(b.w||1),(H-2*my)/(b.h||1),1);if(k<1){s=Math.max(12,Math.floor(s*k));b=inkOf(text,f(),'alphabetic');}   /* a wide margin: inside the sign with room to spare */
    x.font=f();x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle=fg;const tx=W/2-b.cx,ty=H/2-b.cy;x.fillText(text,tx,ty);   /* the ink's middle lands in the sign's middle */
    const bgc=/^#[0-9a-f]{6}$/i.test(bg)?[1,3,5].map(i=>parseInt(bg.slice(i,i+2),16)):null,v=bgc&&inkBox(x,W,H,bgc);   /* second look: only the pixels that really show against the sign's colour (the steam of ☕ is nearly white) decide the middle */
    if(v){const dx=W/2-(v.x1+v.x2)/2,dy=H/2-(v.y1+v.y2)/2;if(Math.abs(dx)>1||Math.abs(dy)>1){x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;x.fillText(text,tx+dx,ty+dy);}}};
  draw();const t=new THREE.CanvasTexture(c);t.anisotropy=4;fontLate(()=>{draw();t.needsUpdate=true;});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.userData.keep=1;m.userData.sign={text,w,h,bg,fg,c};return m;
}
/* 🔤 signs drawn before the round game font arrived are drawn again once it is there (slow internet: the font may come after the town is built) */
let FONTQ=null;
function fontLate(fn){try{if(!document.fonts||document.fonts.check(`800 40px ${FONT}`))return;if(!FONTQ){FONTQ=[];document.fonts.load('800 40px "CozyCoin","Baloo 2"').then(()=>{const q=FONTQ;FONTQ=null;INKM.clear();for(const f of q)try{f();}catch(e){}}).catch(()=>{FONTQ=null;});}FONTQ.push(fn);}catch(e){}}
const FLOATS=[];
function floatText(text,x,y,z,o={}){const s=label(text,o.h||.4,{bg:null,bw:0,pad:14,fg:o.fg||'#3d2c5e',stroke:'#ffffff',strokeW:12,size:50,fit:false});s.position.set(x,y,z);if(o.top){s.material.depthTest=false;s.renderOrder=9;}scene.add(s);FLOATS.push({s,t:0,life:o.life||1.4});}
function updFloats(dt){for(let i=FLOATS.length-1;i>=0;i--){const f=FLOATS[i];f.t+=dt;f.s.position.y+=dt*.55;f.s.material.opacity=1-Math.max(0,(f.t/f.life-.55)*2.2);if(f.t>=f.life){scene.remove(f.s);f.s.material.map.dispose();f.s.material.dispose();FLOATS.splice(i,1);}}}

/* ---- sound ---- */
const SET=Object.assign({look:1,sound:true,gfx:'nice',pad:true,danceLatency:0,danceUp:false},(()=>{try{return JSON.parse(localStorage.getItem('cozytown-settings'))||{};}catch(e){return{};}})());
function saveSet(){try{localStorage.setItem('cozytown-settings',JSON.stringify(SET));}catch(e){}}
let AC=null;
function audioInit(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){AC=null;}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});}
function tone(f,d=.12,type='sine',v=.15,delay=0,f2){if(!AC||!SET.sound)return;try{const t=AC.currentTime+delay,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.03);}catch(e){}}
const SFX={
  coin(){tone(988,.09,'square',.05);tone(1319,.16,'square',.05,.08);},
  pop(){tone(420,.12,'triangle',.18,0,780);},
  tap(){tone(660,.05,'triangle',.08);},
  talk(){tone(520+Math.random()*140,.07,'sine',.12);tone(700+Math.random()*140,.08,'sine',.1,.07);},
  door(){tone(220,.16,'triangle',.18,0,120);},
  eat(){for(let i=0;i<3;i++)tone(300+Math.random()*90,.05,'square',.05,i*.09);},
  no(){tone(230,.2,'sawtooth',.05,0,160);},
  yay(){[523,659,784,1047].forEach((f,i)=>tone(f,.15,'triangle',.11,i*.08));},
  pet(){tone(880,.1,'sine',.12,0,1250);tone(1175,.12,'sine',.1,.1,1450);},
  woof(){tone(380,.09,'square',.07,0,240);tone(380,.09,'square',.06,.15,220);},
  meow(){tone(700,.32,'sine',.1,0,520);},
  /* 🐾 the big-needs pets and the tank light (pets and farm update, stage 4b): the book's tools/sounds.html recipes as they are */
  monkey(){tone(440,.12,'sine',.12,0,640);tone(460,.12,'sine',.12,.16,660);tone(620,.28,'triangle',.11,.34,980);},
  seal(){tone(560,.11,'sawtooth',.05,0,380);tone(600,.11,'sawtooth',.05,.17,400);},
  bear(){tone(105,.4,'sawtooth',.05,0,80);tone(160,.3,'triangle',.09,.04,110);},
  hiss(){for(let i=0;i<8;i++)tone(2800+Math.random()*1800,.05,'sawtooth',.012,i*.035);},
  click(){tone(1800,.03,'square',.04);tone(1200,.03,'square',.03,.05);},
  /* 🏆🪪 the Pet Show's join countdown and the license stamp (stage 5): tools/sounds.html recipes as they are */
  tick(){tone(880,.06,'triangle',.09);},
  stamp(){tone(140,.12,'triangle',.3,0,70);tone(85,.12,'sine',.28,.01);},
  /* 🐴 the farm (stage 6): tools/sounds.html recipes as they are */
  neigh(p=1){[1150,1080,1180,1020,1100,940,980,820].forEach((f,i)=>tone(f*p,.07,'sawtooth',.04,i*.055));tone(420*p,.16,'square',.035,.5,260*p);},
  clop(){tone(760,.04,'triangle',.09,0,520);tone(640,.04,'triangle',.08,.13,460);tone(760,.04,'triangle',.09,.3,520);tone(640,.04,'triangle',.08,.43,460);},
  snort(){tone(260,.2,'sawtooth',.05,0,170);for(let i=0;i<3;i++)tone(1800+Math.random()*900,.04,'sawtooth',.01,.05+i*.04);},
  moo(p=1){tone(150*p,.65,'sawtooth',.05,0,118*p);tone(300*p,.65,'sine',.05,0,236*p);},
  baa(p=1){for(let i=0;i<6;i++)tone((430+(i%2?35:0))*p,.08,'sawtooth',.04,i*.07);},
  oink(p=1){tone(300*p,.09,'square',.06,0,430*p);tone(280*p,.09,'square',.05,.14,390*p);},
  cluck(){[0,.1,.2].forEach(d=>tone(820,.05,'square',.04,d,620));tone(1100,.16,'square',.04,.34,1350);},
  squeak(){tone(1400,.08,'sine',.08,0,1800);tone(1500,.08,'sine',.07,.1,1900);},
  quack(){tone(520,.12,'square',.07,0,380);tone(480,.1,'square',.06,.14,340);},yip(){tone(900,.07,'square',.06,0,1200);tone(950,.07,'square',.05,.11,1250);},
  jump(){tone(330,.16,'triangle',.14,0,660);},
  land(){tone(160,.08,'triangle',.12,0,110);},
  honk(){tone(420,.14,'square',.06);tone(420,.16,'square',.06,.2);},
  kick(){tone(160,.1,'triangle',.2,0,90);},
  shot(){tone(120,.16,'triangle',.28,0,60);tone(520,.22,'sine',.05,.03,1300);},
  whistle(){tone(2300,.12,'sine',.05,0,2500);tone(2300,.32,'sine',.05,.16,2600);},sip(){tone(760,.06,'sine',.04,0,520);tone(700,.07,'sine',.04,.08,480);},
  quack(){tone(520,.08,'square',.05,0,380);tone(500,.09,'square',.05,.13,360);},
  whee(){tone(500,.6,'sine',.1,0,1100);},
  splash(){for(let i=0;i<5;i++)tone(900+Math.random()*900,.06,'sine',.05,i*.04);},
  knock(){for(let i=0;i<3;i++){tone(170,.08,'triangle',.32,i*.19,95);tone(90,.06,'sine',.3,i*.19+.005);}},
  rare(){[1047,1319,1568,2093].forEach((f,i)=>tone(f,.2,'triangle',.14,i*.09));tone(2637,.45,'sine',.11,.4);tone(3136,.6,'sine',.09,.55);},
  ding(){tone(1175,.16,'sine',.17);tone(1568,.26,'sine',.16,.14);tone(1175,.16,'sine',.14,.55);tone(1568,.3,'sine',.14,.69);},
  slam(){tone(120,.35,'square',.13,0,40);tone(70,.45,'sine',.38,0,30);for(let i=0;i<4;i++)tone(380+Math.random()*260,.05,'square',.035,.06+i*.05);},
  step(){tone(150+Math.random()*40,.06,'triangle',.13,0,95);},
  creak(){tone(300,.5,'sawtooth',.022,0,170);},
  late(){tone(660,.12,'square',.05);tone(520,.2,'square',.05,.14);},
  bounce(){tone(240,.06,'triangle',.12,0,150);},
  hit(){tone(620,.06,'square',.06,0,360);tone(1300,.05,'triangle',.07);},
  swish(){tone(1200,.13,'sine',.03,0,420);},
  aww(){tone(587,.16,'sine',.08,0,466);tone(466,.24,'sine',.07,.15,392);},
  ring(){for(let k=0;k<2;k++)for(let i=0;i<8;i++)tone(i%2?1047:1319,.06,'triangle',.11,k*.75+i*.07);},
  boo(){tone(190,.34,'sine',.11,0,95);tone(760,.14,'triangle',.035,.04,260);},   /* 👻 a soft, friendly BOO */
  sneeze(){tone(700,.16,'sine',.07,0,1150);tone(1500,.1,'square',.045,.22,450);for(let i=0;i<4;i++)tone(2500+Math.random()*1500,.04,'sawtooth',.012,.24+i*.03);},   /* 🤧 a pet that will soon get sick (the book's sounds page, as given) */
  spook(k){if(k==='skel'){for(let i=0;i<4;i++)tone(1400+i*120,.03,'triangle',.05,i*.07);}else if(k==='zombie')tone(120,.5,'sine',.1,0,88);else if(k==='bats'){for(let i=0;i<6;i++)tone(900+(i%2)*200,.025,'square',.018,i*.06);}else if(k==='pumpkin'){tone(240,.4,'sine',.09,0,180);tone(480,.12,'triangle',.03,.1,360);}else this.boo();},   /* 👻💀🧟🦇🎃 soft scare sounds (run 4): quiet and short */
};
function playTune(){const s=[0,4,7,12,7,4,5,9,12,9,7,4,0];s.forEach((n,i)=>tone(523.25*Math.pow(2,n/12),.3,'triangle',.13,i*.2));}

/* ---- toast & fade ---- */
let toastT=0;
/* 🍞 a message (toast) never sits on an open card, the top HUD buttons or the use button: it takes the first free spot from a wish list
   (its usual spot first). While the "Still there?" or "Reconnecting…" card is up, messages wait in a little line and come one by one after it.
   One message at a time, each one readable: a new message waits until the one on screen had time to be read (1.6 s, longer for long words; it
   used to push it away at once, so "Welcome back" was gone after 5 ms). The answer to a new tap or key still shows at once, and the same words
   again just stay longer. News (not the answer to a tap: a friend came, you are online…, or a message from before the card you opened) waits
   while an open card leaves it no free spot, and comes when the card closes; news that waited 30 s is old and is skipped */
const TQ={hold:false,line:false,q:[],cur:null,at:0,tm:0,card:-1e9,cev:null},T_OLD=30000,toastRead=m=>Math.min(m.s,Math.max(1.6,m.m.length*.05))*1000;
function toastEv(){const e=window.event;return e&&/^(click|dblclick|pointer|mouse|touch|key|input|change|submit)/.test(e.type)?e:null;}   /* the tap or key this happens in */
const toastWith=m=>m.ev?m.ev===TQ.cev:Math.abs(TQ.card-m.at)<100;   /* made together with the card that is open now */
/* 📍 "here" news belongs to the place where it was said (the bus is here, Driver Dot's hello at the beach): here = 1 drops it when you go
   somewhere else (a door, a bus ride), so it never pops up at the other end of a bus ride; here = 2 ("📍 You found …") also when it could not be
   shown within 12 s (by then you walked on) */
const T_HERE=12000,toastGone=(m,now)=>m.here!=null&&(m.here!==(CUR&&CUR.id)||m.spot&&now-m.at>T_HERE);
function toast(msg,sec=2.8,here){msg=String(msg).replace(/\s*(\p{Extended_Pictographic}|\uFE0F|\u200D)+/gu,' ').replace(/\s{2,}/g,' ').trim();   /* (UI PHONE, 6 Dec: messages without emojis) */const t=$('toast'),on=t.classList.contains('show'),now=performance.now();
  if(on&&t.textContent===msg){clearTimeout(toastT);toastT=setTimeout(toastEnd,sec*1000);return;}   /* the same words again: they stay longer */
  if(TQ.q.some(m=>m.m===msg))return;const ev=toastEv(),m={m:msg,s:sec,at:now,ev,news:!ev&&now-TQ.card>100,gd:S?S.day:-1,gt:S?S.time:0,here:here?(CUR&&CUR.id)||'':null,spot:here===2,talk:/^\S+\s+“/.test(msg)};   /* talk: someone in front of you says it ("🐰 “Happy Easter!…”") */   /* (right with a card that opens: its answer) */
  if(!m.news&&!TQ.hold&&!TQ.line&&!(on&&ev&&TQ.cur&&TQ.cur.ev===ev)){toastShow(m);return;}   /* the answer to a new tap: at once */
  TQ.q.push(m);if(TQ.q.length>3)TQ.q.shift();toastPump();}
function toastShow(m){const t=$('toast'),st=t.style,was=[t.textContent,t.className,st.left,st.top,st.bottom,st.maxWidth];t.textContent=m.m;t.classList.add('show');let ok=true;try{ok=toastPlace(m);}catch(e){}
  if(!ok&&!m.keep&&(m.news||TQ.card>m.at&&!toastWith(m)||!$('tut').hidden)){[t.textContent,t.className,st.left,st.top,st.bottom,st.maxWidth]=was;return false;}   /* news, and no free spot beside the open card: not yet (all as it was) */
  try{popClear();}catch(e){}TQ.cur=m;TQ.at=performance.now();TQ.line=!!m.keep;clearTimeout(toastT);toastT=setTimeout(toastEnd,m.s*1000);
  TQ.sig=toastSig();if(!TQ.iv)TQ.iv=setInterval(toastWatch,300);setTimeout(toastWatch,0);   /* (a card that closes right after its answer) */
  if(TQ.q.length){clearTimeout(TQ.tm);TQ.tm=setTimeout(toastPump,toastRead(m)+20);}return true;}
/* while a message is up: a card closing, the use button (and its words) or the arrow bar coming or going finds it a new spot if it now sits on them */
function toastSig(){return [UI.open,$('actWrap').hidden,$('actLbl').textContent,$('nav').hidden,$('hud').hidden,$('note').hidden].join('|');}   /* (and the note going: run 4, stage 3: the shoot's hint sat on the photo bar, placed round the booking note, and stayed there) */
function toastWatch(){if(!$('toast').classList.contains('show')){clearInterval(TQ.iv);TQ.iv=0;return;}const g=toastSig();if(g!==TQ.sig){TQ.sig=g;toastFit();}}
function toastEnd(){$('toast').classList.remove('show');TQ.line=false;TQ.cur=null;if(TQ.q.length&&!TQ.hold){clearTimeout(TQ.tm);TQ.tm=setTimeout(toastPump,300);}}
function toastPump(){clearTimeout(TQ.tm);TQ.tm=0;if(TQ.hold||!TQ.q.length)return;const now=performance.now();
  if(TQ.cur&&$('toast').classList.contains('show')){const w=(TQ.line?TQ.cur.s*1000:toastRead(TQ.cur))-(now-TQ.at);if(w>0){TQ.tm=setTimeout(toastPump,w+20);return;}}   /* the one on screen gets its turn first */
  for(let i=0;i<TQ.q.length;i++){const m=TQ.q[i];TQ.q.splice(i,1);if(!m.keep&&now-m.at>T_OLD||toastGone(m,now)||!m.keep&&S&&m.gd>=0&&(S.day!==m.gd||Math.abs(S.time-m.gt)>.5)){i--;continue;}   /* (run 4 finish: or the game clock has jumped since: the football friends' "until 19:00" showed at 22:10) */   /* old news (or news from another place): skipped */
    if(toastShow(m))return;TQ.q.splice(i,0,m);}
  if(TQ.q.length)TQ.tm=setTimeout(toastPump,600);}   /* news waiting for a free spot: look again soon */
/* a card opens (open) or the screen turns: a message from before that now has to sit on the card steps aside and waits until the card closes */
function toastFit(open){const t=$('toast'),m=TQ.cur;if(!t.classList.contains('show'))return;let ok=true;try{ok=toastPlace(m);}catch(e){}
  if(!ok&&m&&!m.keep&&(open?!toastWith(m):m.news)){m.news=true;clearTimeout(toastT);t.classList.remove('show');TQ.cur=null;TQ.q.unshift(m);if(TQ.q.length>3)TQ.q.pop();toastPump();}}
function toastOff(){clearTimeout(toastT);clearTimeout(TQ.tm);$('toast').classList.remove('show');TQ.q.length=0;TQ.line=false;TQ.cur=null;}   /* an old hint that no longer fits (a new class step) */
function toastLeave(id){for(let i=TQ.q.length-1;i>=0;i--){const h=TQ.q[i].here;if(h!=null&&h!==id)TQ.q.splice(i,1);}   /* you went somewhere else: "here" news from the old place goes */
  const c=TQ.cur;if(c&&c.here!=null&&c.here!==id&&$('toast').classList.contains('show')){clearTimeout(toastT);toastEnd();}}
function toastHold(on){TQ.aw=!!on;on=TQ.aw||!!TQ.mag||!!TQ.shop||!!TQ.phone;if(on===TQ.hold)return;TQ.hold=on;if(on){if(TQ.cur&&$('toast').classList.contains('show')&&!TQ.q.some(m=>m.m===TQ.cur.m)){TQ.q.unshift(TQ.cur);if(TQ.q.length>3)TQ.q.pop();}clearTimeout(toastT);clearTimeout(TQ.tm);$('toast').classList.remove('show');TQ.line=false;TQ.cur=null;}   /* (6 Dec, UI magazine / shops / phone) the message on screen waits too; TQ.aw = the away box's hold, TQ.mag the magazine's, TQ.shop a shop's, TQ.phone the phone's and the backpack's */
  else if(!PLAYING)TQ.q.length=0;else{for(const m of TQ.q)m.keep=1;toastPump();}}   /* the ones that waited come one by one, each for its full time */
/* 📖 UI magazine (6 Dec): while the magazine or the decorating bar is up, messages wait (at most the last 3, no repeats) and come after it closes, in order */
function magToastSync(){const w=!!(UI.open&&$('mag'))||!!(DECO.on&&!$('bar').hidden&&$('bar').classList.contains('mgBar'));if(w===!!TQ.mag)return;TQ.mag=w;toastHold(TQ.aw);}
/* where things on screen are (null = not shown), and what a message must keep clear: weight 10 = a card, 4 = the top HUD row, 3 = the use button and the
   pink arrow bar, 1 = the map/notepad column */
function boxOf(el){if(!el||el.hidden)return null;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return null;const cs=getComputedStyle(el);return cs.visibility==='hidden'||cs.display==='none'?null:r;}
function cardBox(){const c=$('card');let r=boxOf(c);if(!r||getComputedStyle(c).overflowY!=='visible')return r;let {left,top,right,bottom}=r;   /* a card with a name tag sticking out (Zac, people talking): the tag counts too */
  for(const k of c.children){const q=boxOf(k);if(q){left=Math.min(left,q.left);top=Math.min(top,q.top);right=Math.max(right,q.right);bottom=Math.max(bottom,q.bottom);}}return {left,top,right,bottom,width:right-left,height:bottom-top};}
function keepClear(me){const K=[],add=(el,w)=>{if(el&&el!==me){const r=boxOf(el);if(r)K.push([r,w]);}};
  if(!$('panel').hidden){const r=cardBox();if(r)K.push([r,10]);}add(document.querySelector('#awayBox .awc'),10);for(const id of['knockCard','tutCard','dtCard','tchBar','ptbar','obGuide','lessonGuide'])add($(id),8);   /* (hunt 2, B02) the Tree Park guide stays clear too */add($('note'),6);if($('toast').classList.contains('show'))add($('toast'),2);
  if(!$('hud').hidden){const u=$('panel').hidden?1:.25,tap=me===$('note')?8:1;for(const id of['stats','busTip','tnHud','fbHud','topbtns','updBtn'])add($(id),4);   /* (run 4 finish: the top row counts fully while you can see it: above a big card on a tablet the message lay on the round buttons) */add($('actWrap'),3*u);add($('bar'),3*u);add($('nav'),3*u);for(const id of['tasks','job','pad','dcard'])add($(id),u);add($('moveBtns'),tap*u);add($('joy'),tap*u);}   /* under an open card the HUD matters less; the message card (it takes taps) must not sit on the joystick or jump */
  return K;}
function hudLow(){let b=0;for(const id of['stats','busTip','tnHud','fbHud','topbtns']){const r=boxOf($(id));if(r)b=Math.max(b,r.bottom);}return b;}   /* the bottom of the top HUD row */
function leftBox(){let r0=null;for(const el of $('left').children){const r=boxOf(el);if(r)r0=r0?{right:Math.max(r0.right,r.right),bottom:Math.max(r0.bottom,r.bottom)}:{right:r.right,bottom:r.bottom};}return r0||{right:0,bottom:0};}
function visH(){if(ROT.on)return innerHeight;const v=window.visualViewport;return v&&v.height>50?Math.min(innerHeight,Math.round(v.offsetTop+v.height)):innerHeight;}   /* the screen height you can see: above the on-screen keyboard while typing */
function spotFor(w,h,wish,K){const W=innerWidth,H=visH();let best=null,bc=Infinity;
  for(const c of wish){if(!c||!isFinite(c[0])||!isFinite(c[1]))continue;const x=clamp(c[0]-w/2,6,Math.max(6,W-w-6)),y=clamp(c[1],6,Math.max(6,H-h-6));let s=0;
    for(const [r,k] of K){const ox=Math.min(x+w,r.right)-Math.max(x,r.left),oy=Math.min(y+h,r.bottom)-Math.max(y,r.top);if(ox>0&&oy>0)s+=ox*oy*k;}
    if(s<bc-.5){bc=s;best=[x+w/2,y];if(s<=0){best.free=1;break;}}}
  return best;}
function toastPlace(m){const t=$('toast');if(!t.classList.contains('show'))return true;m=m||TQ.cur;t.style.maxWidth='';t.classList.remove('side');const W=innerWidth,H=visH(),w=t.offsetWidth,h=t.offsetHeight,cs=getComputedStyle(document.documentElement),sT=parseFloat(cs.paddingTop)||0,sB=parseFloat(cs.paddingBottom)||0;
  const K=keepClear(t),hb=hudLow()+10,lc=leftBox(),mid=(lc.right+W)/2,c=UI.open?cardBox():null,a=boxOf($('actWrap')),usual=H-sB-200-h,tch=document.body.classList.contains('tch');
  const shoot=document.body.classList.contains('shoot'),cre=!!document.querySelector('#panel:not([hidden]) #card .crsave');   /* (in the clothes maker the message sits above your figure, not on it: run 4, stage 3) */   /* 📸 during a photo shoot the message sits up under the chips, never on the joystick or the photo bar (run 4, stage 3) */
  const talk=!!(m&&m.talk);   /* 💬 the words of someone you talk to sit up under the top row, not on their face (run 4, stage 3: the Easter Bunny's box hid its nose and mouth) */
  let s=spotFor(w,h,[cre?[W*.27,sT+8]:null,shoot&&W>innerHeight&&innerHeight<=500?[(parseFloat(cs.paddingLeft)||0)+10+w/2,sT+6]:null,shoot||talk?[W/2,hb]:null,tch||shoot?null:[W/2,usual],a?[W/2,a.top-h-10]:null,[W/2,hb],tch?null:[mid,usual],[mid,hb],c?[W/2,c.top-h-10]:null,c?[W/2,c.bottom+10]:null,[W/2,sT+8],[W/2,H-sB-h-8]],K);
  const narrow=(x0,x1,wish)=>{if(x1-x0<150)return null;t.style.maxWidth=(x1-x0)+'px';t.classList.add('side');const w2=t.offsetWidth,h2=t.offsetHeight,s2=spotFor(w2,h2,wish(h2),K);
    if(s2&&s2.free)return s2;t.style.maxWidth='';t.classList.remove('side');return null;};   /* the same message in a narrower box (2-4 short lines) */
  if(c&&s&&!s.free){for(const [x0,x1] of[[c.right+8,W-8],[8,c.left-8]]){const s2=narrow(x0,x1,h2=>[[(x0+x1)/2,(H-h2)/2],[(x0+x1)/2,hb]]);if(s2){s=s2;break;}}}   /* a big card: beside it */
  else if(s&&!s.free&&!$('hud').hidden){let x0=8;for(const k of $('left').children){const r=boxOf(k);if(r&&r.bottom>hb-8)x0=Math.max(x0,r.right+8);}   /* (the left column under the top row) */
    for(const x1 of[W-8,a?a.left-8:0]){const s2=narrow(x0,x1,()=>[[(x0+x1)/2,hb]]);if(s2){s=s2;break;}}}
  if(c&&s&&!s.free){const tb=boxOf($('topbtns'));if(tb&&tb.left>200){const s2=narrow(8,tb.left-8,()=>[[tb.left/2,sT+8]]);if(s2)s=s2;}}   /* a big card on a tall screen: up in the top row, left of the round buttons (run 4 finish: the "online" message lay on the chat and phone buttons over the map) */   /* a phone: in the free middle under the top row, between the left column (arrow bar, map) and the use button */
  const e=c&&s&&!s.free&&m&&!m.news&&m.ev&&/^(click|dblclick|pointer|mouse)/.test(m.ev.type)?m.ev:null,t0=e&&e.target instanceof Element?e.target.closest('[data-a],button,[role=button]')||e.target:null,el=t0&&$('card').contains(t0)?t0:null,
    fx=e?e.clientX:-1,fy=e?e.clientY:-1,fin=e&&fx>c.left&&fx<c.right&&fy>c.top&&fy<c.bottom;
  if(el||fin){   /* the answer to a tap on a card that fills the screen: right above what you tapped (or under it), not on the card's title, buttons or info line */
    let r=el?el.getBoundingClientRect():null;const B=r&&(r.width>240||r.height>160)?r:c;   /* (a big thing like the map: over it, where the finger was) */
    if(!r||B===r)r={left:fx-24,right:fx+24,top:fy-24,bottom:fy+24};const x0=Math.max(c.left,B.left)+10,x1=Math.min(c.right,B.right)-10;t.style.maxWidth=Math.min(400,x1-x0)+'px';t.classList.add('side');const w2=t.offsetWidth,h2=t.offsetHeight,cx=clamp((r.left+r.right)/2,x0+w2/2,Math.max(x0+w2/2,x1-w2/2));
    const hd=$('card').querySelector('.hd'),ctl=hd?[...hd.children].filter(x=>x.tagName!=='H2').map(x=>x.getBoundingClientRect()):[];
    const bad=(x,y)=>y<Math.max(c.top,0)+4||y+h2>Math.min(c.bottom,H)-4||ctl.some(q=>x-w2/2<q.right&&x+w2/2>q.left&&y<q.bottom&&y+h2>q.top),up=r.top-8-h2,dn=r.bottom+8,
      cx2=Math.max(x0+w2/2,Math.min(cx,Math.min(1e9,...ctl.map(q=>q.left))-6-w2/2));   /* (up there: left of the card's own buttons) */
    if(!bad(cx,up))s=[cx,up];else if(!bad(cx2,up))s=[cx2,up];else if(!bad(cx,dn))s=[cx,dn];else{t.style.maxWidth='';t.classList.remove('side');}}
  if(s){t.style.left=s[0]+'px';t.style.top=s[1]+'px';t.style.bottom='auto';}
  if(!c||!s)return true;const w2=t.offsetWidth,h2=t.offsetHeight,x=s[0]-w2/2;return x+w2<=c.left+2||x>=c.right-2||s[1]+h2<=c.top+2||s[1]>=c.bottom-2;}   /* false = it had to sit on the open card */
/* 📩 the message card sits under the top HUD row (on a phone held upright: under the map and notepad), never on the clock or the buttons */
function notePlace(){const n=$('note');if(n.hidden)return;n.style.left='';n.style.top='';const W=innerWidth,H=innerHeight,w=n.offsetWidth,h=n.offsetHeight,t0=n.offsetTop,K=keepClear(n),hb=hudLow()+10,lc=leftBox();
  const s=spotFor(w,h,[[W/2,t0],[W/2,hb],[(lc.right+W)/2,hb],[(lc.right+W)/2,t0],[W/2,lc.bottom+10],[W/2,(H-h)/2]],K);
  if(s&&(Math.abs(s[1]-t0)>1||Math.abs(s[0]-W/2)>1)){n.style.left=s[0]+'px';n.style.top=s[1]+'px';}}
addEventListener('resize',()=>setTimeout(()=>{toastFit();notePlace();try{cardMore();}catch(e){}},80));
/* 🧹 glitch fixes, pass 1 (screens): the styles of the fixes below (the page's first 498 lines stay as they are) */
{const st=document.createElement('style');st.textContent='.pop{white-space:normal;width:max-content;max-width:92vw;text-align:center;line-height:1.1;font-size:clamp(26px,min(10vw,11vh),60px)}.pop.slam{font-size:clamp(34px,min(14vw,15vh),80px)}'
  +'@media (max-height:500px){#moreBand{height:40px!important}}#moreBand{position:absolute;z-index:2;height:58px;background:linear-gradient(to bottom,rgba(255,250,253,0),var(--paper) 70%);pointer-events:none}#moreBand[hidden]{display:none}#moreHint{position:absolute;z-index:3;width:46px;height:46px;border-radius:50%;background:var(--paper);border:3px solid var(--line);box-shadow:0 3px 0 var(--soft);font-size:21px;line-height:40px;text-align:center;pointer-events:none;animation:moreBob .9s ease-in-out infinite alternate}@keyframes moreBob{to{transform:translateY(-6px)}}'
  +'.crsave.more::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:30px;background:linear-gradient(to bottom,transparent,var(--paper));pointer-events:none}.crsave.more::after{content:"⬇️";position:absolute;right:14px;bottom:calc(100% + 4px);width:46px;height:46px;border-radius:50%;background:var(--paper);border:3px solid var(--line);box-shadow:0 3px 0 var(--soft);font-size:21px;line-height:40px;text-align:center;pointer-events:none;animation:moreBob .9s ease-in-out infinite alternate}'
  +'.psj div{color:#3d2c5e;font-size:15px;line-height:1.2}.psrow.me,.psrow.cur{color:#3d2c5e}.ph-row .hearts .off{color:#3d2c5e}'
  +'#knockCard{width:min(400px,92vw)}body:has(#note:not([hidden])) #knockCard{top:calc(env(safe-area-inset-top,0px) + 240px)}body:has(#note:not([hidden])) .pop{top:48%}   /* while a message card is up at the top, the knock card and the coin pop keep under it (run 4, stage 3) */#knockCard .kc-b{flex-wrap:wrap}#knockCard .kc-b .btn{white-space:nowrap}'
  +'.ph-hd h3{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#toast.side{font-size:16px;padding:6px 10px}'
  +'.app .ic.calic{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;background:#fff;overflow:hidden;font-size:0}.calic b{display:block;background:#e8454a;color:#fff;font-size:13px;line-height:20px;font-weight:800;letter-spacing:.5px}.calic i{display:block;font-style:normal;font-size:34px;line-height:46px;font-weight:800;color:#3d2c5e}.calic i.tm{font-size:19px;letter-spacing:0}'
  +'body.away .logo span{animation:none}body.talk #cross,body.talk #moveBtns,body.talk #joy,body.talk #actWrap{visibility:hidden}body.kc #tut,body.kc #dtut{visibility:hidden}'
  +'.tpaper .tqq.lp{flex-wrap:wrap}.tpaper .tpic.long{flex:1 0 100%;max-width:none;white-space:nowrap;word-break:normal;font-size:clamp(15px,4.6vw,22px)}'
  +'.crsave{bottom:-22px;margin-bottom:-22px}.crsave .big{padding:10px 16px;white-space:nowrap}.crsave .btn{white-space:nowrap}'
  +'@media (max-width:600px),(max-height:500px){.cr .crname{font-size:20px;padding:6px 12px}.crow{grid-template-columns:84px 1fr;gap:8px;padding:5px 0}.cl{font-size:15px}.crow .pill{font-size:15px;padding:6px 11px}.crsave .big{font-size:24px;min-height:54px}.crsave{padding-top:8px;padding-bottom:calc(10px + env(safe-area-inset-bottom))}}'
  +'@media (max-height:500px){.crow{grid-template-columns:1fr;gap:3px;padding:4px 0}.cl{font-size:14px}.chs{gap:6px}'
  +'#panel.bottom .card{padding:14px 16px 12px}#panel.bottom .card .line{font-size:18px;margin:10px 0 2px}#panel.bottom .card .row{margin-top:8px}'
  +'#panel.bottom #card.psc{overflow-y:auto;padding:10px 14px 12px}.psc .hd{margin-bottom:4px}.psc .hd h2{font-size:22px}.psc .note{font-size:14px;margin:2px 0}.psc .psrow{padding:2px 4px}.psc .pji{font-size:22px;width:30px}.psc .psrow b{font-size:15px}.psc .psrow i{font-size:12px}.psc .earn{font-size:16px;margin:4px 0 0}'
  +'#card.psc.aim{display:grid;grid-template-columns:1fr auto;column-gap:12px;align-items:center}#card.psc.aim>.hd,#card.psc.aim>.note{grid-column:1/-1}.psc .psbar{height:44px;margin:6px 4px}#card.psc.aim .row{margin:0}.psc .psnow{font-size:22px;padding:8px 26px}'
  +'.phone{width:min(600px,72vw);padding:8px 10px 6px;gap:4px}.ph-screen{padding:8px 12px 30px}.ph-hd{margin:0 -12px 4px;padding:8px 16px 5px}.ph-clock{font-size:32px;margin-top:0}.ph-date{font-size:14px;margin-bottom:0}.apps{grid-template-columns:repeat(5,1fr);gap:6px 4px;margin-top:6px}.app{font-size:13px;gap:2px}.app .ic{width:54px;height:54px;font-size:28px;border-radius:17px}.calic b{font-size:10px;line-height:15px}.calic i{font-size:24px;line-height:33px}.calic i.tm{font-size:15px}}';
  document.head.appendChild(st);}
let fading=false,RENDER0=null;
function fade(fn){if(fading){setTimeout(()=>fade(fn),320);return;}fading=true;const f=$('fade');f.classList.add('on');setTimeout(()=>{try{fn();}catch(e){console.error(e);}setTimeout(()=>{f.classList.remove('on');fading=false;},80);},270);}

