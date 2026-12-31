# pack.py : géométrie, plans de marche, points de vue, dans un seul fichier pour le navigateur
import numpy as np,json,zlib,base64,sys
sys.path.insert(0,'/root/ph/a2');import nav
ZU=3.82;NN={};exec(open('/root/ph/a2/noeuds.py').read());PL=('potted_plant','plant','pachira','anthurium');MOU=dict(chat=2,rideau=5)
def tagn(n,t):
    if t==1:return 21 if n=='cheveux' else 1
    if n=='b-globe':return 22
    if n=='rubber_duck_toy':return 23
    if t:return t
    if n.startswith(PL) and not any(k in n for k in('pot','dirt','pebble')) or n.startswith('potted_plant') and 'leaves' in n:return 6
    return 0
def lot(sel):
    PORTES=[]
    for f,z0,z1 in sel:
        g=np.load(f,allow_pickle=True);V,I=g['V'],g['I'].astype(np.int64);D_=[]
        for n,a,b,t in g['C']:
            if n.startswith('asc-porte'):p=V[np.unique(I[int(a):int(a)+int(b)])];q=0 if np.ptp(p[:,0])>np.ptp(p[:,1]) else 1;D_.append((p[:,q].min(),p[:,q].max(),p[:,2].min(),q))
        for d in D_:
            for e in D_:
                if d[3]==e[3] and abs(d[2]-e[2])<.1 and 0<e[0]-d[1]<.05:PORTES.append(((d[1]+e[0])/2,0,d[2],d[3]))
    print('portes',PORTES)
    P=[];T=[];G=[];nv=0
    for f,z0,z1 in sel:
        g=np.load(f,allow_pickle=True);V,I=g['V'],g['I'].astype(np.int64)
        for n,a,b,t in g['C']:
            a,b=int(a),int(b)
            if n in('tv','mon0','mon1','cine','arc0','arc1','etage'):continue
            Tr=I[a:a+b];u,inv=np.unique(Tr.reshape(-1),return_inverse=True);p=V[u]
            if p[:,2].min()<z0 or p[:,2].min()>z1:continue
            if n.startswith('asc-porte'):# pas de jour autour des portes de l'ascenseur
                p=p.copy();q=0 if np.ptp(p[:,0])>np.ptp(p[:,1]) else 1;mi,ma=p[:,q].min(),p[:,q].max();o_=[XA for XA in PORTES if abs(XA[2]-p[:,2].min())<.5 and XA[3]==q and abs(XA[0]-(mi+ma)/2)<.6][0][0]
                hi=p[:,q]>(mi+ma)/2;p[hi,q]+=.05 if ma>o_+.1 else .003;p[~hi,q]-=.05 if mi<o_-.1 else .003;zt=p[:,2]>p[:,2].min()+1;p[zt,2]+=.07;p[~zt,2]-=.02
            P.append(p);G.append(np.full(len(u),tagn(n,int(t)),np.int16));T.append(inv.reshape(-1,3)+nv);nv+=len(u)
    P=np.concatenate(P);G=np.concatenate(G);T=np.concatenate(T)
    # par cases de 3 m : ce que la caméra ne voit pas n'est pas dessiné
    c=P[T].mean(1);k=np.floor(c/np.array([3.,3.,3.9])).astype(int);t=G[T[:,0]];sp=np.isin(t,(1,21,7,8,9)).astype(int)*np.where(np.isin(t,(1,21)),1,2);key=(sp*1000000+(k[:,2]+20)*10000+(k[:,1]+20)*100+(k[:,0]+20));o=np.argsort(key,kind='stable');T=T[o];key=key[o]
    # sommets dans l'ordre d'emploi
    f=T.reshape(-1);_,first=np.unique(f,return_index=True);ordre=f[np.sort(first)];re=np.empty(len(P),np.int64);re[ordre]=np.arange(len(ordre));T=re[T];P=P[ordre];G=G[ordre]
    b=np.flatnonzero(np.r_[True,key[1:]!=key[:-1]]);b=np.r_[b,len(T)];CH=[]
    for i in range(len(b)-1):
        a,e=b[i],b[i+1];q=P[T[a:e]].reshape(-1,3);CH.append([int(a),int(e-a),int(key[a]//1000000),*[round(float(x),2) for x in(*q.min(0)-.02,*q.max(0)+.02)]])
    Q=np.round(P*1000).astype(np.int16);dv=np.diff(Q,axis=0,prepend=np.zeros((1,3),np.int16)).astype(np.int16).astype(np.uint16);dv=np.stack([dv&255,dv>>8],0).astype(np.uint8);tr=T.reshape(-1);di=np.diff(tr,prepend=0);zz=((di<<1)^(di>>63)).astype(np.uint32);ib=np.stack([(zz>>(8*i))&255 for i in range(3)],0).astype(np.uint8)
    raw=dv.transpose(0,2,1).tobytes()+G.astype(np.uint8).tobytes()+ib.tobytes();z=zlib.compress(raw,9);print(len(P),len(T),len(CH),'octets',len(raw),len(z));return dict(nv=len(P),nt=len(T),ch=CH,d=base64.b64encode(z).decode())
R=dict(z=[lot([('/root/ph/geo-rez.npz',-99,99),('/root/ph/geo-haut.npz',-99,99)]),lot([('/root/ph/geo-garage.npz',-99,0)]),lot([('/root/ph/geo-garage.npz',5,99)]),*(lot([('/root/ph/geo-%s.npz'%k,-99,99)]) for k in('club','hotel','hall','cabine'))])
# grilles : marche (5 cm), murs à 2,1 m (pour savoir ce qu'un point de vue voit)
nv={}
for n in('rez','haut','garage','toit','club','hotel','hall','cabine'):
    f,x0,x1,y0,y1,z0=nav.NIV[n];l,_,_=nav.grille(f,x0,x1,y0,y1,z0);_,_,ob=nav.grille(f,x0,x1,y0,y1,z0,h=(1.80,2.25));ob=ob.copy()
    nv[n]=dict(x0=x0,y0=y0,w=l.shape[1],h=l.shape[0],z=z0,m=base64.b64encode(zlib.compress(np.packbits(l,axis=1).tobytes(),9)).decode(),o=base64.b64encode(zlib.compress(np.packbits(ob,axis=1).tobytes(),9)).decode())
R['nav']=nv;R['n']={k:[round(float(q),3) for q in v] for k,v in NN.items()};S={};E=[];V=[];FX=[]
for n,dz in(('rez',0),('haut',ZU),('garage',0),('club',0),('hotel',0),('hall',0),('cabine',0)):
    g=np.load(f'/root/ph/geo-{n}.npz',allow_pickle=True);s=json.loads(str(g['site']));FX+=[[*p] for p in s.pop('feux',[])];S.update({k:v for k,v in s.items() if v})
    for e in json.loads(str(g['ecrans'])):E.append([e['n'],[[round(p[0],4),round(p[1],4),round(p[2]+dz,4)] for p in e['P']]])
    for v in json.loads(str(g['vitres'])):o=v['o'];V.append([round(x,3) for x in(o[0],o[1],o[2]+dz,*v['u'],*v['v'])])
R.update(site=S,ecr=E,vit=V,feux=FX);d=json.dumps(R,separators=(',',':'));open('/root/v/site/vz/geo.json','w').write(d);print(len(d)//1024,'Ko',S,len(V),len(FX))
