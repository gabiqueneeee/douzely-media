import {rd,wr} from './wav.mjs'; import {analyse,sing,parseSong,score} from '../src/choir.js'; import {PitchTracker,midi,name,freq} from '../src/pitch.js'; import {byId} from '../src/songs.js';
// 1. accuracy on pure voice-like tones
const sr=48000; let worst=0,lost=0,n=0;
for(let m=40;m<=86;m+=1.37){const f=freq(m);const x=new Float32Array(sr*.5);for(let i=0;i<x.length;i++){let s=0;for(let h=1;h<14&&h*f<8000;h++){const F=h*f;const g=1/(1+((F-600)/250)**2)+.6/(1+((F-1200)/300)**2)+.3/h/h;s+=g*Math.sin(2*Math.PI*F*i/sr+h)}x[i]=s*.08+(Math.random()-.5)*.02}
 const t=new PitchTracker(sr);t.push(x,fr=>{n++;if(!fr.f0){lost++;return}const e=Math.abs(midi(fr.f0)-m)*100;if(e>60)console.log('bad',m.toFixed(1),midi(fr.f0).toFixed(1));worst=Math.max(worst,e)})}
console.log('made-up voice: worst error',worst.toFixed(1),'cents, lost',lost,'of',n);
for(const g of ['f','m']){const {x,sr}=rd(g+'.wav');let t0=performance.now();const mat=analyse(x,sr);console.log(g,'analyse ms',(performance.now()-t0|0));for(const s of mat.segs)console.log('  ',s.a.toFixed(2),s.b.toFixed(2),name(s.m),s.m.toFixed(2),'spread',s.spread.toFixed(2),'rms',s.rms.toFixed(3),'marks',s.marks.length);
 const med=mat.segs.map(s=>s.m).sort((a,b)=>a-b)[mat.segs.length>>1];
 for(const id of ['twinkle','silent']){const p=parseSong(byId[id]);const shift=Math.round(med+2-(p.low+p.high)/2);const sc=score(p,{shift,size:12});t0=performance.now();const L=new Float32Array(sc.total*sr+1|0),R=new Float32Array(L.length);let err=[],miss=0;
  for(const pt of sc.parts){const y=sing(mat,pt.notes,pt.voice,sc.total);let pk=0;for(const v of y)pk=Math.max(pk,Math.abs(v));
   const tr=new PitchTracker(sr);tr.push(y,fr=>{const nt=pt.notes.find(q=>fr.t>q.t+.12&&fr.t<q.t+q.d-.08);if(!nt)return;if(!fr.f0){miss++;return}let e=midi(fr.f0)-nt.m;err.push(e)});
   const a=(pt.pan+1)*Math.PI/4;for(let i=0;i<L.length;i++){L[i]+=y[i]*pt.gain*Math.cos(a)*.32;R[i]+=y[i]*pt.gain*Math.sin(a)*.32}}
  const big=err.filter(e=>Math.abs(e)>.6).length;const ab=err.map(Math.abs).sort((a,b)=>a-b);console.log('  ',id,'12 voices in',(performance.now()-t0|0),'ms for',sc.total.toFixed(0),'s; median error',(ab[ab.length>>1]*100).toFixed(0),'c, 95%',(ab[ab.length*.95|0]*100).toFixed(0),'c, wrong',big,'missing',miss,'of',err.length);
  let pk=0;for(const v of L)pk=Math.max(pk,Math.abs(v));console.log('   peak',pk.toFixed(2));wr(`out_${g}_${id}.wav`,[L,R],sr)}}
