# 👶 The babysitter job, played like a player with real taps, holds and keys (8 Dec 2026). Every line starts as FAIL.
# KIT=<kit>/cozycheck BNEW=<joined game html> [BOUT=<out dir>] python3 tools/baby/check-babysitter.py
# Runs on iPad (touch) and PC (mouse + keyboard). Test player ZZTEST-BABY on test copies only (the kit's harness: nothing reaches the real game).
import asyncio, json, os, sys
KIT=os.environ['KIT']; sys.path.insert(0,KIT)
from harness import Run
from night3 import fx, begin
NEW=open(os.environ['BNEW'],'rb').read(); OUT=os.environ.get('BOUT','/tmp/baby-check')
LINES=[]
def line(cid,name,ok,detail): LINES.append([cid,name,bool(ok),detail]); print(('PASS' if ok else 'FAIL'),cid,name,'|',detail,flush=True)
async def E(g,js,arg=None):
    try: return await g.ev(js,arg)
    except Exception as e: return 'ERR '+str(e).split('\n')[0][:200]
async def hold(g,sel,frames):
    """press and hold a button with a finger (touch) or the mouse (PC), the game running meanwhile"""
    c=await g.center(sel)
    if not c or not c['hit']: return False
    if g.p['touch']:
        cdp=await g.page.context.new_cdp_session(g.page)
        await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':c['x'],'y':c['y'],'id':7}]})
        for _ in range(frames//5): await g.step(5); await asyncio.sleep(.02)
        await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    else:
        await g.page.mouse.move(c['x'],c['y']); await g.page.mouse.down()
        for _ in range(frames//5): await g.step(5); await asyncio.sleep(.02)
        await g.page.mouse.up()
    await g.step(2); return True
async def tapsel(g,sel):
    r=await g.tap(sel); await g.step(3); return r
async def waitfor(g,js,n=80,every=10):
    for _ in range(n):
        v=await E(g,js)
        if v and not (isinstance(v,str) and v.startswith('ERR')): return v
        await g.step(every)
    return None
async def act(g):
    """use what is in front of you: the action button (touch) or E (PC)"""
    if g.p['touch']: return await tapsel(g,'#act')
    await g.page.keyboard.press('KeyE'); await g.step(3); return 'ok'
async def play(run,prof):
    d=KIT+'/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    s=json.loads(json.dumps(fx(FIX,'save-prenight3-pets.json'))); s.update(name='ZZTEST-BABY',coins=500); s['pets']=[]
    g=await begin(run,NEW,prof,'A-'+prof,s,'light'); P=prof.split('-')[0]; pc=not g.p['touch']
    run.log.action(f'{prof}: test player ZZTEST-BABY takes the babysitter job on a test copy')
    await E(g,"()=>{__goto('city');__setClock(null,10);}")
    # the job is offered like the others
    await E(g,"()=>{JOBCTX='msg';openPhone('msg','ro');ACT.rjob();}"); await g.step(3)
    r=await tapsel(g,'#card [data-a="job:baby"]'); await g.step(4)
    j=await E(g,"()=>S.job"); line(P+'1','Rosie offers the Babysitter job and it can be picked',r=='ok' and j=='baby',f'tap {r}, job {j}')
    await E(g,"()=>closePanel()")
    m=await waitfor(g,"()=>bb().o&&msgs().bb.length",60,10); line(P+'2','the Bloom family texts in the morning (chat, job box, map dot)',bool(m) and bool(await E(g,"()=>!!jobTarget()&&/Bloom house/.test($('jobTxt').textContent)")),f'messages {m}, job box: {await E(g,"()=>$(`jobTxt`).textContent")}')
    await E(g,"()=>openPhone('job')"); await g.step(3)
    pj=await E(g,"()=>{const b=document.querySelector('#card .uijob');return b?b.textContent.replace(/\\s+/g,' ').trim():''}")
    line(P+'3','the phone Job app shows the babysitting day',('Babysitter' in pj) and ('Bloom house' in pj),pj[:120]); await E(g,"()=>closePanel()")
    # the door
    await E(g,"()=>{P.x=64;P.z=-56.6;P.yaw=0;P.pitch=0;}"); await g.step(3)
    lb=await E(g,"()=>TARGET&&(typeof TARGET.label==='function'?TARGET.label():TARGET.label)")
    await act(g); await g.wait(900); await g.step(4)
    inn=await E(g,"()=>[CUR.id,BBX.st,!!document.querySelector('#card [data-a^=bbmeet]')]")
    line(P+'4','the door says "Go in and babysit"; inside, Mum and Dad meet you',lb=='Go in and babysit' and inn==['bloom','meet',True],f'label {lb}, {inn}')
    r1=await tapsel(g,'#card [data-a="bbmeet:1"]'); chips=await E(g,"()=>document.querySelectorAll('#card .bbtk').length")
    r2=await tapsel(g,'#card [data-a="bbmeet:2"]'); r3=await tapsel(g,'#card [data-a="bbgo"]'); await g.wait(900); await g.step(4)
    st=await E(g,"()=>[BBX.st,BBX.mum.root.visible]")
    line(P+'5','Dad shows the 4 tasks; Mum and Dad leave for work',chips==4 and st==['free',False],f'taps {r1},{r2},{r3}; task chips {chips}; after: {st}')
    hap0=await E(g,"()=>BBX.hap")
    spots={'play':'(L)=>[L.ox-.9,L.oz-.5,0]','milk':'(L)=>[L.ox+3.6,L.oz-1.75,-Math.PI/2]','diaper':'(L)=>[L.ox-4.2,L.oz+.4,Math.PI/2]','sleep':'(L)=>[L.ox-4.3,L.oz-2.4,0]'}
    for i,k in enumerate(['play','milk','diaper','sleep']):
        need=await waitfor(g,f"()=>BBX.st==='free'&&BB_TASKS[BBX.need]&&BB_TASKS[BBX.need][0]==='{k}'&&BBX.bub.visible",60,10)
        await E(g,"()=>{const L=LOC.bloom,q=(%s)(L);P.x=q[0];P.z=q[1];P.yaw=q[2];P.pitch=-.3;}"%spots[k]); await g.step(3)
        lab=await E(g,"()=>TARGET&&(typeof TARGET.label==='function'?TARGET.label():TARGET.label)")
        await act(g); await g.wait(800); await g.step(4)
        on=await E(g,"()=>!!(CUT&&CUT.bb&&CUT.k)&&!$('bbbar').hidden")
        ok=False; det=''
        if k=='play':
            h1=await hold(g,'#bbbar [data-h]',20); m1=await E(g,"()=>CUT&&CUT.m"); r=await tapsel(g,'#bbbar [data-a="bbrattle"]')
            for _ in range(3): await hold(g,'#bbbar [data-h]',15)
            ok=await waitfor(g,"()=>BBX.res[0]",10,5); det=f'peekaboo hold {h1}, fun after one {m1}, rattle {r}'
        elif k=='milk':
            r1=await tapsel(g,'#bbbar [data-a="bbwarm"]')
            tm=await waitfor(g,"()=>CUT&&CUT.m>=.6&&CUT.m",150,1)
            r2=await tapsel(g,'#bbbar [data-a="bbwarm"]'); ph=await E(g,"()=>CUT&&CUT.ph")
            await hold(g,'#bbbar [data-h]',120)
            ok=await waitfor(g,"()=>BBX.res[1]",10,5); det=f'warm {r1}, gauge {tm}, take out {r2}, feeding phase {ph}'
        elif k=='diaper':
            rs=[await tapsel(g,'#bbbar [data-a="bbopen"]')]
            ew=await E(g,"()=>!!BBX.B.stink")
            for _ in range(3): rs.append(await tapsel(g,'#bbbar [data-a="bbwipe"]'))
            rs.append(await tapsel(g,'#bbbar [data-a="bbpowder"]')); rs.append(await tapsel(g,'#bbbar [data-a="bbnew"]'))
            ok=await waitfor(g,"()=>BBX.res[2]",10,5); det=f'taps {rs}, stink puffs after Open {ew}'
        else:
            r=await tapsel(g,'#bbbar [data-a="bbspin"]')
            if pc:
                await g.page.keyboard.down('Space')
                for _ in range(30): await g.step(5)
                await g.page.keyboard.up('Space'); how='Space held'
            else:
                await hold(g,'#bbbar [data-h]',160); how='finger held'
            ok=await waitfor(g,"()=>BBX.res[3]",10,5); det=f'mobile {r}, rock: {how}'
        line(P+str(6+i),f'{k}: its spot answers only when Pip asks, the task plays with real {"clicks/keys" if pc else "taps/holds"}',bool(need) and lab and on and ok=='well',f'need {bool(need)}, label "{lab}", bar {on}, result {ok}; {det}')
        await g.step(40)
    hap=await E(g,"()=>BBX.hap")
    line(P+'10','happiness goes up for tasks done well',isinstance(hap,(int,float)) and hap>hap0 and hap>=90,f'{hap0} -> {hap}')
    pay=await waitfor(g,"()=>UI.open&&!!document.querySelector('#card [data-a=bbpaid]')",80,10); c0=await E(g,"()=>S.coins")
    line(P+'11','Mum and Dad come home and pay by stars',bool(pay) and await E(g,"()=>bb().done===1&&!bb().o&&BBX.stars===5"),f'card {pay}, coins now {c0} (500 + 320 + level coins), stars {await E(g,"()=>BBX.stars")}')
    before=await E(g,"()=>[BBX.disco,!!dnFloor()]")
    await tapsel(g,'#card [data-a="bbpaid"]'); await g.wait(700); await g.step(6)
    after=await E(g,"()=>[BBX.disco,!!dnFloor(),BBX.B.spot]")
    line(P+'12','very happy: "Da-da-dance!" and only then the disco floor works',before==[0,False] and after==[1,True,'floor'],f'before pay {before}, after {after}')
    await E(g,"()=>{const L=LOC.bloom;P.x=L.ox+2.2;P.z=L.oz+.6;P.yaw=Math.atan2(P.x-(L.ox+3.4),P.z-(L.oz+2.1));P.pitch=-.2;}"); await g.step(3)
    lb=await E(g,"()=>TARGET&&(typeof TARGET.label==='function'?TARGET.label():TARGET.label)")
    await act(g); await g.step(3); r=await tapsel(g,'#card [data-a="dnready"]'); await g.wait(4600); await g.step(20)
    dn=await E(g,"()=>[DANCE.on,!!(DANCE.bot&&DANCE.bot.pet&&DANCE.bot.pet.baby),BBX.B.root.visible]")
    line(P+'13','the disco floor starts the dance-off round with Pip beside you',lb==('Dance with Pip') and dn==[True,True,True],f'label {lb}, ready {r}, dance {dn}')
    await E(g,"()=>{if(DANCE.on)dnEnd();}"); await g.step(4); await E(g,"()=>{if(DANCE.res)dnLeave();}"); await g.step(2)
    await g.wait(6200); await g.step(3)
    t=await E(g,"()=>msgs().bb.map(b=>b.x).join(' | ')")
    line(P+'14','a thank-you text arrives on the phone',('Thank you' in t),t[-140:])
    await E(g,"()=>{const L=LOC.bloom;P.x=L.ox;P.z=L.oz+3.6;P.yaw=0;P.pitch=0;}"); await g.step(3); await act(g); await g.wait(900); await g.step(3)
    out=await E(g,"()=>[CUR.id,bb().done]")
    line(P+'15','leaving: back in town by the door; no new babysitting today',out==['city',1],str(out))
    errs=[e for e in g.errors if 'Failed to load resource' not in e]
    line(P+'16','no errors in the game',not errs,str(errs[:3]))
    run.log.undone(f'{prof}: test copy closed, ZZTEST-BABY was never saved anywhere real'); await run.close(g)
async def main():
    async with Run('baby',OUT) as run:
        for prof in ['ipad-landscape','pc-1366']: await play(run,prof)
    print('\n'+'\n'.join(f"{'PASS' if ok else 'FAIL'} {c} {n}" for c,n,ok,_ in LINES)); print(f'{sum(1 for l in LINES if l[2])}/{len(LINES)} PASS')
asyncio.run(main())
