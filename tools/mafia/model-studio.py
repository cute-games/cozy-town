import asyncio, json, os, sys, base64, io
sys.path.insert(0, '/tmp/kit2/cozycheck')
from harness import Run
from night3 import fx, begin
from PIL import Image, ImageDraw
NEW=open('/home/claude/w/new/github-new.html','rb').read()
OUT=os.environ.get('SOUT','/home/claude/w/studio')
MODELS=json.loads(os.environ.get('SMODELS','null')) or {
 'gramophone':'mfMGramophone()','clock':'mfMClock()','fireplace':'mfMFireplace()','sconce':'mfMSconce()','dartboard':'(()=>{const g=new THREE.Group();const d=mfMDart();d.position.y=1.6;g.add(d);return g;})()',
 'cards':'mfMCardSet(5)','bottles':'(()=>{const g=new THREE.Group();["#5fd4b0","#ff9ec4","#ffd45c","#7cc8ff"].forEach((c,i)=>{const b=mfMBottle(c,i);b.position.x=(i-1.5)*.13;g.add(b);});return g;})()',
 'neon-backbar':"mfMNeon({frame:'#7cc8ff',rows:[{t:'BACK BAR',c:'#ff5d9e',size:.42,x:.52,y:.52,it:1}]},3.0,.9,mfNeonCocktail)",
 'paintings':"(()=>{const g=new THREE.Group();['don','napoli','cat','ship','pasta','jazz','aces','dogs','moon','dice','trophy'].forEach((k,i)=>{const p=mfMPainting(k,.8,.62);p.position.set((i%4-1.5)*1.05,.4+Math.floor(i/4)*.85,0);g.add(p);});return g;})()"}
JS="""(spec)=>{const g=eval(spec.code);const sc=shotScene();sc.add(g);for(const f of MFM.anim)f(.05);const b=new THREE.Box3().setFromObject(g),c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3()),r=Math.max(sz.x,sz.y,sz.z)*.62+.05;
 const out=[];for(const [yaw,el] of spec.views){const cam=new THREE.PerspectiveCamera(34,1.2,.01,80);const d=r/Math.sin(17*Math.PI/180);cam.position.set(c.x+Math.sin(yaw)*Math.cos(el)*d,c.y+Math.sin(el)*d,c.z+Math.cos(yaw)*Math.cos(el)*d);cam.lookAt(c);out.push(offShot(sc,cam,480,400,0x6a2a38));}MFM.anim.length=0;return out;}"""
async def main():
    d='/tmp/kit2/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    os.makedirs(OUT,exist_ok=True)
    async with Run('studio',OUT+'/run') as run:
        s=dict(fx(FIX,'save-prenight3-pets.json'),name='ZZTEST-STUDIO'); s.pop('hp',None)
        g=await begin(run,NEW,'pc-1366','A',s)
        await g.ev("()=>{MFM.anim.length=0;}")
        V=[[0,.25],[.8,.3],[1.6,.2],[3.14,.25],[-1.6,.2],[.3,1.1]]
        for name,code in MODELS.items():
            views=V if name!='paintings' else [[0,.05],[.5,.15]]
            urls=await g.ev(JS,{'code':code,'views':views})
            ims=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB') for u in urls]
            cols=3 if len(ims)>2 else 2;rows=(len(ims)+cols-1)//cols
            W=Image.new('RGB',(480*cols,400*rows),(40,20,30))
            for i,im in enumerate(ims):W.paste(im,((i%cols)*480,(i//cols)*400))
            W.save(f'{OUT}/{name}.png');print('saved',name)
        print('errors',g.errors[:3])
asyncio.run(main())
