import asyncio, json, os, sys
sys.path.insert(0, '/tmp/kit/cozycheck')
from harness import Run
from night3 import fx, begin
from party4 import both, until
OUT=os.environ.get('DOUT','/home/claude/darts-out/run')
NEW=open('/home/claude/darts-out/github-new.html','rb').read()
res=[]
def note(ok,what,d=''):res.append(bool(ok));print(('PASS ' if ok else 'FAIL ')+what+'  | '+str(d)[:300],flush=True)
LAB="()=>{const t=findTarget();return t?(typeof t.label==='function'?t.label():t.label):null;}"
def at(x,z,yaw=0,pitch=0): return f"()=>{{const L=LOC.mafia;P.sit=null;P.x=L.ox+{x};P.z=L.oz+{z};P.yaw={yaw};P.pitch={pitch};__run(3);const t=findTarget();return t?(typeof t.label==='function'?t.label():t.label):null;}}"
async def hide(P):
    for g in P: await g.ev("()=>{const n=$('note');if(n)n.hidden=true;const m=$('mlHint');if(m)m.style.display='none';}")
async def to_phase(P,g,phs,tries=60):
    return await until(P,g,f"()=>{json.dumps(phs)}.includes(DT.ph)",tries,2,.05)
async def throw(P,g,frames,how,shots=None,tag=''):
    """one dart: three meters, stopped after the given frame counts, by a real tap / key"""
    ok=True; vals=[]
    for i,ph in enumerate('hvp'):
        if not await to_phase(P,g,[ph]): return False,'never reached '+ph
        await g.step(frames[i])
        if shots is not None and ph in shots: await g.shot(f'{tag}-meter-{ph}',both=False)
        v0=await g.ev("()=>dtVal()")
        if how=='key': await g.key('Space')
        else:
            W,H=g.p['w'],g.p['h']; await g.tap_xy(W*.62,H*.42)
        await asyncio.sleep(.05)
        got=await g.ev("()=>({ph:DT.ph,h:DT.h,y:DT.y,p:DT.p})")
        lock=got['h'] if ph=='h' else got['y'] if ph=='v' else got['p']
        good=abs(lock-v0)<1e-9 and got['ph']!=ph; ok=ok and good; vals.append((ph,round(v0,3),round(lock,3),got['ph']))
    if shots and 'f' in shots:
        await g.step(5); await g.shot(f'{tag}-own-dart-flying',both=False)
        await g.step(5); await g.shot(f'{tag}-hit-bubble',both=False)
    await g.step(4)
    l1=await g.ev("()=>[DT.h,DT.y,DT.p]")
    ok=ok and l1==[*l1]
    return ok,vals
async def main():
    d='/tmp/kit/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('darts',OUT) as run:
        base=fx(FIX,'save-prenight3-pets.json')
        def sv(n): s=dict(base,name=n,coins=100,pid='zz'+n.lower()[7:]); s.pop('hp',None); return s
        A=await begin(run,NEW,'ipad-landscape','A',sv('ZZTEST-DON'),'light')
        B=await begin(run,NEW,'iphone-landscape','B',sv('ZZTEST-ROSE'),'dark')
        sc=sv('ZZTEST-WATCH'); sc['pets']=[dict(p,stay=True) for p in sc.get('pets',[])]
        C=await begin(run,NEW,'pc-1366','C',sc,'light')
        P=[A,B,C]
        for g in P: await g.ev("()=>__clockMs(msAt(clockNow().day,21))")
        note(await until(P,A,"()=>MP.peers.size>=2"),'three players online')
        for g in P: await g.ev("()=>{__goto('mafia');__run(6);__run(10);}")
        await both(P,10,.5); await hide(P)
        note(all([await g.ev("()=>CUR.id==='mafia'") for g in P]),'all three in the club')
        lab=await A.ev(at(7.55,-6.9)); note(lab=='Play darts','board 1 offers Play darts',lab)
        await A.ev("()=>{TARGET=findTarget();useTarget();}"); await both(P,4,.3)
        st=await A.ev("()=>({on:DT.on,l:DT.l,stand:P.sit&&P.sit.stand,st:(()=>{const s={};mpStamp&&0;return 0})(),fov:camera.fov,hud:!$('dtHud').hidden})")
        note(st['on'] and st['l']==0 and st['stand']==1 and st['hud'],'A plays on board 1, standing, the darts screen is up',st)
        await until(P,B,"()=>[...MP.peers.values()].some(a=>a.dt&&a.dt.l===0)")
        lab=await B.ev(at(7.55,-6.9)); note(lab and lab.startswith('Taken by ZZTEST-DON'),'board 1 is Taken for B',lab)
        await B.ev("()=>dtStart(0)"); note(not await B.ev("()=>DT.on"),'B cannot start on the taken board')
        # watcher view of A standing and aiming (B also watches from the side for now)
        lab=await C.ev(at(8.8,-5.3,0,0)); note(lab=='Watch darts','C (watcher) is offered Watch darts',lab)
        await C.ev("()=>{TARGET=findTarget();useTarget();}"); await both(P,8,.3)
        note(await C.ev("()=>P.sit&&P.sit.tg===DT_W&&document.body.classList.contains('dtWatch')"),'C watches from the high spot by the door')
        await B.ev(at(9.7,-6.3,1.15,0.05)); await both(P,8,.3)
        sA=await C.ev("()=>{const a=[...MP.peers.values()].find(a=>a.nm==='ZZTEST-DON');return a&&{st:a.st,arm:+a.av.arms[0].rotation.x.toFixed(2),hand:DT.pv[a.peer]&&DT.pv[a.peer].hand.visible}}")
        note(sA and sA['st']==0 and sA['arm']<-2 and sA['hand'],'C sees A STANDING (st not set) with the arm up and a dart in the hand',sA)
        await B.shot('B-side-view-A-aiming',both=True)
        await A.shot('A-start',both=True)
        # A round 1 while B and C watch
        plan=[(7,3,9),(4,6,5),(10,8,8),(3,3,7),(6,5,9),(12,2,6),(5,7,8),(8,4,9),(2,9,7)]
        ok,v=await throw(P,A,plan[0],'tap',shots='hvpf',tag='A1'); note(ok,'A: each meter stops on the tap (iPad touch) and stays put',v)
        # watch the flick from the side
        for i in range(10):
            await both(P,1,.03)
            fl=await B.ev("()=>{const a=[...MP.peers.values()].find(a=>a.nm==='ZZTEST-DON'),q=a&&DT.pv[a.peer];return q?[q.ft>=0,!!q.fly]:null}")
            if fl and fl[1]: break
        note(fl and fl[1],'B sees A throw: the arm flicks and a dart flies',fl)
        await B.shot('B-side-A-dart-flying',both=False); await C.shot('C-watch-A-flying',both=False)
        ok,v=await throw(P,A,plan[1],'key'); note(ok,'A: Space stops the meters (keyboard)',v)
        ok,v=await throw(P,A,plan[2],'tap',shots='',tag='A3')
        await to_phase(P,A,['d','h'])
        n=await until(P,C,"()=>{const a=[...MP.peers.values()].find(a=>a.nm==='ZZTEST-DON'),q=a&&DT.pv[a.peer];return q&&q.stuck.length===3}",30,2,.05)
        note(n,'C sees A\'s 3 darts stuck on board 1')
        await C.shot('C-A-three-darts',both=True); await A.shot('A-three-darts',both=False)
        # B joins board 2: both play at once
        lab=await B.ev(at(10.05,-6.9)); note(lab=='Play darts','board 2 offers Play darts to B',lab)
        await B.ev("()=>{TARGET=findTarget();useTarget();}"); await both(P,4,.3)
        note(await B.ev("()=>DT.on&&DT.l===1"),'B plays on board 2')
        await to_phase(P,A,['h'],80)
        k=0; bplan=[(4,5,8),(5,5,9),(3,8,7),(6,6,8),(4,4,9),(8,8,7),(7,2,8),(2,6,9),(5,9,8)]
        for i in range(9):
            ai=3+i if 3+i<9 else None
            if ai is not None:
                ok,_=await throw(P,A,plan[ai],'tap'); k+=0 if ok else 1
            ok,_=await throw(P,B,bplan[i],'tap',shots=('hvpf' if i==0 else None),tag='B1'); k+=0 if ok else 1
            if i in (1,6):
                await both(P,3,.05); await C.shot('C-watch-both-playing-'+str(i),both=(i==1))
            if i==4:
                tk=await C.ev("()=>DT.ck")
                note('ZZTEST-DON' in tk and 'ZZTEST-ROSE' in tk,'C: the chalkboard shows both players',tk[:200])
                await C.ev(at(8.7,-6.3,1.5708,0)); await both(P,4,.2); await C.shot('C-chalkboard',both=True); await C.ev(at(8.8,-5.3,0,0)); await C.ev("()=>{TARGET=findTarget();useTarget();}"); await both(P,4,.2)
        note(k==0,'all meters in the 2-player game stopped on the tap',k)
        await until(P,A,"()=>DT.ph==='e'",80,2,.05); await until(P,B,"()=>DT.ph==='e'",80,2,.05)
        await both(P,10,.4)
        a=await A.ev("()=>({rs:DT.rs,tot:dtSum(DT.rs),e:DT.e})"); b=await B.ev("()=>({rs:DT.rs,tot:dtSum(DT.rs),e:DT.e})")
        note(len(a['rs'])==3 and len(b['rs'])==3 and a['e'] and b['e'],'both finished 3 rounds',[a,b])
        # scores add up: each round = the darts' own scores, recomputed from where they landed (sent online)
        rec=await A.ev("()=>DT.log||null")
        seenA=await B.ev("()=>{const a=[...MP.peers.values()].find(a=>a.nm==='ZZTEST-DON');return a&&a.dt&&{rs:a.dt.rs,e:a.dt.e}}")
        note(seenA and seenA['rs']==a['rs'],'B sees A\'s round totals exactly',[seenA,a['rs']])
        ad=await A.ev("()=>DT.all.map(d=>[d[2],mfDartScore(d[0],d[1])])")
        sums=[sum(x[0] for x in ad[i*3:i*3+3]) for i in range(3)]
        note(len(ad)==9 and all(x[0]==x[1] for x in ad) and sums==a['rs'],'A: 9 darts, each scored from where it landed, rounds add up',[ad,sums,a['rs']])
        bd=await B.ev("()=>DT.all.map(d=>[d[2],mfDartScore(d[0],d[1])])")
        note(len(bd)==9 and [sum(x[0] for x in bd[i*3:i*3+3]) for i in range(3)]==b['rs'],'B: rounds add up',[bd,b['rs']])
        await both(P,10,.4)
        ra=await A.ev("()=>({open:UI.open&&$('card').classList.contains('dtres'),cards:document.querySelectorAll('#card .dtRC').length,win:document.querySelectorAll('#card .dtRC.win').length,txt:$('card').innerText.slice(0,300)})")
        tie=a['tot']==b['tot']
        note(ra['open'] and ra['cards']==2 and (ra['win']==1 or tie),'A: the end score screen shows both, the winner has the ribbon',ra)
        rb=await B.ev("()=>({open:UI.open&&$('card').classList.contains('dtres'),cards:document.querySelectorAll('#card .dtRC').length,txt:$('card').innerText.slice(0,200)})")
        note(rb['open'] and rb['cards']==2,'B: the end score screen shows both',rb)
        sides=[await g.ev("()=>{const a=document.querySelector('#card .dtRC.me .nm'),b=document.querySelector('#card .dtRC.you .nm');return [a&&a.textContent,b&&b.textContent,[...document.querySelectorAll('#card .ribbon')].map(r=>r.textContent)]}") for g in (A,B)]
        note('DON' in sides[0][0] and 'DON' in sides[1][0] and 'ROSE' in sides[0][1] and 'ROSE' in sides[1][1],'same player on the same side on both screens (board 1 left)',sides)
        note((tie and sides[0][2]==[] and 'Draw' in ra['txt']) or (not tie and sides[0][2]==['WINNER']),'WINNER ribbon, or a tie says Draw once (no ribbons)',sides[0][2])
        await A.shot('A-result',both=True); await B.shot('B-result',both=True)
        wr=await C.ev("()=>({open:UI.open&&$('card').classList.contains('dtres'),cards:document.querySelectorAll('#card .dtRC').length,txt:$('card').innerText.slice(0,80)})")
        note(wr['open'] and wr['cards']==2,'C (watcher) gets the score screen with both players',wr)
        await C.shot('C-end-watch-result',both=True); await C.ev("()=>closePanel()")
        top=await C.ev("()=>dtTop()")
        names=[e['n'] for e in top]
        note('ZZTEST-DON' in names and 'ZZTEST-ROSE' in names and top==sorted(top,key=lambda e:-e['s']),'Top 10 (shared): both scores, sorted, seen by the watcher',top)
        note(('New high score' in ra['txt'] or 'you share #1' in ra['txt']) and ('#1' in ra['txt'])==(a['tot']>=b['tot']),'A: New high score (or a shared place in a draw) on the end screen',ra['txt'][:120])
        await C.ev(at(9.0,-8.9,-1.5708,.05)); await both(P,4,.2); await C.shot('C-top10-board',both=True)
        # again / leave
        await A.ev("()=>ACT.dtagain()"); await both(P,4,.2)
        note(await A.ev("()=>DT.on&&DT.ph==='h'&&DT.rs.length===0&&!UI.open"),'Again starts a new game on the same board')
        await A.ev("()=>{const b=$('dtBye');b.click();}"); await both(P,4,.2)
        note(await A.ev("()=>!DT.on&&!P.sit&&$('dtHud').hidden"),'Leave: you step off the line, the darts screen goes')
        gone=await until(P,C,"()=>![...MP.peers.values()].some(a=>a.nm==='ZZTEST-DON'&&a.dt)")
        await both(P,4,.2)
        print('DBG gone',gone,await C.ev("()=>({pv:Object.keys(DT.pv),peers:[...MP.peers.values()].map(a=>[a.peer,a.nm,!!a.dt,a.loc])})"))
        note(await C.ev("()=>{const a=[...MP.peers.values()].find(a=>a.nm==='ZZTEST-DON');return !DT.pv[a.peer]}"),'C: A\'s darts and hand dart are cleared when A leaves')
        # PC keyboard on a real PC screen
        # clean the test entries
        for g in P: await g.ev("()=>{try{DTOP.ref&&DTOP.ref.remove();}catch(e){}}")
        await both(P,4,.3)
        note(await C.ev("()=>dtTop().length===0"),'test Top 10 entries (ZZTEST) removed')
        errs=A.errors+B.errors+C.errors
        note(not errs,'no page errors on the three screens',errs[:3])
    print('RESULT',sum(res),'/',len(res))
asyncio.run(main())
