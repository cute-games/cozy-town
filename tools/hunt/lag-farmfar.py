# Hunt lag 7 Dec: far farm animals (past 22 m) built with fewer round segments. usage: lag-farmfar.py <kit>/cozycheck <game.html> <out dir> [shots]
import asyncio, json, os, sys
sys.path.insert(0, sys.argv[1])
from harness import Run
from night3 import fx, begin
GAME = open(sys.argv[2], 'rb').read(); OUT = sys.argv[3]; SHOTS = len(sys.argv) > 4
async def main():
    d = os.path.join(sys.argv[1], 'fixtures'); FIX = [(n, json.load(open(os.path.join(d, n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('lagff', OUT) as run:
        s = dict(fx(FIX, 'save-prenight3-pets.json'), name='ZZTEST-LAG'); s.pop('hp', None)
        g = await begin(run, GAME, 'ipad-landscape', 'a', s)
        await g.ev("()=>{__clockMs(msAt(12,12));__goto('city');P.x=-109.12;P.z=-106.5;__run(4);farmLiveAll();__run(2);}")
        r = await g.ev("()=>{let t=0,n=0;for(const a of FARM.an.concat(FARM.hs))if(a.far){n++;a.far.traverse(o=>{if(o.isMesh&&o.geometry){const gg=o.geometry;t+=(gg.index?gg.index.count:gg.attributes.position.count)/3;}});}return {farPieces:n,farTris:Math.round(t)}}")
        print('all far animals', r, flush=True)
        for name, x, z, yaw, pitch in [('yard-gate', -109.12, -106.5, 'Math.PI/2', .1), ('stables', -116.2, -117.5, 'Math.PI/2', .1), ('field-east', -100, -100, 'Math.PI*0.75', .08)]:
            await g.ev("([x,z,y,p])=>{P.x=x;P.z=z;P.yaw=eval(y);P.pitch=p;for(const a of FARM.an)a.act=null;__run(3);renderer.info.autoReset=false;renderer.info.reset();}", [x, z, yaw, pitch])
            await g.step(1, True)
            r = await g.ev("()=>{const i=renderer.info.render,o={tri:i.triangles,draws:i.calls,geo:renderer.info.memory.geometries,farOn:FARM.an.filter(a=>a.far&&a.far.visible).length};renderer.info.autoReset=true;return o}")
            print(name, r, flush=True)
            if SHOTS: await g.shot('ff-' + name)
        for typ in ('sheep', 'cow', 'horse'):   # one animal just past the 22 m switch, the hardest case
            r = await g.ev("(t)=>{const a=FARM.an.concat(FARM.hs).find(a=>a.type===t&&a.far&&!a.baby)||FARM.hs.find(a=>a.far);if(!a)return null;P.x=a.x+23;P.z=a.z;P.yaw=Math.PI/2;P.pitch=.02;__run(2);P.x=a.x+23;P.z=a.z;__run(1);const c=camera.position;return {type:a.type,far:a.far.visible,d:Math.round(Math.hypot(a.x-c.x,a.z-c.z)*10)/10}}", typ)
            print('one', typ, r, flush=True)
            if SHOTS and r: await g.shot('ff-one-' + typ)
asyncio.run(main())
