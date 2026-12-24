/* find.js : finds the sentence. Numbers in, numbers out: no sound, no page, no storage. All times in seconds. */
(function(root){
'use strict';
const RATE=16000,HZ=50,FRAME=RATE/HZ;                    /* one loudness value every 20 ms */

/* Loudness meter in dB, fed piece by piece. A gentle high-pass first: the rumble of a table, a fan or traffic is not a voice. */
function meter(){
  const w=2*Math.PI*200/RATE,c=Math.cos(w),a=Math.sin(w)/1.414, A=1+a,b0=(1+c)/2/A,b1=-(1+c)/A,a1=-2*c/A,a2=(1-a)/A;
  let x1=0,x2=0,y1=0,y2=0,sum=0,n=0;
  return pcm=>{
    const out=[];
    for(let i=0;i<pcm.length;i++){
      const x=pcm[i]/32768,y=b0*x+b1*x1+b0*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;sum+=y*y;
      if(++n===FRAME){out.push(10*Math.log10(sum/FRAME+1e-10));sum=0;n=0}
    }
    return out};
}
const envelope=pcm=>Float32Array.from(meter()(pcm));

/* A histogram of loudness, .5 dB per step, that can also forget. */
const BINS=202,bin=e=>Math.max(0,Math.min(BINS-1,Math.round((e+100)*2)));
class Hist{
  constructor(){this.h=new Float64Array(BINS);this.n=0}
  add(e,k=1){this.h[bin(e)]+=k;this.n+=k}
  q(p){let s=0;const t=p*this.n;for(let i=0;i<BINS;i++){s+=this.h[i];if(s>t)return i/2-100}return 0.5}
}
const smooth=env=>{const n=env.length,s=new Float32Array(n);
  for(let i=0;i<n;i++)s[i]=(env[i?i-1:0]+env[i]+env[i<n-1?i+1:i])/3;return s};

/* Where silence ends, around each second: the room changes during a talk, and people move. */
/* Tuned on the "a" talks of _test, then checked on the "b" talks. */
const K={
  PAD:.3,ROOM:.75,        /* begin up to .3 s before the voice is loud (soft first letters), inside the silence */
  BACK:4.3,COUNT:.3,      /* go back 4.3 s of speech; a silence counts for .3 s at most, however long it was */
  FAR:.08,TOP:.8,         /* a silence .08 s longer is worth beginning one second earlier; above .8 s all are equal */
  MORE:1.3,               /* somebody who never stops: aim this much earlier */
  MAX:12,                 /* never look further back than this */
  BEND:13,                /* the bigger, the less the drawing shows small changes of loudness */
  LOW:.2,HIGH:.1};        /* silence ends at 20% of the way from room to voice in a noisy room, 30% in a quiet one */
const WIDE=30,memo=new WeakMap();
function ground(env){
  let g=memo.get(env);if(g)return g;
  const s=smooth(env),n=s.length,all=new Hist();for(const v of s)all.add(v);
  const top=all.q(.9),deep=top-45;                       /* pure digital silence must not count as a very quiet room */
  const f=v=>v<deep?deep:v,loud=new Hist();
  const H=new Hist(),R=WIDE*HZ,thr=new Float32Array(n);let a=0,b=0,lo=0,hi=0,t=0;
  for(let i=0;i<n;i++){
    if(i%HZ===0){
      const A=Math.max(0,Math.min(i-R,n-2*R)),B=Math.min(n,Math.max(i+R,2*R));
      while(b<B)H.add(f(s[b++]));while(a<A)H.add(f(s[a++]),-1);
      lo=H.q(.05);hi=Math.max(H.q(.9),top-15);t=lo+Math.max(2.5, Math.min(hi-lo,60)*(K.LOW+K.HIGH*Math.min(1,(hi-lo)/45)))}
    thr[i]=t;if(s[i]>=t)loud.add(s[i])}
  g={s,thr,lo:Math.max(deep,all.q(.05)),hi:loud.n?loud.q(.99):top,top};memo.set(env,g);return g}

/* 0 = this room when nobody speaks, 1 = this voice at its loudest. What the drawing needs.
   Bent so that a syllable 6 dB softer than the loudest gives about .6 in any room: otherwise every loop has the same height. */
const bend=(e,lo,hi)=>{const r=Math.max(6,hi-lo),x=Math.max(0,Math.min(1,(e-lo)/r));return Math.max(.02,Math.pow(x,Math.max(1,r/K.BEND)))};
function level01(env){
  const {s,thr,lo,hi}=ground(env),o=new Float32Array(env.length);
  for(let i=0;i<o.length;i++)o[i]=s[i]<thr[i]?0:bend(s[i],lo,hi);
  return round(o)}
/* One hump per syllable: about .1 s of smoothing, silences stay silent. */
const round=o=>{const n=o.length,r=new Float32Array(n);for(let i=0;i<n;i++)if(o[i]){let v=0,w=0;for(let k=-2;k<=2;k++)if(o[i+k]!==undefined){v+=o[i+k]*(3-Math.abs(k));w+=3-Math.abs(k)}r[i]=v/w}return r};

/* Silences of `min` seconds or more. A click or a dropped pen inside a silence does not cut it. */
function pauses(env,min=.3){
  const {s,thr}=ground(env),n=s.length,raw=[];let from=-1;
  for(let i=0;i<=n;i++){const q=i<n&&s[i]<thr[i];if(q&&from<0)from=i;if(!q&&from>=0){raw.push([from,i]);from=-1}}
  const out=[];
  for(const p of raw){const l=out[out.length-1];
    if(l&&p[0]-l[1]<=3&&l[1]-l[0]>=4&&p[1]-p[0]>=4)l[1]=p[1];else out.push([p[0],p[1]])}
  return out.filter(p=>p[1]-p[0]>=min*HZ-1e-6).map(p=>[p[0]/HZ,p[1]/HZ])}

/* Every place where a sentence could begin: short silences too, and, for somebody who never stops,
   the softest instant of each stretch of a few seconds. Same shape as pauses. */
function breaths(env){
  const {s}=ground(env),list=pauses(env,.1),out=[],end=env.length/HZ,GAP=5;let last=0;
  const fill=(a,b)=>{while(b-a>GAP){let best=1e9,at=0;
      for(let i=Math.round((a+2)*HZ);i<(a+GAP)*HZ&&i<s.length;i++){const v=(s[i-1]+s[i]+(s[i+1]??s[i]))/3;if(v<best){best=v;at=i}}
      out.push([at/HZ-.02,at/HZ+.02]);a=at/HZ}};
  for(const p of list){fill(last,p[0]);out.push(p);last=p[1]}
  fill(last,end);return out}

const start=p=>Math.max(0,p[1]-Math.min(K.PAD,(p[1]-p[0])*K.ROOM));  /* soft first letters live just before the voice is loud */

/* at: the second of the tap. list: breaths (best) or pauses. Gives {from,to}, or the first phrase if nothing had been said yet.
   People react late, so go back 4.3 s of SPEECH: a long silence hardly counts. Then begin at a real pause. */
function clip(at,list,end=Infinity){
  at=Math.max(0,Math.min(+at||0,end));
  const first=list.length&&list[0][0]<=.02?list[0][1]:0;
  if(at<=first+.15){                                    /* before the first word */
    const from=Math.max(0,first-K.PAD),stop=list.find(p=>p[0]>first+1&&p[1]-p[0]>=.3)||[Math.min(end, first+8)];
    return{from,to:Math.min(end,from+12,stop[0]+.1)}}
  let left=K.BACK,t=at,i=list.length-1;
  while(i>=0&&list[i][0]>=at)i--;
  for(;i>=0&&left>0;i--){
    const [a,b]=list[i],e=Math.min(b,t),talk=t-e;
    if(talk>=left)break;
    left-=talk;const hush=Math.min(K.COUNT,e-a);
    if(hush>=left){t=e-left;left=0;break}
    left-=hush;t=a}
  const target=Math.max(first,t-left);
  const from=pick(target,list);
  for(let k=list.length-1;k>=0;k--){const p=list[k];     /* never replay a long emptiness: keep the side the person was lost on */
    if(p[1]-p[0]>4&&p[0]>from&&p[1]<=at)return at-p[1]>=2?{from:start(p),to:finish(at,start(p),list,end)}:{from,to:p[0]+.15}}
  return{from,to:finish(at,from,list,end)}}

/* The place to begin, at or before `target`: a long silence is worth going back a little further for. */
function pick(target,list,again){
  let best=null,top=-1e9;
  for(const p of list){
    if(p[1]>target+.05)break;
    if(p[1]<target-K.MAX)continue;
    const v=Math.min(K.TOP,p[1]-p[0])-K.FAR*(target-p[1]);
    if(v>=top){top=v;best=p}}
  if(!again&&(!best||best[1]-best[0]<.15))return pick(Math.max(0,target-K.MORE),list,true);   /* somebody who never stops: aim earlier */
  if(best)return start(best);
  const first=list.length&&list[0][0]<=.02?list[0]:null;
  return target<K.MAX?(first?start(first):0):Math.max(0,target-3)}

/* Stop where a phrase stops, near the tap; never far after it. */
function finish(at,from,list,end){
  for(const p of list){
    if(p[1]-p[0]<.15)continue;
    if(p[0]<=at&&p[1]>=at-.7&&p[0]>from+1)return Math.min(end,p[0]+.15);
    if(p[0]>at&&p[0]<at+1.5&&p[0]>from+1)return Math.min(end,p[0]+.15)}
  return Math.min(end,at+.3)}

/* Clips that overlap, or that are less than 2 s apart, are one moment. Input: [{from,to,taps?}]. A moment stays under 30 s. */
const NEAR=2,LONG=30;
function join(clips){
  const out=[];
  for(const c of clips.map(c=>({...c,taps:[...(c.taps||[])]})).sort((a,b)=>a.from-b.from||a.to-b.to)){
    const l=out[out.length-1];
    if(l&&c.from-l.to<NEAR){
      if(Math.max(l.to,c.to)-l.from<=LONG||c.to-l.to<1){l.to=Math.max(l.to, Math.min(c.to,l.from+LONG));l.taps.push(...c.taps); continue}
      if(c.from<l.to)c.from=l.to}
    out.push(c)}
  return out}

/* Taps [{id,at}] -> clips, joined. Taps in quick succession are one gesture: the first one says where. */
function moments(taps,list,end=Infinity){
  const out=[];let first=-9,prev=-9;
  for(const t of [...taps].sort((a,b)=>a.at-b.at)){const c={...clip(t.at,list,end),taps:[t.id]},l=out[out.length-1];
    if(l&&t.at-prev<2&&t.at-first<6){if(c.from<=l.to)l.to=Math.max(l.to, c.to);l.taps.push(t.id)}else{out.push(c);first=t.at}
    prev=t.at}
  return join(out)}

/* One real pause earlier, and at least a second and a half more to hear. */
function earlier(c,list){
  let at=null;for(const p of list){if(start(p)>c.from-1.5)break;if(p[1]-p[0]>=.3&&start(p)>=c.from-14)at=start(p)}
  if(at===null)for(const p of list){if(start(p)>c.from-1.5)break;if(start(p)>=c.from-8)at=start(p)}
  return{...c,from:at===null?Math.max(0,c.from-4):at}}

/* Loudness while the talk is going on: same scale as level01, but it can only know the past, so its first seconds are a guess. */
function live(){
  const H=new Hist(),V=new Hist();let a=-60,b=-60,lo=-62,hi=-26,thr=-52,n=0;
  return e=>{
    const s=(a+b+e)/3;a=b;b=e;n++;
    if(e>-92)H.add(s);if(s>=thr)V.add(s);
    if(n%10===0&&H.n>25){const w=Math.min(1,H.n/200),l=H.q(.05),h=H.q(.9),r=Math.max(0,h-l);
      lo=l*w+Math.min(l,-55)*(1-w);thr=lo+Math.max(2.5, Math.min(r,60)*(K.LOW+K.HIGH*Math.min(1,r/45))); hi=(V.n>25?V.q(.99):h)*w+Math.max(h,-30)*(1-w)}
    return s<thr?0:bend(s,lo,hi)}}

/* How loud a voice sounds, close to the broadcast rule (EBU R128): blocks of .4 s, the silent ones left out. Feed it pieces. */
function loudness(){
  const N=6400,H=1600,q=[];let hp=null,sum=0,n=0,peak=0;const last=[];
  const w=2*Math.PI*60/RATE,c=Math.cos(w),a=Math.sin(w)/1.414, A=1+a,b0=(1+c)/2/A,b1=-(1+c)/A,a1=-2*c/A,a2=(1-a)/A; let x1=0,x2=0,y1=0,y2=0,p1=0;
  return{
    push(pcm){for(let i=0;i<pcm.length;i++){const x=pcm[i]/32768,v=x<0?-x:x;if(v>peak)peak=v;
        const y=b0*x+b1*x1+b0*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;const z=1.27*(y-.21*p1);p1=y;sum+=z*z;  /* consonants weigh a little more, as for the ear */
        if(++n===H){last.push(sum);if(last.length>4)last.shift(); if(last.length===4)q.push((last[0]+last[1]+last[2]+last[3])/N); sum=0;n=0}}},
    get peak(){return peak},
    get value(){const m=l=>l.length?l.reduce((s,v)=>s+v,0)/l.length:0,db=v=>10*Math.log10(v+1e-12)-.69;
      let l=q.length?q:[(last.reduce((s,v)=>s+v,0)+sum)/Math.max(1, last.length*H+n)];l=l.filter(v=>db(v)>-70);
      const g=db(m(l))-10;return db(m(l.filter(v=>db(v)>g)))}}}

/* The 44 bytes in front of a WAV file. */
function header(samples){
  const b=new ArrayBuffer(44),d=new DataView(b),w=(o,s)=>{for(let i=0;i<s.length;i++)d.setUint8(o+i,s.charCodeAt(i))},n=samples*2;
  w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
  d.setUint32(24,RATE,true);d.setUint32(28,RATE*2, true);d.setUint16(32,2,true);d.setUint16(34,16, true);w(36,'data');d.setUint32(40,n,true);return b}

root.Find={RATE,HZ,meter,envelope,level01,pauses, breaths,clip,join,moments,earlier,live,loudness, header,Hist,K,VOICE:{top:-66,range:7}};
})(typeof window==='undefined'?globalThis:window);
