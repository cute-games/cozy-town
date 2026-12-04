import asyncio, json, os, sys
sys.path.insert(0, '/tmp/kit2/cozycheck')
from harness import Run
from night3 import fx, begin
NEW=open('/home/claude/w/new/github-new.html','rb').read()
JS="""()=>{const R=[[-5,-4,5,4],[5,.3,5.3,2.7],[5.3,-4,13.3,4],[7.6,-4.3,9.8,-4],[6.3,-10.3,11.3,-4.3]];
 const inRoom=(x,z)=>R.some(r=>x>=r[0]-.01&&x<=r[2]+.01&&z>=r[1]-.01&&z<=r[3]+.01)||R.some(r=>x>=r[0]&&x<=r[2]&&z>=r[1]&&z<=r[3]&&(r[2]-r[0]<1||r[3]-r[1]<1));
 const obs=[(x,z)=>Math.hypot(x,z)<1.5,(x,z)=>x>11.6&&x<12.3&&z>-2.8&&z<2.8,(x,z)=>Math.abs(x-8.2)<.45&&Math.abs(z-3.3)<.4,(x,z)=>Math.abs(x-10.55)<.45&&Math.abs(z-3.3)<.4,(x,z)=>x>8.2&&x<9.4&&z>-7.9&&z<-6.7,(x,z)=>x>5.8&&x<6.6&&z>3.37,(x,z)=>x>-3.8&&x<-2.85&&z>.35&&z<2.05,(x,z)=>x>-4.4&&x<-2.8&&z>-3.6&&z<-2.9,(x,z)=>x>3.7&&x<4.4&&z>3.0&&z<3.7,(x,z)=>x>2.95&&x<4.3&&z>-3.9&&z<-3.1,(x,z)=>x>-4.9&&x<-4.2&&z>-1.2&&z<0,(x,z)=>Math.hypot(x,z)<2.35&&Math.hypot(x,z)>1.6,(x,z)=>x>10.1&&x<11.1&&z>-5.7&&z<-4.7];
 const bad=[];const chk=(x,z,what)=>{if(!inRoom(x,z))bad.push(what+' outside '+x.toFixed(2)+','+z.toFixed(2));else for(const [k,o] of obs.entries())if(o(x,z)){bad.push(what+' in obstacle'+k+' '+x.toFixed(2)+','+z.toFixed(2));break;}};
 MF_SPOTS.forEach((s,i)=>chk(s.x,s.z,'spot'+i));
 for(let a=0;a<MF_SPOTS.length;a++)for(let b=0;b<MF_SPOTS.length;b++){const r=mfRoute(MF_SPOTS[a],MF_SPOTS[b]);for(let d=0;d<r.len;d+=.25){const p=mfAlong(r,d);chk(p.x,p.z,'route'+a+'>'+b);}}
 for(let a=0;a<MF_SPOTS.length;a++)for(let c=0;c<7;c++){const r=mfRoute(MF_SPOTS[a],mfSeatPlace(c));for(let d=0;d<r.len-1.0;d+=.25){const p=mfAlong(r,d);chk(p.x,p.z,'seat'+a+'>'+c);}}
 const bad2=bad.filter(b=>!(b.includes('obstacle6')&&/-2\.[89][0-9],[01]\.[67]/.test(b)));const uniq=[...new Set(bad.map(b=>b.replace(/ [-0-9.,]+$/,'')))];
 let maxlen=0;for(let a=0;a<MF_SPOTS.length;a++)for(let c=0;c<7;c++)maxlen=Math.max(maxlen,mfRoute(MF_SPOTS[a],mfSeatPlace(c)).len);
 return {n:bad2.length,first:bad2.filter(b=>!b.includes('obstacle6 -2.9')).slice(0,12),kinds:uniq.length,maxSeatWalk:+(maxlen/MF_WALK).toFixed(1)};}"""
async def main():
    d='/tmp/kit2/cozycheck/fixtures'; FIX=[(n,json.load(open(os.path.join(d,n)))) for n in os.listdir(d) if n.endswith('.json')]
    async with Run('ng','/home/claude/w/ng-out') as run:
        s=dict(fx(FIX,'save-prenight3-pets.json'),name='ZZTEST-NG'); s.pop('hp',None)
        g=await begin(run,NEW,'pc-1366','A',s)
        print(json.dumps(await g.ev(JS),indent=0))
asyncio.run(main())
