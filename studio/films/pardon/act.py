"""films the real app (pretend microphone). act.py CLIP LANG -> ui_CLIP_LANG/u_0000.jpg ... 30 pictures a second, 390x844 at 2.2"""
import sys, os, shutil; from playwright.sync_api import sync_playwright
D='/home/claude/douzely-media/sites/pardon/'; H='/home/claude/biz/films/pardon/'; LG=sys.argv[1]; ONLY=sys.argv[2:]; WHO={'fr':'Léa','en':'Lea'}[LG]
RING='''()=>{const r=document.createElement('div');r.id='ring';r.style.cssText='position:fixed;z-index:99;width:74px;height:74px;margin:-37px;border-radius:50%;background:rgba(255,255,255,.34);border:3px solid rgba(255,255,255,.95);box-shadow:0 2px 14px rgba(0,30,40,.35);opacity:0;left:0;top:0;pointer-events:none';document.body.append(r)}'''
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2.2,has_touch=True,is_mobile=True,locale='fr-FR'); g=c.new_page(); g.on('pageerror',lambda e:print('ERR',e))
    def serve(r):
        u=r.request.url.split('pardon.test/')[1].split('?')[0] or 'index.html'
        r.fulfill(path=H+'fake.js') if u=='ear.js' else r.fulfill(body='',content_type='text/javascript') if u in('play.js','sw.js') else r.fulfill(path=D+u)
    c.route('http://pardon.test/**',serve); g.clock.install(time=1799200000); g.goto('http://pardon.test/?lang='+LG); g.evaluate(RING); st={'t':0.,'rec':None,'n':0}
    def tick():
        a=round(st['t']); st['t']+=1000/30; g.clock.run_for(round(st['t'])-a)
        if st['rec']:
            g.evaluate("()=>{for(const a of document.getAnimations()){const t=performance.now();a.__s??=t;a.pause();a.currentTime=t-a.__s}}")
            g.screenshot(path=f"{st['rec']}/u_{st['n']:04d}.jpg",type='jpeg',quality=93,animations='allow'); st['n']+=1
    def go(sec):
        for _ in range(round(sec*30)): tick()
    def settle(ms=140): g.wait_for_timeout(ms)
    def rec(name):
        if st['rec']: print(st['rec'].split('/')[-1],st['n'],'frames')
        st['rec']=None
        if name and (not ONLY or name in ONLY): d=f'{H}ui_{name}_{LG}'; shutil.rmtree(d,ignore_errors=True); os.makedirs(d); st.update(rec=d,n=0)
    def press(x,y,act):
        """the finger comes, presses, and goes: .2 s before, .35 after"""
        for i in range(6): g.evaluate("([x,y,k])=>{ring.style.left=x+'px';ring.style.top=y+'px';ring.style.opacity=k;ring.style.transform=`scale(${1.5-.5*k})`}",[x,y,(i+1)/6]); tick()
        g.evaluate(act) if act else None; settle()
        for i in range(9): g.evaluate("k=>{ring.style.opacity=1-k;ring.style.transform=`scale(${1+.35*k})`}",(i+1)/9); tick()
    def click(d,x=195,y=737): press(x,y,f"document.querySelector('[data-do={d}]').click()"); 
    def quiet(d): g.evaluate(f"document.querySelector('[data-do={d}]').click()"); settle()
    g.evaluate("Ear.env=[...Trace.invented(120,31).env]"); go(1); quiet('who'); go(1); quiet('hand'); go(1.6); settle(900)
    rec('talk'); go(.5)
    for i in range(len(WHO)): g.evaluate("s=>{const w=document.querySelector('#who');w.value=s;w.dispatchEvent(new Event('input',{bubbles:true}))}",WHO[:i+1]); go(.13)
    go(.45); click('live'); go(3.2); rec(None); go(5)
    TAP="(()=>{const a=document.querySelector('.all');a.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:214,clientY:500}))})()"
    rec('tap'); go(1.4); press(214,500,TAP); go(3.2); rec(None); go(5)
    quiet('end'); go(.8); quiet('endYes'); settle(300); go(1.6); settle(900)
    rec('again'); go(.7); click('hear'); go(3.0); 
    g.evaluate("Play.stop()"); settle(); go(.25); g.evaluate("Ear.env=[...Trace.invented(60,42).env]"); click('redo'); go(5.0); rec(None); go(2); quiet('done'); settle(300); go(1.4); settle(900)
    rec('clear'); go(.8); press(110,737,"document.querySelector('[data-do=clear]').click()"); settle(250); go(4.2); rec(None)
    b.close()
