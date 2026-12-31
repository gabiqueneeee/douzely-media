import sys,os,zlib,struct,json
sys.argv=['x','cam=l','pass=all'];D='/root/ph/a2/';exec(open(D+'base.py').read());import numpy as np
exec(open(D+'objets.py').read());exec(open(D+'chat.py').read())
E=chat(-2.20,-1.47,.497,-.42+pi/2+.28);bpy.context.view_layer.update();o=next(o for o in bpy.data.objects if o.name.startswith('poil'));d=o.data;n=len(d.curves);K=len(d.points)//n;P=np.zeros(len(d.points)*3,np.float32);d.attributes['position'].data.foreach_get('vector',P);P=P.reshape(n,K,3);M=np.array(o.matrix_world);P=P@M[:3,:3].T+M[:3,3]
a=d.attributes['robe'];C=np.zeros(len(a.data)*(4 if 'COLOR' in a.data_type else 3),np.float32);a.data.foreach_get('color' if 'COLOR' in a.data_type else 'vector',C);C=C.reshape(len(a.data),-1)[:,:3];C=C if len(C)==n else C.reshape(n,K,3)[:,0]
b=next(o for o in E.children if o.type=='MESH' and o.name.startswith('chat') or o.type=='MESH' and len(o.data.vertices)>2000);print(b.name,len(b.data.vertices),n,K,P.min((0,1)),P.max((0,1)),C.mean(0))
from scipy.spatial import cKDTree
me=b.data;V=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',V);Mb=np.array(b.matrix_world);V=V.reshape(-1,3)@Mb[:3,:3].T+Mb[:3,3];N=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('normal',N);N=N.reshape(-1,3)@np.linalg.inv(Mb[:3,:3]);N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
_,j=cKDTree(V).query(P[:,0],k=4);Ns=N[j].mean(1);Ns/=np.linalg.norm(Ns,axis=1)[:,None]+1e-9
R=np.random.default_rng(2);mo=np.zeros(n,bool);mo[-14:]=True;w=np.ones(n);w/=w.sum();ix=R.permutation(n-14)[:62000];ix=np.r_[ix[:40000],np.arange(n-14,n),ix[40000:]];P,C,Ns=P[ix],C[ix],Ns[ix];mo=mo[ix]
lo=P.min((0,1))-.01;sc=float((P.max((0,1))-lo).max()+.02)/65535;Q=np.round((P[:,0]-lo)/sc).astype(np.int64);md=np.clip(np.round((P[:,K//2]-P[:,0])*2500),-127,127).astype(np.int64);ti=np.clip(np.round((P[:,-1]-P[:,0])*2500),-127,127).astype(np.int64)
print('long max',np.abs(P[:,-1]-P[:,0]).max());ti[mo]=np.clip(np.round((P[mo,-1]-P[mo,0])*2500),-127,127)
s_=open(D+'gens_paq.py').read();exec(s_[s_.index('def octa'):s_.index('def pl(')]);No=octa(Ns);cb=np.clip(np.round(np.clip(C,0,1)**(1/2.2)*255),0,255).astype(np.uint8);la=np.where(mo,255,R.integers(60,190,len(P))).astype(np.uint8)
B=np.zeros(len(P),dtype=[('p','<u2',3),('n','i1',2),('m','i1',3),('t','i1',3),('c','u1',3),('l','u1')]);B['p']=Q;B['n']=No;B['m']=md;B['t']=ti;B['c']=cb;B['l']=la;raw=B.tobytes();print(B.dtype.itemsize)
A=np.frombuffer(raw,np.uint8).reshape(len(P),-1).T.tobytes();g=zlib.compress(A,9);h=json.dumps(dict(n=len(P),lo=[float(v) for v in lo],sc=sc,b=B.dtype.itemsize)).encode();open('/root/v/site/pk/chat.bin','wb').write(struct.pack('<I',len(h))+h+g);print(len(g)//1024,'Ko')
