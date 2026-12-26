import numpy as np,re,subprocess
from scipy.io import wavfile
from scipy.signal import fftconvolve
SR=48000
src=open('plan.js').read();T={}
for k,v in re.findall(r'(\w+):([\d.]+)',src.split('};')[0]): T[k]=float(v)
END=T['choir']+27.6;N=int(END*SR)
rd=lambda f:(lambda x:(x if x.ndim==2 else np.stack([x,x],1)))(wavfile.read(f)[1].astype('f4')/32768)
vo=wavfile.read('vo.wav')[1].astype('f4')/32768;V=np.zeros((N,2));M=np.zeros((N,2));duck=np.ones(N)
rms=lambda x:np.sqrt((x[np.abs(x)>.01]**2).mean())
for k,a,b in re.findall(r"\[\s*'(v\d+)',([\d.]+),([\d.]+)\]",src):
    x=vo[int(float(a)*SR):int(float(b)*SR)].copy();f=int(.012*SR);x[:f]*=np.linspace(0,1,f);x[-f*3:]*=np.linspace(1,0,f*3);i=int(T[k]*SR);x=x[:N-i];V[i:i+len(x)]+=(x*.13/rms(vo))[:,None]
    act=np.convolve(np.abs(x)>.012,np.ones(int(.35*SR))/int(.35*SR),'same')>.02;duck[i:i+len(x)]=np.minimum(duck[i:i+len(x)],np.where(act,.34,1))
k=int(.22*SR);duck=np.convolve(np.pad(duck,(k,k),'edge'),np.hanning(k)/np.hanning(k).sum(),'same')[k:-k]
def put(f,t,lvl,stop=None,fade=.05):
    x=rd(f);x=x*lvl/rms(x);i=int(t*SR)
    if stop: n=int((stop-t)*SR);x=x[:n].copy();q=int(fade*SR);x[-q:]*=np.linspace(1,0,q)[:,None]
    x=x[:N-i];M[i:i+len(x)]+=x
put('row.wav',T['row'],.10,T['stop'],.03);put('laa.wav',T['laa'],.115);put('guide.wav',T['guide'],.085);put('line.wav',T['line'],.115);put('arun.wav',T['arun'],.115,T['tb']-.05,.12);put('aleap.wav',T['aleap'],.12,T['tc']-.05,.15);put('along.wav',T['along'],.12,T['td']+.2,.5);put('abed.wav',T['abed'],.07,T['s55']-.05,.5);put('run.wav',T['run'],.10,T['s6']-.1,.3);put('choir.wav',T['choir'],.15)
# the voice that finds the note, while the bird waits
import json;D=json.load(open('data.json'))
h=wavfile.read('../test/hall.wav')[1].astype('f4')/32768;h/=np.sqrt((h**2).sum(0))
wet=np.stack([fftconvolve(M[:,c],h[:,c])[:N] for c in(0,1)],1)
music=(M+.42*wet)*duck[:,None]
# small bells as each bird lands, a low breath of wind when the singing stops
t=np.arange(int(.9*SR))/SR
for i in range(7):
    f=440*2**((69+[0,4,7,12,16,19,24][i]-9-69)/12)*2;x=np.sin(2*np.pi*f*t)*np.exp(-t*5)*np.minimum(1,t/.003)*.045;a=int((T['arrive']+i*.34)*SR);p=(i%3-1)*.5;music[a:a+len(t),0]+=x*(1-p)*.8;music[a:a+len(t),1]+=x*(1+p)*.8
rng=np.random.default_rng(2);n=int(4.6*SR);w=rng.standard_normal(n);b=np.convolve(w,np.ones(260)/260,'same');e=np.sin(np.pi*np.linspace(0,1,n))**1.3;a=int((T['stop']-.1)*SR);music[a:a+n]+=(b/b.std()*.012*e)[:,None]
out=V+music;q=int(1.2*SR);out[-q:]*=np.linspace(1,0,q)[:,None]
out=np.tanh(out*1.05)/1.05;wavfile.write('mix.wav',SR,(np.clip(out,-1,1)*32767).astype('i2'));print('END',END)
subprocess.run(['ffmpeg','-v','error','-y','-i','mix.wav','-af','loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000','mixn.wav'])
