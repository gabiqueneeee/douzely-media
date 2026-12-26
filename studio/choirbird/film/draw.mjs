// node draw.mjs stills t1 t2 ...  |  node draw.mjs film from to out.mp4
import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import path from 'path';import {spawn} from 'child_process';const root='/home/claude/biz/choirbird';const [mode,...a]=process.argv.slice(2);const port=8200+Math.floor(Math.random()*500);
const s=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{html:'text/html',js:'text/javascript'}[q.url.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(port);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(`http://localhost:${port}/film/film.html`);await p.waitForFunction(()=>document.title==='ready');
const from=mode==='film'?+a[0]:0;const shoot=()=>p.screenshot({type:'jpeg',quality:93});
if(mode==='stills'){let i=0;const last=Math.max(...a.map(Number))*30;const r=await p.evaluate(()=>{const w=window.w;w._r=w.render});await p.evaluate(()=>{w.render=()=>{}});for(const t of a.map(Number)){const f=Math.round(t*30);await p.evaluate(([i,f])=>{for(let k=i;k<=f;k++)frame(k);w._r.call(w)},[i,f]);i=f+1;fs.writeFileSync(`${root}/film/st_${String(t).padStart(5,'0')}.jpg`,await shoot())}}
else{const to=+a[1];const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','16','-preset','veryfast','-pix_fmt','yuv420p','-r','30',a[2]+'.part.mp4'],{stdio:['pipe','inherit','inherit']});
 // run silently up to the first picture so everything is where it should be
 if(from>0)await p.evaluate(f=>{const q=w.render;w.render=()=>{};for(let k=Math.max(0,f-900);k<f;k++)frame(k);w.render=q},from);
 for(let i=from;i<to;i++){await p.evaluate(i=>frame(i),i);const d=await shoot();if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r));if(i%150===0)console.log(i,to,new Date().toISOString().slice(11,19))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));fs.renameSync(a[2]+'.part.mp4',a[2])}
await b.close();s.close();
