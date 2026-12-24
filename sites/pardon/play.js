/* play.js : hearing it again. Reads a few seconds at a time from Store, so twenty minutes cost no more memory than one.
   Every button that plays must call it straight from the tap: iPhones only open the sound during a touch. */
(function(root){
'use strict';
const RATE=16000,LOUD=-19,TOP=.84,FRAME=160;             /* how loud we aim (LUFS), highest peak, 10 ms */
let ctx=null,job=null,made=0;
const fail=(m,detail)=>Object.assign(new Error(m),{detail});

/* Opens the loudspeaker. Synchronous on purpose. Safe to call from any tap to get ready. */
function wake(){
  if(root.Ear&&root.Ear.id&&root.Ear.state!=='cut')throw fail('recording');
  try{if(root.navigator.audioSession)root.navigator.audioSession.type='playback'}catch(e){}   /* heard even with the silent switch on */
  const old=root.Ear?root.Ear.opened||0:0;
  if(ctx&&(ctx.state==='closed'||ctx.state==='interrupted'||made<old)){try{ctx.close()}catch(e){}ctx=null}  /* after the microphone, iPhones may have changed speed */
  if(!ctx){const C=root.AudioContext||root.webkitAudioContext;if(!C)throw fail('none');ctx=new C();made=root.performance.now()}
  if(ctx.state!=='running'){const p=ctx.resume();if(p&&p.catch)p.catch(()=>{})}
  return ctx}

/* ---- loudness: one steady gain for a whole clip, and a soft hand on the rare peaks ---- */
const gain=row=>{const l=row.loud===undefined?LOUD:row.loud,g=10**((LOUD-l)/20);return Math.max(.25,Math.min(16,Number.isFinite(g)?g:1))};
/* Multiplies in place. Where a peak would go over, the gain leans down around it, 25 ms before to 25 ms after: nothing is cut flat. */
function lift(p,g){
  const n=Math.ceil(p.length/FRAME),need=new Float32Array(n),low=new Float32Array(n);let any=false;
  for(let f=0;f<n;f++){let m=0;const e=Math.min(p.length,(f+1)*FRAME);for(let i=f*FRAME;i<e;i++){const v=Math.abs(p[i]);if(v>m)m=v}
    need[f]=m*g>TOP*32767?TOP*32767/m:g;if(need[f]<g)any=true}
  if(!any){for(let i=0;i<p.length;i++)p[i]=Math.round(p[i]*g);return p}
  for(let f=0;f<n;f++){let m=g;for(let k=Math.max(0,f-4);k<=Math.min(n-1,f+4);k++)if(need[k]<m)m=need[k];low[f]=m}
  const mid=f=>{let s=0,c=0;for(let k=Math.max(0,f-3);k<=Math.min(n-1,f+3);k++){s+=low[k];c++}return s/c};
  let a=mid(0),b=a;for(let f=0;f<n;f++){b=f+1<n?mid(f+1):a;const e=Math.min(p.length,(f+1)*FRAME);for(let i=f*FRAME;i<e;i++)p[i]=Math.round(p[i]*(a+(b-a)*(i-f*FRAME)/FRAME));a=b}
  return p}
const fade=(p,n=240)=>{n=Math.min(n,p.length>>1);for(let i=0;i<n;i++){const k=.5-.5*Math.cos(Math.PI*i/n);p[i]*=k;p[p.length-1-i]*=k}return p};
const measure=p=>{const m=root.Find.loudness();m.push(p);return{loud:m.value,peak:m.peak}};

/* ---- from 16 kHz to the phone's own speed, without a seam between pieces ---- */
const gcd=(a,b)=>b?gcd(b,a%b):a,tables={},HALF=12;
function table(sr){if(tables[sr])return tables[sr];const g=gcd(sr,RATE),den=sr/g,num=RATE/g,K=new Float32Array(den*2*HALF);
  for(let p=0;p<den;p++){let s=0;for(let i=0;i<2*HALF;i++){const x=i-HALF+1-p/den,w=.5+.5*Math.cos(Math.PI*Math.max(-1, Math.min(1,x/HALF))),v=w*(x?Math.sin(Math.PI*x*.97)/(Math.PI*x):.97); K[p*2*HALF+i]=v;s+=v}
    for(let i=0;i<2*HALF;i++)K[p*2*HALF+i]/=s}
  return tables[sr]={K,den,num}}
/* p holds `head` samples before the piece. Fills out[] for output samples first.. of the whole clip. */
function up(p,head,out,first,sr,base){
  const {K,den,num}=table(sr),L=2*HALF;
  for(let m=0;m<out.length;m++){const t=(first+m)*num,i=Math.floor(t/den),f=(t-i*den)*L;let s=0,j=i-base+head-HALF+1;
    for(let k=0;k<L;k++,j++)s+=K[f+k]*(j>=0&&j<p.length?p[j]:0);out[m]=s/32768}}

/* ---- the player: read(a,b) gives samples a..b (16 kHz, counted from the start of the clip) ---- */
/* Somebody listens for twenty minutes without touching: the screen must not go to sleep. Asked during the touch, given back at the end. */
let awake=0,lock=null;
async function stay(){awake++;if(lock&&!lock.released)return;try{const l=await root.navigator.wakeLock.request('screen');if(awake&&!(lock&&!lock.released))lock=l;else l.release()}catch(e){}}
const sleep=()=>{if(--awake<=0){awake=0;try{lock&&lock.release()}catch(e){}lock=null}};
const held=f=>async(...a)=>{wake();stay();try{return await f(...a)}finally{sleep()}};

function run(read,total,where,on){
  const c=wake();if(job)job.end('stopped');
  return new Promise((ok,no)=>{
    const sr=c.sampleRate,all=Math.floor(total*sr/RATE),STEP=Math.round(sr*2),nodes=new Set(),marks=[];
    let next=0,when=0,over=false,timer=0,tickId=0,lastAt=0;const T0=root.performance.now();
    const at=()=>{const t=c.currentTime-Math.min(.4,c.outputLatency||c.baseLatency||0);let r=lastAt;
      for(const m of marks)if(t>=m.when)r=Math.min(m.from+(t-m.when)*sr,m.to);return lastAt=Math.max(lastAt,r)};
    const me=job={
      now:()=>where(at()/sr),
      end(why){if(over)return;const a=why==='end'?all:at();over=true;clearTimeout(timer); clearTimeout(tickId);root.cancelAnimationFrame&&root.cancelAnimationFrame(tickId); c.removeEventListener('statechange',seen);
        for(const n of nodes)try{n.onended=null;n.stop();n.disconnect()}catch(e){}
        if(job===me)job=null;Play.last=where(a/sr);ok({at:where(a/sr).second,why})}};
    const seen=()=>{if(over)return;if(c.state==='interrupted' || c.state==='closed' || (c.state==='suspended' && marks.length && c.currentTime>marks[0].when))me.end('cut')};
    c.addEventListener('statechange',seen);
    const feed=async()=>{
      try{
        while(!over&&next<all&&(when-c.currentTime<4||!marks.length)){
          const first=next,n=Math.min(STEP,all-first),a=Math.floor(first*RATE/sr), b=Math.ceil((first+n)*RATE/sr),h=Math.min(a,1600);
          const p=await read(a-h,Math.min(total,b+1600));if(over)return;
          const B=c.createBuffer(1,n,sr);up(p,h,B.getChannelData(0),first,sr,a);
          if(when<c.currentTime+.03)when=Math.ceil((c.currentTime+.06)*sr)/sr;       /* first piece, or the phone was too slow */
          const s=c.createBufferSource();s.buffer=B;s.connect(c.destination);s.start(when);nodes.add(s);
          const end=first+n>=all;s.onended=()=>{nodes.delete(s);s.disconnect();if(end)me.end('end')};
          marks.push({when,from:first,to:first+n});if(marks.length>8)marks.shift();when+=n/sr;next+=n}
        if(!over&&next>=all&&c.currentTime>when+1)me.end('end');                      /* never wait for ever */
      }catch(e){if(!over){no(e);me.end('cut')}return}
      if(!marks.some(m=>c.currentTime>=m.when)&&root.performance.now()-T0>3000)return me.end('cut');   /* the sound never opened */
      if(!over)timer=setTimeout(feed,300)};
    const show=()=>{if(over)return;const x=at();if(marks.length&&c.currentTime>=marks[0].when){const w=where(x/sr);if(on)try{on(w.second,w.part)}catch(e){setTimeout(()=>{throw e})}}
      tickId=root.document && !root.document.hidden && root.requestAnimationFrame?root.requestAnimationFrame(show):setTimeout(show, 250)};
    if(!all){me.end('end');return}
    feed();show()})}

/* Plays a take (or a try, or a said) from one second to another. onSecond(second) on every drawn frame.
   Ends with {at, why}: 'end', 'stopped' (stop() or another play), 'cut' (call, locked screen, or no touch). */
async function take(id,from=0,to=Infinity,onSecond){
  wake();const row=await root.Store.get(id);if(!row)throw fail('gone',id);
  from=Math.max(0,from||0);to=Math.min(to===null||to===undefined?Infinity:to,row.seconds);
  const a=Math.round(from*RATE),total=Math.max(0,Math.round(to*RATE)-a),short=total<60*RATE;let all=null,g=gain(row);
  if(short){all=await root.Store.sound(id,from,to);const m=measure(all);lift(all,m.loud<-55?g:gain(m));fade(all)}
  return run(short?(x,y)=>all.subarray(x,y):async(x,y)=>{const h=Math.min(a+x,1600)-Math.min(a+x,1600)%FRAME;const p=await root.Store.sound(id,(a+x-h)/RATE,(a+y+1600)/RATE);lift(p,g);return p.subarray(h,h+y-x)},
    total,s=>({second:Math.min(to,from+s),part:kindOf(id)}),onSecond&&(s=>onSecond(s)))}
const kindOf=id=>String(id).split('-')[0];

/* Before and after in one piece: the moment as it was, one second of silence, the second try. Same loudness. */
const GAP=1;
async function mix(moment,tryId){
  const S=root.Store,m=await S.get(typeof moment==='object'?moment.id:moment);if(!m)throw fail('gone');
  let y;if(tryId)y=await S.get(tryId);else{const l=(await S.tries(m.id)).filter(t=>t.done&&t.seconds>0);
    y=l.filter(t=>t.answer==='clear').pop()||l.pop()}
  if(!y)throw fail('no try',m.id);
  const P=y.pauses||[],a0=P.length&&P[0][0]<=.02?Math.max(0, P[0][1]-.3):0,z=P[P.length-1],a1=z&&z[1]>=y.seconds-.1&&z[0]>a0+.5?Math.min(y.seconds, z[0]+.4):y.seconds;
  const A=await S.sound(m.take,m.from,m.to),B=await S.sound(y.id,a0,a1),ma=measure(A),mb=measure(B);
  let want=LOUD;for(const v of [ma,mb])if(v.loud>-60)want=Math.min(want,v.loud+24);want=Math.max(want,-28);   /* a whisper is not blown up without end: the other one comes down to meet it */
  for(const [p,v] of [[A,ma],[B,mb]]){lift(p,Math.min(24,10**((want-Math.max(-60,v.loud))/20)));fade(p)}
  const g=GAP*RATE,pcm=new Int16Array(A.length+g+B.length);pcm.set(A,0);pcm.set(B,A.length+g);
  return{pcm,from:m.from,start:a0,before:A.length/RATE, after:(A.length+g)/RATE,seconds:pcm.length/RATE, try:y.id}}
/* onSecond(second, part): part 'before' (second of the take), 'gap', 'after' (second of the try). */
async function both(moment,onSecond,tryId){
  wake();const x=await mix(moment,tryId);
  return run((a,b)=>x.pcm.subarray(a,b),x.pcm.length,s=>s<x.before?{second:x.from+s, part:'before'}:s<x.after?{second:x.from+x.before, part:'gap'}:{second:x.start+s-x.after,part:'after'}, onSecond)}
/* The same thing as a file. WAV, because it opens on every phone, computer and chat; about 1 MB for half a minute. */
async function file(moment,tryId){const x=await mix(moment,tryId);return new Blob([root.Find.header(x.pcm.length),x.pcm],{type:'audio/wav'})}

const Play=root.Play={wake,take:held(take),both:held(both),file,mix,gain,lift,measure,last:null,
  stop(){if(job)job.end('stopped')},
  rest(){Play.stop();if(ctx)try{ctx.close()}catch(e){}ctx=null},   /* the loudspeaker makes way for the microphone */
  /* The second being heard right now, for a tap while listening. Give the event: a busy phone delivers taps late. */
  now(ev){const p=job?job.now():Play.last;return p?Math.max(0,p.second-late(ev)):0},
  get playing(){return!!job}};
function late(ev){const t=ev&&ev.timeStamp;if(!t)return 0;const d=(root.performance.now()-t)/1000;return d>0&&d<2?d:0}
Play.late=late;
})(typeof window==='undefined'?globalThis:window);
