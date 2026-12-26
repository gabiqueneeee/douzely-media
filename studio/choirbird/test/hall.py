import sys,numpy as np,subprocess
from scipy.io import wavfile
from scipy.signal import fftconvolve
src,out,wet=sys.argv[1],sys.argv[2],float(sys.argv[3]) if len(sys.argv)>3 else .5
sr,x=wavfile.read(src);x=x.astype('f4')/32768;_,h=wavfile.read('/home/claude/biz/choirbird/test/hall.wav');h=h.astype('f4')/32768;h/=np.sqrt((h**2).sum(0))
y=np.stack([x[:,c]+wet*fftconvolve(x[:,c],h[:,c])[:len(x)] for c in (0,1)],1);y/=abs(y).max()*1.1
wavfile.write('/tmp/h.wav',sr,(y*32767).astype('i2'))
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/h.wav','-af','loudnorm=I=-16:TP=-1.5,aresample=48000','-b:a','160k',out],check=True)
