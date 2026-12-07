# The Home shop is the furniture magazine since 6 Dec 2026 (UI magazine). Checks: every piece is on exactly one shelf and in the magazine,
# a spread shows the pieces' own 3D pictures, pages turn, a piece opens big with its colours, buying at home puts it in your hands, buying away goes to My stuff.
import asyncio, json, os, sys
KIT=os.environ.get('KIT','/tmp/kit2/cozycheck'); sys.path.insert(0, KIT)
from harness import Run
from night3 import fx, begin
OUT=os.environ.get('MOUT','/home/claude/w/shop-out')
NEW=open(os.environ.get('MNEW','/home/claude/w/new/github-new.html'),'rb').read()
res=[]
def note(ok,what,d=''):res.append(bool(ok));print(('PASS ' if ok else 'FAIL ')+what+'  | '+str(d)[:400],flush=True)
async def main():
    d=KIT+'/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('shop',OUT) as run:
        base=fx(FIX,'save-prenight3-pets.json')
        for prof in (sys.argv[1:] or ['ipad-landscape','iphone-landscape']):
            s=dict(base,name='ZZTEST-SHOP',coins=400); s.pop('hp',None)
            g=await begin(run,NEW,prof,'A'+prof[:4],s); await g.ev("()=>__clockMs(msAt(clockNow().day,12))")
            await g.ev("()=>{__goto('home');__run(4);openCatalog('buy');}"); await g.step(3)
            st=await g.ev("()=>{const c=shopCats(),all=c.flatMap(x=>x[3]);return {n:all.length,uniq:new Set(all).size,buy:BUY_FURN.length,inmag:BUY_FURN.filter(k=>document.querySelector('#mag [data-a=\"csel:'+k+'\"]')).length,mag:!!$('mag')}}")
            note(st['mag'] and st['n']==st['buy'] and st['uniq']==st['buy'] and st['inmag']==st['buy'],prof+': every Home shop piece is on exactly one shelf and in the magazine',st)
            await g.ev("()=>ACT.ccat('seat')"); await asyncio.sleep(2.5)
            th=await g.ev("()=>{const im=[...document.querySelectorAll('#mag .mgPg:not([hidden]) .mgPic img')];return [im.length,im.filter(i=>i.src&&i.src.startsWith('data:image/png')).length,CAT.pg]}")
            note(th[0]>0 and th[0]==th[1],prof+': ccat turns to the shelf and each piece shows its own 3D picture',th)
            await g.shot('shop-seats',both=True)
            pg=await g.ev("()=>{const a=CAT.pg;document.querySelector('#mag .mgArr.r').click();const b=CAT.pg;dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft'}));return [a,b,CAT.pg,$('card').scrollHeight<=$('card').clientHeight+2]}")
            note(pg[1]==pg[0]+1 and pg[2]==pg[0] and pg[3],prof+': pages turn (arrow, key) and nothing scrolls',pg)
            await g.ev("()=>{ACT.csel('armchair');}"); await g.step(3)
            cols=await g.ev("()=>FURN.armchair.cols||[]")
            if len(cols)>1: await g.ev(f"()=>ACT.ccol('{cols[1]}')")
            await g.step(2); await g.shot('shop-detail',both=False)
            c0=await g.ev("()=>S.coins")
            b=await g.ev("()=>{ACT.cbuy();return {placing:!!(DECO.placing&&DECO.placing.t==='armchair'),c:S.coins}}")
            note(b['placing'] and b['c']==c0-await g.ev("()=>FURN.armchair.p"),prof+': buying at home takes the coins and puts the piece in your hands',b)
            await g.ev("()=>{decoCancel();decoEnd();__goto('city');__run(4);openCatalog('buy');CAT.sel='chair';CAT.col=null;}")
            a=await g.ev("()=>{const n=S.home.store.length,c=S.coins;ACT.cbuy();return [S.home.store.length-n,c-S.coins]}")
            note(a[0]==1 and a[1]==await g.ev("()=>FURN.chair.p"),prof+': buying away from home puts it in My stuff',a)
            note(not g.errors,prof+': no page errors',g.errors[:3])
    print('RESULT',sum(res),'/',len(res))
asyncio.run(main())
