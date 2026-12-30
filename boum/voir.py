import OpenEXR,numpy as np,glob,sys
from PIL import Image
I=[]
for f in sorted(glob.glob(sys.argv[1]+'/*.exr')):
    c=OpenEXR.File(f,separate_channels=True).parts[0].channels;x=np.stack([c[k].pixels for k in 'RGBA'],-1).astype(np.float32);print(f[-7:],round(float(x[...,:3].max()),2),round(float(x[...,3].max()),2))
    r=x[...,:3]*float(sys.argv[3] if len(sys.argv)>3 else 1);r=np.clip((r*(2.51*r+.03))/(r*(2.43*r+.59)+.14),0,1)**(1/2.2);bg=np.array([.10,.12,.17]);I.append(np.clip(r+(1-x[...,3:])*bg,0,1))
n=int(sys.argv[4]) if len(sys.argv)>4 else 5
while len(I)%n:I.append(I[0]*0)
Image.fromarray((np.concatenate([np.concatenate(I[i:i+n],1) for i in range(0,len(I),n)],0)*255).astype(np.uint8)).save(sys.argv[2])
