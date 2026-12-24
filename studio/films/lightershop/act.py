"""film of the app: eight apps become boxes and the bill adds up; four are taken off, they fall and the shop comes up; then the list of what can go.
Filmed at 280 x 606 so that the words are large on the phone in the film. Sample rows of the tool, invented shop."""
CSS = '''.say,.top .link,.tabs,.foot,.dock,.cur,#tour,.skip,.dot{display:none!important} ::-webkit-scrollbar{display:none} header.top{display:none!important} html{scroll-behavior:auto!important} body{overflow:hidden!important;background:#dceef9}
.top{padding:9px 14px 0!important;justify-content:center!important} .logo{font-size:20px!important;min-height:36px!important}
.stage{height:506px!important} .weigh{display:block!important;border-bottom:0!important;height:100px;padding:8px 16px;background:#fff;box-sizing:border-box}
#w1{font:600 15px/1.2 system-ui;color:#47637b} #w2{font:600 33px/1.12 Sora,sans-serif;letter-spacing:-.03em;color:#14304a;white-space:nowrap} #w2 small{font-size:17px;letter-spacing:-.01em} #w3{font:600 17px/1.3 system-ui;color:#47637b;white-space:nowrap} #w3 s{opacity:.8}
.box-name{font-size:14.5px!important;font-weight:700!important} .box-value{font-size:14px!important;fill:#14304a!important} .scale-num{font-size:12px!important}
#sheet{position:fixed;left:0;top:0;width:280px;height:606px;background:#fff;z-index:20;overflow:hidden;transform:translateY(606px)} #sheet .in{padding:22px 16px 40px} #sheet h2{font:600 28px/1.1 Sora,sans-serif;letter-spacing:-.03em;color:#14304a} #sheet h2 em{font-style:normal;display:block;font-size:17px;letter-spacing:-.01em;margin-top:5px;color:#47637b}
#sheet h3{font:600 21px/1.15 Sora,sans-serif;letter-spacing:-.02em;color:#14304a;margin:0;padding:15px 0 7px;border-top:2px solid #14304a;margin-top:17px} #sheet li{display:flex;justify-content:space-between;gap:8px;align-items:baseline;list-style:none;border-top:1px solid #c9dfec;padding:9px 0;font:650 16.5px/1.2 system-ui;color:#14304a} #sheet ul{margin:0;padding:0} #sheet li span{white-space:nowrap;font-weight:500;color:#47637b;font-size:15px} #sheet li small{display:none}
#tap{position:fixed;width:46px;height:46px;margin:-23px;border-radius:50%;background:#14304a40;border:3px solid #14304a;z-index:60;display:none}'''
ADD = [4, 10, 16, 22, 28, 34, 40, 46]; TAPS = [78, 95, 112, 129]; LIST = 158     # frames
ROWS = "[['reviews','15'],['popups','29'],['popups','19'],['builder','39'],['translate','24'],['email','45'],['upsell','20'],['chat','22']]"
OFF = ['rs7', 'rs5', 'rs4', 'rs2']      # exactly what the tool marks "merge" or "ask"
def start(p):
    p.add_style_tag(content=CSS)
    p.evaluate('''R=>{LS.byHand=true;S=LS.S;LS.JOBS.forEach(j=>{if(j.id==='builder')j.short='Builder';if(j.id==='translate')j.short='Translate'});window.ALL=R.map((r,i)=>({id:'s'+i,job:r[0],app:'',price:r[1],per:'month',unsure:false}));
      S.tour=true;S.bill='sample';S.off={};S.rows=[];S.R=null;S.code=null;S.stage=506;document.querySelector('#weigh').insertAdjacentHTML('afterend','<div class="weigh" id="w0"><div id="w1">Monthly app bill</div><div id="w2"></div><div id="w3"></div></div>');document.querySelector('#weigh').style.setProperty('display','none','important');
      document.body.insertAdjacentHTML('beforeend','<div id="sheet"><div class="in"></div></div><div id="tap"></div>');const sh=LS.scale.show;LS.scale.show=n=>{n.full=250;sh(n)};LS.draw(true);scrollTo(0,0)}''', eval(ROWS))
E = '''([f,ADD,TAPS,OFF,LIST])=>{const S=LS.S,cl=x=>Math.max(0,Math.min(1,x)),ez=x=>(x=cl(x),x*x*(3-2*x)),tap=document.querySelector('#tap');
 const a=ADD.indexOf(f);if(a>-1){S.rows.push(ALL[a]);LS.draw(true)}
 const t=TAPS.indexOf(f);if(t>-1)LS.flip(OFF[t]);
 LS.scale.advance(33.34);scrollTo(0,0);
 const C=LS.C,m=LS.cash(C.after.money),less=C.after.money<C.before.money;document.querySelector('#w2').innerHTML=m+' <small>a month</small>';document.querySelector('#w3').innerHTML=(less?'<s>'+LS.cash(C.before.year)+'</s> ':'')+LS.cash(C.after.year)+' a year';
 tap.style.display='none';TAPS.forEach((T,i)=>{if(f>=T-8&&f<T+5){const g=LS.scale.box(OFF[i]).getBoundingClientRect(),u=(f-T+9)/14;if(f<T||!window['P'+i])window['P'+i]=[g.left+g.width/2,g.top+g.height/2];const q=window['P'+i];tap.style.display='block';tap.style.left=q[0]+'px';tap.style.top=q[1]+'px';tap.style.transform='scale('+(1.5-u*.75)+')';tap.style.opacity=1-u*.45}});
 if(f===LIST-1){LS.go('list',true);const V=C.V,part=(k,h)=>V[k].length?'<h3>'+h+'</h3><ul>'+[...document.querySelectorAll('#p-list .part')].filter(s=>s.querySelector('h3').textContent.startsWith(h))[0].querySelector('ul').innerHTML.replace(/<p>.*?<\\/p>/g,'')+'</ul>':'';
   document.querySelector('#sheet .in').innerHTML='<h2>'+LS.cash(V.stake)+'<em>a year to question</em></h2>'+part('merge','Merge these')+part('ask','Ask about these')+part('keep','Keep these')}
 const s=document.querySelector('#sheet');s.style.transform='translateY('+606*(1-ez((f-LIST)/14))+'px)';const inn=s.firstChild,over=Math.max(0,inn.offsetHeight-606);inn.style.transform='translateY('+(-over*ez((f-LIST-46)/40))+'px)'}'''
def at(p, f): p.evaluate(E, [f, ADD, TAPS, OFF, LIST])
