# vue.py exr png [gL gF gN] : aperçu débruité, trois groupes additionnés, sur fond de ville
import sys,numpy as np,OpenEXR,pyoidn,cv2;sys.path.insert(0,'/root/ny');import comp
def lire(p):
    C={}
    for q in OpenEXR.File(p,separate_channels=True).parts:
        for k,v in q.channels.items():C[k]=np.asarray(v.pixels).astype(np.float32)
    f=lambda s:next(v for k,v in C.items() if k.endswith(s));g=lambda n:np.stack([f(n+'.'+c) for c in 'RGB'],-1)
    return C,f,g
def denoise(rgb,al,no):return np.maximum(pyoidn.denoise(np.ascontiguousarray(np.minimum(rgb,200)),albedo=np.ascontiguousarray(al),normal=np.ascontiguousarray(no),hdr=True,quality='high'),0)
if __name__=='__main__':
    C,f,g=lire(sys.argv[1]);G=[float(x) for x in sys.argv[3:6]] or [1,1,1];al=g('Denoising Albedo');no=np.stack([f('Denoising Normal.'+c) for c in 'XYZ'],-1);x=sum(k*g('Combined_'+n) for k,n in zip(G,'LFN'));x=denoise(x,al,no);a=f('Combined.A')
    bg=np.array([.045,.05,.085])*1.;E=float(sys.argv[6]) if len(sys.argv)>6 else 1.;x=x*E+bg*(1-a[...,None]);l=np.maximum(x-1.5,0);k=x.shape[1]/1500;x=x+sum(w*cv2.GaussianBlur(l,(0,0),s*k) for w,s in((.10,3),(.04,14),(.02,45)));cv2.imwrite(sys.argv[2],(np.clip(comp.ton(x,1.),0,1)[...,::-1]*255).astype(np.uint8))
