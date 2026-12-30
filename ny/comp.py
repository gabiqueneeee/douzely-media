# comp.py exr png [expo] : débruite, brume selon la distance, halo, ciel de nuit, photo
import sys,numpy as np,OpenEXR,pyoidn,cv2
def lire(p):
    P=OpenEXR.File(p,separate_channels=True).parts;C={}
    for q in P:
        for k,v in q.channels.items():C[k]=np.asarray(v.pixels).astype(np.float32)
    f=lambda s:next(v for k,v in C.items() if k.endswith(s))
    rgb=np.stack([f('Combined.'+c) for c in 'RGB'],-1);a=f('Combined.A');z=next(v for k,v in C.items() if 'Depth' in k);al=np.stack([f('Denoising Albedo.'+c) for c in 'RGB'],-1);no=np.stack([f('Denoising Normal.'+c) for c in 'XYZ'],-1);return rgb,a,z,al,no
AU=False
def compo(p,expo=1.,brume=7800.,ciel=None,oidn=True):
    rgb,a,z,al,no=lire(p)
    if oidn:rgb=np.maximum(pyoidn.denoise(np.ascontiguousarray(np.minimum(rgb,60)),albedo=np.ascontiguousarray(al),normal=np.ascontiguousarray(no),hdr=True,quality='high'),0)
    H,W=a.shape;d=np.where(a>.01,np.minimum(z,9e4),0);f=1-np.exp(-(d/brume)**1.25)
    if AU:hz=np.array([.98,.62,.44],np.float32)*.62;k1,k2=.85,.86
    else:hz=np.array([.086,.058,.056],np.float32)*(1-np.clip(d/26000,0,1)[...,None]*.35);k1,k2=.70,.62
    x=rgb*(1-f[...,None]*k1)+hz*(f*a)[...,None]*k2
    # halo optique
    lum=np.maximum(x-1.2,0);k=W/1536
    g=sum(w*cv2.GaussianBlur(lum,(0,0),s*k) for w,s in((.26,1.6),(.10,6),(.05,20),(.028,60)));x=x+g
    return x,a,z
def ton(x,expo=1.):
    x=x*expo;x=np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1);return np.where(x<=.0031308,12.92*x,1.055*np.maximum(x,1e-9)**(1/2.4)-.055)
def cielpix(dirx,diry,dirz,aube,fin=1):
    # même ciel que dans la scène, en haute définition
    import os
    D=os.path.dirname(os.path.abspath(__file__))+'/';n,rot=dict(nuit=('kloppenheim_07_puresky',107.),aube=('kloppenheim_06_puresky',-6.))['aube' if aube else 'nuit'];im=cv2.imread(D+'sky/%s-%s.hdr'%(n,'4k' if fin else '1k'),cv2.IMREAD_UNCHANGED)[...,::-1];h,w=im.shape[:2]
    q=np.radians(rot);x=dirx*np.cos(q)-diry*np.sin(q);y=dirx*np.sin(q)+diry*np.cos(q);u=-np.arctan2(y,x)/(2*np.pi)+.5;v=.5-np.arcsin(np.clip(np.maximum(dirz,.004),-1,1))/np.pi
    im=np.concatenate([im,im[:,:2]],1);c=cv2.remap(im,(u*w-.5).astype(np.float32),(v*h-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    if aube:return c*.62
    l=(c@np.array([.2126,.7152,.0722],np.float32))*2.2+.18;zs=np.array([0,.13,.62]);cs=np.array([[.150,.088,.072],[.075,.062,.084],[.030,.046,.092]]);return np.stack([np.interp(np.maximum(dirz,0),zs,cs[:,k]) for k in range(3)],-1).astype(np.float32)*l[...,None]*.55
if __name__=='__main__':
    # persp : python3 comp.py exr png expo "angle,ratio,yaw,tilt" [aube]
    AU='aube' in sys.argv;x,a,z=compo(sys.argv[1]);H,W=a.shape;an,ra,yaw,ti=(float(q) for q in sys.argv[4].split(','));t=np.tan(np.radians(an/2));X,Y=np.meshgrid((np.arange(W)+.5)/W*2-1,1-(np.arange(H)+.5)/H*2);X=X*t;Y=Y*t*H/W;ti=np.radians(ti);ya=np.radians(yaw);f=np.cos(ti)-Y*np.sin(ti);up=np.sin(ti)+Y*np.cos(ti);n=np.sqrt(f*f+up*up+X*X);dx=(f*np.sin(ya)+X*np.cos(ya))/n;dy=(f*np.cos(ya)-X*np.sin(ya))/n
    x=x+cielpix(dx,dy,up/n,AU)*(1-a[...,None]);cv2.imwrite(sys.argv[2],(ton(x,float(sys.argv[3]))[...,::-1]*255).astype(np.uint8))
