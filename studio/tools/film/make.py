"""Put a film together. Folder: /home/claude/biz/films/<slug>/ with film.json, n/ (3D frames), ui*/ (filmed app).
make.py SLUG stills 30 120 300   -> test/film_030.jpg ... (uses quick 3D test frames when the real ones are not drawn yet)
make.py SLUG mids                -> draws the in-between 3D frames into i/
make.py SLUG film                -> '<Name> film.mp4' (full HD, with sound), poster.jpg, web/film-00.js ... (small copy for the site)
make.py SLUG check               -> what is still missing"""
import sys, os, json, glob, re, subprocess, base64, math, html, fcntl
SLUG, CMD, REST = sys.argv[1], sys.argv[2], sys.argv[3:]; D = f'/home/claude/biz/films/{SLUG}/'; os.chdir(D); J = json.load(open('film.json', encoding='utf-8')); T = '/home/claude/biz/tools/film/'
SH = J['shots']; t = 0
for s in SH: s['at'] = t; t += s['len']
END = t
def meta(n):
    p = f'n/{n}.json'; return json.load(open(p)) if os.path.exists(p) else None
def plate(s, k):
    """best picture we have for source frame k"""
    n = s['src']; m = meta(n); last = (m['frames'] if m else 9999) - 1; k = min(max(0, k), last)
    if 'still' in s: k = s['still']
    for d in ('n', 'i'):
        if os.path.exists(f'{d}/{n}_{k:03d}.jpg'): return f'{d}/{n}_{k:03d}.jpg', k
    if CMD == 'film': raise SystemExit(f'missing 3D frame {n} {k}')
    c = [(abs(int(re.search(r'_(\d+)\.jpg', p).group(1)) - k), p) for d in ('n', 'test') for p in glob.glob(f'{d}/{n}_[0-9]*.jpg') if 'tmp' not in p]
    return (min(c)[1] if c else None), k
FR = []
for f in range(END):
    i = max(j for j, s in enumerate(SH) if s['at'] <= f); FR.append(i)
def state(f):
    """what each of the two layers shows at film frame f"""
    r = []; i = FR[f]; s = SH[i]; L = [(i, f - s['at'])]; tr = s.get('in', 'cut'); d = s.get('in_len', 13)
    if i and tr != 'cut' and f - s['at'] < d: L.insert(0, (i - 1, SH[i - 1]['len'] - 1))
    for j, k in L:
        q = SH[j]; g = int(k * q.get('speed', 1)) + q.get('from', 0); p, kk = plate(q, g); m = meta(q['src']); u = None
        if q.get('ui'):
            U = q['ui']; a = k - U.get('at', 0); fs = UI[(j)]; img = fs[min(max(0, int(a * U.get('speed', 1)) + U.get('from', 0)), len(fs) - 1)] if fs else None
            c = (m or {}).get('screens', {}).get(str(min(kk, (m or {'frames': 1})['frames'] - 1)), {}).get(U.get('screen', 'phone')) or TESTC.get((q['src'], U.get('screen', 'phone')))
            u = dict(img=img, c=c, r=U.get('radius', .125 if U.get('screen', 'phone') == 'phone' else .012), o=min(1, max(0, (a + 6) / 6)) if U.get('at') else 1)
        z = q.get('zoom', [1, 1]); x = q.get('pan', [0, 0, 0, 0]); e = k / max(1, q['len'] - 1); e = e * e * (3 - 2 * e) if q.get('ease', 1) else e
        r.append(dict(p=p, u=u, z=z[0] + (z[1] - z[0]) * e, x=x[0] + (x[2] - x[0]) * e, y=x[1] + (x[3] - x[1]) * e))
    w = None if len(r) < 2 else dict(k=tr, t=(f - s['at'] + 1) / d, at=s.get('wipe', [960, 540])); return dict(l=r, w=w)
UI = {j: sorted(glob.glob(s['ui']['frames'] + '/u_*.jpg')) for j, s in enumerate(SH) if s.get('ui')}; TESTC = {}
for p in glob.glob('test/*.corners.json'):
    for k, v in json.load(open(p)).items(): TESTC[(os.path.basename(p).split('.')[0], k)] = v
def stage():
    css = '\n'.join(open(p, encoding='utf-8').read() for p in J.get('font_css', [])) + J.get('css', '')
    caps = ''.join(f'<div class="cap {c.get("pos", "tl")}" id="c{i}" style="{c.get("style", "")}">' + ''.join(f'<span class="ln"><span>{l}</span></span>' for l in c['html'].split('<br>')) + '</div>' for i, c in enumerate(J.get('captions', [])))
    return f'''<!doctype html><meta charset="utf-8"><style>*{{box-sizing:border-box;margin:0}}{css}
body{{width:1920px;height:1080px;overflow:hidden;background:{J.get("back", "#000")};font-family:{J.get("font", "Inter")},"Noto Sans CJK HK",sans-serif}}
.ly{{position:absolute;inset:0;overflow:hidden}}.mv{{position:absolute;inset:0;transform-origin:50% 50%}}.mv>img{{position:absolute;inset:0;width:1920px;height:1080px}}.ui{{position:absolute;left:0;top:0;transform-origin:0 0;overflow:hidden}}.ui img{{display:block;width:100%;height:100%}}
.cap{{position:absolute;z-index:5;font-weight:700;font-size:78px;line-height:1.06;letter-spacing:-.015em;visibility:hidden}}.ln{{display:block;overflow:hidden;padding:.06em .04em .14em 0;margin-bottom:-.14em}}.ln>span{{display:inline-block;will-change:transform}}
.tl{{left:100px;top:92px}}.tr{{right:100px;top:92px;text-align:right}}.bl{{left:100px;bottom:92px}}.br{{right:100px;bottom:92px;text-align:right}}.tc{{left:0;right:0;top:88px;text-align:center}}.bc{{left:0;right:0;bottom:88px;text-align:center}}.ml{{left:100px;top:50%;transform:translateY(-50%)}}.mr{{right:100px;top:50%;transform:translateY(-50%);text-align:right}}
.sm{{font-size:34px;font-weight:600;letter-spacing:0;line-height:1.3}}.pill .ln>span{{padding:16px 32px;border-radius:18px}}
#note{{position:absolute;right:40px;bottom:30px;font-size:19px;font-weight:500;padding:5px 13px;border-radius:9px;background:#fffffcd0;color:#222;visibility:hidden;z-index:4}}</style>
<div class="ly" id="A"><div class="mv"><img><div class="ui"><img></div></div></div><div class="ly" id="B"><div class="mv"><img><div class="ui"><img></div></div></div>{caps}<div id="note">{J.get("note", "Sample data")}</div>
<script>const C={json.dumps([[c["from"], c["to"], c.get("out", 8)] for c in J.get("captions", [])])},N={json.dumps(J.get("note_at", [0, 0]))},cl=x=>Math.max(0,Math.min(1,x)),out=x=>1-(1-cl(x))**3,io=x=>(x=cl(x),x*x*(3-2*x));
async function src(e,s){{if(!s){{e.style.visibility='hidden';return}}e.style.visibility='';if(e.dataset.s!==s){{e.dataset.s=s;e.src=s;await e.decode()}}}}
function mat(w,h,q){{const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q.map(p=>[p[0]*1920,p[1]*1080]),dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,k=(dx1*dy3-dx3*dy1)/D;
 const a=x1-x0+g*x1,b=x3-x0+k*x3,d=y1-y0+g*y1,e=y3-y0+k*y3;return`matrix3d(${{a/w}},${{d/w}},0,${{g/w}},${{b/h}},${{e/h}},0,${{k/h}},0,0,1,0,${{x0}},${{y0}},0,1)`}}
async function lay(el,l){{el.style.visibility=l?'':'hidden';if(!l)return;const m=el.firstChild,[im,ui]=m.children;m.style.transform=`translate(${{l.x}}px,${{l.y}}px) scale(${{l.z}})`;await src(im,l.p);if(l.u&&l.u.img&&l.u.c){{ui.style.visibility='';ui.style.opacity=l.u.o;await src(ui.firstChild,l.u.img);const i=ui.firstChild,w=i.naturalWidth,h=i.naturalHeight;ui.style.width=w+'px';ui.style.height=h+'px';ui.style.borderRadius=(l.u.r*w)+'px';ui.style.transform=mat(w,h,l.u.c)}}else{{ui.style.visibility='hidden'}}}}
window.F=async(f,s)=>{{const A=document.getElementById('A'),B=document.getElementById('B');await lay(A,s.l[0]);await lay(B,s.l[1]);B.style.clipPath='none';B.style.transform='';A.style.transform='';B.style.opacity=1;
 if(s.w){{const t=io(s.w.t);if(s.w.k==='wipe')B.style.clipPath=`circle(${{2300*t**1.5}}px at ${{s.w.at[0]}}px ${{s.w.at[1]}}px)`;else if(s.w.k==='left'){{B.style.transform=`translateX(${{1920*(1-t)}}px)`;A.style.transform=`translateX(${{-1920*t}}px)`}}else if(s.w.k==='up'){{B.style.transform=`translateY(${{1080*(1-t)}}px)`;A.style.transform=`translateY(${{-1080*t}}px)`}}else if(s.w.k==='bar')B.style.clipPath=`inset(0 ${{100*(1-t)}}% 0 0)`;else B.style.opacity=t}}
 C.forEach(([a,b,o],i)=>{{const e=document.getElementById('c'+i),on=f>=a&&f<=b;e.style.visibility=on?'visible':'hidden';if(!on)return;const q=io((f-(b-o))/o);e.style.opacity=1-q;[...e.children].forEach((l,k)=>{{const p=out((f-a-k*4)/16);l.firstChild.style.transform=`translateY(${{(1-p)*112}}%)`}})}});
 document.getElementById('note').style.visibility=f>=N[0]&&f<N[1]?'visible':'hidden'}}</script>'''
def browser():
    from playwright.sync_api import sync_playwright
    lock = open('/tmp/biz_browser.lock', 'w'); fcntl.flock(lock, fcntl.LOCK_EX); p = sync_playwright().start(); b = p.chromium.launch(args=['--allow-file-access-from-files']); g = b.new_page(viewport={'width': 1920, 'height': 1080}); g.on('pageerror', lambda e: print('ERROR', e)); open('_stage.html', 'w', encoding='utf-8').write(stage()); g.goto('file://' + D + '_stage.html'); g.evaluate('document.fonts.ready'); return p, b, g, lock
if CMD == 'check':
    for s in SH:
        m = meta(s['src']); n = len(glob.glob(f'n/{s["src"]}_???.jpg')); print(s['src'], 'film frames', s['at'], 'to', s['at'] + s['len'] - 1, '| 3D frames', n, 'of', math.ceil(m['frames'] / m['step']) + 1 if m else '?', '| app frames', len(UI[SH.index(s)]) if s.get('ui') else '-')
    print('total', END, 'frames =', round(END / 30, 1), 's')
if CMD == 'stills':
    os.makedirs('test', exist_ok=True); p, b, g, _ = browser()
    for f in map(int, REST): g.evaluate('([f,s])=>F(f,s)', [f, state(f)]); g.wait_for_timeout(60); g.screenshot(path=f'test/film_{f:03d}.jpg', type='jpeg', quality=88); print('test/film_%03d.jpg' % f)
    b.close(); p.stop()
if CMD == 'mids':
    sys.path.insert(0, T); import cv2; from mids import mid
    os.makedirs('i', exist_ok=True)
    for s in SH:
        if 'still' in s: continue
        n = s['src']; m = meta(n); H = s.get('hold', []); c = [0, 0]
        if not m or m['step'] == 1: continue
        for k in range(1, m['frames'] - 1, 2):
            o = f'i/{n}_{k:03d}.jpg'
            if os.path.exists(o) or os.path.exists(f'n/{n}_{k:03d}.jpg'): continue
            a, b = (cv2.imread(f'n/{n}_{q:03d}.jpg') for q in (k - 1, k + 1))
            if b is None: b = a
            if H == 'all' or any(x <= k <= y for x, y in H): import shutil; shutil.copy(f'n/{n}_{k - 1:03d}.jpg', o); c[0] += 1
            else: cv2.imwrite(o, mid(a, b), [cv2.IMWRITE_JPEG_QUALITY, 95]); c[1] += 1
        print(n, 'held', c[0], 'computed', c[1], flush=True)
if CMD == 'film':
    p, b, g, _ = browser(); N = J['name']; o = f'{N} film.mp4'
    f = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '_v.tmp.mp4'], stdin=subprocess.PIPE)
    for i in range(END): g.evaluate('([f,s])=>F(f,s)', [i, state(i)]); f.stdin.write(g.screenshot(type='jpeg', quality=94))
    f.stdin.close(); assert f.wait() == 0; g.evaluate('([f,s])=>F(f,s)', [J.get('poster', END - 20), state(J.get('poster', END - 20))]); g.screenshot(path='poster.jpg', type='jpeg', quality=90); b.close(); p.stop()
    assert subprocess.run(['python3', T + 'score.py', SLUG]).returncode == 0
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', '_v.tmp.mp4', '-i', 'sound.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', '_f.tmp.mp4']); os.replace('_f.tmp.mp4', o); CMD = 'web'
    print(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-show_entries', 'stream=codec_name,width,height,nb_read_packets,duration', '-of', 'csv=p=0', o], capture_output=True, text=True).stdout, os.path.getsize(o))
if CMD == 'web':
    N = J['name']; os.makedirs('web', exist_ok=True); [os.remove(x) for x in glob.glob('web/*')]
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{N} film.mp4', '-vf', 'scale=960:540:flags=lanczos,fps=24', '-c:v', 'libx264', '-preset', 'slower', '-crf', J.get('web_crf', '30'), '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '48k', '-ac', '1', '-movflags', '+faststart', 'web/film.mp4'])
    q = base64.b64encode(open('web/film.mp4', 'rb').read()).decode(); k = 58000; parts = [q[i:i + k] for i in range(0, len(q), k)]
    for i, x in enumerate(parts): open(f'web/film-{i:02d}.js', 'w').write(f'(window.FILM=window.FILM||[])[{i}]="{x}";\n')
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'poster.jpg', '-vf', 'scale=960:-2', '-c:v', 'libwebp', '-quality', '62', 'web/poster.webp']); open('web/poster.webp.b64', 'w').write(base64.b64encode(open('web/poster.webp', 'rb').read()).decode())
    print('web copy', os.path.getsize('web/film.mp4'), 'bytes in', len(parts), 'parts; poster', os.path.getsize('web/poster.webp'))
