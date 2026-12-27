# python3 make.py NAME ... : reads scripts/NAME.json, works out when everything happens, writes NAME.time.json and the sound
import sys,json,os,re,numpy as np,librosa,soundfile as sf
import mix
here=os.path.dirname(os.path.abspath(__file__)); FPS=30
def voice(n): return librosa.load(f'{here}/snd/{n}.mp3',sr=22050)[0]
def words(text,a,b,y=None):
    W=re.sub(r'\s+',' ',text).strip().split(' '); w=np.array([len(re.sub(r'\W','',x))+1.6+(2.6 if re.search(r'[.,:?!…]$',x) else 0) for x in W]); c=np.concatenate([[0],np.cumsum(w)])/w.sum(); o=[]; g=0; k=0; L=0
    for i,x in enumerate(W):
        if k and (k>=4 or L+len(x)>17 or re.search(r'[.:?!…]$',W[i-1])): g+=1; k=0; L=0
        o.append({'w':x,'a':round(a+(b-a)*c[i],3),'b':round(a+(b-a)*c[i+1],3),'g':g}); k+=1; L+=len(x)+1
    return o
def read_time(s): return .5+.052*len(s)
def build(name):
    S=json.load(open(f'{here}/scripts/{name}.json')); T={}; it=[]; t=0.0; endlen=S.get('endSeconds',2.7)
    if S['format'] in('beats','game'):
        T['beats']=[]; L=[]
        for q in S['beats']:
            b={'a':round(t,3),'f':round(t*FPS)}
            if 'voice' in q:
                pre=q.get('before',.08); y=voice(q['voice']); fr,to=q['from'],q['to']; d=pre+(to-fr)+q.get('after',.18); y=y[int(fr*22050):int(to*22050)]; r=librosa.feature.rms(y=y,frame_length=1024,hop_length=int(22050/FPS))[0]; top=np.percentile(r,92)+1e-6
                e=[0]*round(pre*FPS); k=0
                for j,v in enumerate(r): e.append(1 if v>top*.38 and (j//2)%3!=2 else 0) # the mouth: open on loud sounds, closing now and then
                b['env']=e+[0]*4; it.append([round(t+pre,3),q['voice'],{'from':round(max(0,fr-.02),2),'to':round(to+(.0 if q.get('chop') else .1),2),'gain':q.get('gain',1),'out':.004 if q.get('chop') else .06}])
                b['said']=[round(t+pre,3),round(t+pre+to-fr,3)]
                if q.get('say'): b['words']=words(q['say'],t+pre,t+pre+(to-fr)); b['sayAt']=q.get('sayAt',1090)
            else: d=q['sec']
            if q.get('pic')=='@blend':
                sys.path.insert(0,here+'/blend'); import importlib; ev=importlib.import_module(S['blend'])
                if hasattr(ev,'events'):
                    e,c=ev.events(round(d*FPS),S.get('blendArgs',{})); it+=[[round(t+x[0],3),*x[1:]] for x in e]; b['count']=c
                T['blend']=[b['f'],b['f']+round(d*FPS)]
            if S.get('film') and 'voice' in q: L.append([t+pre,y])
            for s in q.get('sfx',[]): it.append([round(t+s[0],3),s[1],s[2] if len(s)>2 else {}])
            t+=d; b['b']=round(t,3); T['beats'].append(b)
    elif S['format']=='chat':
        T['msgs']=[]; t=0
        for m in S['msgs']:
            k,x,*o=m; o=o[0] if o else {}; ty=o.get('type',.55 if k=='them' and t>1 else 0); t+=o.get('wait',0)+ty; q={'k':k,'x':x,'a':round(t,3)}
            if ty: q['type']=ty
            if o.get('shake'): q['shake']=1
            T['msgs'].append(q)
            if k=='time': t+=.35 if len(T['msgs'])>1 else 0
            else: it.append([round(t,3),o.get('sfx','ping' if k=='them' else 'sent'),{'gain':.8}]); t+=o.get('stay',read_time(x))
        t+=S.get('hold',.5)
    elif S['format']=='receipt':
        T['items']=[]; t=.05
        for m in S['items']: big=len(m)>2 and m[2]=='big'; t+=.7 if big else 0; T['items'].append({'x':m[0],'p':m[1],'a':round(t,3),**({'big':1} if big else {})}); t+=S.get('pace',.62) if not big else 0
        it.append([0,'printer',{'from':.2,'to':round(.2+T['items'][-1]['a']+.1,2),'gain':.6,'out':.05}]); it.append([T['items'][-1]['a']+.02,'thud',{'gain':.8}]); t+=S.get('hold',1.9)
    if S['format']=='game': # the pitch of the voice, 30 times a second
        T['pitch']=[None]*round((t+endlen+.5)*FPS)
        for q,b in zip(S['beats'],T['beats']):
            if q.get('tune'):
                for j in range(b['f'],min(len(T['pitch']),round(b['b']*FPS))):
                    u=j/FPS-b['a']-q.get('before',.08); T['pitch'][j]=next((m for a,m in reversed(q['tune']) if u>=a),q['tune'][0][1])
            elif 'voice' in q and not q.get('talking'):
                y=voice(q['voice'])[int(q['from']*22050):int(q['to']*22050)]; f,v,_=librosa.pyin(y,fmin=80,fmax=1000,sr=22050,frame_length=2048,hop_length=735); m=librosa.hz_to_midi(f); ok=~np.isnan(m)
                if ok.sum()>3:
                    x=np.arange(len(m)); m=np.interp(x,x[ok],m[ok]); m=np.convolve(np.pad(m,3,'edge'),np.ones(7)/7,'valid')
                    for j,z in enumerate(m):
                        k=b['f']+round(q.get('before',.08)*FPS)+j
                        if k<len(T['pitch']): T['pitch'][k]=round(float(z),2)
    if S.get('film'): # one Blender film behind the whole reel: the voice as a curve for the mouth, and the sounds of the scene
        T['blend']=[0,round(t*FPS)]; v=np.zeros(round(t*FPS)+1)
        for a,y in L:
            r=librosa.feature.rms(y=y,frame_length=1024,hop_length=int(22050/FPS))[0]; r=np.clip((r/(np.percentile(r,93)+1e-6)-.08)/.92,0,1)**.8; k=round(a*FPS); n=min(len(r),len(v)-k); v[k:k+n]=np.maximum(v[k:k+n],r[:n])
        T['loud']=[round(float(x),2) for x in np.convolve(np.pad(v,1,'edge'),[.25,.5,.25],'valid')]
    T['end']=round(t,3); T['seconds']=round((round((t+endlen)*FPS))/FPS,4)
    for s in S.get('sfx',[]): # [second, sound, {}] or ["beat", seconds after its start, sound, {}]
        if isinstance(s[0],str): s=[next(b['a'] for q,b in zip(S['beats'],T['beats']) if q.get('id')==s[0])+s[1],*s[2:]]
        it.append([round(s[0],3),s[1],s[2] if len(s)>2 else {}])
    if S.get('music'): it.append([S.get('musicAt',0),S['music'],{'from':S.get('musicFrom',0),'to':S.get('musicFrom',0)+S.get('musicTo',t)-S.get('musicAt',0),'gain':S.get('musicGain',.35),'out':.05}])
    if endlen: it+=[[round(t,3),'whoosh',{'gain':.45}],[round(t+.27,3),'pop',{'gain':.6}]]
    if S.get('film'): T['cuts']=[b['a'] for q,b in zip(S['beats'],T['beats']) if q.get('cut')]
    if S.get('film'):
        json.dump(T,open(f'{here}/scripts/{name}.time.json','w'),ensure_ascii=False,separators=(',',':')); sys.path.insert(0,here+'/blend'); import importlib; from film import Film; ev=importlib.import_module(S['blend'])
        if hasattr(ev,'sounds'): it+=[[round(x[0],3),*x[1:]] for x in ev.sounds(Film(name))]
    json.dump(T,open(f'{here}/scripts/{name}.time.json','w'),ensure_ascii=False,separators=(',',':')); at={q.get('id'):b['a'] for q,b in zip(S.get('beats',[]),T.get('beats',[]))}; S['hush']=[[at[h[0]]+h[1],at[h[0]]+h[2]] if isinstance(h[0],str) else h for h in S.get('hush',[])]; S['said']=[[q['id'],*b['said']] for q,b in zip(S.get('beats',[]),T.get('beats',[])) if b.get('said')]
    mix.render(T['seconds'],it,f'{here}/scripts/{name}.flac',S); print(name,T['seconds'],'s')
if __name__=='__main__':
    for n in sys.argv[1:]: build(n)
