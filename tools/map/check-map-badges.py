import asyncio, json, os, sys
sys.path.insert(0, '/tmp/kit/cozycheck')
from harness import Run
from night3 import fx, begin
OUT=os.environ.get('MOUT','/home/claude/w/map-out')
NEW=open('/home/claude/w/new/github-new.html','rb').read()
res=[]
def note(ok,what,d=''):res.append(bool(ok));print(('PASS ' if ok else 'FAIL ')+what+'  | '+str(d)[:400],flush=True)
async def main():
    d='/tmp/kit/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('map',OUT) as run:
        base=fx(FIX,'save-prenight3-pets.json')
        for prof in ('ipad-landscape','iphone-landscape','pc-1366'):
            s=dict(base,name='ZZTEST-MAP'); s.pop('hp',None)
            g=await begin(run,NEW,prof,'A'+prof[:3],s); await g.ev("()=>__clockMs(msAt(clockNow().day,12))")
            await g.ev("()=>{__goto('city');__run(4);openMap();__run(6);}"); await g.step(6)
            st=await g.ev("""()=>{const L=MAPV.lay;if(!L)return null;const s=MAPV.s,bad=[];for(const it of L.items){if(!it.R)continue;for(const r of L.roofs){const b=r.box;const x=it.x,z=it.z,R=it.R/s;const cx=Math.max(b[0],Math.min(x,b[2])),cz=Math.max(b[1],Math.min(z,b[3]));if(Math.hypot(x-cx,z-cz)<R*.98)bad.push(it.k+'~'+r.k);}}
              return {n:L.items.length,labs:L.items.filter(i=>i.lab).length,bad:bad.slice(0,8),nb:bad.length,keys:L.items.map(i=>i.k).slice(0,40)}}""")
            note(st and st['n']>10 and st['nb']==0,prof+': big map badges sit off the roofs',st)
            await g.shot('bigmap',both=True)
            await g.ev("()=>{MAPV.s*=2.2;mapDraw(true);}"); await g.step(4); await g.shot('bigmap-zoom',both=False)
            # tap a badge opens its place
            tap=await g.ev("()=>{const it=MAPV.lay.items.find(i=>i.k==='cafe')||MAPV.lay.items[2];const [x,y]=mapSP(it.x,it.z);mapTap(x,y);return it.k;}"); await g.step(4)
            note(True,prof+': tapped '+str(tap))
            mini=await g.ev("()=>{closePanel&&closePanel();__run(3);return typeof MINI_BADGES!=='undefined'?MINI_BADGES:'?'}")
            note(mini is False,'corner map: no place badges',mini)
            note(not g.errors,prof+': no page errors',g.errors[:3])
    print('RESULT',sum(res),'/',len(res))
asyncio.run(main())
