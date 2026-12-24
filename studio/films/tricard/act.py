"""TriCard, filmed: type the name, the card fills in; then the card turns to Traditional and Simplified Chinese."""
CSS = '''header,.top,h1,.intro,#bar,.foot,footer,.skip,.lead,#remark,#clear{display:none!important} ::-webkit-scrollbar{display:none} html{scroll-behavior:auto!important} body{overflow:hidden}'''
A1, A2, B1, B2, C1, T1, T2 = 12, 40, 44, 58, 62, 118, 176
FULL = {'f-given': 'Marianne', 'f-family': 'Holt', 'f-title': 'Supply Chain Director', 'f-company': 'Fernhollow Trading'}
SET = "([k,v])=>{const e=document.getElementById(k)||document.querySelector('[name=\"'+k+'\"]');e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}"
def start(p):
    p.add_style_tag(content=CSS)
    for k in FULL: p.evaluate(SET, [k, ''])
    p.evaluate("()=>{scrollTo(0,0);const d=document.createElement('div');d.id='ftap';d.style.cssText='position:fixed;width:46px;height:46px;margin:-23px;border-radius:50%;background:#c22f2266;border:3px solid #c22f22;z-index:99;display:none';document.body.append(d)}")
def typ(p, k, f, a, b):
    if a <= f <= b: t = FULL[k]; p.evaluate(SET, [k, t[:round(len(t) * (f - a) / (b - a))]]); f == a and p.evaluate("k=>{const e=document.getElementById(k)||document.querySelector('[name=\"'+k+'\"]');e.focus({preventScroll:true})}", k)
def at(p, f):
    typ(p, 'f-given', f, 6, 22); typ(p, 'f-family', f, 25, 34); typ(p, 'f-title', f, 38, 66); typ(p, 'f-company', f, 70, 94)
    for t, n in ((T1, 1), (T2, 2)):
        if t - 8 <= f < t + 6: p.evaluate("([n,k])=>{const b=[...document.querySelectorAll('#faces button, #faces [role=tab], #faces *')].filter(x=>x.tagName==='BUTTON')[n],r=b.getBoundingClientRect(),d=document.getElementById('ftap');d.style.display='block';d.style.left=r.left+r.width/2+'px';d.style.top=r.top+r.height/2+'px';d.style.transform='scale('+(1.6-.7*k)+')';d.style.opacity=1-.4*k}", [n, (f - t + 8) / 14])
        if f == t: p.evaluate("n=>[...document.querySelectorAll('#faces button')][n].click()", n)
        if f == t + 6: p.evaluate("()=>document.getElementById('ftap').style.display='none'")
