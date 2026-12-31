import sys,pickle
SRC=open('/root/ph/a2/sapin.py').read();sys.argv=['x'];exec(SRC[:SRC.index("S.render.engine='CYCLES'")])
s=open('/root/ph/a2/gens3d.py').read();exec(s[s.index('import meshoptimizer'):s.index('gar={o.name')]);exec(s[s.index('def tex(m):'):s.index('for p in P3:')])
bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();G_={}
for o in bpy.data.objects:
    if o.type!='MESH':continue
    ev=o.evaluated_get(dg);m=ev.to_mesh();m.calc_loop_triangles();nl=len(m.loops);nt=len(m.loop_triangles)
    if not nt:continue
    P=np.zeros(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',P);LV=np.zeros(nl,np.int32);m.loops.foreach_get('vertex_index',LV);T=np.zeros(nt*3,np.int32);m.loop_triangles.foreach_get('loops',T);N=np.zeros(nl*3,np.float32);m.corner_normals.foreach_get('vector',N);K=np.zeros(nt,np.int32);m.loop_triangles.foreach_get('material_index',K);U=np.zeros((nl,2),np.float32)
    if len(m.uv_layers):q=np.zeros(nl*2,np.float32);m.uv_layers[0].uv.foreach_get('vector',q);U=q.reshape(-1,2)
    M=np.array(o.matrix_world);W=(P.reshape(-1,3)@M[:3,:3].T+M[:3,3])[LV];Nw=N.reshape(-1,3)@np.linalg.inv(M[:3,:3]);Nw/=np.linalg.norm(Nw,axis=1)[:,None]+1e-9;T=T.reshape(-1,3)
    for c in np.unique(K):
        ma=o.material_slots[c].material if len(o.material_slots) else None;G_.setdefault(ma.name if ma else '-',dict(m=tex(ma),L=[]))['L'].append((W,Nw,U,T[K==c]))
OUT={}
for n,g in G_.items():
    A=[];B=[];C=[];T=[];of=0
    for W,N,U,t in g['L']:u,iv=np.unique(t.reshape(-1),return_inverse=True);A.append(W[u]);B.append(N[u]);C.append(U[u]);T.append(iv.reshape(-1,3)+of);of+=len(u)
    A,B,C,T=map(np.concatenate,(A,B,C,T))
    if not g['m']['im']:C=C*0
    k=np.concatenate([np.round(A*20000),np.round(B*40),np.round(C*8000)],1).astype(np.int64);_,ix,iv=np.unique(k,axis=0,return_index=True,return_inverse=True);T=iv.reshape(-1)[T];A,B,C=A[ix],B[ix],C[ix]
    if not g['m']['a']:I=np.ascontiguousarray(T.reshape(-1).astype(np.uint32));out=np.zeros(len(I),np.uint32);z=MO.simplify_with_attributes(out,I,np.ascontiguousarray(A),np.ascontiguousarray(np.concatenate([B,C],1)),np.array([.01,.01,.01,.02,.02],np.float32),target_index_count=36,target_error=.0008,options=MO.SIMPLIFY_ERROR_ABSOLUTE);T=out[:z].reshape(-1,3)
    u,iv=np.unique(T.reshape(-1),return_inverse=True);OUT[n]=dict(P=A[u],N=B[u],U=C[u],T=iv.reshape(-1,3),m=g['m']);print(n,len(u),len(T),g['m']['im'],g['m']['a'],g['m']['c'],flush=True)
pickle.dump(OUT,open('/root/ph/g3/sapin.pkl','wb'))
