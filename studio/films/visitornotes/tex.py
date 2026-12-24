"""Prints for the 3D sets. The covers, the signs and all Chinese words come out of the site's own files."""
import json
def run(p):
    D = '/home/claude/biz/films/visitornotes/tex/'; import base64
    V = p.evaluate('''()=>{const V=window.VN,m=V.makeNotes(V.SAMPLES.cafe,{}),o={};m.notes.forEach(n=>{const c=document.createElement('canvas');V.drawCover(c,{f:m.facts,title:n.title,style:n.style,line:V.lineUnder(m.facts),width:1080});o[n.id]=c.toDataURL('image/png')});
      return {c:o,items:m.notes[0].body.flat().filter(l=>l.zh.startsWith('·')).map(l=>[l.zh.replace(/[\\u0001\\u0002]/g,''),l.en]),types:Object.values(V.TYPES).map(t=>[t.zh,t.en]),stops:[[m.facts.route.from.zh,m.facts.route.from.en],...m.facts.route.legs.map(l=>[l.to.zh,l.to.en])],door:[m.facts.name,m.facts.nameEn],under:V.lineUnder(m.facts)}}''')
    for k, u in V['c'].items(): open(D + f'cover_{k}.png', 'wb').write(base64.b64decode(u.split(',')[1]))
    print(json.dumps({k: v for k, v in V.items() if k != 'c'}, ensure_ascii=False))
    ZH = "'Noto Sans CJK SC'"; css = "<style>*{box-sizing:border-box;margin:0}body{width:max-content;font-family:Outfit,%s;color:#0d2b23;background:#fff}" % ZH; fonts = "<link rel=stylesheet href='file:///home/claude/biz/sites/visitornotes/fonts.css'>"
    def shot(n, h, st=''): open('/tmp/vn/t.html', 'w').write(fonts + css + st + '</style>' + h); p.goto('file:///tmp/vn/t.html'); p.evaluate('document.fonts.ready'); p.wait_for_timeout(80); p.locator('#x').screenshot(path=D + n + '.png')
    S = "#x{display:inline-block;width:900px;height:360px;padding:0;text-align:center;border:22px solid #00573f;outline:14px solid #fff;outline-offset:-36px;background:%s;color:%s;display:flex;flex-direction:column;justify-content:center;border-radius:0} b{font-size:%dpx;line-height:1.1;font-weight:700;white-space:nowrap} small{font-size:%dpx;font-weight:600;line-height:1.15;white-space:nowrap}"
    for i, (z, e) in enumerate(V['stops']): shot(f'stop{i}', f"<div id=x><b>{z}</b><small>{e}</small></div>", S % ('#fff', '#0d2b23', 124 if len(z) > 4 else 150, 72))
    shot('stop9', f"<div id=x><b>{V['door'][0]}</b><small>{V['door'][1]}</small></div>", S % ('#00573f', '#fff', 134, 72))
    m = ''.join(f"<p>{z.replace('· ', '').rsplit(' ', 1)[0]}<i>{z.rsplit('$', 1)[1]}</i></p><small>{e.rsplit(',', 1)[0]}</small>" for z, e in V['items'])
    shot('menu', f"<div id=x>{m}</div>", "#x{width:720px;height:1000px;background:#0d3b2e;color:#fdf3d6;padding:58px 54px;display:flex;flex-direction:column;justify-content:center} p{font-weight:700;font-size:84px;display:flex;justify-content:space-between;margin-top:34px;line-height:1.1} i{font-style:normal;color:#ffc02e} small{font-size:52px;font-weight:500;color:#cfe6dc}")
    for k, i in (('bread', 1),): pass
    shot('band', "<div id=x>深水埗半日路线</div>", "#x{width:1500px;height:210px;background:#fdf3d6;color:#0d2b23;font-weight:800;font-size:150px;line-height:205px;text-align:center;letter-spacing:.06em}")
