import asyncio, json, os, sys
sys.path.insert(0, '/tmp/kit/cozycheck')
from harness import Run
from night3 import fx, begin
OUT=os.environ.get('MOUT','/home/claude/w/dpet-out')
NEW=open('/home/claude/w/new/github-new.html','rb').read()
PROF=sys.argv[1] if len(sys.argv)>1 else 'ipad-landscape'
res=[]
def note(ok,what,d=''):res.append(bool(ok));print(('PASS ' if ok else 'FAIL ')+what+'  | '+str(d)[:300],flush=True)
async def main():
    d='/tmp/kit/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('dpet',OUT) as run:
        base=fx(FIX,'save-prenight3-pets.json')
        s=dict(base,name='ZZTEST-PETDANCE'); s.pop('hp',None)
        s['home']=dict(base.get('home') or {}); it=[dict(i) for i in (s['home'].get('items') or []) if i.get('t') not in ('discofloor','discoball')]
        it+=[{'u':'zzdf','t':'discofloor','c':'','x':0,'z':0,'r':0,'f':0},{'u':'zzdb','t':'discoball','c':'','x':0,'z':-3.2,'r':0,'f':0,'on':1}]; s['home']['items']=it
        g=await begin(run,NEW,PROF,'A',s); await g.ev("()=>__clockMs(msAt(clockNow().day,12))")
        await g.ev("()=>{__goto('home');__run(6);for(const p of PET_ACTORS)if(p.loc==='home'||!p.loc){}__run(4);const f=dnFloor();P.x=f.x+.4;P.z=f.z+.4;__run(3);}")
        pets=await g.ev("()=>dnPets().map(p=>p.d.name)"); note(len(pets)>=1,'pets at home can be picked',pets)
        await g.ev("()=>{TARGET=findTarget();useTarget();}"); await g.step(4)
        await g.ev("()=>{if(document.querySelector('[data-a=\"dnwho:\"]'))ACT.dnwho('');}"); await g.step(3)
        row=await g.ev("()=>[...document.querySelectorAll('.dnPetRow button')].map(b=>b.textContent)")
        note(len(row)==len(pets)+1 and 'Just me' in row[-1],'song screen: a button per pet and Just me',row)
        await g.ev("()=>ACT.dnpet(dnPets()[0].d.id)"); await g.shot('song-screen',both=True)
        await g.ev("()=>ACT.dnready()"); await g.step(4)
        st=await g.ev("()=>({on:DANCE.on,pet:!!DANCE.bot?.pet,vis:DANCE.bot?.av?.root.parent?1:null,pr:document.body.classList.contains('dnPractice'),nm:DANCE.partnerNm})")
        note(st['on'] and st['pet'] and st['vis']==None and st['pr'],'round with the pet: no Dance Buddy person, practice look',st)
        await g.ev("()=>{let n=0;while(DANCE.on&&DANCE.t<8&&n++<400)__run(1);}")
        pos=await g.ev("()=>{const p=DANCE.bot.pet,f=dnFloor();return {d:Math.hypot(p.g.position.x-f.x,p.g.position.z-f.z),osc:DANCE.osc,k:DANCE.bot.dn.k,hits:DANCE.bot.events.filter(e=>e.t<=DANCE.t).length,perf:DANCE.bot.events.every(e=>e.grade===0)}}")
        note(pos['d']<3.5 and pos['perf'] and pos['k']==pos['hits'],'the pet dances on the floor, every move perfect',pos)
        await g.shot('dancing-pet',both=True)
        await g.ev("()=>{let n=0;while(DANCE.on&&n++<3000)__run(1);}"); await g.step(6)
        r=await g.ev("()=>({h:DANCE.resultHtml.includes('Practice done'),cards:(DANCE.resultHtml.match(/class=\"dnRC /g)||[]).length,coins:S.coins})")
        note(r['h'] and r['cards']==1,'results: Practice done, only your own score',r)
        await g.shot('results-pet',both=True)
        await g.ev("()=>ACT.dnother()"); await g.step(3)
        await g.ev("()=>ACT.dnpet('')"); await g.ev("()=>ACT.dnready()"); await g.step(4)
        st=await g.ev("()=>({on:DANCE.on,pet:!!DANCE.bot?.pet,ev:DANCE.bot?.events.length,vis:DANCE.bot?.av?.root.parent?1:null})")
        note(st['on'] and not st['pet'] and st['ev']==0 and st['vis']==None,'Just me: alone, nobody dances with you',st)
        await g.ev("()=>{let n=0;while(DANCE.on&&DANCE.t<8&&n++<400)__run(1);}"); await g.shot('alone',both=False)
        await g.ev("()=>{let n=0;while(DANCE.on&&n++<3000)__run(1);}"); await g.step(6)
        r=await g.ev("()=>(DANCE.resultHtml.match(/class=\"dnRC /g)||[]).length"); note(r==1,'alone: one card',r)
        await g.ev("()=>ACT.dnbye()"); await g.step(3)
        note(await g.ev("()=>!document.body.classList.contains('dnPractice')&&!DANCE.bot"),'after Done: back to normal')
        note(not g.errors,'no page errors',g.errors[:3])
    print('RESULT',sum(res),'/',len(res))
asyncio.run(main())
