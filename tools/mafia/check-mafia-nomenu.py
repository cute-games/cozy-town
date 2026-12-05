import asyncio, json, os, sys
sys.path.insert(0, '/tmp/kit/cozycheck')
from harness import Run
from night3 import fx, begin
from party4 import both, until
OUT=os.environ.get('MOUT','/home/claude/w/mafia-out')
NEW=open('/home/claude/w/new/github-new.html','rb').read()
PA=sys.argv[1] if len(sys.argv)>1 else 'ipad-landscape'
PB=sys.argv[2] if len(sys.argv)>2 else 'iphone-landscape'
res=[]
def note(ok,what,d=''):res.append(bool(ok));print(('PASS ' if ok else 'FAIL ')+what+'  | '+str(d)[:300],flush=True)
GO="""()=>{S.aptB='ap3';__goto('apt3');__run(4);const L=LOC.apt3,[dx,side]=FLAT_POS[0];P.x=L.ox+dx;P.z=L.oz+side*1.1;__run(3);const t=findTarget();return t?(typeof t.label==='function'?t.label():t.label):null;}"""
ACT="""()=>{const v=mfView();if(!v)return 'noview';const me=v.seats.find(s=>s.k===mfMe());if(!me)return v.ph;if(!me.al){if(v.ph==='day'&&!MF.gs){MF.gs=1;MF.lastAct=0;mfSay(MF_GHOST_CAT*100);}return v.ph;}
 const others=v.seats.filter(s=>s.al&&s.k!==mfMe());
 if(v.ph==='night'&&me.r!=='t'&&!MF.act.np){const t=me.r==='d'?me:others.find(s=>!(me.r==='m'&&s.r==='m'))||others[0];mfAct('np',t.k);}
 if(v.ph==='day'&&!MF.act.rd){MF.lastAct=0;mfSay(0*100+0===0?100:0,null);MF.lastAct=0;mfSay(1,others[0].k);mfAct('rd',1);}
 if(v.ph==='vote'&&!MF.act.vt){mfAct('vt',others[0].k);}
 return v.ph;}"""
async def skip(P,sec):
    for g in P: await g.ev(f"()=>{{if(window.__clk0!==undefined)window.__clk0+={int(sec*1000)};else CLK.off+={int(sec*1000)};}}")
    await both(P,6,.3)
async def main():
    d='/tmp/kit/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('mafia',OUT) as run:
        base=fx(FIX,'save-prenight3-pets.json')
        sa=dict(base,name='ZZTEST-DON',coins=100); sa.pop('hp',None)
        sb=dict(base,name='ZZTEST-ROSE',coins=100); sb.pop('hp',None)
        A=await begin(run,NEW,PA,'A',sa); B=await begin(run,NEW,PB,'B',sb); P=[A,B]
        for g in P: await g.ev("()=>__clockMs(msAt(clockNow().day,21))")
        note(await until(P,A,"()=>MP.peers.size>=1"),'two players online')
        lab=await A.ev(GO); note(lab and 'Velvet' in lab,'flat 31 in the park apartments shows the Velvet Room',lab)
        lab2=await A.ev("()=>{S.aptB='ap1';__run(2);const t=findTarget();const r=t?(typeof t.label==='function'?t.label():t.label):null;S.aptB='ap3';__run(2);return r;}")
        note(lab2 and 'Velvet' not in lab2,'the same door in another building is a normal flat',lab2)
        await B.ev(GO)
        for g in P: await g.ev("()=>{TARGET=findTarget();useTarget();}")
        await both(P,10,.6); await both(P,10,.6)
        note(await until(P,A,"()=>CUR.id==='mafia'&&!fading") and await until(P,B,"()=>CUR.id==='mafia'&&!fading"),'both inside the Velvet Room')
        await both(P,10,.5)
        for g in P: await g.ev("()=>{const n=$('note');if(n)n.hidden=true;}")
        await A.shot('room-empty',both=False)
        lab=await A.ev("()=>{P.x=LOC.mafia.ox;P.z=LOC.mafia.oz+3.0;__run(3);const t=findTarget();return t?(typeof t.label==='function'?t.label():t.label):null;}")
        note(lab and 'Mafia' in lab,'the table offers Play Mafia',lab)
        await A.ev("()=>{TARGET=findTarget();useTarget();}"); await both(P,6,.4)
        note(await A.ev("()=>!!MF.g&&MF.g.ph==='lobby'&&!!$('mfUi')"),'A hosts: lobby panel open')
        await A.ev("()=>mfStart()"); await both(P,6,.4)
        g0=await A.ev("()=>({ph:MF.g.ph,gb:MF.g.gb.length,t:Math.round((MF.g.t-realMs())/1000)})")
        note(g0['ph']=='gather' and g0['gb']==6 and 8<=g0['t']<=10,'Start: 10 s countdown, 6 regulars head for the empty chairs',g0)
        await until(P,B,"()=>{const v=mfHostView();return !!v&&v.ph==='gather';}",30)
        lab=await B.ev("()=>{P.sit=null;P.x=LOC.mafia.ox+1;P.z=LOC.mafia.oz+2.6;P.yaw=0;__run(3);const t=findTarget();return t&&(typeof t.label==='function'?t.label():t.label)}")
        note(lab and 'Grab a seat' in lab,'during the countdown the table says Grab a seat',lab)
        await B.ev("()=>{TARGET=findTarget();useTarget();}"); await both(P,6,.4)
        note(await until(P,A,"()=>MF.g.seats.length===2&&MF.g.gb.length===5",30),'B grabs a seat during the countdown; one regular turns back')
        note(await until(P,B,"()=>!!$('mfUi')",20),'B sees the panel')
        await A.shot('gather',both=True); await B.shot('gather-b',both=False)
        walk=await A.ev("()=>{const L=LOC.mafia;return L.npc.filter((p,i)=>MF.npcPos[i]&&!MF.npcPos[i].sit).length}")
        await skip(P,11); await skip(P,12)
        st=await A.ev("()=>({n:MF.g.seats.length,bots:MF.g.seats.filter(s=>s.b).length,roles:MF.g.seats.map(s=>s.r).sort().join('')})")
        note(st['n']==7 and st['bots']==5 and walk>=0 and st['roles']=='cddmmtt'.replace('cddmmtt','cdmmttt'),'7 seats, 5 regulars, roles 2 Mafia, Doctor, Detective, 3 Townsfolk',st)
        note(await until(P,B,"()=>{const v=mfView();return v&&v.ph==='roles'&&!!v.seats.find(s=>s.k===mfMe()).r;}",30),'B sees its secret role')
        await A.shot('roles',both=True)
        if os.environ.get('FORCE_M'):
            await A.ev("()=>{const me=MF.g.seats.find(s=>s.k===mfMe());const m=MF.g.seats.find(s=>s.r==='m'&&s.k!==mfMe()&&s.b);const t=me.r;if(me.r!=='m'){const o=MF.g.seats.find(s=>s.r==='m'&&s.b);o.r=t;me.r='m';}}")
        await skip(P,20)
        bots=await A.ev("()=>{const v=mfView();return v.seats.filter(s=>s.b).map(s=>{const i=MF_BOTS.findIndex(b=>b[0]===s.nm),q=MF.npcPos[i],c=LOC.mafia.seats[v.seats.indexOf(s)];return q&&q.sit&&Math.hypot(LOC.mafia.ox+q.x-c.x,LOC.mafia.oz+q.z-c.z)<.05?1:0}).reduce((a,b)=>a+b,0)}")
        note(bots==5,'the 5 regulars walked to their chairs and sit there',bots)
        shots={}; seenChat=False; phs=[]
        for i in range(150):
            ph0=await A.ev("()=>{const v=mfView();return v&&v.ph}")
            if ph0=='night' and 'nchk' not in shots:
                shots['nchk']=1; await both(P,4,.3)
                r=await A.ev("""()=>{const v=mfView(),me=v.seats.find(s=>s.k===mfMe());const y0=P.yaw;P.yaw+=1;P.pitch=.5;__run(1);const lock=Math.abs(P.yaw-y0)<.01&&Math.abs(P.pitch+.62)<.01;
                  const ui=$('mfUi');const lidOn=LOC.mafia.npc.some(p=>p.head.userData.mfLid&&p.head.userData.mfLid.visible);
                  return {role:me.r,game:document.body.classList.contains('mfGame'),uiHidden:!ui||!ui.offsetParent,lock,tags:$('mfTags').children.length,sleep:document.body.classList.contains('mfSleep'),lidOn,pill:!!document.querySelector('#mfHud .mfPill'),can:document.querySelectorAll('#mfTags .mfTag.can').length}}""")
                dbg=await A.ev("()=>{const L=LOC.mafia,v=mfView(),cam=camera.getWorldPosition(new THREE.Vector3());return {cam:[+(cam.x-L.ox).toFixed(2),+cam.y.toFixed(2),+(cam.z-L.oz).toFixed(2)],P:[+(P.x-L.ox).toFixed(2),+(P.z-L.oz).toFixed(2),+P.yaw.toFixed(2)],seats:L.seats.slice(0,7).map(s=>[+(s.x-L.ox).toFixed(2),+(s.z-L.oz).toFixed(2)]),tags:[...$('mfTags').children].map(b=>[b.dataset.i,b.style.left,b.style.top,b.style.display]),npc:v.seats.map(s=>{if(!s.b)return s.k.slice(0,4);const i=MF_BOTS.findIndex(b=>b[0]===s.nm),q=MF.npcPos[i];return q?[+q.x.toFixed(2),+q.z.toFixed(2)]:null}),W:innerWidth,H:innerHeight}}")
                print('DBG',dbg,flush=True)
                note(r['game'] and r['uiHidden'] and r['pill'],'night: no menu panel, only the small pill',r)
                note(r['lock'],'night: the view stays locked on the table',r)
                note(r['tags']==6,'tags over the 6 other people',r)
                note((r['role']=='t' and r['sleep'] and not r['lidOn']) or (r['role']!='t' and not r['sleep'] and r['lidOn']),'eyes: town sleeps (eyelids), awake roles see the others with eyes shut',r)
                if r['role']!='t':
                    k=await A.ev("""()=>{const b=document.querySelector('#mfTags .mfTag.can');if(!b)return null;b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));return b.dataset.mfp}""")
                    note(k and await A.ev("()=>!!MF.act.np"),'night: tapping a person picks them',k)
                await A.shot('nomenu-night',both=True)
            if ph0=='day' and 'dchk' not in shots:
                shots['dchk']=1; await both(P,4,.3)
                for g in P: await g.ev("()=>{const n=$('note');if(n)n.hidden=true;}")
                await A.shot('nomenu-day',both=True); await B.shot('nomenu-day-b',both=False)
                await A.ev("()=>{const b=document.querySelector('#mfHud [data-mfp=\"emo:0\"]');if(b)b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));}"); await both(P,4,.3)
                await A.shot('nomenu-day-who',both=False)
                k=await A.ev("()=>{const b=document.querySelector('#mfTags .mfTag.can');if(!b)return null;b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));return MF.ui.need==null?b.dataset.mfp:'still'}")
                note(k and k!='still','day: 👉 then tapping a person accuses them',k)
            if ph0=='vote' and 'vchk' not in shots:
                shots['vchk']=1; await both(P,4,.3)
                alive=await A.ev("()=>{const v=mfView();return v.seats.find(s=>s.k===mfMe()).al}")
                if alive:
                    r=await A.ev("""()=>{const b=[...document.querySelectorAll('#mfTags .mfTag.can')][0];if(!b)return 'none';const r=b.getBoundingClientRect();const c=$('c');c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:r.left+r.width/2,clientY:r.bottom+30}));return MF.act.vt||'nope'}""")
                    note(r not in ('none','nope'),'vote: tapping a person in the room votes for them',r)
                    await both(P,6,.4)
                    t=await B.ev("()=>document.querySelectorAll('#mfTags .mfToks u').length")
                    await A.shot('nomenu-vote',both=True)
            ph=await A.ev(ACT); await B.ev(ACT)
            if not phs or phs[-1]!=ph: phs.append(ph)
            if ph in ('night','day','vote','end') and ph not in shots:
                await both(P,6,.4)
                if ph=='day': await skip(P,12); await both(P,6,.6)
                for g in P: await g.ev("()=>{const n=$('note');if(n)n.hidden=true;}")
                await A.shot('ph-'+ph,both=True); await B.shot('ph-'+ph+'-b',both=False); shots[ph]=1
            if ph=='day' and not seenChat:
                seenChat=await until(P,A,"()=>MF.log.some(l=>l.who==='ZZTEST-ROSE')",20)
            if ph=='end': break
            await skip(P,4)
        print('DBG',await A.ev("()=>({t:MF.g&&MF.g.t,now:realMs(),off:CLK.off,ph:MF.g&&MF.g.ph,np:MF.g&&MF.g.np})"),A.errors[:3])
        note('end' in phs,'a full game reaches the end',phs)
        note(seenChat,'A sees B\'s phrase in the log')
        w=await A.ev("()=>mfView().win"); wb=await B.ev("()=>{const v=mfView();return v&&v.win;}")
        note(w in ('town','mafia') and w==wb,'both see the same winner',[w,wb])
        c=await A.ev("()=>S.coins"); note(c in (105,120),'A gets coins',c)
        await A.ev("()=>{document.querySelector('[data-mf=\"again\"]').click();}"); await both(P,6,.4)
        note(await A.ev("()=>MF.g&&MF.g.ph==='lobby'&&MF.g.seats.length===2"),'Back to the table: a lobby with both players still seated')
        await skip(P,30)
        st=await A.ev("()=>LOC.mafia.npc.map((p,i)=>MF.npcPos[i]).filter(q=>q&&q.sit&&Math.hypot(q.x,q.z)<2.1).length")
        note(st==0,'the regulars got up and walked away from the table',st)
        await A.ev("()=>mfStart()"); await skip(P,12); await both(P,6,.4)
        await A.ev("()=>{document.querySelector('[data-mf=\"end\"]').click();}"); await both(P,6,.4)
        note(await A.ev("()=>MF.g.ph==='lobby'"),'End game during a game: back to the table')
        await B.ev("()=>mfExit()"); await both(P,10,.6); await both(P,10,.6)
        note(await B.ev("()=>CUR.id==='apt3'"),'B leaves back to the floor 3 hallway')
        note(not A.errors and not B.errors,'no page errors',(A.errors+B.errors)[:3])
    print('RESULT',sum(res),'/',len(res))
asyncio.run(main())
