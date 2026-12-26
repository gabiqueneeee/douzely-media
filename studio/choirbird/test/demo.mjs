// the before/after sound for the website, from the library voice, with the same engine the app uses
import {rd,wr} from './wav.mjs';import {analyse,sing,parseSong,score} from '../src/choir.js';import {byId} from '../src/songs.js';import fs from 'fs';
const [g,id,size,out,from,to]=process.argv.slice(2);const {x,sr}=rd(g+'.wav');const cut=x.slice(+from*sr,+to*sr);const m=analyse(cut,sr);const med=m.segs.reduce((a,b)=>b.len>a.len?b:a).m;const p=parseSong(byId[id]);const shift=Math.round(med+1-(p.low+p.high)/2);const sc=score(p,{shift,size:+size});const L=new Float32Array((sc.total+3)*sr|0),R=L.slice();
for(const pt of sc.parts){const y=sing(m,pt.notes,pt.voice,sc.total);const a=(pt.pan+1)*Math.PI/4;for(let i=0;i<y.length;i++){L[i]+=y[i]*pt.gain*Math.cos(a)*.6;R[i]+=y[i]*pt.gain*Math.sin(a)*.6}}
wr(out+'_dry.wav',[L,R],sr);
// hall
const n=2.9*sr|0,I=[new Float32Array(n),new Float32Array(n)];for(const d of I){let lp=0;for(let i=0;i<n;i++){const t=i/sr,k=.12+.6*Math.min(1,t/1.6),v=(Math.random()*2-1)*Math.exp(-t*2.5)*Math.min(1,t/.018);lp+=(v-lp)*(1-k);d[i]=lp*.1}}wr('hall.wav',I,sr);
console.log(id,'shift',shift,'sec',sc.total.toFixed(1),'segs',m.segs.length);
