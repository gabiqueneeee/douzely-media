"""a big mouse arrow that glides to a button and presses it (only for the film)"""
SVG = '<svg viewBox="0 0 32 40" width="46"><path d="M3 2l25 22-12 1 7 12-6 3-7-13-7 8z" fill="#fff" stroke="#15241c" stroke-width="2.6" stroke-linejoin="round"/></svg>'
class Ptr:
    def __init__(s, x=600, y=470): s.x, s.y, s.t = x, y, None
    def add(s, p): p.evaluate("h=>{const e=document.createElement('div');e.id='ptr';e.innerHTML=h;e.style.cssText='position:fixed;left:0;top:0;z-index:99999;pointer-events:none;filter:drop-shadow(0 4px 5px #0005)';document.body.appendChild(e)}", SVG); s.put(p, 1)
    def put(s, p, k): p.evaluate("([x,y,k])=>{const e=document.querySelector('#ptr');if(e)e.style.transform=`translate(${x-4}px,${y-3}px) scale(${k})`}", [s.x, s.y, k])
    def go(s, p, f, at, sel, dx=.5, dy=.5, lead=22, hide=False):
        """arrives on sel at frame `at`, small press there; True on the frame of the click"""
        if at - lead <= f <= at + 8:
            r = p.evaluate("s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return[r.left,r.top,r.width,r.height]}", sel)
            if r and f < at: k = 1 / max(1, at - 2 - f); q = min(1, k * 1.6); s.x += (r[0] + r[2] * dx - s.x) * q; s.y += (r[1] + r[3] * dy - s.y) * q
            s.put(p, .8 if abs(f - at) <= 3 else 1)
        if hide and f == at + 12: p.evaluate("()=>{document.querySelector('#ptr').style.opacity=0}")
        return f == at
