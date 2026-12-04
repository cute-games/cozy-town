import asyncio, json, os, sys
sys.path.insert(0, '/tmp/kit/cozycheck')
from harness import Run
from night3 import fx, begin
OUT=os.environ.get('MOUT','/home/claude/w/shop-out')
NEW=open('/home/claude/w/new/github-new.html','rb').read()
res=[]
def note(ok,what,d=''):res.append(bool(ok));print(('PASS ' if ok else 'FAIL ')+what+'  | '+str(d)[:400],flush=True)
async def main():
    d='/tmp/kit/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('shop',OUT) as run:
        base=fx(FIX,'save-prenight3-pets.json')
        for prof in (sys.argv[1:] or ['ipad-landscape','iphone-landscape']):
            s=dict(base,name='ZZTEST-SHOP',coins=400); s.pop('hp',None)
            g=await begin(run,NEW,prof,'A'+prof[:4],s); await g.ev("()=>__clockMs(msAt(clockNow().day,12))")
            await g.ev("()=>{__goto('home');__run(4);CAT.cat=null;openCatalog('buy');}"); await g.step(3)
            st=await g.ev("()=>{const c=shopCats(),all=c.flatMap(x=>x[3]);return {tabs:document.querySelectorAll('.shTab').length,cats:c.map(x=>x[2]+':'+x[3].length),n:all.length,uniq:new Set(all).size,buy:BUY_FURN.length,cur:CAT.cat}}")
            note(st['n']==st['buy'] and st['uniq']==st['buy'],prof+': every Home shop piece is on exactly one shelf',st)
            await g.ev("()=>ACT.ccat('seat')"); 
            await asyncio.sleep(2.5)
            th=await g.ev("()=>{const im=[...document.querySelectorAll('.shc img')];return [im.length,im.filter(i=>i.src&&i.src.startsWith('data:image/png')).length]}")
            note(th[0]>0 and th[0]==th[1],prof+': each card shows its own 3D picture',th)
            await g.shot('shop-seats',both=True)
            await g.ev("()=>ACT.ccat('lamp')")
            await asyncio.sleep(2.5)
            await g.shot('shop-lamps',both=False)
            await g.ev("()=>{ACT.ccat('new');}"); await g.step(4); await g.shot('shop-new',both=False)
            await g.ev("()=>{ACT.ccat('seat');ACT.csel('armchair');}"); await g.step(3)
            cols=await g.ev("()=>FURN.armchair.cols||[]")
            if len(cols)>1: await g.ev(f"()=>ACT.ccol('{cols[1]}')")
            await g.step(2); await g.shot('shop-detail',both=False)
            c0=await g.ev("()=>[S.coins,S.home.store.length]")
            await g.ev("()=>{ACT.cbuy();}"); await g.step(3)
            c1=await g.ev("()=>[S.coins,S.home.store.length,S.home.store.slice(-1)[0]]")
            note(c1[0]==c0[0]-await g.ev("()=>FURN.armchair.p") and c1[1]==c0[1]+1,prof+': buying works (coins, My stuff)',[c0,c1])
            note(not g.errors,prof+': no page errors',g.errors[:3])
    print('RESULT',sum(res),'/',len(res))
asyncio.run(main())
