import {open} from './run.mjs';const p=await open(390,844,'/?test&manual',8151,2);
const go=async(f,n)=>{await p.evaluate(f);await p.evaluate(()=>{const c=choirbird;let t=performance.now();for(let i=0;i<40;i++){c.world.step(0.03,(c.drive&&c.drive(0.03))||{})}});await p.shot(n)};
await p.shot('l0');await go(()=>{choirbird.S.range={lo:52,hi:70};choirbird.home()},'l1');await go(()=>{choirbird.home('you')},'l2');
const q=await p.evaluate(()=>{const w=choirbird.world;w.render();const i=w.r.info;return {calls:i.render.calls,tris:i.render.triangles,geo:i.memory.geometries,tex:i.memory.textures,prog:i.programs.length}});console.log(q);await p.end();
