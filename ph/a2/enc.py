# enc.py nœud dossier sortie : débruite, halo, photo ; image, transparence, parts du feu et de la nuit, retouche, aube
import sys,os,json,numpy as np,cv2,OpenEXR,pyoidn
from PIL import Image
n,D,O=sys.argv[1:4];os.makedirs(O,exist_ok=True);DEH=n[0] in 'TU' or n in('AA','AB','AC','AD','AE');E_=1.75 if DEH else 2.05
def ton(x):x=np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1);return np.where(x<=.0031308,12.92*x,1.055*np.maximum(x,1e-9)**(1/2.4)-.055)
def lire(p):
    C={}
    for q in OpenEXR.File(p,separate_channels=True).parts:
        for k,v in q.channels.items():C[k]=np.asarray(v.pixels).astype(np.float32)
    f=lambda s:next(v for k,v in C.items() if k.endswith(s));g=lambda m,c='RGB':np.stack([f(m+'.'+q) for q in c],-1);return f,g
def dn(x,al,no):return np.maximum(pyoidn.denoise(np.ascontiguousarray(np.minimum(x,300)),albedo=np.ascontiguousarray(al),normal=np.ascontiguousarray(no),hdr=True,quality='high'),0)
def halo(x,W,env):
    l=np.maximum(x-1.5,0);k=W/8192;h,w=l.shape[:2];l2=cv2.resize(l,(w//4,h//4),interpolation=cv2.INTER_AREA);p=min(w//4,200);l2=np.concatenate([l2[:,-p:],l2,l2[:,:p]],1) if env else l2;y=np.zeros_like(x)
    for a,s in((.10,5),(.04,22),(.022,70)):b=cv2.GaussianBlur(l2,(0,0),max(.6,s*k/4*2));b=b[:,p:-p] if env else b;y+=a*cv2.resize(b,(w,h),interpolation=cv2.INTER_LINEAR)
    return x+y
sv=lambda a,p,q,**k:Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(p,quality=q,method=6,**k)
def image(p,env=True,W=None):
    f,g=lire(p);al=g('Denoising Albedo');no=g('Denoising Normal','XYZ');G=[g('Combined_'+q) for q in 'LFN'];S=dn(sum(G),al,no);a=np.clip(f('Combined.A'),0,1);h,w=a.shape;r=lambda x:cv2.resize(x,(w//2,h//2),interpolation=cv2.INTER_AREA);a2,n2=r(al),r(no);lu=lambda x:x@np.array([.2126,.7152,.0722],np.float32)
    F,N=(lu(dn(r(q),a2,n2)) for q in G[1:]);T=lu(r(S))+1e-4;rF,rN=(cv2.resize(np.clip(q/T,0,1),(w//4,h//4),interpolation=cv2.INTER_AREA) for q in(F,N));return ton(halo(S*E_,W or w,env)),a,rF,rN,T
I,a,rF,rN,T=image(f'{D}/{n}.exr');H,W=a.shape;sv(I,f'{O}/{n}-i.webp',84);inf=dict(w=W,h=H,a=int(a.min()<.98))
if inf['a']:sv(a,f'{O}/{n}-a.webp',78)
sv(np.concatenate([np.sqrt(rF),np.sqrt(rN)],0),f'{O}/{n}-r.webp',84)
if os.path.exists(f'{D}/{n}-e.exr'):
    b=json.load(open(f'{D}/{n}-e.json'));P,pa,_,_,_=image(f'{D}/{n}-e.exr',False,W);x0,y0,w,h=b;B=np.take(I,np.arange(x0,x0+w)%W,1)[y0:y0+h];e=48;mx_=np.minimum(np.arange(w),np.arange(w)[::-1])[None];my_=np.minimum(np.arange(h)+(e if y0==0 else 0),np.arange(h)[::-1]+(e if y0+h>=H else 0))[:,None];m=np.minimum(mx_,my_).astype(np.float32);m=np.clip(m/e,0,1)[...,None];sv(P*m+B*(1-m),f'{O}/{n}-e.webp',88);inf['e']=[x0%W,y0,w,h];sv(pa,f'{O}/{n}-ea.webp',82)
AU=os.path.exists(f'{D}/{n}-j.exr')
if AU:
    f,g=lire(f'{D}/{n}-j.exr');J=dn(sum(g('Combined_'+q) for q in 'LFN'),g('Denoising Albedo'),g('Denoising Normal','XYZ'));aj=f('Combined.A')>.5;pj=float(np.percentile((J@np.array([.2126,.7152,.0722],np.float32))[aj],88));EJ=float(np.clip(.42/max(pj,1e-3),1.7,8. if not DEH else 3.));inf['ej']=round(EJ,2);sv(ton(halo(J*EJ,W,True)),f'{O}/{n}-j.webp',82)
inf['l']=[round(float(np.percentile(T,q)),4) for q in(5,50,95)];json.dump(inf,open(f'{O}/{n}.json','w'));cv2.imwrite(f'{O}/{n}-v.jpg',cv2.resize(I[...,::-1]*255,(1024,410),interpolation=cv2.INTER_AREA));AU and cv2.imwrite(f'{O}/{n}-vj.jpg',cv2.resize(ton(J*EJ)[...,::-1]*255,(1024,410),interpolation=cv2.INTER_AREA));print(n,inf,{k:os.path.getsize(f'{O}/{k}')//1024 for k in os.listdir(O) if k.startswith(n+'-')})
