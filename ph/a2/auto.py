# auto.py : la voiture en vraie 3D, pour le jeu : forme lisse, vernis, vitres, feux ; un seul paquet pk/auto.bin
import bpy,numpy as np,json,struct,zlib,sys,ctypes,meshoptimizer as MO
_L=__import__('meshoptimizer._loader',fromlist=['lib']).lib;_v=ctypes.c_void_p;_z=ctypes.c_size_t;_L.meshopt_simplifyWithAttributes.argtypes=[_v,_v,_z,_v,_z,_z,_v,_z,_v,_z,_v,_z,ctypes.c_float,ctypes.c_uint,_v];_L.meshopt_simplifyWithAttributes.restype=_z
from mathutils.bvhtree import BVHTree
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath='/root/kh/g/Models/CarConcept/glTF-Binary/CarConcept.glb')
bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();G={};S=1.06
for o in bpy.data.objects:
    if o.type!='MESH':continue
    m=o.evaluated_get(dg).to_mesh();m.calc_loop_triangles();nl,nt=len(m.loops),len(m.loop_triangles)
    if not nt:continue
    P=np.zeros(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',P);L=np.zeros(nl,np.int32);m.loops.foreach_get('vertex_index',L);T=np.zeros(nt*3,np.int32);m.loop_triangles.foreach_get('loops',T);N=np.zeros(nl*3,np.float32);m.corner_normals.foreach_get('vector',N);K=np.zeros(nt,np.int32);m.loop_triangles.foreach_get('material_index',K)
    M=np.array(o.matrix_world);W=((P.reshape(-1,3)@M[:3,:3].T+M[:3,3])[L]*S).astype(np.float32);Nw=N.reshape(-1,3)@np.linalg.inv(M[:3,:3]);Nw/=np.linalg.norm(Nw,axis=1)[:,None]+1e-9;T=T.reshape(-1,3)
    if np.linalg.det(M[:3,:3])<0:T=T[:,::-1]
    for c in np.unique(K):G.setdefault(o.material_slots[c].material.name if len(o.material_slots) else '-',[]).append((W,Nw.astype(np.float32),T[K==c],o.name))
print({k:sum(len(t) for _,_,t,_ in v) for k,v in G.items()})
if len(sys.argv)>1 and sys.argv[1]=='liste':
    for k,v in G.items():print(k,[n for *_,n in v][:14])
    sys.exit()
A=np.concatenate([W[T.reshape(-1)] for v in G.values() for W,_,T,_ in v]);print(A.min(0),A.max(0));lo=A.min(0)-.01;sc=float((A.max(0)-lo).max()+.01)/65535
# couleur, rugosité, métal, genre : 0 simple, 1 peinture vernie, 2 vitre, 3 lumière, 4 chrome
def gen(n):
    for k,v in (('Paint 1',((.46,.008,.012),.30,1,1)),('Paint 2',((.030,.031,.034),.28,1,1)),('Glass',((.010,.011,.012),.02,0,2)),('Headlight',((1.,.95,.86),7.,0,3)),('Brakelight',((1.,.03,.015),1.6,0,3)),('Signallight',((1.,.34,.04),.25,0,3)),('Mirror',((.85,.86,.88),.03,1,4)),('Rim2',((.62,.60,.57),.20,1,4)),('Rim1',((.018,.018,.020),.30,0,0)),('Brake',((.62,.02,.015),.25,0,1)),('Disc',((.42,.41,.40),.34,1,4)),('Hardware',((.40,.40,.40),.35,1,4)),('Mechanical',((.09,.09,.095),.45,1,0)),('Tireside',((.017,.017,.018),.62,0,0)),('Tiretread',((.013,.013,.014),.85,0,0)),('Interior 3',((.20,.010,.008),.5,0,0)),('License',((.55,.55,.53),.5,0,0)),('Dashboard',((.02,.10,.16),.8,0,3))):
        if n.startswith(k):return v
    return ((.010,.010,.011),.5,0,0)
ALL=np.concatenate([W[T.reshape(-1)] for k,v in G.items() if gen(k)[3]!=2 for W,_,T,_ in v]);u,iv=np.unique(np.round(ALL,4),axis=0,return_inverse=True);tb=iv.reshape(-1,3);bvh=BVHTree.FromPolygons([Vector(p) for p in u.tolist()],tb.tolist());rg=np.random.default_rng(1);D_=rg.normal(size=(40,3));D_/=np.linalg.norm(D_,axis=1)[:,None]
def ao(P,N):
    q=np.round(P/.02).astype(int);_,ix,inv=np.unique(np.concatenate([q,np.round(N*3).astype(int)],1),axis=0,return_index=True,return_inverse=True);r=np.zeros(len(ix));z0=float(u[:,2].min())
    for j,i in enumerate(ix):
        p,n=P[i],N[i];o=Vector((p+n*.004).tolist());s=t=0.
        for d in D_:
            c=float(d@n)
            if c<0:d=-d;c=-c
            t+=c;h=bvh.ray_cast(o,Vector(d.tolist()),1.6);k=1. if h[0] is None else min(1.,h[3]/1.6)**.8*.8
            if h[0] is None and d[2]<0:k=.35+.65*min(1.,(p[2]-z0)/max(-d[2],.05)/1.6)
            s+=c*k
        r[j]=s/t
    return r[inv.reshape(-1)]
MT=[];V=[];I=[];R=[];of=0
for pas in(0,1):
    n0=sum(map(len,I))
    for k,L in sorted(G.items()):
        c,r,me,g=gen(k)
        if (g==2)!=(pas==1):continue
        P=[];N=[];T=[];o_=0
        for W,Nw,t,_ in L:q,i_=np.unique(t.reshape(-1),return_inverse=True);P.append(W[q]);N.append(Nw[q]);T.append(i_.reshape(-1,3)+o_);o_+=len(q)
        P,N,T=map(np.concatenate,(P,N,T));key=np.concatenate([np.round(P*100000),np.round(N*400)],1).astype(np.int64);_,ix,iv=np.unique(key,axis=0,return_index=True,return_inverse=True);T=iv.reshape(-1)[T];P,N=P[ix],N[ix]
        fin=k.startswith(('Paint','Glass','Rim','Head','Brakel','Tires'));er=.00035 if fin else .0022 if k.startswith(('Inter','Mech','None','Floor','Dash')) else .0012
        x=np.ascontiguousarray(T.reshape(-1).astype(np.uint32));out=np.zeros(len(x),np.uint32);z=MO.simplify_with_attributes(out,x,np.ascontiguousarray(P),np.ascontiguousarray(N),np.array([.02]*3 if fin else [.004]*3,np.float32),target_index_count=36,target_error=er,options=MO.SIMPLIFY_ERROR_ABSOLUTE);T=out[:z]
        q,iv=np.unique(T,return_inverse=True);P,N=P[q],N[q];iv=np.ascontiguousarray(iv.astype(np.uint32));out=np.zeros(len(iv),np.uint32);MO.optimize_vertex_cache(out,iv,len(iv),len(q));a=ao(P,N) if g!=2 else np.ones(len(P));mi=len(MT);MT.append([*c,r,me,g]);print(k,len(iv)//3,'ao',a.mean().round(2),flush=True)
        B=np.zeros(len(P),dtype=[('p','<u2',3),('m','u1'),('a','u1'),('n','<i2',2)]);B['p']=np.round((P-lo)/sc);B['m']=mi;B['a']=np.clip(a*255,0,255)
        s=np.abs(N).sum(1)[:,None]+1e-9;e=N/s;xy=e[:,:2].copy();h=e[:,2]<0;xy[h]=((1-np.abs(e[:,[1,0]]))*np.where(e[:,:2]>=0,1,-1))[h];B['n']=np.clip(np.round(xy*32767),-32767,32767);V.append(B);I.append(out+of);of+=len(P)
    R.append([n0,sum(map(len,I))-n0])
V=np.concatenate(V);I=np.concatenate(I).astype('<u4');raw=V.tobytes()+I.tobytes();H=json.dumps(dict(nv=len(V),ni=len(I),lo=[round(float(v),5) for v in lo],sc=sc,mt=[[round(float(x),4) for x in m] for m in MT],r=R),separators=(',',':')).encode();H+=b' '*(-(len(H)+4)%4)
z=zlib.compress(raw,9);open('/root/v/site/pk/auto.bin','wb').write(struct.pack('<I',len(H))+H+z);print(len(V),len(I)//3,R,len(z)//1024,'Ko')
