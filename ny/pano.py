# pano.py mode dossier sortie w parts : assemble les tranches de New York, brume, ciel, halo ; image + profondeur + ciel
import sys,os,glob,numpy as np,cv2,comp
from PIL import Image
mode,dos,out,W,N=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]);AU=mode=='aube';comp.AU=AU;os.makedirs(out,exist_ok=True);LAT=(-62.,14.);EX=1.0 if AU else 2.9
H=round(W*(LAT[1]-LAT[0])/360);X=np.zeros((H,W,3),np.float32);Z=np.zeros((H,W),np.float32);Al=np.zeros((H,W),np.float32)
for k in range(N):
    x,a,z=comp.compo(f'{dos}/{mode}-{k}.exr');x0,x1=W*k//N,W*(k+1)//N;X[:,x0:x1]=x[:H,160:160+x1-x0];Z[:,x0:x1]=z[:H,160:160+x1-x0];Al[:,x0:x1]=a[:H,160:160+x1-x0];print(k,x.shape,flush=True)
lon=np.radians(-180+(np.arange(W)+.5)/W*360);lat=np.radians(LAT[1]-(np.arange(H)+.5)/H*(LAT[1]-LAT[0]))
for i in range(0,H,128):
    la=lat[i:i+128,None];lo=lon[None];s=comp.cielpix((np.sin(lo)*np.cos(la)).astype(np.float32),(np.cos(lo)*np.cos(la)).astype(np.float32),np.broadcast_to(np.sin(la),(la.shape[0],W)).astype(np.float32),AU);X[i:i+128]+=s*(1-Al[i:i+128,:,None])
Y=comp.ton(X,EX);im=Image.fromarray((np.clip(Y,0,1)*255+.5).astype(np.uint8));im.save(f'{out}/ny-{mode}-g.webp',quality=86,method=6);im.resize((6144,round(H*6144/W)),Image.LANCZOS).save(f'{out}/ny-{mode}-m.webp',quality=84,method=6)
# profondeur : log2(z) de 32 m à 65 km, 255 = ciel ; minimum local pour garder les flèches
d=np.where(Al>.35,np.clip((np.log2(np.maximum(Z,32))-5)/11*254,0,254),255).astype(np.uint8);h2=round(H/2);d=cv2.erode(d,np.ones((2,2),np.uint8))[::2,::2];Image.fromarray(d).save(f'{out}/ny-{mode}-z.webp',lossless=True,method=6)
# ciel : 4096 x (0..90 degrés)
w,h=4096,1024;lo=np.radians(-180+(np.arange(w)+.5)/w*360)[None];la=np.radians(90-(np.arange(h)+.5)/h*90)[:,None];s=comp.cielpix((np.sin(lo)*np.cos(la)).astype(np.float32),(np.cos(lo)*np.cos(la)).astype(np.float32),np.broadcast_to(np.sin(la),(h,w)).astype(np.float32),AU);Image.fromarray((comp.ton(s,EX)*255+.5).astype(np.uint8)).save(f'{out}/ny-{mode}-c.webp',quality=88,method=6)
im.resize((2048,round(H*2048/W)),Image.LANCZOS).save(f'{out}/ny-{mode}-v.png')
