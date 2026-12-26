import {open,root} from './run.mjs';import fs from 'fs';
const W=+process.argv[2]||390,H=+process.argv[3]||844,T=process.argv[4]||'m';const p=await open(W,H);await p.waitForTimeout(1500);await p.shot(T+'0');await p.lite();
await p.addScriptTag({content:fs.readFileSync(root+'/test/robot.js','utf8')});await p.evaluate(()=>robot());
await p.evaluate(()=>(document.documentElement.className==='out'?document.getElementById('start'):document.querySelector('#ui .go')).click());const t0=Date.now();let last='',n=1;
while(Date.now()-t0<170000){const st=await p.evaluate(()=>[document.querySelector('.low h2,.panel h2,.end h2')?.textContent||'',document.querySelector('.turn')?.textContent||'',document.querySelector('.hint')?.textContent||'',choirbird.flight?.done||0].join('|'));
 const k=st.split('|').slice(0,2).join('|');if(k!==last){last=k;console.log(((Date.now()-t0)/1000).toFixed(1),st);await p.waitForTimeout(700);if(n<26)await p.shot(T+(n++))}
 if(/You have/.test(st)){await p.waitForTimeout(400);await p.evaluate(()=>(document.documentElement.className==='out'?document.getElementById('start'):document.querySelector('#ui .go')).click())}
 if(await p.$('.kick')){await p.waitForTimeout(1500);await p.shot(T+'k');await p.evaluate(()=>document.querySelector('.low .go').click())}
 if(await p.$('.end')){await p.waitForTimeout(1800);await p.shot(T+'e');break}await p.waitForTimeout(150)}
console.log(await p.evaluate(()=>JSON.stringify({r:choirbird.S.range,last:choirbird.last?.acc,key:choirbird.voiceKey,rec:choirbird.S.records})));await p.end();
