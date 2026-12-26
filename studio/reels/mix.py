# python3 mix.py NAME : reads NAME/sound.json, writes NAME/sound.flac
# {"seconds":17,"items":[[at,"v_five",{"from":0,"to":1,"gain":1,"pan":0,"fade":0.02,"voice":1}], [at,"pop",{...}]]}
# a word that has a file in snd/ is that file; otherwise it is one of the small sounds made here
import sys,json,os,numpy as np,librosa,soundfile as sf
sr=44100; here=os.path.dirname(os.path.abspath(__file__)); rg=np.random.default_rng(5)
T=lambda d:np.arange(int(d*sr))/sr
def lp(x,k):
    from scipy.signal import butter,sosfilt; return sosfilt(butter(2,k,fs=sr,output='sos'),x)
def bp(x,a,b):
    from scipy.signal import butter,sosfilt; return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def sweep(f0,f1,d,c=1): t=T(d); f=f0*(f1/f0)**((t/d)**c); return np.sin(2*np.pi*np.cumsum(f)/sr)
def fx(n,p):
    k=p.get('pitch',1)
    if n=='pop': t=T(.09); return sweep(380*k,900*k,.09)*np.exp(-t*38)*.6
    if n=='thud': t=T(.35); return (sweep(150*k,46*k,.35,.5)*np.exp(-t*13)+lp(rg.normal(size=len(t)),500)*np.exp(-t*40)*.8)*.95
    if n=='slam': t=T(.8); return (sweep(120,34,.8,.4)*np.exp(-t*6)+lp(rg.normal(size=len(t)),1400)*np.exp(-t*16)*1.2)
    if n=='whoosh': d=p.get('dur',.45); t=T(d); return bp(rg.normal(size=len(t)),350*k,2400*k)*np.sin(np.pi*t/d)**2*.55
    if n=='snip': t=T(.11); c=lambda a:np.where(t>a,bp(rg.normal(size=len(t)),2800,9000)*np.exp(-np.maximum(0,t-a)*90),0); return (c(0)*.6+c(.055))*.9
    if n=='ding': t=T(1.1); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*e) for f,a,e in [(1318.5,.3,4),(2637,.13,6),(3951,.05,9)])
    if n=='tick': t=T(.03); return bp(rg.normal(size=len(t)),1800*k,5200*k)*np.exp(-t*160)*.7
    if n=='boing': t=T(.5); return np.sin(2*np.pi*np.cumsum(190*k*(1+.5*np.exp(-t*7)*np.sin(2*np.pi*14*t)))/sr)*np.exp(-t*7)*.5
    if n=='creak': t=T(.5); return bp(np.sign(np.sin(2*np.pi*np.cumsum(62*k*(1+.5*t))/sr))*.4,500,1900)*np.sin(np.pi*t/.5)*.8
    raise SystemExit('no sound called '+n)
def main(name):
    J=json.load(open(f'{here}/{name}/sound.json')); N=int(J['seconds']*sr); O={'voice':np.zeros((N,2)),'music':np.zeros((N,2)),'fx':np.zeros((N,2))}; C={}
    for at,n,*p in J['items']:
        p=p[0] if p else {}; f=f'{here}/snd/{n}.mp3'
        if os.path.exists(f):
            if n not in C: C[n]=librosa.load(f,sr=sr,mono=False)[0]
            x=C[n]; x=np.stack([x,x],1) if x.ndim==1 else x.T; x=x[int(p.get('from',0)*sr):int(p.get('to',1e4)*sr)].copy(); bus='voice' if n[:2]=='v_' else 'music' if n[:2]=='m_' else 'fx'
            if bus=='voice': x*=.8/max(1e-6,abs(x).max())
            else: x*=(.5 if bus=='music' else .6)/max(1e-6,abs(x).max())
        else: x=fx(n,p); x=np.stack([x,x],1); bus='fx'
        a,b=int(p.get('in',.008)*sr),int(p.get('out',.04)*sr); a=min(a,len(x)); b=min(b,len(x)); x[:a]*=np.linspace(0,1,a)[:,None]; x[len(x)-b:]*=np.linspace(1,0,b)[:,None]
        q=p.get('pan',0); x=x*p.get('gain',1)*[min(1,1-q),min(1,1+q)]; s=int(at*sr); x=x[:max(0,N-s)]; O[bus][s:s+len(x)]+=x
    env=librosa.feature.rms(y=O['voice'].mean(1),frame_length=4096,hop_length=1024)[0]; e=np.interp(np.arange(N),np.arange(len(env))*1024,(env>.012).astype(float)); w=int(.12*sr); e=np.convolve(e,np.ones(w)/w,'same')
    y=O['voice']+O['music']*(1-.62*e)[:,None]+O['fx']*(1-.25*e)[:,None]; g=int(.35*sr); y[-g:]*=np.linspace(1,0,g)[:,None]
    y=np.tanh(y*1.25); y*=.93/abs(y).max(); sf.write(f'{here}/{name}/sound.flac',y,sr,subtype='PCM_16'); print(name,'ok',J['seconds'],'s, loudness',round(20*np.log10(np.sqrt((y**2).mean())),1))
for n in sys.argv[1:]: main(n)
