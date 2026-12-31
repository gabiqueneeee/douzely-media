# finit.py dossier page : débruite, borde, réduit et compresse les cuissons d'une page
import sys,os,numpy as np,cv2,pyoidn
O,p=sys.argv[1:3];ld=lambda k:np.load(f'{O}/{p}-{k}.npz')['a'].astype(np.float32)
def borde(a,m,n=40):
    a=a*m[...,None];w=m.astype(np.float32);r=a.copy();k=w.copy();ok=w>0
    for i in range(n):
        if ok.all():break
        b=cv2.blur(r,(3,3));q=cv2.blur(k,(3,3));f=(~ok)&(q>1e-6);r[f]=b[f]/q[f][:,None];k[f]=1;ok|=f
    # le reste : moyenne large
    if not ok.all():
        b=a;q=w;P=[(a,w)]
        while min(b.shape[:2])>2:b=cv2.resize(b,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);q=cv2.resize(q,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);P.append((b,q))
        g=P[-1][0]/np.maximum(P[-1][1],1e-9)[...,None]
        for b,q in P[::-1][1:]:g=cv2.resize(g,(b.shape[1],b.shape[0]),interpolation=cv2.INTER_LINEAR);t=np.clip(q*4,0,1)[...,None];g=np.where(q[...,None]>1e-6,b/np.maximum(q,1e-9)[...,None],0)*t+g*(1-t)
        r[~ok]=g[~ok]
    return r
def reduit(a,m,f=2):
    w=m.astype(np.float32);s=(a.shape[1]//f,a.shape[0]//f);b=cv2.resize(a*w[...,None],s,interpolation=cv2.INTER_AREA);q=cv2.resize(w,s,interpolation=cv2.INTER_AREA);return b/np.maximum(q,1e-6)[...,None],q>0
srgb=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.maximum(x,1e-9)**(1/2.4)-.055)
nor=None
if os.path.exists(f'{O}/{p}-nor.npz'):n=ld('nor');mn=n[...,3]>0;nor=n[...,:3]*2-1;nor/=np.linalg.norm(nor,axis=2)[...,None]+1e-6
LU={}
for g in 'LFNJ':
    if not os.path.exists(f'{O}/{p}-{g}.npz'):continue
    a=ld(g);m=a[...,3]>0;x=np.minimum(a[...,:3],60);x=np.nan_to_num(x);x=borde(x,m,3);x=np.maximum(pyoidn.denoise(np.ascontiguousarray(x),hdr=True,quality='high'),0);LU[g]=(x,m)
if os.path.exists(f'{O}/{p}-alb.npz'):
    a=ld('alb');m=a[...,3]>0;alb=np.clip(a[...,:3],0,1);R=alb.shape[0]
    if os.path.exists(f'{O}/{p}-emi.npz'):
        e=ld('emi')[...,:3];le=e.max(2);z=le>.03;print('émissif',float(z.mean()),float(le.max()))
        if z.any() and 'L' in LU:
            r=le.shape[0];ab=cv2.resize(alb,(r,r),interpolation=cv2.INTER_AREA);x,mm=LU['L'];F_=e*0
            tot=ab*x+e;k=np.maximum(tot.max(2),1e-4);x[z]=np.minimum(k[z],30)[:,None];c=(tot/k[...,None]);zb=cv2.resize(z.astype(np.uint8),(R,R),interpolation=cv2.INTER_NEAREST)>0;cb=cv2.resize(c,(R,R),interpolation=cv2.INTER_NEAREST);alb[zb]=cb[zb]
    alb=borde(alb,m,12);cv2.imwrite(f'{O}/{p}-alb.webp',np.clip(srgb(alb[...,::-1])*255+.5,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,91])
if nor is not None and os.path.exists(f'{O}/{p}-mat.npz'):
    a=ld('mat');mt=borde(np.clip(a[...,:3],0,1),a[...,3]>0,8);nn=borde(nor,mn,8);nn=np.nan_to_num(nn);nn[np.abs(nn).sum(2)<1e-4]=(0,0,1);nn/=np.linalg.norm(nn,axis=2)[...,None]+1e-6;s=np.abs(nn).sum(2)[...,None];q=nn/s;xy=q[...,:2].copy();ng=q[...,2]<0;xy[ng]=((1-np.abs(q[...,[1,0]]))*np.where(q[...,:2]>=0,1,-1))[ng];o=np.dstack([mt[...,1],mt[...,0],xy[...,1]*.5+.5,xy[...,0]*.5+.5])# BGRA : metal, rugosité... rangé R=nx G=ny B=rug A=metal
    im=np.dstack([mt[...,0],xy[...,1]*.5+.5,xy[...,0]*.5+.5,mt[...,1]*.99+.0079]);# jamais tout à fait transparent, sinon webp efface la matière
    cv2.imwrite(f'{O}/{p}-nm.webp',np.clip(im*255+.5,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,95])
for g,(x,m) in LU.items():b,q=reduit(x,m) if x.shape[0]>1100 else (x,m);b=borde(b,q,10);np.savez_compressed(f'{O}/{p}-{g}l.npz',a=b.astype(np.float16));print(g,b.shape,float(np.percentile(b,99.5)))
