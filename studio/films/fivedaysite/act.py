"""film of the app: eight short answers turn into a website, then the same words in three designs. Only the real controls of the tool are used"""
import json
CSS = '''.intro,.data,.top nav,.tools2,.tip,.take,.stay,.move,.tour,.toast{display:none!important} ::-webkit-scrollbar{display:none} html,body{overflow:hidden!important;height:100%} .top{padding:8px 26px!important} .brand{font-size:31px!important}
.desk{grid-template-columns:392px minmax(0,1fr)!important;height:584px} .ask{padding:20px 24px!important;height:584px} .look{min-width:0} .look{padding:18px 26px 0!important} .say{margin:9px 0 9px!important;font-size:19px!important} .designs{width:100%!important} .designs button{font-size:24px!important;min-height:56px!important}
.steps8 button{font-size:20px!important} .q h2{font-size:29px!important;line-height:1.12!important} .hint{display:none!important} .q textarea,.q input{font-size:22px!important;line-height:1.35!important} .q label{font-size:18px!important} .fineNote{font-size:19px!important} .field{margin-top:12px!important} .own,.read,.note{display:none!important} #pageTitle{font-size:17px!important}
#cur{position:fixed;left:0;top:0;width:44px;height:52px;z-index:99;pointer-events:none;filter:drop-shadow(0 3px 5px #0006)} #rip{position:fixed;width:56px;height:56px;margin:-28px;border-radius:50%;border:4px solid #000;z-index:98;pointer-events:none;opacity:0}'''
A = [44, 56, 67, 78, 89, 100, 111, 136]     # frame at which answer 1..8 is complete: the numbered blocks land on these frames
CLICKS = [(136, '[data-swatch="#1f43a8"]'), (176, '[data-design="poster"]'), (210, '[data-design="letter"]'), (242, '[data-design="catalogue"]')]
def start(p):
    p.add_style_tag(content=CSS)
    p.evaluate('''()=>{const a=FDS.app,s=a.fresh('');s.design='catalogue';s.a.colour='#111111';a.touring=true;a.put(s);a.device('desk');a.go(0);a.size();
      document.body.insertAdjacentHTML('beforeend','<svg id="cur" viewBox="0 0 22 26"><path d="M 2 1 L 2 20 L 7 15.5 L 10.4 23.4 L 14 21.8 L 10.6 14.2 L 17.4 13.8 Z" fill="#000" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/></svg><div id="rip"></div>');
      window.S0=FDS.SAMPLES.clay.a;window.Y=0;window.LAST=-1;window.CP={x:330,y:560}}''')
    p.clock.run_for(700)
E = r'''([f,A,K])=>{const a=FDS.app,cl=x=>Math.max(0,Math.min(1,x)),ez=x=>(x=cl(x),x*x*(3-2*x)),W=document.querySelector('#page').contentWindow,F=[['what'],['who'],['problem'],['s1','s2','s3'],['f1','f2','f3'],['price'],['email','phone','place','hours'],['name','colour']];
 const typ=(k,f0,f1,t)=>{t=t||S0[k];const q=cl((f-f0)/(f1-f0));if(f>=f0&&f<=f1+1)a.set(k,t.slice(0,Math.round(q*t.length)))};
 typ('what',10,41,'We make stoneware plates and bowls for restaurants.'); if(f===43)a.notes('what');
 for(let i=1;i<7;i++){const f0=A[i-1]+2;if(f===f0)a.go(i);const n=F[i].length;F[i].forEach((k,j)=>typ(k,f0+1+j,A[i]-3+(j+1-n)));if(f===A[i]-1)F[i].forEach(k=>a.notes(k))}
 if(f===A[6]+2)a.go(7); typ('name',A[6]+5,A[6]+16); if(f===A[6]+18)a.notes('name');
 // the page follows the newest answer, smoothly
 const d=W.document,key=['what.0','who','problem.0','s1','f1','price.0','email','name'];let i=A.findIndex(x=>f<=x+1);if(i<0)i=7;let y=0;if(i>1&&i<7){const e=d.querySelector('[data-k="'+key[i]+'"]');const r=e&&e.getBoundingClientRect();y=e?Math.max(0,r.top+W.scrollY-330):window.Y}else if(i<2)y=0;
 if(f>A[7]+4){const t=K.map(k=>k[0]).filter(x=>x<=f).pop();y=f>=176?0:0}
 const H=d.documentElement;y=Math.min(y,Math.max(0,H.scrollHeight-W.innerHeight));window.Y=(f>=176||f===0)?y:window.Y+(y-window.Y)*.34;d.documentElement.style.scrollBehavior='auto';W.scrollTo(0,window.Y);
 // pointer
 const c=document.querySelector('#cur'),rp=document.querySelector('#rip');let P=[[0,330,600]];K.forEach(([t,s])=>{const e=document.querySelector(s);if(e){const r=e.getBoundingClientRect();window['c'+t]=[r.left+r.width*.55,r.top+r.height*.55]}if(window['c'+t])P.push([t-13,...P[P.length-1].slice(1)],[t,...window['c'+t]])});
 let q=P[0];for(let j=0;j<P.length-1;j++)if(f>=P[j][0])q=P[j].map((v,m)=>v+(P[j+1][m]-v)*ez((f-P[j][0])/Math.max(1,P[j+1][0]-P[j][0])));if(f>=P[P.length-1][0])q=P[P.length-1];
 c.style.visibility=f<118||f>262?'hidden':'visible';const hit=K.find(k=>f>=k[0]-1&&f<k[0]+9);c.style.transform=`translate(${q[1]}px,${q[2]}px) scale(${hit&&f<hit[0]+3?.86:1})`;rp.style.opacity=hit?.7*(1-(f-hit[0]+1)/10):0;if(hit){rp.style.left=q[1]+'px';rp.style.top=q[2]+'px';rp.style.transform=`scale(${.4+(f-hit[0]+1)/9})`}
 K.forEach(([t,s])=>{if(f===t){const e=document.querySelector(s);if(e){e.click();W.scrollTo(0,0)}}});
 d.querySelectorAll('.now').forEach(e=>{if(f>A[7]+6)e.classList.remove('now')});if(f>A[7]+6&&document.activeElement)document.activeElement.blur()}'''
def at(p, f): p.evaluate(E, [f, A, CLICKS])
