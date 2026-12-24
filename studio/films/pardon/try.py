import sys; from playwright.sync_api import sync_playwright
D='/home/claude/douzely-media/sites/pardon/'
LG=sys.argv[1] if len(sys.argv)>1 else 'fr'
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=1.2,has_touch=True,is_mobile=True,locale='fr-FR'); g=c.new_page()
    g.on('pageerror',lambda e:print('ERR',e)); g.on('console',lambda m:print('LOG',m.text) if m.type=='error' else None)
    def serve(r):
        u=r.request.url.split('pardon.test/')[1].split('?')[0] or 'index.html'
        if u=='ear.js': return r.fulfill(body=open('fake.js').read(),content_type='text/javascript')
        if u in('play.js','sw.js'): return r.fulfill(body='',content_type='text/javascript')
        r.fulfill(path=D+u)
    c.route('http://pardon.test/**',serve); g.clock.install(time=1799200000)
    g.goto('http://pardon.test/?lang='+LG); n=[0]
    def snap(k): g.screenshot(path=f'/tmp/p_{n[0]:02d}_{k}.png'); n[0]+=1; print(k, g.evaluate('App.cur'), g.locator('#ui').inner_text().replace('\n',' | ')[:170])
    def go(ms): 
        for _ in range(ms//50): g.clock.run_for(50)
        g.wait_for_timeout(60)
    def do(d): g.evaluate("d=>document.querySelector(`[data-do=${d}]`).click()",d); g.wait_for_timeout(120); go(200); g.wait_for_timeout(80)
    go(1500); snap('try'); do('who'); go(1500); snap('who'); do('hand'); go(1500); snap('hand')
    g.evaluate("Fake; document.querySelector('#who').value='Léa'"); do('live'); go(9000); snap('listen1'); go(9000); snap('listen2')
    g.evaluate("document.querySelector('.all').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:200,clientY:480}))"); g.wait_for_timeout(80); go(600); snap('tap'); go(9000); snap('listen3')
    do('end'); go(1500); snap('end'); do('endYes'); go(2500); snap('moment'); do('hear'); go(2500); snap('hear'); go(9000); snap('heard'); do('redo'); go(6000); snap('redo'); do('done'); go(2000); snap('judge'); do('clear'); go(1200); snap('two'); go(3000); snap('two2'); 
    try: do('both'); go(5000); snap('both'); go(14000); snap('both2'); do('line'); go(3000); snap('line')
    except Exception as e: print(str(e)[:300])
    b.close()
