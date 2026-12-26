"""smooth.py FILM : length, sound level, and the stutters: frames that are a copy of the one before in the middle of a movement, and sudden jumps"""
import cv2,sys,numpy as np,subprocess,re
f=sys.argv[1]; c=cv2.VideoCapture(f); fps=c.get(5); d=[]; p=None; W=int(sys.argv[2]) if len(sys.argv)>2 else 0; keep=[]; n=0
while True:
    ok,a=c.read()
    if not ok: break
    if n%int(fps*3)==int(fps*1.5): keep.append(cv2.resize(a,(480,270),interpolation=cv2.INTER_AREA))
    g=cv2.resize(cv2.cvtColor(a,6),(480,270),interpolation=cv2.INTER_AREA)
    if p is not None: d.append(float(cv2.absdiff(g,p).mean()))
    p=g; n+=1
d=np.array(d); still=[i for i in range(3,len(d)-3) if d[i]<.25*np.median(np.r_[d[i-3:i],d[i+1:i+4]]) and np.median(np.r_[d[i-3:i],d[i+1:i+4]])>.25]
jump=[i for i in range(3,len(d)-3) if d[i]>6*max(.3,np.median(np.r_[d[i-3:i],d[i+1:i+4]]))]
print(f'{n} frames {fps:.0f}/s {n/fps:.1f}s | stutters {len(still)} {[round(i/fps,2) for i in still[:20]]} | cuts/jumps {[round((i+1)/fps,2) for i in jump]}')
o=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-vn','-f','null','-'],capture_output=True,text=True).stderr; print(re.findall(r'(mean|max)_volume: (\S+)',o))
k=5; keep+= [np.zeros_like(keep[0])]*(-len(keep)%k); cv2.imwrite('/tmp/sheet.jpg',np.vstack([np.hstack(keep[i:i+k]) for i in range(0,len(keep),k)]),[1,85])
