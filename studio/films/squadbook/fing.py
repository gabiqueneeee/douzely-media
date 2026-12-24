"""the finger: glides to a button and taps it (only for the film)"""
class Fing:
    def __init__(s, x=200, y=560): s.x, s.y = x, y
    def add(s, p): p.evaluate("()=>{const f=document.createElement('div');f.className='finger';f.id='fg';f.style.transition='none';document.body.appendChild(f)}")
    def go(s, p, f, at, sel, lead=14, click=True):
        if at - lead <= f <= at + 6:
            r = p.evaluate("s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}", sel)
            if r and f < at: q = min(1, 1.6 / max(1, at - 1 - f)); s.x += (r[0] - s.x) * q; s.y += (r[1] - s.y) * q
            if f == at and click: p.evaluate("s=>{const e=document.querySelector(s);if(!e)console.error('missing '+s);e.click()}", sel)
            p.evaluate("([x,y,k,o])=>{const e=document.querySelector('#fg');e.style.transform=`translate(${x}px,${y}px) scale(${k})`;e.style.opacity=o}", [s.x, s.y, .72 if abs(f - at) <= 1 else 1, 1 if f < at + 6 else 0])
        return f == at
ease = lambda x: x * x * (3 - 2 * x)
def glide(p, f, a, b, y0, y1):
    if a <= f <= b: p.evaluate("y=>scrollTo(0,y)", y0 + (y1 - y0) * ease((f - a) / (b - a)))
CSS = '''#say,.foot,.top,.news,.link,.lead,.board-day,.sessions,.board-tools,.board-send,.desk .rain-btn,.hint.next,.note,.club .btn{display:none!important} html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none} .finger{opacity:0}'''
