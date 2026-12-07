# Hunt 23 A01: triangles and draw calls in the Market, three views. usage: lag-market.py <kit>/cozycheck <game.html> <out dir> [shots]
import asyncio, json, os, sys
sys.path.insert(0, sys.argv[1])
from harness import Run
from night3 import fx, begin
GAME = open(sys.argv[2], 'rb').read(); OUT = sys.argv[3]; SHOTS = len(sys.argv) > 4
async def main():
    d = os.path.join(sys.argv[1], 'fixtures'); FIX = [(n, json.load(open(os.path.join(d, n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('lagm', OUT) as run:
        s = dict(fx(FIX, 'save-prenight3-pets.json'), name='ZZTEST-LAG'); s.pop('hp', None)
        g = await begin(run, GAME, 'ipad-landscape', 'a', s)
        await g.ev("()=>{__clockMs(msAt(10,12));__goto('market');__run(4);}")
        # yaw: 0 faces -z (the back shelves), PI faces +z (the door), -PI/2 faces +x (east)
        for name, x, z, yaw in [('exit', 0, 3.8, 'Math.PI'), ('east-aisle', 3.1, -.8, '-Math.PI/2'), ('back-shelves', 0, 3.0, '0'), ('west', 2, 0, 'Math.PI/2')]:
            await g.ev("([x,z,y])=>{const L=CUR;P.x=L.ox+x;P.z=L.oz+z;P.yaw=eval(y);P.pitch=0;__run(3);renderer.info.autoReset=false;renderer.info.reset();}", [x, z, yaw])
            await g.step(1, True)
            r = await g.ev("()=>{const i=renderer.info.render,o={tri:i.triangles,draws:i.calls,geo:renderer.info.memory.geometries};renderer.info.autoReset=true;return o}")
            print(name, r, flush=True)
            if SHOTS: await g.shot('market-' + name)
asyncio.run(main())
