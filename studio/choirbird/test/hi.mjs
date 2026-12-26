import {rd,wr} from './wav.mjs';import {analyse,sing} from '../src/choir.js';
const {x,sr}=rd(process.argv[2]);const cut=x.slice(+process.argv[3]*sr,+process.argv[4]*sr);let pk=0;for(const v of cut)pk=Math.max(pk,Math.abs(v));console.log('peak',pk.toFixed(2),sr);const m=analyse(cut,sr);console.log(Object.keys(m),m.segs.map(s=>[s.m.toFixed(1),s.len.toFixed(2)]).join(' | '));
