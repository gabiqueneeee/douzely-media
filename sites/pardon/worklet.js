/* worklet.js : the microphone brought down to 16 kHz, 16 bit, in blocks of .1 s, whatever the phone's own rate is.
   Loaded twice: by the audio engine (AudioWorklet), and by the page as a plain script, where `Down` serves the
   older ScriptProcessor road and the tests. Whole-number arithmetic only: no slip, even after hours. */
(function(root){
'use strict';
const OUT=16000,BLOCK=1600,LOBE=11;
const gcd=(a,b)=>b?gcd(b,a%b):a;

/* rate: the phone's rate. give(pcm, total): one block of Int16, and how many samples have been given since the start. */
class Down{
  constructor(rate,give){
    rate=Math.round(rate);const g=gcd(rate,OUT);
    this.num=rate/g;this.den=OUT/g;this.give=give;
    const step=Math.max(1,rate/OUT),half=Math.ceil(LOBE*step),len=2*half,cut=.92/step;
    this.half=half;this.len=len;this.table=new Array(this.den);
    this.kernel=p=>{                                     /* a windowed sinc, shifted by p/den of a sample */
      const k=new Float32Array(len),f=p/this.den;let sum=0;
      for(let i=0;i<len;i++){const x=i-half+1-f,w=.5+.5*Math.cos(Math.PI*Math.max(-1,Math.min(1,x/half)));
        k[i]=w*(x?Math.sin(Math.PI*x*cut)/(Math.PI*x):cut);sum+=k[i]}
      for(let i=0;i<len;i++)k[i]/=sum;return k};
    this.size=4096;this.ring=new Float32Array(this.size);  /* the last inputs */
    this.seen=0;this.at=0;this.phase=0;                  /* inputs seen; next output = input at + phase/den */
    this.buf=new Int16Array(BLOCK);this.i=0;this.total=0;
  }
  /* `each` is told, for every finished block, which input sample of this call closed it. */
  push(x){
    const R=this.ring,M=this.size-1,n=x.length,L=this.len,H=this.half;
    for(let k=0;k<n;k++){
      R[this.seen&M]=x[k];this.seen++;
      while(this.at+H<this.seen){
        const T=this.table[this.phase]||(this.table[this.phase]=this.kernel(this.phase));
        let s=0,j=this.at-H+1;
        if(j>=0)for(let i=0;i<L;i++,j++)s+=T[i]*R[j&M];
        else for(let i=0;i<L;i++,j++)if(j>=0)s+=T[i]*R[j&M];
        s*=32767;this.buf[this.i++]=s>32767?32767:s<-32768?-32768:Math.round(s);
        this.phase+=this.num;const w=Math.floor(this.phase/this.den);this.at+=w;this.phase-=w*this.den;
        if(this.i===BLOCK)this.out(k);
      }
    }
  }
  out(k){if(!this.i)return;const b=this.buf.slice(0,this.i);this.total+=this.i;this.i=0;this.give(b,this.total,k)}
}
Down.RATE=OUT;Down.BLOCK=BLOCK;

if(typeof registerProcessor==='function'){
  registerProcessor('pardon-down',class extends AudioWorkletProcessor{
    constructor(){
      super();this.live=true;
      this.d=new Down(sampleRate,(pcm,total,k)=>this.port.postMessage({pcm, total,time:currentTime+(k+1)/sampleRate},[pcm.buffer]));
      this.port.onmessage=e=>{if(e.data==='end'){this.d.out(0); this.live=false;this.port.postMessage({end:true})}};
    }
    process(inp){
      const c=inp[0]&&inp[0][0];                         /* no input: the microphone is asleep, the clock of the talk waits */
      if(c&&this.live)this.d.push(c);
      return this.live;
    }
  });
}else root.Down=Down;
})(typeof window==='undefined'?globalThis:window);
