import {chromium} from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
export const root=path.resolve(import.meta.dirname,'..');const ty={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',json:'application/json',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',webmanifest:'application/manifest+json',mp4:'video/mp4',mp3:'audio/mpeg'};
export async function open(W=390,H=844,url='/?test',port=8124,dpr=1){
const s=http.createServer((q,r)=>{let f=path.join(root,'dist',decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':ty[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(port);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const cx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:dpr,hasTouch:W<700});const pg=await cx.newPage();pg.on('console',m=>['error','warning'].includes(m.type())&&!/ReadPixels|GPU stall|favicon|404/.test(m.text())&&console.log('LOG',m.text().slice(0,500)));pg.on('pageerror',e=>console.log('ERR',e.message.slice(0,300),(e.stack||'').slice(0,300)));
await pg.goto('http://localhost:'+port+url);await pg.waitForFunction(()=>window.choirbird?.landing,null,{timeout:60000});
pg.shot=async(n)=>{await pg.evaluate(()=>{const w=choirbird.world;(w._r||w.render).call(w)});await pg.screenshot({path:root+'/shots/'+n+'.jpg',type:'jpeg',quality:85,timeout:60000})};
pg.lite=()=>pg.evaluate(()=>{const w=choirbird.world;w._r=w.render;let k=0;w.render=function(){};});
pg.end=async()=>{await b.close();s.close()};return pg}
