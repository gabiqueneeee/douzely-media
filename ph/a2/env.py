# env.py : panorama de New York réduit, en lumière linéaire, pour éclairer l'appartement (repère Blender : centre = est)
import sys,numpy as np,cv2;sys.path.insert(0,'/root/ny');import comp,OpenEXR,glob
mode,src,out=sys.argv[1:4];AU=mode=='aube';W=2048;H=W//2;lon=np.radians(-180+(np.arange(W)+.5)/W*360)[None];lat=np.radians(90-(np.arange(H)+.5)/H*180)[:,None]
# colonne u de Cycles : cap = 90+(u-.5)*360 ; on dessine directement dans ce repère
az=np.radians(90)+lon;dx=np.sin(az)*np.cos(lat);dy=np.cos(az)*np.cos(lat);dz=np.broadcast_to(np.sin(lat),dx.shape);sky=comp.cielpix(dx.astype(np.float32),dy.astype(np.float32),dz.astype(np.float32),AU,0);G=cv2.imread(src)[...,::-1].astype(np.float32)/255;h,w=G.shape[:2]
# inverse de la courbe photo
y=np.where(G<=.04045,G/12.92,((G+.055)/1.055)**2.4);y=np.minimum(y,.985);a_,b_,c_=2.51-2.43*y,.03-.59*y,-.14*y;lin=(-b_+np.sqrt(b_*b_-4*a_*c_))/(2*a_)/(1. if AU else 2.9)
u=((np.degrees(az)+180)%360)/360*w-.5;v=(14-np.degrees(lat))/76*h-.5;C=cv2.remap(np.concatenate([lin,lin[:,:2]],1),np.broadcast_to(u,dx.shape).astype(np.float32),np.broadcast_to(v,dx.shape).astype(np.float32),cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE);la=np.degrees(lat);k=np.clip((14-la)/1.,0,1);X=sky*(1-k[...,None])+C*k[...,None]
X=np.minimum(X,60 if AU else 12).astype(np.float32);OpenEXR.File({'compression':OpenEXR.ZIP_COMPRESSION,'type':OpenEXR.scanlineimage},{'RGB':X}).write(out);print(X.mean((0,1)),X.max())
