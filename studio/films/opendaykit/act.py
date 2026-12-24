"""film of the app: the page changes language at every tap; a parent books a visit; the school sees the family on its list"""
CSS = '''.sign{white-space:nowrap;max-width:none!important;font-size:15px!important} html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none} .note-sample,#toast,.kept,#windows{display:none!important} .tapdot{position:fixed;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:#26324F55;border:4px solid #26324F;z-index:99;pointer-events:none;opacity:0}'''
TAPS = {22: '#to-tc', 44: '#to-sc', 66: '#to-fr', 88: '#to-en', 126: '#to-hall', 152: 'DAY', 190: '#book', 240: '#to-school'}
import math
S = lambda x: (lambda t: t * t * (3 - 2 * t))(max(0, min(1, x)))
def start(p):
    p.add_style_tag(content=CSS)
    p.evaluate('''()=>{const K=window.ODK;K.reset('en');K.acts.fillSample();K.S.touched=true;K.S.room='class';K.S.me.type='group';K.toast=()=>{};K.draw();scrollTo(0,0);const d=document.createElement('div');d.className='tapdot';document.body.appendChild(d)}''')
def scroll(p, f, a, b, sel, off):
    """glide from where the page is to a thing, between frames a and b"""
    if f == a: p.evaluate("([q,o])=>{window._y0=scrollY;const e=document.querySelector(q);window._y1=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,e.getBoundingClientRect().top+scrollY-o))}", [sel, off])
    if a <= f <= b: p.evaluate("t=>scrollTo(0,_y0+(_y1-_y0)*t)", S((f - a) / (b - a)))
def at(p, f):
    if f == 238: p.evaluate("()=>document.querySelectorAll('.fly').forEach(e=>e.remove())")
    scroll(p, f, 104, 120, '#to-hall', 560)
    scroll(p, f, 134, 146, '.days', 90); scroll(p, f, 162, 182, '#book', 560)
    for t, q in TAPS.items():
        if t - 7 <= f <= t + 9:
            if f == t - 7: p.evaluate("q=>{const e=q==='DAY'?document.querySelectorAll('label.day:not(.full)')[2]:document.querySelector(q);window._t=e;}", q)
            k = (f - t) / 7; s = 1.5 - .6 * S(k + 1) if f <= t else .9 + .5 * S((f - t) / 9); o = S(k + 1) if f <= t else 1 - S((f - t) / 9)
            p.evaluate("([s,o,mv])=>{const d=document.querySelector('.tapdot');if(mv){const r=window._t.getBoundingClientRect();d.style.left=r.left+Math.min(r.width/2,150)+'px';d.style.top=r.top+r.height/2+'px'}d.style.transform='scale('+s+')';d.style.opacity=o}", [s, o, f <= t])
        if f == t: p.evaluate("q=>{const y=scrollY,K=window.ODK,g=K.go;K.go=(r,h)=>g(r);const e=q==='DAY'?window._t.querySelector('input'):document.querySelector(q);e.click();K.go=g;if(q==='#book'||q==='#to-school')scrollTo(0,0);else if(q==='#to-hall'){const e=document.querySelector('#panel h2');scrollTo(0,e.getBoundingClientRect().top+scrollY-24)}else scrollTo(0,y)}", q)
