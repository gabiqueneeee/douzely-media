// the website's lab section, and its button opening the sample lab
import {open,root} from './run.mjs';
for(const [t,W,H] of [['ld',1366,768],['lm',390,844]]){const p=await open(W,H,'/?test',8139);await p.waitForTimeout(1200);await p.evaluate(()=>{document.querySelector('.labs').scrollIntoView();});await p.waitForTimeout(900);await p.screenshot({path:`${root}/shots/${t}0.jpg`,type:'jpeg',quality:82});
await p.click('#labgo');await p.waitForTimeout(3500);await p.screenshot({path:`${root}/shots/${t}1.jpg`,type:'jpeg',quality:82});
console.log(t,await p.evaluate(()=>{const v=document.querySelector('.vlab');return v?{h:v.scrollHeight,side:v.scrollWidth-v.clientWidth}:'NO LAB'}));
let i=2;for(const f of [.25,.5,.75]){await p.evaluate(f=>{const v=document.querySelector('.vlab');v.scrollTo(0,f*v.scrollHeight*.8)},f);await p.waitForTimeout(400);await p.screenshot({path:`${root}/shots/${t}${i++}.jpg`,type:'jpeg',quality:82})}
await p.click('.vlab .x1');await p.waitForTimeout(1200);console.log(' closed, site back:',await p.evaluate(()=>!document.querySelector('.vlab')&&getComputedStyle(document.getElementById('site')).display));await p.end()}
