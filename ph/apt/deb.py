# deb.py : lit l'EXR, débruite chaque calque avec l'albédo et les normales ; donne un dict {feu,ville,l1,l2,l3 : HxWx3, a : HxW, z : HxW}
import sys,numpy as np,OpenEXR,pyoidn,time
GR=('feu','ville','l1','l2','l3')
def lire(f):
    ch={}
    for p in OpenEXR.File(f,separate_channels=True).parts:
        for n,c in p.channels.items():ch[n]=np.asarray(c.pixels)
    return ch
def tri(c,pre,suf):
    for k in c:
        if k.endswith(pre+'.'+suf[0]):b=k[:-1];return np.stack([c[b+s] for s in suf],-1).astype(np.float32)
    raise KeyError(pre)
def deb(f,q='high'):
    c=lire(f);al=np.clip(tri(c,'Denoising Albedo','RGB'),0,1);no=tri(c,'Denoising Normal','XYZ');al=np.ascontiguousarray(al);no=np.ascontiguousarray(np.nan_to_num(no))
    al=pyoidn.denoise(al,quality='balanced');no=pyoidn.denoise(np.clip(no,-1,1)*.5+.5,quality='balanced')*2-1
    R={}
    for g in GR:x=np.nan_to_num(np.ascontiguousarray(tri(c,'Combined_'+g,'RGB')));R[g]=np.maximum(pyoidn.denoise(np.maximum(x,0),np.clip(al,0,1),np.clip(no,-1,1),hdr=True,clean_aux=True,quality=q),0)
    k=[k for k in c if k.endswith('Combined.A')][0];R['a']=c[k].astype(np.float32);k=[k for k in c if k.endswith('Depth.Z') or k.endswith('Depth.V')];k=[x for x in k if 'Denois' not in x][0];R['z']=c[k].astype(np.float32);R['alb']=al;return R
def aces(c):c=np.clip((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0,1);return c**(1/2.2)
TN={'T':((1,.70,.40),(.30,.86,1.),(1,.68,.36))}
def compo(R,kf=1.4,kv=.5,k1=1.,k2=1.,k3=1.,bg=(.03,.06,.13),t=0):
    L=np.array([1,.70,.40]);x=R['feu']*np.array([1,.43,.13])*kf+R['ville']*np.array([.35,.5,1.])*kv+sum(R['l%d'%(i+1)]*k*(np.array(TN['T'][i]) if t else L) for i,k in enumerate((k1,k2,k3)));y=aces(x);a=R['a'][...,None];return y+(1-a)*np.array(bg)**(1/2.2)
if __name__=='__main__':
    from PIL import Image
    t=time.time();R=deb(sys.argv[1],'balanced' if len(sys.argv)<4 else sys.argv[3]);print('débruitage %.0fs'%(time.time()-t),{g:round(float(np.percentile(R[g].mean(-1),90)),3) for g in GR});K=dict(a.split('=') for a in sys.argv[4:]);Image.fromarray((np.clip(compo(R,**{k:float(v) for k,v in K.items()}),0,1)*255).astype(np.uint8)).save(sys.argv[2])
