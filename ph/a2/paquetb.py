# paquetb.py zone dossier_geo dossier_images sortie : la géométrie cuite et ses textures, en paquets pour Vita
import sys,os,pickle,json,zlib,struct,numpy as np,cv2,meshoptimizer as MO
Z,CU,IM,OUT=sys.argv[1:5];Q=int(sys.argv[5]) if len(sys.argv)>5 else 88
d=pickle.load(open(CU+'/geo1.pkl','rb'));OB,PT,VE=d['OB'],d['PT'],[v for v in d['VE'] if not v.get('n','').startswith('voiture')];PG={}
import glob
BU={}
for f in sorted(glob.glob(CU+'/atl-*.pkl')):
    sa=os.path.basename(f)[4:-4]
    n,R=pickle.load(open(f,'rb'))
    for j,vi,ind,uv,pg in R:
        x=OB[PT[j]['o']]
        if x['n'].split('.')[0]=='voiture':continue
        a=x['a'][vi].copy();a[:,3:6]*=-1 if PT[j].get('fl') else 1;tp=pg[ind[:,0]]
        for q in np.unique(tp):
            if q>=n:continue
            if x['n'].startswith('buche'):cv2.fillPoly(BU.setdefault(f'{sa}{q}',np.zeros((4096,4096),np.uint8)),list((uv[ind[tp==q]]*4096).astype(np.int32)),1)
            t=ind[tp==q];PG.setdefault(f'{sa}{q}',[]).append((a[:,:6],uv,t,10 if x['n'].split('.')[0]=='g-plateau' else x['tg']))
for k in list(PG):
    if not os.path.exists(f'{IM}/{k}-Ll.npz'):print('manque',k);PG.pop(k)
al=np.concatenate([x['a'][:,:3] for x in OB]+[x['a'][:,:3] for x in VE]);lo=al.min(0)-.05;sc=float((al.max(0)-lo).max()+.1)/65535
def octa(n):
    n=np.nan_to_num(n);n[np.abs(n).sum(1)<1e-6]=(0,0,1)
    n=n/(np.linalg.norm(n,axis=1)[:,None]+1e-9);s=np.abs(n).sum(1)[:,None];q=n/s;xy=q[:,:2].copy();g=q[:,2]<0;xy[g]=((1-np.abs(q[:,[1,0]]))*np.where(q[:,:2]>=0,1,-1))[g];return np.clip(np.round(xy*127),-127,127).astype(np.int8)
def range_(L,uvs=True):
    A=[];U=[];T=[];G=[];of=0
    for a,uv,t,tg in L:A.append(a);U.append(uv);T.append(t+of);G.append(np.full(len(a),tg));of+=len(a)
    A=np.concatenate(A);U=np.concatenate(U);T=np.concatenate(T).astype(np.int64);G=np.concatenate(G);P=np.round((A[:,:3]-lo)/sc).astype(np.int64);N=octa(A[:,3:6]);Uq=np.round(np.clip(U,0,1)*65535).astype(np.int64)
    K=np.concatenate([P,N.astype(np.int64),Uq,G[:,None]],1);_,i,inv=np.unique(K,axis=0,return_index=True,return_inverse=True);T=inv.reshape(-1)[T];K=K[i];ok=(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2]);T=T[ok]
    c=np.floor(((K[T,0:3].mean(1))*sc+lo+100)/2.4).astype(int);key=c[:,2]*1000000+c[:,1]*1000+c[:,0];o=np.argsort(key,kind='stable');T=T[o];key=key[o];ch=[];nt=[]
    b=np.concatenate([[0],np.nonzero(np.diff(key))[0]+1,[len(T)]])
    for s,e in zip(b[:-1],b[1:]):
        t=np.ascontiguousarray(T[s:e].reshape(-1).astype(np.uint32));u,iv=np.unique(t,return_inverse=True);iv=np.ascontiguousarray(iv.astype(np.uint32));out=np.zeros(len(iv),np.uint32);MO.optimize_vertex_cache(out,iv,len(iv),len(u));t=u[out].reshape(-1,3);nt.append(t);p=K[t.reshape(-1),:3]*sc+lo;m=.03
        if np.isin(K[t.reshape(-1),7],(5,6,13,23,24,25,26,27,28)).any():m=.6
        ch.append([int(s),int(e-s),0]+[round(float(v),2) for v in np.concatenate([p.min(0)-m,p.max(0)+m])])
    T=np.concatenate(nt);_,first=np.unique(T.reshape(-1),return_index=True);od=T.reshape(-1)[np.sort(first)];rm=np.zeros(len(K),np.int64);rm[od]=np.arange(len(od));return K[od],rm[T],ch
def code(K,T):
    n=len(K);o=[]
    def pl(v,b):
        dv=np.diff(v,prepend=0);zz=((dv<<1)^(dv>>63)).astype(np.int64)
        for k in range(b):o.append(((zz>>(8*k))&255).astype(np.uint8).tobytes())
    for c in range(3):pl(K[:,c],3)
    for c in(3,4):pl(K[:,c],2)
    for c in(5,6):pl(K[:,c],3)
    o.append(K[:,7].astype(np.uint8).tobytes());pl(T.reshape(-1),4);return b''.join(o)
M=dict(sc=sc,lo=[round(float(v),4) for v in lo],pages=[]);raw=[]
for k in sorted(PG):
    K,T,ch=range_(PG[k]);raw.append(code(K,T));M['pages'].append(dict(k=k,nv=len(K),nt=len(T),ch=ch))
# verres : une maille à part
if VE:
    L=[]
    for x in VE:
        if x['tg'] in(7,8,9):continue
        L.append((x['a'][:,:6],x['a'][:,6:8]*0,x['t'],x['tg']))
    K,T,ch=range_(L);raw.append(code(K,T));M['verre']=dict(nv=len(K),nt=len(T),ch=ch)
gr={}
for i,p in enumerate(M['pages']):gr.setdefault(p['k'][0],[]).append(raw[i])
lg=0
for a_,v in gr.items():g=zlib.compress(b''.join(v),9);open(f'{OUT}/B{Z}-g{a_}.bin','wb').write(g);lg+=len(g);print('  geo',a_,len(g)//1024,'Ko')
if VE:g=zlib.compress(raw[-1],9);open(f'{OUT}/B{Z}-gz.bin','wb').write(g);lg+=len(g)
print('géométrie',sum(p['nt'] for p in M['pages']),'triangles',sum(p['nv'] for p in M['pages']),'sommets',lg//1024,'Ko')
def ecrit(p,F):
    ix={};o=0;B=b''
    for n,b in F:ix[n]=[o,len(b)];o+=len(b);B+=b
    j=json.dumps(ix,separators=(',',':')).encode();open(p,'wb').write(struct.pack('<I',len(j))+j+B)
web=lambda a,q:cv2.imencode('.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q])[1].tobytes()
petit=[];tot=0
for p in M['pages']:
    k=p['k'];f=lambda g:np.load(f'{IM}/{k}-{g}l.npz')['a'].astype(np.float32)
    if not os.path.exists(f'{IM}/{k}-Ll.npz'):print('manque',k);continue
    L,N=f('L'),f('N');F=f('F') if os.path.exists(f'{IM}/{k}-Fl.npz') else L*0+1e-4;
    # les braises : orange, pas blanches
    _a=cv2.resize(cv2.imread(f'{IM}/{k}-alb.webp'),(F.shape[1],F.shape[0]),interpolation=cv2.INTER_AREA)[...,::-1].astype(int);_m=(_a[...,0]>120)&(_a[...,2]<_a[...,0]*.42)&(_a[...,1]>_a[...,0]*.55)&(_a[...,1]<_a[...,0]*.68)&(F[...,0]+L[...,0]>.06)&(_a[...,0]-_a[...,2]>85) if k in BU else np.zeros(F.shape[:2],bool)
    if k in BU:_u=cv2.dilate(cv2.resize(BU[k],(F.shape[1],F.shape[0]),interpolation=cv2.INTER_AREA),np.ones((3,3),np.uint8))>0;_m&=_u
    _m0=_m&(_a[...,0]>235);_d=cv2.dilate(_m0.astype(np.uint8),np.ones((13,13),np.uint8))>0;F[_d]=np.minimum(F[_d]*.16,1.1);L[_d]=np.minimum(L[_d],.07);_d=cv2.dilate(_m0.astype(np.uint8),np.ones((5,5),np.uint8))>0;F[_d]=np.minimum(F[_d],.17)
    alb_=open(f'{IM}/{k}-alb.webp','rb').read()
    if _m0.sum()>300:
        _b=cv2.imread(f'{IM}/{k}-alb.webp');_g=_b.astype(int);_r=(_g[...,2]>235)&(_g[...,1]>140)&(_g[...,1]<175)&(_g[...,0]>65)&(_g[...,0]<100)&(cv2.dilate(BU[k],np.ones((5,5),np.uint8))>0);_b[_r]=(24,112,255);alb_=web(_b,93);print('braises',k,int(_r.sum()))
    lu=F@np.array([.2126,.7152,.0722],np.float32);s=[float(min(7.,max(.05,np.percentile(v,99.95)))) for v in(L,lu,N)];cf=(F.reshape(-1,3).mean(0)/max(1e-9,lu.mean())).round(3).tolist();e=lambda v,m:np.clip(np.cbrt(np.clip(v/m,0,1))*255+.5,0,255).astype(np.uint8)
    a=np.dstack([e(L,s[0])[...,::-1],e(lu,s[1])]);b=e(N,s[2])[...,::-1];p['s']=[round(v,4) for v in s];p['cf']=cf;NMF=f'{IM}/m/{k}-nm.webp';_n=cv2.imread(NMF if os.path.exists(NMF) else f'{IM}/{k}-nm.webp',-1);_n=_n.copy();_n[...,3]=np.clip((_n[...,3].astype(float)-2.)*1.012,0,255);W=[('a',alb_),('n',web(_n[...,:3],90)),('nx',web(_n[...,3],80)),('l',web(a[...,:3],91)),('lx',web(a[...,3],86)),('m',web(b,86))]
    if os.path.exists(f'{IM}/{k}-Jl.npz'):J=f('J');sj=float(max(.05,np.percentile(J,99.95)));p['sj']=round(sj,4);jj=web(e(J,sj)[...,::-1],86);ecrit(f'{OUT}/B{Z}-{k}j.bin',[('l',jj)])
    ecrit(f'{OUT}/B{Z}-{k}.bin',W);tot+=sum(len(b) for _,b in W);r=lambda im,n:cv2.resize(im,(n,n),interpolation=cv2.INTER_AREA);al_=cv2.imdecode(np.frombuffer(alb_,np.uint8),1);nm=_n;petit+=[(k+'a',web(r(al_,768),80)),(k+'n',web(r(nm[...,:3],512),88)),(k+'nx',web(r(nm[...,3],512),75)),(k+'l',web(r(a[...,:3],512),88)),(k+'lx',web(r(a[...,3],512),80)),(k+'m',web(r(b,512),80))];print(k,[len(b)//1024 for _,b in W],p['s'],cf)
lp=0
for a_ in gr:ecrit(f'{OUT}/B{Z}-p{a_}.bin',[x for x in petit if x[0][0]==a_]);lp+=os.path.getsize(f'{OUT}/B{Z}-p{a_}.bin')
json.dump(M,open(f'{OUT}/B{Z}.json','w'),separators=(',',':'));print('petites',lp//1024,'Ko, grandes',tot//1024,'Ko')
