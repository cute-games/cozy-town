# Hunt 24 lag: triangles at town spots that look out at the far trees. usage: lag-far.py <kit>/cozycheck <game.html> <out dir> [shots]
import asyncio, json, os, sys
sys.path.insert(0, sys.argv[1])
from harness import Run
from night3 import fx, begin
GAME = open(sys.argv[2], 'rb').read(); OUT = sys.argv[3]; SHOTS = len(sys.argv) > 4
async def main():
    d = os.path.join(sys.argv[1], 'fixtures'); FIX = [(n, json.load(open(os.path.join(d, n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('lagf', OUT) as run:
        s = dict(fx(FIX, 'save-prenight3-pets.json'), name='ZZTEST-LAG'); s.pop('hp', None)
        g = await begin(run, GAME, 'ipad-landscape', 'a', s)
        await g.ev("()=>{__clockMs(msAt(10,12));__goto('city');__run(4);}")
        for name, x, z, yaw, pitch in [('cross-north', 0, 0, '0', .12), ('garden-west', -124, 28, 'Math.PI/2', .08), ('east', 40, 10, '-Math.PI/2', .1)]:
            await g.ev("([x,z,y,p])=>{P.x=x;P.z=z;P.yaw=eval(y);P.pitch=p;__run(3);renderer.info.autoReset=false;renderer.info.reset();}", [x, z, yaw, pitch])
            await g.step(1, True)
            r = await g.ev("()=>{const i=renderer.info.render,o={tri:i.triangles,draws:i.calls,geo:renderer.info.memory.geometries};renderer.info.autoReset=true;return o}")
            print(name, r, flush=True)
            if SHOTS: await g.shot('far-' + name)
asyncio.run(main())
