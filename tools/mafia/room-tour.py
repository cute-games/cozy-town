import asyncio, json, os, sys, math
sys.path.insert(0, '/tmp/kit2/cozycheck')
from harness import Run
from night3 import fx, begin
NEW=open('/home/claude/w/new/github-new.html','rb').read()
SPOTS=[('V-door',-2.6,2.9),('V-left',-3.6,-.6),('V-right',3.6,-.8),('V-arch',3.9,1.5),('B-arch',6.2,1.0),('B-middle',8.6,0.2),('B-bar',10.4,-1.0),('B-booths',9.4,1.6),('C-arch',8.7,-4.9),('C-middle',7.2,-6.4),('C-back',7.4,-9.6)]
async def main():
    d='/tmp/kit2/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('tour',os.environ.get('TOUT','/home/claude/w/tour-out')) as run:
        s=dict(fx(FIX,'save-prenight3-pets.json'),name='ZZTEST-TOUR'); s.pop('hp',None)
        g=await begin(run,NEW,'pc-1366','A',s)
        await g.ev("()=>{__goto('mafia');__run(6);__run(10);const n=$('note');if(n)n.hidden=true;}")
        for nm,x,z in SPOTS:
            for k,yaw in enumerate([0,math.pi/2,math.pi,-math.pi/2]):
                await g.ev(f"()=>{{const L=LOC.mafia;P.sit=null;P.x=L.ox+{x};P.z=L.oz+{z};P.yaw={yaw};P.pitch=-.15;__run(3);const n=$('note');if(n)n.hidden=true;}}")
                await g.step(3); await g.shot(f'{nm}-{["n","w","s","e"][k]}',both=False)
        # close-ups: look down at the table, up at the lamp
        await g.ev("()=>{const L=LOC.mafia;P.x=L.ox;P.z=L.oz+2.2;P.yaw=0;P.pitch=-.7;__run(3);}"); await g.step(3); await g.shot('table-down',both=False)
        await g.ev("()=>{const L=LOC.mafia;P.x=L.ox;P.z=L.oz+1.6;P.yaw=0;P.pitch=.6;__run(3);}"); await g.step(3); await g.shot('lamp-up',both=False)
        print('errors',g.errors[:3])
asyncio.run(main())
