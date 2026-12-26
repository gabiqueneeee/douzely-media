import {open,root} from './run.mjs';import fs from 'fs';
const p=await open(390,844,'/?test',8126);await p.lite();await p.addScriptTag({content:fs.readFileSync(root+'/test/robot.js','utf8')});
await p.evaluate(async()=>{await robot();choirbird.S.range={lo:48,hi:69};choirbird.home('make')});
await p.evaluate(()=>document.querySelector('.p').click());await p.waitForFunction(()=>choirbird.maker.on,null,{timeout:60000});
// sing a little tune, out of tune on purpose, whenever it records
await p.evaluate(()=>{const s=choirbird.sound,c=s.ctx,o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type='sawtooth';f.type='lowpass';f.frequency.value=1200;g.gain.value=0;o.connect(f);f.connect(g);o.start();const tune=[0,4,7,4,9,7,4,2];setInterval(()=>{const m=choirbird.maker;if(s.fakeIn&&!window._c){window._c=1;g.connect(s.fakeIn)}if(m.rec){const u=(c.currentTime-m.rec)/m.spb;const i=Math.floor(u/2)%8;const k=u/2-Math.floor(u/2);o.frequency.value=440*2**((60+m.key()+tune[i]+.3-69)/12);g.gain.setTargetAtTime(u>=0&&k<.8?.25:0,c.currentTime,.01)}else g.gain.setTargetAtTime(0,c.currentTime,.01)},15)});
for(let n=0;n<2;n++){await p.evaluate(()=>document.querySelector('.r').click());await p.waitForFunction((n)=>choirbird.maker.layers.length>n&&!choirbird.maker.busy,n,{timeout:60000}).catch(async()=>console.log('no layer:',await p.evaluate(()=>choirbird.maker.msg.textContent)))}
console.log(await p.evaluate(()=>JSON.stringify(choirbird.maker.layers.map(l=>l.notes.map(n=>[+(n.t/choirbird.maker.spb).toFixed(2),+(n.d/choirbird.maker.spb).toFixed(2),n.m-60-choirbird.maker.key()])))));
await p.evaluate(()=>document.querySelector('.h').click());await p.waitForTimeout(2500);await p.shot('mk1');
const len=await p.evaluate(()=>new Promise(r=>{choirbird.give=(b,f)=>{b.arrayBuffer().then(a=>{let s='';const u=new Uint8Array(a);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));r([f,btoa(s)])})};choirbird.maker.export()}));fs.writeFileSync(root+'/test/loop.wav',Buffer.from(len[1],'base64'));console.log(len[0]);
await p.end();
