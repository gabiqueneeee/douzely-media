import {World} from '../src/world.js';import {BIRDS} from '../src/flock.js';
const w=new World(document.getElementById('c'),{preserve:true});w.setWorld(0,true);w.z=-40;w.setBars([]);for(let i=0;i<40;i++)w.step(1/60,{y:2,level:0,mid:0});
w.flock.forEach((f,i)=>{f.on=0});w.birdShot=1;const THREE=w.cam;
// a sheet of all species: put the camera straight and the birds in a grid
const A=w.fA.array,B=w.fB.array,C=w.fC.array,D=w.fD.array;w.scene.children.forEach(o=>{if(o!==w.fl&&!w.edge.includes(o.material)&&o.renderOrder!==-10)o.visible=false});
w.cam.position.set(0,0,30);w.cam.rotation.set(0,0,0);w.cam.fov=40;w.cam.clearViewOffset&&w.cam.clearViewOffset();w.cam.updateProjectionMatrix();w.cam.updateMatrixWorld();
BIRDS.forEach((q,i)=>{w.setBird(i,q);const x=(i%5-2)*7,y=(2-Math.floor(i/5))*4.1;A.set([x,y,0,1.35*q.size],i*4);B.set([1.2,.6,.5,0],i*4);const c=w.flock[i].col;C.set([c.r,c.g,c.b,0],i*4);D.set([-1.9,q.crest,q.tail,0],i*4)});
[w.fA,w.fB,w.fC,w.fD].forEach(a=>a.needsUpdate=true);w.r.render(w.scene,w.cam);document.title='ready';
