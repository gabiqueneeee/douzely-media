/* ear.js : the microphone. The sound itself is the clock: a second of talk is a second that was really written down.
   Pieces of one second go to Store while people talk; only the last second and a half lives in memory.
   Ear never says "recording" before the first sound has arrived, and never keeps the microphone after stop(). */
(function(root){
'use strict';
const RATE=16000,CHUNK=16000,nav=()=>root.navigator,clock=()=>root.performance.now();
const fail=(m,detail)=>Object.assign(new Error(m),{detail});
const hear={},on=(n,f)=>{(hear[n]=hear[n]||new Set()).add(f);return()=>hear[n].delete(f)},off=(n,f)=>hear[n]&&hear[n].delete(f);
const tell=(n,...a)=>{for(const f of hear[n]||[])try{f(...a)}catch(e){setTimeout(()=>{throw e})}};

let ctx=null,stream=null,src=null,road='',S=null,release=null,lock=null;

/* ---- opening: call it straight from a tap ---- */
async function open(){
  if(S&&S.on)throw fail('recording');
  if(root.Play)root.Play.rest();
  const before=shut();                                   /* its first half is immediate; waiting for the rest would lose the touch */
  const md=nav().mediaDevices,C=root.AudioContext||root.webkitAudioContext;
  if(!md||!md.getUserMedia||!C)throw fail('none',root.isSecureContext===false?'insecure':'browser');
  try{if(nav().audioSession)nav().audioSession.type='play-and-record'}catch(e){}
  const c=ctx=new C();Ear.opened=clock();{const p=c.resume();if(p&&p.catch)p.catch(()=>{})}   /* must happen inside the touch */
  const plain={echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:1};let s;
  const asked=md.getUserMedia({audio:plain});asked.catch(()=>{});wakeLock();   /* iPhones give the screen lock only during the touch, not after the permission box */
  try{
    try{s=await asked}
    catch(e){if(e.name==='OverconstrainedError'||e.name==='TypeError')s=await md.getUserMedia({audio:true});else throw e}
    await before;
  }catch(e){if(ctx===c)await shut();const n=e.name;
    if(n==='NotFoundError'||n==='OverconstrainedError'||n==='DevicesNotFoundError')throw fail('none',n);
    throw fail('refused',n==='NotReadableError'||n==='AbortError'?'busy':n)}
  if(ctx!==c){s.getTracks().forEach(t=>t.stop());throw fail('refused','closed')}      /* closed while the question was on screen */
  stream=s;
  if(c.state!=='running')await Promise.race([c.resume().catch(()=>{}),wait(1500)]);
  src=c.createMediaStreamSource(s);road='script';
  if(c.audioWorklet&&root.AudioWorkletNode&&!Ear.avoidWorklet)try{await Promise.race([c.audioWorklet.addModule(Ear.worklet),wait(4000).then(()=>{throw 0})]);road='worklet'}catch(e){road='script'}
  if(ctx!==c)throw fail('refused','closed');
  return info()}
const wait=ms=>new Promise(r=>setTimeout(r,ms));

async function shut(){
  const c=ctx,s=stream;ctx=stream=null;if(src)try{src.disconnect()}catch(e){}src=null;
  if(c)try{if(nav().audioSession)nav().audioSession.type='auto'}catch(e){}
  if(s)s.getTracks().forEach(t=>{t.onmute=t.onunmute=t.onended=null;t.stop()});
  try{lock&&lock.release()}catch(e){}lock=null;
  if(c){c.onstatechange=null;try{if(c.state!=='closed')await Promise.race([c.close(),wait(800)])}catch(e){}}}

/* Two roads from the microphone to `block`. The second is old, and works everywhere the first does not. */
function wire(which,block,done){
  const c=ctx,mute=c.createGain();mute.gain.value=0;mute.connect(c.destination);let node;   /* Safari only runs what leads to the loudspeaker: lead there, silently */
  if(which==='worklet'){
    node=new root.AudioWorkletNode(c,'pardon-down',{numberOfInputs:1, numberOfOutputs:1,channelCount:1,channelCountMode:'explicit'});
    node.port.onmessage=e=>e.data.end?done():block(e.data.pcm,e.data.total,e.data.time);
    node.flush=()=>node.port.postMessage('end');
  }else{
    node=c.createScriptProcessor(4096,1,1);let t0=0,len=0;
    const d=new root.Down(c.sampleRate,(pcm,total,k)=>block(pcm,total,t0-(len-1-k)/c.sampleRate));
    node.onaudioprocess=e=>{const x=e.inputBuffer.getChannelData(0);t0=c.currentTime;len=x.length;d.push(x)};
    node.flush=()=>{node.onaudioprocess=null;d.out(len-1);done()};
  }
  src.connect(node);node.connect(mute);
  node.undo=()=>{try{src&&src.disconnect(node)}catch(e){}try{node.disconnect(); mute.disconnect()}catch(e){}if(node.port)node.port.onmessage=null; node.onaudioprocess=null};
  return node}

/* ---- recording ---- */
/* id: a take, a try or a said made with Store.save. If it already holds sound, the talk goes on after it.
   max: seconds after which it stops by itself (event 'cut', why 'max'); two hours if nothing is said, 60 s for a try. */
async function start(id,{max}={}){
  if(S&&S.on)throw fail('recording');
  if(!ctx||!stream||!stream.getAudioTracks().some(t=>t.readyState==='live'))throw fail('shut');
  const row=await root.Store.get(id);if(!row)throw fail('gone',id);
  const old=S&&S.id===id?S:null;if(old){await old.queue;if(old.wait.length)throw fail('full')}
  const t=await root.Store.tail(id),kind=id.split('-')[0];
  const s=S={id,on:false,cut:null,row,n:t.n,base:t.pos, count:t.pos,total:0,time:0,first:0,lastAt:0,pend:[], have:0,dbs:null,used:0,
    meter:root.Find.meter(),live:root.Find.live(), loud:root.Find.loudness(),queue:Promise.resolve(), wait:[],max:max||(kind==='try'?60:7200),full:false,
    range:new root.Find.Hist(),heard:t.pos>0,asked:0,zeros:0,known:t.pos===0};
  Ear.id=id;s.dbs=new Uint8Array(4096);
  if(old&&old.known){s.dbs=old.dbs;s.used=old.used;s.loud=old.loud;s.known=true}
  await hold(id);
  try{
    if(road==='worklet'){await begin(s,'worklet',2500).catch(async()=>{s.node.undo();road='script';await begin(s,'script',2500)})}
    else await begin(s,'script',3000);
  }catch(e){s.node&&s.node.undo();await shut();letGo();s.on=false;if(!t.pos){S=null;Ear.id=null}else{s.cut='lost'}throw fail('none','silent')}
  await root.Store.save({id,done:false}).catch(()=>{});
  watch(s);wakeLock();return{second:s.base/RATE,road}}

function begin(s,which,ms){
  return new Promise((ok,no)=>{const t=setTimeout(no,ms);
    s.node=wire(which,(pcm,total,time)=>{if(S!==s||s.closed)return;
      if(!s.on){clearTimeout(t);s.on=true;s.first=clock();s.t0=time;
        if(s.count>0)add(s,new Int16Array(6400));        /* .4 s of silence where the talk was interrupted: a clean place to begin again */
        s.base=s.count;ok()}
      s.total=total;s.time=time;s.lastAt=clock();add(s,pcm)},()=>s.flushed&&s.flushed())})}

function add(s,pcm){
  const db=s.meter(pcm);s.loud.push(pcm);
  if(s.used+db.length>s.dbs.length){const b=new Uint8Array(s.dbs.length*2);b.set(s.dbs);s.dbs=b}
  const at=s.count/RATE,from=s.used;
  for(let i=0;i<db.length;i++){const q=Math.max(0,Math.min(255,Math.round((db[i]+100)*2)));s.dbs[s.used++]=q;
    s.zeros=db[i]<-96?s.zeros+1:0;if(!s.heard&&db[i]>-96)s.range.add(db[i]); tell('level',s.live(db[i]),at+(i+1)*.02)}
  s.count+=pcm.length;s.pend.push(pcm);s.have+=pcm.length;s.db0=s.db0===undefined?from:s.db0;
  if(s.have>=CHUNK)write(s);
  if(s.on&&s.first){silence(s);if((s.count-s.base)/RATE>=s.max&&!s.cut)cut(s,'max')}}

/* Nothing but the room for six seconds at the start, or a microphone that gives pure zeros: say it, and say when it is over. */
function silence(s){
  const t=(s.count-s.base)/RATE;
  if(!s.heard && t>1 && s.range.n>40 && s.range.q(.95)>root.Find.VOICE.top && s.range.q(.95)-s.range.q(.05)>root.Find.VOICE.range){s.heard=true; if(s.asked)tell('heard',t);s.asked=0}
  if(!s.asked&&((!s.heard&&t>=6)||s.zeros>500)){s.asked=1;s.heard=false;s.range=new root.Find.Hist();tell('quiet',s.count/RATE)}}

/* The last second goes to storage. If the phone is full, the reserve is given up piece by piece; with the last piece we stop and save. */
function write(s,strict){
  if(!s.have)return s.queue;
  let len=s.have-s.have%320;const pcm=new Int16Array(len);let o=0;for(const p of s.pend){const k=Math.min(p.length,len-o);pcm.set(k===p.length?p:p.subarray(0,k),o);o+=k}
  const piece={n:s.n++,pos:s.count-s.have,pcm,db:s.dbs.slice(s.db0,s.db0+len/320)};
  if(s.have-len){s.count-=s.have-len}                    /* less than 20 ms, only at the very end */
  s.pend=[];s.have=0;s.db0=undefined;s.wait.push(piece);
  return s.queue=s.queue.then(()=>drain(s,strict||piece.n%5===4))}
async function drain(s,strict){
  while(s.wait.length){const w=s.wait[0];
    try{await root.Store.put(s.id,w.n,w.pos,w.pcm,w.db,strict);s.wait.shift();s.kept=(w.pos+w.pcm.length)/RATE}
    catch(e){
      if(e.message==='gone'){s.wait=[];s.gone=true;return}
      const left=s.full?-1:await root.Store.release().catch(()=>-1);
      if(left>0){tell('low',left*60);continue}           /* the phone is full, the reserve is not: people may finish their sentence */
      if(!s.full){s.full=true;setTimeout(()=>cut(s,'full'),0);if(left===0)continue}
      if((s.tries=(s.tries||0)+1)<4){await wait(200*s.tries);continue}
      s.tries=0;return}}}                                /* still in memory: the next write, or stop(), tries again */

/* ---- everything that can stop a talk ---- */
function watch(s){
  s.tr=stream.getAudioTracks()[0];
  s.tr.onended=()=>cut(s,'lost');
  s.tr.onmute=()=>{clearTimeout(s.muted);s.muted=setTimeout(()=>s.tr.muted&&cut(s, 'call'),900)};s.tr.onunmute=()=>clearTimeout(s.muted);
  if(s.tr.muted)s.tr.onmute();
  ctx.onstatechange=()=>{const c=ctx;if(!c||!s.on)return;if(c.state==='interrupted'||c.state==='closed')cut(s,'call');else if(c.state==='suspended')c.resume().catch(()=>{})};
  let late=0;
  s.timer=setInterval(()=>{if(!s.on)return;
    if(clock()-s.lastAt>1500){if(++late>=2)cut(s,'stalled')}else late=0},500)}     /* twice, so that a page that was merely busy can catch up */

async function cut(s,why){
  if(S!==s||s.cut||s.closing)return;s.cut=why;s.on=false; clearInterval(s.timer);clearTimeout(s.muted);s.closed=true;
  const q=write(s,true);s.node.undo();shut();letGo();const kept=s.count/RATE;
  if(why!=='full')tell('cut',kept,why);
  await q;if(why==='full'||s.full&&!s.told){s.told=true;tell('full',s.wait.length?s.kept||0:kept)}}

/* On a phone, a page that is no longer on the screen shows no red sign: so it must not record. On a computer people look at their slides: it goes on. */
const touch=()=>{try{return root.matchMedia('(pointer: coarse)').matches}catch(e){return false}};
if(root.document){
  root.document.addEventListener('visibilitychange',()=>{const s=S;if(!s||!s.on)return;
    if(root.document.hidden){if(touch())cut(s,'hidden');else write(s,true)}else wakeLock()});
  root.addEventListener('pagehide',()=>{const s=S;if(s&&s.on)cut(s,'hidden')});
}

/* Straight from a tap: opens the microphone again and goes on after the last word that was kept. */
async function resume(){const s=S;if(!s||!s.cut)throw fail('nothing');const id=s.id,mic=open();mic.catch(()=>{});
  await s.queue;if(s.full){s.tries=0;await drain(s,true);const r=await root.Store.room(30);if(s.wait.length||!r.ok){await shut();throw fail('full')}s.full=s.told=false}
  await mic;return start(id,{max:s.max})}

/* Ends for good, closes the microphone, gives the finished row: {id, seconds, env, pauses, ...}. */
async function stop(){
  const s=S;if(!s)return null;if(s.closing)return s.closing;
  return s.closing=(async()=>{
    if(!s.on)s.closed=true;
    if(s.on){await new Promise(ok=>{s.flushed=ok;s.node.flush();setTimeout(ok, 500)});s.on=false;s.closed=true;clearInterval(s.timer); clearTimeout(s.muted);s.node.undo();await shut()}
    write(s,true);await s.queue;if(s.wait.length)await drain(s,true);letGo();
    try{
      if(s.gone)return null;
      if(!s.wait.length&&s.known)return await root.Store.finish(s.id,{db:s.dbs.subarray(0,Math.floor(s.count/320)), samples:s.count,loud:s.loud.value,peak:s.loud.peak});
      return await root.Store.finish(s.id)}
    finally{if(S===s){S=null;Ear.id=null}}})()}

/* The second being recorded at this instant, or at the instant of the touch if you give the event. */
function now(ev){const s=S;if(!s)return 0;if(!s.on)return s.count/RATE;
  const more=ctx?Math.max(0,Math.min(.6,ctx.currentTime-s.time)):0;return Math.max(0,s.count/RATE+more-late(ev))}
function late(ev){const t=ev&&ev.timeStamp;if(!t)return 0;const d=(clock()-t)/1000;return d>0&&d<2?d:0}

/* A page being killed frees the lock by itself: that is how Store.lost() knows a dead recording from one that lives in another tab. */
async function hold(id){letGo();if(!nav().locks)return;await new Promise(ok=>{nav().locks.request('pardon:'+id,{ifAvailable:true},()=>{ok();return new Promise(r=>{release=r})}).catch(()=>{});setTimeout(ok,300)})}
function letGo(){if(release)release();release=null}
async function wakeLock(){const c=ctx;if(!c||lock&&!lock.released)return;try{const l=await nav().wakeLock.request('screen');if(ctx===c&&!(lock&&!lock.released))lock=l;else l.release()}catch(e){}}

const info=()=>({rate:ctx?ctx.sampleRate:0,road,state:ctx?ctx.state:'closed', slip:S&&S.on&&S.time?+((S.time-S.t0)-(S.lastAt-S.first)/1000).toFixed(3):0, waiting:S?S.wait.length:0});
const Ear=root.Ear={open,start,now,stop,resume,on,off, info,close:shut,id:null,opened:0,worklet:'worklet.js', avoidWorklet:false,
  get state(){return S?S.cut?'cut':S.on?'on':'starting':ctx&&stream?'open':'shut'},get why(){return S&&S.cut}};
})(typeof window==='undefined'?globalThis:window);
