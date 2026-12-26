"""Second cut of a film: a spoken story in full sentences, over the same 3D pictures and the real app shown large.
cut2.py SLUG voice            -> cut2/v_00.wav ... and the length of every scene
cut2.py SLUG stills [sec ...]  -> cut2/test/s_*.jpg (default: three per scene)
cut2.py SLUG film              -> '<Name> film v2.mp4'
Reads films/SLUG/cut2.json (or cut2.LANG.json with --lang LANG). Scene:
 say   what the voice says            cap  what is written (html, <br> allowed), the same message
 pic   {"k":"shot","src":"hook","a":0,"b":60}                         3D frames a..b, spread over the scene
       {"k":"app","frames":"ui_tool","a":0,"b":90,"bg":["tool",200]}  the app, large; step = number shown
       {"k":"html","bg":["win",60],"html":"..."}                      anything drawn; elements with data-in="0.4" appear at that share of the scene
 pad   seconds of quiet after the voice   min  shortest length in seconds   in  cut|fade|wipe"""
import sys, os, json, glob, subprocess, wave, math, fcntl, re
sys.path[:0] = ['/home/claude/voice', '/home/claude/biz/tools/film']
A = sys.argv[1:]; LANG = ''
if '--lang' in A: i = A.index('--lang'); LANG = A[i + 1]; del A[i:i + 2]
SLUG, CMD, REST = A[0], A[1], A[2:]; D = f'/home/claude/biz/films/{SLUG}/'; os.chdir(D); W = 'cut2' + ('_' + LANG if LANG else '') + '/'; os.makedirs(W + 'test', exist_ok=True); os.makedirs('h', exist_ok=True)
J = json.load(open('cut2' + ('.' + LANG if LANG else '') + '.json', encoding='utf-8')); S = J['scenes']; T = J['theme']; FPS = 30
for s_ in S:
    if s_['pic']['k'] == 'shot': s_['pic'].pop('until', None)      # the picture never stops before the scene does

def voice():
    from say import k, sf
    for i, s in enumerate(S):
        key = json.dumps([s['say'], J['voice'], J.get('speed', 1)]); o = f'{W}v_{i:02d}'
        if os.path.exists(o + '.key') and open(o + '.key').read() == key: continue
        a, sr = k.create(s['say'], voice=J['voice'], speed=J.get('speed', 1), lang=J.get('vlang', 'en-us')); sf.write(o + '.wav', a, sr); open(o + '.key', 'w').write(key)
def secs(p): w = wave.open(p); return w.getnframes() / w.getframerate()
def lay():
    t = 0
    for i, s in enumerate(S):
        v = secs(f'{W}v_{i:02d}.wav'); s['v0'] = t + round(s.get('lead', .2) * FPS); s['at'] = t; s['len'] = max(round((s.get('lead', .2) + v + s.get('pad', .3)) * FPS), round(s.get('min', 0) * FPS)); t += s['len']; s['vlen'] = v
    return t

LEN = {s['src']: s['len'] for s in json.load(open('film.json'))['shots']}
def meta(n): return json.load(open(f'n/{n}.json')) if os.path.exists(f'n/{n}.json') else {'frames': LEN[n]}
def have(n, k):
    for d in ('n', 'i'):
        if os.path.exists(f'{d}/{n}_{k:03d}.jpg'): return f'{d}/{n}_{k:03d}.jpg'
    if CMD == 'stills':   # 3D not drawn yet: nearest picture we have, only for test stills
        q = [(abs(int(re.search(r'_(\d+)\.jpg', p).group(1)) - k), p) for d in ('n', 'test') for p in glob.glob(f'{d}/{n}_[0-9]*.jpg')]
        if q: return min(q)[1]
def half(n, x):
    """picture at source frame x, to the nearest half frame; missing halves are computed once"""
    last = meta(n)['frames'] - 1; q = max(0, min(2 * last, round(x * 2)))
    if q % 2 == 0 or CMD == 'stills': p = have(n, q // 2); assert p, f'missing {n} {q // 2}'; return p
    o = f'h/{n}_{q:04d}.jpg'
    if not os.path.exists(o):
        import cv2, shutil; from mids import mid
        a, b = have(n, q // 2), have(n, q // 2 + 1)
        if HOLD.get(n) and any(x0 <= q / 2 <= x1 for x0, x1 in HOLD[n]): shutil.copy(a, o)
        else: cv2.imwrite(o, mid(cv2.imread(a), cv2.imread(b)), [cv2.IMWRITE_JPEG_QUALITY, 95])
    return o
HOLD = {s['src']: s['hold'] for s in json.load(open('film.json'))['shots'] if isinstance(s.get('hold'), list)}
ease = lambda x: x * x * (3 - 2 * x)

def css():
    f = '\n'.join(open(p, encoding='utf-8').read() for p in J.get('font_css', []))
    return f + f'''*{{box-sizing:border-box;margin:0}}body{{width:1920px;height:1080px;overflow:hidden;background:{T['paper']};font-family:{T['font']},"Noto Sans CJK HK","Noto Sans CJK SC",sans-serif;color:{T['ink']}}}
.sc{{position:absolute;inset:0;overflow:hidden;visibility:hidden}}.bg{{position:absolute;inset:0;width:1920px;height:1080px;transform-origin:50% 50%}}.bg.soft{{filter:blur(16px);transform:scale(1.06)}}.veil{{position:absolute;inset:0;background:{T['paper']};opacity:{T.get('veil', .72)}}}
.shade{{position:absolute;inset:0}}.cap{{position:absolute;font-weight:{T.get('weight', 800)};font-size:62px;line-height:1.14;letter-spacing:-.012em;text-wrap:balance}}.cap i{{font-style:normal;color:{T['accent']}}}
.tl{{left:90px;top:76px;width:900px}}.tr{{right:90px;top:76px;width:900px}}.bl{{left:90px;bottom:96px;width:1100px}}.bc{{left:120px;right:120px;bottom:84px;text-align:center}}.tc{{left:120px;right:120px;top:72px;text-align:center}}
.app{{position:absolute;right:76px;top:50%;border-radius:16px;overflow:hidden;box-shadow:0 34px 90px #0a0c2840,0 4px 14px #0a0c2822;background:#fff}}.app img{{display:block;width:100%}}
.side{{position:absolute;left:84px;top:50%;transform:translateY(-50%);width:{T.get('side', 500)}px}}.side .cap{{position:static;font-size:56px}}.n{{width:92px;height:92px;border-radius:50%;background:{T['accent']};color:{T.get('on', '#fff')};display:grid;place-items:center;font-weight:800;font-size:54px;margin-bottom:34px}}
.tag{{position:absolute;left:90px;bottom:44px;font-weight:800;font-size:30px;z-index:9}}.src{{position:absolute;right:44px;bottom:34px;font-size:20px;font-weight:600;padding:6px 14px;border-radius:6px;background:#fffffce8;color:#222}}
{J.get('css', '')}'''
def html():
    o = ''
    for i, s in enumerate(S):
        p = s['pic']; k = p['k']; b = f'<img class="bg{"" if k == "shot" else " soft"}">'
        if k == 'shot':
            c = f'<div class="shade" style="background:{s["shade"]}"></div>' if s.get('shade') else ''
            c += f'<div class="cap {s.get("pos", "tl")}" style="{s.get("style", "")}">{s["cap"]}</div>'
        elif k == 'app':
            c = f'<div class="veil"></div><div class="side">' + (f'<div class="n">{s["step"]}</div>' if s.get('step') else '') + f'<div class="cap" style="{s.get("style", "")}">{s["cap"]}</div></div><div class="app" style="width:{p.get("w", 1180)}px;{p.get("style", "")}"><img></div>'
        else: c = f'<div class="veil"></div>{p["html"]}'
        o += f'<div class="sc" id="s{i}">{b}{c}' + (f'<div class="tag" style="{s.get("tag", "")}">{J.get("tag", J["name"])}</div>' if s.get('tag') != 0 else '') + (f'<div class="src">{s["note"]}</div>' if s.get('note') else '') + '</div>'
    return o
def page():
    return f'''<!doctype html><meta charset="utf-8"><style>{css()}</style>{html()}<script>
const cl=x=>Math.max(0,Math.min(1,x)),out=x=>1-(1-cl(x))**3,io=x=>(x=cl(x),x*x*(3-2*x));
async function src(e,s){{if(e.dataset.s!==s){{e.dataset.s=s;e.src=s;await e.decode()}}}}
window.F=async(L)=>{{document.querySelectorAll('.sc').forEach(e=>e.style.visibility='hidden');
 for(const l of L){{const e=document.getElementById('s'+l.i);e.style.visibility='visible';e.style.zIndex=l.z;e.style.opacity=l.o;e.style.clipPath=l.r?`circle(${{l.r}}px at 960px 540px)`:'none';
  const b=e.querySelector('.bg');await src(b,l.p);b.style.transform=`scale(${{l.s}})`;const a=e.querySelector('.app');if(a){{await src(a.firstChild,l.u);a.style.transform=`translateY(calc(-50% + ${{(1-out(l.f/18))*90}}px)) scale(${{l.as}})`;a.style.opacity=out(l.f/12)}}
  const c=e.querySelector('.cap');if(c){{c.style.opacity=out((l.f-3)/12);c.style.transform=`translateY(${{(1-out((l.f-3)/14))*26}}px)`}}const n=e.querySelector('.n');if(n)n.style.transform=`scale(${{out(l.f/12)}})`;
  e.querySelectorAll('[data-in]').forEach(d=>{{const t=out((l.f-d.dataset.in*l.n)/12);d.style.opacity=t;d.style.transform=`translateY(${{(1-t)*30}}px)`}});
  e.querySelectorAll('[data-dim]').forEach(d=>{{d.style.opacity=1-.78*io((l.f-d.dataset.dim*l.n)/10)}})}}}}</script>'''
def state(f):
    i = max(j for j, s in enumerate(S) if s['at'] <= f); r = [one(i, f - S[i]['at'], 1)]; t = (f - S[i]['at'] + 1) / 12; tr = S[i].get('in', 'fade')
    if i and t < 1 and tr != 'cut':
        r.insert(0, one(i - 1, S[i - 1]['len'] - 1, 0))
        if tr == 'wipe': r[1]['r'] = 2300 * ease(t) ** 1.5 + 1
        else: r[1]['o'] = ease(t)
    return r
def one(i, k, z):
    s = S[i]; p = s['pic']; e = k / max(1, s['len'] - 1); d = dict(i=i, f=k, n=s['len'], z=z, o=1, r=0, s=1, u=None)
    if p['k'] == 'shot':
        x = p['a'] + (p['b'] - p['a']) * min(1, e / p.get('until', 1)); d['p'] = half(p['src'], x); q = p.get('zoom', [1, 1.025]); d['s'] = q[0] + (q[1] - q[0]) * e
    else:
        d['p'] = have(*p['bg']); d['s'] = 1.06
        if p['k'] == 'app':
            fs = UI.setdefault(p['frames'], sorted(glob.glob(p['frames'] + '/u_*.jpg'))); x = p['a'] + (p['b'] - p['a']) * min(1, e / p.get('until', 1)); d['u'] = fs[min(len(fs) - 1, int(x))]; d['as'] = 1 + p.get('grow', .02) * e
    return d
UI = {}
def browser():
    from playwright.sync_api import sync_playwright
    l = open(os.environ.get('BIZ_LOCK', '/tmp/biz_browser.lock') if CMD == 'stills' else '/tmp/biz_film2.lock', 'w'); fcntl.flock(l, fcntl.LOCK_EX); p = sync_playwright().start(); b = p.chromium.launch(args=['--allow-file-access-from-files']); g = b.new_page(viewport={'width': 1920, 'height': 1080}); g.on('pageerror', lambda e: print('ERROR', e)); n = f'_cut2{LANG}.html'; open(n, 'w', encoding='utf-8').write(page()); g.goto('file://' + D + n); g.evaluate('document.fonts.ready'); return p, b, g, l
def sound(end):
    """music and effects from score.py, then the voice on top, music pulled down while it speaks"""
    import numpy as np
    j = json.load(open('film.json')); at = {}; t = 0
    for s in j['shots']: at[s['src']] = (t, s['len']); t += s['len']
    ev = [[s['at'], 'whoosh', .45] for s in S[1:]]
    for s in S:
        p = s['pic']
        if p['k'] == 'shot':
            o, n = at[p['src']]
            for e in j['audio']['events']:
                x = e[0] - o
                if p['a'] <= x <= p['b'] and x < n and e[1] != 'whoosh': ev.append([round(s['at'] + (x - p['a']) / max(1, p['b'] - p['a']) * s['len'] * p.get('until', 1)), e[1], (e[2] if len(e) > 2 else 1) * .7] + e[3:])
        for q in s.get('fx', []):
            k = q[0] * s['len']; n = p['b'] - p['a'] if p['k'] == 'app' else 0
            if n and q[0] >= .1 and n <= s['len'] - 6: k = max(0, min(10, s['len'] - 6 - n)) + n * min(1, q[0] / p.get('until', 1))      # the app plays at its natural speed
            ev.append([round(s['at'] + k)] + q[1:])
    c = S[J.get('turn', 2)]['at']; a = dict(j['audio'], parts=[[0, 'still'], [c, 'groove'], [S[-3]['at'], 'full'], [S[-1]['at'], 'end']], events=sorted(ev, key=lambda e: e[0])); json.dump({'shots': [{'len': end}], 'audio': a}, open(W + 'film.json', 'w'))
    subprocess.check_call(['python3', '/home/claude/biz/tools/film/score.py', f'{SLUG}/{W[:-1]}'])
    I = []; F = ''
    for i, s in enumerate(S): I += ['-i', f'{W}v_{i:02d}.wav']; ms = round(s['v0'] / FPS * 1000); F += f'[{i + 1}:a]aresample=48000,adelay={ms}:all=1[v{i}];'
    F += ''.join(f'[v{i}]' for i in range(len(S))) + f'amix=inputs={len(S)}:normalize=0,apad=whole_dur={end / FPS:.3f},highpass=f=75,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-2:LRA=7,aresample=48000,pan=stereo|c0=c0|c1=c0,asplit[va][vb];[0:a]loudnorm=I=-23:TP=-4:LRA=9,aresample=48000[m];[m][va]sidechaincompress=threshold=0.02:ratio=5:attack=40:release=450[d];[d][vb]amix=inputs=2:normalize=0,alimiter=limit=0.75:level=false[o]'
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', W + 'sound.wav'] + I + ['-filter_complex', F, '-map', '[o]', '-ar', '48000', '-t', f'{end / FPS:.3f}', W + 'mix.wav'])

voice(); END = lay()
if CMD == 'voice':
    n = 0
    for i, s in enumerate(S): w = len(re.sub('<[^>]+>', ' ', s['cap'] if s['pic']['k'] != 'html' else s['say']).split()); print(i, s['pic']['k'], 'at', round(s['at'] / 30, 1), 'len', round(s['len'] / 30, 1), 'voice', round(s['vlen'], 1), '|', s['say'])
    print('total', round(END / 30, 1), 's')
if CMD == 'stills':
    p, b, g, _ = browser(); L = [int(float(x) * 30) for x in REST] or [s['at'] + int(s['len'] * q) for s in S for q in (.35, .92)]
    for f in L: g.evaluate('L=>F(L)', state(min(f, END - 1))); g.wait_for_timeout(50); g.screenshot(path=f'{W}test/s_{f:04d}.jpg', type='jpeg', quality=88)
    b.close(); p.stop(); print(len(L), 'stills', 'of', END)
if CMD in ('film', 'sound'):
    sound(END)
if CMD == 'film':      # in pieces of 10 s: a stopped render goes on where it was
    import hashlib; N = 300; o = f"{J['name']} film v2{'-' + LANG if LANG else ''}.mp4"
    key = hashlib.md5((json.dumps(J, sort_keys=True) + ''.join(str(s['len']) + '|' for s in S)).encode()).hexdigest()[:10]; Q = f'{W}seg_{key}/'; os.makedirs(Q, exist_ok=True); g = None
    for c in range(0, END, N):
        q = f'{Q}{c:05d}.mp4'
        if os.path.exists(q): continue
        if g is None: p, b, g, _ = browser()
        f = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-video_track_timescale', '15360', q[:-4] + '.part.mp4'], stdin=subprocess.PIPE)
        for i in range(c, min(END, c + N)): g.evaluate('L=>F(L)', state(i)); f.stdin.write(g.screenshot(type='jpeg', quality=92))
        f.stdin.close(); assert f.wait() == 0; os.rename(q[:-4] + '.part.mp4', q); print(min(END, c + N), 'of', END, flush=True)
    if g: b.close(); p.stop()
    open(Q + 'list.txt', 'w').write(''.join(f"file '{c:05d}.mp4'\n" for c in range(0, END, N)))
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', Q + 'list.txt', '-c', 'copy', W + '_v.mp4'])
if CMD == 'film' and os.path.exists(W + '_v.mp4'):
    o = f"{J['name']} film v2{'-' + LANG if LANG else ''}.mp4"
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', W + '_v.mp4', '-i', W + 'mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', W + '_f.mp4']); os.replace(W + '_f.mp4', o); print(o, os.path.getsize(o), round(END / 30, 1), 's')
