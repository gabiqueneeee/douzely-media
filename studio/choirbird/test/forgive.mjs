// A pretend singer who keeps his own time, against the old and the new rules.
import fs from 'fs';import path from 'path';import {pathToFileURL} from 'url';
const src=path.resolve('src');fs.copyFileSync('test/flight_old.js',src+'/_old.js');
globalThis.localStorage={getItem:()=>null,setItem(){}};globalThis.performance??={now:()=>0};globalThis.innerWidth=800;globalThis.innerHeight=800;globalThis.matchMedia=()=>({matches:false});globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){},data:[]})}),style:{}})};globalThis.window=globalThis;
const N=await import(pathToFileURL(src+'/flight.js')),O=await import(pathToFileURL(src+'/_old.js'));fs.rmSync(src+'/_old.js');const {SONGS}=await import(pathToFileURL(src+'/songs.js'));const W=(await import(pathToFileURL(src+'/songs.js'))).WARM||[];
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function fly(F,song,{tempo,off,cut,wrong=0,drone=0}){seed=7;const w={z:0,speed:0,flock:[{},{}],base:0,shot:{},yOf:m=>m,setBars(){},bar(){},bloom(){},burst(){},wave(){},spin(){}};let now=0,cur={on:false,m:0,rms:.1};
 const s={get mark(){return Math.round(now*48000)},ctx:{sampleRate:48000},sing:async()=>({}),play(){},record(){},take:()=>new Float32Array(10),stop(){},tap(){}};
 const f=new F.Flight({world:w,sound:s,ui:{turn(){},hint(){},progress(){},score(){},pop(){}},S:{range:{lo:50,hi:74}},voice:()=>cur,size:8,finger:true},song,{});f.prepare=()=>{f.ready=Promise.resolve();f.parts=[]};let res;f.start().then(r=>res=r);f.finish=r=>res=r;f.z0=0;f.state='fly';f.guides=new Proxy({},{get:()=>Promise.resolve({})});
 const dt=1/60;let line=null,t0=0,stall=0,sing=0,wantT=0,behind=0,maxB=0;
 while(!res&&now<400){now+=dt;const l=f.cur;if(l&&l.kind==='sing'&&f.b>l.at-.24/f.spb){if(line!==l){line=l;t0=now+.2;l.off=l.notes.map(()=>(rnd()*2-1)*off+(rnd()<wrong?2.5:0))}
  let u=(now-t0)/f.spb*tempo,m=0,k=l.notes.findIndex(n=>u<n.b-l.at+n.l);if(u>=0){if(k<0){k=l.notes.length-1;m=(u-l.len)*f.spb<.4?0:l.notes[Math.min(f.ni,k)].m;/* finished: waits, then follows the bird */}else{const n=l.notes[k],a=(u-(n.b-l.at))*f.spb/tempo,z=n.l*f.spb/tempo;if(z-a>cut*z||z<.3){m=n.m+l.off[k];if(k&&a<.08)m=l.notes[k-1].m+(m-l.notes[k-1].m)*a/.08}}}
  if(drone==2)m=0;else if(drone)m=l.notes[0].m-3;cur={on:m>0,m,rms:.1};if(f.b>=l.at&&f.b<l.at+l.len){sing+=dt;if(f.rate<.6)stall+=dt}}else cur={on:false,m:0,rms:0};
  f.tick(dt);w.z-=w.speed*dt;if(process.argv[2]&&Math.round(now*60)%120<1)console.log(f.b,f.rate,w.speed,f.Zb,f.spb,f.state,f.z0,f.cur?.kind,f.ni,cur.m,f.clock)}
 const nom=f.lines.filter(l=>l.kind==='sing').reduce((a,l)=>a+l.len*f.spb,0);return{stall,sing,nom,acc:res?.acc,tally:res?.tally,end:!!res,agi:res?.skill.agi}}
if(process.argv[2]){const o=fly(N,SONGS[0],{tempo:1,off:.1,cut:0});console.log(o);process.exit()}
const extra={'silent':{drone:2,tempo:1,off:0,cut:0},'one flat drone':{drone:1,tempo:1,off:0,cut:0}};
const cases={'on time':{tempo:1,off:.15,cut:.05},'a bit early':{tempo:1.12,off:.35,cut:.12},'short notes':{tempo:1,off:.3,cut:.35},'rushing, out of tune':{tempo:1.2,off:.8,cut:.2},'some wrong notes':{tempo:1.05,off:.4,cut:.1,wrong:.12}};
for(const [n,c] of Object.entries(cases)){const a=[0,0,0,0],b=[0,0,0,0];let bad=0;for(const x of [...SONGS,...W]){const o=fly(O,x,c),q=fly(N,x,c);a[0]+=o.stall;b[0]+=q.stall;a[1]+=o.sing/o.nom;b[1]+=q.sing/q.nom;a[2]+=o.acc||0;b[2]+=q.acc||0;a[3]++;b[3]++;if(!q.end)bad++}
 const g=v=>`waiting ${(v[0]/v[3]).toFixed(1)} s a song, takes ${(v[1]/v[3]*100).toFixed(0)}% of the song's time, in tune ${(v[2]/v[3]*100).toFixed(0)}%`;console.log(n.padEnd(22),'OLD',g(a),'\n'.padEnd(23),'NEW',g(b),bad?'UNFINISHED '+bad:'')}
for(const [n,c] of Object.entries(extra)){const q=fly(N,SONGS[0],c),o=fly(O,SONGS[0],c);console.log(n,'OLD',(o.sing/o.nom).toFixed(1)+'x time',(o.acc*100|0)+'%',o.tally,'NEW',(q.sing/q.nom).toFixed(1)+'x time',(q.acc*100|0)+'%',q.tally)}
for(const id of ['w-long','w-breath','w-runs','w-skips','w-arp']){const x=[...SONGS,...W,...Object.values(await import(pathToFileURL(src+'/songs.js'))).flat()].find(x=>x?.id===id);if(x){const q=fly(N,x,cases['a bit early']);console.log(id,'waits',q.stall.toFixed(1),'time',(q.sing/q.nom).toFixed(2),q.tally,'landing',q.agi?.toFixed(3))}}
