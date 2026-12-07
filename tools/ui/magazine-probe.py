import asyncio, json, os, sys
sys.path.insert(0,'/tmp/kit2/cozycheck')
from harness import Run
from night3 import fx, begin
OUT=os.environ.get('UOUT','/home/claude/w/ui/mag/run')
NEW=open(os.environ.get('UNEW','/home/claude/w/new/uiC.html'),'rb').read()
ONLY=os.environ.get('ONLY','ABC')
async def shot(g,n): await g.step(3); await g.wait(450); await g.shot(n,both=False)
async def main():
    d='/tmp/kit2/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    base=fx(FIX,'save-prenight3-pets.json')
    def sv(n):
        s=json.loads(json.dumps(base)); s.update(name=n,coins=900,pid='zz'+n.lower()[7:])
        s['home']['store']=(s['home'].get('store') or [])+[{'u':'zzst%d'%i,'t':t,'c':None,'x':0,'z':0,'r':0} for i,t in enumerate(['sofa','lamp','teddy','palm','bed','rug'])]
        return s
    res={}
    async with Run('mag',OUT) as run:
        devs=[('A','ipad-landscape','light'),('B','iphone-landscape','dark'),('C','pc-1366','light')]
        for nm,prof,th in devs:
            if nm not in ONLY: continue
            g=await begin(run,NEW,prof,nm,sv('ZZTEST-MAG'+nm),th)
            r={}
            await g.ev("()=>{__goto('home');__run(6);const n=$('note');if(n)n.hidden=true;S.newin=S.newin||{};S.newin.home=['cubeshelf','towelrack','bathmat'].map(k=>({kind:'furn',k,c:FURN[k].cols?FURN[k].cols[0]:'#ffb3a7',n:FURN[k].n,i:FURN[k].i,p:FURN[k].p}));}")   # the same New in on every device
            await g.ev("()=>{const L=LOC.home;P.x=L.ox-1.6;P.z=L.oz+HOMED-2.0;P.yaw=Math.PI;P.pitch=-.05;}")
            await g.ev("()=>toastOff()"); await g.step(6); r['target']=await g.ev("()=>{const t=findTarget();return t&&t.label}")
            await shot(g,'room-magazine')
            await g.ev("()=>{const L=LOC.home;P.x=L.ox+2.5;P.z=L.oz+1;P.yaw=Math.PI*.8;P.pitch=-.05;}"); await shot(g,'room-magazine-far')
            await g.ev("()=>{const L=LOC.home;P.x=L.ox-1.6;P.z=L.oz+HOMED-2.0;P.yaw=Math.PI;P.pitch=-.05;}"); await g.step(4)
            r['tapopen']=await g.ev("()=>{const v=new THREE.Vector3();const t=LOC.home.inter.find(i=>i.label==='Magazine');t.box.getCenter(v);v.project(camera);tapAt((v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight);return !!$('mag')}")
            await shot(g,'mag-cover')
            r['size']=[]
            for k,pg in enumerate([1,2,3,4,5,8,12,14,21]):
                await g.ev("()=>magGo(magPages().sec.find(s=>s.id==='kitchen').p>>1)" if pg==14 else f"()=>magGo({pg})"); await shot(g,'mag-spread-%d'%pg)
                r['size'].append(await g.ev("()=>{const b=$('mag').getBoundingClientRect();const c=$('card');return [Math.round(b.width),Math.round(b.height),c.scrollHeight>c.clientHeight+2,[...document.querySelectorAll('#mag .mgPg:not([hidden])')].map(p=>p.scrollHeight>p.clientHeight+2||p.scrollWidth>p.clientWidth+2)]}"))
            r['scale']=await g.ev('''()=>{const out={};for(const t of ['sofa','cubeshelf','armchair','bed','rug','lamp']){if(!FURN[t])continue;ACT.csel(t);const el=[...document.querySelectorAll('#mag .mgDet rect.fp')].find(e=>e.getBoundingClientRect().width>0);const b=el.getBoundingClientRect();out[t]=[FURN[t].w,+(b.width/FURN[t].w).toFixed(1)];}ACT.cback();const v=Object.values(out).map(x=>x[1]),mn=Math.min(...v),mx=Math.max(...v);out.spread=+((mx-mn)/mn*100).toFixed(1)+'%';out.ok=(mx-mn)/mn<=.05;return out;}''')
            r['mainY']={}
            await g.ev("()=>{ACT.csel('sofa');}"); await shot(g,'mag-detail-sofa'); r['mainY']['mag-detail-sofa']=await g.ev("()=>{const b=document.querySelector('#mag .mgDet .sBtns3');return b?Math.round(b.getBoundingClientRect().top):null}"); r.setdefault('clip',{})['mag-detail-sofa']=await g.ev("()=>{const R=document.querySelector('#mag .mgDet .mgPg.R').getBoundingClientRect(),G=document.querySelector('#mag .mgDet .sGoes .mgGoes3'),g=G?G.getBoundingClientRect():null,pl=[...document.querySelectorAll('#mag .mgDet .mgSize')].find(e=>e.getBoundingClientRect().height>0),pb=pl?pl.getBoundingClientRect():null,ov=[...document.querySelectorAll('#mag .mgDet .sl')].filter(e=>e.scrollHeight>e.clientHeight+1).map(e=>e.className);return {goesTop:g?Math.round(g.top):null,goesBottom:g?Math.round(g.bottom):null,pageBottom:Math.round(R.bottom),planTop:pb?Math.round(pb.top):null,planBottom:pb?Math.round(pb.bottom):null,overflow:ov,ok:!!g&&g.bottom<=R.bottom-28&&(!pb||pb.left<R.left||pb.top>=g.bottom-1)&&(!pb||pb.bottom<=R.bottom)&&!ov.length}}")
            r['top']=await g.ev("()=>magTop()")
            await g.ev("()=>ACT.cback()")
            await g.ev("()=>{ACT.csel('armchair');ACT.ccol(FURN.armchair.cols[2]);ACT.mdream('armchair');}"); await shot(g,'mag-detail-armchair-dream'); r['mainY']['mag-detail-armchair-dream']=await g.ev("()=>{const b=document.querySelector('#mag .mgDet .sBtns3');return b?Math.round(b.getBoundingClientRect().top):null}"); r.setdefault('clip',{})['mag-detail-armchair-dream']=await g.ev("()=>{const R=document.querySelector('#mag .mgDet .mgPg.R').getBoundingClientRect(),G=document.querySelector('#mag .mgDet .sGoes .mgGoes3'),g=G?G.getBoundingClientRect():null,pl=[...document.querySelectorAll('#mag .mgDet .mgSize')].find(e=>e.getBoundingClientRect().height>0),pb=pl?pl.getBoundingClientRect():null,ov=[...document.querySelectorAll('#mag .mgDet .sl')].filter(e=>e.scrollHeight>e.clientHeight+1).map(e=>e.className);return {goesTop:g?Math.round(g.top):null,goesBottom:g?Math.round(g.bottom):null,pageBottom:Math.round(R.bottom),planTop:pb?Math.round(pb.top):null,planBottom:pb?Math.round(pb.bottom):null,overflow:ov,ok:!!g&&g.bottom<=R.bottom-28&&(!pb||pb.left<R.left||pb.top>=g.bottom-1)&&(!pb||pb.bottom<=R.bottom)&&!ov.length}}")
            r['dream']=await g.ev("()=>({d:S.home.dream,saved:JSON.parse(saveJSON()).home.dream,note:!!document.querySelector('#mag .mgNote')})")
            await g.ev("()=>{ACT.cback();}"); await shot(g,'mag-dream-card-on-spread')
            r['pen']=await g.ev("()=>!!document.querySelector('#mag .mgPg:not([hidden]) [data-a=\"csel:armchair\"] .mgPen')")
            await g.ev("()=>ACT.csel('armchair')")
            r['dims']=await g.ev(r'''()=>{const out={};const m=$('mag').getBoundingClientRect();out.book=[Math.round(m.width),Math.round(m.height),Math.round(100*m.width/innerWidth)+'%'];
              const minFont=()=>{let mn=99,who='';for(const el of document.querySelectorAll('#mag *')){if(!el.offsetParent&&el.tagName!=='svg')continue;const t=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!t)continue;const r=el.getBoundingClientRect();if(!r.width)continue;const f=parseFloat(getComputedStyle(el).fontSize);if(f<mn){mn=f;who=el.className+':'+el.textContent.trim().slice(0,14);}}return [mn,who];};
              out.detail=minFont();ACT.cback();magGo(2);out.spread=minFont();magGo(20);out.walls=minFont();const c=$('mag').querySelector('.mgCoins').getBoundingClientRect();out.coin=[Math.round(c.left),Math.round(c.top),Math.round(c.right),Math.round(c.bottom),document.elementFromPoint(c.left+c.width/2,c.top+c.height/2)?.closest('.mgCoins')?'visible':'covered'];return out;}''')
            await g.ev("()=>ACT.cback()")
            await g.ev("()=>{magGo(2);ACT.mni(newIn('home').findIndex(Boolean))}"); await shot(g,'mag-newin-detail'); r['mainY']['mag-newin-detail']=await g.ev("()=>{const b=document.querySelector('#mag .mgDet .sBtns3');return b?Math.round(b.getBoundingClientRect().top):null}"); r.setdefault('clip',{})['mag-newin-detail']=await g.ev("()=>{const R=document.querySelector('#mag .mgDet .mgPg.R').getBoundingClientRect(),G=document.querySelector('#mag .mgDet .sGoes .mgGoes3'),g=G?G.getBoundingClientRect():null,pl=[...document.querySelectorAll('#mag .mgDet .mgSize')].find(e=>e.getBoundingClientRect().height>0),pb=pl?pl.getBoundingClientRect():null,ov=[...document.querySelectorAll('#mag .mgDet .sl')].filter(e=>e.scrollHeight>e.clientHeight+1).map(e=>e.className);return {goesTop:g?Math.round(g.top):null,goesBottom:g?Math.round(g.bottom):null,pageBottom:Math.round(R.bottom),planTop:pb?Math.round(pb.top):null,planBottom:pb?Math.round(pb.bottom):null,overflow:ov,ok:!!g&&g.bottom<=R.bottom-28&&(!pb||pb.left<R.left||pb.top>=g.bottom-1)&&(!pb||pb.bottom<=R.bottom)&&!ov.length}}")
            await g.ev("()=>ACT.cback()")
            await g.ev("()=>openCatalog('room')"); await shot(g,'mag-walls-floor')
            await g.ev("()=>ACT.wall('#fff1b8')"); await g.step(3); await g.shot('mag-wall-peek',both=False)
            r['backBook']=await g.ev("()=>{const b=$('mgBackBook');return !!b&&getComputedStyle(b).display!=='none'}")
            r['peek']=await g.ev("()=>$('panel').classList.contains('mgPeek')")
            await g.wait(1300)
            await g.ev("()=>{magGo(CAT.pg+1);ACT.mhcol('#bfe6ff')}"); await shot(g,'mag-outside-picked')
            r['paint']=await g.ev("()=>{const c0=S.coins;ACT.mhpaint();return {paid:c0-S.coins,col:S.home.col,reopened:!!$('mag')}}")
            await g.ev("()=>openCatalog('mine')"); await shot(g,'mag-my-stuff')
            await g.ev("()=>ACT.mmi(S.home.store[0].u)"); await shot(g,'mag-my-stuff-detail'); r['mainY']['mag-my-stuff-detail']=await g.ev("()=>{const b=document.querySelector('#mag .mgDet .sBtns3');return b?Math.round(b.getBoundingClientRect().top):null}"); r.setdefault('clip',{})['mag-my-stuff-detail']=await g.ev("()=>{const R=document.querySelector('#mag .mgDet .mgPg.R').getBoundingClientRect(),G=document.querySelector('#mag .mgDet .sGoes .mgGoes3'),g=G?G.getBoundingClientRect():null,pl=[...document.querySelectorAll('#mag .mgDet .mgSize')].find(e=>e.getBoundingClientRect().height>0),pb=pl?pl.getBoundingClientRect():null,ov=[...document.querySelectorAll('#mag .mgDet .sl')].filter(e=>e.scrollHeight>e.clientHeight+1).map(e=>e.className);return {goesTop:g?Math.round(g.top):null,goesBottom:g?Math.round(g.bottom):null,pageBottom:Math.round(R.bottom),planTop:pb?Math.round(pb.top):null,planBottom:pb?Math.round(pb.bottom):null,overflow:ov,ok:!!g&&g.bottom<=R.bottom-28&&(!pb||pb.left<R.left||pb.top>=g.bottom-1)&&(!pb||pb.bottom<=R.bottom)&&!ov.length}}")
            await g.ev("()=>{const b=document.querySelector('#mag .mgSell');if(b)b.click();}"); await shot(g,'mag-my-stuff-sell-sure')
            r['sure']=await g.ev("()=>{const b=document.querySelector('#mag .mgSell');return b&&b.textContent}")
            await g.ev("()=>{SELL.u=null;ACT.cback();magGo(1);}")
            await g.ev("()=>{toast('You are online! Friends who play will show up here.',6);}"); await shot(g,'mag-with-toast')
            r['toastHidden']=await g.ev("()=>getComputedStyle($('toast')).visibility")
            r['toastQueued']=await g.ev("()=>TQ.q.map(m=>m.m)")
            await g.ev("()=>{closePanel();}"); await g.step(4); await shot(g,'toast-after-closing')
            r['toastAfter']=await g.ev("()=>[getComputedStyle($('toast')).visibility,$('toast').classList.contains('show'),$('toast').textContent]")
            await g.ev("()=>{openCatalog('mine');}")
            # keyboard + arrows + swipe
            r['keys']=await g.ev("()=>{magGo(2);const a=CAT.pg;dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));const b=CAT.pg;document.querySelector('#mag .mgArr.r').click();const c=CAT.pg;document.querySelector('#mag .mgArr.l').click();return [a,b,c,CAT.pg]}")
            r['numtap']=await g.ev("()=>{const b=[...document.querySelectorAll('#mag .mgNum')][0];if(!b)return null;b.click();const ok=!!CAT.sel;ACT.cback();return ok}")
            await g.ev("()=>{const m=magPages();const q=m.sec.find(x=>x.id==='quiz');CAT.qgo=0;CAT.qz=[];magGo(q.p>>1);renderCatalog();}"); await shot(g,'mag-quiz-before')
            r['quizBefore']=await g.ev("()=>({res:!!document.querySelector('#mag .mgQres'),on:document.querySelectorAll('#mag .mgQb.on').length,find:document.querySelector('#mag .mgFind').disabled})")
            await g.ev("()=>{ACT.mqz('0:0');ACT.mqz('1:0');ACT.mqz('2:0');ACT.mqgo();}"); await shot(g,'mag-quiz-after')
            await g.ev("()=>{const m=magPages();magGo(m.sec.find(x=>x.id==='letters').p>>1)}"); await shot(g,'mag-letters')
            r['letterHit']=await g.ev("()=>[...document.querySelectorAll('#mag .mgSp>.mgPg:not([hidden]) .mgMail')].map(m=>{const a=m.querySelector('.mgStampP').getBoundingClientRect(),t=m.querySelector('.mgMailX').getBoundingClientRect(),p=m.querySelector('.mgMailP');const ix=Math.max(0,Math.min(a.right,t.right)-Math.max(a.left,t.left))*Math.max(0,Math.min(a.bottom,t.bottom)-Math.max(a.top,t.top));return {ix:Math.round(ix),clip:p.scrollHeight>p.clientHeight+1&&getComputedStyle(p).webkitLineClamp==='none'}})")
            await g.ev("()=>{for(const [t,x,z,r] of [['bed',-4,-3.6,0],['rug',0,0,0],['sofa',0,3,2],['lamp',-5,-1,0],['table',3.5,-2,0],['plant',5.2,4.2,0]])if(FURN[t]){const it={u:'zzpl'+t,t,c:FURN[t].cols?FURN[t].cols[0]:null,x,z,r};S.home.items.push(it);}renderCatalog();const m=magPages();magGo(m.sec.find(x=>x.id==='plan').p>>1)}"); await shot(g,'mag-room-plan')
            await g.ev("()=>{const m=magPages();magGo((m.P.findIndex(p=>p.k==='board'))>>1)}"); await shot(g,'mag-pin-board')
            r['board']=await g.ev("()=>[...document.querySelectorAll('#mag .mgBoard img')].map(i=>i.dataset.t+':'+i.dataset.c)+' dream '+S.home.dream+':'+S.home.dreamC")
            await g.ev("()=>{const m=magPages();magGo(m.sec.find(x=>x.id==='poster').p>>1)}"); await shot(g,'mag-poster')
            await g.ev("()=>{CAT.sd=[];const m=magPages();magGo(m.sec.find(x=>x.id==='spot').p>>1);ACT.msd('win');}"); await shot(g,'mag-spot-difference')
            await g.ev("()=>{const m=magPages();magGo((m.P.length>>1)-1)}"); await shot(g,'mag-back-cover')
            r['quiz']=await g.ev("()=>{const b=document.querySelector('#mag .mgQres .mgCard');return b&&b.dataset.a}")
            r['audit']=await g.ev('''()=>{const out=[];const vis=e=>{const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};
  const ix=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
  const check=tag=>{const mg=$('mag');const pages=[...mg.querySelectorAll('.mgDet .mgPg')];const P=pages.length?pages:[...mg.querySelectorAll('.mgSp>.mgPg:not([hidden])')];
    const btns=[];for(const pg of P)for(const b of pg.querySelectorAll('button,.mgCard'))if(vis(b))btns.push([b,pg]);
    const curl=mg.querySelector('.mgCurl'),cr=curl&&vis(curl)?curl.getBoundingClientRect():null,nos=[...mg.querySelectorAll('.mgNo')].filter(vis).filter(e=>P.some(p=>p.contains(e))).map(e=>e.getBoundingClientRect());
    const nm=b=>(b.className||b.tagName).toString().slice(0,18)+':'+b.textContent.trim().slice(0,12);
    for(const [b,pg] of btns){const r=b.getBoundingClientRect();for(let a=b.parentElement;a&&a!==mg;a=a.parentElement){const cs=getComputedStyle(a);if(cs.overflow!=='visible'||a===pg){const A=a.getBoundingClientRect();if(r.left<A.left-1||r.right>A.right+1||r.top<A.top-1||r.bottom>A.bottom+1){out.push(tag+' clip '+nm(b)+' in '+a.className.toString().slice(0,14));break;}}if(a===pg)break;}
      if(cr&&!b.classList.contains('mgCurl')&&ix(r,cr)>4)out.push(tag+' curl '+nm(b));if(b.scrollWidth>b.clientWidth+1)out.push(tag+' textover '+nm(b));if(b.classList.contains('btn')){const rg=document.createRange();rg.selectNodeContents(b);const tops=new Set([...rg.getClientRects()].filter(q=>q.width>1).map(q=>Math.round(q.top/6)));if(tops.size>1&&b.getBoundingClientRect().height>0){const lh=[...rg.getClientRects()].map(q=>q.top);if(Math.max(...lh)-Math.min(...lh)>8)out.push(tag+' wrap '+nm(b));}}for(const n of nos)if(ix(r,n)>2)out.push(tag+' pageno '+nm(b));}
    for(const pg of P)for(const e of pg.querySelectorAll('.mgTi .nm,.mgSwb .nm,.mgPlanI b,.mgPinI b'))if(vis(e)&&e.scrollHeight>e.clientHeight+1)out.push(tag+' descender '+e.textContent.slice(0,14));
    for(let i=0;i<btns.length;i++)for(let j=i+1;j<btns.length;j++){const a=btns[i][0],c=btns[j][0];if(a.contains(c)||c.contains(a))continue;if(ix(a.getBoundingClientRect(),c.getBoundingClientRect())>4)out.push(tag+' overlap '+nm(a)+' / '+nm(c));}};
  const m=magPages(),ns=m.P.length>>1;CAT.sel=null;CAT.mu=null;CAT.ni=null;renderCatalog();for(let n=0;n<ns;n++){magGo(n);document.querySelectorAll('#mag .turn').forEach(e=>e.classList.remove('turn'));check('spread'+n);}
  for(const t of ['sofa','armchair','lamp','bed']){ACT.csel(t);check('detail-'+t);ACT.cback();}
  if(S.home.store[0]){ACT.mmi(S.home.store[0].u);check('mine');const sb=document.querySelector('#mag .mgSell');if(sb){sb.click();check('mine-sure');}SELL.u=null;ACT.cback();}
  const ni=newIn('home').findIndex(Boolean);if(ni>=0){ACT.mni(ni);check('newin');ACT.cback();}
  const q=m.sec.find(x=>x.id==='outside');magGo(q.p>>1);ACT.mhcol('#ffb3a7');magGo((q.p>>1)-1);document.querySelectorAll('#mag .turn').forEach(e=>e.classList.remove('turn'));check('house-pick');magGo(q.p>>1);check('outside-pick');HP.pick=houseCol();renderCatalog();
  return out.slice(0,90).concat(out.length>90?['+'+(out.length-90)+' more']:[]);}''')
            r['barfont']=await g.ev("()=>0")
            r['tocbtn']=await g.ev("()=>{magGo(9);document.querySelector('#mag .mgContents').click();return CAT.pg}")
            await g.ev("()=>{const m=magPages();magGo((m.P.findLastIndex(p=>p.k==='ad'&&p.id==='lamp'))>>1)}"); await shot(g,'mag-lamps')
            await g.ev("()=>{const m=magPages();magGo((m.P.length>>1)-1)}"); await shot(g,'mag-end')
            r['paper']=await g.ev("""()=>{const b=$('mag'),m=magPages(),sizes=[],colors=[];for(const c of m.sec){const tile=b.querySelector('.mgTi[data-a="mgo:'+ (c.p>>1) +'"]');if(tile.style.getPropertyValue('--mark')!==magGroup(c.id)[1])colors.push(c.id);}
              for(const p of [0,...MAG_GROUPS.map(([, ,ids])=>m.sec.find(c=>ids.includes(c.id)).p>>1),m.P.length/2-1]){magGo(p);const q=b.getBoundingClientRect();sizes.push([q.x,q.y,q.width,q.height,parseFloat(b.style.getPropertyValue('--past')),parseFloat(b.style.getPropertyValue('--future'))]);}
              return {sizes,colors};}""")
            r['alignment']=await g.ev("""()=>{const m=magPages(),b=$('mag'),out=[];for(let p=0;p<m.P.length/2;p++){magGo(p);for(const t of b.querySelectorAll('.turn'))t.classList.remove('turn');
              const pages=[...b.querySelectorAll('.mgSp>.mgPg:not([hidden])')],cards=pages.map(x=>[...x.querySelectorAll('.mgGrid>.mgCard')]),foot=pages.map(x=>x.querySelector('.mgFoot').getBoundingClientRect());const photo=b.querySelectorAll('.mgPanorama:not([hidden]),.mgSp>.mgPg:not([hidden]) .mgAd');
              if(cards[0][0]&&cards[1][0]&&Math.abs(cards[0][0].getBoundingClientRect().top-cards[1][0].getBoundingClientRect().top)>.5)out.push([p,'cards']);
              if(photo.length>1||foot.some(r=>r.height!==24)||cards.some((list,i)=>list.some(c=>c.getBoundingClientRect().bottom>foot[i].top+.5)))out.push([p,'photo or footer']);
              }return out;}""")
            r['edgeTabs']=await g.ev("""()=>{const out=[],m=magPages(),b=$('mag'),r=e=>e.getBoundingClientRect(),slots={};
              const cross=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
              for(const p of [0,1,...m.sec.map(s=>s.p>>1),m.P.length/2-1]){magGo(p);
                const tabs=[...b.querySelectorAll('.mgEdgeTab')],arrows=[...b.querySelectorAll('.mgArr,.mgX,.mgContents')].map(r),page=r(b.querySelector('.mgSp'));if(tabs.length!==7||new Set(tabs.map(t=>t.style.getPropertyValue('--mark'))).size!==7)out.push([p,'groups']);if(arrows.some(a=>cross(a,page)))out.push([p,'page controls']);
                for(const t of tabs){const q=r(t);const id=t.getAttribute('aria-label');slots[id]??=q.y;if(q.y!==slots[id])out.push([p,id,'moving slot']);if(q.width&&q.height&&(q.width<44||q.height<46||q.x<0||q.y<0||q.right>innerWidth||q.bottom>innerHeight||arrows.some(a=>cross(q,a))))out.push([p,t.getAttribute('aria-label'),'size or overlap']);
                  if(t.textContent.trim()||((+t.dataset.p<=2*p)!==t.parentElement.classList.contains('l')))out.push([p,t.getAttribute('aria-label'),'text or wrong edge']);}
                if(tabs.some(t=>+t.dataset.p<=2*p)&&p<m.P.length/2-1&&b.querySelectorAll('.mgEdgeTab[aria-current]').length!==1)out.push([p,'current']);
              }return out;}""")
            r['swipe']=await g.ev("""()=>{const m=$('mag'),a=CAT.pg,b=m.getBoundingClientRect(),y=b.top+b.height/2;m.dispatchEvent(new PointerEvent('pointerdown',{clientX:b.left+b.width*.8,clientY:y,bubbles:true}));m.dispatchEvent(new PointerEvent('pointerup',{clientX:b.left+b.width*.3,clientY:y,bubbles:true}));return [a,CAT.pg]}""")
            r['allitems']=await g.ev("()=>{const n=BUY_FURN.filter(k=>FURN[k]&&document.querySelector('#card [data-a=\"csel:'+k+'\"]')).length;return [n,BUY_FURN.filter(k=>FURN[k]).length]}")
            r['toc']=await g.ev("()=>[...document.querySelectorAll('#mag .mgTi')].map(b=>b.textContent.trim())")
            await g.ev("()=>__clockMs(msAt(clockNow().day,12))")
            r['buy']=await g.ev("()=>{magGo(2);const c0=S.coins;CAT.sel='chair';CAT.col=null;ACT.cbuy();return {paid:c0-S.coins,placing:!!DECO.placing,deco:DECO.on,panel:UI.open}}")
            await g.ev("()=>{P.pitch=-.5;}"); await g.step(4,True); await shot(g,'decorate-placing')
            await g.ev("()=>{if(DECO.placing)decoCancel();}")
            await g.ev("()=>{const L=LOC.home,it={u:'zzsel',t:'sofa',c:null,x:1,z:-1,r:0};S.home.items.push(it);addHomeItem(it);const x=L.ox+it.x,z=L.oz+it.z;let px=x,pz=z+2.2;if(pz>L.oz+HOMED-.5)pz=z-2.2;P.x=px;P.z=pz;P.yaw=Math.atan2(-(x-px),-(z-pz));P.pitch=-.45;}"); await g.step(6,True); await g.step(3,True); await shot(g,'decorate-selected')
            r['bar']=await g.ev("()=>$('bar').innerText")
            await g.ev("()=>{P.yaw+=Math.PI*.6;P.pitch=-.12;}"); await g.step(4,True); await g.ev("()=>{selMark(null);renderBar();}"); await shot(g,'decorate-bar')
            r['barfont']=await g.ev("()=>[...document.querySelectorAll('#bar .mgb span')].map(e=>{const r=e.getBoundingClientRect();return getComputedStyle(e).fontSize+'/'+Math.round(r.height)+'px'})")
            r['fonts']=await g.ev("()=>[...document.querySelectorAll('#bar .mgb span')].map(e=>getComputedStyle(e).fontSize).concat([DECO.sel?'SEL':'idle'])")
            await g.ev("()=>{document.querySelector('#bar [data-d=\"mag\"]').click();}"); await shot(g,'decorate-magazine-open')
            r['store']=await g.ev("()=>S.home.store.length")
            await g.ev("()=>{closePanel();decoEnd();}")
            r['errors']=g.errors[:5]
            res[nm]=r; print(nm,json.dumps(r)[:1500],flush=True)
            await run.close(g)
    json.dump(res,open(OUT+'/res.json','w'),indent=1)
    print('DONE',flush=True)
asyncio.run(main())
