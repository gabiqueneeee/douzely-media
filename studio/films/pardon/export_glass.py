"""takes the mist, the evening outside, the thick mist and the handwriting out of the app itself, for the 3D window"""
import base64, json, sys; from playwright.sync_api import sync_playwright
D='/home/claude/douzely-media/sites/pardon/'; W,H=1440,800
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2)
    def serve(r):
        u=r.request.url.split('pardon.test/')[1].split('?')[0] or 'index.html'
        r.fulfill(path='fake.js') if u=='ear.js' else r.fulfill(body='',content_type='text/javascript') if u in('play.js','sw.js') else r.fulfill(path=D+u)
    g.route('http://pardon.test/**',serve); g.goto('http://pardon.test/?lang=fr'); g.wait_for_timeout(1500)
    o=g.evaluate('''([W,H,SEEDS])=>{const c=document.createElement('canvas'),p=new Pane(c);p.size(W,H);const png=(x,t='image/jpeg')=>x.toDataURL(t,.96);
      const r={};
      const lay=(sec,seed,box,max)=>{const v=Trace.invented(sec,seed);return Trace.page(v.env,v.sil,box,max,.4,9)};
      const pack=q=>({w:q.width,s:q.s,n:q.n,strokes:q.strokes.map(k=>({a:k.a,b:k.b,row:k.row,pts:k.pts.map(z=>[+z[0].toFixed(2),+z[1].toFixed(2),+z[2].toFixed(3),+(z[3]??.6).toFixed(3)])}))});
      for(const sd of SEEDS)r['s'+sd]=pack(lay(11,sd,{x:130,y:265,w:1180,h:440},6.4));
      const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
      r.mist=png(p.mist);r.dense=png(p.dense);r.deep=png(p.deep);r.scene=png(p.scene);return r}''',[W,H,[int(x) for x in sys.argv[1:]]])
    for k in('mist','dense','deep','scene'): open(f'tex/{k}.jpg','wb').write(base64.b64decode(o.pop(k).split(',')[1]))
    json.dump(o,open('tex/ink.json','w')); print({k:(v['w'],v['s'],v['n'],len(v['strokes']),[(round(s['a'],1),round(s['b'],1),s['row']) for s in v['strokes']]) for k,v in o.items()}); b.close()
