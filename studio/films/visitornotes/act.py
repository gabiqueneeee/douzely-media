"""film of the app at 280 x 606, so that the words are large on the phone: the name is typed in English, the way draws itself from the train to the door,
three covers come up, one note opens and scrolls: Chinese with English under every line. The real page with its own sample (an invented café)."""
CSS = '''.skip,header.top,.head,.sample,#tabs,footer,.tourbar,#p-place .next,.key,#open .tools,#open .status,.todo,.hint{display:none!important} ::-webkit-scrollbar{display:none} html{scroll-behavior:auto!important} body{overflow:hidden!important;background:#c5e6f4!important} main.wrap{padding:0 12px 0!important}
.panel{padding-top:16px!important} form{gap:10px!important} form>fieldset{display:none!important} form>fieldset:first-child,form>fieldset.wayset{display:grid!important;padding:11px 12px 12px!important;gap:7px!important} fieldset:first-child>*{display:none!important} fieldset:first-child>.two{display:block!important} .two>.f:has(#nameZh){display:none!important} .f label:not(.btn){font-size:18px!important;font-weight:700!important}
.wayset>.f,.wayset>.two,.wayset>.three{display:none!important} legend{font-size:20px!important} #name{font-size:20px!important;min-height:46px!important;font-weight:600!important} #wayview{padding:9px 8px 8px!important;margin:0!important;min-height:396px}
.way .stop{min-height:52px!important;gap:9px!important} .way .seg{min-height:32px!important;padding:2px 0 3px 41px!important;font-size:16px!important} .sign{padding:4px 10px 5px!important} .sign b{font-size:20px!important} .sign small{font-size:15px!important}
#p-notes h2{font-size:29px!important} .wall{margin-top:12px!important;gap:7px!important} .card b{font-size:15.5px!important} .warn{font-size:16px!important;margin-top:4px!important;padding:9px 11px!important} .open{padding:14px 14px 30px!important;margin-top:10px!important} .open header h3{font-size:25px!important} .lines [lang]{font-size:20px!important;line-height:1.45!important} .en{font-size:17px!important;line-height:1.3!important} .para{margin-top:14px!important}
#caret{display:inline-block}'''
NAME = 'Lanternfish Coffee'; WAY = 34; NOTES = 126; TAP = 150; READ = 158
def start(p):
    p.add_style_tag(content=CSS); p.evaluate('''()=>{const V=window.VN,A=V.app;V.touring=true;A.use(A.copyOf(V.SAMPLES.cafe));A.setOpen('way');A.go('place');document.querySelector('#name').value='';document.querySelector('#wayview').innerHTML='';scrollTo(0,0)}''')
def at(p, f):
    if 4 <= f <= 31: p.evaluate('t=>{document.querySelector("#name").value=t}', NAME[:round((f - 3) / 28 * len(NAME))])
    if f == WAY: p.evaluate('()=>{const V=window.VN;document.querySelector("#wayview").innerHTML=V.wayHTML(V.facts(V.app.state()),{draw:true})}')
    if f == NOTES: p.evaluate('()=>{const A=window.VN.app;A.go("notes");A.setOpen("way");scrollTo(0,0);window.TOP=0}')
    if f >= NOTES:
        p.evaluate('''([f,N,R])=>{const cl=x=>Math.max(0,Math.min(1,x)),bk=x=>(x=cl(x),1+2.9*(x-1)**3+1.9*(x-1)**2),sm=x=>(x=cl(x),x*x*(3-2*x));[...document.querySelectorAll('#wall .card')].forEach((c,i)=>{const t=(f-N-i*4)/11;c.style.transform='scale('+Math.max(.001,bk(t))+')'});
          const o=document.querySelector('#open'),w=document.querySelector('.warn');[w,o].forEach((e,i)=>{const t=sm((f-N-12-i*4)/10);e.style.opacity=t;e.style.transform='translateY('+(1-t)*24+'px)'});
          const y=o.getBoundingClientRect().top+scrollY-10,L=[...document.querySelectorAll('#open .lines .para')],z=L[1].getBoundingClientRect().top+scrollY-10;scrollTo(0,y*sm((f-R)/16)+(z-y)*sm((f-R-44)/22))}''', [f, NOTES, READ])
