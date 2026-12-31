# flammes.py : pointes des bougies (cartes de flamme des bougeoirs) → geo.json « ci » ; à lancer après objets_js.py
import numpy as np,json
from collections import defaultdict
O=[]
for f in('rez','haut','garage','club','hotel','hall'):
    g=np.load(f'/root/ph/geo-{f}.npz',allow_pickle=True);V,I=g['V'],g['I'].reshape(-1,3)
    for n,a,b,*r in g['C']:
        if 'candleholder' not in str(n).lower() or 'glass' in str(n).lower():continue
        T=I[int(a):int(a)+int(b)];p={}
        def F(x):
            while p.setdefault(x,x)!=x:x=p[x]
            return x
        for t in T:
            k=[tuple(np.round(V[i],4)) for i in t]
            for q in k[1:]:p[F(k[0])]=F(q)
        G=defaultdict(list)
        for q in list(p):G[F(q)].append(q)
        L=[]
        for s in G.values():
            s=np.array(s);d=s.max(0)-s.min(0)
            if len(s)==4 and .02<d[2]<.05 and max(d[0],d[1])<.03:L.append((s.max(0)+s.min(0))/2)
        for c in L:
            if not any(z==f and abs(c[0]-x)+abs(c[1]-y)<.03 for z,x,y,_ in O):O.append([f,*[round(float(v),3) for v in c]])
P='/root/v/site/vz/geo.json';d=json.load(open(P));d['ci']=O;json.dump(d,open(P,'w'),separators=(',',':'));print(len(O),'flammes',{z:sum(o[0]==z for o in O) for z in('rez','haut','garage','club','hotel','hall')},O[:3])
