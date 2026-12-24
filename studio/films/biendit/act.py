"""film of the app: the very words of the box label, marked by the real rules. pen -> mark out of 20 -> tap a mark -> the same note in Chinese"""
TEXT = "Lumière De Camping Tibolu\n\n★Preuve de l'eau\n★Peut travailler 60 heures!\n★Banque d'alimentation\n★Prise: US/EU\n\nVente chaude!!!"
CSS = ''':root{--fs:22px!important;--m:52px!important;--u:7px!important} .intro,.tabs,.below,.ask,.allrules,.end,.foot-row,.skip,#side,#com,.d-nav,.d-x{display:none!important} ::-webkit-scrollbar{display:none} html{scroll-behavior:auto!important} body{overflow:hidden;background:var(--paper)!important}
.top{position:relative!important} .top-in{min-height:66px!important;padding:0 16px!important} .logo{font-size:25px!important} .langs button{font-size:18px!important}
.sheet{min-height:760px} .head{grid-template-columns:140px 1fr!important;gap:0 6px!important;padding:14px 2px 0 calc(var(--m) + 6px)!important;min-height:154px} .head .mark{width:140px!important;height:112px!important} .head .mark-n{font-size:52px!important;line-height:118px!important} .head .mark-d{font-size:26px!important} .hand{font-size:19px!important;line-height:28px!important}
.mg{font-size:15px!important} .copy{margin-top:14px} .dock{font-size:20px} .note.big .n-found{font-size:25px!important} .note.big .n-say{font-size:25px!important;margin-left:0!important} .note.big .n-why{font-size:20px!important;line-height:1.4!important;margin-left:0!important} .note.big .n-no,.note.big .n-x{display:none!important} .n-say i{font-size:18px!important} .d-fam{font-size:18px!important}
#fpen{position:absolute;left:0;top:0;width:150px;height:150px;margin-top:-150px;pointer-events:none;z-index:6;overflow:visible} .fdock{transition:none!important} #ftap{position:fixed;width:52px;height:52px;margin:-26px;border-radius:50%;background:#35277f55;border:3px solid #35277f;z-index:60;display:none}'''
P0, P1, M0, TAP, ZH = 12, 128, 132, 176, 226
def start(p):
    p.add_style_tag(content=CSS); p.evaluate('''t=>{const A=BD.ui;A.lang='en';A.mine=t;A.src='mine';A.edit=false;A.copy.manual=true;A.run();document.fonts.ready.then(()=>{A.copy.layout();A.copy.seek(0)});scrollTo(0,0)}''', TEXT); p.clock.run_for(600)
    p.evaluate('''()=>{const A=BD.ui,s=BD.pen.svg('svg',{viewBox:'0 0 120 120',id:'fpen'});[['M 0 120 L 9 100 L 20 111 Z','#f3e3c8'],['M 0 120 L 3.4 112.4 L 7.6 116.6 Z','#cb1433'],['M 9 100 L 92 17 L 103 28 L 20 111 Z','#d81e3e'],['M 9 100 L 92 17 L 96 21 L 13 104 Z','#f0607a'],['M 80 29 L 92 17 L 103 28 L 91 40 Z','#fdfdff'],['M 92 17 C 98 9 111 22 103 28 Z','#a80f2a'],['M 95 24 L 72 59 L 68 57 L 91 21 Z','#c9cfe0']].forEach(x=>s.appendChild(BD.pen.svg('path',{d:x[0],fill:x[1]})));A.copy.el.appendChild(s);
     const t=document.createElement('div');t.id='ftap';document.body.appendChild(t);window.R0=document.querySelector('#mark .st');R0.style.transition='none';document.querySelector('#sheet').style.overflow='visible';A.copy.layout();A.copy.seek(0);window.TIP=null}''')
    print('mark given by the rules:', p.evaluate('BD.markText(BD.ui.res.mark)'), '|', p.evaluate('BD.ui.res.comment.fr'), '| notes', p.evaluate('BD.ui.res.notes.length'))
E = '''([f,P0,P1,M0,TAP,ZH])=>{const A=BD.ui,cl=x=>Math.max(0,Math.min(1,x)),ez=x=>(x=cl(x),x*x*(3-2*x)),$=q=>document.querySelector(q);
 const q=cl((f-P0)/(P1-P0));if(f<=P1+1){A.copy.manual=true;const t=A.copy.seek(q);if(t)window.TIP=t}
 const pen=$('#fpen'),T=window.TIP||{x:60,y:40};pen.style.display=f>P1+8?'none':'';const a=1-ez(f/P0),b=ez((f-P1)/8);pen.style.transform=`translate(${T.x+(a+b)*260}px,${T.y+a*200-b*60}px)`;
 const m=ez((f-M0)/20),k=ez((f-M0-4)/22);R0.style.strokeDashoffset=1-m;R0.style.opacity=m>0?1:0;$('#mark .mark-n').textContent=BD.markText(Math.round((20-(20-A.res.mark)*k)*2)/2);$('#mark').style.visibility=f>=M0?'visible':'hidden';$('#com-fr').style.clipPath='inset(-10% '+(100-100*cl((f-M0-22)/16))+'% -10% 0)';$('#com-fr').style.visibility=f>=M0?'visible':'hidden';
 const n=A.res.notes.find(x=>x.rule.id==='power-bank'),tap=$('#ftap'),show=(x,y,u)=>{tap.style.display=u>0&&u<1?'block':'none';tap.style.left=x+'px';tap.style.top=y+'px';tap.style.transform=`scale(${1.5-u*.8})`;tap.style.opacity=1-u*.5};
 if(f<TAP-6||f>ZH+6)tap.style.display='none';
 if(f>=TAP-6&&f<TAP+4){const h=A.copy.hits.find(x=>x.n===n),r=A.copy.el.getBoundingClientRect();show(r.left+h.x+h.w*.45,r.top+h.y+h.h/2,(f-TAP+6)/10)}
 if(f===TAP){A.no=n.no;A.copy.select(n.no);A.dock(n.no)}
 if(f>=TAP)$('#dock').style.transform=`translateY(${(1-ez((f-TAP)/9))*105}%)`;
 if(f>=ZH-6&&f<ZH+4){const r=$('#langs [data-lang=zh]').getBoundingClientRect();show(r.left+r.width/2,r.top+r.height/2,(f-ZH+6)/10)}
 if(f===ZH){$('#langs [data-lang=zh]').click();window.R0=$('#mark .st');R0.style.transition='none';A.copy.manual=true;A.copy.seek(1);A.copy.select(n.no)}
 if(f>=ZH){R0.classList.add('on');R0.style.strokeDashoffset=0;R0.style.opacity=1;$('#com-fr').style.clipPath='none'}
 scrollTo(0,0)}'''
def at(p, f): p.evaluate(E, [f, P0, P1, M0, TAP, ZH])
