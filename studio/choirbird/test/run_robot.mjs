import {open,root} from './run.mjs';import fs from 'fs';
const p=await open(390,844,'/?test',8136);await p.lite();await p.addScriptTag({content:fs.readFileSync(root+'/test/robot.js','utf8')});await p.evaluate(()=>robot());
await p.evaluate(()=>{Object.assign(choirbird.S,{range:{lo:48,hi:69,first:{lo:48,hi:69}},birds:{hum:1}});document.documentElement.className='in';void choirbird.skyrun()});
await p.waitForFunction(()=>choirbird.run?.state==='run',null,{timeout:30000});
await p.evaluate(()=>{setInterval(()=>{const f=choirbird.run;if(!f||f.state!=='run')return;const g=f.gates.find(x=>x.at>f.dist+0.5);window.runNote=g?g.m+(Math.random()-.5)*.6:0},100)});
for(let i=0;i<9;i++){await p.waitForTimeout(7000);console.log(await p.evaluate(()=>{const f=choirbird.run;return [f.state,Math.round(f.dist),'life',f.life,'rings',f.rings,'perfect',f.perfect,'seeds',f.caught,'pts',f.pts].join(' ')}));if(i===5)await p.shot('rr')}
await p.end();
