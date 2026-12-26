// The replay after a song, on a pretend iPhone and a pretend computer, with the faults real devices show.
import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import path from 'path';
const root=path.resolve(import.meta.dirname,'..');const ty={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',webp:'image/webp',mp3:'audio/mpeg',svg:'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,'dist',decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':ty[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(8141);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
const IOS='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
const cases=[['computer',null,''],['iphone, all well',IOS,''],['iphone, microphone refuses to reopen',IOS,'refuse'],['iphone, microphone never answers',IOS,'hang'],['iphone, sound paused by the switch',IOS,'pause'],['computer, sound asleep',null,'asleep']];
let bad=0;
for(const [name,ua,fault] of cases){
 const c=await b.newContext({viewport:{width:390,height:844},...(ua?{userAgent:ua}:{})});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 await p.goto('http://localhost:8141/?test');await p.waitForFunction(()=>window.choirbird?.landing);
 await p.evaluate(()=>{const w=choirbird.world;w.render=()=>{}});
 await p.evaluate(async(fault)=>{const a=choirbird,s=a.sound;await a.micOn();await a.demoVoice();
  const F=a.byId.twinkle;const mk=window.__mk;const song={...F,tune:'C4:1 D4:1 E4:2',chords:'C:4'};a.byId.twinkle=song;
  const k=await window.__parts(song);a.last=k;
  const real=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  if(fault==='refuse')navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('no','NotAllowedError')};
  if(fault==='hang')navigator.mediaDevices.getUserMedia=()=>new Promise(()=>{});
  if(fault==='pause'){const d=s.deaf.bind(s);s.deaf=()=>{d();setTimeout(()=>s.ctx.suspend(),250)}}
  document.documentElement.className='in';a.finish(k,{});if(fault==='asleep')await s.ctx.suspend();
 },fault);
 await p.click('.again');const t0=Date.now();let peak=0,end=false;
 while(Date.now()-t0<14000){const q=await p.evaluate(()=>({n:choirbird.sound.playing.length,st:choirbird.sound.ctx.state,end:!!document.querySelector('.end')}));if(q.n&&q.st==='running')peak++;const h=await p.$('.hearme');if(h){await p.evaluate(()=>{const s=choirbird.sound;delete s.deaf});await h.click().catch(()=>{})}if(Date.now()-t0>1200&&q.end){end=true;break}await p.waitForTimeout(150)}
 let again='';if(end){await p.click('.next').catch(()=>{});again=await p.evaluate(()=>!!document.querySelector('.tabs'))?'then home ok':'STUCK'}
 const ok=end&&peak>4&&!errs.length;bad+=!ok;console.log(ok?'ok   ':'FAULT',name,'| sound heard:',peak>4,'| screen came back:',end,((Date.now()-t0)/1000).toFixed(1)+'s',again,errs.join(' / '));await c.close();
}
await b.close();srv.close();process.exit(bad?1:0);
