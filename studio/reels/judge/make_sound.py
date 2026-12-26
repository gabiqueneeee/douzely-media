# the sound of "The bird judges you", and the pitch the bird follows
import librosa,numpy as np,soundfile as sf,pyworld as pw,json
import os;os.chdir('/home/claude/reel/snd')
sr=44100;D=15.0;out=np.zeros((int(D*sr),2))
def put(x,t,g=1,pan=0):
    a=int(t*sr);x=x[:len(out)-a]; x=np.stack([x*np.cos((pan+1)*np.pi/4)*1.414,x*np.sin((pan+1)*np.pi/4)*1.414],1) if x.ndim==1 else x; out[a:a+len(x)]+=x*g
def fade(x,i=.01,o=.05): a,b=int(i*sr),int(o*sr); x=x.copy(); x[:a]*=np.linspace(0,1,a); x[-b:]*=np.linspace(1,0,b); return x
you,_=librosa.load('/home/claude/samples/you2.mp3',sr=sr); good=fade(you[int(.52*sr):int(2.58*sr)]); good/=abs(good).max(); put(good,.12,.62)
# the high note: up, wobble, crack, down
b,_=librosa.load('bad3.mp3',sr=sr); b=b[int(.1*sr):int(2.62*sr)].astype('f8'); f0,t=pw.harvest(b,sr,f0_floor=90,f0_ceil=900); sp=pw.cheaptrick(b,f0,t,sr); ap=pw.d4c(b,f0,t,sr); u=t
c=np.interp(u,[0,.18,.55,.9,1.35,1.62,1.66,1.86,1.9,2.02,2.52],[55,57,61.5,63.4,64.2,65.3,74.5,75.5,63,60,47])
c+=np.interp(u,[0,.5,1.0,1.6,2.5],[0,.15,1.0,1.7,.6])*np.sin(2*np.pi*(4.2+1.6*u)*u)
n=np.where(f0>0,440*2**((c-69)/12),0); w=pw.synthesize(n,sp,ap,sr); w*=np.interp(np.arange(len(w))/sr,[0,.05,1.6,1.66,1.9,2.52],[0,.9,1.1,.7,1,.35]); w=fade(w,.02,.12); w/=abs(w).max(); put(w,2.2,.7)
f,_=librosa.load('fall.mp3',sr=sr); r=librosa.feature.rms(y=f,hop_length=441)[0]; print('fall',len(f)/sr,(20*np.log10(r[::15]+1e-5)).round().tolist())
h,_=librosa.load('hush.mp3',sr=sr); r=librosa.feature.rms(y=h,hop_length=441)[0]; print('hush',len(h)/sr,(20*np.log10(r[::20]+1e-5)).round().tolist())
f=f/abs(f).max(); put(fade(f[:int(2.4*sr)],.01,.3),4.45,.5)
h=h/abs(h).max(); put(fade(h[int(4.0*sr):int(6.75*sr)],.2,.1),6.0,.42)
y,_=librosa.load('/home/claude/samples/out/you.wav',sr=sr,mono=False); y=y.T; a=int(1.50*sr); y=y[a:a+int(5.6*sr)]; k=len(y); y=y*np.interp(np.arange(k)/sr,[0,.02,3.25,5.6],[0,1,1,0])[:,None]; y/=abs(y).max(); put(y,8.72,.8)
m=abs(out).max(); print('peak',m); sf.write('../mix.wav',out/m*.95,sr)
json.dump({'t':[round(x,3) for x in (2.2+u[::4]).tolist()],'m':[round(x,2) for x in c[::4].tolist()]},open('../bad.json','w'))
