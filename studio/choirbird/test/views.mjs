// quick look at single screens. usage: views.mjs tag W H 'js to run' wait
import {open} from './run.mjs';const [tag,W,H,...js]=process.argv.slice(2);const p=await open(+W,+H,'/?test&manual',8125);
await p.evaluate(()=>{window.go=(sec)=>{const n=sec*30;for(let i=0;i<n;i++){const o=(choirbird.drive&&choirbird.drive(1/30))||{};choirbird.world.step(1/30,o)}}});
let i=0;for(const j of js){await Promise.race([p.evaluate(j+";0"),new Promise((r,x)=>setTimeout(()=>x(new Error("stuck "+j.slice(0,60))),60000))]);await p.waitForTimeout(500);await p.shot(tag+(i++))}await p.end();
