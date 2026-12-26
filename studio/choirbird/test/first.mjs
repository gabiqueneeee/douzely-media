// a whole first visit by a pretend singer: hello, range, five games, first song, concert, score, hear it again, home
import {open,root} from './run.mjs';import fs from 'fs';
const W=+process.argv[2]||390,H=+process.argv[3]||844,T=process.argv[4]||'m';const p=await open(W,H,'/?test',8190,1);await p.waitForTimeout(1200);await p.lite();
await p.addScriptTag({content:fs.readFileSync(root+'/test/robot.js','utf8')});await p.evaluate(()=>robot({err:.15}));await p.evaluate(()=>document.getElementById('start').click());
const t0=Date.now(),sec=()=>((Date.now()-t0)/1000).toFixed(0);let last='',n=0,again=0;
while(Date.now()-t0<285000){const st=await p.evaluate(()=>[document.querySelector('.low h2,.panel h2,.end h2')?.textContent||'',document.querySelector('.turn')?.textContent||'',document.querySelector('.low p')?.textContent||''].join(' | '));
 if(st!==last){last=st;console.log(sec(),st);await p.waitForTimeout(450);if(n<70)await p.shot(T+String(n++).padStart(2,'0'))}
 const b=await p.evaluate((again)=>{const q=(s)=>document.querySelector(s);if(q('.kick')){q('.low .go').click();return'met a bird'}if(/You have/.test(q('.panel h2')?.textContent||'')&&!q('.tabs')){q('.panel .go').click();return'five games'}if(q('.gains')){q('.gains .a').click();return'first song'}if(q('.end')&&!again){q('.again').click();return'again'}if(q('.end')){q('.next').click();return'done'}return''},again);
 if(b){console.log(sec(),'->',b);if(b==='again')again=1;if(b==='done'){await p.waitForTimeout(1500);await p.shot(T+'zz');break}await p.waitForTimeout(500)}await p.waitForTimeout(150)}
console.log(await p.evaluate(()=>JSON.stringify({parts:choirbird.last?.parts.map(x=>[x.part,!!x.own]),src:Object.keys(choirbird.flight?.sheet.src||{}).length,acc:choirbird.last?.acc,tab:!!document.querySelector('.tabs')})));await p.end();
