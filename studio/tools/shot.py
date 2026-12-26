"""Shared, queued page checker. One browser at a time for everybody.
usage: shot.py PAGE OUT.jpg [--w 390] [--h 844] [--full] [--js CODE] [--wait MS] [--script file.py] [--dark] [--reduced] [--scale 1]
--script file.py must define run(page) and may return anything printable."""
import argparse, fcntl, os, sys, time, importlib.util
from playwright.sync_api import sync_playwright
a = argparse.ArgumentParser(); a.add_argument('page'); a.add_argument('out'); a.add_argument('--w', type=int, default=390); a.add_argument('--h', type=int, default=844)
a.add_argument('--full', action='store_true'); a.add_argument('--js'); a.add_argument('--wait', type=int, default=300); a.add_argument('--script'); a.add_argument('--dark', action='store_true'); a.add_argument('--reduced', action='store_true'); a.add_argument('--scale', type=float, default=1)
A = a.parse_args(); u = A.page
if '://' not in u:
    p, _, h = u.partition('#'); u = 'file://' + os.path.abspath(p) + ('#' + h if h else '')
os.makedirs(os.path.dirname(os.path.abspath(A.out)), exist_ok=True)
lock = open('/tmp/biz_browser.lock', 'w'); t0 = time.time(); fcntl.flock(lock, fcntl.LOCK_EX); waited = time.time() - t0
LIMIT = 150
def bye(*_): print('STOPPED: more than', LIMIT, 'seconds in the browser. Make the test shorter.'); os._exit(3)
import signal; signal.signal(signal.SIGALRM, bye); signal.alarm(LIMIT)
bad = []
with sync_playwright() as P:
    b = P.chromium.launch(); c = b.new_context(viewport={'width': A.w, 'height': A.h}, device_scale_factor=A.scale, has_touch=A.w < 800, is_mobile=A.w < 800, color_scheme='dark' if A.dark else 'light', reduced_motion='reduce' if A.reduced else 'no-preference', accept_downloads=True)
    g = c.new_page(); g.set_default_timeout(8000)
    g.on('console', lambda m: bad.append('console ' + m.type + ': ' + m.text) if m.type in ('error', 'warning') else None); g.on('pageerror', lambda e: bad.append('EXCEPTION: ' + str(e)))
    g.on('request', lambda r: bad.append('OUTSIDE REQUEST: ' + r.url) if r.url.startswith('http') else None); g.on('dialog', lambda d: (bad.append('DIALOG: ' + d.message), d.dismiss()))
    g.goto(u); g.wait_for_timeout(A.wait)
    if A.js:
        r = g.evaluate('async()=>{' + (A.js if 'return' in A.js or ';' in A.js else 'return ' + A.js) + '}'); g.wait_for_timeout(A.wait)
        if r is not None: print('js result:', r)
    if A.script:
        s = importlib.util.spec_from_file_location('t', A.script); m = importlib.util.module_from_spec(s); s.loader.exec_module(m)
        try: r = m.run(g); print('script result:', r)
        except Exception as e: print('SCRIPT FAILED:', type(e).__name__, str(e)[:900])
    try:
        info = g.evaluate('''()=>{const W=document.documentElement.clientWidth,o=[],s=new Map();
          for(const e of document.querySelectorAll('body *')){const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const st=getComputedStyle(e);if(st.visibility==='hidden'||st.display==='none'||+st.opacity===0)continue;
            let p=e.parentElement,clip=false;while(p&&p!==document.body){const q=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(q.overflowX)){clip=true;break}p=p.parentElement}
            if(!clip&&(r.right>W+1||r.left<-1)&&!e.closest('svg'))o.push(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\\s+/)[0]:'')+' '+Math.round(r.left)+'..'+Math.round(r.right));
            if([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&!e.closest('svg')){const f=parseFloat(st.fontSize);if(f<12)s.set(f,(s.get(f)||e.textContent.trim().slice(0,30)))}}
          return {scrollW:document.documentElement.scrollWidth,W,over:o.slice(0,8),small:[...s].slice(0,5),h:document.documentElement.scrollHeight}}''')
        if info['scrollW'] > info['W'] + 1: bad.append(f"SIDEWAYS SCROLL: page is {info['scrollW']} px wide on a {info['W']} px screen")
        if info['over']: bad.append('sticks out: ' + ' | '.join(info['over']))
        if info['small']: bad.append('text under 12 px: ' + str(info['small']))
        h = info['h']
    except Exception as e: bad.append('could not measure: ' + str(e)[:200]); h = 0
    if A.full and h > 9000: g.screenshot(path=A.out, type='jpeg', quality=70, clip={'x': 0, 'y': 0, 'width': A.w, 'height': 9000}, full_page=True); print('page is', h, 'px tall; picture shows the first 9000')
    else: g.screenshot(path=A.out, type='jpeg', quality=82, full_page=A.full)
    b.close()
print(f'saved {A.out} ({A.w}x{A.h}{", full page" if A.full else ""}), page height {h}, waited {waited:.0f}s in the queue')
print('\n'.join(dict.fromkeys(bad)) if bad else 'no console errors, no overflow, no outside requests')
