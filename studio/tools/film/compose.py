"""compose.py SLUG FROM TO : draws the missing 3D pictures of this stretch, then photographs the finished frames into seg/00000.mp4"""
import sys, os, json, gzip, subprocess, glob, base64, time
SLUG, A, B = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); D = f'/home/claude/biz/films/{SLUG}/'; os.chdir(D); J = json.load(gzip.open('states.json.gz', 'rt')); ST = J['states'][A:B]; todo = {}
for L in ST:
    for l in L:
        if l['p'] in J['need']: n, x = J['need'][l['p']]; todo.setdefault(n, set()).add(x)
for n, xs in todo.items():
    p = f'/tmp/{SLUG}_{n}_{A}.json'; json.dump(sorted(xs), open(p, 'w')); print(n, len(xs), 'pictures', flush=True); subprocess.check_call(['python3', '/home/claude/biz/tools/film/exact.py', SLUG, n, p, os.environ.get('SPP', '12')])
for v in glob.glob('ui_*.mp4'):
    u = v[:-4]
    if not os.path.isdir(u): os.makedirs(u); subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', v, '-start_number', '0', '-qmin', '1', '-q:v', '1', f'{u}/u_%04d.jpg'])
from playwright.sync_api import sync_playwright
os.makedirs('seg', exist_ok=True); o = f'seg/{A:05d}.mp4'; t = time.time()
with sync_playwright() as P:
    b = P.chromium.launch(args=['--allow-file-access-from-files']); g = b.new_page(viewport={'width': 1920, 'height': 1080}); g.on('pageerror', lambda e: print('ERROR', e)); g.goto('file://' + D + 'page.html'); g.evaluate('document.fonts.ready'); g.wait_for_timeout(500)
    f = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-video_track_timescale', '15360', o + '.part.mp4'], stdin=subprocess.PIPE)
    for L in ST: g.evaluate('L=>F(L)', L); f.stdin.write(g.screenshot(type='jpeg', quality=95))
    f.stdin.close(); assert f.wait() == 0; b.close()
os.rename(o + '.part.mp4', o); print('OK', o, len(ST), 'frames', round(time.time() - t), 's')
