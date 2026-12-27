# python3 preview.py NAME [FROM TO] : a small quick film of a Blender reel with its sound, /tmp/NAME.preview.mp4, and strips of pictures every 0.2 s to judge the movement: /tmp/NAME.strip1.jpg ...
# check.mjs reads the same pictures (bl/_NAME) to be sure that something always moves. Two pictures are drawn at the same time, 15 a second.
import sys, os, json, subprocess, hashlib, glob, shutil; here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
n = sys.argv[1]; S = json.load(open(f'scripts/{n}.json')); T = json.load(open(f'scripts/{n}.time.json')); L = T['blend'][1]; part = len(sys.argv) > 3; A, B = (int(float(sys.argv[2])*30)//2*2, min(L, int(float(sys.argv[3])*30))) if part else (0, L); out = f'bl/_{n}'
def stamp(): h = hashlib.md5(); [h.update(open(f, 'rb').read()) for f in sorted(glob.glob('blend/*.py')+glob.glob('blend/cast/*.py'))+[f'scripts/{n}.time.json']]; return h.hexdigest()
if __name__ == '__main__':
    if not part: shutil.rmtree(out, ignore_errors=True)
    os.makedirs(out, exist_ok=True); k = os.cpu_count(); P = [subprocess.Popen(['python3', 'blend.py', S['blend'], str(L), str(A+2*i), str(B), out, json.dumps({**S.get('blendArgs', {}), '_film': n, '_px': 270, '_smp': 5, '_step': 2*k, '_threads': 1})], stdout=subprocess.DEVNULL) for i in range(k)]
    if any(p.wait() for p in P): raise SystemExit('the scene has an error')
    if not part: open(out+'/stamp', 'w').write(stamp())
    fs = [f'{out}/{i:04d}.jpg' for i in range(A, B, 2)]; open('/tmp/_pv.txt', 'w').write(''.join(f"file '{here}/{f}'\nduration {1/15:.6f}\n" for f in fs))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', '/tmp/_pv.txt', '-ss', str(A/30), '-i', f'scripts/{n}.flac', '-r', '15', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', f'/tmp/{n}.preview.mp4'], check=True)
    pick = fs[::3]; [os.remove(f) for f in glob.glob(f'/tmp/{n}.strip*.jpg')]
    for j in range(0, len(pick), 20): # each picture carries its time
        q = pick[j:j+20]; I = sum((['-i', f] for f in q), []); F = ''.join(f"[{i}]scale=200:-1,drawtext=text='{int(f[-8:-4])/30:.1f}':fontsize=24:fontcolor=white:box=1:boxcolor=black:x=4:y=4[a{i}];" for i, f in enumerate(q)); W = min(10, len(q)); subprocess.run(['ffmpeg', '-v', 'error', '-y', *I, '-filter_complex', F+''.join(f'[a{i}]' for i in range(len(q)))+f'xstack=inputs={len(q)}:fill=white:layout='+'|'.join(f'{(i%10)*200}_{(i//10)*355}' for i in range(len(q))) if len(q) > 1 else F.rstrip(';').replace('[a0]', ''), f'/tmp/{n}.strip{j//20+1}.jpg'], check=True)
    print(f'/tmp/{n}.preview.mp4', len(pick), 'pictures in', (len(pick)+19)//20, 'strips')
