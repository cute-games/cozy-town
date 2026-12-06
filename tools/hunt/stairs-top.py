# Hunt 23 B01-B03: pictures of the last step of every kind of stair climb (just before the fade).
# usage: python3 tools/hunt/stairs-top.py <kit>/cozycheck <joined game.html> <out dir> [profile]
import asyncio, json, os, sys
sys.path.insert(0, sys.argv[1])
from harness import Run
from night3 import fx, begin
GAME = open(sys.argv[2], 'rb').read(); OUT = sys.argv[3]; PROF = sys.argv[4] if len(sys.argv) > 4 else 'ipad-landscape'
HOUSE = "(f)=>{S.bighouse=true;S.home.xf=2;homeShell(LOC.home,homeFloors());__goto('home');__run(3);const L=LOC.home;P.x=L.ox-HOMEW+1.2;P.z=L.oz+UPZ*f;P.yaw=Math.PI/2;__run(2);return L.fls.length}"
VET = "(f)=>{__goto('vet');__run(3);const L=LOC.vet;P.x=L.ox-L.W+1.2;P.z=L.oz+UPZ*f;P.yaw=Math.PI/2;__run(2);return 1}"
APT = "(f)=>{S.aptB='ap1';__goto('apt'+f);__run(3);const L=LOC['apt'+f];P.x=L.ox+5;P.z=L.oz;__run(2);return 1}"
CASES = [('home-0-up', HOUSE, 0, "()=>hclimb(1)"), ('home-1-up', HOUSE, 1, "()=>hclimb(1)"), ('home-2-down', HOUSE, 2, "()=>hclimb(-1)"),
         ('home-1-down', HOUSE, 1, "()=>hclimb(-1)"), ('vet-0-up', VET, 0, "()=>hclimb(1)"),
         ('apt-1-up', APT, 1, "()=>climb(1,1)"), ('apt-2-up', APT, 2, "()=>climb(2,1)"), ('apt-2-down', APT, 2, "()=>climb(2,-1)")]
async def main():
    d = os.path.join(sys.argv[1], 'fixtures'); FIX = [(n, json.load(open(os.path.join(d, n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('stairs', OUT) as run:
        s = dict(fx(FIX, 'save-prenight3-bighouse.json'), name='ZZTEST-STAIRS'); s.pop('hp', None)
        g = await begin(run, GAME, PROF, 'a', s)
        await g.ev("()=>{__clockMs(msAt(10,2));}")
        for name, setup, f, go in CASES:
            await g.ev(setup, f); await g.step(4)
            if await g.ev("()=>!!CLIMB||fading"): print('  busy before', name)
            await g.ev(go); await g.step(29)
            st = await g.ev("()=>CLIMB?{t:+CLIMB.t.toFixed(2),cy:+P.cy.toFixed(2),x:+(P.x-CUR.ox).toFixed(2),z:+(P.z-CUR.oz).toFixed(2)}:null")
            await g.shot(name + '-top'); print(name, st, flush=True)
            for _ in range(30):
                await g.wait(300); await g.step(4)
                if await g.ev("()=>!CLIMB&&!fading"): break
            print('  arrived', await g.ev("()=>({loc:CUR.id,fl:typeof flOf==='function'?flOf(CUR,P.z):0,climb:!!CLIMB})"), flush=True)
asyncio.run(main())
