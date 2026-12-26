var Df=Object.defineProperty;var aa=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Ff=(i,t)=>{for(var e in t)Df(i,e,{get:t[e],enumerable:!0})};var fs,ps,cl,mx,fe,Ui=aa(()=>{fs=class{constructor(t,{hop:e=.0107,fmin:n=62,fmax:s=1250}={}){this.sr=t,this.D=Math.max(1,Math.round(t/12e3)),this.lsr=t/this.D,this.W=Math.round(this.lsr*.034),this.tmax=Math.ceil(this.lsr/n)+2,this.tmin=Math.max(3,Math.floor(this.lsr/s)),this.need=(this.W+this.tmax+2)*this.D,this.hop=Math.round(e*t/this.D)*this.D;let r=8*this.D+1;this.fir=new Float32Array(r);let a=0;for(let o=0;o<r;o++){let l=o-(r-1)/2,c=.42/this.D,h=l===0?2*c:Math.sin(2*Math.PI*c*l)/(Math.PI*l);this.fir[o]=h*(.54-.46*Math.cos(2*Math.PI*o/(r-1))),a+=this.fir[o]}for(let o=0;o<r;o++)this.fir[o]/=a;this.buf=new Float32Array(this.need+r+this.hop*4+8192),this.n=0,this.pos=0,this.d=new Float32Array(this.tmax+1),this.c=new Float32Array(this.tmax+1),this.lo=new Float32Array(this.W+this.tmax+2),this.floor=.002,this.last=0,this.stable=0}push(t,e){let n=0;for(;n<t.length;){let s=Math.min(t.length-n,this.buf.length-this.n);this.buf.set(t.subarray(n,n+s),this.n),this.n+=s,n+=s;let r=this.fir.length;for(;this.n>=this.need+r;)e(this.frame()),this.buf.copyWithin(0,this.hop,this.n),this.n-=this.hop,this.pos+=this.hop}}frame(){let{D:t,W:e,tmax:n,tmin:s,fir:r,buf:a,lo:o,d:l,c,sr:h}=this,m=r.length,u=(m-1)/2,f=0,p=0;for(let U=0;U<o.length;U++){let P=0,D=U*t;for(let X=0;X<m;X++)P+=r[X]*a[D+X];o[U]=P,p+=P}p/=o.length;for(let U=0;U<o.length;U++)o[U]-=p,f+=o[U]*o[U];let _=Math.sqrt(f/o.length);this.floor=_<this.floor?this.floor*.9+_*.1:Math.min(this.floor*1.0012,.02);let d=(this.pos+u+o.length*t/2)/h;if(_<Math.max(.0035,this.floor*2.2))return this.last=0,this.stable=0,{t:d,f0:0,clear:0,rms:_};let x=0;c[0]=1;for(let U=1;U<=n;U++){let P=0;for(let D=0;D<e;D++){let X=o[D]-o[D+U];P+=X*X}l[U]=P,x+=P,c[U]=x>0?P*U/x:1}let M=-1;for(let U=s;U<n;U++)if(c[U]<.13&&c[U]<=c[U+1]){M=U;break}if(M<0){let U=.42;for(let P=s;P<n;P++)c[P]<U&&(U=c[P],M=P)}if(M<0)return this.stable=0,{t:d,f0:0,clear:0,rms:_};if(this.last&&this.stable>4){let U=M/(this.lsr/this.last);if(Math.abs(U-.5)<.05||Math.abs(U-2)<.12||Math.abs(U-3)<.15){let P=Math.round(this.lsr/this.last),D=P;for(let X=Math.max(s,P-2);X<=Math.min(n-1,P+2);X++)c[X]<c[D]&&(D=X);c[D]<c[M]+.12&&(M=D)}}let y=1-c[M],E=e*t,S=u,v=Math.max(2,(M-1)*t),b=(M+1)*t,C=v,T=1/0,I=[];for(let U=v;U<=b;U++){let P=0;for(let D=0;D<E;D+=2){let X=a[S+D]-a[S+D+U];P+=X*X}I.push(P),P<T&&(T=P,C=U)}let O=C-v,L=C;if(O>0&&O<I.length-1){let U=I[O-1]-2*I[O]+I[O+1];U>0&&(L=C+.5*(I[O-1]-I[O+1])/U)}let N=h/L;return this.last&&Math.abs(Math.log2(N/this.last))<.06?this.stable++:this.stable=0,this.last=N,{t:d,f0:N,clear:y,rms:_}}},ps=i=>69+12*Math.log2(i/440),cl=i=>440*Math.pow(2,(i-69)/12),mx=["C","C\u266F","D","E\u266D","E","F","F\u266F","G","A\u266D","A","B\u266D","B"],fe=i=>{let t=Math.round(i);return mx[(t%12+12)%12]+(Math.floor(t/12)-1)}});function vx(i){let t=/^([A-G])([#b]?)(-?\d)$/.exec(i);return eh[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)+12*(+t[3]+1)}function xx(i){let t=/^([A-G])([#b]?)(maj7|m7|7|m|dim|sus4|)(?:\/([A-G])([#b]?))?$/.exec(i);if(!t)throw new Error("chord "+i);let e=a=>a==="#"?1:a==="b"?-1:0,n=(eh[t[1]]+e(t[2])+12)%12,s={"":[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],dim:[0,3,6],sus4:[0,5,7]}[t[3]],r=t[4]?(eh[t[4]]+e(t[5])+12)%12:n;return{root:n,pcs:s.map(a=>(n+a)%12),third:(n+s[1])%12,bass:r}}function ii(i){let t=[],e=0,n=[],s=[];for(let l of i.tune.trim().split(/\s+/)){if(l==="|"){s.length&&n.push(s),s=[];continue}let[c,h]=l.split(":"),m=+h;if(c!=="r"){let u={b:e,l:m,m:vx(c)};t.push(u),s.push(u)}e+=m}s.length&&n.push(s);let r=[],a=0;for(let l of i.chords.trim().split(/\s+/)){if(l==="|")continue;let[c,h]=l.split(":");c!=="r"&&r.push({b:a,l:+h,...xx(c)}),a+=+h}let o=t.map(l=>l.m);return{...i,mel:t,phrases:n,ch:r,beats:e,chordBeats:a,low:Math.min(...o),high:Math.max(...o)}}function nh(i){let t=r=>{let a=i.mel[0];for(let o of i.mel)o.b<=r+1e-6&&(a=o);return a.m},e=(i.low+i.high)/2,n=null,s=[];for(let r of i.ch){let a=1e9;for(let u of i.mel)u.b<r.b+r.l-1e-6&&u.b+u.l>r.b+1e-6&&(a=Math.min(a,u.m));a>200&&(a=t(r.b));let o=t(r.b),l=null,c=1e9,h=e-24,m=e-9;for(let u=Math.ceil(h);u<=m;u++)if((u%12+12)%12===r.bass){for(let f=u+3;f<=e;f++)if(r.pcs.includes((f%12+12)%12))for(let p=f+2;p<=Math.min(a+0,f+12);p++){if(!r.pcs.includes((p%12+12)%12))continue;let _=new Set([u,f,p,o].map(x=>(x%12+12)%12)),d=0;_.has(r.third)||(d+=9);for(let x of r.pcs)_.has(x)||(d+=x===r.pcs[3]?5:1.5);let g=[u,f,p,o].filter(x=>(x%12+12)%12===r.third).length;if(g>1&&(d+=2.5*(g-1)),a-p>9&&(d+=(a-p-9)*.7),f-u>14&&(d+=(f-u-14)*.6),p===a&&(d+=2),d+=Math.abs(u-(e-17))*.12+Math.abs(f-(e-9))*.16,n){d+=Math.abs(u-n[0])*.18+Math.abs(f-n[1])*.55+Math.abs(p-n[2])*.55;let x=[u,f,p,o];for(let M=0;M<4;M++)for(let y=M+1;y<4;y++){let E=(n[y]-n[M])%12,S=(x[y]-x[M])%12;E===S&&(E===0||E===7)&&n[M]!==x[M]&&Math.sign(x[M]-n[M])===Math.sign(x[y]-n[y])&&(d+=5)}}d<c&&(c=d,l=[u,f,p,o])}}l||(l=n||[Math.round(e-17),Math.round(e-9),Math.round(e-5),o]),n=l,s.push({b:r.b,l:r.l,bass:l[0],tenor:l[1],alto:l[2]})}return s}function Ur(i,{shift:t=0,bpm:e=i.bpm,size:n=8,lead:s=.25,build:r=!1}={}){let a=60/e,o=nh(i),l=i.mel.map(d=>({t:s+d.b*a,d:d.l*a*.97,m:d.m+t,v:1})),c=(d,g)=>{let x=[];for(let M of o){let y=x[x.length-1];y&&y.m===M[d]+t&&Math.abs(y.t+y.d-(s+M.b*a))<.02&&y.d<3.6*a?y.d+=M.l*a:x.push({t:s+M.b*a,d:M.l*a,m:M[d]+t,v:g})}return x},h=[];i.ch.forEach((d,g)=>{let x=Math.max(...i.mel.filter(S=>S.b<d.b+d.l&&S.b+S.l>d.b).map(S=>S.m),i.low),M=null,y=1e9;for(let S=x+3;S<=x+14;S++)if(d.pcs.includes((S%12+12)%12)){let v=Math.abs(S-(h.length?h[h.length-1].raw:i.high+5))+((S%12+12)%12===d.third?0:.8);v<y&&(y=v,M=S)}let E=h[h.length-1];E&&E.raw===M&&E.d<3.6*a?E.d+=d.l*a:h.push({t:s+d.b*a,d:d.l*a,m:M+t,raw:M,v:.5})});let m=s+i.beats*a/2,u=d=>r?d.filter(g=>g.t>=m-.05):d,f=[{part:"melody",notes:l,voice:{formant:1,detune:0,seed:3,vib:.14},pan:0,gain:1},{part:"alto",notes:c("alto",.8),voice:{formant:.99,detune:.04,seed:7,late:.012,vib:.12},pan:-.45,gain:.72},{part:"tenor",notes:c("tenor",.8),voice:{formant:.94,detune:-.03,seed:11,late:.018,vib:.12},pan:.45,gain:.72},{part:"bass",notes:c("bass",.95),voice:{formant:.86,detune:.02,seed:17,late:.008,vib:.08},pan:.1,gain:.95},{part:"melody",notes:l,voice:{formant:1.05,detune:.07,seed:23,late:.022,vib:.18},pan:-.25,gain:.5},{part:"alto",notes:c("alto",.8),voice:{formant:1.05,detune:-.06,seed:29,late:.026,vib:.15},pan:-.75,gain:.5},{part:"tenor",notes:c("tenor",.8),voice:{formant:1,detune:.07,seed:31,late:.03,vib:.14},pan:.75,gain:.5},{part:"high",notes:u(h),voice:{formant:1.08,detune:.03,seed:37,late:.02,vib:.2,attack:.16},pan:.3,gain:.42},{part:"melody",notes:l,voice:{formant:.95,detune:-.08,seed:41,late:.03,vib:.16},pan:.3,gain:.45},{part:"bass",notes:c("bass",.95),voice:{formant:.9,detune:-.05,seed:43,late:.02,vib:.08},pan:-.15,gain:.55},{part:"high",notes:u(h),voice:{formant:1.02,detune:-.06,seed:47,late:.034,vib:.2,attack:.18},pan:-.5,gain:.32},{part:"alto",notes:c("alto",.8),voice:{formant:.95,detune:.1,seed:53,late:.036,vib:.15},pan:-.15,gain:.35}].slice(0,n),p={melody:"aah",alto:"ooh",tenor:"ooh",bass:"aah",high:"ooh"};f.forEach((d,g)=>{d.voice.vowel=g>4&&d.part!=="high"?"aah":p[d.part],d.voice.groups=d.part==="high"?2:3});let _=s+i.beats*a+.9;return{parts:f,total:_,spb:a,lead:s,bpm:e}}var eh,Or=aa(()=>{Ui();eh={C:0,D:2,E:4,F:5,G:7,A:9,B:11}});var Br,Tn,zn,Fd,ul=aa(()=>{Br=[{id:"twinkle",title:"Twinkle, Twinkle",from:"French tune, 1761",level:1,bpm:92,skill:"Small steps down",tune:"C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 | F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2 | G4:1 G4:1 F4:1 F4:1 E4:1 E4:1 D4:2 | G4:1 G4:1 F4:1 F4:1 E4:1 E4:1 D4:2 | C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 | F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2",chords:"C:4 F:2 C:2 F:2 C:2 G7:2 C:2 C:2 F:2 C:2 G:2 C:2 F:2 C:2 G:2 C:4 F:2 C:2 F:2 C:2 G7:2 C:2"},{id:"ode",title:"Ode to Joy",from:"Beethoven, 1824",level:1,bpm:104,skill:"Walking up and down",tune:"E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:.5 D4:2 | E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 D4:1.5 C4:.5 C4:2",chords:"C:4 G:2 C:1 G:1 C:2 G:1 C:1 C/G:1.5 G7:2.5 C:4 Em:2 Am:1 Dm:1 F:2 G:1 C:1 G7:1.5 C:2.5"},{id:"jacques",title:"Fr\xE8re Jacques",from:"French round, 1700s",level:1,bpm:104,skill:"Repeat what you hear",tune:"C4:1 D4:1 E4:1 C4:1 C4:1 D4:1 E4:1 C4:1 | E4:1 F4:1 G4:2 E4:1 F4:1 G4:2 | G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 | C4:1 G3:1 C4:2 C4:1 G3:1 C4:2",chords:"C:1 G:1 C:2 Am:1 G:1 C:2 C:1 F:1 C:2 Am:1 F:1 C:2 C:2 Am:2 F:2 C:2 C:1 G7:1 C:2 C:1 G7:1 C:2"},{id:"clair",title:"Au clair de la lune",from:"French song, 1700s",level:1,bpm:100,skill:"Close notes",tune:"C4:1 C4:1 C4:1 D4:1 E4:2 D4:2 | C4:1 E4:1 D4:1 D4:1 C4:4 | D4:1 D4:1 D4:1 D4:1 A3:2 A3:2 | D4:1 C4:1 B3:1 A3:1 G3:4 | C4:1 C4:1 C4:1 D4:1 E4:2 D4:2 | C4:1 E4:1 D4:1 D4:1 C4:4",chords:"C:3 G:1 C:2 G:2 C:2 G7:2 C:4 G:4 D7:4 G:2 D7:2 G:4 Am:3 G:1 C:2 G:2 Am:1 C:1 G7:2 C:4"},{id:"row",title:"Row, Row, Row Your Boat",from:"American round, 1852",level:1,bpm:200,skill:"One big jump up",tune:"C4:3 C4:3 C4:2 D4:1 E4:3 | E4:2 D4:1 E4:2 F4:1 G4:6 | C5:1 C5:1 C5:1 G4:1 G4:1 G4:1 E4:1 E4:1 E4:1 C4:1 C4:1 C4:1 | G4:2 F4:1 E4:2 D4:1 C4:6",chords:"C:6 C:3 Am:3 C:3 F:3 C:6 C:3 G:3 Am:3 F:3 G7:6 C:6"},{id:"birthday",title:"Happy Birthday",from:"American song, 1893",level:2,bpm:96,skill:"Bigger jumps each line",tune:"G3:.75 G3:.25 A3:1 G3:1 C4:1 B3:2 | G3:.75 G3:.25 A3:1 G3:1 D4:1 C4:2 | G3:.75 G3:.25 G4:1 E4:1 C4:1 B3:1 A3:1 | F4:.75 F4:.25 E4:1 C4:1 D4:1 C4:3",chords:"r:1 C:3 G:3 G7:3 C:3 C:3 F:3 C/G:2 G7:1 C:3"},{id:"silent",title:"Silent Night",from:"Austria, 1818",level:2,bpm:88,skill:"Long, calm notes",tune:"G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 | D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 | A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 | A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 | D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 | C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6",chords:"C:6 C:6 G7:6 C:6 F:6 C:6 F:6 C:6 G7:6 C:3 Am:3 C/G:3 G7:3 C:6"},{id:"auld",title:"Auld Lang Syne",from:"Scotland, 1788",level:2,bpm:92,skill:"A tune that climbs",tune:"G3:1 C4:1.5 C4:.5 C4:1 E4:1 D4:1.5 C4:.5 D4:1 E4:1 | C4:1.5 C4:.5 E4:1 G4:1 A4:3 | A4:1 G4:1.5 E4:.5 E4:1 C4:1 D4:1.5 C4:.5 D4:1 E4:1 | C4:1.5 A3:.5 A3:1 G3:1 C4:3 | A4:1 G4:1.5 E4:.5 E4:1 C4:1 D4:1.5 C4:.5 D4:1 A4:1 | G4:1.5 E4:.5 E4:1 G4:1 A4:3 | A4:1 G4:1.5 E4:.5 E4:1 C4:1 D4:1.5 C4:.5 D4:1 E4:1 | C4:1.5 A3:.5 A3:1 G3:1 C4:3",chords:"r:1 C:4 G7:4 C:4 F:4 C:4 G7:4 F:2 G7:2 C:4 C:4 G7:4 C:4 F:4 C:4 G7:4 F:2 G7:2 C:3"},{id:"jingle",title:"Jingle Bells",from:"James Pierpont, 1857",level:2,bpm:138,skill:"Quick, light notes",tune:"E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 E4:4 | F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 | E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 | E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 E4:4 | F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 | G4:1 G4:1 F4:1 D4:1 C4:4",chords:"C:4 C:4 C:4 C7:4 F:4 C:4 D7:4 G:4 C:4 C:4 C:4 C7:4 F:4 C:4 G7:4 C:4"},{id:"wenceslas",title:"Good King Wenceslas",from:"Tune from 1582",level:2,bpm:126,skill:"Steady steps",tune:"C4:1 C4:1 C4:1 D4:1 C4:1 C4:1 G3:2 | A3:1 G3:1 A3:1 B3:1 C4:2 C4:2 | C4:1 C4:1 C4:1 D4:1 C4:1 C4:1 G3:2 | A3:1 G3:1 A3:1 B3:1 C4:2 C4:2 | G4:1 F4:1 E4:1 D4:1 E4:1 D4:1 C4:2 | A3:1 G3:1 A3:1 B3:1 C4:2 C4:2 | G3:1 G3:1 A3:1 B3:1 C4:1 C4:1 D4:2 | G4:1 F4:1 E4:1 D4:1 C4:2 F4:2 C4:4",chords:"C:3 G:1 Am:2 Em:2 F:1 C:1 F:1 G:1 C:4 C:3 G:1 Am:2 Em:2 F:1 C:1 F:1 G:1 C:4 C:1 F:1 C:1 G:1 C:1 G:1 Am:2 F:1 C:1 F:1 G:1 C:4 C:2 F:1 G:1 Am:2 G:2 C:1 F:1 C:1 G:1 Am:2 F:2 C:4"},{id:"lullaby",title:"Brahms' Lullaby",from:"Johannes Brahms, 1868",level:3,bpm:84,skill:"Soft leaps",tune:"E4:.5 E4:.5 G4:2 E4:.5 E4:.5 G4:2 | E4:.5 G4:.5 C5:1 B4:1 A4:1 A4:1 G4:1 | D4:.5 E4:.5 F4:1 D4:1 D4:.5 E4:.5 F4:2 | D4:.5 F4:.5 B4:.5 A4:.5 G4:1 B4:1 C5:2 | C4:.5 C4:.5 C5:2 A4:.5 F4:.5 G4:2 | E4:.5 C4:.5 F4:1 G4:1 A4:1 G4:2 | C4:.5 C4:.5 C5:2 A4:.5 F4:.5 G4:2 | E4:.5 C4:.5 F4:1 E4:1 D4:1 C4:2",chords:"r:1 C:3 C:3 C:3 G:3 G7:3 G7:3 G7:3 C:3 F:3 C:3 G7:3 C:3 F:3 C:3 G7:3 C:2"},{id:"saints",title:"When the Saints",from:"American gospel, 1800s",level:2,bpm:132,skill:"Bold and bouncy",tune:"r:1 C4:1 E4:1 F4:1 G4:4 | r:1 C4:1 E4:1 F4:1 G4:4 | r:1 C4:1 E4:1 F4:1 G4:2 E4:2 C4:2 E4:2 D4:4 | r:1 E4:1 E4:1 D4:1 C4:3 C4:1 E4:2 G4:2 F4:4 | r:2 E4:1 F4:1 G4:2 E4:2 C4:2 D4:2 C4:4",chords:"r:4 C:4 C:4 C:4 C:4 C:4 Am:4 G:4 G7:4 C:4 C7:4 F:4 F:4 C/G:4 Am:2 G7:2 C:4"},{id:"grace",title:"Amazing Grace",from:"Tune from 1829",level:3,bpm:84,skill:"Long lines on one breath",tune:"G3:1 C4:2 E4:.5 C4:.5 E4:2 D4:1 | C4:2 A3:1 G3:2 | G3:1 C4:2 E4:.5 C4:.5 E4:2 D4:1 G4:5 | E4:1 G4:2 E4:.5 C4:.5 E4:2 D4:1 | C4:2 A3:1 G3:2 | G3:1 C4:2 E4:.5 C4:.5 E4:2 D4:1 C4:5",chords:"r:1 C:3 C7:3 F:3 C:3 C:3 Am:3 G:3 G7:3 C:3 C7:3 F:3 C:3 Am:3 G7:3 F:2 C:3"},{id:"deck",title:"Deck the Halls",from:"Welsh tune, 1500s",level:3,bpm:144,skill:"Fast runs",tune:"G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 | D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 | G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 | D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 | D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1 | E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 | G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 | A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4:1 D4:1 C4:2",chords:"C:3 G:1 Am:1 G:1 C:2 G7:2 C:2 C:1 G:1 C:2 C:3 G:1 Am:1 G:1 C:2 G7:2 C:2 C:1 G:1 C:2 G7:4 C:3 G:1 C:1 G:2 C:1 G:1 D7:1 G:2 C:3 G:1 Am:1 G:1 C:2 F:2 C:2 C/G:1 G7:1 C:2"},{id:"scarborough",title:"Scarborough Fair",from:"English ballad",level:3,bpm:108,skill:"A darker colour",tune:"A3:2 A3:1 E4:2 E4:1 B3:1.5 C4:.5 B3:1 A3:3 | r:1 E4:1 G4:1 A4:2 G4:1 E4:1 F#4:1 D4:1 E4:3 | r:2 A4:1 A4:2 A4:1 G4:2 E4:1 E4:1 D4:1 C4:1 B3:1 G3:2 | A3:2 E4:1 D4:2 C4:1 B3:1 A3:1 G3:1 A3:3",chords:"Am:6 G:3 Am:3 C:3 Am:3 D:3 Am:3 Am:3 Am:3 C:3 Am:3 G:3 Am:3 G:3 G:3 Am:3"},{id:"greensleeves",title:"Greensleeves",from:"England, 1580",level:4,bpm:132,skill:"A wide, swaying tune",tune:"A3:1 C4:2 D4:1 E4:1.5 F4:.5 E4:1 | D4:2 B3:1 G3:1.5 A3:.5 B3:1 | C4:2 A3:1 A3:1.5 G#3:.5 A3:1 | B3:2 G#3:1 E3:2 | A3:1 C4:2 D4:1 E4:1.5 F4:.5 E4:1 | D4:2 B3:1 G3:1.5 A3:.5 B3:1 | C4:1.5 B3:.5 A3:1 G#3:1.5 F#3:.5 G#3:1 A3:6 | G4:3 G4:1.5 F#4:.5 E4:1 | D4:2 B3:1 G3:1.5 A3:.5 B3:1 | C4:2 A3:1 A3:1.5 G#3:.5 A3:1 | B3:2 G#3:1 E3:3 | G4:3 G4:1.5 F#4:.5 E4:1 | D4:2 B3:1 G3:1.5 A3:.5 B3:1 | C4:1.5 B3:.5 A3:1 G#3:1.5 F#3:.5 G#3:1 A3:3",chords:"r:1 Am:6 G:6 Am:6 E:6 Am:6 G:6 Am:3 E:3 Am:6 C:6 G:6 Am:6 E:6 C:6 G:6 Am:3 E:3 Am:3"},{id:"sakura",title:"Sakura",from:"Japan, 1800s",level:4,bpm:84,skill:"Half steps, very close",tune:"A4:1 A4:1 B4:2 A4:1 A4:1 B4:2 | A4:1 B4:1 C5:1 B4:1 A4:1 B4:.5 A4:.5 F4:2 | E4:1 C4:1 E4:1 F4:1 E4:1 E4:.5 C4:.5 B3:2 | A4:1 B4:1 C5:1 B4:1 A4:1 B4:.5 A4:.5 F4:2 | E4:1 C4:1 E4:1 F4:1 E4:1 E4:.5 C4:.5 B3:2 | A4:1 A4:1 B4:2 A4:1 A4:1 B4:2 | E4:1 F4:1 B4:.5 A4:.5 F4:1 E4:4",chords:"Am:2 Em:2 Am:2 Em:2 Am:4 F:4 Am:4 Am:2 Em:2 Am:4 F:4 Am:4 Am:2 Em:2 Am:2 Em:2 Am:2 Em:2 F:4 Am:4"}],Tn=Object.fromEntries(Br.map(i=>[i.id,i])),zn=[{id:"w-quick",kind:"Agility",title:"Quick feet",from:"Training",level:0,bpm:100,ease:.9,skill:"Light and quick, like tiptoes.",tune:"C4:.5 D4:.5 E4:.5 C4:.5 D4:.5 E4:.5 F4:.5 D4:.5 E4:.5 F4:.5 G4:.5 E4:.5 C4:2 | G4:.5 F4:.5 E4:.5 G4:.5 F4:.5 E4:.5 D4:.5 F4:.5 E4:.5 D4:.5 C4:.5 D4:.5 C4:2",chords:"C:2 G7:2 C:4 C:2 G7:2 C:4"},{id:"w-runs",kind:"Agility",title:"Runs",from:"Training",level:0,bpm:108,ease:.95,skill:"Up five and down again on one breath. Each round starts higher.",tune:"C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 F4:.5 E4:.5 D4:.5 C4:2 | D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 G4:.5 F#4:.5 E4:.5 D4:2 | E4:.5 F#4:.5 G#4:.5 A4:.5 B4:.5 A4:.5 G#4:.5 F#4:.5 E4:2",chords:"C:6 D:6 E:6"},{id:"w-turns",kind:"Agility",title:"Turns",from:"Training",level:0,bpm:96,ease:.95,skill:"Round the note and back, like a little curl.",tune:"C4:.5 D4:.5 C4:.5 B3:.5 C4:2 | D4:.5 E4:.5 D4:.5 C#4:.5 D4:2 | E4:.5 F#4:.5 E4:.5 D#4:.5 E4:2 | F4:.5 G4:.5 F4:.5 E4:.5 F4:2",chords:"C:4 D:4 E:4 F:4"},{id:"w-arp",kind:"Range",title:"Arpeggios",from:"Training",level:0,bpm:92,ease:.95,skill:"Climb the chord to the octave, then down the same steps.",tune:"C4:.5 E4:.5 G4:.5 C5:1 G4:.5 E4:.5 C4:1.5 | D4:.5 F#4:.5 A4:.5 D5:1 A4:.5 F#4:.5 D4:1.5 | E4:.5 G#4:.5 B4:.5 E5:1 B4:.5 G#4:.5 E4:1.5",chords:"C:5 D:5 E:5"},{id:"w-arch",kind:"Range",title:"The arch",from:"Training",level:0,bpm:92,ease:1,skill:"One big jump up, then slide home without pushing.",tune:"C4:2 C5:2 B4:1 A4:1 G4:1 F4:1 E4:1 D4:1 C4:2 | C4:2 A4:2 G4:1 F4:1 E4:1 D4:1 C4:4",chords:"C:4 G:1 F:1 C:1 F:1 C:1 G7:1 C:2 F:4 C:1 F:1 C:1 G7:1 C:4"},{id:"w-long",kind:"Breath",title:"Long notes",from:"Training",level:0,bpm:60,ease:1,skill:"Breathe low, then let one note float. Keep the line flat.",tune:"E4:4 | G4:4 | C4:4 | E4:5",chords:"C:4 Em:4 Am:4 C:5"},{id:"w-breath",kind:"Breath",title:"One breath",from:"Training",level:0,bpm:60,ease:1,skill:"Six counts, then eight, then ten. Stop before it feels tight.",tune:"E4:6 | G4:8 | E4:10",chords:"C:6 Em:8 C:10"},{id:"w-steps",kind:"Pitch",title:"Five steps",from:"Training",level:0,bpm:88,ease:1,skill:"Up five steps and back down. Small and even.",tune:"C4:1 D4:1 E4:1 F4:1 G4:2 F4:1 E4:1 D4:1 C4:3 | D4:1 E4:1 F#4:1 G4:1 A4:2 G4:1 F#4:1 E4:1 D4:3 | E4:1 F#4:1 G#4:1 A4:1 B4:2 A4:1 G#4:1 F#4:1 E4:3",chords:"C:4 G:2 F:1 C:1 G:1 C:3 D:4 A:2 G:1 D:1 A:1 D:3 E:4 B:2 A:1 E:1 B:1 E:3"},{id:"w-skips",kind:"Pitch",title:"Skips",from:"Training",level:0,bpm:84,ease:1,skill:"Hop over a note. Hear the next one before you sing it.",tune:"C4:1 E4:1 D4:1 F4:1 E4:1 G4:1 C4:2 | G4:1 E4:1 F4:1 D4:1 E4:1 C4:1 D4:2 | C4:1 E4:1 G4:1 E4:1 C4:4",chords:"C:2 G7:2 C:4 C:2 G7:2 C:2 G:2 C:4 C:4"}],Fd={id:"hello",title:"Hello",bpm:72,tune:"E4:2 F4:2 G4:2 A4:2 G4:3 F4:1 E4:4",chords:"C:2 F:2 C/G:2 F:2 G:3 G7:1 C:4"}});var qd={};Ff(qd,{make:()=>Sx});async function Sx(i){if(ah)return ah;await i.sound.wake(),await i.demoVoice();let t=Mx(7),e=()=>(t()+t()+t()-1.5)/1.5,n=ii(Tn.grace),s=n.phrases.slice(0,3).flat(),r=60/92,a=8,o=0,l=-1,c={0:4,2:-9,4:12,7:-4,9:23,11:8},h=s.map((b,C)=>{let T=n.phrases.findIndex(I=>I.includes(b));return T!==l&&(o+=l<0?.1:.45,l=T),{t:b.b*r+o,d:b.l*r*.97,m:b.m+a+((c[(b.m%12+12)%12]||0)+e()*16)/100,v:1,want:b.m+a}}),m=h.at(-1).t+h.at(-1).d+.4,u=await i.sound.sing("demo",{notes:h,voice:{seed:9,vib:.42,vibRate:5.7,scoop:.9}},m),f=i.sound.ctx.sampleRate,p=[];new fs(f).push(u.pcm,b=>p.push([+Math.max(0,b.t).toFixed(3),b.f0&&b.clear>.72?+ps(b.f0).toFixed(2):0]));let d={},g=[],x=new Date,M=["w-runs","ode","grace","w-arp","silent","w-long","greensleeves","twinkle"],y=b=>b.toLocaleDateString("en-CA");for(let b=46;b>=0;b--){let C=1-b/46,T=new Date(x);if(T.setDate(T.getDate()-b),b&&t()<.42)continue;let I=y(T),O=1+Math.floor(t()*3);d[I]={s:0,n:O,acc:[]};for(let L=0;L<O;L++){let N=60+t()*260;d[I].s+=N,g.unshift({id:"s"+b+L,song:b||L<O-1?M[Math.floor(t()*M.length)]:"grace",at:I,acc:.56+.32*C+e()*.05,miss:Math.round(33-17*C+e()*4),bias:Math.round(-9+12*C+e()*4),land:+(.52-.29*C+e()*.05).toFixed(2),ste:.31-.17*C+e()*.03,bre:+(4.6+5.2*C+e()*.9).toFixed(1),vr:+(5.2+.5*C+e()*.25).toFixed(1),ve:Math.round(24+22*C+e()*6),dyn:Math.round(14+7*C+e()*2),lo:57-Math.round(2.4*C+t()),hi:74+Math.round(4.4*C+t()),sec:N})}}let E=(b,C)=>{let T={};for(let I=-100;I<=100;I+=5)T[I]=Math.exp(-.5*((I-C)/b)**2)*(.9+t()*.2)+.012;return T},S={};for(let b=55;b<=79;b++){let C=b>74?(b-74)*7:b<59?(59-b)*-6:0,T=C+e()*13,I=8+30*Math.exp(-(((b-67)/7)**2));S[b]=[I,(Math.abs(T)+9)*I,T*I]}let v={};for(let[b,C,T,I]of[[1,6,13,.2],[-1,-8,15,.21],[2,3,11,.18],[-2,-4,12,.19],[3,5,16,.23],[-3,-7,17,.24],[4,9,19,.24],[5,-6,21,.27],[-5,12,26,.3],[7,-14,28,.33],[9,-22,34,.38],[12,-26,37,.41]])v[b]=[20,C*20,T*20,I*20];return ah={flights:g,days:d,notes:S,jumps:v,hist:E(17,2),hist0:E(34,-10),sheet:{trace:p,notes:h.map(b=>[b.t,b.t+b.d,b.want])},pcm:u.pcm,sr:f,pick:g[0],now:y(x)}}var Mx,ah,Yd=aa(()=>{Or();ul();Ui();Mx=i=>()=>((i=Math.imul(i^i>>>15,2246822519)+2654435769)>>>0)/4294967296});var lu=0,cc=1,cu=2;var Mr=1,hu=2,Vs=3,Li=0,je=1,we=2,os=0,Ws=1,hc=2,uc=3,dc=4,uu=5;var ls=100,du=101,fu=102,pu=103,mu=104,gu=200,vu=201,xu=202,yu=203,fc=204,pc=205,_u=206,bu=207,Mu=208,Su=209,wu=210,Eu=211,Au=212,Tu=213,Cu=214,Fa=0,Na=1,Ua=2,Ns=3,Oa=4,Ba=5,ka=6,za=7,mc=0,Ru=1,Pu=2,jn=0,gc=1,vc=2,xc=3,yc=4,_c=5,bc=6,Mc=7;var Sc=300,mi=301,Di=302,Sr=303,wr=304,Us=1e3,Xn=1001,Ga=1002,ve=1003,fo=1004;var wc=1005;var Ge=1006,Iu=1007;var cs=1008;var mn=1009,Ec=1010,Ac=1011,$s=1012,po=1013,On=1014,Qe=1015,Bn=1016,mo=1017,go=1018,hs=1020,Tc=35902,Cc=35899,Rc=1021,Pc=1022,gn=1023,Yn=1026,Qn=1027,Ic=1028,vo=1029,Fi=1030,xo=1031;var yo=1033,Er=33776,Ar=33777,Tr=33778,Cr=33779,_o=35840,bo=35841,Mo=35842,So=35843,wo=36196,Eo=37492,Ao=37496,To=37488,Co=37489,Rr=37490,Ro=37491,Po=37808,Io=37809,Lo=37810,Do=37811,Fo=37812,No=37813,Uo=37814,Oo=37815,Bo=37816,ko=37817,zo=37818,Go=37819,Ho=37820,Vo=37821,Wo=36492,$o=36494,Xo=36495,qo=36283,Yo=36284,Pr=36285,Zo=36286;var ar=2300,Ha=2301,La=2302,ic=2303,sc=2400,rc=2401,ac=2402;var Lu=3200;var Lc=0,Du=1,gi="",dn="srgb",es="srgb-linear",or="linear",ie="srgb";var Da=7680;var Fu=519,Nu=512,Uu=513,Ou=514,Dc=515,Bu=516,ku=517,Fc=518,Nc=519,zu=35044;var Uc="300 es",wn=2e3,lr=2001;function Nf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Uf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Uf.Float16Array=Float16Array);function Of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){let i=cr("canvas");return i.style.display="block",i}var Bh={},Os=null;function Oc(...i){let t="THREE."+i.shift();Os?Os("log",t,...i):console.log(t,...i)}function Hu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Hu(i);let t="THREE."+i.shift();if(Os)Os("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Hu(i);let t="THREE."+i.shift();if(Os)Os("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qn(...i){let t=i.join(" ");t in Bh||(Bh[t]=!0,Ut(...i))}function Vu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wu={[Fa]:Fa,[Ua]:ka,[Oa]:Oa,[Ns]:Ba,[Na]:Na,[ka]:Ua,[za]:za,[Ba]:Ns},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fl=Math.PI/180,Va=180/Math.PI;function Ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Bf(i,t){return(i%t+t)%t}function Nl(i,t,e){return(1-e)*i+e*t}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(m!==_||l!==u||c!==f||h!==p){let d=l*u+c*f+h*p+m*_;d<0&&(u=-u,f=-f,p=-p,_=-_,d=-d);let g=1-o;if(d<.9995){let x=Math.acos(d),M=Math.sin(x);g=Math.sin(g*x)/M,o=Math.sin(o*x)/M,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,m=m*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,m=m*g+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=x,c*=x,h*=x,m*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*m+l*f-c*u,t[e+1]=l*p+h*u+c*m-o*f,t[e+2]=c*p+h*f+o*u-l*m,t[e+3]=h*p-o*m-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*f*p,this._y=c*f*m-u*h*p,this._z=c*h*p+u*f*m,this._w=c*h*m-u*f*p;break;case"YXZ":this._x=u*h*m+c*f*p,this._y=c*f*m-u*h*p,this._z=c*h*p-u*f*m,this._w=c*h*m+u*f*p;break;case"ZXY":this._x=u*h*m-c*f*p,this._y=c*f*m+u*h*p,this._z=c*h*p+u*f*m,this._w=c*h*m-u*f*p;break;case"ZYX":this._x=u*h*m-c*f*p,this._y=c*f*m+u*h*p,this._z=c*h*p-u*f*m,this._w=c*h*m+u*f*p;break;case"YZX":this._x=u*h*m+c*f*p,this._y=c*f*m+u*h*p,this._z=c*h*p-u*f*m,this._w=c*h*m-u*f*p;break;case"XZY":this._x=u*h*m-c*f*p,this._y=c*f*m-u*h*p,this._z=c*h*p+u*f*m,this._w=c*h*m+u*f*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=n+o+m;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new G,kh=new Jn,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],f=n[5],p=n[8],_=s[0],d=s[3],g=s[6],x=s[1],M=s[4],y=s[7],E=s[2],S=s[5],v=s[8];return r[0]=a*_+o*x+l*E,r[3]=a*d+o*M+l*S,r[6]=a*g+o*y+l*v,r[1]=c*_+h*x+m*E,r[4]=c*d+h*M+m*S,r[7]=c*g+h*y+m*v,r[2]=u*_+f*x+p*E,r[5]=u*d+f*M+p*S,r[8]=u*g+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*m+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=m*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new Ot,zh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gf(){let i={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[es]:{primaries:t,whitePoint:n,transfer:or,toXYZ:zh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:zh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var Zt=Gf();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=cr("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hf=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Vf=0,kl=new G,sn=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=Ge,a=cs,o=gn,l=mn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ir(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Sc;sn.DEFAULT_ANISOTROPY=1;var se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],f=l[5],p=l[9],_=l[2],d=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-_)<.01&&Math.abs(p-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+_)<.1&&Math.abs(p+d)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,E=(g+1)/2,S=(h+u)/4,v=(m+_)/4,b=(p+d)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((d-p)*(d-p)+(m-_)*(m-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(d-p)/x,this.y=(m-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,m,u,f,p,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,u,f,p,_,d)}set(t,e,n,s,r,a,o,l,c,h,m,u,f,p,_,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=m,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*m,p=o*h,_=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*m,p=c*h,_=c*m;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*m,p=c*h,_=c*m;e[0]=u-_*o,e[4]=-a*m,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*m,p=o*h,_=o*m;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*m,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*m,e[8]=p*m+f,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*m+p,e[10]=u-_*m}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+_,e[5]=a*h,e[9]=f*m-p,e[2]=p*m-f,e[6]=o*h,e[10]=_*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,$f)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Mi.crossVectors(n,hn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Mi.crossVectors(n,hn)),Mi.normalize(),oa.crossVectors(hn,Mi),s[0]=Mi.x,s[4]=oa.x,s[8]=hn.x,s[1]=Mi.y,s[5]=oa.y,s[9]=hn.y,s[2]=Mi.z,s[6]=oa.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],f=n[13],p=n[2],_=n[6],d=n[10],g=n[14],x=n[3],M=n[7],y=n[11],E=n[15],S=s[0],v=s[4],b=s[8],C=s[12],T=s[1],I=s[5],O=s[9],L=s[13],N=s[2],U=s[6],P=s[10],D=s[14],X=s[3],q=s[7],j=s[11],dt=s[15];return r[0]=a*S+o*T+l*N+c*X,r[4]=a*v+o*I+l*U+c*q,r[8]=a*b+o*O+l*P+c*j,r[12]=a*C+o*L+l*D+c*dt,r[1]=h*S+m*T+u*N+f*X,r[5]=h*v+m*I+u*U+f*q,r[9]=h*b+m*O+u*P+f*j,r[13]=h*C+m*L+u*D+f*dt,r[2]=p*S+_*T+d*N+g*X,r[6]=p*v+_*I+d*U+g*q,r[10]=p*b+_*O+d*P+g*j,r[14]=p*C+_*L+d*D+g*dt,r[3]=x*S+M*T+y*N+E*X,r[7]=x*v+M*I+y*U+E*q,r[11]=x*b+M*O+y*P+E*j,r[15]=x*C+M*L+y*D+E*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],f=t[14],p=t[3],_=t[7],d=t[11],g=t[15],x=l*f-c*u,M=o*f-c*m,y=o*u-l*m,E=a*f-c*h,S=a*u-l*h,v=a*m-o*h;return e*(_*x-d*M+g*y)-n*(p*x-d*E+g*S)+s*(p*M-_*E+g*v)-r*(p*y-_*S+d*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],f=t[11],p=t[12],_=t[13],d=t[14],g=t[15],x=e*o-n*a,M=e*l-s*a,y=e*c-r*a,E=n*l-s*o,S=n*c-r*o,v=s*c-r*l,b=h*_-m*p,C=h*d-u*p,T=h*g-f*p,I=m*d-u*_,O=m*g-f*_,L=u*g-f*d,N=x*L-M*O+y*I+E*T-S*C+v*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(o*L-l*O+c*I)*U,t[1]=(s*O-n*L-r*I)*U,t[2]=(_*v-d*S+g*E)*U,t[3]=(u*S-m*v-f*E)*U,t[4]=(l*T-a*L-c*C)*U,t[5]=(e*L-s*T+r*C)*U,t[6]=(d*y-p*v-g*M)*U,t[7]=(h*v-u*y+f*M)*U,t[8]=(a*O-o*T+c*b)*U,t[9]=(n*T-e*O-r*b)*U,t[10]=(p*S-_*y+g*x)*U,t[11]=(m*y-h*S-f*x)*U,t[12]=(o*C-a*I-l*b)*U,t[13]=(e*I-n*C+s*b)*U,t[14]=(_*M-p*E-d*x)*U,t[15]=(h*E-m*M+u*x)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,u=r*c,f=r*h,p=r*m,_=a*h,d=a*m,g=o*m,x=l*c,M=l*h,y=l*m,E=n.x,S=n.y,v=n.z;return s[0]=(1-(_+g))*E,s[1]=(f+y)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(u+g))*S,s[6]=(d+x)*S,s[7]=0,s[8]=(p+M)*v,s[9]=(d-x)*v,s[10]=(1-(u+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,m=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=m,Ln.elements[9]*=m,Ln.elements[10]*=m,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===wn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===lr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===wn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===lr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new G,Ln=new Se,Wf=new G(0,0,0),$f=new G(1,1,1),Mi=new G,oa=new G,hn=new G,Hh=new Se,Vh=new Jn,Ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xf=0,Wh=new G,Ss=new Jn,oi=new Se,la=new G,nr=new G,qf=new G,Yf=new Jn,$h=new G(1,0,0),Xh=new G(0,1,0),qh=new G(0,0,1),Yh={type:"added"},Zf={type:"removed"},ws={type:"childadded",child:null},zl={type:"childremoved",child:null},Gl=!0,Hl=!0,Kn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Ai,n=new Jn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Ot}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Gl,this.matrixWorldAutoUpdate=Hl,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(nr,la,this.up):oi.lookAt(la,nr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(oi),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),ws.child=t,this.dispatchEvent(ws),ws.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl=t}};Kn.DEFAULT_UP=new G(0,1,0);var ts=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jf={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),g=this._getHandJoint(c,_);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ts;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function Vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Bf(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vl(a,r,t+1/3),this.g=Vl(a,r,t),this.b=Vl(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Zt.workingToColorSpace(Xe.copy(this),t),Math.round(Jt(Xe.r*255,0,255))*65536+Math.round(Jt(Xe.g*255,0,255))*256+Math.round(Jt(Xe.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=dn){Zt.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Zi),Dn.s===0&&(Dn.h=Zi.h),Zi.s===0&&(Zi.h=Dn.h);let n=Nl(Dn.h,Zi.h,e),s=Nl(Dn.s,Zi.s,e),r=Nl(Dn.l,Zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new jt;jt.NAMES=$u;var dr=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new G,li=new G,Wl=new G,ci=new G,Es=new G,As=new G,Zh=new G,$l=new G,Xl=new G,ql=new G,Yl=new se,Zl=new se,Jl=new se,fr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),li.subVectors(n,e),Wl.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(li),l=Fn.dot(Wl),c=li.dot(li),h=li.dot(Wl),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Yl.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,n),Jl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yl,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector(Jl,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),li.subVectors(t,e),Fn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),As.subVectors(r,n),$l.subVectors(t,n);let l=Es.dot($l),c=As.dot($l);if(l<=0&&c<=0)return e.copy(n);Xl.subVectors(t,s);let h=Es.dot(Xl),m=As.dot(Xl);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);ql.subVectors(t,r);let f=Es.dot(ql),p=As.dot(ql);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(As,o);let d=h*p-f*m;if(d<=0&&m-h>=0&&f-p>=0)return Zh.subVectors(r,s),o=(m-h)/(m-h+(f-p)),e.copy(s).addScaledVector(Zh,o);let g=1/(d+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Es,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ir),ha.subVectors(this.max,ir),Ts.subVectors(t.a,ir),Cs.subVectors(t.b,ir),Rs.subVectors(t.c,ir),!Kl(Kf,Ts,Cs,Rs,ha)))return!1;Si.subVectors(Cs,Ts),wi.subVectors(Rs,Cs),Ji.subVectors(Ts,Rs);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Ji.z,Ji.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Ji.z,0,-Ji.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Ji.y,Ji.x,0];return Kl(e,Ts,Cs,Rs,ha)?(ua.crossVectors(Si,wi),e=[ua.x,ua.y,ua.z],Kl(e,Ts,Cs,Rs,ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new G,new G,new G,new G,new G,new G,new G,new G],Nn=new G,ca=new Ti,Ts=new G,Cs=new G,Rs=new G,Si=new G,wi=new G,Ji=new G,ir=new G,ha=new G,ua=new G,Ki=new G,Kf=[1,0,0,0,1,0,0,0,1];function Kl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pe=new G,da=new It,jf=0,nn=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zf(t,this.array)}};var ns=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var is=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qf=new Ti,sr=new G,jl=new G,zs=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(jl)),this.expandByPoint(sr.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tp=0,Sn=new Se,Ql=new Kn,Ps=new G,un=new Ti,rr=new Ti,Wn=new G,fa=new G,pa=new G,Ie=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nf(t)?is:ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,un.min),pa.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(fa.addVectors(un.min,rr.min),pa.addVectors(un.max,rr.max),un.expandByPoint(fa),un.expandByPoint(pa)):(un.expandByPoint(rr.min),un.expandByPoint(rr.max))}un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wn.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),Wn.add(Ps)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new G,l[C]=new G;let h=new G,m=new G,u=new G,f=new It,p=new It,_=new It,d=new G,g=new G;function x(C,T,I){c[C]=c[T]=c[I]=1,h.fromBufferAttribute(n,C),m.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,I),m.sub(h),u.sub(h),p.sub(f),_.sub(f);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(d.copy(m).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(m,-_.x).multiplyScalar(O),o[C].add(d),o[T].add(d),o[I].add(d),l[C].add(g),l[T].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,T=M.length;C<T;++C){let I=M[C],O=I.start,L=I.count;for(let N=O,U=Math.min(t.count,O+L);N<U;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new G,E=new G,S=new G,v=new G;function b(C){S.fromBufferAttribute(s,C),v.copy(S);let T=o[C];y.copy(T),y.sub(S.multiplyScalar(S.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),E.crossVectors(v,T);let O=E.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,O)}for(let C=0,T=n.count;C<T;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,m=new G;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wn.fromBufferAttribute(t,e),Wn.normalize(),t.setXYZ(e,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new nn(u,h,m)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let f=c[m];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,f=m.length;u<f;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tc=new G,ep=new G,np=new Ot,Un=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tc.subVectors(n,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||np.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ip=0,ss=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Ws,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new G,ec=new G,ma=new G,ga=new G,qa=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ec.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(ec);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ma),o=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-a*a),m,u,f,p;if(h>0)if(m=a*l-o,u=a*o-l,p=r*h,m>=0)if(u>=-p)if(u<=p){let _=1/h;m*=_,u*=_,f=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;else u<=-p?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c):u<=p?(m=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(ec).addScaledVector(ma,u),f}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,d=e.z-a.z,g=n.x-a.x,x=n.y-a.y,M=n.z-a.z,y=Math.abs(l),E=Math.abs(c),S=Math.abs(h),v,b,C,T,I,O,L,N,U,P,D,X;if(y>=E&&y>=S?(C=l,O=m,U=p,X=g,l>=0?(v=c,b=h,T=u,I=f,L=_,N=d,P=x,D=M):(v=h,b=c,T=f,I=u,L=d,N=_,P=M,D=x)):E>=S?(C=c,O=u,U=_,X=x,c>=0?(v=h,b=l,T=f,I=m,L=d,N=p,P=M,D=g):(v=l,b=h,T=m,I=f,L=p,N=d,P=g,D=M)):(C=h,O=f,U=d,X=M,h>=0?(v=l,b=c,T=m,I=u,L=p,N=_,P=g,D=x):(v=c,b=l,T=u,I=m,L=_,N=p,P=x,D=g)),C===0)return null;let q=v/C,j=b/C,dt=1/C,yt=T-q*O,Gt=I-j*O,K=L-q*U,mt=N-j*U,bt=P-q*X,Rt=D-j*X,ft=bt*mt-Rt*K,Bt=yt*Rt-Gt*bt,_e=K*Gt-mt*yt;if(s){if(ft<0||Bt<0||_e<0)return null}else if((ft<0||Bt<0||_e<0)&&(ft>0||Bt>0||_e>0))return null;let Pt=ft+Bt+_e;if(Pt===0)return null;let Qt=dt*(ft*O+Bt*U+_e*X);return(Pt>0?Qt<0:Qt>0)?null:this.at(Qt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ya=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jh=new Se,ji=new qa,va=new zs,Kh=new G,xa=new G,ya=new G,_a=new G,jh=new G,Qh=new G,tu=new G,ba=new It,Ma=new It,Sa=new It,nc=new se,wa=new se,eu=new G,Ea=new G,le=class extends Kn{constructor(t=new Ie,e=new Ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){wa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(nc.fromBufferAttribute(a[c],e),o?wa.addScaledVector(nc,m):wa.addScaledVector(nc.sub(n),m))}n.add(wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(va.containsPoint(ji.origin)===!1&&(ji.intersectSphere(va,Kh)===null||ji.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),ji.copy(t.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let d=u[p],g=a[d.materialIndex],x=Math.max(d.start,f.start),M=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let y=x,E=M;y<E;y+=3){let S=o.getX(y),v=o.getX(y+1),b=o.getX(y+2);s=Aa(this,g,t,n,c,h,m,S,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let d=p,g=_;d<g;d+=3){let x=o.getX(d),M=o.getX(d+1),y=o.getX(d+2);s=Aa(this,a,t,n,c,h,m,x,M,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let d=u[p],g=a[d.materialIndex],x=Math.max(d.start,f.start),M=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let y=x,E=M;y<E;y+=3){let S=y,v=y+1,b=y+2;s=Aa(this,g,t,n,c,h,m,S,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let d=p,g=_;d<g;d+=3){let x=d,M=d+1,y=d+2;s=Aa(this,a,t,n,c,h,m,x,M,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function sp(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:i}}function Aa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xa),i.getVertexAttribute("position",l,ya),i.getVertexAttribute("position",c,_a);let h=sp(i,t,e,n,xa,ya,_a,eu);if(h){let m=new G;fr.getBarycoord(eu,xa,ya,_a,m),s&&(i.getVertexAttribute("uv",o,ba),i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",c,Sa),h.uv=new It().addScaledVector(ba,m.x).addScaledVector(Ma,m.y).addScaledVector(Sa,m.z)),r&&(i.getVertexAttribute("uv1",o,ba),i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",c,Sa),h.uv1=new It().addScaledVector(ba,m.x).addScaledVector(Ma,m.y).addScaledVector(Sa,m.z)),a&&(i.getVertexAttribute("normal",o,jh),i.getVertexAttribute("normal",l,Qh),i.getVertexAttribute("normal",c,tu),h.normal=new G().addScaledVector(jh,m.x).addScaledVector(Qh,m.y).addScaledVector(tu,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};fr.getNormal(xa,ya,_a,u.normal),h.face=u,h.barycoord=m}return h}var rs=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,h=ve,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Be=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Qi=new zs,rp=new It(.5,.5),Ta=new G,as=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],f=r[7],p=r[8],_=r[9],d=r[10],g=r[11],x=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-p,E-x).normalize(),s[1].setComponents(c+a,f+h,g+p,E+x).normalize(),s[2].setComponents(c+o,f+m,g+_,E+M).normalize(),s[3].setComponents(c-o,f-m,g-_,E-M).normalize(),n)s[4].setComponents(l,u,d,y).normalize(),s[5].setComponents(c-l,f-u,g-d,E-y).normalize();else if(s[4].setComponents(c-l,f-u,g-d,E-y).normalize(),e===wn)s[5].setComponents(c+l,f+u,g+d,E+y).normalize();else if(e===lr)s[5].setComponents(l,u,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=rp.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nu=new Se,Za=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new as),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var pr=class extends sn{constructor(t=[],e=mi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var fi=class extends sn{constructor(t,e,n=On,s,r,a,o=ve,l=ve,c,h=Yn,m=1){if(h!==Yn&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mr=class extends fi{constructor(t,e=On,n=mi,s,r,a=ve,o=ve,l,c=Yn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(m,2));function p(_,d,g,x,M,y,E,S,v,b,C){let T=y/v,I=E/b,O=y/2,L=E/2,N=S/2,U=v+1,P=b+1,D=0,X=0,q=new G;for(let j=0;j<P;j++){let dt=j*I-L;for(let yt=0;yt<U;yt++){let Gt=yt*T-O;q[_]=Gt*x,q[d]=dt*M,q[g]=N,c.push(q.x,q.y,q.z),q[_]=0,q[d]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),m.push(yt/v),m.push(1-j/b),D+=1}}for(let j=0;j<b;j++)for(let dt=0;dt<v;dt++){let yt=u+dt+U*j,Gt=u+dt+U*(j+1),K=u+(dt+1)+U*(j+1),mt=u+(dt+1)+U*j;l.push(yt,Gt,mt),l.push(Gt,K,mt),X+=6}o.addGroup(f,X,C),f+=X,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vr=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],f=[],p=0,_=[],d=n/2,g=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function x(){let y=new G,E=new G,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let C=[],T=b/r,I=T*(e-t)+t;for(let O=0;O<=s;O++){let L=O/s,N=L*l+o,U=Math.sin(N),P=Math.cos(N);E.x=I*U,E.y=-T*n+d,E.z=I*P,m.push(E.x,E.y,E.z),y.set(U,v,P).normalize(),u.push(y.x,y.y,y.z),f.push(L,1-T),C.push(p++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let T=_[C][b],I=_[C+1][b],O=_[C+1][b+1],L=_[C][b+1];(t>0||C!==0)&&(h.push(T,I,L),S+=3),(e>0||C!==r-1)&&(h.push(I,O,L),S+=3)}c.addGroup(g,S,0),g+=S}function M(y){let E=p,S=new It,v=new G,b=0,C=y===!0?t:e,T=y===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,d*T,0),u.push(0,T,0),f.push(.5,.5),p++;let I=p;for(let O=0;O<=s;O++){let N=O/s*l+o,U=Math.cos(N),P=Math.sin(N);v.x=C*P,v.y=d*T,v.z=C*U,m.push(v.x,v.y,v.z),u.push(0,T,0),S.x=U*.5+.5,S.y=P*.5*T+.5,f.push(S.x,S.y),p++}for(let O=0;O<s;O++){let L=E+O,N=I+O;y===!0?h.push(N,N+1,L):h.push(N+1,N,L),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ja=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new G,y=new G,E=new G;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],y),f(e[S+2],E),l(M,y,E,x)}function l(x,M,y,E){let S=E+1,v=[];for(let b=0;b<=S;b++){v[b]=[];let C=x.clone().lerp(y,b/S),T=M.clone().lerp(y,b/S),I=S-b;for(let O=0;O<=I;O++)O===0&&b===S?v[b][O]=C:v[b][O]=C.clone().lerp(T,O/I)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let T=Math.floor(C/2);C%2===0?(u(v[b][T+1]),u(v[b+1][T]),u(v[b][T])):(u(v[b][T+1]),u(v[b+1][T+1]),u(v[b+1][T]))}}function c(x){let M=new G;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let x=new G;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=d(x)/2/Math.PI+.5,E=g(x)/Math.PI+.5;a.push(y,1-E)}p(),m()}function m(){for(let x=0;x<a.length;x+=6){let M=a[x+0],y=a[x+2],E=a[x+4],S=Math.max(M,y,E),v=Math.min(M,y,E);S>.9&&v<.1&&(M<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,M){let y=x*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let x=new G,M=new G,y=new G,E=new G,S=new It,v=new It,b=new It;for(let C=0,T=0;C<r.length;C+=9,T+=6){x.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),S.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),E.copy(x).add(M).add(y).divideScalar(3);let I=d(E);_(S,T+0,x,I),_(v,T+2,M,I),_(b,T+4,y,I)}}function _(x,M,y,E){E<0&&x.x===1&&(a[M]=x.x-1),y.x===0&&y.z===0&&(a[M]=E/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var xr=class i extends Ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},yr=class i extends Ie{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,m=new G,u=new It,f=new G,p=new G,_=new G,d=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:d=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-d,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-d,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=e;x++){let M=n+x*h*s,y=Math.sin(M),E=Math.cos(M);for(let S=0;S<=t.length-1;S++){m.x=t[S].x*y,m.y=t[S].y,m.z=t[S].x*E,a.push(m.x,m.y,m.z),u.x=x/e,u.y=S/(t.length-1),o.push(u.x,u.y);let v=l[3*S+0]*y,b=l[3*S+1],C=l[3*S+0]*E;c.push(v,b,C)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let y=M+x*t.length,E=y,S=y+t.length,v=y+t.length+1,b=y+1;r.push(E,S,b),r.push(v,b,S)}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("uv",new Xt(o,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var pi=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,u=e/l,f=[],p=[],_=[],d=[];for(let g=0;g<h;g++){let x=g*u-a;for(let M=0;M<c;M++){let y=M*m-r;p.push(y,-x,0),_.push(0,0,1),d.push(M/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let M=x+c*g,y=x+c*(g+1),E=x+1+c*(g+1),S=x+1+c*g;f.push(M,y,S),f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gs=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],m=[],u=new G,f=new G,p=new G;for(let _=0;_<=n;_++){let d=a+_/n*o;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(t+e*Math.cos(d))*Math.cos(x),f.y=(t+e*Math.cos(d))*Math.sin(x),f.z=e*Math.sin(d),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),m.push(g/s),m.push(_/n)}}for(let _=1;_<=n;_++)for(let d=1;d<=s;d++){let g=(s+1)*_+d-1,x=(s+1)*(_-1)+d-1,M=(s+1)*(_-1)+d,y=(s+1)*_+d;l.push(g,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(iu(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ap(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Xu={clone:us,merge:qe},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ja=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},to=class extends Ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rc:r=t,o=2*e-n;break;case ac:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:a=t,l=2*n-e;break;case ac:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,d=_*p,g=-u*d+2*u*_-u*p,x=(1+u)*d+(-1.5-2*u)*_+(-.5+u)*p+1,M=(-1-f)*d+(1.5+f)*_+.5*p,y=f*d-f*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+x*a[c+E]+M*a[l+E]+y*a[m+E];return r}},eo=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},no=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},io=class extends Ri{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let p=(n-e)/(s-e),_=1-p;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],d=a[l+p],g=f*u+p*2,x=m[g],M=m[g+1],y=t*u+p*2,E=h[y],S=h[y+1],v=hp(n,e,x,E,s);r[p]=qu(v,_,M,S,d)}return r}};function qu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=qu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ca(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ca(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ca(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Of(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,u=m-n,f=m+n;for(let p=0;p!==n;++p){let _=e[m+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[m+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Ha;var Pi=class extends pn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ar;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};so.prototype.ValueTypeName="color";var ro=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="number";var ao=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},_r=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends pn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ar;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};oo.prototype.ValueTypeName="vector";var lo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let f=c[m],p=c[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yu=new lo,co=class{constructor(t){this.manager=t!==void 0?t:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ra=new G,Pa=new Jn,$n=new G,br=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Pa,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Pa,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ra,Pa,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Pa,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new G,au=new It,ou=new It,Ke=class extends br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(Fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,au,ou),e.subVectors(ou,au)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ho=class extends br{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var rn=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ls=-90,Ds=1,Hs=class extends Kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uo=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zc="\\[\\]\\.:\\/",up=new RegExp("["+zc+"]","g"),Gc="[^"+zc+"]",dp="[^"+zc.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Gc),pp=/(WCOD+)?/.source.replace("WCOD",dp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),vp=new RegExp("^"+fp+pp+mp+gp+"$"),xp=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],oc=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(up,"")}static parseTrackName(t){let e=vp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(n)||Ia.includes(e.objectIndex)||Ia.includes(s)||Ia.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=oc;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var lc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Hc(i,t,e,n){let s=yp(n);switch(e){case Rc:return i*t;case Ic:return i*t/s.components*s.byteLength;case vo:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case xo:return i*t*2/s.components*s.byteLength;case Pc:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case yo:return i*t*4/s.components*s.byteLength;case Er:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:case So:return Math.max(i,16)*Math.max(t,8)/4;case _o:case Mo:return Math.max(i,8)*Math.max(t,8)/2;case wo:case Eo:case To:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Rr:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wo:case $o:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qo:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pr:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(i){switch(i){case mn:case Ec:return{byteLength:1,components:1};case $s:case Ac:case Bn:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case On:case po:case Qe:return{byteLength:4,components:1};case Tc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tp(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,m),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,m);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let _=u[f],d=u[p];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++f,u[f]=d)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let d=u[p];i.bufferSubData(h,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ym=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Em=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Am=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Om=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,d0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,m0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,M0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,F0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,N0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,U0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,X0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Y0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Z0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,j0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ng=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ig=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:Cp,alphahash_pars_fragment:Rp,alphamap_fragment:Pp,alphamap_pars_fragment:Ip,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Fp,aomap_pars_fragment:Np,batching_pars_vertex:Up,batching_vertex:Op,begin_vertex:Bp,beginnormal_vertex:kp,bsdfs:zp,iridescence_fragment:Gp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Wp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:Zp,color_vertex:Jp,common:Kp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:tm,emissivemap_fragment:em,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:am,envmap_pars_fragment:om,envmap_pars_vertex:lm,envmap_physical_pars_fragment:ym,envmap_vertex:cm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:dm,fog_pars_fragment:fm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:vm,lights_pars_begin:xm,lights_toon_fragment:_m,lights_toon_pars_fragment:bm,lights_phong_fragment:Mm,lights_phong_pars_fragment:Sm,lights_physical_fragment:wm,lights_physical_pars_fragment:Em,lights_fragment_begin:Am,lights_fragment_maps:Tm,lights_fragment_end:Cm,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Pm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Fm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Om,metalnessmap_fragment:Bm,metalnessmap_pars_fragment:km,morphinstance_vertex:zm,morphcolor_vertex:Gm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Vm,morphtarget_vertex:Wm,normal_fragment_begin:$m,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:Ym,normal_vertex:Zm,normalmap_pars_fragment:Jm,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:t0,opaque_fragment:e0,packing:n0,premultiplied_alpha_fragment:i0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:a0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:h0,shadowmap_vertex:u0,shadowmask_pars_fragment:d0,skinbase_vertex:f0,skinning_pars_vertex:p0,skinning_vertex:m0,skinnormal_vertex:g0,specularmap_fragment:v0,specularmap_pars_fragment:x0,tonemapping_fragment:y0,tonemapping_pars_fragment:_0,transmission_fragment:b0,transmission_pars_fragment:M0,uv_pars_fragment:S0,uv_pars_vertex:w0,uv_vertex:E0,worldpos_vertex:A0,background_vert:T0,background_frag:C0,backgroundCube_vert:R0,backgroundCube_frag:P0,cube_vert:I0,cube_frag:L0,depth_vert:D0,depth_frag:F0,distance_vert:N0,distance_frag:U0,equirect_vert:O0,equirect_frag:B0,linedashed_vert:k0,linedashed_frag:z0,meshbasic_vert:G0,meshbasic_frag:H0,meshlambert_vert:V0,meshlambert_frag:W0,meshmatcap_vert:$0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:Y0,meshphong_vert:Z0,meshphong_frag:J0,meshphysical_vert:K0,meshphysical_frag:j0,meshtoon_vert:Q0,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:ag},Fr=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ci(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:os});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===cs&&(e.minFilter=Ge),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new le(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,t,e){return new Fr(i,{minFilter:cs,generateMipmaps:t,type:Bn,colorSpace:es,depthBuffer:e})}function qs(i,t,e){return new En({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:je,blending:os,depthTest:!1,depthWrite:!1})}function Zu(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ju(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var og=256,Ku=256,lg=512,$c=class{constructor(t){this._cubeMapGenerator=new Qo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jo(6/r),16),og),o=Math.min(2*a,Ku),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tl(a,!1,!1),n.texture.minFilter=Ge);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cg());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jo(s),Ku),lg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function cg(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var xt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ei={basic:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:qe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:qe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new jt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:qe([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:qe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:qe([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:qe([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:qe([xt.common,xt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:qe([xt.lights,xt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};ei.physical={uniforms:qe([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Ko={r:0,b:0,g:0},hg=new Se,vd=new Ot;vd.set(-1,0,0,0,1,0,0,0,1);function ug(i,t,e,n,s,r){let a=new jt(0),o=s===!0?0:1,l,c,h=null,m=0,u=null,f=new WeakMap,p=null;function _(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let v=S.mapping;(v===mi||v===Di||v===Sr||v===wr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(E):S=t.get(S)}return S}function d(E){let S=E.background,v=f.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(E,v));let b=E.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new $c(i)),v.renderTarget=p.fromTexture(S,b,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(E){let S=!1,v=_(E);v===null?M(a,o):v&&v.isColor&&(M(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,S){let v=_(S);v&&v.isCubeTexture?(c===void 0&&(c=new le(new Ci(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:us(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vd),c.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ie,(h!==v||m!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new le(new pi(2,2),new En({name:"BackgroundMaterial",uniforms:us(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,S){E.getRGB(Ko,kc(i)),e.buffers.color.setClear(Ko.r,Ko.g,Ko.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:g,addToRenderList:x,dispose:y}}function dg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,O,L,N,U){let P=!1,D=m(I,N,L,O);r!==D&&(r=D,c(r.object)),P=f(I,N,L,U),P&&p(I,N,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,y(I,O,L,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function m(I,O,L,N){let U=N.wireframe===!0,P=n[O.id];P===void 0&&(P={},n[O.id]=P);let D=I.isInstancedMesh===!0?I.id:0,X=P[D];X===void 0&&(X={},P[D]=X);let q=X[L.id];q===void 0&&(q={},X[L.id]=q);let j=q[U];return j===void 0&&(j=u(l()),q[U]=j),j}function u(I){let O=[],L=[],N=[];for(let U=0;U<e;U++)O[U]=0,L[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,O,L,N){let U=r.attributes,P=O.attributes,D=0,X=L.getAttributes();for(let q in X)if(X[q].location>=0){let dt=U[q],yt=P[q];if(yt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor)),dt===void 0||dt.attribute!==yt||yt&&dt.data!==yt.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function p(I,O,L,N){let U={},P=O.attributes,D=0,X=L.getAttributes();for(let q in X)if(X[q].location>=0){let dt=P[q];dt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor));let yt={};yt.attribute=dt,dt&&dt.data&&(yt.data=dt.data),U[q]=yt,D++}r.attributes=U,r.attributesNum=D,r.index=N}function _(){let I=r.newAttributes;for(let O=0,L=I.length;O<L;O++)I[O]=0}function d(I){g(I,0)}function g(I,O){let L=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;L[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),U[I]!==O&&(i.vertexAttribDivisor(I,O),U[I]=O)}function x(){let I=r.newAttributes,O=r.enabledAttributes;for(let L=0,N=O.length;L<N;L++)O[L]!==I[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function M(I,O,L,N,U,P,D){D===!0?i.vertexAttribIPointer(I,O,L,U,P):i.vertexAttribPointer(I,O,L,N,U,P)}function y(I,O,L,N){_();let U=N.attributes,P=L.getAttributes(),D=O.defaultAttributeValues;for(let X in P){let q=P[X];if(q.location>=0){let j=U[X];if(j===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let dt=j.normalized,yt=j.itemSize,Gt=t.get(j);if(Gt===void 0)continue;let K=Gt.buffer,mt=Gt.type,bt=Gt.bytesPerElement,Rt=mt===i.INT||mt===i.UNSIGNED_INT||j.gpuType===po;if(j.isInterleavedBufferAttribute){let ft=j.data,Bt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,_e=j.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Pt=0;Pt<q.locationSize;Pt++)g(q.location+Pt,ft.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Pt=0;Pt<q.locationSize;Pt++)d(q.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Pt=0;Pt<q.locationSize;Pt++)M(q.location+Pt,yt/q.locationSize,mt,dt,Bt*bt,(_e+yt/q.locationSize*Pt)*bt,Rt)}else{if(j.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)g(q.location+ft,j.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ft=0;ft<q.locationSize;ft++)d(q.location+ft);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ft=0;ft<q.locationSize;ft++)M(q.location+ft,yt/q.locationSize,mt,dt,yt*bt,yt/q.locationSize*ft*bt,Rt)}}else if(D!==void 0){let dt=D[X];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(q.location,dt);break;case 3:i.vertexAttrib3fv(q.location,dt);break;case 4:i.vertexAttrib4fv(q.location,dt);break;default:i.vertexAttrib1fv(q.location,dt)}}}}x()}function E(){C();for(let I in n){let O=n[I];for(let L in O){let N=O[L];for(let U in N){let P=N[U];for(let D in P)h(P[D].object),delete P[D];delete N[U]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let L in O){let N=O[L];for(let U in N){let P=N[U];for(let D in P)h(P[D].object),delete P[D];delete N[U]}}delete n[I.id]}function v(I){for(let O in n){let L=n[O];for(let N in L){let U=L[N];if(U[I.id]===void 0)continue;let P=U[I.id];for(let D in P)h(P[D].object),delete P[D];delete U[I.id]}}}function b(I){for(let O in n){let L=n[O],N=I.isInstancedMesh===!0?I.id:0,U=L[N];if(U!==void 0){for(let P in U){let D=U[P];for(let X in D)h(D[X].object),delete D[X];delete U[P]}delete L[N],Object.keys(L).length===0&&delete n[O]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:d,disableUnusedAttributes:x}}function fg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==gn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==mn&&v!==Qe&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:S}}function mg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let f=m.length!==0||u||n!==0||s;return s=u,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,f){let p=m.clippingPlanes,_=m.clipIntersection,d=m.clipShadows,g=i.get(m);if(!s||p===null||p.length===0||r&&!d)r?h(null):c();else{let x=r?0:n,M=x*4,y=g.clippingState||null;l.value=y,y=h(p,u,M,f);for(let E=0;E!==M;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,f,p){let _=m!==null?m.length:0,d=null;if(_!==0){if(d=l.value,p!==!0||d===null){let g=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<g)&&(d=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(m[M]).applyMatrix4(x,o),a.normal.toArray(d,y),d[y+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}var ju=256,gg=3,vg=20,xd=256,yd=16,xg=3,yg=new G,_g=new jt,el=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=yg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(_g));let d=new Hs(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,Jo(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Di?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tl(t,!1,!1),n=Math.log2(t)-gg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bg(),this._integrationMaterial=Mg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-xg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function bg(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mg(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sg(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Sr||f===wr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Fr(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Sr||f===wr,_=f===mi||f===Di;if(p||_){let d=e.get(u),g=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new el(i)),d=p?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let x=u.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new el(i)),d=p?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,f){return f===Sr?u.mapping=mi:f===wr&&(u.mapping=Di),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Eg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let d in _)t.update(_[d],i.ARRAY_BUFFER)}function m(p){let _=p.index,d=p.attributes.position,g=0;if(d===void 0)return;let x=_!==null?_.count:d.count-1,M=d.count>=65535?is:ns,y=new M(Math.ceil(x/3)*6,1),E=y.array;if(_!==null){let v=_.array;g=_.version;for(let b=0,C=0;b<x;b+=3){let T=v[b+0],I=v[b+1],O=v[b+2];E[C++]=T,E[C++]=I,E[C++]=I,E[C++]=O,E[C++]=O,E[C++]=T}}else{g=d.version;for(let v=0,b=0;v<x;v+=3){let C=v+0,T=v+1,I=v+2;E[b++]=C,E[b++]=T,E[b++]=T,E[b++]=I,E[b++]=I,E[b++]=C}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function u(p){let _=r.get(p);if(_){let d=p.index;d!==null&&_.version<d.version&&m(p)}else m(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Tg(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function c(m,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,m*a,f),e.update(u,n,f))}function h(m,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,f);let _=0;for(let d=0;d<f;d++)_+=u[d];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rg(i,t,e){let n=new WeakMap,s=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==m){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*m),v=new hr(S,y,E,m);v.type=Qe,v.needsUpdate=!0;let b=M*4;for(let T=0;T<m;T++){let I=d[T],O=g[T],L=x[T],N=y*E*4*T;for(let U=0;U<I.count;U++){let P=U*b;f===!0&&(s.fromBufferAttribute(I,U),S[N+P+0]=s.x,S[N+P+1]=s.y,S[N+P+2]=s.z,S[N+P+3]=0),p===!0&&(s.fromBufferAttribute(O,U),S[N+P+4]=s.x,S[N+P+5]=s.y,S[N+P+6]=s.z,S[N+P+7]=0),_===!0&&(s.fromBufferAttribute(L,U),S[N+P+8]=s.x,S[N+P+9]=s.y,S[N+P+10]=s.z,S[N+P+11]=L.itemSize===4?s.w:1)}}u={count:m,texture:v,size:new It(y,E)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Pg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ig={[gc]:"LINEAR_TONE_MAPPING",[vc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function Lg(i,t,e,n,s,r){let a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ie;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let m=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new le(h,m),f=new ho(-1,1,1,-1,0,1),p=null,_=null,d=!1,g,x=null,M=[],y=!1,E=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let b=0;b<M.length;b++){let C=M[b];C.setSize&&C.setSize(S,v)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let v=a.width,b=a.height;M.length>0&&o===null&&(o=new fn(v,b,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(v,b,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new fi(v,b),r===!0&&(c.format=Qn,c.type=hs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<M.length;T++){let I=M[T];I.setSize&&I.setSize(v,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,v){if(d||S.toneMapping===jn&&M.length===0)return!1;if(x=v,v!==null){let b=v.width,C=v.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=jn,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,d=!0;let v=performance.now(),b=(v-E)/1e3;E=v;let C=a,T=o;for(let I=0;I<M.length;I++){let O=M[I];O.enabled!==!1&&(O.render(S,T,C,b),O.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,m.defines={},Zt.getTransfer(p)===ie&&(m.defines.SRGB_TRANSFER="");let I=Ig[_];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(x),S.render(u,f),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var _d=new sn,bd=new fi(1,1),Md=new mr(1),Sd=new hr,wd=new Xa,Ed=new pr,Qu=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),Ue(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Ue(e,n)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),Ue(e,n)}}function zg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function sl(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(bd):r=_d,e.setTexture2D(t||r,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wd,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(Md):r=Ed,e.setTextureCube(t||r,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function jg(i){switch(i){case 5126:return Dg;case 35664:return Fg;case 35665:return Ng;case 35666:return Ug;case 35674:return Og;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return zg;case 35667:case 35671:return Gg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return $g;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}function Qg(i,t){i.uniform1fv(this.addr,t)}function tv(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function ev(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function nv(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function iv(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sv(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rv(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function av(i,t){i.uniform1iv(this.addr,t)}function ov(i,t){i.uniform2iv(this.addr,t)}function lv(i,t){i.uniform3iv(this.addr,t)}function cv(i,t){i.uniform4iv(this.addr,t)}function hv(i,t){i.uniform1uiv(this.addr,t)}function uv(i,t){i.uniform2uiv(this.addr,t)}function dv(i,t){i.uniform3uiv(this.addr,t)}function fv(i,t){i.uniform4uiv(this.addr,t)}function pv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sl(bd):a=_d;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function mv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wd,r[a])}function gv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sl(Md):a=Ed;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function vv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sd,r[a])}function xv(i){switch(i){case 5126:return Qg;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return vv}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function sd(i,t){i.seq.push(t),i.map[t.id]=t}function yv(i,t,e){let n=i.name,s=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sd(e,c===void 0?new Xc(o,i,t):new qc(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Yc(o),sd(e,m)),e=m}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _v=37297,bv=0;function Mv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ad=new Ot;function Sv(i){Zt._getMatrix(ad,Zt.workingColorSpace,i);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case or:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function od(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mv(i.getShaderSource(t),o)}else return r}function wv(i,t){let e=Sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ev={[gc]:"Linear",[vc]:"Reinhard",[xc]:"Cineon",[yc]:"ACESFilmic",[bc]:"AgX",[Mc]:"Neutral",[_c]:"Custom"};function Av(i,t){let e=Ev[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new G;function Tv(){Zt.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Dr(i){return i!==""}function ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(Iv,Lv)}function Lv(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(Dv,Fv)}function Fv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Nv={[Mr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Uv(i){return Nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ov={[Di]:"ENVMAP_MODE_REFRACTION"};function Bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ov[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kv={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Pu]:"ENVMAP_BLENDING_ADD"};function zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kv[i.combine]||"ENVMAP_BLENDING_NONE"}function Gv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Uv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bv(e),m=zv(e),u=Cv(e),f=Rv(r),p=s.createProgram(),_,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Dr).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Dr).join(`
`),d.length>0&&(d+=`
`)):(_=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),d=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?qt.tonemapping_pars_fragment:"",e.toneMapping!==jn?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),a=Zc(a),a=ld(a,e),a=cd(a,e),o=Zc(o),o=ld(o,e),o=cd(o,e),a=hd(a),o=hd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=g+_+a,M=g+d+o,y=rd(s,s.VERTEX_SHADER,x),E=rd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(E)||"",N=I.trim(),U=O.trim(),P=L.trim(),D=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{let q=od(s,y,"vertex"),j=od(s,E,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+q+`
`+j)}else N!==""?Ut("WebGLProgram: Program Info Log:",N):(U===""||P==="")&&(X=!1);X&&(T.diagnostics={runnable:D,programLog:N,vertexShader:{log:U,prefix:_},fragmentShader:{log:P,prefix:d}})}s.deleteShader(y),s.deleteShader(E),v=new Xs(s,p),b=Pv(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,_v)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var Hv=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kc(t),e.set(t,n)),n}},Kc=class{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}};function Vv(i){return i===Fi||i===Rr||i===Pr}function Wv(i,t,e,n,s,r){let a=new ur,o=new Jc,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,C,T,I,O){let L=T.fog,N=I.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,P=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=t.get(v.envMap||U,P),X=u[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Ut("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,dt=j!==void 0?j.length:0,yt=0;N.morphAttributes.position!==void 0&&(yt=1),N.morphAttributes.normal!==void 0&&(yt=2),N.morphAttributes.color!==void 0&&(yt=3);let Gt,K,mt,bt;if(X){let vt=ei[X];Gt=vt.vertexShader,K=vt.fragmentShader}else{Gt=v.vertexShader,K=v.fragmentShader;let vt=o.getVertexShaderStage(v),$t=o.getFragmentShaderStage(v);o.update(v,vt,$t),mt=vt.id,bt=$t.id}let Rt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Bt=I.isInstancedMesh===!0,_e=I.isBatchedMesh===!0,Pt=!!v.map,Qt=!!v.matcap,ae=!!D,Wt=ae&&D.isPMREMTexture===!0,Ce=!!v.aoMap,be=!!v.lightMap,yn=!!v.bumpMap&&v.wireframe===!1,pe=!!v.normalMap,Rn=!!v.displacementMap,ze=!!v.emissiveMap,cn=!!v.metalnessMap,_n=!!v.roughnessMap,bn=v.anisotropy>0,k=v.clearcoat>0,Mn=v.diffuseRoughness>0,me=v.dispersion>0,ge=v.retroreflectivity>0,lt=v.iridescence>0,De=v.sheen>0,Lt=v.transmission>0,kt=bn&&!!v.anisotropyMap,R=k&&!!v.clearcoatMap,w=k&&!!v.clearcoatNormalMap,H=k&&!!v.clearcoatRoughnessMap,et=Mn&&!!v.diffuseRoughnessMap,Q=lt&&!!v.iridescenceMap,at=lt&&!!v.iridescenceThicknessMap,ct=De&&!!v.sheenColorMap,Z=De&&!!v.sheenRoughnessMap,J=!!v.specularMap,ot=!!v.specularColorMap,Mt=!!v.specularIntensityMap,F=Lt&&!!v.transmissionMap,Y=Lt&&!!v.thicknessMap,nt=!!v.gradientMap,rt=!!v.alphaMap,pt=v.alphaTest>0,gt=!!v.alphaHash,Dt=!!v.extensions,it=jn;v.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Ht=Wt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Tt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Gt,fragmentShader:K,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:_e,batchingColor:_e&&I._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&I.instanceColor!==null,instancingMorph:Bt&&I.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:Qt,envMap:ae,envMapMode:ae&&D.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Ht.length-1:null,envMapSize:Wt?Ht[0].width:null,aoMap:Ce,lightMap:be,bumpMap:yn,normalMap:pe,displacementMap:Rn,emissiveMap:ze,normalMapObjectSpace:pe&&v.normalMapType===Du,normalMapTangentSpace:pe&&v.normalMapType===Lc,packedNormalMap:pe&&v.normalMapType===Lc&&Vv(v.normalMap.format),metalnessMap:cn,roughnessMap:_n,anisotropy:bn,anisotropyMap:kt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:Mn,diffuseRoughnessMap:et,dispersion:me,retroreflection:ge,iridescence:lt,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:De,sheenColorMap:ct,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ot,specularIntensityMap:Mt,transmission:Lt,transmissionMap:F,thicknessMap:Y,gradientMap:nt,opaque:v.transparent===!1&&v.blending===Ws&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:gt,combine:v.combine,mapUv:Pt&&f(v.map.channel),aoMapUv:Ce&&f(v.aoMap.channel),lightMapUv:be&&f(v.lightMap.channel),bumpMapUv:yn&&f(v.bumpMap.channel),normalMapUv:pe&&f(v.normalMap.channel),displacementMapUv:Rn&&f(v.displacementMap.channel),emissiveMapUv:ze&&f(v.emissiveMap.channel),metalnessMapUv:cn&&f(v.metalnessMap.channel),roughnessMapUv:_n&&f(v.roughnessMap.channel),anisotropyMapUv:kt&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:ot&&f(v.specularColorMap.channel),specularIntensityMapUv:Mt&&f(v.specularIntensityMap.channel),transmissionMapUv:F&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pe||bn),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Pt||rt),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&pe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ft,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:yt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&Zt.getTransfer(v.map.colorSpace)===ie,decodeVideoTextureEmissive:ze&&v.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(v.emissiveMap.colorSpace)===ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===we,flipSided:v.side===je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Dt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&v.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)b.push(C),b.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(d(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function d(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let b=u[v.type],C;if(b){let T=ei[b];C=Xu.clone(T.uniforms)}else C=v.uniforms;return C}function M(v,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new Gv(i,b,v,s),c.push(C),h.set(b,C)),C}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:S}}function $v(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,d,g){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:d,group:g},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=d,x.group=g),t++,x}function l(u,f,p,_,d,g,x){x.reversedDepth===!0&&(d=-d);let M=o(u,f,p,_,d,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,f,p,_,d,g){let x=o(u,f,p,_,d,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||Xv),n.length>1&&n.sort(f||dd),s.length>1&&s.sort(f||dd)}function m(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new fd,i.set(n,[a])):s>=r.length?(a=new fd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new jt};break;case"SpotLight":e={position:new G,direction:new G,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Zv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jv=0;function Kv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jv(i){let t=new Yv,e=Zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Se,a=new Se;function o(c){let h=0,m=0,u=0,f=0,p=0,_=0,d=0,g=0,x=0,M=0,y=0,E=0,S=0,v=0,b=0,C=0;c.sort(Kv);for(let I=0,O=c.length;I<O;I++){let L=c[I],N=L.color,U=L.intensity,P=L.distance,D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Fi?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*U,m+=N.g*U,u+=N.b*U;else if(L.isSunLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,j=e.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=D;let dt=q.getViewportCount();for(let yt=0;yt<dt;yt++)n.sunShadowMatrix[_+yt]=q.getMatrix(yt),n.sunShadowCascade[_+yt]=q._cascadeData[yt];_+=dt,p++}n.sun[f]=X,f++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,j=e.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=L.shadow.matrix,E++}n.directional[d]=X,d++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(N).multiplyScalar(U),X.distance=P,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[x]=X;let q=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[x]=q.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=D,v++}x++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(N).multiplyScalar(U),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=X,M++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let q=L.shadow,j=e.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=X,g++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(U),X.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[y]=X,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let T=n.hash;(T.sunLength!==f||T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==E||T.numPointShadows!==S||T.numSpotShadows!==v||T.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=d,n.spot.length=x,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,T.sunLength=f,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=E,T.numPointShadows=S,T.numSpotShadows=v,T.numSpotMaps=b,n.version=Jv++)}function l(c,h){let m=0,u=0,f=0,p=0,_=0,d=0,g=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}else if(y.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:n}}function pd(i){let t=new jv(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pd(i),t.set(s,[o])):r>=a.length?(o=new pd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nx=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ix=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],md=new Se,Lr=new G,Wc=new G;function sx(i,t,e){let n=new as,s=new It,r=new It,a=new se,o=new ja,l=new Qa,c={},h=e.maxTextureSize,m={[Li]:je,[je]:Li,[we]:we},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new le(p,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(S,v,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===hu&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(os),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=S.length;N<U;N++){let P=S[N],D=P.shadow;if(D===void 0){Ut("WebGLShadowMap:",P,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let X=D.getFrameExtents();s.multiply(X),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,D.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=q,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Vs){if(P.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new fn(s.x,s.y,{format:Fi,type:Bn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),D.map.texture.name=P.name+".shadowMap",D.map.depthTexture=new fi(s.x,s.y,Qe),D.map.depthTexture.name=P.name+".shadowMapDepth",D.map.depthTexture.format=Yn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ve,D.map.depthTexture.magFilter=ve}else P.isPointLight?(D.map=new Fr(s.x),D.map.depthTexture=new mr(s.x,On)):(D.map=new fn(s.x,s.y),D.map.depthTexture=new fi(s.x,s.y,On)),D.map.depthTexture.name=P.name+".shadowMap",D.map.depthTexture.format=Yn,this.type===Mr?(D.map.depthTexture.compareFunction=q?Fc:Dc,D.map.depthTexture.minFilter=Ge,D.map.depthTexture.magFilter=Ge):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ve,D.map.depthTexture.magFilter=ve);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let j=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();P.isPointLight!==!0&&D.updateMatrices(P,b);let dt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:b.layers;for(let yt=0;yt<j;yt++){let Gt=D.getCamera(yt);if(P.isPointLight){let K=D.camera,mt=D.matrix,bt=P.distance||K.far;bt!==K.far&&(K.far=bt,K.updateProjectionMatrix()),Lr.setFromMatrixPosition(P.matrixWorld),K.position.copy(Lr),Wc.copy(K.position),Wc.add(nx[yt]),K.up.copy(ix[yt]),K.lookAt(Wc),K.updateMatrixWorld(),mt.makeTranslation(-Lr.x,-Lr.y,-Lr.z),md.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D._frustum.setFromProjectionMatrix(md,K.coordinateSystem,K.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(D.map),i.clear());let K=D.getViewport(yt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}n=D.getFrustum(yt),y(v,b,Gt,P,dt,this.type)}D.isPointLightShadow!==!0&&this.type===Vs&&x(D,b),D.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(C,T,I)};function x(S,v){let b=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new fn(s.x,s.y,{format:Fi,type:Bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,b,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,b,f,_,null)}function M(S,v,b,C){let T=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=b.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=T.uuid,L=v.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let U=N[L];U===void 0&&(U=T.clone(),N[L]=U,v.addEventListener("dispose",E)),T=U}if(T.visible=v.visible,T.wireframe=v.wireframe,C===Vs?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:m[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=b}return T}function y(S,v,b,C,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Vs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let N=t.update(S),U=S.material;if(Array.isArray(U)){let P=N.groups;for(let D=0,X=P.length;D<X;D++){let q=P[D],j=U[q.materialIndex];if(j&&j.visible){let dt=M(S,j,C,I);S.onBeforeShadow(i,S,v,b,N,dt,q),i.renderBufferDirect(b,null,N,dt,S,q),S.onAfterShadow(i,S,v,b,N,dt,q)}}}else if(U.visible){let P=M(S,U,C,I);S.onBeforeShadow(i,S,v,b,N,P,null),i.renderBufferDirect(b,null,N,P,S,null),S.onAfterShadow(i,S,v,b,N,P,null)}}let L=S.children;for(let N=0,U=L.length;N<U;N++)y(L[N],v,b,C,T,I)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let C=c[b],T=S.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function rx(i,t){function e(){let F=!1,Y=new se,nt=null,rt=new se(0,0,0,0);return{setMask:function(pt){nt!==pt&&!F&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){F=pt},setClear:function(pt,gt,Dt,it,Ht){Ht===!0&&(pt*=it,gt*=it,Dt*=it),Y.set(pt,gt,Dt,it),rt.equals(Y)===!1&&(i.clearColor(pt,gt,Dt,it),rt.copy(Y))},reset:function(){F=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let F=!1,Y=!1,nt=null,rt=null,pt=null;return{setReversed:function(gt){if(Y!==gt){let Dt=t.get("EXT_clip_control");gt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=gt;let it=pt;pt=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(gt){gt?ft(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(gt){nt!==gt&&!F&&(i.depthMask(gt),nt=gt)},setFunc:function(gt){if(Y&&(gt=Wu[gt]),rt!==gt){switch(gt){case Fa:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=gt}},setLocked:function(gt){F=gt},setClear:function(gt){pt!==gt&&(pt=gt,Y&&(gt=1-gt),i.clearDepth(gt))},reset:function(){F=!1,nt=null,rt=null,pt=null,Y=!1}}}function s(){let F=!1,Y=null,nt=null,rt=null,pt=null,gt=null,Dt=null,it=null,Ht=null;return{setTest:function(Tt){F||(Tt?ft(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Tt){Y!==Tt&&!F&&(i.stencilMask(Tt),Y=Tt)},setFunc:function(Tt,vt,$t){(nt!==Tt||rt!==vt||pt!==$t)&&(i.stencilFunc(Tt,vt,$t),nt=Tt,rt=vt,pt=$t)},setOp:function(Tt,vt,$t){(gt!==Tt||Dt!==vt||it!==$t)&&(i.stencilOp(Tt,vt,$t),gt=Tt,Dt=vt,it=$t)},setLocked:function(Tt){F=Tt},setClear:function(Tt){Ht!==Tt&&(i.clearStencil(Tt),Ht=Tt)},reset:function(){F=!1,Y=null,nt=null,rt=null,pt=null,gt=null,Dt=null,it=null,Ht=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},u={},f=new WeakMap,p=[],_=null,d=!1,g=null,x=null,M=null,y=null,E=null,S=null,v=null,b=new jt(0,0,0),C=0,T=!1,I=null,O=null,L=null,N=null,U=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),D=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),D=X>=2);let j=null,dt={},yt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),K=new se().fromArray(yt),mt=new se().fromArray(Gt);function bt(F,Y,nt,rt){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(F,gt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<nt;Dt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(Y+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let Rt={};Rt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Ns),pe(!1),Rn(cc),ft(i.CULL_FACE),be(os);function ft(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Bt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function _e(F,Y){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[F]===Y?!1:(i.bindFramebuffer(F,Y),u[F]=Y,!0)}function Pt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function Qt(F,Y){let nt=p,rt=!1;if(F){nt=f.get(Y),nt===void 0&&(nt=[],f.set(Y,nt));let pt=F.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Dt=pt.length;gt<Dt;gt++)nt[gt]=i.COLOR_ATTACHMENT0+gt;nt.length=pt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function ae(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let Wt={[ls]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};Wt[pu]=i.MIN,Wt[mu]=i.MAX;let Ce={[gu]:i.ZERO,[vu]:i.ONE,[xu]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[bu]:i.ONE_MINUS_DST_ALPHA,[Eu]:i.CONSTANT_COLOR,[Au]:i.ONE_MINUS_CONSTANT_COLOR,[Tu]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function be(F,Y,nt,rt,pt,gt,Dt,it,Ht,Tt){if(F===os){d===!0&&(Bt(i.BLEND),d=!1);return}if(d===!1&&(ft(i.BLEND),d=!0),F!==uu){if(F!==g||Tt!==T){if((x!==ls||E!==ls)&&(i.blendEquation(i.FUNC_ADD),x=ls,E=ls),Tt)switch(F){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",F);break}else switch(F){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uc:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",F);break}M=null,y=null,S=null,v=null,b.set(0,0,0),C=0,g=F,T=Tt}return}pt=pt||Y,gt=gt||nt,Dt=Dt||rt,(Y!==x||pt!==E)&&(i.blendEquationSeparate(Wt[Y],Wt[pt]),x=Y,E=pt),(nt!==M||rt!==y||gt!==S||Dt!==v)&&(i.blendFuncSeparate(Ce[nt],Ce[rt],Ce[gt],Ce[Dt]),M=nt,y=rt,S=gt,v=Dt),(it.equals(b)===!1||Ht!==C)&&(i.blendColor(it.r,it.g,it.b,Ht),b.copy(it),C=Ht),g=F,T=!1}function yn(F,Y){F.side===we?Bt(i.CULL_FACE):ft(i.CULL_FACE);let nt=F.side===je;Y&&(nt=!nt),pe(nt),F.blending===Ws&&F.transparent===!1?be(os):be(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let rt=F.stencilWrite;o.setTest(rt),rt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),cn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Rn(F){F!==lu?(ft(i.CULL_FACE),F!==O&&(F===cc?i.cullFace(i.BACK):F===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),O=F}function ze(F){F!==L&&(D&&i.lineWidth(F),L=F)}function cn(F,Y,nt){F?(ft(i.POLYGON_OFFSET_FILL),(N!==Y||U!==nt)&&(N=Y,U=nt,a.getReversed()&&(Y=-Y,nt=-nt),i.polygonOffset(Y,nt))):Bt(i.POLYGON_OFFSET_FILL)}function _n(F){F?ft(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function bn(F){F===void 0&&(F=i.TEXTURE0+P-1),j!==F&&(i.activeTexture(F),j=F)}function k(F,Y,nt){nt===void 0&&(j===null?nt=i.TEXTURE0+P-1:nt=j);let rt=dt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},dt[nt]=rt),(rt.type!==F||rt.texture!==Y)&&(j!==nt&&(i.activeTexture(nt),j=nt),i.bindTexture(F,Y||Rt[F]),rt.type=F,rt.texture=Y)}function Mn(){let F=dt[j];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function lt(){try{i.texSubImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function De(){try{i.texSubImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function R(){try{i.texStorage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function H(){try{i.texImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function et(){try{i.texImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function Q(F){return m[F]!==void 0?m[F]:i.getParameter(F)}function at(F,Y){m[F]!==Y&&(i.pixelStorei(F,Y),m[F]=Y)}function ct(F){K.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function Z(F){mt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),mt.copy(F))}function J(F,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let rt=nt.get(F);rt===void 0&&(rt=i.getUniformBlockIndex(Y,F.name),i.uniformBlockBinding(Y,rt,rt),nt.set(F,rt))}function ot(F,Y,nt){let pt=c.get(Y).get(F);l[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},j=null,dt={},u={},l={},f=new WeakMap,p=[],_=null,d=!1,g=null,x=null,M=null,y=null,E=null,S=null,v=null,b=new jt(0,0,0),C=0,T=!1,I=null,O=null,L=null,N=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Bt,bindFramebuffer:_e,getBoundFramebuffer:Pt,drawBuffers:Qt,useProgram:ae,setBlending:be,setMaterial:yn,setFlipSided:pe,setCullFace:Rn,setLineWidth:ze,setPolygonOffset:cn,setScissorTest:_n,activeTexture:bn,bindTexture:k,unbindTexture:Mn,compressedTexImage2D:me,compressedTexImage3D:ge,texImage2D:H,texImage3D:et,pixelStorei:at,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ot,texStorage2D:R,texStorage3D:w,texSubImage2D:lt,texSubImage3D:De,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ct,viewport:Z,reset:Mt}}function ax(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,m=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return d?new OffscreenCanvas(R,w):cr("canvas")}function x(R,w,H){let et=1,Q=kt(R);if((Q.width>H||Q.height>H)&&(et=H/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(et*Q.width),ct=Math.floor(et*Q.height);u===void 0&&(u=g(at,ct));let Z=w?g(at,ct):u;return Z.width=at,Z.height=ct,Z.getContext("2d").drawImage(R,0,0,at,ct),Ut("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ct+")."),Z}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function M(R){return R.type===Qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,w,H,et,Q,at=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8),H===i.UNSIGNED_SHORT&&ct&&(Z=ct.R16_EXT),H===i.SHORT&&ct&&(Z=ct.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),w===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8),H===i.UNSIGNED_SHORT&&ct&&(Z=ct.RG16_EXT),H===i.SHORT&&ct&&(Z=ct.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&ct&&(Z=ct.RGB16_EXT),H===i.SHORT&&ct&&(Z=ct.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let J=at?or:Zt.getTransfer(Q);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=J===ie?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ct&&(Z=ct.RGBA16_EXT),H===i.SHORT&&ct&&(Z=ct.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(R,w){let H;return R?w===null||w===On||w===hs?H=i.DEPTH24_STENCIL8:w===Qe?H=i.DEPTH32F_STENCIL8:w===$s&&(H=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===On||w===hs?H=i.DEPTH_COMPONENT24:w===Qe?H=i.DEPTH_COMPONENT32F:w===$s&&(H=i.DEPTH_COMPONENT16),H}function b(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==ve&&R.minFilter!==Ge?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),_.register(R,w,w)}function T(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function I(R){L(R.target)}function O(R){N(R.target)}function L(R){R.removeEventListener("dispose",I),T(R),P(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&m.delete(R)}function N(R){R.removeEventListener("dispose",O),T(R),X(R)}function U(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):L(w))}p.clear(),m.clear()}function P(R){let w=n.get(R);if(w.__webglInit===void 0)return;let H=R.source,et=f.get(H);if(et){let Q=et[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(R),Object.keys(et).length===0&&f.delete(H)}n.remove(R)}function D(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let H=R.source,et=f.get(H);delete et[w.__cacheKey],a.memory.textures--}function X(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&L(H),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let at=0;at<w.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(w.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=R.textures;for(let Q=0,at=et.length;Q<at;Q++){let ct=n.get(et[Q]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(R)}let q=0;function j(){q=0}function dt(){return q}function yt(R){q=R}function Gt(){let R=q;return R>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function K(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function mt(R,w){let H=n.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let et=R.image;if(et===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{be(H,R,w);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function bt(R,w){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){be(H,R,w);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function Rt(R,w){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){be(H,R,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function ft(R,w){let H=n.get(R);if(R.version>0&&H.__version!==R.version){yn(H,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let Bt={[Us]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},_e={[ve]:i.NEAREST,[fo]:i.NEAREST_MIPMAP_NEAREST,[wc]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[Iu]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Pt={[Nu]:i.NEVER,[Nc]:i.ALWAYS,[Uu]:i.LESS,[Dc]:i.LEQUAL,[Ou]:i.EQUAL,[Fc]:i.GEQUAL,[Bu]:i.GREATER,[ku]:i.NOTEQUAL};function Qt(R,w){let H=w.magFilter,et=w.minFilter;if(w.type===Qe&&w.format!==Yn&&w.format!==Qn&&t.has("OES_texture_float_linear")===!1&&((H!==ve||et!==ve&&et!==fo)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ve,et=et!==ve&&et!==Ge&&w.mipmaps.length>0?fo:ve),i.texParameteri(R,i.TEXTURE_WRAP_S,Bt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Bt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Bt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_e[H]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_e[et]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ve||w.minFilter!==wc&&w.minFilter!==cs||w.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ae(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",I),C(w));let et=w.source,Q=f.get(et);Q===void 0&&(Q={},f.set(et,Q));let at=K(w);if(at!==R.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[at].usedTimes++;let ct=Q[R.__cacheKey];ct!==void 0&&(Q[R.__cacheKey].usedTimes--,ct.usedTimes===0&&D(w)),R.__cacheKey=at,R.__webglTexture=Q[at].texture}return H}function Wt(R,w,H){return Math.floor(Math.floor(R/H)/w)}function Ce(R,w,H,et){let at=R.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,et,w.data);else{at.sort((Mt,F)=>Mt.start-F.start);let ct=0;for(let Mt=1;Mt<at.length;Mt++){let F=at[ct],Y=at[Mt],nt=F.start+F.count,rt=Wt(Y.start,w.width,4),pt=Wt(F.start,w.width,4);Y.start<=nt+1&&rt===pt&&Wt(Y.start+Y.count-1,w.width,4)===rt?F.count=Math.max(F.count,Y.start+Y.count-F.start):(++ct,at[ct]=Y)}at.length=ct+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Mt=0,F=at.length;Mt<F;Mt++){let Y=at[Mt],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),pt=nt%w.width,gt=Math.floor(nt/w.width),Dt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,pt,gt,Dt,it,H,et,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function be(R,w,H){let et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=i.TEXTURE_3D);let Q=ae(R,w),at=w.source;e.bindTexture(et,R.__webglTexture,i.TEXTURE0+H);let ct=n.get(at);if(at.version!==ct.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let it=Zt.getPrimaries(Zt.workingColorSpace),Ht=w.colorSpace===gi?null:Zt.getPrimaries(w.colorSpace),Tt=w.colorSpace===gi||it===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let J=x(w.image,!1,s.maxTextureSize);J=Lt(w,J);let ot=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type),F=S(w.internalFormat,ot,Mt,w.normalized,w.colorSpace,w.isVideoTexture);Qt(et,w);let Y,nt=w.mipmaps,rt=w.isVideoTexture!==!0,pt=ct.__version===void 0||Q===!0,gt=at.dataReady,Dt=b(w,J);if(w.isDepthTexture)F=v(w.format===Qn,w.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,F,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,F,J.width,J.height,0,ot,Mt,null));else if(w.isDataTexture)if(nt.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Dt,F,nt[0].width,nt[0].height);for(let it=0,Ht=nt.length;it<Ht;it++)Y=nt[it],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,it,F,Y.width,Y.height,0,ot,Mt,Y.data);w.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,Dt,F,J.width,J.height),gt&&Ce(w,J,ot,Mt)):e.texImage2D(i.TEXTURE_2D,0,F,J.width,J.height,0,ot,Mt,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,F,nt[0].width,nt[0].height,J.depth);for(let it=0,Ht=nt.length;it<Ht;it++)if(Y=nt[it],w.format!==gn)if(ot!==null)if(rt){if(gt)if(w.layerUpdates.size>0){let Tt=Hc(Y.width,Y.height,w.format,w.type);for(let vt of w.layerUpdates){let $t=Y.data.subarray(vt*Tt/Y.data.BYTES_PER_ELEMENT,(vt+1)*Tt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,Y.width,Y.height,1,ot,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,ot,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,F,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,ot,Mt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,F,Y.width,Y.height,J.depth,0,ot,Mt,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Dt,F,nt[0].width,nt[0].height);for(let it=0,Ht=nt.length;it<Ht;it++)Y=nt[it],w.format!==gn?ot!==null?rt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,it,F,Y.width,Y.height,0,Y.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,it,F,Y.width,Y.height,0,ot,Mt,Y.data)}else if(w.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,F,J.width,J.height,J.depth),gt)if(w.layerUpdates.size>0){let it=Hc(J.width,J.height,w.format,w.type);for(let Ht of w.layerUpdates){let Tt=J.data.subarray(Ht*it/J.data.BYTES_PER_ELEMENT,(Ht+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,J.width,J.height,1,ot,Mt,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,Mt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,J.width,J.height,J.depth,0,ot,Mt,J.data);else if(w.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,Dt,F,J.width,J.height,J.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,Mt,J.data)):e.texImage3D(i.TEXTURE_3D,0,F,J.width,J.height,J.depth,0,ot,Mt,J.data);else if(w.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,Dt,F,J.width,J.height);else{let it=J.width,Ht=J.height;for(let Tt=0;Tt<Dt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,F,it,Ht,0,ot,Mt,null),it>>=1,Ht>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),m.add(w),it.onpaint=$t=>{let Re=$t.changedElements;for(let Pn of m)Re.includes(Pn.image)&&(Pn.needsUpdate=!0)},it.requestPaint();return}let Ht;try{Ht=it.getElementImageDefaultSize(J)}catch($t){if($t.name!=="InvalidStateError")throw $t;it.requestPaint();return}let Tt=Math.ceil(Ht.width),vt=Math.ceil(Ht.height);if(Tt===0||vt===0)return;(pt||R.__width!==Tt||R.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Tt,R.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Tt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&pt){let it=kt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,F,it.width,it.height)}for(let it=0,Ht=nt.length;it<Ht;it++)Y=nt[it],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ot,Mt,Y):e.texImage2D(i.TEXTURE_2D,it,F,ot,Mt,Y);w.generateMipmaps=!1}else if(rt){if(pt){let it=kt(J);e.texStorage2D(i.TEXTURE_2D,Dt,F,it.width,it.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,Mt,J)}else e.texImage2D(i.TEXTURE_2D,0,F,ot,Mt,J);M(w)&&w.mipmapsAutoUpdate===!0&&y(et),ct.__version=at.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function yn(R,w,H){if(w.image.length!==6)return;let et=ae(R,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let at=n.get(Q);if(Q.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ct=Zt.getPrimaries(Zt.workingColorSpace),Z=w.colorSpace===gi?null:Zt.getPrimaries(w.colorSpace),J=w.colorSpace===gi||ct===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=w.isCompressedTexture||w.image[0].isCompressedTexture,Mt=w.image[0]&&w.image[0].isDataTexture,F=[];for(let vt=0;vt<6;vt++)!ot&&!Mt?F[vt]=x(w.image[vt],!0,s.maxCubemapSize):F[vt]=Mt?w.image[vt].image:w.image[vt],F[vt]=Lt(w,F[vt]);let Y=F[0],nt=r.convert(w.format,w.colorSpace),rt=r.convert(w.type),pt=S(w.internalFormat,nt,rt,w.normalized,w.colorSpace),gt=w.isVideoTexture!==!0,Dt=at.__version===void 0||et===!0,it=Q.dataReady,Ht=b(w,Y);Qt(i.TEXTURE_CUBE_MAP,w);let Tt;if(w.isDepthTexture){if(pt=v(w.format===Qn,w.type),Dt)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,Y.width,Y.height,0,nt,rt,null)}else if(ot){gt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,pt,Y.width,Y.height);for(let vt=0;vt<6;vt++){Tt=F[vt].mipmaps;for(let $t=0;$t<Tt.length;$t++){let Re=Tt[$t];w.format!==gn?nt!==null?gt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,Re.width,Re.height,nt,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,pt,Re.width,Re.height,0,Re.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,Re.width,Re.height,nt,rt,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,pt,Re.width,Re.height,0,nt,rt,Re.data)}}}else{if(Tt=w.mipmaps,gt&&Dt){Tt.length>0&&Ht++;let vt=kt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,pt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,F[vt].width,F[vt].height,nt,rt,F[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,F[vt].width,F[vt].height,0,nt,rt,F[vt].data);for(let $t=0;$t<Tt.length;$t++){let Pn=Tt[$t].image[vt].image;gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,Pn.width,Pn.height,nt,rt,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,pt,Pn.width,Pn.height,0,nt,rt,Pn.data)}}else{gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,rt,F[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,nt,rt,F[vt]);for(let $t=0;$t<Tt.length;$t++){let Re=Tt[$t];gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,nt,rt,Re.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,pt,nt,rt,Re.image[vt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),at.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function pe(R,w,H,et,Q,at){let ct=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=S(H.internalFormat,ct,Z,H.normalized,H.colorSpace),ot=n.get(w),Mt=n.get(H);if(Mt.__renderTarget=w,!ot.__hasExternalTextures){let F=Math.max(1,w.width>>at),Y=Math.max(1,w.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,J,F,Y,w.depth,0,ct,Z,null):e.texImage2D(Q,at,J,F,Y,0,ct,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,Mt.__webglTexture,0,ge(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,Mt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(R,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let et=w.depthTexture,Q=et&&et.isDepthTexture?et.type:null,at=v(w.stencilBuffer,Q),ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(w),at,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(w),at,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,at,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,R)}else{let et=w.textures;for(let Q=0;Q<et.length;Q++){let at=et[Q],ct=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),J=S(at.internalFormat,ct,Z,at.normalized,at.colorSpace);lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(w),J,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(w),J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(R,w,H){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(w.depthTexture);Q.__renderTarget=w;let at=et?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||at.width!==w.width||at.height!==w.height)&&(at.width=w.width,at.height=w.height,w.depthTexture.needsUpdate=!0),et?ft(w.depthTexture,0):mt(w.depthTexture,0);let ct=Q.__webglTexture,Z=ge(w),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ot=w.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Yn)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,ct,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,ct,0);else if(w.depthTexture.format===Qn)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,ct,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(R){let w=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=et}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)ze(w.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?ze(w.__webglFramebuffer[0],R,0):ze(w.__webglFramebuffer,R,0);else if(H){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=i.createRenderbuffer(),Rn(w.__webglDepthbuffer[et],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Rn(w.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(R,w,H){let et=n.get(R);w!==void 0&&pe(et.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&cn(R)}function bn(R){let w=R.texture,H=n.get(R),et=n.get(w);R.addEventListener("dispose",O),C(R);let Q=R.textures,at=R.isWebGLCubeRenderTarget===!0,ct=Q.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=w.version,a.memory.textures++),at){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<w.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=i.createFramebuffer()}else H.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)H.__webglFramebuffer[Z]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ct)for(let Z=0,J=Q.length;Z<J;Z++){let ot=n.get(Q[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&lt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];H.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ot=r.convert(J.format,J.colorSpace),Mt=r.convert(J.type),F=S(J.internalFormat,ot,Mt,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Y=ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,F,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)pe(H.__webglFramebuffer[Z][J],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else pe(H.__webglFramebuffer[Z],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Z=0,J=Q.length;Z<J;Z++){let ot=Q[Z],Mt=n.get(ot),F=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Mt.__webglTexture),Qt(F,ot),pe(H.__webglFramebuffer,R,ot,i.COLOR_ATTACHMENT0+Z,F,0),M(ot)&&y(F)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Qt(Z,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)pe(H.__webglFramebuffer[J],R,w,i.COLOR_ATTACHMENT0,Z,J);else pe(H.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,Z,0);M(w)?y(Z):w.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&cn(R)}function k(R){let w=R.textures;for(let H=0,et=w.length;H<et;H++){let Q=w[H];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let at=E(R),ct=n.get(Q).__webglTexture;e.bindTexture(at,ct),y(at),e.unbindTexture()}}}let Mn=[];function me(R){if(R.samples>0){if(lt(R)===!1){let w=R.textures,H=R.width,et=R.height,Q=i.COLOR_BUFFER_BIT,at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(R),Z=w.length>1;if(Z)for(let ot=0;ot<w.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<w.length;ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let Mt=n.get(w[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,H,et,0,0,H,et,Q,i.NEAREST),l===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Mn.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<w.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let Mt=n.get(w[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function lt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function De(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Lt(R,w){let H=R.colorSpace,et=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==es&&H!==gi&&(Zt.getTransfer(H)===ie?(et!==gn||Q!==mn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",H)),w}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=j,this.getTextureUnits=dt,this.setTextureUnits=yt,this.setTexture2D=mt,this.setTexture2DArray=bt,this.setTexture3D=Rt,this.setTextureCube=ft,this.rebindTextures=_n,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=lt,this.dispose=U}function ox(i,t){function e(n,s=gi){let r,a=Zt.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return i.BYTE;if(n===Ac)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Pc)return i.RGB;if(n===gn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===vo)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===xo)return i.RG_INTEGER;if(n===yo)return i.RGBA_INTEGER;if(n===Er||n===Ar||n===Tr||n===Cr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===bo||n===Mo||n===So)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===Eo||n===Ao||n===To||n===Co||n===Rr||n===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===Eo)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Po||n===Io||n===Lo||n===Do||n===Fo||n===No||n===Uo||n===Oo||n===Bo||n===ko||n===zo||n===Go||n===Ho||n===Vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===$o||n===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qo||n===Yo||n===Pr||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",d=new jc,g={},x=e.getContextAttributes(),M=null,y=null,E=[],S=[],v=new It,b=null,C=null,T=new Ke;T.viewport=new se;let I=new Ke;I.viewport=new se;let O=[T,I],L=new uo,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=E[K];return mt===void 0&&(mt=new ks,E[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=E[K];return mt===void 0&&(mt=new ks,E[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=E[K];return mt===void 0&&(mt=new ks,E[K]=mt),mt.getHandSpace()};function P(K){let mt=S.indexOf(K.inputSource);if(mt===-1)return;let bt=E[mt];bt!==void 0&&(bt.update(K.inputSource,K.frame,c||a),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function D(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",X);for(let K=0;K<E.length;K++){let mt=S[K];mt!==null&&(S[K]=null,E[K].disconnect(mt))}N=null,U=null,d.reset();for(let K in g)delete g[K];if(t.setRenderTarget(M),f=null,u=null,m=null,s=null,y=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",D),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Rt=null,ft=null;x.depth&&(ft=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=x.stencil?Qn:Yn,Rt=x.stencil?hs:On);let Bt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new fn(u.textureWidth,u.textureHeight,{format:gn,type:mn,depthTexture:new fi(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function X(K){for(let mt=0;mt<K.removed.length;mt++){let bt=K.removed[mt],Rt=S.indexOf(bt);Rt>=0&&(S[Rt]=null,E[Rt].disconnect(bt))}for(let mt=0;mt<K.added.length;mt++){let bt=K.added[mt],Rt=S.indexOf(bt);if(Rt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=S.length){S.push(bt),Rt=Bt;break}else if(S[Bt]===null){S[Bt]=bt,Rt=Bt;break}if(Rt===-1)break}let ft=E[Rt];ft&&ft.connect(bt)}}function q(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let mt=K.near,bt=K.far;d.texture!==null&&(d.depthNear>0&&(mt=d.depthNear),d.depthFar>0&&(bt=d.depthFar)),L.near=I.near=T.near=mt,L.far=I.far=T.far=bt,(N!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,U=L.far),L.layers.mask=K.layers.mask|6,T.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Rt=K.parent,ft=L.cameras;q(L,Rt);for(let Bt=0;Bt<ft.length;Bt++)q(ft[Bt],Rt);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),j(K,L,Rt)};function j(K,mt,bt){bt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Va*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(K){return g[K]};let dt=null;function yt(K,mt){if(h=mt.getViewerPose(c||a),p=mt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Rt=!1;bt.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let Pt=0;Pt<bt.length;Pt++){let Qt=bt[Pt],ae=null;if(f!==null)ae=f.getViewport(Qt);else{let Ce=m.getViewSubImage(u,Qt);ae=Ce.viewport,Pt===0&&(t.setRenderTargetTextures(y,Ce.colorTexture,Ce.depthStencilTexture),t.setRenderTarget(y))}let Wt=O[Pt];Wt===void 0&&(Wt=new Ke,Wt.layers.enable(Pt),Wt.viewport=new se,O[Pt]=Wt),Wt.matrix.fromArray(Qt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Qt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ae.x,ae.y,ae.width,ae.height),Pt===0&&(L.matrix.copy(Wt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push(Wt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=n.getBinding();let Pt=m.getDepthInformation(bt[0]);Pt&&Pt.isValid&&Pt.texture&&d.init(Pt,s.renderState)}if(ft&&ft.includes("camera-access")&&_){t.state.unbindTexture(),m=n.getBinding();for(let Pt=0;Pt<bt.length;Pt++){let Qt=bt[Pt].camera;if(Qt){let ae=g[Qt];ae||(ae=new gr,g[Qt]=ae);let Wt=m.getCameraImage(Qt);ae.sourceTexture=Wt}}}}for(let bt=0;bt<E.length;bt++){let Rt=S[bt],ft=E[bt];Rt!==null&&ft!==void 0&&ft.update(Rt,mt,c||a)}dt&&dt(K,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Gt=new gd;Gt.setAnimationLoop(yt),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}},hx=new Se,Ad=new Ot;Ad.set(-1,0,0,0,1,0,0,0,1);function ux(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,kc(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,x,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),m(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),u(d,g),g.isMeshPhysicalMaterial&&f(d,g,y)):g.isMeshMatcapMaterial?(r(d,g),p(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),_(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,x,M):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===je&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===je&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let x=t.get(g),M=x.envMap,y=x.envMapRotation;M&&(d.envMap.value=M,d.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ad),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,x,M){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*x,d.scale.value=M*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function m(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function u(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function f(d,g,x){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,g){g.matcap&&(d.matcap.value=g.matcap)}function _(d,g){let x=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dx(i,t,e,n){let s={},r={};function a(x,M){let y=M.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,M){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",d));let E=M.program;n.updateUBOMapping(x,E);let S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let M=i.createBuffer(),y=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,v=y.length;S<v;S++){let b=y[S];if(Array.isArray(b))for(let C=0,T=b.length;C<T;C++)h(b[C],S,C,E);else h(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,y,E){if(u(x,M,y,E)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let C=0;C<v.length;C++){let T=v[C],I=_(T,!0);m(T,x.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function m(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function u(x,M,y,E){let S=x.value,v=M+"_"+y;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let b=E[v],C=!1;for(let T=0;T<S.length;T++)f(S[T],b,T)===!0&&(C=!0);return C}return f(S,E,v)}function f(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let E=M[y];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function p(x){let M=x.uniforms,y=0,E=16;for(let v=0,b=M.length;v<b;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let T=0,I=C.length;T<I;T++){let O=C[T],L=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(M[v])||Array.isArray(O.value),U=y;for(let D=0,X=L.length;D<X;D++){let q=L[D],j=_(q,N),dt=y%E,yt=dt%j.boundary,Gt=dt+yt;y+=yt,Gt!==0&&E-Gt<j.storage&&(y+=E-Gt),D===0&&(U=y),y+=j.storage}let P=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new P((y-U)/Float32Array.BYTES_PER_ELEMENT),O.__offset=U}}let S=y%E;return S>0&&(y+=E-S),x.__size=y,x.__cache={},this}function _(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(x){let M=x.target;M.removeEventListener("dispose",d),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function px(){return ti===null&&(ti=new rs(fx,16,16,Fi,Bn),ti.name="DFG_LUT",ti.minFilter=Ge,ti.magFilter=Ge,ti.wrapS=Xn,ti.wrapT=Xn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var nl=class{constructor(t={}){let{canvas:e=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:f=mn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,d=new Set([yo,xo,vo]),g=new Set([mn,On,$s,hs,mo,go]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,v=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,O=null,L=null,N=null,U=null;this._outputColorSpace=dn;let P=0,D=0,X=null,q=-1,j=null,dt=new se,yt=new se,Gt=null,K=new jt(0),mt=0,bt=e.width,Rt=e.height,ft=1,Bt=null,_e=null,Pt=new se(0,0,bt,Rt),Qt=new se(0,0,bt,Rt),ae=!1,Wt=new as,Ce=new Za,be=!1,yn=!1,pe=new Se,Rn=new G,ze=new se,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function bn(){return X===null?ft:1}let k=n;function Mn(A,B){return e.getContext(A,B)}let me,ge,lt,De,Lt,kt,R,w,H,et,Q,at,ct,Z,J,ot,Mt,F,Y,nt,rt,pt,gt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),k===null){let B="webgl2";if(k=Mn(B,A),k===null)throw Mn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(A){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ft("WebGLRenderer: "+A.message),A}function Dt(){me=new Eg(k),me.init(),rt=new ox(k,me),ge=new pg(k,me,t,rt),lt=new rx(k,me),ge.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),N=k.createFramebuffer(),U=k.createFramebuffer(),De=new Cg(k),Lt=new $v,kt=new ax(k,me,lt,Lt,ge,rt,De),R=new wg(T),w=new Tp(k),pt=new dg(k,w),H=new Ag(k,w,De,pt),et=new Pg(k,H,w,pt,De),F=new Rg(k,ge,kt),J=new mg(Lt),Q=new Wv(T,R,me,ge,pt,J),at=new ux(T,Lt),ct=new qv,Z=new Qv(me),Mt=new ug(T,R,lt,et,p,l),ot=new sx(T,et,ge),gt=new dx(k,De,ge,lt),Y=new fg(k,me,De),nt=new Tg(k,me,De),De.programs=Q.programs,T.capabilities=ge,T.extensions=me,T.properties=Lt,T.renderLists=ct,T.shadowMap=ot,T.state=lt,T.info=De}_!==mn&&(C=new Lg(_,e.width,e.height,o,s,r));let it=new Qc(T,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(A){A===void 0||A===ft||(ft=A,this.setSize(bt,Rt,!1))},this.getSize=function(A){return A.set(bt,Rt)},this.setSize=function(A,B,$=!0){if(it.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=A,Rt=B,e.width=Math.floor(A*ft),e.height=Math.floor(B*ft),$===!0&&(e.style.width=A+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(bt*ft,Rt*ft).floor()},this.setDrawingBufferSize=function(A,B,$){bt=A,Rt=B,ft=$,e.width=Math.floor(A*$),e.height=Math.floor(B*$),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(_===mn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(dt)},this.getViewport=function(A){return A.copy(Pt)},this.setViewport=function(A,B,$,V){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,B,$,V),lt.viewport(dt.copy(Pt).multiplyScalar(bn()).round())},this.getScissor=function(A){return A.copy(Qt)},this.setScissor=function(A,B,$,V){A.isVector4?Qt.set(A.x,A.y,A.z,A.w):Qt.set(A,B,$,V),lt.scissor(yt.copy(Qt).multiplyScalar(bn()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(A){lt.setScissorTest(ae=A)},this.setOpaqueSort=function(A){Bt=A},this.setTransparentSort=function(A){_e=A},this.getClearColor=function(A){return A.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,$=!0){let V=0;if(A){let W=!1;if(X!==null){let ht=X.texture.format;W=d.has(ht)}if(W){let ht=X.texture.type,St=g.has(ht),ut=Mt.getClearColor(),_t=Mt.getClearAlpha(),Ct=ut.r,Nt=ut.g,Kt=ut.b;St?(x[0]=Ct,x[1]=Nt,x[2]=Kt,x[3]=_t,k.clearBufferuiv(k.COLOR,0,x)):(M[0]=Ct,M[1]=Nt,M[2]=Kt,M[3]=_t,k.clearBufferiv(k.COLOR,0,M))}else V|=k.COLOR_BUFFER_BIT}B&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),C!==null&&C.dispose(),Mt.dispose(),ct.dispose(),Z.dispose(),kt.dispose(),Lt.dispose(),R.dispose(),et.dispose(),H.dispose(),pt.dispose(),gt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ch),it.removeEventListener("sessionend",Rh),Xi.stop()};function Ht(A){A.preventDefault(),Oc("WebGLRenderer: Context Lost."),I=!0}function Tt(){Oc("WebGLRenderer: Context Restored."),I=!1;let A=De.autoReset,B=ot.enabled,$=ot.autoUpdate,V=ot.needsUpdate,W=ot.type;Dt(),De.autoReset=A,ot.enabled=B,ot.autoUpdate=$,ot.needsUpdate=V,ot.type=W}function vt(A){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $t(A){let B=A.target;B.removeEventListener("dispose",$t),Re(B)}function Re(A){Pn(A),Lt.remove(A)}function Pn(A){let B=Lt.get(A).programs;B!==void 0&&(B.forEach(function($){Q.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,$,V,W,ht){B===null&&(B=cn);let St=W.isMesh&&W.matrixWorld.determinantAffine()<0,ut=Pf(A,B,$,V,W);lt.setMaterial(V,St);let _t=$.index,Ct=1;if(V.wireframe===!0){if(_t=H.getWireframeAttribute($),_t===void 0)return;Ct=2}let Nt=$.drawRange,Kt=$.attributes.position,Et=Nt.start*Ct,Yt=(Nt.start+Nt.count)*Ct;ht!==null&&(Et=Math.max(Et,ht.start*Ct),Yt=Math.min(Yt,(ht.start+ht.count)*Ct)),_t!==null?(Et=Math.max(Et,0),Yt=Math.min(Yt,_t.count)):Kt!=null&&(Et=Math.max(Et,0),Yt=Math.min(Yt,Kt.count));let Me=Yt-Et;if(Me<0||Me===1/0)return;pt.setup(W,V,ut,$,_t);let ce,oe=Y;if(_t!==null&&(ce=w.get(_t),oe=nt,oe.setIndex(ce)),W.isMesh)V.wireframe===!0?(lt.setLineWidth(V.wireframeLinewidth*bn()),oe.setMode(k.LINES)):oe.setMode(k.TRIANGLES);else if(W.isLine){let Ve=V.linewidth;Ve===void 0&&(Ve=1),lt.setLineWidth(Ve*bn()),W.isLineSegments?oe.setMode(k.LINES):W.isLineLoop?oe.setMode(k.LINE_LOOP):oe.setMode(k.LINE_STRIP)}else W.isPoints?oe.setMode(k.POINTS):W.isSprite&&oe.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(me.get("WEBGL_multi_draw"))oe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ve=W._multiDrawStarts,wt=W._multiDrawCounts,Je=W._multiDrawCount,ee=_t?w.get(_t).bytesPerElement:1,qi=Lt.get(V).currentProgram.getUniforms();for(let We=0;We<Je;We++)qi.setValue(k,"_gl_DrawID",We),oe.render(Ve[We]/ee,wt[We])}else if(W.isInstancedMesh)oe.renderInstances(Et,Me,W.count);else if($.isInstancedBufferGeometry){let Ve=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wt=Math.min($.instanceCount,Ve);oe.renderInstances(Et,Me,wt)}else oe.render(Et,Me)};function Th(A,B,$,V){O!==null&&A.isNodeMaterial&&O.setObject(V,A),be===!0&&J.setState(A,$,!1),A.transparent===!0&&A.side===we&&A.forceSinglePass===!1?(A.side=je,A.needsUpdate=!0,er(A,B,V),A.side=Li,A.needsUpdate=!0,er(A,B,V),A.side=we):er(A,B,V)}this.compile=function(A,B,$=null){$===null&&($=A),O!==null&&O.renderStart(A,B,$),S=Z.get($),S.init(B),b.push(S),$.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),A!==$&&A.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),yn=this.localClippingEnabled,be=J.init(this.clippingPlanes,yn),be===!0&&J.setGlobalState(this.clippingPlanes,B),O!==null&&ot.render(S.state.shadowsArray,$,B);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ht=W.material;if(ht)if(Array.isArray(ht))for(let St=0;St<ht.length;St++){let ut=ht[St];Th(ut,$,B,W),V.add(ut)}else Th(ht,$,B,W),V.add(ht)}),S=b.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(A,B,$=null){let V=this.compile(A,B,$);return new Promise(W=>{function ht(){if(V.forEach(function(St){let _t=Lt.get(St).currentProgram;(_t===void 0||_t.isReady())&&V.delete(St)}),V.size===0){W(A);return}setTimeout(ht,10)}me.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ll=null;function Cf(A){Ll&&Ll(A)}function Ch(){Xi.stop()}function Rh(){Xi.start()}let Xi=new gd;Xi.setAnimationLoop(Cf),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(A){Ll=A,it.setAnimationLoop(A),A===null?Xi.stop():Xi.start()},it.addEventListener("sessionstart",Ch),it.addEventListener("sessionend",Rh),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(A,B);let $=it.enabled===!0&&it.isPresenting===!0,V=C!==null&&(X===null||$)&&C.begin(T,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,B,X),S=Z.get(A,b.length),S.init(B),S.state.textureUnits=kt.getTextureUnits(),b.push(S),pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Ce.setFromArrayCamera(B):Wt.setFromProjectionMatrix(pe,wn,B.reversedDepth),yn=this.localClippingEnabled,be=J.init(this.clippingPlanes,yn),E=ct.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=T.xr.getDepthSensingMesh();St!==null&&Dl(St,B,-1/0,T.sortObjects)}Dl(A,B,0,T.sortObjects),E.finish(),O!==null&&O.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(Bt,_e),_n=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,_n&&Mt.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),be===!0&&J.beginShadows();let W=S.state.shadowsArray;if(ot.render(W,A,B),be===!0&&J.endShadows(),(V&&C.hasRenderPass())===!1){let St=E.opaque,ut=E.transmissive;if(S.setupLights(),B.isArrayCamera){let _t=B.cameras;if(ut.length>0)for(let Ct=0,Nt=_t.length;Ct<Nt;Ct++){let Kt=_t[Ct];Ih(St,ut,A,Kt)}_n&&Mt.render(A);for(let Ct=0,Nt=_t.length;Ct<Nt;Ct++){let Kt=_t[Ct];Ph(E,A,Kt,Kt.viewport)}}else ut.length>0&&Ih(St,ut,A,B),_n&&Mt.render(A),Ph(E,A,B)}X!==null&&D===0&&(kt.updateMultisampleRenderTarget(X),kt.updateRenderTargetMipmap(X)),V&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,B),pt.resetDefaultState(),q=-1,j=null,b.pop(),b.length>0?(S=b[b.length-1],kt.setTextureUnits(S.state.textureUnits),be===!0&&J.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,O!==null&&O.renderEnd()};function Dl(A,B,$,V){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let St=B.isArrayCamera?Ce:Wt;if(!A.frustumCulled||A.intersectsFrustum(St)){V&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pe);let ut=et.update(A),_t=A.material;_t.visible&&E.push(A,ut,_t,$,ze.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let St=B.isArrayCamera?Ce:Wt;if(!A.frustumCulled||A.intersectsFrustum(St)){let ut=et.update(A),_t=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),ze.copy(ut.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(pe)),Array.isArray(_t)){let Ct=ut.groups;for(let Nt=0,Kt=Ct.length;Nt<Kt;Nt++){let Et=Ct[Nt],Yt=_t[Et.materialIndex];Yt&&Yt.visible&&E.push(A,ut,Yt,$,ze.z,Et,B)}}else _t.visible&&E.push(A,ut,_t,$,ze.z,null,B)}}}let ht=A.children;for(let St=0,ut=ht.length;St<ut;St++)Dl(ht[St],B,$,V)}function Ph(A,B,$,V){let{opaque:W,transmissive:ht,transparent:St}=A;S.setupLightsView($),be===!0&&J.setGlobalState(T.clippingPlanes,$),V&&lt.viewport(dt.copy(V)),W.length>0&&sa(W,B,$),ht.length>0&&sa(ht,B,$),St.length>0&&sa(St,B,$),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ih(A,B,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Et=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new fn(1,1,{generateMipmaps:!0,type:Et?Bn:mn,minFilter:cs,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let ht=S.state.transmissionRenderTarget[V.id],St=V.viewport||dt;ht.setSize(St.z*T.transmissionResolutionScale,St.w*T.transmissionResolutionScale);let ut=T.getRenderTarget(),_t=T.getActiveCubeFace(),Ct=T.getActiveMipmapLevel();T.setRenderTarget(ht),T.getClearColor(K),mt=T.getClearAlpha(),mt<1&&T.setClearColor(16777215,.5),T.clear(),_n&&Mt.render($);let Nt=T.toneMapping;T.toneMapping=jn;let Kt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),be===!0&&J.setGlobalState(T.clippingPlanes,V),sa(A,$,V),kt.updateMultisampleRenderTarget(ht),kt.updateRenderTargetMipmap(ht),me.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Yt=0,Me=B.length;Yt<Me;Yt++){let ce=B[Yt],{object:oe,geometry:Ve,material:wt,group:Je}=ce;if(wt.side===we&&oe.layers.test(V.layers)){let ee=wt.side;wt.side=je,wt.needsUpdate=!0,Lh(oe,$,V,Ve,wt,Je),wt.side=ee,wt.needsUpdate=!0,Et=!0}}Et===!0&&(kt.updateMultisampleRenderTarget(ht),kt.updateRenderTargetMipmap(ht))}T.setRenderTarget(ut,_t,Ct),T.setClearColor(K,mt),Kt!==void 0&&(V.viewport=Kt),T.toneMapping=Nt}function sa(A,B,$){let V=B.isScene===!0?B.overrideMaterial:null;for(let W=0,ht=A.length;W<ht;W++){let St=A[W],{object:ut,geometry:_t,group:Ct}=St,Nt=St.material;Nt.allowOverride===!0&&V!==null&&(Nt=V),ut.layers.test($.layers)&&Lh(ut,B,$,_t,Nt,Ct)}}function Lh(A,B,$,V,W,ht){O!==null&&W.isNodeMaterial&&O.setObject(A,W),A.onBeforeRender(T,B,$,V,W,ht),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(T,B,$,V,A,ht),W.transparent===!0&&W.side===we&&W.forceSinglePass===!1?(W.side=je,W.needsUpdate=!0,T.renderBufferDirect($,B,V,W,A,ht),W.side=Li,W.needsUpdate=!0,T.renderBufferDirect($,B,V,W,A,ht),W.side=we):T.renderBufferDirect($,B,V,W,A,ht),A.onAfterRender(T,B,$,V,W,ht)}function Dh(A){let B=0;for(let $ of A)$.texture!==null&&B++;return B}function er(A,B,$){B.isScene!==!0&&(B=cn);let V=Lt.get(A),W=S.state.lights,ht=S.state.shadowsArray,St=W.state.version,ut=Q.getParameters(A,W.state,ht,B,$,S.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ut),Ct=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;let Nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=R.get(A.envMap||V.environment,Nt),V.envMapRotation=V.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ct===void 0&&(A.addEventListener("dispose",$t),Ct=new Map,V.programs=Ct,V.programVariants=new Map);let Kt=Ct.get(_t);if(Kt!==void 0){if(V.currentProgram===Kt&&V.lightsStateVersion===St)return Nh(A,ut),Kt}else ut.uniforms=Q.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,$,ut),A.onBeforeCompile(ut,T),Kt=Q.acquireProgram(ut,_t),Ct.set(_t,Kt),V.uniforms=ut.uniforms;let Et=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Et.clippingPlanes=J.uniform),Nh(A,ut),V.needsLights=Lf(A),V.lightsStateVersion=St,V.needsLights&&(Et.ambientLightColor.value=W.state.ambient,Et.sunLights.value=W.state.sun,Et.sunLightShadows.value=W.state.sunShadow,Et.directionalLights.value=W.state.directional,Et.directionalLightShadows.value=W.state.directionalShadow,Et.spotLights.value=W.state.spot,Et.spotLightShadows.value=W.state.spotShadow,Et.rectAreaLights.value=W.state.rectArea,Et.ltc_1.value=W.state.rectAreaLTC1,Et.ltc_2.value=W.state.rectAreaLTC2,Et.pointLights.value=W.state.point,Et.pointLightShadows.value=W.state.pointShadow,Et.hemisphereLights.value=W.state.hemi,Et.sunShadowMatrix.value=W.state.sunShadowMatrix,Et.sunShadowCascade.value=W.state.sunShadowCascade,Et.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Et.spotLightMatrix.value=W.state.spotLightMatrix,Et.spotLightMap.value=W.state.spotLightMap,Et.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Dh(S.state.lightProbeGridArray),V.currentProgram=Kt,V.uniformsList=null,Kt}function Rf(A,B,$,V,W){let ht=Lt.get(A),St=ht.currentProgram.id+","+V+","+W,ut=ht.programVariants.get(St);return ut===void 0?(ut=er(A,B,$),ht.programVariants.set(St,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=V,ht.toneMapping=W),ut}function Fh(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Xs.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Nh(A,B){let $=Lt.get(A);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Pf(A,B,$,V,W){B.isScene!==!0&&(B=cn),kt.resetTextureUnits();let ht=B.fog,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,ut=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Zt.workingColorSpace,_t=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ct=R.get(V.envMap||St,_t),Nt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Kt=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!$.morphAttributes.position,Yt=!!$.morphAttributes.normal,Me=!!$.morphAttributes.color,ce=jn;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ce=T.toneMapping);let oe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ve=oe!==void 0?oe.length:0,wt=Lt.get(V),Je=S.state.lights;if(be===!0&&(yn===!0||A!==j)){let he=A===j&&V.id===q;J.setState(V,A,he)}let ee=!1,qi=!1;V.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Je.state.version||W.isBatchedMesh&&wt.batching===!1||!W.isBatchedMesh&&wt.batching===!0||W.isBatchedMesh&&wt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&wt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&wt.instancing===!1||!W.isInstancedMesh&&wt.instancing===!0||W.isSkinnedMesh&&wt.skinning===!1||!W.isSkinnedMesh&&wt.skinning===!0||W.isInstancedMesh&&wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&wt.instancingMorph===!1&&W.morphTexture!==null||wt.envMap!==Ct||V.fog===!0&&wt.fog!==ht||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==Kt||wt.morphTargets!==Et||wt.morphNormals!==Yt||wt.morphColors!==Me||wt.morphTargetsCount!==Ve||wt.numLightProbeGrids!==Dh(S.state.lightProbeGridArray)?ee=!0:(wt.outputColorSpace!==ut||wt.toneMapping!==ce)&&(qi=!0):(ee=!0,wt.__version=V.version);let We=wt.currentProgram;(ee===!0||qi===!0)&&(We=qi===!0?Rf(V,B,W,ut,ce):er(V,B,W),O&&V.isNodeMaterial&&O.onUpdateProgram(V,We,wt));let ra=!1,bi=!1,Yi=!1,te=We.getUniforms(),Oe=wt.uniforms;if(lt.useProgram(We.program)&&(ra=!0,bi=!0,Yi=!0),V.id!==q&&(q=V.id,bi=!0),ra||j!==A){lt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),te.setValue(k,"projectionMatrix",A.projectionMatrix),te.setValue(k,"viewMatrix",A.matrixWorldInverse);let Fe=te.map.cameraPosition;Fe!==void 0&&Fe.setValue(k,Rn.setFromMatrixPosition(A.matrixWorld)),ge.logarithmicDepthBuffer&&te.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&te.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,bi=!0,Yi=!0)}if(wt.needsLights&&(Je.state.sunShadowMap.length>0&&te.setValue(k,"sunShadowMap",Je.state.sunShadowMap,kt),Je.state.directionalShadowMap.length>0&&te.setValue(k,"directionalShadowMap",Je.state.directionalShadowMap,kt),Je.state.spotShadowMap.length>0&&te.setValue(k,"spotShadowMap",Je.state.spotShadowMap,kt),Je.state.pointShadowMap.length>0&&te.setValue(k,"pointShadowMap",Je.state.pointShadowMap,kt)),W.isSkinnedMesh){te.setOptional(k,W,"bindMatrix"),te.setOptional(k,W,"bindMatrixInverse");let he=W.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),te.setValue(k,"boneTexture",he.boneTexture,kt))}W.isBatchedMesh&&(te.setOptional(k,W,"batchingTexture"),te.setValue(k,"batchingTexture",W._matricesTexture,kt),te.setOptional(k,W,"batchingIdTexture"),te.setValue(k,"batchingIdTexture",W._indirectTexture,kt),te.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&te.setValue(k,"batchingColorTexture",W._colorsTexture,kt));let In=$.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&F.update(W,$,We),(bi||wt.receiveShadow!==W.receiveShadow)&&(wt.receiveShadow=W.receiveShadow,te.setValue(k,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(Oe.envMapIntensity.value=B.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=px()),bi){if(te.setValue(k,"toneMappingExposure",T.toneMappingExposure),wt.needsLights&&If(Oe,Yi),ht&&V.fog===!0&&at.refreshFogUniforms(Oe,ht),at.refreshMaterialUniforms(Oe,V,ft,Rt,S.state.transmissionRenderTarget[A.id]),wt.needsLights&&wt.numLightProbeGrids>0){let he=y,Fe=0;for(let Vn of S.state.lightProbeGridArray)Vn.texture!==null&&(he.textures[Fe]=Vn.texture,he.min[Fe]=Vn.boundingBox.min,he.max[Fe]=Vn.boundingBox.max,he.resolution[Fe]=Vn.resolution,he.intensity[Fe]=Vn.intensity,Fe++);for(let Vn in he)he[Vn].length=Fe;Oe.probesSH.value=he.textures,Oe.probesMin.value=he.min,Oe.probesMax.value=he.max,Oe.probesResolution.value=he.resolution,Oe.probesIntensity.value=he.intensity}Xs.upload(k,Fh(wt),Oe,kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xs.upload(k,Fh(wt),Oe,kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&te.setValue(k,"center",W.center),te.setValue(k,"modelViewMatrix",W.modelViewMatrix),te.setValue(k,"normalMatrix",W.normalMatrix),te.setValue(k,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let he=V.uniformsGroups;for(let Fe=0,Vn=he.length;Fe<Vn;Fe++){let Oh=he[Fe];gt.update(Oh,We),gt.bind(Oh,We)}}return We}function If(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Lf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,B,$){let V=Lt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Lt.get(A.texture).__webglTexture=B,Lt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let $=Lt.get(A);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,$=0){X=A,P=B,D=$;let V=null,W=!1,ht=!1;if(A){let ut=Lt.get(A);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(k.FRAMEBUFFER,ut.__webglFramebuffer),dt.copy(A.viewport),yt.copy(A.scissor),Gt=A.scissorTest,lt.viewport(dt),lt.scissor(yt),lt.setScissorTest(Gt),q=-1;return}else if(ut.__webglFramebuffer===void 0)kt.setupRenderTarget(A);else if(ut.__hasExternalTextures)kt.rebindTextures(A,Lt.get(A.texture).__webglTexture,Lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Nt=A.depthTexture;if(ut.__boundDepthTexture!==Nt){if(Nt!==null&&Lt.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(A)}}let _t=A.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ht=!0);let Ct=Lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ct[B])?V=Ct[B][$]:V=Ct[B],W=!0):A.samples>0&&kt.useMultisampledRTT(A)===!1?V=Lt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ct)?V=Ct[$]:V=Ct,dt.copy(A.viewport),yt.copy(A.scissor),Gt=A.scissorTest}else dt.copy(Pt).multiplyScalar(ft).round(),yt.copy(Qt).multiplyScalar(ft).round(),Gt=ae;if($!==0&&(V=L),lt.bindFramebuffer(k.FRAMEBUFFER,V)&&lt.drawBuffers(A,V),lt.viewport(dt),lt.scissor(yt),lt.setScissorTest(Gt),W){let ut=Lt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,ut.__webglTexture,$)}else if(ht){let ut=B;for(let _t=0;_t<A.textures.length;_t++){let Ct=Lt.get(A.textures[_t]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+_t,Ct.__webglTexture,$,ut)}}else if(A!==null&&$!==0){let ut=Lt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,$)}q=-1};function Uh(A){let B=Lt.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=ge.textureFormatReadable(A.format),B.__typeReadable=ge.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,$,V,W,ht,St,ut=0){if(!(A&&A.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){let Ct=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,_t);try{let Nt=A.textures[ut],Kt=Nt.format,Et=Nt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Yt=Uh(Nt);if(Yt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-V&&$>=0&&$<=A.height-W&&k.readPixels(B,$,V,W,rt.convert(Kt),rt.convert(Et),ht)}finally{lt.bindFramebuffer(k.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(A,B,$,V,W,ht,St,ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(B>=0&&B<=A.width-V&&$>=0&&$<=A.height-W){let Ct=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,_t);let Nt=A.textures[ut],Kt=Nt.format,Et=Nt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Yt=Uh(Nt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Me),k.bufferData(k.PIXEL_PACK_BUFFER,ht.byteLength,k.STREAM_READ),k.readPixels(B,$,V,W,rt.convert(Kt),rt.convert(Et),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(k.READ_FRAMEBUFFER,Ct);let ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Vu(k,ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Me),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ht),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Me),k.deleteSync(ce),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,$=0){let V=Math.pow(2,-$),W=Math.floor(A.image.width*V),ht=Math.floor(A.image.height*V),St=B!==null?B.x:0,ut=B!==null?B.y:0;kt.setTexture2D(A,0),lt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,St,ut,W,ht),lt.unbindTexture()},this.copyTextureToTexture=function(A,B,$=null,V=null,W=0,ht=0){let St,ut,_t,Ct,Nt,Kt,Et,Yt,Me,ce=A.isCompressedTexture?A.mipmaps[ht]:A.image;if($!==null)St=$.max.x-$.min.x,ut=$.max.y-$.min.y,_t=$.isBox3?$.max.z-$.min.z:1,Ct=$.min.x,Nt=$.min.y,Kt=$.isBox3?$.min.z:0;else{let te=Math.pow(2,-W);St=Math.floor(A.width*te),ut=Math.floor(A.height*te),A.isDataArrayTexture?_t=ce.depth:A.isData3DTexture?_t=Math.floor(ce.depth*te):_t=1,Ct=0,Nt=0,Kt=0}V!==null?(Et=V.x,Yt=V.y,Me=V.z):(Et=0,Yt=0,Me=0);let oe=rt.convert(B.format),Ve=rt.convert(B.type),wt;B.isData3DTexture?(kt.setTexture3D(B,0),wt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(kt.setTexture2DArray(B,0),wt=k.TEXTURE_2D_ARRAY):(kt.setTexture2D(B,0),wt=k.TEXTURE_2D),lt.activeTexture(k.TEXTURE0),lt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),lt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),lt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Je=lt.getParameter(k.UNPACK_ROW_LENGTH),ee=lt.getParameter(k.UNPACK_IMAGE_HEIGHT),qi=lt.getParameter(k.UNPACK_SKIP_PIXELS),We=lt.getParameter(k.UNPACK_SKIP_ROWS),ra=lt.getParameter(k.UNPACK_SKIP_IMAGES);lt.pixelStorei(k.UNPACK_ROW_LENGTH,ce.width),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ce.height),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ct),lt.pixelStorei(k.UNPACK_SKIP_ROWS,Nt),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);let bi=A.isDataArrayTexture||A.isData3DTexture,Yi=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let te=Lt.get(A),Oe=Lt.get(B),In=Lt.get(te.__renderTarget),he=Lt.get(Oe.__renderTarget);lt.bindFramebuffer(k.READ_FRAMEBUFFER,In.__webglFramebuffer),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Fe=0;Fe<_t;Fe++)bi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.get(A).__webglTexture,W,Kt+Fe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.get(B).__webglTexture,ht,Me+Fe)),k.blitFramebuffer(Ct,Nt,Ct+St,Nt+ut,Et,Yt,Et+St,Yt+ut,k.DEPTH_BUFFER_BIT,k.NEAREST);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Lt.has(A)){let te=Lt.get(A),Oe=Lt.get(B);lt.bindFramebuffer(k.READ_FRAMEBUFFER,N),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let In=0;In<_t;In++)bi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,te.__webglTexture,W,Kt+In):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,te.__webglTexture,W),Yi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.__webglTexture,ht,Me+In):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Oe.__webglTexture,ht),W!==0?k.blitFramebuffer(Ct,Nt,Ct+St,Nt+ut,Et,Yt,Et+St,Yt+ut,k.COLOR_BUFFER_BIT,k.NEAREST):Yi?k.copyTexSubImage3D(wt,ht,Et,Yt,Me+In,Ct,Nt,St,ut):k.copyTexSubImage2D(wt,ht,Et,Yt,Ct,Nt,St,ut);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Yi?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(wt,ht,Et,Yt,Me,St,ut,_t,oe,Ve,ce.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(wt,ht,Et,Yt,Me,ce.width,ce.height,_t,oe,ce.data):k.texSubImage3D(wt,ht,Et,Yt,Me,St,ut,_t,oe,Ve,ce):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ht,Et,Yt,St,ut,oe,Ve,ce.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ht,Et,Yt,ce.width,ce.height,oe,ce.data):k.texSubImage2D(k.TEXTURE_2D,ht,Et,Yt,St,ut,oe,Ve,ce);lt.pixelStorei(k.UNPACK_ROW_LENGTH,Je),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ee),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,qi),lt.pixelStorei(k.UNPACK_SKIP_ROWS,We),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,ra),ht===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(wt),lt.unbindTexture()},this.initRenderTarget=function(A){Lt.get(A).__webglFramebuffer===void 0&&kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?kt.setTextureCube(A,0):A.isData3DTexture?kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?kt.setTexture2DArray(A,0):kt.setTexture2D(A,0),lt.unbindTexture()},this.resetState=function(){P=0,D=0,X=null,lt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var kn=[{id:"dawn",name:"First Light",sky:["#2f6f86","#5b9a9a","#a9c3a4","#f3d9a0","#f7b77a","#f08a63"],sun:["#fff3d2","#ffd05c","#f98b3c","#ea5a47"],strata:["#b8324a","#e4573f","#f2913a","#f7c566"],shade:"#4b1f45",far:"#f3a56e",water:["#1f6473","#f6bd74"],tree:["#174a55","#2b7a74"],ink:"#33163a",paper:"#fff1d3",valley:17,tall:1,cloud:["#ffe9c4","#f6b58c"],flower:["#e6403f","#fff1d3","#fbc740"],arch:1,stars:0},{id:"noon",name:"Mustard Valley",sky:["#1b7f8c","#3fa09a","#7dbfa8","#c4d9a9","#f4e3a5","#f8cf6f"],sun:["#fffbe6","#ffe48a","#f9bd3b","#ee8b2d"],strata:["#8f5a1c","#cf8420","#ebaf2f","#f6d774"],shade:"#3f3a1c",far:"#f0cf7c",water:["#0f6a78","#bfe0c0"],tree:["#1f4b33","#4d8a45"],ink:"#24331f",paper:"#fff8dd",valley:21,tall:.72,cloud:["#fffdf0","#cfe4c0"],flower:["#f9a72e","#7a3a16","#fff3c4"],arch:.8,stars:0},{id:"dusk",name:"Rose Canyon",sky:["#33225f","#6a3478","#a8447f","#dd6079","#f58b72","#fbbd7d"],sun:["#fff0dc","#ffc27a","#f77f6a","#d64b78"],strata:["#5a1f5e","#97305f","#cf4a5c","#f07f63"],shade:"#25123f",far:"#e87a74",water:["#3b2468","#f79a78"],tree:["#2a1549","#57296b"],ink:"#25123f",paper:"#ffeedd",valley:14,tall:1.3,cloud:["#ffb49a","#c0527c"],flower:["#ffd3dc","#c2356f","#fccf4a"],arch:1.1,stars:.35},{id:"night",name:"Blue Hour",sky:["#0e1a45","#16295f","#22407c","#33609a","#5a8db5","#a5c4c6"],sun:["#fffbe9","#ffeec0","#c9d6c9","#7fa9bf"],strata:["#17245a","#2b4580","#4a74a6","#e9b65f"],shade:"#0a1233",far:"#7ba6bd",water:["#12245a","#dfe3c8"],tree:["#0b1738","#1f3a6b"],ink:"#0c1535",paper:"#fbf3dc",valley:19,tall:1.05,cloud:["#8fb6cc","#3a6494"],flower:["#f3f0e6","#4a74a6","#e9b65f"],arch:1,stars:1}],vn=["#5b2a86","#8d2f86","#c2356f","#e6504a","#f47b36","#f9a72e","#fccf4a","#fff0a8"],vi=["#e6403f","#f58a2c","#fbc740","#1f9c90","#2b5f9e"];var Pd=new Float64Array(1),Cd=new Int32Array(Pd.buffer);function Id(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),m=0;for(let S of n){let v=S.itemSize;for(let b=0;b<r;b++)for(let C=0;C<v;C++){let T=Math.trunc(S.getComponent(b,C)*l+c)+0;h[b*s+m+C]=T===T?T:.5}m+=v}let u=1;for(;u<r*2;)u<<=1;let f=u-1,p=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),d=new Uint32Array(r),g=new Uint32Array(a),x=0;for(let S=0;S<a;S++){let v=e?e.getX(S):S,b=_[v];if(b===4294967295){let C=v*s,T=-2128831035;for(let O=0;O<s;O++)Pd[0]=h[C+O],T^=Cd[0]^Cd[1],T=Math.imul(T,2654435761),T^=T>>>16;T=Math.imul(T,2246822507),T^=T>>>13,T=Math.imul(T,3266489909),T^=T>>>16;let I=T&f;for(;;){let O=p[I];if(O===4294967295){d[x]=v,b=x++,p[I]=v;break}let L=O*s,N=!0;for(let U=0;U<s;U++)if(h[L+U]!==h[C+U]){N=!1;break}if(N){b=_[O];break}I=I+1&f}_[v]=b}g[S]=b}let M=d.subarray(0,x),y=new Map,E=i.clone();for(let S in i.attributes)E.setAttribute(S,Rd(i.attributes[S],M,y));for(let S in i.morphAttributes)E.morphAttributes[S]=i.morphAttributes[S].map(v=>Rd(v,M,y));return E.setIndex(x>65535?new is(g.buffer,1):new ns(g,1)),E}function Rd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}function Ld(){let i=[],t=[],e=[],n=[],s=0,r=(d,g,x,M,y=[0,0,0])=>{i.push(...d,...g,...x),t.push(M,M,M),e.push(...y),n.push(s,s,s)},a=(d,g,x,M,y,E)=>{r(d,g,x,y,E&&[E[0],E[1],E[2]]),r(d,x,M,y,E&&[E[0],E[2],E[3]])},o=[[-1.36,.03,.09],[-1.24,.15,.125],[-1.05,.215,.14],[-.84,.225,.11],[-.62,.255,.05],[-.3,.31,-.01],[.05,.3,-.03],[.42,.235,-.01],[.78,.14,.02],[1.02,.07,.035]],l=12,c=(d,g)=>{let x=g/l*Math.PI*2;return[Math.sin(x)*d[1],Math.cos(x)*d[1]*(Math.cos(x)<0?1.02:.9)+d[2],d[0]]};for(let d=0;d<o.length-1;d++)for(let g=0;g<l;g++){let x=g>=4&&g<=7,M=d===4,y=d<=2&&(g<=2||g>=9);a(c(o[d],g),c(o[d+1],g),c(o[d+1],g+1),c(o[d],g+1),M?2:x?1:y?3:0)}for(let d=0;d<6;d++){let g=d/6*6.283,x=(d+1)/6*6.283,M=y=>[Math.sin(y)*.075,Math.cos(y)*.07+.1,-1.29];r(M(g),[0,.02,-1.72],M(x),5)}for(let d of[-1,1]){let g=(x,M,y)=>{let E=[d*(.196+y),.185,-1.09];for(let S=0;S<9;S++){let v=S/9*6.283,b=(S+1)/9*6.283;r(E,[E[0]-d*.012,E[1]+Math.cos(v)*x,E[2]+Math.sin(v)*x],[E[0]-d*.012,E[1]+Math.cos(b)*x,E[2]+Math.sin(b)*x],M)}};g(.082,7,0),g(.048,6,.012)}let h=9,m=[];for(let d=0;d<=h;d++){let g=d/h,x=.17+g*2.25;m.push([x,-.62-.16*Math.sin(g*2.6)+Math.pow(g,2.6)*.72,.38-.1*Math.sin(g*3)+Math.pow(g,3)*.42])}let u=[0,.07,.36,.52,.66,.8],f=[6,0,2,3,4];for(let d of[-1,1]){let g=(M,y)=>[d*M[0],.07+.075*Math.sin(Math.pow(y,.7)*3.14)*(1-M[0]*.18),M[1]+(M[2]-M[1])*y];for(let M=0;M<h;M++){let y=m[M],E=m[M+1],S=[d*y[0],d*y[0],d*E[0],d*E[0]];for(let U=0;U<5;U++)a(g(y,u[U]),g(y,u[U+1]),g(E,u[U+1]),g(E,u[U]),f[U],S);let v=g(y,.8),b=g(E,.8),C=(y[0]+E[0])/2,T=.3+.12*(M/h),I=[d*(C+.05+M*.012),.05,(v[2]+b[2])/2+T],O=[d*(y[0]+.02),.055,v[2]+T*.72],L=[d*(E[0]-.01+M*.012),.055,b[2]+T*.72],N=d*C;r(v,O,b,7,[S[0],S[0],S[2]]),r(O,L,b,7,[S[0],S[2],S[2]]),r(O,I,L,6,[S[0],N,S[2]])}let x=m[h];for(let M=0;M<5;M++){let y=M/5,E=(M+1)/5,S=-.05+M*.3,v=.98-M*.11,b=g(x,y*.8),C=g(x,E*.8),T=Math.cos(S)*v,I=Math.sin(S)*v+.22,O=[b[0]+d*T,.05,(b[2]+C[2])/2+I],L=[b[0]+d*T*.62,.06,b[2]+I*.52],N=[C[0]+d*T*.62,.06,C[2]+I*.6],U=P=>d*Math.abs(P[0]);a(b,L,N,C,[2,3,4,7,0][M],[U(b),U(L),U(N),U(C)]),r(L,O,N,6,[U(L),U(O),U(N)])}}s=1;for(let d=0;d<7;d++){let g=(d-3.5)*.16,x=(d-2.5)*.16;for(let[M,y,E]of[[0,.42,0],[.42,.62,2],[.62,.8,3],[.8,.95,4]]){let S=(v,b)=>[Math.sin(b)*(.05+v),.045,.86+Math.cos(b)*v];a(S(M,g),S(y,g),S(y,x),S(M,x),E),y===.95&&r(S(.95,g),S(1.08,(g+x)/2),S(.95,x),6)}}s=2;for(let d of[-1,1]){let g=[d*.05,.04,.86];for(let x=0;x<9;x++){let M=(x+1)/9,y=[d*(.05+.42*Math.pow(M,1.6)),.04+.12*Math.sin(M*3.1),.86+M*2.15],E=x===8?.16:.055,S=.055;a([g[0]-S,g[1],g[2]],[y[0]-E,y[1],y[2]],[y[0]+E,y[1],y[2]],[g[0]+S,g[1],g[2]],[0,0,2,0,3,0,2,3,4][x]),g=y}r([g[0]-.16,g[1],g[2]],[g[0],g[1],g[2]+.2],[g[0]+.16,g[1],g[2]],6)}s=3;for(let d of[-1,1]){let g=[d*.02,.045,.86],x=[d*.13,.045,.86],M=(E,S)=>[d*((S?.13:.02)+E*(S?.62:.42)),.045,.86+E*(S?1.42:.98)],y=[0,.35,.55,.75,1];for(let E=0;E<4;E++)a(M(y[E],0),M(y[E+1],0),M(y[E+1],1),M(y[E],1),[0,2,3,6][E])}s=11;for(let d=0;d<3;d++){let g=-1.12+d*.15,x=.36-d*.05;for(let M of[-1,1])r([M*.05,.32,g-.05],[0,.32+x,g+.22],[0,.31,g+.1],d%2?2:4);r([-.05,.32,g-.05],[.05,.32,g-.05],[0,.32+x,g+.22],d%2?2:4)}s=12;{let d=[0,.31,-1.05];for(let g=0;g<8;g++){let x=(g+1)/8,M=-.3+x*3.6,y=[0,.33+.42*Math.sin(Math.min(1.9,x*2.2))+(x>.75?-.1*(x-.75)*4:0),-1.05+x*.82],E=.045+(g===7?.05:0);a([d[0],d[1]-.045,d[2]],[y[0],y[1]-E,y[2]],[y[0],y[1]+E,y[2]],[d[0],d[1]+.045,d[2]],g>5?4:2),d=y}}s=13;for(let d=0;d<5;d++){let g=-1.1+d*.55,x=Math.sin(g)*.13,M=.3+Math.cos(g)*.05,y=[Math.sin(g)*.36,.3+Math.cos(g)*.36,-.98];r([x-.02,M,-1.06],y,[x+.02,M,-1],2);for(let E=0;E<6;E++){let S=v=>[y[0]+Math.sin(v/6*6.283)*.065,y[1]+Math.cos(v/6*6.283)*.065,y[2]];r(y,S(E),S(E+1),4)}}let p=new Ie,_=(d,g,x)=>p.setAttribute(d,new Xt(g,x));return _("position",i,3),_("aC",t,1),_("aW",e,1),_("aK",n,1),p}var de=(i,t,e,n,s,r,a,o,l,c,h)=>({id:i,name:t,how:e,body:n,p1:s,p2:r,p3:a,crest:o,tail:l,size:c,note:h}),An=[de("hum","Little Hum","It was here first","#e6504a","#fff1d3","#f58a2c","#fbc740",0,1,1,"Goes wherever your voice goes."),de("twinkle","Stardrop","Fly \u201CTwinkle, Twinkle\u201D","#2b5f9e","#fccf4a","#fff1d3","#6db1c9",11,1,.86,"Blinks on the long notes."),de("ode","Joybell","Fly \u201COde to Joy\u201D","#f9a72e","#e6403f","#fff1d3","#5b2a86",13,3,.95,"Walks up stairs for fun."),de("jacques","Late Monk","Fly \u201CFr\xE8re Jacques\u201D","#7a4a2e","#f4e3a5","#c98a4b","#f58a2c",0,1,.92,"Has slept through every bell."),de("clair","Moonquill","Fly \u201CAu clair de la lune\u201D","#dfe6ee","#2b4580","#8fa9c9","#fccf4a",12,3,.9,"Will lend you its pen."),de("row","Paddlewing","Fly \u201CRow, Row, Row Your Boat\u201D","#1f9c90","#fff1d3","#f58a2c","#0f5a66",0,3,.88,"Only turns left."),de("birthday","Candletail","Fly \u201CHappy Birthday\u201D","#f28bb0","#fff1d3","#fccf4a","#c2356f",11,2,.95,"Insists that it is somebody\u2019s birthday."),de("saints","Brasswing","Fly \u201CWhen the Saints\u201D","#c98a1c","#fff1d3","#7a2f1c","#fccf4a",0,1,1.08,"Louder than it needs to be."),de("wenceslas","Frostcrown","Fly \u201CGood King Wenceslas\u201D","#8b2338","#f3f0e6","#d6b24a","#f3f0e6",13,1,1,"Leaves footprints in the air."),de("jingle","Jinglejay","Fly \u201CJingle Bells\u201D","#1f7a4d","#e6403f","#fff1d3","#fccf4a",11,3,.86,"You hear it before you see it."),de("auld","Firstfoot","Fly \u201CAuld Lang Syne\u201D","#23415e","#c2356f","#6fa08c","#fccf4a",0,3,.98,"Always arrives just after midnight."),de("silent","Snowhush","Fly \u201CSilent Night\u201D","#f3f0e6","#a9c7d6","#dfe6ee","#5b9a9a",0,1,1.04,"Lands without a sound."),de("lullaby","Pillowdove","Fly \u201CBrahms\u2019 Lullaby\u201D","#cdb7e6","#fff1d3","#a884cf","#f28bb0",0,1,1.02,"Yawns in tune."),de("grace","Gracebill","Fly \u201CAmazing Grace\u201D","#fbbd7d","#8d2f86","#fff1d3","#e6504a",12,2,1.06,"One breath, one very long line."),de("deck","Hollyhop","Fly \u201CDeck the Halls\u201D","#0f5a3c","#e6403f","#7dbf6a","#fff1d3",13,3,.84,"Can\u2019t sit through a fa la la."),de("scarborough","Thymefinch","Fly \u201CScarborough Fair\u201D","#7d8f5a","#5b2a86","#d9d3a0","#e4a3b4",12,1,.88,"Smells faintly of parsley."),de("greensleeves","Lady Sleeve","Fly \u201CGreensleeves\u201D","#1b5b52","#c4d9a9","#d6b24a","#0e3a3a",13,2,1.04,"Sways before it turns."),de("sakura","Petaltail","Fly \u201CSakura\u201D","#ffd3dc","#e36c8f","#fff6ee","#5a2b3c",0,2,.94,"Drops one feather each spring."),de("ribbon","Sunburst","Fill all five stripes of your ribbon","#ffb52e","#e6403f","#fff0a8","#f47b36",13,2,1.05,"Wakes the sun up."),de("gold","Goldwing","Win a gold record","#e8b923","#fff3c4","#b07a10","#fff3c4",12,3,1.12,"Knows what it is worth."),de("run","Skyrunner","Reach 1,000 metres in Sky Run","#17245a","#1f9c90","#fccf4a","#e6403f",11,3,.92,"Has never once looked down."),de("week","Seven-Day Swift","Sing on seven different days","#c2356f","#fccf4a","#1f9c90","#2b5f9e",11,2,.9,"Rests twice a week, like you."),de("range","Stretchneck","Grow your range by two notes","#6a3478","#f58b72","#fbbd7d","#1f9c90",12,1,1.14,"Two notes taller than last month."),de("hour","Old Marathon","Sing for one hour in all","#4d647a","#f58a2c","#dfe6ee","#e6403f",0,2,1.1,"Started slowly."),de("loop","Loopling","Make a loop with three birds","#2f8f9e","#f28bb0","#fccf4a","#5b2a86",13,1,.8,"Goes round. Goes round. Goes round.")],rl=Object.fromEntries(An.map(i=>[i.id,i])),ds=[{name:"Classic",level:1,c:["#e6403f","#f58a2c","#fbc740","#1f9c90","#2b5f9e"]},{name:"Sherbet",level:3,c:["#ff7a93","#ffb38a","#fff0b8","#a8e0c8","#8fb8f0"]},{name:"Lagoon",level:5,c:["#0d3b66","#14746f","#2fa39a","#9fd8bf","#fff1d3"]},{name:"Ember",level:7,c:["#2a0a18","#7a1130","#d6322c","#ff8a1f","#ffe08a"]},{name:"Piano",level:9,c:["#1b1420","#fff6e6","#1b1420","#fff6e6","#e6403f"]},{name:"Gold record",level:12,c:["#8a5a08","#d99b16","#ffe07a","#fff7d0","#d99b16"]}];Zt.enabled=!1;var xe=i=>new jt(i),Nr=(i,t)=>{let e=new Ie;for(let s in t)e.setAttribute(s,t[s]);let n=Id(e,1e-4);for(let s in n.attributes)i.setAttribute(s,n.attributes[s]);return i.setIndex(n.index),i},th=[null,[-3.4,1.2,-1],[2.2,2.6,-2],[-5.5,3.4,2],[4.4,.2,1],[-1.6,-1.6,3],[1.2,4.6,3],[-7.6,.6,4.5]],ll=.62,al=`
float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float px(float z){ return sin(z*.011)*13.+sin(z*.0047+1.3)*17.; }
uniform float uValley,uTall;
float land(vec2 p){
  float d=abs(p.x-px(p.y));
  float r=1.-abs(vn(p*.021+7.)*2.-1.); float r2=1.-abs(vn(p*.052+31.)*2.-1.);
  float m=r*r*25.+r2*7.*r+vn(p*.013)*9.;
  float e=smoothstep(uValley*.6,uValley+52.,d);
  return -7.4+e*(m*uTall+4.)+smoothstep(uValley*.4,uValley,d)*1.6+vn(p*.2)*.5*e;
}`,Ye=i=>Math.sin(i*.011)*13+Math.sin(i*.0047+1.3)*17,Ni=`
uniform float uDot;
float dots(){ vec2 p=mat2(.7071,.7071,-.7071,.7071)*gl_FragCoord.xy/uDot; vec2 q=fract(p)-.5; return length(q)*1.35; } // 0 in the middle of a dot, about 1 between dots
float tone(float v,float edge,float soft){ return step(dots(),clamp((v-edge)/(soft*.34)+.5,0.,1.)*1.02); }`,ni=`
uniform vec3 uFar;
vec3 fog(vec3 c,float d){ float f=clamp((d-45.)/330.,0.,1.); f=floor(pow(f,.75)*6.+.5)/6.; return mix(c,uFar,f*.94); }`,ol=class{constructor(t,{pixel:e=2,preserve:n=!1,alpha:s=!1}={}){this.r=new nl({canvas:t,antialias:!0,alpha:s,powerPreference:"high-performance",preserveDrawingBuffer:n}),this.r.outputColorSpace=es,this.maxPixel=e,this.scene=new dr,this.cam=new Ke(46,1,.3,900),this.z=0,this.speed=7,this.time=0,this.level=0,this.y=0,this.ty=0,this.vy=0,this.shot={yaw:.66,back:14.5,up:3.7,ahead:5.4,fov:46,lift:2.3},this.cur={...this.shot},this.base=0,this.U={uTime:{value:0},uNear:{value:27},uLevel:{value:0},uValley:{value:17},uTall:{value:1},uFar:{value:xe("#fff")},uSunDir:{value:new G(-.55,.42,-.72).normalize()},uSky:{value:Array.from({length:6},()=>xe("#fff"))},uSun:{value:Array.from({length:4},()=>xe("#fff"))},uSunAt:{value:new It(.6,.4)},uAspect:{value:1},uHor:{value:.4},uStrata:{value:Array.from({length:4},()=>xe("#fff"))},uShade:{value:xe("#000")},uWater:{value:[xe("#000"),xe("#fff")]},uTree:{value:[xe("#000"),xe("#000")]},uOff:{value:new It},uInk:{value:xe("#000")},uPaper:{value:xe("#fff")},uPitch:{value:vn.map(xe)},uRib:{value:vi.map(xe)},uDot:{value:5},uRays:{value:0},uStars:{value:0},uN:{value:5},uCloud:{value:[xe("#fff"),xe("#fff")]},uFlower:{value:[xe("#fff"),xe("#fff"),xe("#fff")]},uArch:{value:1},uBird:{value:new se},uSunXZ:{value:new It(-.5,-.8)},uCam:{value:new G},uBloom:{value:null}},this.bloomTex(),this.sky(),this.ground(),this.trees(),this.flowers(),this.arches(),this.clouds(),this.balloons(),this.ribbon(),this.bars(),this.gates(),this.birds(),this.sparks(),this.setWorld(0),this.resize()}mat(t){return new En({...t,uniforms:{...this.U,...t.uniforms||{}}})}sky(){let t=this.mat({depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,.99998,1.); }",fragmentShader:`${Ni} varying vec2 v; uniform vec3 uSky[6],uSun[4]; uniform vec2 uSunAt; uniform float uAspect,uHor,uLevel,uTime,uRays,uStars;
      float hh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
      void main(){
        float y=(v.y-uHor)/(1.02-uHor); y+=.018*sin(v.x*5.+uTime*.05)+.01*sin(v.x*11.-uTime*.07);
        float k=clamp((1.-y)*5.6,0.,5.); float fi=floor(k); int i=int(fi); int j=min(i+1,5);
        vec3 c=uSky[i]; float e=fract(k); if(e>.9&&j!=i) c=mix(c,uSky[j],step(dots(),(e-.9)*7.)); // dots where one band meets the next
        vec2 g=vec2(v.x*uAspect,v.y)*26.; vec2 gi=floor(g),gf=fract(g)-.5; float r0=hh(gi); 
        if(uStars>0.&&r0>.72&&y>.24){ vec2 o=(vec2(hh(gi+3.1),hh(gi+7.7))-.5)*.6; vec2 q=abs(gf-o); float tw=.6+.4*sin(uTime*(1.+r0*2.)+r0*40.); float sz=(.10+.24*hh(gi+1.7))*tw*min(uStars,1.2); if(q.x*q.y*60.+q.x+q.y<sz) c=uSun[0]; }
        vec2 p=(v-uSunAt)*vec2(uAspect,1.); if(uAspect<1.) p/=.92; float d=length(p);
        float pu=1.+uLevel*.16; float R=.15*pu;
        if(uRays>.01){ float an=atan(p.y,p.x)+uTime*.035; float ray=step(.5,fract(an*14./6.2832)); float reach=uRays*1.7; float f=smoothstep(reach,reach*.25,d); c=mix(c,uSun[1],ray*step(dots(),f*.95)*.55*uRays); }
        if(d<R*3.2+uLevel*.10){ float r=d/R; 
          if(r<1.) c=uSun[0]; else if(r<1.42) c=uSun[1]; else if(r<1.6) c=uSky[4]; else if(r<1.98) c=uSun[2]; else if(r<2.2) c=mix(uSky[3],uSun[1],.35); else if(r<2.5) c=uSun[3]; else if(uLevel>.3&&r<2.5+uLevel*.18) c=uSun[1]; }
        gl_FragColor=vec4(c,1.); }`}),e=new le(new pi(2,2),t);e.frustumCulled=!1,e.renderOrder=10,this.scene.add(e)}paper(){let e=new Uint8Array(147456);for(let a=0;a<36864;a++){let o=Math.random(),l=o<.5?0:255;e[a*4]=e[a*4+1]=e[a*4+2]=l,e[a*4+3]=Math.pow(Math.abs(o-.5)*2,3)*255}let n=new rs(e,192,192);n.wrapS=n.wrapT=Us,n.magFilter=Ge,n.needsUpdate=!0;let s=this.mat({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uG:{value:n},uK:{value:1}},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D uG; uniform float uK; void main(){ vec4 g=texture2D(uG,gl_FragCoord.xy/(192.*uK)); gl_FragColor=vec4(g.rgb,g.a*.075); }"});this.grain=s;let r=new le(new pi(2,2),s);r.frustumCulled=!1,r.renderOrder=50,this.scene.add(r)}ground(){let r=[],a=f=>{let p=f/150*2-1;return Math.sign(p)*Math.pow(Math.abs(p),1.5)*520*.5},o=f=>{let p=f/190;return 60-Math.pow(p,1.45)*620},l=[];for(let f=0;f<=190;f++)for(let p=0;p<=150;p++)r.push(a(p),0,o(f));for(let f=0;f<190;f++)for(let p=0;p<150;p++){let _=f*151+p,d=_+1,g=_+150+1,x=g+1;p+f&1?l.push(_,d,x,_,x,g):l.push(_,d,g,d,x,g)}let c=new Ie;c.setAttribute("position",new Xt(r,3)),c.setIndex(l);let h=this.mat({vertexShader:`${al} uniform vec2 uOff; varying vec3 vP; varying float vD;
      void main(){ vec3 p=position; p.xz+=uOff; p.x+=0.; p.y=land(p.xz); vP=p; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }`,fragmentShader:`${Ni}${ni} varying vec3 vP; varying float vD; uniform vec3 uStrata[4],uShade,uSunDir,uSun[4]; uniform float uTall;
      void main(){ vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(n.y<0.) n=-n;
        float l=dot(n,uSunDir); float b=(vP.y+7.)/(4.6*uTall)+.35*sin(vP.x*.05+vP.z*.035); int i=int(mod(floor(b),4.)); vec3 c=uStrata[i];
        float bf=fract(b); if(bf>.95) c=mix(c,uStrata[int(mod(float(i)+1.,4.))],step(dots(),(bf-.95)*14.));
        if(vP.y<-5.25) c=mix(uStrata[3],uSun[0],.45);
        vec3 d1=mix(c,uShade,.36),d2=mix(c,uShade,.72); float near=1.-smoothstep(120.,200.,vD);
        float a1=mix(step(.42,l),tone(l,.42,.42),near), a2=mix(step(.12,l),tone(l,.10,.30),near);
        c=mix(d2,mix(d1,c,a1),a2); gl_FragColor=vec4(fog(c,vD),1.); }`});this.land=new le(c,h),this.land.frustumCulled=!1,this.land.renderOrder=3,this.scene.add(this.land);let m=this.mat({vertexShader:"uniform vec2 uOff; varying vec3 vP; varying float vD; void main(){ vec3 p=position; p.xz+=uOff; vP=p; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }",fragmentShader:`${Ni}${ni} varying vec3 vP; varying float vD; uniform vec3 uWater[2],uSun[4],uInk,uCam; uniform vec2 uSunXZ; uniform vec4 uBird; uniform float uTime,uLevel,uNear;
      void main(){ float s=sin(vP.z*.9+sin(vP.x*.23+uTime*.4)*2.2+uTime*.8); float t=sin(vP.z*.17-uTime*.25+sin(vP.x*.09)*1.5);
        vec3 c=uWater[0]; if(vD>uNear){ if(s>.72&&t>-.2) c=mix(uWater[0],uWater[1],.55); if(s>.93&&t>.1) c=uSun[1]; } else if(vD>uNear-8.&&s>.86&&t>.0) c=mix(uWater[0],uWater[1],.22);
        // the sun lies down on the water in strips
        vec2 to=normalize(vP.xz-uCam.xz); float off=acos(clamp(dot(to,normalize(uSunXZ)),-1.,1.)); float w=.085*(1.+uLevel*.35)*(.75+.35*sin(vP.z*.31+uTime*.5)); float strip=sin(vP.z*(vD>90.?.35:.75)+uTime*1.1+sin(vP.x*.4)*.6);
        w*=sqrt(clamp((strip+.1)*1.25,0.,1.)); if(vD>uNear+4.&&off<w&&strip>-.1) c=off<w*.42?uSun[0]:off<w*.72?uSun[1]:uSun[2];
        // the bird's shadow
        vec2 b=(vP.xz-uBird.xy); float h=clamp((uBird.z+6.)/14.,0.,1.); float sw=uBird.w*(1.5+h*.5); float sh=min(length(b/vec2(sw,.42)),length(b/vec2(.36,1.1))); if(sh<1.) c=mix(c,uInk,.55-.35*h);
        gl_FragColor=vec4(fog(c,vD),1.); }`}),u=new pi(520,680).rotateX(-Math.PI/2).translate(0,-6.1,-280);this.water=new le(u,m),this.water.frustumCulled=!1,this.water.renderOrder=4,this.scene.add(this.water)}trees(){let e=new rn,n=[],s=[],r=new xr(1,2).attributes.position;for(let c=0;c<r.count;c++)n.push(r.getX(c),r.getY(c)*1.25+2.3,r.getZ(c)),s.push(1);let a=new vr(.12,.17,1.6,5,1,!0).toNonIndexed().attributes.position;for(let c=0;c<a.count;c++)n.push(a.getX(c),a.getY(c)+.6,a.getZ(c)),s.push(0);Nr(e,{position:new Xt(n,3),aK:new Xt(s,1)});let o=new Float32Array(380*4);for(let c=0;c<380*4;c++)o[c]=Math.random();e.setAttribute("aS",new Be(o,4)),e.instanceCount=380;let l=this.mat({vertexShader:`${al} attribute vec4 aS; attribute float aK; uniform vec2 uOff; varying vec3 vP; varying float vD,vK;
      void main(){ float L=260.; float z=uOff.y+40.-mod(aS.x*L+uOff.y,L); // stays put in the world, wraps far behind
        float sd=aS.y<.5?-1.:1.; float d=uValley*.62+pow(aS.z,1.6)*34.; vec2 b=vec2(px(z)+sd*d,z); float h=land(b);
        float s=(.55+aS.w*.95)*(h>9.?0.:1.)*(h<-5.6?0.:1.);
        vec3 p=position*s; p+=vec3(b.x,h-.2,b.y); vP=p; vK=aK; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }`,fragmentShader:`${Ni}${ni} varying vec3 vP; varying float vD,vK; uniform vec3 uTree[2],uShade,uSunDir,uSun[4];
      void main(){ if(vD<9.&&dots()>(vD-5.)/4.) discard; vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); float l=dot(n,uSunDir); vec3 c=vK<.5?uShade:mix(uTree[0],mix(uTree[1],mix(uTree[1],uSun[1],.45),tone(l,.62,.4)),tone(l,.08,.5)); gl_FragColor=vec4(fog(c,vD),1.); }`});this.tr=new le(e,l),this.tr.frustumCulled=!1,this.tr.renderOrder=2,this.scene.add(this.tr)}bloomTex(){this.bn2=256,this.bl=new Float32Array(256*4).fill(-99);let e=new rs(this.bl,256,1,gn,Qe);e.needsUpdate=!0,this.U.uBloom.value=e,this.blT=e}slot(t){return(Math.floor(-t/2)%256+256)%256}bloom(t=16,e=4){for(let n=this.z+e;n>this.z-t;n-=2){let s=this.slot(n)*4;this.bl[s]<0&&(this.bl[s]=this.time+Math.max(0,this.z-n)*.02,this.blT.needsUpdate=!0)}}flowers(){let e=[],n=[],s=new rn,r=(l,c,h)=>{e.push(l,c,0),n.push(h)};r(-.05,0,0),r(.05,0,0),r(.05,1,0),r(-.05,0,0),r(.05,1,0),r(-.05,1,0);for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])r(l,c,1);s.setAttribute("position",new Xt(e,3)),s.setAttribute("aK",new Xt(n,1));let a=new Float32Array(640*4);for(let l=0;l<640*4;l++)a[l]=Math.random();s.setAttribute("aS",new Be(a,4)),s.instanceCount=640;let o=this.mat({side:we,vertexShader:`${al} attribute vec4 aS; attribute float aK; uniform vec2 uOff; uniform float uTime; uniform sampler2D uBloom; varying vec2 v; varying float vK,vD,vT,vO;
      void main(){ float L=170.; float z=uOff.y+26.-mod(aS.x*L+uOff.y,L); float sd=aS.y<.5?-1.:1.; float d=uValley*.50+pow(aS.z,1.5)*uValley*.62; vec2 b=vec2(px(z)+sd*d,z); float h=land(b);
        float i=mod(floor(-z/2.),256.); float t=texture2D(uBloom,vec2((i+.5)/256.,.5)).r; float a=t<0.?0.:clamp((uTime-t-aS.w*.35)*1.9,0.,1.); float o=a<=0.?0.:1.+2.2*pow(a-1.,3.)+1.2*pow(a-1.,2.);
        float H=(.7+aS.w*1.25)*(.55+.45*o); float ok=(h<-5.55||h>4.)?0.:1.; vec4 q=viewMatrix*vec4(b.x,h-.1,b.y,1.); float sw=sin(uTime*1.4+aS.x*40.)*.10*H;
        if(aK<.5) q.xy+=vec2(position.x+sw*position.y,position.y*H)*ok; else q.xy+=(vec2(sw,H)+position.xy*(.16+(.30+aS.y*.26)*o))*ok;
        v=position.xy; vK=aK; vT=fract(aS.w*7.); vO=o; vD=-q.z; gl_Position=projectionMatrix*q; }`,fragmentShader:`${ni} varying vec2 v; varying float vK,vD,vT,vO; uniform vec3 uFlower[3],uTree[2],uInk,uPaper;
      void main(){ vec3 c=uTree[0]; if(vK>.5){ float r=length(v),a=atan(v.y,v.x); float pet=.78+.22*cos(a*(vT<.5?6.:8.)); if(r>mix(.9,pet,clamp(vO,0.,1.))) discard; vec3 A=vT<.34?uFlower[0]:vT<.67?uFlower[1]:uFlower[2],B=vT<.34?uFlower[2]:vT<.67?uFlower[0]:uFlower[1]; c=vO<.1?uTree[1]:r<.2?uInk:r<.36?B:r<.46?uPaper:A; } gl_FragColor=vec4(fog(c,vD),1.); }`});this.fw=new le(s,o),this.fw.frustumCulled=!1,this.scene.add(this.fw)}arches(){let t=new Gs(1,.13,7,26,Math.PI).toNonIndexed(),e=Nr(new rn,{position:t.attributes.position}),n=4;e.setAttribute("aS",new Be(new Float32Array(Array.from({length:n},(r,a)=>[a/n,.86+a%3*.12]).flat()),2)),e.instanceCount=n;let s=this.mat({side:we,vertexShader:`${al} attribute vec2 aS; uniform vec2 uOff; uniform float uArch; varying vec3 vP,vL; varying float vD; void main(){ float L=760.; float z=uOff.y+50.-mod(aS.x*L+uOff.y+210.,L); float R=(uValley*.5+8.5)*aS.y*uArch; vec3 p=position*vec3(R,R*1.12,R*.9); float e=cos((z)*.011)*.143+cos(z*.0047+1.3)*.08; p.x+=p.z*e; p+=vec3(px(z),-7.2,z); vL=position; vP=p; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }`,fragmentShader:`${Ni}${ni} varying vec3 vP,vL; varying float vD; uniform vec3 uStrata[4],uShade,uSunDir,uPaper; void main(){ if(vD<26.&&dots()>(vD-12.)/13.) discard; vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(n,cameraPosition-vP)<0.) n=-n; float l=dot(n,uSunDir); float r=length(vL.xy); int i=int(mod(floor((r-.86)/.09)+floor(vP.y*.0),4.)); vec3 c=uStrata[clamp(int(floor((r-.87)/.065)),0,3)]; if(mod(floor((r-.87)/.0325),4.)==1.) c=uPaper; c=mix(mix(c,uShade,.55),c,tone(l,.0,.8)); gl_FragColor=vec4(fog(c,vD*.8),1.); }`});this.ar=new le(e,s),this.ar.frustumCulled=!1,this.scene.add(this.ar)}clouds(){let e=new rn;e.setAttribute("position",new Xt([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3));let n=new Float32Array(64);for(let r=0;r<16;r++)n.set([(r+Math.random()*.6)/16,Math.random(),Math.random(),Math.random()],r*4);e.setAttribute("aS",new Be(n,4)),e.instanceCount=16;let s=this.mat({side:we,vertexShader:"attribute vec4 aS; uniform vec2 uOff; uniform float uTime; varying vec2 v; varying float vS,vD; void main(){ float L=620.; float z=uOff.y-60.-mod(aS.x*L+uOff.y*.82+uTime*.6,L); float sd=aS.y<.5?-1.:1.; float w=13.+aS.w*17.; vec3 b=vec3(uOff.x+sd*(24.+aS.z*150.),17.+aS.w*26.+aS.z*16.,z); vec4 q=viewMatrix*vec4(b,1.); q.xy+=position.xy*vec2(w,w*.42); v=position.xy; vS=aS.w*9.+aS.x*20.; vD=-q.z; gl_Position=projectionMatrix*q; }",fragmentShader:`${ni} varying vec2 v; varying float vS,vD; uniform vec3 uCloud[2]; uniform float uTime; void main(){ vec2 p=v*vec2(2.38,1.); if(p.y<-.62) discard; float d=9.; vec2 cc; for(int i=0;i<5;i++){ float f=float(i); vec2 c=vec2(-1.5+f*.75+.2*sin(vS+f*2.),-.62+.12*sin(vS*1.7+f)); float r=.42+.36*(1.-abs(f-2.)*.42)+.10*sin(vS*2.3+f*4.); float k=length(p-c)-r; if(k<d){ d=k; cc=vec2(k,r);} } if(d>0.) discard; float g=fract(-d*6.5); vec3 c=(-d<.10)?uCloud[0]:(g<.42?uCloud[1]:uCloud[0]); if(-d>.44) c=uCloud[1]; gl_FragColor=vec4(fog(c,vD*.62),1.); }`});this.cl=new le(e,s),this.cl.frustumCulled=!1,this.cl.renderOrder=5,this.scene.add(this.cl)}balloons(){let t=[[.02,-1.02],[.24,-.98],[.3,-.86],[.62,-.42],[.9,.05],[.98,.42],[.86,.82],[.52,1.1],[0,1.2]].map(h=>new It(...h)),e=new yr(t,16).toNonIndexed().attributes.position,n=new Ci(.34,.26,.34).toNonIndexed().attributes.position,s=[],r=[];for(let h=0;h<e.count;h++)s.push(e.getX(h),e.getY(h),e.getZ(h)),r.push(0);for(let h=0;h<n.count;h++)s.push(n.getX(h),n.getY(h)-1.5,n.getZ(h)),r.push(1);for(let[h,m]of[[1,1],[-1,1],[1,-1],[-1,-1]])s.push(h*.15,-1.38,m*.15,h*.19,-1.38,m*.15,h*.25,-.9,m*.2),r.push(1,1,1);let a=7,o=new rn;Nr(o,{position:new Xt(s,3),aK:new Xt(r,1)});let l=new Float32Array(a*4);for(let h=0;h<a;h++)l.set([(h+.3+Math.random()*.4)/a,h%2?.1:.9,Math.random(),Math.random()],h*4);o.setAttribute("aS",new Be(l,4)),o.instanceCount=a;let c=this.mat({side:we,vertexShader:"attribute vec4 aS; attribute float aK; uniform vec2 uOff; uniform float uTime; varying vec3 vP,vL; varying float vD,vK,vS; void main(){ float L=520.; float z=uOff.y+30.-mod(aS.x*L+uOff.y*.93,L); float sd=aS.y<.5?-1.:1.; float s=2.6+aS.w*1.9; vec3 p=position*s; float a=uTime*.12+aS.z*6.; p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz; p+=vec3(uOff.x+sd*(17.+aS.z*30.),9.+aS.w*9.+sin(uTime*.5+aS.z*9.)*1.1,z); vL=position; vP=p; vK=aK; vS=aS.w; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }",fragmentShader:`${Ni}${ni} varying vec3 vP,vL; varying float vD,vK,vS; uniform vec3 uRib[5],uPaper,uShade,uSunDir,uInk; void main(){ vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(n,cameraPosition-vP)<0.) n=-n; float l=dot(n,uSunDir); float a=floor((atan(vL.z,vL.x)/6.2832+.5)*16.); vec3 c; if(vK>.5) c=uInk; else { int o=int(mod(vS*5.,5.)); c=mod(a,2.)<1.?uRib[o]:uPaper; if(vL.y>.18&&vL.y<.52) c=uRib[int(mod(float(o)+2.,5.))]; if(vL.y>.29&&vL.y<.41) c=uPaper; c=mix(mix(c,uShade,.38),c,tone(l,.05,.7)); } gl_FragColor=vec4(fog(c,vD*.8),1.); }`});this.bo=new le(o,c),this.bo.frustumCulled=!1,this.scene.add(this.bo)}gates(){let e=new Gs(1,.13,8,40).toNonIndexed(),n=Nr(new rn,{position:e.attributes.position});this.gA=new Be(new Float32Array(40),4),this.gB=new Be(new Float32Array(40),4),n.setAttribute("aA",this.gA),n.setAttribute("aB",this.gB),n.instanceCount=10,this.gn=10;let s=this.mat({side:we,vertexShader:"attribute vec4 aA,aB; uniform float uTime; varying float vR,vD,vS; varying vec3 vC; uniform vec3 uPitch[8]; void main(){ vec3 p=position*aA.w*(1.+aB.y*.5); float c=cos(aB.z),d=sin(aB.z); p.xz=mat2(c,-d,d,c)*p.xz; p+=aA.xyz; vR=length(position.xy); vS=aB.y; float k=clamp(aB.x,0.,1.)*7.; vC=mix(uPitch[int(floor(k))],uPitch[min(7,int(floor(k))+1)],fract(k)); vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; if(aA.w<.01||aB.y>.98) gl_Position=vec4(9.); }",fragmentShader:`${Ni}${ni} varying float vR,vD,vS; varying vec3 vC; uniform vec3 uPaper,uInk; void main(){ if(vS>0.&&dots()<vS*1.1) discard; vec3 c=vR<.915?uInk:vR<1.0?uPaper:vR<1.085?vC:uInk; gl_FragColor=vec4(c,1.); }`});this.gm=new le(n,s),this.gm.frustumCulled=!1,this.scene.add(this.gm);let r=90,a=new rn;a.setAttribute("position",new Xt([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3)),this.eA=new Be(new Float32Array(r*4),4),a.setAttribute("aA",this.eA),a.instanceCount=r,this.en=r;let o=this.mat({side:we,vertexShader:"attribute vec4 aA; uniform float uTime; varying vec2 v; void main(){ vec4 q=viewMatrix*vec4(aA.xyz,1.); float s=cos(uTime*3.+aA.z*.4); q.xy+=position.xy*vec2(aA.w*(.35+.65*abs(s)),aA.w); v=position.xy; gl_Position=projectionMatrix*q; if(aA.w<.01) gl_Position=vec4(9.); }",fragmentShader:"varying vec2 v; uniform vec3 uSun[4],uInk; void main(){ float r=length(v); if(r>1.) discard; gl_FragColor=vec4(r>.84?uInk:r>.58?uSun[1]:r>.36?uSun[2]:uSun[0],1.); }"});this.em=new le(a,o),this.em.frustumCulled=!1,this.scene.add(this.em)}setGate(t,e,n,s,r,a,o=0){this.gA.array.set([e,n,s,r],t*4);let l=(Ye(s-1)-Ye(s+1))/2;this.gB.array.set([a,o,Math.atan(-l),0],t*4),this.gA.needsUpdate=this.gB.needsUpdate=!0}wave(t=this.y,e=.5,n=1){(this.waves||=[]).push({u:0,y:t,c:e,big:n,i:9-(this.wi=((this.wi||0)+1)%3)}),this.waves.length>3&&this.waves.shift(),this.kick=Math.min(1,(this.kick||0)+.35*n)}spin(t=0){let e=this.flock[t];e.spun||(e.spun=1)}setSeed(t,e,n,s,r){this.eA.array.set([e,n,s,r],t*4),this.eA.needsUpdate=!0}noRun(){this.gA.array.fill(0),this.eA.array.fill(0),this.gA.needsUpdate=this.eA.needsUpdate=!0}ribbon(){this.rn=260,this.rp=Array.from({length:260},()=>({x:0,y:0,z:0,w:0}));let e=new Ie;this.rpos=new Float32Array(260*2*3);let n=[],s=[];for(let a=0;a<260;a++)if(n.push(a/260,0,a/260,1),a<259){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}e.setAttribute("position",new nn(this.rpos,3)),e.setAttribute("uv",new Xt(n,2)),e.setIndex(s);let r=this.mat({side:we,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 uRib[5]; uniform float uN; void main(){ float n=clamp(uN,1.,5.); int i=int(clamp(floor(v.y*n),0.,4.)); gl_FragColor=vec4(uRib[i],1.); }"});this.rib=new le(e,r),this.rib.frustumCulled=!1,this.scene.add(this.rib)}bars(){this.bn=96;let e=new rn;e.setAttribute("position",new Xt([0,-1,0,0,1,0,1,1,0,0,-1,0,1,1,0,1,-1,0],3)),this.bA=new Be(new Float32Array(384),4),this.bB=new Be(new Float32Array(384),4),e.setAttribute("aA",this.bA),e.setAttribute("aB",this.bB),e.instanceCount=96;let n=this.mat({side:we,transparent:!0,depthWrite:!0,vertexShader:`attribute vec4 aA,aB; varying vec2 v; varying vec4 vB; varying float vL,vC; 
      void main(){ float H=.30*(1.+.30*aB.y); float pad=H*1.35; vec3 p=vec3(aB.z, aA.z+position.y*pad, aA.x-(position.x*(aA.y+2.*pad)-pad)); vL=aA.y; vC=aA.w; vB=aB; v=vec2(position.x*(aA.y+2.*pad)-pad,position.y*pad)/H; vL=aA.y/H; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); if(aB.w<.01) gl_Position=vec4(9.); }`,fragmentShader:`varying vec2 v; varying vec4 vB; varying float vL,vC; uniform vec3 uPitch[8],uPaper,uInk;
      void main(){ float r=1.; vec2 q=vec2(clamp(v.x,min(r,vL*.5),max(vL-r,vL*.5)),0.); float d=length(v-q)-r; if(d>.18) discard;
        float k=clamp(vC,0.,1.)*7.; vec3 c=mix(uPitch[int(floor(k))],uPitch[min(7,int(floor(k))+1)],fract(k));
        float fill=step(v.x,vB.x*vL+(vB.x>.995?9.:0.)); 
        vec3 o=d>-.16?uInk:(fill>.5?c:(abs(v.y)<.24?c:uPaper)); 
        if(fill>.5&&d<-.16&&v.y>.35&&v.y<.62) o=mix(c,uPaper,.55);
        gl_FragColor=vec4(o,1.); }`});this.barsMesh=new le(e,n),this.barsMesh.frustumCulled=!1,this.scene.add(this.barsMesh)}birds(){this.fn=26;let e=Ld().attributes,n=this.fg=Nr(new rn,{position:e.position,aC:e.aC,aW:e.aW,aK:e.aK}),s=(a,o)=>{let l=new Be(new Float32Array(26*o),o);return n.setAttribute(a,l),l};this.fA=s("aP",4),this.fB=s("aF",4),this.fC=s("aCol",4),this.fD=s("aX",4),this.f1=s("aP1",3),this.f2=s("aP2",3),this.f3=s("aP3",3),n.instanceCount=26;let r=this.mat({side:we,uniforms:{uO:{value:new It}},vertexShader:`attribute float aC,aW,aK; attribute vec4 aP,aF,aCol,aX; attribute vec3 aP1,aP2,aP3; uniform vec2 uO; uniform vec3 uInk,uPaper,uRib[5]; varying vec3 vP,vC; varying float vK,vD;
      void main(){ vec3 p=position; float w=abs(aW), s=sign(aW);
        float a=aF.y*sin(aF.x)+.10; float a2=aF.y*.95*sin(aF.x-1.05)+.02;
        if(w>.001){ float in1=min(w,1.15), out1=max(0.,w-1.15); float x0=.16; float cu=out1*out1*.05*sin(aF.x-1.7)*aF.y;
          float X=x0+(in1-x0)*cos(a)+out1*cos(a+a2), Y=(in1-x0)*sin(a)+out1*sin(a+a2)+cu; p=vec3(s*X,p.y+Y,p.z+out1*.12*abs(a2)); }
        p.y+=-aF.y*.10*sin(aF.x);
        if(aK>1.5&&aK<2.5) p.y+=sin(aF.x*.5-p.z*2.2)*.10*max(0.,p.z-.9); // long tails wave
        float sz=aP.w*(1.+aCol.a*.10); if(aK>10.5){ if(abs(aK-aX.y)>.4) sz=0.; } else if(aK>.5&&abs(aK-aX.z)>.4) sz=0.;
        p*=sz;
        float c=cos(aF.w),d=sin(aF.w); p.xy=mat2(c,d,-d,c)*p.xy; c=cos(aF.z);d=sin(aF.z); p.yz=mat2(c,d,-d,c)*p.yz; c=cos(aX.x);d=sin(aX.x); p.xz=mat2(c,-d,d,c)*p.xz;
        p+=aP.xyz; vP=p; vK=aC; int k=int(aC+.5); vC=k==0?aCol.rgb:k==1?mix(aP1,uPaper,.35):k==2?aP1:k==3?aP2:k==4?aP3:k==5?uRib[1]:k==6?uInk:uPaper; if(k<5) vC=mix(vC,uPaper,aCol.a*.10);
        vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; gl_Position.xy+=uO*gl_Position.w; gl_Position.z+=dot(abs(uO),vec2(1.))>0.?.0032*gl_Position.w:0.; if(aP.w<.01) gl_Position=vec4(9.); }`,fragmentShader:`${Ni}${ni} varying vec3 vP,vC; varying float vK,vD; uniform vec3 uInk,uSunDir;
      void main(){ vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(n,cameraPosition-vP)<0.) n=-n; float l=dot(n,normalize(vec3(uSunDir.x,uSunDir.y+.5,uSunDir.z*.4))); vec3 c=vC;
        if(vK<5.5) c=mix(mix(c,uInk,.34),c,tone(l,.02,.75)); gl_FragColor=vec4(fog(c,vD*.8),1.); }`});this.edge=[[1,.4],[-1,-.4],[-.4,1],[.4,-1]].map(a=>{let o=this.mat({side:we,uniforms:{uO:{value:new It}},vertexShader:r.vertexShader,fragmentShader:`${ni} varying float vD; uniform vec3 uInk; void main(){ gl_FragColor=vec4(fog(uInk,vD*.6),1.); }`});o.o=a;let l=new le(n,o);return l.frustumCulled=!1,l.renderOrder=1,this.scene.add(l),o}),this.fl=new le(n,r),this.fl.frustumCulled=!1,this.scene.add(this.fl),this.flock=Array.from({length:26},(a,o)=>({on:0,x:0,y:0,z:0,ph:o*1.7,sing:0,col:xe("#fff"),size:1,slot:o})),this.flock[0].on=1;for(let a=0;a<26;a++)this.setBird(a,An[a%An.length])}sparks(){this.sn=90,this.si=0;let e=new rn;e.setAttribute("position",new Xt([0,1,0,-.35,0,0,.35,0,0,.35,0,0,-.35,0,0,0,-1,0],3)),this.sA=new Be(new Float32Array(360),4),this.sB=new Be(new Float32Array(360),4),e.setAttribute("aP",this.sA),e.setAttribute("aQ",this.sB),e.instanceCount=90;let n=this.mat({side:we,vertexShader:"attribute vec4 aP,aQ; varying vec3 c; void main(){ c=aQ.rgb; vec4 q=viewMatrix*vec4(aP.xyz,1.); float a=aQ.a; vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy; q.xy+=p*aP.w; gl_Position=projectionMatrix*q; if(aP.w<.005) gl_Position=vec4(9.); }",fragmentShader:"varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }"});this.sp=new le(e,n),this.sp.frustumCulled=!1,this.scene.add(this.sp),this.S=Array.from({length:90},()=>({l:0}))}burst(t=6,e=this.y,n){for(let s=0;s<t;s++){let r=this.S[this.si++%this.sn];Object.assign(r,{l:1,x:this.bx+(Math.random()-.5),y:e+(Math.random()-.5)*.8,z:this.z+(Math.random()-.3)*2,vx:(Math.random()-.5)*5,vy:1+Math.random()*4,vz:2-Math.random()*5,a:Math.random()*6,s:.12+Math.random()*.2,c:xe(n||vi[Math.random()*5|0])})}}setBird(t,e,n=t?.8:.95){let s=this.flock[t],r=a=>{let o=xe(a);return[o.r,o.g,o.b]};s.sp=e,s.col=xe(e.body),s.size=e.size*n,this.f1.array.set(r(e.p1),t*3),this.f2.array.set(r(e.p2),t*3),this.f3.array.set(r(e.p3),t*3),this.f1.needsUpdate=this.f2.needsUpdate=this.f3.needsUpdate=!0}setRibbon(t){t.forEach((e,n)=>this.U.uRib.value[n].set(e))}setWorld(t,e=!1){let n=typeof t=="number"?kn[t]:kn.find(l=>l.id===t);if(n===this.w&&!e)return;let s=!this.w;this.w=n;let r=this.U,a=this.goal=[],o=(l,c)=>a.push([l,xe(c)]);n.sky.forEach((l,c)=>o(r.uSky.value[c],l)),n.sun.forEach((l,c)=>o(r.uSun.value[c],l)),n.strata.forEach((l,c)=>o(r.uStrata.value[c],l)),n.water.forEach((l,c)=>o(r.uWater.value[c],l)),n.tree.forEach((l,c)=>o(r.uTree.value[c],l)),n.cloud.forEach((l,c)=>o(r.uCloud.value[c],l)),n.flower.forEach((l,c)=>o(r.uFlower.value[c],l)),o(r.uShade.value,n.shade),o(r.uFar.value,n.far),o(r.uInk.value,n.ink),o(r.uPaper.value,n.paper),this.num=[[r.uValley,n.valley],[r.uTall,n.tall],[r.uArch,n.arch],[r.uStars,n.stars]],this.mix=s||e?1:0,this.mix&&(a.forEach(([l,c])=>l.copy(c)),this.num.forEach(([l,c])=>l.value=c))}yOf(t){return(t-this.base)*ll}resize(t=innerWidth,e=innerHeight,n){this.W=t,this.H=e,this.r.setPixelRatio(n||Math.min(devicePixelRatio||1,this.maxPixel)),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.U.uAspect.value=t/e;let s=this.r.getPixelRatio();this.U.uDot.value=Math.max(3.4,Math.min(t,e)*s/210);let r=Math.max(3.4,Math.min(t,e)/210);this.edge?.forEach(a=>a.uniforms.uO.value.set(a.o[0]*r/t,a.o[1]*r/e)),this.grain&&(this.grain.uniforms.uK.value=Math.max(1,s*.9))}setBars(t){this.barList=t;let e=this.bA.array,n=this.bB.array;n.fill(0),t.slice(0,this.bn).forEach((s,r)=>{e.set([s.z,s.len,s.y,s.c],r*4),n.set([s.fill||0,0,Ye(s.z-s.len/2)-.75,s.hide?0:1],r*4)}),this.bA.needsUpdate=this.bB.needsUpdate=!0}bar(t,e,n=0){let s=this.bB.array;t>=this.bn||(s[t*4]=e,s[t*4+1]=n,s[t*4+3]=1,this.bB.needsUpdate=!0)}hideBar(t){this.bB.array[t*4+3]=0,this.bB.needsUpdate=!0}step(t,e={}){t=Math.min(t,.05),this.time+=t;let n=this.U;if(this.level+=((e.level??0)-this.level)*Math.min(1,t*12),n.uTime.value=this.time,n.uLevel.value=this.level,this.z-=this.speed*t,this.mix<1){this.mix=Math.min(1,this.mix+t/1.6);let P=1-Math.exp(-t*4.5);this.goal.forEach(([D,X])=>this.mix>=1?D.copy(X):D.lerp(X,P)),this.num.forEach(([D,X])=>D.value=this.mix>=1?X:D.value+(X-D.value)*P)}n.uRays.value+=((e.rays??this.rays??0)-n.uRays.value)*Math.min(1,t*1.8),this.stripes=e.stripes??this.stripes??5,n.uN.value=this.stripes;{let P=this.slot(this.z-175)*4;for(let D=0;D<4;D++)this.bl[P]=-99,P=(P+4)%(256*4);(this.blc=(this.blc||0)+1)%8===0&&(this.blT.needsUpdate=!0)}e.y!==void 0&&(this.ty=e.y);let s=e.stiff??9,r=this.y+(this.ty-this.y)*(1-Math.exp(-s*t));this.vy+=((r-this.y)/Math.max(t,.001)-this.vy)*Math.min(1,t*10),this.y=r;let a=Ye(this.z),o=(Ye(this.z-1)-Ye(this.z+1))/2;this.bx=a,n.uOff.value.set(a,this.z),n.uBird.value.set(a,this.z,this.y,.86);let l=this.fA.array,c=this.fB.array,h=this.fC.array,m=this.fD.array,u=Math.atan(-o),f=Math.sin(this.cur.yaw*(this.cam.aspect<1?.5:1))*.6;this.flock.forEach((P,D)=>{if(D===0)P.x=a,P.y=this.y,P.z=this.z,P.vy=this.vy;else if(P.on>0){let dt=Math.ceil(D/2),yt=D%2?1:-1,Gt=this.show||0,K=3.2+D*1.15+D%3*.7,mt=-5.2-D%4*2.1,bt=dt*1.55+(yt>0?.4:0),Rt=yt*(1.5+dt*1.5),ft=th[D],Bt=this.cam.aspect<1?.62:1,_e=ft?ft[0]*Bt:Rt,Pt=ft?ft[2]:bt,Qt=this.z+(P.dz??K+(Pt-K)*Gt),ae=Ye(Qt)+(P.dx??mt+(_e-mt)*Gt),Wt=(P.hy??this.y*.6+(1-Gt)*(1.6+D%3*1.1))+Gt*(th[D]?th[D][1]:.25*dt)+Math.sin(this.time*.9+D*2.1)*.35;P.fresh&&(P.x=ae+yt*16,P.y=Wt+7,P.z=Qt+10,P.fresh=0);let Ce=1-Math.exp(-2.4*t);P.x+=(ae-P.x)*Ce,P.vy=(Wt-P.y)*Ce/Math.max(t,.001),P.y+=(Wt-P.y)*Ce,P.z+=(Qt-P.z)*(1-Math.exp(-3*t))-this.speed*t*Math.exp(-3*t)}let X=Math.max(-1,Math.min(1,(P.vy||0)/7)),q=5.2+5*Math.max(0,X)+P.sing*2.5;P.ph+=t*q,P.sing+=((P.want||0)-P.sing)*Math.min(1,t*9);let j=Math.min(1,P.on);l.set([P.x,P.y,P.z,P.size*j],D*4),c.set([P.ph,.28+.38*Math.max(0,X)+P.sing*.14,.17+X*.5,-o*.9-f+(P.spun?(P.spun=P.spun-t*1.35)<=0?P.spun=0:6.2832*(1-(1-P.spun)*(1-P.spun)*(1+2*P.spun))*(D%2?-1:1):0)+(D===0&&this.hit>0?Math.sin(this.hit*6.283)*.9:0)],D*4),h.set([P.col.r,P.col.g,P.col.b,P.sing],D*4),m.set([u+(P.turn||0),P.sp.crest,P.sp.tail,0],D*4)});let p=1;for(let P=1;P<this.fn;P++)this.flock[P].on>0&&(p=P+1);this.fg.instanceCount=p,this.fA.needsUpdate=this.fB.needsUpdate=this.fC.needsUpdate=this.fD.needsUpdate=!0;for(let P of this.waves||=[]){P.u+=t*1.9;let D=1-(1-Math.min(1,P.u))**3;this.setGate(P.i,a,P.y,this.z-.4,(.5+3.6*D)*P.big,P.c,Math.min(1,P.u))}for(;this.waves.length&&this.waves[0].u>=1;){let P=this.waves.shift();this.waves.some(D=>D.i===P.i)||this.setGate(P.i,0,0,0,0,0,1)}this.acc=(this.acc||0)+t;let _=e.ribbon??Math.min(1,this.level*1.5);this.rw=(this.rw||0)+(_-(this.rw||0))*Math.min(1,t*14),this.wide=(this.wide??1)+(.3+.14*this.stripes-(this.wide??1))*Math.min(1,t*5);let d={x:a,y:this.y+.02,z:this.z+.85,w:this.rw};this.acc>1/50?(this.acc=0,this.rp.pop(),this.rp.unshift(d)):this.rp[0]=d;for(let P=0;P<this.rn;P++){let D=this.rp[P],X=Math.min(1,P/this.rn/(this.tail??1)),q=.44*this.wide*D.w*Math.min(1,.3+P/10)*Math.pow(1-X,.45),j=Math.sin(D.z*.55+this.time*2.4)*.16*Math.min(1,P/20);this.rpos.set([D.x+j,D.y-q+j*.4,D.z,D.x+j,D.y+q+j*.4,D.z],P*6)}this.rib.geometry.attributes.position.needsUpdate=!0;let g=this.sA.array,x=this.sB.array;this.S.forEach((P,D)=>{P.l>0?(P.l-=t*1.3,P.x+=P.vx*t,P.y+=P.vy*t,P.z+=(P.vz-this.speed*.6)*t,P.vy-=5*t,P.a+=t*5,g.set([P.x,P.y,P.z,Math.max(0,P.s*Math.min(1,P.l*2))],D*4),x.set([P.c.r,P.c.g,P.c.b,P.a],D*4)):g[D*4+3]=0}),this.sA.needsUpdate=this.sB.needsUpdate=!0;let M=this.cur,y=this.shot,E=1-Math.exp(-(y.ease??2.2)*t);for(let P of["yaw","back","up","ahead","fov","lift"])M[P]+=(y[P]-M[P])*E;this.cy=(this.cy??this.y)+((e.eye??this.y*.55+(e.mid??0)*.45)-(this.cy??this.y))*(1-Math.exp(-2.6*t));let S=this.cam.aspect<1,v=M.back*(S?1.18:1),b=M.yaw*(S?.5:1),C=this.z-M.ahead*(S?.95:1),T=Ye(this.z-M.ahead)+(S?.5:0);if(this.U.uNear.value=v+(S?13:12),this.U.uCam.value.copy(this.cam.position),this.U.uSunXZ.value.set(this.sx??-.52,-1),this.cam.position.set(T+Math.sin(b+u*.6)*v,this.cy+M.up,C+Math.cos(b+u*.6)*v),this.hit>0){this.hit=Math.max(0,this.hit-t*2.2);let P=this.hit*this.hit*.5;this.cam.position.x+=Math.sin(this.time*61)*P,this.cam.position.y+=Math.sin(this.time*47)*P}this.kick=Math.max(0,(this.kick||0)-t*2.4),this.cam.fov=M.fov*(S?1.12:1)-2.6*this.kick*this.kick;let I=this.pb=(this.pb??this.pad??0)+((this.pad??0)-(this.pb??this.pad??0))*(1-Math.exp(-3*t)),O=this.sd=(this.sd??this.side??0)+((this.side||0)-(this.sd??this.side??0))*(1-Math.exp(-3*t));this.cam.setViewOffset(this.W,this.H,-O/2,I*this.H*.5,this.W,this.H),this.cam.updateProjectionMatrix(),this.cam.lookAt(T,this.cy+M.lift,C),this.cam.updateMatrixWorld();let L=new G(this.cam.position.x+(this.sx=(this.sx??y.sun??-.52)+((y.sun??-.52)-(this.sx??y.sun??-.52))*E)*800,this.cam.position.y+(this.sy=(this.sy??y.sunUp??96)+((y.sunUp??96)-(this.sy??y.sunUp??96))*E),this.cam.position.z-800).project(this.cam);n.uSunAt.value.set(L.x*.5+.5,L.y*.5+.5);let N=new G;this.cam.getWorldDirection(N),N.y=0,N.normalize();let U=new G(this.cam.position.x+N.x*800,this.cam.position.y-20,this.cam.position.z+N.z*800).project(this.cam);n.uHor.value=U.y*.5+.5}render(){this.r.render(this.scene,this.cam)}async warm(){try{this.noRun(),await this.r.compileAsync(this.scene,this.cam)}catch{}}pace(t){if(t>120)return;this.av=(this.av??16)+(t-(this.av??16))*.06,this.since=(this.since||0)+t;let e=this.r.getPixelRatio(),n=Math.min(devicePixelRatio||1,this.maxPixel),s=Math.min(n,.8);this.av>21&&this.since>700&&e>s?(this.ups=0,this.since=0,this.av=17,this.maxed=e,this.resize(this.W,this.H,Math.max(s,e*.84))):this.av<17.2&&this.since>9e3&&e<n&&(this.tries||0)<2&&(this.tries=(this.tries||0)+1,this.since=0,this.resize(this.W,this.H,Math.min(n,e*1.12)))}at(t,e,n){let s=new G(t,e,n).project(this.cam);return[(s.x*.5+.5)*this.W,(.5-s.y*.5)*this.H]}};Ui();var Dd=async i=>URL.createObjectURL(new Blob([await(await fetch(i)).text()],{type:"text/javascript"})),gx=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,hl=class{constructor(t){this.base=t,this.frames=[],this.now={f0:0,m:0,clear:0,rms:0},this.rec=null,this.live=!1,this.sung=0,this.w=null,this.jobs={},this.k=0,this.playing=[]}async wake(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t({latencyHint:"interactive"});let e=this.ctx;this.out=e.createGain(),this.out.gain.value=1,this.dry=e.createGain(),this.wet=e.createGain(),this.wet.gain.value=.5,this.rev=e.createConvolver(),this.rev.buffer=this.hall(2.9),this.lim=e.createDynamicsCompressor(),Object.entries({threshold:-9,knee:8,ratio:5,attack:.004,release:.2}).forEach(([s,r])=>this.lim[s].value=r),this.dry.connect(this.out),this.dry.connect(this.wet),this.wet.connect(this.rev),this.rev.connect(this.out),this.out.connect(this.lim),this.lim.connect(e.destination);let n=this.base+"choir.worker.js";try{this.w=new Worker(n)}catch(s){throw s}this.w.onmessage=s=>{let r=this.jobs[s.data.id];delete this.jobs[s.data.id],r&&(s.data.err?r[1](new Error(s.data.err)):r[0](s.data))}}return await this.run(),this.ctx}async run(t=700){let e=this.ctx;if(!e)return!1;let n=performance.now();for(;e.state!=="running"&&performance.now()-n<t;){try{e.resume().catch(()=>{})}catch{}await new Promise(s=>setTimeout(s,60))}return e.state==="running"}hall(t){let e=this.ctx,n=Math.floor(t*e.sampleRate),s=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0;for(let l=0;l<n;l++){let c=l/e.sampleRate,h=.12+.6*Math.min(1,c/1.6),m=(Math.random()*2-1)*Math.exp(-c*2.5)*Math.min(1,c/.018);o+=(m-o)*(1-h),a[l]=o*.55}}return s}async listen(t){await this.wake();let e=this.ctx;if(!this.hasEar){let r=this.base+"ear.worklet.js";try{await e.audioWorklet.addModule(r)}catch(a){throw a}this.hasEar=!0}if(navigator.audioSession)try{navigator.audioSession.type="play-and-record"}catch{}t?(this.src=e.createGain(),this.fakeIn=this.src):(this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,channelCount:1}}),this.src=e.createMediaStreamSource(this.stream));let n=this.ear=new AudioWorkletNode(e,"ear",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]}),s=e.createGain();s.gain.value=0,this.src.connect(n),n.connect(s),s.connect(e.destination),n.port.onmessage=r=>{if(r.data.c){this.rec&&(this.rec.push(r.data.c),this.rn+=r.data.c.length);return}let a=r.data.f,o=a.f0>0&&a.clear>.72,l=o?ps(a.f0):0,c=this.frames;c.push({m:l,rms:a.rms,clear:a.clear,at:performance.now()}),c.length>40&&c.shift();let h=c.slice(-3),m=h.length===3&&h.filter(u=>u.m>0).length>=2;if(m){let u=h.filter(f=>f.m>0).map(f=>f.m).sort((f,p)=>f-p);this.now={m:u[u.length>>1],rms:a.rms,clear:a.clear,on:!0,at:performance.now()},this.live&&(this.sung+=512/e.sampleRate)}else this.now={...this.now,on:!1,rms:a.rms};this.onframe&&this.onframe({m:m&&o?l:0,rms:a.rms,clear:a.clear})},this.live=!0}deaf(){this.stream&&this.stream.getTracks().forEach(t=>t.stop()),this.ear&&(this.ear.port.postMessage("stop"),this.ear.disconnect()),this.ear=this.stream=null,this.live=!1,this.now={m:0,rms:0,on:!1}}async pause(){if(gx&&this.stream){if(this.deaf(),navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}await new Promise(t=>setTimeout(t,120))}return this.run()}record(){this.rec=[],this.rn=0}get mark(){return this.rn||0}take(){let t=this.rec||[];this.rec=null;let e=t.reduce((r,a)=>r+a.length,0),n=new Float32Array(e),s=0;for(let r of t)n.set(r,s),s+=r.length;return n}job(t,e=[]){let n=++this.k;return new Promise((s,r)=>{this.jobs[n]=[s,r],this.w.postMessage({id:n,...t},e)})}learn(t,e,n=this.ctx.sampleRate){return this.job({op:"voice",key:t,pcm:e,sr:n})}join(t,e,n){return this.job({op:"join",key:t,a:e,b:n})}choir(){return this.bank||=(async()=>{let t=await(await fetch(this.base+"voice/bank-1.mp3")).arrayBuffer(),e=await new Promise((s,r)=>this.ctx.decodeAudioData(t,s,r)),n=e.getChannelData(0).slice();await this.job({op:"bank",key:"choir",pcm:n,sr:e.sampleRate},[n.buffer])})().catch(t=>{throw this.bank=null,t})}async lead(t,e,n,s){let r=await this.job({op:"sing",key:t,notes:e.notes,src:n,voice:{},total:s});return{...e,own:1,pcm:r.pcm}}async sing(t,e,n){t==="choir"&&await this.choir();let s=await this.job({op:"sing",key:t,notes:e.notes,voice:e.voice,total:n});return{...e,pcm:s.pcm}}buffer(t,e=this.ctx.sampleRate){let n=this.ctx.createBuffer(1,Math.max(1,t.length),e);return n.copyToChannel(t,0),n}play(t,e=this.ctx.currentTime+.05,{gain:n=1,wet:s=1,offset:r=0,dur:a,loop:o=!1,sr:l}={}){let c=this.ctx,h=c.createBufferSource();h.buffer=t.buf||(t.buf=this.buffer(t.pcm,l)),h.loop=o;let m=c.createGain();m.gain.value=(t.gain??1)*n;let u=c.createStereoPanner?c.createStereoPanner():c.createGain();if(u.pan&&(u.pan.value=t.pan||0),h.connect(m),m.connect(u),s===1)u.connect(this.dry);else{u.connect(this.out);let p=c.createGain();p.gain.value=s,u.connect(p),p.connect(this.wet)}a?h.start(e,r,a):h.start(e,r);let f={s:h,g:m,at:e};return this.playing.push(f),h.onended=()=>{this.playing=this.playing.filter(p=>p!==f)},f}stop(t=.4){let e=this.ctx?.currentTime||0;this.playing.forEach(n=>{try{n.g.gain.cancelScheduledValues(e),n.g.gain.setValueAtTime(n.g.gain.value,e),n.g.gain.linearRampToValueAtTime(0,e+t),n.s.stop(e+t+.05)}catch{}}),this.playing=[]}tap(t=84,e=.12,n){let s=this.ctx;if(!s)return;let r=n||s.currentTime,a=s.createOscillator(),o=s.createGain();a.type="sine",a.frequency.setValueAtTime(cl(t),r),o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(e,r+.004),o.gain.exponentialRampToValueAtTime(8e-4,r+.5),a.connect(o),o.connect(this.dry),a.start(r),a.stop(r+.55);let l=s.createOscillator(),c=s.createGain();l.frequency.value=cl(t)*2.76,c.gain.setValueAtTime(e*.35,r),c.gain.exponentialRampToValueAtTime(5e-4,r+.12),l.connect(c),c.connect(this.dry),l.start(r),l.stop(r+.15)}};Or();Ui();ul();Or();var ih="choirbird-1",si=null,z={range:null,days:{},songs:{},records:[],sung:0,best:null,made:0,name:""};try{Object.assign(z,JSON.parse(localStorage.getItem(ih)||"{}"))}catch{}var ye=()=>{try{localStorage.setItem(ih,JSON.stringify(z))}catch{}},Ee=(i=new Date)=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;function tn(i){let t=Ee();return i?z.days[t]||{}:z.days[t]||={s:0,n:0,acc:[]}}function dl(){let i=0,t=0,e=new Date;z.days[Ee(e)]||e.setDate(e.getDate()-1);for(let n=0;n<400;n++){if(z.days[Ee(e)]?.n)i++;else if(t++,t>2)break;n%7===6&&(t=0),e.setDate(e.getDate()-1)}return i}var kr=()=>new Promise((i,t)=>{if(si)return i(null);try{let e=indexedDB.open("choirbird",1);e.onupgradeneeded=()=>e.result.createObjectStore("voice"),e.onsuccess=()=>i(e.result),e.onerror=()=>{si={},i(null)}}catch{si={},i(null)}});async function sh(i,t,e){let n={sr:e,d:Int16Array.from(t,r=>Math.max(-1,Math.min(1,r))*32767)},s=await kr();if(!s){si[i]=n;return}await new Promise(r=>{let a=s.transaction("voice","readwrite");a.objectStore("voice").put(n,i),a.oncomplete=a.onerror=a.onabort=r}),s.close()}async function zr(i){let t=await kr(),e;return t?(e=await new Promise(n=>{let s=t.transaction("voice").objectStore("voice").get(i);s.onsuccess=()=>n(s.result),s.onerror=()=>n(null)}),t.close()):e=si[i],e?{sr:e.sr,pcm:Float32Array.from(e.d,n=>n/32767)}:null}async function Nd(i,t){let e=await kr();if(!e){si[i]=t;return}await new Promise(n=>{let s=e.transaction("voice","readwrite");s.objectStore("voice").put(t,i),s.oncomplete=s.onerror=s.onabort=n}),e.close()}async function Ud(i){let t=await kr();if(!t)return si[i];let e=await new Promise(n=>{let s=t.transaction("voice").objectStore("voice").get(i);s.onsuccess=()=>n(s.result),s.onerror=()=>n(null)});return t.close(),e}async function Od(i){let t=await kr();if(!t){i.forEach(e=>delete si[e]);return}await new Promise(e=>{let n=t.transaction("voice","readwrite");i.forEach(s=>n.objectStore("voice").delete(s)),n.oncomplete=n.onerror=n.onabort=e}),t.close()}async function Bd(){try{localStorage.removeItem(ih),indexedDB.deleteDatabase("choirbird")}catch{}si=si?{}:null}var ms=i=>{let t=i.filter(e=>e!==void 0&&!Number.isNaN(e)).sort((e,n)=>e-n);return t.length?t[t.length>>1]:void 0};function zd(i,t){if(i.length<t*.6)return null;let e=Math.round(t*.14),n=i.map((p,_)=>{let d=0,g=0;for(let x=Math.max(0,_-e);x<=Math.min(i.length-1,_+e);x++)d+=i[x],g++;return p-d/g}),s=n.reduce((p,_)=>p+_*_,0)/n.length;if(s<.0025)return null;let r=0,a=0,o=p=>{let _=0;for(let d=p;d<n.length;d++)_+=n[d]*n[d-p];return _/(n.length-p)/s};for(let p=Math.floor(t/8.5);p<=Math.ceil(t/3.5);p++){let _=o(p);_>r&&(r=_,a=p)}if(r<.45)return null;let l=o(a-1),c=o(a+1),h=(l-c)/(2*(l-2*r+c))||0,m=t/(a+Math.max(-.5,Math.min(.5,h))),u=Math.PI*m*(2*e+1)/t,f=1-Math.sin(u)/u;return{rate:+m.toFixed(2),wide:Math.round(Math.SQRT2*Math.sqrt(s)*100/f)}}var kd=5;function Gd(i,t,e){let n=e.sung||[];if(!n.length)return null;z.notes||={},z.jumps||={},z.hist||={},z.hist0||={},z.flights||=[];let s=[],r=Object.values(z.hist0).reduce((u,f)=>u+f,0);for(let u of n){let f=Math.max(-100,Math.min(100,u.off*100)),p=z.notes[u.m]||=[0,0,0];if(p[0]+=u.sec,p[1]+=Math.min(1,u.abs)*100*u.sec,p[2]+=f*u.sec,u.jump){let _=z.jumps[Math.max(-12,Math.min(12,u.jump))]||=[0,0,0,0];_[0]++,_[1]+=f,_[2]+=Math.abs(f),_[3]+=u.got??.6}for(let _ of u.dev){if(Math.abs(_)>100)continue;s.push(_);let d=Math.round(_/kd)*kd;z.hist[d]=+((z.hist[d]||0)+.05).toFixed(2),r<90&&(z.hist0[d]=+((z.hist0[d]||0)+.05).toFixed(2),r+=.05)}}let a=n.filter(u=>u.abs<.6&&u.sec>.25),o=Math.min(...a.map(u=>u.m)),l=Math.max(...a.map(u=>u.m)),c=(e.loud||[]).filter(u=>u>.002).sort((u,f)=>u-f),h={id:i,song:t.id,at:Ee(),t:Date.now(),acc:+e.acc.toFixed(3),miss:Math.round(ms(s.map(Math.abs))??0),bias:Math.round(ms(s)??0),land:e.skill?.agi,ste:e.skill?.ste,bre:e.skill?.bre&&+e.skill.bre.toFixed(1),vr:ms((e.vibs||[]).map(u=>u.rate)),ve:ms((e.vibs||[]).map(u=>u.wide)),dyn:c.length>60?Math.round(20*Math.log10(c[Math.floor(c.length*.95)]/c[Math.floor(c.length*.08)])):void 0,sec:Math.round(n.reduce((u,f)=>u+f.sec,0))};if(a.length){h.lo=o,h.hi=l;let u=tn();u.lo=Math.min(u.lo??99,o),u.hi=Math.max(u.hi??0,l),z.range&&(z.range.lo=Math.min(z.range.lo,o),z.range.hi=Math.max(z.range.hi,l))}z.flights.unshift(h);let m=z.flights.splice(60);return ye(),{f:h,gone:m}}function Hd(i,t){return[["date","song","in_tune","typical_miss_cents","bias_cents","landing_s","drift_cents","longest_breath_s","vibrato_hz","vibrato_cents","dynamics_db","lowest_midi","highest_midi","seconds_sung"].join(","),...i.map(n=>[n.at,`"${t(n.song)}"`,n.acc,n.miss,n.bias,n.land??"",n.ste!==void 0?Math.round(n.ste*100):"",n.bre??"",n.vr??"",n.ve??"",n.dyn??"",n.lo??"",n.hi??"",n.sec].join(","))].join(`
`)}function Vd(i,t,e,n,s=90,r=6e3){let o=new Float32Array(2048),l=new Float32Array(2048),c=Float32Array.from({length:2048},(_,d)=>.5-.5*Math.cos(2*Math.PI*d/2048)),h=new Float32Array(e*n),m=-200,u=0,f=0,p=Math.max(1,(i.length-2048)/e);for(let _=0;_<e;_++){let d=Math.floor(_*p);for(let x=0;x<2048;x++)o[x]=(i[d+x]||0)*c[x],l[x]=0;yx(o,l);let g=new Float32Array(2048/2);for(let x=1;x<2048/2;x++){g[x]=o[x]*o[x]+l[x]*l[x];let M=x*t/2048;M<2e3?u+=g[x]:M>2400&&M<3600&&(f+=g[x])}for(let x=0;x<n;x++){let M=s*Math.pow(r/s,x/n),y=s*Math.pow(r/s,(x+1)/n),E=M*2048/t,S=y*2048/t,v=0;if(S-E<1.5){let C=(E+S)/2,T=Math.floor(C),I=C-T;v=g[T]*(1-I)+g[T+1]*I}else for(let C=Math.floor(E);C<=S;C++)v=Math.max(v,g[C]);let b=10*Math.log10(v+1e-9);h[_*n+x]=b,b>m&&(m=b)}}return{out:h,top:m,ring:10*Math.log10((f+1e-9)/(u+1e-9)),lo:s,hi:r}}function yx(i,t){let e=i.length;for(let n=1,s=0;n<e;n++){let r=e>>1;for(;s&r;r>>=1)s^=r;s^=r,n<s&&([i[n],i[s]]=[i[s],i[n]],[t[n],t[s]]=[t[s],t[n]])}for(let n=2;n<=e;n<<=1){let s=-2*Math.PI/n,r=Math.cos(s),a=Math.sin(s);for(let o=0;o<e;o+=n){let l=1,c=0;for(let h=0;h<n/2;h++){let m=o+h,u=m+n/2,f=i[u]*l-t[u]*c,p=i[u]*c+t[u]*l;i[u]=i[m]-f,t[u]=t[m]-p,i[m]+=f,t[m]+=p;let _=l*r-c*a;c=l*a+c*r,l=_}}}}var an=i=>new Promise(t=>setTimeout(t,i)),rh=(i,t)=>(t-i.low+2)/Math.max(8,i.high-i.low+4),Bi=i=>vn[Math.max(0,Math.min(7,Math.round(i*7)))];function fl(i,t){let e=t?.lo??52,n=t?.hi??71,s=e+(n-e)*.46,r=(i.low+i.high)/2,a=Math.round(s-r);return i.low+a<e+1&&i.high+a<n-2&&(a+=Math.min(e+1-(i.low+a),n-2-(i.high+a))),Math.round(a)}var Oi=(i,t)=>{let e=i-t;for(;e>6.5;)e-=12;for(;e<-6.5;)e+=12;return e},Wd=i=>i.length>1?i.slice().sort((t,e)=>t-e)[i.length>>1]:void 0,Gr=class{constructor(t,e,{straight:n=!1}={}){this.app=t,this.p=ii(e),this.song=e,this.straight=n,this.shift=fl(this.p,t.S.range),this.spb=60/(e.bpm*(e.ease??.84)),this.Zb=6.4*this.spb,this.state="ready",this.err=[],this.wob=[],this.agi=[],this.sheet={trace:[],notes:[],src:{}},this.takes=[],this.cut=0,this.vibs=[],this.loud=[],this.done2=[],this.breath=0,this.held=0,this.off=9,this.clock=0,this.streak=0,this.stripes=1,this.pts=0,this.tally=[0,0,0],this.full=0,this.rate=0,this.ni=0,this.stuck=0,this.lead=null,this.ahead=0,this.leftAt=0,this.lastHit=-9,this.firm=e.kind==="Breath",this.lines=[];let s=[],r=3.2/this.spb,a={};this.p.phrases.forEach((o,l)=>{let c=o[0].b,h=o[o.length-1],m=h.b+h.l-c,u=o.map(p=>p.m+":"+p.l).join(" "),f=p=>{let _={kind:p,i:l,at:r,len:m,notes:o.map(d=>({m:d.m+this.shift,raw:d.m,k:this.p.mel.indexOf(d),b:r+d.b-c,l:d.l}))};_.notes.forEach(d=>{d.bar=s.length,s.push({b:d.b,l:d.l,m:d.m,c:rh(this.p,d.raw),hide:!1})}),this.lines.push(_),r+=m};!n&&!a[u]&&(f("hear"),r+=.75/this.spb),a[u]=1,f("sing"),r+=1.05/this.spb}),this.bars=s,this.end=r,this.total=this.lines.filter(o=>o.kind==="sing").reduce((o,l)=>o+l.notes.length,0),this.done=0}async start(){let{world:t,sound:e}=this.app;t.base=(this.p.low+this.p.high)/2+this.shift,t.show=0,this.z0=t.z,this.off=0,this.page(0),this.guides={};let n=this.app.voiceKey;for(let s of this.lines)if(s.kind==="hear"){let r=s.notes[0].b;this.guides[s.i]=e.sing(n,{part:"guide",gain:.95,pan:0,notes:s.notes.map(a=>({t:.1+(a.b-r)*this.spb,d:a.l*this.spb*.96,m:a.m,v:1})),voice:{seed:3,vowel:"aah",groups:2}},.1+s.len*this.spb+.5)}return this.prepare(),e.record(),this.state="fly",new Promise(s=>this.finish=s)}page(t){let e=this.app.world;this.p0=t,e.setBars(this.bars.slice(t,t+90).map(n=>({z:this.z0-n.b*this.Zb,len:Math.max(.5,n.l*this.Zb-.62),y:e.yOf(n.m),c:n.c,fill:n.fill||0})))}setBar(t,e,n){this.bars[t].fill=e,this.app.world.bar(t-this.p0,e,n)}prepare(){let t=this.sc=Ur(this.p,{shift:this.shift,size:this.app.size,bpm:this.song.bpm});this.parts=[],this.ready=(async()=>{await Promise.all(Object.values(this.guides));for(let e of t.parts.filter(n=>n.part!=="melody"))this.parts.push(await this.app.sound.sing("choir",e,t.total))})()}tick(t){if(this.state!=="fly")return null;let{world:e,sound:n,ui:s}=this.app,r=(this.z0-e.z)/this.Zb;this.b=r;let a=null;for(let p of this.lines)if(r>=p.at-.5/this.spb&&r<p.at+p.len+.02){a=p;break}let o=this.lines.find(p=>p.at+p.len>r),l=e.flock[1],c=1,h,m=0,u,f=this.app.voice();if(o&&o!==this.cur){if(this.cur=o,this.bars.length>90){let p=o.notes[0].bar;p-this.p0>60&&this.page(Math.max(0,p-6))}s.turn(o.kind,this)}if(o){let p=o.notes.reduce((_,d)=>_+d.m,0)/o.notes.length;u=e.yOf(p)}{let p=a&&a.kind==="sing"&&r>=a.at,_=n.mark,d=n.ctx.sampleRate;if(p&&!this.seg&&(this.seg={from:Math.max(this.takes.at(-1)?.to||0,_-.12*d),base:this.cut}),!p&&this.seg&&(this.seg.to=_,this.takes.push(this.seg),this.cut+=(this.seg.to-this.seg.from)/d,this.seg=null),this.seg){this.pos=this.seg.base+(_-this.seg.from)/d;let g=Math.max(0,this.pos-.035);g-(this.lastP??-1)>.018&&(this.sheet.trace.push(f.on?[+g.toFixed(3),+f.m.toFixed(2)]:[+g.toFixed(3),0]),this.lastP=g,f.on&&f.rms&&this.loud.push(f.rms))}}if(this.clock+=t,a?.kind!=="hear"&&f.on?(this.off=0,this.held+=t,this.breath=Math.max(this.breath,this.held)):(this.off+=t)>.16&&(this.held=0),a&&a.kind==="hear"){r>=a.at-.1/this.spb&&!a.on&&(a.on=1,this.guides[a.i].then(_=>{n.play(_,void 0,{gain:1})}));let p=a.notes.filter(_=>r>=_.b-.03)[0]&&a.notes.filter(_=>r>=_.b-.03).pop();p=p||a.notes[0],a.notes.forEach(_=>{let d=Math.max(0,Math.min(1,(r-_.b)/_.l));d>0&&this.setBar(_.bar,d,d<1?1:0)}),l.hy=e.yOf(p.m),l.want=r>a.at&&r<a.at+a.len?1:0,l.dz=-1.5,l.dx=-1.1,h=e.yOf(p.m)-2.2}else{l.want=0,l.hy=l.dz=l.dx=void 0;let p=a||o;if(p&&p.kind==="sing"){p.on||(p.on=1,this.ni=0,this.noteAt=void 0);let _=r<p.at,d=p.notes[Math.min(this.ni,p.notes.length-1)];for(;!_&&this.ni<p.notes.length&&r>=d.b+d.l-.02;)this.pass(d),this.ni++,d=p.notes[Math.min(this.ni,p.notes.length-1)];let g=!_&&f.on&&this.early(p,d,f.m,r,t);if(g===1&&(d=p.notes[this.ni]),h=e.yOf(d.m)-.5,f.on){let x=Oi(f.m,d.m),M=(d.l*this.spb<.5?1.3:.95)+(d.on?.3:0)+Math.min(1.2,this.stuck*.4),y=Math.abs(x)<M||g===2;m=.35+Math.min(.65,f.rms*7);let E=y?.55:0;if(h=e.yOf(d.m+x*(1-E)),_)y&&p.at-r<.6/this.spb&&(c=1.7);else if(g!==2){let S=!d.on&&(d.in=(d.in||0)+t)<.12&&Math.abs(x)>.5;y&&(d.on=1),Math.abs(x)<.6&&(this.leftAt=this.clock),S||this.err.push(Math.abs(x)),(d.e||=[]).push(Math.abs(x)),(d.s||=[]).push(x),d.sung=(d.sung||0)+(y?t:0),this.raw=f.m-x,d.t0??=this.clock,d.near=Math.abs(x)<.6?(d.near||0)+t:0,d.near>.05&&d.got===void 0&&(d.got=Math.max(0,this.clock-d.t0-d.near)),y&&(this.lastHit=this.clock),c=y||this.clock-this.lastHit<.25?1:Math.abs(x)<2?.5:.2,this.stuck=y?0:this.stuck+t,p===this.cur&&s.hint(y||this.stuck<.3?0:x>0?-1:1,Math.abs(x)),y&&(this.quiet=0,e.bloom(4+this.stripes*3,3),Math.random()<t*14&&e.burst(1,void 0,Bi(this.bars[d.bar].c)))}}else if(!_){let x=(d.b+d.l-r)*this.spb,M=d.on&&(x<.6||!this.firm&&r-d.b>d.l*.5),y=M||this.clock-this.lastHit<.3;c=y?M?1.3:1:0,this.quiet=(this.quiet||0)+t,y||(this.stuck+=t*.6),!y&&this.quiet>.35&&p===this.cur&&s.hint(2)}if(this.stuck>3.5&&(c=.9,d.help=1,this.stuck>5&&(this.stuck=1.5)),this.lead){let x=(this.lead.b-r)*this.spb+this.clock-this.lead.at;x<.03||this.clock-this.lastHit>.3?this.lead=null:c=Math.max(c,Math.min(6,1+x*7))}if(_&&p.at-r<.25/this.spb&&!f.on?(c=0,this.quiet=(this.quiet||0)+t,this.quiet>.6&&s.hint(2),this.quiet>5&&(this.quiet=0,this.again(p))):_&&f.on&&(this.quiet=0),!_){let x=Math.max(0,Math.min(1,(r-d.b)/d.l));this.setBar(d.bar,x,1)}}else h=this.lastY??0}return this.lastY=h,this.rate+=(c-this.rate)*Math.min(1,t*(c<this.rate?9:7)),e.speed=this.rate*this.Zb/this.spb,r>this.end-.9/this.spb&&this.land(),{y:h,level:m,eye:u,stiff:f.on&&this.cur?.kind==="sing"?13:5,ribbon:m>0?1:0,stripes:this.stripes,rays:this.stripes>4?1:0}}early(t,e,n,s,r){let a=this.ni,o=e.b+e.l;for(;a+1<t.notes.length&&t.notes[a+1].m===e.m;)a++,o=t.notes[a].b+t.notes[a].l;let l=t.notes[a+1];if(!l)return this.ahead=0,0;let c=Math.abs(Oi(n,e.m)),h=Math.abs(Oi(n,l.m)),m=(o-s)*this.spb,u=(o-e.b)*this.spb;if(!(h<.9&&h<c-.15&&(e.on||u<.5)&&(m<.8||!this.firm&&Math.max(s-e.b,(e.sung||0)/this.spb)>(o-e.b)*.5)))return this.ahead=0,0;if(this.close=h<.6?(this.ahead?this.close:0)+r:0,(this.ahead+=r)<.05)return 2;for(;this.ni<=a;this.ni++){let f=t.notes[this.ni];f.e||(f.e=e.e,f.quick=1),this.pass(f)}return l.t0=this.leftAt||this.clock,l.near=this.close,l.on=1,this.lead={b:l.b,at:this.clock-this.ahead},this.ahead=0,this.stuck=0,this.lastHit=this.clock,1}pass(t){if(t.ok)return;t.ok=1;let{world:e,ui:n}=this.app,s=(t.e||[]).slice().sort((h,m)=>h-m),r=s.length?s[s.length>>1]:9,a=t.help?0:r<.3?2:r<.7?1:0;this.tally[a]++,t.k2=a;{let h=this.cur?this.cur.notes.indexOf(t):-1,m=h>0&&this.cur.notes[h-1];if(m&&t.got!==void 0&&m.ok&&Math.abs(m.m-t.m)>=1&&Math.abs(m.b+m.l-t.b)<.05&&this.agi.push(t.got),t.l*this.spb>1&&t.s?.length>40){let u=t.s.slice(18),f=u.reduce((p,_)=>p+_,0)/u.length;this.wob.push(Math.sqrt(u.reduce((p,_)=>p+(_-f)**2,0)/u.length))}}let o=this.stripes;this.streak=a?this.streak+(a===2?1.5:1):Math.max(0,this.streak-3),this.stripes=Math.min(5,1+Math.floor(this.streak/3));let l=[1,2,3][a]*this.stripes;this.pts+=l;{let h=(t.s||[]).slice(7),m=this.pos||0,u=(t.s||[]).length/60;if(h.length>6&&!t.help&&!t.quick){let f=h.slice().sort((g,x)=>g-x)[h.length>>1],p=h.reduce((g,x)=>g+Math.abs(x),0)/h.length,_=this.cur?this.cur.notes.indexOf(t):-1,d=_>0&&this.cur.notes[_-1];if(this.done2.push({m:Math.round(this.raw??t.m),sec:u,off:f,abs:p,jump:d&&d.ok?t.m-d.m:null,got:t.got,dev:h.filter((g,x)=>x%3===0).map(g=>Math.round(g*100))}),u>.9){let g=zd(t.s.slice(14),60);g&&this.vibs.push(g)}}!t.quick&&!t.help&&u>.12&&(this.sheet.src[t.k]=[+(this.noteAt??Math.max(0,m-u)).toFixed(3),+m.toFixed(3),this.raw??t.m]),t.quick||this.sheet.notes.push([+(this.noteAt??Math.max(0,m-u)).toFixed(3),+m.toFixed(3),Math.round(this.raw??t.m)]),this.noteAt=m}this.setBar(t.bar,1,0),this.done++;let c=Bi(this.bars[t.bar].c);if(e.burst(a===2?12:5,e.yOf(t.m),c),n.progress(this.done/this.total),n.score(this.pts,l),this.stripes>o&&this.stripes===5){this.full++,n.pop("Full ribbon!",1);for(let h=0;h<5;h++)e.burst(8,void 0);e.bloom(70,20)}else this.stripes>o?n.pop(`${this.stripes} stripes`):a===2&&n.pop(this.streak>=12?`Perfect \xD7${Math.floor(this.streak/1.5)}`:"Perfect");if(a&&e.wave(e.yOf(t.m),this.bars[t.bar].c,a===2?1:.6),a===2)try{navigator.vibrate?.(8)}catch{}if(this.stripes===5&&o<5){e.spin(0);for(let h=1;h<5;h++)setTimeout(()=>e.spin(h),h*130)}n.fever?.(this.stripes===5);{let h=this.cur;if(h&&h.kind==="sing"&&t===h.notes[h.notes.length-1]){let m=h.notes.map(p=>p.k2??0),u=m.every(p=>p>0),f=m.every(p=>p===2);u&&h.notes.length>2&&(this.pts+=f?20:8,n.score(this.pts),setTimeout(()=>{if(this.state==="fly"){n.pop(f?"Flawless line!":"Clean line",f),e.spin(0),e.bloom(f?60:26,10);for(let p=0;p<(f?4:2);p++)e.burst(9)}},180))}}this.app.finger&&this.app.sound.tap(t.m+12,a===2?.09:.05)}again(t){let e=this.guides[t.i];e&&e.then(n=>this.app.sound.play(n,void 0,{gain:.8}))}land(){this.state="done",this.seg&&(this.seg.to=this.app.sound.mark,this.takes.push(this.seg),this.seg=null);let t=this.app.sound.take(),e=this.takes.reduce((a,o)=>a+Math.floor(o.to)-Math.floor(o.from),0),n=t;if(e>1e3&&!this.app.finger){n=new Float32Array(e);let a=0;for(let o of this.takes){let l=t.subarray(Math.floor(o.from),Math.floor(o.to));n.set(l,a),a+=Math.floor(o.to)-Math.floor(o.from)}}let s=this.err,r=s.filter(a=>a<.5).length;this.finish({pcm:n,acc:s.length?r/s.length:0,secs:s.length*1/60,pts:this.pts,tally:this.tally,full:this.full,straight:this.straight,sheet:this.sheet,sung:this.done2,vibs:this.vibs,loud:this.loud,skill:{agi:Wd(this.agi),ste:Wd(this.wob),bre:this.breath>1?this.breath:void 0}})}stop(){this.state="off",this.app.sound.take(),this.app.sound.stop(.2),this.finish&&this.finish(null)}},Hr=class{constructor(t,{parts:e,sc:n,p:s,shift:r,quick:a}){Object.assign(this,{app:t,parts:e,sc:n,p:s,shift:r,quick:a})}begin(t){let{world:e,sound:n}=this.app;this.t0=t??n.ctx.currentTime+.35,e.show=1,e.setBars([]);let s=this.parts.some(r=>r.own);return this.hs=this.parts.map(r=>n.play(r,this.t0,{gain:r.own?.62:s?.36:.44,wet:r.own?.55:1})),this.on=!0,this.cam=0,new Promise(r=>this.finish=r)}tick(t){if(!this.on)return null;let{world:e,sound:n}=this.app,s=n.ctx.currentTime-this.t0;this.still=s===this.t?(this.still||0)+t:0,this.still>.5&&!this.nap?(this.nap=1,n.run(400),this.app.ui.asleep(1)):this.nap&&!this.still&&(this.nap=0,this.app.ui.asleep(0)),this.t=s;let r=0,a=this.y??0;this.parts.forEach((h,m)=>{let u=e.flock[m],f=h.notes.find(p=>s>=p.t-.02&&s<p.t+p.d);u.want=f?1:0,f&&(r+=h.part==="melody"?.3:.07),m===0&&f?a=e.yOf(f.m)*.55:f&&m&&(u.hy=this.y*.8+e.yOf(f.m)*.1)}),this.y=a;let o=s/this.sc.total,l=[[0,{yaw:.52,back:17.5,up:3.4,lift:2.4,ahead:-3,sunUp:140,sun:-.36}],[.28,{yaw:-.42,back:16.5,up:3.2,lift:2.4,ahead:-2,sunUp:140,sun:.3}],[.55,{yaw:.1,back:19,up:6.4,lift:2,ahead:0,sunUp:150,sun:-.1}],[.8,{yaw:.66,back:14,up:2.6,lift:2.4,ahead:-3,sunUp:130,sun:-.46}]],c=l.filter(h=>o>=h[0]).length-1;return c>=0&&c!==this.cam&&(this.cam=c),c>=0&&Object.assign(e.shot,l[c][1],{ease:.55}),e.speed+=(9-e.speed)*Math.min(1,t),s>this.sc.total+.5&&this.end(),{y:a,level:Math.min(1,r),eye:a*.6+.8,stiff:3,ribbon:r>.05?1:0}}end(){if(!this.on)return;this.on=!1;let t=this.app.world;t.flock.forEach(e=>{e.want=0,e.hy=void 0}),Object.assign(t.shot,{yaw:.66,back:14.5,up:3.7,ahead:5.4,lift:2.3,sunUp:96,sun:-.52,ease:1.2}),this.finish()}skip(){this.app.sound.stop(.6),this.end()}};var ki=[{w:0,need:0,songs:["twinkle","ode","jacques","clair","row"]},{w:1,need:3,songs:["birthday","saints","wenceslas","jingle"]},{w:2,need:9,songs:["auld","silent","lullaby","grace"]},{w:3,need:16,songs:["deck","scarborough","greensleeves","sakura"]}],pl=Object.fromEntries(ki.flatMap(i=>i.songs.map(t=>[t,i])));var _x={sky:["#6e4308","#94600d","#b98016","#d9a227","#eec352","#f8dd8c"],sun:["#fffbe0","#ffe99a","#e8b32a","#a86c10"],strata:["#5a3506","#8a5a0c","#bd8518","#e3b23a"],shade:"#3a2004",water:["#4a2b06","#f6d774"],ink:"#331a03",paper:"#fff8dc"},Xd=i=>{let t=7;for(let e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return t},xi=i=>pl[i]?.w??Xd(i)%4;function $d(i,t,e,n,s,r,a,o,l){i.save(),i.translate(t,e),i.rotate(s),i.scale(n,n);let c=(h,m)=>{m.forEach((u,f)=>{let p=1-f*.2;i.fillStyle=u,i.beginPath(),i.moveTo(.3*p,0),i.quadraticCurveTo(.12,h*.75*p,-.35-.25*(1-p),h*1.35*p),i.quadraticCurveTo(-.6,h*.5*p,-.42*p,0),i.fill()})};c(-r*.85,[o,vi[2],l]),i.fillStyle=a,i.beginPath(),i.moveTo(1.02,-.04),i.quadraticCurveTo(.8,-.24,.5,-.13),i.quadraticCurveTo(0,-.2,-.8,.02),i.lineTo(-1.35,-.1),i.lineTo(-1.2,.06),i.lineTo(-1.35,.2),i.quadraticCurveTo(-.3,.28,.45,.16),i.quadraticCurveTo(.8,.12,1.02,-.04),i.fill(),i.fillStyle=vi[1],i.beginPath(),i.moveTo(.94,-.12),i.lineTo(1.25,-.02),i.lineTo(.94,.03),i.fill(),i.fillStyle=o,i.beginPath(),i.arc(.76,-.09,.035,0,7),i.fill(),c(r,[o,vi[2],vi[1],l,a]),i.restore()}function bx(i,t,e,{birds:n=3,w:s=kn[xi(e)]}={}){let r=Xd(e),a=(f,p)=>(r>>>f)%1e3/1e3*p;i.save(),i.beginPath(),i.rect(0,0,t,t),i.clip(),s.sky.forEach((f,p)=>{i.fillStyle=f,i.beginPath();let _=t*(p*.125-.02);i.moveTo(0,_),i.bezierCurveTo(t*.35,_-t*.04,t*.65,_+t*.05,t,_),i.lineTo(t,t),i.lineTo(0,t),i.fill()});let o=t*(.32+a(3,.4)),l=t*(.53+a(6,.06)),c=t*(.105+a(9,.02));[[2.5,s.sun[3]],[2.2,s.sky[3]],[1.98,s.sun[2]],[1.6,s.sky[4]],[1.42,s.sun[1]],[1,s.sun[0]]].forEach(([f,p])=>{i.fillStyle=p,i.beginPath(),i.arc(o,l,c*f,0,7),i.fill()});for(let f=0;f<4;f++){let p=t*(.56+f*.075),_=t*(.1-f*.012),d=1.3+a(f*4+2,1.6),g=a(f*3+5,6);for(let x=0;x<3;x++){i.fillStyle=[s.strata[(3-f+4+x)%4],s.strata[(2-f+4+x)%4],f>1?s.shade:s.strata[(1-f+8)%4]][x],i.beginPath(),i.moveTo(0,t);for(let M=0;M<=60;M++){let y=M/60;i.lineTo(y*t,p+x*t*.03-_*Math.pow(Math.abs(Math.sin(y*3.14*d+g)),1.5))}i.lineTo(t,t),i.fill()}}i.fillStyle=s.water[0],i.beginPath(),i.moveTo(0,t*.87),i.quadraticCurveTo(t*.5,t*.83,t,t*.88),i.lineTo(t,t),i.lineTo(0,t),i.fill();let h=t*(.55+a(11,.16)),m=t*(.43+a(13,.08)),u=t*.12;vi.forEach((f,p)=>{i.strokeStyle=f,i.lineWidth=t*.0155,i.beginPath();let _=(p-2)*t*.0148;i.moveTo(-t*.02,t*.62+_),i.bezierCurveTo(t*.18,t*.74+_,t*.26,m+t*.1+_,h-u*.9,m+t*.012+_),i.stroke()});for(let f=n-1;f>=1;f--)$d(i,h+t*(f%2?.17:-.23)*(1+f*.12),m-t*(.02+f%3*.05)*(f%2?1:.8),u*(.52-f*.02),-.12,f%2?.9:-.7,vn[(f*2+r%3)%7],s.ink,s.paper);$d(i,h,m,u,-.16,1,vn[3],s.ink,s.paper),i.restore()}function Vr(i,t,e){let n=[],s="";for(let r of t.split(" ")){let a=s?s+" "+r:r;i.measureText(a).width>e&&s?(n.push(s),s=r):s=a}return n.push(s),n}function ml(i,t,e={}){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d"),r=e.gold?_x:kn[e.world??xi(t.id)];bx(s,i,t.id,{w:r,birds:e.birds??3}),s.fillStyle=r.paper,s.textBaseline="alphabetic";let a=i*.118;s.font=`${a}px Caprasimo`;let o=Vr(s,t.title,i*.86);o.length>1&&(a*=.86,s.font=`${a}px Caprasimo`,o=Vr(s,t.title,i*.86)),o.length>2&&(a*=.8,s.font=`${a}px Caprasimo`,o=Vr(s,t.title,i*.86));let l=i*.065+a*.78;return o.forEach((c,h)=>{s.lineWidth=a*.16,s.strokeStyle=r.ink,s.lineJoin="round",e.line&&s.strokeText(c,i*.065,l+h*a),s.fillStyle=r.paper,s.fillText(c,i*.065,l+h*a*.98)}),e.foot&&(s.font=`600 ${i*.034}px "Hanken Grotesk Variable"`,s.fillStyle=r.paper,s.fillText(e.foot,i*.065,i*.945),e.foot2&&(s.textAlign="right",s.fillText(e.foot2,i*.935,i*.945))),n}Ui();ul();var He=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},wx="http://www.w3.org/2000/svg",ne=(i,t={},e)=>{let n=document.createElementNS(wx,i);for(let s in t)t[s]!==void 0&&n.setAttribute(s,t[s]);return e!==void 0&&(n.textContent=e),n},Kd="#2b5f9e",jd="#c93a2b",oh="#14756c",Cn="#33163a",Qd="#33163a55",tf=["","half step","whole step","minor third","major third","fourth","tritone","fifth","minor sixth","major sixth","minor seventh","major seventh","octave"],gl=i=>(Tn[i]||zn.find(t=>t.id===i)||{}).title||i,vl=i=>(i>0?"+":i<0?"\u2212":"")+Math.abs(Math.round(i)),gs=i=>new Date(i+"T12:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}),lh=i=>Math.abs(i)<4?"right in the middle":i>0?`${Math.abs(i)} cents sharp`:`${Math.abs(i)} cents flat`,yi,vs=(i,t,e)=>{yi.innerHTML=e,yi.hidden=!1;let n=yi.getBoundingClientRect();yi.style.left=Math.max(8,Math.min(innerWidth-n.width-8,i-n.width/2))+"px",yi.style.top=(t-n.height-16<8?t+22:t-n.height-16)+"px"},Zs=()=>{yi&&(yi.hidden=!0)},$r=(i,t)=>{let e=n=>{let s=i.getBoundingClientRect();t(n.clientX-s.left,n.clientY-s.top,n)};i.addEventListener("pointermove",e),i.addEventListener("pointerdown",e),i.addEventListener("pointerleave",()=>{Zs(),t(null)})},xl=(i,t,e)=>{let n=()=>{let a=Math.max(260,i.clientWidth),o=ne("svg",{width:a,height:t,viewBox:`0 0 ${a} ${t}`});i.replaceChildren(o),e(o,a,t)};n();let s=i.clientWidth,r=new ResizeObserver(()=>{Math.abs(i.clientWidth-s)>4&&(s=i.clientWidth,n())});return r.observe(i),r};function Ex(i,t,e){let{trace:n,notes:s}=t.sheet,r=Math.max(n.at(-1)?.[0]||1,s.at(-1)?.[1]||1),a=n.filter(N=>N[1]),o=Math.min(...s.map(N=>N[2]))-2,l=Math.max(...s.map(N=>N[2]))+2,c=He('<div class="rp"><div class="ax"></div><div class="sc" tabindex="0" aria-label="Your pitch over the notes. Scroll sideways."></div></div>');i.replaceChildren(c);let h=c.querySelector(".sc"),m=Math.max(250,Math.min(420,(l-o+1)*19)),u=Math.max(64,(i.clientWidth-46)/r),f=Math.max(i.clientWidth-46,r*u),p=N=>(l+.5-N)/(l-o+1)*m,_=N=>N*u,d=m/(l-o+1),g=ne("svg",{width:46,height:m}),x=ne("svg",{width:f,height:m});c.querySelector(".ax").append(g),h.append(x);for(let N=o;N<=l;N++){let U=[1,3,6,8,10].includes((N%12+12)%12);U&&x.append(ne("rect",{x:0,y:p(N+.5),width:f,height:d,fill:"#ffffff",opacity:.045})),!U&&(d>13||N%12===0)&&g.append(ne("text",{x:38,y:p(N)+4.5,"text-anchor":"end",fill:"#fff1d3","font-size":13,opacity:.9},fe(N)))}for(let N=2;N<r;N+=2)x.append(ne("text",{x:_(N),y:m-6,fill:"#fff1d3",opacity:.6,"font-size":12,"text-anchor":"middle"},N+" s"));s.forEach(([N,U,P])=>x.append(ne("rect",{x:_(N)+1.5,y:p(P+.5)+1.5,width:Math.max(4,_(U)-_(N)-3),height:d-3,rx:Math.min(7,d/2.6),fill:"#fff1d3",opacity:.22})));let M=N=>s.find(U=>N>=U[0]&&N<=U[1])||null,y=(N,U)=>{let P=M(N);if(!P)return null;let D=U-P[2];for(;D>6.5;)D-=12;for(;D<-6.5;)D+=12;return D*100},E=N=>N===null||Math.abs(N)<=25?"#ffd05c":N>0?"#ff7a5c":"#6fb0ff",S="",v=null,b=null,C=()=>{S&&x.append(ne("path",{d:S,fill:"none",stroke:v,"stroke-width":3,"stroke-linejoin":"round","stroke-linecap":"round"})),S=""};for(let[N,U]of n){if(!U){C(),b=null;continue}let P=E(y(N,U)),D=`${_(N).toFixed(1)} ${p(U).toFixed(1)}`;b&&(Math.abs(U-b[1])>3||N-b[0]>.12)&&(C(),b=null),b?P!==v?(S+="L"+D,C(),v=P,S="M"+D):S+="L"+D:(v=P,S="M"+D),b=[N,U]}C();let T=ne("line",{y1:0,y2:m,stroke:"#fff1d3","stroke-width":1.5,opacity:0}),I=ne("circle",{r:6,fill:"#fff1d3",stroke:"#21102f","stroke-width":2,opacity:0});x.append(T,I);let O=N=>{let U=0,P=a.length-1;for(;U<P;){let D=U+P>>1;a[D][0]<N?U=D+1:P=D}return a[U]};$r(x,(N,U,P)=>{if(N===null){T.setAttribute("opacity",L?.9:0),I.setAttribute("opacity",0);return}let D=O(N/u);if(!D||Math.abs(D[0]-N/u)>.4)return Zs();let X=y(...D),q=M(D[0]);T.setAttribute("x1",_(D[0])),T.setAttribute("x2",_(D[0])),T.setAttribute("opacity",.5),I.setAttribute("cx",_(D[0])),I.setAttribute("cy",p(D[1])),I.setAttribute("opacity",1);let j=x.getBoundingClientRect();vs(j.left+_(D[0]),j.top+p(D[1]),`<b>${X===null?fe(Math.round(D[1])):vl(X)+" cents"}</b>${q?`Aiming for ${fe(q[2])}`:"Between two notes"}, ${D[0].toFixed(1)} s`)});let L=null;return async N=>{if(L){L();return}if(!t.pcm)return;await e.sound.wake(),await e.sound.pause();let U=e.sound.ctx,P=U.currentTime+.12,D=e.sound.play({pcm:t.pcm,gain:1.5},P,{sr:t.sr,wet:.4});N.textContent="Stop",T.setAttribute("opacity",.9);let X=!0;L=()=>{X=!1,L=null,e.sound.stop(.1),N.textContent="Play my recording",T.setAttribute("opacity",0),e.sound.back()};let q=t.pcm.length/t.sr,j=()=>{if(!X||!x.isConnected)return;let dt=U.currentTime-P;if(dt>q)return L&&L();let yt=_(Math.max(0,dt));T.setAttribute("x1",yt),T.setAttribute("x2",yt),(yt>h.scrollLeft+h.clientWidth*.75||yt<h.scrollLeft)&&(h.scrollLeft=yt-h.clientWidth*.3),requestAnimationFrame(j)};j()}}var Zd=["#1a0a26","#3a1450","#6d1d63","#a82e62","#dd4f52","#f58a3c","#fcc653","#fff4cf"].map(i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)));function Ax(i,t){let e=Math.min(1400,Math.max(300,Math.round(i.clientWidth-46))),n=260,s=document.createElement("canvas");s.width=e,s.height=n;let r=Vd(t.pcm,t.sr,e,n),a=s.getContext("2d"),o=a.createImageData(e,n);for(let u=0;u<e;u++)for(let f=0;f<n;f++){let p=Math.max(0,Math.min(.999,(r.out[u*n+(n-1-f)]-r.top+62)/60))*7,_=Math.floor(p),d=p-_,g=Zd[_],x=Zd[_+1],M=(f*e+u)*4;for(let y=0;y<3;y++)o.data[M+y]=g[y]+(x[y]-g[y])*d;o.data[M+3]=255}a.putImageData(o,0,0);let l=He('<div class="rp"><div class="ax"></div><div class="sc"></div></div>');i.replaceChildren(l),l.querySelector(".sc").append(s),s.style.cssText="display:block;width:100%;height:260px";let c=ne("svg",{width:46,height:n});l.querySelector(".ax").append(c);let h=u=>n-Math.log(u/r.lo)/Math.log(r.hi/r.lo)*n;[100,200,500,1e3,2e3,5e3].forEach(u=>c.append(ne("text",{x:38,y:h(u)+4,"text-anchor":"end",fill:"#fff1d3","font-size":12.5,opacity:.9},u>=1e3?u/1e3+"k":u)));let m=t.pcm.length/t.sr;return $r(s,(u,f,p)=>{if(u===null)return;let _=r.lo*Math.pow(r.hi/r.lo,1-f/n),d=r.out[Math.min(e-1,Math.floor(u/s.clientWidth*e))*n+Math.max(0,Math.min(n-1,Math.round(n-1-f)))]-r.top;vs(p.clientX,p.clientY,`<b>${Math.round(_).toLocaleString("en-GB")} Hz</b>near ${fe(Math.round(69+12*Math.log2(_/440)))}, ${Math.round(d)} dB, ${(u/s.clientWidth*m).toFixed(1)} s`)}),r.ring}var Wr=(i,t,e,n,s="middle")=>i.append(ne("text",{x:t,y:e,"text-anchor":s,fill:Cn,"font-size":13,"font-weight":550},n));function Tx(i,t){return xl(i,210,(e,n,s)=>{let r=t.hist,a=t.hist0,o=d=>Object.values(d).reduce((g,x)=>g+x,0)||1,l=o(r),c=o(a),h=[];for(let d=-100;d<=100;d+=5)h.push(d);let m=Math.max(...h.map(d=>(r[d]||0)/l),...h.map(d=>(a[d]||0)/c)),u=s-26,f=(n-8)/h.length,p=d=>4+(d+100)/5*f,_=d=>u-d/m*(u-14);e.append(ne("rect",{x:p(-25),y:0,width:p(30)-p(-25),height:u,fill:"#fbc740",opacity:.28})),h.forEach(d=>{let g=(r[d]||0)/l,x=_(g);g&&e.append(ne("path",{d:`M${p(d)+1} ${u}V${Math.min(u,x+3)}Q${p(d)+1} ${x} ${p(d)+4} ${x}H${p(d)+f-4}Q${p(d)+f-1} ${x} ${p(d)+f-1} ${Math.min(u,x+3)}V${u}Z`,fill:d>0?jd:d<0?Kd:"#6b5a66"}))}),t.flights.length>2&&e.append(ne("path",{d:"M"+h.map(d=>`${(p(d)+f/2).toFixed(1)} ${_((a[d]||0)/c).toFixed(1)}`).join("L"),fill:"none",stroke:Cn,"stroke-width":2,"stroke-dasharray":"5 4"})),e.append(ne("line",{x1:0,x2:n,y1:u,y2:u,stroke:Cn,"stroke-width":1.5})),[-100,-50,0,50,100].forEach(d=>Wr(e,p(d)+f/2,s-6,d?vl(d):"on the note",d===-100?"start":d===100?"end":"middle")),$r(e,(d,g,x)=>{if(d===null)return;let M=h[Math.max(0,Math.min(h.length-1,Math.floor((d-4)/f)))];vs(x.clientX,x.clientY,`<b>${M?vl(M)+" cents":"On the note"}</b>${((r[M]||0)/l*100).toFixed(1)}% of your singing`)})})}function Cx(i,t){let e=Object.keys(t.notes).map(Number).filter(r=>t.notes[r][0]>.4).sort((r,a)=>r-a),n=e[0],s=e.at(-1);return xl(i,264,(r,a,o)=>{let l=Math.max(8,s-n+1),c=Math.min(46,a/l),h=(a-c*l)/2,m=p=>h+(p-n)*c,u=104,f=p=>u-Math.max(-50,Math.min(50,p))/50*88;[50,25,-25,-50].forEach(p=>r.append(ne("line",{x1:0,x2:a,y1:f(p),y2:f(p),stroke:Qd,"stroke-width":1,"stroke-dasharray":"2 5"}))),Wr(r,0,f(50)-5,"sharp, 50 cents","start"),Wr(r,0,f(-50)+16,"flat, 50 cents","start");for(let p=n;p<=s;p++){let _=[1,3,6,8,10].includes((p%12+12)%12),d=t.notes[p];if(r.append(ne("rect",{x:m(p)+1,y:o-50,width:c-2,height:30,rx:3,fill:_?Cn:"#fff",stroke:Cn,"stroke-width":1.5})),(p%12===0||p===n||p===s)&&r.append(ne("text",{x:p===n?m(p):p===s?m(p)+c:m(p)+c/2,y:o-4,"text-anchor":p===n?"start":p===s?"end":"middle","font-size":13,"font-weight":550,fill:Cn},fe(p))),!d||d[0]<=.4)continue;let g=d[2]/d[0],x=f(g),M=Math.min(4,c/4);if(Math.abs(g)<1.5)r.append(ne("rect",{x:m(p)+2,y:u-2.5,width:c-4,height:5,rx:2,fill:"#6b5a66"}));else{let y=g>0;r.append(ne("path",{d:`M${m(p)+2} ${u}V${y?x+M:x-M}q0 ${y?-M:M} ${M} ${y?-M:M}H${m(p)+c-2-M}q${M} 0 ${M} ${y?M:-M}V${u}Z`,fill:y?jd:Kd}))}}r.append(ne("line",{x1:0,x2:a,y1:u,y2:u,stroke:Cn,"stroke-width":1.5})),$r(r,(p,_,d)=>{if(p===null)return;let g=n+Math.floor((p-h)/c),x=t.notes[g];if(!x)return Zs();vs(d.clientX,d.clientY,`<b>${fe(g)}</b>${lh(Math.round(x[2]/x[0]))}<br>typical miss ${Math.round(x[1]/x[0])} cents, ${Math.round(x[0])} s sung`)})})}function Rx(i,t){let e=Object.keys(t.jumps).map(Number).filter(r=>t.jumps[r][0]>=2).map(r=>({k:r,n:t.jumps[r][0],off:t.jumps[r][1]/t.jumps[r][0],miss:t.jumps[r][2]/t.jumps[r][0],t:t.jumps[r][3]/t.jumps[r][0]})).sort((r,a)=>a.miss-r.miss).slice(0,8),n=He('<div class="jp"></div>'),s=Math.max(30,...e.map(r=>r.miss));return e.forEach(r=>{let a=He(`<div><span>${tf[Math.abs(r.k)]} ${r.k>0?"up":"down"}</span><i><u style="width:${r.miss/s*100}%;background:${oh}"></u></i><b>${Math.round(r.miss)}</b></div>`),o=l=>vs(l.clientX,l.clientY,`<b>${Math.round(r.miss)} cents off</b>usually ${lh(Math.round(r.off))}<br>${r.t.toFixed(2)} s to land, ${r.n} times`);a.onpointermove=o,a.onpointerdown=o,a.onpointerleave=Zs,n.append(a)}),i.replaceChildren(n),e}function Jd(i,t,{fmt:e,lowGood:n,band:s}){return xl(i,170,(r,a,o)=>{let l=t.flatMap(M=>s?[M.v,M.w]:[M.v]),c=Math.min(...l),h=Math.max(...l),m=(h-c||Math.abs(h)*.1||1)*.16,u=c-m,f=h+m,p=o-24,_=M=>t.length<2?a/2:10+M/(t.length-1)*(a-20),d=M=>16+(1-(M-u)/(f-u))*(p-26);[0,.5,1].forEach(M=>r.append(ne("line",{x1:0,x2:a,y1:16+M*(p-26),y2:16+M*(p-26),stroke:Qd,"stroke-width":1,"stroke-dasharray":"2 5"}))),s&&(r.append(ne("path",{d:"M"+t.map((M,y)=>`${_(y)} ${d(M.w)}`).join("L")+"L"+t.map((M,y)=>`${_(y)} ${d(M.v)}`).reverse().join("L")+"Z",fill:"#f9a72e",opacity:.45})),r.append(ne("path",{d:"M"+t.map((M,y)=>`${_(y)} ${d(M.w)}`).join("L"),fill:"none",stroke:Cn,"stroke-width":2}))),r.append(ne("path",{d:"M"+t.map((M,y)=>`${_(y).toFixed(1)} ${d(M.v).toFixed(1)}`).join("L"),fill:"none",stroke:s?Cn:oh,"stroke-width":s?2:2.5,"stroke-linejoin":"round"}));let g=(M,y)=>r.append(ne("circle",{cx:_(M),cy:d(y),r:5,fill:s?Cn:oh,stroke:"#fff1d3","stroke-width":2}));g(0,t[0].v),g(t.length-1,t.at(-1).v),s&&(g(0,t[0].w),g(t.length-1,t.at(-1).w)),Wr(r,0,o-5,gs(t[0].d),"start"),t.length>1&&Wr(r,a,o-5,gs(t.at(-1).d),"end");let x=ne("circle",{r:6,fill:"#fff1d3",stroke:Cn,"stroke-width":2.5,opacity:0});r.append(x),$r(r,(M,y,E)=>{if(M===null)return x.setAttribute("opacity",0);let S=Math.max(0,Math.min(t.length-1,Math.round((M-10)/(a-20)*(t.length-1)))),v=t[S];x.setAttribute("cx",_(S)),x.setAttribute("cy",d(v.v)),x.setAttribute("opacity",1),vs(E.clientX,E.clientY,`<b>${s?`${fe(v.v)} to ${fe(v.w)}`:e(v.v)}</b>${gs(v.d)}`)})})}function Px(i,t){return xl(i,150,(e,n,s)=>{let r=Math.min(26,Math.max(10,Math.floor((n-30)/19))),a=Math.min(19,(n-30)/r),o=new Date(t.now+"T12:00"),l=(o.getDay()+6)%7,c=["#33163a14","#f8d9a0","#f5b04e","#e8792f","#b9402f"];["Mon","Wed","Fri"].forEach((h,m)=>e.append(ne("text",{x:0,y:24+m*2*a,fill:Cn,"font-size":11.5,"font-weight":550},h[0])));for(let h=0;h<r;h++)for(let m=0;m<7;m++){let u=new Date(o);if(u.setDate(u.getDate()-(r-1-h)*7-l+m),u>o)continue;let f=`${u.getFullYear()}-${String(u.getMonth()+1).padStart(2,"0")}-${String(u.getDate()).padStart(2,"0")}`,p=(t.days[f]?.s||0)/60,_=p<=0?0:p<3?1:p<7?2:p<15?3:4,d=ne("rect",{x:20+h*a,y:12+m*a,width:a-3,height:a-3,rx:3,fill:c[_]}),g=x=>vs(x.clientX,x.clientY,`<b>${p?p<1?"Under a minute":Math.round(p)+" min":"Rest day"}</b>${gs(f)}`);d.addEventListener("pointermove",g),d.addEventListener("pointerdown",g),d.addEventListener("pointerleave",Zs),e.append(d)}})}async function zi(i,{sample:t}={}){let e;if(t)e=await(await Promise.resolve().then(()=>(Yd(),qd))).make(i);else{let v=z.flights||[],b=i.labPick||v[0]?.id,C=b&&await Ud("x"+b),T=b&&await zr("r"+b);e={flights:v,days:z.days,notes:z.notes||{},jumps:z.jumps||{},hist:z.hist||{},hist0:z.hist0||{},sheet:C,pcm:T?.pcm,sr:T?.sr,pick:v.find(I=>I.id===b),now:new Date().toLocaleDateString("en-CA")}}let n=e.flights,s=He('<section class="vlab" aria-label="Voice lab"><div class="in"></div></section>'),r=s.firstChild;if(i.clear(),document.getElementById("ui").append(s),yi=He('<div class="tip" hidden></div>'),s.append(yi),s.addEventListener("scroll",Zs),r.append(He(`<header><div><h2>Voice lab</h2><p>${t?"This is a sample: a library voice, with invented practice days, so you can see what fills up.":n.length?`${n.length} ${n.length===1?"flight":"flights"} measured. Everything here is worked out on this device.`:"Sing one song and this page fills with your voice."}</p></div><button class="go x1">Close</button></header>`)),r.querySelector(".x1").onclick=()=>{i.sound.stop(.2),t&&!(z.flights||[]).length?i.landing():i.home("you")},!n.length){let v=He('<div class="row"><button class="go a">Fly a song</button><button class="go alt s">See a sample</button></div>');v.querySelector(".a").onclick=()=>i.home("fly"),v.querySelector(".s").onclick=()=>zi(i,{sample:1}),r.append(v);return}let a=(v,b=8)=>ms(n.slice(0,b).map(C=>C[v])),o=e.pick||n[0],l=a("miss"),c=a("bias"),h=a("vr",20),m=a("ve",20),u=n.reduce((v,b)=>[Math.min(v[0],b.lo??99),Math.max(v[1],b.hi??0)],[99,0]);if(r.append(He(`<div class="kp">${[["Typical miss",l,"cents"],["You lean",Math.abs(c)<4?"even":Math.abs(c),Math.abs(c)<4?"neither sharp nor flat":c>0?"cents sharp":"cents flat"],["Landing",a("land")?.toFixed(2)??"\u2013","seconds to a new note"],["Vibrato",h?h.toFixed(1):"\u2013",h?`a second, ${m} cents wide`:"hold a long note to see it"],["Longest breath",Math.max(...n.map(v=>v.bre||0)).toFixed(1),"seconds"],["Sung range",u[1]?`${fe(u[0])}\u2013${fe(u[1])}`:"\u2013",u[1]?((u[1]-u[0])/12).toFixed(1)+" octaves, in tune":""]].map(([v,b,C])=>`<div><span>${v}</span><b>${b}</b><span>${C}</span></div>`).join("")}</div>`)),e.sheet?.notes?.length){let v=He(`<section class="dark"><div class="hd"><div><h3>${gl(o.song)}</h3><p>${gs(o.at)}. The pale bars are the notes, the line is you.</p></div><div class="row"></div></div><div class="ch"></div><p class="key"><i style="background:#ffd05c"></i>within 25 cents<i style="background:#ff7a5c"></i>sharp<i style="background:#6fb0ff"></i>flat</p></section>`);r.append(v);let b,C=v.querySelector(".ch");{let I=0;new ResizeObserver(()=>{Math.abs(C.clientWidth-I)>6&&(I=C.clientWidth,b=Ex(C,e,i))}).observe(C)}let T=v.querySelector(".row");if(n.length>1&&!t){let I=He(`<select aria-label="Choose a flight">${n.slice(0,12).map(O=>`<option value="${O.id}"${O===o?" selected":""}>${gl(O.song)}, ${gs(O.at)}, ${Math.round(O.acc*100)}%</option>`).join("")}</select>`);I.onchange=()=>{i.labPick=I.value,zi(i)},T.append(I)}if(e.pcm){let I=He('<button class="go">Play my recording</button>');I.onclick=()=>b&&b(I),T.append(I);let O=He('<div class="hz"><h3>Your harmonics</h3><p class="rg"></p><div class="ch"></div><p class="key ramp"><span>quiet</span><u></u><span>loud</span></p></div>');v.append(O);let L=Ax(O.querySelector(".ch"),e);O.querySelector(".rg").textContent=`The lowest stripe is the note, the stripes above are its overtones. The ring around 3,000 Hz, which helps a voice carry over instruments, sits ${Math.abs(Math.round(L))} dB below the rest here. Compare it between your own takes: microphones differ.`}}let f=He('<div class="gr"></div>');r.append(f);let p=(v,b,C="")=>{let T=He(`<section class="${C}"><h3>${v}</h3><p>${b}</p><div class="ch"></div></section>`);return f.append(T),T.querySelector(".ch")},_=Object.values(e.hist).reduce((v,b)=>v+b,0),d=Object.entries(e.hist).filter(([v])=>Math.abs(v)<=25).reduce((v,[,b])=>v+b,0);Tx(p("How close you land",`${Math.round(d/_*100)}% of your singing is within 25 cents.${n.length>2?" The dashed line is your first minute and a half.":""}`),e);let g=Object.keys(e.notes).filter(v=>e.notes[v][0]>.4);if(g.length>1){let v=g.slice().sort((C,T)=>Math.abs(e.notes[T][2]/e.notes[T][0])-Math.abs(e.notes[C][2]/e.notes[C][0]))[0],b=Math.round(e.notes[v][2]/e.notes[v][0]);Cx(p("Your voice, note by note",`Watch ${fe(+v)}: you usually sing it ${lh(b)}.`),e)}if(Object.values(e.jumps).some(v=>v[0]>=2)){let v=p("Your jumps",""),b=Rx(v,e);v.previousSibling.textContent=`Hardest first. How many cents you miss by after each jump. Work on the ${tf[Math.abs(b[0].k)]} ${b[0].k>0?"up":"down"}.`}Px(p("Practice","Minutes sung each day. Paler is less, darker is more. Rest days count: voices need them."),e);let x={};n.slice().reverse().forEach(v=>(x[v.at]||=[]).push(v));let M=Object.keys(x).sort(),y=(v,b)=>M.map(C=>({d:C,v:b?Math.max(...x[C].map(T=>T[v]||0))||void 0:ms(x[C].map(T=>T[v]))})).filter(C=>C.v!==void 0),E=(v,b,C)=>{let T=v[0].v,I=v.at(-1).v;return Math.abs(T-I)<1e-6?`Steady at ${b(I)}.`:`${b(T)} at first, ${b(I)} now.`};if(M.length>1){for(let[b,C,T,I,O]of[["Typical miss","miss",L=>`${Math.round(L)} cents`,1],["Landing on a new note","land",L=>`${L.toFixed(2)} s`,1],["Drift on long notes","ste",L=>`${Math.round(L*100)} cents`,1],["Longest breath","bre",L=>`${L.toFixed(1)} s`,0,1],["Dynamics","dyn",L=>`${Math.round(L)} dB`,0]]){let L=y(C,O);L.length>1&&Jd(p(b,E(L,T)+(I?" Lower is better.":""),"th"),L,{fmt:T})}let v=M.map(b=>({d:b,v:Math.min(...x[b].map(C=>C.lo??99)),w:Math.max(...x[b].map(C=>C.hi??0))})).filter(b=>b.w);v.length>1&&Jd(p("Lowest and highest note",`Notes you sang in tune each day. ${fe(v[0].v)} to ${fe(v[0].w)} at first, ${fe(v.at(-1).v)} to ${fe(v.at(-1).w)} now.`,"th"),v,{band:1})}else p("Your progress","Sing on a second day and the lines start here: miss, landing, drift, breath and range.","th").remove();let S=He(`<section class="tb"><h3>Every flight</h3><div class="ox"><table><thead><tr><th>Day</th><th>Flight</th><th>In tune</th><th>Miss</th><th>Lean</th><th>Landing</th><th>Breath</th><th>Vibrato</th><th>Dynamics</th></tr></thead><tbody>${n.slice(0,25).map(v=>`<tr><td>${gs(v.at)}</td><td>${gl(v.song)}</td><td>${Math.round(v.acc*100)}%</td><td>${v.miss} c</td><td>${vl(v.bias)} c</td><td>${v.land!==void 0?v.land.toFixed(2)+" s":""}</td><td>${v.bre?v.bre+" s":""}</td><td>${v.vr?`${v.vr.toFixed(1)} Hz, ${v.ve} c`:""}</td><td>${v.dyn?v.dyn+" dB":""}</td></tr>`).join("")}</tbody></table></div><p>100 cents (c) make one half step. Dynamics is the gap between your softest and loudest singing.</p><div class="row"></div></section>`);if(r.append(S),!t){let v=He('<button class="go alt">Download my numbers</button>');v.onclick=()=>i.give(new Blob([Hd(n,gl)],{type:"text/csv"}),"choirbird-voice.csv"),S.querySelector(".row").append(v)}}Or();Ui();var _l=i=>Math.round(220*Math.pow(i-1,1.6)/10)*10,Gi=i=>{let t=1;for(;_l(t+1)<=i;)t++;return t},Ix=[[1,"Egg"],[2,"Hatchling"],[3,"Fledgling"],[4,"Chirper"],[5,"Songbird"],[7,"Soloist"],[9,"Section leader"],[12,"Choir leader"],[15,"Conductor"],[20,"Maestro"]],ch=i=>Ix.filter(t=>i>=t[0]).pop()[1],Hi=i=>{let t=z.songs[i];return t?.n?1+(t.best>=.65)+(t.best>=.85):0},Js=()=>ki.flatMap(i=>i.songs).reduce((i,t)=>i+Hi(t),0),hh=i=>{let t=pl[i];return!t||z.songs[i]?.n>0||Js()>=t.need},Xr=i=>!!z.birds[i],Ks=()=>rl[Xr(z.lead)?z.lead:"hum"];function nf(i,t){let e=Ks().id,n=Object.keys(z.birds).filter(r=>rl[r]&&r!==e),s=z.flock.filter(r=>n.includes(r));return[...s,...n.filter(r=>!s.includes(r))].map(r=>rl[r]).concat(t).slice(0,i)}var bl=()=>{let i=ds[z.rib]||ds[0];return i.level<=Gi(z.pts)?i:ds[0]},Lx=[{k:"song",n:1,t:"Fly a whole song"},{k:"perfect",n:20,t:"Hit 20 perfect notes"},{k:"ribbon",n:1,t:"Fill all five stripes of your ribbon"},{k:"run",n:1,t:"Fly today\u2019s Sky Run"},{k:"rings",n:25,t:"Fly through 25 rings"},{k:"seeds",n:40,t:"Catch 40 seeds in Sky Run"},{k:"warm",n:1,t:"Do a training"},{k:"acc",n:75,t:"Fly a song 75% in tune",u:"%"},{k:"secs",n:240,t:"Sing for four minutes",d:60}];function yl(){let i=0;for(let a of Ee())i=i*31+a.charCodeAt(0)>>>0;let t=Lx,e=i%3,n=(i>>>5)%3,s=(i>>>9)%3,r=tn(!0);return[t[e],t[3+n],t[6+s]].map(a=>({...a,v:Math.min(a.n,Math.floor((r.g||{})[a.k]||0)),done:((r.g||{})[a.k]||0)>=a.n}))}function Ml(i,t=1,e=!1){let n=tn(),s=n.g||={},r=yl();s[i]=e?Math.max(s[i]||0,t):(s[i]||0)+t;let a=yl().filter((o,l)=>o.done&&!r[l].done);return a.forEach(()=>z.pts+=60),ye(),a}var sf=()=>Object.keys(z.days).filter(i=>z.days[i].n>0).length,ef={ribbon:()=>z.full>0,gold:()=>Object.values(z.songs).some(i=>i.gold),run:()=>z.far>=1e3,week:()=>sf()>=7,range:()=>z.range?.first&&z.range.first.lo-z.range.lo+(z.range.hi-z.range.first.hi)>=2,hour:()=>z.sung>=3600,loop:()=>z.nest>=3};function qr(){let i=[];for(let t of An)!z.birds[t.id]&&(t.id==="hum"||z.songs[t.id]?.n>0||ef[t.id]&&ef[t.id]())&&(z.birds[t.id]=Ee(),t.id!=="hum"&&(i.push(t),z.flock.length<7&&z.flock.push(t.id)));return i.length&&ye(),i}var rf=i=>({run:()=>`${Math.round(z.far)} of 1,000 m`,week:()=>`${Math.min(7,sf())} of 7 days`,hour:()=>`${Math.floor(z.sung/60)} of 60 minutes`,loop:()=>`${z.nest} of 3 birds`})[i]?.()||"";function Dx(){z.pts===void 0&&(z.pts=z.records.reduce((i,t)=>i+120+Math.round(200*t.acc),0)),z.birds||={},z.flock||=[],z.lead||="hum",z.rib||=0,z.far||=0,z.full||=0,z.nest||=0,qr(),ye()}Dx();var ri=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},af=[{id:"sun",name:"Sunny",bpm:92,w:0,chords:"C:4 G:4 Am:4 F:4",scale:[0,2,4,7,9]},{id:"mist",name:"Misty",bpm:76,w:3,chords:"Am:4 F:4 C:4 G:4",scale:[0,2,4,7,9]},{id:"rose",name:"Tender",bpm:84,w:2,chords:"F:4 G:4 Em:4 Am:4",scale:[0,2,4,7,9]},{id:"gold",name:"Bright",bpm:104,w:1,chords:"C:4 F:4 C:4 G:4",scale:[0,2,4,7,9]}],Sl=class{constructor(t){this.app=t,this.mood=af[0],this.layers=[],this.phones=!1,this.on=!1}get spb(){return 60/this.mood.bpm}get len(){return 16*this.spb}key(){let t=this.app.S.range||{lo:52,hi:71};return Math.round(t.lo+(t.hi-t.lo)*.42)-64}panel(t){let e=this.app;this.b=t,t.innerHTML="",t.append(ri('<div><h2>Sing a loop. Add a bird.</h2><p style="margin-top:8px">Pick a mood and your flock hums the chords. Then sing whatever you like on top. We tidy the notes, and it goes round and round.</p></div>'));let n=ri('<div class="moods" role="radiogroup" aria-label="Mood"></div>');af.forEach(a=>{let o=ri(`<button role="radio" aria-checked="${a===this.mood}">${a.name}</button>`);o.onclick=()=>{this.busy||(this.halt(),this.layers=[],this.mood=a,this.bed=null,this.panel(t))},n.append(o)}),t.append(n);let s=ri(`<div class="row"><button class="go p" style="background:var(--ink);color:var(--paper)">${this.on?"Stop":"Start the flock"}</button><button class="go alt r" ${this.on?"":"disabled"}>Add my voice</button></div>`);if(t.append(s),s.querySelector(".p").onclick=()=>this.on?(this.halt(),this.panel(t)):this.start(),s.querySelector(".r").onclick=()=>this.add(),this.msg=ri('<p class="mk" role="status" style="margin-top:14px;font-weight:650;min-height:1.5em"></p>'),t.append(this.msg),this.layers.length){let a=ri('<div class="lay"></div>');this.layers.forEach((o,l)=>{let c=ri(`<div><i style="background:${vn[(l*2+3)%7]}"></i><b>Bird ${l+1}</b><button class="soft h" aria-pressed="${!!o.harm}">${o.harm?"Harmony on":"Add harmony"}</button><button class="soft d">Remove</button></div>`);c.querySelector(".h").onclick=()=>this.harmony(o),c.querySelector(".d").onclick=()=>{this.quiet(o),this.layers.splice(l,1),this.panel(t),this.birds()},a.append(c)}),t.append(ri("<h3>In this loop</h3>"),a)}let r=ri(`<label class="chk"><input type="checkbox" ${this.phones?"checked":""}><span>I\u2019m wearing headphones, so keep the music on while I sing</span></label>`);if(r.querySelector("input").onchange=a=>this.phones=a.target.checked,t.append(r),this.layers.length){let a=ri('<div class="row"><button class="go alt">Save as a sound file</button></div>');a.querySelector("button").onclick=()=>this.export(),t.append(a)}e.world.setWorld(this.mood.w),e.world.setBars([]),e.flock(this.on?4+this.layers.length:2),e.drive=a=>this.tick(a)}say(t){this.msg&&(this.msg.textContent=t)}birds(){this.app.flock(4+this.layers.length)}async start(){let{sound:t,app:e}={sound:this.app.sound,app:this.app};if(!this.busy){this.busy=!0,await t.wake(),await t.choir(),this.say("Your flock is warming up\u2026"),this.bed||(this.bed=await this.makeBed()),this.busy=!1,this.on=!0,this.t0=t.ctx.currentTime+.15;for(let n of this.bed)n.h=t.play(n,this.t0,{loop:!0,gain:.42});for(let n of this.layers)this.sound(n);this.panel(this.b),this.say("")}}wrap(t){let e=this.app.sound.ctx.sampleRate,n=Math.round(this.len*e),s=new Float32Array(n);for(let r=0;r<t.length;r++)s[r%n]+=t[r];return s}async makeBed(){let t=ii({tune:"E4:4 G4:4 E4:4 C4:4",chords:this.mood.chords}),e=this.key(),n=nh(t),s=this.spb,r=[];this.p=t;for(let[a,o,l,c,h]of[["bass","bass",.86,0,1],["tenor","tenor",.95,.5,.75],["alto","alto",1,-.5,.75]])for(let m of[0,1]){if(m&&a==="bass")continue;let u=n.map(p=>({t:p.b*s,d:p.l*s*.98,m:p[a]+e,v:.85})),f=await this.app.sound.sing(this.app.voiceKey,{part:a,notes:u,voice:{vowel:a==="bass"?"aah":"ooh",formant:l+m*.05,detune:m?.07:-.02,seed:5+r.length*6,late:.01+m*.02,attack:.16,release:.4}},this.len+.6);r.push({pcm:this.wrap(f.pcm),pan:c*(m?1.5:.8),gain:h*(m?.6:1)})}return r}sound(t){let e=this.app.sound,n=e.ctx.currentTime,s=this.t0>n?0:(n+.06-this.t0)%this.len,r=this.t0>n?this.t0:n+.06;t.h=e.play(t,r,{loop:!0,offset:s,gain:.8}),t.harm&&(t.harm.h=e.play(t.harm,r,{loop:!0,offset:s,gain:.5}))}quiet(t){for(let e of[t,t.harm])if(e?.h){let n=this.app.sound.ctx.currentTime;e.h.g.gain.setTargetAtTime(0,n,.06),e.h.s.stop(n+.4),e.h=null}}halt(){this.on&&(this.on=!1,this.app.sound.stop(.35),this.app.sound.dry&&this.app.sound.dry.gain.setTargetAtTime(1,this.app.sound.ctx.currentTime,.02))}async add(){let t=this.app,e=t.sound;if(this.busy||!this.on)return;if(this.layers.length>=6)return this.say("Six birds is a full nest. Remove one to add another.");if(t.finger)return this.say("Making loops needs a microphone.");if(this.busy=!0,!e.live&&!await t.micOn()){this.busy=!1;return}let n=e.ctx,s=this.len,r=this.t0+Math.ceil((n.currentTime-this.t0+this.spb*4)/s)*s;r-n.currentTime>this.spb*9&&(r=r-s/2),this.half=(r-this.t0)%s/s>.25;for(let m=4;m>0;m--){let u=r-m*this.spb;await this.until(u),e.tap(m===1?88:81,.1),this.say(`${m}\u2026`)}this.phones||e.dry.gain.setTargetAtTime(1e-4,r-.12,.03),await this.until(r-.02),e.record(),this.rec=r,this.say("Sing! Follow the sun: it beats in time."),await this.until(r+s);let a=e.take();this.rec=0,this.phones||e.dry.gain.setTargetAtTime(1,n.currentTime,.05),this.say("Tidying your notes\u2026");let o=Math.min(.25,(n.baseLatency||.01)+(n.outputLatency||.03)+.03),l=await this.tidy(a,o,this.half?s/2:0);if(this.busy=!1,!l){this.say("We didn\u2019t hear enough of a tune. Try again, a little louder.");return}z.made++;let c=tn();c.n++,c.s+=s*.7,z.sung+=s*.7,this.layers.push(l),z.nest=Math.max(z.nest||0,this.layers.length),ye();let h=qr();this.sound(l),this.panel(this.b),this.birds(),this.say(this.layers.length===1?"That\u2019s you, going round. Add another bird.":"Lovely. Another?"),h.length&&this.app.toast(`${h[0].name} has joined your flock.`)}until(t){let e=this.app.sound.ctx;return new Promise(n=>{let s=()=>e.currentTime>=t?n():setTimeout(s,Math.max(4,Math.min(60,(t-e.currentTime)*800)));s()})}async tidy(t,e,n){let s=this.app.sound,r=s.ctx.sampleRate,a=(this.key()%12+12)%12,o=[];new fs(r).push(t,y=>o.push({t:y.t-e,m:y.f0&&y.clear>.75?ps(y.f0):0,rms:y.rms}));let c=y=>this.mood.scale.includes(((y-a)%12+12)%12),h=y=>{let E=Math.round(y),S=9;for(let v=Math.floor(y)-2;v<=y+3;v++)c(v)&&Math.abs(v-y)<S&&(S=Math.abs(v-y),E=v);return E},m=[],u=null,f=0;for(let y of o){if(!y.m){u&&++f>6&&(u=null);continue}f=0,u&&(u.av+=(y.m-u.av)*.12);let E=h(y.m);!u||Math.abs(y.m-u.c)>.9&&++u.off>5?(u={t:y.t,e:y.t,ms:[],c:y.m,av:y.m,off:0},m.push(u)):Math.abs(y.m-u.c)<=.9&&(u.off=0),u.ms.push(y.m);let S=[...u.ms].sort((v,b)=>v-b);u.c=S[S.length>>1],u.e=y.t}let p=this.spb/4,_=m.filter(y=>y.e-y.t>.09).map(y=>({t:Math.max(0,y.t+(Math.round(y.t/p)*p-y.t)*.75),d:Math.max(.12,y.e-y.t),m:h(y.c),v:1}));if(!_.length||_.reduce((y,E)=>y+E.d,0)<1)return null;for(let y=0;y<_.length-1;y++)_[y].t+_[y].d>_[y+1].t&&(_[y].d=Math.max(.06,_[y+1].t-_[y].t));_.forEach(y=>y.t+=n);let d="mk"+Date.now(),x=(await s.learn(d,t)).segs.reduce((y,E)=>y+E.len,0)>.8?d:this.app.voiceKey,M={notes:_,key:x,pan:[0,-.35,.35,-.6,.6,.15][this.layers.length],gain:1};return M.pcm=this.wrap((await s.sing(x,{notes:_,voice:{seed:3+this.layers.length*9,vib:.1,scoop:.15}},this.len+.5+n)).pcm),M}async harmony(t){if(t.harm){let o=t.harm;return t.harm=null,o.h&&this.quiet(o),this.panel(this.b)}let e=this.app.sound,n=(this.key()%12+12)%12,s=[0,2,4,5,7,9,11],r=o=>{let l=0,c=o;for(;l<2;)c++,s.includes(((c-n)%12+12)%12)&&l++;return c};this.say("Finding the notes above yours\u2026");let a=t.notes.map(o=>({...o,m:r(o.m)}));t.harm={pan:-t.pan||.4,gain:1,pcm:this.wrap((await e.sing(t.key,{notes:a,voice:{seed:71,formant:1.04,detune:.05,late:.02}},this.len+.6)).pcm)},this.on&&(this.quiet({h:t.h}),t.h=null,this.sound(t)),this.panel(this.b),this.say("")}tick(t){let{world:e,sound:n}=this.app;if(e.show=.35,e.speed+=((this.on?6.5:3)-e.speed)*.04,!this.on)return{y:Math.sin(e.time*.6)*.5,level:0};let s=n.ctx.currentTime-this.t0,r=s/this.spb,a=r-Math.floor(r),o=(s%this.len+this.len)%this.len,l=.55*Math.exp(-a*4);this.layers.forEach((u,f)=>{let p=u.notes.find(d=>o>=d.t%this.len&&o<d.t%this.len+d.d),_=e.flock[4+f];_&&(_.want=p?1:0),p&&(l+=.12)}),[1,2,3].forEach(u=>e.flock[u].want=.6);let c=this.app.voice();if(this.rec&&c.on)return{y:Math.max(-3,Math.min(5,(c.m-(64+this.key()))*.4)),level:Math.min(1,l+.3),ribbon:1,stiff:12};let h=this.layers[this.layers.length-1],m=h&&h.notes.find(u=>o>=u.t%this.len&&o<u.t%this.len+u.d);return{y:m?(m.m-(64+this.key()))*.4:0,level:l,ribbon:m?1:0,stiff:6}}async export(){let t=this.app.sound.ctx.sampleRate,e=Math.round(this.len*t),n=new OfflineAudioContext(2,e*2+t*2,t),s=n.createGain();s.gain.value=.9;let r=n.createConvolver();r.buffer=this.app.sound.rev.buffer;let a=n.createGain();a.gain.value=.5,s.connect(n.destination),s.connect(a),a.connect(r),r.connect(n.destination);let o=(_,d)=>{let g=n.createBufferSource(),x=n.createBuffer(1,_.pcm.length,t);x.copyToChannel(_.pcm,0),g.buffer=x,g.loop=!0;let M=n.createGain();M.gain.value=(_.gain??1)*d;let y=n.createStereoPanner();y.pan.value=Math.max(-1,Math.min(1,_.pan||0)),g.connect(M),M.connect(y),y.connect(s),g.start(0),g.stop(this.len*2)};this.bed.forEach(_=>o(_,.42)),this.layers.forEach(_=>{o(_,.8),_.harm&&o(_.harm,.5)});let l=await n.startRendering(),c=l.getChannelData(0),h=l.getChannelData(1),m=.01;for(let _=0;_<c.length;_++)m=Math.max(m,Math.abs(c[_]),Math.abs(h[_]));let u=.92/m,f=new DataView(new ArrayBuffer(44+c.length*4)),p=(_,d)=>[...d].forEach((g,x)=>f.setUint8(_+x,g.charCodeAt(0)));p(0,"RIFF"),f.setUint32(4,36+c.length*4,!0),p(8,"WAVEfmt "),f.setUint32(16,16,!0),f.setUint16(20,1,!0),f.setUint16(22,2,!0),f.setUint32(24,t,!0),f.setUint32(28,t*4,!0),f.setUint16(32,4,!0),f.setUint16(34,16,!0),p(36,"data"),f.setUint32(40,c.length*4,!0);for(let _=0;_<c.length;_++)f.setInt16(44+_*4,Math.max(-1,Math.min(1,c[_]*u))*32767,!0),f.setInt16(46+_*4,Math.max(-1,Math.min(1,h[_]*u))*32767,!0);this.app.give(new Blob([f.buffer],{type:"audio/wav"}),"choirbird-loop.wav")}};async function uh(i,t){if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return null;let e=["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm"].find(g=>MediaRecorder.isTypeSupported(g));if(!e)return null;let{world:n,sound:s}=i;await s.wake();let r=720,a=1280,o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d"),c=kn[xi(t.song.id)],h=[n.W,n.H,n.r.getPixelRatio()];i.filming=!0,n.resize(r,a,1);let m=n.r.domElement;m.style.objectFit="cover";let u=s.ctx.createMediaStreamDestination();s.lim.connect(u);let f=o.captureStream(30);u.stream.getAudioTracks().forEach(g=>f.addTrack(g));let p=new MediaRecorder(f,{mimeType:e,videoBitsPerSecond:6e6,audioBitsPerSecond:16e4}),_=[];p.ondataavailable=g=>g.data.size&&_.push(g.data);let d=new Promise(g=>p.onstop=g);i.onframe=()=>{l.drawImage(m,0,0,r,a),l.fillStyle=c.paper,l.font="76px Caprasimo",l.textBaseline="alphabetic";let g=Vr(l,t.song.title,r-110),x=a-210-(g.length-1)*76;g.forEach((M,y)=>l.fillText(M,54,x+y*76)),l.font='600 32px "Hanken Grotesk Variable"',l.fillText(`${t.parts.some(M=>M.own)?"I sing the lead. A choir is behind me.":"Flown on Choirbird."}`,54,a-150),l.font="34px Caprasimo",l.fillText("choirbird.douzely.com",54,a-84)},p.start(500);try{await i.playConcert(t)}finally{p.state!=="inactive"&&p.stop(),await Promise.race([d,new Promise(g=>setTimeout(g,4e3))]),i.onframe=null,i.filming=!1;try{s.lim.disconnect(u)}catch{}n.resize(innerWidth,innerHeight,h[2])}return _.length?new Blob(_,{type:e.split(";")[0]}):null}var Fx=[-12,-10,-8,-5,-3,0,2,4,7,9,12],Nx=i=>{let t=2166136261;for(let e of i)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},wl=class{constructor(t,e=Ee()){this.app=t;let n=t.S.range||{lo:52,hi:71};this.mid=Math.round(n.lo+(n.hi-n.lo)*.45);let s=Math.min(8,Math.max(4,(n.hi-n.lo)*.34));this.deg=Fx.filter(r=>Math.abs(r)<=s),this.rnd=Nx("sky "+e),this.gates=[],this.seeds=[],this.k=Math.floor(this.deg.length/2),this.m=0,this.next=0,this.life=3,this.row=0,this.best=0,this.rings=0,this.perfect=0,this.caught=0,this.pts=0,this.stripes=1,this.full=0,this.state="off",this.sung=0}speedAt(t){return Math.min(17.5,8.6+t/145)}start(){let t=this.app.world;t.base=this.mid,t.show=0,t.setBars([]),t.noRun(),this.z0=t.z,this.laid=34,this.n=0,this.state="run",this.dist=0,this.place=0,this.ym=this.mid,t.setWorld(0);for(let e=0;e<7;e++)this.lay();return new Promise(e=>this.finish=e)}lay(){let t=this.speedAt(this.laid),e=this.laid<220,n=this.n%4===0&&this.n>0,s=t*(n?2.1:e?1.55:Math.max(.98,1.4-this.laid/3200)),r=this.laid+s,a=e?1:this.laid<700?2:3,o=0;do o=Math.round((this.rnd()*2-1)*(a+.49));while(o===0&&this.rnd()<.8||this.k+o<0||this.k+o>=this.deg.length);let l=this.k;this.k+=o;let c=this.mid+this.deg[this.k],h={at:r,m:c,i:this.n,r:Math.max(1.12,1.75-this.laid/2600),c:(this.deg[this.k]+9)/18,gone:0},m=this.mid+this.deg[l],u=n?5:4;for(let f=1;f<=u;f++){let p=f/(u+1),_=p*p*(3-2*p);this.seeds.push({at:this.laid+s*p,m:m+(c-m)*_,on:1})}this.gates.push(h),this.laid=r,this.n++}tick(t){if(this.state!=="run")return null;let{world:e,ui:n}=this.app,s=this.app.voice();this.dist=this.z0-e.z;let r=this.dist,a=0;if(s.on){let c=s.m;for(;c-this.mid>9.5;)c-=12;for(;c-this.mid<-9.5;)c+=12;this.ym+=(c-this.ym)*(1-Math.exp(-16*t)),a=.35+Math.min(.65,(s.rms||0)*7),this.sung+=t,this.quiet=0}else this.quiet=(this.quiet||0)+t,this.quiet>.35&&(this.ym=Math.max(this.mid-9,this.ym-t*2.6));for(;this.laid<r+95;)this.lay();e.speed+=(this.speedAt(r)-e.speed)*Math.min(1,t*1.5);for(let c of this.gates){if(!c.hit&&r>=c.at){c.hit=1;let h=Math.abs(this.ym-c.m),m=h*ll<c.r*1.02,u=Bi(c.c);if(m){c.ok=1,this.rings++,this.row++;let f=h<.6;f&&this.perfect++;let p=this.stripes;this.stripes=Math.min(5,1+Math.floor(this.row/3)),this.pts+=this.stripes+(f?1:0),e.burst(f?16:8,e.yOf(c.m),u),e.bloom(8+this.stripes*8,6),this.stripes===5&&p<5?(this.full++,n.pop("Full ribbon!",1)):f&&n.pop("Perfect"),this.row%12===0&&this.life<3&&(this.life++,n.lives(this.life),n.pop("A feather back",1)),this.app.finger&&this.app.sound.tap(c.m+12,.08)}else{this.life--,this.row=0,this.stripes=1,e.hit=1,n.lives(this.life),this.life?n.pop(this.ym<c.m?"Too low":"Too high"):n.pop("No feathers left",1);try{navigator.vibrate&&navigator.vibrate(40)}catch{}this.life||this.over()}}c.ok&&(c.gone=Math.min(1,c.gone+t*3))}for(let c of this.seeds)c.on&&r>=c.at-.3&&(c.on=0,Math.abs(this.ym-c.m)*ll<1.05&&(this.caught++,this.pts+=1));this.gates=this.gates.filter(c=>c.at>r-14),this.seeds=this.seeds.filter(c=>c.at>r-1&&c.on);for(let c=0;c<10;c++){let h=this.gates[c];h&&h.at<r+130?e.setGate(c,Ye(this.z0-h.at),e.yOf(h.m),this.z0-h.at,h.r,h.c,h.gone):e.setGate(c,0,0,0,0,0)}for(let c=0;c<90;c++){let h=this.seeds[c];h?e.setSeed(c,Ye(this.z0-h.at),e.yOf(h.m),this.z0-h.at,.3):e.setSeed(c,0,0,0,0)}let o=Math.floor(r/400)%4;o!==this.place&&(this.place=o,e.setWorld(o)),n.meters(r,this.pts);let l=this.gates.find(c=>!c.hit);return r<60&&l?n.hint(s.on?Math.abs(this.ym-l.m)<1.6?0:this.ym>l.m?-1:1:2,1):n.hint(9),{y:e.yOf(this.ym),level:a,eye:e.yOf(this.ym)*.5,stiff:14,ribbon:s.on?1:.25,stripes:this.stripes,rays:this.stripes>4?1:0}}over(){this.state="done";let t={far:Math.round(this.dist),rings:this.rings,perfect:this.perfect,caught:this.caught,pts:this.pts,full:this.full,secs:this.sung};setTimeout(()=>this.finish(t),900)}stop(){this.state==="run"&&(this.state="off",this.finish(null))}};var of=i=>i.slice().sort((t,e)=>t-e)[i.length>>1],lf=[{k:"acc",name:"Pitch",kind:"Pitch",up:1,show:i=>`${Math.round(i*100)}%`,what:"of your singing is in tune",fill:i=>(i-.2)/.75},{k:"agi",name:"Agility",kind:"Agility",up:0,show:i=>`${i.toFixed(2)} s`,what:"to land on a new note",fill:i=>(.75-i)/.65},{k:"ran",name:"Range",kind:"Range",up:1,show:i=>`${(i/12).toFixed(1)} octaves`,what:"from your lowest note to your highest",fill:i=>(i-6)/26},{k:"bre",name:"Breath",kind:"Breath",up:1,show:i=>`${i.toFixed(1)} s`,what:"is your longest sound on one breath",fill:i=>i/16},{k:"ste",name:"Steadiness",kind:"Breath",up:0,show:i=>`${Math.round(i*100)} cents`,what:"of drift on a long note (100 is one half step)",fill:i=>(.7-i)/.62}];function cf(i={}){let t=tn(),e=t.k||={};i.agi!==void 0&&(e.agi||=[]).push(+i.agi.toFixed(3)),i.ste!==void 0&&(e.ste||=[]).push(+i.ste.toFixed(3)),i.bre&&(e.bre=Math.max(e.bre||0,+i.bre.toFixed(1))),ye()}var Ux=(i,t)=>{let e=z.days[i];if(t==="acc")return e.acc?.length?e.acc.reduce((s,r)=>s+r,0)/e.acc.length:void 0;let n=e.k?.[t];return Array.isArray(n)?n.length?of(n):void 0:n};function hf(i){if(i==="ran")return z.range?{now:z.range.hi-z.range.lo,first:z.range.first?z.range.first.hi-z.range.first.lo:void 0,n:1}:{};let t=Object.keys(z.days).sort().map(n=>Ux(n,i)).filter(n=>n!==void 0);if(!t.length)return{};let e=t.slice(-5);return{now:i==="bre"?Math.max(...t):of(e),first:t.length>1?t[0]:void 0,n:t.length}}Ui();var Vi=i=>{let t=i.slice().sort((e,n)=>e-n);return t.length?t[t.length>>1]:void 0},uf=Math.PI*2,Ze=[{k:"hold",least:1.5,name:"Hold",c:"#e6403f",does:"Keep one note still",up:0,steps:[60,45,36,30,25,21,18,15,12,10],show:i=>`${Math.round(i)} cents`,what:"of wobble on a long note",gain:i=>`${Math.round(i)} cents steadier`,tip:"Listen first. Then hold the same note and fly through the rings."},{k:"land",least:.04,name:"Rings",c:"#f58a2c",does:"Jump to a new note fast",up:0,steps:[2.4,1.9,1.5,1.2,1,.85,.72,.62,.54,.47],show:i=>`${i.toFixed(2)} s`,what:"to reach a new note",gain:i=>`${i.toFixed(2)} s quicker`,tip:"Sing higher or lower until the bird is inside the ring. Then find the next one."},{k:"ear",least:2,name:"Echo",c:"#f2b72c",does:"Repeat what you hear",up:0,steps:[130,95,72,56,45,36,29,23,18,14],show:i=>`${Math.round(i)} cents`,what:"from the note, with no lines to help",gain:i=>`${Math.round(i)} cents closer`,tip:"Listen, then sing it back. There are no lines this time."},{k:"ran",least:.8,name:"Slide",c:"#1f9c90",does:"From your lowest to your highest",up:1,steps:[6,9,12,15,18,21,24,27,30,34],show:i=>`${(i/12).toFixed(1)} octaves`,what:"from low to high",gain:i=>`${Math.round(i)} half steps wider`,tip:"Slide down, then up, like a siren. Stop where it stops being comfortable."},{k:"bre",least:.25,name:"Glide",c:"#2b5f9e",does:"One long breath",up:1,steps:[3,4.5,6,8,10,12,14.5,17,20,24],show:i=>`${i.toFixed(1)} s`,what:"on one breath",gain:i=>`${i.toFixed(1)} s longer`,tip:"Breathe low, pick any easy note, and glide. Stop before it feels tight."}],dh=(i,t,e)=>t!==void 0&&e!==void 0&&(i.up?t-e:e-t)>=i.least,Yr=Object.fromEntries(Ze.map(i=>[i.k,i])),Wi=i=>z.tr?.[i]||[],fh=(i,t)=>t===void 0?0:i.steps.filter(e=>i.up?t>=e:t<=e).length,xs=i=>{let t=Wi(i.k).map(e=>e.v);return t.length?i.up?Math.max(...t):Math.min(...t):void 0},xn=i=>fh(Yr[i],xs(Yr[i])),Al=(i,t)=>{let e=fh(i,t);if(t===void 0)return 0;if(e>=10)return 1;let n=i.steps[e],s=e?i.steps[e-1]:i.up?0:n*1.8;return Math.max(0,Math.min(1,(t-s)/(n-s)))},df=(i,t)=>t===void 0?0:Math.max(.06,Math.min(1,(fh(i,t)+Al(i,t))/10)),ys=()=>Ze.every(i=>Wi(i.k).length),Ox=i=>{let t=Wi(i.k),e=Ee(),n=t.filter(r=>r.d!==e),s=n.length?n.filter(r=>r.d===n.at(-1).d):t.slice(-1);return s.length?Vi(s.map(r=>r.v)):void 0},Bx=i=>{let t=Wi(i.k);return t.length?Vi(t.filter(e=>e.d===t[0].d).slice(0,3).map(e=>e.v)):void 0};function kx(i,t){(z.tr||={})[i.k]||=[],z.tr[i.k].push({d:Ee(),v:+t.toFixed(3)}),z.tr[i.k]=z.tr[i.k].slice(-240),ye()}function ph(){if(!ys())return Ze.map(s=>s.k);let i=Math.floor(Date.now()/864e5),t=s=>Wi(s.k).length,e=Ze.slice().sort((s,r)=>xn(s.k)-xn(r.k)||t(s)-t(r)),n=[e[0].k,Ze[i%5].k,Ze[(i+2)%5].k,e[1].k];return[...new Set(n)].slice(0,3)}var pf=()=>Ze.some(i=>Wi(i.k).at(-1)?.d===Ee()),El=class{constructor(t,e){this.app=t,this.ks=e,this.off=!1,this.out=[],this.t=0,this.ivs=[]}hud(t,e=""){let n=document.getElementById("ui"),s=n.querySelector(".turn"),r=n.querySelector(".hint");s&&s.textContent!==t&&(s.textContent=t,s.classList.remove("enter"),s.offsetWidth,s.classList.add("enter")),r&&(r.textContent=e)}big(t){let e=document.querySelector("#ui .count");e&&e.textContent!==t&&(e.textContent=t)}bar(t){let e=document.querySelector("#ui .bar i");e&&(e.style.width=Math.max(0,Math.min(1,t))*100+"%")}frame(t){this.app.drive=e=>(this.t+=e,t(e)||{})}until(t,e=60){let n=this.t;return new Promise(s=>{let r=()=>{if(this.off)return s(null);let a=t();if(a||this.t-n>e)return s(a||null);setTimeout(r,30)};r()})}get mid(){let t=z.range||{lo:52,hi:71};return Math.round(t.lo+(t.hi-t.lo)*.42)}get span(){let t=z.range||{lo:52,hi:71};return Math.max(8,Math.min(16,t.hi-t.lo-3))}sing(t,e=.7){let n=this.app.sound,s=.05,r=t.map(a=>{let o={t:s,d:e,m:a,v:1};return s+=e,o});return n.sing("choir",{part:"guide",gain:1,pan:0,notes:r,voice:{seed:3,vowel:"aah",groups:2}},s+.4).then(a=>({q:a,len:s}))}good(t,e=1){let n=this.app.world,s=(t-this.mid+8)/18;n.wave(void 0,Math.max(0,Math.min(1,s)),e),n.burst(e>1?14:7,void 0,Bi(s)),n.bloom(14,4);try{navigator.vibrate?.(e>1?25:10)}catch{}}stop(){this.off=!0,this.app.sound.stop(.2)}async go(){let{app:t}=this,e=t.world;e.setBars([]),e.base=this.mid,e.show=0,e.noRun();for(let s=0;s<this.ks.length&&!this.off;s++){let r=Yr[this.ks[s]],a=Ox(r),o=xs(r),l=xn(r.k);if(document.querySelectorAll("#ui .dots i").forEach((u,f)=>u.className=f<s?"done":f===s?"now":""),e.setWorld([0,1,2,3][s%4]),t.flock([3,4,2,3,5][Ze.indexOf(r)]),e.base=this.mid,this.hud(r.name,r.tip),this.big(""),this.bar(0),this.idle(),await an(s?1500:2300),this.off)break;let c=await this[r.k](r);if(this.off)break;e.noRun(),e.setBars([]),this.idle();let h=0;if(c===void 0||Number.isNaN(c)){this.hud("Not quite enough","We didn\u2019t hear enough to measure. You can try it again later."),await an(1900),this.out.push({q:r,v:void 0,was:a});continue}t.finger||kx(r,c),h=t.finger?0:xn(r.k)-l;let m=a!==void 0&&(r.up?c-a:a-c);if(this.out.push({q:r,v:c,was:a,up:h,top:o}),this.big(""),this.hud(r.show(c),h&&l?`Level ${xn(r.k)}!`:m>=r.least?`${ff(r.gain(m))} than last time`:ff(r.what)),e.wave(void 0,.6,1.6),e.spin(0),h){e.bloom(60,20),l&&t.ui.pop(`Level ${xn(r.k)}`,1);for(let u=0;u<4;u++)e.burst(8,void 0)}t.sound.tap(this.mid+24,.08),t.sound.tap(this.mid+28,.07,t.sound.ctx.currentTime+.09),h&&t.sound.tap(this.mid+31,.07,t.sound.ctx.currentTime+.18),await an(2100)}if(this.off)return null;let n=tn();return n.n++,Ml("warm",1),ye(),this.out}idle(){this.goal=0;let t=this.app.world;this.frame(()=>(t.speed+=(8-t.speed)*.04,{y:Math.sin(this.t*1.2)*.6,level:.1,eye:.3,stiff:4,ribbon:.4,stripes:3}))}async hold(t){let e=this.app.world,n=this.app.sound,s=this.mid,r=Math.max(1.05,1.9-xn("hold")*.09),a=9,o=0,l=0,c=[],h=!0,m=0,u=0,f=!1;e.base=s;let p=await this.sing([s],1.6);if(n.play(p.q),this.hud("Listen","This is your note."),this.frame(d=>{let g=this.app.voice();if(this.goal=h?0:s,e.speed+=(a-e.speed)*.06,h)return{y:0,level:.3,eye:.3,stiff:6,ribbon:.6,stripes:2};let x=g.on?Oi(g.m,s):0;g.on&&Math.abs(x)<1.6?(o||(m=e.z),o+=d,l=0,o>.35&&c.push(x)):o&&(l+=d,l>.6&&o>1.8&&(f=!0),l>.6&&o<=1.8&&(o=0,c=[],u=0));for(let y=0;y<7;y++){let E=(o?m:e.z-6)-(y+1)*a,S=o&&e.z<E?Math.min(1,(E-e.z)/5):0;e.setGate(y,Ye(E),0,E,r,.35+y*.09,S)}return o>u+1&&(u++,this.good(s),this.big(`${u}`)),this.bar(o/6),o>=6&&(f=!0),this.app.ui.h=null,this.hud("Hold it",g.on?x>.5?"A little lower \u2193":x<-.5?"A little higher \u2191":"That\u2019s it. Keep it still.":"Sing the note you heard"),{y:e.yOf(s+x),level:g.on?.35+Math.min(.6,g.rms*7):0,eye:.3,stiff:11,ribbon:g.on?1:0,stripes:1+Math.min(4,u),rays:u>3?1:0}}),await an(p.len*1e3+250),h=!1,await this.until(()=>f,15),c.length<60)return;let _=c.reduce((d,g)=>d+g,0)/c.length;return Math.sqrt(c.reduce((d,g)=>d+(g-_)**2,0)/c.length)*100}async land(t){let e=this.app.world,n=this.mid,s=this.span,r=xn("land"),a=Math.max(.42,.85-r*.045),o=[0,.35,.1,.55,.25,.7,.4,0,.6].map(g=>Math.round(n-s*.28+g*s)),l=0,c=0,h=0,m=0,u=[],f=!1,p=0;e.base=n;let _=a*.62+.75,d=e.z-9;return this.hud("Rings","Get inside the ring"),this.frame(g=>{let x=this.app.voice(),M=o[l];this.goal=M,e.speed+=(7-e.speed)*.05,h+=g,m-=g,d=e.z-5.5;let y=x.on?Oi(x.m,M):0;return x.on&&m<=0&&Math.abs(y)<a?c+=g:c=Math.max(0,c-g*2),e.setGate(0,Ye(d),e.yOf(M),d,_*(1+.05*Math.sin(this.t*6))*(1-.25*Math.min(1,c/.16)),(M-n+s*.5)/s,0),c>.16&&(l&&u.push(Math.max(.1,h-.16)),this.good(M,u.length%3===0&&l?1.5:1),l&&h<.9&&this.app.ui.pop(h<.6?"Lightning":"Quick"),this.app.sound.tap(M+24,.05),m=.12,l++,c=0,h=0,p=0,this.big(`${o.length-l||""}`),l>=o.length&&(f=!0,l=o.length-1)),h>6&&(p++,u.push(6),h=0,l=Math.min(o.length-1,l+1),p>2&&(f=!0)),this.bar(l/o.length),this.app.ui.h=null,this.hud("Rings",x.on?Math.abs(y)<a?"Inside!":y>0?"Lower \u2193":"Higher \u2191":"Sing to move the bird"),{y:x.on?e.yOf(M+y):e.y*.985,level:x.on?.35+Math.min(.6,x.rms*7):0,eye:e.y*.35+.3,stiff:14,ribbon:x.on?1:0,stripes:1+Math.min(4,l>>1),rays:l>6?1:0}}),this.big(`${o.length}`),await this.until(()=>f,45),u.length>=4?Vi(u):void 0}async ear(t){let e=this.app.world,n=this.app.sound,s=this.mid,r=xn("ear"),a=[0,2,4,5,7,9],o=r<3?[[0],[0,4],[4,2,0],[0,2,4]]:r<6?[[0,4],[0,7,4],[5,4,0],[0,4,7,5]]:[[0,7,4],[2,5,9,7],[7,4,5,0],[0,9,7,2]],l=[],c=o.map(h=>this.sing(h.map(m=>s-3+m),.62));e.base=s;for(let h=0;h<o.length&&!this.off;h++){let m=o[h].map(b=>s-3+b),u=await c[h];e.setBars([]);let f=0,p=[],_=0,d=0,g=this.t,x=!1;this.big(""),this.hud("Listen",m.length===1?"One note":`${m.length} notes`),this.bar(h/o.length),n.play(u.q);let M=e.flock[1];if(this.frame(b=>{let C=this.app.voice();e.speed+=(7-e.speed)*.05;let T=this.t-g;if(f===0){let O=Math.min(m.length-1,Math.max(0,Math.floor((T-.05)/.62)));return M.want=1,M.dz=-1.5,M.dx=-1,M.hy=1,{y:-1.4,level:0,eye:.2,stiff:6,ribbon:0,stripes:1}}M.want=0,M.hy=M.dz=M.dx=void 0,f===1&&(C.on?(d+=b,_=0,p.push(C.m)):d&&(_+=b,p.at(-1)!==0&&p.push(0)),(d>m.length*.26&&_>.75||d>m.length*1.7)&&(x=!0));let I=p.length&&C.on?Math.round((C.m-s)/12)*12*(Math.abs(C.m-s)>9?1:0):0;return{y:C.on&&f===1?e.yOf(C.m-I):e.y*.98,level:C.on?.35+Math.min(.6,C.rms*7):0,eye:.3,stiff:11,ribbon:C.on?1:0,stripes:2+Math.min(3,h)}}),await an(u.len*1e3+220),f=1,this.goal=m,this.hud("Your turn","Sing it back"),await this.until(()=>x,9),this.off)return;f=2,this.goal=0;let y=zx(p,m);if(!y){this.hud("Too quiet","Next one"),await an(900);continue}l.push(...y.map(b=>Math.min(300,Math.abs(b)*100)));let E=Vi(y.map(b=>Math.abs(b)*100)),S=e.z-5;e.setBars(m.map((b,C)=>({z:S-C*4.2,len:3.4,y:e.yOf(b),c:(b-s+6)/14,fill:Math.abs(y[C])<.5?1:0})));let v=y.filter(b=>Math.abs(b)<.5).length;v===m.length?(this.good(s,1.7),e.spin(0),this.app.ui.pop(E<20?"Perfect ear":"All of them",E<20)):v&&this.good(s),this.hud(`${v} of ${m.length}`,E<25?"Right in the middle":`About ${Math.round(E)} cents away. 100 is one half step.`),e.speed=9,await an(1700)}return l.length>=3?Vi(l):void 0}async ran(t){let e=this.app.world,n=z.wide||z.range||{lo:52,hi:71},s=200,r=0,a=0,o=0,l=[],c=0,h=this.mid,m=0;e.base=this.mid;let u=[n.lo,n.hi];if(this.frame(f=>{let p=this.app.voice();if(e.speed+=(9-e.speed)*.05,p.on){if(o+=f,c=0,h=p.m,l.push(p.m),l.length>5&&l.shift(),l.length===5){let x=Math.max(...l),M=Math.min(...l);x-M<2.4&&(a===0?s=Math.min(s,x):r=Math.max(r,M))}}else l=[],c+=f;let _=e.z-6,d=a?u[1]:u[0];return e.setGate(0,Ye(_),e.yOf(d),_,1.5,a?.95:.05,0),(a?r>n.hi+.6:s<n.lo-.6)&&!(m&a+1)&&(m|=a+1,this.good(d,2),e.spin(0),this.app.ui.pop("New best",1)),this.big(p.on?fe(p.m):""),this.bar((a+Math.min(1,o/2.4))/2),{y:e.yOf(p.on?p.m:h+(this.mid-h)*.2),level:p.on?.35+Math.min(.6,p.rms*7):0,eye:e.y*.8+.3,stiff:9,ribbon:p.on?1:0,stripes:4}}),this.hud("Slide down","Start in the middle. The ring is your lowest note so far."),await this.until(()=>o>1&&c>.5,9),a=1,o=0,c=0,l=[],this.hud("Now slide up","Gently. The ring is your highest note so far."),await this.until(()=>o>1&&c>.5,9),!(this.off||s>150||!r||r-s<3)){if(!this.app.finger){z.wide={lo:Math.round(Math.min(n.lo,s)),hi:Math.round(Math.max(n.hi,r))};let f=z.range||n;z.range={...f,lo:Math.max(f.lo-1,Math.min(f.lo,Math.round(s))),hi:Math.min(f.hi+1,Math.max(f.hi,Math.round(r))),first:f.first||{lo:f.lo,hi:f.hi,at:Ee()}},ye()}return Math.min(44,r-s)}}async bre(t){let e=this.app.world,n=xs(t)||0,s=11,r=0,a=0,o=null,l=0,c=0,h=!1,m=!1;return e.base=this.mid,this.frame(u=>{let f=this.app.voice();if(e.speed+=((r?s:5)-e.speed)*.08,f.on?(r||(l=e.z,o=f.m),r+=u,a=0):r&&(a+=u,a>.3&&(r>1.2?h=!0:(r=0,c=0))),Math.floor(r)>c&&(c=Math.floor(r),c%2===0&&this.good(this.mid),this.big(`${c} s`),e.bloom(20,4)),n&&r>n&&!m&&(m=!0,this.good(this.mid,2),e.spin(0),this.app.ui.pop("New best",1)),n){let _=(r?l:e.z)-n*s;e.setGate(0,Ye(_),0,_,2.1,.8,m?Math.min(1,(r-n)*2):0)}return this.bar(r/Math.max(6,n*1.15)),r>40&&(h=!0),{y:r?Math.max(-1.5,Math.min(2,e.yOf(this.mid+Oi(f.on?f.m:o,o))*.6)):r?0:-2.6,level:f.on?.35+Math.min(.6,f.rms*7):0,eye:.2,stiff:6,ribbon:r?1:0,stripes:1+Math.min(4,Math.floor(r/2.5)),rays:r>8?1:0}}),this.hud("Breathe in\u2026",n?"The ring is your longest glide so far.":"Then one long, easy sound."),await an(1600),this.hud("Glide","Any note. Keep going while it\u2019s easy."),await this.until(()=>h,60),r>1.2?r-.02:void 0}},ff=i=>i[0].toUpperCase()+i.slice(1);function zx(i,t){let e=[],n=[],s=()=>{n.length>=7&&e.push(Vi(n.slice(Math.min(3,n.length>>2)))),n=[]};for(let m of i){if(!m){s();continue}n.length>4&&Math.abs(m-Vi(n.slice(-15)))>.75&&s(),n.push(m)}s();let r=i.filter(m=>m);if(r.length<t.length*8)return null;let a=(m,u)=>Oi(m,u);if(e.length<t.length){let m=r.length/t.length;return t.map((u,f)=>a(Vi(r.slice(Math.floor(f*m+m*.25),Math.floor(f*m+m*.85)+1)),u))}let o=e.length,l=t.length,c=Array.from({length:l+1},()=>new Float64Array(o+1).fill(1e9));c[0].fill(0);for(let m=1;m<=l;m++)for(let u=m;u<=o;u++)c[m][u]=Math.min(c[m][u-1],c[m-1][u-1]+Math.min(4,Math.abs(a(e[u-1],t[m-1]))));let h=[];for(let m=l,u=o;m>0;u--)(u===m||c[m][u]<c[m][u-1]-1e-9)&&(h.unshift(a(e[u-1],t[m-1])),m--);return h}function Tl(i={},t=260){let s=(h,m)=>{let u=-Math.PI/2+h/5*uf;return[130+Math.cos(u)*92*m,130+Math.sin(u)*92*m]},r=h=>Ze.map((m,u)=>s(u,Math.max(.07,h(m))).map(f=>f.toFixed(1)).join(" ")).join("L"),a=h=>df(h,i[h.k]??xs(h)),o=h=>df(h,Bx(h)),l=(h,m)=>{let u=a(h),f=-Math.PI/2+m/5*uf,p=.5,_=92*Math.max(.1,u),d=(g,x)=>`${(130+Math.cos(g)*x).toFixed(1)} ${(130+Math.sin(g)*x).toFixed(1)}`;return`<path class="petal" style="--d:${m*.09}s;transform-origin:130px 130px" fill="${h.c}" d="M130 130L${d(f-p,_)}A${_.toFixed(1)} ${_.toFixed(1)} 0 0 1 ${d(f+p,_)}Z"/>`},c=Ze.map((h,m)=>{let[u,f]=s(m,1.24);return`<text x="${u.toFixed(0)}" y="${(f+5).toFixed(0)}" text-anchor="middle">${h.name}</text>`}).join("");return`<svg class="wheel" viewBox="0 0 260 260" width="${t}" role="img" aria-label="${Ze.map(h=>`${h.name}, level ${xn(h.k)}`).join(". ")}">${[.2,.4,.6,.8,1].map(h=>`<circle cx="130" cy="130" r="${92*h}" fill="none" stroke="#33163a" stroke-opacity=".16"/>`).join("")}${Ze.map(l).join("")}${ys()&&Ze.some(h=>Wi(h.k).length>1)?`<path d="M${r(o)}Z" fill="none" stroke="#33163a" stroke-width="2" stroke-dasharray="4 4"/>`:""}<circle cx="130" cy="130" r="5" fill="#33163a"/>${c}</svg>`}function mh(i,t=120,e=34){let n=Wi(i.k).slice(-14).map(c=>c.v);if(n.length<2)return"";let s=n.map(c=>i.up?c:-c),r=Math.min(...s),a=Math.max(...s),o=c=>5+c/(n.length-1)*(t-10),l=c=>e-6-(c-r)/(a-r||1)*(e-12);return`<svg class="spark" viewBox="0 0 ${t} ${e}" width="${t}" height="${e}" aria-hidden="true"><path d="M${s.map((c,h)=>`${o(h).toFixed(1)} ${l(c).toFixed(1)}`).join("L")}" fill="none" stroke="${i.c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${o(s.length-1)}" cy="${l(s.at(-1)).toFixed(1)}" r="4.5" fill="#33163a"/></svg>`}var Cl=new URLSearchParams(location.search),zt=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},Ae=document.getElementById("ui"),Gx=document.getElementById("say"),Qr='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9.5" fill="#33163a"/><circle cx="10" cy="10" r="8" fill="#ffd05c"/><circle cx="10" cy="10" r="5.4" fill="#f98b3c"/><circle cx="10" cy="10" r="3" fill="#fff3d2"/></svg>',Hx='<svg viewBox="0 0 40 24" aria-hidden="true"><path class="a" d="M1 23a19 19 0 0 1 38 0z"/><path class="b" d="M6 23a14 14 0 0 1 28 0z"/><path class="c" d="M12 23a8 8 0 0 1 16 0z"/></svg>',xh=(i,t="")=>`<span class="suns ${t}" role="img" aria-label="${i} of 3 suns">${[1,2,3].map(e=>`<i class="${e<=i?"on":""}">${Hx}</i>`).join("")}</span>`,mf=(i,t="")=>{let e=An.indexOf(i);return`<span class="face ${t}" style="background-position:${e%5*25}% ${Math.floor(e/5)*25}%"></span>`},Gn=i=>Math.round(i).toLocaleString("en-GB"),ta='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg>',Te=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),gf=i=>fe(i).replace("\u266F"," sharp ").replace("\u266D"," flat "),Vx=Math.min(innerWidth,innerHeight)<700,tt=window.choirbird={S:z,size:8,voiceKey:"choir",drive:null,finger:null,world:new ol(document.getElementById("sky"),{pixel:Vx?1.6:1.75}),sound:new hl("./"),voice(){if(this.finger)return this.finger;let i=this.sound.now;return{on:i.on,m:i.m,rms:i.rms||0}}},{world:st,sound:At}=tt,vf=performance.now(),Jr=null;function xf(){if(Jr){Jr=null,document.getElementById("meter")?.remove();return}let i=document.createElement("div");i.id="meter",document.body.append(i);let t=[],e=0;Jr=n=>{if(t.push(n),t.length>180&&t.shift(),++e%20)return;let s=t.slice().sort((a,o)=>a-o),r=t.reduce((a,o)=>a+o,0)/t.length;i.textContent=`${Math.round(1e3/r)} pictures a second. Slowest ${Math.round(s[Math.floor(s.length*.98)])} ms. Detail ${st.r.getPixelRatio().toFixed(2)}`}}{let i=0,t=0;addEventListener("click",e=>{e.target.closest?.(".mark")&&(i=performance.now()-t<700?i+1:1,t=performance.now(),i===4&&(xf(),i=0))})}function Rl(i){let t=i-vf,e=Math.min(.05,t/1e3);if(vf=i,!document.hidden&&!(scrollY>innerHeight*1.05&&document.documentElement.classList.contains("out"))){let n=tt.drive&&tt.drive(e)||{};st.step(e,n),st.render(),tt.onframe&&tt.onframe(),tt.filming||st.pace(t),Jr&&Jr(t)}tt.manual||requestAnimationFrame(Rl)}addEventListener("resize",()=>st.resize(innerWidth,innerHeight,tt.filming?void 0:st.r.getPixelRatio()));tt.frame=Rl;function ai(){let i=ii(Tn.ode),t=st.z-14,e=3.7;st.base=(i.low+i.high)/2;let n=Math.min(90,i.mel.length);st.setBars(i.mel.slice(0,n).map(a=>({z:t-a.b*e,len:a.l*e-.6,y:st.yOf(a.m),c:rh(i,a.m)})));let s=i.beats,r=0;tt.drive=()=>{st.speed+=(6.4-st.speed)*.05;let a=(t-st.z)/e;for(;r<n&&a>i.mel[r].b+i.mel[r].l;)st.bar(r,1,0),st.tail<1&&r>0&&st.hideBar(r-1),r++;if(a>s+3){ai();return}let o=i.mel[Math.min(r,n-1)],l=a>=o.b&&r<n;return l&&st.bar(r,Math.min(1,(a-o.b)/o.l),1),{y:st.yOf(o.m),level:l?.45:0,eye:.3,stiff:6}}}var Wx=[5,0,2,6,1,4,3,2,0,5,3,1,4,6,2,5,0,3,1,4,6,2,5,0,3].map((i,t)=>({...An[0],id:"young"+t,body:vn[i],p1:"#fff1d3",p2:vn[(i+1)%7],p3:vn[(i+3)%7],crest:0,tail:[1,3][t%2],size:.86+t*37%10/60}));function Le(i){st.setRibbon(bl().c),st.setBird(0,Ks());let t=nf(25,Wx);st.flock.forEach((e,n)=>{n!==0&&(n<i?(e.on||(e.on=1,e.fresh=1),st.setBird(n,t[n-1])):e.on=0,e.want=0,e.hy=e.dz=e.dx=void 0)})}tt.flock=Le;var $x={yaw:.66,back:14.5,up:3.7,ahead:5.4,fov:46,lift:2.3,sunUp:96,sun:-.52,ease:2.2},ln=()=>innerHeight>innerWidth*1.05,ke=()=>{Ae.replaceChildren(),Ae.className="",tt.ui&&(tt.ui.hot=!1),st.side=0,st.pad=ln()?.26:.1,st.tail=1,Object.assign(st.shot,$x),st.stripes=5,st.rays=0,st.show=0,st.noRun()},ea=()=>{st.pad=ln()?.62:0,st.side=ln()?0:480,st.show=1,Object.assign(st.shot,ln()?{back:21,lift:.9,up:4.4,yaw:.9}:{back:19,up:4.4,lift:2.4,ahead:2})};tt.clear=ke;var yh=()=>{ln()&&(st.pad=.38,st.side=innerWidth*.2,st.shot.back=16.5)};function re(i,t=""){let e=zt(i);return t&&e.classList.add(t),Ae.append(e),e}tt.show=re;var Hn=()=>re('<a class="mark" href="#about">Choirbird</a>'),Pl=i=>{Gx.textContent=i};function Qs(i,t=4200){Ae.querySelectorAll(".toast").forEach(n=>n.remove());let e=re(`<div class="toast enter" role="status">${i}</div>`);setTimeout(()=>e.remove(),t)}tt.toast=Qs;var Vt=(i,t,e)=>{let n=t?i.querySelector(t):i;return n&&n.addEventListener("click",s=>{s.preventDefault(),e(s)}),n};tt.ui={turn(i){let t=Ae.querySelector(".turn");if(!t)return;let e=Ae.querySelector(".hint");i==="hear"?(t.textContent="Listen",e.textContent=""):(t.textContent="You sing",e.textContent=tt.finger?"Hold and slide your finger to steer":"Any sound works: hum, \u201Cla\u201D or \u201Caah\u201D"),this.h=null},hint(i,t){if(i===this.h)return;this.h=i;let e=Ae.querySelector(".hint");e&&(e.textContent=i===9?"":i===0?"That\u2019s it":i===2?tt.finger?"Hold your finger down to sing":"Sing to move on":i>0?t>2.5?"Higher \u2191":"A little higher \u2191":t>2.5?"Lower \u2193":"A little lower \u2193")},score(i){let t=Ae.querySelector(".pts b");if(!t||t.textContent===""+i)return;t.textContent=i;let e=t.parentNode;e.classList.remove("hop"),e.offsetWidth,e.classList.add("hop")},pop(i,t){Ae.querySelectorAll(".pop:not(.big)").forEach(a=>a.remove());let[e,n]=st.at(st.bx,st.y+1.2,st.z-1),s=re(`<div class="pop${t?" big":""}" aria-hidden="true">${i}</div>`),r=t?Math.min(210,innerWidth*.44):80;s.style.left=Math.max(r,Math.min(innerWidth-r,e))+"px",s.style.top=Math.max(t?170:120,n-30)+"px",setTimeout(()=>s.remove(),t?1500:900)},fever(i){!!i!=!!this.hot&&(this.hot=i,Ae.classList.toggle("fever",!!i))},lives(i){Ae.querySelectorAll(".lives i").forEach((t,e)=>t.classList.toggle("off",e>=i))},meters(i,t){let e=Ae.querySelector(".far");e&&(e.textContent=Math.round(i)+" m");let n=Ae.querySelector(".pts b");n&&n.textContent!==""+t&&(n.textContent=t)},progress(i){let t=Ae.querySelector(".bar i");t&&(t.style.width=i*100+"%")}};function gh(){ke(),Hn(),Le(5,1),ai(),st.pad=ln()?.62:.06,st.side=ln()?0:Math.min(620,innerWidth*.42),st.tail=.22,Object.assign(st.shot,ln()?{back:20,sunUp:34,lift:3.4,sun:-.3}:{}),Object.assign(st.cur,st.shot),document.documentElement.className="out",scrollTo(0,0)}var _h=()=>{document.documentElement.className="in",scrollTo(0,0)};async function tr(){try{return await At.listen(tt.fake),!0}catch(i){let t=i&&(i.name==="NotAllowedError"||i.name==="SecurityError");document.documentElement.className="in",ke(),Hn(),Qs(t?"The microphone is blocked for this page. Allow it in your browser\u2019s address bar, then try again, or play with your finger.":"We could not find a microphone. You can still play with your finger.",12e3),ai();let e=re('<div class="low enter"><h2>We need a microphone</h2><div class="row"><button class="go">Try again</button><button class="soft">Use my finger</button></div></div>');return Vt(e,".go",()=>$i(!1)),Vt(e,".soft",()=>$i(!0)),!1}}async function Xx(){if(tt.demo)return;await At.wake();let i=await(await fetch("voice/sample-2.mp3")).arrayBuffer(),t=await new Promise((n,s)=>At.ctx.decodeAudioData(i,n,s)),e=t.getChannelData(0).slice();await At.learn("demo",e,t.sampleRate),tt.demo=!0}var _s=(i,t=1e9)=>new Promise(e=>{let n=performance.now(),s=()=>{let r=i((performance.now()-n)/1e3);if(r||performance.now()-n>t*1e3)return e(r);setTimeout(s,40)};s()});async function $i(i){_h(),await At.wake();let t=At.choir().catch(()=>{});if(i)return Mf(),await t,z.range=z.range||{lo:61,hi:80},_i(Tn.twinkle,{first:!0});if(!await tr())return;ke(),Hn(),Le(1),st.setBars([]),st.base=57;let e=200,n=0,s=null,r=re('<div class="low"><div class="note"></div><h2 class="enter">Hum any note</h2><p class="hint"></p></div>'),a=r.querySelector(".note"),o=r.querySelector("h2"),l=r.querySelector(".hint"),c=(y,E="")=>{o.textContent=y,o.classList.remove("enter"),o.offsetWidth,o.classList.add("enter"),l.textContent=E,Pl(y+". "+E)},h=null,m=57,u=0;tt.drive=()=>{let y=tt.voice();st.speed+=((y.on?9:4)-st.speed)*.05,y.on?(h===null&&(h=y.m,st.base=y.m-1,st.y-=.5),m=y.m,a.textContent=fe(y.m)):a.textContent="";let E=st.yOf(h===null?st.base-2:y.on?y.m:m-2);return{y:Math.max(-4.5,E*(u>0?.62:1)),level:y.on?.4+Math.min(.6,y.rms*7):0,eye:st.y*.7+.6,stiff:10,ribbon:y.on?1:0}};let f=0,p=[];if(At.onframe=y=>{if(y.m){if(f+=.0107,p.push(y.m),p.length>7&&p.shift(),p.length===7&&y.clear>.8){let E=Math.max(...p),S=Math.min(...p);u===1&&E-S<2.2&&(e=Math.min(e,E)),u===2&&E-S<2.2&&(n=Math.max(n,S)),u===0&&(e=Math.min(e,E),n=Math.max(n,S))}}else p=[]},l.textContent="Lips closed, \u201Cmmm\u201D. Louder than you think.",At.record(),!await _s(()=>f>.9,14)&&(c("We can\u2019t hear you yet","Move closer to the microphone and hum a little louder."),await _s(()=>f>.9,25),f<=.9)){At.onframe=null,At.take(),At.deaf(),ke(),Hn(),ai();let y=re('<div class="low enter"><h2>It\u2019s very quiet here</h2><div class="row"><button class="go">Try again</button><button class="soft">Use my finger</button></div></div>');Vt(y,".go",()=>$i(!1)),Vt(y,".soft",()=>$i(!0)),Qs("No sound is reaching us. Check that the right microphone is chosen, or play with your finger.",12e3);return}c("You\u2019re flying","The bird goes where your voice goes."),await an(1900),u=1,f=0,c("Slide down","As low as is comfortable. No pushing."),await _s(()=>f>1.1,9),await _s(()=>!tt.voice().on,5),await an(250),u=2,f=0,c("Now slide up","Gently. Stop if it hurts."),await _s(()=>f>1.1,9),await _s(()=>!tt.voice().on,6),await an(250),At.take(),u=3,f=0,c("Now one long \u201Caaah\u201D","Breathe in, then hold it until the line is full.");let d=zt('<div class="ring"><i></i></div>');r.append(d),At.record(),await _s(()=>(d.firstChild.style.width=Math.min(100,f/3*100)+"%",f>3),16);let g=At.take();if(At.onframe=null,d.remove(),n-e<5){let y=h||57;e=Math.min(e,y-5),n=Math.max(n,y+7)}n-e>40&&(e=n-40),z.range={lo:Math.round(e),hi:Math.round(n),first:z.range?.first||{lo:Math.round(e),hi:Math.round(n),at:Ee()}},ye();let M=(await At.learn("me",g)).segs.reduce((y,E)=>y+E.len,0)>.7;M&&sh("me",g,At.ctx.sampleRate),await t,c("Shh. Listen.",""),a.remove(),u=4,await At.pause(),await qx(c,M),r.remove(),bf()}async function qx(i,t){let e=ii(Fd),n=fl(e,z.range),s=Ur(e,{shift:n,size:8});st.base=(e.low+e.high)/2+n,st.setWorld(xi("hello"));let r=[];Le(1);let a=s.parts.map(l=>At.sing(tt.voiceKey,l,s.total));for(let l of a)r.push(await l);i("This is your choir","It sings behind you."),Le(8,1);let o=new Hr(tt,{parts:r,sc:s,p:e,shift:n});tt.drive=l=>o.tick(l),await o.begin(),t&&(i("They need a lead singer","That\u2019s you."),await an(1800))}var yf=i=>{let t=i.lo+(i.hi-i.lo)*.42;return t<52?["a low voice","Choirs would sit you with the basses or baritones."]:t<57.5?["a middle voice","Choirs would sit you with the tenors or low altos."]:t<63?["a warm, higher voice","Choirs would sit you with the altos."]:["a high voice","Choirs would sit you with the sopranos."]};function _f(i){let n="";for(let s=36;s<=88;s++){let r=[1,3,6,8,10].includes(s%12),a=s>=i.lo&&s<=i.hi;n+=`<i class="${r?"b ":""}${a?"in":""}" style="--k:${Bi((s-i.lo)/Math.max(1,i.hi-i.lo))}"></i>`}return`<div class="keys" role="img" aria-label="Your range on a piano, from ${gf(i.lo)} to ${gf(i.hi)}">${n}</div>`}function bf(){ke(),Hn(),ea(),Le(8),ai();let i=z.range,t=yf(i),e=((i.hi-i.lo)/12).toFixed(1),n=re(`<section class="panel enter"><div class="scroll"><h2>You have ${t[0]}</h2>${_f(i)}<div class="ends"><span>${fe(i.lo)}</span><span>${e} octaves today</span><span>${fe(i.hi)}</span></div><p style="margin-top:16px">${t[1]} It\u2019s a first guess, and it will get better as you sing. Now five short games, about two minutes, to see what your voice can do today.</p><div class="row"><button class="go" style="background:var(--ink);color:var(--paper)">Start the five games</button></div><div class="row" style="margin-top:4px"><button class="soft sk">Skip to a song</button></div></div></section>`);Vt(n,".go",()=>js(Ze.map(s=>s.k),{first:!0})),Vt(n,".sk",()=>_i(Tn.twinkle,{first:!0}))}function Mf(){tt.finger={on:!1,m:60,rms:.09};let i=e=>{tt.finger.m=st.base+(innerHeight*.52-e)/(innerHeight*.034)},t=document.getElementById("sky");t.onpointerdown=e=>{i(e.clientY),tt.finger.on=!0,t.setPointerCapture(e.pointerId)},t.onpointermove=e=>tt.finger.on&&i(e.clientY),t.onpointerup=t.onpointercancel=()=>tt.finger.on=!1}var on=null;async function js(i=ph(),t={}){if(on||(await At.wake(),!tt.finger&&!At.live&&!await tr()))return;At.choir().catch(()=>{}),ke(),yh(),ln()||(st.side=420);let e=on=new El(tt,i);tt.trainer=e,At.sung=0,re(`<div class="top"><div class="lab"><div class="dots" aria-hidden="true">${i.map(()=>"<i></i>").join("")}</div><div class="bar" aria-hidden="true"><i></i></div></div><button class="x" aria-label="Leave the training">${ta}</button></div>`),re('<div class="count" aria-hidden="true"></div>'),re('<div class="low"><div class="turn"></div><div class="hint"></div></div>'),Vt(Ae,".x",()=>e.stop());let n=z.pts,s=await e.go();if(st.noRun(),st.setBars([]),on=null,!s)return At.stop(),en();let r=At.sung,a=tn();a.s+=r,z.sung+=r;let o=s.reduce((c,h)=>c+(h.up||0),0),l=Mh([["secs",r]],()=>{z.pts+=tt.finger?5:s.filter(c=>c.v!==void 0).length*12+o*25});l.got=z.pts-n,l.was=n;for(let c of l.found)await na(c);Sf(s,l,t)}tt.trainGo=js;function Sf(i,t,e={}){ke(),Hn(),ea(),Le(6),ai();let n=i.filter(l=>l.v!==void 0),s=Object.fromEntries(n.map(l=>[l.q.k,l.v])),r=n.length&&n.every(l=>l.was===void 0),a=n.filter(l=>dh(l.q,l.v,l.was)).length,o=re(`<section class="panel enter gains"><div class="scroll"><h2>${tt.finger?"Nice flying":r?"This is your voice today":a?`${a} of ${n.length} better than last time`:"About the same as last time"}</h2><p style="margin-top:8px">${tt.finger?"With a microphone, this page shows what your voice did.":r?"Come back tomorrow, and you will see it grow. The bigger the wing, the stronger the skill.":a?"The dashed line is where you began.":"That is normal. Voices grow over weeks, not in one day."}</p>
  ${tt.finger?"":Tl(s)}<div class="five">${i.map(({q:l,v:c,was:h,up:m})=>{let u=xn(l.k),f=c===void 0||h===void 0?0:l.up?c-h:h-c;return`<div class="gn" style="--c:${l.c}"><div><b>${l.name}</b><strong>${c===void 0?"Not heard":l.show(c)}</strong></div><p>${c===void 0?"Try it again in a quiet moment.":`${l.what}.${dh(l,c,h)?` <em>${l.gain(f)}.</em>`:""}`}</p><div class="lvl"><span>Level ${Math.max(1,u)}</span><div class="lb"><i style="--a:0;--u:${Al(l,xs(l)).toFixed(2)}"></i></div>${m&&h!==void 0?"<em>Level up!</em>":""}${mh(l)}</div></div>`}).join("")}</div>
  ${Il({win:{...t,suns:0}})}<div class="row"><button class="go a" style="background:var(--ink);color:var(--paper)">${e.first?"Fly my first song":"Fly a song"}</button><button class="go alt b">Train again</button></div><div class="row" style="margin-top:4px"><button class="soft c">Done</button></div></div></section>`);(a||r)&&Ef(o),Af(a+1),Vt(o,".a",()=>e.first?_i(Tn.twinkle,{first:!0}):_i(ia().song)),Vt(o,".b",()=>js(i.map(l=>l.q.k),e)),Vt(o,".c",()=>en("train"))}var wf=matchMedia("(prefers-reduced-motion:reduce)").matches;function Ef(i,t=26){if(wf)return;let e=zt('<div class="conf" aria-hidden="true"></div>'),n=["#e6403f","#f58a2c","#fbc740","#1f9c90","#2b5f9e"];for(let s=0;s<t;s++)e.append(zt(`<i style="left:${Math.random()*100}%;--c:${n[s%5]};--d:${(Math.random()*.9).toFixed(2)}s;--t:${(2+Math.random()*1.6).toFixed(2)}s;--x:${Math.round(Math.random()*120-60)}px;--r:${Math.round(Math.random()*720-360)}deg"></i>`));i.append(e),setTimeout(()=>e.remove(),5e3)}function Af(i=3){if(!At.ctx)return;let t=At.ctx.currentTime+.25;[72,76,79,84,88].slice(0,Math.min(5,2+i)).forEach((e,n)=>At.tap(e,.07,t+n*.09))}function Yx(i){wf||i.querySelectorAll("[data-n]").forEach(t=>{let e=+t.dataset.n,n=performance.now(),s=t.dataset.p||"",r=a=>{let o=Math.min(1,(a-n)/900),l=Math.round(e*(1-(1-o)**3));t.textContent=s+Gn(l)+(t.dataset.a||""),o<1&&t.isConnected&&requestAnimationFrame(r)};requestAnimationFrame(r)})}async function _i(i,t={}){if(on||(await At.wake(),!tt.finger&&!At.live&&!await tr()))return;At.choir().catch(()=>{}),ke(),st.setWorld(xi(i.id)),st.sparksOff=0;let e=z.songs[i.id]?.n>0,n=t.straight??!1;Le(Math.max(2,Math.min(5,2+z.records.length)));let s=on=new Gr(tt,i,{straight:n});tt.flight=s,yh(),re(`<div class="top"><div class="lab"><div class="t">${Te(i.title)}</div><div class="bar" aria-hidden="true"><i></i></div></div><div class="pts" aria-hidden="true">${Qr}<b>0</b></div><button class="x" aria-label="Leave this flight">${ta}</button></div>`);let r=re('<div class="low"><div class="turn">Ready</div><div class="hint">'+(t.first?"First hear the line. Then sing it back.":Te((i.level,i.skill)))+"</div></div>");Vt(Ae,".x",()=>{s.stop()}),tt.drive=p=>s.tick(p),st.speed=6,At.sung=0;let a=await s.start();if(tt.drive=()=>(st.speed+=(6-st.speed)*.04,{y:.5,level:0}),!a)return on=null,At.stop(),en();r.querySelector(".turn").textContent="Beautiful",r.querySelector(".hint").textContent="Your flock is learning it\u2026";let o=null,l=s.sc.total;tt.finger||(await At.learn("take",a.pcm)).segs.reduce((_,d)=>_+d.len,0)>1.2&&(o=a.pcm),await s.ready;let c=s.sc.parts.filter(p=>p.part==="melody"),h=[];o&&h.push(await At.lead("take",c[0],c[0].notes.map((p,_)=>a.sheet.src[_]||null),l));for(let p of o?c.slice(1,2):c.slice(0,2)){let _=await At.sing("choir",p,l);o&&(_.gain*=.62),h.push(_)}let m=[...h,...s.parts],u=At.sung,f=Sh(i,a,u,o);on=null,tt.last={parts:m,sc:s.sc,p:s.p,shift:s.shift,song:i,acc:a.acc,win:f},await bh(tt.last);for(let p of f.found)await na(p);Kr(tt.last,t)}async function bh(i,t={}){ke(),ln()?st.pad=.34:st.side=innerWidth*.2,await At.pause(),st.setWorld(xi(i.song.id)),st.base=(i.p.low+i.p.high)/2+i.shift,Le(i.parts.length);let e=new Hr(tt,i);tt.concert=e;let n=i.parts.some(r=>r.own),s=re(`<div class="low enter"><h2>${Te(i.song.title)}</h2><p>${n?"You sing the lead. A choir of "+(i.parts.length-1)+" parts is behind you.":"Sung by your choir, in "+i.parts.length+" parts"}</p></div>`);re(`<div class="top"><button class="x" aria-label="Skip the concert">${ta}</button></div>`),Vt(Ae,".x",()=>e.skip()),Pl("The choir is singing "+i.song.title),tt.drive=r=>e.tick(r),await e.begin()}tt.playConcert=bh;tt.ui.asleep=i=>{let t=Ae.querySelector(".hearme");if(!i)return t&&t.remove();if(t)return;let e=re('<button class="go hearme enter">Tap to hear it</button>');e.onclick=()=>{At.ctx.resume().catch(()=>{}),At.run(1500).then(n=>n&&e.remove())},Pl("Tap to hear the choir")};function Mh(i,t){let e=z.pts,n=Js();t();let s=[];for(let[a,o,l]of i)o&&s.push(...Ml(a,o,l));let r=qr();return ye(),{got:z.pts-e,was:e,done:s,found:r,up:Gi(z.pts)>Gi(e)?Gi(z.pts):0,opened:ki.find(a=>a.need>n&&a.need<=Js())}}function Sh(i,t,e,n){let s=t.acc,r=tn();tt.finger||cf(t.skill),r.n++,r.s+=e,tt.finger||r.acc.push(+s.toFixed(3)),z.sung+=e;let a=z.songs[i.id]||={n:0,best:0},o=Hi(i.id),l=a.gold,c=Mh([["song",i.level?1:0],["warm",i.level?0:1],["perfect",t.tally[2]],["ribbon",t.full],["acc",i.level?Math.round(s*100):0,!0],["secs",e]],()=>{a.n++,a.last=Ee(),a.best=Math.max(a.best,s),i.level&&t.straight&&s>=.85&&(a.gold=1),z.full+=t.full,z.pts+=t.pts+(i.level?15*(Hi(i.id)-o):0)}),h=Date.now().toString(36);if(i.level&&(z.records.unshift({id:h,song:i.id,at:Ee(),acc:+s.toFixed(3)}),z.records=z.records.slice(0,200)),!tt.finger){let m=Gd(h,i,t);if(tt.labPick=null,m){let u=At.ctx.sampleRate;Nd("x"+h,{trace:t.sheet.trace.filter(f=>f[0]<45),notes:t.sheet.notes.filter(f=>f[0]<45)}),(n||t.pcm)&&sh("r"+h,(n||t.pcm).slice(0,u*45),u),i.level&&!z.firstVoice&&(z.firstVoice="r"+h),Od(z.flights.slice(12).concat(m.gone).flatMap(f=>["r"+f.id,"x"+f.id]).filter(f=>f!==z.firstVoice))}}return ye(),{...c,suns:Hi(i.id),gold:a.gold&&!l}}function na(i){return new Promise(t=>{ke(),Hn(),st.setBars([]),st.show=0,Le(1),st.setBird(0,i),st.pad=ln()?.36:.05,st.side=ln()?0:innerWidth*.3,Object.assign(st.shot,{yaw:1.15,back:7.6,up:1.5,ahead:.2,lift:.4,fov:42,sunUp:60,sun:-.8,ease:3});let e=st.time;tt.drive=()=>{st.speed+=(8-st.speed)*.05;let r=st.time-e;return{y:Math.max(0,5-r*5)+Math.sin(r*1.4)*.5,level:.25,eye:0,rays:1,stiff:5,ribbon:1}};let n=re(`<div class="low enter"><p class="kick">A new bird for your flock</p><h2>${Te(i.name)}</h2><p>${Te(i.note)}</p><div class="row"><button class="go">Welcome in</button><button class="soft">Let it lead the flock</button></div></div>`);Pl(i.name+" has joined your flock");let s=()=>{Le(3),t()};Vt(n,".go",s),Vt(n,".soft",()=>{z.lead=i.id,ye(),s()})})}tt.meet=na;var vh=i=>{let t=Gi(i),e=_l(t),n=_l(t+1);return{l:t,u:(i-e)/(n-e),left:n-i}};function Il(i){let t=i.win;if(!t)return"";let e=vh(z.pts),n=vh(t.was),s=t.up&&ds.filter(r=>r.level>Gi(t.was)&&r.level<=t.up).pop();return`<div class="win">${t.suns?xh(t.suns,"big"):""}<div class="gain">${Qr}<b data-n="${t.got}" data-p="+">+${Gn(t.got)}</b><span>${t.up?`Level ${t.up}: ${ch(t.up)}`:`${Gn(e.left)} to level ${e.l+1}`}</span></div><div class="lb"><i style="--a:${n.l===e.l?n.u:0};--u:${e.u}"></i></div>${[t.gold&&"A gold record. The sleeve is now printed in gold.",s&&`New ribbon: ${s.name}. Find it under Flock.`,t.opened&&`${kn[t.opened.w].name} is open: ${t.opened.songs.length} new songs.`,...t.done.map(r=>`Goal done: ${r.t}. 60 seeds.`)].filter(Boolean).map(r=>`<p class="ok">${r}</p>`).join("")}</div>`}var Zx=i=>i>.9?"Nearly every note, right in the middle.":i>.75?"Most notes landed right on the line.":i>.55?"More than half the notes landed. The next flight will be steadier.":"You got all the way through. Try it once more, slower inside your head.";function Kr(i,t){ke(),st.show=0,Le(5),ai();let e=new Date,n=e.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),s=ml(900,i.song,{birds:6,gold:z.songs[i.song.id]?.gold,foot:tt.finger?"Choirbird":z.name?`Sung by ${z.name}`:"One voice and a choir",foot2:n}),r=re(`<section class="end"><div class="disc"></div><div class="txt"><h2>${Te(i.song.title)}</h2><p>${tt.finger?"You flew the whole song. With a microphone, you would sing the lead.":`<b data-n="${Math.round(i.acc*100)}" data-a="% in tune.">${Math.round(i.acc*100)}% in tune.</b> ${Zx(i.acc)}`}</p>${Il(i)}<div class="row"><button class="go">${tt.finger?"Choose another song":"Save my video"}</button></div><div class="row" style="margin-top:6px"><button class="soft again">Hear it again</button>${tt.finger?"":'<button class="soft lb1">See every note</button>'}${tt.finger?"":'<button class="soft save">Save the sleeve</button>'}<button class="soft next">${t.first?"See all the songs":"Done"}</button></div></div></section>`);r.querySelector(".disc").append(s),i.seen||(i.seen=1,Ef(r),Af(i.win?.suns||1),Yx(r)),Vt(r,".next",()=>en("fly")),Vt(r,".lb1",()=>zi(tt)),Vt(r,".again",async()=>{At.wake();try{await bh(i)}catch(a){console.error(a)}Kr(i,t)}),Vt(r,".save",()=>s.toBlob(a=>wh(a,`choirbird-${i.song.id}.png`),"image/png")),Vt(r,".go",()=>tt.finger?en():Jx(i,t))}async function wh(i,t){let e=new File([i],t,{type:i.type});try{if(navigator.canShare&&navigator.canShare({files:[e]})&&matchMedia("(pointer:coarse)").matches){await navigator.share({files:[e]});return}}catch(s){if(s.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(i),n.download=t,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),6e4)}tt.give=wh;Cl.has("test")&&(window.__clip=i=>uh(tt,i),window.__parts=async(i,t=8)=>{let e=ii(i),n=fl(e,z.range),s=Ur(e,{shift:n,size:t,bpm:i.bpm}),r=[];for(let a of s.parts)r.push(await At.sing(tt.voiceKey,a,s.total));return{parts:r,sc:s,p:e,shift:n,song:i,acc:.8,win:null}});async function Jx(i,t){let e;try{e=await uh(tt,i)}catch(n){console.error(n)}if(e){Kr(i,t);let n=re('<div class="toast enter">Your video is ready. <button class="soft" style="padding:4px 0 4px 10px;min-height:0">Save or share it</button></div>');Vt(n,"button",()=>{wh(e,`choirbird-${i.song.id}.${e.type.includes("mp4")?"mp4":"webm"}`),n.remove()})}else Kr(i,t),Qs("This browser can\u2019t make videos. You can save the sleeve instead.")}var ia=()=>{let i=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),t=Br.filter(s=>hh(s.id)),e=new Date,n=e.getMonth()===11&&e.getDate()>10&&e.getDate()<27?["silent","jingle","deck","wenceslas"][i%4]:e.getMonth()===11&&e.getDate()>26||e.getMonth()===0&&e.getDate()<3?"auld":null;return{warm:zn[i%zn.length],song:n?Tn[n]:t[i%t.length]}};tt.pick=ia;var Kx={},Eh=i=>{let t=document.createElement("canvas"),e=z.songs[i.id]?.gold,n=Kx[i.id+(e?"*":"")]||=ml(320,i,{gold:e});return t.width=t.height=320,t.getContext("2d").drawImage(n,0,0),t},Zr="train";function en(i){_h(),typeof i=="string"&&(Zr=i),ke(),Ae.classList.add("home"),Hn(),Zr!=="make"&&tt.maker&&tt.maker.halt(),Zr!=="make"&&(Le(Math.min(9,Math.max(3,Object.keys(z.birds).length))),ai(),st.setWorld(xi(ia().song.id)));let t=re('<section class="panel"><div class="scroll"></div><nav class="tabs" aria-label="Main"><button data-t="train">Train</button><button data-t="fly">Songs</button><button data-t="flock">Flock</button><button data-t="make">Make</button><button data-t="you">Me</button></nav></section>'),e=t.querySelector(".scroll");t.querySelectorAll("nav button").forEach(n=>{n.setAttribute("aria-current",n.dataset.t===Zr),n.onclick=()=>en(n.dataset.t)}),ea(),{train:jx,fly:ty,flock:ny,make:cy,you:ly}[Zr](e)}tt.home=en;tt.lab=i=>zi(tt,i);function jx(i){let t=vh(z.pts),e=dl(),n=pf(),s=ph(),r=[...Array(7)].map((c,h)=>{let m=new Date;return m.setDate(m.getDate()-6+h),[z.days[Ee(m)]?.n>0,"SMTWTFS"[m.getDay()],h===6]});i.append(zt(`<div class="lev"><div class="no">${t.l}</div><div><b>${ch(t.l)}</b><span>${Qr} ${Gn(z.pts)} seeds, ${Gn(t.left)} to level ${t.l+1}</span><div class="lb"><i style="--a:${t.u};--u:${t.u}"></i></div></div></div>`));let a=zt(`<div class="voice"><h2>${ys()?n?"Your voice today":"Your voice is waiting":"What can your voice do?"}</h2>${Tl()}<button class="go">${ys()?n?"Train three more":`Today\u2019s training: ${s.map(c=>Yr[c].name).join(", ")}`:"Start the five games"}</button><p>${ys()?"Five wings, five skills. Train one and watch it grow.":"Five short games, two minutes. No song. Then you see your five skills."}</p><div class="week" role="img" aria-label="${e} days in a row">${r.map(([c,h,m])=>`<i class="${c?"on":""}${m?" t":""}"><b>${h}</b></i>`).join("")}<span>${e>1?`${e} days in a row`:e?"Day one. See you tomorrow.":"Sing today to start a run"}</span></div></div>`);Vt(a,".go",()=>js(s)),i.append(a);let o=zt('<div class="games"></div>');Ze.forEach(c=>{let h=xs(c),m=zt(`<button style="--c:${c.c}"><b>${c.name}</b><span>${c.does}</span><em>${h===void 0?"New":`Level ${Math.max(1,xn(c.k))}`}</em>${h===void 0?"":`<strong>${c.show(h)}</strong>${mh(c,110,30)}`}<div class="lb"><i style="--a:0;--u:${Al(c,h).toFixed(2)}"></i></div></button>`);m.onclick=()=>js([c.k]),o.append(m)}),i.append(o);let l=zt(`<div class="skyrun"><div><h2>Sky Run</h2><p>${z.far?`Your best is ${Gn(z.far)} m. Today\u2019s sky is ready.`:"Steer through the rings with your voice. How far can you get?"}</p><button class="go">Fly the run</button></div></div>`);Vt(l,".go",()=>Ah()),i.append(l),i.append(zt("<h3>Today\u2019s goals</h3>")),i.append(Qx())}var Qx=()=>zt(`<ul class="goals">${yl().map(i=>`<li class="${i.done?"done":""}"><i style="--p:${Math.min(1,i.v/i.n)}"></i><span>${i.t}</span><em>${i.done?"+60":i.n>1?i.d?`${Math.floor(i.v/i.d)}/${i.n/i.d}`:`${i.v}${i.u||""}/${i.n}${i.u||""}`:""}</em></li>`).join("")}</ul>`);function ty(i){let t=ia(),e=dl(),n=z.days[Ee()]?.n||0;i.append(zt(`<div><h2>${n?"Fly again?":"Today\u2019s song"}</h2><p style="margin-top:6px">${e>1?`${e} days of singing. Two rest days a week are free: voices need them.`:"You hear a line, then you sing it. The bird waits for you."}</p></div>`));let s=zt(`<div class="today"><div class="cv"></div><div><h2>${Te(t.song.title)}</h2><p>${Te(t.song.skill)}</p><button class="go">Start</button></div></div>`);s.querySelector(".cv").append(Eh(t.song)),Vt(s,".go",()=>_i(t.song)),i.append(s),i.append(ey()),i.append(zt("<div><h3>Longer exercises</h3><p>Runs, leaps and long notes, flown like a song.</p></div>"));for(let r of["Agility","Range","Breath","Pitch"]){i.append(zt(`<h4>${r}</h4>`));let a=zt('<div class="warm"></div>');zn.filter(o=>o.kind===r).forEach(o=>{let l=z.songs[o.id],c=zt(`<button><b>${o.title}</b><span>${o.skill}</span>${l?`<i>${Math.round(l.best*100)}%</i>`:""}</button>`);c.onclick=()=>jr(o),a.append(c)}),i.append(a)}}function ey(){let i=Js(),t=ia().song.id,e=zt(`<div class="jour"><h3>Your journey</h3><p>Every song has three suns: one for landing it, one at 65% in tune and one at 85%. You have ${i} of 51.</p></div>`);return ki.forEach((n,s)=>{let r=kn[n.w],a=i>=n.need,o=148,l=n.songs.length,c=l*o+30,h=p=>50+Math.sin(p*1.6+s*1.9+.6)*20,m=`M${h(-1)*4} ${-o+78}`;for(let p=0;p<=l;p++)m+=`C${h(p-1)*4} ${(p-1)*o+78+o*.5} ${h(p)*4} ${p*o+78-o*.5} ${h(p)*4} ${p*o+78}`;let u=zt(`<section class="place" style="--bg:${r.strata[0]};--bg2:${r.shade};--pp:${r.paper}"><header><h3>${r.name}</h3><span>${a?`${n.songs.reduce((p,_)=>p+Hi(_),0)} of ${l*3} suns`:`Opens at ${n.need} suns, ${n.need-i} to go`}</span></header><div class="path" style="height:${c}px"><svg viewBox="0 0 400 ${c}" preserveAspectRatio="none" aria-hidden="true">${bl().c.map((p,_)=>`<path d="${m}" transform="translate(${(_-2)*6} 0)" fill="none" stroke="${p}" stroke-width="6.4"/>`).join("")}</svg></div></section>`),f=u.querySelector(".path");n.songs.forEach((p,_)=>{let d=Tn[p],g=hh(p)||t===p,x=Hi(p),M=zt(`<button class="stop${g?"":" shut"}${h(_)<50?" r":" l"}" style="left:${h(_)}%;top:${_*o+22}px"><span class="tx"><b>${Te(d.title)}</b>${g?xh(x):"<em>Closed</em>"}</span></button>`);M.prepend(Eh(d)),M.setAttribute("aria-label",`${d.title}, ${g?x+" of 3 suns":"closed"}`),M.onclick=()=>g?ry(d):Qs(`${r.name} opens at ${n.need} suns. You have ${i}.`),f.append(M)}),e.append(u)}),e}function ny(i){let t=An.filter(l=>Xr(l.id)).length,e=Ks();i.append(zt(`<div><h2>${t} of ${An.length} birds</h2><p style="margin-top:6px">Each bird has its own way of being found. Tap one to see how.</p></div>`));let n=zt('<div class="stage" aria-live="polite"></div>'),s=zt('<div class="birds"></div>');i.append(n,s);let r=()=>{let l=e,c=Xr(l.id),h=z.flock.includes(l.id),m=Ks()===l;n.innerHTML=`${mf(l,c?"":"no")}<div><h3>${c?Te(l.name):"Not found yet"}</h3><p>${c?Te(l.note):`${Te(l.how)}. ${rf(l.id)}`}</p>${c?`<div class="row">${m?'<b class="is">Leads your flock</b>':`<button class="soft ld">Let it lead</button><button class="soft jn">${h?"Leave it at home":"Fly with me"}</button>`}</div>`:""}</div>`,Vt(n,".ld",()=>{z.lead=l.id,ye(),Le(9),r()}),Vt(n,".jn",()=>{h?z.flock=z.flock.filter(u=>u!==l.id):z.flock=[l.id,...z.flock].slice(0,7),ye(),Le(9),r()}),s.innerHTML="",An.forEach(u=>{let f=Xr(u.id),p=zt(`<button class="${u===e?"sel":""}${z.flock.includes(u.id)||Ks()===u?" in":""}" aria-label="${f?Te(u.name):"Not found yet. "+Te(u.how)}">${mf(u,f?"":"no")}</button>`);p.onclick=()=>{e=u,r(),n.scrollIntoView({block:"nearest",behavior:"smooth"})},s.append(p)})};r(),i.append(zt("<h3>Your ribbon</h3>"));let a=zt('<div class="ribs" role="radiogroup" aria-label="Ribbon"></div>'),o=Gi(z.pts);ds.forEach((l,c)=>{let h=l.level<=o,m=zt(`<button role="radio" aria-checked="${bl()===l}" ${h?"":"disabled"}><i style="background:linear-gradient(${l.c.map((u,f)=>`${u} 0 ${(f+1)*20}%`).join(",")})"></i><b>${l.name}</b><span>${h?"":"Level "+l.level}</span></button>`);m.onclick=()=>{z.rib=c,ye(),Le(9),a.querySelectorAll("button").forEach((u,f)=>u.setAttribute("aria-checked",f===c))},a.append(m)}),i.append(a)}var iy='<i><svg viewBox="0 0 14 26"><path d="M7 25V6M7 1c5 5 6 12 0 19C1 13 2 6 7 1z"/></svg></i>';async function Ah(){if(on||(await At.wake(),!tt.finger&&!At.live&&!await tr()))return;ke(),Le(Math.min(4,Math.max(2,Object.keys(z.birds).length))),st.pad=ln()?.12:.02,st.side=innerWidth*(ln()?.24:.2),Object.assign(st.shot,{yaw:.42,back:15.5,up:2.4,ahead:7.5,fov:50,lift:1.1,ease:2.2,sunUp:90,sun:-.36});let i=on=new wl(tt);tt.run=i,re(`<div class="top"><div class="lab"><div class="t far">0 m</div><div class="lives" role="img" aria-label="Feathers left">${iy.repeat(3)}</div></div><div class="pts" aria-hidden="true">${Qr}<b>0</b></div><button class="x" aria-label="Stop the run">${ta}</button></div>`),re(`<div class="low"><div class="turn">Sky Run</div><div class="hint">${tt.finger?"Hold and slide your finger to fly through the rings":"Sing higher to rise, lower to sink. Fly through the rings."}</div></div>`),Vt(Ae,".x",()=>i.stop()),tt.ui.h=null,At.sung=0;let t=i.start();tt.drive=o=>i.tick(o),setTimeout(()=>Ae.querySelector(".turn")?.classList.add("gone"),3600);let e=await t;if(on=null,tt.drive=()=>(st.speed+=(5-st.speed)*.04,{y:-1,level:0}),!e)return en();let n=e.far>z.far,s=z.far,r=tn();r.n++,r.s+=e.secs,z.sung+=e.secs;let a=Mh([["run",1],["rings",e.rings],["seeds",e.caught],["ribbon",e.full],["perfect",e.perfect],["secs",e.secs]],()=>{z.far=Math.max(z.far,e.far),z.full+=e.full,z.pts+=e.pts+Math.round(e.far/20)});for(let o of a.found)await na(o);sy(e,a,n,s)}tt.skyrun=Ah;function sy(i,t,e,n){ke(),Hn(),ea(),Le(5),ai();let s=(z.days[Ee()]?.s||0)>1200,r=re(`<section class="panel enter"><div class="scroll"><h2>${Gn(i.far)} metres</h2><p style="margin-top:8px">${e?n?`Your best yet. The old one was ${Gn(n)} m.`:"Your first mark in the sky.":`Your best is ${Gn(z.far)} m.`} ${i.rings} ${i.rings===1?"ring":"rings"}, ${i.perfect} right through the middle.</p>${Il({win:{...t,suns:0}})}<div class="row"><button class="go a" style="background:var(--ink);color:var(--paper)">Fly again</button><button class="go alt sh">Challenge a friend</button></div><div class="row" style="margin-top:4px"><button class="soft c">Done</button></div><p style="margin-top:14px">${s?"You have sung for more than 20 minutes today. Give your voice a rest now.":"Everyone gets the same sky each day, moved to fit their own voice."}</p></div></section>`);Vt(r,".a",()=>Ah()),Vt(r,".c",()=>en()),Vt(r,".sh",async()=>{let a=`I flew ${Gn(i.far)} metres in today\u2019s Choirbird sky, steering with my voice. Your turn:`,o="https://choirbird.douzely.com/";try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({text:a,url:o}):(await navigator.clipboard.writeText(a+" "+o),Qs("Copied. Paste it to a friend."))}catch{}})}function ry(i){let t=z.songs[i.id];if(!t)return _i(i);ke(),Hn();let e=re(`<section class="end"><div class="disc"></div><div class="txt"><h2>${Te(i.title)}</h2><p>${Te(i.from)}. ${Te(i.skill)}. Your best so far is ${Math.round(t.best*100)}% in tune.</p>${xh(Hi(i.id),"big")}<p>${t.gold?"You have the gold record for this one.":"For a gold record, fly it straight through and stay 85% in tune."}</p><div class="row"><button class="go a">Fly it line by line</button></div><div class="row" style="margin-top:12px"><button class="go alt b">${t.gold?"Fly it straight through":"Go for gold"}</button></div><div class="row" style="margin-top:4px"><button class="soft c">Back</button></div></div></section>`);e.querySelector(".disc").append(ml(700,i,{birds:4,gold:t.gold})),Vt(e,".a",()=>_i(i)),Vt(e,".b",()=>_i(i,{straight:!0})),Vt(e,".c",()=>en())}async function jr(i,t){if(on||(await At.wake(),!tt.finger&&!At.live&&!await tr()))return;At.choir().catch(()=>{}),ke(),st.setWorld(1),Le(2),yh();let e=on=tt.flight=new Gr(tt,i);e.prepare=()=>{e.ready=Promise.resolve(),e.parts=[]},re(`<div class="top"><div class="lab"><div class="t">${i.title}</div><div class="bar" aria-hidden="true"><i></i></div></div><div class="pts" aria-hidden="true">${Qr}<b>0</b></div><button class="x" aria-label="Leave this training flight">${ta}</button></div>`),re(`<div class="low"><div class="turn">Warm up</div><div class="hint">${i.skill}</div></div>`),Vt(Ae,".x",()=>e.stop()),tt.drive=r=>e.tick(r),st.speed=6,At.sung=0;let n=await e.start();if(on=null,!n)return en();let s=Sh(i,n,At.sung);if(t)return t();for(let r of s.found)await na(r);oy(i,n,s)}var ay=(i,t,e)=>(i.up?t-e:e-t)>(i.k==="acc"?.01:i.k==="ran"?.9:i.k==="bre"?.3:.01);function Tf(i){let t=zt('<div class="skills"></div>');return lf.filter(e=>!i||i[e.k]!==void 0).forEach(e=>{let n=hf(e.k),s=i?i[e.k]:n.now,r=i?n.now:n.first,a=s===void 0?0:Math.max(.05,Math.min(1,e.fill(s))),o=zt(`<div class="sk"><div><b>${e.name}</b><strong>${s===void 0?"Not yet":e.show(s)}</strong></div><div class="lb"><i style="--a:${a};--u:${a}"></i></div><p>${s===void 0?"Fly one training flight and it shows here.":e.what+"."}${s!==void 0&&r!==void 0&&ay(e,s,r)?` <em>Up from ${e.show(r)}.</em>`.replace("Up from",e.up?"Up from":"It was"):""}</p></div>`);if(!i){let l=zt(`<button class="soft">Train ${e.name.toLowerCase()}</button>`),c=zn.filter(h=>h.kind===e.kind);l.onclick=()=>jr(c[(z.songs[c[0].id]?.n||0)%c.length]),o.append(l)}t.append(o)}),t}function oy(i,t,e){ke(),Hn(),ea(),Le(5),ai();let n=tt.finger?{}:{acc:t.acc,...t.skill},s=zn[(zn.indexOf(i)+1)%zn.length],r=re(`<section class="panel enter"><div class="scroll"><h2>${Te(i.title)}</h2><p style="margin-top:8px">${i.kind} training, done.${tt.finger?" With a microphone we would measure your voice here.":""}</p><div class="here"></div>${Il({win:{...e,suns:0}})}<div class="row"><button class="go a" style="background:var(--ink);color:var(--paper)">Next: ${Te(s.title)}</button><button class="go alt b">Again</button></div><div class="row" style="margin-top:4px">${tt.finger?"":'<button class="soft l">See every note</button>'}<button class="soft c">Done</button></div></div></section>`);tt.finger||r.querySelector(".here").append(Tf(n)),Vt(r,".a",()=>jr(s)),Vt(r,".b",()=>jr(i)),Vt(r,".c",()=>en()),Vt(r,".l",()=>zi(tt))}function ly(i){let t=z.range||{lo:55,hi:72},e=yf(t),n=Object.keys(z.days).filter(l=>z.days[l].acc.length).sort().slice(-30),s=Math.round(z.sung/60);i.append(zt(`<div><h2>${z.range?"You have "+e[0]:"Your voice"}</h2>${_f(t)}<div class="ends"><span>${fe(t.lo)}</span><span>${((t.hi-t.lo)/12).toFixed(1)} octaves</span><span>${fe(t.hi)}</span></div><div class="nums"><div><b>${dl()}</b>days in a row</div><div><b>${s}</b>minutes sung</div><div><b>${z.records.length}</b>songs flown</div><div><b>${Js()}</b>suns</div><div><b>${Object.keys(z.birds).length}</b>birds found</div><div><b>${Gn(z.far)}</b>m, best run</div></div><div class="row" style="margin-top:0"><button class="go re" style="background:var(--ink);color:var(--paper)">Measure my range again</button></div></div>`)),Vt(i,".re",()=>{tt.finger=null,At.deaf(),$i(!1)}),ys()&&i.prepend(zt(`<div class="voice">${Tl()}</div>`));{let l=zt('<div class="skyrun labc"><div><h2>Voice lab</h2><p>Your pitch line, your harmonics, every note and every jump, in cents.</p><button class="go">Open the lab</button></div></div>');Vt(l,".go",()=>zi(tt)),i.append(l)}if(i.append(zt("<h3>In your songs</h3>")),i.append(Tf()),i.append(zt("<h3>How often you were in tune</h3>")),n.length<2)i.append(zt("<p>Sing on two different days and your line starts here.</p>"));else{let l=n.map(f=>z.days[f].acc.reduce((p,_)=>p+_,0)/z.days[f].acc.length),c=400,h=110,m=f=>8+f/(l.length-1)*(c-16),u=f=>h-14-f*(h-26);i.append(zt(`<svg class="chart" viewBox="0 0 ${c} ${h}" role="img" aria-label="In tune: from ${Math.round(l[0]*100)} percent to ${Math.round(l[l.length-1]*100)} percent"><path d="M8 ${u(0)}H${c-8}M8 ${u(1)}H${c-8}" stroke="#33163a" stroke-opacity=".3" fill="none"/>${[4,2,0,-2,-4].map((f,p)=>`<path d="M${l.map((_,d)=>m(d).toFixed(1)+" "+(u(_)+f).toFixed(1)).join("L")}" fill="none" stroke="${["#2b5f9e","#1f9c90","#fbc740","#f58a2c","#e6403f"][p]}" stroke-width="2.6" stroke-linejoin="round"/>`).join("")}</svg>`)),i.append(zt(`<div class="ends"><span>${Math.round(l[0]*100)}% at the start</span><span>${Math.round(l[l.length-1]*100)}% now</span></div>`))}if(z.firstVoice&&z.records.length>1){i.append(zt("<h3>Then and now</h3>"));let l=zt('<div><p>Your first song and your latest one, one after the other, as you sang them.</p><div class="row" style="margin-top:12px"><button class="go alt">Play both</button></div></div>');Vt(l,".go",async()=>{await At.wake(),await At.pause();let c=At.ctx.currentTime+.1;for(let h of[z.firstVoice,"r"+z.records.find(m=>m.id)?.id]){let m=await zr(h);if(m){let u=Math.min(8,m.pcm.length/m.sr);At.play({pcm:m.pcm,gain:1.4},c,{sr:m.sr,dur:u}),c+=u+.6}}}),i.append(l)}i.append(zt("<h3>Name on your sleeves</h3>"));let r=zt(`<label><span class="vh">Name on your record sleeves</span><input maxlength="24" value="${Te(z.name)}" placeholder="A stage name, if you like" style="font:inherit;width:100%;padding:13px;border:2px solid var(--ink);background:#fff;color:var(--ink);border-radius:8px"></label>`);r.querySelector("input").onchange=l=>{z.name=l.target.value.trim(),ye()},i.append(r),i.append(zt("<h3>Your data</h3>"));let a=zt('<div><p>Your recordings and scores are kept in this browser only. Nobody else can hear them, including us.</p><div class="row" style="margin-top:6px"><button class="soft">Delete everything</button></div></div>'),o=0;Vt(a,".soft",async l=>{if(!o){o=1,l.target.textContent="Tap again to delete everything for good";return}await Bd(),location.reload()}),i.append(a)}function cy(i){tt.maker||=new Sl(tt),tt.maker.panel(i)}function hy(){let i=o=>document.getElementById(o);i("start").onclick=i("start2").onclick=()=>z.range&&z.records.length?en():$i(!1),i("nomic").onclick=()=>$i(!0),i("labgo").onclick=()=>{_h(),zi(tt,{sample:1})},addEventListener("hashchange",()=>{location.hash==="#about"&&!on&&(At.stop(.2),gh(),history.replaceState(0,"",location.pathname))});let t=i("shelf"),e=new IntersectionObserver(o=>{o[0].isIntersecting&&(e.disconnect(),Br.map((l,c)=>[ki.findIndex(h=>h.songs.includes(l.id)),ki.find(h=>h.songs.includes(l.id)).songs.indexOf(l.id),l]).sort((l,c)=>l[1]-c[1]||l[0]-c[0]).map(l=>l[2]).forEach(l=>{let c=zt(`<div class="sl"><b>${Te(l.title)}</b><span>${Te(l.from)}</span></div>`);c.prepend(Eh(l)),t.append(c)}))},{rootMargin:"600px"});e.observe(t);let n=document.querySelector(".lp"),s=null;document.querySelectorAll("[data-play]").forEach(o=>{let l=o.textContent;o.onclick=()=>{let c=s&&s.b===o&&!s.paused;s&&(s.pause(),s.b.textContent=s.t,n.classList.remove("on")),!c&&(s=new Audio(o.dataset.play),s.b=o,s.t=l,o.textContent="Stop",n.classList.add("on"),s.onended=()=>{o.textContent=l,n.classList.remove("on")},s.play())}});let r=i("box"),a=r.querySelector("video");i("film")&&(i("film").onclick=()=>{a.src=a.src||"https://douzely.com/m/films/choirbird-4.mp4",r.showModal(),a.play().catch(()=>{})}),r.addEventListener("close",()=>a.pause()),i("mail").onclick=()=>{location.href="mailto:"+["hello","douzely.com"].join("@")+"?subject=Choirbird"}}(async()=>{await document.fonts.load("40px Caprasimo").catch(()=>{}),await document.fonts.load('600 20px "Hanken Grotesk Variable"').catch(()=>{}),Object.assign(tt,{train:js,gains:Sf,log:Sh,landing:gh,first:$i,fly:_i,warm:jr,home:en,card:bf,finish:Kr,micOn:tr,demoVoice:Xx,fingerOn:Mf,byId:Tn,SONGS:Br,WARM:zn}),hy(),st.warm(),Cl.has("speed")&&xf();let i=z.range&&z.records.length?await zr("me").catch(()=>null):null;if(Cl.has("test")&&(tt.manual=Cl.has("manual")),z.range&&z.records.length&&location.hash!=="#about"){if(en(),tt.manual)return;requestAnimationFrame(Rl);let t=async()=>{removeEventListener("pointerdown",t),await At.wake(),i&&await At.learn("me",i.pcm,i.sr),At.choir().catch(()=>{})};addEventListener("pointerdown",t)}else gh(),tt.manual||requestAnimationFrame(Rl);"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{})})();export{gf as plain};
