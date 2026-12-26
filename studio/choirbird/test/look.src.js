import {World} from '../src/world.js'; import {parseSong} from '../src/choir.js'; import {byId} from '../src/songs.js'; import {PITCH} from '../src/worlds.js';import {BIRDS} from '../src/flock.js';
const q=new URLSearchParams(location.search);const w=new World(document.getElementById('c'),{preserve:true});window.w=w;w.setWorld(+q.get('w')||0,true);w.rays=+q.get('r')||0;w.show=+q.get('s')||0;if(q.get('sh'))Object.assign(w.shot,JSON.parse(q.get('sh'))),Object.assign(w.cur,w.shot);w.pad=+q.get('pad')||0;
const p=parseSong(byId.twinkle);w.base=(p.low+p.high)/2;const Z=6.2;let z0=+q.get('z')||-40;w.z=z0+14;
w.setBars(p.mel.map(n=>({z:z0-n.b*Z*0.5,len:n.l*Z*.5-.55,y:w.yOf(n.m),c:(n.m-p.low+2)/(p.high-p.low+4)})));
for(let i=1;i<(+q.get('n')||1);i++){w.flock[i].on=1;w.setBird(i,BIRDS[(+q.get('b')||0)+i]);w.flock[i].fresh=1}
const T=+q.get('t')||4;for(let t=0;t<T;t+=1/60){const b=(z0-w.z)/(Z*.5);let n=p.mel.find(n=>b>=n.b&&b<n.b+n.l);if(n)w.bloom();w.step(1/60,{y:n?w.yOf(n.m):w.yOf(p.mel[0].m),level:n?.7:.0,mid:0});p.mel.forEach((n,i)=>{const f=Math.max(0,Math.min(1,(b-n.b)/n.l));if(f>0)w.bar(i,f,f<1?1:0)})}
w.render();document.title='ready';
