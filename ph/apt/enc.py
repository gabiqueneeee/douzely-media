# enc.py NOEUD fichier.exr dossier [demi] : calques gris par lumière, couleur à part, profondeur ; grand et moitié
import sys,json,numpy as np,time,os,gc
sys.path.insert(0,'/root/ph/apt')
import deb as D
from PIL import Image
N,F,OUT=sys.argv[1:4];os.makedirs(OUT,exist_ok=True)
src=open('/root/ph/apt/go.py').read();i=src.index("NN={");exec(src[i:src.index("\n",i)])
t=time.time();G=D.GR;import glob
FS=sorted(glob.glob(F.replace('.exr','.[0-9].exr')),key=lambda f:int(f.split('.')[-2])) or [F];bouts=[]
for f in FS:
    c=D.lire(f)
    def pick(p):return c[[k for k in c if k.endswith(p) and 'Denois' not in k][0]].astype(np.float32)
    al=np.ascontiguousarray(np.clip(np.nan_to_num(D.tri(c,'Denoising Albedo','RGB')),0,1));no=np.ascontiguousarray(np.clip(np.nan_to_num(D.tri(c,'Denoising Normal','XYZ')),-1,1))
    al=np.clip(D.pyoidn.denoise(al,quality='balanced'),0,1);no=np.clip(D.pyoidn.denoise(np.ascontiguousarray(no*.5+.5),quality='balanced')*2-1,-1,1);m=80 if len(FS)>1 else 0;cut=lambda x:x[:,m:x.shape[1]-m].copy();o={}
    for g in G:o[g]=cut(np.maximum(D.pyoidn.denoise(np.ascontiguousarray(np.maximum(np.nan_to_num(D.tri(c,'Combined_'+g,'RGB')),0)),al,no,hdr=True,clean_aux=True,quality='high'),0).astype(np.float16))
    o['a']=cut(np.clip(pick('Combined.A'),0,1));o['z']=cut(np.nan_to_num(pick([k for k in c if (k.endswith('Depth.Z') or k.endswith('Depth.V')) and 'Denois' not in k][0]),posinf=1e4));bouts.append(o);del c,al,no;gc.collect()
R={g:np.concatenate([b.pop(g) for b in bouts],1).astype(np.float32) for g in G};a=np.concatenate([b['a'] for b in bouts],1);z=np.concatenate([b['z'] for b in bouts],1);del bouts;H,W=a.shape
print(N,W,H,'débruité %.0fs'%(time.time()-t),flush=True)
# couleur commune aux calques : la teinte de chaque pixel, moyennée sur toutes les lumières
S=np.zeros((H,W,3),np.float32)
for g in G:q=np.percentile(R[g][::4,::4].max(-1),97)+1e-4;S+=np.minimum(R[g]/q,4)
from scipy.ndimage import gaussian_filter
def half(x,f=2):
    h,w=x.shape[0]//f*f,x.shape[1]//f*f;return x[:h,:w].reshape(h//f,f,w//f,f,*x.shape[2:]).mean((1,3))
S2=half(S);m=S2.max(-1,keepdims=True);b=np.stack([gaussian_filter(S2[...,i],6) for i in range(3)],-1);S2=S2+b*.02/(1+m*50)+1e-6
C2=S2/S2.max(-1,keepdims=True);C8=np.clip(C2*255+.5,0,255).astype(np.uint8)
Cf=np.stack([np.asarray(Image.fromarray(C2[...,i].astype(np.float32),'F').resize((W,H),Image.BILINEAR)) for i in range(3)],-1);dd=(Cf*Cf).sum(-1)
inv=np.linspace(0,1,8193);dv=inv*inv*(.18+.82*inv)
rng=np.random.default_rng(1);sc=[];q_={'feu':80,'ville':80,'l1':82,'l2':82,'l3':82}
def ecr(x,n,q):
    im=Image.fromarray(x);im.save(f'{OUT}/{N}-{n}.webp',quality=q,method=6);im.resize((x.shape[1]//2,x.shape[0]//2),Image.LANCZOS).save(f'{OUT}/{N}-{n}-m.webp',quality=q,method=6)
for g in G:
    L=(R[g]*Cf).sum(-1)/dd;s=float(np.clip(np.percentile(L[::2,::2],99.9)*1.15,.02,7));sc.append(round(s,4));e=np.interp(np.clip(L/s,0,1),dv,inv);ecr(np.clip(e*255+rng.random(e.shape),0,255).astype(np.uint8),g[0]+g[-1],q_[g]);R[g]=None
ecr((a*255+.5).astype(np.uint8),'a',88)
Image.fromarray(C8).save(f'{OUT}/{N}-c.webp',quality=82,method=6);Image.fromarray(C8).resize((C8.shape[1]//2,C8.shape[0]//2),Image.LANCZOS).save(f'{OUT}/{N}-c-m.webp',quality=82,method=6)
# profondeur : distance, en log, sur deux canaux
f=max(1,W//640);iz=half(1/np.clip(z,.2,120),f);d=1/iz;v=np.clip(np.log(d/.25)/np.log(120/.25),0,1)*255;hi=np.floor(v);lo=np.round((v-hi)*255);Image.fromarray(np.stack([hi,lo,hi*0],-1).astype(np.uint8)).save(f'{OUT}/{N}-z.webp',lossless=True,method=6)
loc,yaw,lon,lat=NN[N];json.dump(dict(p=[round(x,3) for x in loc],y=yaw,lon=lon,lat=lat,sc=sc,w=W,h=H),open(f'{OUT}/{N}.json','w'))
print(N,'sc',sc,{n:os.path.getsize(f'{OUT}/{n}')//1024 for n in sorted(os.listdir(OUT)) if n.startswith(N+'-')},'%.0fs'%(time.time()-t))
