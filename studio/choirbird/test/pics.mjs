import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import path from 'path';const root='/home/claude/biz/choirbird';
const s=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{html:'text/html',js:'text/javascript',svg:'image/svg+xml'}[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(8130);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});const p=await b.newPage({viewport:{width:1300,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8130/test/pics.html');await p.waitForFunction(()=>document.title==='ready');await p.evaluate(()=>document.fonts.load('40px Caprasimo'));
const shot=async(n,js)=>{await p.evaluate(js);const d=await p.evaluate(()=>w.r.domElement.toDataURL('image/png'));fs.writeFileSync(root+'/shots/'+n+'.png',Buffer.from(d.split(',')[1],'base64'))};
const W=1800,H=1280;
await shot('p1',`scene({W:${W},H:${H},w:0,z:-120,t:3.2,bars:false,free:t=>-2+3.6*Math.max(0,Math.min(1,(t-1.2)/1.4)),shot:{yaw:.7,back:10.5,up:2.6,lift:1.7,ahead:2.2,sunUp:150,sun:-.5},level:.6})`);
await shot('p2',`scene({W:${W},H:${H},w:1,z:-420,t:4.6,shot:{yaw:.62,back:12.5,up:3.2,lift:1.6,ahead:4.6,sunUp:110,sun:-.52}})`);
await shot('p3',`scene({W:${W},H:${H},w:2,z:-1120,t:7,n:8,dz:1,show:1,bars:false,free:t=>1,shot:{yaw:.5,back:17,up:3.4,lift:2.6,ahead:-4,sunUp:140,sun:-.34},level:1})`);
await shot('p4',`scene({W:1600,H:896,pr:1,w:2,z:-640,t:5,bars:false,side:430,free:t=>.7+1.6*Math.sin(t*1.3-6.5),rays:1,level:.8,eye:.2,rings:[[1.2,.7,.6],[13,1.9,.8],[25,-.8,.4],[38,1.6,.75],[52,3.1,.95],[66,.8,.6]],shot:{yaw:.46,back:14,up:2.6,lift:1.6,ahead:7,fov:50,sunUp:100,sun:-.34}})`);
await shot('home',`scene({W:1800,H:1200,w:0,z:-300,t:6.6,n:6,dz:1,show:1,side:0,rays:.6,bars:false,free:t=>.8,level:.8,shot:{yaw:.6,back:16.5,up:3.4,lift:2.4,ahead:-1.5,sunUp:140,sun:-.44}})`);
await shot('share',`scene({W:1200,H:630,pr:1,w:0,z:-300,t:6.2,n:1,side:380,pad:0,shot:{yaw:.62,back:12,up:3,lift:1.5,ahead:4.4,sunUp:120,sun:-.5}})`);
{const d=await p.evaluate(()=>share());fs.writeFileSync(root+'/public/share.jpg',Buffer.from(d.split(',')[1],'base64'))}
await p.setContent(`<style>body{margin:0}</style>`+fs.readFileSync(root+'/public/icon.svg','utf8').replace('<svg','<svg id=i width=512 height=512'));for(const n of [180,192,512]){await p.evaluate(n=>{i.setAttribute('width',n);i.setAttribute('height',n)},n);await p.locator('#i').screenshot({path:root+`/public/icon-${n}.png`})}
await b.close();s.close();
