'use strict';
/* ===================== 🗺️ the map (📱 → 🗺️ Map, or the M key) ===================== */
/* One big card with the town and 🏡 Friends Lane, drawn from the data: the roads, PLACES (a new place shows up by itself), the lane's lots
   (your house is "🏠 My House", friends' houses have their names), the 🚌 bus stop, and the 🏖️ beach as a sign at the east edge (you go by bus).
   One finger drags it, two fingers pinch-zoom (PC: drag, mouse wheel), + − zoom for little fingers, 📍 Me finds you. Tap a place (its badge,
   its name or the building): the way there is set at once (the pink arrow and the beacon in town, as before) and shows as a pink dotted line
   along the paths; 🚶 Let's go! closes the map. The ground, roads and buildings are painted into a cache picture a bit bigger than the screen
   (again only after a big move or a zoom); the names (at screen size: the less important ones hide when it gets crowded), the dotted line,
   friends and your arrow go on top, 10 times a second while the map is open. Nothing runs while it is closed */
const MAPV={on:false,s:4,cx:0,cz:0,W:0,H:0,dpr:1,ptr:new Map(),g:null,tap:null,last:null,base:null,bv:null,lay:null,rt:null,rk:'',hint:'',ch:'',list:false,beach:false,you:0,hop:0};
let mapT=0;
const MAP_SMAX=16,MAP_M=120,MAP_NARROW='(max-width: 930px)';   /* most zoomed in (CSS px per metre); the cache picture's extra edge (CSS px); the list is a side column on wider screens */
const MAP_PAL={
  light:{out:'#a9dc90',tree:'#90cd79',treeE:'#79b866',gr:'#c6edab',pave:'#f8efe4',paveE:'#dfcfc3',road:'#b3b0d6',roadE:'#8a84b8',dash:'#ffffff',park:'#a6e18f',parkE:'#7fc76c',plaza:'#f6e5c2',
    field:'#93d981',line:'#ffffff',water:'#8ad8fb',waterE:'#5fb9e3',sand:'#f4dca3',hedge:'#6fc06a',lot:'#d4f1bf',fence:'#ffffff',trail:'#e8d6ad',flowers:'#a9e690',ink:'#3d2c5e',
    shade:'rgba(61,44,94,.18)',txt:'#3d2c5e',halo:'#ffffff',badge:'#ffffff',badgeE:'#3d2c5e',bed:'#b07a52'},
  dark:{out:'#2b453f',tree:'#24403a',treeE:'#1b332d',gr:'#38584a',pave:'#5d5a78',paveE:'#47446a',road:'#4a4672',roadE:'#25213f',dash:'#8f8bbd',park:'#3e6a4e',parkE:'#2d5840',plaza:'#6d6386',
    field:'#3d6b4b',line:'#c9d6e8',water:'#3b78a8',waterE:'#2a5d86',sand:'#8b7a62',hedge:'#2d573c',lot:'#44664d',fence:'#d9d3ee',trail:'#6a6080',flowers:'#4f7a52',ink:'#140e28',
    shade:'rgba(0,0,0,.32)',txt:'#fff1f8',halo:'#241b42',badge:'#fff7fb',badgeE:'#140e28',bed:'#7a563d'}};
/* paths in front of the shops and doors (the same spots as the paving in the town) */
const MAP_PAVE=[[11.5,-11,36,-7],[12,7,35.5,11],[-35.5,-11.4,-26.5,-7],[-22.8,-26.7,-7,-25],[7,-26.7,23.8,-25],[7,25,24.8,26.7],[-39,-59,-11,-57],[57,-37.5,59.6,-24.5],[57,-18.5,59.6,-9.5],
  [57,12.5,60,27.5],[57,32,59.1,40],[57,5.4,59.9,11.8],[-60,-33,-57,-17],[-61,22,-57,28],[-60,-16.5,-57,-8.5]];
const MAP_AT={park:[-33.4,14.6],beach:[91,0]};   /* where a place's badge sits when not in its middle (the park's middle is the fountain) */
const MAP_MQ=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
function mapDark(){const t=document.documentElement.getAttribute('data-theme');return t==='dark'||(t!=='light'&&!!(MAP_MQ&&MAP_MQ.matches));}
function mixC(a,b,t){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}
const mapB=()=>({x1:Math.min(laneEnd()-8,-214),x2:146,z1:-168,z2:92});   /* (🌲 x2 110 -> 146, 25 Nov 2026: the Tree Park is in town, its clearing reaches x 144) */   /* (🐴 stage 6: the farm, the trail and the jump field are on the map) */   /* how far the map moves: the town, all of Friends Lane, the beach sign */
/* 🐴 the farm's places on the map (24 Nov): a badge and a name each, tap one (or pick it in the list) for the way there; x,z = the badge, door = where you walk to */
const MAP_FARM=[{id:'farm',n:'Farm',i:'🚜',x:-108,z:-103,door:[-92,-102.6]},{id:'stables',n:'Stables',i:'🐴',x:-118,z:-124.5,door:[-117,-116.4]},
  {id:'jumps',n:'Jump field',i:'🏇',x:-185,z:-100,door:[-169.5,-97.5]},{id:'trail',n:'Horse trail',i:'🐎',x:-101,z:-152.4,door:[-101,-152.4]}];
const mapPlace=id=>PLACES.find(p=>p.id===id)||MAP_FARM.find(p=>p.id===id);
const mapShown=p=>!((p.id==='home'||p.id==='garden')&&p.x>-84);   /* your house and garden are on Friends Lane (not in town) */
const MAP_FARM_ROOFS={'farm.barn':[7.9,6.2,'#e0675d'],'farm.stable':[9,4.4,'#c98f5e'],'farm.coop':[2.1,2.5,'#f2c46d']};
const mapBounds=(x,z,w,d)=>[x-w/2,z-d/2,x+w/2,z+d/2];
const mapHouseBounds=lp=>mapBounds(lp.hx,lp.hz,9,7);
function mapTownBuildings(big){return PLACES.filter(p=>mapShown(p)&&(p.id==='bus'||!p.flat&&p.id!=='home'))
  .map(p=>[p.x,p.z,p.w||p.r*2,p.d||p.r*2,p.c,p.r,p.id]).concat(big?BLDS.filter(b=>b[2]*b[3]>=big):BLDS);}
function mapFootprints(){
  const out=mapTownBuildings().map(([x,z,w,d,,,k])=>({k,box:mapBounds(x,z,w,d)}));
  for(const lp of LOC.city.lane)if(LANE.own[lp.j])out.push({k:lp.j===LANE.mine?'home':'lot'+lp.j,box:mapHouseBounds(lp)});
  if(LANE.mine!=null){const [x,z]=lotPt(LANE.mine,-13.4,-23.3);out.push({k:'garden',box:mapBounds(x,z,1.6,1.4)});}
  for(const [kind,x,z,ry,s] of FARMD.p){
    const b=MAP_FARM_ROOFS[kind];if(!b&&kind!=='farm.windmill')continue;
    const c=Math.abs(Math.cos(ry)),a=Math.abs(Math.sin(ry));
    const w=b?(b[0]*c+b[1]*a)*s:2.6,d=b?(b[0]*a+b[1]*c)*s:2.6;
    out.push({k:kind==='farm.stable'?'stables':kind==='farm.barn'?'farm':null,box:mapBounds(x,z,w,d)});
  }
  return out;
}
let MAP_TR=null;
function mapTrees(){if(MAP_TR)return MAP_TR;const r=seeded(66),T=[];   /* soft round trees on the hills around town (not on Friends Lane or the beach path) */
  for(let i=0;i<4000&&T.length<560;i++){const x=-330+r()*450,z=-125+r()*250,R=1.8+r()*2.6;if(x>-92&&x<93&&z>-92&&z<92)continue;if(x<-78&&Math.abs(z)<42)continue;if(x>78&&Math.abs(z)<11)continue;T.push([x,z,R]);}
  return MAP_TR=T;}
/* paint the map: world (ox,oz) is the canvas corner, k = canvas px per metre, u = canvas px per CSS px. o.mini: the little job map (no names) */
function mapPaint(x,ox,oz,k,w,h,o){const P=o.pal||(o.dark?MAP_PAL.dark:MAP_PAL.light),u=o.u||1,mini=!!o.mini,le=laneEnd(),X=v=>(v-ox)*k,Z=v=>(v-oz)*k,
    vis=(x1,z1,x2,z2)=>X(x2)>-40&&X(x1)<w+40&&Z(z2)>-40&&Z(z1)<h+40,
    R=(x1,z1,x2,z2,r)=>rr(x,X(x1),Z(z1),(x2-x1)*k,(z2-z1)*k,Math.max(r*k,u)),
    C=(cx,cz,r)=>{x.beginPath();x.arc(X(cx),Z(cz),Math.max(.5,r*k),0,TAU);},
    pl=(pts)=>{pts.forEach(([a,b],i)=>i?x.lineTo(X(a),Z(b)):x.moveTo(X(a),Z(b)));},
    bc=c=>o.dark?mixC(c,'#241b42',o.bm!=null?o.bm:.38):c,stroke=(c,lw)=>{x.strokeStyle=c;x.lineWidth=lw;x.stroke();};
  x.save();x.setTransform(1,0,0,1,0,0);x.lineJoin='round';x.lineCap='round';x.setLineDash([]);
  x.fillStyle=P.out;x.fillRect(0,0,w,h);
  if(!mini){x.beginPath();for(const [tx,tz,tr] of mapTrees())if(vis(tx-tr,tz-tr,tx+tr,tz+tr)){x.moveTo(X(tx)+tr*k,Z(tz));x.arc(X(tx),Z(tz),tr*k,0,TAU);}
    stroke(P.treeE,2.4*u);x.fillStyle=P.tree;x.fill();}
  x.fillStyle=P.gr;R(-88,-88,88,88,7);x.fill();if(!mini){R(le-4,-28.5,-80,28.5,5);x.fill();}   /* the town, and Friends Lane's valley */
  if(!mini){x.fillStyle=P.sand;C(97,0,7.5);x.fill();x.fillStyle=P.water;C(108,0,8.5);x.fill();}
  if(!mini&&vis(-232,-200,96,-37))farmMap(x,o.dark,X,Z,k,u,vis,pl,stroke);   /* 🐴 the farm (stage 6) */   /* 🏖️ a bit of beach past the east edge */
  /* 🌳 the park, the football field, ponds and the lake (flat PLACES, by shape) */
  for(const p of PLACES){if(!p.flat||!mapShown(p)||p.id==='beach'||p.id==='garden'||p.id==='bus')continue;const rr0=p.r||Math.max(p.w,p.d)/2;if(!vis(p.x-rr0,p.z-rr0,p.x+rr0,p.z+rr0))continue;
    if(p.id==='park'){R(p.x-p.w/2,p.z-p.d/2,p.x+p.w/2,p.z+p.d/2,2.6);x.fillStyle=P.park;x.fill();stroke(P.parkE,1.6*u);
      x.beginPath();for(const [a,b] of WE)if(PARKN.has(a)||PARKN.has(b))pl([WP[a],WP[b]]);stroke(P.plaza,1.8*k);
      const f=PLACES.find(q=>q.id==='fountain');if(f){x.fillStyle=P.plaza;C(f.x,f.z,f.r*2.1);x.fill();x.beginPath();pl([p.door,[f.x,f.z]]);stroke(P.plaza,3*k);}}
    else if(p.id==='field'){R(p.x-p.w/2,p.z-p.d/2,p.x+p.w/2,p.z+p.d/2,1.2);x.fillStyle=P.field;x.fill();stroke(P.parkE,1.4*u);
      if(k>1.5*u){const lw=Math.max(u,.16*k),a=p.x-p.w/2+1,b=p.x+p.w/2-1,c=p.z-p.d/2+.9,d=p.z+p.d/2-.9;x.beginPath();x.rect(X(a),Z(c),(b-a)*k,(d-c)*k);pl([[p.x,c],[p.x,d]]);
        x.moveTo(X(p.x)+2.7*k,Z(p.z));x.arc(X(p.x),Z(p.z),2.7*k,0,TAU);x.rect(X(a),Z(p.z-5),4*k,10*k);x.rect(X(b-4),Z(p.z-5),4*k,10*k);stroke(P.line,lw);}}
    else if(p.r){const wet=/^(lake|pond)$/.test(p.id);if(wet){x.fillStyle=P.sand;C(p.x,p.z,p.r+.55);x.fill();}C(p.x,p.z,p.r);x.fillStyle=wet?P.water:bc(p.c);x.fill();stroke(wet?P.waterE:'#ffffff',1.4*u);
      if(p.id==='fountain'){x.fillStyle=P.water;C(p.x,p.z,p.r*.55);x.fill();}
      if(p.id==='lake'&&k>2*u){const a=Math.SQRT1_2,s0=[p.x-a*(p.r+.5),p.z-a*(p.r+.5)];x.beginPath();pl([s0,[s0[0]+a*4.5,s0[1]+a*4.5]]);stroke('#c98f5e',1.5*k);
        x.save();x.translate(X(s0[0]+a*5.8),Z(s0[1]+a*5.8));x.rotate(Math.PI/4);x.fillStyle='#c98f5e';x.fillRect(-1.3*k,-1.3*k,2.6*k,2.6*k);x.restore();}}
    else{R(p.x-p.w/2,p.z-p.d/2,p.x+p.w/2,p.z+p.d/2,1);x.fillStyle=bc(p.c);x.fill();stroke(P.parkE,1.2*u);}}   /* a new flat place: a soft patch in its colour */
  /* 🌸 the Flower Corner (where your house stood in town) */
  if(vis(-24,-25,-10,-6)){R(-23.4,-24.5,-10.6,-7,1.2);x.fillStyle=P.flowers;x.fill();stroke(P.hedge,Math.max(1.4*u,.7*k));
    if(k>2.5*u){const r=seeded(31);for(const [fx,fz,fr] of [[-21.2,-9.7,1.1],[-12.8,-9.7,1.1],[-12.9,-21.6,1.2],[-21.3,-22.3,1],[-15.5,-20.2,.9]]){x.fillStyle=o.dark?'#3f6e49':'#6cc97c';C(fx,fz,fr);x.fill();
        for(let i=0;i<5;i++){const a=r()*TAU,d=r()*fr*.7;x.fillStyle=FLOWER_COLS[i];C(fx+Math.cos(a)*d,fz+Math.sin(a)*d,Math.max(.22,1.2*u/k));x.fill();}}
      x.fillStyle=o.dark?'#2f5a3a':'#5fbf74';C(-20.2,-18.6,1.6);x.fill();}}
  /* pavements, then the roads (rounded ends and corners, a soft outline) */
  const RD=[[[-77,-50],[77,-50]],[[-77,50],[77,50]],[[le+7,0],[77,0]],[[-50,-77],[-50,77]],[[0,-77],[0,77]],[[50,-77],[50,77]]],
    RW=[[[-80,-50],[80,-50]],[[-80,50],[80,50]],[[le+4,0],[75.4,0]],[[-50,-80],[-50,80]],[[0,-80],[0,80]],[[50,-80],[50,80]]];
  x.beginPath();RD.forEach(pl);stroke(P.paveE,14*k+2*u);stroke(P.pave,14*k);
  x.fillStyle=P.pave;for(const [a,b,c,d] of MAP_PAVE)if(vis(a,b,c,d)){R(a,b,c,d,.5);x.fill();}
  if(!mini&&k>2.2*u){x.beginPath();for(const [a,b] of TRAIL)pl([WP[a],WP[b]]);stroke(P.trail,1.5*k);}   /* the nature trail around the old town */
  x.beginPath();RW.forEach(pl);stroke(P.roadE,8*k+2.6*u);stroke(P.road,8*k);
  if(!mini&&k>2.2*u){x.beginPath();const cut=(a,b,f)=>{let t=a;for(const c of[-50,0,50].filter(c=>c>a&&c<b).concat(b)){if(c-8>t+1)f(t,c===b?b:c-8);t=c+8;}};
    for(const c of[-50,50])cut(-82,82,(a,b)=>pl([[a,c],[b,c]]));cut(le+2,82,(a,b)=>pl([[a,0],[b,0]]));for(const c of[-50,0,50])cut(-82,82,(a,b)=>pl([[c,a],[c,b]]));
    x.setLineDash([1.4*k,1.8*k]);x.lineCap='butt';stroke(P.dash,Math.max(u,.18*k));x.setLineDash([]);x.lineCap='round';}
  if(!mini&&k>4.5*u){x.beginPath();for(let t=-78;t<=78;t+=6){if([-50,0,50].some(c=>Math.abs(t-c)<8)||t%12===0)continue;   /* 🌳 the trees along the roads */
      for(const c of[-50,0,50])for(const s of[-1,1])for(const [tx,tz] of [[t,c+s*4.75],[c+s*4.75,t]])if(vis(tx-2,tz-2,tx+2,tz+2)){x.moveTo(X(tx)+1.1*k,Z(tz));x.arc(X(tx),Z(tz),1.1*k,0,TAU);}}
    stroke(P.treeE,1.6*u);x.fillStyle=P.tree;x.fill();}
  /* 🏖️ the big road ends at the old beach gate; the sandy path goes on (the Beach Bus goes this way) */
  x.fillStyle=P.sand;R(79.4,-3.6,100,3.6,1.6);x.fill();x.beginPath();pl([[79.4,-3.3],[79.4,3.3]]);stroke(P.ink,Math.max(2*u,.5*k)+2*u);stroke('#2b8fc4',Math.max(2*u,.5*k));
  /* 🏠 buildings: rounded blocks in their colours, the game's ink outline and a soft shadow */
  const blds=mapTownBuildings(o.big),roof=c=>mini?bc(c):mixC(bc(c),'#ffffff',o.dark?.10:.13);   /* (o.big: the corner map's widest picture leaves out the small houses) */
  for(const [bx,bz,bw,bd,c,round] of blds){if(!vis(bx-bw/2,bz-bd/2,bx+bw/2,bz+bd/2))continue;if(o.big)x.globalAlpha=bw*bd<o.big?.4:1;   /* (o.big: small shops faint, so roads and the park read first) */const r=Math.min(1.4,bw/4,bd/4),sh=Math.max(1.5*u,.5*k);
    x.fillStyle=P.shade;if(round){x.beginPath();x.arc(X(bx)+sh,Z(bz)+sh,bw/2*k,0,TAU);}else rr(x,X(bx-bw/2)+sh,Z(bz-bd/2)+sh,bw*k,bd*k,r*k);x.fill();
    if(round)C(bx,bz,bw/2);else R(bx-bw/2,bz-bd/2,bx+bw/2,bz+bd/2,r);x.fillStyle=roof(c||'#d8cfe6');x.fill();stroke(P.ink,(mini?1.3:1.6)*u);
    if(!mini&&!round&&k>2.5*u&&bw>2.5&&bd>2.5){R(bx-bw/2+.7,bz-bd/2+.7,bx+bw/2-.7,bz+bd/2-.7,Math.max(.4,r-.5));x.fillStyle=o.dark?'rgba(255,255,255,.08)':'rgba(255,255,255,.4)';x.fill();}}x.globalAlpha=1;   /* a soft roof */
  /* 🏡 Friends Lane: the gate, hedges, every lot (a house when a friend lives there), your garden, the end of the lane */
  x.beginPath();pl([[-84.6,-4.5],[-84.6,4.5]]);stroke(P.ink,Math.max(2*u,.55*k)+2*u);stroke('#ff7aa8',Math.max(2*u,.55*k));
  if(!mini){x.beginPath();for(const s of[-1,1])pl([[-80.3,s*37.5],[le-.9,s*37.5]]);pl([[le-1.35,-38],[le-1.35,38]]);stroke(P.hedge,Math.max(2*u,1*k));
    x.beginPath();pl([[le+.2,-4.2],[le+.2,4.2]]);stroke(P.ink,Math.max(2*u,.4*k)+2*u);stroke('#ff6b6b',Math.max(2*u,.4*k));
    const C0=LOC.city,mine=LANE.mine;
    for(const lp of (C0&&C0.lane)||[]){const X0=lp.X,s=lp.s,o2=LANE.own[lp.j];if(!vis(X0-7,-38,X0+7,38))continue;
      R(X0-6.6,Math.min(s*7.1,s*26.1),X0+6.6,Math.max(s*7.1,s*26.1),1.2);x.fillStyle=P.lot;x.fill();
      if(k>3*u){x.beginPath();pl([[X0-4.6,s*11.3],[X0-4.6,s*8.2],[X0-.9,s*8.2]]);pl([[X0+.9,s*8.2],[X0+4.6,s*8.2],[X0+4.6,s*11.3]]);stroke(P.ink,Math.max(u,.18*k)+1.6*u);stroke(P.fence,Math.max(u,.18*k));}   /* the front fence */
      if(lp.j===mine){const g=PLACES.find(q=>q.id==='garden'),q=(a,b)=>lotPt(lp.j,a,b);   /* 🌱 your garden: the beds, the shed and the stepping stones */
        if(g){R(g.x-6.15,g.z-3,g.x+6.15,g.z+3,.8);x.fillStyle=o.dark?'#4f7a4a':'#a2e48a';x.fill();stroke(P.fence,Math.max(u,.14*k));
          x.fillStyle=P.bed;for(const [a,b] of [[-21,-20.9],[-18.3,-20.9],[-15.6,-20.9],[-21,-23],[-18.3,-23],[-15.6,-23]]){const [cx,cz]=q(a,b);R(cx-.9,cz-.6,cx+.9,cz+.6,.25);x.fill();}
          const [sx2,sz2]=q(-13.4,-23.3);R(sx2-.8,sz2-.7,sx2+.8,sz2+.7,.3);x.fillStyle=bc('#ffd6e0');x.fill();stroke(P.ink,u);
          if(k>3*u){x.fillStyle=P.pave;for(let i=0;i<8;i++){const [a,b]=q(-11.45,-7.6-i*1.4);C(a,b,.36);x.fill();}}}}
      if(o2){const pal=LANE_PAL[hashStr(o2.nm.toLowerCase())%LANE_PAL.length],[x1,z1,x2,z2]=mapHouseBounds(lp),sh=Math.max(1.5*u,.5*k);
        x.fillStyle=P.shade;rr(x,X(x1)+sh,Z(z1)+sh,9*k,7*k,1.4*k);x.fill();R(x1,z1,x2,z2,1.4);x.fillStyle=roof(pal[0]);x.fill();stroke(P.ink,1.6*u);
        if(k>2.5*u){R(X0-3.8,z1+.7,X0+3.8,z1+6.3,1);x.fillStyle=o.dark?'rgba(255,255,255,.08)':'rgba(255,255,255,.4)';x.fill();}}
      else if(k>5*u){x.font=`${Math.round(1.6*k)}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('💛',X(X0-3.4),Z(s*7.6));}}}   /* an empty lot: "For a friend 💛" */
  if(mini){x.textAlign='center';x.textBaseline='middle';x.font=`${Math.round(w/26)}px ${FONT}`;for(const p of PLACES)if(p.id!=='garden'&&p.x>-86&&mapShown(p))x.fillText(p.i,X(p.x),Z(p.z));   /* the job map: icons only */
    const ez=Z(0);x.fillStyle='#ff4d8d';x.strokeStyle='#ffffff';x.lineWidth=3;x.beginPath();x.moveTo(w*.006,ez);x.lineTo(w*.036,ez-w*.024);x.lineTo(w*.036,ez+w*.024);x.closePath();x.stroke();x.fill();x.fillText('🏠',w*.068,ez);}   /* 🏡 Friends Lane is past the west edge */
  x.restore();}
/* the badges and names: what can be tapped, by importance (0 = always shown) */
function mapItems(){const it=[],C=LOC.city,nav=NAV&&!NAV.actor?NAV.id:'';
  for(const p of PLACES){if(!mapShown(p))continue;const a=MAP_AT[p.id]||[p.x,p.z],sel=p.id===nav;
    it.push({k:p.id,pl:p,door:!p.flat||p.id==='bus'?p.door:null,i:p.i,n:p.id==='beach'?'Beach →':p.n,x:a[0],z:a[1],pri:p.id==='home'||p.id==='beach'?0:p.flat&&p.id!=='bus'?2:1,me:p.id==='home',sel});}
  for(const p of MAP_FARM)it.push({k:p.id,pl:p,door:p.id==='stables'?p.door:null,i:p.i,n:p.n,x:p.x,z:p.z,pri:1,sel:p.id===nav});
  if(C&&C.lane)for(const lp of C.lane){const o=LANE.own[lp.j];if(!o||lp.j===LANE.mine||o.k===laneMe())continue;const k='lot'+lp.j;it.push({k,lot:lp.j,door:lp.door,i:'🏠',n:o.nm,x:lp.hx,z:lp.hz,pri:2,sel:k===nav});}
  it.push({k:'lane',deco:'lane',i:'🏡',n:'Friends Lane',x:-92,z:0,pri:1},{k:'fc',deco:'fc',i:HOL.cur==='halloween'?'🎃':HOL.cur==='xmas'?'🎄':HOL.cur==='easter'?'🐰':HOL.cur==='valentine'?'💗':'🌸',n:HOL.cur==='halloween'?'Spooky path':'Flower Corner',x:-17,z:-15.6,pri:HOL.cur?1:3});   /* 🚪 in a holiday month the gate is open and the badge says what is there (run 4) */
  return it;}
const mapOverlap=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
const mapCircleHits=(x,y,r,b)=>Math.hypot(x-clamp(x,b[0],b[2]),y-clamp(y,b[1],b[3]))<r;
const MAP_SIDES=[[0,1],[1,0],[-1,0],[0,-1]];
function mapBadgeSpot(px,py,R,front,free,spill=0){
  const fits=(x,y)=>free(x,y,R),step=R*.62;
  if(!front){
    if(fits(px,py))return[px,py];
    for(let d=step;d<=R*10;d+=step)for(let k=0;k<8;k++){const a=k*TAU/8,x=px+d*Math.cos(a),y=py+d*Math.sin(a);if(fits(x,y))return[x,y];}
    return null;
  }
  const {box,axis,along,sign,edge,door}=front,low=box[along],high=box[along+2];
  // Try the closest part of the frontage first, then stagger into the street.
  for(let row=0;row<=16;row++)for(let n=0;n<=row;n++){
    const slide=(row-n)*step;
    for(const off of slide?[slide,-slide]:[0]){
      const cross=door+off;if(cross<low-R-spill||cross>high+R+spill)continue;
      const normal=edge+sign*(R+.2+n*step),x=axis===0?normal:cross,y=axis===0?cross:normal;
      if(fits(x,y))return[x,y,edge,clamp(cross,low,high)];
    }
  }
  return null;
}
function mapLayout(x,footprints){
  const s=MAPV.s,B=mapB(),out=[],rects=footprints.map(b=>b.box.map(v=>v*s)),badges=[],bounds=[B.x1*s,B.z1*s,B.x2*s,B.z2*s];
  const inMap=(l,t,r,b)=>l>=bounds[0]&&t>=bounds[1]&&r<=bounds[2]&&b<=bounds[3];
  const badgeFree=(x,y,r)=>inMap(x-r,y-r,x+r,y+r)&&!rects.some(b=>mapCircleHits(x,y,r,b))&&!badges.some(([a,b,q])=>Math.hypot(x-a,y-b)<r+q);
  const PINK=document.querySelector('#card .uimap')?1.1:1,items=mapItems().filter(uiphMapKeep).sort((a,b)=>Number(!a.door)-Number(!b.door)||a.pri-b.pri);
  for(const it of items){
    const px=it.x*s,py=it.z*s;let R=(clamp(10.5+(s-1)*.7,10,13)-(it.pri>2?1:0))*PINK;
    let front=null;
    if(it.door){
      // Stables has two roofs. Use the one closest to the marked entrance.
      const d=it.door.map(v=>v*s),walls=footprints.filter(b=>b.k===it.k).map(b=>b.box.map(v=>v*s));
      const distance=b=>Math.hypot(d[0]-clamp(d[0],b[0],b[2]),d[1]-clamp(d[1],b[1],b[3]));
      const box=walls.sort((a,b)=>distance(a)-distance(b))[0];
      if(box){
        const sides=[d[1]-box[3],d[0]-box[2],box[0]-d[0],box[1]-d[1]];
        const side=sides.indexOf(Math.max(...sides)),[dx,dy]=MAP_SIDES[side],axis=dx?0:1,along=1-axis,sign=dx||dy;
        front={box,side,axis,along,sign,edge:box[axis+(sign>0?2:0)],door:clamp(d[along],box[along],box[along+2])};
      }
    }
    let spot=mapBadgeSpot(px,py,R+2,front,badgeFree);
    if(!spot&&front){
      R=Math.max(9,R-1.5);
      spot=mapBadgeSpot(px,py,R+2,front,badgeFree)||mapBadgeSpot(px,py,R+2,front,badgeFree,4*R);
    }
    if(!spot)continue;
    const [bx,by,edge,cross]=spot;it.x=bx/s;it.z=by/s;it.R=R;it.lab=null;it.front=front;
    if(front){const a=front.axis===0?[edge,cross]:[cross,edge];if(Math.hypot(bx-a[0],by-a[1])>R+3)it.lead=a.map(v=>v/s);}
    badges.push([bx,by,R+2]);out.push(it);
  }
  // Reserve every badge before trying any name, so a long name cannot push a badge off the map.
  for(const it of out){
    const px=it.x*s,py=it.z*s,R=it.R,fs=it.pri<3?14:13,front=it.front;
    x.font=`800 ${fs}px ${FONT}`;const tw=x.measureText(it.n).width,th=fs*1.15,gap=R+6;
    const spots=[[px-tw/2,py+gap],[px+gap,py-th/2],[px-gap-tw,py-th/2],[px-tw/2,py-gap-th]];
    const order=front?[front.side,...(front.axis===0?[0,3]:[1,2])]:it.k==='beach'?[0,1,3]:[0,1,2,3];
    for(const side of order){
      const [lx,ly]=spots[side],r=[lx-4,ly-3,lx+tw+4,ly+th+3];
      if(front&&(front.sign>0?r[front.axis]<front.edge:r[front.axis+2]>front.edge))continue;
      if(!inMap(...r)||rects.some(q=>mapOverlap(r,q))||badges.some(([a,b,q])=>mapCircleHits(a,b,q,r)))continue;
      rects.push(r);it.lab=[lx-px,ly-py,tw,th,fs];break;
    }
  }
  return out;
}
function mapKey(){const C=LOC.city;return(C&&C.lane?C.lane.map(l=>l.key||'').join(','):'')+'|'+LANE.mine+'|'+LANE_PLOTS.length+'|'+PLACES.length;}   /* the cache picture changes with these */
/* where you are on the map: in town, or at the door of the building you are in */
function mapMe(){const id=CUR?CUR.id:'city';if(id==='city')return{x:P.x,z:P.z,yaw:P.yaw};
  if(id==='beach')return{x:98,z:0,yaw:-Math.PI/2};   /* at the beach: on the sand past the east edge */
  let d=null;const hd=H=>H?[H.x+Math.sin(H.ry)*1.3,H.z+Math.cos(H.ry)*1.3,H.ry+Math.PI]:null;
  if(id==='visit')d=laneHostDoor();else if(id.startsWith('apt'))d=hd(HOUSE(APT.b));else if(id.startsWith('cl_'))d=DOORS.school.city;
  else if(id==='client'){const r=CLRET;d=r&&r.loc&&r.loc!=='city'?hd(HOUSE(APT.b)):hd(HOUSE((r&&r.h)||(S.ds&&S.ds.o&&S.ds.o.h)||'nb'));}
  else if(DOORS[id]&&DOORS[id].city)d=DOORS[id].city;else{const pl=PLACES.find(q=>q.id===INSIDE_AT[id]);if(pl)d=[pl.door[0],pl.door[1],0];}
  return d?{x:d[0],z:d[1],yaw:d[2]||0}:{x:-17,z:-4.6,yaw:0};}
/* friends on the map: friends who hang out in town, and friends online (dots in their house colour) */
function mapPeer(a){const C=LOC.city,door=k=>{const j=LANE.slotOf.get(k);return j!=null&&C.lane&&C.lane[j]?C.lane[j].door:null;};
  if(a.loc==='city'){const q=citySpot(a);return[q[0],q[1]];}if(a.loc==='home')return door(a.peer);
  if(a.loc==='visit')return MP.me&&a.ho===MP.me?DOORS.home.city:door(a.ho);if(a.loc==='beach')return[98,2];
  const pl=PLACES.find(p=>p.id===INSIDE_AT[a.loc]);return pl?pl.door:null;}
function mapFriends(){const out=[];
  for(const f of FRIEND_ACTORS)if(f.loc==='city'&&f.mode!=='away'&&f.mode!=='follow'&&f.g.visible)out.push({x:f.x,z:f.z,c:f.d.look.top||'#ff9ec4',n:f.d.name});
  if(MP.peers)for(const a of MP.peers.values()){const q=mapPeer(a);if(q)out.push({x:q[0],z:q[1],c:LANE_PAL[hashStr(String(a.nm).toLowerCase())%LANE_PAL.length][1],n:a.nm,on:1});}
  return out;}
/* the way along the paths (the walkers' path nodes WP/WE), and along the pavement of Friends Lane */
function mapPath(ax,az,bx,bz){if(Math.hypot(bx-ax,bz-az)<10)return[[ax,az],[bx,bz]];
  const n=WP.length,d=new Array(n).fill(1e9),pv=new Array(n).fill(-1),dn=new Array(n).fill(false),near=(x,z)=>WP.map((p,i)=>[Math.hypot(p[0]-x,p[1]-z),i]).sort((a,b)=>a[0]-b[0]).slice(0,3);
  for(const [dd,i] of near(ax,az))d[i]=Math.min(d[i],dd);
  for(;;){let u=-1,bu=1e9;for(let i=0;i<n;i++)if(!dn[i]&&d[i]<bu){bu=d[i];u=i;}if(u<0)break;dn[u]=true;
    for(const v of NEIGH[u]){const w=d[u]+Math.hypot(WP[u][0]-WP[v][0],WP[u][1]-WP[v][1]);if(w<d[v]){d[v]=w;pv[v]=u;}}}
  let best=-1,bc=1e9;for(const [dd,i] of near(bx,bz))if(d[i]+dd<bc){bc=d[i]+dd;best=i;}
  if(best<0)return[[ax,az],[bx,bz]];const out=[];for(let v=best;v>=0;v=pv[v])out.push(WP[v]);out.reverse();return[[ax,az],...out,[bx,bz]];}
/* 🐴 the farm road: from the town's north gate (x -50) to the farm yard; the way to or from the farm follows it */
const MAP_FROAD=[[-50,-79],[-50,-85.5],[-50,-93.4],[-53.8,-98.9],[-67.2,-101.6],[-80.1,-100.9],[-92.6,-102.9],[-105.2,-101.2],[-116.7,-99.4],[-126.1,-96.15],[-136.1,-91.2],[-150.6,-89.7],[-164.7,-90.3]];
const mapFarmIn=(x,z)=>z<-80.5;
function mapFarmLeg(x,z){let bi=0,bd=1e9;MAP_FROAD.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;bi=i;}});return MAP_FROAD.slice(0,bi+1);}   /* the road from the gate to its point nearest (x,z) */
function mapWay(ax,az,bx,bz){const fa=mapFarmIn(ax,az),fb=mapFarmIn(bx,bz);
  if(fa&&fb)return[[ax,az],[bx,bz]];
  if(fb){const g=MAP_FROAD[0];return[...mapWay(ax,az,g[0],g[1]),...mapFarmLeg(bx,bz).slice(1),[bx,bz]];}
  if(fa){const g=MAP_FROAD[0];return[[ax,az],...mapFarmLeg(ax,az).reverse().slice(0,-1),...mapWay(g[0],g[1],bx,bz)];}
  return mapWayT(ax,az,bx,bz);}
function mapWayT(ax,az,bx,bz){const LN=-82,E=s=>WP[WPN[s<0?'E8':'E7']],sd=z=>z<0?-1:1,
    lane=(x,z)=>{const r=Math.abs(z)>6.8?laneOut(x,z):[],e=r.length?r[r.length-1]:[x,z];return[[x,z],...r,[e[0],sd(z)*5.6]];};   /* out of a yard by its gate, onto the pavement */
  if(ax>=LN&&bx>=LN)return mapPath(ax,az,bx,bz);
  if(ax<LN&&bx<LN)return[...lane(ax,az),...lane(bx,bz).reverse()];
  if(bx<LN){const e=E(sd(bz));return[...mapPath(ax,az,e[0],e[1]),...lane(bx,bz).reverse()];}
  const e=E(sd(az));return[...lane(ax,az),...mapPath(e[0],e[1],bx,bz)];}
function mapRoute(){if(!NAV||!CUR||CUR.id==='beach')return null;const me=mapMe(),G=NAV.goal||NAV.door,k=[Math.round(me.x),Math.round(me.z),Math.round(G[0]*2),Math.round(G[1]*2)].join(',');
  if(k!==MAPV.rk){MAPV.rk=k;MAPV.rt=mapWay(me.x,me.z,G[0],G[1]);}return MAPV.rt;}
/* the view: s = CSS px per metre, (cx,cz) = the middle of the map */
const mapSP=(x,z)=>[(x-MAPV.cx)*MAPV.s+MAPV.W/2,(z-MAPV.cz)*MAPV.s+MAPV.H/2];
const mapWP=(sx,sy)=>[MAPV.cx+(sx-MAPV.W/2)/MAPV.s,MAPV.cz+(sy-MAPV.H/2)/MAPV.s];
function mapSmin(){const B=mapB();return Math.min(MAPV.W/(B.x2-B.x1),MAPV.H/(B.z2-B.z1));}
function mapComfy(){return clamp(Math.min(MAPV.W,MAPV.H)/85,mapSmin(),MAP_SMAX);}   /* about 85 m across: comfy to read */
function mapClampV(){const B=mapB(),s=MAPV.s=clamp(MAPV.s,mapSmin(),MAP_SMAX),hw=MAPV.W/2/s,hh=MAPV.H/2/s;   /* you can't lose the town */
  const bp=((($('mpCard')||{}).offsetHeight||0)+16)/s;   /* (the town's bottom row can scroll up above the card at the bottom: run 4, stage 3) */
  MAPV.cx=B.x2-B.x1<=2*hw?(B.x1+B.x2)/2:clamp(MAPV.cx,B.x1+hw,B.x2-hw);MAPV.cz=B.z2-B.z1+bp<=2*hh?(B.z1+B.z2+bp)/2:clamp(MAPV.cz,B.z1+hh,B.z2-hh+bp);}
function mapHome(z){const me=mapMe();if(z||MAPV.s<mapComfy())MAPV.s=mapComfy();MAPV.cx=me.x;MAPV.cz=me.z;mapClampV();}
function mapShow(fit){if(!NAV||!MAPV.W)return;const me=mapMe(),G=NAV.goal||NAV.door,[gx,gy]=mapSP(G[0],G[1]),pad=clamp(MAPV.W*.15,40,70),bot=Math.max(80,(($('mpCard')||{}).offsetHeight||0)+26);   /* the place is off the screen (or picked from the list): show you and the place */
  if(!fit&&gx>pad&&gx<MAPV.W-pad&&gy>pad&&gy<MAPV.H-bot)return;
  const B=NAV.actor||!Number.isFinite(NAV.x)?G:(MAP_AT[NAV.id]||[NAV.x,NAV.z]),x1=Math.min(me.x,G[0],B[0]),x2=Math.max(me.x,G[0],B[0]),z1=Math.min(me.z,G[1],B[1]),z2=Math.max(me.z,G[1],B[1]),   /* you, the door and the badge */
    sf=Math.min((MAPV.W-2*pad)/Math.max(1,x2-x1),(MAPV.H-pad-bot)/Math.max(1,z2-z1));
  MAPV.s=fit?Math.min(mapComfy(),sf):Math.min(MAPV.s,sf);mapClampV();MAPV.cx=(x1+x2)/2;MAPV.cz=(z1+z2)/2+(bot-pad)/2/MAPV.s;mapClampV();}
function mapZoom(f,px,py){const s0=MAPV.s;if(px==null){px=MAPV.W/2;py=MAPV.H/2;}const [wx,wz]=mapWP(px,py);MAPV.s=clamp(s0*f,mapSmin(),MAP_SMAX);
  MAPV.cx=wx-(px-MAPV.W/2)/MAPV.s;MAPV.cz=wz-(py-MAPV.H/2)/MAPV.s;mapClampV();mapZui();mapDraw();}
function mapZui(){const cv=$('mapc');if(!cv)return;const zi=document.querySelector('#card [data-a="mapz:1"]'),zo=document.querySelector('#card [data-a="mapz:-1"]'),mn=mapSmin(),lv=1+Math.round(Math.log(MAPV.s/mn)/Math.log(1.6));
  if(zi)zi.disabled=MAPV.s>=MAP_SMAX-.001;if(zo)zo.disabled=MAPV.s<=mn+.001;const t='Map of Cozy Town (zoom '+lv+')';if(cv.getAttribute('aria-label')!==t)cv.setAttribute('aria-label',t);}
/* draw: the cache picture (again when needed), then the names, the dotted way, the job's dot, friends and you */
function mapDraw(force){const cv=$('mapc');if(!MAPV.on)return;if(!cv){mapOff();return;}
  const cw=cv.clientWidth,ch=cv.clientHeight;if(cw<40||ch<40)return;const dpr=Math.min(2,devicePixelRatio||1),W=Math.round(cw*dpr),H=Math.round(ch*dpr);
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
  if(cw!==MAPV.W||ch!==MAPV.H||dpr!==MAPV.dpr){const first=!MAPV.W;MAPV.W=cw;MAPV.H=ch;MAPV.dpr=dpr;MAPV.bv=null;if(first){mapHome(true);mapShow();}mapClampV();mapZui();}   /* opened: centred on you (and the way, if it is long) */
  if(force)MAPV.lay=null;const x=cv.getContext('2d'),dark=mapDark(),key=dark+'|'+mapKey()+'|'+HOL.cur,s=MAPV.s,k=s*dpr,v=[MAPV.cx-cw/2/s,MAPV.cz-ch/2/s,MAPV.cx+cw/2/s,MAPV.cz+ch/2/s];let b=MAPV.bv;
  const pz=MAPV.g&&MAPV.g.n===2&&b&&s/b.s>.7&&s/b.s<1.45;   /* while pinching, the cache picture is stretched a little and painted again when the fingers let go */
  if(force||!b||b.key!==key||(b.s!==s&&!pz)||v[0]<b.x1||v[1]<b.z1||v[2]>b.x2||v[3]>b.z2){const m=MAP_M/s,B=MAPV.base||(MAPV.base=document.createElement('canvas')),bw=Math.round((cw+2*MAP_M)*dpr),bh=Math.round((ch+2*MAP_M)*dpr);
    b={x1:v[0]-m,z1:v[1]-m,x2:v[2]+m,z2:v[3]+m,s,key};if(B.width!==bw||B.height!==bh){B.width=bw;B.height=bh;}try{mapPaint(B.getContext('2d'),b.x1,b.z1,k,bw,bh,{dark,u:dpr});}catch(e){console.warn('map',e);}MAPV.bv=b;}   /* a slip in one layer never leaves the map one flat colour (run 4, item 10) */
  const lk=key+'|'+(NAV&&!NAV.actor?NAV.id:'');
  if(!MAPV.lay||MAPV.lay.s!==s||MAPV.lay.key!==lk){
    const roofs=mapFootprints();MAPV.lay={s,key:lk,roofs,items:mapLayout(x,roofs)};
  }
  const P2=dark?MAP_PAL.dark:MAP_PAL.light,t=performance.now()/1000,S2=(wx,wz)=>[((wx-MAPV.cx)*s+cw/2)*dpr,((wz-MAPV.cz)*s+ch/2)*dpr];
  {const bk=b.s*dpr,sw=Math.min(MAPV.base.width,(v[2]-v[0])*bk),sh=Math.min(MAPV.base.height,(v[3]-v[1])*bk);x.setTransform(1,0,0,1,0,0);
    const r0=b.s===s?Math.round:(q=>q);x.drawImage(MAPV.base,r0(clamp((v[0]-b.x1)*bk,0,MAPV.base.width-sw)),r0(clamp((v[1]-b.z1)*bk,0,MAPV.base.height-sh)),sw,sh,0,0,W,H);}x.lineJoin='round';x.lineCap='round';
  const rt=mapRoute();
  if(rt&&rt.length>1){const pts=rt.map(p=>S2(p[0],p[1]));x.beginPath();pts.forEach(([a,c],i)=>i?x.lineTo(a,c):x.moveTo(a,c));x.strokeStyle='rgba(255,77,141,.24)';x.lineWidth=13*dpr;x.stroke();
    const gap=14*dpr;let carry=gap-(t*24*dpr)%gap;x.fillStyle='#ff4d8d';x.strokeStyle='#ffffff';x.lineWidth=2*dpr;   /* the dots walk towards the place */
    for(let i=1;i<pts.length;i++){const [a,c]=pts[i-1],[e,f]=pts[i],L=Math.hypot(e-a,f-c);let d=carry;for(;d<=L;d+=gap){x.beginPath();x.arc(a+(e-a)*d/L,c+(f-c)*d/L,3.8*dpr,0,TAU);x.fill();x.stroke();}carry=d-L;}}
  if(NAV){const G=NAV.goal||NAV.door,[gx,gy]=S2(G[0],G[1]),ph=(t%1.4)/1.4;x.beginPath();x.arc(gx,gy,(8+12*ph)*dpr,0,TAU);x.strokeStyle=`rgba(255,77,141,${.7*(1-ph)})`;x.lineWidth=3*dpr;x.stroke();
    x.beginPath();x.arc(gx,gy,6*dpr,0,TAU);x.fillStyle='#ff4d8d';x.fill();x.strokeStyle='#ffffff';x.lineWidth=2.5*dpr;x.stroke();}
  {const T=jobTarget();if(T){const col=JOB_DOT,[tx,ty]=S2(T.x,T.z);x.beginPath();x.arc(tx,ty,9*dpr,0,TAU);x.fillStyle=col;x.fill();x.lineWidth=3*dpr;x.strokeStyle=col==='#ffffff'?'#1d1622':'#ffffff';x.stroke();
    if(S.job==='delivery'&&S.dl&&S.dl.o&&S.dl.o.r){x.beginPath();x.arc(tx,ty,14*dpr,0,TAU);x.lineWidth=4*dpr;x.strokeStyle='#ffc400';x.stroke();}}}
  x.textAlign='center';x.textBaseline='middle';
  const items=MAPV.lay.items.slice();if(NAV&&NAV.actor)items.push({i:NAV.i,n:NAV.n,x:NAV.door[0],z:NAV.door[1],R:18,sel:1,lab:null});
  /* Keep the same safe name positions while panning. A name under your arrow waits until it clears. */
  const me=mapMe(),[mx,my]=S2(me.x,me.z),ph=(t%1.6)/1.6,big=t-MAPV.you<2.2,A=21*dpr,meB=[mx-A,my-A,mx+A,my+A],vis=[],
    hit=(r,L)=>L.some(o=>o!==r&&mapOverlap(r,o)),inC=r=>r[0]>=0&&r[1]>=0&&r[2]<=W&&r[3]<=H,rects=()=>vis.flatMap(o=>o.l?[o.b,o.l]:[o.b]);
  for(const it of items){const [bx,by]=S2(it.x,it.z),R=it.R*dpr;it.showLab=false;it._tap=null;
    if(bx<-120*dpr||bx>W+120*dpr||by<-60*dpr||by>H+60*dpr)continue;const o={it,bx,by,R,b:[bx-R,by-R,bx+R,by+R],l:null};
    if(it.lab){const [lx,ly,tw,th]=it.lab,r=[bx+lx*dpr,by+ly*dpr,bx+(lx+tw)*dpr,by+(ly+th)*dpr];
      const pad=3*dpr,a=[r[0]-pad,r[1]-pad,r[2]+pad,r[3]+pad];
      if(inC(a)&&!mapOverlap(a,meB)&&(!document.querySelector('#card .uimap')||it.sel||it.me)){o.l=r;it.showLab=true;}}   /* (the phone's small map: names only for the picked place and home) */
    vis.push(o);}
  const fl=[];for(const f of mapFriends()){const [fx,fy]=S2(f.x,f.z),r=(f.on?8:6.5)*dpr;if(fx>=-50&&fx<=W+50&&fy>=-50&&fy<=H+50)fl.push([f,fx,fy,r,[fx-r,fy-r,fx+r,fy+r]]);}
  if(document.querySelector('#card .uimap')){const put=vis.filter(o=>!mapOverlap(o.b,meB)).map(o=>o.b),ring=(cx,cy,r,R0)=>{const a0=Math.atan2(cy-my,cx-mx)||-Math.PI/2;for(let k=0;k<18;k++){const a=a0+(k%2?1:-1)*Math.ceil(k/2)*.45,px=mx+Math.cos(a)*(A+R0+r),py=my+Math.sin(a)*(A+R0+r),q=[px-r,py-r,px+r,py+r];if(!put.some(o=>mapOverlap(q,o)))return[px,py,q];}return[cx,cy,[cx-r,cy-r,cx+r,cy+r]];};   /* (owner 7 Dec) pins and friends under or on top of your arrow move to a ring round it, a thin line back to where they are */
    for(const o of vis){if(!mapOverlap(o.b,meB))continue;const [px,py,q]=ring(o.bx,o.by,o.R,4*dpr);o.lead=[o.bx,o.by];o.bx=px;o.by=py;o.b=q;o.l=null;o.it._tap=[px/dpr,py/dpr];put.push(q);}
    for(let i=0;i<vis.length;i++)for(let j=0;j<i;j++){const a=vis[i],b=vis[j];if(!mapOverlap(a.b,b.b))continue;let dx=a.bx-b.bx,dy=a.by-b.by,d=Math.hypot(dx,dy);if(d<.01){dx=1;dy=0;d=1;}const need=a.R+b.R+3*dpr-d;if(need<=0)continue;if(!a.lead)a.lead=[a.bx,a.by];a.bx+=dx/d*need;a.by+=dy/d*need;a.b=[a.bx-a.R,a.by-a.R,a.bx+a.R,a.by+a.R];a.l=null;a.it._tap=[a.bx/dpr,a.by/dpr];}   /* (round 19) pins that sit on each other move apart, a thin line back */
    for(const q of fl){const hitO=mapOverlap(q[4],meB)||put.some(o=>mapOverlap(q[4],o));if(hitO){const [px,py,b]=ring(q[1],q[2],q[3],4*dpr);q.push([q[1],q[2]]);q[1]=px;q[2]=py;q[4]=b;}put.push(q[4]);}}
  const name=o=>{const it=o.it,Y=(o.l[1]+o.l[3])/2;x.font=`800 ${it.lab[4]*dpr}px ${FONT}`;x.textAlign='left';x.lineWidth=4.5*dpr;x.strokeStyle=P2.halo;x.strokeText(it.n,o.l[0],Y);x.fillStyle=it.sel?(dark?'#ffb3cf':'#d6286a'):P2.txt;x.fillText(it.n,o.l[0],Y);x.textAlign='center';};
  x.strokeStyle=dark?'rgba(234,225,249,.58)':'rgba(61,44,94,.48)';x.lineWidth=1.5*dpr;x.beginPath();
  for(const {it,bx,by,lead} of vis)if(lead){x.moveTo(lead[0],lead[1]);x.lineTo(bx,by);}else if(it.lead){const [a,b]=S2(...it.lead);x.moveTo(a,b);x.lineTo(bx,by);}for(const q of fl)if(q[5]){x.moveTo(q[5][0],q[5][1]);x.lineTo(q[1],q[2]);}x.stroke();
  for(const o of vis){const {it,bx,by,R}=o;
    x.beginPath();x.arc(bx,by+1.5*dpr,R,0,TAU);x.fillStyle=P2.shade;x.fill();
    x.beginPath();x.arc(bx,by,R,0,TAU);x.fillStyle=it.sel?'#ffe5f2':P2.badge;x.fill();x.lineWidth=(it.sel||it.me?3:2)*dpr;x.strokeStyle=it.sel||it.me?'#ff4d8d':P2.badgeE;x.stroke();
    if(document.querySelector('#card .uimap')){const p=uiphPinPath(it.k);x.save();x.translate(bx-R*.62,by-R*.62);x.scale(R*1.24/24,R*1.24/24);x.fillStyle='#7a4fd6';x.fill(p);x.restore();}   /* (the phone's map: its drawn icons) */
    else{x.font=`${Math.round(R*1.17)}px ${FONT}`;x.fillStyle='#3d2c5e';x.fillText(it.i,bx,by+R*.07);}
    if(o.l)name(o);}
  /* you: a pink arrow with a white outline and a soft pulse */
  x.beginPath();x.arc(mx,my,(document.querySelector('#card .uimap')?(big?16+12*ph:11+7*ph):(big?22+26*ph:15+15*ph))*dpr,0,TAU);x.fillStyle=`rgba(255,77,141,${(big?.45:.3)*(1-ph)})`;x.fill();
  x.save();x.translate(mx,my);x.rotate(-me.yaw);const a=1.25*dpr;x.beginPath();x.moveTo(0,-15*a);x.lineTo(11*a,11*a);x.lineTo(0,5*a);x.lineTo(-11*a,11*a);x.closePath();
  x.lineWidth=7*dpr;x.strokeStyle='#3d2c5e';x.stroke();x.lineWidth=3.5*dpr;x.strokeStyle='#ffffff';x.stroke();x.fillStyle='#ff4d8d';x.fill();x.restore();
  const taken=[...rects(),meB,...fl.map(q=>q[4]),...vis.map(o=>[o.bx-o.R,o.by-o.R,o.bx+o.R,o.by+o.R])];   /* ("You!" keeps off the pins too: UI PHONE, 6 Dec) */
  for(const r of MAPV.lay.roofs||[]){const [a,b]=S2(r.box[0],r.box[1]),[c,d]=S2(r.box[2],r.box[3]);taken.push([a,b,c,d]);}   /* (4 Dec, owner: names never over buildings) friends' names and "You!" keep off the roofs too */
  for(const [f,fx,fy,r] of fl){x.beginPath();x.arc(fx,fy,r,0,TAU);x.fillStyle=f.c;x.fill();x.lineWidth=2.5*dpr;x.strokeStyle='#ffffff';x.stroke();   /* online friends: a bigger dot (over your arrow, so it never hides them) */
    x.lineWidth=1.2*dpr;x.strokeStyle=P2.ink;x.beginPath();x.arc(fx,fy,r+1.6*dpr,0,TAU);x.stroke();}
  for(const o of vis)if(o.l&&hit(o.l,fl.map(q=>q[4])))name(o);   /* a place's name a friend's dot lies on is drawn again over the dot (run 4 finish: Rosie's dot hid the S of "Spooky path") */
  if(big&&!document.querySelector('#card .uimap')){x.font=`800 ${15*dpr}px ${FONT}`;const tw=x.measureText('You!').width+18*dpr,ov=q=>taken.reduce((a,o)=>a+Math.max(0,Math.min(q[2],o[2])-Math.max(q[0],o[0]))*Math.max(0,Math.min(q[3],o[3])-Math.max(q[1],o[1])),0);let cx=mx,cy=my-34*dpr,bo=Infinity;   /* "You!" above you, or below, right or left: the side that covers the least */
    for(const [qx,qy] of[[mx,my-34*dpr],[mx,my+34*dpr],[mx+A+6*dpr+tw/2,my],[mx-A-6*dpr-tw/2,my],[mx+A+tw/2,my-30*dpr],[mx-A-tw/2,my-30*dpr],[mx+A+tw/2,my+30*dpr],[mx-A-tw/2,my+30*dpr]]){const q=[qx-tw/2,qy-13*dpr,qx+tw/2,qy+13*dpr],v=inC(q)?ov(q):Infinity;if(v<bo){bo=v;cx=qx;cy=qy;if(!v)break;}}
    taken.push([cx-tw/2,cy-13*dpr,cx+tw/2,cy+13*dpr]);rr(x,cx-tw/2,cy-13*dpr,tw,26*dpr,13*dpr);x.fillStyle='#ff4d8d';x.fill();x.lineWidth=2.5*dpr;x.strokeStyle='#ffffff';x.stroke();x.fillStyle='#ffffff';x.fillText('You!',cx,cy+dpr);}
  x.font=`800 ${13*dpr}px ${FONT}`;
  for(const [f,fx,fy,r,own] of fl){const tw=x.measureText(f.n).width/2,tk=taken.filter(o=>o!==own);   /* (run 4 finish: not tested against its own dot: with the air round it every side touched the dot, so no friend's name was drawn since stage 3) */   /* a friend's name above the dot, or below, right or left: where it covers nothing (else no name) */
    for(const [qx,qy] of[[fx,fy-17*dpr],[fx,fy+17*dpr],[fx+r+5*dpr+tw,fy],[fx-r-5*dpr-tw,fy]]){const q=[qx-tw,qy-9*dpr,qx+tw,qy+9*dpr];if(!inC(q)||hit([q[0]-7*dpr,q[1]-2*dpr,q[2]+7*dpr,q[3]+2*dpr],tk)||q[0]<6*dpr||q[1]<6*dpr||q[2]>W-6*dpr||q[3]>H-6*dpr)continue;   /* (names stay inside the map) */taken.push(q);   /* with a little air round it (run 4, stage 3: "Finn" ran into "Duck Pond" and read as one name) */
      x.lineWidth=4*dpr;x.strokeStyle=P2.halo;x.strokeText(f.n,qx,qy);x.fillStyle=P2.txt;x.fillText(f.n,qx,qy);break;}}}
/* the card at the bottom: the place you picked (how far, 🚶 Let's go!, ✕), or a tip */
function mapCard(){const el=$('mpCard');if(!el)return;let h;
  if(NAV){const me=mapMe(),G=NAV.goal||NAV.door,d=Math.round(Math.hypot(G[0]-me.x,G[1]-me.z)),
      sub=CUR.id==='beach'?'Take the bus home first 🚌':MAPV.beach&&NAV.id==='bus'?d+' m away · the Beach Bus leaves from here 🏖️':NAV.actor?d+' m away · walking around':(CUR.id!=='city'?'Go outside first · ':'')+d+' m away';
    h=`<span class="mpc-i">${NAV.i}</span><span class="mpc-t"><b>${esc(NAV.n)}</b><span>${sub}</span></span><button class="btn mint mpgo" data-a="mapgo">🚶 Let's go!</button><button class="btn x" data-a="mapclr" aria-label="Stop showing the way">✕</button>`;}
  else h='';   /* (UI PHONE, 6 Dec: no tip lines on the map) */
  if(h!==MAPV.ch){MAPV.ch=h;el.innerHTML=h;el.classList.toggle('go',!!NAV);el.classList.toggle('tipgone',!NAV);clearTimeout(MAPV.tipT);if(!NAV)MAPV.tipT=setTimeout(()=>{if(!NAV&&$('mpCard'))$('mpCard').classList.add('tipgone');},4000);}   /* (run 4, stage 3: the tip fades after a moment: it sat on the map's bottom row) */
  for(const b of document.querySelectorAll('#card .place')){const on=!!NAV&&b.dataset.a==='mapsel:'+(MAPV.beach&&NAV.id==='bus'?'beach':NAV.id);if(b.classList.contains('on')!==on){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);}}}
function mapBounce(sel){const b=document.querySelector(sel);if(!b)return;MAPV.hop^=1;b.classList.remove('hop','hop2');b.classList.add(MAPV.hop?'hop':'hop2');}
/* tap on the map: your arrow, a badge or a name, a building, a lot on Friends Lane */
function mapTap(px,py){const me=mapMe(),[mx,my]=mapSP(me.x,me.z);
  const items=MAPV.lay?.items||[],[wx,wz]=mapWP(px,py);
  let best=null,near=null,nearName=null,bd=1e9;
  for(const it of items){const [bx,by]=it._tap||mapSP(it.x,it.z),d=Math.hypot(bx-px,by-py);   /* (a pin moved off your arrow is tapped where it is drawn) */
    if(d<=it.R+2){best=it;break;}
    if(d<=Math.max(22,it.R+10)&&d<bd){bd=d;near=it;}
    if(it.showLab){const [lx,ly,tw,th]=it.lab,dx=px-bx-lx,dy=py-by-ly;
      if(dx>=-3&&dx<=tw+3&&dy>=-3&&dy<=th+3){best=it;break;}
      if(dx>=-6&&dx<=tw+6&&dy>=-6&&dy<=th+6)nearName=it;
    }
  }
  // The actual roof wins over a nearby badge's extra tap area.
  if(!best)for(const {k,box:[x1,z1,x2,z2]} of MAPV.lay?.roofs||[]){
    if(k&&wx>=x1&&wx<=x2&&wz>=z1&&wz<=z2){best=items.find(it=>it.k===k);if(best)break;}
  }
  if(!best&&Math.hypot(mx-px,my-py)<24){ACT.mapme();return true;}
  best=best||nearName||near;
  if(!best){let ba=1e9;
    for(const p of PLACES){if(!mapShown(p))continue;const r=p.r,inside=r?Math.hypot(wx-p.x,wz-p.z)<=r+1:Math.abs(wx-p.x)<=p.w/2+1&&Math.abs(wz-p.z)<=p.d/2+1,ar=r?r*r*3:p.w*p.d;if(inside&&ar<ba){ba=ar;best={pl:p};}}
    const C=LOC.city;if(!best&&C&&C.lane)for(const lp of C.lane)if(Math.abs(wx-lp.X)<=6.6&&wz*lp.s>=6.5&&wz*lp.s<=26.5){const o=LANE.own[lp.j];best=o&&o.k===laneMe()?{pl:PLACES.find(q=>q.id==='home')}:o?{lot:lp.j}:{deco:'free'};break;}
    if(!best&&wx>-23.6&&wx<-10.4&&wz>-24.8&&wz<-6.8)best={deco:'fc'};}
  if(best)mapPick(best);return!!best;}
function mapPick(it,fit){
  if(it.deco){SFX.tap();toast(it.deco==='fc'?(fcOpen()?(HOL.cur==='halloween'?'🎃 The Flower Corner: the gate is open! The Spooky path winds through it after 18:00 👻':'🌸 The Flower Corner: the gate is open, come in!'):'🌸 The Flower Corner: a little garden full of flowers (the gate opens for holidays)!'):it.deco==='lane'?'🏡 Friends Lane: every friend who plays has a house here!':'💛 This spot is for a friend! When a friend plays with you, their house pops up here.',3.4);return;}
  let id,go;
  if(it.lot!=null){const o=LANE.own[it.lot],lp=LOC.city.lane[it.lot];if(!o||!lp)return;id='lot'+it.lot;go=()=>setNavTo({id,n:o.nm+"'s house",i:'🏠',nt:1,x:lp.hx,z:lp.hz,door:lotPt(it.lot,-17,-6.9)},true);}
  else{const pl=it.pl;if(!pl)return;id=pl.id;go=()=>{MAPV.beach=pl.id==='beach'&&CUR.id!=='beach';if(MAPV.beach)setNav('beach',true);else setNavTo(pl,true);};}
  const same=NAV&&!NAV.actor&&(NAV.id===id||(id==='beach'&&MAPV.beach&&NAV.id==='bus'));if(same&&id==='bus')MAPV.beach=false;   /* the bus stop itself now (not "the way to the beach"): its own row in the list and its own card */
  if(same){SFX.tap();mapCard();mapShow(fit);mapBounce('#mpCard');}else{go();SFX.pop();MAPV.hint='';mapCard();mapShow(fit);}   /* (the card first: the map makes room for it) */
  mapCard();mapZui();mapDraw();}
/* one finger drags, two fingers pinch; a short touch without moving is a tap */
function mapEv(cv){const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
  const gest=()=>{const ps=[...MAPV.ptr.values()];if(ps.length===1)MAPV.g={n:1,x:ps[0].x,y:ps[0].y,cx:MAPV.cx,cz:MAPV.cz,drag:false};
    else if(ps.length>=2){const [a,c]=ps,mx=(a.x+c.x)/2,my=(a.y+c.y)/2,[wx,wz]=mapWP(mx,my);MAPV.g={n:2,d:Math.max(20,Math.hypot(a.x-c.x,a.y-c.y)),s:MAPV.s,wx,wz};}else MAPV.g=null;};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(_){}const [px,py]=at(e);MAPV.ptr.set(e.pointerId,{x:px,y:py});
    MAPV.tap=MAPV.ptr.size===1?{id:e.pointerId,x:px,y:py,t:performance.now()}:null;gest();});
  cv.addEventListener('pointermove',e=>{const p=MAPV.ptr.get(e.pointerId),g=MAPV.g;if(!p||!g)return;[p.x,p.y]=at(e);const ps=[...MAPV.ptr.values()];
    if(g.n===1&&ps.length===1){const dx=p.x-g.x,dy=p.y-g.y;if(!g.drag&&Math.hypot(dx,dy)<8)return;g.drag=true;MAPV.cx=g.cx-dx/MAPV.s;MAPV.cz=g.cz-dy/MAPV.s;}
    else if(g.n===2&&ps.length>=2){const [a,c]=ps;MAPV.s=clamp(g.s*Math.hypot(a.x-c.x,a.y-c.y)/g.d,mapSmin(),MAP_SMAX);MAPV.cx=g.wx-((a.x+c.x)/2-MAPV.W/2)/MAPV.s;MAPV.cz=g.wz-((a.y+c.y)/2-MAPV.H/2)/MAPV.s;}
    else return;mapClampV();mapDraw();});
  const up=e=>{if(!MAPV.ptr.has(e.pointerId))return;const T=MAPV.tap,[px,py]=at(e);MAPV.ptr.delete(e.pointerId);
    if(e.type==='pointerup'&&T&&T.id===e.pointerId&&Math.hypot(px-T.x,py-T.y)<10&&performance.now()-T.t<800){const L=MAPV.last,now=performance.now();
      if(L&&now-L.t<380&&Math.hypot(px-L.x,py-L.y)<30&&!L.hit){MAPV.last=null;mapZoom(1.6,px,py);}else MAPV.last={t:now,x:px,y:py,hit:mapTap(px,py)};}   /* a double tap on the map zooms in */
    MAPV.tap=null;gest();mapZui();mapDraw();};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('lostpointercapture',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();const [px,py]=at(e);mapZoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?30:1),-150,150)*.0028),px,py);},{passive:false});
  cv.addEventListener('gesturestart',e=>e.preventDefault());}
/* open the map: centred on you at a comfy zoom (the list of places is at the side on big screens, behind 📋 Places on small ones) */
function openMap(){const narrow=window.matchMedia&&matchMedia(MAP_NARROW).matches;PH.app='map';PH.chat=null;
  Object.assign(MAPV,{on:true,W:0,H:0,g:null,tap:null,last:null,bv:null,lay:null,rk:'',rt:null,hint:'',ch:'',list:!narrow,you:performance.now()/1000});MAPV.ptr.clear();   /* "You!" pops up for a moment */
  if(!NAV)MAPV.beach=false;
  const list=PLACES.filter(mapShown).concat(MAP_FARM).map(p=>`<button class="place" data-a="mapsel:${p.id}" aria-pressed="false"><span class="pi">${p.i}</span>${esc(p.n)}</button>`).join('');
  openPanel(`<div class="mp${MAPV.list?' lst':''}" role="dialog" aria-label="Map"><div class="mp-hd"><button class="btn x" data-a="phapp:" aria-label="Back to the phone">‹</button><h2>🗺️ Map</h2>
    <button class="btn white mpl${MAPV.list?' on':''}" data-a="maplist" aria-pressed="${MAPV.list}">📋 Places</button><button class="btn x" data-a="close" aria-label="Close">✕</button></div>
    <div class="mp-body"><div class="mp-list"><div class="places">${list}</div></div><div class="mp-wrap"><canvas id="mapc" aria-label="Map of Cozy Town"></canvas>
    <div class="mp-ctl"><button class="btn mpb me" data-a="mapme" aria-label="Show me where I am">📍 Me</button><button class="btn mpb" data-a="mapz:1" aria-label="Zoom in">+</button><button class="btn mpb" data-a="mapz:-1" aria-label="Zoom out">−</button></div>
    <div class="mp-card" id="mpCard" role="status"></div></div></div></div>`,{cls:'mapcard',onClose:()=>{mapOff();PH.app=null;PH.chat=null;PH.jobs=false;}});
  mapCtlPlace();mapEv($('mapc'));mapCard();mapDraw();setTimeout(()=>{if(MAPV.on)mapDraw(true);},0);const ml=document.querySelector('#card .mp-list');if(ml)ml.addEventListener('scroll',mapListMore,{passive:true});}
function mapWorldDraw(){if(fading&&Number(getComputedStyle($('fade')).opacity)===1)return;const cv=renderer.domElement;if(!MAPV.on||!$('mapc')){renderer.render(scene,camera);return;}
  let h=MAPV.hold;if(h&&h.width===cv.width&&h.height===cv.height){renderer.info.reset();return;}
  renderer.render(scene,camera);if(!h){h=MAPV.hold=document.createElement('canvas');h.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none';h.setAttribute('aria-hidden','true');cv.after(h);}
  h.width=cv.width;h.height=cv.height;h.getContext('2d').drawImage(cv,0,0);}   /* the map stays live over the last town picture */
function mapOff(){MAPV.hold?.remove();MAPV.hold=null;MAPV.on=false;MAPV.ptr.clear();MAPV.g=null;MAPV.bv=null;MAPV.lay=null;if(MAPV.base){MAPV.base.width=MAPV.base.height=0;MAPV.base=null;}}
function mapCtlPlace(){const c=document.querySelector('.mp-ctl'),h=document.querySelector('.mp-hd');if(!c||!h||document.querySelector('#card .uishop'))return;if(innerWidth>innerHeight&&innerHeight<520||innerWidth>=900){c.classList.add('inhd');h.insertBefore(c,h.querySelector('[data-a="close"]'));}}   /* 📍 on a phone held sideways the Me and zoom buttons move up into the title row, off the map's labels (run 4, stage 3) */
function mapTick(){if(!$('mapc')){mapOff();return;}mapCard();mapDraw();mapListMore();}
/* 🧹 glitch fixes, pass 2 (the map on small phones): held upright, the card's buttons go under its words (the words had ~150 px: 5 lines);
   held sideways, the list of places has 5 narrower columns, so every place fits; a list that still scrolls shows a little bouncing ⬇️ */
{const st=document.createElement('style');st.textContent='@media (max-width:440px){.mp-card.go{flex-wrap:wrap;row-gap:6px}.mp-card.go .mpc-t{flex:1 1 calc(100% - 40px)}.mp-card.go .mpgo{flex:1 1 auto}}'
  +'@media (max-height:500px){.mp-list .places{grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:5px}.mp-list .place{min-height:44px;padding:3px 6px;gap:4px;font-size:13px;line-height:1.1}.mp-list .place .pi{font-size:18px}}'
  +'.mp-list.more::after{content:"⬇️";position:sticky;bottom:0;z-index:3;display:block;height:46px;margin:-46px 0 0;padding-top:20px;box-sizing:border-box;background:linear-gradient(to bottom,transparent,var(--paper) 62%);font-size:19px;line-height:22px;text-align:center;pointer-events:none}body:has(#panel:not([hidden]) #card .mp) #left{visibility:hidden}';
 document.head.appendChild(st);}
function mapListMore(){const l=document.querySelector('#card .mp-list');if(l)l.classList.toggle('more',!!MAPV.list&&l.scrollHeight-l.clientHeight-l.scrollTop>12);}
ACT.mapsel=id=>{const pl=mapPlace(id);if(!pl)return;if(MAPV.list&&window.matchMedia&&matchMedia(MAP_NARROW).matches&&!document.querySelector('#card .uimap'))ACT.maplist();mapPick({pl},true);};   /* from the list: show you and the place */
ACT.mapgo=()=>{const n=NAV;closePanel();if(!n)return;SFX.pop();toast(CUR.id==='beach'?'🚌 Take the bus home first, then follow the arrow to '+theN(n)+'!':MAPV.beach&&n.id==='bus'?'🏖️ The beach bus leaves from the 🚌 bus stop at the park. Follow the arrow!':'📍 Follow the arrow to '+theN(n)+'!',3);};
ACT.mapclr=()=>{clearNav();MAPV.beach=false;MAPV.hint='';mapCard();mapDraw();};
ACT.mapme=()=>{mapHome(false);MAPV.you=performance.now()/1000;MAPV.hint='me';mapBounce('#card [data-a="mapme"]');mapCard();mapZui();mapDraw();};
ACT.mapz=d=>{mapZoom(+d>0?1.6:1/1.6);};
/* ⌨️ on a PC: + and − zoom, the arrow keys (or W A S D) move the map, M closes it */
function mapKeys(e){const c=e.code;if(c==='KeyM'){closePanel();return true;}if(c==='Equal'||c==='NumpadAdd'){mapZoom(1.6);return true;}if(c==='Minus'||c==='NumpadSubtract'){mapZoom(1/1.6);return true;}
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]}[c];if(!d)return false;e.preventDefault();MAPV.cx+=d[0]*80/MAPV.s;MAPV.cz+=d[1]*80/MAPV.s;mapClampV();mapDraw();return true;}
ACT.maplist=()=>{MAPV.list=!MAPV.list;const m=document.querySelector('#card .mp'),b=document.querySelector('#card [data-a="maplist"]');if(m)m.classList.toggle('lst',MAPV.list);
  if(b){b.classList.toggle('on',MAPV.list);b.setAttribute('aria-pressed',MAPV.list);}setTimeout(()=>{if(MAPV.on)mapDraw();},0);};
if(MAP_MQ){const f=()=>{if(MAPV.on)mapDraw(true);};if(MAP_MQ.addEventListener)MAP_MQ.addEventListener('change',f);else if(MAP_MQ.addListener)MAP_MQ.addListener(f);}
/* showing the way to a place */
let NAV=null,BEACON=null;
function setNav(id,quiet){if(id==='beach'&&CUR&&CUR.id!=='beach'){setNavTo(PLACES.find(p=>p.id==='bus'),quiet);if(!quiet)toast('🏖️ The beach bus leaves from the 🚌 bus stop at the park. Follow the arrow!',3.6);return;}   /* 🚌 the bus is the way to the beach */
  const pl=PLACES.find(p=>p.id===id);if(pl)setNavTo(pl,quiet);}
function setNavTo(pl,quiet){NAV=pl.actor?pl:Object.assign({},pl,{goal:pl.door,door:pl.door.slice()});if(!quiet)closePanel();   /* NAV.door: where the arrow points now (updNav), NAV.goal: the place */
  if(!BEACON){BEACON=new THREE.Group();const m=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,16,12,1,true),new THREE.MeshBasicMaterial({color:'#ff7aa8',transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));m.position.y=8;BEACON.add(m);LOC.city.dyn.add(BEACON);}
  if(BEACON.pin){BEACON.remove(BEACON.pin);}const pin=label(pl.i,1.4,{bg:null,bw:0,pad:6});pin.position.y=3.4;BEACON.add(pin);BEACON.pin=pin;BEACON.position.set(pl.door[0],0,pl.door[1]);BEACON.visible=true;
  $('nav').hidden=false;if(!quiet){SFX.pop();toast('📍 Follow the arrow to '+theN(pl)+'!',2.8);}updNav();}
function clearNav(){NAV=null;$('nav').hidden=true;if(BEACON)BEACON.visible=false;}
function updNav(){if(!NAV)return;if(NAV.actor){const f=NAV.actor;if(f.mode==='away'){toast('😴 '+NAV.n+' went home to sleep.',3);clearNav();return;}if(f.loc===CUR.id&&CUR.id!=='city'){toast('📍 You found '+NAV.n+'! 🎉',2.8,2);SFX.yay();clearNav();return;}
    if(f.loc==='city'){NAV.door[0]=f.x;NAV.door[1]=f.z;if(BEACON)BEACON.position.set(f.x,0,f.z);}}
  if(CUR.id!=='city'){if(INSIDE_AT[CUR.id]===NAV.id){qEvent('find:'+NAV.id);toast('📍 You found '+theN(NAV)+'! 🎉',2.8,2);SFX.yay();clearNav();return;}if(CUR.id==='beach'){navBeach();return;}navSet(NAV.i+' '+NAV.n+': go outside first','none');return;}
  const G=NAV.goal;if(G){const a=P.x>-84,b=G[0]>-84;let w=a===b?G:[a?Math.max(P.x-12,-88):Math.min(P.x+12,-80),0];   /* 🏡 between town and Friends Lane: along the middle of the big road */
    if(!a&&Math.abs(P.z)>6.8){const r=laneOut(P.x,P.z);if(r.length>2)w=r.find(q=>Math.hypot(q[0]-P.x,q[1]-P.z)>1)||w;}   /* in a yard or garden on Friends Lane: out by the gate first */
    const fi=mapFarmIn(P.x,P.z),fg=mapFarmIn(G[0],G[1]);if(fi!==fg){const L=mapFarmLeg(P.x,P.z),q=fi?(L.length>1&&Math.hypot(L[L.length-1][0]-P.x,L[L.length-1][1]-P.z)<6?L[L.length-2]:L[L.length-1]):MAP_FROAD[0];if(fi)w=q;else if(!a){if(Math.abs(P.z)<=6.8)w=[Math.min(P.x+12,-80),0];}else if(P.z>-77)w=q;}   /* 🐴 to or from the farm: along the farm road and through the town's north gate */
    NAV.door[0]=w[0];NAV.door[1]=w[1];}
  const dx=NAV.door[0]-P.x,dz=NAV.door[1]-P.z,d=G?Math.hypot(G[0]-P.x,G[1]-P.z):Math.hypot(dx,dz);if(d<3.2){if(NAV.id==='beach'){toast('🏖️ This gate is just for looking! 🚌 The beach bus leaves from the park.',3.4,2);SFX.pop();clearNav();return;}qEvent('find:'+NAV.id);toast('📍 You found '+theN(NAV)+'! 🎉'+(NAV.actor?' Talk to her!':''),2.8,2);SFX.yay();clearNav();return;}
  const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),rel=Math.atan2(dx*rx+dz*rz,dx*fx+dz*fz);
  navSet(NAV.i+' '+NAV.n+' '+Math.round(d)+' m',`rotate(${rel}rad)`);}
/* the pink arrow bar: its words change only when they really change (a new text reflows the HUD column) */
function navSet(t,tf){const a=$('navArrow'),b=$('navTxt');if(b.textContent!==t)b.textContent=t;if(a.style.transform!==tf)a.style.transform=tf;}
/* 🏖️ at the beach the arrow shows the way to the beach bus stop: the bus takes you to town first (then it points to your place again) */
function navBeach(){const [x,z]=busW(2.2,1.9,busXZ('beach',0)),dx=x-P.x,dz=z-P.z,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);
  navSet(NAV.id==='home'?'🚌 Take the bus home':'🚌 Take the bus to town',Math.hypot(dx,dz)<2.5?'none':`rotate(${Math.atan2(dx*rx+dz*rz,dx*fx+dz*fz)}rad)`);}
$('navX').addEventListener('click',()=>{SFX.tap();clearNav();});
function qCard(Q,st,k,hard){let foot;const p=hard?'h':'q',ne=s=>String(s).replace(/\s*(\p{Extended_Pictographic}\uFE0F?)+/gu,'').trim();Q=Object.assign({},Q,{t:ne(Q.t),d:ne(Q.d),steps:Q.steps&&Q.steps.map(sp=>Object.assign({},sp,{d:ne(sp.d)}))});const steps=Q.steps;   /* (UI PHONE, 6 Dec: words, no emojis inside the quest's text) */
  const total=steps?steps.length:Q.n,done=steps?(st?steps.filter((sp,i)=>((st.c||[])[i]||0)>=sp.n).length:0):Math.floor(st&&st.n||0);
  const list=steps?`<ul class="qsteps">${steps.map((sp,i)=>{const c=st&&st.c?(st.c[i]||0):0,ok=c>=sp.n;return`<li class="${ok?'ok':''}"><i class="uiqstep${ok?' ok':''}" aria-hidden="true">${ok?'✓':''}</i><span>${esc(sp.d).replace(/ at the (.+)$/,(m,a)=>' at the '+a.replace(/ /g,'\u00a0'))}${sp.n>1&&!ok&&st?' ('+Math.floor(c)+'/'+sp.n+')':''}</span></li>`;}).join('')}</ul>`:'';
  if(!st)foot=`<button class="btn mint qbtn" data-a="${p}sign:${k}">Sign up</button>`;
  else if(st.s==='on')foot=`<span class="qprog"><i style="width:${Math.round(done/total*100)}%"></i></span><span class="qn">${done}/${total}${steps?' steps':''}</span>`;
  else if(st.s==='ready')foot=`<button class="btn butter qbtn" data-a="${p}get:${k}">Get ${Q.r} 🪙</button>`;
  else foot=`<span class="qdone">✔ Done</span>`;
  return`<div class="qcard${hard?' hard':''}"><div class="qtop">${document.querySelector('#card .uiph')||PH.app?uiphQIcon(Q,k):`<span class="qi">${Q.i}</span>`}<div><div class="qt">${esc(Q.t)}${hard?'<span class="qtag">Hard</span>':''}${document.querySelector('#card .uiph')||PH.app?uiphStars(!steps?1:steps.length<=2?1:steps.length===3?2:3):steps?'<span class="qtag tricky">Tricky</span>':''}</div><div class="qd">${esc(Q.d)}</div></div></div>${list}<div class="qfoot"><span class="qr">${Q.r} 🪙</span>${foot}</div></div>`;}
function openPhone(app,chat){PH.app=app||null;PH.chat=chat||null;PH.jobs=false;if(chat){msgs().u[chat]=0;updPhoneBadge();}SFX.tap();renderPhone();}
const phDate=()=>wdName();   /* (owner 7 Dec: the Pet Show is the Today card's, not a line under the greeting) */
/* 🕐 an open phone keeps its clock right: refreshed with the HUD clock */
function phClock(){const ph=UI.open&&$('card').querySelector('.phone');if(!ph)return;const c=clockStr(S.time),set=(el,v)=>{if(el&&el.textContent!==v)el.textContent=v;};
  set(ph.querySelector('.ph-status span'),c);set(ph.querySelector('.ph-clock'),c);{const e=ph.querySelector('.uicoins');if(e&&e.dataset.c!==String(S.coins)){e.dataset.c=S.coins;e.innerHTML=uiphCoin(S.coins);}const b=ph.querySelector('.uibar'),bh=uiphBar();if(b&&b.dataset.h!==bh){b.dataset.h=bh;b.innerHTML=bh;}}set(ph.querySelector('.uiwd'),uiphGreet());{const w=ph.querySelector('.uiwxc'),k=w&&uiphWx().match(/uiwx-(\w+)/);if(w&&k&&!w.classList.contains('uiwx-'+k[1])){const d=document.createElement('div');d.innerHTML=uiphWxCard();if(d.firstChild)w.replaceWith(d.firstChild);}}   /* (the weather card changes with the sky while the phone is open) */{const w=ph.querySelector('.uiwid .uiwx'),k=w&&uiphWx().match(/uiwx-(\w+)/);if(w&&k&&!w.classList.contains('uiwx-'+k[1])){const d=document.createElement('div');d.innerHTML=uiphWx();if(d.firstChild)w.replaceWith(d.firstChild);}}   /* (hunt r58 C01) the date widget's badge too (the sideways phone shows only this one) */set(ph.querySelector('.ph-date'),phDate());
  const k=wdIdx()+','+(isShowDay()?showDone()?2:S.time>=PS_OFF?3:1:0)+','+(psLeft()?1:0);if(ph.dataset.ck&&ph.dataset.ck!==k&&(PH.app==='cal'||!PH.app)){   /* (hunt r26 C01, on the new phone) a new day or the Pet Show closing redraws the open Calendar or the home screen (scroll kept) */
    const sc=ph.querySelector('.uibody .ph-screen'),top=sc?sc.scrollTop:0;renderPhone();const p2=$('card').querySelector('.phone'),s2=p2&&p2.querySelector('.uibody .ph-screen');if(s2)s2.scrollTop=top;if(p2)p2.dataset.ck=k;return;}
  ph.dataset.ck=k;}
function renderPhone(){if(PH.app==='map'){PH.shopIn='map';openMap();uiphMapIn();return;}uiphPaneFirst();if(MAPV.on)mapOff();hardCheck();PH.shopIn=null;const a=PH.app==='furn'&&!dsHere()?'shop':PH.app,q=S.q;let body='';PH.app=a;   /* 📱 UI PHONE (6 Dec): the home screen and every app's header (uiphHome, uiphHd: no coins pill, the status bar has them) */
  if(!a){body=uiphHome();}
  else{const hd=uiphHd;
    if(a==='quest'){const tab=PH.tab;
      body=uiphQTabs(tab==='hard'?'hard':'daily');
      if(tab==='daily')body+=q.list.filter(k=>getQ(k)).map(k=>qCard(getQ(k),q.st[k],k,false)).join('');
      else{const ord=k=>{const st=S.hard[k];return !st?2:st.s==='ready'?0:st.s==='on'?1:3;};body+=Object.keys(HARD).sort((a,b)=>ord(a)-ord(b)).map(k=>qCard(hq(k)||HARD[k],S.hard[k],k,true)).join('');}}
    else if(a==='mp'){PH.newPeer=0;body=hd('Contacts')+mpPhone();}
    else if(a==='pp'){body=uiphPerson();}
    else if(a==='bank'){body=uiphBank();}
    else if(a==='me'){body=uiphMe();}
    else if(a==='call'){body=uiphCall();}
    else if(a==='nb'){body=uiphNb();}
    else if(a==='shop'){body=uiphShop();}
    else if(SOCAPP[a]){body=SOCAPP[a]();}   /* 💌 a friend's thread, the world chat, a friend's card, the blocked list (25 Nov, js/08-hud.js) */
    else if(a==='job'){const j=jobPhone();body=hd('Job')+`<div class="ph-job" style="display:contents">${j}</div>`;PH.jobH=j;}
    else if(a==='furn'){body=hd('Furniture','shop')+furnPhone();setTimeout(thumbFill,0);}
    else if(a==='msg'){const C=PH.chat&&CHATS[PH.chat];body=(C?`<div class="ph-hd"><button class="btn ph-back" data-a="chat:" aria-label="Back to chats">‹</button><h3 class="chh">${uiphChatFace(PH.chat).replace('class="uiav uiface"','class="uiav uiface uism"')}${C.h||C.n.split(' · ')[0]}</h3></div>`:hd('Messages'))+msgPhone();}
    else if(a==='cal'){body=uiphLand()?uiphCalR():hd('Calendar')+uiphCal();}
    else if(a==='skills'){body=uiphQTabs('skills')+Object.keys(SKILLS).map(k=>{const s=sk(k),K=SKILLS[k],need=xpNeed(s.lv),pct=s.lv>=MAXLV?100:Math.round(s.xp/need*100);
      const top=s.lv>=MAXLV,c=UIPH_C[Object.keys(SKILLS).indexOf(k)%UIPH_C.length];return`<div class="qcard uisk"><span class="uiringw"><span class="uiring${top?' top':''}" style="--p:${top?100:Math.round(s.lv/MAXLV*100)};--c:${c}"><span><b>${s.lv}</b><i class="uilvt">Lv</i></span></span><small class="uixp">${top?'Max':s.xp+'/'+need}</small></span><div class="uisk-t"><div class="qt"><span class="uiskic" style="--c:${c}">${uiphSvg(UIPH_G[UIPH_SKG[k]])}</span>${K.n}</div></div></div>`;}).join('');}
    else if(a==='vet'){body=uiphLand()?uiphPetR(1):hd('Vet')+vetPhone();}   /* 🩺 stage 2 (screens-vet-app) */
    else{PH.app='pets';body=uiphLand()?uiphPetR(0):uiphPets();}}
  const bo=(PH.app||'')!==(PH.lastA||'');PH.lastA=PH.app||'';const fr=(!phoneOpen()?' uifresh':'')+(PH.mirror&&PH.app==='me'?' uimir':'');if(PH.mirror&&PH.app!=='me')PH.mirror=0;   /* 🫧 a little bounce when an app opens (UI PHONE, 6 Dec) */
  openPanel(`<div class="phone uiph${fr}${nightF(S.time)>.5?' uinight':''}" role="dialog" aria-label="Phone" style="${uiphCase()}"><div class="uiph-in"><div class="ph-status"><span>${clockStr(S.time)}</span><i class="uinotch"></i><span class="uistat"><span class="uibar">${uiphBar()}</span></span></div><div class="uibody">${uiphLand()&&UIPH_SPLIT[PH.app]?`<div class="uipane-l">${uiphLeft(UIPH_SPLIT[PH.app])}</div>`:''}<div class="ph-screen${PH.app?'':' uihs'}${bo?' uibo':''}${uiphLand()&&(PH.app==='mp'||(PH.app==='msg'&&!PH.chat))?' uipick'+(PH.app==='mp'?' uipickc':''):''}">${uiphLand()&&(PH.app==='mp'||(PH.app==='msg'&&!PH.chat))?'':body}</div></div><button class="ph-home" data-a="uihome" aria-label="${PH.app?'Home screen':'Close phone'}"></button></div></div>`,{cls:'phonecard',onClose:()=>{PH.app=null;PH.chat=null;PH.jobs=false;PH.mirror=0;}});phClock();if(SOCAPP[PH.app])socAfter();uiphNpcIn();uiphFit();{const ph=document.querySelector('#card .uiph');if(ph){uiphSwipe(ph);uiphLock(ph);}}
  updPhoneBadge();if(PH.app==='msg'&&PH.chat){const sc=document.querySelector('#card .uibody .ph-screen');if(sc){sc.scrollTop=sc.scrollHeight;const q=PH.jobs&&[...sc.querySelectorAll('.bub.them')].pop(),hd=sc.querySelector(':scope>.ph-hd');const l=q||[...sc.querySelectorAll('.bub')].pop();if(l){const t=l.getBoundingClientRect().top-sc.getBoundingClientRect().top-(hd?hd.offsetHeight:0)-6;if(q||t<0)sc.scrollTop+=t-8;}uiphSnapAll(document.querySelector('#card .uiph'));}}}   /* (run 4 finish: a newest message taller than the screen opens at its top: the thank-you photo's top was under the header on a sideways phone) */   /* (the job cards: from Rosie's question down, so on a short screen the first jobs are in view; run 4, stage 3) */
function jobPhoneLive(){if(PH.app!=='job'||!phoneOpen())return;const b=document.querySelector('#card .ph-job');if(!b)return;const j=jobPhone();if(j!==PH.jobH){PH.jobH=j;b.innerHTML=j;}}   /* an open Job card follows a new booking and the pizza clock; the screen keeps its scroll (hunt r18 C02) */
ACT.phapp=a=>{PH.app=a||null;PH.chat=null;PH.jobs=false;renderPhone();};
ACT.nav=id=>setNav(id);
ACT.mpretry=()=>{MP.tries=Math.max(MP.tries,1);clearTimeout(MP.rt);mpConnect();};ACT.mphelp=()=>{MP.help=!MP.help;renderPhone();};
ACT.mpgo=i=>{const a=MP.list[+i];if(!a)return;if(a.loc==='home'){goKnock(a.peer);return;}if(a.loc==='visit'){if(MP.me&&a.ho===MP.me)ACT.gohome();else if(a.ho&&MP.peers.has(a.ho))goKnock(a.ho);else toast('🏠 '+a.nm+' is visiting a friend. Try again soon!',3);return;}
  if(a.loc!=='studio'&&a.loc!=='client'&&busWarp(a.loc==='beach'?'beach':'city',a.nm))return;   /* 🚌 the beach and back: only by bus */
  if(a.loc==='studio'){toast('👗 '+a.nm+' is changing clothes. Try again soon!',3);return;}if(a.loc==='client'){toast('🛋️ '+a.nm+' is busy on a Designer job. Try again soon!',3);return;}   /* (hunt r49 C01) the client room is the worker's own: Go put you in an empty copy */if(a.loc==='city'){const sp=citySpot(a);warpTo('city',sp[0],sp[1],a.nm);return;}if(a.ab&&a.loc.startsWith('apt'))APT.b=a.ab;   /* (hunt r21 C01) the friend's building, so the exit leads out of it */
  warpTo(a.loc,a.rx,a.rz,a.nm);};
ACT.mpvisit=i=>{const a=MP.list[+i];if(a)goKnock(a.peer);};
ACT.mpsay=i=>{mpSay(+i);if(!PH.app)closePanel();};ACT.mpemo=i=>{mpSay(undefined,+i);if(!PH.app)closePanel();};
ACT.qtab=t=>{PH.tab=t;renderPhone();};
ACT.hsign=k=>{S.hard[k]={s:'on',n:0};SFX.pop();toast('Signed up: '+hq(k).t+'!',2.6);change();renderPhone();};
ACT.hget=k=>{const st=S.hard[k],H=hq(k);if(!st||st.s!=='ready'||!H)return;S.coins+=H.r;SFX.coin();SFX.yay();
  const lv=(st.lv|0)+1,N=hq(k,lv);if(N){S.hard[k]={s:'on',n:0,lv};setTimeout(()=>{SFX.pop();toast('🔥 New challenge: '+N.t+'! '+N.d,4.2);},800);}else st.s='done';
  updPhoneBadge();change();renderPhone();hardCheck();};
ACT.qsign=k=>{const Q=getQ(k);if(!Q||!S.q.list.includes(k)){renderPhone();return;}   /* a card from yesterday: redraw today's list (hunt 11 C03) */S.q.st[k]={s:'on',n:0};SFX.pop();toast('Signed up: '+Q.t+'!',2.6);change();renderPhone();};
ACT.qget=k=>{const st=S.q.st[k],Q=getQ(k);if(!st||st.s!=='ready'||!Q)return;st.s='done';S.coins+=Q.r;SFX.coin();SFX.yay();uiphThanks(k);
  const idx=S.q.list.indexOf(k),C=questCandidates(Math.random),hist=new Set(S.qhist||[]),base=(Q.steps?C.tricky:C.simple).filter(q=>!S.q.used.includes(q));
  const pool=base.filter(q=>!hist.has(q)).length?base.filter(q=>!hist.has(q)):base;
  if(idx>=0&&pool.length){const nk=pick(pool),N=getQ(nk);S.q.list[idx]=nk;S.q.used.push(nk);qHist([nk]);delete S.q.st[k];setTimeout(()=>toast('📱 New quest: '+N.t+' '+N.i,3),900);}
  updPhoneBadge();change();renderPhone();};

/* recipe book */
function recipeInfo(r){const F=FOODS[r.id];return{n:r.n||F.n,i:r.i||F.i,out:r.makes?r.makes:[r.id,1]};}
function openRecipes(note){S.cooked=S.cooked||{};
  const winter=gardenWinter(),rows=RECIPES.map(r=>{const R=recipeInfo(r),can=Object.entries(r.need).every(([k,n])=>(S.bag[k]||0)>=n),O=FOODS[R.out[0]];
    return`<div class="rc"><div class="qtop"><span class="qi">${R.i}</span><div style="flex:1"><div class="qt">${esc(R.n)}${S.cooked[r.id]?' ✔':''}</div><div>${Object.entries(r.need).map(([k,n])=>{const it=itemInfo(k),ok=(S.bag[k]||0)>=n;return`<span class="ing ${ok?'ok':''}">${it.i} ${n>1?n+' ':''}${esc(it.n)}${k==='strawberry'&&!ok&&winter?' · grows outside winter':''}</span>`;}).join('')}</div></div></div>
      <div class="qfoot"><span class="qr">Makes ${R.out[1]>1?R.out[1]+' ':''}${O.i}</span><button class="btn ${can?'mint':'white'} qbtn" data-a="cookr:${r.id}" ${can?'':'disabled'}>Cook</button></div></div>`;}).join('');
  openPanel(`<div class="hd"><h2>📖 Recipes</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div><p class="note">Buy ingredients at the market, or grow them in your garden!</p>${note?`<p class="note" role="status">${esc(note)}</p>`:''}${rows}`);}
ACT.cookr=id=>{const r=RECIPES.find(x=>x.id===id);if(!r)return;if(!Object.entries(r.need).every(([k,n])=>(S.bag[k]||0)>=n))return;
  for(const [k,n] of Object.entries(r.need))S.bag[k]-=n;const R=recipeInfo(r);S.bag[R.out[0]]=(S.bag[R.out[0]]||0)+R.out[1];S.cooked=S.cooked||{};S.cooked[id]=1;
  SFX.pop();SFX.yay();const note='You made '+R.n.toLowerCase()+'! '+R.i+' It\'s in your bag 🎒';addXP('cook',6);qEvent('cook');qEvent('cook:'+id);change();openRecipes(note);};

/* settings */
function openSettings(){const fromTitle=!PLAYING;
  openPanel(`<div class="hd"><h2>⚙️ Settings</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div>
    <div class="opt"><span>Look speed</span><span class="row" style="margin:0">${[['Slow',.6],['Normal',1],['Fast',1.6]].map(([n,v])=>`<button class="btn ${SET.look===v?'butter':'white'}" data-a="slook:${v}">${n}</button>`).join('')}</span></div>
    <div class="opt"><span>Sound</span><button class="btn ${SET.sound?'mint':'white'}" data-a="ssound">${SET.sound?'🔊 On':'🔇 Off'}</button></div>
    <div class="opt"><label for="danceLatency">Dance audio delay</label>
      <span class="row" style="margin:0;align-items:center;justify-content:flex-end"><input id="danceLatency" type="range" aria-description="Positive values help when speakers play the beat late" min="-200" max="200" step="5" value="${dnLatency()}" style="width:min(160px,37vw);height:44px;accent-color:#9b53bc">
      <output id="danceLatencyValue" for="danceLatency" style="min-width:65px;text-align:right;color:inherit">${dnLatency()} ms</output></span>
    </div>
    <div class="opt"><span>Dance arrow travel</span><span class="row" style="margin:0"><button class="btn ${!SET.danceUp?'butter':'white'}" data-a="dnopt:down" aria-pressed="${!SET.danceUp}">Down ↓</button><button class="btn ${SET.danceUp?'butter':'white'}" data-a="dnopt:up" aria-pressed="${!!SET.danceUp}">Up ↑</button></span></div>
    <div class="opt"><span>Dance arrow size</span><span class="row" style="margin:0"><button class="btn ${SET.danceSmall?'butter':'white'}" data-a="dnopt:standard" aria-pressed="${!!SET.danceSmall}">Standard</button><button class="btn ${!SET.danceSmall?'butter':'white'}" data-a="dnopt:large" aria-pressed="${!SET.danceSmall}">Large</button></span></div>
    <div class="opt"><span>Dance motion</span><span class="row" style="margin:0"><button class="btn ${!SET.danceCalm?'butter':'white'}" data-a="dnopt:regular" aria-pressed="${!SET.danceCalm}">Regular</button><button class="btn ${SET.danceCalm?'butter':'white'}" data-a="dnopt:calm" aria-pressed="${!!SET.danceCalm}">Calm</button></span></div>
    <div class="opt"><span>Graphics</span><span class="row" style="margin:0"><button class="btn ${SET.gfx==='nice'?'butter':'white'}" data-a="sgfx:nice">Pretty</button><button class="btn ${SET.gfx==='fast'?'butter':'white'}" data-a="sgfx:fast">Fast</button></span></div>
    <div class="opt"><span>🍕 Pizza job</span><button class="btn white" data-a="tutgo">📖 Show me the tips</button></div>
    <div class="opt"><span>🎨 Designer job</span><button class="btn white" data-a="dtutgo">📖 Show me the tips</button></div>
    <div class="opt"><span>✂️ Hairstylist job</span><button class="btn white" data-a="hstutgo">📖 Show me the tips</button></div>
    <div class="opt"><span>📸 Photographer job</span><button class="btn white" data-a="pttutgo">📖 Show me the tips</button></div>
    <!-- (27 Nov 2026, owner: the notepad is gone, so its switch is too; the pages stay in the save) -->
    ${PLAYING&&S&&S.pets.length?`<div class="opt"><span>🐾 Pets</span><span class="row" style="margin:0"><button class="btn mint" data-a="fetchpets">🐾 Bring my pets to me</button><button class="btn sky" data-a="mypets">🐾 My pets</button></span></div>`:''}
    ${PLAYING?'<div class="opt"><span>Stuck somewhere?</span><button class="btn mint" data-a="gohome">🏠 Take me home</button></div>':''}
    ${socOn()?`<div class="opt"><span>🌍 World chat</span><button class="btn ${SET.wchat!==false?'mint':'white'}" data-a="swchat" aria-pressed="${SET.wchat!==false}">${SET.wchat!==false?'💬 On':'Off'}</button></div>`:''}
    ${MV.on?'<div class="opt"><span>📱 Another iPad or phone</span><button class="btn sky" data-a="mvopen">📦 Move my game</button></div>':''}
    ${mvBefore()?'<div class="opt"><span>↩️ Your old game</span><button class="btn white" data-a="mvundo">↩️ Bring it back</button></div>':''}
    <p class="note">${TOUCHY?'Walk: drag on the left side. Look: drag on the right side. Jump: ⬆️. Run: 🏃. Tap things to use them.':'Walk: WASD. Look: drag with the mouse. Jump: Space. Run: hold Shift. Use things: E or click. Bag: B.'}</p>
    <div class="row"><button class="btn coral" data-a="wipe">🗑️ Start a new game</button></div>`,{cls:'setcard',onClose:()=>{WIPE=false;}});
  const delay=$('danceLatency'),value=$('danceLatencyValue');
  delay.oninput=()=>{value.textContent=delay.value+' ms';};
  delay.onchange=()=>{SET.danceLatency=Number(delay.value);saveSet();};
}
ACT.fetchpets=()=>{if(!S||!S.pets.length){toast('You don\'t have any pets yet! Adopt one at the Pet Shop. 🐾',3);return;}
  /* 🐾 up to 3 come (pet update 1): the ones following you first, then pets waiting somewhere, then pets at home; a pet left waiting somewhere else goes home */
  const go=[...PET_ACTORS.filter(p=>!p.d.stay),...PET_ACTORS.filter(p=>p.d.stay&&!petAtHome(p.d)),...PET_ACTORS.filter(p=>petAtHome(p.d))].slice(0,PET_FOLLOW);
  let n=0;for(const p of go)p.loc=null;for(const p of go){const d=p.d;d.stay=false;delete d.home;nearMe(p,++n,1);
    d.loc=p.loc;p.tx=p.x;p.tz=p.z;[d.x,d.z]=toSave(p.loc,p.x,p.z);p.g.visible=true;p.g.position.set(p.x,p.g.position.y,p.z);}
  for(const p of PET_ACTORS)if(!go.includes(p)&&!petAtHome(p.d))petGoHome(p);
  SFX.yay();change();saveLocal();const nm=go.length===1?go[0].d.name:go.length+' pets';toast('🐾 '+nm+' '+(go.length===1?'is':'are')+' right here with you!'+(S.pets.length>go.length?' The others wait at home 🏡':''),3);closePanel();};
ACT.gohome=()=>{if(CUR.id==='beach'&&!CR){closePanel();if(DECO.on)decoEnd();fade(()=>{const L=LOC.beach,d=DOORS.beach.inside;P.sit=null;P.ride=null;P.x=L.ox+d[0];P.z=L.oz+d[1];P.yaw=d[2];P.pitch=0;bringFollowers();saveLocal();busWarp('city');setNav('home',true);});return;}   /* at the beach: back to the boardwalk (home is by bus), and the pink arrow shows the way to your house */
  closePanel();if(DECO.on)decoEnd();fade(()=>{if(P.horse)farmOff(true);   /* off the horse first: it walks back to the farm (hunt 14 C01) */if(CR){if(CR.av){scene.remove(CR.av.root);mpFreeAv(CR.av.root);}CR=null;camera.clearViewOffset();}setLoc('home');const L=LOC.home;P.x=L.ox;P.z=L.oz+DOORS.home.inside[1];P.yaw=0;P.pitch=0;P.sit=null;P.ride=null;
  $('hud').hidden=false;resize();bringFollowers();saveLocal();toast('Home sweet home! 🏡',2.6);});};
let WIPE=false;
ACT.dnopt=v=>{
  if(v==='up'||v==='down')SET.danceUp=v==='up';
  if(v==='standard'||v==='large')SET.danceSmall=v==='standard';
  if(v==='easy'||v==='hard')SET.danceEasy=v==='easy';   /* 🎵 27 Nov: the one who starts a dance picks its level for both */
  if(v==='calm'||v==='regular')SET.danceCalm=v==='calm';
  if(DANCE.laneFx)DANCE.laneFx.dirty=true;
  $('dnHud')?.classList.toggle('dnCalm',dnCalm());
  saveSet();openSettings();
};
ACT.slook=v=>{SET.look=+v;saveSet();openSettings();};
ACT.ssound=()=>{SET.sound=!SET.sound;saveSet();audioInit();openSettings();};
ACT.spad=()=>{SET.pad=SET.pad===false;saveSet();dcardUpd(true);leftFit();openSettings();};   /* ✏️ the Notepad switch (run 4, item 24): off hides the notepad, on brings it back; the notes stay in their own storage */
ACT.sgfx=v=>{SET.gfx=v;saveSet();if(v==='nice'){AQ.lv=0;AQ.lock=20000;try{localStorage.removeItem('cozytown-q');}catch(e){}}applyGfx();openSettings();};   /* (tapping Pretty starts the auto speed steps from the top again) */
ACT.padrest=()=>{if(!PAD.del){toast('No deleted page to bring back',2);return;}SFX.tap();
  openPanel(`<div class="hd"><h2>✏️ Last page</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div><p class="line">Do you want to bring back the last page you deleted?</p><canvas id="padPrev" width="340" height="230"></canvas><div class="row"><button class="btn mint" data-a="padyes">✅ Yes, bring it back</button><button class="btn white" data-a="padno">No</button></div>`);
  const c=$('padPrev');padPaint(c.getContext('2d'),c.width,c.height,PAD.del,2,false);};
ACT.padyes=()=>{if(!PAD.del)return;const L=PAD.pages.length-1;if(!PAD.pages[L].length)PAD.pages[L]=PAD.del;else PAD.pages.push(PAD.del);PAD.del=null;PAD.i=PAD.pages.length-1;padSave();padFlip();closePanel();SFX.yay();toast('📄 Your page is back!',2.4);};
ACT.padno=()=>openSettings();
/* 🗑️ Start a new game: a card of its own asks first ("No, keep my game" / "Yes, start over", in other places than the Settings button, and a
   second tap within 0.8 s doesn't count), and the game is kept: ⚙️ Settings → ↩️ Bring it back (the same place Move my game keeps a game) */
ACT.wipe=()=>{const h=mvHere(),pets=h&&Array.isArray(h.pets)?h.pets.length:0;WIPE=performance.now()||1;
  openPanel(`<div class="hd"><h2>🗑️ Start a new game?</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div>
    ${h?`<div class="mvgame"><b>${mvNm(h)}</b><span>🪙 ${Math.round(+h.coins||0)}${pets?' · 🐾 '+pets+(pets>1?' pets':' pet'):''}</span></div>`:''}
    <p class="line">${h?'Your game goes away and a brand-new game starts. You can bring it back later in ⚙️ Settings.':'A brand-new game starts.'}</p>
    <div class="row"><button class="btn mint" data-a="close">💗 No, keep my game</button><button class="btn coral" data-a="wipeyes">🗑️ Yes, start over</button></div>`,{cls:'wipeask',onClose:()=>{WIPE=false;}});};
ACT.wipeyes=()=>{if(!WIPE||!mvOn('wipeask')){toast('💗 Your game is still here!',2.4);return;}   /* (only right after "Start a new game") */
  if(performance.now()-WIPE<800)return;   /* the second tap of a quick double tap: it doesn't count */
  WIPE=false;try{if(PLAYING&&DECO.on)decoEnd();}catch(e){}if(PLAYING&&S)saveLocal();let old=null;try{old=localStorage.getItem(LS);}catch(e){}   /* (furniture in your hands goes back to storage first) */
  if(mvGame(old)){try{localStorage.setItem(MV.OLD,old);}catch(e){closePanel();toast('😢 Oops, that did not work. Your game is still here!',3.4);return;}   /* kept: ↩️ Bring it back */
    try{sessionStorage.setItem('cozytown-new','1');}catch(e){}}   /* (the title says where it is) */
  SAVEOFF=true;clearTimeout(CSAVE.tm);CSAVE.dirty=false;   /* (SAVEOFF: leaving the page used to save the old game right back) */
  try{localStorage.removeItem(LS);}catch(e){}CSAVE.remote=null;if(CSAVE.ref){CSAVE.ref.delete().catch(()=>{});CSAVE.ref=null;}location.reload();};
/* 📦 Move my game (GitHub version only). Device 1 sends its save under a 6-letter code that works for 10 minutes
   (worlds/cozy-town/move/<CODE>); device 2 types the code and gets the very same save: it replaces the game there and the page
   starts again, the same way as opening the game. The code is taken down when it is used, runs out, or its card closes.
   The database says no (or inside Claude, whose saves already follow your claude.ai account) = no button in Settings. */
const MV={on:false,dead:false,ref:null,off:0,code:'',exp:0,iv:0,lis:null,tries:[],got:null,mk:false,go:false,
  PATH:'worlds/cozy-town/move',K:'cozytown-move',OLD:'cozytown-save-old',AB:'BCDFGHJKLMNPRSTVWXZ',MAX:60000,LIFE:600000,   /* code letters: no vowels (no words by accident), no I, O or Q */
  TC:['#ffd45c','#5fd4b0','#7cc8ff','#b79cff','#ff9ec4','#ff8a6b'],TR:[-3,2,-2,3,-2,2],   /* the letter tiles: the logo's colours and tilt */
  BAD:"Hmm, that code doesn't work. Check the letters and try again! 🔍"};
const mvDev=()=>!TOUCHY?'computer':Math.min(innerWidth,innerHeight)<500?'phone':'iPad';   /* what this one is called in the words on the cards */
{const st=document.createElement('style');st.textContent='.mvbig{display:flex;flex-direction:column;gap:12px;margin-top:16px}.mvb{width:100%;font-size:22px;min-height:62px;line-height:1.15}'
  +'.mvt{display:flex;justify-content:center;gap:8px;margin:16px 0 6px}.mvt b{flex:0 1 58px;min-width:0;height:70px;display:flex;align-items:center;justify-content:center;color:#3d2c5e;border:3px solid #3d2c5e;border-radius:14px;box-shadow:0 4px 0 #3d2c5e;font-size:44px;font-weight:800;line-height:1}'
  +'.mvclock{font-size:22px;font-weight:800;text-align:center;margin:10px 0 0}.mverr{font-size:19px;font-weight:800;text-align:center;margin:10px 0 0}'
  +'.inp.mvin{display:block;max-width:330px;margin:12px auto 0;font-size:38px;font-weight:800;text-align:center;letter-spacing:.28em;text-indent:.28em;text-transform:uppercase;padding:4px 10px}'
  +'.inp.mvin::placeholder{letter-spacing:0;text-indent:0;font-size:22px;color:#76699a;text-transform:none}'
  +'.mvgame{border:3px solid var(--line);border-radius:18px;padding:10px 14px;margin-top:4px;background:var(--paper2);color:var(--ink);text-align:center}.mvgame b{display:block;font-size:26px;overflow-wrap:anywhere}.mvgame span{display:block;font-size:20px;font-weight:700}'
  +'#title.mvd .tag{display:none}.mvub{white-space:nowrap}.mvbk{font-size:18px;margin-top:16px}'
  +'@media (max-width:420px),(max-height:500px){.mvt b{height:58px;font-size:36px}.mvb{font-size:19px;min-height:54px}.inp.mvin{font-size:32px}}'
  +'@media (max-height:500px) and (min-width:600px){.mvbig{flex-direction:row}.mvbig .mvb{flex:1 1 0;min-width:0;width:auto}.mvbk{margin-top:10px}}';   /* a phone held sideways: the two big buttons side by side */
  document.head.appendChild(st);}
const mvNow=()=>Date.now()+MV.off;   /* the database's clock (this device's own clock can be off) */
const mvHd=t=>`<div class="hd"><h2>${t}</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div>`;
const mvLeft=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return'⏰ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' left';};
const mvOn=k=>UI.open&&$('card').classList.contains(k);
const mvCard=(h,o)=>{openPanel(h,o);$('card').scrollTop=0;};   /* each move card opens at its top */
const mvWait=(p,ms)=>Promise.race([p,new Promise(ok=>setTimeout(()=>ok('slow'),ms))]);   /* 'slow' = no answer in time */
function mvCode(){const a=new Uint8Array(16),n=MV.AB.length;let c='';
  while(c.length<6){crypto.getRandomValues(a);for(const b of a){if(c.length>=6||b>=256-256%n)continue;const x=MV.AB[b%n];if(x!==c[c.length-1])c+=x;}}return c;}   /* never the same letter twice in a row */
function mvGame(s){if(typeof s!=='string'||s.length<2||s.length>MV.MAX)return null;let o=null;try{o=JSON.parse(s);}catch(e){return null;}   /* a real Cozy Town save, or null */
  const ob=v=>v==null||typeof v==='object'&&!Array.isArray(v);
  return o&&typeof o==='object'&&!Array.isArray(o)&&typeof o.name==='string'&&o.name.trim()&&Number.isFinite(o.coins)&&ob(o.home)&&ob(o.bag)&&ob(o.look)&&(o.pets==null||Array.isArray(o.pets))?o:null;}
function mvHere(){const h=PLAYING&&S?S:readLocal();return h&&typeof h.name==='string'&&h.name.trim()?h:null;}   /* the game on this device now */
function mvClean(v,d){if(typeof v==='string')return v.replace(/[<>"`\\]/g,'').replace(/url\s*\(/gi,'');if(!v||typeof v!=='object')return v;if(d>20)return null;   /* a game from another device: nothing in it can sneak into the page as code */
  if(Array.isArray(v))return v.map(x=>mvClean(x,d+1));const o={};for(const k of Object.keys(v)){const c=mvClean(k,0);if(c!=='__proto__')o[c]=mvClean(v[k],d+1);}return o;}
function mvBefore(){let s=null;try{s=localStorage.getItem(MV.OLD);}catch(e){}const o=mvGame(s);return o?{s,o}:null;}   /* ↩️ the game that was here before the last move */
const mvNm=x=>esc(String(x.name).trim().slice(0,16));
function mvFail(){const was=MV.on;MV.dead=true;MV.on=false;MV.mk=false;mvStop();
  if(UI.open&&/\bmv(card|sc|gc|ok)\b/.test($('card').className)){closePanel();if(was)toast('📦 Moving games is resting right now. Try again later!',3.6);}
  else if(mvOn('setcard'))openSettings();}
async function mvInit(){if(MV.ref||MV.dead||!(window.WEBNET&&WEBNET.on)||typeof window.WEBROOM!=='function')return;   /* inside Claude there is no shared database: no button */
  try{await WEBROOM();const db=window.firebase.database();MV.ref=db.ref(MV.PATH);db.ref('.info/serverTimeOffset').on('value',s=>{MV.off=+(s&&s.val())||0;});
    const r=MV.ref.child(mvCode());let rd=false,wr=false;const go=()=>{if(rd&&wr&&!MV.dead&&!MV.on){MV.on=true;mvOld();if(mvOn('setcard'))openSettings();}};
    const f=()=>{r.off('value',f);rd=true;go();};r.on('value',f,()=>mvFail());
    r.set(null).then(()=>{wr=true;go();},()=>mvFail());   /* writes nothing; just asks "may I read and write here?" */
  }catch(e){mvFail();}}
function mvOld(){let o=null;try{o=JSON.parse(localStorage.getItem(MV.K));localStorage.removeItem(MV.K);}catch(e){}   /* a code this device showed last time (the game closed meanwhile): take it down */
  if(o&&typeof o.c==='string'&&/^[A-Z]{6}$/.test(o.c)&&o.c!==MV.code)try{MV.ref.child(o.c).remove().catch(()=>{});}catch(e){}}
function mvRead(c){return new Promise((ok,no)=>{const r=MV.ref.child(c);let done=0,t=0;   /* what is under a code, read once: null = nothing; 'slow' = no answer */
  const fin=(v,e)=>{if(done)return;done=1;clearTimeout(t);try{r.off('value',f);}catch(x){}if(e)no(e);else ok(v);},f=s=>fin(s?s.val():null);
  t=setTimeout(()=>fin('slow'),9000);r.on('value',f,e=>fin(null,e||'no'));});}
function mvStop(){const c=MV.code;clearInterval(MV.iv);MV.iv=0;if(!c)return;MV.code='';   /* take this device's code down */
  try{const r=MV.ref.child(c);if(MV.lis)r.off('value',MV.lis);r.remove().catch(()=>{});}catch(e){}MV.lis=null;try{localStorage.removeItem(MV.K);}catch(e){}}
addEventListener('pagehide',()=>{const c=MV.code;if(!c)return;mvStop();try{localStorage.setItem(MV.K,JSON.stringify({c}));}catch(e){}});   /* closed with a code up: taken down (and again next time, in case it didn't reach the server) */
function mvTry(){const t=performance.now();MV.tries=MV.tries.filter(x=>t-x<60000);if(MV.tries.length>=6)return false;MV.tries.push(t);return true;}   /* at most 6 tries a minute */
function mvTick(){if(!MV.code){clearInterval(MV.iv);MV.iv=0;return;}
  if(!mvOn('mvsc')){mvStop();return;}   /* its card went away: so does the code */
  if(PLAYING)AW.t=0;   /* the code stays on screen: no "Still there?" meanwhile */
  const left=MV.exp-mvNow();if(left<=0){mvStop();mvSendCard('time');return;}
  const el=$('mvClock');if(el)el.textContent=mvLeft(left);}
function mvSendCard(k){const c=MV.code;let b;
  if(k==='make')b='<p class="line">📦 Making your code…</p>';
  else if(k==='code')b=`<p class="line">On your other iPad or phone, type this code:</p><div class="mvt" role="img" aria-label="Code: ${[...c].join(' ')}">${[...c].map((x,i)=>`<b style="background:${MV.TC[i]};transform:rotate(${MV.TR[i]}deg)">${x}</b>`).join('')}</div>
    <p class="mvclock" id="mvClock">${mvLeft(MV.exp-mvNow())}</p><p class="note">On the other one: ⚙️ Settings → 📦 Move my game → 📥 Get my game. Keep this card open until your game has moved.</p>
    <div class="row"><button class="btn white" data-a="mvstop">✋ Stop sending</button></div>`;
  else if(k==='time')b='<p class="line">⏰ The code ran out of time.</p><div class="row"><button class="btn butter" data-a="mvsend">🔄 Make a new code</button><button class="btn white" data-a="mvopen">⬅️ Back</button></div>';
  else b='<p class="line">Your other iPad or phone has your game now. Have fun! 💗</p><p class="note">Coins you earn on one of them stay on that one. You can move your game again any time. 📦</p><div class="row"><button class="btn mint" data-a="close">👍 OK</button></div>';
  mvCard(mvHd(k==='moved'?'🎉 Your game moved!':'📤 Send my game')+b,{cls:k==='moved'?'mvdone':'mvsc',onClose:k==='code'||k==='make'?mvStop:null});}
ACT.mvopen=()=>{WIPE=false;mvStop();MV.got=null;if(!MV.on){closePanel();toast('📦 Moving games is resting right now. Try again later!',3.4);return;}const bk=mvBefore();
  mvCard(mvHd('📦 Move my game')+`<p class="line">Take your game to another iPad or phone! 📱</p>
    <div class="mvbig"><button class="btn butter mvb" data-a="mvsend">📤 Send my game from this ${mvDev()}</button><button class="btn sky mvb" data-a="mvget">📥 Get my game on this ${mvDev()}</button></div>
    <p class="note">Open Cozy Town on both. Tap 📤 on the one that has your game, then 📥 on the other one.</p>
    ${bk?`<p class="line mvbk">↩️ Your old game <b>${mvNm(bk.o)}</b> (🪙 ${Math.round(bk.o.coins)}) is still on this ${mvDev()}.</p>`:''}
    <div class="row">${bk?'<button class="btn white mvub" data-a="mvundo">↩️ Bring it back</button>':''}<button class="btn white" data-a="mvback">⬅️ Back</button></div>`,{cls:'mvcard'});};
ACT.mvundo=()=>{const b=mvBefore();if(!b){openSettings();return;}MV.got={c:'',s:b.s,o:b.o,back:1};mvAsk();};   /* (from Move my game, or from ⚙️ Settings in every version) */
ACT.mvback=()=>openSettings();
ACT.mvstop=()=>{mvStop();ACT.mvopen();};
ACT.mvsend=async()=>{if(!MV.on)return;if(MV.mk){mvSendCard('make');return;}   /* still making one (slow internet): it shows when ready */
  try{if(PLAYING&&DECO.on)decoEnd();}catch(e){}   /* furniture in your hands goes back to storage first */
  let s=null;if(PLAYING&&S){saveLocal();s=saveJSON();}else try{s=localStorage.getItem(LS);}catch(e){}   /* the game right now (on the title: the saved one) */
  if(!mvGame(s)){SFX.no();toast(s&&s.length>MV.MAX?'📦 Oh no, this game is too big to move right now.':'🌱 There is no game on this '+mvDev()+' yet! Play first, then you can send it.',3.6);return;}
  if(!mvTry()){SFX.no();toast("⏳ Let's take a little break. Try again in a minute!",3.4);return;}
  mvStop();MV.mk=true;mvSendCard('make');let c=null,err=null;
  try{for(let i=0;i<4&&!c&&!err;i++){const k=mvCode(),v=await mvRead(k);if(v==='slow')err='slow';else if(!v||!(+v.exp>mvNow()))c=k;}}catch(e){err=e||'no';}   /* a code nobody is using */
  const exp=Math.round(mvNow()+MV.LIFE);
  if(c&&!err){const w=MV.ref.child(c).set({s,at:window.firebase.database.ServerValue.TIMESTAMP,exp,v:1});w.catch(()=>{});
    try{if(await mvWait(w,12000)==='slow')err='slow';}catch(e){err=e||'no';}}
  MV.mk=false;
  if(err&&err!=='slow'){mvFail();return;}   /* the database said no */
  if(err||!c){if(c)try{MV.ref.child(c).remove().catch(()=>{});}catch(e){}if(mvOn('mvsc')){SFX.no();ACT.mvopen();toast('📡 The internet is slow right now. Try again in a moment!',3.4);}return;}
  if(!mvOn('mvsc')){try{MV.ref.child(c).remove().catch(()=>{});}catch(e){}return;}   /* the card was closed meanwhile */
  MV.code=c;MV.exp=exp;try{localStorage.setItem(MV.K,JSON.stringify({c}));}catch(e){}
  const r=MV.ref.child(c),lis=x=>{if(MV.code!==c||!x||x.val()!=null)return;   /* gone = the other device took it (and took it down) */
    const late=MV.exp-mvNow()<5000;MV.code='';clearInterval(MV.iv);MV.iv=0;try{r.off('value',lis);}catch(e){}MV.lis=null;try{localStorage.removeItem(MV.K);}catch(e){}
    if(late){if(mvOn('mvsc'))mvSendCard('time');return;}   /* at the very end it was tidied away as too old, not taken */
    SFX.yay();if(mvOn('mvsc'))mvSendCard('moved');else toast('🎉 Your game moved to your other iPad or phone!',3.6);};
  MV.lis=lis;r.on('value',lis);SFX.pop();mvSendCard('code');clearInterval(MV.iv);MV.iv=setInterval(mvTick,1000);};
ACT.mvget=()=>{if(!MV.on)return;MV.got=null;
  mvCard(mvHd('📥 Get my game')+`<p class="line">Type the code from your other iPad or phone:</p>
    <input class="inp mvin" id="mvIn" placeholder="6 letters" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="The 6-letter code">
    <p class="mverr" id="mvErr" role="status" hidden></p>
    <div class="row" style="justify-content:center"><button class="btn mint" data-a="mvgo" id="mvGo">📥 Get it!</button><button class="btn white" data-a="mvopen">⬅️ Back</button></div>
    <p class="note">No code yet? On the one that has your game: ⚙️ Settings → 📦 Move my game → 📤 Send.</p>`,{cls:'mvgc'});
  const i=$('mvIn');i.addEventListener('input',()=>{const v=i.value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,6);if(v!==i.value)i.value=v;$('mvErr').hidden=true;});
  i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ACT.mvgo();}else if(e.key==='Escape'){i.blur();closePanel();}});i.focus({preventScroll:true});};
ACT.mvgo=async()=>{const i=$('mvIn'),b=$('mvGo');if(!i||!b||!MV.on||b.dataset.busy)return;   /* (still looking: the button keeps its colour, extra taps wait) */
  const no=m=>{SFX.no();mvSay(m);},c=i.value.toUpperCase().replace(/[^A-Z]/g,'');
  if(c.length!==6)return no('Type all 6 letters 🔤');
  if(c===MV.code)return no('That is the code of this '+mvDev()+'! Type it on your other one. 😊');
  if([...c].some(x=>!MV.AB.includes(x)))return no(MV.BAD);
  if(!mvTry())return no("⏳ Let's take a little break. Try again in a minute!");
  b.dataset.busy=1;b.textContent='⏳ Looking…';mvSay('⏳ Looking for your game…');let v=null,err=null;
  try{v=await mvRead(c);}catch(e){err=e||'no';}
  delete b.dataset.busy;if(!mvOn('mvgc')||$('mvGo')!==b)return;   /* the card was closed meanwhile */
  b.textContent='📥 Get it!';
  if(err){mvFail();return;}
  if(v==='slow')return no('📡 The internet is slow right now. Try again in a moment!');
  if(!v)return no(MV.BAD);
  if(!(+v.exp>mvNow())){try{MV.ref.child(c).remove().catch(()=>{});}catch(e){}return no('⏰ That code ran out of time. Make a new one on your other iPad or phone!');}
  const o=mvGame(v.s),s=o&&JSON.stringify(mvClean(o,0)),oc=mvGame(s);if(!oc)return no("Hmm, that game didn't come through. Make a new code and try again!");
  MV.got={c,s,o:oc};SFX.pop();mvAsk();};
/* the line under the code box: always where you can see it, above the keyboard too (a phone held sideways only shows the top of the card) */
function mvSay(m){const er=$('mvErr');if(!er)return;er.textContent=m;er.hidden=false;cardShow(er,$('mvIn'));}
function mvAsk(){const g=MV.got;if(!g)return;const o=g.o,h=mvHere(),nm=mvNm,pets=Array.isArray(o.pets)?o.pets.length:0;   /* "are you sure?" */
  mvCard(mvHd(g.back?'↩️ Bring it back':'📥 Get my game')+`<div class="mvgame"><b>${nm(o)}</b><span>🪙 ${Math.round(o.coins)}${pets?' · 🐾 '+pets+(pets>1?' pets':' pet'):''}</span></div>
    <p class="line">${h?`This will replace the game on this ${mvDev()} (${nm(h)}, 🪙 ${Math.round(+h.coins||0)}).`:`This will be the game on this ${mvDev()}. 💗`}</p>
    <div class="row"><button class="btn mint" data-a="mvyes">${g.back?'✅ Yes, bring it back':'✅ Yes, move it here'}</button><button class="btn white" data-a="close">Cancel</button></div>`,{cls:'mvok',onClose:()=>{MV.got=null;}});}
ACT.mvyes=async()=>{const g=MV.got;if(!g||MV.go)return;MV.go=true;
  try{if(PLAYING&&DECO.on)decoEnd();}catch(e){}if(PLAYING&&S)saveLocal();let old=null;try{old=localStorage.getItem(LS);}catch(e){}
  SAVEOFF=true;clearTimeout(CSAVE.tm);CSAVE.dirty=false;   /* from now on this page saves nothing: the game that came must not be written over */
  let s=g.s;try{const o=JSON.parse(s);o.t=Date.now();s=JSON.stringify(o);}catch(e){}   /* saved "now": inside Claude it wins over the older copy in the claude.ai account */
  try{if(mvGame(old)&&old!==g.s)localStorage.setItem(MV.OLD,old);}catch(e){}   /* the game that was here is kept: ↩️ Bring it back */
  try{localStorage.setItem(LS,s);}catch(e){SAVEOFF=false;MV.go=false;SFX.no();toast('😢 This '+mvDev()+' could not keep the game. Try again!',3.6);return;}
  try{sessionStorage.setItem('cozytown-moved',String(g.o.name).trim().slice(0,16));}catch(e){}
  mvCard('<div class="hd"><h2>📦 Moving your game…</h2></div><p class="line">Here it comes! 💗</p>',{cls:'mvok',lock:true});SFX.yay();
  if(g.c)try{const w=MV.ref.child(g.c).remove();w.catch(()=>{});await mvWait(w,3000);}catch(e){}   /* used = taken down (the other device sees that) */
  location.reload();};   /* a clean start with the game that came, the same way as opening the game */
{let n=null,w=null;try{n=sessionStorage.getItem('cozytown-moved');w=sessionStorage.getItem('cozytown-new');sessionStorage.removeItem('cozytown-moved');sessionStorage.removeItem('cozytown-new');}catch(e){}   /* 📦 just moved here / 🌱 just started over: say so on the title */
  if(n!==null||w!==null){const T=$('title'),m=document.createElement('p');m.id='tMsg';m.setAttribute('role','status');
    m.textContent=n!==null?'📦 Your game is here'+(n?', '+n:'')+'! Tap Play 💗':'🌱 A brand-new game! Your old one is safe in ⚙️ Settings → ↩️ Bring it back.';
    T.classList.add('mvd');T.insertBefore(m,T.querySelector('.menu'));
    $('tPlay').addEventListener('click',()=>{if($('tMsg')===m&&!document.body.classList.contains('away')){m.remove();T.classList.remove('mvd');}});}}
if(!DN_TEST)setTimeout(mvInit,600);

/* character maker (from the drawing: name on top, avatar on the left, choices on the right) */
let CR=null;
function openCreator(mode){if(CR)return;
  CR={mode,look:Object.assign({},DEFAULT_LOOK,S.look||{}),name:S.name||'',prev:{loc:CUR.id,x:P.x,z:P.z,yaw:P.yaw,pitch:P.pitch},rot:0,drag:null,av:null,tag:null};
  UI.onClose=null;closePanel();P.sit=null;
  fade(()=>{setLoc('studio');$('hud').hidden=true;crAvatar();crTag();renderCreator();if(CR.av)CR.av.wave=1.2;SFX.pop();});}
function crAvatar(){const old=CR.av;const p=makePerson(lookToPerson(CR.look));p.root.position.set(LOC.studio.ox,0,0);p.root.rotation.y=CR.rot;
  p.root.traverse(o=>{if(o.isMesh&&o.material.side!==THREE.BackSide)o.castShadow=true;});scene.add(p.root);CR.av=p;
  if(CR.tag){if(CR.tag.parent)CR.tag.parent.remove(CR.tag);p.root.add(CR.tag);}
  if(old){scene.remove(old.root);mpFreeAv(old.root);}}
function crTag(){if(CR.tag){if(CR.tag.parent)CR.tag.parent.remove(CR.tag);CR.tag.material.map.dispose();CR.tag.material.dispose();}
  const t=label(CR.name||'Your name',.34,CR.name?{fit:false}:{fg:'#a08bb5',fit:false});t.position.y=1.95;CR.tag=t;if(CR.av)CR.av.root.add(t);}
function renderCreator(){const L=CR.look;
  const sw=k=>lookOpts(k).map(c=>`<button class="sw ${L[k]===c?'on':''}" style="background:${c}" data-a="lk:${k}:${c}" aria-label="Color"></button>`).join('');
  const own=f=>[['none','None']].concat((S.outfits||[]).filter(v=>CLOTHES[v.k]&&CLOTHES[v.k][f]).map(v=>[v.k+'|'+v.c,`${CLOTHES[v.k].i} ${CLOTHES[v.k].n} <i class="dot" style="background:${v.c}"></i>`]));
  const cur=k=>k==='hat'?(L.hat&&L.hat!=='none'?L.hat+'|'+(L.hatc||HAT_DEF[L.hat]):'none'):k==='glasses'?(L.glasses&&L.glasses!=='none'?L.glasses+'|'+(L.glc||HAT_DEF[L.glasses]):'none'):k==='co'?(L.co||'none'):L[k];
  const pl2=(k,opts)=>opts.map(([v,n])=>`<button class="pill ${cur(k)===v?'on':''}" data-a="lk:${k}:${v}">${n}</button>`).join('');
  const pl=k=>LOOK_OPTS[k].map(([v,n])=>`<button class="pill ${L[k]===v?'on':''}" data-a="lk:${k}:${v}">${n}</button>`).join('');
  const row=(lab,inner,k)=>`<div class="crow" data-k="${k}"><span class="cl">${lab}</span><div class="chs">${inner}</div></div>`;
  openPanel(`<div class="cr"><input class="inp crname" id="crName" maxlength="14" placeholder="Type your name" value="${esc(CR.name)}" autocomplete="off" aria-label="Your name">
    <p class="note crhint" id="crHint" hidden>Type your name first!</p>
    ${row('Eyes',pl('eyes'),'eyes')}${row('Skin tone',sw('skin'),'skin')}${row('Mouth',pl('mouth'),'mouth')}${row('Hair',pl('style'),'style')}
    ${row('Hair color',sw('hair'),'hair')}${owns('dress')?row('Outfit',pl2('outfit',[['sweater','👚 Sweater & pants'],['dress','👗 Dress']]),'outfit'):''}${own('hat').length>1?row('Hat',pl2('hat',own('hat')),'hat'):''}${own('gl').length>1?row('Glasses',pl2('glasses',own('gl')),'glasses'):''}${Object.keys(CLOTHES).some(k=>CLOTHES[k].co&&owns(k))?row('Costume',pl2('co',[['none','None']].concat(Object.keys(CLOTHES).filter(k=>CLOTHES[k].co&&owns(k)).map(k=>[CLOTHES[k].co,CLOTHES[k].i+' '+CLOTHES[k].n]))),'co'):''}${row('Sweater color',sw('top'),'top')}${row('Pants color',sw('bottom'),'bottom')}${row('Shoe color',sw('shoes'),'shoes')}
    ${Object.keys(CLOTHES).some(k=>!owns(k))?'<p class="note" style="text-align:center">Get dresses, hats and more at the 👗 clothing store!</p>':''}
    <div class="row crsave"><button class="btn mint big crgo" data-a="crdone">That's me! ✨</button>${CR.mode==='edit'?'<button class="btn white" data-a="crcancel">Cancel</button>':''}</div></div>`,{lock:true,side:true});
  const n=$('crName');n.addEventListener('input',()=>{CR.name=n.value.trim().slice(0,14);crTag();$('crHint').hidden=true;});n.addEventListener('keydown',e=>{if(e.key==='Enter')n.blur();});}
ACT.lk=arg=>{const i=arg.indexOf(':'),k=arg.slice(0,i);let v=arg.slice(i+1);
  if(k==='hat'||k==='glasses'){const [a,c]=v.split('|');CR.look[k]=a;if(k==='hat')CR.look.hatc=c||null;else CR.look.glc=c||null;}else if(k==='co'){if(v===(CR.look.co||'none'))v='none';CR.look.co=v==='none'?null:v;}else CR.look[k]=v;crAvatar();CR.av.wave=.7;SFX.pop();   /* 🎃 a costume: one tap on, the same tap off */
  const row=document.querySelector(`.crow[data-k="${k}"]`);if(row)row.querySelectorAll('[data-a]').forEach(b=>b.classList.toggle('on',b.dataset.a==='lk:'+k+':'+v));};
ACT.crdone=()=>{const n=$('crName'),nm=(n.value||'').trim().slice(0,14);if(!nm){$('crHint').hidden=false;n.focus();SFX.no();return;}
  n.blur();S.name=nm;S.look=Object.assign({},CR.look);SFX.yay();const mode=CR.mode;closePanel();if(S.look.hat&&S.look.hat!=='none')qEvent('wear:'+S.look.hat);if(S.look.glasses&&S.look.glasses!=='none')qEvent('wear:'+S.look.glasses);
  closeCreator(()=>{buildPlayerBody();change();if(mode==='intro'){INTRO=2;introStep();}else toast('Looking great, '+S.name+'! ✨');});};
ACT.crcancel=()=>{closePanel();closeCreator();};
ACT.mylook=()=>openCreator('edit');
function closeCreator(cb){if(!CR||CR.closing)return;CR.closing=true;fade(()=>{if(!CR)return;if(CR.av){scene.remove(CR.av.root);mpFreeAv(CR.av.root);}camera.clearViewOffset();const pv=CR.prev;CR=null;setLoc(pv.loc);P.x=pv.x;P.z=pv.z;P.yaw=pv.yaw;P.pitch=pv.pitch;$('hud').hidden=false;resize();if(cb)cb();});}
function crCam(dt){const w=innerWidth,h=innerHeight,port=w/h<.95,th=Math.tan(15*Math.PI/180);
  const cx=port?w/2:w*.27,cy=port?h*.23:h*.5,W2=2*Math.max(cx,w-cx),H2=2*Math.max(cy,h-cy),frac=port?.36:.64,d=2.3*(H2/h)/(2*th*frac);
  camera.fov=30;camera.aspect=W2/H2;camera.setViewOffset(W2,H2,W2/2-cx,H2/2-cy,w,h);
  camera.position.set(LOC.studio.ox,1.1,d);camera.rotation.set(0,0,0,'YXZ');
  if(CR.av){CR.av.root.rotation.y=CR.rot+Math.sin(performance.now()/1000*.9)*.15;animPerson(CR.av,dt,false);}}
$('panel').addEventListener('pointerdown',e=>{if(CR&&e.target===$('panel')){CR.drag=e.clientX;try{$('panel').setPointerCapture(e.pointerId);}catch(_){}}});
$('panel').addEventListener('pointermove',e=>{if(CR&&CR.drag!==null){CR.rot+=(e.clientX-CR.drag)*.012;CR.drag=e.clientX;}});
for(const ev of['pointerup','pointercancel'])$('panel').addEventListener(ev,()=>{if(CR)CR.drag=null;});
/* 🐴 the farm on the map (stage 6; 24 Nov: drawn like the town): the farm's own woods and hills, trodden ground and mud, the dirt roads and the horse trail,
   the barn, stables, coop and windmill (shadow, ink outline, soft roof), the jumps and the lesson flags, hay, troughs, and where the animals are (an emoji
   for each kind). Its names are badges (MAP_FARM, in mapItems), like every place */
function farmMap(x,dark,X,Z,k,u,vis,pl,stroke){const dirt=dark?'#6f5d45':'#e6d3a3',mud=dark?'#5a4636':'#b48f66',P=dark?MAP_PAL.dark:MAP_PAL.light,bc=c=>dark?mixC(c,'#241b42',.38):c,
    C=(cx,cz,r)=>{x.moveTo(X(cx)+r*k,Z(cz));x.arc(X(cx),Z(cz),Math.max(.5,r*k),0,TAU);};
  x.beginPath();for(const [kk,gx,gz,,s] of FARMD.p)if(kk==='mtn'&&vis(gx-16,gz-16,gx+16,gz+16))C(gx,gz,14*s);x.fillStyle=dark?'#33503f':'#b5d99f';x.fill();stroke(P.treeE,1.6*u);   /* ⛰️ the hills */
  for(const [kk,gx,gz,r,sm,sx] of FARMD.ground){if(kk===2||!vis(gx-r,gz-r,gx+r,gz+r))continue;x.beginPath();x.ellipse(X(gx),Z(gz),r*(sx||1)*k,r*k,0,0,TAU);x.fillStyle=kk===1?mud:dirt;x.fill();}
  for(const [kind,w,...pts] of FARMD.roads){const q=[];for(let i=0;i<pts.length;i+=2)q.push([pts[i],pts[i+1]]);x.beginPath();pl(q);stroke(kind===2?(dark?'#8a7656':'#dcc395'):(dark?'#7d6a52':'#d4b98c'),Math.max(u,w*k));}
  /* 🌲 the farm's trees: round ones in the forest green, pines and firs a little darker, bushes small */
  const TR={tree:2.2,'nat.oak':2.4,'nat.birch':1.6,pine:1.7,'nat.fir':1.7,'nat.firs':2.3,bush:1},dk=dark?'#1f3a33':'#79b866';
  for(const pass of[0,1]){x.beginPath();for(const [kk,gx,gz,,s] of FARMD.p){const r=TR[kk];if(!r||(pass!==(/pine|fir/.test(kk)?1:0)))continue;const R=r*s;if(vis(gx-R,gz-R,gx+R,gz+R))C(gx,gz,R);}
    stroke(pass?(dark?'#152a24':'#5e9f55'):P.treeE,1.6*u);x.fillStyle=pass?dk:P.tree;x.fill();}
  /* 🏠 the buildings: like the town's (a soft shadow, the ink outline, a lighter roof) */
  const B=MAP_FARM_ROOFS,sh=Math.max(1.5*u,.5*k);
  for(const [kk,gx,gz,ry,s] of FARMD.p){const b=B[kk];
    if(b){const w=b[0]*s*k,d=b[1]*s*k,r=Math.min(1.2*k,w/4,d/4);x.save();x.translate(X(gx),Z(gz));x.rotate(-ry);
      x.fillStyle=P.shade;rr(x,-w/2+sh,-d/2+sh,w,d,r);x.fill();rr(x,-w/2,-d/2,w,d,r);x.fillStyle=bc(b[2]);x.fill();x.strokeStyle=P.ink;x.lineWidth=1.6*u;x.stroke();
      if(k>2*u&&w>6*u&&d>6*u){rr(x,-w/2+.6*k,-d/2+.6*k,w-1.2*k,d-1.2*k,Math.max(0,r-.4*k));x.fillStyle=dark?'rgba(255,255,255,.08)':'rgba(255,255,255,.35)';x.fill();}
      if(kk==='farm.barn'&&k>2*u){x.beginPath();x.moveTo(-w/2+.8*k,0);x.lineTo(w/2-.8*k,0);x.strokeStyle=dark?'rgba(255,255,255,.25)':'rgba(255,255,255,.7)';x.lineWidth=Math.max(u,.3*k);x.stroke();}   /* (the barn's roof ridge) */
      x.restore();}
    else if(kk==='farm.windmill'){x.beginPath();x.arc(X(gx)+sh,Z(gz)+sh,1.3*k,0,TAU);x.fillStyle=P.shade;x.fill();x.beginPath();x.arc(X(gx),Z(gz),1.3*k,0,TAU);x.fillStyle=bc('#b8c0d4');x.fill();x.strokeStyle=P.ink;x.lineWidth=1.4*u;x.stroke();
      if(k>2*u){x.save();x.translate(X(gx),Z(gz));x.rotate(-ry);x.beginPath();x.moveTo(-2.6*k,0);x.lineTo(2.6*k,0);x.moveTo(0,-2.6*k);x.lineTo(0,2.6*k);x.strokeStyle=P.ink;x.lineWidth=Math.max(1.2*u,.35*k);x.stroke();x.restore();}}
    else if(kk==='farm.hay'&&k>1.5*u){x.beginPath();x.arc(X(gx),Z(gz),Math.max(1.2*u,.6*k),0,TAU);x.fillStyle=bc('#f1cf5b');x.fill();x.strokeStyle=bc('#b8913a');x.lineWidth=u;x.stroke();}
    else if(kk==='farm.trough'&&k>1.5*u){x.save();x.translate(X(gx),Z(gz));x.rotate(-ry);x.fillStyle=bc('#8fb8e8');x.fillRect(-1.1*k,-.4*k,2.2*k,.8*k);x.strokeStyle=P.ink;x.lineWidth=u;x.strokeRect(-1.1*k,-.4*k,2.2*k,.8*k);x.restore();}
    else if(kk==='farm.arch'){x.save();x.translate(X(gx),Z(gz));x.rotate(-ry);x.beginPath();x.moveTo(-3.05*k,0);x.lineTo(3.05*k,0);x.strokeStyle=P.ink;x.lineWidth=Math.max(2*u,.5*k)+2*u;x.stroke();x.strokeStyle='#c98f5e';x.lineWidth=Math.max(2*u,.5*k);x.stroke();x.restore();}   /* (the farm gate, like Friends Lane's) */
    else if(kk.startsWith('course.')){if(k>1.6*u){x.save();x.translate(X(gx),Z(gz));x.rotate(-ry);const L=Math.max(3*u,1.6*k),T=Math.max(1.6*u,.45*k);x.fillStyle='#ffffff';x.fillRect(-L,-T/2,2*L,T);x.fillStyle='#ff6b6b';x.fillRect(-L,-T/2,L*.5,T);x.fillRect(L*.5,-T/2,L*.5,T);x.strokeStyle=P.ink;x.lineWidth=u;x.strokeRect(-L,-T/2,2*L,T);x.restore();}   /* 🏇 a jump: a red and white pole */
      else{x.beginPath();x.arc(X(gx),Z(gz),Math.max(u,.9*k),0,TAU);x.fillStyle='#ff6b6b';x.fill();}}
    else if(kk.startsWith('flag.')){x.beginPath();x.arc(X(gx),Z(gz),Math.max(2*u,.7*k),0,TAU);x.fillStyle=kk==='flag.blue'?'#4d8dff':'#ff4d4d';x.fill();x.strokeStyle='#ffffff';x.lineWidth=1.2*u;x.stroke();}}
  /* 🐄 where the animals are: one emoji for each kind, in the middle of its group */
  if(k>1.2*u){const G={};for(const [kk,gx,gz] of FARMD.p)if(kk.startsWith('fa.')&&kk!=='fa.lab'){const t=kk.split('.')[1],g=G[t]||(G[t]=[0,0,0]);g[0]+=gx;g[1]+=gz;g[2]++;}
    x.textAlign='center';x.textBaseline='middle';x.font=`${Math.round(clamp(3.4*k,16*u,30*u))}px ${FONT}`;
    for(const [t,e] of [['cow','🐄'],['sheep','🐑'],['pig','🐖'],['chicken','🐔'],['horse','🐎']]){const g=G[t];if(g&&vis(g[0]/g[2]-4,g[1]/g[2]-4,g[0]/g[2]+4,g[1]/g[2]+4))x.fillText(e,X(g[0]/g[2]),Z(g[1]/g[2]));}}}
