import cv2,sys,numpy as np
O,N,a,e,out=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
A,B=cv2.VideoCapture(O),cv2.VideoCapture(N);K=[a+4,a+13,e-2,e+5,e+13];R=[[],[]];d=[];k=0
while 1:
    x,f=A.read();y,g=B.read()
    if not x or not y: break
    p,q=cv2.resize(f,(192,108)).astype(float),cv2.resize(g,(192,108)).astype(float);d.append(np.abs(p-q).mean())
    if k in K: R[0].append(cv2.resize(f,(512,288)));R[1].append(cv2.resize(g,(512,288)))
    k+=1
d=np.array(d);print(N.split('_')[-1],'frames',k,'before',d[:a].max().round(2),'scene',d[a:e].max().round(2),'transition',d[e:e+12].max().round(2),'after',d[e+12:].max().round(2));cv2.imwrite(out,np.vstack([np.hstack(R[0]),np.hstack(R[1])]))
