"""Dance songs check (3 Dec 2026): Dance! -> who card -> song screen -> two players vote -> spinner -> round -> results; practice; an old player.
Uses the kit's harness (fake network, test copies only). Run: cd /tmp/kit/cozycheck && COZY_REPO=/home/claude/cozy-town python3 /home/claude/w/dsong.py"""
import asyncio, json, os, sys
sys.path.insert(0, '/tmp/kit/cozycheck')
from harness import Run
from night3 import fx, begin
from party4 import both, until

OUT = '/home/claude/w/dsong-out'
NEW = open('/home/claude/w/new/github-new.html', 'rb').read()
LIVE = open('/home/claude/w/live/github-live.html', 'rb').read()
res = []
def note(ok, what, detail=''):
    res.append((ok, what, detail)); print(('PASS ' if ok else 'FAIL ') + what + ('  | ' + str(detail)[:400] if detail else ''), flush=True)

def load_fix():
    d = '/tmp/kit/cozycheck/fixtures'; return [(n, json.load(open(os.path.join(d, n)))) for n in os.listdir(d) if n.endswith('.json')]

async def run_round_to_end(P, g, hit=True, cap=4000):
    """press every arrow on time (holds held to their end) until the round ends"""
    js = """(hit)=>{let n=0;while(DANCE.on&&n<400){const q=DANCE.pat.filter(a=>!a.j);if(!q.length){__run(4);n++;continue;}const a=q[0];
      while(DANCE.on&&DANCE.t<a.t-.02&&n<400){__run(1);n++;}if(!DANCE.on)break;if(hit){dnPress(a.d);if(a.len){while(DANCE.on&&DANCE.t<a.t+a.len+.02){__run(1);}dnRelease(a.d);}}else{__run(1);}break;}
      return {on:DANCE.on,t:+DANCE.t.toFixed(2),left:DANCE.pat.filter(a=>!a.j).length};}"""
    for _ in range(cap):
        st = await g.ev(js, hit)
        for o in P:
            if o is not g: await o.step(2)
        if not st['on']: return st
    return st

async def main():
    os.makedirs(OUT, exist_ok=True)
    FIX = load_fix()
    async with Run('dsong', OUT) as run:
        base = fx(FIX, 'save-prenight3-pets.json')
        A_save = dict(base, name='ZZTEST-HOSTA', coins=900, px=-17, pz=-4.6); A_save.pop('hp', None); A_save.pop('rsvp', None)
        A_save['home'] = dict(base.get('home') or {}); items = [dict(it) for it in (A_save['home'].get('items') or []) if it.get('t') not in ('discofloor', 'discoball')]
        items += [{'u': 'zzdf', 't': 'discofloor', 'c': '', 'x': 0, 'z': 0, 'r': 0, 'f': 0}, {'u': 'zzdb', 't': 'discoball', 'c': '', 'x': 0, 'z': -3.2, 'r': 0, 'f': 0, 'on': 1}]
        A_save['home']['items'] = items
        B_save = dict(base, name='ZZTEST-GUESTB', coins=100, px=-15.5, pz=-4.6); B_save.pop('hp', None); B_save.pop('rsvp', None)
        C_save = dict(base, name='ZZTEST-OLDC', px=-14, pz=-4.6); C_save.pop('hp', None); C_save.pop('rsvp', None)
        A = await begin(run, NEW, 'ipad-landscape', 'A', A_save); B = await begin(run, NEW, 'pc-1366', 'B', B_save)
        C = await begin(run, LIVE, 'iphone-landscape', 'Cold', C_save)
        P3 = (A, B, C)
        noon = await A.ev("()=>msAt(clockNow().day,12)")
        for g in P3: await g.ev("(ms)=>__clockMs(ms)", noon); await g.ev("()=>__goto('city')")
        note(await until(P3, A, "()=>MP.peers.size>=2"), 'three players online')
        # A hosts a party so the door opens by itself (as in kit line N39)
        await A.ev("()=>{const mb=CUR.inter.find(q=>/Mailbox/.test(typeof q.label==='function'?q.label():q.label));P.x=mb.x;P.z=mb.z+1.3;P.yaw=0;__run(3);TARGET=findTarget();useTarget();}")
        await A.step(2); await A.tap('#card [data-a="hpplan"]'); await A.step(2); await A.tap('#card [data-a^="hpset:"]'); await A.step(3)
        hp = await A.ev("()=>S.hp?{id:S.hp.id,at:S.hp.at}:null")
        for g in (B, C):
            await until(P3, g, "()=>(!!$('hpCard')&&!$('hpCard').hidden)"); await asyncio.sleep(.5); await g.step(2); await g.tap('#hpYes'); await both(P3, 6, .3)
        for g in P3: await g.ev("(ms)=>__clockMs(ms)", hp['at'] + 1500)
        await A.ev("()=>__goto('home')"); await both(P3, 6, .3)
        ap = await B.ev("()=>{const a=[...MP.peers.values()].find(q=>q.nm==='ZZTEST-HOSTA');return a?a.peer:null;}")
        for g in (B, C):
            await g.ev("(p)=>goKnock(p)", ap); await asyncio.sleep(.6); await both(P3, 6, .3); await asyncio.sleep(.5); await both(P3, 6, .3)
            note(await until(P3, g, "()=>CUR.id==='visit'&&VIS.st==='in'&&!fading", 40), f'{g.name} inside the party house')
        await until(P3, A, "()=>dnHere().length>=2", 20)
        # 1. Dance! -> who card
        lab = await A.ev("()=>{const f=dnFloor();P.x=f.x+.4;P.z=f.z+.4;__run(3);const t=findTarget();return t?(typeof t.label==='function'?t.label():t.label):null;}")
        await A.ev("()=>{TARGET=findTarget();useTarget();}"); await A.step(3)
        who = await A.ev("()=>[...document.querySelectorAll('#card [data-a^=\"dnwho:\"]')].map(b=>[b.textContent.trim(),b.dataset.a])")
        note(lab == 'Dance!' and len(who) == 3 and 'Practice' in who[0][0], 'Dance! opens the who card (practice + 2 friends)', who)
        await A.shot('who-card', both=True)
        bpeer = await A.ev("()=>[...MP.peers.values()].find(q=>q.nm==='ZZTEST-GUESTB').peer"); cpeer = await A.ev("()=>[...MP.peers.values()].find(q=>q.nm==='ZZTEST-OLDC').peer")
        # 2. A -> B: song screen, Piecemeal Hard, Ready
        r = await A.tap(f'#card [data-a="dnwho:{bpeer}"]'); await A.step(3)
        ss = await A.ev("()=>({songs:[...document.querySelectorAll('#card .dnSongPick b')].map(b=>b.textContent),note:document.querySelector('#card .dnSongNote')?.textContent,lvl:!!document.querySelector('#card [data-a=\"dnlvl:hard\"]'),ready:!!document.querySelector('#card [data-a=dnready]')})")
        note(r == 'ok' and ss['songs'] == ['Alley Cat', 'Piecemeal'] and ss['ready'] and ss['lvl'], 'song screen for a friend', ss)
        await A.tap('#card [data-a="dnsong:p"]'); await A.step(2); await A.tap('#card [data-a="dnlvl:hard"]'); await A.step(2)
        await A.shot('song-screen-host', both=True)
        hear = await A.tap('#card [data-a="dnhear:p"]'); await A.step(2)
        playing = await A.ev("()=>!!DN_PICK.hear&&DN_PICK.hear.k==='p'"); await A.tap('#card [data-a="dnhear:p"]'); await A.step(2)
        note(hear == 'ok' and playing and await A.ev("()=>!DN_PICK.hear"), 'hear a bit: play and stop')
        await A.tap('#card [data-a="dnready"]'); await both(P3, 4, .3)
        # 3. B: the card, yes, song screen, Alley Cat Easy, Ready
        card = await until(P3, B, "()=>(!!$('dnCard')&&!$('dnCard').hidden)", 30)
        ct = await B.ev("()=>$('dnCard')?.textContent||''")
        note(card and 'spinner' in ct and 'ZZTEST-HOSTA' in ct, 'B gets the dance card (vote)', ct[:120])
        await B.shot('card-guest', both=False)
        await B.tap('#dnYes'); await both(P3, 4, .3)
        gs = await B.ev("()=>({mode:DN_PICK.mode,open:$('card').classList.contains('dnSongCard'),st:DANCE.mine&&DANCE.mine.st})")
        note(gs['open'] and gs['mode'] == 'guest' and gs['st'] == 'pk', 'B: song screen after yes', gs)
        await B.tap('#card [data-a="dnsong:c"]'); await B.step(2); await B.tap('#card [data-a="dnlvl:easy"]'); await B.step(2)
        await B.shot('song-screen-guest', both=True)
        await B.tap('#card [data-a="dnready"]'); await both(P3, 4, .3)
        on = await until(P3, A, "()=>DANCE.on&&!!DANCE.spin", 30) and await until(P3, B, "()=>DANCE.on&&!!DANCE.spin", 30)
        sa = await A.ev("()=>({r:DANCE.r,spin:DANCE.spin&&{pk:DANCE.spin.pk,ws:DANCE.spin.ws,wl:DANCE.spin.wl},s:DANCE.s,t:+DANCE.t.toFixed(2),n:DANCE.pat.length})")
        sb = await B.ev("()=>({r:DANCE.r,spin:DANCE.spin&&{pk:DANCE.spin.pk,ws:DANCE.spin.ws,wl:DANCE.spin.wl},s:DANCE.s,t:+DANCE.t.toFixed(2),n:DANCE.pat.length})")
        win_song = 'p' if sa['spin'] and sa['spin']['ws'] == 0 else 'c'; win_lvl = 'h' if sa['spin'] and sa['spin']['wl'] == 0 else 'e'
        exp = f"beat7{win_song}"
        note(on and sa['r'] == sb['r'] and sa['s'] == sb['s'] and sa['spin'] == sb['spin'] and sa['spin']['pk'] == ['ph', 'ce'] and sa['r'].startswith(exp) and sa['r'][7] == win_lvl and sa['n'] == sb['n'],
             'both see the same spinner and the same round', [sa, sb])
        # spinner pictures: mid-spin and landed
        for g in (A, B): await g.ev("()=>{while(DANCE.on&&(realMs()-(DANCE.spin.s-4000-DN_SPIN_MS))<1200)__run(1);}")
        await A.shot('spinner-mid', both=False); await B.shot('spinner-mid', both=False)
        for g in (A, B): await g.ev("()=>{while(DANCE.on&&DANCE.spin&&(realMs()-(DANCE.spin.s-4000-DN_SPIN_MS))<4100)__run(1);}")
        txt = await A.ev("()=>$('dnSpin')?.textContent||''")
        await A.shot('spinner-landed', both=True); await B.shot('spinner-landed', both=False)
        note(('Piecemeal' if win_song == 'p' else 'Alley Cat') in txt, 'spinner shows the winner', txt[:120])
        gone = await A.ev("()=>{while(DANCE.on&&DANCE.t<-3.9)__run(1);__run(2);return !$('dnSpin')&&DANCE.t<0;}")
        note(gone, 'spinner gone before 3-2-1')
        # chart = the song's chart
        chk = await A.ev("()=>{const lv=dnLevelOf(DANCE.r);const rows=DN_SONGS[lv.k].charts[lv.song][lv.hard?'hard':'easy'];const want=rows.reduce((n,x)=>n+(x[2]?2:1),0);return {k:lv.k,src:DANCE.profile.src,bpm:dnLoopNow().bpm,n:DANCE.pat.length,want};}")
        chk['len']=await A.ev("()=>DANCE.length")
        note(chk['n'] == chk['want'] and (chk['k'] == 'p') == ('piecemeal' in chk['src']) and (chk['bpm'] == 100) == (chk['k'] == 'p') and (chk['k']!='c' or ('alley-cat2' in chk['src'] and 60.5<chk['len']<62.5)), 'the round uses the picked song (music, beat, arrows, length)', chk)
        await A.ev("()=>{while(DANCE.on&&DANCE.t<6)__run(1);}"); await A.shot('round-playing', both=False)
        st = await run_round_to_end(P3, A, True)
        await until(P3, B, "()=>!DANCE.on", 200, 30, .05)
        ended = await until(P3, A, "()=>!!document.querySelector('#card [data-a=dnother]')", 40, 8, .3)
        btns = await A.ev("()=>[...document.querySelectorAll('#card .dnResultActions .btn')].map(b=>b.textContent.trim())")
        note(ended and len(btns) == 3 and 'Other song' in btns[1], 'score screen: Again / Other song / Done', btns)
        await A.shot('results', both=False)
        # 4. Other song -> song screen (host for B)
        await until(P3, B, "()=>!!document.querySelector('#card [data-a=dnbye]')", 40, 8, .3)
        await B.tap('#card [data-a="dnbye"]'); await both(P3, 4, .3)
        await A.tap('#card [data-a="dnother"]'); await A.step(3)
        o = await A.ev("()=>({open:$('card').classList.contains('dnSongCard'),mode:DN_PICK.mode})")
        note(o['open'] and o['mode'] == 'host', 'Other song opens the song screen', o)
        await A.ev("()=>{UI.onClose=null;closePanel();}"); await both(P3, 4, .3)
        await until(P3, A, "()=>!DANCE.mine&&!DANCE.res", 40, 8, .3)
        # 5. A asks the old player C: Alley Cat only; C's old game dances it
        await A.ev("()=>{const f=dnFloor();P.x=f.x+.4;P.z=f.z+.4;__run(3);TARGET=findTarget();useTarget();}"); await A.step(3)
        await A.tap(f'#card [data-a="dnwho:{cpeer}"]'); await A.step(3)
        oc = await A.ev("()=>({note:document.querySelector('#card .dnSongNote')?.textContent,off:[...document.querySelectorAll('#card .dnSong.off')].length})")
        note('older game' in (oc['note'] or '') and oc['off'] == 1, 'old friend: only Alley Cat', oc)
        await A.shot('song-screen-old-friend', both=False)
        await A.tap('#card [data-a="dnready"]'); await both(P3, 4, .3)
        cc = await until(P3, C, "()=>(!!$('dnCard')&&!$('dnCard').hidden)", 30)
        if cc: await C.tap('#dnYes'); await both(P3, 4, .3)
        on2 = await until(P3, A, "()=>DANCE.on", 30) and await until(P3, C, "()=>DANCE.on", 30)
        rr = [await A.ev("()=>DANCE.r"), await C.ev("()=>DANCE.r")]
        note(cc and on2 and rr[0] == rr[1] and not rr[0].startswith('beat7') and not rr[0].startswith('vote'), 'old friend dances Alley Cat with the old round id', rr)
        await A.ev("()=>{dnEnd('gone');}"); await both(P3, 8, .3)
        await A.ev("()=>{dnLeave();DANCE.mine=null;}"); await C.ev("()=>{if(DANCE.on)dnEnd('gone');dnLeave();DANCE.mine=null;}"); await both(P3, 8, .3)
        # 6. practice with the Dance Buddy: no coins
        coins0 = await A.ev("()=>S.coins")
        await A.ev("()=>{const f=dnFloor();P.x=f.x+.4;P.z=f.z+.4;__run(3);TARGET=findTarget();useTarget();}"); await A.step(3)
        await A.tap('#card [data-a="dnwho:"]'); await A.step(3)
        await A.tap('#card [data-a="dnsong:p"]'); await A.step(2); await A.tap('#card [data-a="dnlvl:easy"]'); await A.step(2)
        await A.shot('song-screen-practice', both=False)
        await A.tap('#card [data-a="dnready"]'); await A.step(3)
        pr = await A.ev("()=>({on:DANCE.on,bot:!!DANCE.bot,r:DANCE.r,spin:!!DANCE.spin})")
        note(pr['on'] and pr['bot'] and pr['r'].startswith('beat7pne') or pr['r'].startswith('beat7pse'), 'practice round: Dance Buddy, Piecemeal Easy, no spinner', pr)
        await A.ev("()=>{while(DANCE.on&&DANCE.t<8)__run(1);}"); await A.shot('practice-playing', both=False)
        st = await run_round_to_end(P3, A, True)
        await until(P3, A, "()=>!!document.querySelector('#card [data-a=dnagain]')", 40, 8, .3)
        pres = await A.ev("()=>({coins:S.coins,sub:document.querySelector('#card .dnSub')?.textContent})")
        note(pres['coins'] == coins0 and 'Practice' in (pres['sub'] or ''), 'practice: no coins', pres)
        await A.shot('practice-results', both=False)
        await A.tap('#card [data-a="dnagain"]'); await A.step(3)
        ag = await A.ev("()=>({on:DANCE.on,bot:!!DANCE.bot,r:DANCE.r})")
        note(ag['on'] and ag['bot'] and ag['r'][5] == 'p' and ag['r'][7] == 'e', 'Again: same song and level', ag)
        await A.ev("()=>{dnEnd('gone');}"); await A.step(3); await A.ev("()=>dnLeave()"); await A.step(3)
        # 7. the 2-in-a-row rule
        sr = await A.ev("()=>{const w=[];for(let i=0;i<40;i++)w.push(dnVote('ph','ae','zz-streak','s'+i).ws);let run=1,mx=1;for(let i=1;i<w.length;i++){run=w[i]===w[i-1]?run+1:1;mx=Math.max(mx,run);}return {mx,zeros:w.filter(x=>x===0).length};}")
        note(sr['mx'] <= 2 and 8 <= sr['zeros'] <= 32, "one pick never wins 3 times in a row", sr)
        same = await A.ev("()=>dnVote('ah','ah','zz2','x')")
        note(same['ws'] == 2 and same['wl'] == 2, 'same picks: no spin', same)
        errs = {g.name: g.errors for g in P3}
        note(not any(errs.values()), 'no page errors', {k: v[:3] for k, v in errs.items()})
    print('RESULT', sum(1 for r in res if r[0]), '/', len(res))

asyncio.run(main())
