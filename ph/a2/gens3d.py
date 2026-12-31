# gens3d.py qui:poses … : les personnages en vraie 3D, une forme par pose, mêmes points d'une pose à l'autre
import sys,os,pickle,time
QUI=sys.argv[1];P3=sys.argv[2].split(',');SRC=open('/root/ph/a2/%s'%('moi.py' if QUI=='moi' else 'perso.py')).read()
sys.argv=['x','%s:'%('dame' if QUI=='dame' else QUI)] if QUI!='moi' else ['x'];i=SRC.index("S.render.engine='CYCLES'");FIGE={};exec(SRC[:i])
import meshoptimizer as MO,ctypes
_L=__import__('meshoptimizer._loader',fromlist=['lib']).lib;_v=ctypes.c_void_p;_z=ctypes.c_size_t;_L.meshopt_simplifyWithAttributes.argtypes=[_v,_v,_z,_v,_z,_z,_v,_z,_v,_z,_v,_z,ctypes.c_float,ctypes.c_uint,_v];_L.meshopt_simplifyWithAttributes.restype=_z
gar={o.name for o in bpy.data.objects};OUT={};TX={}
def tex(m):
    P=next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None) if m and m.use_nodes else None
    if not P:return dict(im=None,c=(.5,.5,.5),r=.6,me=0,a=0)
    i=P.inputs['Base Color'];im=None;ti=(1,1,1);c=tuple(i.default_value)[:3];st=[i];vus=set()
    while st:
        s=st.pop()
        for l in s.links:
            n=l.from_node
            if n.name in vus:continue
            vus.add(n.name)
            if n.type=='TEX_IMAGE' and n.image and im is None:
                im=bpy.path.abspath(n.image.filepath) or n.image.name
                if not os.path.exists(im):os.makedirs('/tmp/imb',exist_ok=True);im='/tmp/imb/%s.png'%n.image.name.replace('/','_').replace('.','_');n.image.filepath_raw=im;n.image.file_format='PNG';n.image.save()
            if n.type=='MIX' and n.data_type=='RGBA':
                for k in(6,7):
                    if not n.inputs[k].links:ti=tuple(ti[j]*n.inputs[k].default_value[j] for j in range(3)) if n.blend_type=='MULTIPLY' else ti
            st+=[q for q in n.inputs]
    return dict(im=im,c=c,ti=ti,r=float(P.inputs['Roughness'].default_value),me=float(P.inputs['Metallic'].default_value),a=int(bool(P.inputs['Alpha'].links)),sh=float(P.inputs['Sheen Weight'].default_value),coat=float(P.inputs['Coat Weight'].default_value),tr=float(P.inputs['Transmission Weight'].default_value))
for p in P3:
    t0=time.time()
    if QUI=='moi':
        if p=='deb':moi(DEB,{'head':(1,0,3)})
        else:moi(*marche(int(p[1:])/8))
    else:G[QUI](p)
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();vu={}
    for o in list(bpy.data.objects):
        if o.name in gar or o.type not in('MESH','CURVE') or o.hide_render:continue
        n=o.name.split('.')[0];vu[n]=vu.get(n,-1)+1;n+='#%d'%vu[n];ev=o.evaluated_get(dg);m=ev.to_mesh()
        if not len(m.polygons):continue
        m.calc_loop_triangles();nl=len(m.loops);nt=len(m.loop_triangles);P=np.zeros(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',P);LV=np.zeros(nl,np.int32);m.loops.foreach_get('vertex_index',LV);T=np.zeros(nt*3,np.int32);m.loop_triangles.foreach_get('loops',T);N=np.zeros(nl*3,np.float32);m.corner_normals.foreach_get('vector',N);K=np.zeros(nt,np.int32);m.loop_triangles.foreach_get('material_index',K)
        U=np.zeros((nl,2),np.float32)
        if len(m.uv_layers):q=np.zeros(nl*2,np.float32);m.uv_layers[0].uv.foreach_get('vector',q);U=q.reshape(-1,2)
        M=np.array(o.matrix_world);W=P.reshape(-1,3)@M[:3,:3].T+M[:3,3];Nw=N.reshape(-1,3)@np.linalg.inv(M[:3,:3]);Nw/=np.linalg.norm(Nw,axis=1)[:,None]+1e-9;W=W[LV];key=(nl,nt)
        q=OUT.setdefault(n,{})
        if 'T' not in q:
            # un seul sommet par (point, uv) ; on simplifie sur cette pose
            mats=[tex(s.material) for s in o.material_slots] or [tex(None)]
            if not any(a['im'] for a in mats):U=U*0
            k=np.concatenate([LV[:,None],np.round(U*20000).astype(np.int64)],1);_,ix,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);inv=inv.reshape(-1);t=inv[T].reshape(-1,3);TT=[];KK=[]
            pp=np.ascontiguousarray(W[ix].astype(np.float32));at=np.ascontiguousarray(np.concatenate([Nw[ix],U[ix]],1).astype(np.float32));fin_='peau' in n or 'oeil' in n or 'yeux' in n
            for c in np.unique(K):
                I=np.ascontiguousarray(t[K==c].reshape(-1).astype(np.uint32));out=np.zeros(len(I),np.uint32);z=MO.simplify_with_attributes(out,I,pp,at,np.array([.01,.01,.01,.02,.02],np.float32),target_index_count=36,target_error=float(os.environ.get('EP','.0007')) if fin_ else .0011,options=MO.SIMPLIFY_ERROR_ABSOLUTE);TT.append(out[:z].reshape(-1,3));KK.append(np.full(z//3,c))
            t=np.concatenate(TT);u,iv=np.unique(t.reshape(-1),return_inverse=True);q.update(T=iv.reshape(-1,3),K=np.concatenate(KK),L=ix[u],U=U[ix[u]],mats=mats,key=key,F={});print('  ',n,'points',len(u),'tri',len(t),[ (a['im'] or '')[-24:] for a in mats],flush=True)
        if q['key']!=key:print('!! topologie',n,p,q['key'],key);continue
        # normale moyenne par sommet simplifié
        q['F'][p]=(W[q['L']].astype(np.float32),Nw[q['L']].astype(np.float32));ev.to_mesh_clear()
    print('POSE',QUI,p,len(vu),'%.0fs'%(time.time()-t0),flush=True)
    for o in list(bpy.data.objects):
        if o.name not in gar:bpy.data.objects.remove(o,do_unlink=True)
    for d in list(bpy.data.meshes):
        if not d.users:bpy.data.meshes.remove(d)
os.makedirs('/root/ph/g3',exist_ok=True);pickle.dump(OUT,open('/root/ph/g3/%s.pkl'%QUI,'wb'));print('FINI',QUI,sum(len(q['T']) for q in OUT.values()))
