import {rd,wr} from '../test/wav.mjs';import {analyse,sing,parseSong,score} from '../src/choir.js';import {PitchTracker,midi} from '../src/pitch.js';import {byId} from '../src/songs.js';import fs from 'fs';
const {x,sr}=rd('../test/hi.wav');const cut=x.slice(2.55*sr,5.45*sr).map(v=>v*1.9);const m=analyse(cut,sr);const med=72;const out={med};
const solo=(id,bpm,phr,file,shiftBy=0,v={})=>{const p=parseSong(byId[id]);const shift=Math.round(med-1+shiftBy-(p.low+p.high)/2);const s=60/bpm;const ns=p.phrases.slice(0,phr).flat();const notes=ns.map(n=>({t:.05+(n.b-ns[0].b)*s,d:n.l*s*.97,m:n.m+shift,v:1}));const y=sing(m,notes,{seed:3,vib:.15,scoop:.5,...v});wr(file,[y,y],sr);return{notes,shift,raw:ns.map(n=>n.m),low:p.low,high:p.high}};
out.row=solo('row',190,2,'row.wav');out.guide=solo('grace',100,1,'guide.wav',0,{formant:.9,seed:9});out.line=solo('grace',92,1,'line.wav');
{const N=[0,4,2,7,4,9,7,12,9];const notes=N.map((k,i)=>({t:.5+i*.86,d:.84,m:Math.round(med)-3+k,v:1}));const y=sing(m,notes,{seed:5,vib:.12,scoop:.6});wr('run.wav',[y,y],sr);out.run={notes}}
const p=parseSong(byId.grace),shift=out.line.shift,sc=score(p,{shift,size:8,bpm:115});const L=new Float32Array((sc.total+3)*sr|0),R=L.slice();
for(const q of sc.parts){const y=sing(m,q.notes,q.voice,sc.total);const a=(q.pan+1)*Math.PI/4;for(let i=0;i<y.length;i++){L[i]+=y[i]*q.gain*Math.cos(a)*.6;R[i]+=y[i]*q.gain*Math.sin(a)*.6}}wr('choir.wav',[L,R],sr);
out.choir={parts:sc.parts.map(q=>({part:q.part,notes:q.notes})),total:sc.total,shift,low:p.low,high:p.high};
const vocal=(name,N,v={})=>{let t=.05;const notes=N.map(([k,d])=>{const o={t,d:d*.985,m:med+k,v:1};t+=d;return o});const y=sing(m,notes,{seed:3,vib:.14,scoop:.4,...v});wr(name+'.wav',[y,y],sr);out[name]={notes,shift:0,low:Math.min(...notes.map(n=>n.m)),high:Math.max(...notes.map(n=>n.m))};return y};
const laa=vocal('up',[[-7,.62],[-3,.5],[0,.5],[5,1.25],[0,.42],[-5,.9]],{scoop:.9});
const RN=[];for(const b of [-7,-5,-3,-1]){for(const k of [0,2,4,5,7,5,4,2])RN.push([b+k,.128]);}RN.push([0,.75]);vocal("arun",RN,{vib:.05,scoop:.12,attack:.03});
vocal('aleap',[[-7,.42],[-3,.34],[0,.34],[5,1.35],[0,.3],[-3,.3],[-7,.3],[7,.9]],{scoop:.7});vocal('along',[[2,4.9]],{vib:.22,attack:.5,release:.7});
{const bd=[[-12,.86],[-5,.94],[0,1],[4,1.04]].map(([k,f],i)=>sing(m,[{t:.05,d:4.6,m:med+k,v:1}],{formant:f,seed:20+i*7,vib:.1,attack:.8,release:.9},5.4));const L=new Float32Array(bd[0].length);bd.forEach(y=>y.forEach((v,i)=>L[i]+=v*.4));wr('abed.wav',[L,L],sr)}
wr('laa.wav',[laa,laa],sr);const fr=[];const t=new PitchTracker(sr);const pad=new Float32Array(laa.length+9000);pad.set(laa);t.push(pad,f=>fr.push([+f.t.toFixed(3),f.f0&&f.clear>.75?+midi(f.f0).toFixed(2):0,+f.rms.toFixed(3)]));out.laa=fr;
fs.writeFileSync('data.json',JSON.stringify(out));console.log('med',med,'choir s',sc.total,'line',out.line.notes.at(-1).t+out.line.notes.at(-1).d,'guide',out.guide.notes.at(-1).t+out.guide.notes.at(-1).d,'row',out.row.notes.at(-1).t);
