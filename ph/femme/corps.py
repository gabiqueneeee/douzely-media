import numpy as np,gzip,json
D='/root/ph/femme/'
def charge():
    V=[];F=[];G={};g=None;UV=[];FU=[]
    for l in open(D+'base.obj'):
        a=l.split()
        if not a:continue
        if a[0]=='v':V.append([float(q) for q in a[1:4]])
        elif a[0]=='vt':UV.append([float(q) for q in a[1:3]])
        elif a[0]=='g':g=a[1];G.setdefault(g,[])
        elif a[0]=='f':G[g].append(len(F));F.append([int(q.split('/')[0])-1 for q in a[1:]])
    V=np.array(V)
    for n,w in(('caucasian-female-young',1.),('universal-female-young-averagemuscle-averageweight',.55),('universal-female-young-averagemuscle-minweight',.45),('female-young-averagemuscle-averageweight-idealproportions',.9),('female-young-averagemuscle-averageweight-maxheight',.25)):
        for l in gzip.open(D+n+'.target.gz','rt'):
            a=l.split()
            if len(a)==4 and a[0][0]!='#':V[int(a[0])]+=w*np.array([float(q) for q in a[1:]])
    V=np.stack([V[:,0],-V[:,2],V[:,1]],1)*.1;return V,F,G
if __name__=='__main__':
    V,F,G=charge();print({k:len(v) for k,v in G.items() if not k.startswith('joint')})
    b=sorted({i for f in G['body'] for i in F[f]});P=V[b];print(P.min(0),P.max(0),len(b))
    for n in('joint-l-upper-leg','joint-l-knee','joint-l-shoulder','joint-neck','joint-spine-1','joint-spine-2','joint-spine-3','joint-spine-4','joint-pelvis','joint-l-ankle','joint-head','joint-l-elbow','joint-l-hand'):
        if n in G:print(n,V[sorted({i for f in G[n] for i in F[f]})].mean(0).round(3))
    for z in np.arange(-.15,.75,.05):
        q=P[(abs(P[:,2]-z)<.012)&(abs(P[:,0])<.24)];print(round(z,2),'x',q[:,0].max().round(3),'y',q[:,1].min().round(3),q[:,1].max().round(3))
    w=json.load(open(D+'weights.default.json'));print(list(w)[:5]);w=w.get('weights',w);print(len(w),w['head'][:2])
