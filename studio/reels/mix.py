# python3 mix.py NAME : reads NAME/sound.json, writes NAME/sound.flac
# {"seconds":17,"items":[[at,"v_five",{"from":0,"to":1,"gain":1,"pan":0,"fade":0.02,"voice":1}], [at,"pop",{...}]]}
# a word that has a file in snd/ is that file; otherwise it is one of the small sounds made here
import sys,json,os,numpy as np,librosa,soundfile as sf; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import sfx
sr=44100; here=os.path.dirname(os.path.abspath(__file__)); rg=np.random.default_rng(5)
T=lambda d:np.arange(int(d*sr))/sr
def lp(x,k):
    from scipy.signal import butter,sosfilt; return sosfilt(butter(2,k,fs=sr,output='sos'),x)
def bp(x,a,b):
    from scipy.signal import butter,sosfilt; return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def sweep(f0,f1,d,c=1): t=T(d); f=f0*(f1/f0)**((t/d)**c); return np.sin(2*np.pi*np.cumsum(f)/sr)
def fx(n,p):
    if sfx.has(n): return sfx.fx(n,p)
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
    if n=='ping': t=T(.42); return (np.sin(2*np.pi*1046*k*t)*np.exp(-t*16)+np.where(t>.07,np.sin(2*np.pi*1568*k*(t-.07))*np.exp(-np.maximum(0,t-.07)*13),0))*.42
    if n=='sent': return sweep(520*k,1250*k,.13,.7)*np.exp(-T(.13)*20)*.5
    if n=='buzz': t=T(.5); return np.sign(np.sin(2*np.pi*165*t))*np.where((t<.18)|((t>.27)&(t<.45)),.16,0)
    if n=='jingle': t=T(1.0); return sum(np.where(t>=a,np.sin(2*np.pi*f*(t-a))*np.exp(-np.maximum(0,t-a)*6),0) for a,f in [(0,784),(.11,988),(.22,1175),(.33,1568)])*.3
    if n=='keys': t=T(p.get('dur',.9)); y=np.zeros(len(t)); [y.__setitem__(slice(i,i+900),y[i:i+900]+rg.normal(size=len(y[i:i+900]))*np.exp(-np.arange(len(y[i:i+900]))/170)*rg.uniform(.3,.7)) for i in np.cumsum(rg.integers(3000,6500,200)) if i<len(t)-900]; return bp(y,900,6000)
    if n=='wind': d=p.get('dur',2); t=T(d); w=.55+.45*np.sin(2*np.pi*.37*t+1)*np.sin(2*np.pi*.83*t); return (bp(rg.normal(size=len(t)),260*k,620*k)*w+bp(rg.normal(size=len(t)),700*k,1100*k)*w**3*.5)*np.minimum(1,np.minimum(t/.3,(d-t)/.3))*.8
    if n=='birds':
        d=p.get('dur',2); t=T(d); y=np.zeros(len(t))
        for a in np.arange(.1,d-.35,.31):
            if rg.uniform()<.75: u=T(.13); f=rg.uniform(2600,4200); c=np.sin(2*np.pi*np.cumsum(f*(1+.18*np.sin(2*np.pi*rg.uniform(9,16)*u)))/sr)*np.sin(np.pi*u/.13)**2; i=int(a*sr); y[i:i+len(c)]+=c*rg.uniform(.15,.4)
        return y
    if n=='crickets': d=p.get('dur',2); t=T(d); return np.sin(2*np.pi*4300*k*t)*(np.sin(2*np.pi*31*t)>0)*(np.sin(2*np.pi*2.1*t)>-.2)*np.minimum(1,np.minimum(t/.2,(d-t)/.2))*.11
    if n=='flutter': d=p.get('dur',.5); t=T(d); return bp(rg.normal(size=len(t)),900,5200)*(np.sin(2*np.pi*22*k*t)>.1)*np.sin(np.pi*t/d)**.6*.55
    if n=='zip': d=p.get('dur',.38); return sweep(260*k,2100*k,d,.7)*np.sin(np.pi*T(d)/d)**.5*.32+bp(rg.normal(size=len(T(d))),500,5200)*np.sin(np.pi*T(d)/d)**2*.7
    if n=='plop': t=T(.22); return sweep(620*k,170*k,.22,.4)*np.exp(-t*16)*.6+lp(rg.normal(size=len(t)),900)*np.exp(-t*34)*.5
    if n=='paper': t=T(.09); return bp(rg.normal(size=len(t)),700*k,3600*k)*np.exp(-t*55)*.7
    if n=='blip': t=T(.16); return np.sin(2*np.pi*880*k*t)*np.minimum(1,t/.004)*np.exp(-t*20)*.4
    if n=='tension': d=p.get('dur',2); t=T(d); return sum(np.sin(2*np.pi*f*k*t+.6*np.sin(2*np.pi*5.5*t)) for f in (220,233.1,311.1))*(t/d)**1.4*np.minimum(1,(d-t)/.02)*.16
    if n=='spin': d=p.get('dur',1.4); t=T(d); f=11*(1-t/d)**1.3+.6; return bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*.5,700,2600)*np.exp(-t*1.1)*.5
    raise SystemExit('no sound called '+n)
def master(y):  # body for a phone: what is under 90 Hz is also played an octave higher, then everything is rounded off softly
    from scipy.signal import butter,sosfiltfilt
    lo=sosfiltfilt(butter(2,95,'low',fs=sr,output='sos'),y,axis=0); up=np.tanh(np.abs(lo)*3.2)*.5; up=sosfiltfilt(butter(2,[95,330],'band',fs=sr,output='sos'),up,axis=0); return np.tanh((y+up*.8)*1.05)
def main(name):
    J=json.load(open(f'{here}/{name}/sound.json')); render(J['seconds'],J['items'],f'{here}/{name}/sound.flac')
def render(seconds,items,out,S={}):  # S: the script. "loop": the end runs straight back into the start. "hush": [[from,to],...] true silence, everything is cut, nothing fades
    N=int(seconds*sr); O={'voice':np.zeros((N,2)),'music':np.zeros((N,2)),'fx':np.zeros((N,2))}; C={}
    for at,n,*p in items:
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
    y=O['voice']+O['music']*(1-.62*e)[:,None]+O['fx']*(1-(.12 if S.get('loop') else .25)*e)[:,None]; g=int((.03 if S.get('loop') else .35)*sr); y[-g:]*=np.linspace(1,0,g)[:,None]
    m=np.sqrt((y**2).mean(1)); loud=m[m>.01]; k=.16/(np.sqrt((loud**2).mean())+1e-6); y=master(y*min(6,k)) if S.get('loop') else np.tanh(y*min(6,k))
    for a,b in S.get('hush',[]): i,j=int(a*sr),min(N,int(b*sr)); w=int(.004*sr); y[i:j]=0; y[max(0,i-w):i]*=np.linspace(1,0,i-max(0,i-w))[:,None]
    y*=.89/abs(y).max()
    if S.get('loop'): # as loud as the platforms play it (-14), never over -1 dB
        import subprocess,re; sf.write(out,y,sr,subtype='PCM_16'); r=subprocess.run(['ffmpeg','-hide_banner','-i',out,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr; g=10**((-14-float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]))/20); y=y*g; pk=abs(y).max(); y=y if pk<.89 else np.tanh(y/pk*1.15)/np.tanh(1.15)*.89
        rest=O['music']*(1-.62*e)[:,None]+O['fx']*(1-.12*e)[:,None]; print('voice over the rest:',*[f"{n} {20*np.log10((np.sqrt((O['voice'][int(a*sr):int(b*sr)]**2).mean())+1e-9)/(np.sqrt((rest[int(a*sr):int(b*sr)]**2).mean())+1e-9)):+.0f} dB" for n,a,b in S.get('said',[])])
    sf.write(out,y,sr,subtype='PCM_16')
if __name__=='__main__':
    for n in sys.argv[1:]: main(n)
