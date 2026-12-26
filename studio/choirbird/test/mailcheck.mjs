import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import path from 'path';
const R='/home/claude/douzely-media/sites',ty={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2',jpg:'image/jpeg'};
const s=http.createServer((q,r)=>{let f=path.join(R,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':ty[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(8177);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const d of fs.readdirSync(R).filter(x=>!['pardon','tricard'].includes(x)))for(const f of fs.readdirSync(R+'/'+d).filter(x=>x.endsWith('.html'))){const p=await b.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto(`http://localhost:8177/${d}/${f}`,{waitUntil:'load',timeout:30000}).catch(e=>err.push(e.message));await p.waitForTimeout(600);
const m=await p.evaluate(()=>[...document.querySelectorAll('a[href^=mailto]')].map(a=>a.href.slice(7).split('?')[0]));console.log(d+'/'+f,[...new Set(m)].join(' ')||'(made on click)',err.length?'ERR '+err[0].slice(0,120):'');await p.close()}
await b.close();s.close();
