import pickle,json,struct,zlib,numpy as np,cv2,sys,os
OUT=sys.argv[1];IMG={};META={}
def octa(n):
    n=np.nan_to_num(n);n[np.abs(n).sum(1)<1e-6]=(0,0,1);n=n/(np.linalg.norm(n,axis=1)[:,None]+1e-9);s=np.abs(n).sum(1)[:,None];q=n/s;xy=q[:,:2].copy();g=q[:,2]<0;xy[g]=((1-np.abs(q[:,[1,0]]))*np.where(q[:,:2]>=0,1,-1))[g];return np.clip(np.round(xy*127),-127,127).astype(np.int64)
def pl(o,v,b):
    d=np.diff(v,prepend=0);z=((d<<1)^(d>>63)).astype(np.int64)
    for k in range(b):o.append(((z>>(8*k))&255).astype(np.uint8).tobytes())
def ecrit(p,F):
    ix={};o=0;B=b''
    for n,b in F:ix[n]=[o,len(b)];o+=len(b);B+=b
    j=json.dumps(ix,separators=(',',':')).encode();open(p,'wb').write(struct.pack('<I',len(j))+j+B)
for q in 'chef moi rose elle gars dame'.split():
    O=pickle.load(open(f'/root/ph/g3/{q}.pkl','rb'));raw=[];P=[]
    for n,x in O.items():
        F=list(x['F']);nv=len(x['L']);nt=len(x['T']);b=n.split('#')[0].replace('gens-','')
        # parties par matière
        K=x['K'];od=np.argsort(K,kind='stable');T=x['T'][od];K=K[od];ms=[]
        for c in np.unique(K):
            m=x['mats'][min(c,len(x['mats'])-1)];im=None
            if m['im']:im=os.path.basename(m['im'])[:-4];IMG[im]=m['im']
            w=np.nonzero(K==c)[0];col=[round(float(v),4) for v in (m['ti'] if im else m['c'])];ms.append(dict(s=int(w[0]),n=len(w),im=im,c=col,r=round(m['r'],3),m=round(m['me'],2),a=m['a'],t=1 if m.get('tr',0)>.3 else 0,p=1 if 'peau' in n else 2 if b.startswith(('ch','queue','chignon')) else 3 if b in('jupe-s','robe') else 0))
        pl(raw,T.reshape(-1).astype(np.int64),2)
        for c in(0,1):pl(raw,np.round(np.clip(x['U'][:,c]-np.floor(x['U'][:,c].min()+1e-6),0,1)*65535).astype(np.int64),3)
        prev=None
        for f in F:
            p,no=x['F'][f];p=np.round(p*14000).astype(np.int64);no=octa(no);r=p if prev is None else p-prev[0];rn=no if prev is None else no-prev[1]
            for c in range(3):pl(raw,r[:,c],3)
            for c in range(2):pl(raw,rn[:,c],2)
            prev=(p,no) if prev is None else prev
        P.append(dict(b=b,nv=nv,nt=nt,f=F,ms=ms))
    g=zlib.compress(b''.join(raw),9);open(f'{OUT}/gens-{q}.bin','wb').write(g);META[q]=P;print(q,len(g)//1024,'Ko')
TT=[]
for k,p in sorted(IMG.items()):
    im=cv2.imread(p,-1);r=512 if k in('cils','sour','mous','yeux') else 1024
    if k.startswith('peau') or k in('costume','suit-h','suit-f'):r=1536
    a=im.shape[2]==4 and (im[...,3]<250).any()
    if a:
        m=(im[...,3]>40).astype(np.uint8);c=im[...,:3].copy()
        for _ in range(14):b=cv2.blur(c*m[...,None].astype(np.float32),(5,5));w=cv2.blur(m.astype(np.float32),(5,5));f=(m==0)&(w>0);c[f]=(b[f]/w[f][:,None]);m[f]=1
        im=np.dstack([c,im[...,3]])
    else:im=im[...,:3]
    if im.shape[0]!=r:im=cv2.resize(im,(r,r),interpolation=cv2.INTER_AREA if im.shape[0]>r else cv2.INTER_CUBIC)
    TT.append((k,cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,90])[1].tobytes()));print(k,im.shape,len(TT[-1][1])//1024)
ecrit(f'{OUT}/gens.bin',[('meta',json.dumps(META,separators=(',',':')).encode())]+TT);print(os.path.getsize(f'{OUT}/gens.bin')//1024)
