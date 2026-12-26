import {rd,wr} from './wav.mjs'; import {analyse,sing} from '../src/choir.js'; import {PitchTracker} from '../src/pitch.js';
const clar=(x,sr,ok)=>{const t=new PitchTracker(sr);const a=[];t.push(x,f=>{if(f.f0&&(!ok||ok(f.t)))a.push(f.clear)});a.sort((p,q)=>p-q);return a[a.length>>1].toFixed(4)+' / low 10% '+a[a.length*.1|0].toFixed(4)};
for(const g of ['f','m']){const {x,sr}=rd(g+'.wav');const m=analyse(x,sr);console.log(g,'segs',m.segs.length,m.segs.map(s=>s.len.toFixed(1)+'s±'+s.spread.toFixed(1)).join(' '));console.log(' source',clar(x,sr));
 const c=m.segs.reduce((a,b)=>b.len>a.len?b:a).m|0;
 for(const d of [-17,-12,-7,-4,0,4,7,12]){const y=sing(m,[{t:.1,d:2.5,m:c+d,v:1}],{seed:5+d},3);console.log(' shift',d,clar(y,sr,t=>t>.4&&t<2.4))}}
