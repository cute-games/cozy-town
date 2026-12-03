import asyncio, json, os, sys
sys.path.insert(0, '/tmp/kit/cozycheck')
from harness import Run
from night3 import fx, begin
OUT='/home/claude/w/dballs-out'
NEW=open('/home/claude/w/new/github-new.html','rb').read()
res=[]
def note(ok,what,d=''):res.append(ok);print(('PASS ' if ok else 'FAIL ')+what+'  | '+str(d)[:300],flush=True)
async def main():
    d='/tmp/kit/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('dballs',OUT) as run:
        base=fx(FIX,'save-prenight3-pets.json')
        s=dict(base,name='ZZTEST-BALLS'); s.pop('hp',None)
        s['home']=dict(base.get('home') or {}); it=[dict(i) for i in (s['home'].get('items') or []) if i.get('t') not in ('discofloor','discoball')]
        it+=[{'u':'zzdf','t':'discofloor','c':'','x':0,'z':0,'r':0,'f':0}]; s['home']['items']=it
        for prof in ('ipad-landscape',):
            g=await begin(run,NEW,prof,'A',s); await g.ev("()=>__clockMs(msAt(clockNow().day,12))")
            lab=await g.ev("()=>{__goto('home');__run(4);const f=dnFloor();if(!f)return null;P.x=f.x+.4;P.z=f.z+.4;__run(3);const t=findTarget();return t?(typeof t.label==='function'?t.label():t.label):null;}")
            note(lab=='Dance!','floor alone: Dance! shows',lab)
            await g.ev("()=>{TARGET=findTarget();useTarget();}"); await g.step(3)
            await g.ev("()=>ACT.dnready()"); await g.step(3)
            st=await g.ev("()=>({on:DANCE.on,disco:!!DANCE.spots?.userData.funky?.disco})")
            note(st['on'] and not st['disco'],'floor alone: practice round runs, no ball lights',st)
            await g.ev("()=>{let n=0;while(DANCE.on&&DANCE.t<6&&n++<400)__run(1);}"); await g.shot('floor-only',both=False)
            await g.ev("()=>{dnEnd('gone');__run(2);dnLeave();__run(2);}")
            # 6 balls
            await g.ev("()=>{const pos=[[0,-2.2],[2.6,-2.6],[-2.6,-2.6],[3.6,1.8],[-3.6,1.8],[4.6,-3.6]];pos.forEach((p,i)=>S.home.items.push({u:'zzb'+i,t:'discoball',c:'',x:p[0],z:p[1],r:0,f:0,on:1}));rebuildHome();__run(4);}")
            await g.ev("()=>{const f=dnFloor();P.x=f.x+.4;P.z=f.z+.4;__run(3);TARGET=findTarget();useTarget();}"); await g.step(3)
            await g.ev("()=>ACT.dnready()"); await g.step(3)
            st=await g.ev("()=>{const fx=DANCE.spots?.userData.funky;const d=fx&&fx.disco;return {on:DANCE.on,balls:fx?fx.balls.length:0,slots:d?d.slots.length:0,full:d?d.balls.length:0,soft:d?d.soft.length:0,rays:d?d.rays.length:0};}")
            note(st['on'] and st['balls']==6 and st['full']==4 and st['soft']==2 and st['slots']==11 and st['rays']==11,'6 balls: 4 full (9 fleck slots), 2 soft',st)
            await g.ev("()=>{let n=0;while(DANCE.on&&DANCE.t<6&&n++<400)__run(1);}")
            spin=await g.ev("()=>DANCE.spots.userData.funky.balls.map(b=>+b.rotation.y.toFixed(2))")
            note(len(set(spin))==6 and all(x>0 for x in spin),'every ball spins',spin)
            await g.shot('six-balls',both=True)
            await g.ev("()=>{let n=0;while(DANCE.on&&DANCE.t<14&&n++<400)__run(1);}"); await g.shot('six-balls-later',both=False)
            await g.ev("()=>{dnEnd('gone');__run(2);dnLeave();__run(2);}")
            pos=await g.ev("()=>S.home.items.filter(i=>i.t==='discoball').map(i=>[i.x,i.z])")
            note(pos[0]==[0,-2.2],'balls stay where placed',pos[:2])
            note(not g.errors,'no page errors',g.errors[:3])
    print('RESULT',sum(res),'/',len(res))
asyncio.run(main())
