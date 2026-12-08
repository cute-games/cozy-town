import asyncio, json, os, sys
KIT=os.environ.get('KIT','/tmp/kit2/cozycheck'); sys.path.insert(0,KIT)
from harness import Run
from night3 import fx, begin
OUT=os.environ.get('UOUT','/home/claude/w/ui/mag/run')
NEW=open(os.environ.get('UNEW','/home/claude/w/new/uiC.html'),'rb').read()
ONLY=os.environ.get('ONLY','ABC')
async def E(g,js):
    try: return await g.ev(js)
    except Exception as e: return 'ERR '+str(e).split('\n')[0][:120]
async def shot(g,n): await g.step(3); await g.wait(450); await g.shot(n,both=False)
async def main():
    d=KIT+'/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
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
            await E(g,"()=>{__goto('home');__run(6);const n=$('note');if(n)n.hidden=true;S.newin=S.newin||{};S.newin.home=['cubeshelf','towelrack','bathmat'].map(k=>({kind:'furn',k,c:FURN[k].cols?FURN[k].cols[0]:'#ffb3a7',n:FURN[k].n,i:FURN[k].i,p:FURN[k].p}));}")   # the same New in on every device
            await E(g,"()=>{const L=LOC.home;P.x=L.ox-1.6;P.z=L.oz+HOMED-2.0;P.yaw=Math.PI;P.pitch=-.05;}")
            await E(g,"()=>toastOff()"); await g.step(6); r['target']=await E(g,"()=>{const t=findTarget();return t&&t.label}")
            await shot(g,'room-magazine')
            await E(g,"()=>{const L=LOC.home;P.x=L.ox+2.5;P.z=L.oz+1;P.yaw=Math.PI*.8;P.pitch=-.05;}"); await shot(g,'room-magazine-far')
            await E(g,"()=>{const L=LOC.home;P.x=L.ox-1.6;P.z=L.oz+HOMED-2.0;P.yaw=Math.PI;P.pitch=-.05;}"); await g.step(4)
            r['tapopen']=await E(g,"()=>{const v=new THREE.Vector3();const t=LOC.home.inter.find(i=>i.label==='Magazine');t.box.getCenter(v);v.project(camera);tapAt((v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight);return !!$('mag')}")
            await shot(g,'mag-cover')
            r['size']=[]
            for k,pg in enumerate([1,3,14]):
                await E(g,"()=>magGo(magPages().sec.find(s=>s.id==='kitchen').p>>1)" if pg==14 else f"()=>magGo({pg})"); await shot(g,'mag-spread-%d'%pg)
                r['size'].append(await E(g,"()=>{const b=$('mag').getBoundingClientRect();const c=$('card');return [Math.round(b.width),Math.round(b.height),c.scrollHeight>c.clientHeight+2,[...document.querySelectorAll('#mag .mgPg:not([hidden])')].map(p=>p.scrollHeight>p.clientHeight+2||p.scrollWidth>p.clientWidth+2)]}"))
            r['contentsTiles']=await E(g,"""()=>{magGo(1);document.querySelectorAll('.mg-toc.turn').forEach(e=>e.classList.remove('turn'));const tiles=[...document.querySelectorAll('.mg-toc:not([hidden]) .mgTi')],r=e=>e.getBoundingClientRect();return {size:Math.min(...tiles.map(e=>Math.min(r(e).width,r(e).height))),clear:tiles.every(e=>r(e).bottom<=r(e.closest('.mgPg').querySelector('.mgFoot')).top)};}""")
            await E(g,"()=>openCatalog('mine')"); await shot(g,'mag-my-stuff')
            await E(g,"()=>ACT.csel('sofa')"); await shot(g,'mag-detail-sofa')
            r['detail']=await E(g,"""()=>{const b=$('mag'),dots=[...b.querySelectorAll('.mgCols button')].map(x=>x.getBoundingClientRect());return {n:dots.length,rows:new Set(dots.map(x=>Math.round(x.top))).size,min:Math.min(...dots.map(x=>Math.min(x.width,x.height))),owned:!!b.querySelector('.mgOwnedPic'),goes:[...b.querySelectorAll('.mgGoesPic')].map(e=>[e.clientWidth,e.clientHeight]),row:b.querySelector('.mgCols').getBoundingClientRect().width,actions:b.querySelector('.sBtns3').getBoundingClientRect().width,relatedClear:[...b.querySelectorAll('.mgDet .mgGoesI')].every(e=>e.getBoundingClientRect().bottom<=b.querySelector('.mgDet .mgPg.R .mgFoot').getBoundingClientRect().top+.5)}}""")
            r['detailPhoto']=await E(g,"""()=>{const im=document.querySelector('.mgDetPic img'),page=document.querySelector('.mgDet .mgPg.R'),foot=page.querySelector('.mgFoot').getBoundingClientRect().top;return {pixels:im.naturalWidth,cssSize:Math.min(im.clientWidth,im.clientHeight),relatedGap:foot-Math.max(...[...page.querySelectorAll('.mgGoesI')].map(e=>e.getBoundingClientRect().bottom))};}""")
            await E(g,"()=>ACT.cback()")
            await E(g,"()=>{ACT.csel('armchair');ACT.ccol(FURN.armchair.cols[2]);ACT.mdream('armchair');}"); await shot(g,'mag-detail-armchair-dream')
            r['dream']=await E(g,"()=>({d:S.home.dream,saved:JSON.parse(saveJSON()).home.dream,note:!!document.querySelector('#mag .mgNote')})")
            await E(g,"()=>ACT.cback()")
            r['pen']=await E(g,"()=>!!document.querySelector('#mag .mgPg:not([hidden]) [data-a=\"csel:armchair\"] .mgPen')")
            await E(g,"()=>{magGo(2);ACT.mni(newIn('home').findIndex(Boolean))}"); await shot(g,'mag-newin-detail')
            r['newin']=await E(g,"()=>!!document.querySelector('#mag .mgDet')")
            await E(g,"()=>ACT.cback()")
            await E(g,"()=>openCatalog('room')"); await shot(g,'mag-walls-floor')
            await E(g,"()=>ACT.wall('#fff1b8')"); await g.step(3); await g.shot('mag-wall-peek',both=False)
            r['backBook']=await E(g,"()=>{const b=$('mgBackBook');return !!b&&getComputedStyle(b).display!=='none'}")
            r['peek']=await E(g,"()=>$('panel').classList.contains('mgPeek')")
            await g.wait(1300)
            await E(g,"()=>{magGo(CAT.pg+1);ACT.mhcol('#bfe6ff')}"); await shot(g,'mag-outside-picked')
            r['paint']=await E(g,"()=>{const c0=S.coins;ACT.mhpaint();return {paid:c0-S.coins,col:S.home.col,reopened:!!$('mag')}}")
            await E(g,"()=>{const m=magPages();magGo((m.P.findLastIndex(p=>p.id==='lamp'))>>1)}"); await shot(g,'mag-lamps')
            r['lampPhotos']=await E(g,"""()=>[...document.querySelectorAll('.mg-buy:not([hidden]) .mgPic img')].map(e=>[e.dataset.t,e.naturalWidth])""")
            await E(g,"()=>{const m=magPages();magGo((m.P.length>>1)-1)}"); await shot(g,'mag-end')
            r['lastTabs']=await E(g,"""()=>{const all=[...document.querySelectorAll('.mgEdgeTab')],r=e=>e.getBoundingClientRect();return {active:all.find(e=>e.getAttribute('aria-current'))?.ariaLabel,widths:all.map(e=>r(e).width),exposed:all.every(e=>{const b=r(e),y=b.top+b.height/2;return [b.left+4,b.right-4].every(x=>document.elementFromPoint(x,y)?.closest('.mgEdgeTab')===e);})};}""")
            r['backToStart']=await E(g,"()=>{document.querySelector('.mgStartOver').click();return CAT.pg===1}")
            r['layoutR7']=await E(g,"""()=>{const b=$('mag'),m=magPages(),r=e=>e.getBoundingClientRect();const coin=r($('coins').closest('.chip'));magGo(m.sec.find(s=>s.id==='bed').p>>1);const tab=r(b.querySelector('.mgTabs.l .mgEdgeTab'));const clear=coin.bottom<=tab.top||coin.right<=tab.left;magGo(m.sec.find(s=>s.id==='quiz').p>>1);return {coinClear:clear,title:getComputedStyle(b.querySelector('.mg-quiz .mgHd')).display!=='none',room:b.querySelectorAll('.mgAd,.mgPanorama').length};}""")

            await E(g,"()=>magGo(magPages().sec.find(s=>s.id==='quiz').p>>1)"); await shot(g,'mag-quiz-start')
            r['quiz']=await E(g,"""()=>{const q=()=>document.querySelectorAll('.mgQb:not(:disabled)').length,open=[q()],b=document.querySelectorAll('.mgQb'),last=b[b.length-1].getBoundingClientRect(),footer=document.querySelector('.mg-quiz:not([hidden]) .mgFoot').getBoundingClientRect().top;ACT.mqz('5:1');const guarded=q()===4;for(let i=0;i<6;i++) {document.querySelector('.mgQb[data-a="mqz:'+i+':'+(i%4)+'"]').click();open.push(q());}document.querySelector('.mgFind').click();return {open,guarded,footerClear:last.bottom<=footer+.5,items:[...document.querySelectorAll('.mgQres .mgPic')].map(e=>e.dataset.a),hearts:document.querySelectorAll('.mgQres .mgHeart').length};}""")
            await shot(g,'mag-quiz-result')
            r['phoneQuiz']=await E(g,"""()=>{const r=e=>e.getBoundingClientRect(),size=e=>Math.min(r(e).width,r(e).height),left=document.querySelector('.mg-quiz.L:not([hidden])'),foot=r(left.querySelector('.mgFoot'));return {labelPx:parseFloat(getComputedStyle(left.querySelector('.mgQlabel')).fontSize),answerTarget:Math.min(...[...left.querySelectorAll('.mgQb')].map(size)),footerGap:foot.top-Math.max(...[...left.querySelectorAll('.mgQb')].map(e=>r(e).bottom)),cards:[...document.querySelectorAll('.mgQres .mgQc')].map(c=>{const p=c.querySelector('.mgPic'),im=r(p.querySelector('img')),h=r(c.querySelector('.mgHeart')),box=r(c);return {target:size(p),imageHeight:im.height,heartGap:h.top-im.bottom,clear:im.left>=box.left&&im.right<=box.right&&im.top>=box.top&&im.bottom<=box.bottom};})};}""")
            await E(g,"""()=>{const t=Object.keys(FURN).find(k=>FURN[k].gold);if(t)S.home.store.unshift({u:'ZZTEST-LOCK',t});openCatalog('mine');}""")
            await shot(g,'mag-my-stuff-lock')
            r['sell']=await E(g,"""()=>{const b=document.querySelector('.mgStuffActions button.sellb'),i=+b.dataset.a.split(':')[1],it=S.home.store[i],coins=S.coins,n=sellPrice(it);window.zzSale={i,it,coins,n};b.click();return {n,before:b.textContent,armed:document.querySelector('.mgStuffActions button.sellb.coral')?.textContent,held:S.home.store.includes(it)&&S.coins===coins,locked:!!document.querySelector('.mgStuffActions .sellb.lock')};}""")
            await shot(g,'mag-my-stuff-armed')
            await g.wait(3200)
            r['disarmed']=await E(g,"()=>!document.querySelector('.mgStuffActions .sellb.coral')&&S.home.store.includes(zzSale.it)&&S.coins===zzSale.coins")
            await E(g,"()=>document.querySelector('.mgStuffActions button.sellb').click()")
            r['paid']=await E(g,"""()=>{const {it,coins,n}=zzSale;document.querySelector('.mgStuffActions button.sellb.coral').click();return [S.coins-coins,n,S.home.store.includes(it)];}""")
            r['layout']=await E(g,"""()=>{const b=$('mag'),r=e=>e.getBoundingClientRect(),c=r($('coins')),box=r(b);const ctr=[...b.querySelectorAll('.mgArr,.mgX,.mgContents')];return {box:[box.x,box.y,box.width,box.height],coin:[c.x,c.y,getComputedStyle($('coins').parentElement).visibility],controls:ctr.map(e=>{const q=r(e);return [q.width,q.height,q.left>=box.left-.1&&q.right<=box.right+.1&&q.top>=box.top-.1&&q.bottom<=box.bottom+.1]}),old:b.querySelectorAll('.mgPanorama,.mgSize,.mgCoins').length};}""")
            r['layoutR8']=await E(g,"""()=>{const r=e=>e.getBoundingClientRect();const coin=r($('coins').closest('.chip'));magGo(magPages().sec.find(s=>s.id==='bed').p>>1);const tab=r(document.querySelector('.mgTabs.l .mgEdgeTab'));magGo((magPages().P.length>>1)-1);return {gap:tab.top-coin.bottom,nextDisabled:document.querySelector('.mgArr.r').disabled,bottomGap:innerHeight-Math.max(...[...document.querySelectorAll('.mgEdgeTab')].map(e=>r(e).bottom)),tabTarget:Math.min(...[...document.querySelectorAll('.mgEdgeTab')].map(e=>Math.min(r(e).width,r(e).height))),tabInView:[...document.querySelectorAll('.mgTabs.l .mgEdgeTab')].every(e=>r(e).bottom<=innerHeight)};}""")
            r['closedPerf']=await E(g,"""()=>{openCatalog('mine');const b=document.querySelector('.mgStuffActions button.sellb');b.click();magPeek();const active=!!(SELL.magT&&magPeek.t);closePanel();const stopped=!($('mag')||SELL.magT||magPeek.t||magBind.redraw||TQ.mag);const old=[magToastSync,magThumb,renderCatalog],calls=[0,0,0];magToastSync=(...a)=>{calls[0]++;return old[0](...a)};magThumb=(...a)=>{calls[1]++;return old[1](...a)};renderCatalog=(...a)=>{calls[2]++;return old[2](...a)};try{__run(60);}finally{[magToastSync,magThumb,renderCatalog]=old;}return {active,stopped,calls};}""")
            r['errors']=g.errors
            print(nm,r,flush=True)
            await run.close(g)
    print('DONE',flush=True)
asyncio.run(main())
