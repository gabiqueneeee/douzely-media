import cv2,numpy as np,subprocess
im=cv2.imread('../shots/labtall.png');CAP=cv2.imread('cap.png');H,W=im.shape[:2];N=150
def ease(x): x=min(1,max(0,x));return x*x*x*(x*(6*x-15)+10)
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','30','-i','-','-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p','d.mp4'],stdin=subprocess.PIPE)
# the chart writes itself first (a cover slides off to the right), then the page travels to the progress charts
x0,x1,y0,y1=140+92,140+1606,383+112,383+478;bg=np.array(im[y0+4,x1-3],np.uint8)
for f in range(N):
    t=f/30;y=330+(2185-330)*ease((t-1.75)/1.9)+ 14*t;a=im.copy() if t<1.8 else im
    if t<1.8:
        c=int(x0+(x1-x0)*ease(t/1.55)); a[y0:y1,c:x1]=(a[y0:y1,c:x1]*.0+im[y0:y1,x1-2:x1-1]).astype(np.uint8)
    M=np.float32([[1,0,0],[0,1,-y]]);o=cv2.warpAffine(a,M,(1920,1080),flags=cv2.INTER_LINEAR);o[910:]=CAP;ff.stdin.write(cv2.cvtColor(o,cv2.COLOR_BGR2RGB).tobytes())
    if f in(24,60,75,149): cv2.imwrite(f'p{f}.jpg',cv2.resize(o,(640,360)))
ff.stdin.close();ff.wait()
cv2.imwrite('sheet.jpg',np.vstack([np.hstack([cv2.imread('p24.jpg'),cv2.imread('p60.jpg')]),np.hstack([cv2.imread('p75.jpg'),cv2.imread('p149.jpg')])]))
