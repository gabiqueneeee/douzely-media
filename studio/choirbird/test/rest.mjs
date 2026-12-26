import {open,root} from './run.mjs';import fs from 'fs';
const p=await open(390,844,'/?test',8133);await p.waitForTimeout(800);
// 1. no microphone: finger mode, first song short-circuited by an automatic finger
await p.evaluate(()=>document.getElementById('nomic').click());await p.waitForFunction(()=>choirbird.flight?.state==='fly',null,{timeout:30000});console.log('finger flight started');
await p.evaluate(()=>{setInterval(()=>{const f=choirbird.flight;if(f&&f.state==='fly'&&f.cur?.kind==='sing'&&f.b>f.cur.at-.4){const n=f.cur.notes[Math.min(f.ni,f.cur.notes.length-1)];choirbird.finger.m=n.m;choirbird.finger.on=true}else if(choirbird.finger)choirbird.finger.on=false},30)});
await p.waitForTimeout(16000);await p.shot('r0');await p.lite();
await p.waitForFunction(()=>choirbird.concert?.on&&choirbird.concert.t>9,null,{timeout:200000});await p.shot('r1');await p.evaluate(()=>choirbird.concert.skip());for(let i=0;i<4;i++){await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelector('.kick')&&document.querySelector('.low .go').click())}await p.waitForSelector('.end');await p.shot('r2');
// 2. video of the concert, shortened
const r=await p.evaluate(async()=>{const k=choirbird.last;k.sc.total=6;choirbird.world.render=choirbird.world._r;let out;choirbird.give=(b,f)=>out=[f,b.size,b.type,b];const {}={};document.querySelector('.end .again');return new Promise(async res=>{const m=await window.__clip(k);const a=new Uint8Array(await m.arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));res([m.type,m.size,btoa(s)])})}).catch(e=>['fail',e.message]);console.log('video',r[0],r[1]);if(r[2])fs.writeFileSync(root+'/test/clip.'+(r[0].includes('mp4')?'mp4':'webm'),Buffer.from(r[2],'base64'));
// 3. come back later
await p.evaluate(()=>{choirbird.finger=null});await p.reload();await p.waitForFunction(()=>window.choirbird?.landing);await p.waitForTimeout(1500);console.log('comes back to:',await p.evaluate(()=>document.documentElement.className+' '+(document.querySelector('.panel h2')?.textContent||'')));await p.shot('r3');
await p.evaluate(()=>location.hash='#about');await p.waitForTimeout(600);console.log('about ->',await p.evaluate(()=>document.documentElement.className));await p.end();
