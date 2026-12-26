"""Film the real app, frame by frame, with a clock we control. The browser is shared: one user at a time.
usage: cap.py PAGE OUTDIR --w 390 --h 844 --secs 8 [--skip 2.5] [--scale 2.2] [--script actions.py] [--speed 1]
--skip = seconds that pass before filming starts.  actions.py may define  start(page)  (before the clock runs) and  at(page, frame)  (called before each picture)."""
import argparse, fcntl, os, importlib.util, shutil
from playwright.sync_api import sync_playwright
a = argparse.ArgumentParser(); a.add_argument('page'); a.add_argument('out'); a.add_argument('--w', type=int, default=390); a.add_argument('--h', type=int, default=844); a.add_argument('--secs', type=float, default=8); a.add_argument('--skip', type=float, default=0); a.add_argument('--scale', type=float, default=2.2); a.add_argument('--script'); a.add_argument('--speed', type=float, default=1); A = a.parse_args()
u = A.page
if '://' not in u: p, _, h = u.partition('#'); u = 'file://' + os.path.abspath(p) + ('#' + h if h else '')
m = None
if A.script: s = importlib.util.spec_from_file_location('t', A.script); m = importlib.util.module_from_spec(s); s.loader.exec_module(m)
shutil.rmtree(A.out, ignore_errors=True); os.makedirs(A.out); lock = open(os.environ.get('BIZ_LOCK', '/tmp/biz_browser.lock'), 'w'); fcntl.flock(lock, fcntl.LOCK_EX)
ANIM = '''t=>{const S=window.__an=window.__an||new Map();for(const a of document.getAnimations({subtree:true})){if(!S.has(a)){S.set(a,t-(+a.currentTime||0));try{a.pause()}catch(e){}}
 const c=t-S.get(a),e=a.effect&&a.effect.getComputedTiming().endTime;try{if(isFinite(e)&&c>=e)a.finish();else a.currentTime=Math.max(0,c)}catch(x){}}}'''
with sync_playwright() as P:
    b = P.chromium.launch(); c = b.new_context(viewport={'width': A.w, 'height': A.h}, device_scale_factor=A.scale, has_touch=A.w < 800, is_mobile=A.w < 800); g = c.new_page(); g.on('pageerror', lambda e: print('EXCEPTION', e)); g.clock.install(time=1799200000)
    g.goto(u); g.evaluate('document.fonts.ready')
    if m and hasattr(m, 'start'): m.start(g)
    st = 1000 / 30 * A.speed; t = 0.
    for i in range(int(A.skip * 1000 / st)): g.clock.run_for(round(t + st) - round(t)); t += st; g.evaluate(ANIM, t)
    n = int(A.secs * 30)
    Y = None; POS = "()=>[scrollY,...[...document.querySelectorAll('*')].filter(e=>e.scrollTop).map(e=>e.scrollTop)].join()"
    for i in range(n):
        if m and hasattr(m, 'at'): m.at(g, i)
        g.clock.run_for(round(t + st) - round(t)); t += st; g.evaluate(ANIM, t)
        y = g.evaluate(POS)
        if y != Y: g.screenshot(type='jpeg', quality=10, animations='allow'); Y = y   # after a scroll the first picture can still be the old one
        g.screenshot(path=f'{A.out}/u_{i:04d}.jpg', type='jpeg', quality=92, animations='allow')
    b.close()
print('filmed', n, 'frames in', A.out)
