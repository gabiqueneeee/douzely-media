"""film of the app: the long wave of the sample episode, the good moments drop out of it (the tool's own rules), then one of them plays as a vertical clip with its captions"""
CSS = '''.bar,.open,.ruler,.hint,.note,.list,.edit,.answers,.ask,.foot,.tour,.play,.marks legend,#line,.skip{display:none!important} ::-webkit-scrollbar{display:none} html{scroll-behavior:auto!important} body{overflow:hidden!important;background:#FFD60A}
.reel{height:844px;padding-top:58px!important;box-sizing:border-box} .ephead{padding:0 22px!important;display:block!important} .ephead b{font:800 34px/1.12 Unbounded;letter-spacing:-.03em;display:block} #epInfo{font-size:25px;font-weight:600;display:block;margin-top:10px} .ephead .tag{font-size:21px;margin-top:8px;font-weight:700}
#wave{height:430px!important;margin-top:20px!important} #cnt{padding:18px 22px 0;font:800 44px/1 Unbounded;letter-spacing:-.03em}
.work{display:block!important;padding:0!important} .stage{display:block!important;height:844px;position:relative} .screen{padding:0!important;background:none!important} #view{width:390px!important;height:693px!important;max-width:none!important}
.marks{position:absolute;left:0;right:0;bottom:0;max-width:none!important;padding:16px 10px 26px!important;background:#000;height:151px;box-sizing:border-box;align-content:center;gap:8px!important;grid-template-columns:1fr 1.25fr 1fr!important} .marks span{padding:0;gap:6px!important;min-height:92px!important;font-size:25px;letter-spacing:-.02em;border-width:0!important} .marks svg{width:30px!important;height:30px!important;stroke-width:4.4!important} .marks input:checked+span{background:#FF5A47!important;color:#000!important} .marks b{font-weight:800}
#tap{position:fixed;width:64px;height:64px;margin:-32px;border-radius:50%;background:#0005;border:4px solid #000;z-index:60;display:none}'''
DROP, TAP, OPEN, YES = 24, 84, 90, 210      # frames: the blocks fall, a finger on block 2, the clip opens, "Yes"
def start(p):
    p.add_style_tag(content=CSS)
    p.evaluate('''()=>{const s=BB.st;s.quiet=true;window.NOW=1000;performance.now=()=>NOW;window.Q=new Map();window.QN=0;window.requestAnimationFrame=cb=>{Q.set(++QN,cb);return QN};window.cancelAnimationFrame=i=>Q.delete(i);s.look.chars=16;window.I=s.clips.findIndex(c=>/supposed to move/.test(s.ep.sents[c.a].text));if(I<0)throw 'clip not found';document.querySelector('.reel').insertAdjacentHTML('beforeend','<div id="cnt"></div>');document.body.insertAdjacentHTML('beforeend','<div id="tap"></div>');
      window.KEEP=s.clips;s.clips=[];BB.redrawWave();scrollTo(0,0)}''')
    p.clock.run_for(500); print('bits found by the rules:', p.evaluate('KEEP.length'), '| opened:', p.evaluate('KEEP[I].list[0].t'))
E = '''([f,DROP,TAP,OPEN,YES])=>{NOW+=1000/30;{const q=[...Q.values()];Q.clear();q.forEach(c=>c(NOW))}const s=BB.st,P=BB.player,cl=x=>Math.max(0,Math.min(1,x)),ez=x=>(x=cl(x),x*x*(3-2*x)),tap=document.querySelector('#tap'),w=document.querySelector('#wave');
 if(f<DROP){P.t=s.ep.dur*ez((f+2)/DROP)*.985;BB.redrawWave()}
 if(f===DROP){s.clips=KEEP;s.cur=-1;s.quiet=false;BB.dropAll();s.quiet=true}
 const n=Math.round(KEEP.length*cl((f-DROP-8)/34));document.querySelector('#cnt').textContent=f>=DROP+8&&n?n+(n>1?' bits found':' bit found'):'';
 const show=(x,y,u)=>{tap.style.display=u>0&&u<1?'block':'none';tap.style.left=x+'px';tap.style.top=y+'px';tap.style.transform='scale('+(1.5-u*.8)+')';tap.style.opacity=1-u*.45};
 tap.style.display='none';
 if(f>=TAP-6&&f<TAP+5){const r=BB.range(s.ep,KEEP[I]),b=w.getBoundingClientRect();show(b.left+(r.s+r.e)/2/s.ep.dur*b.width,b.top+b.height*.74,(f-TAP+7)/12)}
 if(f===TAP){BB.select(I);P.set(P.s,P.e)}
 const y=844*ez((f-OPEN)/13);document.documentElement.scrollTop=y;scrollTo(0,y);
 if(f===OPEN+8)P.play();
 if(f>=YES-6&&f<YES+5){const r=document.querySelector('.marks label').getBoundingClientRect();show(r.left+r.width/2,r.top+r.height/2,(f-YES+7)/12)}
 if(f===YES)document.querySelector('input[name=mark][value=yes]').click()}'''
def at(p, f): p.evaluate(E, [f, DROP, TAP, OPEN, YES])
