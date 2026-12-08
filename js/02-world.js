'use strict';
/* ================= world ================= */
const LOC={};let CUR=null;
function makeLoc(id,type,ox,oz,b){const g=new THREE.Group();g.position.set(ox,0,oz);scene.add(g);
  const L={id,type,g,ox,oz,cols:[],dcols:[],inter:[],bounds:{x1:ox+b[0],z1:oz+b[1],x2:ox+b[2],z2:oz+b[3]}};LOC[id]=L;return L;}
function col(L,x1,z1,x2,z2){L.cols.push({x1:L.ox+Math.min(x1,x2),z1:L.oz+Math.min(z1,z2),x2:L.ox+Math.max(x1,x2),z2:L.oz+Math.max(z1,z2)});}
function colC(L,x,z,r){L.cols.push({cx:L.ox+x,cz:L.oz+z,cr:r});}
function inter(L,o){o.x+=L.ox;o.z+=L.oz;L.inter.push(o);return o;}
/* the big lake: solid water, except the wooden pier (a list of walkable strips) */
const LAKEW=[];
/* 🦆 a duck's face and feathers: a wide flat orange bill, round dark eyes with a shine, wings a shade darker and a little upturned tail; one piece per duck (run 4, stage 3: from the path the ducks read as faceless blobs and the white one as a snowman) */
function duckDress(d,c){const w=c==='#f7f2ec'?'#e3d9cb':'#f2c94c';sph(d,.055,'#ff9a3c',0,.315,.275,{s:[1.25,.42,1.55],ws:10,hs:6,ol:.012});
  for(const s of[-1,1]){sph(d,.034,INK,s*.05,.355,.235,{ws:8,hs:6,ol:false});sph(d,.012,'#ffffff',s*.058,.379,.245,{ws:6,hs:4,ol:false});   /* (run 4 finish: the eyes sit a little deeper and the shine on their top, both inside the head's outline: from behind and from the side a shine stuck out past the outline like a googly eye) */sph(d,.12,w,s*.135,.17,-.03,{s:[.42,.62,1.15],ws:10,hs:6,ol:.012});}
  cone(d,.07,.13,c,0,.2,-.25,{rx:-Math.PI/2+.65,center:true,seg:6,ol:.012});bake(d,false);}
function duckEyes(d){for(const s of[-1,1]){box(d,.03,.04,.012,INK,s*.062,.35,.255,{ry:s*.35,ol:false});box(d,.012,.014,.006,'#ffffff',s*.062+.006,.362,.262,{ry:s*.35,ol:false});}}
function lakeOut(x,z,r,c){const dx=x-c.cx,dz=z-c.cz,m=r+c.cr;if(Math.abs(dx)>m||Math.abs(dz)>m)return null;const d=Math.hypot(dx,dz);if(d>=m)return null;
  let best=null,bc=1e9;
  for(const w of c.walk){const qx=x-w.ax,qz=z-w.az,t=qx*w.ux+qz*w.uz,s=-qx*w.uz+qz*w.ux,h=Math.max(.05,w.hw-r);
    if(t>=0&&t<=w.len&&Math.abs(s)<=h)return null;
    const tc=clamp(t,0,w.len),sc=clamp(s,-h,h),px=w.ax+w.ux*tc-w.uz*sc,pz=w.az+w.uz*tc+w.ux*sc,k=Math.hypot(px-x,pz-z);if(k<bc){bc=k;best=[px,pz];}}
  if(m-d<bc){if(d<1e-6)return[x+m,z];const k=(m-d)/d;return[x+dx*k,z+dz*k];}
  return best;}
function pushOut(x,z,r,c){
  if(c.lk)return lakeOut(x,z,r,c);
  if(c.ob){const dx=x-c.cx,dz=z-c.cz,t=dx*c.ux+dz*c.uz,s=dz*c.ux-dx*c.uz;if(Math.abs(t)>c.hl+r||Math.abs(s)>c.hw+r)return null;   /* a turned box (the bus): pushed out in its own frame */
    const p=pushOut(t,s,r,{x1:-c.hl,z1:-c.hw,x2:c.hl,z2:c.hw});return p&&[c.cx+p[0]*c.ux-p[1]*c.uz,c.cz+p[0]*c.uz+p[1]*c.ux];}
  if(c.cr!==undefined){const dx=x-c.cx,dz=z-c.cz,m=r+c.cr;if(Math.abs(dx)>m||Math.abs(dz)>m)return null;const d=Math.hypot(dx,dz);if(d>=m)return null;if(d<1e-6)return[x+m,z];const k=(m-d)/d;return[x+dx*k,z+dz*k];}
  if(x<c.x1-r||x>c.x2+r||z<c.z1-r||z>c.z2+r)return null;
  const px=clamp(x,c.x1,c.x2),pz=clamp(z,c.z1,c.z2),dx=x-px,dz=z-pz,d2=dx*dx+dz*dz;
  if(d2>=r*r)return null;
  if(d2>1e-9){const d=Math.sqrt(d2),k=(r-d)/d;return[x+dx*k,z+dz*k];}
  const l=x-c.x1,rr2=c.x2-x,t=z-c.z1,b=c.z2-z,m=Math.min(l,rr2,t,b);
  if(m===l)return[c.x1-r,z];if(m===rr2)return[c.x2+r,z];if(m===t)return[x,c.z1-r];return[x,c.z2+r];
}
let CFL=0;   /* 🐾 the floor whose pieces collide (the new Pet Shop's 3 floors, stage 4b): a piece with .fl only stops someone on that floor */
function collideXZ(x,z,r,L,extra){
  for(let it=0;it<3;it++){let hit=false;
    for(const list of [L.cols,L.dcols,extra||[]])for(const c of list){if(c.fl!==undefined&&c.fl!==CFL)continue;const p=pushOut(x,z,r,c);if(p){x=p[0];z=p[1];hit=true;}}
    if(L.fgrid&&(z<-37||x<-138)){const G=L.fgrid,i0=Math.floor(x/8),j0=Math.floor(z/8);for(let i=i0-1;i<=i0+1;i++)for(let j=j0-1;j<=j0+1;j++){const q=G.get(i*1000+j);if(q)for(const c of q){const p=farmPush(x,z,r,c);if(p){x=p[0];z=p[1];hit=true;}}}}   /* 🐴 the farm's trees, buildings and fences (stage 6): an 8 m grid, only looked at out there */
    if(!hit)break;}
  const b=L.bounds;return[clamp(x,b.x1+r,b.x2-r),clamp(z,b.z1+r,b.z2-r)];
}

/* ---- sky ---- */
let RBOW=null;
function buildSky(){
  skyU={top:{value:new THREE.Color('#4fb4ff')},bot:{value:new THREE.Color('#c4ecff')},sunD:{value:new THREE.Vector3(0,1,0)},monD:{value:new THREE.Vector3(0,-1,0)},
    glo:{value:new THREE.Color(0,0,0)},mgl:{value:new THREE.Color(0,0,0)},bandC:{value:new THREE.Color('#c4d6ea')},bandA:{value:0}};   /* 🌅 sky (sky update): a soft glow round the sun (warm when it is low, faint through thin cloud) and the moon, and a brighter strip low over the horizon in light rain */
  skyMesh=new THREE.Mesh(new THREE.SphereGeometry(470,24,14),new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,fog:false,
    vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:'uniform vec3 top,bot,sunD,monD,glo,mgl,bandC;uniform float bandA;varying vec3 vP;void main(){vec3 d=normalize(vP);float h=d.y,s=max(dot(d,sunD),0.0),m=max(dot(d,monD),0.0);vec3 c=mix(bot,top,smoothstep(-0.02,0.5,h));'+
      'c+=glo*(pow(s,5.0)*.5+pow(s,40.0)*.7)+mgl*pow(m,24.0);c=mix(c,bandC,bandA*(1.0-smoothstep(0.0,0.2,h))*smoothstep(-0.08,0.0,h)*(.55+.45*s));gl_FragColor=vec4(c,1.0);}'}));
  skyMesh.frustumCulled=false;skyMesh.renderOrder=-10;scene.add(skyMesh);
  /* 🌈 the rainbow (sky update): one ring 300 m out, centred on the point opposite the sun (as far below the horizon as the sun is above it), red outside at 42°, violet inside, a faint
     second bow at 50-53° with the colours turned round; it fades out at the horizon and buildings and hills stand in front of it. updSky moves it and sets how strong it shows */
  const R0=300,dg=Math.PI/180;RBOW=new THREE.Mesh(new THREE.RingGeometry(R0*Math.tan(39*dg),R0*Math.tan(54*dg),96,1),new THREE.ShaderMaterial({uniforms:{op:{value:0},R0:{value:R0}},
    transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,
    vertexShader:'varying vec3 vL,vW;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:'uniform float op,R0;varying vec3 vL,vW;vec3 hue(float t){return clamp(abs(mod(t*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0);}'+
      'void main(){float a=degrees(atan(length(vL.xy),R0)),p=(a-40.4)/2.0,q=(a-50.2)/3.2;vec3 c=hue(.78*(1.0-clamp(p,0.0,1.0)))*smoothstep(0.0,.18,p)*smoothstep(1.0,.82,p)'+
      '+.35*hue(.78*clamp(q,0.0,1.0))*smoothstep(0.0,.2,q)*smoothstep(1.0,.8,q);gl_FragColor=vec4(c*op*smoothstep(-0.005,0.05,normalize(vW).y),1.0);}'}));
  RBOW.frustumCulled=false;RBOW.visible=false;RBOW.renderOrder=-9;scene.add(RBOW);
  const discTex=(c1,c2)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,8,64,64,64);g.addColorStop(0,c1);g.addColorStop(.42,c1);g.addColorStop(.5,c2);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);};
  sunSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:discTex('#fff6c8','rgba(255,226,140,.55)'),fog:false,depthWrite:false,transparent:true}));sunSprite.scale.set(70,70,1);scene.add(sunSprite);
  moonSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:discTex('#f4f2ff','rgba(200,200,255,.4)'),fog:false,depthWrite:false,transparent:true}));moonSprite.scale.set(46,46,1);scene.add(moonSprite);
  const N=450,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random()*TAU,v=Math.acos(.08+Math.random()*.9),r=440;pos[i*3]=Math.sin(v)*Math.cos(u)*r;pos[i*3+1]=Math.cos(v)*r;pos[i*3+2]=Math.sin(v)*Math.sin(u)*r;}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  stars=new THREE.Points(sg,new THREE.PointsMaterial({color:'#ffffff',size:2.4,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));stars.frustumCulled=false;scene.add(stars);
  outside=new THREE.Group();scene.add(outside);
  const mr=Math.random;Math.random=seeded(13);try{   /* 🌳 the same clouds, hills and far trees on every load (same drawing work every time) */
  for(let i=0;i<16;i++){const c=new THREE.Group();const n=3+(Math.random()*3|0);for(let k=0;k<n;k++)sph(c,rand(5,9),null,k*6.5-n*3.2+rand(-2,2),rand(-1.5,1.5),rand(-3,3),{mat:CLOUD,ol:false,ws:12,hs:8,s:[1,.68,1]});
    const a=rand(0,TAU),r=rand(80,220);c.position.set(Math.cos(a)*r,rand(48,80),Math.sin(a)*r);c.userData.sp=rand(.6,1.5);bake(c,false);outside.add(c);clouds.push(c);}
  const hills=new THREE.Group();outside.add(hills);
  for(let i=0;i<28;i++){const a=i/28*TAU+rand(-.08,.08),r=rand(205,250),R=rand(40,62),c=pick(['#86d37c','#79c973','#93dc85']),y=-rand(8,18);let x=Math.cos(a)*r,z=Math.sin(a)*r;
    const foot=R*Math.sqrt(Math.max(0,1-(2*y/R)**2));if(x<-60&&Math.abs(z)<44+foot)z=(z<0?-1:1)*(44+foot);   /* 🏡 Friends Lane runs west through a valley: hills step aside */
    {const ux=x/Math.hypot(x,z),uz=z/Math.hypot(x,z);for(let k=0;k<60&&Math.hypot(x-clamp(x,FARM_X1,-38),z-clamp(z,FARM_Z1,-37))<foot+4;k++){x+=ux*5;z+=uz*5;}}   /* 🐴 and step back behind the farm, the trail and the jump field (stage 6) */
    sph(hills,R,c,x,y,z,{ol:.9,ws:18,hs:10,s:[1,.5,1],snow:SNOW_HILL,top:5});HILLS.push({x,y,z,R});}
  for(let i=0;i<110;i++){const a=rand(0,TAU),r=rand(94,160);const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<7||Math.abs(z)<7||(x<-78&&Math.abs(z)<38)||(Math.abs(Math.abs(x)-50)<7&&Math.abs(z)<95)||(Math.abs(Math.abs(z)-50)<7&&Math.abs(x)<95))continue;{const f=Math.random()<.5?pine:tree,sc=rand(1.3,2.2);if(FARMD.del.some(q=>Math.abs(q[0]-x)<.6&&Math.abs(q[1]-z)<.6)){FARM.deln++;continue;}if(FAR_OUT.some(q=>Math.abs(q[0]-x)<.6&&Math.abs(q[1]-z)<.6)){const n=TREES.length;f(VDUMP,x,z,sc);TREES.length=n;continue;}f(hills,x,z,sc,1);FAR_TREES.push([x,z]);}}   /* (🐴 stage 6: the ones on the farm's trail, roads and fields are taken out, the random order kept) */
  bake(hills,false,0,null,16);}finally{Math.random=mr;}
}

/* 🌲 the forest belt and tree groups (night 3, job 12). Past the town barriers (and north and south of Friends Lane) a belt of round trees and
   pines several rows deep, at the same spots the map already draws (mapTrees), plus a close row just outside the barriers, and small tree
   groups in empty corners inside the town. Never on roads, paths, doors, the bus route, the football field, the pond and lake, the park or the
   lane (the lane valley x < -78, |z| < 42 stays free for new plots and the level-3 backyards; pets and farm update, stage 3). Built light: low-poly trees, no outlines, no shadows, merged by 64 m
   chunks into one vertex-colour piece each. Season colours from job 11. The near row and the groups go on the map too */
const HILLS=[],FAR_TREES=[];
function groundY(x,z){let y=0;for(const h of HILLS){const d=((x-h.x)**2+(z-h.z)**2)/(h.R*h.R);if(d<1)y=Math.max(y,h.y+h.R*.5*Math.sqrt(1-d));}return y;}
function treeLo(g,x,y,z,s,c){cyl(g,.15*s,.2*s,2.3*s,'#9b6b4a',x,y,z,{seg:5,ol:false});sph(g,1.15*s,c,x,y+3.05*s,z,{ws:7,hs:5,ol:false,snow:SNOW_CROWN});sph(g,.75*s,c,x+.7*s,y+2.75*s,z+.15*s,{ws:6,hs:4,ol:false,snow:SNOW_CROWN});sph(g,.72*s,c,x-.62*s,y+2.8*s,z-.3*s,{ws:6,hs:4,ol:false,snow:SNOW_CROWN});}
function pineLo(g,x,y,z,s,c){cyl(g,.14*s,.18*s,.8*s,'#9b6b4a',x,y,z,{seg:5,ol:false});cone(g,1.2*s,1.6*s,c,x,y+.7*s,z,{seg:6,ol:false,snow:SNOW_CROWN});cone(g,.92*s,1.4*s,c,x,y+1.55*s,z,{seg:6,ol:false,snow:SNOW_CROWN});cone(g,.62*s,1.2*s,c,x,y+2.35*s,z,{seg:6,ol:false,snow:SNOW_CROWN});}
const laneFree=(x,z)=>x<-78&&Math.abs(z)<42,beachFree=(x,z)=>x>78&&Math.abs(z)<11;
/* 🩺 the vet station's spot (stage 4, Map: x 14.2, z -77.2): the town's own bushes, rocks and tree groups are still made there in the same order (so every other one keeps its place), but drawn into VDUMP (never shown) and their walls taken out afterwards */
const vetSpot=(x,z,m)=>x>8-m&&x<19.5+m&&z>-84-m&&z<-70.5+m,VDUMP=new THREE.Group();
function freeSpot(L,x,z,r){for(const c of L.cols){if(c.cr!==undefined){if(Math.hypot(x-c.cx,z-c.cz)<c.cr+r)return false;}else if(x>c.x1-r&&x<c.x2+r&&z>c.z1-r&&z<c.z2+r)return false;}
  for(const t of L.inter)if(Math.hypot(x-t.x,z-t.z)<7)return false;return true;}
function buildForest(L,st){const F=new THREE.Group();L.g.add(F);const r=seeded(68),TC=()=>TREE_COLS[(r()*TREE_COLS.length)|0],PC=()=>PINE_COLS[(r()*PINE_COLS.length)|0];
  const plant=(x,z,s)=>{const mv=FARMD.mv.find(q=>Math.abs(q[0]-x)<.6&&Math.abs(q[1]-z)<.6);if(mv){x=mv[2];z=mv[3];}const gone=FARMD.del.some(q=>Math.abs(q[0]-x)<.6&&Math.abs(q[1]-z)<.6),G=gone?VDUMP:F;if(gone)FARM.deln++;if(mv)FARM.mvn++;   /* 🐴 stage 6 (map-forest-clear): taken out or moved, the random order kept */
    const y=groundY(x,z);if(r()<.45)pineLo(G,x,y,z,s*1.15,PC());else treeLo(G,x,y,z,s,TC());};
  for(const [x,z,R] of mapTrees())plant(x,z,clamp(R/1.9,.9,2.4));   /* the belt, where the map draws it */
  const near=[];for(let i=0;i<900&&near.length<150;i++){const side=(r()*4)|0,u=(r()-.5)*2*91,v=85.5+r()*5.5,x=side<2?u:(side===2?v:-v),z=side<2?(side===0?v:-v):u;   /* a close row just past the barriers */
    if(laneFree(x,z)||beachFree(x,z)||near.some(([a,b])=>Math.hypot(a-x,b-z)<2.6))continue;near.push([x,z]);}
  for(const [x,z] of near){const R=1.6+r()*1.4;plant(x,z,R/1.5);mapTrees().push([x,z,R]);}
  bake(F,false,96,null,14);   /* (96 m chunks: fewer pieces) */
  /* tree groups in empty corners inside the town */
  const G=[],roadNear=(x,z)=>[-50,0,50].some(c=>Math.abs(x-c)<9||Math.abs(z-c)<9),bad=(x,z)=>Math.abs(x)>80||Math.abs(z)>80||roadNear(x,z)||(x>-42&&x<-6&&z>6&&z<43)||(x>-44&&x<-10&&z>53)||Math.hypot(x-69,z-69)<14||Math.hypot(x-36.2,z+36.2)<8||x<-76;
  for(let i=0;i<700&&G.length<9;i++){const x=(r()-.5)*160,z=(r()-.5)*160;if(Math.abs(x)<54&&Math.abs(z)<54)continue;if(bad(x,z)||!freeSpot(L,x,z,4.5)||G.some(g=>Math.hypot(g[0]-x,g[1]-z)<16))continue;
    const T=[];for(let k=0;k<14&&T.length<3+((r()*3)|0);k++){const a=r()*TAU,d=.8+r()*3.0,tx=x+Math.cos(a)*d,tz=z+Math.sin(a)*d;if(bad(tx,tz)||!freeSpot(L,tx,tz,1.4)||T.some(([a2,b2])=>Math.hypot(a2-tx,b2-tz)<2.3))continue;T.push([tx,tz]);}
    if(T.length<2)continue;G.push([x,z]);let first=true;for(const [tx,tz] of T){const s=.9+r()*.5,v=vetSpot(tx,tz,2),q=v?VDUMP:st;if(r()<.3&&!first)pine(q,tx,tz,s*1.1);else{tree(q,tx,tz,s);if(first&&!v)(L.owlTrees||(L.owlTrees=[])).push([tx,tz]);}first=false;colC(L,tx,tz,.3);if(v)L.cols[L.cols.length-1].vd=1;else mapTrees().push([tx,tz,1.1*s]);}}
  L.treeGroups=G;}

/* 🦋 wild animals (night 3, job 13): one batch per kind, moved on the graphics chip, no shadows, only in town. Butterflies flutter round the
   flower beds and the park fountain in the daytime (spring, summer and autumn until 31 October; not in rain or snow). Birds (BIRDS, not "owls":
   the night-walking townspeople already have that name) flap in loose flocks high over the town in the daytime, fewer in winter. Real owls
   (WILD.hoots) sit in some trees at night (the park, the tree groups, the forest edge, your yard) with big blinking eyes and a soft hoo-hoo
   now and then when you are near (only with sound on). WILD.force(true) shows the butterflies and birds whatever the time (for the tests) */
const WILD={bf:null,birds:null,hoots:null,forced:false,hoot:0,spots:[],force(on){WILD.forced=!!on;}};
const BF_COLS=['#ff9ec4','#ffd45c','#7cc8ff','#b79cff','#ff8a6b','#7fdcb5','#ffffff','#ff6b6b'];
function bfGeo(c){return flockGeo(g=>{sph(g,.028,'#3d2c5e',0,0,0,{s:[1,1,2.4],ws:6,hs:4,ol:false});for(const s of[-1,1]){box(g,.13,.006,.1,c,s*.08,0,.01,{ol:false,center:true});box(g,.08,.006,.06,shade(c,-.18),s*.1,.004,-.055,{ol:false,center:true});}});}   /* (run 4, stage 3: a little smaller; big flat wings low over the grass read as dropped props) */
function birdGeo(c){return flockGeo(g=>{sph(g,.09,c,0,0,0,{s:[1,.8,1.4],ws:7,hs:5,ol:false});sph(g,.06,c,0,.05,.12,{ws:6,hs:4,ol:false});cone(g,.025,.06,'#ffb347',0,.04,.2,{rx:Math.PI/2,center:true,seg:4,ol:false});
  for(const s of[-1,1])box(g,.3,.012,.12,shade(c,-.12),s*.17,.03,0,{ol:false,center:true});box(g,.07,.01,.12,shade(c,-.12),0,.02,-.15,{ol:false,center:true});});}
function owlGeos(){const body=flockGeo(g=>{sph(g,.17,'#8a5a36',0,0,0,{s:[1,1.15,1],ws:9,hs:7,ol:false});sph(g,.12,'#d9a06b',0,-.04,.09,{s:[1,1.1,.6],ws:8,hs:6,ol:false});
    for(const s of[-1,1])cone(g,.05,.12,'#8a5a36',s*.1,.17,0,{center:true,seg:4,ol:false});cone(g,.03,.07,'#ffb347',0,.02,.19,{rx:Math.PI/2,center:true,seg:4,ol:false});});
  const eyes=flockGeo(g=>{for(const s of[-1,1]){sph(g,.058,'#fff6d6',s*.066,.07,.135,{ws:8,hs:6,ol:false});sph(g,.03,'#1a1330',s*.066,.07,.185,{ws:6,hs:4,ol:false});}});return{body,eyes};}
/* many copies of the same geometry at given spots: ctr + ph per copy (eyes get eye=1 and the eye line ey so they can blink) */
function wildMerge(list){let n=0;for(const it of list)n+=it.geo.attributes.position.count;const P=new Float32Array(n*3),C=new Float32Array(n*3),K=new Float32Array(n*3),PH=new Float32Array(n),E=new Float32Array(n),EY=new Float32Array(n);let off=0;const m4=new THREE.Matrix4();
  for(const it of list){const g=it.geo,m=g.attributes.position.count,src=g.clone();m4.makeRotationY(it.yaw||0);if(it.sc)m4.scale(new THREE.Vector3(it.sc,it.sc,it.sc));src.applyMatrix4(m4);P.set(src.attributes.position.array,off*3);C.set(g.attributes.color.array,off*3);
    for(let i=0;i<m;i++){const j=off+i;K[j*3]=it.x;K[j*3+1]=it.y;K[j*3+2]=it.z;PH[j]=it.ph;E[j]=it.eye?1:0;EY[j]=it.ey||0;}off+=m;src.dispose();}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('color',new THREE.BufferAttribute(C,3));geo.setAttribute('ctr',new THREE.BufferAttribute(K,3));geo.setAttribute('ph',new THREE.BufferAttribute(PH,1));geo.setAttribute('eye',new THREE.BufferAttribute(E,1));geo.setAttribute('ey',new THREE.BufferAttribute(EY,1));
  geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,0,0),400);return geo;}
function owlMesh(spots){const G=owlGeos(),list=[];for(const [x,y,z,yaw,ph] of spots){list.push({geo:G.body,x,y,z,yaw,ph,sc:1.6},{geo:G.eyes,x,y,z,yaw,ph,sc:1.6,eye:1,ey:.07*1.6});}   /* a bit bigger than life, so you can see it in the leaves */
  const m=new THREE.ShaderMaterial({uniforms:{tm:{value:0}},vertexColors:true,
    vertexShader:'attribute vec3 ctr;attribute float ph,eye,ey;uniform float tm;varying vec3 vC;varying float vY;void main(){float f=fract(tm*0.21+ph);float b=smoothstep(0.0,0.05,f)*(1.0-smoothstep(0.09,0.14,f));vec3 p=position;p.y=mix(p.y,ey,b*eye);vC=color;vY=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(ctr+p,1.0);}',
    fragmentShader:'varying vec3 vC;varying float vY;void main(){gl_FragColor=vec4(vC*(0.8+0.6*clamp(vY,-0.15,0.15)),1.0);}'});
  const mesh=new THREE.Mesh(wildMerge(list),m);mesh.userData.keep=1;mesh.frustumCulled=false;G.body.dispose();G.eyes.dispose();return mesh;}
function buildWild(L){const r=seeded(69);
  /* butterflies round the flower beds and the fountain */
  const spots=(L.beds||[]).map(b=>[b.x,b.z,2.2]).concat([[-22,22,6.5],[-14,30,3],[-30,14,3]]),bf=[];
  for(const [cx,cz,ra] of spots){const n=3+((r()*3)|0);for(let i=0;i<n;i++)bf.push({geo:bfGeo(BF_COLS[(r()*BF_COLS.length)|0]),x:cx,y:1.15+r()*1.0,z:cz,ph:r()*TAU,sp:(.5+r()*.6)*(r()<.5?1:-1),ra:.6+r()*ra,ya:.25,wing:.7,fl:15+r()*4});}
  WILD.bf=flockMesh(bf,{cr:2.2});   /* (run 4 finish: 2.2 m from the camera, not 1.3: that near, its two flat wings read as a big gold block in the air) */WILD.bf.visible=false;L.g.add(WILD.bf);
  /* birds high over the town */
  const nb=SEASON==='winter'?12:30,BC=['#ffffff','#c8cde0','#7cc8ff','#8a5a36','#ffd45c'],birds=[];
  for(let i=0;i<nb;i++){const c=[[-20,-20],[25,15],[0,-55],[-60,40],[50,-50]][i%5];birds.push({geo:birdGeo(BC[(r()*BC.length)|0]),x:c[0]+(r()-.5)*10,y:15+r()*12,z:c[1]+(r()-.5)*10,ph:r()*TAU,sp:(.1+r()*.12)*(i%2?1:-1),ra:9+r()*14,ya:1.2,wing:1.0,fl:5+r()*3});}
  WILD.birds=flockMesh(birds);WILD.birds.visible=false;L.g.add(WILD.birds);
  /* owls in some trees: the park, the tree groups, the forest edge, your yard tree */
  const owls=[];const perch=(x,z,s)=>{const yaw=Math.atan2(-x,-z);owls.push([x+Math.sin(yaw)*1.22*s,2.62*s,z+Math.cos(yaw)*1.22*s,yaw,r()]);};
  for(const [x,z] of [[-37.6,9.2],[-11.5,28],[-26,37.5],[-37.6,27.7]])perch(x,z,1);
  for(const [x,z] of (L.owlTrees||[]))perch(x,z,1.1);perch(-20.2,-18.6,1.1);
  WILD.spots=owls;WILD.hoots=owlMesh(owls);WILD.hoots.visible=false;L.g.add(WILD.hoots);}
SFX.hoot=()=>{tone(392,.2,'sine',.05,0,370);tone(330,.26,'sine',.05,.26,300);};
function wildTick(dt,now){if(!WILD.bf||!S)return;const t=(now/1000)%1e4,out=!!CUR&&CUR.id==='city',h=S.time,day=h>=7&&h<19,nf=nightF(h),mo=realDate().getMonth()+1;
  const wet=WX.rain>.3||WX.snow>.3,bfSeason=SEASON!=='winter'&&!(SEASON==='autumn'&&mo===11);
  WILD.bf.visible=out&&(WILD.forced||(day&&bfSeason&&!wet));WILD.birds.visible=out&&(WILD.forced||(day&&!wet));WILD.hoots.visible=out&&nf>.3;
  for(const m of[WILD.bf,WILD.birds,WILD.hoots])if(m.visible)m.material.uniforms.tm.value=t;
  if(WILD.hoots.visible&&PLAYING){WILD.hoot-=dt;if(WILD.hoot<=0){WILD.hoot=6+Math.random()*8;if(WILD.spots.some(o=>Math.hypot(o[0]-P.x,o[2]-P.z)<9))SFX.hoot();}}}

/* ✂️ the hairstylist job and the Hair Salon (night 3, job 15). The salon stands on the west road by the Apartments, open 8:00 to 20:00 like the shops.
   Rosie offers the job like the others (JOBS.hair). In the salon a customer comes in, sits in your chair and shows a picture of the hair they want
   (their own face with that hair): a length (long, shoulder, short), a style (straight, bob, ponytail, bun, pigtails, curly) and one of 8 colours.
   ✂️ cuts shorter (never back), 🪮 picks the style, 🎨 the colour; the hair changes as you work. ✅ Done gives 1 to 5 stars by how close it is
   (length, style, colour, and not cutting too much) and coins by stars. The customer is always kind. Works by touch and on PC. HS_MAX a day */
const SALON={x:-63.5,z:40.5,door:[-59.2,40.5]},HS_MAX=4,HS_PAY=[0,30,35,60,90,120];
const HS_COLS=[['#2e2347','black'],['#5a3a24','dark brown'],['#8d6238','brown'],['#e8734a','ginger'],['#f2d16b','blonde'],['#d8d8e4','silver'],['#ff7aa8','pink'],['#7cc8ff','blue']];
const HS_STYLES=[['straight','Straight','💇'],['bob','Bob','🔔'],['ponytail','Ponytail','🎀'],['bun','Bun','🍩'],['pigtails','Pigtails','🎎'],['curly','Curly','🌀']],HS_LENS=['long','shoulder','short'];
const HS_NAMES=['Mia','Leo','Zoe','Max','Ava','Tom','Ruby','Ivy','Jack','Nora','Finn','Lily','Ben','Ella','Sam','Mo'];
const HS={cust:null,wait:2,last:null,tt:0};
function hs(){const d=S.hs||(S.hs={});if(d.day!==S.day){d.day=S.day;d.done=0;}return d;}
const hsColN=c=>(HS_COLS.find(x=>x[0]===c)||['','a new'])[1],hsStyleN=k=>(HS_STYLES.find(x=>x[0]===k)||[k,k])[1].toLowerCase(),hsLenN=l=>l==='shoulder'?'shoulder-length':l;
/* the look of a customer with a given hair (the model's style comes from the style and the length) */
function hsLookOf(c,h){const s=h.style==='straight'?(h.len==='long'?'long':h.len==='short'?'short':'mid'):h.style;return Object.assign({},c.look,{hair:h.col,hair2:null,style:s,len:h.len,swoop:false,hat:null,glasses:c.look.glasses});}
function hsNewCust(){const i=Math.floor(Math.random()*TOWNFOLK.length);
  const want={len:pick(HS_LENS),style:pick(HS_STYLES)[0],col:pick(HS_COLS)[0]},li=HS_LENS.indexOf(want.len);
  const hair={len:HS_LENS[Math.floor(Math.random()*(li+1))],style:pick(HS_STYLES.filter(s=>s[0]!==want.style))[0],col:pick(HS_COLS.filter(k=>k[0]!==want.col))[0]};   /* never shorter than wanted: hair can't grow back */
  return hsCustomer(i,pick(HS_NAMES),want,hair,false);}
function hsCustomer(i,name,want,hair,sat){const look={...TOWNFOLK[i],scale:1};delete look.hat;delete look.hatc;
  const c={i,name,look,want,hair,p:null,x:sat?-2.4:0,z:sat?-1.9:3.4,sat,leaving:false,pic:'',t:0};c.p=makePerson(hsLookOf(c,hair));if(sat)sitPose(c.p);scene.add(c.p.root);return c;}
function hsCheckpoint(c){hs().work={i:c.i,name:c.name,want:c.want,hair:c.hair};change();}
function hsResume(d){const w=d.work,valid=h=>h&&HS_LENS.includes(h.len)&&HS_STYLES.some(q=>q[0]===h.style)&&HS_COLS.some(q=>q[0]===h.col);
  if(w&&Number.isInteger(w.i)&&TOWNFOLK[w.i]&&HS_NAMES.includes(w.name)&&valid(w.want)&&valid(w.hair))return hsCustomer(w.i,w.name,w.want,w.hair,true);
  delete d.work;return null;}
function hsRebuild(c,standing){const r=c.p.root,ry=r.rotation.y;scene.remove(r);mpFreeAv(r);c.p=makePerson(hsLookOf(c,c.hair));c.p.root.rotation.y=ry;if(!standing&&c.sat)sitPose(c.p);scene.add(c.p.root);hsPlace(c);}
function hsPlace(c){const L=LOC.salon;if(!L)return;c.p.root.position.set(L.ox+c.x,c.sat?.6-.62:0,L.oz+c.z);c.p.root.visible=!!CUR&&CUR.id==='salon';}
function hsPeer(a,vis,dt){const h=a.scut,show=vis&&CUR.id==='salon'&&h&&!HS.cust?.sat&&![...MP.peers.values()].some(p=>p.scut&&p.peer<a.peer),k=show?JSON.stringify(h):'';
  if(k!==(a.hck||'')){if(a.hcp){scene.remove(a.hcp.root);mpFreeAv(a.hcp.root);a.hcp=null;}a.hck=k;
    if(show){const l=cleanLook(h),style=['short','mid','long',...HS_STYLES.map(s=>s[0])].includes(h.style)?h.style:l.style,len=HS_LENS.includes(h.len)?h.len:'short';
      const p=a.hcp=makePerson({...lookToPerson(l),style,len,hair2:null,swoop:false,hat:null});p.root.position.set(CUR.ox-2.4,.6-.62,CUR.oz-1.9);sitPose(p);scene.add(p.root);}}const p=a.hcp;if(p&&a.sx!==null){p.root.position.set(CUR.ox+a.sx,0,CUR.oz+3.6+a.sx*5.5/2.4);p.root.rotation.y=.41;animPerson(p,dt,true);}}
function hsClear(){if(S?.hs)delete S.hs.work;if(HS.cust){scene.remove(HS.cust.p.root);mpFreeAv(HS.cust.p.root);HS.cust=null;}HS.wait=2;if(UI.open&&document.querySelector('#card [data-a="hsdone"],#card [data-a="hsbye"]'))closePanel();}
const hsAsk=c=>{const s=c.want.style,how=s==='straight'||s==='curly'?' and '+s:s==='pigtails'?', in pigtails':', in a '+s;return`Hi! I'd like ${hsColN(c.want.col)} hair, ${hsLenN(c.want.len)}${how}, please! ${pick(['💇','✨','😊','💕'])}`;};   /* (run 4 finish: "long and straight", "short, in pigtails", "shoulder-length, in a bun"; it said "shoulder-length and bun") */
/* the wish picture: the customer's own face with the hair they want */
function hsPic(c){if(c.pic)return c.pic;let url='',p;try{const sc=shotScene();p=makePerson(hsLookOf(c,c.want));sc.add(p.root);p.root.updateMatrixWorld(true);const v=new THREE.Vector3();p.head.getWorldPosition(v);
    const cam=new THREE.PerspectiveCamera(30,1,.05,20);cam.position.set(v.x+.05,v.y+.42,v.z+1.95);cam.lookAt(v.x,v.y+.3,v.z);url=offShot(sc,cam,220,220,0xfff0f6);}catch(e){console.warn(e);}finally{if(p)mpFreeAv(p.root);}c.pic=url;return url;}
function hsCard(){const c=HS.cust;if(!c||!c.sat||c.leaving||c.paid)return;const h=c.hair;if(!(UI.open&&document.querySelector('#card [data-a="hsdone"]'))){HS.look=1.2;popDrop();}   /* 👀 a fresh card: the view turns to the customer (run 4 finish) */
  openPanel(`<div class="who" style="--c:#ff9ec4">✂️ ${esc(c.name)}</div><div class="hsrow"><img class="hspic" alt="The hair ${esc(c.name)} wants" src="${hsPic(c)}"><p class="line">“${esc(hsAsk(c)).replace(/ (\S+)$/,'\u00a0$1')}”<br><small>Now: <b>${hsLenN(h.len)}</b>, <b>${hsStyleN(h.style)}</b>, <b>${hsColN(h.col)}</b></small></p></div>
    <div class="hsgrid">${HS_STYLES.map(([k,n,i])=>`<button class="btn ${h.style===k?'mint':'white'}" data-a="hscomb:${k}">${i} ${n}</button>`).join('')}</div>
    <div class="swrow hsw">${HS_COLS.map(([k,n])=>`<button class="sw ${h.col===k?'on':''}" style="background:${k}" data-a="hsdye:${k}" aria-label="${n}"></button>`).join('')}</div>
    <div class="row hsdo"><button class="btn butter" data-a="hscut" ${h.len==='short'?'disabled':''}>✂️ Cut shorter</button><button class="btn mint" data-a="hsdone">✅ Done!</button><button class="btn white" data-a="close" aria-label="Later">✕</button></div>`,{bottom:!hsSide(),side:hsSide(),cls:'hscard'});}
const hsSide=()=>innerHeight<=500&&innerWidth>innerHeight;
const starsHalf5=n=>`<span class="stars">${'★'.repeat(n)}<i>${'★'.repeat(5-n)}</i></span>`;
function hsTick(dt){const c=HS.cust;if(!S||!PLAYING)return;
  if(S.job!=='hair'){if(c)hsClear();return;}
  if(c&&c.p)c.p.root.visible=!!CUR&&CUR.id==='salon';
  if(!c){if(!CUR||CUR.id!=='salon')return;const d=hs();if(d.work){HS.cust=hsResume(d);if(HS.cust){hsPlace(HS.cust);return;}}
    if(d.done>=HS_MAX||!isDaytime())return;HS.wait-=dt;if(HS.wait<=0){HS.cust=hsNewCust();hsPlace(HS.cust);SFX.door();popText('🚪 '+HS.cust.name+' comes in!');}return;}
  c.t+=dt;const p=c.p;if(!CUR||CUR.id!=='salon')return;
  if(HS.look>0){HS.look-=dt;if(c.sat&&UI.open&&!P.sit&&p.head){const v=HS.v||(HS.v=new THREE.Vector3());p.head.getWorldPosition(v);const dx=v.x-P.x,dz=v.z-P.z,dh=Math.hypot(dx,dz);   /* (run 4 finish: the card covered the customer in the chair: the view turns so they show above it, head a bit above the middle of the space left) */
    if(dh>.4){const H=innerHeight,top=hudLow(),cr=$('card').getBoundingClientRect(),yT=hsSide()?H*.43:top+(Math.max(cr.top,top+80)-top)*.42,ny=1-2*yT/H,a=Math.atan2(v.y-camera.position.y,dh),k=Math.min(1,dt*5),side=hsSide()?Math.atan((cr.left/innerWidth-1)*camera.aspect*Math.tan(camera.fov*Math.PI/360)):0;
      P.yaw=angLerp(P.yaw,Math.atan2(-dx,-dz)+side,k);P.pitch=lerp(P.pitch,clamp(a-Math.atan(ny*Math.tan(camera.fov*Math.PI/360)),-1.2,.6),k);}}}   /* the customer waits in the chair while you are out */
  if(!c.sat&&!c.leaving){const tx=-2.4,tz=-1.9,dx=tx-c.x,dz=tz-c.z,dd=Math.hypot(dx,dz);
    if(dd>.05){const s=Math.min(dd,1.5*dt);c.x+=dx/dd*s;c.z+=dz/dd*s;p.root.rotation.y=Math.atan2(dx,dz);animPerson(p,dt,true);}
    else{c.sat=true;c.x=tx;c.z=tz;p.root.rotation.y=0;sitPose(p);hsCheckpoint(c);SFX.pop();if(!UI.open&&!CUT&&!TUT)hsCard();else popText('✂️ '+c.name+' sits down!');}}   /* (run 4 finish: the card's tab names who sat down; the big words lay across their face as the view turned to them) */
  else if(c.leaving){const tx=0,tz=3.6,dx=tx-c.x,dz=tz-c.z,dd=Math.hypot(dx,dz);
    if(dd>.08){const s=Math.min(dd,1.5*dt);c.x+=dx/dd*s;c.z+=dz/dd*s;p.root.rotation.y=Math.atan2(dx,dz);animPerson(p,dt,true);}
    else{scene.remove(p.root);mpFreeAv(p.root);HS.cust=null;HS.wait=rand(5,9);SFX.door();jobHud(true);return;}}
  else{animPerson(p,dt,false,.6);sitPose(p);const h=p.head;h.rotation.y=lerp(h.rotation.y,clamp(angLerp(p.root.rotation.y,Math.atan2(P.x-p.root.position.x,P.z-p.root.position.z),1)-p.root.rotation.y,-.9,.9),Math.min(1,dt*5));}   /* in the chair: looks at you */
  hsPlace(c);}
/* the first-time tips (the same little card as the pizza tips) */
const HS_TUT=[   /* 🖼️ run 4, job 14: 4 picture steps */
  {t:'Hairstylist ✂️',x:'A customer sits in your chair.',pic:'h1'},
  {t:'The wish picture 🖼️',x:'Make the hair like the picture.',pic:'h2'},
  {t:'Cut, comb, dye',x:'Tap the tools.',pic:'h3'},
  {t:'Done! ⭐',x:'Tap ✅ when it matches.',pic:'h4'}];
function hsTutStart(){if(TUT||!PLAYING)return;if(UI.open)closePanel();TUT={i:0,hs:1,steps:HS_TUT};$('tut').hidden=false;tutShow();}
function hsTutTick(dt){if(S&&S.job==='hair'&&!S.hsTut&&S.intro&&!TUT&&!DTUT&&!UI.open&&!CUT&&!fading&&PLAYING){HS.tt+=dt;if(HS.tt>.6)hsTutStart();}else HS.tt=0;}
/* the salon inside: two chairs facing the room, mirrors on the back wall, a sink, the dye shelf, posters */
function buildSalon(){const L=makeLoc('salon','in',4100,0,[-6,-4.5,6,4.5]);const sh=new THREE.Group(),pr=new THREE.Group();L.g.add(sh,pr);
  shell(L,sh,12,9,3.3,mat('#ffe6f5'),toon({map:floorTex('check')}),'#fff3fa');
  doorAt(sh,0,4.5-.02,Math.PI,null,true,true);windowIn(sh,6-.02,1.0,-.5,-Math.PI/2,'#ff9ec4');windowIn(sh,-6+.02,1.0,2.4,Math.PI/2,'#ff9ec4');
  for(const x of[-2.4,2.4]){cyl(pr,.34,.4,.1,'#c8cde0',x,0,-1.9,{seg:16,ol:.012});cyl(pr,.06,.06,.4,'#c8cde0',x,.1,-1.9,{seg:8,ol:false});box(pr,.62,.12,.6,'#ff9ec4',x,.5,-1.9,{ol:.015});box(pr,.62,.5,.1,'#ff9ec4',x,.6,-2.2,{ol:.015});
    for(const s of[-1,1])box(pr,.08,.22,.5,'#ff7aa8',x+s*.31,.62,-1.95,{ol:.012});colC(L,x,-1.9,.5);
    box(pr,1.0,1.2,.06,'#dff2ff',x,.9,-4.42,{ol:.02});box(pr,1.14,.08,.08,'#ffd45c',x,2.1,-4.42,{ol:.012});box(pr,1.14,.08,.08,'#ffd45c',x,.82,-4.42,{ol:.012});
    for(let k=0;k<4;k++)sph(pr,.045,null,x-.45+k*.3,2.22,-4.4,{mat:LAMP,ol:.01,ws:8,hs:6});}   /* 💡 lights over the mirrors */
  box(pr,1.6,.9,.7,'#ffffff',-4.6,0,-3.9,{ol:.015});box(pr,1.7,.08,.8,'#c8cde0',-4.6,.9,-3.9,{ol:.012});sph(pr,.42,'#dff2ff',-4.6,.98,-3.95,{s:[1,.25,.8],ws:12,hs:8,ol:.012});cyl(pr,.03,.03,.3,'#c8cde0',-4.6,1.0,-4.2,{seg:6,ol:false});col(L,-5.5,-4.4,-3.7,-3.4);   /* the sink */
  for(let r=0;r<2;r++){box(pr,.14,.05,3.0,'#ffffff',-5.9,1.2+r*.5,-.3,{ol:.012});for(let i=0;i<8;i++){const c=HS_COLS[(i+r*3)%8][0];cyl(pr,.06,.07,.26,c,-5.85,1.25+r*.5,-1.55+i*.37,{seg:8,ol:.01});sph(pr,.045,'#ffffff',-5.85,1.53+r*.5,-1.55+i*.37,{ws:6,hs:5,ol:false});}}   /* 🎨 the dye bottles (run 4, stage 3: 55 cm along the wall, clear of the window's curtain) */
  col(L,-6,-1.95,-5.6,1.45);
  box(pr,2.6,.1,.6,'#b79cff',3.6,.45,3.3,{ol:.015});box(pr,2.6,.5,.08,'#b79cff',3.6,.55,3.56,{ol:.015});for(const s of[-1.1,1.1])box(pr,.1,.45,.5,'#5a5f8c',3.6+s,0,3.3,{ol:.012});col(L,2.2,2.9,5.0,3.7);{const m=new THREE.Object3D();m.position.set(3.6,0,3.3);m.rotation.y=Math.PI;pr.add(m);benchReg(L,m);pr.remove(m);}   /* a waiting bench; (hunt r54 B01) 2 seats like every bench */
  const s1=signPlane('✂ Hair Salon',3.4,.7,'#ff9ec4','#ffffff');s1.position.set(0,2.75,-4.44);L.g.add(s1);
  const s2=signPlane('💇 Long · Bob · Ponytail',2.8,.5,'#ffffff','#3d2c5e');s2.position.set(5.94,2.2,2.25);s2.rotation.y=-Math.PI/2;L.g.add(s2);   /* past the window's curtain (run 4, job 5: the curtain's top crossed the posters' end) */
  const s3=signPlane('🌀 Bun · Pigtails · Curly',2.8,.5,'#ffffff','#3d2c5e');s3.position.set(5.94,1.55,2.25);s3.rotation.y=-Math.PI/2;L.g.add(s3);
  bake(sh,false);bake(pr,true,0,null,1);
  inter(L,{x:0,z:3.8,r:1.9,icon:'🚪',label:'Go outside',act:()=>exitTo('salon')});
  inter(L,{x:-2.4,z:-.6,r:2.4,icon:'✂️',hs:1,label:()=>HS.cust&&HS.cust.sat?'Do '+HS.cust.name+"'s hair":'Your salon chair',act:()=>{if(HS.cust&&HS.cust.sat)hsCard();else{SFX.tap();toast(S.job==='hair'?(hs().done>=HS_MAX?`🌟 All ${HS_MAX} customers done today!`:!isDaytime()?`Customers come from ${DAY_ON}:00 ☀️`:'A customer will come in soon! ✂️'):'Want to work here? Ask Rosie for the ✂️ Hairstylist job!',3.2);}}});
  return L;}

/* ---- the town ---- */
const WP=[[-34,-5.6],[-20,-5.6],[-5.6,-5.6],[5.6,-5.6],[20,-5.6],[34,-5.6],[-34,5.6],[-20,5.6],[-5.6,5.6],[5.6,5.6],[20,5.6],[34,5.6],
  [-5.6,-20],[-5.6,-34],[5.6,-20],[5.6,-34],[-5.6,20],[-5.6,34],[5.6,20],[5.6,34],
  [-22,9.6],[-22,13.8],[-30.2,22],[-22,30.2],[-13.8,22],[-33,28.5],[-11,33.5],
  [-22,-25.8],[-5.6,-25.8],[23,-25.8],[5.6,-25.8],[24,25.8],[5.6,25.8],[-31,-9.8],[-31,-5.6],
  [18,-8.6],[32,-8.6],[18,8.6],[31.5,8.6],
  [-39.2,-39.2],[-20,-39.2],[-5.6,-39.2],[5.6,-39.2],[20,-39.2],[39.2,-39.2],[39.2,-20],[39.2,-5.6],[39.2,5.6],[39.2,20],[39.2,39.2],
  [20,39.2],[5.6,39.2],[-5.6,39.2],[-20,39.2],[-39.2,39.2],[-39.2,20],[-39.2,5.6],[-39.2,-5.6],[-39.2,-20],[36.2,-39.2]];
const WE=[[0,34],[34,1],[1,2],[2,3],[3,4],[4,5],[6,7],[7,8],[8,9],[9,10],[10,11],[2,8],[3,9],[2,12],[12,28],[28,13],[3,14],[14,30],[30,15],[8,16],[16,17],[9,18],[18,32],[32,19],
  [7,20],[20,21],[21,22],[22,23],[23,24],[24,21],[22,25],[23,26],[24,26],[16,24],
  [27,28],[29,30],[31,32],[33,34],[4,35],[5,36],[10,37],[11,38],
  [39,40],[40,41],[41,42],[42,43],[43,59],[59,44],[44,45],[45,46],[46,47],[47,48],[48,49],[49,50],[50,51],[51,52],[52,53],[53,54],[54,55],[55,56],[56,57],[57,58],[58,39],
  [13,41],[15,42],[17,52],[19,51],[5,46],[11,47],[0,57],[6,56]];
const WPN={};function addN(n,x,z){WPN[n]=WP.length;WP.push([x,z]);return WPN[n];}
function addE(a,b){WE.push([typeof a==='string'?WPN[a]:a,typeof b==='string'?WPN[b]:b]);}
{ // inner ring sidewalk (just outside the old town) and outer ring sidewalk, plus the new districts
  const I=[['I1',-44.5,-44.5],['I2',-5.6,-44.5],['I3',5.6,-44.5],['I4',44.5,-44.5],['I5',44.5,-5.6],['I6',44.5,5.6],['I7',44.5,44.5],['I8',5.6,44.5],['I9',-5.6,44.5],['I10',-44.5,44.5],['I11',-44.5,5.6],['I12',-44.5,-5.6]];
  for(const [n,x,z] of I)addN(n,x,z);for(let i=0;i<I.length;i++)addE(I[i][0],I[(i+1)%I.length][0]);
  for(const [a,b] of [['I2',41],['I3',42],['I5',46],['I6',47],['I8',51],['I9',52],['I11',56],['I12',57],['I1',39],['I4',44],['I7',49],['I10',54]])addE(a,b);
  const O=[[-55.5,-55.5],[-36,-55.5],[-20,-55.5],[-5.6,-55.5],[5.6,-55.5],[20,-55.5],[36,-55.5],[55.5,-55.5],[55.5,-36],[55.5,-20],[55.5,-5.6],[55.5,5.6],[55.5,20],[55.5,36],
    [55.5,55.5],[36,55.5],[20,55.5],[5.6,55.5],[-5.6,55.5],[-20,55.5],[-36,55.5],[-55.5,55.5],[-55.5,36],[-55.5,20],[-55.5,5.6],[-55.5,-5.6],[-55.5,-20],[-55.5,-36]];
  O.forEach(([x,z],i)=>addN('O'+(i+1),x,z));for(let i=0;i<O.length;i++)addE('O'+(i+1),'O'+((i+1)%O.length+1));
  for(const [a,b] of [['I2','O4'],['I3','O5'],['I5','O11'],['I6','O12'],['I8','O18'],['I9','O19'],['I11','O25'],['I12','O26']])addE(a,b);
  for(const [n,x,z,o] of [['E1',-5.6,-75,'O4'],['E2',5.6,-75,'O5'],['E3',75,-5.6,'O11'],['E4',75,5.6,'O12'],['E5',5.6,75,'O18'],['E6',-5.6,75,'O19'],['E7',-75,5.6,'O25'],['E8',-75,-5.6,'O26']]){addN(n,x,z);addE(n,o);}
  addE('E1','E2');addE('E3','E4');addE('E5','E6');addE('E7','E8');
  for(const [n,x,z,a,b] of [['school',-25,-57.3,'O2','O3'],['hN1',13,-56.9,'O5','O6'],['hN2',25,-56.9,'O6','O7'],['hN3',37,-56.9,'O7','O8'],
    ['hS1',13,56.9,'O18','O17'],['hS2',25,56.9,'O17','O16'],['hS3',37,56.9,'O16','O15'],['toys',57.2,-31,'O9','O10'],['bakery',57.2,-14,'O10','O11'],
    ['library',57.6,20,'O12','O13'],['icecream',57.2,36,'O13','O14'],['fire',-57.6,-25,'O27','O28'],['clothes',-57.6,-12.5,'O26','O27'],['aptW',-58,25,'O24','O23'],['field',-25,59.4,'O20','O21'],['lake',60.6,60.6,'O15','O15']]){addN(n,x,z);addE(n,a);if(b!==a)addE(n,b);}
}
{const at=(x,z)=>WP.findIndex(p=>p[0]===x&&p[1]===z);   /* 🚸 these paths crossed the road away from a zebra crossing (the zebra one is just next to them) */
  for(const [ax,az,bx,bz] of [[-39.2,5.6,-39.2,-5.6],[39.2,-5.6,39.2,5.6],[-5.6,-39.2,5.6,-39.2],[5.6,39.2,-5.6,39.2]]){const a=at(ax,az),b=at(bx,bz),i=WE.findIndex(w=>w[0]===a&&w[1]===b||w[0]===b&&w[1]===a);if(a>=0&&b>=0&&i>=0)WE.splice(i,1);}}
const NEIGH=WP.map(()=>[]);for(const [a,b] of WE){NEIGH[a].push(b);NEIGH[b].push(a);}
const PARKN=new Set([20,21,22,23,24,25,26]);
const PAUSE=new Set([20,21,22,23,24,25,26,35,36,37,38,59,40,43,45,48,50,53,55,58,...['school','toys','bakery','library','icecream','fire','field','lake','clothes'].map(n=>WPN[n])]);
const TRAIL=[[39,40],[40,41],[42,43],[43,59],[59,44],[44,45],[45,46],[47,48],[48,49],[49,50],[50,51],[52,53],[53,54],[54,55],[55,56],[57,58],[58,39]];
const NEXT=WP.map((_,a)=>{const prev=new Array(WP.length).fill(-1);prev[a]=a;const q=[a];while(q.length){const u=q.shift();for(const v of NEIGH[u])if(prev[v]<0){prev[v]=u;q.push(v);}}
  return WP.map((_,b)=>{if(b===a||prev[b]<0)return a;let v=b;while(prev[v]!==a)v=prev[v];return v;});});
function nearestNode(x,z){let best=0,bd=1e9;WP.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;best=i;}});return best;}
function segDist(px,pz,A,B){const dx=B[0]-A[0],dz=B[1]-A[1],l2=dx*dx+dz*dz;let t=l2?((px-A[0])*dx+(pz-A[1])*dz)/l2:0;t=clamp(t,0,1);return Math.hypot(px-(A[0]+dx*t),pz-(A[1]+dz*t));}
const LITTER_SPOTS=[[-30,-6.4],[-24,-6.2],[-10,-6.5],[10,-6.3],[14,-6.5],[26,-6.2],[31,-6.6],[-31,6.3],[-14,6.5],[12,6.2],[25,6.6],[33,6.3],
  [-6.3,-14],[-6.5,-28],[6.4,-26],[6.2,-12],[-6.4,14],[-6.2,30],[6.4,16],[6.3,28],[-26,13],[-17,13.5],[-30,26.5],[-14,27.5],[-25,33],[-36,18],[-11,17],[-19,35]];
/* houses with a door you can knock on: door position, which way it faces, door colour, wall colour */
const HOUSES=[
  {id:'n1',x:13,z:-57.98,ry:0,dc:'#5fd4b0',wc:'#ffd6e0',n:'Pink house'},{id:'n2',x:25,z:-57.98,ry:0,dc:'#ffd45c',wc:'#c9f2e3',n:'Green house'},
  {id:'n3',x:37,z:-57.98,ry:0,dc:'#7cc8ff',wc:'#fff1b8',n:'Yellow house'},{id:'s1',x:13,z:57.98,ry:Math.PI,dc:'#ff7aa8',wc:'#e6dbff',n:'Purple house'},
  {id:'s2',x:25,z:57.98,ry:Math.PI,dc:'#5fd4b0',wc:'#d9e8ff',n:'Blue house'},{id:'s3',x:37,z:57.98,ry:Math.PI,dc:'#ffd45c',wc:'#ffe0c4',n:'Peach house'},
  {id:'nb',x:-31,z:-11.48,ry:0,dc:'#ffd45c',wc:'#bff0dc',n:'House by the flowers'},{id:'ap1',x:-22,z:-26.98,ry:0,dc:'#7cc8ff',wc:'#ffd0b5',n:'Big apartments by the flowers'},
  {id:'of',x:23,z:-26.98,ry:0,dc:'#b79cff',wc:'#c7e6ff',n:'Tall building behind the Market'},{id:'ap2',x:24,z:26.98,ry:Math.PI,dc:'#ff8a6b',wc:'#ffe0c4',n:'Apartments behind the Pet Shop'},
  {id:'ap3',x:-60.98,z:25,ry:Math.PI/2,dc:'#7cc8ff',wc:'#ffd0b5',n:'Apartments by the park'}];
const HOUSE=id=>HOUSES.find(h=>h.id===id);
/* 🏢 big apartment buildings: you go inside, up the stairs, and find the flat. They all share these 3 floors. */
const APTB=['ap1','ap2','ap3','of'],isApt=id=>APTB.includes(id),FLAT_SPOT={};
const DOORS={pizza:{city:[58.9,8.6,Math.PI/2],inside:[0,3.2,0]},toys:{city:[58.4,-31,Math.PI/2],inside:[0,3.2,0]},bakery:{city:[58.4,-14,Math.PI/2],inside:[0,3.2,0]},icecream:{city:[57.9,36,Math.PI/2],inside:[0,3.2,0]},
  library:{city:[58.9,20,Math.PI/2],inside:[0,3.2,0]},school:{city:[-25,-57.5,Math.PI],inside:[0,3.2,0]},fire:{city:[-58.6,-29.6,-Math.PI/2],inside:[0,3.2,0]},clothes:{city:[-58.4,-12.5,-Math.PI/2],inside:[0,3.2,0]},homeback:{city:[-14,-19.7,0],inside:[4.4,-3.6,Math.PI]},cafe:{city:[32,-9.6,Math.PI],inside:[0,3.2,0]},flowers:{city:[31.5,9.6,0],inside:[0,3.2,0]},home:{city:[-17,-9.6,Math.PI],inside:[0,3.7,0]},market:{city:[18,-9.6,Math.PI],inside:[0,3.7,0]},pets:{city:[18,9.6,0],inside:[0,3.7,0]},vet:{city:[8.8,-77.2,Math.PI/2],inside:[0,2.7,0]}};

for(const id of APTB){const h=HOUSE(id);DOORS['apt1'+id]={city:[h.x+Math.sin(h.ry)*1.3,h.z+Math.cos(h.ry)*1.3,h.ry+Math.PI],inside:[-8.2,0,-Math.PI/2]};}
DOORS.beach={city:[77.2,0,Math.PI/2],inside:[-25.5,0,-Math.PI/2]};
DOORS.treepark={city:[71.6,-38,Math.PI/2],inside:[0,23.5,0]};   /* 🌲 the Tree Park's gate (run 4, job 16): in the woods behind the Toy Store; inside you start by the signs */
DOORS.salon={city:[-58.4,40.5,-Math.PI/2],inside:[0,3.2,0]};
DOORS.apt1={inside:[-8.2,0,-Math.PI/2]};DOORS.apt2={inside:[5,1.4,Math.PI/2]};DOORS.apt3={inside:[5,1.4,Math.PI/2]};

function buildCity(){
  const L=makeLoc('city','out',0,0,[-139,-80,80,80]);BENCH_L=L;
  const st=new THREE.Group();L.g.add(st);L.dyn=new THREE.Group();L.g.add(L.dyn);L.ducks=[];
  const GRASS_M=snowGroundMaterial(toon({color:'#86d36a',polygonOffset:true,polygonOffsetFactor:4,polygonOffsetUnits:8}));const gr=new THREE.Mesh(new THREE.PlaneGeometry(800,800),GRASS_M);gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;gr.userData.keep=1;L.g.add(gr);
  const ROAD='#8c90b4',SIDE='#f3e7df',CURB='#ddcdd0',E=84,RX=[-50,0,50],RZ=[-50,0,50];
  const segs=(lo,hi,cuts,h)=>{let out=[[lo,hi]];for(const c of cuts){const nx=[];for(const [p,q] of out){if(c+h<=p||c-h>=q){nx.push([p,q]);continue;}if(c-h>p)nx.push([p,c-h]);if(c+h<q)nx.push([c+h,q]);}out=nx;}return out;};
  for(const z of RZ)flat(st,2*E,8,ROAD,0,.02,z);
  for(const x of RX)for(const [p,q] of segs(-E,E,RZ,4))flat(st,8,q-p,ROAD,x,.02,(p+q)/2);
  for(const z of RZ)for(const s of[-1,1])for(const [p,q] of segs(-E,E,RX,4)){flat(st,q-p,3,SIDE,(p+q)/2,.03,z+s*5.5);box(st,q-p,.16,.14,CURB,(p+q)/2,-.08,z+s*4,{ol:.015});}   /* kerbs reach into the ground: their outline's bottom showed through the pavement (a flickering line) */
  for(const x of RX)for(const s of[-1,1]){for(const [p,q] of segs(-E,E,RZ,7))flat(st,3,q-p,SIDE,x+s*5.5,.031,(p+q)/2);for(const [p,q] of segs(-E,E,RZ,4))box(st,.14,.16,q-p,CURB,x+s*4,-.08,(p+q)/2,{ol:.015});}
  for(let t=-E+1;t<=E-1;t+=3.2){for(const z of RZ)if(RX.every(x=>Math.abs(t-x)>8))box(st,1.4,.012,.16,'#ffffff',t,.03,z,{ol:false});for(const x of RX)if(RZ.every(z=>Math.abs(t-z)>8))box(st,.16,.012,1.4,'#ffffff',x,.03,t,{ol:false});}
  for(const xc of RX)for(const zc of RZ){for(let i=-3;i<=3;i++){const t=i*1.05;for(const s of[-1,1]){box(st,3,.012,.5,'#ffffff',xc+s*5.5,.033,zc+t,{ol:false});box(st,.5,.012,3,'#ffffff',xc+t,.035,zc+s*5.5,{ol:false});}}
    trafficLight(st,xc-4.6,zc-4.6,Math.PI/4);trafficLight(st,xc+4.6,zc+4.6,-Math.PI*3/4);colC(L,xc-4.6,zc-4.6,.12);colC(L,xc+4.6,zc+4.6,.12);}
  for(const s of[-1,1]){for(const z of RZ){if(z===0)continue;box(st,.4,.9,8.4,'#ffffff',s*(E-.2),0,z,{ol:.03});for(let k=-3;k<=3;k+=2)box(st,.42,.3,.9,'#ff6b6b',s*(E-.2),.45,z+k,{ol:false});}
    for(const x of RX){if(x===-50&&s<0)continue;box(st,8.4,.9,.4,'#ffffff',x,0,s*(E-.2),{ol:.03});for(let k=-3;k<=3;k+=2)box(st,.9,.3,.42,'#ff6b6b',x+k,.45,s*(E-.2),{ol:false});}}   /* (🐴 stage 6: no barrier at the north end of the x -50 road: the farm road goes on from there) */
  const nearX=(t,arr)=>arr.some(c=>Math.abs(t-c)<8);
  /* 🌳 a few street trees and lamps stood right in front of a sign: moved a little (null = that tree is left out) */
  const NUDGE={'-1800,-475':[-21,-4.75],   /* (run 4, stage 3: the pavement tree that stood right in front of the Flower Corner's gate steps 3 m west) */
  '5475,1800':null,'-2400,-5455':[-20.5,-54.55],'-5455,-2400':[-54.55,-27],'-4545,-2400':[-45.45,-27]};
  for(let t=-78;t<=78;t+=6){if(nearX(t,[-50,0,50])||Math.abs(t)>79)continue;const lampHere=Math.abs(t%12)===0;
    for(const c of[-50,0,50])for(const s of[-1,1]){const pts=[[t,c+s*(lampHere?4.55:4.75)],[c+s*(lampHere?4.55:4.75),t]];
      for(let [px,pz] of pts){if(!lampHere&&px>63&&px<69&&pz>3.5&&pz<6)continue;const nu=NUDGE[Math.round(px*100)+','+Math.round(pz*100)];if(nu===null)continue;if(nu)[px,pz]=nu;if(lampHere){lampPost(st,px,pz);colC(L,px,pz,.16);}else{tree(st,px,pz,1);colC(L,px,pz,.26);}}}}
  // NW block: the Flower Corner (your house is on Friends Lane now), the neighbour, apartments
  flowerCorner(L,st);
  building(st,{x:-31,z:-15,w:7,d:7,h:3.6,wall:'#bff0dc',roof:'#6aa9ff',face:1,gable:true,door:{x:-31,c:'#ffd45c'}});col(L,-34.6,-18.6,-27.4,-11.4);
  building(st,{x:-22,z:-31,w:18,d:8,h:9.6,wall:'#ffd0b5',face:1,boxes:true,door:{x:-22,c:'#7cc8ff'}});col(L,-31.1,-35.1,-12.9,-26.9);
  // NE block: market, café, offices
  building(st,{x:18,z:-15,w:12,d:8,h:4.6,wall:'#fff1b8',face:1,shop:true,awning:'#ff7aa8',sign:'🍎 Market',door:{x:18,glass:true},win:SWIN});col(L,11.9,-19.1,24.1,-10.6);
  building(st,{x:32,z:-14,w:7,d:6,h:4.2,wall:'#ffd6e0',face:1,shop:true,awning:'#5fd4b0',sign:'☕ Café',door:{x:32,glass:true},win:SWIN});col(L,28.4,-17.1,35.6,-10.6);
  building(st,{x:23,z:-31,w:20,d:8,h:12.6,wall:'#c7e6ff',face:1,door:{x:23,c:'#b79cff'}});col(L,12.9,-35.1,33.1,-26.9);
  bench(st,27,-6.6,0);col(L,26.1,-6.95,27.9,-6.25);bin(st,25.5,-6.7);colC(L,25.5,-6.7,.3);
  // SE block: pet shop, flower shop, apartments
  building(st,{x:18,z:15.6,w:14,d:10,h:9.6,wall:'#c9f2e3',trim:'#5fd4b0',roof:'#2f8f78',face:-1,shop:true,awning:'#ffd45c',sign:'🐾 Pet Shop',door:{x:18,glass:true},win:SWIN,skip:(dx,i)=>i===1&&Math.abs(dx)<4.3});col(L,10.9,10.5,25.1,20.7);   /* (no floor-2 window behind the sign) */   /* 🐾 the new 3-floor Pet Shop (stage 4b; model-petshop-new: Map x 11..25, z 10.6..20.6) */
  pawSign(st,18,8.6,10.54,1.2,'#ffd45c','#5fd4b0').rotation.y=Math.PI;
  building(st,{x:31.5,z:14,w:7,d:6,h:4.2,wall:'#e6dbff',face:-1,shop:true,awning:'#b79cff',sign:'🌷 Flower Shop',door:{x:31.5,glass:true},win:SWIN});col(L,27.9,10.6,35.1,17.1);
  building(st,{x:24,z:31,w:18,d:8,h:9.6,wall:'#ffe0c4',face:-1,boxes:true,door:{x:24,c:'#ff8a6b'}});col(L,14.9,26.9,33.1,35.1);
  hydrant(st,10.5,6.6);colC(L,10.5,6.6,.2);bench(st,-27,-7.4,0);col(L,-27.9,-7.75,-26.1,-7.05);
  // SW block: the park
  ironFence(st,-38.0,8.4,-24.2,8.4,L);ironFence(st,-19.8,8.4,-8.3,8.4,L);ironFence(st,-8.3,8.4,-8.3,19.4,L);ironFence(st,-8.3,24.6,-8.3,37.8,L);
  ironFence(st,-40.4,10.0,-40.4,38.6,L);ironFence(st,-38.6,40.6,-9.4,40.6,L);
  for(const [x,z] of [[-24.2,8.4],[-19.8,8.4],[-8.3,19.4],[-8.3,24.6]]){box(st,.5,1.6,.5,'#e9e0f7',x,0,z,{ol:.03});sph(st,.22,'#ff9ec4',x,1.8,z,{ws:10,hs:8});colC(L,x,z,.35);}
  disc(st,10,'#f6e2b8',-22,.024,22,{seg:56,snow:SNOW_SAND});flat(st,3,6,'#f6e2b8',-22,.023,11.2,{snow:SNOW_SAND});flat(st,6,3,'#f6e2b8',-10.8,.023,22,{snow:SNOW_SAND});
  for(const [a,b] of [[22,25],[23,26],[24,26]]){const A=WP[a],B=WP[b],len=Math.hypot(B[0]-A[0],B[1]-A[1]);flat(st,1.8,len,'#f6e2b8',(A[0]+B[0])/2,.022,(A[1]+B[1])/2,{snow:SNOW_SAND,ry:Math.atan2(B[0]-A[0],B[1]-A[1])});}
  const fx=-22,fz=22;buildFountain(st,L,fx,fz);
  L.benches=[];for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,bx=fx+Math.cos(a)*9.6,bz=fz+Math.sin(a)*9.6,ry=Math.atan2(fx-bx,fz-bz);bench(st,bx,bz,ry);colC(L,bx,bz,.75);L.benches.push({x:bx,z:bz,ry,b:BENCHES[BENCHES.length-1]});}
  for(const [x,z] of [[-37.6,9.2],[-11.5,16],[-39.2,13.4],[-37.6,27.7],[-11.5,28],[-16,37.5],[-26,37.5],[-20,35.5],[-36,37.5],[-12.5,37.5]]){tree(st,x,z,1);colC(L,x,z,.28);if(x===-39.2)L.cols[L.cols.length-1].ps5=1;}   /* (run 4, stage 3: the corner tree a metre further from the food truck: from the stage its crown sat right on the truck's cab; stage 5: the tree at -37.4,16.2 moved to -39.2,13.4 for the podium, map-petshow-park) */
  foodTruck(st,L,TRUCK.x,TRUCK.z,TRUCK.ry);   /* 🍔 the food truck, by the fountain benches */
  L.beds=[{id:'h1',x:-19.8,z:-10.6,ix:-19.8,iz:-9.9,yard:1},{id:'h2',x:-14.2,z:-10.6,ix:-14.2,iz:-9.9,yard:1}];   /* h1, h2: the flower beds in front of your house (on Friends Lane) */
  for(const [i,sx,sz] of [[1,1,-1],[2,-1,-1],[3,-1,1],[4,1,1]]){const x=fx+sx*8.84,z=fz+sz*8.84;flowerBed(st,x,z,1.8,1.0);col(L,x-.95,z-.55,x+.95,z+.55);RAISED.push({x,z,w:1.8,d:1.0,h:.22});L.beds.push({id:'p'+i,x,z,ix:x,iz:z+(sz>0?-.9:.9)});}
  bench(st,-13,34.6,Math.PI);bench(st,-10,34.6,Math.PI);col(L,-14,34.2,-9,35.1);
  // playground
  const sl=new THREE.Group();sl.position.set(-39.0,0,33.5);st.add(sl);   /* (stage 5, map-petshow-park: 1.8 m west and 2 m back, it was cramped behind the judges) */
  box(sl,1.2,1.8,1.2,'#ffd45c',0,0,-1.6);for(let i=0;i<5;i++)box(sl,1,.06,.12,'#ffffff',0,.3+i*.32,-2.25,{ol:.015});
  const sp=new THREE.Group();sp.position.set(0,1.8,-1);sp.rotation.x=.58;sl.add(sp);box(sp,.9,.08,3.2,'#ff7aa8',0,0,1.6,{center:true});box(sp,.08,.25,3.2,'#ff7aa8',-.45,0,1.6,{center:true});box(sp,.08,.25,3.2,'#ff7aa8',.45,0,1.6,{center:true});
  col(L,-39.7,30.4,-38.3,35.8);L.cols[L.cols.length-1].ps5=1;
  const sw=new THREE.Group();sw.position.set(-29,0,37.4);st.add(sw);
  for(const s of[-1,1]){box(sw,.12,2.6,.12,'#7cc8ff',s*1.8,0,-.6,{rx:s*0+.22});box(sw,.12,2.6,.12,'#7cc8ff',s*1.8,0,.6,{rx:-.22});}
  cyl(sw,.07,.07,3.8,'#7cc8ff',0,2.5,0,{rz:Math.PI/2,center:true,seg:8});col(L,-31,36.6,-27,38.2);
  L.swings=[];for(const s of[-.8,.8]){const p=new THREE.Group();p.position.set(-29+s,2.45,37.4);L.dyn.add(p);box(p,.03,1.8,.03,'#3d2c5e',-.25,-1.85,0,{ol:false});box(p,.03,1.8,.03,'#3d2c5e',.25,-1.85,0,{ol:false});box(p,.6,.06,.3,'#ff8a6b',0,-1.95,0,{ol:.015});L.swings.push(p);}
  // 🏆 the Pet Show area (pets and farm update, stage 5: objects-petshow-area, map-petshow-park): the book's stage, podium and judges' table on one sand show lawn
  // on the park's west side, all facing the fountain; the podium BESIDE the stage (never in front of it), the judges at the other front corner, a low gold rope with a gap
  {const c0=L.cols.length;L.show={};const add=(k,x,z,ry,t)=>{const o=packBuild(k,t).root;o.position.set(x,0,z);o.rotation.y=ry;o.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(o),r=v=>Math.round(v*100)/100;
      L.show[k]=[r(b.min.x),r(b.max.x),r(b.min.z),r(b.max.z),r(b.max.y)];st.add(o);return o;};   /* (L.show: where each piece stands, for the check) */
    const sand=new THREE.Mesh(new THREE.CircleGeometry(7.8,48),mat('#f2dcae'));sand.rotation.x=-Math.PI/2;sand.scale.set(.7,1,1);sand.position.set(-35.0,.026,22);st.add(snowMark(sand,SNOW_SAND));
    add('show.stage',-34.9,22,Math.PI/2,{'Pet Show':'🏆 Pet Show'});add('show.podium',-36.0,16.9,Math.PI/2);add('show.judges',PS.jt[0],PS.jt[1],PS.jt[2],{Judge:['Lady Fluffington','Sir Barkley','Granny Daisy'],'9':'⭐','10':'⭐','8':'⭐'});   /* (picture pass 3: the book's table paddles said 9, 10, 8 before any judge had scored; the scores are the cards the judges hold up) */
    const sg=signPlane('Every Saturday!',1.05,.26,'#ffffff','#ff4d8d',.12);sg.position.set(-37.262,1.62,22);sg.rotation.y=Math.PI/2;L.g.add(sg);PS.sign=sg;   /* under the stage's 🏆 Pet Show banner, between the paw signs (hidden during a show: the big words pop up just there) */
    const rp=[];for(let i=0;i<=8;i++){const a=-Math.PI*.3+i/8*Math.PI*.6;rp.push([-36.2+Math.cos(a)*5.2,22+Math.sin(a)*5.2]);}
    for(let i=0;i<rp.length;i++){const [x,z]=rp[i];if(Math.abs(z-22)<1.2)continue;cyl(st,.05,.06,.75,'#ffd45c',x,0,z,{seg:8,ol:.006});sph(st,.07,'#ffd45c',x,.78,z,{ws:8,hs:6,ol:.005});colC(L,x,z,.12);
      if(i<rp.length-1&&Math.abs(rp[i+1][1]-22)>=1.2){const [x2,z2]=rp[i+1];tube(st,[[x,.62,z],[(x+x2)/2,.56,(z+z2)/2],[x2,.62,z2]],.02,.02,'#ff7aa8',{seg:8,rad:5,ol:false});}}
    col(L,-37.5,19.6,-35.5,24.4);col(L,-36.65,14.9,-35.35,18.9);   /* the stage and the podium are solid (the show puts you up there itself) */
    {const [jx,jz,ja]=PS.jt;for(const k of[-1.2,-.4,.4,1.2])colC(L,jx+k*Math.cos(ja)-.25*Math.sin(ja),jz-k*Math.sin(ja)-.25*Math.cos(ja),.55);}   /* the judges' table and its chairs */
    inter(L,{x:-34.3,z:22,r:2.7,icon:'🏆',label:()=>psTargetLabel(),act:()=>openShow(),pri:()=>psOpen()&&!showDone()});for(let i=c0;i<L.cols.length;i++)L.cols[i].ps5=1;}
  buildBoard(L,st);   /* 📌 the ideas board and a big old oak, just inside the park's north gate */
  busStopCity(L,st);   /* 🚌 the Beach Bus stop, just east of the park's north gate */
  /* ===== paved paths to every shop and front door ===== */
  {const PAV='#f6e9df',EDGE='#e2cfc4',pave=(x1,z1,x2,z2)=>{const w=Math.abs(x2-x1),d=Math.abs(z2-z1),cx=(x1+x2)/2,cz=(z1+z2)/2;flat(st,w,d,PAV,cx,.026,cz);
      for(let i=1;i<Math.floor(w/1.5);i++)box(st,.04,.004,d,EDGE,Math.min(x1,x2)+i*1.5,.026,cz,{ol:false});for(let i=1;i<Math.floor(d/1.5);i++)box(st,w,.004,.04,EDGE,cx,.026,Math.min(z1,z2)+i*1.5,{ol:false});};
    pave(11.5,-11,36,-7);pave(12,7,35.5,11);
    pave(-35.5,-11.4,-26.5,-7);
    pave(-22.8,-26.7,-7,-25);pave(7,-26.7,23.8,-25);pave(7,25,24.8,26.7);
    pave(-39,-59,-11,-57);
    for(const x of[13,25,37]){pave(x-1.1,-58,x+1.1,-57);pave(x-1.1,57,x+1.1,58);}
    pave(57,-37.5,59.6,-24.5);pave(57,-18.5,59.6,-9.5);pave(57,12.5,60,27.5);pave(57,32,59.1,40);pave(57,5.4,59.9,11.8);
    pave(-60,-33,-57,-17);pave(-61,22,-57,28);pave(-60,-16.5,-57,-8.5);
  }
  /* ===== new districts around the ring road ===== */
  // north: school and houses
  building(st,{x:-25,z:-64.5,w:28,d:11,h:7.2,wall:'#ffe7a3',trim:'#f2c66b',face:1,door:{x:-25,glass:true},skip:(lx,fl)=>fl>0&&Math.abs(lx)<4.4});col(L,-39.1,-70.1,-10.9,-58.9);
  {const s1=signPlane('🏫 Cozy Town School',7,1.0,'#ff7aa8','#ffffff');s1.position.set(-25,5.6,-58.84);L.g.add(s1);box(st,7.3,1.3,.1,'#ffffff',-25,5.0,-58.97);
   {const bd=new THREE.Group(),bb=new THREE.Group();bd.position.set(-21.6,0,-57.5);bd.rotation.y=-.25;bb.position.copy(bd.position);bb.rotation.y=-.25;L.g.add(bd);L.g.add(bb);for(const sx of[-1.63,1.63])cyl(bd,.07,.08,3.78,'#8a5a3c',sx,0,0,{seg:8,ol:.012});box(bb,3.1,.84,.12,'#ffffff',0,2.88,0,{ol:.012});bake(bd,true);bake(bb,false);bb.userData.keep=1;
    const s2=signPlane('🏫 Cozy Town School',2.9,.64,'#ff7aa8','#ffffff');s2.position.set(0,3.3,.1);bb.add(s2);colC(L,-21.6-1.58,-57.5-.40,.16);colC(L,-21.6+1.58,-57.5+.40,.16);}   /* (24 Nov 2026, the owner: "gates" at the school door: the left post stood right under the door roof's front corner and the board's shadow lay over the door, so post, roof and shadow read as a gate. The sign moved 0.8 m east, its post now 0.7 m clear of the door roof; the board casts no shadow on the wall, the posts still do) */   /* 🏫 the school's name board on two tall posts, right of the door: the photographer's \"school sign\" (run 4, stage 3: the name over the door is too high for a photo from the pavement) */
   cyl(st,.06,.06,7,'#c8c8d8',-38,0,-57.6,{seg:6,ol:.012});box(st,1.4,.85,.04,'#ff7aa8',-37.28,6.0,-57.6,{ol:.012});colC(L,-38,-57.6,.15);}
  const HC=[['#ffd6e0','#ff7aa8'],['#c9f2e3','#5fa8ff'],['#fff1b8','#ff8a6b'],['#e6dbff','#9b7cf0'],['#d9e8ff','#ff9ec4'],['#ffe0c4','#5fd4b0']];
  [13,25,37].forEach((x,i)=>{const [w,r]=HC[i];building(st,{x,z:-61.5,w:8,d:7,h:3.6,wall:w,roof:r,face:1,gable:true,rh:2.4,door:{x,c:HOUSES[i].dc}});col(L,x-4.1,-65.1,x+4.1,-57.9);});
  // south: sports field and houses
  flat(st,30,19,'#79cf68',-25,.012,68.5,{snow:SNOW_GROUND});
  {const LN='#ffffff',ln=(w,d,x,z)=>box(st,w,.012,d,LN,x,.02,z,{ol:false});ln(28,.14,-25,59.6);ln(28,.14,-25,77.4);ln(.14,17.8,-39,68.5);ln(.14,17.8,-11,68.5);ln(.14,17.8,-25,68.5);
   const ring=new THREE.Mesh(new THREE.RingGeometry(2.6,2.75,40),mat(LN));ring.rotation.x=-Math.PI/2;ring.position.set(-25,.022,68.5);st.add(ring);
   ln(4,.14,-37,63.5);ln(4,.14,-37,73.5);ln(.14,10,-35,68.5);ln(4,.14,-13,63.5);ln(4,.14,-13,73.5);ln(.14,10,-15,68.5);
   for(const gx of[-39,-11]){const s=gx<-20?-1:1;for(const gz of[66.1,70.9]){box(st,.14,2.1,.14,LN,gx,0,gz,{ol:.02});colC(L,gx,gz,.2);box(st,.1,2.1,.1,'#e9e0f7',gx+s*1.2,0,gz,{ol:.015});colC(L,gx+s*1.2,gz,.15);}
     box(st,.14,.14,4.94,LN,gx,2.0,68.5,{ol:.02});box(st,1.2,.08,.08,'#e9e0f7',gx+s*.6,2.0,66.1,{ol:false});box(st,1.2,.08,.08,'#e9e0f7',gx+s*.6,2.0,70.9,{ol:false});
     const netM=(rx,ry)=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,0,32,32);x.fillStyle='#ffffff';x.fillRect(0,0,32,3);x.fillRect(0,0,3,32);
       const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide,depthWrite:false});};
     const net=new THREE.Mesh(new THREE.PlaneGeometry(4.8,2.0),netM(16,7));net.rotation.y=Math.PI/2;net.position.set(gx+s*1.2,1.0,68.5);net.userData.keep=1;L.g.add(net);
     // two side nets so the ball can't roll out the sides of the goal
     const sm=netM(4,7);for(const nz of[66.1,70.9]){const sn=new THREE.Mesh(new THREE.PlaneGeometry(1.2,2.0),sm);sn.position.set(gx+s*.6,1.0,nz);sn.userData.keep=1;L.g.add(sn);}
     col(L,Math.min(gx,gx+s*1.2)-.05,66.0,Math.max(gx,gx+s*1.2)+.05,66.2);col(L,Math.min(gx,gx+s*1.2)-.05,70.8,Math.max(gx,gx+s*1.2)+.05,71.0);col(L,gx+s*1.15,66,gx+s*1.25,71);}
   // scoreboard: left number = left team (Blue), right number = right team (Pink)
   for(const px of[-27.1,-22.9]){box(st,.22,3.9,.22,'#3d2c5e',px,0,57.7,{ol:.02});colC(L,px,57.7,.2);}
   box(st,4.6,2.1,.3,'#3d2c5e',-25,2.05,57.7,{ol:.03});box(st,4.8,.18,.42,'#ffd45c',-25,4.1,57.7,{ol:.02});
   {const c=document.createElement('canvas');c.width=512;c.height=224;const t=new THREE.CanvasTexture(c);t.anisotropy=4;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(4.3,1.88),new THREE.MeshBasicMaterial({map:t}));m.position.set(-25,3.1,57.87);m.userData.keep=1;L.g.add(m);
    L.score={c,t};drawScore();}
   inter(L,{x:-25,z:58.7,r:2.0,icon:'🔄',label:'Start a new match',act:newMatch,when:()=>!fbBoard()});
   for(const bx of[-35,-15]){bench(st,bx,58.6,Math.PI);col(L,bx-.9,58.3,bx+.9,58.95);}}
  BENCH_SKIP=1;for(const bx of FBB)bench(st,bx,FBZ,Math.PI);BENCH_SKIP=0;   /* 🧃 the football friends' team bench, across from the scoreboard (colliders: fbBuild) */
  L.ball={x:-25,z:68.5,vx:0,vz:0,g:null,cool:0};
  [13,25,37].forEach((x,i)=>{const [w,r]=HC[i+3];building(st,{x,z:61.5,w:8,d:7,h:3.6,wall:w,roof:r,face:-1,gable:true,rh:2.4,door:{x,c:HOUSES[i+3].dc}});col(L,x-4.1,57.9,x+4.1,65.1);});
  // east: toy store, bakery, library, ice cream (they face the ring road)
  bldAt(st,64,-31,-Math.PI/2,{w:12,d:9,h:4.6,wall:'#ffd6e0',shop:true,awning:'#7cc8ff',sign:'🧸 Toy Store',door:{x:0,glass:true},win:SWIN});col(L,59.1,-37.1,68.6,-24.9);
  bldAt(st,63,-14,-Math.PI/2,{w:8,d:7,h:4.4,wall:'#fff1b8',shop:true,awning:'#ffd45c',sign:'🥐 Bakery',door:{x:0,glass:true},win:SWIN});col(L,59.1,-18.1,66.6,-9.9);
  bldAt(st,65,20,-Math.PI/2,{w:14,d:10,h:6.6,wall:'#c7e6ff',door:{x:0,glass:true},win:SWIN});col(L,59.6,12.9,70.1,27.1);
  {const s1=signPlane('📚 Library',4,.8,'#5fa8ff','#ffffff');s1.position.set(59.9,3.4,20);s1.rotation.y=-Math.PI/2;L.g.add(s1);}
  bldAt(st,62,36,-Math.PI/2,{w:7,d:6,h:4.2,wall:'#e6dbff',shop:true,awning:'#ff9ec4',sign:'🍦 Ice Cream Shop',door:{x:0,glass:true},win:SWIN});col(L,58.6,32.4,65.1,39.6);
  {const p=bldAt(st,63,8.6,-Math.PI/2,{w:7,d:6,h:4.4,wall:'#ffe3cc',trim:'#f2b98f',shop:true,awning:'#ff6b6b',sign:'🍕 Pizzeria',door:{x:0,glass:true}});col(L,59.9,5.0,66.1,12.2);
   for(const sx of[-.55,.55])box(p,.12,1.1,.12,'#9a6a43',sx,4.85,1.3,{ol:.015});
   const pz=new THREE.Group();pz.position.set(0,6.55,1.36);pz.rotation.x=Math.PI/2;p.add(pz);
   cyl(pz,1.05,1.05,.14,'#e8a85c',0,0,0,{seg:28,center:true});cyl(pz,.88,.88,.04,'#ffd45c',0,.08,0,{seg:28,ol:false,center:true});
   for(let i=0;i<7;i++){const a=i/7*TAU+.4,r=i%2?.55:.32;cyl(pz,.13,.13,.03,'#d9483b',Math.cos(a)*r,.11,Math.sin(a)*r,{seg:12,ol:false,center:true});}
   cyl(pz,.13,.13,.03,'#d9483b',0,.11,0,{seg:12,ol:false,center:true});
   for(let i=0;i<5;i++){const a=i/5*TAU+1.1;box(pz,.09,.03,.09,'#5fbf74',Math.cos(a)*.7,.1,Math.sin(a)*.7,{ol:false,center:true});}}
  // west: fire station and apartments (they face the ring road)
  bldAt(st,-65,-25,Math.PI/2,{w:14,d:10,h:5.2,wall:'#ff6b6b',trim:'#d94b4b',door:{x:4.6,c:'#ffffff'},skip:(lx,fl)=>fl===0?(lx>-5.4&&lx<2.4):Math.abs(lx)<3.1});col(L,-70.1,-32.1,-59.6,-17.9);
  {const p=new THREE.Group();p.position.set(-59.9,0,-25);p.rotation.y=Math.PI/2;st.add(p);for(const gx of[-3.2,.2])box(p,2.8,3.1,.12,'#ffffff',gx,0,0,{ol:.02});for(const gx of[-3.2,.2])for(let k=1;k<5;k++)box(p,2.8,.05,.14,'#d8dcea',gx,k*.62,0,{ol:false});
   const s1=signPlane('🚒 Fire Station',4.6,.8,'#ffffff','#d94b4b');s1.position.set(0,4.2,.09);p.add(s1);}
  fireTruck(st,-58.4,-34,0);col(L,-59.5,-36.7,-57.3,-31.3);
  bldAt(st,-66,25,Math.PI/2,{w:20,d:10,h:9.6,wall:'#ffd0b5',boxes:true,door:{x:0,c:'#7cc8ff'}});col(L,-71.1,14.9,-60.6,35.1);
  bldAt(st,-63.5,-12.5,Math.PI/2,{w:8,d:7,h:4.4,wall:'#ffe3ef',shop:true,awning:'#b79cff',sign:'👗 Clothes Shop',door:{x:0,glass:true},win:SWIN});col(L,-67.1,-16.6,-59.6,-8.4);
  inter(L,{x:-59.2,z:-12.5,r:2.3,icon:'👗',label:'Go into the Clothes Shop',act:()=>enter('clothes')});
  bldAt(st,SALON.x,SALON.z,Math.PI/2,{w:8,d:7,h:4.4,wall:'#ffe6f5',shop:true,awning:'#ff9ec4',sign:'✂ Hair Salon',door:{x:0,glass:true},win:SWIN});col(L,-67.1,36.4,-59.6,44.6);   /* ✂️ the Hair Salon (job 15) */
  inter(L,{x:SALON.door[0],z:SALON.door[1],r:2.3,icon:'✂️',label:'Go into the Hair Salon',act:()=>enter('salon')});
  // south-east corner: a lake with a wooden pier you can walk out on (it points from the south-west shore to the middle)
  {const lx=69,lz=69,ux=Math.SQRT1_2,uz=Math.SQRT1_2,R0=8.1,S0=[lx-ux*R0,lz-uz*R0],at=(t,s)=>[S0[0]+ux*t+uz*s,S0[1]+uz*t-ux*s],RY=Math.PI/4,WD='#c98f5e',WD2='#9a6a43';
   disc(st,8.0,'#b9a98f',lx,.013,lz,{seg:48});disc(st,7.5,null,lx,.035,lz,{mat:WATER,seg:48});
   const r=seeded(8);for(let k=0;k<30;k++){const a=k/30*TAU+r()*.1,sz=r(),da=Math.abs(((a-Math.PI*1.25)%TAU+TAU*1.5)%TAU-Math.PI);if(da<.22)continue;sph(st,.25+sz*.15,pick(['#b8b4c4','#a7a3b5','#c8c4d6']),lx+Math.cos(a)*7.7,.05,lz+Math.sin(a)*7.7,{s:[1.2,.6,1],ws:8,hs:6,ol:.015});}
   {let [x,z]=at(2.25,0);box(st,1.5,.08,4.5,WD,x,.05,z,{ry:RY,ol:.015});[x,z]=at(5.8,0);box(st,2.6,.08,2.6,WD,x,.05,z,{ry:RY,ol:.015});
    for(let t=.3;t<7.05;t+=.3){const w=t<4.5?1.5:2.6;[x,z]=at(t,0);box(st,w,.012,.03,WD2,x,.13,z,{ry:RY,ol:false});}
    const post=(t,s,h)=>{const [x,z]=at(t,s);cyl(st,.07,.08,h||1.0,WD2,x,-.25,z,{seg:8,ol:.012});};
    for(const t of[.25,1.6,3.0,4.45])for(const s of[-.8,.8])post(t,s);for(const [t,s] of [[4.5,-1.35],[4.5,1.35],[5.8,-1.35],[5.8,1.35],[7.1,-1.35],[7.1,1.35],[7.1,0]])post(t,s);
    const rail=(t,s,len,cross)=>{const [x,z]=at(t,s);for(const y of[.4,.68])box(st,cross?len:.06,.06,cross?.06:len,WD,x,y,z,{ry:RY,ol:.01});};
    for(const s of[-.8,.8])rail(2.35,s,4.2);for(const s of[-1.35,1.35])rail(5.8,s,2.6);rail(7.1,0,2.76,true);for(const s of[-1.075,1.075])rail(4.5,s,.55,true);
    [x,z]=at(7.0,1.2);cyl(st,.045,.05,1.55,'#3d2c5e',x,.1,z,{seg:8,ol:.01});box(st,.24,.06,.24,'#3d2c5e',x,1.62,z,{ol:.01});sph(st,.11,null,x,1.55,z,{mat:GLOW,ol:false,ws:10,hs:8});
    [x,z]=at(7.19,0);const lr=new THREE.Mesh(new THREE.TorusGeometry(.22,.06,8,20),mat('#ff4d4d'));lr.position.set(x,.52,z);lr.rotation.y=RY;st.add(lr);for(let i=0;i<4;i++){const a=i/4*TAU+.4,[x2,z2]=at(7.2,Math.cos(a)*.22);box(st,.07,.07,.13,'#ffffff',x2,.49+Math.sin(a)*.22,z2,{ry:RY,ol:false});}
    [x,z]=at(-.5,1.15);cyl(st,.05,.05,1.3,WD2,x,0,z,{seg:8,ol:.01});const sg=signPlane('🦆 Duck Dock',1.25,.38,'#ffffff','#3d2c5e');sg.position.set(x-.0566,1.25,z-.0566);sg.rotation.y=Math.PI*1.25;L.g.add(sg);const sb=signPlane('🦆 Duck Dock',1.25,.38,'#ffffff','#3d2c5e');sb.position.set(x+.0566,1.25,z+.0566);sb.rotation.y=Math.PI*.25;L.g.add(sb);}   /* 8 cm in front of the post; (hunt r57 B02) the same board on the pier side, so the post is never bare */
   for(const [dx,dz] of [[-1.5,2],[2,-1],[1,3],[3,1.5]]){disc(st,.4,'#5fbf74',lx+dx,.045,lz+dz,{seg:12});sph(st,.08,'#ff9ec4',lx+dx+.1,.1,lz+dz,{ws:8,hs:6,ol:.01});}
   LAKEW.length=0;for(const [t0,t1,hw] of [[-1.2,4.5,.76],[4.5,7.1,1.3]]){const a=at(t0,0);LAKEW.push({ax:L.ox+a[0],az:L.oz+a[1],ux,uz,len:t1-t0,hw,h0:Math.max(0,-t0)});}
   L.cols.push({lk:1,cx:L.ox+lx,cz:L.oz+lz,cr:7.9,walk:LAKEW});
   bench(st,59.8,64.6,Math.atan2(9.2,4.4));colC(L,59.8,64.6,.7);   /* (run 4 finish: the bench faces the water; it faced along the shore) */inter(L,{x:61.4,z:61.4,r:2.4,icon:'🦆',label:'Feed the ducks',act:()=>feedDucks(1)});
   {const [x,z]=at(6.1,0);inter(L,{x,z,r:1.7,icon:'🦆',label:'Feed the ducks',act:()=>feedDucks(1)});}
   for(let k=0;k<3;k++){const d=new THREE.Group();L.dyn.add(d);const c=k===1?'#f7f2ec':'#ffe27a';sph(d,.17,c,0,.15,0,{s:[1,.75,1.35],ws:12,hs:8,ol:.02});sph(d,.1,c,0,.33,.17,{ws:10,hs:8,ol:.02});
     duckDress(d,c);L.ducks.push({g:d,a:k*2.1,r:2.5+k*1.6,sp:.18+k*.05,cx:lx,cz:lz});}}
  // things to do in the new districts
  inter(L,{x:-25,z:-58.2,r:2.2,icon:'🏫',label:'Go into Cozy Town School',act:()=>{qEvent('school');enter('school');}});
  for(const h of HOUSES){const a=h.ry;
    if(isApt(h.id))inter(L,{x:h.x+Math.sin(a)*.8,z:h.z+Math.cos(a)*.8,r:2,icon:'🏢',label:()=>dlCarrying()?'Go inside to deliver 🍕':dsGoing(h.id)?'Go inside to decorate 🎨':'Go inside',pri:()=>dlCarrying()||dsGoing(h.id),act:()=>enterApt(h.id)});
    else inter(L,{x:h.x+Math.sin(a)*.8,z:h.z+Math.cos(a)*.8,r:2,icon:()=>dsGoing(h.id)&&!dlCarrying()?'🎨':'🚪',label:()=>dlCarrying()?'Knock and deliver 🍕':dsGoing(h.id)?'Go in and decorate 🎨':'Knock on the door',pri:()=>dlCarrying()||dsGoing(h.id),act:()=>knock(h.id)});}
  inter(L,{x:58.7,z:-31,r:2.4,icon:'🧸',label:'Go into the Toy Store',act:()=>enter('toys')});
  inter(L,{x:58.7,z:-14,r:2.3,icon:'🥐',label:'Go into the Bakery',act:()=>enter('bakery')});
  inter(L,{x:59.2,z:20,r:2.3,icon:'📚',label:'Go into the Library',act:()=>enter('library')});
  inter(L,{x:58.4,z:36,r:2.3,icon:'🍦',label:'Go into the Ice Cream Shop',act:()=>enter('icecream')});
  inter(L,{x:59.2,z:8.6,r:2.3,icon:'🍕',label:'Go into the Pizzeria',act:()=>enter('pizza')});
  inter(L,{x:-59.2,z:-29.6,r:2.1,icon:'🚒',label:'Go into the Fire Station',act:()=>enter('fire')});
  inter(L,{x:-59.2,z:-23.5,r:2.2,icon:'🚒',label:'Say hi to the firefighters',act:()=>{SFX.talk();qEvent('fire');toast(pick(['The firefighters wave at you! 👋','“Remember, never play with matches!” 🔥','They let you ring the big shiny bell! 🔔 Finn would love this!']),3.2);}});
  for(const [a,b] of TRAIL){const A=WP[a],B=WP[b],len=Math.hypot(B[0]-A[0],B[1]-A[1]);flat(st,1.5,len+1.5,'#e6d2a8',(A[0]+B[0])/2,.012,(A[1]+B[1])/2,{ry:Math.atan2(B[0]-A[0],B[1]-A[1])});}
  const px=36.2,pz=-36.2;disc(st,2.25,'#b9a98f',px,.013,pz,{seg:32});disc(st,1.95,null,px,.035,pz,{mat:WATER,seg:32});
  {const r=seeded(4);for(let k=0;k<14;k++){const a=k/14*TAU+r()*.2,sr=.16+r()*.1,sx=px+Math.cos(a)*2.05,sz=pz+Math.sin(a)*2.05;
      sph(st,sr,pick(['#b8b4c4','#a7a3b5','#c8c4d6']),sx,sr*.5,sz,{s:[1.2,.6,1],ws:8,hs:6,ol:.015});   /* (resting on the ground, not half buried: a buried stone's outline showed loose slivers; run 4, stage 3) */}
    {const rd=new THREE.Group();st.add(rd);for(let k=0;k<9;k++){const a=1.9+k*.12+r()*.05,d=1.55+r()*.3;const h=.7+r()*.4;r();cyl(rd,.018,.018,h,'#5fae64',px+Math.cos(a)*d,0,pz+Math.sin(a)*d,{seg:5,ol:false});sph(rd,.04,'#9b6b4a',px+Math.cos(a)*d,h+.05,pz+Math.sin(a)*d,{s:[1,2.2,1],ws:6,hs:5,ol:false});}bake(rd,false);rd.userData.keep=1;}   /* (run 4 finish: the thin reeds cast no shadow: on the water theirs broke into blotches) */
    for(const [dx,dz] of [[-.8,.3],[.4,.9],[.7,-.6]]){disc(st,.26,'#5fbf74',px+dx,.045,pz+dz,{seg:12});sph(st,.06,'#ff9ec4',px+dx+.05,.08,pz+dz,{ws:8,hs:6,ol:.01});}}
  colC(L,px,pz,2.2);L.pondC=L.cols[L.cols.length-1];inter(L,{x:33.9,z:-38.3,r:2.3,icon:'🦆',label:'Feed the ducks',act:()=>feedDucks(0)});bench(st,32.6,-36.4,Math.PI/2+.4);colC(L,32.6,-36.4,.7);
  for(let k=0;k<2;k++){const d=new THREE.Group();L.dyn.add(d);sph(d,.17,k?'#f7f2ec':'#ffe27a',0,.15,0,{s:[1,.75,1.35],ws:12,hs:8,ol:.02});sph(d,.1,k?'#f7f2ec':'#ffe27a',0,.33,.17,{ws:10,hs:8,ol:.02});
    duckDress(d,k?'#f7f2ec':'#ffe27a');L.ducks.push({g:d,a:k*Math.PI,r:.9+k*.35,sp:.32+k*.1});}
  /* 🏖️ the gate to the beach, at the east end of the big road (just to look at now: the 🚌 Beach Bus takes you there) */
  {const GX=79.4;for(const s of[-1,1]){box(st,.3,3.9,.3,'#ffffff',GX,0,s*3.3,{ol:.03});sph(st,.28,'#ffd45c',GX,4.15,s*3.3,{ws:10,hs:8});colC(L,GX,s*3.3,.25);}
   box(st,.24,.95,7.0,'#2b8fc4',GX,3.0,0,{ol:.03});flat(st,4,7.2,'#f6dfa9',81.6,.045,0,{snow:SNOW_SAND});flat(st,14,4.6,'#f6dfa9',90.6,.045,0,{snow:SNOW_SAND});
   for(const [x,z,ry] of [[77.6,-8.6,-.4],[77.4,8.8,2.8]]){palm(st,x,z,1.05,.3,ry);colC(L,x,z,.3);}
   const sg=signPlane('🏖 To the beach',6.4,.8,'#2b8fc4','#ffffff');sg.position.set(GX-.14,3.475,0);sg.rotation.y=-Math.PI/2;L.g.add(sg);
   inter(L,{x:GX-1.5,z:0,r:1.6,rect:{x1:GX-3.4,z1:-2.6,x2:GX-.2,z2:2.6},icon:'🚌',label:'Find the beach bus',act:busGate});}
  /* 🌲 the gate to the Tree Park, in the woods behind the Toy Store (run 4, job 16): a wooden gate with a sign and a few trees; the park itself is its own place */
  {const GX=74,GZ=-38;for(const s of[-1,1]){box(st,.3,3.6,.3,'#8f6244',GX,0,GZ+s*1.9,{ol:.03});sph(st,.27,'#5fd4b0',GX,3.85,GZ+s*1.9,{ws:10,hs:8});colC(L,GX,GZ+s*1.9,.25);}
   box(st,.24,.7,4.3,'#8f6244',GX,3.0,GZ,{ol:.03});flat(st,4.4,3.2,'#d9b98a',GX-2.2,.045,GZ);flat(st,6,2.4,'#d9b98a',GX+3,.044,GZ);disc(st,1.2,'#d9b98a',GX+6,.043,GZ);   /* (the path goes on through the gate: run 4, stage 3; its far end is round: run 4 finish, it stopped in a straight edge) */
   const sg=signPlane('🌲 Tree Park',3.8,.56,'#8f6244','#ffffff');sg.position.set(GX-.14,3.35,GZ);sg.rotation.y=-Math.PI/2;L.g.add(sg);
   for(const [x,z,s] of [[76.6,-41.2,1.2],[77.0,-34.6,1.15],[70.6,-33.4,1.0],[80.6,-42.4,1.3]]){tree(st,x,z,s);colC(L,x,z,.3);}   /* (the big tree behind the gate stepped aside: it stood dead centre in the gateway) */
   /* (24 Nov 2026: no button here any more: the Tree Park is in town, you walk on through the gate; js/09-mainloop.js buildTreePark) */}
  // scatter nature along the edges of town, away from paths and buildings
  /* (stage 5: the nature scatter still sees the park as it was before the Pet Show area (its walls marked ps5 are skipped, the old ones stand in), so every bush and rock keeps its place) */
  {const r=seeded(77);let placed=0;const PS5_OLD=[{x1:-37.9,z1:28.4,x2:-36.5,z2:33.8},{x1:-38.05,z1:19.7,x2:-34.5,z2:24.3},{x1:-33.15,z1:20.3,x2:-31.7,z2:23.7},{x1:-35.45,z1:9.5,x2:-32.25,z2:14.65},{cx:-37.4,cz:16.2,cr:.28}];
    const free=(x,z,rad)=>{if(x>63&&x<82&&z>-41&&z<-35)return false;   /* (run 4, stage 3: the Tree Park's gate path stays clear) */if(Math.abs(x)<8.5||Math.abs(z)<8.5||Math.abs(x)>79.3||Math.abs(z)>79.3)return false;if(Math.abs(Math.abs(x)-50)<8.5||Math.abs(Math.abs(z)-50)<8.5)return false;if(x>-41&&x<-9&&z>58&&z<79)return false;if(x>-23.5&&x<-10&&z>-25&&z<-8)return false;for(const c of L.cols)if(!c.ps5&&pushOut(x,z,rad+.4,c))return false;for(const c of PS5_OLD)if(pushOut(x,z,rad+.4,c))return false;for(const [a,b] of WE)if(segDist(x,z,WP[a],WP[b])<rad+1.1)return false;return true;};
    for(let tries=0;tries<2600&&placed<190;tries++){const edge=r();let x,z,forest=false;if(edge<.15){x=-40+r()*80;z=33+r()*7;}else if(edge<.3){x=-40+r()*80;z=-40+r()*7;}else if(edge<.38){x=33+r()*7;z=-40+r()*80;}else if(edge<.46){x=-40+r()*7;z=-40+r()*80;}
        else{x=(r()<.5?-1:1)*(57+r()*23);z=-80+r()*160;if(r()<.5){const t=x;x=z;z=t;}forest=Math.abs(x)>57&&Math.abs(z)>57;}
      let kind=r();const q=vetSpot(x,z,1.5)?VDUMP:st;if(forest&&kind<.75)kind=.9;
      if(kind<.3){if(!free(x,z,.6))continue;const c=pick(['#5fbf74','#6cc97c','#4fae64']);sph(q,.5,c,x,.35,z,{ws:10,hs:8,snow:SNOW_CROWN});sph(q,.38,c,x+.4,.28,z+.15,{ws:10,hs:8,snow:SNOW_CROWN});sph(q,.34,c,x-.3,.25,z-.2,{ws:10,hs:8,snow:SNOW_CROWN});if(r()<.5)for(let k=0;k<4;k++)sph(q,.05,pick(['#ff7aa8','#ffffff','#ffd45c']),x+r()*.6-.3,.72,z+r()*.5-.25,{ws:6,hs:5,ol:.01});colC(L,x,z,.6);if(q!==st)L.cols[L.cols.length-1].vd=1;}
      else if(kind<.45){if(!free(x,z,.4))continue;sph(q,.35+r()*.2,pick(['#b8b4c4','#a7a3b5','#c8c4d6']),x,.1,z,{s:[1.3,.7,1],ws:9,hs:7});colC(L,x,z,.45);if(q!==st)L.cols[L.cols.length-1].vd=1;}
      else if(kind<.65){if(!free(x,z,.3))continue;const n=3+(r()*4|0);for(let k=0;k<n;k++){const fx=x+r()*1.2-.6,fz=z+r()*1.2-.6;cyl(q,.014,.014,.26,'#4fae5c',fx,0,fz,{seg:4,ol:false});sph(q,.07,pick(['#ff7aa8','#ffd45c','#ffffff','#b79cff','#ff8a6b']),fx,.3,fz,{ws:7,hs:5,ol:.01});}}
      else if(kind<.78){if(!free(x,z,.3))continue;for(let k=0;k<3;k++){const mx=x+r()*.6-.3,mz=z+r()*.6-.3,h=.12+r()*.12;cyl(q,.035,.045,h,'#fff4e0',mx,0,mz,{seg:6,ol:.01});sph(q,.1,'#ff5d6c',mx,h,mz,{s:[1,.6,1],ws:8,hs:6,ol:.012});}}
      else{if(!free(x,z,1.3))continue;tree(q,x,z,1+r()*.3);colC(L,x,z,.3);if(q!==st)L.cols[L.cols.length-1].vd=1;}
      placed++;}}
  /* (the little bridge over the duck pond went in run 4, item 3: the pond is solid water all round again) */
  buildLane(L,st);buildClosedSigns(L);buildGrandmas(L,st);   /* 👵 grandmas on benches by the town houses */
  buildForest(L,st);buildFarm(L);buildWild(L);   /* 🌲 the forest belt and the tree groups; 🦋 butterflies, birds and owls */
  {const g=new THREE.Group();g.position.set(14.2,0,-77.2);g.rotation.y=-Math.PI/2;st.add(g);vetClinic(g);   /* 🩺 the vet station (stage 4; Map x 14.2, z -77.2, door to the west) */
    for(let i=L.cols.length;i--;)if(L.cols[i].vd)L.cols.splice(i,1);   /* (the walls of the things not drawn there go too: they stood only so the rest are made in the same places) */
    col(L,9.6,-83.3,18.8,-71.1);col(L,8.4,-80.3,9.4,-79.3);col(L,8.4,-75.1,9.4,-74.1);inter(L,{x:8.6,z:-77.2,r:2.4,icon:'🩺',label:'Go into the Vet Station',act:()=>enter('vet')});}
  bake(st,true,32,null,6);
  L.g.add(glowMesh(glowGeo(LAMPXZ.flatMap(([x,z])=>[[x,3.21,z,.8,[.5,.38,.18]],[x,.1,z,4.4,4.4,[.3,.23,.11]]]))));
  buildFlies(L);   /* ✨ fireflies in the park at night */
  // doors and things to use
  inter(L,{x:18,z:-10.1,r:2.4,icon:'🛒',label:'Go into the Market',act:()=>enter('market')});
  inter(L,{x:18,z:10.1,r:2.4,icon:'🐾',label:'Go into the Pet Shop',act:()=>enter('pets')});
  inter(L,{x:32,z:-10.1,r:2.3,icon:'☕',label:'Go into the Café',act:()=>enter('cafe')});
  inter(L,{x:31.5,z:10.1,r:2.3,icon:'🌷',label:'Go into the Flower Shop',act:()=>enter('flowers')});
  for(const [dx,dz] of [[0,5.3],[0,-5.3],[5.3,0],[-5.3,0]])inter(L,{x:fx+dx,z:fz+dz,r:2.2,icon:'✨',label:'Make a wish (1 🪙)',act:wish});
  L.swings.forEach((s,i)=>inter(L,{x:s.position.x,z:36.1,r:1.5,icon:'🎠',label:'Go on the swing',act:()=>startSwing(i)}));
  inter(L,{x:-39.0,z:30.1,r:1.8,icon:'🛝',label:'Go down the slide',act:startSlide});
  for(const b of L.beds){const t=inter(L,{x:b.ix,z:b.iz,r:1.9,icon:'💧',label:()=>S&&S.water&&S.water[b.id]===S.day?'These flowers are happy today':'Water the flowers',act:()=>waterBed(b)});if(b.yard)yardInt(t,b);}
  return L;
}

/* ===== 🏖️ the beach: a new place behind the gate at the east end of the big road. The 🚌 Beach Bus takes you there ===== */
/* it sits far east of town: an old version shows a friend who is at the beach "in town" out here, too far away to see */
const BEACH_X=1000,BEACH={u:{value:0},foam:null,gulls:[],crabs:[],clouds:[],castle:null,stage:0,shells:[],day:-1};
const SHELL_SPOTS=[[-10,-17],[-1,-16.5],[6.5,-9],[9.5,-2],[7.5,4.5],[10,11],[1.5,14.5],[-6,18],[-19,4.5],[-15.5,-4],[-4,-4],[9,16.5],[-21,-19],[3.5,-20],[-9,9]];
function bch(){return S.beach||(S.beach={});}
/* a palm tree: a bendy trunk and a crown of leaves (lean = how much it bends) */
function palm(g,x,z,s=1,lean=.25,ry=0){const p=new THREE.Group();p.position.set(x,0,z);p.rotation.y=ry;g.add(p);let px=0,py=0;
  for(let i=0;i<5;i++){const h=.95*s,a=lean*(i+1)*.18;cyl(p,(.15-i*.016)*s,(.18-i*.016)*s,h,'#b98a5e',px+Math.sin(a)*h/2,py+Math.cos(a)*h/2,0,{rz:-a,center:true,seg:7,ol:.02});px+=Math.sin(a)*h;py+=Math.cos(a)*h;}
  for(let i=0;i<7;i++){const a=i/7*TAU;sph(p,.95*s,i%2?'#4fb86a':'#62c878',px+Math.cos(a)*.78*s,py-.12*s,Math.sin(a)*.78*s,{s:[1,.16,.36],ry:-a,rz:-.35,ws:8,hs:5,ol:.03,snow:SNOW_PALM});}
  for(let i=0;i<3;i++){const a=i/3*TAU+.5;sph(p,.13*s,'#8a5a36',px+Math.cos(a)*.2*s,py-.25*s,Math.sin(a)*.2*s,{ws:7,hs:5,ol:.012});}}
function parasol(g,x,z,c){cyl(g,.04,.04,2.3,'#ffffff',x,0,z,{seg:6,ol:.01});cone(g,1.35,.55,c,x,1.95,z,{seg:10,ol:.03,cap:.17});cone(g,.5,.24,'#ffffff',x,2.4,z,{seg:10,ol:.015,cap:.11});}
function towel(g,x,z,c){flat(g,1.0,1.9,c,x,.02,z);for(const s of[-1,1])flat(g,1.0,.2,'#ffffff',x,.024,z+s*.6);}
function buildBeach(){
  const L=makeLoc('beach','out',BEACH_X,0,[-34.3,-22,25,44]);const st=new THREE.Group();L.g.add(st);BENCH_L=L;
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),snowGroundMaterial(toon({color:'#f6dfa9',polygonOffset:true,polygonOffsetFactor:4,polygonOffsetUnits:8}),'sand'));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;gr.userData.keep=1;L.g.add(gr);
  /* the sea: one big flat mesh; a tiny shader adds slow ripples and sparkles */
  const seaM=toon({color:'#46c0ea',emissive:new THREE.Color('#1f86c9'),emissiveIntensity:.28});BEACH.seaM=seaM;
  seaM.onBeforeCompile=sh=>{sh.uniforms.uT=BEACH.u;
    sh.vertexShader='varying vec3 vW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader='uniform float uT;varying vec3 vW;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat bw=sin(vW.x*.5+uT*1.1+sin(vW.z*.21+uT*.35)*2.2)*.5+.5;float sp=smoothstep(.9,1.,sin(vW.x*1.9-uT*1.7+vW.z*.7)*sin(vW.z*1.4+uT*1.2+vW.x*.3));diffuseColor.rgb=diffuseColor.rgb*(.94+bw*.12)+sp*.3;');};
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),seaM);sea.rotation.x=-Math.PI/2;sea.position.set(711.6,.07,0);sea.userData.keep=1;L.g.add(sea);
  const foam=new THREE.Mesh(new THREE.PlaneGeometry(1.1,400),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5,depthWrite:false}));foam.rotation.x=-Math.PI/2;foam.position.set(11.4,.1,0);foam.userData.keep=1;L.g.add(foam);BEACH.foam=foam;
  flat(st,2.4,400,'#e9c88f',10.6,.006,0,{snow:SNOW_SAND});
  /* land behind the dunes, far hills, clouds */
  flat(st,163.6,1400,'#8fd47a',-119.2,.008,0,{snow:SNOW_SAND});for(const s of[-1,1])flat(st,2.6,697.7,'#8fd47a',-32.3,.008,s*351.15,{snow:SNOW_SAND});flat(st,3.2,90,'#efd6a0',-46,.012,0,{snow:SNOW_SAND});   /* (never under the bus road or the sandy step: they lie right on the sand, so they can't swap places) */
  for(const s of[-1,1])box(st,.9,1.0,19.4,'#5fbf74',-31.1,0,s*12.3,{ol:.03,cap:.14,capDrop:.095});
  const hl=new THREE.Group();L.g.add(hl);for(let i=0;i<9;i++)sph(hl,rand(30,46),pick(['#86d37c','#79c973','#93dc85']),-130-rand(0,40),-rand(6,12),-200+i*50,{ol:.9,ws:16,hs:9,s:[1,.5,1],snow:SNOW_HILL,top:4});   /* (top 4 of 9 rows: row 4 is still under the sand for every size and depth here; hunt lag 7 Dec) */
  for(const [x,z,s] of [[-40,-14,1.3],[-44,9,1.4],[-52,-30,1.5],[-49,26,1.3],[-60,-2,1.6]])palm(hl,x,z,s,.2,rand(0,TAU));bake(hl,false);
  for(let i=0;i<6;i++){const c=new THREE.Group();const n=3+(i%3);for(let k=0;k<n;k++)sph(c,rand(5,8),null,k*6.5-n*3.2,rand(-1.5,1.5),rand(-3,3),{mat:CLOUD,ol:false,ws:12,hs:8,s:[1,.68,1]});
    c.position.set(rand(50,300),rand(52,76),rand(-200,200));c.userData.sp=rand(.6,1.4);bake(c,false);L.g.add(c);BEACH.clouds.push(c);}
  /* the boardwalk from the gate, and the gate back to town */
  for(let i=0;i<5;i++)box(st,2.2,.06,2,'#e2bd8f',-28.9+i*2.2,.015,0,{ol:.012,snow:SNOW_DECK});for(let x=-29.6;x<-19;x+=.55)box(st,.03,.01,2,'#b98a5e',x,.075,0,{ol:false,snow:SNOW_DECK});   /* (in 5 short pieces, lifted off the sand: no flicker at night) */
  for(const s of[-1,1]){box(st,.3,3.4,.3,'#ffffff',-29.2,0,s*2.2,{ol:.03});sph(st,.26,'#ff7aa8',-29.2,3.62,s*2.2,{ws:10,hs:8});colC(L,-29.2,s*2.2,.25);}
  box(st,.22,.8,4.9,'#ff7aa8',-29.2,2.75,0,{ol:.03});
  {const sg=signPlane('🏘 To town',4.4,.66,'#ff7aa8','#ffffff');sg.position.set(-29.07,3.15,0);sg.rotation.y=Math.PI/2;L.g.add(sg);}
  for(const s of[-1,1]){cyl(st,.05,.06,2.05,'#5a5f8c',-20.6,0,s*1.5,{seg:6,ol:.012});sph(st,.15,null,-20.6,2.16,s*1.5,{mat:LAMP,ol:.015,ws:10,hs:8});colC(L,-20.6,s*1.5,.12);}   /* (globes above your eyes: never a big white blob right in your face) */
  inter(L,{x:-27.8,z:0,r:2.4,icon:'🚌',label:()=>busReady('beach')?'The bus is here!':'When does the bus come?',act:()=>busInfo('beach')});
  /* palm trees, umbrellas and towels */
  for(const [x,z,s,ry] of [[-26,-8,1.1,.4],[-24.5,9,1.2,2.6],[-27,17,1,1.5],[-25.5,-18,1.15,-.6],[-12,-20.5,1.05,1.2],[1,20.5,1.1,-1.9],[-17,20,.95,2],[-19,-13,1,3]]){palm(st,x,z,s,.28,ry);colC(L,x,z,.3);}
  for(const [x,z,c,tc] of [[-7,-11,'#ff7aa8','#7cc8ff'],[5.5,9,'#7cc8ff','#ffd45c'],[-17.5,-6,'#ffd45c','#ff7aa8']]){parasol(st,x,z,c);colC(L,x,z,.15);towel(st,x+1.3,z+.4,tc);}
  /* the kiosk: cold treats for coins */
  {const KX=-13,KZ=14;box(st,3.6,2.3,2.4,'#fff1b8',KX,0,KZ+.3);box(st,3.9,.18,2.9,'#ffffff',KX,2.3,KZ+.3,{ol:.02,cap:.18});
   for(let i=0;i<6;i++)box(st,.65,.08,1.0,i%2?'#ffffff':'#ff7aa8',KX-1.625+i*.65,2.0,KZ-1.25,{rx:-.35,ol:.012});
   snowCanopy(st,3.9,.08,1.0,KX,2.04,KZ-1.25,-.35,0,.13);
   box(st,3.7,1.05,.5,'#7cc8ff',KX,0,KZ-1.05);box(st,3.8,.08,.62,'#ffffff',KX,1.05,KZ-1.05,{ol:.015});
   sph(st,.17,'#8a5a36',KX-1.2,1.3,KZ-1.05,{ws:10,hs:8,ol:.015});cyl(st,.015,.015,.3,'#ff7aa8',KX-1.1,1.42,KZ-1.05,{rz:-.3,seg:5,ol:false});
   for(const [dx,c] of [[-.4,'#ff9ec4'],[-.15,'#ffd45c'],[.1,'#7fdcb5']]){box(st,.12,.26,.05,c,KX+dx,1.22,KZ-1.05,{ol:.01});box(st,.025,.12,.025,'#e6d2a8',KX+dx,1.1,KZ-1.05,{ol:false});}
   sph(st,.2,'#ff6b6b',KX+1.05,1.3,KZ-1.05,{s:[1,.82,1],ws:10,hs:8,ol:.015});
   box(st,2.75,.78,.08,'#ffffff',KX,2.46,KZ-1.12,{ol:.02});{const sg=signPlane('🍧 Kiosk',2.6,.66,'#ff7aa8','#ffffff');sg.position.set(KX,2.85,KZ-1.17);sg.rotation.y=Math.PI;L.g.add(sg);}
   cyl(st,.05,.06,2.4,'#5a5f8c',KX+2.15,0,KZ-1.2,{seg:6,ol:.012});sph(st,.16,null,KX+2.15,2.5,KZ-1.2,{mat:LAMP,ol:.015,ws:10,hs:8});
   col(L,KX-1.95,KZ-1.35,KX+1.95,KZ+1.6);colC(L,KX+2.15,KZ-1.2,.12);
   inter(L,{x:KX,z:KZ-2.4,r:2.4,icon:'🍧',label:'Buy a cold treat',act:()=>openShop('beach')});}
  /* the wooden pier out into the sea */
  {const PZ=-14,WD='#c98f5e',WD2='#9a6a43';box(st,16.6,.1,2.4,WD,16.7,.04,PZ,{ol:.015,snow:SNOW_DECK});for(let x=9;x<25;x+=.42)box(st,.03,.012,2.4,WD2,x,.14,PZ,{ol:false,snow:SNOW_DECK});
   for(let x=11.8;x<=24.6;x+=3.2)for(const s of[-1,1])cyl(st,.09,.1,1.2,WD2,x,-.5,PZ+s*1.1,{seg:8,ol:.012});
   for(const s of[-1,1]){for(const y of[.45,.78])box(st,13.3,.06,.06,WD,18.25,y,PZ+s*1.15,{ol:.01});for(let x=11.6;x<25;x+=1.65)box(st,.07,.85,.07,WD,x,0,PZ+s*1.15,{ol:.01});}
   for(const y of[.45,.78])box(st,.06,.06,2.36,WD,24.9,y,PZ,{ol:.01});
   const lr=new THREE.Mesh(new THREE.TorusGeometry(.24,.065,8,20),mat('#ff4d4d'));lr.position.set(24.98,.6,PZ+.6);lr.rotation.y=Math.PI/2;st.add(lr);
   cyl(st,.05,.06,1.5,'#5a5f8c',24.6,0,PZ-.9,{seg:6,ol:.012});sph(st,.15,null,24.6,1.6,PZ-.9,{mat:LAMP,ol:.015,ws:10,hs:8});
   col(L,11.6,-22,25,PZ-1.25);col(L,11.6,PZ+1.25,25,22);
   inter(L,{x:24.2,z:PZ,r:2.2,icon:'🐬',label:'Look out to sea',act:()=>{SFX.pop();toast(pick(['🌊 Swish… swoosh… the waves are so calm.','🦀 A crab waves its claw at you from the rocks!','🐦 The seagulls glide over the waves.','☁️ Fluffy clouds drift over the sea.']),3.2);}});}   /* (hunt r26 B02) only things you can really see from the pier (the dolphin, sailboat and fish were never drawn) */
  /* rocks at both ends */
  for(const [x,z,s] of [[7.5,-19.5,1],[9.5,-20.6,.8],[10.8,-18.4,.6],[8.6,18.6,.9],[10.4,19.8,.7],[6.4,20.4,.5]]){sph(st,.7*s,pick(['#b8b4c4','#a7a3b5','#c8c4d6']),x,.15*s,z,{s:[1.3,.75,1.1],ws:10,hs:7,ol:.03});colC(L,x,z,.85*s);}
  /* a bench facing the sea */
  bench(st,3,-7,Math.PI/2);colC(L,3,-7,.75);   /* (2 seats, like every bench) */
  busStopBeach(L,st);   /* 🚌 the bus stop by the gate and a ⛺ camp spot */
  buildCourt(L,st);
  bake(st,true,32,null,4);
  /* the sand castle: every tap adds a part */
  {const C=new THREE.Group();C.position.set(-2,0,3);L.g.add(C);const SD='#e9c88f',SD2='#dcb878',parts=[];for(let i=0;i<6;i++){const p=new THREE.Group();C.add(p);parts.push(p);}
   disc(parts[0],1.7,'#efd29c',0,.01,0,{seg:24});cyl(parts[0],.2,.15,.3,'#ff6b6b',1.75,0,.9,{seg:10,ol:.015});box(parts[0],.06,.36,.04,'#7cc8ff',1.95,0,.45,{rz:.4,ol:.01});box(parts[0],.16,.16,.03,'#7cc8ff',2.03,0,.45,{ol:.01});
   cyl(parts[1],1.1,1.3,.35,SD,0,0,0,{seg:20,ol:.025});
   for(const [x,z] of [[-.72,-.72],[.72,-.72],[-.72,.72],[.72,.72]]){cyl(parts[2],.26,.3,.6,SD2,x,.35,z,{seg:10,ol:.02});for(let k=0;k<4;k++){const a=k/4*TAU;box(parts[2],.1,.1,.1,SD2,x+Math.cos(a)*.18,.95,z+Math.sin(a)*.18,{ol:.01});}}
   cyl(parts[3],.42,.48,.95,SD,0,.35,0,{seg:14,ol:.02});cone(parts[3],.5,.45,SD2,0,1.3,0,{seg:14,ol:.02});
   for(const [x,z,w,d] of [[0,-.72,1.1,.14],[0,.72,1.1,.14],[-.72,0,.14,1.1],[.72,0,.14,1.1]])box(parts[4],w,.32,d,SD2,x,.35,z,{ol:.015});
   {const m=new THREE.Mesh(new THREE.RingGeometry(1.32,1.55,28),WATER);m.rotation.x=-Math.PI/2;m.position.y=.03;parts[4].add(m);m.userData.keep=1;}
   cyl(parts[5],.02,.02,.7,'#9a6a43',0,1.7,0,{seg:5,ol:false});box(parts[5],.36,.22,.02,'#ff4d6d',.19,2.15,0,{ol:.01});
   for(const [x,z,c] of [[0,-.8,'#ffc2d6'],[-.8,0,'#fff4ea'],[.8,0,'#e6dbff']])sph(parts[5],.07,c,x,.7,z,{s:[1,.5,1],ws:8,hs:5,ol:.01});
   for(const p of parts)bake(p,true);colC(L,-2,3,1.15);BEACH.castle={C,parts,x:L.ox-2,z:L.oz+3,col:L.cols[L.cols.length-1]};castleShow();
   inter(L,{x:-2,z:3,r:2.7,icon:()=>BEACH.stage>=5?'🌊':'🏰',label:()=>BEACH.stage>=5?'Start a new sand castle':BEACH.stage?'Build the sand castle':'Build a sand castle',act:castleTap});}
  /* shells: a few new ones every day */
  for(let i=0;i<5;i++){const g=new THREE.Group();L.g.add(g);const c=['#ffc2d6','#fff4ea','#ffd9b8','#e6dbff','#ffe27a'][i];
    sph(g,.2,c,0,.04,0,{s:[1,.38,.85],ws:10,hs:6,ol:.014});for(let k=-1;k<=1;k++)box(g,.02,.03,.3,shade(c,-.12),k*.09,.08,.02,{ry:k*.3,ol:false});cone(g,.07,.1,shade(c,-.08),0,0,-.17,{rx:-Math.PI/2,center:true,seg:6,ol:.01});
    bake(g,true);const t=inter(L,{x:0,z:0,r:1.4,icon:'🐚',label:'Pick up the shell',act:()=>pickShell(i),when:()=>g.visible});BEACH.shells.push({g,t});}
  /* little friends: crabs on the wet sand, seagulls over the sea */
  for(let i=0;i<2;i++){const c=new THREE.Group();L.g.add(c);sph(c,.17,'#ff7a5c',0,.12,0,{s:[1.35,.6,1],ws:10,hs:6,ol:.014});
    for(const s of[-1,1]){sph(c,.07,'#ff7a5c',s*.27,.14,.12,{ws:8,hs:5,ol:.01});cyl(c,.012,.012,.12,'#ff7a5c',s*.06,.14,.1,{seg:4,ol:false});sph(c,.03,'#ffffff',s*.06,.27,.1,{ws:6,hs:4,ol:.008});}
    bake(c,true);BEACH.crabs.push({c,ph:i*2.4,z0:i?10:-1,x0:i?9.2:9.8});}
  for(let i=0;i<3;i++){const g=new THREE.Group();L.g.add(g);const w=[];for(const s of[-1,1]){const p=new THREE.Group();g.add(p);box(p,.55,.03,.18,'#ffffff',s*.28,0,0,{ol:.01,center:true});box(p,.12,.035,.19,'#3d2c5e',s*.5,0,0,{ol:false,center:true});w.push(p);}
    sph(g,.09,'#ffffff',0,0,0,{s:[1,1,2.2],ws:8,hs:6,ol:.01});BEACH.gulls.push({g,w,a:i*2.1,r:9+i*4,cx:30+i*6,cz:-4+i*5,y:7+i*1.4,sp:.22+i*.05});}
  buildBus();
  return L;}
function castleShow(){const C=BEACH.castle;if(C){C.parts.forEach((p,i)=>p.visible=i<=BEACH.stage);C.col.cr=BEACH.stage>0?1.15:-1;}}   /* (hunt r19 C03, r22 recheck) the flat sand patch alone doesn't block walking (a radius below 0 never pushes anyone) */
/* The latest beach event wins, including a reset to bare sand. */
function castleWire(v){if(!Array.isArray(v)||v.length!==3||!Number.isInteger(v[0])||v[0]<0||v[0]>5||!Number.isSafeInteger(v[1])||v[1]>gameMs()+2000||typeof v[2]!=='string'||v[2].length>128)return;
  const old=BEACH.castleAt;if(old&&(v[1]<old[1]||v[1]===old[1]&&(v[2]<old[2]||v[2]===old[2]&&v[0]<=old[0])))return;
  BEACH.castleAt=v;BEACH.stage=v[0];castleShow();}
function castleSet(n){castleWire([n,Math.max(Math.round(gameMs()),(BEACH.castleAt?.[1]||0)+1),MP.me||'']);bch().castle=BEACH.castleAt;change();saveLocal();}
function castleTap(){const C=BEACH.castle;if(!C)return;if(!cool('castle',.3)){SFX.tap();return;}
  if(BEACH.stage>=5){castleSet(0);SFX.pop();toast('🌊 Swoosh! A little wave made the sand smooth again. Build a new sand castle!',3);return;}
  castleSet(BEACH.stage+1);SFX.pop();addXP('sport',2);floatText(BEACH.stage>=5?'🏰':'+⭐',C.x,1.9,C.z,{h:.5});
  if(BEACH.stage>=5){SFX.yay();toast('🏰 Your sand castle is finished! It looks amazing! 🚩',3.4);}
  else toast(['','🏖️ Pat pat! A big pile of sand.','🏖️ Four little towers!','🏖️ A tall tower in the middle!','🏖️ Walls and a tiny moat!'][BEACH.stage]+' Tap again!',2.4);}
function shellsRefresh(){const b=bch(),L=LOC.beach;if(b.d!==S.day){b.d=S.day;b.got=[];}if(!Array.isArray(b.got))b.got=[];BEACH.day=S.day;
  const r=seeded(S.day*13+5),idx=SHELL_SPOTS.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
  BEACH.shells.forEach((s,i)=>{const [x,z]=SHELL_SPOTS[idx[i]];s.g.position.set(x,0,z);s.g.rotation.y=r()*TAU;s.t.x=L.ox+x;s.t.z=L.oz+z;s.g.visible=!b.got.includes(i);});}
function pickShell(i){const b=bch(),s=BEACH.shells[i];if(!s||!s.g.visible)return;b.got.push(i);b.n=(b.n||0)+1;s.g.visible=false;S.coins+=1;SFX.coin();
  for(const r of HOME_ITEMS.values())if(r.it.sh)shelfShow(r.g,b.n);   /* 🐚 your shell shelf at home shows it */
  if(b.n===3&&![...S.home.items,...S.home.store].some(it=>it.sh))setTimeout(()=>{if(CUR&&CUR.id==='beach')toast('🐚 Tip: a Shell shelf shows your shells at home! Find it in your home magazine 📖 under Storage.',4,1);},3900);
  floatText('🐚',s.t.x,1.1,s.t.z,{h:.5});const left=BEACH.shells.length-b.got.length;
  toast(left?'🐚 A pretty shell! You have '+b.n+' in your collection. +1 🪙':'🐚 You found all of today\'s shells! You have '+b.n+'. More come tomorrow! +1 🪙',3.6);change();}
function beachIn(){bch().seen=1;toast('🏖️ Welcome to the beach! 🌊 Tennis 🎾 is past the kiosk!',3,1);}
function updBeach(dt){updBus(dt);if(!S||!PLAYING||!LOC.beach)return;
  if(CUR.id!=='beach'){if(TF.offer||TF.join||TF.match||TF.replay)tfLeave();if(TN.on)tnStop('gone');return;}const b=bch();if(BEACH.day!==S.day||b.d!==S.day)shellsRefresh();if(!b.seen)b.seen=1;
  const t=BEACH.u.value+=dt;BEACH.seaM.emissiveIntensity=.28*(1-.8*nightF(S.time));const edge=10.65+Math.sin(t*.7)*.45;BEACH.foam.position.x=(edge+11.75)/2;BEACH.foam.scale.x=(11.75-edge)/1.1;BEACH.foam.material.opacity=.38+Math.sin(t*.7+1)*.14;
  for(let i=0;i<BEACH.shells.length;i++){const k=1+Math.sin(t*3+i*1.3)*.07;BEACH.shells[i].g.scale.set(k,k,k);}
  for(const c of BEACH.crabs){c.ph+=dt;const z=c.z0+Math.sin(c.ph*.35)*6;c.c.position.set(c.x0+Math.sin(c.ph*.9)*.3,Math.abs(Math.sin(c.ph*9))*.03,z);c.c.rotation.y=-Math.PI/2;}
  for(const g of BEACH.gulls){g.a+=g.sp*dt;g.g.position.set(g.cx+Math.cos(g.a)*g.r,g.y+Math.sin(t*.8+g.r)*.4,g.cz+Math.sin(g.a)*g.r);g.g.rotation.y=-g.a;const f=Math.sin(t*5+g.r)*.35;g.w[0].rotation.z=-f;g.w[1].rotation.z=f;}
  for(const c of BEACH.clouds){c.position.x+=c.userData.sp*dt;if(c.position.x>320)c.position.x=40;c.scale.setScalar(clamp(Math.min(320-c.position.x,c.position.x-40)/40,.01,1));}   /* ☁️ like the town's clouds: shrink away before the wrap */
  updTennis(dt);}

/* ===================== 🚌 the Beach Bus: the way to the beach and back (there is no level lock any more) ===================== */
/* The timetable comes from the week number, so it is the same for everyone on the shared clock: 3 bus days a week (one of Mon–Tue,
   one of Wed–Fri, one of Sat–Sun, so never more than 4 days without a bus), coming to the park between 8:00 and 11:50. The bus waits
   1.5 game hours (about 1 real minute) at each stop: park -> beach -> back to the park (the morning trip home, for campers too).
   On bus days the bus home waits at the beach from 19:30 and leaves at 21:00. A brand-new player's first day has a free
   Welcome Bus at both stops from 8:00 to 12:00 that goes as soon as you hop on. You sit inside the waiting bus (Driver Dot says
   hello); when it leaves, a little ride picture plays and you get off at the other stop. Missed it? Camp at the beach.
   Every morning a bus home waits at the beach 8:00-9:30 (on bus days that is the bus's own morning trip home; same fare, free with under 20 coins) */
const BUS_FARE=20,BUS_W=1.5,BUS_D=.25,BUS_EV=19.5,BUS_MA=8,BV=8,BA=2.5,BB=2,BUS_WK={},BUS_DAY={};
const BUSP={park:{loc:'city',x:-16.5,z:2.1,ry:0,get pre(){return Math.max(110,-28-laneEnd());},post:225},   /* in town it comes from the far end of 🏡 Friends Lane */
  beach:{loc:'beach',x:BEACH_X-35.5,z:2.25,ry:Math.PI/2,pre:110,post:95}};
const BSEAT=[[.95,.68],[-.15,.68],[-1.25,.68],[.95,-.68],[-.15,-.68],[-1.25,-.68]],CAMP={x:-25.4,z:6,fx:-21.6,fz:5.4};
const BUS={g:null,door:null,dot:null,tag:null,tagT:'',sign:[],ins:null,boards:[],tk:[],loc:null,s:null,pos:null,ui:0,v:0,dk:0,hk:0,bt:0,stop:false,
  ride:null,hold:0,arr:null,told:{},nt:0,tipT:0,tip:'',tent:0,ck:0,camp:null,fl:null,sf:null,sk:-1,sfP:null,orm:null},BUSX={yaw:Math.PI/2};
const BUS_OFF={icon:'🚪',label:'Get off the bus',act:()=>standUp()};
{const st=document.createElement('style');st.textContent='#busTip{display:inline-flex;align-items:center;min-height:36px;padding:3px 13px 3px 10px;background:var(--paper);color:var(--ink);border:3px solid var(--line);border-radius:999px;box-shadow:0 4px 0 var(--soft);font-weight:800;font-size:17px;line-height:1.15;pointer-events:none;max-width:100%}'
  +'#busTip.hot{background:#ffe08a;color:#3d2c5e;border-color:#3d2c5e;animation:btPulse 1s ease-in-out infinite}@keyframes btPulse{50%{transform:scale(1.05)}}'
  +'body.bus #joy,body.bus #moveBtns{visibility:hidden}@media (max-width:600px){#busTip{font-size:15px}}'
  +'#busRide{position:fixed;inset:0;z-index:41;pointer-events:none;opacity:0;transition:opacity .28s;overflow:hidden;background:linear-gradient(#7cc8ff,#c4ecff 58%,#9fe486 58%,#9fe486 66%,#b9bcd6 66%,#b9bcd6 82%,#9fe486 82%)}'
  +'#busRide.night{background:linear-gradient(#1d2356,#463c7d 58%,#4f8a5a 58%,#4f8a5a 66%,#6d6f8f 66%,#6d6f8f 82%,#4f8a5a 82%)}#busRide.on{opacity:1}'
  +'#busRide.snow{background:linear-gradient(#a6bacf,#e2eaf5 58%,#f6fbff 58%,#f6fbff 66%,#b9bcd6 66%,#b9bcd6 82%,#f6fbff 82%)}#busRide.night.snow{background:linear-gradient(#333b64,#626886 58%,#a4b2cb 58%,#a4b2cb 66%,#6d6f8f 66%,#6d6f8f 82%,#a4b2cb 82%)}'
  +'#busRide .brr{position:absolute;left:0;right:0;top:73.6%;border-top:4px dashed rgba(255,255,255,.85)}'
  +'#busRide .brb{position:absolute;top:calc(74% - .92em);left:0;font-size:clamp(64px,15vmin,140px);line-height:1;white-space:nowrap;animation:brGo 1.75s cubic-bezier(.35,.1,.4,1) both}#busRide .brb span{font-size:.5em}'
  +'@keyframes brGo{from{transform:translateX(100vw)}to{transform:translateX(-35vw)}}'
  +'#busRide .brs{position:absolute;right:9%;top:7%;font-size:clamp(46px,11vmin,100px)}#busRide .brc{position:absolute;left:10%;top:9%;font-size:clamp(46px,11vmin,100px);opacity:.9;animation:brCl 1.75s linear both}@keyframes brCl{to{transform:translateX(12vw)}}'
  +'#busRide .brd{position:absolute;left:3%;top:calc(58% - .95em);font-size:clamp(40px,9vmin,84px);line-height:1;white-space:nowrap}'
  +'#busRide .brt{position:absolute;left:50%;top:22%;transform:translateX(-50%);background:var(--paper);color:var(--ink);border:3px solid var(--line);border-radius:22px;box-shadow:0 5px 0 var(--soft);padding:10px 20px;font-weight:800;font-size:clamp(20px,4.4vmin,30px);white-space:nowrap}';
 document.head.appendChild(st);}
/* ---- the timetable (the same for everyone: worked out from the day number) ---- */
function busWeek(w){let o=BUS_WK[w];if(o)return o;const r=seeded(w*7919+211);o={};
  for(const g of[[0,1],[2,3,4],[5,6]]){const i=g[Math.floor(r()*g.length)];o[i]=8+Math.floor(r()*24)/6;}
  return BUS_WK[w]=o;}
function busArr(d){return busWeek(Math.floor((d-1)/7))[wdIdx(d)];}   /* when the bus comes to the park that day (undefined = no bus) */
/* the stops of one day: p = park or beach, a = arrives, l = leaves, go = where it takes you (null: it drops people off and goes to sleep) */
/* 🎉 the Welcome Bus (free, both ways) comes on a new player's first day on the one clock: from the next 10 minutes after Rosie's welcome, for 4 game hours
   (from 8:00 if it is early; the next morning 8:00-12:00 if it is 17:00 or later). Saved as wb:[day, comes, leaves] (run 4, job 1) */
const busWB=d=>!!(S&&S.wb&&S.wb[0]===d);
function busWelcome(){const h=S.time,a=h<8?8:Math.ceil(h*6)/6;S.wb=h>=17?[S.day+1,8,12]:[S.day,a,Math.min(20.5,a+4)];for(const k in BUS_DAY)delete BUS_DAY[k];}
function busSess(d){let o=BUS_DAY[d];if(o)return o;o=[];const a=busArr(d),W=BUS_W,wb=busWB(d);
  if(wb)o.push({p:'park',a:S.wb[1],l:S.wb[2],go:'beach',wb:1},{p:'beach',a:S.wb[1],l:S.wb[2],go:'town',wb:1});
  else if(a!==undefined)o.push({p:'park',a,l:a+W,go:'beach'},{p:'beach',a:a+W,l:a+2*W,go:'town'},{p:'park',a:a+2*W,l:a+2*W+BUS_D,go:null});
  else o.push({p:'beach',a:BUS_MA,l:BUS_MA+BUS_W,go:'town',mb:1},{p:'park',a:BUS_MA+BUS_W,l:BUS_MA+BUS_W+BUS_D,go:null});   /* 🌅 the morning bus home (pets and farm update): every day with no other trip, it waits at the beach 8:00-9:30 and goes to town */
  if(wb||a!==undefined)o.push({p:'beach',a:BUS_EV,l:21,go:'town'},{p:'park',a:21,l:21+BUS_D,go:null});
  return BUS_DAY[d]=o;}
const busHM=h=>{const m=Math.round(h*60),H=Math.floor(m/60)%24,M=m%60;return H+':'+(M<10?'0':'')+M;};
function busNext(p,go,D,T){const d0=D||S.day,t0=D?T:S.time;for(let d=d0;d<d0+15;d++)for(const s of busSess(d))if(s.p===p&&s.go===go&&(d>d0||s.l>t0))return{d,s};return null;}   /* the next trip from stop p (from now, or from day D at hour T) */
function busWhen(n,leave){if(!n)return'soon';const dd=n.d-S.day;return(dd===0?'today':dd===1?'tomorrow':'on '+wdName(n.d))+' at '+busHM(leave?n.s.l:n.s.a);}
const busSecs=s=>Math.max(0,(s.l-S.time)*hourLen(S.time)),busMMSS=s=>{const v=Math.ceil(busSecs(s));return Math.floor(v/60)+':'+String(v%60).padStart(2,'0');};
/* ---- where the bus is: one road per stop, u = metres past the stop (it slows down to stop, waits, then speeds off) ---- */
function busU(s,t){const T=BUSP[s.p];
  if(t<s.a){const k=(s.a-t)*hourLen(t),Ta=BV/BA,u=k<=Ta?BA*k*k/2:BA*Ta*Ta/2+BV*(k-Ta);return u>T.pre?null:-u;}
  if(t<s.l)return 0;const k=(t-s.l)*hourLen(t),Tb=BV/BB,u=k<=Tb?BB*k*k/2:BB*Tb*Tb/2+BV*(k-Tb);return u>T.post?null:u;}
function busCur(p){if(!S)return null;for(const s of busSess(S.day))if(s.p===p){const u=busU(s,S.time);if(u!==null)return{s,u};}return null;}
/* in town it drives east along the big road (it moves to the middle of the road to fit through the beach gate); at the beach along the road behind the dunes */
function busXZ(p,u){const T=BUSP[p];if(p==='beach')return[T.x,T.z-u,T.ry];
  const x=T.x+u,zf=q=>{const k=clamp((q-58)/14,0,1);return T.z*(1-k*k*(3-2*k));};return[x,zf(x),Math.atan2(zf(x-.5)-zf(x+.5),1)];}
function busW(lx,lz,b){const c=Math.cos(b[2]),s=Math.sin(b[2]);return[b[0]+lx*c+lz*s,b[1]-lx*s+lz*c];}   /* a spot on the bus (front = +x, door side = +z) in the world */
const busThere=p=>!!BUS.g&&BUS.g.visible&&BUS.loc===BUSP[p].loc;
function busReady(p){const c=busCur(p);return!!c&&c.u===0&&!!c.s.go&&busThere(p)&&Math.abs(BUS.ui)<.05&&!BUS.ride;}   /* standing at this stop, doors open */
function busLabel(p){const c=busCur(p),s=c&&c.s;if(!s)return'Get on the bus';if(s.wb)return'Free Welcome Bus: hop on!';if(s.dd)return'Free bus home: hop on! 💛';
  const fr=busR1()?'':' (free 🎟️)';   /* 🎟️ your very first ride is free */
  return s.go==='town'?(fr||S.coins<BUS_FARE?'Get on the bus home'+(fr||' (free)'):`Get on the bus home (${BUS_FARE} 🪙)`):fr?'Get on the bus'+fr:`Get on the bus (${BUS_FARE} 🪙)`;}
/* ---- the bus: a retro surf minibus (the owner's picture) in the game's cartoon style: a short, chunky "loaf" van with a round nose and a
   windscreen that leans back, cream-white on top, warm orange below, big windows you can look out of when you sit inside, round headlights,
   white wheels, flowers on the nose and two surfboards on a roof rack, tipped out to the sides so you see them from the street. One baked
   body; the yellow-green surfboard is its own little piece: at the beach it hops over the roof and leans on the bus ---- */
function holePanel(g,w,h,d,c,holes,x,y,z,ry,sl=0,nt){   /* a flat panel with holes; its ink hull has smaller holes, so every window gets an ink ring
   (sl: its +x end leans back by sl at the top; nt: [x1,x2,top] a doorway cut up from its bottom edge) */
  const geo=e=>{const s=new THREE.Shape();s.moveTo(-w/2-e,-e);if(nt){s.lineTo(nt[0]+e,-e);s.lineTo(nt[0]+e,nt[2]-e);s.lineTo(nt[1]-e,nt[2]-e);s.lineTo(nt[1]-e,-e);}s.lineTo(w/2+e,-e);s.lineTo(w/2-sl+e,h+e);s.lineTo(-w/2-e,h+e);s.closePath();
    for(const q of holes){const p=new THREE.Path();if(q.r)p.absarc(q.x,q.y,q.r-e,0,TAU,false);
      else{const x1=q.x1+e,y1=q.y1+e,x2=q.x2-e,y2=q.y2-e,k=q.k-e,kb=q.kb?q.kb-e:0;p.moveTo(x1+kb,y1);p.lineTo(x2-kb,y1);if(kb)p.absarc(x2-kb,y1+kb,kb,-Math.PI/2,0,false);
        p.lineTo(x2,y2-k);p.absarc(x2-k,y2-k,k,0,Math.PI/2,false);p.lineTo(x1+k,y2);p.absarc(x1+k,y2-k,k,Math.PI/2,Math.PI,false);p.lineTo(x1,y1+kb);if(kb)p.absarc(x1+kb,y1+kb,kb,Math.PI,Math.PI*1.5,false);}
      s.holes.push(p);}
    const G=new THREE.ExtrudeGeometry(s,{depth:d+2*e,bevelEnabled:false,curveSegments:2});G.translate(0,0,-(d+2*e)/2);return G;};
  const m=new THREE.Mesh(geo(0),c.isMaterial?c:mat(c));m.position.set(x,y,z);m.rotation.y=ry||0;g.add(m);const o=new THREE.Mesh(geo(OT),OL);o.position.copy(m.position);o.rotation.copy(m.rotation);g.add(o);return m;}
function archPanel(g,x1,x2,h,d,c,arch,y,z){   /* a side wall from x1 to x2 with round wheel arches cut out of its bottom edge ([x, radius, wheel height above the bottom] each; the last one may run past x2) */
  const geo=e=>{const s=new THREE.Shape();s.moveTo(x1-e,-e);let cut=false;
    for(const [ax,ar,ay] of arch){const r=ar-e,a=Math.asin(Math.min(1,(ay+e)/r));s.lineTo(ax-r*Math.cos(a),-e);
      if(ax+r*Math.cos(a)<x2+e)s.absarc(ax,ay,r,Math.PI+a,-a,true);else{s.absarc(ax,ay,r,Math.PI+a,Math.acos(Math.min(1,(x2+e-ax)/r)),true);cut=true;}}
    if(!cut)s.lineTo(x2+e,-e);s.lineTo(x2+e,h+e);s.lineTo(x1-e,h+e);s.closePath();
    const G=new THREE.ExtrudeGeometry(s,{depth:d+2*e,bevelEnabled:false,curveSegments:4});G.translate(0,0,-(d+2*e)/2);return G;};
  const m=new THREE.Mesh(geo(0),c.isMaterial?c:mat(c));m.position.set(0,y,z);g.add(m);const o=new THREE.Mesh(geo(OT),OL);o.position.copy(m.position);g.add(o);return m;}
function rboxGeo(w,h,d,r,b,e=0,q=3){   /* a soft box: its corners rounded by r (seen from above), its top and bottom edges rounded by b; the bottom at y=0 */
  const X=w/2-b+e,Z=d/2-b+e,R=Math.max(.01,Math.min(r-b+e,X,Z)),s=new THREE.Shape();
  s.moveTo(-X+R,-Z);s.lineTo(X-R,-Z);s.absarc(X-R,-Z+R,R,-Math.PI/2,0,false);s.lineTo(X,Z-R);s.absarc(X-R,Z-R,R,0,Math.PI/2,false);
  s.lineTo(-X+R,Z);s.absarc(-X+R,Z-R,R,Math.PI/2,Math.PI,false);s.lineTo(-X,-Z+R);s.absarc(-X+R,-Z+R,R,Math.PI,Math.PI*1.5,false);
  const G=new THREE.ExtrudeGeometry(s,{depth:Math.max(.005,h-2*b),bevelEnabled:true,bevelThickness:b+e,bevelSize:b,bevelSegments:q,curveSegments:q});G.rotateX(-Math.PI/2);G.translate(0,b,0);return G;}
function rbox(g,w,h,d,c,x,y,z,o={}){const r=o.r??Math.min(w,d)/2,b=o.b??Math.min(h/2,r,.12),q=o.q||3,m=place(g,new THREE.Mesh(rboxGeo(w,h,d,r,b,0,q),o.mat||mat(c)),o,x,y,z);
  if(o.ol!==false)hull(g,rboxGeo(w,h,d,r,b,o.ol||OT,q),m,o);return m;}
function rrPath(p,x1,y1,x2,y2,r){p.moveTo(x1+r,y1);p.lineTo(x2-r,y1);p.absarc(x2-r,y1+r,r,-Math.PI/2,0,false);p.lineTo(x2,y2-r);p.absarc(x2-r,y2-r,r,0,Math.PI/2,false);   /* a rounded rectangle */
  p.lineTo(x1+r,y2);p.absarc(x1+r,y2-r,r,Math.PI/2,Math.PI,false);p.lineTo(x1,y1+r);p.absarc(x1+r,y1+r,r,Math.PI,Math.PI*1.5,false);return p;}
function ringGeo(o,i,h,e=0){const s=rrPath(new THREE.Shape(),o[0]-e,o[1]-e,o[2]+e,o[3]+e,o[4]+e);s.holes.push(rrPath(new THREE.Path(),i[0]+e,i[1]+e,i[2]-e,i[3]-e,Math.max(.01,i[4]-e)));   /* a flat ring lying down: [x1,z1,x2,z2,round] outside and inside */
  const G=new THREE.ExtrudeGeometry(s,{depth:h+2*e,bevelEnabled:false,curveSegments:3});G.rotateX(-Math.PI/2);G.translate(0,-e,0);return G;}
/* 🏄 a surfboard seen from above (tail at -y, nose at +y; n = how round the nose is); lying flat it points its nose to +x, bottom at y=0.
   Its top and bottom are mapped for a painted picture (u across the board, v from the tail to the nose) */
function surfShape(w,l,n,e=0){const a=w/2+e,h=l/2+e,s=new THREE.Shape();s.moveTo(0,-h);s.bezierCurveTo(a*.8,-h,a,-h*.72,a,-h*.12);s.bezierCurveTo(a,h*.45,a*n,h*.97,0,h);
  s.bezierCurveTo(-a*n,h*.97,-a,h*.45,-a,-h*.12);s.bezierCurveTo(-a,-h*.72,-a*.8,-h,0,-h);return s;}
function surfGeo(w,l,th,n,e=0){const b=Math.min(.02,th/3),G=new THREE.ExtrudeGeometry(surfShape(w-2*b,l-2*b,n,e),{depth:th-2*b,bevelEnabled:true,bevelThickness:b+e,bevelSize:b,bevelSegments:1,curveSegments:5});
  const P=G.attributes.position,U=G.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,P.getX(i)/w+.5,P.getY(i)/l+.5);
  G.rotateX(-Math.PI/2);G.rotateY(-Math.PI/2);G.translate(0,b,0);return G;}
function surfboard(g,w,l,th,n,c,x,y,z){const m=new THREE.Mesh(surfGeo(w,l,th,n),c.isMaterial?c:mat(c));m.position.set(x,y,z);g.add(m);const o=new THREE.Mesh(surfGeo(w,l,th,n,.015),OL);o.position.copy(m.position);g.add(o);return m;}
function surfTex(){const c=document.createElement('canvas');c.width=128;c.height=512;const x=c.getContext('2d'),r=seeded(57),K='#2f2b3d';   /* yellow-green with black squiggles and a black tail */
  x.fillStyle='#cfe85a';x.fillRect(0,0,128,512);x.fillStyle=K;x.beginPath();x.moveTo(0,512);for(let i=0;i<=16;i++)x.lineTo(i*8,352+Math.sin(i*.9)*12);x.lineTo(128,512);x.fill();
  x.strokeStyle=K;x.lineCap=x.lineJoin='round';
  for(let k=0;k<9;k++){const a=r()*TAU,n=46+r()*44,ox=18+r()*92,oy=40+r()*270,w=5+r()*4,f=(1.5+r())*TAU/n;x.lineWidth=5+r()*2;x.beginPath();
    for(let j=0;j<=30;j++){const t=j/30*n-n/2,o=Math.sin(t*f)*w;x.lineTo(ox+Math.cos(a)*t-Math.sin(a)*o,oy+Math.sin(a)*t+Math.cos(a)*o);}x.stroke();}
  for(let k=0;k<12;k++){x.beginPath();x.arc(8+r()*112,24+r()*300,2+r()*3,0,TAU);x.fill();}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;}
function buildBus(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);scene.add(g);g.visible=false;BUS.g=g;
  /* xB back, xN nose (the orange front), xF windscreen foot; the cream top and windscreen lean back by dR; front wheels just in front of the door */
  const xB=-1.72,xN=3.85,xF=3.7,W=2.5,R=.42,hz=W/2-R,t=.1,yB=.34,yBl=1.2,yT=2.25,hU=yT-yBl,dR=.2,aR=Math.atan2(dR,hU),hS=Math.hypot(hU,dR),
    OR=BUS.orm=toon({color:'#ff8a3d',emissive:new THREE.Color('#ff5a00'),emissiveIntensity:.25}),CR='#fff6e8',WH='#ffffff',RK='#d8d2e4',
    GL=toon({color:'#d4efff',transparent:true,opacity:.3,depthWrite:false}),WX=[[-1.18,-.33],[-.2,.65],[.78,1.63]],wy1=.12,wy2=.84,AR=[[-.8,.48,.07],[3.15,.48,.07]],
    hole=(x1,x2,c)=>({x1:x1-c,y1:wy1,x2:x2-c,y2:wy2,k:.12,kb:.12}),pane=(p,w,h,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),GL);m.position.set(x,y,z);m.rotation.y=ry;p.add(m);},
    fg=new THREE.Group(),   /* (the leaning windscreen and its sign) */
    post=(x,y,sx,sz,h,c,rz=0)=>{const p=new THREE.Group(),m=c.isMaterial?c:mat(c),t0=sx>0?(sz>0?0:Math.PI/2):(sz<0?Math.PI:Math.PI*1.5);p.position.set(x,y,sz*hz);p.rotation.z=rz;b.add(p);   /* a round corner: a quarter of a post */
      const q=(r,e,M)=>{const k=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h+2*e,4,1,!!e,t0,Math.PI/2),M);k.position.y=h/2;p.add(k);};q(R,0,m);q(R+OT,OT,OL);   /* (round outside, with its ink) */
      for(const [px,pz,ry] of[[0,sz*R/2,-sx*Math.PI/2],[sx*R/2,0,sz>0?Math.PI:0]]){const w=new THREE.Mesh(new THREE.PlaneGeometry(R,h),m);w.position.set(px,h/2,pz);w.rotation.y=ry;p.add(w);}};   /* (square inside) */
  fg.position.set(xF,yBl,0);fg.rotation.z=aR;b.add(fg);
  /* the body: orange below, cream on top, a white belt line between (a little shelf on the nose), rounded corners and a soft rounded roof */
  for(const sz of[-1,1]){post(xB+R,yB,-1,sz,yBl-yB,OR);post(xB+R,yBl,-1,sz,hU,CR);post(xN-R,.8,1,sz,yBl-.8,OR);   /* (the nose's corners stop above the front wheels) */
    post(xF-R-dR/2+Math.sin(aR)*(hS+.05)/2,yBl+hU/2-Math.cos(aR)*(hS+.05)/2,1,sz,hS+.05,CR,aR);}
  archPanel(b,xB+R+.02,xN-R-.02,yBl-yB,t,OR,AR,yB,-W/2+t/2);archPanel(b,xB+R+.02,1.75,yBl-yB,t,OR,AR.slice(0,1),yB,W/2-t/2);archPanel(b,2.65,xN-R-.02,yBl-yB,t,OR,AR.slice(1),yB,W/2-t/2);   /* (the door side stops at the door) */
  box(b,.9,.16,t,null,2.2,yB,W/2-t/2,{mat:OR});for(const [x,s] of[[xN,-1],[xB,1]])box(b,t,yBl-yB,2*hz-.04,null,x+s*t/2,yB,0,{mat:OR});   /* the step under the door; the nose and the back */
  holePanel(b,xF-xB-2*R-.04,hU,t,CR,[...WX,[1.8,2.95]].map(([a,d])=>hole(a,d,(xF+xB)/2)),(xF+xB)/2,yBl,-W/2+t/2,0,dR);   /* the road side, with the driver's window */
  {const c=(xF+xB)/2;holePanel(b,xF-xB-2*R-.04,hU,t,CR,WX.map(([a,d])=>hole(a,d,c)),c,yBl,W/2-t/2,0,dR,[1.75-c,2.65-c,2.15-yBl]);}   /* the door side, with the doorway */
  holePanel(fg,2*hz-.04,hS,t,CR,[{x1:-.74,y1:wy1,x2:-.05,y2:.72,k:.12,kb:.08},{x1:.05,y1:wy1,x2:.74,y2:.72,k:.12,kb:.08}],-t/2,0,0,Math.PI/2);   /* the big windscreen */
  holePanel(b,2*hz-.04,hU,t,CR,[{x1:-.72,y1:.2,x2:-.08,y2:.78,k:.1,kb:.1},{x1:.08,y1:.2,x2:.72,y2:.78,k:.1,kb:.1}],xB+t/2,yBl,0,Math.PI/2);
  {const O=[xB-.02,-W/2-.02,xN+.02,W/2+.02,R+.02],I=[xB+.06,-W/2+.06,xF-t-.01,W/2-.06,.3];for(const e of[0,.015]){const m=new THREE.Mesh(ringGeo(O,I,.08,e),e?OL:mat(WH));m.position.y=yBl-.04;b.add(m);}}
  rbox(b,xF-dR-xB+.08,.24,W+.08,CR,(xF-dR+xB)/2,yT-.08,0,{r:R+.04,b:.1,q:2,snow:SNOW_DUST});   /* the soft white roof */
  /* glass: a light see-through tint (from inside you look out through clear windows) */
  for(const [x1,x2] of WX)for(const s of[-1,1])pane(b,x2-x1-.02,wy2-wy1-.02,(x1+x2)/2,yBl+(wy1+wy2)/2,s*(W/2-.03),s<0?Math.PI:0);
  pane(b,1.13,wy2-wy1-.02,2.375,yBl+(wy1+wy2)/2,-W/2+.03,Math.PI);
  for(const s of[-1,1]){pane(fg,.67,.58,-.03,.42,s*.395,Math.PI/2);pane(b,.62,.56,xB+.03,yBl+.49,s*.4,-Math.PI/2);}
  /* underneath: the floor, the dark underside, the wheel wells; white wheels on dark tyres */
  box(b,xF-xB-.2,.12,1.88,'#efe6fb',(xF+xB)/2,.38,0,{ol:false});for(const s of[-1,1])for(const [x1,x2] of[[xB+.1,-1.32],[-.28,2.63]])box(b,x2-x1,.12,.21,'#efe6fb',(x1+x2)/2,.38,s*1.045,{ol:false});box(b,xN-xB-.5,.22,W-.4,'#5a5f8c',(xN+xB)/2,.14,0,{ol:.02});
  for(const [ax] of AR)for(const sz of[-1,1]){const z=sz*(W/2-.17);box(b,1,.42,.32,'#5a5f8c',ax,.48,sz*(W/2-.26),{ol:false});
    cyl(b,.4,.4,.26,'#3d3550',ax,.41,z,{rx:Math.PI/2,center:true,seg:12});cyl(b,.24,.24,.28,WH,ax,.41,z,{rx:Math.PI/2,center:true,seg:12,ol:.015});cyl(b,.09,.09,.3,RK,ax,.41,z,{rx:Math.PI/2,center:true,seg:8,ol:.012});}
  /* the face: big round headlights, amber blinkers on the corners, a little smile, soft bumpers, side mirrors, wipers; red tail lights at the back */
  for(const s of[-1,1]){const z=s*.6;cyl(b,.2,.2,.06,'#f4f0fa',xN+.02,.82,z,{rz:Math.PI/2,center:true,seg:12,ol:.015});sph(b,.155,null,xN+.05,.82,z,{mat:LAMP,s:[.4,1,1],ol:false,ws:10,hs:6});
    sph(b,.06,'#ffb347',xN-R+R*Math.cos(.6),.98,s*(hz+R*Math.sin(.6)),{ws:6,hs:4,ol:.01});sph(b,.1,'#ff6b6b',xB-.03,.86,z,{s:[.45,1,1],ol:.015,ws:8,hs:5});
    cyl(b,.018,.018,.16,'#5a5f8c',3,1.74,s*(W/2+.02),{rx:Math.PI/2,center:true,seg:6,ol:.01});box(b,.05,.17,.11,'#cfe9ff',3,1.66,s*(W/2+.1),{ol:.012});
    box(fg,.012,.022,.34,'#5a5f8c',.012,.15,s*.38-.03,{rx:s*.26,ol:false});}
  rbox(b,.18,.2,W-.26,RK,xN+.05,.24,0,{r:.09,b:.06,ol:.015,q:1});rbox(b,.16,.2,W-.26,RK,xB-.04,.24,0,{r:.08,b:.06,ol:.015,q:1});
  {const sm=new THREE.Mesh(new THREE.TorusGeometry(.12,.026,4,10,Math.PI),mat(INK));sm.position.set(xN+.02,.64,0);sm.rotation.set(0,Math.PI/2,Math.PI);b.add(sm);}
  box(fg,.02,.28,1.36,'#fff7ea',.01,.76,0,{ol:.012});box(b,.02,.25,.92,'#fff7ea',xB-.002,.695,0,{ol:.012});   /* frames for the signs */
  /* 🌸 a little garland of leaves and flowers on the nose, hanging down a bit in the middle */
  {const gx=z=>Math.abs(z)<=hz?xN-.06:xN-R+Math.sqrt(Math.max(0,(R-.06)**2-(Math.abs(z)-hz)**2)),d=z=>1-(z/1.02)**2,fx=z=>gx(z)+.1*d(z),gy=z=>1.3-.11*d(z);
   for(let k=0;k<=8;k++){const z=-1+k*.25;sph(b,.075,k%2?'#5fbf74':'#4fb86a',fx(z),gy(z),z,{s:[.55,.75,1.35],rx:k%2?.5:-.5,ws:6,hs:4,ol:false});}
   for(const [z,c,r] of[[-.86,'#ff9ec4',.1],[-.43,'#ffd45c',.085],[0,WH,.09],[.43,'#ff7a59',.085],[.86,'#b79cff',.09]]){const x=fx(z)+.05,y=gy(z)+.02;
     sph(b,r,c,x,y,z,{s:[.45,1,1],ws:7,hs:4,ol:.012});sph(b,r*.4,c==='#ffd45c'?'#ff9a3c':'#ffd45c',x+.045,y,z,{ws:5,hs:3,ol:false});}}
  /* 🏄 the roof rack: rails along the roof edges and two crossbars that lift the middle, so each board lies tipped out to its side.
     The wooden surfboard with a red edge rides on the door side (the red board in the middle of its rail makes the red edge) */
  const aB=.59,cB=Math.cos(aB),sB=Math.sin(aB),yR=yT+.16;   /* (yR: the top of the roof) */
  for(const s of[-1,1]){box(b,3.1,.04,.04,RK,1.45,yR+.01,s*1.17,{ol:.01});
    for(const x of[.55,2.35])box(b,.05,.04,.7,RK,x,yR+.06+.33*sB-.03*cB,s*(1.15-.33*cB-.03*sB),{center:true,rx:s*aB,ol:.01});}
  for(const x of[.55,2.35])box(b,.05,.04,1.24,RK,x,yR+.02+.66*sB,0,{ol:.01});
  {const w=new THREE.Group();w.position.set(1.5,yR+.06+.164,1.15-.288);w.rotation.x=aB;b.add(w);
   surfboard(w,.66,2.9,.05,.85,'#e8434a',0,.025,0);surfboard(w,.6,2.84,.1,.85,'#e9bd84',0,0,0);box(w,2.5,.006,.025,'#b07a48',-.05,.1,0,{ol:false});
   for(const z of[-.15,.15])box(w,2,.004,.012,'#d9a46c',-.15,.1,z,{ol:false});}   /* (a stringer and a little wood grain) */
  /* inside: seats by the windows, the driver's seat, wheel and dashboard, a yellow pole by the door, a ceiling light */
  for(const x of[.95,-.15,-1.25])for(const sz of[-1,1]){const z=sz*.68;box(b,.46,.3,.56,'#f0a77f',x,.5,z,{ol:.015});box(b,.52,.12,.62,'#ffb3a0',x,.8,z,{ol:.015});box(b,.1,.44,.62,'#ffd2bd',x-.27,.92,z,{ol:.015});}
  box(b,.52,.42,.6,'#5a5f8c',2.45,.5,-.62,{ol:.015});box(b,.1,.7,.6,'#5a5f8c',2.16,.92,-.62,{ol:.015});box(b,.34,.74,2*hz+.34,'#ffd9c2',xF-.3,.5,0,{ol:.015});
  {const w=new THREE.Mesh(new THREE.TorusGeometry(.19,.035,5,12),mat('#3d2c5e'));w.position.set(2.92,1.33,-.62);w.rotation.order='ZYX';w.rotation.set(0,Math.PI/2,.45);b.add(w);}
  cyl(b,.035,.035,1.7,'#ffd45c',1.62,.5,.98,{seg:8,ol:.012});sph(b,.16,null,.2,yT-.08,0,{mat:LAMP,s:[2.4,.3,1.2],ol:false,ws:8,hs:5});
  for(const txt of['🏖️ Beach','🏘️ Town']){const sg=signPlane(txt,1.3,.24,'#fff7ea','#ff7a59');sg.position.set(.022,.9,0);sg.rotation.y=Math.PI/2;fg.add(sg);BUS.sign.push(sg);}
  for(const m of bake(b,true))if(m.material===LAMP)m.castShadow=false;   /* (the lamps need no shadow) */
  /* the sliding door: orange below, cream on top with a window, like the bus */
  {const d=new THREE.Group();d.position.set(2.2,.5,W/2+.06);g.add(d);box(d,.94,.7,.05,null,0,0,0,{ol:.02,mat:OR});box(d,.94,.08,.07,WH,0,.66,0,{ol:.012});
   holePanel(d,.94,.95,.05,CR,[{x1:-.35,y1:.14,x2:.35,y2:.8,k:.1,kb:.1}],0,.7,0);box(d,.05,.3,.06,RK,-.36,.45,.04,{ol:.01});bake(d,false);BUS.door=d;}   /* (thin: the body's shadow covers it) */
  {const sg=signPlane('🌴 Beach Bus',.86,.21,'#fff7ea','#2b8fc4');sg.position.set(xB-.02,.82,0);sg.rotation.y=-Math.PI/2;g.add(sg);}
  /* Driver Dot: a mint cap and a sky-blue shirt; she sits at the wheel and waves (only her waving arm moves) */
  {const p=makePerson({skin:'#c98d63',hair:'#3d2c5e',style:'bun',eyes:'happy',mouth:'smile',top:'#7cc8ff',sleeve:'#5fa8e0',bottom:'#4a4f7a',shoes:'#2e2347',hat:'cap',hatc:'#5fd4b0',round:true});
   sitPose(p);p.arms[1].userData.keep=1;bake(p.root,true);bake(p.arms[1],true);p.root.position.set(2.42,.3,-.62);p.root.rotation.y=Math.PI/2;g.add(p.root);BUS.dot=p;}
  /* the yellow-green surfboard (one painted piece): on the rack's road side while the bus drives; parked at the beach it hops over the roof and
     leans on the bus by the back wheel, where nobody walks (busSurf) */
  {const s=new THREE.Group();g.add(s);const m=new THREE.Mesh(surfGeo(.58,2.4,.12,.55),toon({map:surfTex()}));m.castShadow=m.receiveShadow=true;s.add(m);s.add(new THREE.Mesh(surfGeo(.58,2.4,.12,.55,.015),OL));
   const a=.12,c=Math.cos(a),sn=Math.sin(a),q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0,c,-sn),new THREE.Vector3(0,sn,c),new THREE.Vector3(1,0,0)));
   BUS.sf=s;BUS.sfP=[{x:1.35,y:yR+.06+.161,z:-1.15+.241,q:new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-aB)},{x:-2.42,y:1.2*c+.012,z:W/2+.04+1.2*sn,q}];busSurf(0,false,true);}
  {const Wt=[1,.86,.58],Rd=[1,.16,.1];g.add(glowMesh(glowGeo([[xN+.09,.82,.6,.45,Wt],[xN+.09,.82,-.6,.45,Wt],[xN+3.6,.07,0,6,3.2,[.6,.49,.3]],[xB-.07,.86,.6,.3,Rd],[xB-.07,.86,-.6,.3,Rd],[xB-1.3,.07,0,1.8,2,[.28,.04,.03]]])));
   BUS.ins=glowMesh(glowGeo([[.3,1.75,0,1.5,[.5,.38,.18]]]));g.add(BUS.ins);}   /* warm lit windows at night */
  for(const t of BUS.tk)t.obj=g;for(const B of BUS.boards)busBoardDraw(B);}   /* tap the bus itself to get on; the stops' signs are painted now (for the title screen too) */
/* 🏄 the yellow-green surfboard hops off the rack, over the roof, and leans on the bus while it waits at the beach (k: 0 on the rack, 1 leaning),
   and hops back when it leaves */
function busSurf(dt,on,snap){const s=BUS.sf,k0=BUS.sk;if(!s)return;const k=BUS.sk=snap||!(k0>=0)?(on?1:0):clamp(k0+(on?dt:-dt)*1.1,0,1);if(k===k0)return;
  const [A,B]=BUS.sfP,e=k*k*(3-2*k);s.position.set(A.x+(B.x-A.x)*e,A.y+(B.y-A.y)*k*k+1.3*Math.sin(Math.PI*k),A.z+(B.z-A.z)*(1-(1-k)**3));s.quaternion.copy(A.q).slerp(B.q,e);
  if(k===1&&!snap&&k0>=0&&BUS.pos&&Math.hypot(P.x-BUS.pos[0],P.z-BUS.pos[1])<25)SFX.bounce();}   /* (a soft clonk when it lands) */
function busLamp(){if(P.sit&&P.sit.bus&&BUS.pos){const [x,z]=busW(-.5,0,BUS.pos);lamp.intensity=.6;lamp.position.set(x,2.1,z);}}   /* a warm light inside the bus while you ride */
function busTag(txt){if(txt===BUS.tagT)return;BUS.tagT=txt;if(BUS.tag){BUS.g.remove(BUS.tag);BUS.tag.material.map.dispose();BUS.tag.material.dispose();BUS.tag=null;}
  if(txt){const s=label(txt,.5);s.position.set(1.6,3.45,.4);BUS.g.add(s);BUS.tag=s;}}
/* ---- the bus stops: a little round shelter with a bench, the timetable board and a 🚌 sign (baked into the place) ---- */
function busShelter(L,st,x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;st.add(g);const M='#8fe3c4',c=Math.cos(ry),s=Math.sin(ry),W=(lx,lz)=>[x+lx*c+lz*s,z-lx*s+lz*c];
  box(g,3.7,2.2,.14,'#fff6e8',0,0,.55);box(g,3.72,.16,.16,M,0,0,.55,{ol:.015});box(g,3.72,.28,.16,'#ffc4a3',0,1.9,.55,{ol:.015});
  for(const sd of[-1,1]){box(g,.1,1.5,1.2,'#cfe9ff',sd*1.8,.45,-.02,{ol:.02});box(g,.12,.45,1.24,M,sd*1.8,0,-.02,{ol:.015});cyl(g,.07,.07,2.25,M,sd*1.8,0,-.62,{seg:8,ol:.015});}
  cyl(g,.85,.85,4.1,'#ffc4a3',0,2.3,-.02,{rz:Math.PI/2,center:true,s:[.34,1,1],seg:18,cap:.11});bench(g,0,.24,Math.PI);
  box(g,2.5,.5,.06,'#ffffff',0,2.57,0,{ol:.02});cyl(g,.05,.06,2.86,'#5a5f8c',2.2,0,-.6,{seg:8,ol:.012});   /* (the pole behind the round sign and ending in it: it ran across the sign's picture; run 4, stage 3) */cyl(g,.3,.3,.07,M,2.2,2.86,-.66,{rx:Math.PI/2,center:true,seg:20,ol:.02});
  box(g,1.7,1.06,.04,'#ff8a6b',0,.97,.49,{ol:.015});
  {const cv=document.createElement('canvas');cv.width=512;cv.height=512;const tx=new THREE.CanvasTexture(cv);tx.anisotropy=4;   /* one picture for the 3 signs: the timetable, the roof sign, the round stop sign */
   const P2=[],U=[],I=[],quad=(x,y,z,w,h,v0,v1,u1)=>{const n=P2.length/3;P2.push(x+w/2,y-h/2,z,x-w/2,y-h/2,z,x-w/2,y+h/2,z,x+w/2,y+h/2,z);U.push(0,v0,u1,v0,u1,v1,0,v1);I.push(n,n+1,n+2,n,n+2,n+3);};   /* (they face the front) */
   quad(0,1.5,.465,1.56,.92,1-300/512,1,1);quad(0,2.82,-.035,2.4,.42,1-400/512,1-310/512,1);quad(2.2,2.86,-.705,.4,.4,0,100/512,100/512);
   const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P2,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));geo.setIndex(I);geo.computeBoundingSphere();
   const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tx}));m.userData.keep=1;g.add(m);BUS.boards.push({c:cv,t:tx,k:'',bch:L.id==='beach'});
   const [tx2,tz2]=W(0,-1.05);inter(L,{x:tx2,z:tz2,r:2.1,icon:'📋',label:'Read the bus timetable',act:openBusTable,obj:m});}
  {const a=W(-1.9,.48),b=W(1.9,.62);col(L,a[0],a[1],b[0],b[1]);for(const sd of[-1,1]){const p=W(sd*1.8-.06,-.62),q=W(sd*1.8+.06,.62);col(L,p[0],p[1],q[0],q[1]);}const pl=W(2.2,-.66);colC(L,pl[0],pl[1],.1);}}
function busDoorT(L,p){const [x,z]=busW(2.2,1.9,busXZ(p,0));BUS.tk.push(inter(L,{x:x-L.ox,z:z-L.oz,r:2.4,icon:'🚌',label:()=>busLabel(p),act:()=>busBoard(p),when:()=>busReady(p)}));}
function busStopCity(L,st){busShelter(L,st,-16.2,7.6,0);busDoorT(L,'park');}   /* by the park, east of its north gate */
function busStopBeach(L,st){const bg=new THREE.Group();L.g.add(bg);
  for(let z=-110;z<=110;z+=20)flat(bg,3.8,20,'#d9d2e6',-35.5,.016,z);for(let z=-118;z<=118;z+=4)box(bg,.14,.012,1.7,'#ffffff',-35.5,.03,z,{ol:false});   /* a little road behind the dunes (in short pieces: no flicker) */
  flat(bg,3.5,4.6,'#f6dfa9',-31.85,.02,0,{snow:SNOW_SAND});col(L,-34.6,-23,-30.5,-1.95);col(L,-34.6,1.95,-30.5,47);   /* a sandy step out through the gate to the bus (up to the road's edge, not on it) */
  busShelter(L,bg,-26.2,-4.25,Math.PI);bake(bg,true);busDoorT(L,'beach');
  /* ⛺ the camp spot next to the bus stop: a ring of stones; a tent and a campfire appear when you camp */
  for(let k=0;k<9;k++){const a=k/9*TAU;sph(st,.16,['#b8b4c4','#a7a3b5','#c8c4d6'][k%3],CAMP.fx+Math.cos(a)*.62,.06,CAMP.fz+Math.sin(a)*.62,{s:[1.2,.7,1],ws:8,hs:6,ol:.015});}colC(L,CAMP.fx,CAMP.fz,.75);
  {const g=new THREE.Group();g.position.set(CAMP.x,0,CAMP.z);L.g.add(g);g.visible=false;BUS.camp=g;const hw=1.1,h=1.45,ln=2.4,a=Math.atan2(hw,h),sl=Math.hypot(hw,h),fx=CAMP.fx-CAMP.x,fz=CAMP.fz-CAMP.z;
   for(const s of[-1,1])box(g,ln,sl,.06,s<0?'#ffb38a':'#ff9e7a',0,h/2,s*hw/2,{rx:-s*a,center:true,ol:.025});prism(g,.06,2*hw,h,'#ffb38a',-ln/2+.03,0,0);
   cyl(g,.045,.045,ln+.24,'#ffffff',0,h,0,{rz:Math.PI/2,center:true,seg:8,ol:.012});flat(g,ln,2*hw-.12,'#7cc8ff',0,.02,0);
   for(const s of[-1,1]){box(g,1.7,.16,.6,s<0?'#b79cff':'#5fd4b0',-.12,0,s*.47,{ol:.015});box(g,.34,.12,.48,'#ffffff',-.86,.16,s*.47,{ol:.012});}
   cyl(g,.022,.022,.55,'#9a6a43',ln/2-.06,h-.05,0,{seg:6,ol:.01});box(g,.34,.2,.02,'#ffd45c',ln/2+.11,h+.3,0,{ol:.01});
   for(let k=0;k<3;k++)cyl(g,.07,.08,.84,'#9a6a43',fx,.12,fz,{rz:Math.PI/2,ry:k*Math.PI/3,center:true,seg:8,ol:.015});
   bake(g,true);
   const f=new THREE.Group();f.position.set(fx,.1,fz);for(const [x,z,r,hh,c] of [[0,0,.16,.66,'#ff7a2e'],[.14,.05,.11,.46,'#ff9d3c'],[-.13,.07,.11,.42,'#ff8a3c'],[.03,-.13,.1,.4,'#ffb347'],[0,.02,.085,.36,'#ffe27a']])cone(f,r,hh,c,x,0,z,{seg:7,ol:false});
   bake(f,false);for(const m of f.children)m.material=new THREE.MeshBasicMaterial({vertexColors:true});g.add(f);BUS.fl=f;
   g.add(glowMesh(glowGeo([[fx,.64,fz,.62,[.95,.6,.25]],[fx,.05,fz,7,7,[.6,.36,.15]]])));}   /* a soft round glow: the halo stays above the sand (a bigger one was cut by the ground into a hard-edged box) */
  inter(L,{x:CAMP.x+1.9,z:CAMP.z,r:2.0,icon:()=>campOn()?'😴':'⛺',label:()=>campOn()?'Sleep in the tent':'Build a campsite',act:campTap});
  inter(L,{x:CAMP.fx+.2,z:CAMP.fz-1.3,r:1.7,icon:'🍡',label:'Toast a marshmallow',act:campFire,when:()=>campOn()});}
function busBoardDraw(B){const day=S?S.day:1,x=B.c.getContext('2d'),Wd=512,Ht=300;B.k=S?day+'':'';
  x.fillStyle='#ffffff';x.fillRect(0,310,Wd,90);x.fillStyle='#5fd4b0';x.fillRect(0,412,100,100);x.textAlign='center';x.textBaseline='middle';x.font=`800 64px ${FONT}`;x.fillStyle='#ff7a59';x.fillText('🚌 Beach Bus',Wd/2,358);x.font=`64px ${FONT}`;x.fillText('🚌',50,466);
  x.fillStyle='#fffaf0';x.fillRect(0,0,Wd,Ht);x.fillStyle='#5fd4b0';x.fillRect(0,0,Wd,64);x.textBaseline='middle';x.textAlign='center';x.font=`800 40px ${FONT}`;x.fillStyle='#ffffff';x.fillText('🚌 Beach Bus',Wd/2,34);
  busDays(day,3).forEach((d,k)=>{const y=96+k*56,today=!!S&&d===day;if(today){x.fillStyle='#ffe08a';x.fillRect(14,y-25,Wd-28,50);}   /* the next 3 bus days */
    const L=(today?'⭐ ':'')+wdName(d),R=B.bch?(busWB(d)?'🎉 until '+busHM(S.wb[2]):busHM(busArr(d)+2*BUS_W))+' · 21:00':busWB(d)?'🎉 '+busHM(S.wb[1])+'–'+busHM(S.wb[2]):busHM(busArr(d));   /* 🏖️ the board at the beach: when the buses home leave (the same times as its card and the pill) */
    x.fillStyle='#3d2c5e';x.font=`800 32px ${FONT}`;const lw=x.measureText(L).width;x.textAlign='left';x.fillText(L,28,y);x.textAlign='right';
    x.font=`800 ${Math.max(20,Math.min(32,Math.floor(32*(Wd-80-lw)/x.measureText(R).width)))}px ${FONT}`;x.fillText(R,Wd-28,y);});
  x.fillStyle='#3d2c5e';x.textAlign='center';const ft=B.bch?`🌅 No trip? 9:30 to town · first ride free, then ${BUS_FARE} 🪙`:`🏖️ Bus home 21:00 · first ride free, then ${BUS_FARE} 🪙`;x.font=`700 25px ${FONT}`;x.font=`700 ${Math.min(25,Math.floor(25*(Wd-24)/x.measureText(ft).width))}px ${FONT}`;x.fillText(ft,Wd/2,Ht-26);B.t.needsUpdate=true;}
/* ---- the timetable card ---- */
function busDays(from,n){const out=[];for(let d=from;out.length<n&&d<from+15;d++)if(busArr(d)!==undefined||busWB(d))out.push(d);return out;}
function busTabRows(beach){const w=Math.floor((S.day-1)/7);   /* (hunt 10, C05: the rows of an open timetable follow the bus too) */
  const row=d=>{const a=busArr(d),today=d===S.day,wb=busWB(d);let gone=d<S.day||(today&&S.time>=(wb?S.wb[2]:a+BUS_W)),tm=wb?'🎉 '+busHM(S.wb[1])+'–'+busHM(S.wb[2])+' (free!)':'🚌 '+busHM(a);
    if(beach){let L=busSess(d).filter(s=>s.p==='beach'&&s.go==='town').sort((x,y)=>x.l-y.l);const left=today?L.filter(s=>s.l>S.time):L;gone=d<S.day||!left.length;if(left.length)L=left;   /* at the beach: when the buses home leave (today only the ones still to come; 💛 Driver Dot's free bus too) */
      tm=(L.some(s=>s.dd)?'':'🏘️ ')+L.map(s=>s.dd?'💛 '+busHM(s.l)+' (free!)':s.wb?'until '+busHM(s.l):busHM(s.l)).join(' and ');}
    return`<div class="ph-row"${today?' style="background:#fff1b8"':''}><span>${today?'⭐ Today':wdName(d)}${gone?' ✔':''}</span><span>${tm}</span></div>`;};
  const wk=k=>busDays(k*7+1,7).filter(d=>d<=k*7+7),   /* (hunt r25 C01) every bus day of the week: a Welcome Bus can be a 4th */left=wk(w).filter(d=>d>S.day||(d===S.day&&S.time<21)).length;
  return`<div class="sec">This week</div>${wk(w).map(row).join('')}${left<2?`<div class="sec">Next week</div>${wk(w+1).map(row).join('')}`:''}`;}
function openBusTable(){const beach=CUR.id==='beach';SFX.tap();
  openPanel(`<div class="hd"><h2>🚌 Beach Bus</h2><button class="btn x" data-a="close" aria-label="Close">✕</button></div><p class="line" style="margin-top:2px">${busHere(beach)}</p>
    <div class="busrows">${busTabRows(beach)}</div>
    <p class="note" style="margin-top:12px">🚏 The bus waits about a minute at each stop, so be on time!<br>${busR1()?`🪙 A ride is ${BUS_FARE} coins.`:`🎟️ Your first ride is free! After that, a ride is ${BUS_FARE} coins.`}<br>🏖️ On bus days the bus home leaves the beach at 21:00.<br>🌅 On a day with no trip, a bus home waits at the beach from 8:00 to 9:30.<br>⛺ Missed it? Camp at the beach. The next bus takes you home!</p>`,{cls:'bustab'});}   /* (bustab: its ⬇️ "more below" sits in the middle, between the days and the times) */
function busHere(beach){const c=busCur(beach?'beach':'park');return c&&c.u===0&&c.s.go?`🚌 The bus is here! It leaves at ${busHM(c.s.l)}.`:beach?'🏘️ Next bus home: '+busWhen(busNext('beach','town'),1)+'.':'🏖️ Next bus to the beach: '+busWhen(busNext('park','beach'))+'.';}
/* ---- riding ---- */
function busInfo(p){const c=busCur(p);SFX.pop();
  if(c&&c.u===0&&c.s.go&&busThere(p)&&!BUS.ride){toast('🚌 The bus is here! Walk to its door to get on 🚪 It leaves at '+busHM(c.s.l)+'.',4);return;}
  if(c&&c.u<0){toast('🚌 The bus is coming! Wait at the bus stop 🚏',3);return;}
  if(c&&c.u===0&&!c.s.go){toast('🚌 Driver Dot: “All done for now! 😴 The bus is off to the bus garage.”',3.6);return;}
  if(p==='park')toast('🚌 The beach bus comes '+busWhen(busNext('park','beach'))+'. A ride is '+BUS_FARE+' 🪙',4);
  else toast('🚌 The bus stops right outside this gate! The bus home leaves '+busWhen(busNext('beach','town'),1)+'.',4.2);}
function busSeat(){let h=0;const s=String(S.pid||S.name||''),n=BSEAT.length;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;h=Math.abs(h)%n;   /* your own seat, or the next free one */
  const busy=BSEAT.map(([lx,lz])=>{const [x,z]=busW(lx,lz,BUS.pos);for(const a of MP.peers.values())if(a.loc===CUR.id&&Math.hypot(a.x-x,a.z-z)<.4)return true;return false;}),
    nose=k=>BSEAT.some((q,o)=>busy[o]&&q[1]===BSEAT[k][1]&&Math.abs(q[0]-BSEAT[k][0])<1.2);   /* 💺 not right behind (or in front of) a friend: their head would fill the view. Beside them is nicer */
  for(const ok of[k=>!busy[k]&&!nose(k),k=>!busy[k]])for(let i=0;i<n;i++){const k=(h+i)%n;if(ok(k))return k;}return h;}
function busLook(k){if(Math.min(innerWidth,innerHeight)<500){P.yaw=P.sit.yaw-(BSEAT[k][1]>0?1:-1)*1.18;P.pitch=innerWidth<innerHeight?-.08:-.04;}}
function busBoard(p){if(BUS.ride||fading||!PLAYING)return;if(!busReady(p)){busInfo(p);return;}
  const s=busCur(p).s,home=s.go==='town',first=!busR1()&&!s.wb&&!s.dd,free=!!s.wb||!!s.dd||first||(home&&S.coins<BUS_FARE);   /* 🎟️ the first ride ever, the Welcome Bus and Driver Dot's extra bus home are free */
  if(!free&&S.coins<BUS_FARE){SFX.no();BUS.dot.wave=1.2;toast(`🚌 Driver Dot: “A ride is ${BUS_FARE} 🪙. Save up a little more and hop on next time! 💛”`,4.4);return;}
  if(DECO.on)decoEnd();if(P.ride)stopRide();if(P.sit)standUp();
  const fare=free?0:BUS_FARE,b=BUS.pos,k=busSeat(),[sx,sz]=busW(BSEAT[k][0],BSEAT[k][1],b),nm=S.name||'friend';
  if(fare){S.coins-=fare;SFX.coin();const [fx,fz]=busW(BSEAT[k][0]+1.9,BSEAT[k][1],b);floatText('-'+fare+' 🪙',fx,1.75,fz,{h:.3,top:1});BUS.ff=FLOATS[FLOATS.length-1];}else SFX.pop();   /* (in front of your seat, inside the bus) */
  P.sit={x:sx,z:sz,yaw:Math.atan2(-Math.cos(b[2]),Math.sin(b[2])),h:1.6,bus:1,bk:[P.x,P.z,P.yaw]};P.x=sx;P.z=sz;P.yaw=P.sit.yaw;P.pitch=-.04;
  busLook(k);   /* 📱 a phone's narrow view: you look out of your window (the bus stop, the park, the street), not at the ceiling or the door pole */
  BUS.ride={p,s,to:s.go,fare,d:S.day,t0:performance.now(),k};document.body.classList.add('bus');BUS.dot.wave=1.4;
  toast(s.wb?`🚌 Driver Dot: “Welcome to Cozy Town, ${nm}! 🎉 Your first ride is free. Off we go!”`:s.dd?`🚌 Driver Dot: “There you are, ${nm}! 💛 Hop in, I'll take you home!”`:first?`🚌 Driver Dot: “Hello, ${nm}! 🎟️ Your first ride is free! Find a seat 😊 We leave at ${busHM(s.l)}!”`:home&&!fare?'🚌 Driver Dot: “No coins? This one\'s on me! 💛 Find a seat!”':`🚌 Driver Dot: “Hello, ${nm}! Find a seat 😊 We leave at ${busHM(s.l)}!”`,s.wb||s.dd?2.6:4,1);
  change();}
function busOff(why){const R=BUS.ride;if(!R||R.go)return;const b=P.sit&&P.sit.bk;P.sit=null;BUS.ride=null;document.body.classList.remove('bus');   /* off again before it leaves: your coins back */
  if(b){[P.x,P.z]=collideXZ(b[0],b[1],.3,CUR);P.yaw=b[2];}P.pitch=0;bringFollowers(true);
  {const f=BUS.ff;BUS.ff=null;if(f&&FLOATS.includes(f))f.t=f.life;if(R.fare)floatText('+'+R.fare+' 🪙',P.x-Math.sin(P.yaw)*2.4,1.9,P.z-Math.cos(P.yaw)*2.4,{h:.3});}   /* the fare goes away, your coins come back: +20 */
  if(R.fare){S.coins+=R.fare;SFX.coin();}else SFX.pop();
  if(why==='jump')toast(`🚌 Driver Dot: “Oh! The clock jumped to your friends' time, so this bus can't go now.${R.fare?` Here are your ${R.fare} 🪙 back! 💛`:''} The next bus comes ${busWhen(busNext('park','beach'))}.”`,5.5,1);   /* (it would have taken you to the beach on another day, with no bus home) */
  else toast(R.fare?`🚌 Driver Dot: “Bye for now! Here are your ${R.fare} 🪙 back 💛”`:'🚌 Driver Dot: “Bye for now! 👋”',R.fare?3.2:2.6);change();}
function busGo(){const R=BUS.ride;if(!R||R.go)return;R.go=1;BUS.hold=1;const b=bch();b.bus=1;tone(1319,.12,'triangle',.12);tone(1319,.14,'triangle',.12,.2);tone(98,.6,'sawtooth',.03,.2,150);   /* ding ding, off we go */
  busRideFx(R.to,()=>busArrive(R));}
let BUS_COVER=false;   /* the Next stop picture covers the whole screen: the 3D scene is not drawn under it (hunt 18 A02) */
function busRideFx(to,fn){fading=true;let el=$('busRide');
  if(!el){el=document.createElement('div');el.id='busRide';el.setAttribute('aria-hidden','true');el.innerHTML='<div class="brs">☀️</div><div class="brc">☁️</div><div class="brt"></div><div class="brr"></div><div class="brd"></div><div class="brb">🚌<span>💨</span></div>';document.body.appendChild(el);}
  const nt=nightF(S.time)>.5,snow=WX.snow>.55;el.querySelector('.brt').textContent=to==='beach'?'🏖️ Next stop: the beach!':'🏘️ Next stop: Cozy Town!';el.querySelector('.brd').textContent=to==='beach'?'🌴🏖️🌴':'🏡🌳🏡';el.querySelector('.brs').textContent=snow?'🌨️':nt?'🌙':'☀️';el.classList.toggle('night',nt);el.classList.toggle('snow',snow);
  const b=el.querySelector('.brb');b.style.animation='none';void b.offsetWidth;b.style.animation='';el.classList.add('on');
  setTimeout(()=>{if(el.classList.contains('on'))BUS_COVER=true;},320);   /* (after its .28 s fade-in) */
  setTimeout(()=>{try{fn();}catch(e){console.error(e);}setTimeout(()=>{BUS_COVER=false;el.classList.remove('on');   /* (hunt r21: r18 A02) no 3D draw through the opaque hold after arrival either: drawing starts with the fade */
    setTimeout(()=>{fading=false;},300);},300);},1450);}
function busArrive(R){if(R&&R.s&&!R.s.dd)bch().r1=1;   /* 🎟️ the free first ride is used up when you arrive, so a reload on the way keeps it (hunt 12 C01) */BUS.ride=null;BUS.hold=0;document.body.classList.remove('bus');P.sit=null;P.ride=null;closePanel();if(DECO.on)decoEnd();
  const sk=(R.k|0)%6,sl=(sk%3-1)*.9,sb=sk>2?.9:0;   /* 🚏 (hunt r40 B01) each seat steps off to its own spot, so two riders don't stand inside each other */
  if(R.to==='beach'){setLoc('beach');const L=LOC.beach,d=DOORS.beach.inside,y=d[2];[P.x,P.z]=collideXZ(L.ox+d[0]+Math.cos(y)*sl+Math.sin(y)*sb,L.oz+d[1]-Math.sin(y)*sl+Math.cos(y)*sb,.3,L);P.yaw=y;}
  else{if(S.beach){delete S.beach.camp;delete S.beach.dd;}setLoc('city');const b=busXZ('park',0),[x,z]=busW(3.2-(sk%3)*.9,3.6+sb,b),[fx,fz]=busW(1.2,0,b);[P.x,P.z]=collideXZ(x,z,.3,LOC.city);P.yaw=Math.atan2(-(fx-x),-(fz-z));   /* on the pavement, waving the bus goodbye */
    if(!busCur('park'))busSess(S.day).push({p:'park',a:S.time,l:S.time+BUS_D,go:null});}   /* (Driver Dot's extra bus: it drops you at the park, then drives off) */
  P.pitch=0;BUS.loc=null;BUS.arr={d:S.day,t:S.time};bringFollowers();saveLocal();
  if(R.to==='beach'){beachIn();setTimeout(()=>{if(CUR.id!=='beach'||BUS.ride)return;   /* (not if you already hopped on again: the Welcome Bus goes at once) */
    toast(R.s.wb?'🚌 Driver Dot: “You can ride back to town until '+busHM(S.wb&&S.wb[2]||12)+', and the bus home leaves at 21:00. Have fun! 👋”':busHomeSay(),4.4,1);   /* (hunt r25 C02) the Welcome Bus's real last time, not always 12:00 */},3400);}
  else{SFX.yay();const nh=R.s.l>=21&&(!NAV||NAV.id==='home');if(nh&&!NAV)setNav('home',true);   /* the evening bus: bedtime, the pink arrow shows the way to your house on 🏡 Friends Lane */
    toast(nh?'🏘️ Home again! 🚌 Driver Dot: “Bye bye! Sleep tight!” 🏡 Follow the pink arrow home.':'🏘️ Home again! 🚌 Driver Dot: “Bye bye! See you soon!” 👋',nh?4.4:3.4,1);}}
/* a friend's 🚀 Go (or any jump) can't skip the bus: a kind message instead */
function busWarp(to,nm){const here=!!CUR&&CUR.id==='beach';if(here===(to==='beach'))return false;SFX.pop();
  if(here)toast('🚌 You are at the beach! Take the bus home first. It leaves '+busWhen(busNext('beach','town'),1)+'.',4.4);
  else toast('🏖️ '+(nm?nm+' is at the beach! ':'')+'Take the 🚌 bus from the park to get there. It comes '+busWhen(busNext('park','beach'))+'.',4.6);
  return true;}
function busGate(){setNav('bus');toast('🚌 The beach bus leaves from the park! It comes '+busWhen(busNext('park','beach'))+'. Follow the arrow 📍',4.4);}   /* the old town gate is just for looking now */
/* ---- 💛 nobody stays stuck at the beach (the words always say what really happens) ---- */
const busR1=()=>!!(S&&S.beach&&S.beach.r1);   /* 🎟️ your first ride (free) is done */
function busHomeLeft(){const n=busNext('beach','town');return!!n&&n.d===S.day;}   /* a bus home still comes today */
function busHomeSay(){const n=busNext('beach','town');if(!n)return'🚌 Driver Dot: “Have fun at the beach! 👋”';   /* Driver Dot's hello at the beach: when the next bus home really goes */
  if(n.d!==S.day)return`🚌 Driver Dot: “The next bus home leaves ${busWhen(n,1)}. Have fun! 👋”`;if(n.s.l>=21)return'🚌 Driver Dot: “The bus home leaves at 21:00. See you then! 👋”';
  const ev=busSess(S.day).some(s=>s.p==='beach'&&s.go==='town'&&s.l>=21);return`🚌 Driver Dot: “I go back to town at ${busHM(n.s.l)}.${ev?' The last bus home leaves at 21:00.':''} Have fun! 👋”`;}
/* a friend's clock jumped past the bus home, or a game from before the bus loads at the beach with no bus home today: Driver Dot comes back for
   you. Her free bus home comes now, waits 2 game hours and goes as soon as you hop on (like the Welcome Bus). Late at night you camp: the bus comes in the morning */
function busDD(d,a){const s={p:'beach',a,l:Math.min(23.95,a+2),go:'town',dd:1};busSess(d).unshift(s);BUS.told[d+':a'+s.p+s.a]=1;BUS.told[d+':miss']=1;return s;}
function busStranded(why){if(!S||!CUR||CUR.id!=='beach')return;if(busHomeLeft()){if(why==='jump')toast('🚌 The bus home leaves '+busWhen(busNext('beach','town'),1)+' from the “To town” gate 🏘️',4.6,1);return;}   /* (a bus home still comes today: just say when) */
  const d=S.day,t=S.time,nw=why==='old'?'🚌 New: the Beach Bus! ':'';BUS.told[d+':miss']=1;
  if(t>=22.5){toast(nw+'🌙 It\'s late! ⛺ Build a campsite and sleep at the beach. The bus home comes '+busWhen(busNext('beach','town'),1)+' 💛',5.5,1);return;}
  const s=busDD(d,Math.ceil((t+.12)*6)/6);bch().dd=[d,s.a];if(!NAV)setNav('home',true);   /* (saved: it still comes after a reload) */
  toast(why==='old'?nw+'💛 Driver Dot came to take you home for free! Her bus waits at the “To town” gate until '+busHM(s.l)+'. Hop on!':'🚌 Driver Dot came back for you! 💛 A free bus home waits at the “To town” gate until '+busHM(s.l)+'. Hop on!',5.5,1);change();}
/* (run 4: the clock-jump handler busClock is gone with the friends' clocks: there is one clock) */
/* a game loads: a promised free bus home comes back; at the beach Driver Dot says when the bus home goes (a game from before the bus:
   what the bus is, and with no bus home today any more she comes to take you home) */
function busLoad(){const b=S.beach;if(b&&Array.isArray(b.dd)){const [d,a]=b.dd;if(d===S.day&&S.time<Math.min(23.95,a+2))busDD(d,a);else delete b.dd;}
  if(CUR.id!=='beach')return;const first=!(b&&b.bus);bch().bus=1;
  setTimeout(()=>{if(!PLAYING||CUR.id!=='beach'||BUS.ride)return;if(first&&!busHomeLeft()){busStranded('old');return;}const n=busNext('beach','town');
    toast(n&&n.s.dd?'🚌 Driver Dot is waiting for you! 💛 Her free bus home leaves the “To town” gate at '+busHM(n.s.l)+'.':(first?'🚌 New: a Beach Bus takes you home! It leaves ':'🚌 The bus home leaves ')+busWhen(n,1)+' from the “To town” gate 🏘️',5,1);},3800);}
/* ---- ⛺ the campsite ---- */
function campOn(){if(!S||!CUR||CUR.id!=='beach')return false;if(S.beach&&S.beach.camp||P.sit&&P.sit.tent)return true;   /* (hunt r32 C02) the tent stays while you sleep in it, even if its builder left */
  const L=LOC.beach;   /* yours, or a friend's who is asleep in it */
  for(const a of MP.peers.values())if(a.loc==='beach'&&(a.cp||a.zz&&Math.hypot(a.rx-L.ox-CAMP.x,a.rz-L.oz-CAMP.z)<2.6))return true;return false;}   /* (hunt r24 C01) a friend's built campsite (cp), not only while they sleep in it */
function campOK(){const t=S.time;if(t>=21||t<7)return true;for(const s of busSess(S.day))if(s.p==='beach'&&s.go==='town'&&s.l>t)return false;return true;}   /* only when no bus home comes today */
function campTap(){if(campOn()){tentSleep();return;}
  if(!campOK()){SFX.pop();toast('⛺ A cozy camping spot! 🚌 The bus home leaves '+busWhen(busNext('beach','town'),1)+'. If you miss it, you can camp here.',4.4);return;}
  bch().camp=1;BUS.camp.scale.setScalar(.05);SFX.yay();toast('⛺ You built a cozy campsite! 🔥 Sleep in the tent when it gets dark 🌙',4);change();}
function tentSleep(){if(S.time>=7&&S.time<21){toast('Not sleepy yet, beds work from 21:00 🌙',3);return;}   /* the same rule as every bed */
  const L=LOC.beach,sx=L.ox+CAMP.x-.35,took=k=>[...MP.peers.values()].some(a=>a.loc==='beach'&&a.zz&&Math.hypot(a.rx-sx,a.rz-L.oz-CAMP.z-k*.47)<.5);let side=took(1)?-1:1;   /* a friend has that side: take the other */
  if(took(side)){SFX.tap();toast('⛺ The tent is full! Two campers fit inside 💤',3);return;}   /* (hunt r32 C03) both sides taken */
  P.sit={x:sx,z:L.oz+CAMP.z+side*.47,yaw:-Math.PI/2,h:.48,bed:1,tent:1,bk:[P.x,P.z,P.yaw]};P.x=P.sit.x;P.z=P.sit.z;P.yaw=P.sit.yaw;P.pitch=.03;ZZ.t=0;BUS.tent=1;
  SFX.pop();floatText('💤',L.ox+CAMP.x,1.7,L.oz+CAMP.z,{h:.4});toast('💤 Good night! ⛺',2);}
function campFire(){if(!cool('mallow',1)){SFX.tap();return;}SFX.pop();S.hunger=Math.min(100,S.hunger+4);const L=LOC.beach;floatText('🍡',L.ox+CAMP.fx,1.2,L.oz+CAMP.fz,{h:.5});
  toast(pick(['🍡 Mmm, a golden toasty marshmallow!','🔥 Crackle crackle… so warm and cozy!','🍡 A gooey marshmallow! Yum!','✨ Little sparks dance up to the stars!']),2.8);}
/* ---- every frame ---- */
function busBlocked(p){const b=BUS.pos;if(!b)return null;const fx=Math.cos(b[2]),fz=-Math.sin(b[2]),hx=b[0]+fx*3.9,hz=b[1]+fz*3.9;   /* someone or a car right in front of it */
  const near=(x,z,w)=>{const dx=x-hx,dz=z-hz,f=dx*fx+dz*fz;return f>-.3&&f<2.6&&Math.abs(dx*fz-dz*fx)<w;};
  if(CUR.id===BUSP[p].loc&&!(P.sit&&P.sit.bus)&&near(P.x,P.z,1.45))return'player';if(p!=='park')return null;
  for(const w of WALKERS)if(w.state!=='home'&&near(w.x,w.z,1.5))return'ped';for(const q of GRAN.g)if(q.on&&near(q.x,q.z,1.5))return'ped';for(const f of FRIEND_ACTORS)if(f.loc==='city'&&f.mode!=='away'&&near(f.x,f.z,1.5))return'ped';
  for(const q of PET_ACTORS)if(q.loc==='city'&&near(q.x,q.z,1.3))return'ped';for(const a of MP.peers.values())if(a.loc==='city'&&near(a.x,a.z,1.5))return'ped';
  for(const c of CARS){if(c.away)continue;const dx=c.x-hx,dz=c.z-hz,f=dx*fx+dz*fz;if(f>0&&f<4.2&&Math.abs(dx*fz-dz*fx)<1.9)return'car';}return null;}
function busBlock(x,z,fx,fz){const b=BUS.pos;if(!b||BUS.loc!=='city'||!BUS.g.visible)return false;const bx=Math.cos(b[2]),bz=-Math.sin(b[2]);   /* cars wait for the bus (but a car already in a crossing drives on; the bus waits for it) */
  for(const X of XS)if(Math.abs(x-X.x)<6.3&&Math.abs(z-X.z)<6.3)return false;
  for(const k of[-1.7,1.1,3.9]){const dx=b[0]+bx*k-x,dz=b[1]+bz*k-z,f=dx*fx+dz*fz;if(f>0&&f<4.6&&Math.abs(dx*fz-dz*fx)<2.1)return true;}return false;}
function busSolids(s){const b=BUS.pos;if(!b||!BUS.g||!BUS.g.visible||BUS.loc!==CUR.id)return;const ux=Math.cos(b[2]),uz=-Math.sin(b[2]);   /* one box round the whole bus (bumpers, mirrors, the open door):
  your eyes stay at least 30 cm from it, even at the round corners, so the camera never sees inside through a wall */
  s.push({ob:1,cx:b[0]+ux*1.08,cz:b[1]+uz*1.08,ux,uz,hl:2.97,hw:1.33});}
function campPeers(){const L=LOC.beach;if(CUR.id!=='beach')return;   /* a friend asleep in the tent lies down like in a bed: on the sleeping bag, along the tent, head at the back (blanket narrower, inside the tent) */
  for(const a of MP.peers.values())if(a.av&&a.lie&&a.loc==='beach'&&Math.hypot(a.rx-L.ox-CAMP.x,a.rz-L.oz-CAMP.z)<2.6){const p=a.av,r=p.root;r.position.y=.26;r.position.z=L.oz+CAMP.z+(a.rz<L.oz+CAMP.z?-.35:.35);r.rotation.y=Math.PI/2;if(p.duv)p.duv.scale.set(.58,1,.92);
    if(p.tag)p.tag.position.y=1.62;if(a.zzs)a.zzs.position.y=2.15+Math.sin((a.zzT||0)*2.4)*.07;}}   /* their name and 💤 float above the tent roof, not cut by its cloth */
const busPill=()=>{const e=$('busTip');return!!e&&!e.hidden&&/\d:\d\d|Free bus/.test(e.textContent);};   /* the HUD pill counts down to the bus right now (or says the bus is free: the big "Free ride!" label over the bus covered the clock) */
/* 🚗 the bus pops up at its stop (you just came out, or loaded the game): a car standing where the bus is, or right behind it, rolls back
   to wait with a gap (or, past the bus's middle, rolls ahead of it) */
function busCarGap(b){const ux=Math.cos(b[2]),uz=-Math.sin(b[2]),L=[];let lim=-1.72-4.3;
  for(const c of CARS){if(c.away)continue;const dx=c.x-b[0],dz=c.z-b[1],t=dx*ux+dz*uz,s=dz*ux-dx*uz;
    if(Math.abs(s)<2.2&&Math.sin(c.yaw)*ux+Math.cos(c.yaw)*uz>.5&&t>-9.5&&t<5.7)L.push({c,t});}
  L.sort((a,b)=>b.t-a.t);
  for(const o of L){const c=o.c;if(o.t>1){c.d+=6.2-o.t;}else if(o.t>lim){c.d-=o.t-lim;o.t=lim;}else{lim=o.t-5.2;continue;}carPlace(c);c.yaw=c.ty;c.v=0;if(o.t<=lim)lim=o.t-5.2;}}
function busHide(){if(BUS.g.visible){BUS.g.visible=false;busTag('');}BUS.loc=null;BUS.s=null;BUS.pos=null;BUS.stop=false;for(const X of XS){const i=X.occ.indexOf(BUSX);if(i>=0)X.occ.splice(i,1);}}
function updBus(dt){if(!BUS.g)return;const p=S&&CUR?(CUR.id==='city'?'park':CUR.id==='beach'?'beach':null):null;
  if(S&&PLAYING){busTick(dt,p);campPeers();}
  let c=p&&busCur(p);if(!c&&p&&BUS.s&&BUS.loc===BUSP[p].loc&&BUS.ui>0&&BUS.ui<BUSP[p].post)c={s:BUS.s,u:BUSP[p].post};   /* held up on its way out: it still drives off */
  if(!c){busHide();return;}
  const T=BUSP[p],u=c.u,fresh=BUS.loc!==T.loc||BUS.s!==c.s;
  if(fresh)BUS.ui=u;   /* you just came here, or a new trip: it is where the timetable says */
  else if(BUS.hold)BUS.ui=0;   /* you are riding: it waits for the ride picture */
  else if(u>BUS.ui){let bk=busBlocked(p);
    if(bk!=='car')BUS.bt=0;else if((BUS.bt+=dt)>6)bk=null;   /* (stuck behind a car for a long time: drive on) */
    if(bk){BUS.v=0;if(bk==='player'&&(BUS.hk-=dt)<=0){BUS.hk=3.5;SFX.honk();}}
    else if(u-BUS.ui>30&&!inView(BUS.pos[0],BUS.pos[1],5))BUS.ui=u;else{BUS.v=Math.min(12,BUS.v+6*dt);BUS.ui=Math.min(u,BUS.ui+BUS.v*dt);}}
  else BUS.ui=u;
  const b=busXZ(p,BUS.ui);BUS.pos=b;BUS.g.position.set(b[0],0,b[1]);BUS.g.rotation.y=b[2];BUS.g.visible=true;BUS.loc=T.loc;BUS.s=c.s;BUS.orm.emissiveIntensity=.25*(1-nightF(S.time));
  if(T.loc===CUR.id&&!(P.sit&&P.sit.bus)&&!CLIMB){const bs=[],c=(busSolids(bs),bs[0]);if(c&&pushOut(P.x,P.z,.3,c)){const t=(P.x-c.cx)*c.ux+(P.z-c.cz)*c.uz,w=c.hw+.32;[P.x,P.z]=collideXZ(c.cx+t*c.ux-w*c.uz,c.cz+t*c.uz+w*c.ux,.3,CUR);}}   /* the bus came to stand where you stand (it was already at the stop when you came, or it jumped ahead out of view): you step out on its door side, the pavement (run 4, stage 3: the view was inside the bus) */
  if(fresh&&p==='park'&&Math.abs(BUS.ui)<.5)busCarGap(b);
  const stop=u===0&&Math.abs(BUS.ui)<.05;if(stop&&!BUS.stop){BUS.dot.wave=1.6;if(Math.hypot(P.x-b[0],P.z-b[1])<30&&!BUS.ride)SFX.honk();}BUS.stop=stop;
  BUS.dk=clamp(BUS.dk+(stop&&!BUS.hold?dt:-dt)*1.7,0,1);BUS.door.position.x=2.2-1.02*BUS.dk*BUS.dk*(3-2*BUS.dk);busSurf(dt,p==='beach'&&stop,fresh);
  const d=BUS.dot;if(d.wave>0){d.wave-=dt;d.arms[1].rotation.z=2.5+Math.sin(d.wave*14)*.35;}else d.arms[1].rotation.z*=.85;
  BUS.sign[0].visible=c.s.go==='beach';BUS.sign[1].visible=c.s.go!=='beach';BUS.ins.visible=!(P.sit&&P.sit.bus);
  busTag(stop&&c.s.go&&!BUS.hold&&!busPill()?(c.s.wb?'🎉 Free ride!':c.s.dd?'💛 Free ride!':(c.s.go==='beach'?'🏖️ ':'🏘️ ')+busMMSS(c.s)):'');   /* (near the stop the pill shows the same countdown, easier to read than a label under the buttons) */
  if(p==='park')for(const X of XS){const near=Math.abs(b[1]-X.z)<6.3&&b[0]+3.9>X.x-18&&b[0]-1.7<X.x+6.3,i=X.occ.indexOf(BUSX);if(near&&i<0)X.occ.push(BUSX);else if(!near&&i>=0)X.occ.splice(i,1);}   /* cars let the bus cross first */
  if(stop){const cs=Math.cos(b[2]),sn=Math.sin(b[2]);for(const a of MP.peers.values())if(a.av&&a.loc===CUR.id){const dx=a.x-b[0],dz=a.z-b[1],lx=dx*cs-dz*sn,lz=dx*sn+dz*cs;if(lx>-1.7&&lx<3.2&&Math.abs(lz)<1.05){a.av.root.position.y=.3;sitPose(a.av);if(a.pets)for(const q of a.pets)q.g.visible=false;}}}}   /* friends riding with you sit down (their pets ride along unseen, like yours) */
function busTick(dt,p){const R=BUS.ride,t=S.time;
  if(R&&!R.go){if(!(P.sit&&P.sit.bus)){BUS.ride=null;document.body.classList.remove('bus');if(R.fare)S.coins+=R.fare;bringFollowers(true);change();}   /* stood up some other way: off the bus (coins back) */
    else if(S.day!==R.d||t>=R.s.l||((R.s.wb||R.s.dd)&&performance.now()-R.t0>650))busGo();
    else if(MP.me&&[...MP.peers.values()].some(a=>a.loc===CUR.id&&a.peer<MP.me&&Math.hypot(a.x-P.x,a.z-P.z)<.4)){const k=busSeat();R.k=k;[P.x,P.z]=busW(BSEAT[k][0],BSEAT[k][1],BUS.pos);P.sit.x=P.x;P.sit.z=P.z;busLook(k);}}   /* (hunt r50 B01) the new seat also picks where you step off */   /* two friends got on in the same moment onto one seat: the bigger id moves to a free one (hunt r29 C01) */
  if(BUS.ride){for(const f of FRIEND_ACTORS)if(f.mode==='follow')f.g.visible=false;for(const q of PET_ACTORS)if(!q.d.stay)q.g.visible=false;}   /* they ride with you */
  for(const B of BUS.boards)if(B.k!==S.day+'')busBoardDraw(B);
  if(BUS.camp){const on=campOn(),L=LOC.beach,tc=BUS.tc||(BUS.tc={x1:L.ox+CAMP.x-1.25,z1:L.oz+CAMP.z-1.15,x2:L.ox+CAMP.x+1.2,z2:L.oz+CAMP.z+1.15}),i=L.dcols.indexOf(tc);   /* the tent is solid while it is there */
    if(on&&i<0)L.dcols.push(tc);else if(!on&&i>=0)L.dcols.splice(i,1);BUS.camp.visible=on;if(on){const g=BUS.camp,k=Math.min(1,g.scale.x+dt*2.5);g.scale.setScalar(k);const tt=performance.now()/1000,f=BUS.fl;
    f.scale.set(1+Math.sin(tt*9)*.08,1+Math.sin(tt*13+1)*.16,1+Math.cos(tt*11)*.08);f.rotation.y=Math.sin(tt*2)*.4;
    if(SET.sound&&AC&&Math.hypot(P.x-LOC.beach.ox-CAMP.fx,P.z-LOC.beach.oz-CAMP.fz)<7&&(BUS.ck-=dt)<=0){BUS.ck=rand(.12,.7);tone(rand(1400,3200),.022,'square',.012);}}}   /* crackle */
  if(BUS.tent&&!zzIn()){BUS.tent=0;if(CUR.id==='beach'&&t>=7&&t<7.5)setTimeout(()=>{if(!PLAYING||CUR.id!=='beach')return;const n=busNext('beach','town');
    rosieBus(n&&n.d===S.day?'🚌 The bus to town comes today! It leaves at '+busHM(n.s.l)+' 🏘️':'🚌 No bus today. The bus home leaves '+busWhen(n,1)+'. Enjoy the beach! 🏖️');},4300);}
  if(p==='beach'&&HOST.cur){const q=HOST.cur;hostAnswer(false,true);toast('🔔 '+q.nm+' knocked at your door, but you are at the beach! 🏖️',3.6);}
  const calm=S.intro&&!UI.open&&!fading&&!CUT&&!TUT&&!DTUT,busy=$('toast').classList.contains('show');
  if(!(S.beach&&S.beach.bus)&&p==='park'&&calm&&!busy&&!(NAV&&NAV.id==='home')){BUS.nt+=dt;if(BUS.nt>5){bch().bus=1;change();SFX.pop();   /* (your house first: while the pink arrow shows the way home, the bus waits) */
    rosieBus(busWB(S.day)&&t<S.wb[2]-.5?'🎉 Good news! A free Welcome Bus waits at the park until '+busHM(S.wb[2])+'. Hop on and visit the beach! 🏖️':'🚌 New! A cozy Beach Bus stops at the park 3 days a week.'+(busR1()?'':' Your first ride is free! 🎟️')+' Find the 🚌 bus stop on your 🗺️ map!');}}else BUS.nt=0;
  if(p==='park'&&!busR1()&&S.beach&&S.beach.bus&&calm&&!busy&&!BUS.ride&&!BUS.told[S.day+':r1']&&busNearStop('park')){const c=busCur('park');   /* 🎟️ at the bus stop: your first ride is free (the Welcome Bus has its own words) */
    if(!(c&&c.s.wb)){BUS.told[S.day+':r1']=1;rosieBus('🎟️ Your first ride to the beach is free! '+(busReady('park')?'Hop on! 🚌':'The bus comes '+busWhen(busNext('park','beach'))+' 🚌'));}}
  if(p&&!BUS.ride&&calm)busNews(p,t,busy);
  BUS.tipT-=dt;if(BUS.tipT<=0){BUS.tipT=.25;busTipUpd(p);const bl=UI.open&&document.querySelector('#card.bustab p.line');if(bl){const bh=CUR.id==='beach',h=busHere(bh);if(bl.textContent!==h)bl.textContent=h;const br=document.querySelector('#card.bustab .busrows'),rh=br&&busTabRows(bh);if(br&&br._h!==rh){br.innerHTML=rh;br._h=rh;}}}}   /* (hunt 9, C05) an open timetable follows the bus leaving */
/* 📱 bus news comes as a text from Rosie (27 Nov, owner): no big banner over the view, the phone button shows a new message */
function rosieBus(t){addMsg('ro','ro',t);}
function busNews(p,t,busy){const d=S.day,say=(k,txt,w,snd)=>{const key=d+':'+k;if(BUS.told[key]||(busy&&t<w))return;BUS.told[key]=1;if(snd)snd();rosieBus(txt);};
  for(const s of busSess(d))if(s.go&&t>=s.a&&t<s.a+.2&&BUSP[s.p].loc===CUR.id&&!(BUS.arr&&BUS.arr.d===d&&Math.abs(BUS.arr.t-t)<.3)&&!(s.wb&&NAV&&NAV.id==='home'))   /* the bus is here (not the one you just came on; a new player finds the house first) */
    say('a'+s.p+s.a,s.p==='park'?(s.wb?'🎉 The Welcome Bus is at the park! Hop on for a free ride to the beach 🏖️':'🚌 Beep beep! The Beach Bus is at the park! It leaves at '+busHM(s.l)+' 🏖️'):'🚌 Beep beep! The bus to town is here! It leaves at '+busHM(s.l)+' 🏘️',s.wb?s.l:s.a+.1,()=>{SFX.honk();if(s.wb)bch().bus=1;});   /* (the Welcome Bus message is the news too) */
  if(p!=='beach'||busArr(d)===undefined)return;
  if(t>=20.5&&t<20.6)say('ev1','🚌 The bus home leaves at 21:00!',20.55);
  if(t>=20+50/60&&t<20.95)say('ev2','🚌 Last call! The bus leaves in 10 minutes!',20.9,()=>SFX.ding());
  if(t>=21&&t<22&&!(S.beach&&S.beach.camp)&&!zzIn()&&!(busThere('beach')&&BUS.ui<8))   /* only once the bus really drove off (8 m away, or gone), not while it still stands at the stop */
    say('miss','🚌 Oh no, the bus left! ⛺ Build a campsite and sleep at the beach. The next bus takes you home!',21.4,()=>SFX.aww());}
function busNearStop(p){if(p==='park')return Math.hypot(P.x+14.3,P.z-4.5)<16;const L=LOC.beach;return P.x-L.ox<-21&&Math.abs(P.z-L.oz)<9;}
function busTipUpd(p){let el=$('busTip'),t='',hot=false;const R=BUS.ride;
  if(R&&!R.go){t=R.s.wb?'🚌 Off we go!':(R.to==='beach'?'🚌 Off to the beach in ':'🚌 Off home in ')+busMMSS(R.s);hot=!R.s.wb&&busSecs(R.s)<12;}
  else if(p&&!R&&!zzIn()&&S.intro){const c=busCur(p),near=busNearStop(p);if(!near)BUS.far=1;   /* (Rosie's next-bus text only once you walked to the stop, not when a game loads there) */
    if(c&&c.s.go&&c.u===0&&(near||p==='beach')){t=c.s.wb?(p==='park'?'🎉 Free bus! Hop on!':'🚌 Free bus to town until '+busHM(c.s.l)):c.s.dd?'💛 Free bus home: '+busMMSS(c.s):(p==='park'?'🚌 Bus to the beach: ':'🚌 Bus to town: ')+busMMSS(c.s);hot=!c.s.wb&&busSecs(c.s)<15;}   /* (at the beach you just came on the Welcome Bus: not "hop on!" but until when it goes back, like Driver Dot says) */
    else if(near){if(c&&c.u<0&&c.s.go)t='🚌 The bus is coming!';else if(BUS.far&&!BUS.told[S.day+':nx'+p]){BUS.told[S.day+':nx'+p]=1;const n=p==='park'?busNext('park','beach'):busNext('beach','town');   /* (27 Nov, owner: no "Next bus" text on screen; at the stop Rosie texts it once a day) */
      rosieBus((p==='park'?'🚌 Next bus to the beach: ':'🚌 Next bus home: ')+(n?(n.d===S.day?'today ':WDAYS[wdIdx(n.d)]+' ')+busHM(p==='park'?n.s.a:n.s.l):'soon')+' 💛');}}}
  if(!el){if(!t)return;el=document.createElement('div');el.id='busTip';el.setAttribute('role','status');el.hidden=true;$('stats').after(el);}
  if(el.textContent!==t)el.textContent=t;el.classList.toggle('hot',hot);if(el.hidden!==!t)el.hidden=!t;}

/* ===== 🎾 the tennis court at the north end of the beach, with Coach Sunny ===== */
/* the court runs along x (beach-local centre TCX,TCZ): you play from the west half, the coach from the east half with the sea behind her */
const TCX=-9.5,TCZ=34,THL=9,THW=4.1,TBR=.1,TGV=6,TN_XP=40,TN_IDLE=[-5.2,-5.3];
const TN={on:false,st:'',t:0,n:0,best0:0,newB:false,sw:0,fs:0,s:0,hot:false,b:null,ball:null,sh:null,sq:0,fb:0,C:null,cc:null,tk:null,tg:null,rk:null,cx:0,cz:0};
let TSTR=null;
function tnS(){return S.tennis||(S.tennis={best:0});}
function tnW(u,v){const L=LOC.beach;return[L.ox+TCX+u,L.oz+TCZ+v];}
function tnU(x){return x-LOC.beach.ox-TCX;}
function tnV(z){return z-LOC.beach.oz-TCZ;}
/* a little pattern for the net and the fence: white lines on clear, tinted by the material colour */
function tnTex(n,draw){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.strokeStyle='#ffffff';draw(x);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
/* a racket standing up (handle at y=0, the round head on top, its strings face +z) */
function racket(g,c){cyl(g,.022,.026,.28,'#3d2c5e',0,0,0,{seg:6,ol:.008});cyl(g,.014,.014,.16,c,0,.28,0,{seg:5,ol:false});
  const f=new THREE.Mesh(new THREE.TorusGeometry(.15,.018,6,20),mat(c));f.position.y=.6;f.scale.set(1,1.25,1);g.add(f);
  const s=new THREE.Mesh(new THREE.CircleGeometry(.15,18),TSTR||(TSTR=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false})));s.position.y=.6;s.scale.set(1,1.25,1);g.add(s);return g;}
function buildCourt(L,st){const X=TCX,Z=TCZ,FX=12.5,FZ=6.5,GX1=X-11.3,GX2=X-8.7;
  /* green surround, blue court, white lines */
  flat(st,FX*2,FZ*2,'#8fd6a2',X,.02,Z,{snow:SNOW_GROUND});flat(st,THL*2,THW*2,'#5ab0e8',X,.03,Z);
  const ln=(w,d,x,z)=>flat(st,w,d,'#ffffff',x,.04,z);
  for(const s of[-1,1]){ln(.1,THW*2+.1,X+s*THL,Z);ln(THL*2+.1,.1,X,Z+s*THW);ln(THL*2,.08,X,Z+s*3.1);ln(.08,6.2,X+s*5,Z);ln(.3,.08,X+s*(THL-.15),Z);}
  ln(10,.08,X,Z);
  /* the net between two posts */
  for(const s of[-1,1]){cyl(st,.06,.06,1.02,'#3d4a7a',X,0,Z+s*4.65,{seg:8,ol:.015});sph(st,.075,'#3d4a7a',X,1.04,Z+s*4.65,{ws:8,hs:6,ol:.012});colC(L,X,Z+s*4.65,.14);}
  box(st,.05,.07,9.3,'#ffffff',X,.86,Z,{ol:.01});box(st,.025,.025,9.3,'#7cc8ff',X,.15,Z,{ol:false});
  box(st,.05,.86,.075,'#fff2dc',X,0,Z,{ol:false});
  {const t=tnTex(32,x=>{x.lineWidth=3;x.strokeRect(0,0,32,32);});t.repeat.set(78,7);
   const n=new THREE.Mesh(new THREE.PlaneGeometry(9.3,.82),new THREE.MeshBasicMaterial({color:'#2e2347',map:t,transparent:true,side:THREE.DoubleSide,depthWrite:false}));n.rotation.y=Math.PI/2;n.position.set(X,.46,Z);n.userData.keep=1;L.g.add(n);}
  col(L,X-.07,Z-4.7,X+.07,Z+4.7);
  /* a wire fence all around (open at the gate), with posts and a top rail */
  {const t=tnTex(64,x=>{x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(64,64);x.moveTo(64,0);x.lineTo(0,64);x.stroke();}),H=2.2,P=[],U=[];
   for(const [x1,z1,x2,z2] of [[X-FX,Z-FZ,GX1,Z-FZ],[GX2,Z-FZ,X+FX,Z-FZ],[X+FX,Z-FZ,X+FX,Z+FZ],[X+FX,Z+FZ,X-FX,Z+FZ],[X-FX,Z+FZ,X-FX,Z-FZ]]){
     const l=Math.hypot(x2-x1,z2-z1),r=l*2.2,q=H*2.2,n=Math.max(1,Math.round(l/3.2));P.push(x1,0,z1,x2,0,z2,x2,H,z2,x1,0,z1,x2,H,z2,x1,H,z1);U.push(0,0,r,0,r,q,0,0,r,q,0,q);
     for(let i=0;i<=n;i++)cyl(st,.05,.05,H+.1,'#4f6b8a',x1+(x2-x1)*i/n,0,z1+(z2-z1)*i/n,{seg:6,ol:.012});
     box(st,Math.abs(x2-x1)+.06,.06,Math.abs(z2-z1)+.06,'#4f6b8a',(x1+x2)/2,H,(z1+z2)/2,{ol:.01});col(L,Math.min(x1,x2)-.5,Math.min(z1,z2)-.5,Math.max(x1,x2)+.5,Math.max(z1,z2)+.5);}   /* 🎾 some room in front of the wire (the camera pressed into it) */
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
   const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#5f7f92',map:t,transparent:true,side:THREE.DoubleSide,depthWrite:false}));m.userData.keep=1;L.g.add(m);}
  for(const gx of[GX1,GX2]){cyl(st,.08,.08,2.75,'#ffd45c',gx,0,Z-FZ,{seg:8,ol:.015});colC(L,gx,Z-FZ,.12);}
  box(st,GX2-GX1+.2,.14,.14,'#ffd45c',(GX1+GX2)/2,2.62,Z-FZ,{ol:.015});
  {const sg=signPlane('🎾 Tennis',2.3,.6,'#5ab0e8','#ffffff');sg.position.set((GX1+GX2)/2,3.0,Z-FZ-.06);sg.rotation.y=Math.PI;L.g.add(sg);}
  /* a signpost at the end of the boardwalk, so you find the court */
  {cyl(st,.07,.08,2.3,'#4f6b8a',-18.5,0,1.7,{seg:6,ol:.012});box(st,.06,.58,2.08,'#ffffff',-18.6,1.71,1.7,{ol:.015});colC(L,-18.53,1.7,.16);const sg=signPlane('🎾 Tennis ➡',2,.5,'#5ab0e8','#ffffff');sg.position.set(-18.66,2,1.7);sg.rotation.y=-Math.PI/2;L.g.add(sg);}
  /* benches, a basket full of balls and two lamps for the evening */
  for(const s of[-1,1]){bench(st,X+s*3.2,Z-FZ+.55,0);col(L,X+s*3.2-.85,Z-FZ+.2,X+s*3.2+.85,Z-FZ+.85);}
  {const bx=X+10.7,bz=Z-5.3;for(const [dx,dz] of [[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])cyl(st,.018,.018,.5,'#3d4a7a',bx+dx,0,bz+dz,{seg:5,ol:false});
   cyl(st,.3,.26,.45,'#7cc8ff',bx,.45,bz,{seg:12,ol:.015});for(let i=0;i<7;i++){const a=i/7*TAU,k=i%2?.17:.07;sph(st,.075,'#d8f03c',bx+Math.cos(a)*k,.93,bz+Math.sin(a)*k,{ws:8,hs:6,ol:.008});}colC(L,bx,bz,.38);}
  for(const s of[-1,1]){const lx=X+s*(FX+.6),lz=Z+FZ+.6;cyl(st,.06,.07,3.2,'#5a5f8c',lx,0,lz,{seg:6,ol:.012});sph(st,.2,null,lx,3.3,lz,{mat:LAMP,ol:.015,ws:10,hs:8});colC(L,lx,lz,.14);}
  /* the end of the sand up here: dunes and a few palms; the sea is still too deep to walk in */
  box(st,.9,1.0,22.6,'#5fbf74',-31.1,0,33.3,{ol:.03,cap:.14,capDrop:.095});box(st,42.6,.9,.9,'#5fbf74',-9.8,0,44.95,{ol:.03,cap:.14,capDrop:.095});col(L,11.6,22,25,46);
  for(const [x,z,s,ry] of [[-27,27.5,1.1,.8],[6.5,29,1.2,2.2],[-26,41.5,1,1.4],[6,41,1.05,-1]]){palm(st,x,z,s,.28,ry);colC(L,x,z,.3);}
  /* Coach Sunny: a cap, tennis whites, a pink racket and a name tag */
  {const p=makePerson({skin:'#f1c9a5',hair:'#8a5a36',style:'ponytail',top:'#ffffff',sleeve:'#ffd45c',bottom:'#5ab0e8',shoes:'#ffffff',hat:'cap',hatc:'#ffd45c',eyes:'happy',mouth:'grin'});
   const rg=new THREE.Group();racket(rg,'#ff7aa8');rg.position.set(0,-.56,.03);rg.rotation.x=Math.PI-.7;p.arms[0].add(rg);bakePerson(p);
   const tg=label('Coach Sunny',.3);tg.position.y=2.02;p.root.add(tg);L.g.add(p.root);
   const [ix,iz]=tnW(TN_IDLE[0],TN_IDLE[1]);TN.C={p,x:ix,z:iz,path:[],face:0,sw:0};TN.cc={cx:ix,cz:iz,cr:.34};L.dcols.push(TN.cc);
   TN.tk=inter(L,{x:TCX+TN_IDLE[0],z:TCZ+TN_IDLE[1],r:2.6,icon:'🎾',label:'Talk to Coach Sunny',act:coachTalk,obj:p.root,when:()=>!TN.on});}
  /* the ball (with a white seam) and its soft shadow */
  {const g=new THREE.Group();sph(g,TBR,'#d8f03c',0,0,0,{ws:9,hs:6,ol:.012});const s=new THREE.Mesh(new THREE.TorusGeometry(TBR+.003,.009,4,18),mat('#ffffff'));s.rotation.x=.6;g.add(s);bake(g,false);g.visible=false;L.g.add(g);TN.ball=g;
   const sh=new THREE.Mesh(new THREE.CircleGeometry(.13,14),new THREE.MeshBasicMaterial({color:'#2e2347',transparent:true,opacity:.28,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.visible=false;sh.userData.keep=1;L.g.add(sh);TN.sh=sh;}
  tnBuildFx(L);
  TN.tg={icon:'🎾',label:()=>tnReach()?'Hit it now!':'Swing the racket',act:tnSwing};}
const TN_LEVELS={
  easy:{label:'Easy',arc:3.4,spread:.55,speed:3.0,reach:2.1,front:2.3,back:.9,buffer:.42,fault:.34},
  medium:{label:'Medium',arc:2.9,spread:2.25,speed:4.2,reach:1.75,front:1.9,back:.8,buffer:.29,fault:.18},
  hard:{label:'Hard',arc:2.4,spread:3.05,speed:5.4,reach:1.5,front:1.4,back:.6,buffer:.19,fault:.07}
};
function coachTalk(){
  if(TN.on)return;
  TN.C.p.wave=1.2;SFX.talk();
  const best=S.tennis?.best||0;
  const friend=tfChoices();
  const occupied=!!tfWatch()||TF.join||TF.offer;
  const levels=occupied?'':Object.entries(TN_LEVELS).map(([id,l])=>'<button class="btn mint" data-a="tnGo:'+id+'">'+l.label+'</button>').join('');
  openPanel(`<div class="who" style="--c:#ffd45c">🎾 Coach Sunny</div>
    <p class="line">${occupied?'🎾 First to 5!':'🎾 Pick a level and play to 5!'} ${best?'Your best rally is '+best+'.':''}</p>
    <div class="row">${levels}${friend}<button class="btn white" data-a="close">Maybe later</button></div>`,{bottom:true});
}
function tnHud(){let h=$('tnHud');if(h)return h;
  h=document.createElement('div');h.id='tnHud';h.hidden=true;
  h.innerHTML='<b id="tnTxt" aria-live="polite"></b><span id="tnCue"></span><button class="btn white" id="tnAim"></button><button class="btn white" id="tnStop" aria-label="Stop playing tennis">✋ Stop</button>';
  $('left').insertBefore(h,$('tasks'));
  $('tnAim').onclick=tnAimNext;
  $('tnStop').onclick=()=>{audioInit();SFX.tap();if(TN.friend){tfLeave();toast('🎾 Thanks for playing! 👋',3);}else tnStop('stop');};
  return h;
}
function tnAimNext(){
  if(!TN.on)return;
  audioInit();SFX.tap();TN.aim=(TN.aim+1)%3;tnAimLabel();
}
function tnAimLabel(){
  const direction=['Centre','Left','Right'][TN.aim];
  $('tnAim').textContent='Aim: '+direction+(TOUCHY?'':' (Q)');
}
function tnAimZ(){
  return [0,-2.5,2.5][TN.aim]*(TN.friend&&TF.side===1?-1:1);
}
addEventListener('keydown',e=>{
  if(e.code==='KeyQ'&&!e.repeat&&TN.on&&!UI.open&&!fading&&!CUT){
    e.preventDefault();tnAimNext();
  }
});
function tnCue(text){
  const cue=$('tnCue');
  if(cue.textContent!==text)cue.textContent=text;
}
function tnHudUpd(){
  const t=$('tnTxt');
  if(t&&TN.score&&!TN.friend)t.textContent='You '+TN.score[0]+' – '+TN.score[1]+' Sunny'+(TN.result?' · '+TN.result:'');
}
/* your racket and arm in front of you (first person), only while you play */
function tnRacket(){
  const lk=lookToPerson(S.look),look=lk.sleeve+'|'+lk.skin;
  if(TN.rk&&TN.rk.userData.look===look)return TN.rk;
  if(TN.rk){camera.remove(TN.rk);TN.rk.traverse(o=>{if(o.geometry)o.geometry.dispose();});}
  const g=new THREE.Group(),r=new THREE.Group();
  g.userData.look=look;g.add(r);racket(r,'#ff7aa8');r.rotation.set(-.35,0,.35);
  box(g,.11,.56,.11,lk.sleeve,.15,-.3,.075,{rz:.59,center:true,ol:.008});box(g,.1,.11,.1,lk.skin,0,-.03,0,{center:true,ol:.008});
  g.traverse(o=>{o.castShadow=false;o.receiveShadow=false;});if(camera.parent!==scene)scene.add(camera);camera.add(g);g.visible=false;TN.rk=g;return g;}
function tnShow(on){tnHud().hidden=!on;$('tnStop').hidden=false;
  $('tnAim').hidden=$('tnCue').hidden=!on;
  if(on){TN.aim=0;tnAimLabel();tnCue('🎾 Get ready');}
  if(TN.rk)TN.rk.visible=on;
  TN.hot=false;
  if(!on){$('act').classList.remove('hot');TN.ball.visible=TN.sh.visible=false;tnFx(0);}
  tnHudUpd();
}
function tnStart(level){if(TN.on||CUR.id!=='beach'||!TN.C||tfWatch())return;
  if(TF.offer||TF.join||TF.replay)tfLeave();
  TN.level=TN_LEVELS[level]||TN_LEVELS.easy;TN.levelId=TN_LEVELS[level]?level:'easy';
  fade(()=>{if(CUR.id!=='beach')return;const [x,z]=tnW(-THL-.9,0);P.x=x;P.z=z;P.yaw=-Math.PI/2;P.pitch=-.06;P.sit=null;
    const C=TN.C;[C.x,C.z]=tnW(THL+.7,0);C.path=[];C.sw=0;TN.cx=C.x;TN.cz=C.z;
    TN.on=true;TN.st='wait';TN.t=2.2;TN.n=0;TN.sq=0;TN.score=[0,0];TN.result='';TN.seed=Math.floor(realMs());TN.b=null;TN.sw=TN.fs=TN.s=0;TN.fb=0;TN.best0=tnS().best||0;TN.newB=false;tnRacket();tnShow(true);
    toast(TOUCHY?'🎾 Here comes the ball! Tap 🎾 when it is close to you.':'🎾 Here comes the ball! Press E (or click) when it is close to you.',2.2);});}
function tnStop(why){if(!TN.on)return;TN.on=false;TN.st='';TN.b=null;tnShow(false);const C=TN.C,[ix,iz]=tnW(TN_IDLE[0],TN_IDLE[1]);
  if(why==='gone'){C.x=ix;C.z=iz;C.path=[];}else if(why!=='friend')C.path=[tnW(1.4,-5.7),tnW(-1.4,-5.7),[ix,iz]];
  const b=tnS().best||0;change();
  if(why==='stop')toast('🎾 Thanks for playing! '+(b?'Your best rally: '+b+' 🏆':'Come back soon! 👋'),3.4);
  else if(why==='off')toast('🎾 You walked off the court. Come back and play again soon! 👋',3.4);
  else if(why==='done'){
    const [you,sunny]=TN.score,won=you>sunny,t=tnS(),paid=won&&t.c!==S.day;
    addXP('sport',6);
    if(paid){t.c=S.day;S.coins+=5;SFX.coin();}
    change();
    const line=won?`You beat me ${you} – ${sunny}! 🏆 What a smash!`:`I won ${sunny} – ${you} this time. You played great! 💪`;
    openPanel(`<div class="who" style="--c:#ffd45c">🎾 Coach Sunny</div><p class="line">${line}</p>
      ${paid?'<p class="note" style="text-align:center">+5 🪙 for your first win today!</p>':''}
      <div class="row"><button class="btn mint" data-a="tnGo:${TN.levelId}">🎾 Play again</button><button class="btn white" data-a="close">Bye bye!</button></div>`,{bottom:true});
  }
}
function tnSwing(){if(!TN.on||TN.sw>0)return;TN.sw=TN.friend?.42:TN.level.buffer;TN.fs=0;SFX.swish();}
/* a ball flight from (x0,y0,z0) that lands at (x1,z1) after flying up to height H */
function tnLaunch(x0,y0,z0,x1,z1,H){H=Math.max(H,y0+.3);const vy=Math.sqrt(2*TGV*(H-y0)),T=vy/TGV+Math.sqrt(2*(H-TBR)/TGV);
  TN.b={x0,y0,z0,x:x0,y:y0,z:z0,called:false,vx:(x1-x0)/T,vy,vz:(z1-z0)/T,t:0,tl:T,bn:0};}
function tnBall(dt){const b=TN.b;if(!b)return;b.t+=dt;
  while(b.t>=b.tl){const t=b.tl,vy=(TGV*t-b.vy)*.62;b.x0+=b.vx*t;b.z0+=b.vz*t;b.y0=TBR;b.vx*=.8;b.vz*=.8;b.t-=t;b.bn++;
    if(vy<.4){b.vy=0;b.tl=1e9;}else{b.vy=vy;b.tl=2*vy/TGV;TN.sq=.12;if(CUR.id==='beach')SFX.bounce();}}
  const t=b.t;b.x=b.x0+b.vx*t;b.y=Math.max(TBR,b.y0+b.vy*t-.5*TGV*t*t);b.z=b.z0+b.vz*t;}
/* Sunny bounces it a few steps ahead, aiming away from the player on higher levels. */
function tnToYou(x0,y0,z0){
  const level=TN.level,q=mfRand(TN.seed,...TN.score,TN.n,'serve');
  const u=tnU(P.x),v=tnV(P.z),lu=clamp(u+3,-THL+1,-2);
  const open=Math.abs(v)<.2?(q<.5?-1:1):-Math.sign(v);
  const target=TN.levelId==='easy'?v+(q*2-1)*level.spread:open*level.spread;
  // Aim for the lane at racket height, accounting for travel after the bounce.
  const lv=lerp(tnV(z0),target,(lu-tnU(x0))/(u-tnU(x0)));
  const [x1,z1]=tnW(lu,clamp(lv,-THW+.5,THW-.5));
  tnLaunch(x0,y0,z0,x1,z1,level.arc);TN.st='toP';TN.C.sw=.4;SFX.hit();
}
function tnReach(){
  if(TN.friend){
    const m=TF.display;
    return !!m&&m.w<5&&m.e<5&&m.to===TF.side&&TF.hit?.n!==m.n&&
      Math.abs(realMs()-m.at-TF_CONTACT)<=TF_WINDOW&&Math.abs(tnU(P.x)-tfX(m,(realMs()-m.at)/TF_FLIGHT))<=2.8&&Math.abs(tnV(P.z)-m.z)<=1.65;
  }
  const b=TN.b;if(!TN.on||!b||TN.st!=='toP')return false;const du=b.x-P.x;return tnU(b.x)<0&&du>-TN.level.back&&du<TN.level.front&&Math.abs(b.z-P.z)<TN.level.reach&&b.y<2.6;}
function tnHit(){const b=TN.b,du=b.x-P.x,q=clamp(1-Math.abs(du-.8)/1.6-Math.abs(b.z-P.z)/2.4,0,1),great=q>.5,x=b.x,y=b.y,z=b.z;
  TN.n++;TN.sw=0;TN.fs=.36;TN.sq=.12;SFX.hit();const q2=mfRand(TN.seed,...TN.score,TN.n,'return');const [x1,z1]=tnW(5.8+q2,tnAimZ());tnLaunch(x,Math.max(y,.8),z,x1,z1,great?2.5:3);TN.st='toC';
  /* the coach runs to where the ball will be just after its bounce */
  const B=TN.b;TN.cx=x1+B.vx*.8*.42+.35;TN.cz=z1+B.vz*.8*.42-.45;
  floatText(String(TN.n),x,y+.55,z,{h:great?.62:.5});if(great||TN.n%3===0)setTimeout(()=>{if(TN.on&&TN.C)floatText(pick(['👏 Nice!','⭐ Great shot!','🌟 Super!','💪 Yes!']),TN.C.x,2.45,TN.C.z,{h:.42});},250);
  tnReward();tnHudUpd();}
/* Preserve best rally and the existing daily Sports XP cap. */
function tnReward(){const t=tnS(),n=TN.n;if(t.d!==S.day){t.d=S.day;t.xp=0;}
  const xp=k=>{k=Math.min(k,TN_XP-(t.xp||0));if(k>0){t.xp=(t.xp||0)+k;addXP('sport',k);}};
  xp(1);if(n%5===0){xp(3);SFX.yay();floatText('🎉 '+n+'!',P.x-Math.sin(P.yaw)*2,2,P.z-Math.cos(P.yaw)*2,{h:.6});}
  if(n>(t.best||0))t.best=n;
  if(n>TN.best0&&n>=3&&!TN.newB){TN.newB=true;toast('🏆 New best rally: '+n+'!',2);change();}
}
function tnPoint(won){
  const score=++TN.score[won?0:1];
  TN.st=score===5?'result':'miss';TN.t=score===5?2:1.45;TN.n=0;
  if(score===5){
    TN.result=won?'🏆 You win!':'🏆 Sunny wins!';
    tnWinner(won?P:TN.C);
  }else{
    if(won)SFX.yay();else SFX.aww();
    toast(won?'🎾 Your point!':'🎾 Point to Sunny.',1.4);
  }
  tnHudUpd();
}
function tnWinner(winner){
  if(winner)floatText('🏆',winner.x,2.25,winner.z,{h:.65,life:2});
  TN.C.p.wave=1.2;SFX.yay();
}
/* Optional rally visuals. Each player's own rally keeps its own rules and score. */
function tnStamp(){if(CUR.id!=='beach'||!TN.on||TN.friend)return null;const p=TN.C.p,r=p.root,a=p.arms[0],B=TN.ball;
  return [TN.s,r.position.x,r.position.z,r.rotation.y,a.rotation.x,a.rotation.z,...(B.visible?B.position.toArray():[])].map(v=>Math.round(v*100)/100);}
function tnRead(a,v){a.tn=a.loc==='beach'&&Array.isArray(v)&&(v.length===6||v.length===9)&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<100)?v:null;}
function tnPeerRacket(a,p,vis){const on=vis&&CUR.id==='beach'&&(a.tn||a.tf?.m||a.tf?.j&&MP.peers.get(a.tf.j)?.tf?.m?.g===a.peer);if(on){if(!p.trk){const g=p.trk=new THREE.Group();racket(g,'#ff7aa8');g.position.set(0,-.56,.03);g.rotation.x=Math.PI-.7;p.arms[0].add(g);}
    const s=clamp(a.tn?.[0]??a.tf?.s??0,0,1);p.arms[0].rotation.set(-.65-Math.sin(s*Math.PI*.72)*1.6,-.35*s,.43-1.8*s);}
  if(p.trk)p.trk.visible=!!on;}
function tnWatch(dt,L,C){let a=null;for(const p of MP.peers.values())if(p.tn&&(!a||p.peer<a.peer))a=p;if(!a)return false;
  const [,x,z,ry,ax,az,bx,by,bz]=a.tn,R=C.p.root,r=R.position,k=TN.watch===a.peer?Math.min(1,dt*18):1,mv=Math.hypot(x-r.x,z-r.z)>.04;
  TN.watch=a.peer;r.set(lerp(r.x,x,k),0,lerp(r.z,z,k));R.rotation.y=angLerp(R.rotation.y,ry,k);animPerson(C.p,dt,mv,1.4);C.p.arms[0].rotation.x=ax;C.p.arms[0].rotation.z=az;
  TN.cc.cx=TN.tk.x=L.ox+r.x;TN.cc.cz=TN.tk.z=L.oz+r.z;
  const B=TN.ball,show=bx!==undefined;if(show){const f=B.visible?k:1;B.position.set(lerp(B.position.x,bx,f),lerp(B.position.y,by,f),lerp(B.position.z,bz,f));B.scale.setScalar(1);
    TN.sh.position.set(B.position.x,.05,B.position.z);TN.sh.scale.setScalar(1+B.position.y*.18);}
  B.visible=TN.sh.visible=show;return true;}
/* Tennis uses the same optional room presence as football, dance and darts.
   The west player owns score and stroke history. An east return is a request
   for one stroke number, so repeated presence updates cannot score twice. */
const TF={offer:0,join:'',match:null,hit:null,seen:0,side:-1};
const TF_FLIGHT=2300,TF_CONTACT=1870,TF_WINDOW=310,TF_GRACE=650,TF_BOUNCE=.71;
function tfNear(){return Math.abs(tnU(P.x))<15&&Math.abs(tnV(P.z))<9;}
function tfStamp(){
  if(CUR.id!=='beach')return null;
  if(!TF.offer&&!TF.join&&!TF.match)return null;
  return {o:TF.offer||null,j:TF.join||null,m:TF.match,h:TF.hit,s:Math.round(TN.s*100)/100};
}
function tfRead(a,v){
  a.tf=null;
  if(a.loc!=='beach'||!v||typeof v!=='object')return;
  const {o,j,m,h,s}=v;
  const id=x=>typeof x==='string'&&x.length>0&&x.length<=128;
  const int=(x,max)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
  const now=realMs(),time=x=>int(x,now+6000)&&x>now-86400000;
  const lane=x=>Number.isFinite(x)&&Math.abs(x)<=3;
  const match=m&&id(m.g)&&time(m.id)&&time(m.at)&&int(m.n,100000)&&int(m.to,1)&&
    int(m.w,5)&&int(m.e,5)&&lane(m.from)&&lane(m.z)&&Number.isFinite(m.u)&&Math.abs(m.u)<=12&&Number.isFinite(m.y)&&m.y>=TBR&&m.y<=3;
  const hit=h&&time(h.id)&&time(h.at)&&int(h.n,100000)&&lane(h.z);
  a.tf={o:time(o)?o:0,j:id(j)?j:'',m:match?m:null,h:hit?h:null,s:Number.isFinite(s)?clamp(s,0,1):0};
}
function tfHosts(){
  return [...MP.peers.values()].filter(a=>a.tf?.o&&!a.tf.j&&!a.tf.m)
    .sort((a,b)=>a.tf.o-b.tf.o||a.peer.localeCompare(b.peer));
}
function tfChoices(){
  if(!MP.grp)return '';
  if(tfWatch())return '<p class="note">👀 A match is on! Watch from the sideline.</p>';
  if(TF.offer||TF.join||TF.replay)return '<button class="btn white" data-a="tfLeave">Cancel match</button>';
  const hosts=tfHosts();
  const a=hosts[0];TF.host=a?.peer||'';
  return a?'<button class="btn mint" data-a="tfJoin">🎾 Join '+esc(a.nm||'friend')+'</button>':
    '<button class="btn white" data-a="tfHost">🎾 Play a friend</button>';
}
function tfRequest(host){
  if(!MP.grp||!MP.me||TN.on||tfWatch()||!tfNear())return;
  TF.rematch=null;
  if(host){if(!MP.peers.get(host)?.tf?.o)return;TF.join=host;}
  else TF.offer=Math.floor(realMs());
  closePanel();
  toast(host?'🎾 Joining the match…':'🎾 Waiting for a friend. Ask them to talk to Sunny.',4);
}
function tfLeave(friendLeft=false){
  if(friendLeft&&TN.friend&&!TF.finish)toast('🎾 Your friend left the match. 👋',3);
  Object.assign(TF,{offer:0,join:'',match:null,hit:null,side:-1,seen:0,ended:0,finish:null,replay:null,bounce:0,display:null});
  if(TN.friend){TN.friend=false;tnStop(CUR.id==='beach'?'friend':'gone');}
}
function tfEnd(){
  const {m,west,host,guest}=TF.finish;
  const side=TF.side,won=side===0?m.w===5:m.e===5;
  TF.rematch={side,host,guest,id:m.id};
  tfLeave();
  addXP('sport',6);
  const t=tnS(),paid=won&&t.fc!==S.day;
  if(won)t.w=(t.w||0)+1;
  if(paid){t.fc=S.day;S.coins+=5;SFX.coin();}
  change();
  const winner=m.w===5?west:guest.name;
  const score=Math.max(m.w,m.e)+' – '+Math.min(m.w,m.e);
  openPanel(`<div class="who" style="--c:#ffd45c">🎾 Coach Sunny</div>
    <p class="line">What a match! ${esc(winner)} won ${score}! 🏆</p>
    ${paid?'<p class="note" style="text-align:center">+5 🪙 for your first friend win today!</p>':''}
    <div class="row"><button class="btn mint" data-a="tfAgain">🎾 Play again</button><button class="btn white" data-a="close">Bye bye!</button></div>`,{bottom:true});
}
function tfAgain(){
  const r=TF.rematch;
  closePanel();
  if(!r||!MP.grp||CUR.id!=='beach'||!tfNear()||TN.on)return;
  const other=MP.peers.get(r.side===0?r.guest.peer:r.host);
  if(other?.loc!=='beach'){toast('🎾 Your friend left the match. 👋',3);return;}
  TF.replay=r;
  if(r.side===0)TF.offer=Math.max(Math.floor(realMs()),r.id+1);
  toast('🎾 Waiting for your friend to play again!',3);
}
function tfWatch(){
  let best=null;
  for(const a of MP.peers.values()){
    const m=a.tf?.m;
    if(m&&(m.g===MP.me?TF.join:MP.peers.get(m.g)?.tf?.j)===a.peer&&(!best||m.id<best.m.id))best={a,m};
  }
  return best;
}
function tfEnter(side){
  if(CUR.id!=='beach'||TN.on||TF.entering)return;
  TF.entering=true;closePanel();
  fade(()=>{
    TF.entering=false;
    if(CUR.id!=='beach'||(!TF.match&&!TF.join))return;
    TF.side=side;
    const dir=side?1:-1;
    if(P.ride)stopRide();
    [P.x,P.z]=tnW(dir*(THL+.9),0);P.yaw=dir*Math.PI/2;P.pitch=-.06;P.sit=null;
    Object.assign(TN,{friend:true,on:true,st:'',n:0,sw:0,fs:0,s:0,sq:0,b:null,calledStroke:0});
    tnRacket();tnShow(true);SFX.whistle();
    toast('🎾 First to 5! '+(TOUCHY?'Tap 🎾':'Press E')+' when it says Hit!',3);
  });
}
function tfStroke(m,to,at,z,from=0,u=to?-9.2:9.2,y=1){
  const jitter=mfRand(m.id,m.n,to)*.36-.18;
  Object.assign(m,{to,at:Math.floor(at),u,y,from,z:clamp(z+jitter,-3,3),n:m.n+1});
}
function tfHeight(m,t){
  if(t>=TF_BOUNCE)return TBR+.93*Math.sin(Math.PI*(t-TF_BOUNCE)/(1-TF_BOUNCE));
  const q=t/TF_BOUNCE;
  return lerp(m.y,TBR,q)+2.25*4*q*(1-q);
}
function tfX(m,t){return lerp(m.u,m.to?11.3:-11.3,t);}
function tfZ(m,t){return lerp(m.from,m.z,clamp(t/TF_BOUNCE,0,1));}
function tfSwing(m){
  if(!m||m.w===5||m.e===5||m.to!==TF.side)return;
  const at=Math.floor(realMs()),age=at-m.at;
  if(Math.abs(age-TF_CONTACT)>TF_WINDOW||Math.abs(tnV(P.z)-m.z)>1.65)return;
  TF.hit={id:m.id,n:m.n,at,z:tnAimZ()};
  TN.sw=0;TN.fs=.36;TN.sq=.12;SFX.hit();
}
function tfAdvance(m,now){
  const h=m.to?MP.peers.get(m.g)?.tf?.h:TF.hit;
  if(h&&h.id===m.id&&h.n===m.n&&Math.abs(h.at-m.at-TF_CONTACT)<=TF_WINDOW&&h.at<=now+200){
    const t=(h.at-m.at)/TF_FLIGHT;
    tfStroke(m,1-m.to,h.at,h.z,tfZ(m,t),tfX(m,t),tfHeight(m,t));
  }else if(now>=m.at+TF_FLIGHT+TF_GRACE){
    if(m.to)m.w++;else m.e++;
    tfStroke(m,1-m.to,now+950,0,0);
  }
}
function tfFrame(dt){
  if(!TF.finish&&(!MP.grp||!MP.me||!tfNear())){
    if(TF.offer||TF.join||TF.match||TF.replay)tfLeave(!MP.grp||!MP.me);
    return false;
  }
  const now=realMs(),watching=tfWatch();
  const replay=TF.replay;
  if(replay){
    const peer=MP.peers.get(replay.side===0?replay.guest.peer:replay.host);
    if(peer?.loc!=='beach')tfLeave();
    else if(replay.side===1&&!TF.join&&peer.tf?.o>replay.id&&!peer.tf.m){
      TF.join=replay.host;TF.offer=peer.tf.o;
    }
  }
  if(TN.friend&&TF.finish&&now-TF.ended>=2000){tfEnd();return false;}
  if(TF.offer&&!TF.join&&!TF.match&&!TN.on&&!watching){
    let guest=null;
    for(const a of MP.peers.values())
      if(a.tf?.j===MP.me&&(!replay||(a.peer===replay.guest.peer&&a.tf.o===TF.offer))&&
        (!guest||a.peer<guest.peer))guest=a;
    if(guest){
      TF.match={id:TF.offer,g:guest.peer,n:0,w:0,e:0};
      tfStroke(TF.match,1,now+2300,0,0);tfEnter(0);
    }
  }
  const m=TF.finish?.m||TF.match||watching?.m;
  if(TF.join&&watching?.a.peer===TF.join&&!TN.on){
    if(m.g===MP.me)tfEnter(1);
    else{tfLeave();toast('🎾 The court is full. You can watch from the sideline.',3);}
  }
  if(TF.join&&!TN.friend&&!MP.peers.get(TF.join)?.tf?.o)tfLeave();
  if(TF.match){
    const other=watching;
    if(other&&(other.m.id<m.id||(other.m.id===m.id&&other.a.peer<MP.me))){tfLeave();return false;}
    if(!TF.finish&&MP.peers.get(TF.match.g)?.tf?.j!==MP.me){tfLeave(true);return false;}
    if(m.w<5&&m.e<5)tfAdvance(m,now);
  }
  if(TN.friend&&TF.side===1&&!TF.finish&&(watching?.a.peer!==TF.join||m?.g!==MP.me)){
    tfLeave(true);return false;
  }
  if(!m||(!TN.friend&&(!tfNear()||TN.on))){TF.display=null;return false;}
  TF.display=m;
  const h=tnHud(),end=m.w===5||m.e===5,age=now-m.at;
  h.hidden=false;$('tnStop').hidden=!TN.friend;
  $('tnAim').hidden=$('tnCue').hidden=!TN.friend||end;
  if(TF.seen!==m.id||TF.w!==m.w||TF.e!==m.e||TF.viewSide!==TF.side){
    TF.seen=m.id;TF.w=m.w;TF.e=m.e;TF.viewSide=TF.side;
    const west=TF.match?'You':dnNm(watching?.a.nm||'West'),east=m.g===MP.me?'You':dnNm(MP.peers.get(m.g)?.nm||'East');
    const winner=m.w===5?west:east;
    $('tnTxt').textContent=west+' '+m.w+' – '+m.e+' '+east+(end?' · 🏆 '+(winner==='You'?'You win!':winner+' wins!'):'');
  }
  const host=TF.finish?.host||(TF.side===0?MP.me:watching?.a.peer);
  if(end&&(TF.celebrated!==m.id||TF.celebratedHost!==host)){
    TF.celebrated=m.id;TF.celebratedHost=host;
    const winner=m.w===5?host:m.g;
    const p=winner===MP.me?P:MP.peers.get(winner);
    const [x,z]=tnW(m.w===5?-THL-.9:THL+.9,0);
    tnWinner(p?{x:p.x,z:p.z}:{x,z});
  }
  if(end&&TN.friend&&!TF.finish){
    TF.ended=now;
    const host=TF.side===0?MP.me:TF.join;
    const west=TF.side===0?S.name:MP.peers.get(host)?.nm;
    const guest={peer:m.g,name:(TF.side===1?S.name:MP.peers.get(m.g)?.nm)||'East'};
    TF.finish={m,host,west:west||'West',guest};

  }
  const B=TN.ball,show=!end&&age>=0&&age<TF_FLIGHT;
  B.visible=TN.sh.visible=show;
  if(show){
    const t=age/TF_FLIGHT;
    if((TF.bounce!==m.n||TF.bounceMatch!==m.id)&&t>=TF_BOUNCE){
      TF.bounce=m.n;TF.bounceMatch=m.id;TN.sq=.12;if(t<TF_BOUNCE+.075)SFX.bounce();
    }
    B.position.set(TCX+tfX(m,t),tfHeight(m,t),TCZ+tfZ(m,t));
    tnSquash(dt);
    TN.sh.position.set(B.position.x,.05,B.position.z);
  }
  if(TN.friend){
    const side=TF.side?1:-1;
    const u=tnU(P.x);
    if(!end&&(u*side<0||u*side>12.5||Math.abs(tnV(P.z))>5.4)){tfLeave();return false;}
    const incoming=!end&&m.to===TF.side;
    if(incoming&&age>=0&&age<TF_CONTACT&&!UI.open&&!fading&&!CUT&&!AW.on&&!NET.lost&&!tnMoveInput())
      tnSlide(m.z,dt);
    const hot=tnReach();
    tnCue(hot?(TOUCHY?'🎾 Tap now!':'🎾 Hit now! (E)'):
      incoming?(age<TF_CONTACT+TF_WINDOW?'🎾 Get ready':'🎾 Next point'):'🎾 Watch the return');
    if(hot&&TN.calledStroke!==m.n){
      TN.calledStroke=m.n;
      const [x,z]=tnW(tfX(m,age/TF_FLIGHT),m.z);
      floatText('🎾 Hit!',x,B.position.y+.45,z,{h:.32,life:.45});
    }
    if(hot!==TN.hot){TN.hot=hot;$('act').classList.toggle('hot',hot);}
    if(TN.sw>0&&hot&&!UI.open&&!fading&&!CUT&&!AW.on&&!NET.lost)tfSwing(m);
    tnSwingPose(dt);
  }
  return true;
}

function tnBuildFx(L){
  const trail=Array.from({length:5},(_,i)=>{
    const g=new THREE.Group();
    sph(g,.068-i*.009,i<2?'#d8f03c':'#fff2dc',0,0,0,{ws:5,hs:3,ol:false});
    g.visible=false;g.userData.keep=1;L.g.add(g);return g;
  });
  const aim=new THREE.Group();
  for(const z of [-.25,.25])box(aim,.66,.013,.045,'#fff2dc',0,0,z,{ol:false});
  for(const x of [-.33,.33])box(aim,.045,.013,.5,'#fff2dc',x,0,0,{ol:false});
  bake(aim,false);aim.visible=false;aim.userData.keep=1;L.g.add(aim);
  TN.fx={trail,aim,len:0,t:0,puff:0};
}
function tnFx(dt){
  const fx=TN.fx,B=TN.ball;
  if(!fx)return;
  fx.aim.visible=TN.on&&(TN.friend?!!TF.display&&TF.display.w<5&&TF.display.e<5:TN.st!=='result');
  if(fx.aim.visible){
    const dir=TN.friend&&TF.side===1?-1:1;
    fx.aim.position.set(TCX+dir*6.2,.055,TCZ+tnAimZ());
  }
  if(!B.visible){
    for(const g of fx.trail)g.visible=false;
    fx.len=0;fx.t=0;
  }else if((fx.t+=dt)>=.045){
    fx.t=0;
    const dots=fx.trail;
    if(fx.len&&dots[0].position.distanceToSquared(B.position)>7)fx.len=0;
    for(let i=dots.length-1;i>0;i--)dots[i].position.copy(dots[i-1].position);
    dots[0].position.copy(B.position);
    fx.len=Math.min(dots.length,fx.len+1);
    for(let i=1;i<dots.length;i++)dots[i].visible=i<fx.len;
  }
  if(B.visible&&TN.sq>0&&B.position.y<.35&&fx.puff<=0){
    floatText('· ·',B.position.x+LOC.beach.ox,.16,B.position.z+LOC.beach.oz,{h:.2,life:.24});
    fx.puff=.26;
  }
  fx.puff=Math.max(0,fx.puff-dt);
}
function tnSquash(dt){
  TN.sq=Math.max(0,TN.sq-dt);
  const q=TN.sq/.12;TN.ball.scale.set(1+.3*q,1-.35*q,1+.3*q);
}
function tnSwingPose(dt){
  /* your racket: get ready while the swing is on, then follow through */
  if(TN.sw>0){TN.sw-=dt;if(TN.sw<=0)TN.fs=.36;TN.s+=(.45-TN.s)*Math.min(1,dt*25);}
  else if(TN.fs>0){TN.fs-=dt;TN.s+=((TN.fs>.22?1:0)-TN.s)*Math.min(1,dt*(TN.fs>.22?30:9));}else TN.s+=(0-TN.s)*Math.min(1,dt*9);
  if(TN.rk){const g=TN.rk,s=TN.s,k=clamp(camera.aspect/1.25,.5,1);g.scale.setScalar(.7+.2*k);g.position.set((.6-.7*s)*k+(1-k)*.3*(1-s),-.66+.12*Math.sin(s*Math.PI)-(1-k)*.24*(1-s),-.9-.1*s);g.rotation.set(-.45*s,.5*s,.1+s);}}
function tnMoveInput(){
  const K=IN.keys,J=IN.joy;
  return (J.id!==null&&Math.hypot(J.x,J.y)>.15)||K.KeyW||K.KeyA||K.KeyS||K.KeyD||K.ArrowUp||K.ArrowDown;
}
function tnSlide(lane,dt){
  const z=tnW(0,lane)[1],e=z-P.z;
  if(Math.abs(e)>.15)[P.x,P.z]=collideXZ(P.x,P.z+Math.sign(e)*Math.min(Math.abs(e),1.9*dt),.3,CUR,solids());
}
function updTennis(dt){const C=TN.C;if(!C)return;const L=LOC.beach;
  const wasWatching=!!TF.display;
  if(tfFrame(dt)){
    if(!wasWatching){
      [C.x,C.z]=tnW(0,5.55);C.sw=0;
      C.p.root.position.set(TCX,0,TCZ+5.55);C.p.root.rotation.y=Math.PI;
      TN.cc.cx=TN.tk.x=C.x;TN.cc.cz=TN.tk.z=C.z;
      C.path=[tnW(-10,5.5),tnW(-10,-5.7),tnW(...TN_IDLE)];
    }
    const m=TF.display;
    if(TF.cheerMatch!==m.id||TF.cheerHost!==(TF.side===0?MP.me:TF.join||tfWatch()?.a.peer)){
      TF.cheerMatch=m.id;TF.cheerHost=TF.side===0?MP.me:TF.join||tfWatch()?.a.peer;TF.cheerScore=0;
    }
    if(m.w+m.e>TF.cheerScore){TF.cheerScore=m.w+m.e;C.p.wave=1.2;}
    animPerson(C.p,dt,false);
    tnFx(dt);return;
  }
  if(!TN.on&&$('tnHud')&&$('tnStop').hidden)tnShow(false);
  if(!TN.on&&tnWatch(dt,L,C)){tnFx(dt);return;}if(TN.watch&&!TN.on)TN.ball.visible=TN.sh.visible=false;TN.watch=null;
  /* Coach Sunny walks about; while you play she runs to the ball */
  let tx=C.x,tz=C.z;if(C.path.length)[tx,tz]=C.path[0];else if(TN.on){tx=TN.cx;tz=TN.cz;}
  const dx=tx-C.x,dz=tz-C.z,d=Math.hypot(dx,dz),mv=d>.05;
  if(mv){const k=Math.min(d,(TN.on?TN.level.speed:2.2)*dt);C.x+=dx/d*k;C.z+=dz/d*k;}else if(C.path.length)C.path.shift();
  C.face=(mv&&!TN.on)?Math.atan2(dx,dz):Math.atan2(P.x-C.x,P.z-C.z);
  C.p.root.position.set(C.x-L.ox,0,C.z-L.oz);C.p.root.rotation.y=angLerp(C.p.root.rotation.y,C.face,Math.min(1,dt*8));animPerson(C.p,dt,mv,TN.on?1.4:1);
  const arm=C.p.arms[0];if(C.sw>0){C.sw-=dt;const s=1-Math.max(0,C.sw)/.4;arm.rotation.x=-.4-Math.sin(s*Math.PI)*1.3;arm.rotation.z=.9-s*1.8;}else{arm.rotation.x=TN.on?-.55:-.25;arm.rotation.z*=.8;}
  TN.cc.cx=C.x;TN.cc.cz=C.z;TN.tk.x=C.x;TN.tk.z=C.z;
  if(!TN.on){tnFx(dt);return;}
  tnSwingPose(dt);
  const b=TN.b,hot=tnReach();
  tnCue(hot?(TOUCHY?'🎾 Tap now!':'🎾 Hit now! (E)'):
    TN.st==='toC'?'🎾 Watch the return':'🎾 Get ready');
  if(hot&&!b.called){b.called=true;floatText('🎾 Hit!',b.x,b.y+.45,b.z,{h:.32,life:.45});}
  if(hot!==TN.hot){TN.hot=hot;$('act').classList.toggle('hot',hot);}
  /* the ball (also while the coach bounces it before she hits) */
  let bx=0,by=0,bz=0,show=!!b;if(b){bx=b.x;by=b.y;bz=b.z;}
  else if(TN.st==='wait'&&TN.t<.55){show=true;bx=C.x-.3;bz=C.z+.35;const u=TN.t/.55;by=TBR+.9*Math.abs(Math.cos(u*Math.PI));if(u<.5&&!TN.fb){TN.fb=1;SFX.bounce();}}
  TN.ball.visible=TN.sh.visible=show;if(show){TN.ball.position.set(bx-L.ox,by,bz-L.oz);for(const m of TN.ball.children)m.rotation.x+=dt*9;tnSquash(dt);
    TN.sh.position.set(bx-L.ox,.05,bz-L.oz);const hs=1+by*.18;TN.sh.scale.set(hs,hs,hs);TN.sh.material.opacity=Math.max(.1,.3-by*.06);}
  tnFx(dt);
  if(UI.open||fading||CUT||TUT||DTUT||AW.on||NET.lost)return;
  const pu=tnU(P.x),pv=tnV(P.z);if(pu<-12.5||pu>.3||Math.abs(pv)>THW+1.3){tnStop('off');return;}
  /* a gentle helper: if you stand still, you slide over to the ball and look at it */
  const K=IN.keys;
  if(TN.levelId==='easy'&&TN.st==='toP'&&b&&b.vx<-.5&&!tnMoveInput())
    tnSlide(tnV(b.z+b.vz*(P.x-b.x)/b.vx),dt);
  if((TN.st==='toP'||TN.st==='wait')&&IN.look.id===null&&!K.ArrowLeft&&!K.ArrowRight){const fx=b?b.x:C.x,fz=b?b.z:C.z;if(fx-P.x>3)P.yaw=angLerp(P.yaw,Math.atan2(-(fx-P.x),-(fz-P.z)),Math.min(1,dt*1.6));if(Math.abs(P.pitch+.06)>.35)P.pitch=lerp(P.pitch,-.06,Math.min(1,dt*2));}
  tnBall(dt);
  if(TN.st==='wait'){TN.cx=L.ox+TCX+THL+.7;TN.cz=L.oz+TCZ+clamp(pv*.4,-2,2);TN.t-=dt;if(TN.t<=0){TN.fb=0;tnToYou(C.x-.3,1.0,C.z+.35);}}
  else if(TN.st==='toP'){TN.cx=L.ox+TCX+THL+.7;if(TN.sw>0&&tnReach())tnHit();else if(b.bn>=2||b.x<P.x-1.1||tnU(b.x)<-THL-3.5)tnPoint(false);}
  else if(TN.st==='toC'){if(b.bn>=1&&b.t>=.26){
    const fault=mfRand(TN.seed,...TN.score,TN.n,'coach')<TN.level.fault;
    const reach=2.65;
    if(!fault&&Math.hypot(C.x-b.x,C.z-b.z)<reach)tnToYou(b.x,Math.max(b.y,.9),b.z);
    else if(b.bn>=2||b.t>=.58)tnPoint(true);
  }}
  else if(TN.st==='miss'){if(b&&(tnU(b.x)<-12.2||Math.abs(tnV(b.z))>6.2||b.vy===0))TN.b=null;TN.t-=dt;if(TN.t<=0){TN.st='wait';TN.t=.9;TN.b=null;}}
  else if(TN.st==='result'){TN.b=null;TN.t-=dt;if(TN.t<=0)tnStop('done');}}

/* ---- the park fountain ---- */
let CURTAIN=null,JET=null,FTN=null;
function streakTex(up){const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d');x.fillStyle='rgba(255,255,255,.28)';x.fillRect(0,0,64,256);
  for(let i=0;i<30;i++){const px=Math.random()*64,w=2+Math.random()*5,len=40+Math.random()*110,py=Math.random()*256;
    for(const off of[0,-256,256]){const g=x.createLinearGradient(0,py+off,0,py+off+len);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(px,py+off,w,len);}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(up?1:6,1);return t;}
function buildFountain(st,L,fx,fz){
  const stone='#ece4f6',stone2='#d6c9ea';
  cyl(st,4.6,4.85,.55,stone,fx,0,fz,{seg:44,ol:.04});
  const rim=new THREE.Mesh(new THREE.TorusGeometry(4.58,.22,10,56),mat(stone));rim.rotation.x=Math.PI/2;rim.position.set(fx,.66,fz);st.add(rim);
  const rimO=new THREE.Mesh(new THREE.TorusGeometry(4.58,.26,10,56),OL);rimO.rotation.x=Math.PI/2;rimO.position.copy(rim.position);st.add(rimO);
  disc(st,4.42,null,fx,.6,fz,{mat:WATER,seg:56});
  const r=seeded(21);for(let i=0;i<16;i++){const a=r()*TAU,d=2.5+r()*1.7;cyl(st,.075,.075,.015,'#ffd45c',fx+Math.cos(a)*d,.565,fz+Math.sin(a)*d,{seg:10,ol:false});}
  cyl(st,.75,.95,1.25,stone,fx,.55,fz,{seg:22});
  for(let i=0;i<8;i++){const a=i/8*TAU;box(st,.18,1.1,.18,stone2,fx+Math.cos(a)*.86,.6,fz+Math.sin(a)*.86,{ry:-a,ol:.02});}
  cyl(st,2.1,1.25,.45,stone,fx,1.3,fz,{seg:36,ol:.035});disc(st,1.96,null,fx,1.72,fz,{mat:WATER,seg:36});
  cyl(st,.32,.42,1.15,stone,fx,1.75,fz,{seg:16});
  cyl(st,1.05,.6,.3,stone,fx,2.9,fz,{seg:28,ol:.03});disc(st,.95,null,fx,3.17,fz,{mat:WATER,seg:28});
  cyl(st,.12,.18,.32,stone2,fx,3.2,fz,{seg:12});sph(st,.24,'#ff9ec4',fx,3.7,fz,{ws:14,hs:10});
  colC(L,fx,fz,4.9);
  CURTAIN=new THREE.MeshBasicMaterial({color:'#d6f2ff',map:streakTex(false),transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide});
  JET=new THREE.MeshBasicMaterial({color:'#e8f8ff',map:streakTex(true),transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide});
  const c1=new THREE.Mesh(new THREE.CylinderGeometry(1.07,1.1,1.45,36,1,true),CURTAIN);c1.position.set(fx,3.17-.725,fz);L.dyn.add(c1);
  const c2=new THREE.Mesh(new THREE.CylinderGeometry(2.13,2.18,1.15,56,1,true),CURTAIN);c2.position.set(fx,1.72-.575,fz);L.dyn.add(c2);
  const jet=new THREE.Mesh(new THREE.CylinderGeometry(.05,.1,1.1,10,1,true),JET);jet.position.set(fx,3.9+.55,fz);L.dyn.add(jet);
  const dropM=new THREE.MeshBasicMaterial({color:'#e9f9ff'});
  const dropI=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,6,5),dropM,34);dropI.frustumCulled=false;L.dyn.add(dropI);const drops=[];for(let i=0;i<34;i++){dropI.setMatrixAt(i,_dm.makeTranslation(0,-9,0));drops.push({i,x:0,y:-9,z:0,vx:0,vy:0,vz:0});}   /* 💧 the 34 drops are one instanced mesh: one draw instead of 34 (run 4, stage 3: the town's drawing work stays inside the agreed limit) */
  const rings=[];for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.RingGeometry(.16,.24,28),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;L.dyn.add(m);rings.push({m,t:9,y:.61});}
  FTN={fx,fz,drops,rings,rt:0,dropI};
}
const _dm=new THREE.Matrix4();
function ftnRing(x,y,z){const r=FTN.rings.find(q=>q.t>=1);if(!r)return;r.t=0;r.y=y;r.m.position.set(x,y,z);}
function updFountain(dt){if(!FTN)return;const {fx,fz}=FTN;
  CURTAIN.map.offset.y+=dt*1.7;JET.map.offset.y-=dt*2.6;
  for(const d of FTN.drops){
    if(d.y<-5){const a=Math.random()*TAU,sp=.5+Math.random()*1.1;d.x=fx;d.y=4.9+Math.random()*.2;d.z=fz;d.vx=Math.cos(a)*sp;d.vz=Math.sin(a)*sp;d.vy=.6+Math.random()*1.4;}
    d.vy-=7*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;
    const rr=Math.hypot(d.x-fx,d.z-fz),floor=rr<1?3.17:rr<2.05?1.72:.6;
    if(d.vy<0&&d.y<=floor){if(Math.random()<.35)ftnRing(d.x,floor+.01,d.z);d.y=-9;}
    FTN.dropI.setMatrixAt(d.i,_dm.makeTranslation(d.x,d.y,d.z));}
  FTN.dropI.instanceMatrix.needsUpdate=true;
  FTN.rt-=dt;if(FTN.rt<=0){FTN.rt=.12;const a=Math.random()*TAU;ftnRing(fx+Math.cos(a)*2.2,.61,fz+Math.sin(a)*2.2);if(Math.random()<.5){const b=Math.random()*TAU;ftnRing(fx+Math.cos(b)*1.12,1.73,fz+Math.sin(b)*1.12);}}
  for(const r of FTN.rings){if(r.t>=1){r.m.visible=false;continue;}r.t+=dt*.9;r.m.visible=true;const s=1+r.t*4;r.m.scale.set(s,s,s);r.m.material.opacity=.7*(1-r.t);}
}

/* ---- interiors ---- */
let WALL_M,FLOOR_M;
const FLOORS={wood:'Light wood',dark:'Dark wood',pink:'Pink tiles',mint:'Mint tiles',check:'Lilac check',carpet:'Blue carpet'};
const WALLS=['#ffd6e0','#fff1b8','#c9f2e3','#d9e8ff','#e6dbff','#ffe0c4','#ffffff','#b8e3c8'];
function floorTex(kind){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  if(kind==='wood'||kind==='dark'){const base=kind==='wood'?['#e6c49c','#dcb88d','#eccfab']:['#a8714a','#9a663f','#b57c52'];for(let i=0;i<8;i++){x.fillStyle=base[i%3];x.fillRect(0,i*32,256,32);x.fillStyle='rgba(61,44,94,.35)';x.fillRect(0,i*32,256,3);const off=(i*97)%256;x.fillRect(off,i*32,3,32);x.fillRect((off+128)%256,i*32,3,32);}}
  else if(kind==='carpet'){x.fillStyle='#a9c8ff';x.fillRect(0,0,256,256);x.fillStyle='rgba(255,255,255,.4)';const r=seeded(5);for(let i=0;i<140;i++){x.beginPath();x.arc(r()*256,r()*256,2.2,0,TAU);x.fill();}}
  else{const [a,b]=kind==='pink'?['#ffd1e0','#ffeaf2']:kind==='mint'?['#c4f0df','#e8fbf3']:kind==='pizza'?['#fff7ee','#ffcdbf']:['#ffffff','#d9cbff'];for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?a:b;x.fillRect(i*64,j*64,64,64);}x.strokeStyle='rgba(61,44,94,.22)';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,256);x.stroke();x.beginPath();x.moveTo(0,i*64);x.lineTo(256,i*64);x.stroke();}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2.5);t.anisotropy=4;return t;}
/* 🪜 an open stairwell: 4 walls seen from inside (sharing the colour of the room's wall paint) and a ceiling on top (top=1) or a floor at the bottom */
function shaftAt(g,w,h,d,x,y,z,wallM,capC,top,open){const b=new THREE.BoxGeometry(w,h,d),ix=b.index.array,keep=[];   /* open: the end left open (0 = +x, 1 = -x) where a landing goes on */
  for(const gr of b.groups)if(gr.materialIndex!==2&&gr.materialIndex!==3&&gr.materialIndex!==open)for(let i=gr.start;i<gr.start+gr.count;i++)keep.push(ix[i]);
  b.setIndex(keep);b.clearGroups();const ps=b.attributes.position,C=new Float32Array(ps.count*3);   /* a soft shade: a pit gets darker going down, a shaft a little darker going up */
  for(let i=0;i<ps.count;i++){const t=ps.getY(i)/h+.5,k=top?1-.2*t:.55+.45*t;C[i*3]=C[i*3+1]=C[i*3+2]=k;}b.setAttribute('color',new THREE.BufferAttribute(C,3));
  const sm=toon({side:THREE.BackSide,vertexColors:true});sm.color=wallM.color;const m=new THREE.Mesh(b,sm);m.position.set(x,y,z);m.userData.keep=1;g.add(m);
  const c=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:capC}));c.rotation.x=top?Math.PI/2:-Math.PI/2;c.position.set(x,y+(top?h/2:-h/2),z);c.userData.keep=1;g.add(c);return m;}
/* 🪜 the end of a flight opens onto a small landing of the next floor: a doorway the width of the stairwell, a landing floor, walls in the room's paint,
   a window for light (hunt 23 B01-B03, owner 6 Dec: the top of the stairs looked like walking into a wall). xe = the stairwell's end, s = which way the landing goes (+1 or -1 along x), y = the landing's floor, yt = the stairwell's top */
function stairEnd(G,xe,s,y,yt,zc,zd,wm,own,door){const Dp=1.6,Wl=zd+1.0,Hl=2.6,x=xe+s*Dp/2,g=new THREE.Group();G.add(g);   /* own: baked on its own (2 pieces), where the floor itself is not baked (the flats) */
  box(g,.1,yt-y-2.2,zd,null,xe,y+2.2,zc,{mat:wm,ol:false});   /* above the doorway */
  box(g,Dp,.04,Wl,'#d9a46c',x,y-.04,zc,{ol:false});box(g,Dp,.06,Wl,'#f7eef2',x,y+Hl,zc,{ol:false});
  for(const k of[-1,1]){const wz=zc+k*(Wl/2+.05);
    if(k===door){const dw=1.1,sw=(Dp-dw)/2,L2=2.2,zz=wz+k*L2/2;   /* (owner 6 Dec: "they end into the wall") a doorway on the corridor side, and the next floor's hallway goes on past it, lit */
      box(g,sw,Hl,.1,null,x-dw/2-sw/2,y,wz,{mat:wm,ol:false});box(g,sw,Hl,.1,null,x+dw/2+sw/2,y,wz,{mat:wm,ol:false});box(g,dw,Hl-2.2,.1,null,x,y+2.2,wz,{mat:wm,ol:false});
      box(g,dw+.2,.04,L2,'#d9a46c',x,y-.04,zz,{ol:false});box(g,dw+.2,.06,L2,'#f7eef2',x,y+Hl,zz,{ol:false});
      for(const j of[-1,1])box(g,.1,Hl,L2,null,x+j*(dw/2+.15),y,zz,{mat:wm,ol:false});box(g,dw+.4,Hl,.1,null,x,y,wz+k*(L2+.05),{mat:wm,ol:false});
      box(g,.5,.05,.5,'#ffffff',x,y+Hl-.06,zz,{ol:false});}
    else box(g,Dp,Hl,.1,null,x,y,wz,{mat:wm,ol:false});
    box(g,.1,Hl,(Wl-zd)/2,null,xe+s*.05,y,zc+k*(zd/2+(Wl-zd)/4),{mat:wm,ol:false});}
  box(g,.1,Hl,Wl+.2,null,xe+s*(Dp+.05),y,zc,{mat:wm,ol:false});
  const ww=Math.min(1.0,Wl-.7);box(g,.04,1.06,ww+.16,'#ffffff',xe+s*(Dp-.02),y+1.07,zc,{ol:false});box(g,.04,.9,ww,'#bde9ff',xe+s*(Dp-.05),y+1.15,zc,{ol:false});if(own){bake(g,false);g.userData.keep=1;}}
const CEILS=[],HOMEISH=id=>/^(home|apt\d|client|visit)$/.test(id);
function shell(L,g,W,D,H,wallMat,floorMat,ceil,into,gap){const T=into||L.g;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),floorMat);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;fl.userData.keep=1;T.add(fl);
  const ce=new THREE.Mesh(new THREE.PlaneGeometry(W+.4,D+.4),new THREE.MeshBasicMaterial({color:ceil}));ce.rotation.x=Math.PI/2;ce.position.y=H;ce.userData.keep=1;T.add(ce);ce.userData.c0=ce.material.color.clone();CEILS.push(ce);   /* 💡 (26 Nov) CEILS: lampTick darkens ceilings at night in homes */   /* (20 cm into the walls all round: edge to edge with the walls' faces, the seam showed a dotted line of gaps; run 4, stage 3) */
  /* gap: a doorway (half its width) in the middle of the west wall, to the big house's stairs */
  const t=.3,ws=gap?D/2-gap:D,wz=gap?[-(gap+ws/2),gap+ws/2]:[0];box(g,W+2*t,H,t,null,0,0,-D/2-t/2,{mat:wallMat,ol:false});box(g,W+2*t,H,t,null,0,0,D/2+t/2,{mat:wallMat,ol:false});
  for(const z of wz)box(g,t,H,ws,null,-W/2-t/2,0,z,{mat:wallMat,ol:false});if(gap)box(g,t,H-2.6,2*gap,null,-W/2-t/2,2.6,0,{mat:wallMat,ol:false});box(g,t,H,D,null,W/2+t/2,0,0,{mat:wallMat,ol:false});
  const bb='#ffffff';box(g,W,.14,.06,bb,0,0,-D/2+.03,{ol:.02});box(g,W,.14,.06,bb,0,0,D/2-.03,{ol:.02});for(const z of wz)box(g,.06,.14,ws,bb,-W/2+.03,0,z,{ol:.02});box(g,.06,.14,D,bb,W/2-.03,0,0,{ol:.02});
  if(!HOMEISH(L.id)){cyl(g,.035,.035,.2,'#b9a6cf',0,H-.2,0,{seg:6,ol:false});cyl(g,.2,.42,.2,'#ffc6d9',0,H-.4,0,{seg:16,ol:false});cyl(g,.44,.44,.04,'#e48aab',0,H-.42,0,{seg:16,ol:false});sph(g,.16,null,0,H-.42,0,{mat:GLOW,ol:false,ws:12,hs:8});}   /* 💡 (26 Nov, owner: "delete the default ceiling lamp, it should be an option to buy") homes get none: the Ceiling lamp is in the furniture shop */   /* a pink lamp shade with a darker rim on a short stem (no dark outline: from below, near the door, it showed as black wedges; run 4, stage 3: white on the cream ceiling it read as a faint smudge) */
  col(L,-W/2-1,-D/2-1,W/2+1,-D/2);col(L,-W/2-1,D/2,W/2+1,D/2+1);col(L,-W/2-1,-D/2,-W/2,D/2);col(L,W/2,-D/2,W/2+1,D/2);
  return ce;
}
function drawScore(){const L=LOC.city;if(!L||!L.score)return;const m=fbBoard()?{l:FB.sc[0],r:FB.sc[1]}:(typeof S!=='undefined'&&S&&S.match)||{l:0,r:0},{c,t}=L.score,x=c.getContext('2d'),W=c.width,H=c.height;
  x.fillStyle='#1f1638';x.fillRect(0,0,W,H);x.textAlign='center';x.textBaseline='middle';
  for(const [cx,col,name,n] of[[W*.25,'#5cc8ff','BLUE',m.l],[W*.75,'#ff7aa8','PINK',m.r]]){x.fillStyle=col;x.fillRect(cx-104,14,208,46);
    x.fillStyle='#ffffff';x.font=`800 34px ${FONT}`;x.fillText(name,cx,39);x.font=`800 130px ${FONT}`;x.fillStyle=col;x.fillText(String(Math.min(n,99)),cx,140);}
  x.fillStyle='#ffd45c';x.font=`800 90px ${FONT}`;x.fillText(':',W/2,132);t.needsUpdate=true;}
function newMatch(){S.match={l:0,r:0,v:((S.match&&S.match.v)||0)+1};drawScore();SFX.pop();toast('🏆 New match! Blue 0 – 0 Pink',2.6);}
let HOMEW=6,HOMED=5,HOMEGX=4.4;
/* 🪜 the big house's upstairs room sits UPX m east of the ground floor room; UPG = half the width of the stair doorway */
const UPX=40,UPG=.85;
function buildHome(){
  const L=makeLoc('home','in',300,0,[-6,-5,6,5]);
  WALL_M=toon({color:'#ffd6e0'});FLOOR_M=toon({map:floorTex('wood')});
  L.items=new THREE.Group();scene.add(L.items);
  homeShell(L,false);
  return L;
}
/* the rooms inside your house: 12x10 each. Floor 0 is the room everyone starts with; the big house adds floor 1 with the stairs in the west wall (night 3), and
   run 4 (item 22) adds one more floor every 10 decorating levels, up to 6. Floor k lives 40 m further along z (UPZ), so every floor has the same local layout and the
   stairs continue up in the same design. Only the floor you stand on is attached to the scene (its own shell and stairs), so a six-floor house draws like a one-floor one */
const UPZ=40;
function homeFloors(){return S&&S.bighouse?clamp(2+(S.home.xf|0),2,6):1;}   /* floors you own: 1, or 2 + the extra floors bought (S.home.xf) */
const flOf=(L,z)=>L&&L.fls&&L.fls.length>1?clamp(Math.round((z-L.oz)/UPZ),0,L.fls.length-1):0;   /* which floor a z is on */
/* the stairs between two floors, in one floor's group: up=1 the flight going up from this floor, up=0 the flight arriving from below (local coordinates, both at the west doorway) */
function stairsIn(g,up,W,H,wm,both){const n=12,sd=4.2/n,sr=H/n,x0=-W/2,t=.3,a=Math.atan2(H,4.2),zc=both?(up?-UPG/2:UPG/2):0,zd=both?UPG:2*UPG,zr=both&&!up?UPG-.07:-UPG+.07;   /* a floor with stairs both ways: the way up on the left half of the doorway, the way down on the right, each under its own plate (run 4, stage 3: the flight up hid the flight down) */
  for(const k of[-1,1])box(g,4.2,H,t,null,x0-2.1,0,k*(UPG+t/2),{mat:wm,ol:false});box(g,t,H,2*UPG+2*t,null,x0-4.2-t/2,0,0,{mat:wm,ol:false});
  for(let i=0;i<n-1+up;i++)box(g,sd,up?(i+1)*sr:H-(i+1)*sr,zd,'#d9a46c',x0-(i+.5)*sd,up?0:-H,zc,{ol:.012});
  shaftAt(g,4.2,up?3.2:H,zd,x0-2.1,up?H+1.6:-H/2,zc,wm,up?'#f7eef2':'#8f6b4c',up,1);   /* 🪜 walls in the room's paint (repainting changes them too) */
  if(!up)box(g,4.2,.1,zd,'#f7eef2',x0-2.1,H,zc,{ol:false});
  if(both&&!up){box(g,4.2,H+.95,.1,null,x0-2.1,-H,0,{mat:wm,ol:false});box(g,4.2,.08,.16,'#ffffff',x0-2.1,.95,0,{ol:.01});}   /* the low wall between the two ways, a white rail on top */
  for(const k of[-1,1])box(g,.1,2.7,.1,'#ffffff',x0+.04,0,k*(UPG+.05),{ol:.015});box(g,.1,.1,2*UPG+.2,'#ffffff',x0+.04,2.6,0,{ol:.015});
  box(g,Math.hypot(4.2,H),.07,.08,'#ffffff',x0-2.1,(up?H:-H)/2+.95,zr,{rz:up?-a:a,center:true,ol:.01});for(const u of[.12,.5,.88])box(g,.07,.92,.07,'#ffffff',x0-u*4.2,up?u*H:-u*H,zr,{ol:.01});   /* the rail's three posts (run 4, stage 3: it floated) */
  const pg=new THREE.Group();pg.userData.keep=1;g.add(pg);plate(pg,up?'⬆️ Upstairs':'⬇️ Downstairs','#ffffff','#3d2c5e',both?.84:1.0,.26,x0+.03,(2.6+H)/2,both?(up?-.44:.44):0,Math.PI/2,false,'⬇️ Downstairs');   /* (both plates in one letter size: run 4, stage 3) */
  {const y=up?H:-H;stairEnd(g,x0-4.2,-1,y,up?H+3.2:0,zc,zd,wm,0,zc>=0?1:-1);plate(pg,up?'⬆️ Upstairs':'⬇️ Downstairs','#ffffff','#3d2c5e',both?.7:1.22,both?.24:.3,x0-4.2-1.55,y+.72,zc,Math.PI/2,false,'⬇️ Downstairs');}}   /* 🪜 the stairs end on a landing with a window, the sign on its wall (hunt 23 B01: a closed door filled the view; before that, run 4 stage 3, a flat wall) */
/* every floor of a house (yours or a friend's): its own group, baked on its own, with its doors (floor 0), windows and stairs; flag = the inter tag ('hdoor' / 'vdoor') */
function houseFloors(L,n,W,D,H,wm,fm,wide,flag){const hw=W/2,hd=D/2,gx=wide?6.6:4.4,fls=[];L.ceiling=H;
  for(let k=0;k<n;k++){const g=new THREE.Group(),sh=new THREE.Group();g.add(sh);g.position.set(0,0,UPZ*k);const F={k,g,sh,grid:null};fls.push(F);PANE_LV=k;
    F.ceiling=shell({ox:L.ox,oz:L.oz+UPZ*k,cols:L.cols,id:L.id},sh,W,D,H,wm,fm,'#f7eef2',g,n>1?UPG:0);
    if(k===0){doorAt(sh,0,hd-.02,Math.PI,'#5fd4b0',false,true);doorAt(sh,gx,-hd+.02,0,'#5fd4b0',false,true);
      for(const x of wide?[-6.5,-3,1.5]:[-3,1.5])windowIn(sh,x,1.0,-hd+.02,0);
      for(const z of wide?[-3.2,2.6]:[0])windowIn(sh,hw-.02,1.0,z,-Math.PI/2,'#7fdcb5');for(const z of wide?[-3.2,2.6]:(n>1?[-3,3]:[0]))windowIn(sh,-hw+.02,1.0,z,Math.PI/2,'#7fdcb5');   /* 🪟 with stairs no west window at z 0 (run 4, item 25) */
      if(n>1)for(const x of(wide?[-5,5]:[-2.7,2.7]))windowIn(sh,x,1.0,hd-.02,Math.PI);if(flag==='hdoor')homeMirrorIn(sh,hd);}
    else{{const RC=[['#ff9ec4','#ffd6e0'],['#7cc8ff','#dff3ff'],['#ffc95c','#fff2c4'],['#7fdcb5','#e2f7e6'],['#b79cff','#ead9ff']][k%5];box(sh,3.6,.008,2.5,RC[0],0,.002,0,{ol:.012});box(sh,3.0,.01,1.9,RC[1],0,.003,0,{ol:false});for(const zz of[-.55,0,.55])box(sh,2.4,.012,.12,RC[0],0,.004,zz,{ol:false});}   /* a striped rug with a border (it read as a big plate); flat under any rug you place (run 4 finish: a placed rug lay half under it) */for(const [bx,bz,bw,bd] of[[0,-hd+.04,W-.1,.07],[0,hd-.04,W-.1,.07],[hw-.04,0,.07,D-.1],[-hw+.04,-(hd+UPG)/2-.05,.07,hd-UPG-.1],[-hw+.04,(hd+UPG)/2+.05,.07,hd-UPG-.1]])box(sh,bw,.14,bd,'#ffffff',bx,0,bz,{ol:false});   /* a starter rug and white skirting on a new floor (run 4, stage 3: it looked bare) */
      for(const x of(W>13?[-6,-2,2,6]:[-4.5,-1.5,1.5,4.5]))windowIn(sh,x,1.0,-hd+.02,0);   /* (run 4, stage 3: evenly spaced) */for(const x of(W>13?[-5,0,5]:[-2.7,0,2.7]))windowIn(sh,x,1.0,hd-.02,Math.PI);
      for(const z of(D>11?[-3.2,2.6]:[0]))windowIn(sh,hw-.02,1.0,z,-Math.PI/2,'#7fdcb5');for(const z of(D>11?[-3.2,2.6]:[-3,3]))windowIn(sh,-hw+.02,1.0,z,Math.PI/2,'#7fdcb5');}
    const both=k<n-1&&k>0;if(k<n-1)stairsIn(sh,1,W,H,wm,both);if(k>0)stairsIn(sh,0,W,H,wm,both);
    if(k===0&&flag==='hdoor')magRack(sh);   /* 📖 UI magazine */
    bake(sh,false);
    const gh=new THREE.GridHelper(W,W*2,0xb79cff,0xd9c8ff);gh.scale.z=D/W;gh.position.set(0,.012,UPZ*k);gh.visible=false;L.g.add(gh);F.grid=gh;
    if(k<n-1)inter(L,{x:-hw+.9,z:UPZ*k-.6,r:1.6,icon:'⬆️',label:'Go upstairs',act:()=>hclimb(1),[flag]:1});
    if(k>0)inter(L,{x:-hw+.9,z:UPZ*k+.6,r:1.6,icon:'⬇️',label:'Go downstairs',act:()=>hclimb(-1),[flag]:1});}
  PANE_LV=0;L.fls=fls;L.g.add(fls[0].g);L.vf=-1;L.grid=fls[0].grid;
  L.bounds={x1:L.ox-hw,z1:L.oz-hd,x2:L.ox+hw,z2:L.oz+UPZ*(n-1)+hd};if(CUR===L)paneLook();return fls;}   /* (🖼️ a house rebuilt while you are in it: its window views painted again) */
function homeShell(L,n){n=clamp(n|0,1,6);if(L.nfl===n&&L.fls)return;L.nfl=n;L.big=n>1;
  if(L.fls)for(const F of L.fls){if(F.g.parent)F.g.parent.remove(F.g);F.g.traverse(o=>{if(o.geometry&&!o.userData.keep)o.geometry.dispose();});if(F.grid.parent)F.grid.parent.remove(F.grid);F.grid.geometry.dispose();F.grid.material.dispose();}
  const W=12,D=10,H=3.2;HOMEW=W/2;HOMED=D/2;HOMEGX=4.4;L.cols.length=0;L.inter=L.inter.filter(i=>!i.hdoor);
  houseFloors(L,n,W,D,H,WALL_M,FLOOR_M,false,'hdoor');
  inter(L,{x:0,z:HOMED-.7,r:1.9,icon:'🚪',label:'Go outside',act:()=>exitTo('home'),hdoor:1});
  inter(L,{x:HOMEGX,z:-HOMED+.7,r:1.8,icon:'🌱',label:'Go to your garden',act:()=>exitTo('home','back'),hdoor:1});
  homeMirror(L);
  DOORS.home.inside=[0,HOMED-1.3,0];DOORS.homeback.inside=[HOMEGX,-HOMED+1.4,Math.PI];
  {const t=inter(L,{x:-1.7,z:HOMED-.8,r:1.9,y:1.2,icon:'📖',label:'Magazine',act:()=>openCatalog(),box:new THREE.Box3(new THREE.Vector3(L.ox-2.3,.5,L.oz+HOMED-.17),new THREE.Vector3(L.ox-1.1,1.76,L.oz+HOMED)),hdoor:1});
    t.pri=()=>{const dx=t.x-P.x,dz=t.z-P.z,d=Math.hypot(dx,dz);return d>.01&&(-dx*Math.sin(P.yaw)-dz*Math.cos(P.yaw))/d>.85;};}   /* looked straight at, the magazine's button wins over a pet at your feet */   /* 📖 the magazine rack (magRack) */
  if(FLOOR_M.map)FLOOR_M.map.repeat.set(HOMEW/2,HOMED/2);}
/* 📖 UI magazine (6 Dec, owner: "furniture is run from a magazine visible inside your home"): a little wall rack by the front door (floor 0 of your own house)
   with the furniture magazine in it, made of plain shapes baked with the room (no new piece to draw: kit E1). Tap it, or look at it and use the button: openCatalog */
function magRack(g){const z=HOMED,x=-1.7,q=(w,h,c,cx,y,d)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat(c));m.rotation.y=Math.PI;m.position.set(cx,y+h/2,z-d);g.add(m);};   /* flat painted shapes (2 triangles each) */
  box(g,1.1,1.22,.03,'#c48552',x+.04,.52,z-.015,{ol:.014});box(g,.78,1.04,.014,'#b79cff',x+.13,.7,z-.037,{ol:false});box(g,.82,1.1,.018,'#ffe3ec',x,.6,z-.053,{ol:false});   /* the board, a magazine behind, the magazine */
  q(.82,.42,'#ff8fb8',x,1.28,.063);   /* the cover's pink top */
  const L={C:[[0,0,1,5],[0,0,3,1],[0,4,3,1]],O:[[0,0,1,5],[2,0,1,5],[1,0,1,1],[1,4,1,1]],Z:[[0,4,3,1],[0,0,3,1],[2,3,1,1],[1,2,1,1],[0,1,1,1]],Y:[[0,3,1,2],[2,3,1,2],[0,2,3,1],[1,0,1,2]],
    H:[[0,0,1,5],[2,0,1,5],[1,2,1,1]],M:[[0,0,1,5],[4,0,1,5],[1,3,1,1],[2,2,1,1],[3,3,1,1]],E:[[0,0,1,5],[1,4,2,1],[1,2,1,1],[1,0,2,1]]};
  const lw=ch=>Math.max(...L[ch].map(r=>r[0]+r[2])),word=(t,u,y,c)=>{const w=[...t].reduce((a,ch)=>a+lw(ch)+1,-1)*u;let lx=x+w/2;for(const ch of t){for(const [a,b2,cw,ch2] of L[ch])q(cw*u,ch2*u,c,lx-(a+cw/2)*u,y+b2*u,.066);lx-=(lw(ch)+1)*u;}};   /* blocky letters, read from the room (the rack faces -z, so x runs right to left) */
  word('COZY',.042,1.4,'#ffffff');word('HOME',.026,1.2,'#3d2c5e');
  q(.36,.1,'#d9c8ff',x,.98,.063);q(.46,.1,'#b79cff',x,.9,.064);q(.07,.15,'#b79cff',x-.23,.9,.065);q(.07,.15,'#b79cff',x+.23,.9,.065);   /* a sofa on the cover */
  box(g,1.1,.36,.13,'#a86b3c',x+.04,.52,z-.08,{ol:.014});}   /* the pocket in front */
/* 🪞 the mirror by the front door (UI PHONE, 6 Dec; owner: "Change my look: a mirror at home AND an app on the phone"): look at it and tap to change your look; (merge 7 Dec) right of the door at x 1.2, clear of the door frame (0.75) and the big house's curtain (1.55): the magazine rack has the left side */
function homeMirrorIn(sh,hd){const g=new THREE.Group();g.position.set(1.2,0,hd-.04);g.rotation.y=Math.PI;sh.add(g);   /* (in the shell, baked with it: no extra drawing pieces) */
  box(g,.6,1.46,.05,'#ffd45c',0,.5,0,{ol:.012});{const G=new THREE.PlaneGeometry(.48,1.32,7,1),p=G.attributes.position,X=[-.24,-.2,-.16,-.12,-.08,-.03,.02,.24],C=new Float32Array(p.count*3),top=new THREE.Color('#eef8ff'),bot=new THREE.Color('#8fbfe0'),wh=new THREE.Color('#ffffff'),c=new THREE.Color();
    for(let i=0;i<p.count;i++)p.setX(i,X[Math.round((p.getX(i)+.24)/(.48/7))]);   /* (merge 7 Dec: 7 columns on the two light streaks' corners draw them exactly with 10 fewer triangles; the rack and the mirror together kept the home within kit E1's +10%) */
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),t=(y+.66)/1.32,d=x+.06;c.copy(bot).lerp(top,t);c.lerp(wh,Math.min(1,Math.max(0,1-Math.abs(d-.03)/.05)*.6+Math.max(0,1-Math.abs(d+.1)/.04)*.45));C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b;}
    G.setAttribute('color',new THREE.BufferAttribute(C,3));const m=new THREE.Mesh(G,TOONVC);m.userData.frostTips=true;m.position.set(0,1.23,.041);g.add(m);}
  {const sil=new THREE.Color('#a9c6dc'),sh=new THREE.Shape();sh.absarc(0,.22,.085,0,Math.PI*2,false);const bd=new THREE.Shape();bd.moveTo(-.15,-.2);bd.lineTo(.15,-.2);bd.quadraticCurveTo(.15,.1,0,.11);bd.quadraticCurveTo(-.15,.1,-.15,-.2);
    const G=new THREE.ShapeGeometry([sh,bd],4),n=G.attributes.position.count,C=new Float32Array(n*3),L=(typeof S!=='undefined'&&S&&S.look)||{},top=sil.clone().lerp(new THREE.Color(HEX.test(L.top||'')?L.top:'#fdc1fa'),.55),hair=sil.clone().lerp(new THREE.Color(HEX.test(L.hair||'')?L.hair:'#8d6238'),.35);   /* (round 19) the figure wears your sweater colour, softly */
    for(let i=0;i<n;i++){const c=G.attributes.position.getY(i)>.12?hair:top;C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b;}G.setAttribute('color',new THREE.BufferAttribute(C,3));
    const m=new THREE.Mesh(G,TOONVC);m.userData.frostTips=true;m.position.set(0,1.28,.043);g.add(m);}}   /* (round 18) a soft figure in the glass: your shape, a shade darker than the glass (baked with the shell: no extra drawing piece) */
function homeMirror(L){inter(L,{x:1.2,z:HOMED-.9,y:1.25,r:1.5,icon:'🪞',svg:'<rect x="6.5" y="2" width="11" height="17" rx="5.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 6.5l-1.6 3.2M13.2 6.8l-3.6 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9 20.5h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',label:'Mirror',act:()=>uiphMirror(),hdoor:1});}
/* the floor you stand on in your house: 0 = ground floor */
const homeFl=()=>CUR===LOC.home?flOf(LOC.home,P.z):0;
/* a floor as a place to decorate: the home with that floor's z and grid */
function homeFloorL(k){const L=LOC.home;if(!k||!L.fls||!L.fls[k])return L;const o=Object.create(L);o.oz=L.oz+UPZ*k;o.grid=L.fls[k].grid;return o;}
/* only the floor you stand on is attached and draws its furniture (fewer draw calls on iPads) */
function floorVis(){const L=CUR;if(!L||!L.fls||L.fls.length<2||!L.items)return;const f=flOf(L,P.z);if(f===L.vf)return;L.vf=f;
  L.fls.forEach((F,k)=>{if(k===f){if(!F.g.parent)L.g.add(F.g);}else if(F.g.parent)L.g.remove(F.g);});
  for(const g of L.items.children)g.visible=(g.userData.fl|0)===f;
  for(const k of KEEPERS)if(k.L===L)k.p.root.visible=flOf(L,k.z)===f;}   /* staff on another floor are not drawn (hunt 16 A01: Nurse Penny cost 2.7k triangles upstairs) */
/* up or down the stairs: the same step-by-step climb as in the flats, from this floor to the next */
function hclimb(dir){const L=CUR;if(CLIMB||CUT||fading||!L.fls||L.fls.length<2)return;const f=flOf(L,P.z),to=f+dir;if(to<0||to>=L.fls.length)return;if(DECO.on)decoEnd();P.sit=null;SFX.tap();
  const w=L===LOC.home?HOMEW:L.W,x0=L.ox-w,z0=L.oz+UPZ*f;
  const zs=f>0&&f<L.fls.length-1?(dir>0?-1:1):0;
  CLIMB={t:0,L,dir,x0:P.x,z0:P.z,y0:P.yaw,p0:P.pitch,x1:x0-5.0,z1:z0+zs*UPG/2,ya:Math.PI/2,turn:(zs<0?-1:1)*Math.PI/2,h:3,st:0,fd:false,end:()=>{
    [P.x,P.z]=collideXZ(L.ox-w+2.6,L.oz+UPZ*to,.3,L);P.yaw=-Math.PI/2;P.pitch=0;P.cy=0;floorVis();bringFollowers(true);saveLocal();
    toast(dir<0?(to?'🏡 Down to floor '+(to+1):'🏡 Back downstairs'):L===LOC.home?(to===1?'🏡 Upstairs! Tap 🛋️ to decorate up here too.':'🏡 Floor '+(to+1)+'! Tap 🛋️ to decorate here too.'):L===LOC.pets?(dir>0?'🐾 Upstairs! Here are the animals 💗':'🛒 Downstairs: snacks, toys and pet clothes'):L===LOC.vet?(dir>0?'🩺 Upstairs: Dr. Rūta and the vet rooms':'🩺 Downstairs: Nurse Penny\'s desk'):'🏡 Upstairs!',2.6);}};}

/* ===== 🏡 Friends Lane: the west road goes on past the edge of town, with a house lot for every player. Your house is here too ===== */
/* lots 0-5 are where old versions have them; 6-11 are further down the lane; when even more friends play, more lots appear */
const LANE_PLOTS=[[-97,-1],[-111,-1],[-125,-1],[-97,1],[-111,1],[-125,1],[-139,-1],[-153,-1],[-167,-1],[-139,1],[-153,1],[-167,1]].map(([X,s],j)=>({j,X,s}));
const LANE_MAX=30;   /* the lane stops growing at 30 lots */
/* your old house's yard in town (old versions still have it there); a friend standing there is shown at their house on Friends Lane */
const HOMELOT={x1:-23.6,x2:-10.4,z1:-27,z2:-6.8};
/* the part of that old yard where you could stand (front yard, house, garden). In town it is the Flower Corner now and nobody
   can stand in it, so a spot in here (in a save, or from an old version) always means "in your own yard" */
const YARDR={x1:-23.6,x2:-10.4,z1:-24.6,z2:-6.8},inYardR=(x,z)=>x>YARDR.x1&&x<YARDR.x2&&z>YARDR.z1&&z<YARDR.z2;
/* turn a spot in your yard into the same spot on lane lot j (south lots are turned around), and back */
function lotPt(j,x,z){const p=LANE_PLOTS[j];return p.s<0?[x+p.X+17,z]:[p.X-(x+17),-z];}
function lotBack(j,x,z){const p=LANE_PLOTS[j];return p.s<0?[x-p.X-17,z]:[p.X-x-17,-z];}
function lotRect(j,c){const a=lotPt(j,c.x1,c.z1),b=lotPt(j,c.x2,c.z2);return{x1:Math.min(a[0],b[0]),z1:Math.min(a[1],b[1]),x2:Math.max(a[0],b[0]),z2:Math.max(a[1],b[1])};}
const laneEnd=()=>LANE_PLOTS[LANE_PLOTS.length-1].X-13;   /* where the road ends (the newest lots are the furthest west) */
function buildLane(L,st){
  laneRoad(L,st,-84,laneEnd(),[-91,-104,-118,-132,-146,-160,-174]);
  for(const s of[-1,1]){box(st,.32,4.6,.32,'#ffffff',-84.6,0,s*4.45,{ol:.03});sph(st,.3,'#ffd45c',-84.6,4.85,s*4.45,{ws:10,hs:8});colC(L,-84.6,s*4.45,.25);}
  box(st,.26,1.05,9.5,'#ff7aa8',-84.6,4.0,0,{ol:.03});
  const sg=signPlane('🏡 Friends Lane',6.8,.82,'#ff7aa8','#ffffff');sg.position.set(-84.45,4.52,0);sg.rotation.y=Math.PI/2;L.g.add(sg);
  /* the end of the lane (a barrier and a hedge) moves along when the lane grows */
  const e=new THREE.Group();L.g.add(e);box(e,.4,.9,8.4,'#ffffff',.2,0,0,{ol:.03});for(let k=-3;k<=3;k+=2)box(e,.42,.3,.9,'#ff6b6b',.2,.45,k,{ol:false});box(e,.9,1.1,75.9,'#5fbf74',-1.35,0,0,{ol:.03,cap:.14,capDrop:.095});bake(e,true);
  L.laneE=e;L.laneC=[{z1:-38.2,x2:-80.4,z2:-37.05},{z1:37.05,x2:-80.4,z2:82},{z1:-37.05,z2:37.05},{z1:-4.2,z2:4.2},{x1:-232,z1:-38.2,z2:82,fw:1}]   /* (🐴 stage 6: north of the lane only the hedge's own strip: the farm's trail and forest are behind it; [4] = the land west of the lane end) */   /* 🏡 the green border is 37.5 m off the road (map-lane-border, stage 3: level-3 backyards reach 35 m) */;L.cols.push(...L.laneC);laneEndSet(L);
  L.lane=[];for(const p of LANE_PLOTS)laneLot(L,st,p);
  buildYard(L);}
function laneEndSet(L){const x=laneEnd(),[a,b,c,d,w]=L.laneC;L.laneE.position.x=x;a.x1=b.x1=c.x1=x-3;c.x2=x-.9;d.x1=x;d.x2=x+.4;w.x2=x-3;L.bounds.x1=Math.min(x-1,FARM_X1);}   /* (🐴 the town's edge reaches round the farm: FARM_X1) */
/* a piece of the lane from xa to xb (xb is further west): road, pavements, hedges and street lamps */
function laneRoad(L,g,xa,xb,lamps){const ROAD='#8c90b4',SIDE='#f3e7df',CURB='#ddcdd0',cx=(xa+xb)/2,len=xa-xb,hx=xa>-85?-80.3:xa-.9;
  flat(g,len,8,ROAD,cx,.02,0);
  for(const s of[-1,1]){flat(g,len,3,SIDE,cx,.03,s*5.5);box(g,len,.16,.14,CURB,cx,-.08,s*4,{ol:.015});box(g,hx-xb+.9,1.1,.9,'#5fbf74',(hx+xb-.9)/2,0,s*37.5,{ol:.03,cap:.22,capDrop:.28});}
  for(let t=xb+2;t<=xa-1;t+=3.2)box(g,1.4,.012,.16,'#ffffff',t,.03,0,{ol:false});
  for(const x of lamps)for(const s of[-1,1]){lampPost(g,x,s*4.55);colC(L,x,s*4.55,.16);}}
/* what every lot has: a front fence, a little path, a mailbox and a sign. A house, flower beds and a name come with an owner */
function laneLot(L,g,p){const j=p.j,P2=(x,z)=>lotPt(j,x,z),ry=p.s<0?0:Math.PI;
  const F=(a,b,c,d)=>{const A=P2(a,b),B=P2(c,d);fence(g,A[0],A[1],B[0],B[1],L);};
  F(-21.6,-8.2,-17.9,-8.2);F(-16.1,-8.2,-12.4,-8.2);F(-21.6,-8.2,-21.6,-11.3);F(-12.4,-8.2,-12.4,-11.3);
  for(let i=0;i<4;i++){const [x,z]=P2(-17,-8.8-i*.72);disc(g,.42,'#e9e0f7',x,.03,z,{seg:16});}
  {const [x,z]=P2(-15.4,-7.6);mailbox(g,x,z,ry);colC(L,x,z,.25);}
  const [sx,sz]=P2(-20.4,-7.6);box(g,.14,1.06,.14,'#9a6a43',sx,0,sz,{ol:.02});box(g,2.35,.95,.12,'#ffffff',sx,1.1,sz,{ol:.03});colC(L,sx,sz,.15);   /* (the post stops under the board: it can't poke through the name) */
  const lg=new THREE.Group();L.g.add(lg);const [hx,hz]=P2(-17,-15),A=P2(-21.6,-18.6),B=P2(-12.4,-11.4),[ix,iz]=P2(-17,-10.5),[ox,oz]=P2(-17,-9.4);
  L.lane.push({j,X:p.X,s:p.s,g:lg,hx,hz,ry,sx,sz:sz+(p.s<0?.085:-.085),col:{x1:Math.min(A[0],B[0]),z1:Math.min(A[1],B[1]),x2:Math.max(A[0],B[0]),z2:Math.max(A[1],B[1])},
    door:[ox,oz,p.s<0?Math.PI:0],sign:null,key:null});
  inter(L,{x:ix,z:iz,r:3.0,icon:()=>laneIcon(j),label:()=>laneLabel(j),act:()=>laneDoor(j),when:()=>!!LANE.own[j]});}
/* more friends than lots: two more lots appear at the end of the lane (with road, hedges and a street lamp). You always get one */
function laneGrow(mine){const L=LOC.city;if(LANE_PLOTS.length>=LANE_MAX+(mine?2:0))return false;
  const xa=laneEnd(),X=LANE_PLOTS[LANE_PLOTS.length-1].X-14,g=new THREE.Group();L.g.add(g);
  for(const s of[-1,1]){const p={j:LANE_PLOTS.length,X,s};LANE_PLOTS.push(p);laneLot(L,g,p);}
  const xb=laneEnd();laneRoad(L,g,xa,xb,[xb+6]);bake(g,true);
  g.add(glowMesh(glowGeo([-1,1].flatMap(s=>[[xb+6,3.21,s*4.55,.8,[.5,.38,.18]],[xb+6,.1,s*4.55,4.4,4.4,[.3,.23,.11]]]))));
  laneEndSet(L);return true;}
/* 🌸 the Flower Corner: where your house stood in town before it moved to Friends Lane. A garden to look at over a low fence */
function flowerCorner(L,st){const x1=-23.4,x2=-10.6,z1=-24.5,z2=-7.0,HG='#5fbf74',r=seeded(31);
  flat(st,x2-x1,z2-z1,'#a2e48a',(x1+x2)/2,.012,(z1+z2)/2,{snow:SNOW_GROUND});
  /* the hedges: the back one runs the whole width and is a little taller, so the side hedges' ink can't cross on its top; their ink shells
     start just above the grass, so no dark line flickers along their feet */
  /* 🚪 run 4, job 4 (the holiday spot): the fence has a gate at x -17 (where the stepping stones start). In a holiday month the gate stands open and you can walk in;
     in other months it is closed and the corner is the flower garden to look at. Every hedge, the tree, the bench, the fountain, the mounds and the bushes are solid on their own */
  fence(st,x1,z2,FC.gx-FC.gw,z2,L);fence(st,FC.gx+FC.gw,z2,x2,z2,L);fcGateBuild(L,st);
  for(const x of[x1,x2]){hbox(st,.7,.8,z2-z1-.35,HG,x,(z1+.35+z2)/2,.03);col(L,x-.4,z1-.4,x+.4,z2+.1);}hbox(st,x2-x1+.7,.86,.7,HG,(x1+x2)/2,z1,.03);col(L,x1-.4,z1-.4,x2+.4,z1+.4);
  tree(st,-20.2,-18.6,1.1);colC(L,-20.2,-18.6,.36);bench(st,-17.4,-15.6,0);col(L,-18.3,-15.95,-16.5,-15.3);   /* (the bench has two seats now that you can reach it) */
  for(const [x,z] of [[-17,-7.9],[-17.35,-9.25],[-16.95,-10.6],[-17.3,-11.95],[-17.05,-13.3],[-17.35,-14.6]])disc(st,.36,'#e9e0f7',x,.03,z,{seg:14});
  {const x=-13.4,z=-16.4;cyl(st,.1,.14,.75,'#e9e0f7',x,0,z,{seg:10,ol:.015});cyl(st,.46,.3,.15,'#e9e0f7',x,.75,z,{seg:16,ol:.015});disc(st,.38,'#9fd8f2',x,.905,z,{seg:16});colC(L,x,z,.55);}
  for(const [x,z,R] of [[-21.2,-9.7,1.1],[-12.8,-9.7,1.1],[-12.9,-21.6,1.2],[-21.3,-22.3,1.0],[-15.5,-20.2,.9]]){sph(st,R,'#6cc97c',x,0,z,{s:[1,.32,1],ws:12,hs:6,snow:SNOW_CROWN});RAISED.push({x,z,R,h:R*.32});colC(L,x,z,R*.9);
    for(let k=0;k<Math.round(R*13);k++){const a=r()*TAU,d=Math.sqrt(r())*R*.8;sph(st,.09,FLOWER_COLS[k%5],x+Math.cos(a)*d,.2+(1-d/R)*.12+R*.06,z+Math.sin(a)*d,{ws:6,hs:4,ol:false});}}
  for(const [x,z] of [[-22.2,-13.8],[-11.8,-13.4]]){const c='#5fbf74';sph(st,.6,c,x,.4,z,{ws:10,hs:8,snow:SNOW_CROWN});sph(st,.45,c,x+.45,.32,z+.2,{ws:10,hs:8,snow:SNOW_CROWN});sph(st,.42,c,x-.35,.3,z-.25,{ws:10,hs:8,snow:SNOW_CROWN});colC(L,x,z,.8);}
  for(const x of[-22.05,-19.95]){box(st,.1,1.55,.1,'#ffffff',x,0,-7.42,{ol:.015});colC(L,x,-7.42,.1);}box(st,2.3,.62,.08,'#ffffff',-21,1.05,-7.3,{ol:.02});   /* (the posts stand just behind the board: their faces ran through it and through the sign, and flickered at its ends; run 4, stage 3) */
  const sg=signPlane('🌸 Flower Corner',2.15,.5,'#ff9ec4','#ffffff');sg.position.set(-21,1.36,-7.25);L.g.add(sg);
  for(const [x,z] of [[-14.2,-9.6],[-20.3,-14.6],[-15.0,-15.6],[-19.8,-19.6],[-16.9,-23.6]])colC(L,x,z,.12);}   /* the spooky path's lamps (October) stand at these spots */
/* 🚪 the Flower Corner gate: a little picket gate in the fence gap; open (folded back inside, flat along the fence) in a holiday month, closed (and solid) otherwise. holCheck calls fcGate (run 4, stage 3: it swung out over the pavement) */
const FC={gx:-17,gw:.9,z:-7,g:null,open:null,col:null,L:null,lamps:[]};
function fcGateBuild(L,st){const g=new THREE.Group();g.position.set(FC.gx-FC.gw,0,FC.z);L.g.add(g);FC.g=g;FC.L=L;const w=2*FC.gw-.1;
  for(let i=0;i<=4;i++)box(g,.07,.78,.07,'#ffffff',.08+i*(w-.16)/4,0,0,{ol:.015});for(const y of[.28,.58])box(g,w,.07,.05,'#ffffff',w/2,y,0,{ol:.015,cap:.04});bake(g,true);
  FC.col={x1:L.ox+FC.gx-FC.gw-.05,z1:L.oz+FC.z-.1,x2:L.ox+FC.gx+FC.gw+.05,z2:L.oz+FC.z+.1};fcGate(false);}
function fcGate(open){open=!!open;if(FC.open===open||!FC.g)return;FC.open=open;FC.g.rotation.y=open?Math.PI-.05:0;FC.g.position.z=FC.z-(open?.14:0);const i=FC.L.cols.indexOf(FC.col);if(open){if(i>=0)FC.L.cols.splice(i,1);}else if(i<0)FC.L.cols.push(FC.col);}
const fcOpen=()=>!!FC.open;
/* 🌱 your yard on Friends Lane: the garden behind your house, its gate, the back door, the mailbox and the "Bigger house!" sign.
   It is built once at the old town-yard spots (the same numbers old saves use) and put on your lot; it moves along if your lot changes */
const YARD={g:null,gin:null,cols:[],lcols:[],wc:[],ints:[],on:false,j:null,plaque:null,lvg:null,gear:[]};
/* 🌱 the seed spots in the yard (the old town-yard frame; lotPt moves them to your lot). Friends' lots draw the same spots from their presence (gd) */
const YARD_PLOTS=[[0,-21,-20.9],[1,-18.3,-20.9],[2,-15.6,-20.9],[3,-21,-23.0],[4,-18.3,-23.0],[5,-15.6,-23.0]];
/* 🪴 run 4, item 22: 30 more seed spots: pots along the inside of the fence (never on the way from the gate or the back door, never by the shed), six more at gardening level 10, 20, 30, 40 and 50 */
const YARD_POTS=[[-21.3,-18.95],[-20.6,-18.95],[-19.9,-18.95],[-19.2,-18.95],[-18.5,-18.95],[-17.8,-18.95],
  [-17.1,-18.95],[-16.4,-18.95],[-15.7,-18.95],[-22.55,-20.0],[-22.55,-20.7],[-22.55,-21.4],
  [-22.55,-22.1],[-22.55,-22.8],[-22.55,-23.5],[-22.55,-24.1],[-21.9,-24.15],[-21.2,-24.15],
  [-20.5,-24.15],[-19.8,-24.15],[-19.1,-24.15],[-18.4,-24.15],[-17.7,-24.15],[-17.0,-24.15],
  [-16.3,-24.15],[-15.6,-24.15],[-14.9,-24.15],[-10.95,-20.4],[-10.95,-21.1],[-10.95,-21.8]].map(([x,z],k)=>[6+k,x,z]);
/* 🏡 yard levels (pets and farm update, stage 3; rules-garden-levels, rules-q-yard-skill, rules-yard-only-owned): the garden level (2 at gardening 20,
   3 at 40) and the pet yard level (2 at Pet care 20, 3 at 40) give the space and its looks: fences, gate, grass, lamps. A level 2 of either goes 3 m
   further back, garden 3 to z -29, pet yard 3 adds the big-pets area behind a gate (z -29 to -35, the whole lot wide). Beds, pots and training gear show
   only once they are yours: garden 2 and 3 add 3 beds each at the back (save spots 36-38, 39-41, open when the level is bought), a pot shows when it opens */
const YARD_BEDS2=[[36,-21,-25.6],[37,-18.3,-25.6],[38,-15.6,-25.6],[39,-21,-27.65],[40,-18.3,-27.65],[41,-15.6,-27.65]];
const YARD_ALL=YARD_PLOTS.concat(YARD_POTS,YARD_BEDS2);
const plotGate=i=>i<6?1:i<36?10*(1+Math.floor((i-6)/6)):0;   /* the gardening level a spot needs: beds 1, pots 10, 20, 30, 40, 50 (the new beds: the garden level) */
const yLv=k=>clamp(Math.floor(+(S&&S.yard&&S.yard[k]))||1,1,3);
const plotOpen=i=>!!S&&(i>=36?yLv('garden')>=(i<39?2:3):sk('garden').lv>=plotGate(i));
const yardBack=(gl,pl)=>pl>=3?-35:gl>=3?-29:gl>=2||pl>=2?-27.6:-24.6;
const BED_TOP=[.16,.32,.42];
function bedLook(g,x,z,lv){const h=BED_TOP[lv-1];if(lv<2){box(g,1.8,h,1.2,'#b07a52',x,0,z,{ol:.02,snow:SNOW_CROWN});return;}const rim=lv===2?'#ffffff':'#f3e7df';box(g,1.8,h,1.2,lv===2?'#e0905e':'#d9645a',x,0,z,{ol:.02,snow:SNOW_CROWN});
  for(const s of[-1,1]){box(g,1.86,.06,.08,rim,x,h,z+s*.6,{ol:.012});box(g,.08,.06,1.26,rim,x+s*.9,h,z,{ol:.012});}if(lv===3)for(const a of[-1,1])for(const b of[-1,1])sph(g,.06,'#ffd45c',x+a*.9,h+.08,z+b*.6,{ws:6,hs:5,ol:.008});}
const yLamp=(g,x,z)=>{cyl(g,.05,.06,1.0,'#3d3550',x,0,z,{seg:8,ol:.008});sph(g,.13,null,x,1.1,z,{mat:LAMP,ol:.01});cone(g,.17,.12,'#3d3550',x,1.2,z,{seg:8,ol:.008});};
/* the fences, gate, grass and lamps of a yard at its levels (yours, and a friend's lot from their presence); T turns a yard spot into the lot's */
function yardShell(g,L,gl,pl,T){const back=yardBack(gl,pl),GC=['#ffffff','#ffd6e0','#fff1b8'][gl-1],PC=['#ffffff','#c9f2e3','#c9f2e3'][pl-1],
    F=(a,b,c,d,k)=>{const A=T(a,b),B=T(c,d);fence(g,A[0],A[1],B[0],B[1],L,k);},Q=(w,d,c,x,z,y)=>{const p=T(x,z);flat(g,w,d,c,p[0],y,p[1],{snow:SNOW_GARDEN});},at=(x,z)=>T(x,z);
  if(back<-24.6)Q(12.3,-24.55-back,'#a2e48a',-16.75,(back-24.55)/2,.012);
  if(pl>=3){F(-23,-18.5,-23,-29,GC);F(-23,-29,-13.3,-29,GC);F(-11.5,-29,-10.5,-29,PC);F(-10.5,-29,-10.5,-18.5,PC);
    for(const [a,b,c,d] of[[-23,-29,-23,-35],[-23,-35,-10.5,-35],[-10.5,-35,-10.5,-29]]){const A=T(a,b),B=T(c,d);ironFence(g,A[0],A[1],B[0],B[1],L);}
    Q(12.4,5.9,'#9fd98a',-16.75,-32,.013);const r=seeded(7);for(let i=0;i<26;i++){const [x,z]=at(-22.6+r()*11.7,-34.5+r()*5);sph(g,.05,FLOWER_COLS[i%5],x,.12,z,{ws:6,hs:4,ol:false});}
    /* the gate to the big-pets area: two posts, an open way and a 'Big pets' board (never the word 'exotic') */
    for(const x of[-13.3,-11.5]){const [px,pz]=at(x,-29);box(g,.26,1.3,.26,'#f3e7df',px,0,pz,{ol:.02});sph(g,.12,'#ffd45c',px,1.42,pz,{ws:8,hs:6,ol:.01});if(L)colC(L,px,pz,.16);}
    {const [bx,bz]=at(-12.4,-29),ry=T(0,1)[1]>T(0,0)[1]?0:Math.PI;box(g,1.8,.45,.08,'#ffffff',bx,1.5,bz,{ol:.012});for(const sd of[1,-1]){const sg=signPlane('🐾 Big pets',1.7,.4,'#ffffff','#2f7a66');sg.position.set(bx,1.72,bz+sd*.05);sg.rotation.y=ry+(sd<0?Math.PI:0);g.add(sg);}}
    for(const [x,z] of[[-22.6,-34.5],[-10.9,-29.6],[-18.2,-29.6]]){const [a,b]=at(x,z);yLamp(g,a,b);}}
  else{F(-23,-18.5,-23,back,GC);F(-23,back,-17.2,back,GC);F(-17.2,back,-10.5,back,PC);F(-10.5,back,-10.5,-18.5,PC);}
  {const [a,b]=at(-12.85,-21.2);flat(g,3.2,2.4,'#b4ea8e',a,.013,b,{snow:SNOW_GARDEN});}   /* the pet corner's softer grass */
  if(gl>=2){const [a,b]=at(-16.95,back+.7);yLamp(g,a,b);}if(pl>=2){const [a,b]=at(-10.9,-24.9);yLamp(g,a,b);}}
/* 🏋️ training gear (stage 3, rules-garden-levels 8): small gear fits at pet yard level 1, the dog agility course needs level 2. Gear stands in the pet
   corner (level 1), the play corner behind the shed (level 2) and the front of the big-pets area (level 3), each as big as fits its spot (never smaller
   than 0.6 of the size the moves were made for). One of each; the shop says when the yard is full */
const GEAR={dog:{n:'Dog agility course',i:'🐕',p:300,lv:2,k:['dog','pug','pomchi','sausage'],s:1.25},dog2:{n:'Dog agility course (style 2)',i:'🐕',p:300,lv:2,k:['dog','pug','pomchi','sausage'],s:1},
  cat:{n:'Cat tower with feather wand',i:'🐈',p:200,lv:1,k:['cat'],s:1.6},cat2:{n:'Cat tower with feather wand (style 2)',i:'🐈',p:200,lv:1,k:['cat'],s:1.3},
  bunny:{n:'Bunny hop hurdles',i:'🐇',p:150,lv:1,k:['bunny'],s:1.3},bunny2:{n:'Bunny hop hurdles (style 2)',i:'🐇',p:150,lv:1,k:['bunny'],s:1.1},
  hamster:{n:'Hamster wheel and tube maze',i:'🐹',p:150,lv:1,k:['hamster'],s:4.4},duck:{n:'Duck ramp and splash tub',i:'🦆',p:200,lv:1,k:['duck'],s:1.3},
  owl:{n:'Owl perch with flight hoops',i:'🦉',p:200,lv:1,k:['owl'],s:1.7},capy:{n:'Capybara zen bath',i:'♨️',p:250,lv:1,k:['capybara'],s:1.35}};
/* 🐒🦭🐻🐍 stage 4b: the big-needs pets' gear (economy-pfu-prices), appended at the END (friends read gear by its place in GEAR_IDS). Monkey, seal and bear gear
   need pet yard level 3 (where those pets live); the snake's basket fits any yard */
Object.assign(GEAR,{monkey:{n:'Monkey climbing bars and rings',i:'🐒',p:250,lv:3,k:['monkey'],s:1},monkey2:{n:'Monkey climbing bars and rings (style 2)',i:'🐒',p:250,lv:3,k:['monkey'],s:1},
  seal:{n:'Seal beach ball',i:'🦭',p:150,lv:3,k:['seal'],s:1.3},bear:{n:'Bear log and tyre swing',i:'🐻',p:250,lv:3,k:['bear'],s:1},snake:{n:'Snake flute and basket',i:'🎶',p:150,lv:1,k:['snake'],s:1.2}});
/* 🏡 the big-needs pets' homes in the big-pets area of pet yard level 3 (the book's yard:design v3: pond .62 at (-20.8,-32), the 9 m jungle tree at (-16.4,-32.4),
   the cave den .65 at (-12.15,-32.4); yard frame). Only the ones you bought (S.yard.home). sp = where the pet rests at home, c = what is solid */
const BHOME={tree:{n:'Climbing tree',i:'🌳',p:400,pet:'monkey',key:'home.tree',x:-16.4,z:-32.4,s:1,sp:[-15.2,-30.6],c:[[0,0,.9]]},pond:{n:'Pond',i:'🌊',p:700,pet:'seal',key:'home.pond',x:-20.8,z:-32,s:.62,sp:[-19.0,-30.4],c:[[0,0,1.55]]},
  den:{n:'Cave den',i:'🪨',p:700,pet:'bear',key:'home.den',x:-12.15,z:-32.4,s:.65,sp:[-12.2,-30.35],c:[[0,-.3,1.2]]}},BHOME_IDS=Object.keys(BHOME),BHOME_OF={monkey:'tree',seal:'pond',bear:'den'},BHOME_L='TPD';
function bhomeModel(id){const H=BHOME[id],o=packBuild(H.key).root;o.scale.setScalar(H.s);o.position.set(H.x,0,H.z);return o;}
const GEAR_IDS=Object.keys(GEAR),GEAR_SLOTS=[{x:-12.85,z:-21.2,w:3.0,d:1.7,lv:1},{x:-12.6,z:-26.0,w:3.6,d:2.2,lv:2},{x:-21.0,z:-29.8,w:2.8,d:1.0,lv:3}],GEAR_BB={};
function gearBB(id){if(!GEAR_BB[id]){const g=new THREE.Group();GEAR_B[id](g);g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(g);GEAR_BB[id]={cx:(b.min.x+b.max.x)/2,cz:(b.min.z+b.max.z)/2,w:b.max.x-b.min.x,d:b.max.z-b.min.z};g.traverse(o=>{if(o.geometry)o.geometry.dispose();});}return GEAR_BB[id];}
/* where each piece of gear stands at pet yard level pl: [{id, k (slot), s (scale), ry}], in the order bought; a piece with no room left is null */
function gearPlace(list,pl){const used=[];return list.map(id=>{if(!GEAR[id])return null;const B=gearBB(id),turn=B.d>B.w;let best=null;
  GEAR_SLOTS.forEach((sl,k)=>{if(sl.lv>pl||used.includes(k))return;const w=turn?B.d:B.w,d=turn?B.w:B.d,s=Math.min(GEAR[id].s,sl.w/w,sl.d/d);if(s>=.6*GEAR[id].s&&(!best||s>best.s+1e-6))best={id,k,s,ry:turn?Math.PI/2:0};});
  if(best)used.push(best.k);return best;});}
/* one piece of gear as a model, standing in its slot (in the yard's frame) */
function gearModel(q){const B=gearBB(q.id),sl=GEAR_SLOTS[q.k],o=new THREE.Group(),m=new THREE.Group();GEAR_B[q.id](m);m.position.set(-B.cx,0,-B.cz);o.add(m);o.scale.setScalar(q.s);o.rotation.y=q.ry;o.position.set(sl.x,0,sl.z);o.userData.m=m;return o;}
/* your yard at its levels: rebuilt when a level, a pot or gear changes (and at the start) */
function yardLv(){if(!YARD.lvg||!S)return;const g=YARD.lvg,gl=yLv('garden'),pl=yLv('pet');for(const c of [...g.children]){g.remove(c);c.traverse(o=>{if(o.geometry)o.geometry.dispose();});}
  YARD.lcols.length=0;const FL={cols:YARD.lcols,ox:0,oz:0},st=new THREE.Group();g.add(st);
  yardShell(st,FL,gl,pl,(x,z)=>[x,z]);
  for(const [i,x,z] of YARD_PLOTS.concat(YARD_BEDS2))if(plotOpen(i)){bedLook(st,x,z,gl);col(FL,x-.92,z-.62,x+.92,z+.62);}
  for(const [i,x,z] of YARD_POTS)if(plotOpen(i)){cyl(st,.26,.2,.3,'#c9805a',x,0,z,{seg:10,ol:.015});cyl(st,.29,.29,.05,'#b8704c',x,.28,z,{seg:10,ol:.012});colC(FL,x,z,.32);}   /* 🪴 only the open pots (no more lock plates) */
  bake(st,true);
  YARD.gear=gearPlace((S.yard&&S.yard.gear)||[],pl).filter(Boolean).reduce((a,q)=>{a[q.k]=q;return a;},[]);
  if(pl>=3)for(const id of (S.yard&&S.yard.home)||[])if(BHOME[id]){const H=BHOME[id],o=bhomeModel(id);g.add(o);bake(o,true);for(const [dx,dz,r] of H.c)colC(FL,H.x+dx,H.z+dz,r);}   /* 🏡 stage 4b */
  for(const q of YARD.gear)if(q){const o=gearModel(q);g.add(o);bake(o,true);q.o=o;const B=gearBB(q.id),sl=GEAR_SLOTS[q.k],hw=(q.ry?B.d:B.w)*q.s/2,hd=(q.ry?B.w:B.d)*q.s/2;col(FL,sl.x-hw*.8,sl.z-hd*.6,sl.x+hw*.8,sl.z+hd*.6);}
  if(typeof PLOTS!=='undefined')for(const r of PLOTS)plotRefresh(r);
  if(YARD.j!=null)yardColsSet(YARD.j);}
function yardColsSet(j){const C=LOC.city;for(const c of YARD.wc){const i=C.cols.indexOf(c);if(i>=0)C.cols.splice(i,1);}
  YARD.wc=YARD.cols.concat(YARD.lcols).map(c=>{if(c.cr===undefined)return lotRect(j,c);const q=lotPt(j,c.cx,c.cz);return{cx:q[0],cz:q[1],cr:c.cr};});C.cols.push(...YARD.wc);}
function yardSnap(){if(!S)return null;const gl=yLv('garden'),pl=yLv('pet'),gr=((S.yard&&S.yard.gear)||[]).filter(id=>GEAR[id]).map(id=>String.fromCharCode(97+GEAR_IDS.indexOf(id))).join('');const hm=((S.yard&&S.yard.home)||[]).filter(id=>BHOME[id]).map(id=>BHOME_L[BHOME_IDS.indexOf(id)]).join('');const y=''+gl+pl+gr+hm;return y==='11'?null:y;}   /* (stage 4b: then a capital letter per big pet home, T P D) */   /* 🏡 "garden level, pet yard level, a letter per piece of gear" for friends (stage 3) */
function gardenSnap(){
  if(!S||!Array.isArray(S.garden))return null;
  const out=[];
  for(let i=0;i<YARD_ALL.length;i++){
    const st=S.garden[i],stage=plotStage(st);
    if(stage>=0)out.push(i+','+st.seed+','+stage+(plotFrozen(st)?',1':''));
    else if(st?.weeded===1)out.push(i+',turned,0');
  }
  return out.length?out.join(';'):null;
}   /* "spot,seed,stage;…" (run 4, job 2) */
function buildYard(L){const g=new THREE.Group(),gin=new THREE.Group(),st=new THREE.Group(),FL={cols:YARD.cols,ox:0,oz:0};
  gin.position.set(17,0,15);g.add(gin);gin.add(st);L.g.add(g);g.visible=false;YARD.g=g;YARD.gin=gin;
  flat(st,12.3,6.0,'#a2e48a',-16.75,.012,-21.55,{snow:SNOW_GARDEN});
  fence(st,-23,-18.5,-21.6,-18.5,FL);   /* (the side and back fences come with the yard level: yardLv) */
  /* the garden gate is beside the house, under a little arch; stepping stones lead there from the street */
  for(const x of[-12.32,-10.58]){box(st,.12,2.05,.12,'#ffffff',x,0,-18.5,{ol:.02});colC(FL,x,-18.5,.1);}box(st,1.9,.12,.16,'#ffffff',-11.45,1.98,-18.5,{ol:.02});box(st,1.62,.5,.06,'#ffffff',-11.45,2.05,-18.5,{ol:.02});
  const gs=signPlane('🌱 My Garden',1.5,.42,'#5fd4b0','#ffffff'),gb=new THREE.Mesh(gs.geometry,gs.material);gs.position.set(-11.45,2.3,-18.455);gb.position.set(-11.45,2.3,-18.545);gb.rotation.y=Math.PI;gin.add(gs,gb);   /* readable from both sides */
  for(let k=0;k<8;k++)disc(st,.36,'#e9e0f7',-11.45,.03,-7.6-k*1.4,{seg:14});
  doorAt(st,-14,-18.52,Math.PI,'#5fd4b0');
  {BENCH_SKIP=-1;const yb=bench(st,-20.0,-9.1,Math.PI);BENCH_SKIP=0;const B=BENCHES[BENCHES.length-1];B.x0=-20.0;B.z0=-9.1;B.ry0=Math.PI;for(const q of B.seats){q.lx=q.x;q.lz=q.z;}colC(FL,-20.0,-9.1,.8);}   /* 🪑 a bench in your front yard */
  L.plots=[];for(const [i,x,z] of YARD_PLOTS.concat(YARD_BEDS2))L.plots.push({i,x,z});   /* (beds and pots are drawn by yardLv: only the open ones) */
  for(const [i,x,z] of YARD_POTS)L.plots.push({i,x,z,pot:1});
  /* the shed stands beside the arch's way (not right behind it): its door, the seed box and the 🌱 Seeds sign face the arch */
  box(st,1.6,2.0,1.4,'#ffd6e0',-13.4,0,-23.3);prism(st,1.9,1.8,.75,'#ff7aa8',-13.4,2.0,-23.3,{ry:Math.PI/2,cap:.13});box(st,.7,1.6,.06,'#5fd4b0',-13.75,0,-22.58,{ol:.015});col(FL,-14.3,-24.05,-12.5,-22.55);
  box(st,.8,.45,.5,'#c98f5e',-12.95,0,-22.35);for(let k=0;k<4;k++)box(st,.14,.2,.04,['#ff7aa8','#ffd45c','#5fd4b0','#ff8a6b'][k],-13.25+k*.2,.45,-22.35,{rx:-.2,ol:.01});col(FL,-13.4,-22.65,-12.5,-22.05);
  const ss=signPlane('🌱 Seeds',.8,.3,'#ffffff','#3d2c5e');ss.position.set(-13,1.75,-22.57);gin.add(ss);
  cyl(st,.14,.16,.28,'#7cc8ff',-22.4,0,-19.3,{seg:12,ol:.015});cone(st,.04,.3,'#7cc8ff',-22.25,.25,-19.3,{rz:-1.0,seg:6,ol:.012});
  const pq=signPlane('Bigger house!',1.4,.36,'#ff7aa8','#ffffff');pq.position.set(-20.4,.8,-7.44);gin.add(pq);YARD.plaque=pq;   /* under your name sign, until you buy the big house */
  /* 🏡 the yard sign by the garden gate (stage 3, screens-yard-sign): garden and pet yard levels */
  box(st,.1,1.1,.1,'#9a6a43',-10.8,0,-16.9,{ol:.015});colC(FL,-10.8,-16.9,.1);box(st,.78,.36,.06,'#c98f5e',-10.8,.82,-16.9,{ol:.015});
  const ys=signPlane('🏡 My yard',.7,.28,'#ffffff','#3d2c5e');ys.position.set(-10.8,1.0,-16.865);gin.add(ys);
  bake(st,true);
  YARD.lvg=new THREE.Group();gin.add(YARD.lvg);
  const yi=(x,z,o)=>yardInt(inter(L,Object.assign({x,z},o)));
  yi(-11.45,-16.9,{r:1.25,icon:'🏡',label:'My yard: garden and pet yard',act:()=>openYardSign()});
  GEAR_SLOTS.forEach((sl,k)=>{const t=yi(sl.x,sl.z,{r:Math.max(sl.w,sl.d)/2+.9,icon:()=>{const q=YARD.gear[k];return q?GEAR[q.id].i:'🏋️';},label:()=>gearLabel(k),act:()=>gearUse(k)});t.when=()=>YARD.on&&!!YARD.gear[k];});
  yi(-14,-19.3,{r:1.9,icon:'🏠',label:'Go inside your house',act:()=>enter('home','back')});
  yi(-12.95,-21.4,{r:1.8,icon:'🌱',label:'Buy seeds',act:()=>openShop('seeds')});
  yi(-15.4,-7.1,{r:1.8,icon:'📬',label:()=>S.hp&&hpOn()?'🎉 Mailbox (your party is on!)':'Mailbox: mail or a party',act:hpMailMenu})   /* 🎉 run 4, job 17: 📬 Check mail or 🎉 Host a party */;
  yi(-20.4,-6.8,{r:1.7,icon:'🏡',label:()=>homeFloors()>=6?'Your big house!':homeFloors()>1?'One more floor?':'Bigger house',act:()=>openBigHouse()});}
/* a spot to use in your yard (given at the old town-yard spot): it moves with the yard. b = a flower bed that moves along */
function yardInt(t,b){t.tx=t.x;t.tz=t.z;if(t.rect)t.trect=t.rect;if(b){b.tx=b.x;b.tz=b.z;t.bed=b;}t.when=()=>YARD.on;YARD.ints.push(t);if(YARD.j!=null)yardT(t,YARD.j);return t;}
function yardT(t,j){[t.x,t.z]=lotPt(j,t.tx,t.tz);if(t.trect)t.rect=lotRect(j,t.trect);if(t.bed)[t.bed.x,t.bed.z]=lotPt(j,t.bed.tx,t.bed.tz);}
const yardPt=(x,z)=>YARD.j==null?[x,z]:lotPt(YARD.j,x,z);
/* put your yard on your lot: at the start, and when your lot changes (a friend who has lived on Friends Lane longer came online) */
function yardPlace(){const j=LANE.mine,C=LOC.city;if(j==null||!YARD.g||j===YARD.j)return;const p=LANE_PLOTS[j],a=YARD.j,[cx,cz]=lotPt(j,-17,-15);
  YARD.g.position.set(cx,0,cz);YARD.g.rotation.y=p.s<0?0:Math.PI;YARD.g.visible=true;
  yardColsSet(j);
  YARD.j=j;YARD.on=true;for(const t of YARD.ints)yardT(t,j);benchYard(j);
  const yw=v=>p.s<0?v:v+Math.PI,d=lotPt(j,-17,-9.6),bk=lotPt(j,-14,-19.7);DOORS.home.city=[d[0],d[1],yw(Math.PI)];DOORS.homeback.city=[bk[0],bk[1],yw(0)];paneLook();   /* (🖼️ at home when your lot is set or moves: the window views painted for the new spot) */
  for(const [id,x,z,dx,dz] of[['home',-17,-15,-17,-6.9],['garden',-16.75,-21.5,-11.45,-6.9]]){const pl=PLACES.find(q=>q.id===id);[pl.x,pl.z]=lotPt(j,x,z);pl.door=lotPt(j,dx,dz);   /* the arrow aims at the pavement in front of your gate / garden path */
    if(NAV&&NAV.id===id&&!NAV.actor)setNavTo(pl,true);}
  if(a!=null)yardHop(a,j);}
/* your lot changed while playing: pets waiting in your yard (and you, if you stand in it) move along to the same spot */
function yardHop(a,b){const mv=(x,z)=>{const q=lotBack(a,x,z);return inYardR(q[0],q[1])?lotPt(b,q[0],q[1]):null;},o=LANE_PLOTS[a];
  for(const p of PET_ACTORS)if(p.loc==='city'){const q=mv(p.x,p.z),t=mv(p.tx,p.tz);if(q)[p.x,p.z]=q;if(t)[p.tx,p.tz]=t;}
  if(!CUR||CUR.id!=='city')return;const q=mv(P.x,P.z),near=Math.hypot(P.x-o.X,P.z-o.s*15)<30;
  if(q){[P.x,P.z]=q;if(o.s!==LANE_PLOTS[b].s)P.yaw+=Math.PI;bringFollowers(true);}
  if(q||near)toast('🏡 Your house moved to a new spot on Friends Lane!',3.4);}
/* a friend walking away from Friends Lane (going home, or no longer following you): out of the lot by a gate or a side path,
   then along the pavement into town, never through fences or houses (spots are your-yard numbers, turned onto the lot) */
function laneOut(x,z){const s=z<0?-1:1,out=[];let ex=x;
  for(const p of LANE_PLOTS){const [tx,tz]=lotBack(p.j,x,z);if(tx<-23.6||tx>-10.4||tz<-36||tz>-6.8)continue;
    const W=(a,b)=>{const q=lotPt(p.j,a,b);out.push(q);ex=q[0];},me=p.j===LANE.mine,lq=(LOC.city&&LOC.city.lane&&LOC.city.lane[p.j])||{},gl=me?yLv('garden'):lq.yg||1,back=yardBack(gl,me?yLv('pet'):lq.yp||1);   /* (the yard's levels: hunt round 4 C02) */
    if(tz>-8.2)W(tx,-6.4);   /* in front of the fence: onto the pavement (not along the mailboxes) */
    else if(tx>-21.6&&tx<-12.4&&tz>-11.4){W(-17,-9.2);W(-17,-7.3);}   /* the front yard: out by its gate */
    else if(tx>-23&&tx<-10.5&&tz<-18.5&&tz>(tx<-14.6?Math.max(back,-29):-24.6)){if(tx<-14.6){const a=tz>-20.28?-19.45:tz>-22.38?-21.95:tz>-24.85?-24.1:gl>=3?(tz>-27.65?-26.62:-28.62):-26.9;W(tx,a);W(-14.3,a);W(-14.3,-19.45);}W(-11.45,-19.45);W(-11.45,-7.3);}
      /* the garden: between the flower beds (and the back beds of garden levels 2 and 3), to its gate, and out on the stepping stones */
    else if(tz<back||tx<-23||(tx<-21.6&&tz>-18.6)){const a=tx<-17?-23.3:-10.1;if(tz<back)W(a,tz);W(a,-7.3);}   /* behind the yard, or beside it: along the side */
    else W(-11.45,-7.3);   /* beside the house: on the stepping stones */
    break;}
  out.push([ex,s*5.5],[-83.5,s*5.5]);return out;}
/* a spot in your own yard is saved as the old town-yard spot (like old saves), so it stays in YOUR yard whichever lot is yours */
function toSave(loc,x,z){if(loc==='city'&&LANE.mine!=null){const q=lotBack(LANE.mine,x,z);if(inYardR(q[0],q[1]))return q;}return[x,z];}
function fromSave(loc,x,z){return loc==='city'&&LANE.mine!=null&&inYardR(x,z)&&(!S||S.yq!==0)?lotPt(LANE.mine,x,z):[x,z];}   /* (a save made in the Flower Corner says yq 0: it stays there) */
/* 🏠 a friend's house, inside: rebuilt from what their furniture looks like right now */
const VOX=2700;
function buildVisit(){const L=makeLoc('visit','in',VOX,0,[-6,-5,6,5]);L.wallM=toon({color:'#ffd6e0'});L.floorM=toon({map:floorTex('wood')});L.fk='wood';
  L.items=new THREE.Group();L.items.visible=false;scene.add(L.items);visitShell(L,false);return L;}
function visitShell(L,n,wide){n=clamp(n|0,1,6);wide=!!(n>1&&wide);if(L.nfl===n&&L.wide===wide&&L.fls)return;L.nfl=n;L.big=n>1;L.wide=wide;
  if(L.fls)for(const F of L.fls){if(F.g.parent)F.g.parent.remove(F.g);F.g.traverse(o=>{if(o.geometry&&!o.userData.keep)o.geometry.dispose();});if(F.grid.parent)F.grid.parent.remove(F.grid);F.grid.geometry.dispose();F.grid.material.dispose();}
  const W=wide?18:12,D=wide?14:10,H=wide?3.6:3.2,hw=W/2,hd=D/2;L.W=hw;L.D=hd;L.cols.length=0;L.inter=L.inter.filter(i=>!i.vdoor);
  houseFloors(L,n,W,D,H,L.wallM,L.floorM,wide,'vdoor');
  inter(L,{x:0,z:hd-.7,r:1.9,icon:'🚪',label:'Go outside',act:()=>visLeave('👋 Bye, '+VIS.nm+'! Thanks for having me!'),vdoor:1});}
const visFloors=hm=>clamp(+hm.n||(hm.b&&typeof hm.u==='string'?2:1),1,6);   /* how many floors a host's presence describes (old versions: b and u) */
/* 🎨 the client's room for the Interior designer job. There is just one, re-painted for every client. */
const CLW=3.6,CLD=3.0;let CL_WALL=null,CL_FLOOR=null;
function buildClientRoom(){const L=makeLoc('client','in',2100,0,[-CLW,-CLD,CLW,CLD]);
  CL_WALL=toon({color:'#fff3ea'});CL_FLOOR=toon({map:floorTex('wood')});CL_FLOOR.map.repeat.set(CLW/2,CLD/2);
  const sh=new THREE.Group();L.g.add(sh);shell(L,sh,CLW*2,CLD*2,2.9,CL_WALL,CL_FLOOR,'#fffaf3');
  windowIn(sh,-1.75,1.0,-CLD+.02,0,'#ffc9dc');windowIn(sh,1.75,1.0,-CLD+.02,0,'#ffc9dc');windowIn(sh,CLW-.02,1.0,0,-Math.PI/2,'#ffc9dc');windowIn(sh,-CLW+.02,1.0,0,Math.PI/2,'#ffc9dc');
  box(sh,1.5,2.5,.12,'#ffffff',0,0,CLD-.02);bake(sh,false);
  /* the doorway is bright (the hall outside), and the door swings open when the client comes in */
  const way=new THREE.Mesh(new THREE.PlaneGeometry(1.2,2.24),new THREE.MeshBasicMaterial({color:'#fff3cf'}));way.position.set(0,1.14,CLD-.09);way.rotation.y=Math.PI;L.g.add(way);
  const hinge=new THREE.Group();hinge.position.set(-.61,0,CLD-.1);L.g.add(hinge);L.hinge=hinge;L.leafM=toon({color:'#5fd4b0'});L.panM=toon({color:'#7fe2c2'});
  box(hinge,1.22,2.12,.08,null,.61,.15,0,{mat:L.leafM,ol:.015});box(hinge,.8,.55,.02,null,.61,1.45,-.05,{mat:L.panM,ol:false});box(hinge,.8,.55,.02,null,.61,.5,-.05,{mat:L.panM,ol:false});
  sph(hinge,.07,'#ffd45c',1.05,1.1,-.07,{ol:.012});
  L.items=new THREE.Group();L.items.visible=false;scene.add(L.items);
  const gh=new THREE.GridHelper(CLW*2,CLW*4,0xb79cff,0xd9c8ff);gh.scale.z=CLD/CLW;gh.position.y=.012;gh.visible=false;L.g.add(gh);L.grid=gh;
  inter(L,{x:0,z:CLD-.7,r:1.6,icon:'🚪',label:'Go outside',act:()=>exitClient()});
  /* 🚪 the door to the other room (night 3, job 9): one picture on the wall (one piece, so the room stays as light as before), on the west wall in
     room 1 and on the east wall in room 2; shown for two-room orders only */
  const dp=t=>{const c=document.createElement('canvas');c.width=256;c.height=512;const x=c.getContext('2d');x.fillStyle='#b79cff';x.fillRect(6,6,244,92);x.fillStyle='#ffffff';x.font=`800 46px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,128,54);
    x.fillStyle='#3d2c5e';x.fillRect(22,118,212,394);x.fillStyle='#5fd4b0';x.fillRect(32,128,192,384);x.fillStyle='#7fe2c2';x.fillRect(58,160,140,110);x.fillRect(58,320,140,110);x.fillStyle='#ffd45c';x.beginPath();x.arc(200,330,13,0,Math.PI*2);x.fill();
    const tx=new THREE.CanvasTexture(c);tx.minFilter=THREE.LinearFilter;return tx;};
  L.rdoorTex=[dp('Room 2 →'),dp('← Room 1')];
  const rd=new THREE.Mesh(new THREE.PlaneGeometry(1.3,2.6),new THREE.MeshBasicMaterial({map:L.rdoorTex[0],transparent:true}));rd.position.set(-CLW+.03,1.3,1.6);rd.rotation.y=Math.PI/2;rd.visible=false;rd.userData.keep=1;L.g.add(rd);L.rdoor=rd;
  inter(L,{x:-CLW+.9,z:1.6,r:1.5,icon:'🚪',label:'Room 2 ➡️',when:()=>dsTwo()&&!(S.ds.o.ri|0)&&!CUT,act:()=>dsGoRoom(1)});
  inter(L,{x:CLW-.9,z:1.6,r:1.5,icon:'🚪',label:'⬅️ Room 1',when:()=>dsTwo()&&!!(S.ds.o.ri|0)&&!CUT,act:()=>dsGoRoom(0)});
  return L;}
function buildMarket(){
  const L=makeLoc('market','in',400,0,[-7,-5,7,5]);const sh=new THREE.Group(),pr=new THREE.Group();L.g.add(sh,pr);
  shell(L,sh,14,10,3.4,mat('#fff1b8'),toon({map:floorTex('check')}),'#f6f1e6');
  doorAt(sh,0,5-.02,Math.PI,null,true,true);
  windowIn(sh,-7+.02,1.0,2.5,Math.PI/2,'#ff9ec4');
  shelfUnit(pr,-4.4,-4.5,0,4,['apple','bread','cereal']);shelfUnit(pr,0,-4.5,0,4,['milk','cheese','jar']);shelfUnit(pr,4.4,-4.5,0,4,['pizza','cake','icecream']);col(L,-6.6,-5,6.6,-4.05);
  shelfUnit(pr,-6.5,-.6,Math.PI/2,3.4,['banana','jar','bread']);col(L,-7,-2.4,-6.05,1.2);
  box(pr,4.2,.7,1.4,'#c98f5e',-.6,0,0);for(let i=0;i<3;i++){box(pr,1.2,.25,1.1,'#e0a874',-1.95+i*1.35,.7,0,{ol:.02});for(let k=0;k<5;k++)sph(pr,.13,['#ff5d6c','#ffb547','#9bdc5a'][i],-2.25+i*1.35+(k%3)*.28,1.07,-.2+(k>2?.35:0),{ws:10,hs:8,ol:.015});}col(L,-2.8,-.8,1.6,.8);
  box(pr,3,1.0,.8,'#ff9ec4',4.9,0,2.0);box(pr,3.1,.08,.9,'#ffffff',4.9,1.0,2.0);box(pr,.6,.35,.45,'#7cc8ff',5.6,1.08,1.9,{rx:-.2});col(L,3.35,1.55,6.45,2.45);
  box(pr,1.6,.9,.9,'#ffffff',6.1,0,-1.6);box(pr,1.5,.1,.8,'#bfe6ff',6.1,.9,-1.6,{ol:false});for(let k=0;k<6;k++)sph(pr,.08,['#ffc9dc','#fff1b8','#c9f2e3'][k%3],5.6+(k%3)*.3,1.07,-1.8+(k>2?.3:0),{ws:8,hs:6,ol:.012});col(L,5.25,-2.1,7,-1.1);   /* 🍨 (hunt r40 B02) the scoops sit on the freezer top (1.0), not sunk in it */
  const s1=signPlane('Fresh & yummy!',3,.6,'#ff7aa8','#ffffff');s1.position.set(0,2.85,-4.94);L.g.add(s1);
  bake(sh,false);bake(pr,true,0,null,1);
  inter(L,{x:0,z:4.3,r:1.9,icon:'🚪',label:'Go outside',act:()=>exitTo('market')});
  for(const [x,z] of [[-4.4,-3.6],[0,-3.6],[4.4,-3.6],[-5.6,-.6],[-.6,1.3],[6.1,-.6]])inter(L,{x,z,r:1.9,icon:'🛒',label:'Shop for food',act:()=>openShop('market')});
  return L;
}
function flowerStand(g,x,z,cols){
  for(let t=0;t<3;t++){const zz=z-t*.36,top=(t+1)*.34;box(g,2.7,top,.38,'#c98f5e',x,0,zz,{ol:.02});
    for(let k=0;k<5;k++){const bx=x-1.04+k*.52;cyl(g,.15,.12,.28,'#c8cde0',bx,top,zz,{seg:10,ol:.015});sph(g,.14,'#5fbf74',bx,top+.33,zz,{ws:8,hs:6,ol:.012});
      const c=cols[(t*5+k)%cols.length];for(let f=0;f<5;f++)sph(g,.075,c,bx+(f%3-1)*.09,top+.42+(f>2?.07:0),zz+(f>2?-.05:.05),{ws:6,hs:5,ol:.012});}}}   /* (hunt lag 5 Dec) fewer segments on the small leaf balls and blossoms: 45 pots */
function buildFlowerShop(){
  const L=makeLoc('flowers','in',600,0,[-6,-4.5,6,4.5]);const sh=new THREE.Group(),pr=new THREE.Group();L.g.add(sh,pr);
  shell(L,sh,12,9,3.3,mat('#efe6ff'),toon({map:floorTex('pink')}),'#f6f0ff');
  doorAt(sh,0,4.5-.02,Math.PI,null,true,true);
  windowIn(sh,-6+.02,1.0,.5,Math.PI/2,'#b79cff');windowIn(sh,6-.02,1.0,-1.6,-Math.PI/2,'#b79cff');
  const C=['#ff7aa8','#ffd45c','#ffffff','#b79cff','#ff8a6b','#ff4d6d'];
  flowerStand(pr,-3.6,-3.6,C);flowerStand(pr,0,-3.6,C.slice(2).concat(C.slice(0,2)));flowerStand(pr,3.6,-3.6,C.slice(4).concat(C.slice(0,4)));col(L,-5.05,-4.5,5.05,-3.38);
  for(const [x,z] of [[-5.25,-1.6],[-5.25,2.6]]){const p=new THREE.Group();p.position.set(x,0,z);p.scale.setScalar(1.7);pr.add(p);FURN.plant.b(p);colC(L,x,z,.42);}
  for(const [x,z,t,c] of [[-5.3,.5,'sunflower'],[-4.5,3.6,'rosebush','#ff4d6d'],[-3.7,3.6,'rosebush','#ffffff'],[5.3,.6,'sunflower']]){const p=buildFurn(t,c);p.position.set(x,0,z);pr.add(p);colC(L,x,z,.36);}
  box(pr,2.6,1.0,.8,'#b79cff',4.1,0,2.0);box(pr,2.7,.08,.9,'#ffffff',4.1,1.0,2.0);const v=buildFurn('flowers','#ff7aa8');v.position.set(3.4,1.08,2.0);pr.add(v);
  box(pr,.5,.32,.4,'#7fdcb5',4.8,1.08,1.95,{rx:-.2});col(L,2.75,1.55,5.45,2.45);
  for(const [x,z,c] of [[-2,0,'#ff9ec4'],[2,.4,'#ffd45c'],[1.55,-1.3,'#b79cff']]){cyl(pr,.02,.02,.55,'#8c6137',x,2.75,z,{seg:5,ol:false});const b=new THREE.Group();b.position.set(x,2.55,z);pr.add(b);
    sph(b,.26,'#c98f5e',0,0,0,{s:[1,.6,1],ws:12,hs:8,ol:.02});sph(b,.24,'#5fbf74',0,.09,0,{s:[1,.45,1],ws:12,hs:8,ol:.015});for(let i=0;i<6;i++){const a=i/6*TAU;sph(b,.07,c,Math.cos(a)*.17,.16,Math.sin(a)*.17,{ws:8,hs:6,ol:.012});}}
  const s1=signPlane('🌸 Fresh flowers 🌸',3.4,.62,'#ff9ec4','#ffffff');s1.position.set(0,2.55,-4.44);L.g.add(s1);
  bake(sh,false);bake(pr,true);
  inter(L,{x:0,z:3.8,r:1.9,icon:'🚪',label:'Go outside',act:()=>exitTo('flowers')});
  for(const [x,z] of [[-3.6,-2.9],[0,-2.9],[3.6,-2.9]])inter(L,{x,z,r:2,icon:'🌷',label:'Buy flowers',act:()=>openShop('flowers')});
  return L;
}
/* board prices = the shop's checkout price (hunt round 4 B01) */
const fpr=k=>String(FOODS[k].p);
function menuBoard(w,h,title,rows){const H=512,W=Math.round(H*w/h),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#3e5a4a';x.fillRect(0,0,W,H);x.strokeStyle='#c98f5e';x.lineWidth=28;x.strokeRect(14,14,W-28,H-28);
  x.fillStyle='#ffffff';x.textAlign='center';x.font=`800 84px ${FONT}`;x.fillText(title,W/2,118);
  const st=rows.length>1?Math.min(66,(440-196)/(rows.length-1)):0;x.font=`700 ${rows.length>4?48:52}px ${FONT}`;rows.forEach(([a,b],i)=>{const y=196+i*st;x.textAlign='left';x.fillText(a,70,y);x.textAlign='right';x.fillText(b,W-70,y);});   /* (run 4 finish: rows spaced to the board; a fifth row sat on the frame) */
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.userData.keep=1;return m;}
function buildCafe(){
  const L=makeLoc('cafe','in',800,0,[-6,-4.5,6,4.5]);const sh=new THREE.Group(),pr=new THREE.Group();L.g.add(sh,pr);
  shell(L,sh,12,9,3.3,mat('#ffe6d2'),toon({map:floorTex('dark')}),'#fff3ea');
  doorAt(sh,0,4.5-.02,Math.PI,null,true,true);
  windowIn(sh,6-.02,1.0,-.2,-Math.PI/2,'#7fdcb5');windowIn(sh,-6+.02,1.0,1.4,Math.PI/2,'#7fdcb5');
  // counter, cake case, coffee machine
  box(pr,6,1.0,.8,'#ff9ec4',-2,0,-3.2);box(pr,6.1,.08,.9,'#ffffff',-2,1.0,-3.2);
  const glass=toon({color:'#cfeeff',transparent:true,opacity:.35});box(pr,2,.5,.6,null,-3.3,1.08,-3.2,{mat:glass,ol:false});
  for(const [k,x] of [['cake',-4],['icecream',-3.6],['cake',-3.2],['jar',-2.8]])foodModel(pr,k,x,1.1,-3.2);
  for(let i=0;i<4;i++){cyl(pr,.07,.06,.05,'#c98f5e',-1.6+i*.22,1.08,-3.1,{seg:10,ol:.01});}
  box(pr,3,.9,.6,'#c98f5e',-2.4,0,-4.15);box(pr,.6,.62,.45,'#c8cde0',-1.6,.9,-4.15);box(pr,.2,.1,.2,'#3d2c5e',-1.6,1.05,-3.95,{ol:.01});
  for(let i=0;i<3;i++)cyl(pr,.05,.045,.1,'#ffffff',-3.2+i*.25,.9,-4.1,{seg:10,ol:.01});
  col(L,-6,-4.5,1.05,-2.75);
  const mb=menuBoard(2.6,1.6,'Café menu',[['☕ Hot cocoa',fpr('cocoa')],['🍪 Cookie',fpr('cookie')],['🧁 Muffin',fpr('muffin')],['🍩 Donut',fpr('donut')],['🍰 Cake',fpr('cake')]]);mb.position.set(-2,2.3,-4.44);L.g.add(mb);
  // tables and chairs you can sit on
  const seat=(x,z,rot,c)=>{const ch=buildFurn('chair',c);ch.position.set(x,0,z);ch.rotation.y=rot;pr.add(ch);colC(L,x,z,.3);
    inter(L,{x,z,r:1.4,icon:'🪑',label:()=>pubSeatLbl(L,x,z),act:()=>{if(pubSeatNo(L,x,z))return;P.sit={x:L.ox+x,z:L.oz+z,yaw:rot+Math.PI};P.x=P.sit.x;P.z=P.sit.z;P.yaw=P.sit.yaw;P.pitch=-.12;SFX.pop();toast('Comfy! Move to stand up.');qEvent('cafesit');}});};
  for(const [tx,tz,c] of [[2.6,-2.2,'#ffffff'],[2.6,1.4,'#ff9ec4'],[-2.6,1.2,'#7fdcb5']]){const t=buildFurn('table',c);t.position.set(tx,0,tz);pr.add(t);colC(L,tx,tz,.62);
    seat(tx-1.05,tz,Math.PI/2,WOOD);seat(tx+1.05,tz,-Math.PI/2,WOOD);
    const v=buildFurn('flowers',pick(['#ff7aa8','#ffd45c','#b79cff']));v.position.set(tx,.77,tz);v.scale.setScalar(.6);pr.add(v);
    cyl(pr,.015,.015,.6,'#3d2c5e',tx,2.7,tz,{seg:5,ol:false});cone(pr,.3,.28,'#ff8a6b',tx,2.45,tz,{seg:14,ol:.015});sph(pr,.1,null,tx,2.45,tz,{mat:GLOW,ol:false,ws:10,hs:8});}
  for(const [x,z] of [[5.3,3.7],[-5.3,3.7],[5.3,-3.9]]){const p=new THREE.Group();p.position.set(x,0,z);p.scale.setScalar(1.6);pr.add(p);FURN.plant.b(p);colC(L,x,z,.4);}
  bake(sh,false);bake(pr,true,0,null,1);
  inter(L,{x:0,z:3.8,r:1.9,icon:'🚪',label:'Go outside',act:()=>exitTo('cafe')});
  for(const [x,z] of [[-3.3,-2.3],[-.6,-2.3]])inter(L,{x,z,r:1.8,icon:'☕',label:'Order food',act:()=>openShop('cafe')});
  return L;
}
function clothesRack(g,x,z,cols){box(g,.08,1.6,.08,'#c8cde0',x-1.3,0,z,{ol:.012});box(g,.08,1.6,.08,'#c8cde0',x+1.3,0,z,{ol:.012});cyl(g,.03,.03,2.7,'#c8cde0',x,1.55,z,{rz:Math.PI/2,center:true,seg:6,ol:.01});
  cols.forEach((c,i)=>{const sx=x-1.05+i*.35,sz=z+(i%2?.04:-.04);box(g,.28,.44,.05,c,sx,1.02,sz,{ol:.012});box(g,.4,.12,.05,c,sx,1.34,sz,{ol:.012});cyl(g,.006,.006,.1,'#c8cde0',sx,1.45,sz,{seg:4,ol:false});});}
function buildClothesShop(){
  const L=makeLoc('clothes','in',900,0,[-6,-4.5,6,4.5]);const sh=new THREE.Group(),pr=new THREE.Group();L.g.add(sh,pr);const rk=sh;   /* the racks by the back wall are baked with the walls, without shadows (run 4, stage 3: the shirts' soft shadows smeared the wall like dirt; same number of pieces) */
  shell(L,sh,12,9,3.3,mat('#ffe3ef'),toon({map:floorTex('dark')}),'#fff4f8');
  doorAt(sh,0,4.5-.02,Math.PI,null,true,true);windowIn(sh,-6+.02,1.0,0,Math.PI/2,'#b79cff');
  clothesRack(rk,-3.6,-3.9,['#ff9ec4','#ffd45c','#7cc8ff','#5fd4b0','#b79cff','#ff6b6b','#ffffff']);clothesRack(rk,0,-3.9,['#2e2347','#7cc8ff','#ffffff','#ff9ec4','#ffd45c','#5fd4b0','#b79cff']);clothesRack(rk,3.6,-3.9,['#ff6b6b','#b79cff','#ffd45c','#ffffff','#5fd4b0','#ff9ec4','#7cc8ff']);
  col(L,-5.1,-4.5,5.1,-3.5);
  box(pr,.12,2.2,1.4,'#ffd45c',5.93,0,.5);const mr=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.95),new THREE.MeshBasicMaterial({color:'#d8f0ff'}));mr.rotation.y=-Math.PI/2;mr.position.set(5.86,1.1,.5);mr.userData.keep=1;L.g.add(mr);
  for(let i=0;i<3;i++)box(pr,.02,.9,.08,'#ffffff',5.85,.5+i*.3,.1+i*.25,{ol:false,rz:.6});col(L,5.8,-.3,6,1.3);
  const sg=signPlane('🪞 Try on clothes',1.8,.4,'#ff7aa8','#ffffff');sg.position.set(5.8,2.45,.5);sg.rotation.y=-Math.PI/2;L.g.add(sg);
  for(const [x,z,lk] of [[-4.6,.6,{skin:'#f3e6f0',hair:'#f3e6f0',style:'short',top:'#ff7aa8',bottom:'#7cc8ff',shoes:'#ffffff',dress:true,hat:'flowers'}],[2.0,-.7,{skin:'#f3e6f0',hair:'#f3e6f0',style:'short',top:'#5fd4b0',bottom:'#2e2347',shoes:'#ff6b6b',hat:'cap',glasses:'sunglasses'}]]){
    const p=makePerson(lk);p.root.position.set(L.ox+x,0,L.oz+z);p.root.rotation.y=Math.PI*.15*(x<0?1:-1);bakePerson(p);L.g.parent.add(p.root);p.root.userData.loc='clothes';L.manq=(L.manq||[]).concat(p.root);colC(L,x,z,.4);}
  cyl(pr,.04,.05,1.7,'#c98f5e',-5.3,0,3.3,{seg:6});for(const [y,c] of [[1.75,'#ff6b6b'],[1.45,'#7cc8ff'],[1.15,'#ffd45c']])sph(pr,.14,c,-5.3+.12,y,3.3,{s:[1,.6,1],ws:10,hs:6,ol:.012});colC(L,-5.3,3.3,.35);
  box(pr,1.6,.5,.45,'#ffffff',-5.6,0,-1.6);for(let i=0;i<4;i++)box(pr,.16,.1,.28,['#ff7aa8','#ffffff','#ffd45c','#7cc8ff'][i],-5.9+i*.27,.5,-1.6,{ol:.01});col(L,-6,-1.85,-4.8,-1.35);
  box(pr,2.6,1.0,.8,'#b79cff',3.6,0,3.0-.9);box(pr,2.7,.08,.9,'#ffffff',3.6,1.0,2.1);col(L,2.25,1.65,4.95,2.55);
  bake(sh,false);bake(pr,true);
  inter(L,{x:0,z:3.8,r:1.9,icon:'🚪',label:'Go outside',act:()=>exitTo('clothes')});
  for(const [x,z] of [[-3.6,-3.0],[0,-3.0],[3.6,-3.0],[-5.4,-1.0]])inter(L,{x,z,r:1.9,icon:'👗',label:'Shop for clothes',act:openClothes});
  inter(L,{x:5.0,z:.5,r:1.8,icon:'🪞',label:'Try on clothes',act:()=>openCreator('edit')});
  return L;
}
function room(id,ox,wallC,floorKind,ceil){const L=makeLoc(id,'in',ox,0,[-6,-4.5,6,4.5]);const sh=new THREE.Group(),pr=new THREE.Group();L.g.add(sh,pr);
  shell(L,sh,12,9,3.3,mat(wallC),floorKind==='concrete'?mat('#cfccdb'):toon({map:floorTex(floorKind)}),ceil||'#fffaf2');
  doorAt(sh,0,4.5-.02,Math.PI,null,true,true);inter(L,{x:0,z:3.8,r:1.9,icon:'🚪',label:'Go outside',act:()=>exitTo(id)});return{L,sh,pr};}
function seatAt(L,pr,x,z,rot,c,kind){const ch=buildFurn(kind||'chair',c);ch.position.set(x,0,z);ch.rotation.y=rot;pr.add(ch);colC(L,x,z,.3);
  inter(L,{x,z,r:1.4,icon:'🪑',label:()=>pubSeatLbl(L,x,z),act:()=>{if(pubSeatNo(L,x,z))return;P.sit={x:L.ox+x,z:L.oz+z,yaw:rot+Math.PI};P.x=P.sit.x;P.z=P.sit.z;P.yaw=P.sit.yaw;P.pitch=-.12;SFX.pop();toast('Comfy! Move to stand up.');}});}
/* (hunt r19 C01) a friend already sitting on a shop/café/library chair takes it, like home seats and the club */
function pubSeatBy(L,x,z){for(const a of MP.peers.values())if(a.loc===L.id&&a.st&&Math.hypot(a.rx-(L.ox+x),a.rz-(L.oz+z))<.4)return a.nm||'a friend';return'';}
function pubSeatLbl(L,x,z){const w=pubSeatBy(L,x,z);return w?'Taken by '+w:'Sit down';}
function pubSeatNo(L,x,z){const w=pubSeatBy(L,x,z);if(!w)return false;SFX.no();toast('🪑 Taken by '+w+'!',2.4);return true;}
function bookcase(g,x,z,ry,w){w=w||2.4;const p=new THREE.Group();p.position.set(x,0,z);p.rotation.y=ry;g.add(p);const W='#a8714a';
  box(p,w,2.2,.05,W,0,0,-.2);box(p,.06,2.2,.45,W,-w/2+.03,0,0);box(p,.06,2.2,.45,W,w/2-.03,0,0);box(p,w,.06,.45,W,0,2.14,0);const cols=['#ff7aa8','#7cc8ff','#ffd45c','#5fd4b0','#b79cff','#ff8a6b','#ffffff','#3d2c5e'],r=seeded(Math.round(x*7+z*13));
  for(let row=0;row<4;row++){const y=.12+row*.52;box(p,w-.1,.04,.4,'#c98f5e',0,y,0,{ol:false});let bx=-w/2+.12;while(bx<w/2-.18){const bw=.06+r()*.05,bh=.28+r()*.15;box(p,bw,bh,.3,cols[Math.floor(r()*cols.length)],bx+bw/2,y+.04,-.02,{ol:.006});bx+=bw+.012;}}}
function toyShelf(g,x,z){const p=new THREE.Group();p.position.set(x,0,z);g.add(p);box(p,2.6,1.8,.05,'#ffffff',0,0,-.22);box(p,.06,1.8,.5,'#ffffff',-1.27,0,0);box(p,.06,1.8,.5,'#ffffff',1.27,0,0);box(p,2.6,.06,.5,'#ffffff',0,1.76,0);const r=seeded(Math.round(x*5+3)),C=['#ff7aa8','#ffd45c','#5fd4b0','#b79cff','#ff8a6b','#7cc8ff'],c=()=>C[Math.floor(r()*C.length)];
  for(let row=0;row<3;row++){const y=.1+row*.58;box(p,2.5,.04,.45,'#7cc8ff',0,y,0,{ol:false});
    for(let i=0;i<6;i++){const tx=-1.05+i*.42,kind=(i+row)%4;
      if(kind===0)sph(p,.12,c(),tx,y+.16,0,{ws:10,hs:8,ol:.01});
      else if(kind===1){box(p,.16,.16,.16,c(),tx,y+.04,0,{ol:.01});box(p,.12,.12,.12,c(),tx+.02,y+.2,0,{ol:.01});}
      else if(kind===2){sph(p,.1,'#c98f5e',tx,y+.13,0,{ws:8,hs:6,ol:.01});sph(p,.07,'#c98f5e',tx,y+.29,0,{ws:8,hs:6,ol:.01});sph(p,.03,'#c98f5e',tx-.05,y+.35,0,{ws:6,hs:5,ol:false});sph(p,.03,'#c98f5e',tx+.05,y+.35,0,{ws:6,hs:5,ol:false});}
      else{box(p,.14,.2,.1,'#c8cde0',tx,y+.04,0,{ol:.01});box(p,.1,.08,.08,'#c8cde0',tx,y+.26,0,{ol:.01});sph(p,.02,'#ff4d6d',tx,y+.36,0,{ws:6,hs:5,ol:false});}}}}
function glassCase(g,x,z,w,base){box(g,w,.85,.8,base||'#ffffff',x,0,z);box(g,w-.1,.5,.7,null,x,.85,z,{mat:toon({color:'#dff4ff',transparent:true,opacity:.3}),ol:false});}   /* (hunt r38 B02: no outline on the see-through glass: its back faces drew a dark band behind the food) */
/* 🕹️ the claw machine (its front faces +x). The cabinet is baked; the claw and the capsules move. */
function clawAdd(K,x,z,gold,colour){const c=colour||(gold?'#ffcf3f':pick(['#ff7aa8','#7cc8ff','#b79cff','#7fdcb5','#ffb36b'])),g=new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(.085,12,6,0,TAU,0,Math.PI/2),mat(c)));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(.085,12,6,0,TAU,Math.PI/2,Math.PI/2),mat(gold?'#fff1b8':'#ffffff')));
  const b=new THREE.Mesh(new THREE.TorusGeometry(.085,.009,4,16),mat(gold?'#e0a92a':'#e8e3f2'));b.rotation.x=Math.PI/2;g.add(b);
  if(gold){const s=new THREE.Mesh(new THREE.OctahedronGeometry(.032,0),mat('#ffffff'));s.scale.set(.6,1.5,.6);s.position.set(0,.13,0);g.add(s);}
  bake(g,false);   /* one piece per capsule (run 4, stage 3: three or four each; their number is random, so the Toy Store's count swung by up to 9 pieces between two loads) */
  if(!colour)g.rotation.set(rand(-.5,.5),rand(0,TAU),rand(-.5,.5));g.position.set(x,K.fy,z);K.g.add(g);const cap={g,x,z,y:K.fy,gold:!!gold,col:c};K.caps.push(cap);return cap;}
function clawSpot(K){for(let k=0;k<300;k++){const x=K.mx+rand(-.37,.37),z=K.mz+rand(-.43,.43);if(x>K.mx+.12&&z>K.mz+.15)continue;if(K.caps.every(c=>Math.hypot(c.x-x,c.z-z)>.175))return[x,z];}return null;}
function clawFill(K){for(let i=0;K.caps.length<14&&i<20;i++){const s=clawSpot(K);if(!s)break;clawAdd(K,s[0],s[1],i<2);}}
function clawPose(K){K.gan.position.set(K.mx,1.97,K.z);K.car.position.set(K.x,1.97,K.z);const top=1.94,bot=K.y+.06,len=Math.max(.01,top-bot);K.cable.scale.y=len;K.cable.position.set(K.x,bot+len/2,K.z);K.head.position.set(K.x,K.y,K.z);for(const p of K.prongs)p.rotation.z=K.open;}
function buildClaw(L,sh,pr,mx,mz){
  box(pr,1.0,.95,1.1,'#ff7aa8',mx,0,mz,{ol:.015});box(pr,1.03,.06,1.13,'#ffd45c',mx,.95,mz,{ol:.012});
  box(pr,.32,.86,.92,'#ff9ec4',mx+.63,0,mz,{ol:.012});box(pr,.36,.05,.96,'#ffffff',mx+.63,.86,mz,{ol:.01});
  cyl(pr,.02,.02,.16,'#3d2c5e',mx+.63,.91,mz-.2,{seg:6,ol:.008});sph(pr,.055,'#ff4d6d',mx+.63,1.09,mz-.2,{ws:10,hs:8,ol:.01});
  cyl(pr,.075,.075,.045,'#ffd45c',mx+.63,.91,mz+.18,{seg:14,ol:.01});cyl(pr,.055,.055,.03,'#ff4d6d',mx+.63,.95,mz+.18,{seg:14,ol:false});
  box(pr,.03,.3,.34,'#3d2c5e',mx+.79,.12,mz+.3,{ol:.01});box(pr,.035,.04,.36,'#ffd45c',mx+.79,.42,mz+.3,{ol:false});
  for(const [dx,dz] of [[-.47,-.52],[-.47,.52],[.47,-.52],[.47,.52]])box(pr,.06,1.12,.06,'#ffd45c',mx+dx,1.0,mz+dz,{ol:.01});
  box(pr,.03,1.1,1.02,'#b79cff',mx-.48,1.0,mz,{ol:false});
  for(const [y,z,c] of [[1.62,-.28,'#ffd45c'],[1.32,.05,'#ffffff'],[1.8,.3,'#ff9ec4'],[1.45,.38,'#7cc8ff'],[1.85,-.05,'#ffffff']])sph(pr,.035,c,mx-.462,y,mz+z,{s:[.3,1,1],ws:6,hs:5,ol:false});
  box(pr,.98,.02,1.04,'#fff3c4',mx,1.0,mz,{ol:false});box(pr,.26,.024,.3,'#3d2c5e',mx+.31,1.0,mz+.36,{ol:false});
  const gl=toon({color:'#dff4ff',transparent:true,opacity:.2});
  box(sh,.02,1.08,1.0,null,mx+.48,1.01,mz,{mat:gl,ol:false});for(const s of[-1,1])box(sh,.94,1.08,.02,null,mx,1.01,mz+s*.51,{mat:gl,ol:false});
  box(sh,.02,.16,.3,null,mx+.17,1.02,mz+.36,{mat:gl,ol:false});box(sh,.28,.16,.02,null,mx+.31,1.02,mz+.2,{mat:gl,ol:false});
  box(pr,1.08,.36,1.18,'#ff7aa8',mx,2.1,mz,{ol:.015});box(pr,1.1,.05,1.2,'#ffd45c',mx,2.46,mz,{ol:.01});
  for(let i=0;i<7;i++)sph(pr,.032,null,mx+.55,2.13,mz-.5+i*.1667,{mat:GLOW,ws:6,hs:5,ol:false});
  for(const s of[-1,1])box(pr,.03,.03,1.0,'#c8cde0',mx+s*.45,1.98,mz,{ol:false});
  const sg=signPlane('🕹 CLAW',.95,.24,'#ffd45c','#ff4d8d');sg.position.set(mx+.553,2.3,mz);sg.rotation.y=Math.PI/2;L.g.add(sg);
  const ps=signPlane('10 🪙 a go!',.5,.13,'#ffffff','#3d2c5e');ps.position.set(mx+.815,.66,mz-.2);   /* 2 cm in front of the machine's side (run 4, job 5) */ps.rotation.y=Math.PI/2;L.g.add(ps);
  col(L,mx-.55,mz-.62,mx+.82,mz+.62);
  inter(L,{x:mx+1.35,z:mz,r:1.6,icon:'🕹️',label:'Play the claw machine · 10 🪙',act:()=>clawOpen()});
  const g=new THREE.Group();L.dyn.add(g);
  const gan=new THREE.Group();g.add(gan);box(gan,.92,.04,.05,'#c8cde0',0,-.02,0,{ol:.008});
  const car=new THREE.Group();g.add(car);box(car,.1,.06,.1,'#ffd45c',0,-.05,0,{ol:.008});
  const cable=new THREE.Mesh(new THREE.CylinderGeometry(.007,.007,1,5),mat('#3d2c5e'));g.add(cable);
  const head=new THREE.Group();g.add(head);cyl(head,.05,.055,.07,'#ffd45c',0,-.03,0,{seg:12,ol:.01});sph(head,.03,'#ff7aa8',0,.055,0,{ws:8,hs:6,ol:.006});
  const prongs=[];for(let i=0;i<3;i++){const a=i/3*TAU,pv=new THREE.Group();pv.position.set(Math.cos(a)*.04,-.03,Math.sin(a)*.04);pv.rotation.y=-a;head.add(pv);const pp=new THREE.Group();pv.add(pp);
    box(pp,.016,.13,.022,'#d8dcea',0,-.13,0,{ol:.006});box(pp,.045,.018,.022,'#d8dcea',-.016,-.142,0,{ol:.006});prongs.push(pp);}
  const K={mx,mz,rx:mx+.31,rz:mz+.36,ry:1.72,lo:1.27,fy:1.105,x:mx+.31,z:mz+.36,y:1.72,open:.1,g,gan,car,cable,head,prongs,caps:[]};L.cl=K;clawFill(K);clawPose(K);}
function buildToyStore(){const {L,sh,pr}=room('toys',1000,'#dff1ff','mint');
  for(const x of[-3.6,0,3.6])toyShelf(pr,x,-4.2);col(L,-5,-4.5,5,-3.9);
  const b1=signPlane('🧸 Toy Store',3.2,.6,'#ff7aa8','#ffffff');b1.position.set(0,2.55,-4.42);L.g.add(b1);
  box(pr,2.2,1.0,.8,'#ffd45c',-4.6,0,1.0);box(pr,2.3,.08,.9,'#ffffff',-4.6,1.0,1.0);col(L,-5.75,.55,-3.45,1.45);
  for(const [x,t,c] of [[-1.4,'unicorn','#ffc9dc'],[1.0,'castle','#e6dbff'],[3.6,'rockinghorse','#ffffff']]){cyl(pr,.55,.6,.3,'#ffffff',x,0,-1.4,{seg:20});const f=buildFurn(t,c);f.position.set(x,.3,-1.4);if(t==='castle')f.scale.setScalar(.88);pr.add(f);colC(L,x,-1.4,.65);}   /* (hunt r50 B02) the castle's corner turrets stay on top of its stand */
  box(pr,2.4,.55,1.5,'#7cc8ff',3.6,0,2.2);const tr=new THREE.Mesh(new THREE.TorusGeometry(.55,.03,6,32),mat('#3d2c5e'));tr.rotation.x=Math.PI/2;tr.scale.set(1.6,1,1);tr.position.set(3.6,.57,2.2);pr.add(tr);col(L,2.35,1.4,4.85,3.0);
  const train=new THREE.Group();L.dyn=new THREE.Group();L.g.add(L.dyn);L.dyn.add(train);train.position.set(3.6,.58,2.2);
  for(let i=0;i<3;i++){const car=new THREE.Group();train.add(car);box(car,.16,.12,.24,i?['#ffd45c','#5fd4b0'][i-1]:'#ff4d4d',0,.03,0,{ol:.01});if(!i){cyl(car,.03,.03,.1,'#3d2c5e',0,.15,.07,{seg:6,ol:false});box(car,.14,.1,.08,'#ff4d4d',0,.15,-.06,{ol:.01});}car.userData.i=i;}
  L.train=train;buildClaw(L,sh,pr,-5.2,-1.75);bake(sh,false);bake(pr,true,0,null,1);return L;}
function buildBakery(){const {L,sh,pr}=room('bakery',1100,'#fff1d6','wood');
  glassCase(pr,0,-3.4,5,'#fff1d6');box(pr,1.1,.2,.6,'#c98f5e',2.0,0,-4.2);col(L,-2.6,-4.5,2.6,-2.95);   /* the case reaches the wall: no walking round behind it */
  for(let i=0;i<13;i++){const bx=-2.25+i*.375,k=i%4;
    if(k===0){const t=new THREE.Mesh(new THREE.TorusGeometry(.07,.035,6,12),mat(['#ff9ec4','#c98f5e','#ffffff'][i%3]));t.rotation.x=Math.PI/2;t.position.set(bx,.885,-3.4);pr.add(t);}
    else if(k===1){cyl(pr,.11,.11,.12,'#ffe7a3',bx,.85,-3.4,{seg:12,ol:.01});cyl(pr,.112,.112,.03,'#ff9ec4',bx,.97,-3.4,{seg:12,ol:false});sph(pr,.025,'#ff4d6d',bx,1.02,-3.4,{ws:6,hs:5,ol:false});}
    else if(k===2)sph(pr,.09,'#d99a52',bx,.913,-3.4,{s:[1.6,.7,.8],ws:10,hs:6,ol:.01});
    else{sph(pr,.07,'#ffd6a8',bx,.92,-3.4,{ws:8,hs:6,ol:.01});sph(pr,.05,'#ffffff',bx,.98,-3.4,{s:[1,.5,1],ws:8,hs:6,ol:false});}}   /* (hunt r38 B01: donuts, cupcakes and buns sit on the case floor at y .85, no air under them) */
  box(pr,1.6,1.8,1.0,'#c96b4f',4.6,0,-3.9);box(pr,.9,.6,.02,'#2e2347',4.6,.4,-3.39,{ol:false});box(pr,.7,.15,.02,'#ff8a2b',4.6,.45,-3.38,{ol:false});col(L,3.75,-4.5,5.45,-3.35);
  box(pr,.08,1.6,2.4,'#c98f5e',-5.91,0,-1.0);for(let i=0;i<3;i++){box(pr,.5,.06,2.4,'#c98f5e',-5.7,.177+i*.5,-1.0);for(let j=0;j<4;j++)sph(pr,.09,'#d99a52',-5.6,.3+i*.5,-1.9+j*.6,{s:[.8,.7,1.6],ws:8,hs:6,ol:.01});}col(L,-6,-2.25,-5.4,.25);
  const mb=menuBoard(2.6,1.4,'Fresh today',[['🥐 Croissant',fpr('croissant')],['🥯 Bagel',fpr('bagel')],['🥨 Pretzel',fpr('pretzel')],['🥧 Apple pie',fpr('pie')],['🍰 Cake',fpr('cake')]]);mb.position.set(0,2.3,-4.44);L.g.add(mb);
  for(const [tx,tz,c] of [[3.4,1.3,'#ffffff'],[-3.2,1.6,'#ff9ec4']]){const t=buildFurn('table',c);t.position.set(tx,0,tz);pr.add(t);colC(L,tx,tz,.62);seatAt(L,pr,tx-1.05,tz,Math.PI/2,WOOD);seatAt(L,pr,tx+1.05,tz,-Math.PI/2,WOOD);}
  bake(sh,false);bake(pr,true,0,null,1);return L;}
function buildIceCream(){const {L,sh,pr}=room('icecream',1200,'#ffe8f6','pink');
  glassCase(pr,0,-3.4,5,'#ffffff');box(pr,1.1,.2,.6,'#e6e6ef',2.1,0,-4.2);col(L,-2.6,-4.5,2.6,-2.95);
  ['#ff9ec4','#8c5a3c','#ffe27a','#9fe8c8','#c7a6ff','#ffffff','#ffb36b','#a9dcff'].forEach((c,i)=>{const bx=-2.1+i*.6;cyl(pr,.14,.14,.12,'#e6e6ef',bx,.8,-3.4,{seg:12,ol:false});sph(pr,.13,c,bx,.92,-3.4,{s:[1,.5,1],ws:10,hs:6,ol:false});});
  cyl(pr,.3,.36,.12,'#ffffff',-5.0,0,-3.6,{seg:16});cone(pr,.42,1.3,'#d99a52',-5.0,.1,-3.6,{rx:Math.PI,seg:14});sph(pr,.42,'#ff9ec4',-5.0,1.72,-3.6,{ws:14,hs:10});sph(pr,.36,'#9fe8c8',-5.0,2.2,-3.6,{ws:14,hs:10});sph(pr,.3,'#ffe27a',-5.0,2.6,-3.6,{ws:14,hs:10});sph(pr,.08,'#ff4d4d',-5.0,2.94,-3.6,{ws:8,hs:6});   /* 🍦 the big cone stands on its tip in a little stand (it used to float upside down) */colC(L,-5.0,-3.6,.55);
  const mb=menuBoard(2.6,1.4,'Scoops!',[['🍦 Ice cream',fpr('icecream')],['🍨 Sundae',fpr('sundae')],['🍧 Ice pop',fpr('popsicle')],['🥤 Milkshake',fpr('milkshake')],['🍰 Ice cream cake',fpr('icecake')]]);mb.position.set(0,2.3,-4.44);L.g.add(mb);
  for(const [tx,tz,c] of [[3.4,1.2,'#ffffff'],[-3.2,1.5,'#9fe8c8']]){const t=buildFurn('table',c);t.position.set(tx,0,tz);pr.add(t);colC(L,tx,tz,.62);seatAt(L,pr,tx-1.05,tz,Math.PI/2,'#ff9ec4');seatAt(L,pr,tx+1.05,tz,-Math.PI/2,'#ff9ec4');}
  bake(sh,false);bake(pr,true,0,null,1);return L;}
function buildLibrary(){const {L,sh,pr}=room('library',1300,'#e8f0ff','dark');
  for(const x of[-3.6,-1.2,1.2,3.6])bookcase(pr,x,-4.22,0);col(L,-5,-4.5,5.1,-3.95);   /* (run 4, stage 3: the four bookcases touch, no slit of wall between the middle two) */
  for(const z of[-1.5,1.2]){bookcase(pr,-5.75,z,Math.PI/2);bookcase(pr,5.75,z,-Math.PI/2);}col(L,-6,-2.75,-5.5,2.45);col(L,5.5,-2.75,6,2.45);
  for(const tx of[-1.8,1.8]){const t=buildFurn('table','#c98f5e');t.position.set(tx,0,.2);pr.add(t);colC(L,tx,.2,.62);seatAt(L,pr,tx-1.05,.2,Math.PI/2,WOOD);seatAt(L,pr,tx+1.05,.2,-Math.PI/2,WOOD);
    cyl(pr,.03,.04,.35,'#3d6b4f',tx+.25,.77,.0,{seg:6,ol:.01});cone(pr,.13,.12,'#3d8a5f',tx+.25,1.08,.0,{rx:Math.PI,seg:10,ol:.01});box(pr,.36,.03,.26,'#ffffff',tx-.15,.78,.25,{ol:.008});}
  {const rg=buildFurn('rug','#c7a6ff');rg.position.set(-3.6,0,2.7);pr.add(rg);seatAt(L,pr,-4.3,2.5,.4,'#ffd45c','beanbag');seatAt(L,pr,-2.9,3.1,-.3,'#7cc8ff','beanbag');}
  box(pr,2.0,.9,.7,'#a8714a',4.4,0,2.0);box(pr,2.1,.06,.8,'#c98f5e',4.4,.9,2.0);col(L,3.35,1.6,5.45,2.4);
  const b1=signPlane('📚 Library: shh, we are reading!',4.6,.5,'#5fa8ff','#ffffff');b1.position.set(0,2.75,-4.42);L.g.add(b1);
  for(const [x,z] of [[-3.7,-3.4],[-1.2,-3.4],[1.3,-3.4],[3.8,-3.4],[-4.9,-1.5],[4.9,-1.5],[-4.9,1.2],[4.9,1.2]])inter(L,{x,z,r:1.6,icon:'📖',label:'Read a book',act:readBook});
  bake(sh,false);bake(pr,true,0,null,1.5);return L;}
/* 🏫 the school: you walk into a hallway with three classrooms (📐 Math, 📖 English, 🏛️ History) */
const SUBJ={math:{n:'Math',i:'📐',ox:2200,wall:'#e6f3ff',c:'#5fa8ff',x:-3.8,pos:'left',board:'2 + 3 = 5      7 − 4 = 3      3 × 2 = 6'},
  english:{n:'English',i:'📖',ox:2300,wall:'#ffeaf3',c:'#ff7aa8',x:0,pos:'middle',board:'Aa  Bb  Cc      cat · dog · sun'},
  history:{n:'History',i:'🏛️',ox:2400,wall:'#fff1d6',c:'#f2a93b',x:3.8,pos:'right',board:'🏰 Castles      🔺 Pyramids      ⛵ Vikings'}};
const SEATS=[[-1.3,-.55],[0,-.55],[1.3,-.55],[-1.3,1.0],[0,1.0],[1.3,1.0]];
function buildSchool(){const {L,sh,pr}=room('school',1400,'#fff6dc','wood');
  for(const id in SUBJ){const S0=SUBJ[id],x=S0.x;doorAt(sh,x,-4.5+.02,0,S0.c,false,true);
    const sg=signPlane(S0.i+' '+S0.n,1.5,.4,S0.c,'#ffffff');sg.position.set(x,2.78,-4.42);L.g.add(sg);   /* clear above the door frame and its outline (no stripes, no cut letters) */
    inter(L,{x,z:-3.7,r:1.7,icon:()=>tcGoing(id)?'📚':'🚪',label:()=>tcGoing(id)?'Teach the '+S0.n+' class! 📚':'Go into the '+S0.n+' room',pri:()=>tcGoing(id),act:()=>enterClass(id)});}
  for(const [x,em,c] of [[-1.25,'🌈','#ffffff'],[1.25,'🚀','#fff6c8']]){const d=signPlane(em,.6,.6,c,'#3d2c5e');d.position.set(x,1.7,-4.43);L.g.add(d);}
  for(const s of[-1,1])for(let i=0;i<7;i++){const z=-1.9+i*.62,c=['#7cc8ff','#ff9ec4','#ffd45c','#7fdcb5'][(i+(s>0?2:0))%4];
    box(pr,.45,1.9,.58,c,s*5.75,0,z,{ol:.012});for(let k=0;k<3;k++)box(pr,.02,.02,.3,'#3d2c5e',s*5.52,1.62+k*.07,z,{ol:false});sph(pr,.03,'#ffffff',s*5.52,1.05,z-s*.18,{ws:6,hs:5,ol:false});}
  for(const s of[-1,1])col(L,s*5.5,-2.25,s*6,2.3);
  box(pr,1.9,1.2,.06,'#a8714a',3.4,.8,4.44);const nb=signPlane('📌 Fun facts!',1.7,1.0,'#fff6c8','#3d2c5e');nb.position.set(3.4,1.4,4.39);   /* 2 cm in front of its board (run 4, job 5) */nb.rotation.y=Math.PI;L.g.add(nb);
  inter(L,{x:3.4,z:3.5,r:1.7,icon:'✏️',label:'Learn something new',act:()=>{if(!isDaytime()){SFX.no();toast('🌙 School is closed now. Learning starts again at 8:00 ☀️',3.6);return;}SFX.pop();toast('✏️ '+pick(BOOK_FACTS),4.6);if(cool('learn',3))addXP('read',4);}});
  box(pr,2.0,.95,.5,'#a8714a',-3.4,0,4.15);box(pr,2.06,.05,.56,'#ffffff',-3.4,.95,4.15,{ol:.01});col(L,-4.45,3.85,-2.35,4.5);
  for(const [x,h] of [[-4.0,.34],[-3.4,.46],[-2.8,.3]]){cyl(pr,.07,.09,.06,'#ffc93c',x,1.0,4.15,{seg:10,ol:.008});cyl(pr,.025,.025,h*.4,'#ffc93c',x,1.06,4.15,{seg:6,ol:false});cyl(pr,.13,.07,h*.5,'#ffc93c',x,1.06+h*.4,4.15,{seg:12,ol:.01});}
  const tb=signPlane('🏆 Our trophies',1.4,.3,'#ffffff','#3d2c5e');tb.position.set(-3.4,1.95,4.42);tb.rotation.y=Math.PI;L.g.add(tb);
  bake(sh,false);bake(pr,true);return L;}
/* the three classrooms: a blackboard, the teacher's desk, and six desks for six kids */
function buildClassrooms(){const glass=toon({color:'#9fd4f2',emissive:new THREE.Color('#5ab4e8'),emissiveIntensity:.22});   /* 🚪 the door to the hallway: its own glass, so it never turns white-orange in the evening (the shared window glass glows at night) */
  for(const id in SUBJ){const S0=SUBJ[id],{L,sh,pr}=room('cl_'+id,S0.ox,S0.wall,'wood');L.inter.pop();sh.traverse(o=>{if(o.isMesh&&o.material===WIN)o.material=glass;});
  windowIn(sh,6-.02,1.0,-1.6,-Math.PI/2,S0.c);windowIn(sh,6-.02,1.0,1.8,-Math.PI/2,S0.c);
  box(pr,5.2,1.8,.08,'#a8714a',0,.9,-4.44);const bd=signPlane(S0.board,4.8,1.45,'#2f6b4f','#ffffff');bd.position.set(0,1.82,-4.39);L.g.add(bd);
  box(pr,1.2,.04,.12,'#a8714a',1.4,.88,-4.36,{ol:false});box(pr,.12,.04,.04,'#ffffff',1.1,.92,-4.36,{ol:false});box(pr,.18,.06,.08,'#ff9ec4',1.5,.92,-4.36,{ol:false});
  const sg=signPlane(S0.i+' '+S0.n+' class',2.4,.42,S0.c,'#ffffff');sg.position.set(0,2.97,-4.42);L.g.add(sg);
  box(pr,1.7,.76,.8,'#c98f5e',0,0,-2.85);box(pr,1.78,.05,.88,'#ffffff',0,.76,-2.85,{ol:.01});sph(pr,.07,'#ff4d4d',.6,.88,-2.75,{ws:10,hs:8,ol:.01});cyl(pr,.008,.008,.06,'#5a3a24',.6,.94,-2.75,{seg:4,ol:false});
  for(let i=0;i<3;i++)box(pr,.32,.05,.24,['#ff7aa8','#7cc8ff','#ffd45c'][i],-.55,.81+i*.05,-2.95,{ry:i*.15,ol:.006});
  {const ch=buildFurn('chair','#7cc8ff');ch.position.set(0,0,-3.65);pr.add(ch);}
  col(L,-.9,-3.3,.9,-2.4);col(L,-.35,-4.05,.35,-3.35);
  SEATS.forEach(([x,z],i)=>{const c=['#ffd45c','#7fdcb5','#ff9ec4','#b79cff','#7cc8ff','#ffb36b'][i];box(pr,.84,.66,.52,c,x,0,z);box(pr,.9,.04,.58,'#ffffff',x,.66,z,{ol:.01});
    const ch=buildFurn('chair',c);ch.position.set(x,0,z+.55);ch.rotation.y=Math.PI;pr.add(ch);col(L,x-.46,z-.3,x+.46,z+.82);box(pr,.22,.012,.3,'#ffffff',x+.14,.701,z,{ry:.2,ol:false});});
  if(id==='math'){const a=signPlane('1  2  3  4  5  6  7  8  9  10',3.6,.5,'#ffffff','#5fa8ff');a.position.set(-5.95,2.2,0);a.rotation.y=Math.PI/2;L.g.add(a);
    const b=signPlane('△  □  ○  ☆',1.9,.55,'#fff6c8','#ff4d8d');b.position.set(-5.95,1.4,-2.4);b.rotation.y=Math.PI/2;L.g.add(b);
    box(pr,.05,.08,3.2,'#ffd45c',-5.95,1.0,1.4,{ol:.01});for(let k=0;k<17;k++)box(pr,.06,.04,.012,'#3d2c5e',-5.93,1.04,-.2+k*.2,{ol:false});
    box(pr,.7,.6,.12,'#c98f5e',-5.2,0,3.5);for(let r=0;r<4;r++){cyl(pr,.008,.008,.6,'#3d2c5e',-5.2,.12+r*.12,3.5,{rz:Math.PI/2,center:true,seg:4,ol:false});for(let k=0;k<5;k++)sph(pr,.03,['#ff4d6d','#ffd45c','#5fa8ff','#7fdcb5'][r],-5.45+k*.1+(r%2)*.08,.12+r*.12,3.5,{ws:6,hs:5,ol:false});}}
  else if(id==='english'){const a=signPlane('A B C D E F G H I J K L M N O P Q R S T U V W X Y Z',7.4,.4,'#ffffff','#ff4d8d');a.position.set(-5.95,2.66,0);a.rotation.y=Math.PI/2;L.g.add(a);   /* 🔤 all 26 letters, up above the bookcase */
    bookcase(pr,-5.75,1.4,Math.PI/2);col(L,-6,.1,-5.45,2.7);const b=signPlane('📚 Read every day!',1.9,.5,'#fff6c8','#3d2c5e');b.position.set(-5.95,1.5,-2.5);b.rotation.y=Math.PI/2;L.g.add(b);}
  else{box(pr,.04,1.4,2.4,'#5fa8ff',-5.96,1.0,0,{ol:.012});for(const [y,z,s] of [[1.85,-.6,1],[1.45,.5,1.3],[1.25,-.3,.7],[1.75,.8,.6]])sph(pr,.2*s,'#7fdcb5',-5.93,y,z,{s:[.2,.8,1.4],ws:8,hs:6,ol:false});
    const m=signPlane('🗺 The world',1.9,.34,'#ffffff','#3d2c5e');m.position.set(-5.93,2.64,0);m.rotation.y=Math.PI/2;L.g.add(m);
    box(pr,.6,.7,.6,'#c98f5e',-5.2,0,-3.5);cone(pr,.42,.5,'#e8c98f',-5.2,.7,-3.5,{seg:4,ry:Math.PI/4,ol:.012});colC(L,-5.2,-3.5,.45);
    cyl(pr,.12,.14,.8,'#c8cde0',-5.2,0,3.6,{seg:10,ol:.012});cyl(pr,.22,.18,.55,'#d8dcea',-5.2,.8,3.6,{seg:10,ol:.012});sph(pr,.16,'#c8cde0',-5.2,1.55,3.6,{ws:10,hs:8,ol:.012});box(pr,.04,.04,.2,'#3d2c5e',-5.05,1.56,3.6,{ol:false});
    cone(pr,.05,.25,'#ff4d6d',-5.2,1.7,3.6,{seg:6,ol:.008});colC(L,-5.2,3.6,.35);
    const b=signPlane('🏰 Knights & castles',2.0,.5,'#fff6c8','#3d2c5e');b.position.set(-5.95,1.5,-2.5);b.rotation.y=Math.PI/2;L.g.add(b);}
  inter(L,{x:0,z:3.8,r:1.9,icon:'🚪',label:'Back to the hallway',act:()=>leaveClass(id)});
  inter(L,{x:0,z:-1.85,r:1.7,icon:()=>tcHere(id)?'📚':'🪑',label:()=>tcHere(id)?'Sit down and start the lesson!':"The teacher's desk",pri:()=>tcHere(id),act:()=>tcDesk(id)});
  L.kids=null;bake(sh,false);bake(pr,true,0,null,1);}}
function buildFireStation(){const {L,sh,pr}=room('fire',1500,'#f6dcd6','concrete');
  fireTruck(pr,-2.6,-.9,0);col(L,-3.7,-3.6,-1.5,1.85);
  cyl(pr,.07,.07,3.3,'#e6e6ef',3.8,0,-2.6,{seg:10,ol:.012});const ring=new THREE.Mesh(new THREE.TorusGeometry(.4,.06,6,20),mat('#2e2347'));ring.rotation.x=Math.PI/2;ring.position.set(3.8,3.28,-2.6);pr.add(ring);colC(L,3.8,-2.6,.2);
  inter(L,{x:3.8,z:-1.8,r:1.6,icon:'🚒',label:'Pretend fire-pole slide',act:()=>{SFX.whee();floatText('Wheee! 🚒',L.ox+3.8,1.8,L.oz-2.6,{h:.7});toast('Wheee! A pretend fire-pole slide! 🚒',2.8);qEvent('fire');}});
  for(let i=0;i<4;i++){const z=-1+i*.75;box(pr,.55,1.9,.6,'#ff6b6b',5.65,0,z);box(pr,.02,.5,.04,'#ffffff',5.36,1.1,z+.12,{ol:false});sph(pr,.2,'#ffd45c',5.65,2.05,z,{s:[1,.6,1.1],ws:10,hs:6,ol:.012});}col(L,5.3,-1.35,6,2.0);
  cyl(pr,.32,.32,.7,'#ff4d4d',5.6,1.2,-3.6,{rz:Math.PI/2,center:true,seg:16});col(L,5.2,-4.0,6,-3.2);
  box(pr,.62,.62,.05,'#d3262f',1.7,2.3,-4.45,{ol:.012});cyl(pr,.07,.07,.2,'#8f6244',1.7,2.3,-4.38,{rx:Math.PI/2,center:true,seg:6,ol:false});sph(pr,.28,'#ffd45c',1.7,2.3,-4.28,{s:[1,1,.6],ws:12,hs:8});inter(L,{x:1.7,z:-3.5,r:1.7,icon:'🔔',label:'Ring the bell',act:()=>{SFX.honk();floatText('🔔',L.ox+1.7,2.6,L.oz-4.1,{h:.6});toast('DING DING DING! 🔔',2.4);}});
  const b1=signPlane('🚒 Fire Station',4.8,.55,'#ffffff','#d94b4b');b1.position.set(-1.5,2.8,-4.42);L.g.add(b1);
  bake(sh,false);bake(pr,true,0,null,1);return L;}
function pizzaModel(g,x,y,z,k){cyl(g,.3,.3,.05,'#e8a85c',x,y,z,{seg:18,ol:.012});cyl(g,.25,.25,.02,k===2?'#ffe9a8':'#ffd45c',x,y+.05,z,{seg:18,ol:false});
  for(let i=0;i<6;i++){const a=i/6*TAU+.3,r=i%2?.15:.09;cyl(g,.042,.042,.015,k===1?'#5fbf74':'#d9483b',x+Math.cos(a)*r,y+.07,z+Math.sin(a)*r,{seg:8,ol:false});}}
function pizzaBox(g,x,y,z){box(g,.62,.09,.62,'#ffffff',x,y,z,{ol:.012});box(g,.3,.004,.3,'#ff6b6b',x,y+.09,z,{ol:false});}
/* 🏢 one floor of the apartment hallway: numbered doors, stairs up and down */
const FLAT_POS=[[-6.5,-1],[-4.25,1],[-2,-1],[.25,1],[2.5,-1]],FLAT_DC=['#ff7aa8','#7cc8ff','#ffd45c','#5fd4b0','#b79cff'];
const FLOOR_C=[null,{w:'#fff0e2',s:'#ffc2b8',r:'#ff8a8a',n:'#e0605a'},{w:'#eaf3ff',s:'#b7d8fb',r:'#7cc8ff',n:'#3f8fd6'},{w:'#ecfbf2',s:'#b3ebd0',r:'#7fdcb5',n:'#2f9e6e'}];
function plateTex(t,bg,fg,w,h,fit){w=w||256;h=h||150;fit=fit||t;   /* fit: the text whose size it takes (two plates side by side keep one letter size) */const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  x.fillStyle='#3d2c5e';rr(x,0,0,w,h,28);x.fill();x.fillStyle=bg;rr(x,9,9,w-18,h-18,21);x.fill();
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let fs=Math.round(h*.62);x.font=`900 ${fs}px ${FONT}`;
  while(x.measureText(fit).width>w*.84&&fs>12){fs-=3;x.font=`900 ${fs}px ${FONT}`;}let b=inkOf(fit,x.font,'middle');while(b.w>w*.84&&fs>12){fs-=3;x.font=`900 ${fs}px ${FONT}`;b=inkOf(fit,x.font,'middle');}if(fit!==t)b=inkOf(t,x.font,'middle');x.textAlign='left';x.fillText(t,w/2-b.cx,h/2-b.cy);   /* centred by the ink (run 4, job 5) */
  const T=new THREE.CanvasTexture(c);T.anisotropy=4;return T;}
function plate(g,t,bg,fg,w,h,x,y,z,ry,two,fit){const M=new THREE.MeshBasicMaterial({map:plateTex(t,bg,fg,512,Math.round(512*h/w),fit)});
  for(const k of two?[0,1]:[0]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),M);m.position.set(x,y,z);m.rotation.y=(ry||0)+k*Math.PI;g.add(m);}}
function buildAptFloor(f){const W=19,D=4.4,H=3,hx=W/2,hz=D/2,C=FLOOR_C[f],L=makeLoc('apt'+f,'in',1600+f*100,0,[-hx,-hz,hx,hz]),sh=new THREE.Group();L.g.add(sh);
  const wm=mat(C.w),fm=toon({map:floorTex('wood')});fm.map.repeat.set(5,1.2);const cm=mat('#f4ece2');   /* (owner 6 Dec: the ceiling glowed white at night) a ceiling takes the light like the walls */
  const flat=(w,d,x,z,m,y,down)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);p.rotation.x=down?Math.PI/2:-Math.PI/2;p.position.set(x,y||0,z);p.userData.keep=1;if(!down)p.receiveShadow=true;sh.add(p);};
  flat(15.1,D,-1.95,0,fm);flat(3.9,f>1?2.95:D,7.55,f>1?-.725:0,fm);
  flat(15.1,D,-1.95,0,cm,H,true);flat(3.9,f<3?2.95:D,7.55,f<3?.725:0,cm,H,true);
  for(const [w,d,x,z] of[[W+.6,.3,0,-hz-.15],[W+.6,.3,0,hz+.15],[.3,D,-hx-.15,0],[.3,D,hx+.15,0]])box(sh,w,H,d,null,x,0,z,{mat:wm,ol:false});
  for(const [w,d,x,z] of[[W,.04,0,-hz+.02],[W,.04,0,hz-.02],[.04,D,-hx+.02,0],[.04,D,hx-.02,0]]){box(sh,w,.95,d,C.s,x,0,z,{ol:false});box(sh,w+.02,.08,d+.04,'#ffffff',x,.92,z,{ol:.012});}
  col(L,-hx-1,-hz-1,hx+1,-hz);col(L,-hx-1,hz,hx+1,hz+1);col(L,-hx-1,-hz,-hx,hz);col(L,hx,-hz,hx+1,hz);
  box(sh,14.6,.02,1.3,C.r,-2.2,0,0,{ol:false});
  for(const x of[-6.5,-2,2.5]){cyl(sh,.42,.3,.16,'#ffffff',x,H-.16,0,{seg:16});sph(sh,.22,null,x,H-.2,0,{mat:GLOW,ol:false,ws:12,hs:8});}
  /* the 5 flats on this floor */
  for(let d=1;d<=5;d++){const [dx,side]=FLAT_POS[d-1],wz=side*hz,ry=side<0?0:Math.PI,num=f*10+d,dc=FLAT_DC[d-1];
    doorAt(sh,dx,wz,ry,dc,false,true);plate(sh,String(num),'#ffffff','#3d2c5e',.42,.26,dx,1.95,wz-side*.095,ry);
    box(sh,1.0,.03,.6,'#c98f5e',dx,0,wz-side*.45,{ol:false});
    FLAT_SPOT[num]={x:L.ox+dx,z:L.oz+wz-side*.02,ry,dc,wc:C.w,sd:2.65,flat:num,wallT:.32,n:'flat '+num};
    inter(L,{x:dx,z:wz-side*1.1,r:1.5,icon:()=>mfDoor(f,d)?'🎩':dsFlat(num)&&!dlCarrying()?'🎨':'🚪',label:()=>mfDoor(f,d)?'Enter the Velvet Room (Mafia) 🎩':dlCarrying()?`Knock and deliver 🍕`:dsFlat(num)?'Go in and decorate 🎨':`Knock on door ${num}`,pri:()=>dlCarrying()||dsFlat(num)||mfDoor(f,d),act:()=>mfDoor(f,d)?mfEnter():knockFlat(f,d)});}
  plate(sh,`Floor ${f} · flats ${f}1–${f}5`,C.r,'#ffffff',2.4,.42,1.4,2.45,0,Math.PI/2,true);
  box(sh,.04,.5,.04,'#ffffff',1.4,2.66,-1.0,{ol:false});box(sh,.04,.5,.04,'#ffffff',1.4,2.66,1.0,{ol:false});
  /* stairs going up (north side) */
  const wood='#d9a46c',swm={color:new THREE.Color(C.w)};   /* 🪜 the stairwells: hallway walls and a ceiling (they were a dark void with a floating lamp) */
  if(f<3){for(let i=0;i<12;i++)box(sh,.325,(i+1)*.25,1.45,wood,5.6+i*.325+.1625,0,-1.475,{ol:.012});
    shaftAt(sh,3.9,3.2,1.45,7.55,H+1.6,-1.475,swm,'#fffaf2',1,0);stairEnd(sh,hx,1,H,H+3.2,-1.475,1.45,wm,1,1);cyl(sh,.3,.22,.12,'#ffffff',9.1,H+3.08,-1.475,{seg:14});sph(sh,.16,null,9.1,H+3.04,-1.475,{mat:GLOW,ol:false,ws:12,hs:8});
    for(let i=0;i<12;i+=2)box(sh,.05,.9,.05,'#ffffff',5.6+i*.325+.16,(i+1)*.25,-.78,{ol:false});
    box(sh,4.92,.07,.08,'#ffffff',7.55,.95+1.5,-.78,{rz:Math.atan2(3,3.9),center:true,ol:.01});
    plate(sh,`⬆️ Floor ${f+1}`,'#ffffff','#3d2c5e',1.0,.38,5.25,2.25,-1.475,-Math.PI/2,true);   /* low enough to show under the ceiling sign from the door */
    inter(L,{x:5.0,z:-1.4,r:1.5,icon:'⬆️',label:'Go up to floor '+(f+1),act:()=>climb(f,1)});}
  else{windowAt(sh,hx-.02,1.0,-1.475,-Math.PI/2,'#ffffff',1,1.25,{view:1});const pl=buildFurn('plant');pl.position.set(8.8,0,-1.6);sh.add(pl);const bn=buildFurn('sofa','#b79cff');bn.position.set(7.2,0,-1.75);bn.scale.setScalar(.8);sh.add(bn);}
  /* stairs going down (south side) */
  if(f>1){shaftAt(sh,3.9,3.2,1.45,7.55,-1.6,1.475,swm,'#8f6b4c',0,0);stairEnd(sh,hx,1,-H,0,1.475,1.45,wm,1,-1);
    for(let i=0;i<12;i++)box(sh,.325,3-(i+1)*.25,1.45,wood,5.6+i*.325+.1625,-3,1.475,{ol:.012});
    for(let i=0;i<5;i++)box(sh,.06,1.0,.06,'#ffffff',5.65+i*.95,0,.78,{ol:false});box(sh,3.9,.08,.1,'#ffffff',7.55,1.0,.78,{ol:.01});
    plate(sh,`⬇️ Floor ${f-1}`,'#ffffff','#3d2c5e',1.0,.38,5.25,2.25,1.475,-Math.PI/2,true);
    inter(L,{x:5.0,z:1.4,r:1.5,icon:'⬇️',label:'Go down to floor '+(f-1),act:()=>climb(f,-1)});}
  else{for(let r=0;r<2;r++)for(let c=0;c<5;c++)box(sh,.42,.34,.3,'#c9ced8',6.6+c*.46,1.0+r*.4,2.02,{ol:.01});
    const pl=buildFurn('plant');pl.position.set(9,0,1.7);sh.add(pl);}
  col(L,5.6,-hz,hx,-.75);col(L,5.6,.75,hx,hz);
  /* way out (ground floor) or a window (upper floors) */
  if(f===1){doorAt(sh,-hx,0,Math.PI/2,null,true,true);inter(L,{x:-8.6,z:0,r:1.7,icon:'🚪',label:'Go outside',act:()=>exitApt()});}
  else{windowAt(sh,-hx+.02,1.0,0,Math.PI/2,'#ffffff',1,1.25,{view:1});const pl=buildFurn('plant');pl.position.set(-8.9,0,1.6);sh.add(pl);}
}
/* 🎩 flat 31 in the apartments by the park is the Velvet Room, the Mafia club (4 Dec, owner); a delivery or decorating job there still wins */
function mfDoor(f,d){return APT.b==='ap3'&&f===3&&d===1&&!(dlCarrying()&&S.dl.o.h===APT.b&&S.dl.o.flat===31)&&!dsFlat(31);}   /* (hunt r32 C04) a pizza for another address still lets you into the club */
function buildApts(){for(let f=1;f<=3;f++){PANE_LV=f-1;buildAptFloor(f);}PANE_LV=0;}
function buildPizzeria(){const {L,sh,pr}=room('pizza',1600,'#fff0e0','pizza');
  // the counter where you pick up pizzas
  box(pr,5.2,1.0,.9,'#ff6b6b',0,0,-3.0);box(pr,5.4,.1,1.04,'#ffffff',0,1.0,-3.0,{ol:.02});for(let i=0;i<5;i++)box(pr,.5,.6,.02,'#ffffff',-2+i,.2,-2.54,{ol:false});col(L,-2.75,-3.55,2.75,-2.45);
  pizzaModel(pr,-1.6,1.1,-3.0,0);pizzaModel(pr,-.55,1.1,-3.0,1);pizzaBox(pr,.6,1.1,-3.0);pizzaBox(pr,.6,1.19,-3.0);pizzaBox(pr,1.7,1.1,-3.0);
  // the pizza oven
  box(pr,2.0,.9,1.6,'#c96b4f',4.6,0,-3.6);sph(pr,.95,'#d9805f',4.6,.9,-3.6,{s:[1,.8,1],ws:16,hs:10});cyl(pr,.16,.16,1.6,'#a8714a',4.6,1.5,-4.0,{seg:10});
  {const ov=new THREE.Group();ov.position.set(4.6,1.17,-2.7);ov.rotation.x=-.45;pr.add(ov);   /* 🔥 the oven mouth sits on the dome's front, tilted like it */
    box(ov,.8,.5,.06,'#2e2347',0,0,0,{center:true,ol:false});box(ov,.62,.22,.04,'#ff8a2b',0,-.06,.045,{center:true,ol:false});box(ov,.4,.1,.03,'#ffd45c',0,-.05,.075,{center:true,ol:false});}col(L,3.55,-4.5,5.65,-2.75);
  // pizza boxes waiting to be delivered
  box(pr,1.4,.8,1.0,'#c98f5e',-4.8,0,-3.6);for(let i=0;i<7;i++)pizzaBox(pr,-4.8+(i%2?.04:-.03),.8+i*.095,-3.6);col(L,-5.55,-4.15,-4.05,-3.05);
  const ds=signPlane('🛵 Delivery',1.6,.42,'#ff6b6b','#ffffff');ds.position.set(-4.8,2.2,-4.44);L.g.add(ds);
  const mb=menuBoard(2.6,1.4,'Pizza!',[['🍕 Pizza',fpr('pizza')],['🍕 Pizza slice',fpr('slice')],['🥖 Garlic bread',fpr('garlic')]]);mb.position.set(0,2.3,-4.44);L.g.add(mb);
  for(const [tx,tz,c] of [[3.4,1.3,'#ffffff'],[-3.2,1.6,'#ff6b6b']]){const t=buildFurn('table',c);t.position.set(tx,0,tz);pr.add(t);colC(L,tx,tz,.62);pizzaModel(pr,tx,.78,tz,tx>0?2:0);
    seatAt(L,pr,tx-1.05,tz,Math.PI/2,WOOD);seatAt(L,pr,tx+1.05,tz,-Math.PI/2,WOOD);}
  bake(sh,false);bake(pr,true,0,null,1);return L;}
function buildStudio(){BENCH_L=null;const L=makeLoc('studio','in',700,0,[-4,-4,4,4]);const g=new THREE.Group();L.g.add(g);
  cyl(g,1.25,1.25,.08,'#ffd6ec',0,0,0,{seg:40,ol:.03});cyl(g,.9,.9,.09,'#ffe9f4',0,0,0,{seg:40,ol:false});
  const r=seeded(11),C=['#ff7aa8','#ffd45c','#5fd4b0','#7cc8ff','#b79cff'];
  for(let i=0;i<18;i++){const a=r()*TAU,d=2.2+r()*2.6;sph(g,.06+r()*.07,C[i%5],Math.cos(a)*d,.5+r()*2.6,-1.4-r()*2.6,{ws:8,hs:6,ol:.012});}
  bake(g,true);return L;}
/* 🐾 the new Pet Shop (pets and farm update, stage 4b; the book's model-petshop-new, picked 31 Oct): 3 open floors as ONE room, 14 x 10, no fade between
   floors. The room is the book's shop:room (PACKM 'shop.room', moved down 8 cm so floor 1 is at 0); the game adds the right and front walls, the door,
   the ceiling, shelves of snacks and the clothes rack. Floors at PSH.F (0, 3.34, 6.54); stairs 1 to 2 on the left wall, 2 to 3 on the right, both rising
   from z 4.2 to z .1 in 14 even steps (moves-petshop-stairs); the open middle x -3.2..3.2, z -2..2.6 has rails on floors 2 and 3. psTick (js/09-mainloop.js)
   is the floor physics: where you stand is your floor (P.cy), a step is at most .45, the open middle and the stair sides are solid. Pieces that stand on a
   floor collide only on that floor (col .fl, see collideXZ). Animals: each kind at its cozy spot (moves-petshop-spots), no cages */
const PSH={F:[0,3.34,6.54],R:3.34,SX:[[-6.75,-5.15,0],[5.15,6.75,1]],SZ0:.1,SZ1:4.2,N:14,VX:3.2,VZ0:-2,VZ1:2.6};
/* the height of the stairs of flight k at z (room frame): the top of the step you stand on */
function psStairH(k,z){return PSH.F[k]+Math.min(PSH.R,clamp((PSH.SZ1-z)/(PSH.SZ1-PSH.SZ0),0,1)*PSH.R+PSH.R/PSH.N/2);}   /* (24 Nov, owner: running up the stairs was scuffy: you hopped up every step. Now you glide up a smooth slope through the middle of the steps, half a step at most from each step top) */
/* where you can stand at x,z (room frame) with your feet at c: the highest floor within a step up; null = solid (a stair's side, or a drop) */
function psSupport(x,z,c){let h=-1;const inM=Math.abs(x)<PSH.VX&&z>PSH.VZ0&&z<PSH.VZ1;
  const cand=y=>{if(y<=c+.45&&y>h)h=y;};cand(0);
  if(!inM&&!(x<-5.2&&z>PSH.SZ0))cand(PSH.F[1]);if(!inM&&!(x>5.2&&z>PSH.SZ0))cand(PSH.F[2]);
  for(const [x0,x1,k] of PSH.SX)if(x>=x0&&x<=x1&&z>=PSH.SZ0&&z<=PSH.SZ1){const s=psStairH(k,z);if(s>c+.45&&PSH.F[k]<=c+.1)return null;cand(s);}
  return h<c-.45?null:h;}
const psFl=c=>c>PSH.F[2]-.6?2:c>PSH.F[1]-.6?1:0;   /* the floor a height is on */
function buildPetShop(){
  const L=makeLoc('pets','in',500,0,[-6.8,-4.8,6.88,4.94]);const W=14,D=10,H=11.3,F=PSH.F;L.W=W/2;L.D=D/2;L.items=new THREE.Group();scene.add(L.items);L.psh=1;
  const g=new THREE.Group(),pr=new THREE.Group();g.position.y=-.08;L.g.add(g,pr);const room=packBuild('shop.room').root;g.add(room);
  /* (24 Nov, owner: "the monkey goes inside the ceiling") the top floor is 1.48 m taller: the book's back and left walls stretched up to the new ceiling at H.
     Its flat window panes, their sills and its 'Big pets' board come out: the game's windows with the painted view and one board go in their place */
  {const R=PACKM.o['shop.room'].n[2],kill=[];R.forEach((nd,i)=>{const o=room.children[i];if(nd[0]===0&&[447,448,449,450].includes(nd[1])){o.scale.y=(H+.08)/9.9;o.position.y=(H+.08)/2;}
    else if((nd[0]===0&&[452,453,454].includes(nd[1]))||(nd[0]===2&&nd[2][0]==='Big pets'))kill.push(o);});for(const o of kill)room.remove(o);}
  /* the right and front walls, the door, the ceiling (the book's room is a cut-away with low walls there) */
  const wm=mat('#e6f8f0');box(pr,.3,H,D+.6,null,W/2+.15,0,0,{mat:wm,ol:false});box(pr,W+.6,H,.3,null,0,0,D/2+.15,{mat:wm,ol:false});
  {const ce=new THREE.Mesh(new THREE.PlaneGeometry(W+.4,D+.4),new THREE.MeshBasicMaterial({color:'#e2f1eb'}));ce.rotation.x=Math.PI/2;ce.position.y=H;ce.userData.keep=1;L.g.add(ce);}
  doorAt(pr,0,D/2-.02,Math.PI,null,true,true);for(const f of[1,2])for(const x of[-3.5,3.5])windowIn(pr,x,F[f]+1.2,D/2-.02,Math.PI,'#ffd45c');windowIn(pr,W/2-.02,1.2,-1.4,-Math.PI/2,'#ffd45c');for(const [f,x] of[[0,-4.5],[0,0],[1,-4.5],[1,0],[1,4.5],[2,-3.3],[2,0],[2,4.5]])windowIn(pr,x,F[f]+1.2,-D/2+.22,0,'#ffd45c');   /* (none behind the cat tree; upstairs one clear of the cat show board) */box(pr,3.3,.78,.1,'#ffd45c',0,F[2]+3.35-.39,-D/2+.27,{ol:.02});
  /* floor 1: snacks and toys on the right wall, the pet clothes rack by the door */
  shelfUnit(pr,6.45,-1.5,-Math.PI/2,2.6,['petfood','catfood','bunnyfood'],'#ffffff',.5);petClothesRack(pr,3.4,4.45,Math.PI,2.4,['bow','hat','collar','scarf','pcrown','bowtie','cape','wings']);
  const c1=(x1,z1,x2,z2,fl)=>{col(L,x1,z1,x2,z2);L.cols[L.cols.length-1].fl=fl;},cc=(x,z,r,fl)=>{colC(L,x,z,r);L.cols[L.cols.length-1].fl=fl;};
  /* what stands on each floor (room frame, from the book's layout) */
  c1(5.05,1.0,5.95,3.8,0);c1(1.1,-4.8,2.4,-4.35,0);c1(-2.4,-4.8,-1.1,-4.35,0);c1(-5.2,-4.8,-2.6,-3.9,0);c1(3.1,-4.8,6.4,-3.95,0);c1(6.0,-2.85,6.88,-.15,0);c1(2.15,4.0,4.65,4.94,0);
  cc(0,.3,1.75,0);   /* the play hill with the shop tree */
  cc(-4.6,-3.5,1.05,1);cc(4.4,-3.5,1.2,1);c1(-1.05,3.6,1.05,4.6,1);
  c1(-6.8,-4.8,-3.6,-2.9,2);c1(-2.4,-4.8,2.35,-2.1,2);c1(-6.55,2.65,-5.15,4.85,2);
  bake(g,true,0,null,1);bake(pr,true,0,null,1);   /* (hunt r43 A01: the fixtures too skip their off-screen spans) (the whole room: few draws, like the old shop) */
  /* the animals at their spots: pens are small (a bed, a seat, a tub); y = where they stand; fixed = one spot and a move */
  const hill=(x,z)=>{const q=1-(x*x+((z-.3)/.85)**2)/(1.9*1.9);return q>0?.95*Math.sqrt(q):0;};
  L.pens=[{type:'dog',kinds:['dog','pug','pomchi','sausage'],x0:-5.0,x1:-2.9,z0:-3.3,z1:-2.2,fl:0,flat:1},{type:'cat',kinds:['cat','cat'],x0:3.4,x1:5.0,z0:-4.45,z1:-4.45,y:.48,fl:0},
    {type:'bunny',kinds:['bunny','bunny'],x0:-1.5,x1:-.4,z0:-.6,z1:1.3,hill,fl:0},{type:'hamster',kinds:['hamster'],x0:.5,x1:.8,z0:.9,z1:1.2,hill,fl:0},
    {type:'capybara',kinds:['capybara'],x0:-4.7,x1:-4.7,z0:-3.45,z1:-3.45,y:F[1]+.12,fl:1,swim:1,face:.6},{type:'duck',kinds:['duck','duck'],x0:3.95,x1:4.85,z0:-4.1,z1:-2.9,lanes:[[-4.3,-4.05],[-2.95,-2.7]],y:F[1]+.27,fl:1,swim:1},
    {type:'owl',kinds:['owl'],x0:Math.cos(.3)*.83,x1:Math.cos(.3)*.83,z0:.3+Math.sin(.3)*.83,z1:.3+Math.sin(.3)*.83,y:4.16,fl:1,face:Math.atan2(-Math.cos(.3),-Math.sin(.3))+Math.PI/2},
    {type:'bear',kinds:['bear'],x0:-5.35,x1:-5.35,z0:-2.4,z1:-2.4,y:F[2]+.42,fl:2,mv:'bear.tv',face:Math.PI},{type:'seal',kinds:['seal'],x0:.95,x1:.95,z0:-3.2,z1:-3.2,y:F[2]+.24,fl:2,mv:'seal.swim',face:.8,swim:1},
    {type:'monkey',kinds:['monkey'],x0:-5.85,x1:-5.85,z0:3.4,z1:3.4,y:F[2]+2.62,fl:2,mv:'monkey.happy',face:Math.PI/2}];
  {const s=signPlane('🐒 🦭 🐻 🐍 Big pets',3.0,.6,'#ffd45c','#2f8f78');s.position.set(0,F[2]+3.35,-D/2+.34);L.g.add(s);}   /* one 'Big pets' board over the big pets' wall (its board is in the room's bake, with the windows) */
  inter(L,{x:4.2,z:-3.6,r:1.8,icon:'🔒',label:'Big pets',when:()=>psFl(P.cy||0)===2,act:openBig});   /* 🔒 what the big-needs pets still need (Ms. Paws says it), and adopting them */
  inter(L,{x:0,z:4.3,r:1.9,icon:'🚪',label:'Go outside',when:()=>psFl(P.cy||0)===0,act:()=>exitTo('pets')});
  inter(L,{x:4.4,z:2.4,r:2,icon:'🛒',label:'Buy pet food, toys & clothes',when:()=>psFl(P.cy||0)===0,act:()=>openShop('pets')});
  inter(L,{x:3.4,z:3.6,r:1.6,icon:'👒',label:'Pet clothes',when:()=>psFl(P.cy||0)===0,act:()=>openShop('pets')});
  return L;
}
/* 🩺 the vet station's models (pets and farm update, stage 4): the book's non-living pack v164 (vet:clinic, vet:table ... vet:treat, picked 31 Oct), copied as they are.
   VT = the clinic's colours: lavender walls, violet and deep purple, butter yellow */
/* (the pack's soft rounded box: its own signature, centred; the game's rbox is another one) */
function vrboxGeo(w,h,d,r,grow){r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);const s=new THREE.Shape(),x=w/2-r,y=h/2-r;s.moveTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);s.lineTo(-x,y);s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelThickness:r+grow,bevelSize:r+grow,bevelSegments:5,curveSegments:4});g.translate(0,0,-(d-2*r)/2);g.computeVertexNormals();return g;}
function vrbox(g,w,h,d,r,c,x,y,z,o={}){const m=new THREE.Mesh(vrboxGeo(w,h,d,r,0),o.mat||mat(c));m.position.set(x,y,z);if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;if(o.rz)m.rotation.z=o.rz;g.add(m);
  if(o.ol!==false){const h2=new THREE.Mesh(vrboxGeo(w,h,d,r,o.ol||.014),OL);h2.position.copy(m.position);h2.rotation.copy(m.rotation);g.add(h2);}return m;}
function pawSign(g,x,y,z,s,c,bg){const p=new THREE.Group();p.position.set(x,y,z);p.scale.setScalar(s);g.add(p);
  if(bg){const d=new THREE.Mesh(new THREE.CircleGeometry(.5,28),mat(bg));p.add(d);const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.04,6,28),OL);p.add(r);}
  const pad=new THREE.Mesh(new THREE.CircleGeometry(.17,20),mat(c));pad.scale.set(1.15,.95,1);pad.position.set(0,-.1,.01);p.add(pad);
  for(const [tx,ty] of[[-.24,.1],[-.09,.24],[.09,.24],[.24,.1]]){const t=new THREE.Mesh(new THREE.CircleGeometry(.075,16),mat(c));t.scale.set(.9,1.15,1);t.position.set(tx,ty,.01);p.add(t);}
  return p;}
const VT={wall:'#efe6ff',acc:'#8a5fd6',deep:'#5a3d9a',pale:'#d9c8ff',sun:'#ffd86b',floor:'#d8cdea',wood:'#b79cff'};
function vetTable(g,t=VT){const S='#d8d0ea';box(g,1.3,.06,.7,S,0,.86,0,{ol:.012});vrbox(g,1.1,.05,.55,.02,t.sun,0,.94,0,{ol:.008});
  for(const x of[-.5,.5])for(const z of[-.25,.25])cyl(g,.035,.035,.86,t.deep,x,0,z,{seg:8,ol:.008});box(g,1.1,.04,.5,t.pale,0,.25,0,{ol:.008});
  box(g,.5,.28,.4,t.acc,.95,0,.1,{ol:.01});box(g,.5,.05,.4,t.sun,.95,.28,.1,{ol:false});
  cyl(g,.025,.025,1.1,t.deep,-.62,.9,-.3,{seg:6,ol:.006});cyl(g,.02,.02,.45,t.deep,-.45,1.98,-.3,{rz:-1.2,center:true,seg:6,ol:.006});
  const sh=new THREE.Mesh(new THREE.ConeGeometry(.14,.14,14,1,true),mat(t.acc));sh.material.side=THREE.DoubleSide;sh.position.set(-.25,1.82,-.3);g.add(sh);sph(g,.06,null,-.25,1.77,-.3,{mat:toon({color:'#fff6d6',emissive:new THREE.Color('#ffe9a8'),emissiveIntensity:.6}),ol:false});}
function vetScale(g,t=VT){box(g,.8,.08,.6,t.pale,0,0,0,{ol:.01});vrbox(g,.7,.03,.5,.02,t.acc,0,.095,0,{ol:false});pawSign(g,0,.115,0,.5,t.sun).rotation.x=-Math.PI/2;
  cyl(g,.03,.03,.9,t.deep,0,.08,-.26,{seg:6,ol:.006});box(g,.34,.24,.08,t.deep,0,.95,-.26,{ol:.01});
  const sg=signPlane('2.4 kg',.26,.1,'#fff3c4','#5a3d9a');sg.position.set(0,1.02,-.215);g.add(sg);}
function vetShelf(g,t=VT){const W=1.4,H=1.8,D=.36;box(g,W,H,.04,t.pale,0,0,-D/2+.02);for(const s of[-1,1])box(g,.04,H,D,t.acc,s*(W/2-.02),0,0,{ol:.01});
  const C=['#ff7aa8','#7cc8ff','#5fd4b0',t.sun,t.acc,'#ffffff'];for(let r=0;r<4;r++){const y=.1+r*.43;box(g,W-.04,.03,D-.02,t.acc,0,y,0,{ol:.006});
    for(let k=0;k<6;k++){const x=-W/2+.16+k*.22,c=C[(k+r)%6];if((k+r)%3===0){box(g,.15,.2,.15,c,x,y+.03,0,{ol:.006});box(g,.15,.06,.152,'#ffffff',x,y+.1,0,{ol:false});}
      else{cyl(g,.05,.05,.17,c,x,y+.03,0,{seg:10,ol:.006});cyl(g,.035,.035,.04,'#ffffff',x,y+.2,0,{seg:10,ol:false});}}}
  box(g,W,.06,D+.02,t.deep,0,H,0,{ol:.01});}
function vetCounter(g,t=VT){vrbox(g,2.0,1.0,.6,.08,t.acc,0,.5,0);box(g,2.1,.06,.7,t.sun,0,1.0,0,{ol:.012});pawSign(g,0,.55,.305,.55,t.sun);
  box(g,.4,.28,.03,t.deep,-.55,1.06,-.12,{ol:.008});box(g,.36,.24,.01,null,-.55,1.08,-.104,{mat:toon({color:'#e6dcff',emissive:new THREE.Color('#b79cff'),emissiveIntensity:.35}),ol:false});box(g,.06,.06,.04,t.deep,-.55,1.0,-.12,{ol:false});
  cyl(g,.06,.07,.02,t.sun,.5,1.03,.1,{seg:12,ol:.006});sph(g,.055,t.sun,.5,1.06,.1,{s:[1,.8,1],ws:10,hs:6,ol:.006});
  cyl(g,.09,.09,.18,null,.2,1.03,.05,{mat:toon({color:'#efe6ff',transparent:true,opacity:.6}),seg:12,ol:.006});for(let i=0;i<5;i++)sph(g,.03,'#c48a5a',.2+Math.cos(i*1.3)*.04,1.07+(i%2)*.04,.05+Math.sin(i*1.3)*.04,{ws:6,hs:4,ol:false});}
function vetBench(g,t=VT){for(let i=0;i<3;i++){const x=-.6+i*.6;vrbox(g,.5,.1,.48,.04,t.acc,x,.48,0,{ol:.01});vrbox(g,.5,.5,.08,.04,t.acc,x,.78,-.22,{ol:.01});}
  box(g,1.8,.06,.45,t.deep,0,.38,0,{ol:.008});box(g,1.8,.1,.06,t.deep,0,.65,-.24,{ol:.008});for(const x of[-.8,.8])for(const z of[-.18,.18])cyl(g,.03,.03,.38,t.deep,x,0,z,{seg:6,ol:.006});
  for(const x of[-.6,.6])sph(g,.11,t.sun,x,.62,-.05,{s:[1,.6,1],ws:10,hs:6,ol:.006});}
function vetBigTable(g,t=VT){vrbox(g,2.6,.42,1.5,.1,t.acc,0,.21,0);vrbox(g,2.4,.08,1.3,.04,t.sun,0,.46,0,{ol:.01});
  {const RL=1.6,L=Math.hypot(RL,.46),a=Math.atan2(.46,RL);const p=new THREE.Group();p.position.set(1.3+RL/2,.25,0);p.rotation.z=-a;g.add(p);box(p,L,.1,1.1,t.acc,0,0,0,{center:true,ol:.012});for(const s of[-1,1])box(p,L,.14,.06,t.deep,0,.06,s*.55,{center:true,ol:.008});for(let i=0;i<5;i++)box(p,.06,.03,1.0,t.sun,-L/2+.25+i*.3,.065,0,{center:true,ol:false});}
  cyl(g,.05,.06,1.9,t.deep,-1.1,.5,-.6,{seg:8,ol:.008});cyl(g,.18,.2,.05,t.deep,-1.1,.46,-.6,{seg:12,ol:.006});cyl(g,.02,.02,.6,t.deep,-.85,2.38,-.6,{rz:-1.2,center:true,seg:6,ol:.006});
  const sh=new THREE.Mesh(new THREE.ConeGeometry(.18,.16,14,1,true),mat(t.acc));sh.material.side=THREE.DoubleSide;sh.position.set(-.55,2.2,-.6);g.add(sh);sph(g,.07,null,-.55,2.14,-.6,{mat:toon({color:'#fff6d6',emissive:new THREE.Color('#ffe9a8'),emissiveIntensity:.6}),ol:false});}
function vetCoffee(g,t=VT){cyl(g,.65,.65,.06,t.sun,0,.5,0,{seg:24,ol:.012});cyl(g,.08,.12,.5,t.deep,0,0,0,{seg:10,ol:.008});cyl(g,.3,.3,.04,t.deep,0,0,0,{seg:16,ol:.006});
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4,x=Math.cos(a)*1.0,z=Math.sin(a)*1.0,p=new THREE.Group();p.position.set(x,0,z);p.rotation.y=-a-Math.PI/2;p.scale.setScalar(.8);g.add(p);
    vrbox(p,.62,.4,.6,.12,t.acc,0,.2,0);vrbox(p,.62,.5,.16,.08,t.acc,0,.6,-.26);vrbox(p,.5,.08,.46,.04,t.pale,0,.43,.04,{ol:false});
    const m=new THREE.Group();m.position.set(Math.cos(a)*.35,.56,Math.sin(a)*.35);g.add(m);cyl(m,.05,.045,.1,['#ffffff',t.acc,'#ff9ec4','#7cc8ff'][k],0,0,0,{seg:10,ol:.005});cyl(m,.042,.042,.01,'#7a4a2e',0,.09,0,{seg:10,ol:false});}
  cyl(g,.16,.16,.02,'#ffffff',0,.56,0,{seg:14,ol:.005});for(let i=0;i<4;i++)cyl(g,.045,.045,.02,'#d39a68',Math.cos(i*1.6)*.08,.58,Math.sin(i*1.6)*.08,{seg:10,ol:false});}
function vetClinic(g){const t=VT,W=12,D=9,H=6.6;
  building(g,{x:0,z:0,w:W,d:D,h:H,wall:t.wall,trim:t.acc,roof:t.pale,shop:true,awning:t.acc,sign:'Vet clinic',signBg:t.sun,signFg:t.deep,door:{x:0,c:t.acc,glass:true},wf:'#ffffff',skip:(dx,i)=>i===1&&Math.abs(dx)<3.9});
  /* two big cat ears on the roof, pink-violet inside, and a paw board between them */
  for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*3.7,H+.45,2.2);e.rotation.z=-s*.12;g.add(e);cone(e,1.6,2.5,t.acc,0,0,0,{seg:4,ry:Math.PI/4,ol:.05});cone(e,.9,1.6,'#f2b8e6',0,.25,.95,{seg:4,ry:Math.PI/4,s:[1,1,.2],ol:false});}
  box(g,2.4,1.5,.3,t.sun,0,H+.4,D/2-.25,{ol:.02});pawSign(g,0,H+1.15,D/2-.08,1.1,t.deep);
  /* a soft round window upstairs in the middle, under the sign */
  {const w=new THREE.Mesh(new THREE.CircleGeometry(.6,28),WIN);w.position.set(0,H-1.45,D/2+.04);g.add(w);const r=new THREE.Mesh(new THREE.TorusGeometry(.6,.08,8,30),mat(t.sun));r.position.copy(w.position);g.add(r);const ro=new THREE.Mesh(new THREE.TorusGeometry(.6,.11,8,30),OL);ro.position.copy(w.position);ro.position.z-=.01;g.add(ro);}
  /* a little front step path and two planters */
  box(g,3.4,.08,1.6,t.pale,0,0,D/2+.9,{ol:.012});for(const s of[-1,1]){box(g,.9,.6,.9,t.deep,s*2.6,0,D/2+.8,{ol:.014});sph(g,.5,'#5fae5c',s*2.6,.95,D/2+.8,{ws:10,hs:8,ol:.014});for(let k=0;k<4;k++)sph(g,.1,t.sun,s*2.6+Math.cos(k*1.6)*.35,1.15,D/2+.8+Math.sin(k*1.6)*.35,{ws:6,hs:4,ol:.006});}}
/* 🩺 the vet station inside (pets and farm update, stage 4; the book's vet:room, kept modest): two floors like the Pet Shop (floor 2 is UPZ further along z,
   only the floor you stand on is drawn). Downstairs the lobby: Nurse Penny's desk, waiting seats, shelves, a paw rug. Upstairs Room 1 (exam table, scale),
   Room 2 for big pets (the platform with its ramp) and the staff's coffee corner. The furniture is the book's (vetTable...), as it is */
function buildVet(){const t=VT,W=11,D=8,H=3.2,L=makeLoc('vet','in',4500,0,[-W/2,-D/2,W/2,D/2]),wm=mat(t.wall),fm=toon({color:t.floor});L.W=W/2;L.D=D/2;L.items=new THREE.Group();scene.add(L.items);
  const fls=[];for(let k=0;k<2;k++){const g=new THREE.Group(),sh=new THREE.Group(),pr=new THREE.Group();g.add(sh,pr);g.position.set(0,0,UPZ*k);fls.push({k,g,sh,pr});
    shell({ox:L.ox,oz:L.oz+UPZ*k,cols:L.cols},sh,W,D,H,wm,fm,'#f7f2ff',g,UPG);if(!k)doorAt(sh,0,D/2-.02,Math.PI,t.acc,true,true);
    PANE_LV=k;for(const x of[-2.5,2.5])windowIn(sh,x,1.0,k?-D/2+.02:D/2-.02,k?0:Math.PI,t.sun);windowIn(sh,W/2-.02,1.0,0,-Math.PI/2,t.sun);PANE_LV=0;stairsIn(sh,1-k,W,H,wm);}
  L.fls=fls;L.g.add(fls[0].g);L.vf=-1;L.bounds={x1:L.ox-W/2,z1:L.oz-D/2,x2:L.ox+W/2,z2:L.oz+UPZ+D/2};
  const put=(g,f,x,z,ry,y)=>{const p=new THREE.Group();p.position.set(x,y||0,z);p.rotation.y=ry||0;g.add(p);f(p,t);return p;},a=fls[0].pr,b=fls[1].pr,Z=UPZ;
  /* the lobby */
  put(a,vetCounter,2.9,-1.2);col(L,1.85,-1.55,3.95,-.85);put(a,vetShelf,2.9,-D/2+.4);put(a,vetShelf,-.4,-D/2+.4);col(L,-1.15,-D/2,3.65,-D/2+.62);
  {const b1=put(a,vetBench,-2.6,-3.25);col(L,-3.5,-3.55,-1.7,-2.9);const b2=put(a,vetBench,-2.6,2.5,Math.PI);col(L,-3.5,2.2,-1.7,2.8);benchReg(L,b1);benchReg(L,b2);}   /* (hunt r58 C03) the waiting benches: 2 seats each, like every bench */
  {const r=new THREE.Mesh(new THREE.CircleGeometry(1.1,30),mat(t.sun));r.rotation.x=-Math.PI/2;r.position.set(.3,.012,.6);a.add(r);pawSign(a,.3,.02,.6,1.4,t.acc).rotation.x=-Math.PI/2;}
  cyl(a,.26,.2,.55,t.sun,4.6,0,3.2,{seg:12,ol:.01});for(let k=0;k<6;k++){const q=k*1.05;sph(a,.26,k%2?'#5fae5c':'#6fc25a',4.6+Math.cos(q)*.22,.92+(k%3)*.1,3.2+Math.sin(q)*.22,{ws:10,hs:8,ol:.012});}colC(L,4.6,3.2,.45);
  pawSign(a,1.25,2.3,-D/2+.19,1.0,t.acc,t.sun);{const s=signPlane('Happy pets',1.4,.5,t.sun,t.deep);s.position.set(-2.6,2.1,-D/2+.21);a.add(s);}
  {const s=signPlane('🩺 Vet rooms upstairs ⬆️',2.4,.5,t.sun,t.deep);s.position.set(-W/2+.06,2.55,-2.4);s.rotation.y=Math.PI/2;a.add(s);}
  /* upstairs: Room 1, a low wall, Room 2 for big pets, the staff corner */
  put(b,vetTable,-2.2,-2.6);col(L,-2.9,Z-3.0,-.65,Z-2.2);put(b,vetScale,-.4,-3.3);col(L,-.85,Z-3.65,.05,Z-2.95);
  box(b,.14,.9,3.0,t.pale,.9,0,-2.5,{ol:.012});box(b,.2,.08,3.0,t.acc,.9,.9,-2.5,{ol:.008});col(L,.78,Z-4,1.02,Z-1);
  put(b,vetBigTable,3.2,-2.6,-Math.PI/2);col(L,2.42,Z-3.95,3.98,Z-1.3);put(b,vetShelf,-4.3,-D/2+.4);col(L,-5,Z-D/2,-3.55,Z-D/2+.62);
  put(b,vetCoffee,3.4,2.3);colC(L,3.4,Z+2.3,1.25);
  for(const [x,n,w] of[[-1.6,'Room 1',1.4],[3.2,'Room 2: big pets',2.2]]){box(b,w+.12,.55,.06,t.deep,x,2.3,-D/2+.2,{ol:.01});const s=signPlane(n,w,.45,t.sun,t.deep);s.position.set(x,2.57,-D/2+.24);b.add(s);}
  {cyl(b,.03,.03,.55,t.deep,3.4,0,3.75,{seg:6,ol:.006});box(b,.9,.36,.05,t.deep,3.4,.55,3.75,{ol:.008});const s=signPlane('Staff',.8,.3,t.sun,t.deep);s.position.set(3.4,.73,3.72);s.rotation.y=Math.PI;b.add(s);}
  for(const F of fls){bake(F.sh,false);bake(F.pr,true,0,null,1);}
  inter(L,{x:0,z:D/2-.7,r:1.9,icon:'🚪',label:'Go outside',act:()=>exitTo('vet')});
  inter(L,{x:-W/2+.9,z:-.6,r:1.6,icon:'⬆️',label:'Upstairs to Dr. Rūta',act:()=>hclimb(1)});inter(L,{x:-W/2+.9,z:Z+.6,r:1.6,icon:'⬇️',label:'Downstairs to the lobby',act:()=>hclimb(-1)});
  return L;}
/* 👒 a rack of little pet clothes: bows, hats, collars, scarves, crowns, bow ties, capes and wings in bright colours */
function petClothesRack(g,x,z,ry,w,items,c='#ffffff'){const p=new THREE.Group();p.position.set(x,0,z);p.rotation.y=ry;g.add(p);
  box(p,w,2.0,.1,c,0,0,-.35);box(p,.1,2.0,.8,c,-w/2+.05,0,0);box(p,.1,2.0,.8,c,w/2-.05,0,0);for(const y of[.1,.75,1.4])box(p,w,.06,.8,c,0,y,0,{ol:.015});box(p,w,.1,.8,c,0,1.95,0);
  const cols=['#ff4d8d','#7cc8ff','#ffd45c','#5fd4b0','#b79cff','#ff8a6b'];let k=0;for(const y of[.16,.81,1.46]){const n=Math.floor((w-.3)/.5);for(let i=0;i<n;i++){const it=items[k%items.length],cc=cols[k%6],xx=-w/2+.4+i*.5;k++;
    if(it==='bow'){const b=new THREE.Group();b.position.set(xx,y+.12,.05);p.add(b);bowShape(b,.5,cc,{ol:.008});}
    else if(it==='hat'){cone(p,.13,.26,cc,xx,y,.05,{seg:10,ol:.01});sph(p,.035,'#ffffff',xx,y+.28,.05,{ws:6,hs:5,ol:false});}
    else if(it==='pcrown'){cyl(p,.12,.13,.1,'#ffd45c',xx,y,.05,{seg:10,ol:.01});for(let q=0;q<4;q++){const a=q/4*TAU;cone(p,.03,.08,'#ffd45c',xx+Math.cos(a)*.1,y+.1,.05+Math.sin(a)*.1,{seg:4,ol:false});}}
    else if(it==='collar'){const t=new THREE.Mesh(new THREE.TorusGeometry(.11,.025,6,16),mat(cc));t.position.set(xx,y+.03,.05);t.rotation.x=Math.PI/2;p.add(t);sph(p,.03,'#ffd45c',xx,y+.03,.16,{ws:6,hs:5,ol:false});}
    else if(it==='scarf'){box(p,.28,.06,.2,cc,xx,y,.05,{ol:.01});box(p,.08,.2,.06,cc,xx+.1,y,.14,{ol:.01});}
    else if(it==='bowtie'){for(const s of[-1,1])cone(p,.06,.12,cc,xx+s*.07,y+.06,.05,{rz:s*Math.PI/2,center:true,seg:5,ol:.008});sph(p,.03,shade(cc,-.2),xx,y+.06,.05,{ws:6,hs:5,ol:false});}
    else if(it==='cape'){box(p,.26,.22,.03,cc,xx,y,0,{ol:.01});box(p,.3,.04,.05,'#ffd45c',xx,y+.22,0,{ol:false});}
    else{for(const s of[-1,1])sph(p,.12,cc,xx+s*.1,y+.1,.04,{s:[1,.7,.25],ws:8,hs:6,ol:.01});}}}}   /* 🧚 wings */
/* 🐴 the farm, the horse trail and the jump field (pets and farm update, stage 6; map-farm-area-plan, pfu-placements: FARMD at the end of this file).
   Built light (run doc guard 3): the trees, bushes and rocks are instanced (one draw per kind), the buildings, machines and props are baked into 48 m pieces,
   the ground (trodden farm ground, mud with puddles) and the dirt roads and the horse trail are one flat piece per layer. The farm's walls and trees collide
   through an 8 m grid that collideXZ only looks at out there (L.fgrid). The living things (farm animals, horses, Ieva, Stan, the trail riders) are made here
   and moved by farmTick (js/03-game.js) only while you are near the farm */
const FARM_X1=-226,FARM_Z1=-196;
const farmZone=(x,z)=>x>FARM_X1+1&&z>FARM_Z1+1&&((x<-44&&z<-80)||(x<-81.4&&z<-38.2));   /* where the farm's land is (riding stays in here) */
const farmNear=(x,z,m)=>Math.hypot(x-clamp(x,-200,-64),z-clamp(z,-126,-74))<m;   /* (within m metres of the farm yard and the jump field) */
function farmCol(L,c){const G=L.fgrid||(L.fgrid=new Map());const x1=c.cr!==undefined&&!c.rb?c.cx-c.cr:c.x1,x2=c.cr!==undefined?c.cx+c.cr:c.x2,z1=c.cr!==undefined?c.cz-c.cr:c.z1,z2=c.cr!==undefined?c.cz+c.cr:c.z2;
  for(let i=Math.floor(x1/8);i<=Math.floor(x2/8);i++)for(let j=Math.floor(z1/8);j<=Math.floor(z2/8);j++){const k=i*1000+j;if(!G.has(k))G.set(k,[]);G.get(k).push(c);}}
/* a footprint w x d (metres, before turning ry) at (x,z): a box when it stands square, else a row of circles along its long side */
function farmFoot(L,x,z,ry,w,d){const c=Math.cos(ry),sn=Math.sin(ry),hw=w/2,hd=d/2,ex=Math.abs(c)*hw+Math.abs(sn)*hd,ez=Math.abs(sn)*hw+Math.abs(c)*hd;
  farmCol(L,{rb:1,cx:x,cz:z,c,s:sn,hw,hd,x1:x-ex,z1:z-ez,x2:x+ex,z2:z+ez});}   /* a turned box (its own frame: x across, z deep) */
function farmPush(x,z,r,q){if(!q.rb)return pushOut(x,z,r,q);const dx=x-q.cx,dz=z-q.cz,lx=dx*q.c-dz*q.s,lz=dx*q.s+dz*q.c,p=pushOut(lx,lz,r,{x1:-q.hw,z1:-q.hd,x2:q.hw,z2:q.hd});
  return p?[q.cx+p[0]*q.c+p[1]*q.s,q.cz-p[0]*q.s+p[1]*q.c]:null;}
const FARM_SOLID={'farm.barn':1,'farm.stable':1,'farm.windmill':.5,'farm.tractor':1,'farm.combine':1,'farm.coop':1,'farm.trough':1,'farm.hay':1,'farm.fence':1};
/* (speed guard) pack materials that are only a colour become the game's shared plain colours (one baked piece for all of them); props and machines lose their outline hulls */
function farmLite(root,noOL){const kill=[];root.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(noOL&&(m===OL||m===OLP||m.side===THREE.BackSide)){kill.push(o);return;}
    if(m.isMeshToonMaterial&&!m.userData.plain&&!m.map&&!m.transparent&&m.side===THREE.FrontSide&&!(m.emissive&&m.emissive.getHex()&&m.emissiveIntensity))o.material=mat('#'+m.color.getHexString());});
  for(const o of kill){o.parent.remove(o);o.geometry.dispose();}}
function farmProto(k){const g=new THREE.Group();
  if(k==='pine'){const c=PINE_COLS[1%PINE_COLS.length];cyl(g,.15,.2,.88,'#9b6b4a',0,0,0,{seg:4,ol:false});for(const [r,h,y] of [[1.32,1.76,.77],[1.01,1.54,1.7],[.68,1.32,2.58]])cone(g,r,h,c,0,y,0,{seg:4,ol:false,snow:SNOW_CROWN});}   /* (pineLo, a little lighter: far scenery) */
  else if(k==='tree'){const c=TREE_COLS[0];cyl(g,.15,.2,2.3,'#9b6b4a',0,0,0,{seg:4,ol:false});sph(g,1.15,c,0,3.05,0,{ws:5,hs:3,ol:false,snow:SNOW_CROWN});sph(g,.75,c,.7,2.75,.15,{ws:4,hs:3,ol:false,snow:SNOW_CROWN});sph(g,.72,c,-.62,2.8,-.3,{ws:4,hs:3,ol:false,snow:SNOW_CROWN});}
  else if(k==='bush'){for(const [r,x,y,z] of [[.5,0,.35,0],[.4,.38,.28,.1]])sph(g,r,'#5fbf74',x,y,z,{ws:6,hs:3,ol:false,snow:SNOW_CROWN});}
  else if(k==='rock')sph(g,.45,'#b8b4c4',0,.1,0,{s:[1.3,.7,1],ws:5,hs:3,ol:false});
  else if(k==='mtn'){cone(g,15,17,'#9fb59a',0,-.5,0,{seg:7,ol:false,snow:SNOW_HILL});cone(g,9,10,'#b3c4ad',3,-.5,4,{seg:6,ol:false,snow:SNOW_HILL});}   /* (the plan's mountains, plain: map-farm-area-plan) */
  else{const m=packBuild(k);m.root.traverse(o=>{if(o.isMesh&&(o.material===OL||o.material===OLP||o.material.side===THREE.BackSide))o.visible=false;});g.add(m.root);
    const kill=[];g.traverse(o=>{if(o.isMesh&&!o.visible)kill.push(o);});for(const o of kill){o.parent.remove(o);o.geometry.dispose();}}
  return bake(g,false);}
/* These packed buildings use dedicated colours for their roof panels and ridges. */
const FARM_SNOW_ROOFS={'farm.barn':[0x7a5a8c],'farm.stable':[0x9a6a9c,0x6d4a6f],'farm.coop':[0xff8a8a,0xe06a6a]};
function buildFarm(L){const T0=performance.now();FARM.L=L;L.bounds.x1=Math.min(L.bounds.x1,FARM_X1);L.bounds.z1=FARM_Z1;
  /* walls: the town's north edge (open only where the farm road leaves the x -50 road), between the town and the land behind the lane's hedge, the farm's east side */
  for(const c of [{x1:-80.4,z1:-81,x2:-53.2,z2:-80},{x1:-46.8,z1:-81,x2:80,z2:-80},{x1:-81.4,z1:-80,x2:-80.4,z2:-37.05},{x1:-44,z1:FARM_Z1,x2:-43,z2:-80}])L.cols.push(Object.assign(c,{fw:1}));
  const sg=new THREE.Group(),inst={},rnd=seeded(606);L.g.add(sg);FARM.st=sg;
  const hs=k=>{let h=2166136261;for(let i=0;i<k.length;i++){h^=k.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0)/4294967296;};
  const NAT={pine:.35,tree:.35,bush:.55,rock:.5,'nat.oak':.5,'nat.fir':.4,'nat.firs':.4,'nat.birch':.3,mtn:0};
  for(const [k,x,z,ry,s,id] of FARMD.p){
    if(k in NAT){(inst[k]||(inst[k]=[])).push([x,z,ry||hs(id)*TAU,s*(.9+.25*hs(id+'s'))]);if(NAT[k]&&farmZone(x,z))farmCol(L,{cx:x,cz:z,cr:NAT[k]});continue;}
    if(k.startsWith('fa.')||k.startsWith('coach.'))continue;   /* living things: farmTick's */
    const m=packBuild(k);if(!m)continue;const g=m.root;farmLite(g,!/^farm\.(barn|stable|coop|arch)$/.test(k));
    if(SEASON==='winter'&&FARM_SNOW_ROOFS[k])for(const mesh of g.children.slice()){
      if(mesh.isMesh&&FARM_SNOW_ROOFS[k].includes(mesh.material.color?.getHex()))snowRoof(mesh,.13);
    }
    g.position.set(x,0,z);g.rotation.y=ry;g.scale.multiplyScalar(s);sg.add(g);
    if(FARM_SOLID[k]){const b=new THREE.Box3().setFromObject(new THREE.Group().add(packBuild(k).root)),w=(b.max.x-b.min.x)*s*FARM_SOLID[k],d=(b.max.z-b.min.z)*s*FARM_SOLID[k],cx=(b.max.x+b.min.x)/2*s,cz=(b.max.z+b.min.z)/2*s;
      farmFoot(L,x+cx*Math.cos(ry)+cz*Math.sin(ry),z-cx*Math.sin(ry)+cz*Math.cos(ry),ry,w*.92,d*.92);}
    if(k==='farm.arch')for(const sd of[-1,1])farmCol(L,{cx:x+sd*3.05*Math.cos(ry),cz:z-sd*3.05*Math.sin(ry),cr:.35});
    if(k==='farm.stable')FARM.stables.push({x,z,ry,s});if(k==='farm.trough')FARM.troughs.push({x,z,ry});if(k==='farm.eggs')FARM.eggs={x,z};if(k==='farm.milk')FARM.milk={x,z};
    if(k.startsWith('course.'))FARM.jumps[id]={x,z,ry,w:(k.startsWith('course.s.')?1.12:1.67)*s,d:(k.startsWith('course.o.')?.66:.12)*s};if(k.startsWith('flag.'))FARM.flags[k.slice(5)]={x,z};}
  /* the free feed bucket (economy-farm-feed) by the cows' trough */
  {const t=FARM.troughs[0],m=packBuild('farm.bucket');m.root.position.set(t.x+.75,0,t.z+1.05);sg.add(m.root);FARM.bucket={x:t.x+.75,z:t.z+1.05};}
  bake(sg,true,160,null,8);
  /* One draw per prototype, skipped only when every occupied cell is outside this camera. */
  const f=new THREE.Frustum(),fm=new THREE.Matrix4(),bb=new THREE.Box3();
  for(const k in inst){const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),Sc=new THREE.Vector3(),C=new THREE.Color(),up=new THREE.Vector3(0,1,0),P=inst[k];
    for(const pm of farmProto(k)){const geo=pm.geometry,im=new THREE.InstancedMesh(geo,pm.material,P.length),cells=new Map();im.castShadow=false;im.receiveShadow=true;im.frustumCulled=false;
      geo.computeBoundingBox();const bounds=geo.boundingBox.clone().expandByScalar(.25);
      P.forEach(([x,z,ry,s],i)=>{V.set(x,groundY(x,z),z);Q.setFromAxisAngle(up,ry);Sc.setScalar(s);M.compose(V,Q,Sc);im.setMatrixAt(i,M);
        const key=Math.floor(x/24)+','+Math.floor(z/24);if(!cells.has(key))cells.set(key,new THREE.Box3());cells.get(key).union(bb.copy(bounds).applyMatrix4(M));
        if(k!=='mtn'&&k!=='rock'){const t=.88+.2*rnd();C.setRGB(t,t*(.97+.06*rnd()),t);im.setColorAt(i,C);}
        else if(k==='mtn'&&pm.material===WINTER_SNOW.surfaces)im.setColorAt(i,C);});   /* the snow material shares its instanced shader with tinted trees */
      const boxes=[...cells.values()];bb.makeEmpty();for(const box of boxes)bb.union(box);geo.boundingSphere=bb.getBoundingSphere(new THREE.Sphere());im.onBeforeRender=(r,sc,cam)=>{f.setFromProjectionMatrix(fm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(im.matrixWorld));if(!boxes.some(b=>f.intersectsBox(b)))im.count=0;};
      im.onAfterRender=()=>{im.count=P.length;};L.g.add(im);FARM.inst.push(im);}}
  /* the ground: trodden farm ground, mud (with puddles), the dirt roads and the horse trail (inside the farm a road is trodden ground too) */
  const lay=[[],[],[],[]],COL=['#c8b27c','#8f6d4b','#d6bf8e','#7d8fa3'];
  const disc=(li,x,z,r,sx,n,c,f)=>{const q=lay[li],cc=new THREE.Color(c||COL[li]);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;q.push([x,z,x+Math.cos(a)*r*sx,z+Math.sin(a)*r,x+Math.cos(b)*r*sx,z+Math.sin(b)*r,cc,f]);}};
  const [bx1,bz1,bx2,bz2]=FARMD.box,inBox=(x,z)=>x>bx1&&x<bx2&&z>bz1&&z<bz2;
  const yg=(x,z)=>.45*clamp(Math.min(x-bx1,bx2-x,z-bz1,bz2-z)/3,0,1);   /* (glitch hunt 1: in the farm yard the trodden ground and the roads reach 0.45 m further, so no thin strips of grass are left between them: from eye height they were bright green lines across the yard) */
  for(const [k,x,z,r,sm,sx] of FARMD.ground){if(k===2)continue;   /* (the sand: the Pet Show lawn, stage 5) */
    disc(k,x,z,r+(k===0?yg(x,z):0),sx||1,14);if(k===1&&r>1.6){const a=hs(x+','+z)*TAU;disc(3,x+Math.cos(a)*r*.4,z+Math.sin(a)*r*.4,r*.28,1.4,10);}}
  for(const [kind,w,...pts] of FARMD.roads){const V3=[];for(let i=0;i<pts.length;i+=2)V3.push(new THREE.Vector3(pts[i],0,pts[i+1]));
    const P=V3.length>2?new THREE.CatmullRomCurve3(V3).getSpacedPoints(Math.max(2,Math.ceil(new THREE.CatmullRomCurve3(V3).getLength()/1.5))):V3,li=2,hw=w/2;
    const N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1,h=hw+yg(p.x,p.z);return [-dz/l*h,dx/l*h];});   /* (glitch hunt 1: one side line shared by the pieces before and after each point; each piece turned on its own left grass-green wedges across the road at every bend) */
    for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],[ax,az]=N[i],[bx,bz]=N[i+1],c=new THREE.Color(inBox((a.x+b.x)/2,(a.z+b.z)/2)?COL[0]:kind===2?'#dcc69c':COL[2]);
      const f=kind===2?1.75:1;/* (glitch hunt 1: the trail 3 mm over the roads: where a trail meets a road the two flickered in patches) */lay[li].push([a.x+ax,a.z+az,a.x-ax,a.z-az,b.x+bx,b.z+bz,c,f],[b.x+bx,b.z+bz,a.x-ax,a.z-az,b.x-bx,b.z-bz,c,f]);}
    for(const e of [P[0],P[P.length-1]])if(Math.max(Math.abs(e.x),Math.abs(e.z))>84.5+hw)disc(li,e.x,e.z,hw+yg(e.x,e.z),1,24,inBox(e.x,e.z)?COL[0]:kind===2?'#dcc69c':COL[2],kind===2?1.75:1);   /* (round ends; none on the town's asphalt: the farm road's end lay there as an octagon) */
    if(kind===2)FARM.trails.push(P.map(p=>[p.x,p.z]));}
  lay[0]=lay[0].concat(lay[2]);lay[2]=[];lay[1]=lay[1].concat(lay[3].map(t=>(t[7]=1,t)));lay[3]=[];   /* (2 pieces: the road and trail strips lie 4 mm over the trodden ground, the puddles 4 mm over the mud) */
  lay.forEach((q,li)=>{if(!q.length)return;const n=q.length*3,P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),y=[.012,.02,.016,.024][li];
    q.forEach((t,i)=>{const o=i*9;const tri=[[t[0],t[1]],[t[2],t[3]],[t[4],t[5]]];const cw=(tri[1][0]-tri[0][0])*(tri[2][1]-tri[0][1])-(tri[1][1]-tri[0][1])*(tri[2][0]-tri[0][0])>0;if(cw){const s2=tri[1];tri[1]=tri[2];tri[2]=s2;}
      tri.forEach(([x,z],j)=>{P[o+j*3]=x;P[o+j*3+1]=y+(t[7]?.004*t[7]:0);P[o+j*3+2]=z;N[o+j*3+1]=1;C[o+j*3]=t[6].r;C[o+j*3+1]=t[6].g;C[o+j*3+2]=t[6].b;});});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.computeBoundingSphere();
    const m=TOONVC.clone();m.polygonOffset=true;m.polygonOffsetFactor=-1-li;m.polygonOffsetUnits=-2-2*li;m.onBeforeCompile=TOONVC.onBeforeCompile;const me=new THREE.Mesh(g,m);me.receiveShadow=true;me.userData.keep=1;L.g.add(me);FARM.ground.push(me);
    const spans=[],v=new THREE.Vector3();for(let start=0;start<n;start+=192){const box=new THREE.Box3(),end=Math.min(start+192,n);for(let i=start;i<end;i++)box.expandByPoint(v.fromBufferAttribute(g.attributes.position,i));spans.push({box,start,end});}clipDrawRanges(me,spans);});
  /* the forest belt on the map: the trees taken out vanish, the moved ones move */
  for(const t of mapTrees()){const mv=FARMD.mv.find(q=>Math.abs(q[0]-t[0])<.6&&Math.abs(q[1]-t[1])<.6);if(mv){t[0]=mv[2];t[1]=mv[3];}else if(FARMD.del.some(q=>Math.abs(q[0]-t[0])<.6&&Math.abs(q[1]-t[1])<.6))t[2]=0;
    if(t[2]&&farmZone(t[0],t[1]))farmCol(L,{cx:t[0],cz:t[1],cr:.45});}
  for(const [x,z] of FAR_TREES)if(farmZone(x,z))farmCol(L,{cx:x,cz:z,cr:.5});
  farmLive(L);FARM.ms=Math.round(performance.now()-T0);}
/* 🐴 the farm, the horse trail and the jump field as placed in the Map chat's approved Area plan (pets and farm update, stage 6; made by tools/pfu-wip/put-farm.py
   from kit/kits/pfu-placements.json): p = [model, x, z, ry, scale, id], roads = [0 road | 1 path | 2 trail, width, x,z,...], ground = [0 farm | 1 mud | 2 sand, x, z, r, smooth, x stretch],
   del = forest trees taken out (trail, roads, fields, buildings), mv = forest trees moved [from x,z, to x,z]. Game metres, city frame */
const FARMD={"box":[-170,-124,-64,-84],"p":[["rock",-55.46,-84,0,1,"o1"],["rock",-44.73,-84.9,0,1,"o2"],["rock",-54.82,-85.8,0,1,"o3"],["rock",-45.03,-86.7,0,1,"o4"],["rock",-54.72,-87.6,0,1,"o5"],["rock",-44.74,-88.5,0,1,"o6"],["rock",-54.83,-89.4,0,1,"o7"],["rock",-44.92,-90.3,0,1,"o8"],["rock",-54.89,-91.2,0,1,"o9"],["rock",-45.03,-92.1,0,1,"o10"],["rock",-55.1,-93,0,1,"o11"],["rock",-44.52,-93.9,0,1,"o12"],["rock",-54.95,-94.8,0,1,"o13"],["rock",-44.56,-95.7,0,1,"o14"],["farm.arch",-68.3,-100.9,1.57,1,"o15"],["farm.fence",-67.5,-107.1,2.88,1.35,"o16"],["farm.fence",-68.5,-95.2,0,1.1,"o17"],["farm.barn",-104.3,-111.1,0.26,0.82,"o18"],["farm.stable",-116.9,-119.9,0,0.9,"o19"],["farm.windmill",-97,-111,0.6,1,"o20"],["farm.tractor",-90,-97,2.3,1,"o21"],["farm.combine",-140,-97.1,1.97,0.9,"o22"],["farm.coop",-100,-95.5,3.14,1,"o23"],["fa.chicken.adult",-80.48,-109.16,3.12,1,"o24"],["fa.cow.adult",-149.12,-105.57,3.53,1,"o25"],["fa.cow.adult",-153.33,-113.83,2.35,1,"o26"],["fa.cow.adult",-151.63,-118.3,5.15,1,"o27"],["fa.cow.adult",-144.45,-116.78,2.48,1,"o28"],["fa.cow.adult",-143.91,-108.2,2.92,1,"o29"],["fa.sheep.baby",-128.53,-98.2,5.48,1,"o30"],["fa.sheep.baby",-131.92,-97.98,1.74,1,"o31"],["fa.sheep.adult",-124.11,-100.13,5.76,1,"o32"],["fa.sheep.baby",-132.79,-93.68,5.29,1,"o33"],["fa.sheep.adult",-127.22,-101.22,0.07,1,"o34"],["fa.sheep.adult",-130.82,-101.24,1.1,1,"o35"],["fa.sheep.adult",-127.54,-95.4,5.75,1,"o36"],["fa.horse.adult",-110.83,-108.95,1.67,1,"o37"],["fa.horse.adult",-113.75,-108.07,5.26,1,"o38"],["fa.horse.adult",-116.72,-107.9,4.21,1,"o39"],["fa.horse.baby",-117.4,-112.96,4.25,1,"o40"],["fa.horse.adult",-114.46,-114.58,0.07,1,"o41"],["fa.pig.adult",-109.62,-93.59,1.64,1,"o42"],["fa.pig.adult",-109.65,-97.57,4.08,1,"o43"],["fa.pig.adult",-104.73,-97.23,1.3,1,"o44"],["farm.trough",-140,-104,1.57,1,"o45"],["farm.trough",-122.3,-115.9,0,1,"o46"],["farm.hay",-95.9,-98.1,3.75,1,"o47"],["farm.hay",-94.7,-97.4,4.15,1,"o48"],["farm.hay",-94.26,-98.84,2.45,1,"o49"],["farm.hay",-96.18,-96.17,1.99,1,"o50"],["farm.hay",-97.4,-97.6,2.6,1,"o51"],["farm.milk",-139.4,-105.3,0,1,"o52"],["farm.eggs",-97.5,-94,0,1,"o53"],["tree",-87.07,-77.93,0,1,"o54"],["nat.oak",-77.96,-79.7,0,1,"o55"],["tree",-154.23,-131.94,0,1,"o56"],["tree",-140.76,-133.83,0,1,"o57"],["bush",-133.03,-74.15,0,1,"o59"],["tree",-122.97,-138.76,0,1,"o60"],["nat.oak",-133.64,-136.69,0,1,"o61"],["nat.oak",-107.04,-136.11,0,1,"o62"],["nat.oak",-148.22,-135.53,0,1,"o63"],["tree",-90.15,-133.17,0,1,"o64"],["tree",-92.06,-138.75,0,1,"o65"],["nat.oak",-83.51,-139.76,0,1,"o66"],["tree",-125.03,-78.45,0,1,"o67"],["tree",-108.35,-75.03,0,1,"o68"],["tree",-95.64,-78.75,0,1,"o69"],["tree",-127.42,-131.33,0,1,"o70"],["tree",-94.81,-130.41,0,1,"o71"],["tree",-83.41,-130.04,0,1,"o72"],["nat.oak",-78.16,-135.3,0,1,"o73"],["nat.oak",-151.26,-78.35,0,1,"o74"],["tree",-71.84,-76.43,0,1,"o75"],["tree",-120.75,-131.51,0,1,"o76"],["tree",-67.72,-135.47,0,1,"o77"],["nat.oak",-91.4,-75.29,0,1,"o78"],["nat.oak",-140.31,-139.86,0,1,"o79"],["tree",-76.94,-130.38,0,1,"o80"],["nat.oak",-135.74,-130.64,0,1,"o81"],["pine",-40.76,-128.51,0,1,"o82"],["nat.oak",-41.33,-155.96,0,1,"o84"],["tree",-56.96,-141.01,0,1,"o85"],["nat.oak",-60.02,-150.4,0,1,"o86"],["bush",-78.67,-146.82,0,1,"o87"],["bush",-62.47,-143.94,0,1,"o88"],["nat.oak",-55.23,-130.59,0,1,"o89"],["pine",-123.84,-144.65,0,1,"o90"],["tree",-107.26,-142.12,0,1,"o91"],["pine",-61.57,-134.87,0,1,"o92"],["tree",-39.79,-117.71,0,1,"o93"],["tree",-75.84,-152.72,0,1,"o94"],["bush",-38.55,-145.6,0,1,"o95"],["nat.oak",-115.34,-142.11,0,1,"o96"],["nat.oak",-128.71,-148.66,0,1,"o97"],["tree",-52.07,-153.18,0,1,"o98"],["bush",-75.12,-140.38,0,1,"o99"],["tree",-70.63,-149.32,0,1,"o100"],["tree",-112.86,-147.9,0,1,"o101"],["bush",-55.01,-121.42,0,1,"o102"],["pine",-38.01,-136.35,0,1,"o103"],["tree",-52.02,-135.44,0,1,"o104"],["nat.oak",-129.34,-140.81,0,1,"o105"],["bush",-66.81,-139.82,0,1,"o106"],["tree",-86.06,-149.4,0,1,"o107"],["nat.oak",-50.14,-143.78,0,1,"o108"],["nat.oak",-88.24,-143.32,0,1,"o109"],["pine",-69.63,-154.31,0,1,"o110"],["course.x.0",-182.45,-76.81,2.14,1,"o111"],["course.v.1",-180.86,-109.37,0.3,1,"o112"],["course.o.2",-184.61,-98.5,2.41,1,"o113"],["course.s.3",-193.07,-81.08,1.21,1,"o114"],["course.x.0",-194.49,-121.3,2.42,1,"o115"],["course.v.1",-185.39,-89.23,1.21,1,"o116"],["course.x.2",-178.73,-121.93,2.17,1,"o117"],["course.o.3",-194.62,-110.63,1.67,1,"o118"],["course.s.0",-194.14,-99.52,2.15,1,"o119"],["course.v.1",-176.06,-83.29,0.84,1,"o120"],["course.x.2",-174.01,-102.47,1.01,1,"o121"],["course.s.3",-175.72,-94.42,0.49,1,"o122"],["tree",-127.04,-35,0,1,"o123"],["bush",-123.54,-38.54,0,1,"o124"],["bush",-130.1,-39.16,0,1,"o125"],["bush",-125.79,-40.03,0,1,"o126"],["bush",-144.06,-133.57,0,1,"o127"],["bush",-139.38,-129.07,0,1,"o128"],["bush",-141.5,-129.47,0,1,"o129"],["bush",-118.28,-139.01,0,1,"o130"],["bush",-117.56,-131.14,0,1,"o131"],["bush",-62.45,-129.89,0,1,"o132"],["bush",-67.9,-129.68,0,1,"o133"],["bush",-66,-127.86,0,1,"o134"],["bush",-65.11,-133.07,0,1,"o135"],["tree",-147.46,-55.3,0,1,"o136"],["bush",-151.49,-55.39,0,1,"o137"],["bush",-150.63,-51.32,0,1,"o138"],["bush",-151.05,-58.03,0,1,"o139"],["bush",-142.41,-54.46,0,1,"o140"],["bush",-148.86,-51.76,0,1,"o141"],["bush",-91.96,-78.16,0,1,"o142"],["bush",-123.69,-81.67,0,1,"o143"],["bush",-129.11,-81.1,0,1,"o144"],["tree",-32.54,-157.94,0,1,"o145"],["bush",-30.86,-161.99,0,1,"o146"],["nat.oak",-143.9,-158.17,0,1,"o147"],["bush",-150.22,-160.76,0,1,"o148"],["bush",-148.35,-153.96,0,1,"o149"],["bush",-149,-157.56,0,1,"o150"],["bush",-151.09,-158.6,0,1,"o151"],["nat.oak",-186.29,-26.41,0,1,"o152"],["bush",-186.51,-22.95,0,1,"o153"],["bush",-189.44,-30.37,0,1,"o154"],["bush",-190.24,-23.78,0,1,"o155"],["bush",-187.29,-30.93,0,1,"o156"],["bush",-184.41,-23.44,0,1,"o157"],["tree",-176.24,-173.02,0,1,"o158"],["bush",-178.05,-170.29,0,1,"o159"],["bush",-176.46,-180.81,0,1,"o160"],["bush",-176.19,-169.98,0,1,"o161"],["bush",-180.47,-174.7,0,1,"o162"],["bush",-179.48,-178.57,0,1,"o163"],["bush",-174.78,-166.32,0,1,"o164"],["bush",-124.01,-128.42,0,1,"o165"],["tree",-29.68,-130.1,0,1,"o166"],["bush",-27.08,-128.4,0,1,"o167"],["bush",-31.67,-134.45,0,1,"o168"],["bush",-33.14,-129.23,0,1,"o169"],["bush",-26.36,-131.14,0,1,"o170"],["bush",-32.53,-131.97,0,1,"o171"],["tree",-183.12,-48.15,0,1,"o172"],["bush",-186.04,-50.61,0,1,"o173"],["bush",-177.9,-51,0,1,"o174"],["bush",-178.92,-51.41,0,1,"o175"],["bush",-186.79,-45.8,0,1,"o176"],["bush",-180,-46.88,0,1,"o177"],["tree",-224.2,-71.95,0,1,"o178"],["bush",-229.34,-78.07,0,1,"o179"],["bush",-230.99,-72.69,0,1,"o180"],["bush",-227.75,-78.25,0,1,"o181"],["bush",-221.25,-68.92,0,1,"o182"],["bush",-219.62,-73.68,0,1,"o183"],["bush",-229.8,-74.04,0,1,"o184"],["bush",-82.73,-80.67,0,1,"o185"],["bush",-81.55,-77.77,0,1,"o186"],["tree",-218.58,-115.18,0,1,"o187"],["bush",-219.84,-125.8,0,1,"o188"],["bush",-223.46,-126.39,0,1,"o189"],["bush",-221.15,-110.14,0,1,"o190"],["bush",-224.06,-116.5,0,1,"o191"],["tree",-102.83,-67.94,0,1,"o192"],["bush",-101.27,-71.23,0,1,"o193"],["tree",-87.95,-65.63,0,1,"o194"],["bush",-86.26,-68.68,0,1,"o195"],["tree",-137.86,-151.87,0,1,"o196"],["bush",-136.34,-149.11,0,1,"o197"],["bush",-136.49,-154.88,0,1,"o198"],["bush",-134.04,-150.05,0,1,"o199"],["nat.oak",-159.67,-139.98,0,1,"o200"],["bush",-155.25,-138.72,0,1,"o201"],["bush",-157.34,-135.86,0,1,"o202"],["bush",-168.48,-146.39,0,1,"o203"],["bush",-168.2,-143.61,0,1,"o204"],["bush",-170.65,-137.77,0,1,"o205"],["bush",-169.93,-140.29,0,1,"o206"],["bush",-32.65,-83.29,0,1,"o207"],["bush",-142.49,-145.7,0,1,"o208"],["bush",-158.03,-144.95,0,1,"o209"],["bush",-152.5,-147.92,0,1,"o210"],["bush",-112.48,-78.02,0,1,"o211"],["bush",-194.37,-53.36,0,1,"o213"],["bush",-20.84,-85.25,0,1,"o214"],["bush",-180.48,-138.93,0,1,"o215"],["bush",-10.07,-73.03,0,1,"o216"],["bush",-193.12,-48.06,0,1,"o217"],["pine",-12.52,-126.95,0,1,"o218"],["pine",-18.7,-126.36,0,1,"o219"],["pine",-14.64,-131.53,0,1,"o220"],["pine",-10.56,-132.57,0,1,"o221"],["pine",39.9,-135.35,0,1,"o222"],["pine",33.17,-133.14,0,1,"o223"],["pine",39.42,-139.47,0,1,"o224"],["pine",37.33,-137.6,0,1,"o225"],["pine",-219.4,-76.86,0,1,"o226"],["pine",-217.39,-73.82,0,1,"o227"],["pine",-216.3,-78.11,0,1,"o228"],["pine",-221.13,-80.57,0,1,"o229"],["pine",-29.08,-137.71,0,1,"o230"],["pine",21.76,-131.88,0,1,"o231"],["pine",16.53,-134.98,0,1,"o232"],["pine",33.21,-137.02,0,1,"o233"],["pine",15.33,-140.64,0,1,"o234"],["pine",23.68,-137.06,0,1,"o235"],["pine",26.57,-136.57,0,1,"o236"],["pine",22.61,-139.78,0,1,"o237"],["pine",4.56,-121.99,0,1,"o238"],["pine",5.13,-127.96,0,1,"o239"],["pine",7.59,-121.92,0,1,"o240"],["pine",2.01,-119.12,0,1,"o241"],["pine",-38.95,-141.81,0,1,"o242"],["pine",-25.25,-153.73,0,1,"o243"],["pine",-30.9,-149.21,0,1,"o244"],["pine",-32.32,-145.37,0,1,"o245"],["pine",-27.67,-144.23,0,1,"o246"],["pine",-28.01,-150.61,0,1,"o247"],["pine",-29.1,-147.05,0,1,"o248"],["pine",-65.61,-171.97,0,1,"o249"],["pine",-70.1,-173.06,0,1,"o250"],["pine",-66.07,-164.56,0,1,"o251"],["pine",-44.26,-174.47,0,1,"o252"],["pine",-46.88,-178.12,0,1,"o253"],["pine",-38.3,-180.56,0,1,"o254"],["pine",-41.3,-174.35,0,1,"o255"],["pine",-42.47,-168.24,0,1,"o256"],["pine",-41.37,-178.53,0,1,"o257"],["pine",-89.68,-174.94,0,1,"o258"],["pine",-90.16,-185.85,0,1,"o259"],["pine",-88.77,-181.13,0,1,"o260"],["pine",-84.51,-184.77,0,1,"o261"],["pine",-81.91,-181.25,0,1,"o262"],["pine",-68.4,-176.61,0,1,"o263"],["pine",-40.6,-160.4,0,1,"o264"],["pine",-38.03,-153.17,0,1,"o265"],["pine",-40.94,-164.9,0,1,"o266"],["pine",-84.34,-169.69,0,1,"o267"],["pine",-87.22,-167.9,0,1,"o268"],["pine",-79.87,-162.17,0,1,"o269"],["pine",-76.46,-168.35,0,1,"o270"],["pine",-49.85,-138.92,0,1,"o271"],["pine",-33.81,-161.89,0,1,"o272"],["pine",-34.92,-166.98,0,1,"o273"],["pine",-76,-190.22,0,1,"o274"],["pine",-72.18,-195.92,0,1,"o275"],["pine",-72.71,-185.65,0,1,"o276"],["pine",-69.18,-184.18,0,1,"o277"],["pine",-65.78,-189.95,0,1,"o278"],["pine",-88.04,-160.73,0,1,"o279"],["pine",-82.73,-164.5,0,1,"o280"],["pine",-81.82,-167.88,0,1,"o281"],["pine",-15.8,-137.18,0,1,"o282"],["pine",-7.18,-128.37,0,1,"o283"],["pine",-8.74,-138.1,0,1,"o284"],["pine",-17.43,-132.77,0,1,"o285"],["pine",-13.82,-140.26,0,1,"o286"],["pine",-20.54,-134.53,0,1,"o287"],["pine",-182.72,-172.64,0,1,"o288"],["pine",-178.94,-162.84,0,1,"o289"],["pine",-162.9,-175.9,0,1,"o290"],["pine",-180.39,-168.53,0,1,"o291"],["pine",-181.34,-182.72,0,1,"o292"],["pine",-174.54,-187.76,0,1,"o293"],["pine",-180.14,-186.51,0,1,"o294"],["pine",-52.57,-163.92,0,1,"o295"],["pine",-46.72,-166.61,0,1,"o296"],["pine",-49.49,-176.88,0,1,"o297"],["pine",-54.23,-170.34,0,1,"o298"],["pine",-52.28,-176.1,0,1,"o299"],["pine",-56.21,-181.58,0,1,"o300"],["pine",70.84,-129.87,0,1,"o301"],["pine",62.74,-129.65,0,1,"o302"],["pine",67.55,-126.76,0,1,"o303"],["pine",73.79,-122.69,0,1,"o304"],["pine",67.12,-135.55,0,1,"o305"],["pine",77.01,-131.39,0,1,"o306"],["pine",-63.34,-170.03,0,1,"o307"],["pine",-61.01,-167.5,0,1,"o308"],["pine",-61.64,-174.3,0,1,"o309"],["pine",17.94,-115.05,0,1,"o310"],["pine",33.92,-127.91,0,1,"o311"],["pine",44.26,-137.2,0,1,"o312"],["pine",29.68,-112.75,0,1,"o313"],["pine",14.46,-123.71,0,1,"o314"],["pine",16.23,-128.86,0,1,"o315"],["pine",28.08,-125.85,0,1,"o316"],["pine",32.54,-109.35,0,1,"o317"],["pine",41.83,-118.86,0,1,"o318"],["pine",32.29,-123.87,0,1,"o319"],["pine",30.58,-120.7,0,1,"o320"],["pine",35.54,-119.12,0,1,"o321"],["pine",46.99,-134.87,0,1,"o322"],["pine",45.83,-117.28,0,1,"o323"],["pine",-31.32,-139.84,0,1,"o324"],["pine",-50.31,-166.77,0,1,"o325"],["pine",-55.93,-165.46,0,1,"o326"],["pine",7.92,-136.6,0,1,"o327"],["pine",6.67,-140.55,0,1,"o328"],["pine",10.86,-138.95,0,1,"o329"],["pine",2.73,-132.5,0,1,"o330"],["pine",-1.93,-142.04,0,1,"o331"],["pine",-21.8,-146.67,0,1,"o332"],["nat.fir",-14.21,-147.34,0,1,"o333"],["pine",11.32,-151.55,0,1,"o334"],["nat.firs",69.32,-186.81,0,1,"o335"],["nat.fir",64.03,-155.78,0,1,"o336"],["pine",-2.22,-168.49,0,1,"o337"],["nat.fir",84.35,-173.99,0,1,"o338"],["nat.birch",49.89,-133.46,0,1,"o339"],["nat.fir",-0.75,-130.77,0,1,"o340"],["nat.firs",-11.91,-190.21,0,1,"o341"],["nat.fir",-80.07,-195.15,0,1,"o342"],["nat.firs",-37.86,-192.13,0,1,"o343"],["nat.fir",51.05,-122.62,0,1,"o344"],["nat.fir",85.89,-176.9,0,1,"o345"],["nat.fir",46.87,-178.8,0,1,"o346"],["nat.firs",-58.63,-196.79,0,1,"o347"],["nat.fir",-8.29,-154.25,0,1,"o348"],["nat.firs",-59.55,-180.97,0,1,"o349"],["pine",80.11,-166.3,0,1,"o350"],["nat.fir",-62.22,-187.31,0,1,"o351"],["pine",66.49,-168.62,0,1,"o352"],["nat.firs",74.33,-176.12,0,1,"o353"],["pine",6.26,-163.59,0,1,"o354"],["pine",49.86,-143.43,0,1,"o355"],["pine",18.47,-142.31,0,1,"o356"],["nat.fir",49.38,-151.41,0,1,"o357"],["pine",84.81,-127.59,0,1,"o358"],["nat.fir",-2.07,-124.48,0,1,"o359"],["pine",25.48,-166.41,0,1,"o360"],["pine",-35.64,-129.37,0,1,"o361"],["nat.fir",-31.09,-182.26,0,1,"o362"],["nat.fir",-13.53,-120.02,0,1,"o363"],["pine",-9.67,-166.56,0,1,"o364"],["nat.fir",-22.49,-128.25,0,1,"o365"],["nat.fir",31.39,-165.65,0,1,"o366"],["pine",-6.53,-141.79,0,1,"o367"],["nat.firs",67.81,-177.85,0,1,"o368"],["nat.firs",-86.6,-196.22,0,1,"o369"],["nat.firs",77.83,-193.7,0,1,"o370"],["nat.firs",72.28,-188.32,0,1,"o371"],["pine",36.67,-147.6,0,1,"o372"],["nat.fir",18.79,-194.17,0,1,"o373"],["nat.birch",-28.84,-122.01,0,1,"o374"],["nat.firs",59.89,-191.96,0,1,"o375"],["nat.firs",-36.13,-187.79,0,1,"o376"],["pine",9.42,-131.65,0,1,"o377"],["pine",-21.45,-153.81,0,1,"o378"],["nat.fir",57.35,-189.4,0,1,"o379"],["nat.firs",91.81,-172.41,0,1,"o380"],["pine",27.43,-152.05,0,1,"o381"],["pine",74.13,-156.65,0,1,"o382"],["pine",-26.08,-159.93,0,1,"o383"],["nat.fir",0.54,-171.62,0,1,"o384"],["nat.firs",-41.33,-194.15,0,1,"o385"],["nat.firs",-83.24,-173.11,0,1,"o386"],["pine",-12.2,-145,0,1,"o387"],["pine",70.05,-135.21,0,1,"o388"],["nat.fir",12.62,-165.28,0,1,"o389"],["pine",-72.42,-167.71,0,1,"o390"],["nat.firs",-28.18,-188.41,0,1,"o391"],["nat.fir",50.17,-156.8,0,1,"o392"],["pine",69.18,-146.77,0,1,"o393"],["nat.fir",82.45,-136.71,0,1,"o394"],["pine",75.69,-165.06,0,1,"o395"],["nat.firs",64.52,-186.84,0,1,"o396"],["nat.birch",41.71,-123.43,0,1,"o397"],["nat.firs",-91.15,-179.3,0,1,"o398"],["pine",79.94,-151.78,0,1,"o399"],["pine",9.95,-142.91,0,1,"o400"],["pine",57.08,-156.89,0,1,"o401"],["nat.fir",7.57,-172.34,0,1,"o402"],["pine",77.39,-142.46,0,1,"o403"],["nat.fir",-25.66,-178.6,0,1,"o404"],["nat.fir",-5.32,-180.7,0,1,"o405"],["nat.fir",-8.56,-149.28,0,1,"o406"],["pine",70.37,-155.54,0,1,"o407"],["pine",79.53,-158.62,0,1,"o408"],["pine",14.73,-171.99,0,1,"o409"],["nat.fir",73.81,-152.06,0,1,"o410"],["nat.fir",-27.22,-192.68,0,1,"o411"],["pine",88.09,-163.95,0,1,"o412"],["nat.fir",-7.19,-186.01,0,1,"o413"],["nat.fir",10.99,-188.81,0,1,"o414"],["nat.firs",14.51,-180.23,0,1,"o415"],["nat.fir",32.66,-195.83,0,1,"o416"],["pine",84.1,-149.21,0,1,"o417"],["nat.firs",76.18,-190.65,0,1,"o418"],["pine",84.61,-159.56,0,1,"o419"],["pine",56.95,-163.3,0,1,"o420"],["nat.firs",50.1,-174.06,0,1,"o421"],["nat.fir",82.15,-195.67,0,1,"o422"],["nat.firs",-50.57,-181.5,0,1,"o423"],["nat.fir",-94.82,-165.27,0,1,"o424"],["nat.fir",91.98,-144.14,0,1,"o425"],["pine",90.01,-167.46,0,1,"o426"],["pine",51.48,-136.97,0,1,"o427"],["pine",1.26,-140.04,0,1,"o428"],["pine",-11.98,-158.03,0,1,"o429"],["nat.firs",10.38,-181.25,0,1,"o430"],["nat.fir",-55.28,-188.87,0,1,"o431"],["nat.fir",91.48,-179.86,0,1,"o432"],["pine",87.33,-154.06,0,1,"o433"],["pine",16.36,-165.04,0,1,"o434"],["nat.firs",3.79,-172.99,0,1,"o435"],["nat.firs",9.69,-176.8,0,1,"o436"],["pine",89.18,-136.83,0,1,"o437"],["nat.fir",63.18,-182.16,0,1,"o438"],["nat.fir",-9.94,-195.67,0,1,"o439"],["nat.birch",54.84,-121.78,0,1,"o440"],["pine",-2.13,-160.13,0,1,"o441"],["pine",82.25,-132.87,0,1,"o442"],["pine",63.09,-147.82,0,1,"o443"],["nat.fir",-54.12,-197.11,0,1,"o444"],["nat.firs",37.23,-190.3,0,1,"o445"],["nat.fir",-11.99,-179.17,0,1,"o446"],["pine",66.35,-130.4,0,1,"o447"],["pine",41.8,-150.91,0,1,"o448"],["nat.fir",75.97,-139.68,0,1,"o449"],["pine",-23.77,-136.41,0,1,"o450"],["pine",38.31,-170.05,0,1,"o451"],["nat.fir",94.71,-166.24,0,1,"o452"],["nat.fir",76.77,-154.97,0,1,"o453"],["nat.fir",93.9,-123.08,0,1,"o454"],["nat.fir",43.32,-142.65,0,1,"o455"],["nat.fir",42.11,-128.26,0,1,"o456"],["pine",2.98,-144.96,0,1,"o457"],["nat.fir",83.83,-140.97,0,1,"o458"],["pine",-26.12,-170.11,0,1,"o459"],["nat.birch",77.5,-122.34,0,1,"o460"],["pine",8.38,-156.23,0,1,"o461"],["nat.firs",77.86,-172.37,0,1,"o462"],["nat.firs",-66.85,-194.68,0,1,"o463"],["pine",89.53,-156.21,0,1,"o464"],["pine",43.38,-155.15,0,1,"o465"],["nat.fir",84.62,-183.31,0,1,"o466"],["nat.fir",90.64,-176.86,0,1,"o467"],["nat.firs",-31.96,-172.69,0,1,"o468"],["pine",41.64,-158.74,0,1,"o469"],["nat.firs",-50.07,-173.03,0,1,"o470"],["nat.firs",-16.7,-189.09,0,1,"o471"],["pine",55.9,-142.26,0,1,"o472"],["nat.firs",48.82,-195.11,0,1,"o473"],["nat.fir",-44.72,-195.22,0,1,"o474"],["pine",5.83,-133.53,0,1,"o475"],["pine",58.94,-132.29,0,1,"o476"],["nat.birch",26.21,-120.4,0,1,"o477"],["pine",18.58,-152.12,0,1,"o478"],["nat.fir",-12.47,-153.23,0,1,"o479"],["pine",43.09,-162.31,0,1,"o480"],["pine",6.03,-169.16,0,1,"o481"],["nat.fir",-60.84,-192.49,0,1,"o482"],["nat.fir",60.82,-187.77,0,1,"o483"],["pine",89.51,-147.1,0,1,"o484"],["pine",-22.03,-140.02,0,1,"o485"],["nat.fir",59.89,-180.94,0,1,"o486"],["pine",20.7,-121.03,0,1,"o487"],["pine",29.57,-154.97,0,1,"o488"],["nat.fir",15.68,-175.47,0,1,"o489"],["nat.fir",-19.37,-158.93,0,1,"o490"],["nat.fir",25.64,-197.44,0,1,"o491"],["pine",-35.76,-155.93,0,1,"o492"],["nat.firs",-80.46,-185.62,0,1,"o493"],["pine",39.05,-127.46,0,1,"o494"],["nat.fir",-18.21,-196.03,0,1,"o495"],["nat.firs",-7.76,-193.33,0,1,"o496"],["pine",56.75,-150.61,0,1,"o497"],["nat.fir",21.21,-169.88,0,1,"o498"],["nat.firs",-27.67,-196.46,0,1,"o499"],["nat.fir",1.04,-162.47,0,1,"o500"],["nat.fir",94.25,-191.76,0,1,"o501"],["pine",14.11,-154.79,0,1,"o502"],["nat.firs",93.64,-182.32,0,1,"o503"],["nat.fir",-4.27,-175.44,0,1,"o504"],["nat.firs",-87.79,-190.14,0,1,"o505"],["nat.firs",70.07,-174.76,0,1,"o506"],["nat.firs",30.41,-187.85,0,1,"o507"],["pine",73.98,-132.68,0,1,"o508"],["rock",-12.31,-130.22,0,1,"o509"],["rock",-18.86,-186.41,0,1,"o510"],["rock",25.93,-160.93,0,1,"o511"],["rock",50.44,-149.13,0,1,"o512"],["rock",76.14,-175.96,0,1,"o513"],["rock",14.81,-143.61,0,1,"o514"],["rock",-89.47,-177.21,0,1,"o515"],["rock",4.46,-188.73,0,1,"o516"],["rock",25.83,-153.07,0,1,"o517"],["rock",82.22,-147.68,0,1,"o518"],["rock",31.81,-141.51,0,1,"o519"],["rock",33.73,-153.73,0,1,"o520"],["rock",-64.48,-176.39,0,1,"o521"],["rock",-12.91,-132.28,0,1,"o522"],["rock",50.68,-185.1,0,1,"o523"],["rock",58.41,-149.51,0,1,"o524"],["rock",42.08,-126.11,0,1,"o525"],["rock",-56.64,-189.68,0,1,"o526"],["rock",-52.95,-164.64,0,1,"o527"],["rock",-72.27,-170.62,0,1,"o528"],["rock",48.94,-172.12,0,1,"o529"],["rock",11.21,-128.94,0,1,"o530"],["rock",62.54,-165.68,0,1,"o531"],["mtn",-39.2,-169.2,0,1,"o532"],["mtn",-23.6,-179.4,0,1,"o533"],["mtn",-18.9,-147.7,0,1,"o534"],["mtn",78,-151.6,0,1,"o535"],["mtn",59.1,-147.3,0,1,"o536"],["nat.fir",-152.2,-95.3,0,1,"amvv9fwcu33w"],["fa.lab",-100.5,-108.1,0.26,1,"amvvhihhinjo"],["nat.birch",-127.2,-48.1,0,1,"amvvkpymbqn8"],["nat.birch",-120.6,-51.9,0,1,"amvvkpz9omjt"],["nat.birch",-127.7,-43,0,1,"amvvkq054x3p"],["nat.birch",-119.6,-48.6,0,1,"amvvkq0dfipw"],["nat.birch",-122.4,-43.8,0,1,"amvvkq0mh51z"],["nat.birch",-124,-56.1,0,1,"amvvkq0uer80"],["nat.birch",-115.5,-61.7,0,1,"amvvkq11xw80"],["nat.oak",-123.9,-46.8,0,1,"amvvkq89lgnx"],["farm.stable",-124,-110.2,1.57,1,"amvvo3jjd9id"],["coach.stan",-167.2,-98,-1.57,1,"acoach1"],["coach.ieva",-113,-111.5,0,1,"aieva1"],["flag.blue",-174,-116,0,1,"aflagblue"],["flag.red",-189,-114,0,1,"aflagred"]],"roads":[[0,6.4,-50,-84.1,-50,-85.5],[0,6,-68,-101.2,-68.86,-101.23,-69.71,-101.26,-70.57,-101.29,-71.43,-101.31,-72.29,-101.34,-73.14,-101.37],[2,3.4,-143.9,-72.4,-143.36,-71.6,-142.82,-70.8,-142.28,-70,-141.74,-69.2,-141.2,-68.4,-140.57,-67.81,-139.94,-67.23,-139.31,-66.64,-138.69,-66.06,-138.06,-65.47,-137.43,-64.89,-136.8,-64.3,-136.2,-63.63,-135.6,-62.97,-135,-62.3,-134.4,-61.63,-133.8,-60.97,-133.2,-60.3,-132.84,-59.5,-132.48,-58.7,-132.12,-57.9,-131.76,-57.1,-131.4,-56.3,-131.4,-55.4,-131.4,-54.5,-131.4,-53.6,-131.4,-52.7,-131.4,-51.8,-131.92,-51.13,-132.43,-50.47,-132.95,-49.8,-133.47,-49.13,-133.98,-48.47,-134.5,-47.8,-135.04,-47.18,-135.58,-46.56,-136.12,-45.94,-136.66,-45.32,-137.2,-44.7,-137.95,-44.1,-138.7,-43.5,-139.45,-42.9],[2,3.4,-208.17,-56.17,-208.23,-57.13,-208.3,-58.1,-208.3,-59.08,-208.3,-60.06,-208.3,-61.04,-208.3,-62.02,-208.3,-63,-208.23,-63.9,-208.17,-64.8,-208.1,-65.7,-208.03,-66.6,-207.97,-67.5,-207.9,-68.4,-207.62,-69.28,-207.34,-70.16,-207.06,-71.04,-206.78,-71.92,-206.5,-72.8,-206.32,-73.7,-206.14,-74.6,-205.96,-75.5,-205.78,-76.4,-205.6,-77.3,-205.42,-78.28,-205.24,-79.26,-205.06,-80.24,-204.88,-81.22,-204.7,-82.2,-204.7,-83.1,-204.7,-84,-204.7,-84.9,-204.7,-85.8,-204.7,-86.7,-204.88,-87.68,-205.06,-88.66,-205.24,-89.64,-205.42,-90.62,-205.6,-91.6,-205.88,-92.5,-206.16,-93.4,-206.44,-94.3,-206.72,-95.2,-207,-96.1,-207.37,-96.85,-207.73,-97.6,-208.1,-98.35,-208.47,-99.1,-208.83,-99.85,-209.2,-100.6,-209.46,-101.48,-209.72,-102.36,-209.98,-103.24,-210.24,-104.12,-210.5,-105,-210.62,-105.9,-210.75,-106.8,-210.87,-107.7,-211,-108.6,-211.15,-109.5,-211.3,-110.4,-211.45,-111.3,-211.6,-112.2,-211.66,-113.1,-211.72,-114,-211.78,-114.9,-211.84,-115.8,-211.9,-116.7,-211.96,-117.68,-212.02,-118.66,-212.08,-119.64,-212.14,-120.62,-212.2,-121.6,-212.24,-122.58,-212.28,-123.56,-212.32,-124.54,-212.36,-125.52,-212.4,-126.5,-212.42,-127.48,-212.44,-128.46,-212.46,-129.44,-212.48,-130.42,-212.5,-131.4,-212.48,-132.3,-212.46,-133.2,-212.44,-134.1,-212.42,-135,-212.4,-135.9,-212.3,-136.78,-212.2,-137.66,-212.1,-138.54,-212,-139.42,-211.9,-140.3,-211.5,-141.07,-211.1,-141.83,-210.7,-142.6,-210,-143.05,-209.3,-143.5,-208.6,-143.95,-207.9,-144.4,-207.07,-144.62,-206.23,-144.83,-205.4,-145.05,-204.57,-145.27,-203.73,-145.48,-202.9,-145.7,-202.02,-146,-201.13,-146.3,-200.25,-146.6,-199.37,-146.9,-198.48,-147.2,-197.6,-147.5,-196.88,-147.86,-196.16,-148.22,-195.44,-148.58,-194.72,-148.94,-194,-149.3,-193.16,-149.69,-192.32,-150.08,-191.49,-150.46,-190.65,-150.85,-189.81,-151.24,-188.98,-151.62,-188.14,-152.01,-187.3,-152.4,-186.48,-152.78,-185.67,-153.17,-184.85,-153.55,-184.03,-153.93,-183.22,-154.32,-182.4,-154.7,-181.5,-155.13,-181.05,-155.35,-180.6,-155.57,-179.7,-156,-178.8,-156.43,-178.35,-156.65,-177.9,-156.87,-177,-157.3,-176.18,-157.68,-175.37,-158.07,-174.55,-158.45,-173.73,-158.83,-172.92,-159.22,-172.1,-159.6,-171.2,-159.9,-170.3,-160.2,-169.4,-160.5,-168.5,-160.8,-167.6,-161.1,-166.7,-161.4,-165.72,-161.58,-164.74,-161.76,-163.76,-161.94,-162.78,-162.12,-161.8,-162.3,-160.9,-162.38,-160,-162.46,-159.1,-162.54,-158.2,-162.62,-157.3,-162.7,-156.32,-162.88,-155.34,-163.06,-154.36,-163.24,-153.38,-163.42,-152.4,-163.6,-151.4,-163.6,-150.4,-163.6,-149.4,-163.6,-148.4,-163.6,-147.42,-163.6,-146.44,-163.6,-145.46,-163.6,-144.48,-163.6,-143.5,-163.6,-142.68,-163.42,-141.86,-163.24,-141.04,-163.06,-140.22,-162.88,-139.4,-162.7,-138.52,-162.34,-137.64,-161.98,-136.76,-161.62,-135.88,-161.26,-135,-160.9,-134.1,-160.54,-133.2,-160.18,-132.3,-159.82,-131.4,-159.46,-130.5,-159.1,-129.7,-158.84,-128.9,-158.58,-128.1,-158.32,-127.3,-158.06,-126.5,-157.8,-125.68,-157.57,-124.87,-157.33,-124.05,-157.1,-123.23,-156.87,-122.42,-156.63,-121.6,-156.4,-120.78,-156.12,-119.97,-155.83,-119.15,-155.55,-118.33,-155.27,-117.52,-154.98,-116.7,-154.7,-115.8,-154.4,-114.9,-154.1,-114,-153.8,-113.1,-153.5,-112.2,-153.2,-111.3,-152.9,-110.5,-152.8,-109.7,-152.7,-108.9,-152.6,-108.1,-152.5,-107.3,-152.4,-106.4,-152.4,-105.5,-152.4,-104.6,-152.4,-103.7,-152.4,-102.8,-152.4,-101.82,-152.4,-100.84,-152.4,-99.86,-152.4,-98.88,-152.4,-97.9,-152.4,-97.08,-152.68,-96.26,-152.96,-95.44,-153.24,-94.62,-153.52,-93.8,-153.8,-92.92,-154.06,-92.04,-154.32,-91.16,-154.58,-90.28,-154.84,-89.4,-155.1,-88.57,-155.41,-87.74,-155.73,-86.91,-156.04,-86.09,-156.36,-85.26,-156.67,-84.43,-156.99,-83.6,-157.3,-82.78,-157.58,-81.96,-157.86,-81.14,-158.14,-80.32,-158.42,-79.5,-158.7,-78.62,-159,-77.73,-159.3],[0,6,-49.9,-85.2,-50,-93.4,-53.8,-98.9,-67.2,-101.6,-67.4,-101.9],[0,3,-77.1,-159.7,-75.8,-160.1,-74.5,-160.3,-73.1,-160.3,-71.6,-160.4,-70.3,-160.3,-69.1,-159.8],[0,3,-68.4,-159,-67.7,-158,-67.1,-156.9,-66.7,-155.6,-66.5,-154.4,-66.1,-153.2,-65.6,-152,-65.2,-150.8,-64.9,-149.5,-64.9,-148.1,-65,-146.8,-65.5,-145.6,-66,-144.5,-66.7,-143.3,-67.7,-142.5,-68.6,-141.5,-69.4,-140.5,-70.1,-139.4,-70.5,-138.2,-70.9,-136.8,-71.1,-135.6,-71.3,-134,-71.3,-132.5,-71.2,-131.2],[0,3,-70.7,-130.4,-70.6,-129.2,-70.4,-128,-70.1,-126.4,-69.8,-125,-69.4,-123.5,-69.1,-122,-68.8,-120.5,-68.6,-118.8,-68.6,-117.5,-68.5,-116.3,-68.6,-115,-68.6,-113.8,-68.8,-112.5,-69.2,-111.3,-69.5,-110.1,-70.1,-109,-70.5,-107.8,-70.9,-106.7,-71.2,-105.5,-71.3,-104],[0,6,-73.7,-100.8,-74.9,-100.8,-76.2,-100.8,-77.6,-100.9,-78.9,-100.9,-80.1,-100.9,-81.3,-101.1,-82.5,-101.4,-83.7,-101.6,-85,-101.8,-86.2,-102.2,-87.4,-102.5,-88.6,-102.7,-90,-102.9,-91.3,-102.9,-92.6,-102.9,-93.8,-102.8,-95.1,-102.7,-96.3,-102.6,-97.5,-102.4,-98.7,-102.2,-100,-101.8,-101.3,-101.7,-102.6,-101.5,-103.9,-101.3,-105.2,-101.2,-106.4,-101,-107.8,-100.8,-109.2,-100.7,-110.5,-100.6,-111.9,-100.5,-113.2,-100.4,-114.4,-100.2,-115.6,-100,-116.7,-99.4,-117.9,-99.1,-119.1,-98.8,-120.3,-98.6,-121.5,-98.5],[0,6,-121.2,-98.4,-121.75,-98.2,-122.3,-98,-122.85,-97.75,-123.4,-97.5,-124,-97.3,-124.6,-97.1,-125.1,-96.8,-125.6,-96.5,-126.1,-96.15,-126.6,-95.8,-127.05,-95.45,-127.5,-95.1,-128.05,-94.75,-128.6,-94.4,-129.15,-94.05,-129.7,-93.7,-130.2,-93.35,-130.7,-93,-131.25,-92.7,-131.8,-92.4,-132.3,-92.05,-132.8,-91.7],[0,6,-132.2,-92,-133.5,-91.6,-134.7,-91.3,-136.1,-91.2,-137.3,-91,-138.5,-90.7,-139.9,-90.5,-141.2,-90.3,-142.5,-90.3,-143.8,-90.2,-145,-90.1,-146.4,-89.9,-147.9,-89.8,-149.3,-89.7,-150.6,-89.7,-151.9,-89.6,-153.2,-89.7,-154.4,-89.7,-155.6,-89.7,-156.8,-89.9,-158.3,-89.9,-159.6,-90.1,-160.9,-90.2,-162.2,-90.2,-163.4,-90.3,-164.7,-90.3],[0,3,-144.3,-73.6,-144.5,-75,-144.7,-76.4,-144.9,-77.7,-145.1,-79,-145.3,-80.2,-145.4,-81.6,-145.5,-82.9,-145.5,-84.3,-145.5,-85.5,-145.6,-86.7],[0,3,-139.8,-42.1,-141,-41.8,-142.5,-41.5,-144.3,-41,-145.6,-40.5,-147.2,-40.2],[0,3,-207.9,-55.5,-207.8,-54.2,-207.3,-53,-206.7,-51.9,-206.1,-50.7,-205.3,-49.3,-204.5,-47.9,-203.7,-46.5,-203.1,-45.3,-202.2,-44.4,-201.3,-43.6,-200.4,-42.7,-199.5,-41.8,-198.6,-40.9,-197.1,-40.7,-195.6,-40.4,-194.3,-40.4,-192.7,-40.7,-191.3,-41.2,-189.7,-41.4,-188.3,-41.9,-187,-42.4,-185.4,-42.7,-184,-43.2,-182.7,-43.6,-181.6,-44.3,-180.2,-44.8,-178.9,-45.3,-177.6,-45.2,-176.1,-45.5,-174.5,-45.8,-173.3,-45.7,-172,-46.2,-170.4,-46.4,-169.2,-46.4,-167.7,-46.7,-166.4,-46.6,-164.7,-46.7,-163.5,-46.6,-162.2,-46.6,-160.8,-46.3,-159.6,-46.3,-158.4,-45.7,-157.3,-45.2,-156.4,-44.4,-155.3,-43.8,-154.4,-43,-153.5,-42.1,-152.4,-41.6,-151,-40.8,-149.9,-40.3,-148.5,-40,-147,-40.3,-145.7,-40.8]],"ground":[[1,-108,-96,3.2],[1,-104.6,-96,2],[1,-105.88,-93.81,2.4],[1,-108.76,-93.27,2.8],[1,-111.06,-94.79,2],[1,-111.06,-97.21,2.4],[1,-108.76,-98.73,2.8],[1,-105.88,-98.19,2],[0,-118.6,-102.5,2],[0,-119.3,-103.5,2],[0,-120.5,-103.6,2],[0,-121.7,-103.7,2],[0,-122.4,-104.7,2],[0,-121,-105.3,2],[0,-122.2,-105.4,2],[0,-123.3,-104.6,2],[0,-124.2,-103.8,2],[0,-123.2,-104.4,2],[0,-122.3,-105.4,2],[0,-121,-105.7,2],[0,-119.7,-105.3,2],[0,-118.5,-104.9,2],[0,-117.3,-104.9,2],[0,-116,-104.8,2],[0,-114.7,-104.8,2],[0,-113.5,-104.8,2],[0,-112.3,-104.9,2],[0,-111.1,-104.5,2],[0,-110,-104.1,2],[0,-108.8,-104.1,2],[0,-107.8,-104.9,2],[0,-107.6,-106.1,2],[0,-106.4,-106.5,2],[0,-105.2,-106.6,2],[0,-104,-107,2],[0,-103.3,-107.4,2],[0,-102,-107.4,2],[0,-100.7,-107.3,2],[0,-99.5,-107.3,2],[0,-98.3,-107.4,2],[0,-97.1,-107.7,2],[0,-95.8,-107.9,2],[0,-94.6,-107.9,2],[0,-95.7,-108.3,2],[0,-97,-108.4,2],[0,-98.3,-108.5,2],[0,-99.3,-109.2,2],[0,-98.4,-110.2,2],[0,-97.2,-110.3,2],[0,-95.9,-110.4,2],[0,-94.7,-110.2,2],[0,-93.7,-109.6,2],[0,-93,-108.6,2],[0,-92.3,-107.5,2],[0,-101.8,-97.4,2],[0,-100.5,-97.5,2],[0,-99.2,-97.9,2],[0,-97.9,-97.9,2],[0,-97,-97.2,2],[0,-95.4,-97.2,2],[0,-94.2,-97.8,2],[0,-93.4,-98.7,2],[0,-112.8,-95.7,2],[0,-113.7,-94.6,2],[0,-114.5,-93.7,2],[0,-115.8,-93.2,2],[0,-116.9,-92.9,2],[0,-118.2,-92.5,2],[0,-119.5,-92.7,2],[0,-120.7,-92.5,2],[0,-121.7,-91.7,2],[0,-123,-90.9,2],[0,-124.1,-90.3,2],[0,-125.4,-89.9,2],[0,-126.6,-89.8,2],[0,-127.9,-89.7,2],[0,-129.1,-89.8,2],[0,-130.5,-89.8,2],[0,-131.7,-89.6,2],[0,-130.3,-89.6,2],[0,-128.1,-90.1,2],[0,-126.3,-90.5,2],[0,-125,-90.9,2],[0,-123.9,-91.2,2],[0,-123.2,-90.1,2],[0,-124.4,-89.2,2],[0,-125.7,-88.7,2],[0,-145.4,-93.3,2],[0,-144.1,-93.3,2],[0,-142.6,-93.6,2],[0,-141.3,-93.9,2],[0,-140,-94.3,2],[0,-138.8,-94.7,2],[0,-137.6,-95.3,2],[0,-136.4,-95.9,2],[0,-135.1,-96.4,2],[0,-133.9,-96.8,2],[0,-132.8,-97.4,2],[0,-131.7,-98.1,2],[0,-130.8,-98.9,2],[0,-129.7,-99.9,2],[0,-128.7,-100.6,2],[0,-127.6,-101.4,2],[0,-126.6,-102,2],[0,-125.5,-102.7,2],[0,-124.4,-103.3,2],[0,-125.9,-103.1,2],[0,-126.9,-102.4,2],[0,-128.1,-101.6,2],[0,-129.4,-100.8,2],[0,-130.7,-100,2],[0,-131.8,-99.1,2],[0,-133,-98.4,2],[0,-134.1,-97.7,2],[0,-135.2,-96.9,2],[0,-136.3,-96.1,2],[0,-137.4,-95.5,2],[0,-138.7,-95,2],[0,-139.9,-94.7,2],[0,-141.1,-94.4,2],[0,-142.4,-94,2],[0,-143.8,-93.7,2],[0,-145.2,-93.5,2],[0,-146.4,-93.2,2],[0,-147.6,-93,2],[0,-148.8,-92.6,2],[0,-149.7,-91.6,2],[0,-150.3,-90.5,2],[0,-151,-89.5,2],[0,-150.9,-88.2,2],[0,-149.6,-87.5,2],[0,-148.6,-86.9,2],[0,-147.6,-86.2,2],[0,-148.8,-85.6,2],[0,-150.3,-85.5,2],[0,-151.6,-85.4,2],[0,-160.6,-86.3,2],[0,-161.9,-86.7,2],[0,-163.1,-87,2],[0,-164.6,-87.2,2],[0,-165.5,-86.4,2],[0,-164.9,-87.6,2],[0,-165.3,-88.8,2],[0,-165.5,-90,2],[0,-165.8,-91.2,2],[0,-165.7,-92.5,2],[0,-164.5,-92.9,2],[0,-163.2,-92.1,2],[0,-162,-91.4,2],[0,-160.8,-91.1,2],[0,-161,-92.4,2],[0,-161.9,-93.1,2],[0,-163.1,-93.6,2],[0,-164.3,-94.2,2],[0,-164.9,-95.3,2],[0,-165.2,-96.5,2],[0,-165.4,-97.8,2],[0,-165.6,-99.2,2],[0,-165.3,-97.6,2],[0,-165.3,-96.1,2],[0,-165.4,-94.9,2],[0,-164.5,-93.8,2],[0,-163.3,-93.5,2],[0,-162,-93.4,2],[0,-160.5,-93.2,2],[0,-159.2,-93,2],[0,-157.5,-92.7,2],[0,-156.2,-92.5,2],[0,-154.5,-92.4,2],[0,-155.7,-92.8,2],[0,-157.2,-93.1,2],[0,-158.4,-93.5,2],[0,-159.7,-94.1,2],[0,-160.7,-94.8,2],[0,-161.6,-95.6,2],[0,-162.6,-96.5,2],[0,-163.5,-97.3,2],[0,-164.3,-98.2,2],[0,-162.4,-97.5,2],[0,-161.3,-96.8,2],[0,-159.9,-96.1,2],[0,-158.5,-95.4,2],[0,-157.2,-94.9,2],[0,-155.9,-94.4,2],[0,-154.6,-94,2],[0,-153.2,-93.6,2],[0,-152,-93.3,2],[0,-150.7,-93,2],[0,-149.4,-92.9,2],[0,-160.6,-83.8,2],[0,-159.4,-83.8,2],[0,-157.7,-83.8,2],[0,-156.5,-84,2],[0,-154.9,-84.2,2],[0,-153.5,-84.5,2],[0,-152,-84.6,2],[0,-150.6,-84.6,2],[0,-149.2,-84.7,2],[0,-147.9,-84.7,2],[0,-146.7,-85,2],[0,-147.9,-85.5,2],[0,-149.7,-85.6,2],[0,-151.3,-85.8,2],[0,-152.8,-86,2],[0,-154.5,-86.2,2],[0,-156.2,-86.2,2],[0,-157.6,-86.2,2],[0,-159.1,-86,2],[0,-160.4,-85.7,2],[0,-161.8,-85.5,2],[0,-162.9,-84.9,2],[0,-164,-84.5,2],[0,-164.9,-83.6,2],[0,-164.5,-84.8,2],[0,-163.2,-84.7,2],[0,-161.6,-84.7,2],[0,-160.3,-84.7,2],[0,-133.4,-89.6,2],[0,-93.7,-99.6,2],[0,-92.5,-99.4,2],[0,-91.4,-100,2],[0,-90.5,-98.9,2],[0,-90.2,-97.7,2],[0,-91.2,-96.8,2],[0,-92.5,-96.4,2],[0,-93.7,-96.1,2],[0,-92.5,-95.9,2],[0,-91,-95.9,2],[0,-89.8,-96,2],[0,-88.5,-96.1,2],[0,-87.2,-96.2,2],[0,-91.2,-109,2],[0,-90.2,-108.2,2],[0,-89.1,-107.5,2],[0,-88,-106.6,2],[0,-87,-105.9,2],[0,-85.7,-105.2,2],[0,-84.5,-104.6,2],[0,-83.2,-104.5,2],[0,-82.2,-105.2,2],[0,-83,-106.4,2],[0,-84.1,-106.9,2],[0,-85.4,-107.5,2],[0,-86.9,-108.1,2],[0,-88.3,-108.5,2],[0,-89.7,-109,2],[0,-90.9,-109.3,2],[0,-92.1,-109.7,2],[0,-93.4,-110.1,2],[0,-94.5,-110.6,2],[0,-95.8,-111,2],[0,-97.1,-111.3,2],[0,-98.3,-111.5,2],[0,-98.6,-112.7,2],[0,-97.7,-113.5,2],[0,-96.3,-113.4,2],[0,-95.1,-113.1,2],[0,-93.6,-112.7,2],[0,-92.2,-112.4,2],[0,-91.1,-112,2],[0,-89.8,-111.8,2],[0,-88.5,-111.4,2],[0,-87.2,-111,2],[0,-85.6,-110.3,2],[0,-84.4,-109.7,2],[0,-83.4,-108.9,2],[0,-82.4,-108.2,2],[0,-81.2,-107.6,2],[0,-80.1,-106.9,2],[0,-78.8,-106.5,2],[0,-77.6,-106.3,2],[0,-76.4,-106.3,2],[0,-75.9,-105.1,2],[0,-76.1,-103.9,2],[0,-76.9,-102.8,2],[0,-77.4,-101.6,2],[0,-76.7,-100.6,2],[0,-75.8,-99.8,2],[0,-75.6,-98.6,2],[0,-76.7,-98.1,2],[0,-78,-97.7,2],[0,-79.3,-97.4,2],[0,-80.5,-97.2,2],[0,-81.8,-96.9,2],[0,-115.3,-111.3,2],[0,-115.5,-110,2],[0,-115.8,-108.5,2],[0,-116.2,-107.3,2],[0,-117.5,-107.1,2],[0,-118.5,-107.8,2],[0,-119.1,-109,2],[0,-119.4,-110.2,2],[0,-119.4,-111.4,2],[0,-119.5,-112.6,2],[0,-119.7,-113.8,2],[0,-120.1,-112.3,2],[0,-120.1,-111.1,2],[0,-120.2,-109.7,2],[0,-120.1,-108.5,2],[0,-119.5,-110,2],[0,-119.1,-111.7,2],[0,-118.9,-112.9,2],[0,-119.2,-114.2,2],[0,-119.4,-115.5,2],[0,-118.3,-116,2],[0,-117.1,-116.1,2],[0,-115.9,-116.2,2],[0,-114.7,-116.1,2],[0,-113.8,-115.3,2],[0,-114.4,-114.1,2],[0,-115.7,-113.6,2],[0,-117.1,-113.1,2],[0,-118.6,-112.4,2],[0,-119.6,-111.7,2],[0,-118.9,-110.5,2],[0,-117.9,-109.2,2],[0,-116.9,-107.9,2],[0,-116,-106.9,2],[0,-114.6,-106.9,2],[0,-113.7,-107.8,2],[0,-113.1,-108.9,2],[0,-112.9,-110.3,2],[0,-113.2,-111.6,2],[0,-113.4,-112.8,2],[0,-113.4,-114.1,2],[0,-112.5,-113.1,2],[0,-111.6,-111.6,2],[0,-111,-109.8,2],[0,-110.8,-108.6,2],[0,-110.4,-107.4,2],[0,-109.3,-106.9,2],[0,-109.1,-108.2,2],[0,-109.8,-109.2,2],[0,-110.9,-110.4,2],[0,-111.8,-111.5,2],[0,-112.5,-112.6,2],[2,-35,22,7.8,1,0.7]],"del":[[-36.47,-92.9],[-189.74,-74.56],[-111.62,-105.45],[-142.59,-78.6],[-95.35,-104.26],[-38.61,-95.92],[-61.3,-108.55],[-170.34,-85.92],[-103.21,-31.97],[-186.62,-99.91],[-187.72,-113.06],[-198.24,-90.33],[-140.25,-33.69],[-61.22,-102.54],[-206.55,-49.95],[-108.88,-95.75],[-198.35,-121.63],[-150.01,-35.65],[-196.15,-70.01],[-181.26,-78.48],[-194.66,-80.73],[-64.88,-98.21],[-99.59,-108.09],[-73.67,-105.85],[-183.22,-110.36],[-45.1,-92.83],[-166.06,-76.16],[-132.33,-45.32],[-97.72,-112.95],[-134.7,-62.42],[-33.86,-93.29],[-134.03,-50.08],[-183.96,-36.23],[-139.35,-87.8],[-182.99,-72.65],[-167.53,-119.2],[-171.66,-123.17],[-100.65,-115.34],[-188.75,-121.73],[-183.73,-68.03],[-166.69,-122.34],[-146.03,34.22],[-128.45,-94.7],[-182.37,-119.04],[-95.36,-33.92],[-105.49,-32.72],[-68.44,-101.78],[-111.78,-117.13],[-191.55,-95.53],[-117.02,34.04],[-106.55,31.72],[-57.33,-107.42],[-181.29,-93.9],[-193.87,-99.72],[-32.05,-87.75],[-49.66,-90.73],[-47.03,-89.54],[-50.24,-87.28],[-44.14,-89.97],[-86.47,-32.3],[-37.7,-89.25],[-42.4,-85.7],[-86.39,32.86],[-53.25,-87.85]],"mv":[[-167.52,-44.46,-168.6,-41.5],[-183.29,-44.95,-188.3,-37.9],[-156.74,-38.42,-160.3,-40.8]],"lesson":{"stan":[-167.2,-98],"blue":[-174,-116],"red":[-189,-114],"jump":"o122"}};
FARMD.del.push(...[[-127.52,-105.08],[-137.59,-96.33],[-206.82,-104.3],[-106.98,-92.59],[-64.71,-117.37],[-130.61,-101.62],[-145.2,-95.51],[-214.21,-103.9],[-152.7,-45.34],[-151.36,-83.17],[-102.02,-97.37],[-86.62,-109.43],[-81.23,-107.72]]);   /* (glitch hunt 1, 24 Nov: forest trees the Area plan missed that still stood on the farm's roads, trail and yard ground or by its buildings (map-forest-clear: those go). Found by script: trunk within the crown's reach of a road or trail, on trodden ground or mud, or next to a building or machine) */
const FAR_OUT=[[-80.82,-109.68],[-103.28,-105.59],[-61.53,-146.39],[-116.24,-94.65],[-67.72,-110.01]];   /* (the same for the far trees on the hills: still made, into a group never shown, so every other far tree keeps its place and colour) */
