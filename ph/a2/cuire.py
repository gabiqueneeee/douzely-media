# cuire.py : l'appartement en vraie 3D. Étape 1 : géométrie, dépliage (xatlas), objets regroupés par page ; étape 2 : cuisson
# appart.py bloc=rez cuit=/dossier [etape=geo|cuit] [passe=alb,nor,mat,emi,L,F,N,J] [pages=0,1] [k=echelle] [spp=…]
import meshoptimizer as MO,xatlas,pickle,ctypes
_L=MO.simplifier.lib if hasattr(MO.simplifier,'lib') else __import__('meshoptimizer._loader',fromlist=['lib']).lib;_v=ctypes.c_void_p;_z=ctypes.c_size_t;_L.meshopt_simplifyWithAttributes.argtypes=[_v,_v,_z,_v,_z,_z,_v,_z,_v,_z,_v,_z,ctypes.c_float,ctypes.c_uint,_v];_L.meshopt_simplifyWithAttributes.restype=_z
O_=A0['cuit'];os.makedirs(O_,exist_ok=True);ECH=float(A0.get('k',1));RES=int(A0.get('res',4096))
_x=open(D+'export.py').read();exec(_x[_x.index('TAG=dict'):_x.index('bpy.context.view_layer.update();FX_')])
HORS=('gens-','vitre','franges','poil','cheveux','aq-algues','eau-')
def princ(m):return next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None) if m and m.use_nodes else None
def verre(m):
    if not m or not m.use_nodes:return False
    p=princ(m)
    if p and (p.inputs['Transmission Weight'].default_value>.3 or (p.inputs['Alpha'].default_value<.98 and not p.inputs['Alpha'].links)):return True
    return any(n.type in('BSDF_GLASS','BSDF_TRANSPARENT','BSDF_REFRACTION') for n in m.node_tree.nodes)
def valeur(m):
    p=princ(m)
    if not p:return ((.8,)*3,.5,0.)
    return (tuple(p.inputs['Base Color'].default_value)[:3],p.inputs['Roughness'].default_value,p.inputs['Metallic'].default_value)
def pas(n,dim,aire):
    if 'plafond' in n or n.startswith(('tapis-fond','lame-m','b-dos','vin-fond','k-gaine')):return 6.
    if n.startswith(('dalle-t','t-fond','haie')):return 5.5
    if n.startswith(('plant','pachira','feuille')):return 2.2
    if n.startswith(('livres','vin-','rondin','bout','lame','vinyl','droite','marche','limon')):return 2. if n[:3]!='dro' else 4.
    if dim<.12:return .7
    if dim<.40:return .9
    if dim<1.0:return 1.3
    if dim<2.6:return 1.9
    return 3.
bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();t0=time.time();MATS=[];MI={};OB=[];VE=[];garde=[];brut=0
for o in list(bpy.data.objects):
    if o.type not in('MESH','CURVE') or o.hide_render:continue
    n=o.name.split('.')[0]
    if n.startswith(HORS) or o.get('femme') or (o.parent and o.parent.get('femme')) or not o.visible_camera:continue
    ev=o.evaluated_get(dg);m=ev.to_mesh()
    if m is None or not len(m.polygons):continue
    m.calc_loop_triangles();nt=len(m.loop_triangles);M=np.array(o.matrix_world)
    P=np.zeros(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',P);P=P.reshape(-1,3);T=np.zeros(nt*3,np.int32);m.loop_triangles.foreach_get('loops',T);LV=np.zeros(len(m.loops),np.int32);m.loops.foreach_get('vertex_index',LV)
    N=np.zeros(len(m.loops)*3,np.float32);m.corner_normals.foreach_get('vector',N);N=N.reshape(-1,3);U=np.zeros((len(m.loops),2),np.float32)
    uvl=next((u for u in m.uv_layers if u.active_render),None) or (m.uv_layers[0] if len(m.uv_layers) else None)
    if uvl:
        q=np.zeros(len(m.loops)*2,np.float32);uvl.data.foreach_get('uv',q) if hasattr(uvl,'data') else uvl.uv.foreach_get('vector',q);U=q.reshape(-1,2)
    def _uv(x):
        if not x or not x.use_nodes:return False
        for q in x.node_tree.nodes:
            if q.type in('TEX_IMAGE','UVMAP','NORMAL_MAP','TANGENT') or q.type=='TEX_COORD' and q.outputs['UV'].links:return True
        return False
    if not any(_uv(s_.material) for s_ in o.material_slots):U=U*0
    K_=np.zeros(nt,np.int32);m.loop_triangles.foreach_get('material_index',K_);lo=P.min(0);hi=P.max(0)
    LP=P[LV];G=(LP-lo)/np.maximum(hi-lo,1e-6);W=LP@M[:3,:3].T+M[:3,3];Mi=np.linalg.inv(M[:3,:3]).T;Nw=N@Mi.T;Nw/=np.linalg.norm(Nw,axis=1)[:,None]+1e-9
    T=T.reshape(-1,3)
    if np.linalg.det(M[:3,:3])<0:T=T[:,::-1]
    sl=[s.material for s in o.material_slots] or [None];mi=np.zeros(max(1,len(sl)),np.int32);vf=np.zeros(len(mi),bool)
    for i,x in enumerate(sl):
        vf[i]=verre(x)
        if x is None:x=mat('defaut',(.5,.5,.5)) if 'defaut' not in bpy.data.materials else bpy.data.materials['defaut']
        if x.name not in MI:MI[x.name]=len(MATS);MATS.append(x)
        mi[i]=MI[x.name]
    K_=np.minimum(K_,len(mi)-1);brut+=nt;gr=1 if o.lightgroup=='F' else 0;tg=tag(o)
    if tg==2:W=W+Nw*.0
    CO=np.ones((len(m.loops),3),np.float32);ca=m.attributes.get('c')
    if ca is not None and ca.data_type in('FLOAT_COLOR','BYTE_COLOR'):
        q=np.zeros(len(ca.data)*4,np.float32);ca.data.foreach_get('color',q);q=q.reshape(-1,4)[:,:3];CO=q if ca.domain=='CORNER' else q[LV]
    A=np.concatenate([W,Nw,U,LP,G,CO],1).astype(np.float32)# 17 colonnes
    for est,sel in((False,~vf[K_]),(True,vf[K_])):
        if not sel.any():continue
        t=T[sel];k=mi[K_[sel]];q=np.round(np.concatenate([A[:,:3]*2e4,A[:,3:6]*60,A[:,6:8]*4e4],1)).astype(np.int64);u=np.unique(t);_,i,inv=np.unique(q[u],axis=0,return_index=True,return_inverse=True);rm=np.zeros(len(A),np.int64);rm[u]=inv.reshape(-1);a=A[u[i]];t=rm[t];ok=(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2]);t=t[ok];k=k[ok]
        if not len(t):continue
        dim=float((a[:,:3].max(0)-a[:,:3].min(0)).max())
        if len(t)>60:
            tt=[];kk=[];e=min(.0012,max(.00012,dim*.0011))
            if n.startswith(('plant','pachira')):e=.0015
            if tg==5:e=.003
            for c in np.unique(k):
                I=np.ascontiguousarray(t[k==c].reshape(-1).astype(np.uint32));out=np.zeros(len(I),np.uint32);at=np.ascontiguousarray(np.concatenate([a[:,3:6],a[:,6:8]*.0],1).astype(np.float32));pp=np.ascontiguousarray(a[:,:3].astype(np.float32))
                z=MO.simplify_with_attributes(out,I,pp,at,np.array([.012,.012,.012,0,0],np.float32),target_index_count=36,target_error=e,options=MO.SIMPLIFY_ERROR_ABSOLUTE);tt.append(out[:z].reshape(-1,3).astype(np.int64));kk.append(np.full(z//3,c))
            t=np.concatenate(tt);k=np.concatenate(kk)
            if not len(t):continue
        u,inv=np.unique(t.reshape(-1),return_inverse=True);a=a[u];t=inv.reshape(-1,3)
        (VE if est else OB).append(dict(n=n,a=a,t=t,k=k,tg=tg,gr=gr,dim=dim,vis=(o.visible_diffuse,o.visible_glossy,o.visible_shadow)))
    if o.visible_diffuse:garde.append(o)
    ev.to_mesh_clear()
print('CUIRE',len(OB),'objets',len(VE),'verres, triangles',sum(len(x['t']) for x in OB),'avant',brut,'matières',len(MATS),'%.0fs'%(time.time()-t0),flush=True)
import collections
if A0.get('etape')!='cuit':exec(open(D+'cuire_vu.py').read())
# ---------- étape 2 : une seule maille par page, puis cuisson ----------
def relie_oco():
    vus=collections.Counter()
    for m in bpy.data.materials:
        if not m.use_nodes:continue
        N=m.node_tree
        for n in list(N.nodes):
            vus[n.type]+=1
            if n.type=='TEX_COORD':
                for k,at in(('Object','oco'),('Generated','gco')):
                    L=list(n.outputs[k].links)
                    if not L or (k=='Object' and n.object):continue
                    a=N.nodes.new('ShaderNodeAttribute');a.attribute_name=at
                    for l in L:N.links.new(a.outputs['Vector'],l.to_socket)
                L=list(n.outputs['UV'].links)
                if L:
                    a=N.nodes.new('ShaderNodeUVMap');a.uv_map='U0'
                    for l in L:N.links.new(a.outputs[0],l.to_socket)
            elif n.type in('UVMAP','NORMAL_MAP','TANGENT') and hasattr(n,'uv_map'):n.uv_map='U0'
            elif n.type=='TEX_IMAGE' and not n.inputs['Vector'].links:a=N.nodes.new('ShaderNodeUVMap');a.uv_map='U0';N.links.new(a.outputs[0],n.inputs['Vector'])
            elif n.type.startswith('TEX_') and n.type!='TEX_ENVIRONMENT' and 'Vector' in n.inputs and not n.inputs['Vector'].links:a=N.nodes.new('ShaderNodeAttribute');a.attribute_name='gco';N.links.new(a.outputs['Vector'],n.inputs['Vector'])
    print('noeuds',dict(vus))
def maille(nom,P,Nm,U,O,G,T,K,LM=None):
    d=bpy.data.meshes.new(nom);n=len(P);t=len(T);d.vertices.add(n);d.vertices.foreach_set('co',P.astype(np.float32).ravel());d.loops.add(t*3);d.loops.foreach_set('vertex_index',T.astype(np.int32).ravel());d.polygons.add(t);d.polygons.foreach_set('loop_start',np.arange(0,t*3,3,dtype=np.int32));fl=T.ravel()
    u=d.uv_layers.new(name='U0');u.uv.foreach_set('vector',U[fl].astype(np.float32).ravel());u.active_render=True
    if LM is not None:v=d.uv_layers.new(name='LM');v.uv.foreach_set('vector',LM[fl].astype(np.float32).ravel());d.uv_layers.active=v;d.uv_layers['U0'].active_render=True
    for q,A_ in(('oco',O),('gco',G)):a=d.attributes.new(q,'FLOAT_VECTOR','POINT');a.data.foreach_set('vector',A_.astype(np.float32).ravel())
    c=d.attributes.new('c','FLOAT_COLOR','POINT');c.data.foreach_set('color',np.concatenate([CO_,np.ones((n,1),np.float32)],1).astype(np.float32).ravel())
    for m in MATS:d.materials.append(m)
    d.polygons.foreach_set('material_index',K.astype(np.int32));d.update(calc_edges=True);d.polygons.foreach_set('use_smooth',np.ones(t,bool));d.normals_split_custom_set_from_vertices([tuple(v) for v in Nm.astype(float)]);return obj(nom,d)
G1=pickle.load(open(O_+'/geo1.pkl','rb'));OB=G1['OB'];PT=G1['PT'];assert [m.name for m in MATS]==G1['mats'],'matières différentes';PG={};SAL=A0.get('salles','S,L,K').split(',')
for o in garde:
    if o.name in bpy.data.objects:
        if any(verre(s.material) for s in o.material_slots) and all(verre(s.material) for s in o.material_slots):continue
        o.hide_render=True;o.hide_viewport=True
relie_oco();t2=time.time()
def assemble(L):
    # L : liste (a, tri, k, lm)
    of=0;A_=[];T_=[];K_=[];M_=[]
    for a,t,k,lm in L:A_.append(a);T_.append(t+of);K_.append(k);M_.append(lm);of+=len(a)
    a=np.concatenate(A_);global CO_;CO_=a[:,14:17];return a[:,:3],a[:,3:6],a[:,6:8],a[:,8:11],a[:,11:14],np.concatenate(T_),np.concatenate(K_),(np.concatenate(M_) if M_[0] is not None else None)
import glob
for sa in sorted(os.path.basename(f)[4:-4] for f in glob.glob(O_+'/atl-*.pkl')):
    n,R=pickle.load(open(O_+'/atl-%s.pkl'%sa,'rb'));bp=[[] for _ in range(n)]
    for j,vi,ind,uv,pg in R:
        p=PT[j];x=OB[p['o']];a=x['a'][vi].copy();a[:,3:6]*=-1 if p.get('fl') else 1;kt=x['k'][p['w']];tp=pg[ind[:,0]]
        for q in np.unique(tp):
            if q>=n:continue
            w=tp==q;t=ind[w];u,inv=np.unique(t.reshape(-1),return_inverse=True);bp[q].append((a[u],inv.reshape(-1,3),kt[w],uv[u]))
    for q in range(n):PG['%s%d'%(sa,q)]=maille('page-%s%d'%(sa,q),*assemble(bp[q]))
L=[]
for x in OB:
    if x['cache'].any() and x['vis'][0]:t=x['t'][x['cache']];u,inv=np.unique(t.reshape(-1),return_inverse=True);L.append((x['a'][u],inv.reshape(-1,3),x['k'][x['cache']],None))
maille('cachees',*assemble(L));print('pages',{k:len(o.data.polygons) for k,o in PG.items()},'%.0fs'%(time.time()-t2),flush=True)
GRM=collections.defaultdict(set)
for x in OB:
    for k in np.unique(x['k']):GRM[MATS[k].name].add('F' if x['gr'] else 'L')
def force(m):
    r=[]
    for n in m.node_tree.nodes:
        if n.type=='BSDF_PRINCIPLED':r.append(n.inputs['Emission Strength'])
        if n.type=='EMISSION':r.append(n.inputs['Strength'])
    return r
FO0=[(q,q.default_value,[l.from_socket for l in q.links],m) for m in bpy.data.materials if m.use_nodes for q in force(m)];LI0=[(o,o.hide_render) for o in bpy.data.objects if o.type=='LIGHT']
def groupe(g):
    for q,v,ls,m in FO0:
        for l in list(q.links):m.node_tree.links.remove(l)
        gm=GRM.get(m.name) or {'F' if any(o.lightgroup=='F' for o in bpy.data.objects if o.type=='MESH' and m.name in o.data.materials) else 'L'}
        if g in gm:
            q.default_value=v
            for l in ls:m.node_tree.links.new(l,q)
        else:q.default_value=0
    for o,h in LI0:o.hide_render=h or (o.lightgroup or 'L')!=g
    bg.inputs[1].default_value=1. if g in'NJ' else 0.
S.render.engine='CYCLES';Y=S.cycles;Y.use_denoising=False;Y.max_bounces=6;Y.diffuse_bounces=5;Y.glossy_bounces=2;Y.transmission_bounces=4;Y.transparent_max_bounces=8;Y.caustics_reflective=False;Y.caustics_refractive=False;Y.sample_clamp_indirect=3.;Y.use_light_tree=True;Y.use_adaptive_sampling=False;S.render.use_persistent_data=True
BK=S.render.bake;BK.margin=0;BK.use_clear=True;BK.target='IMAGE_TEXTURES'
def cible(im):
    for m in MATS:
        N=m.node_tree;n=N.nodes.get('cible') or N.nodes.new('ShaderNodeTexImage');n.name='cible';n.image=im;N.nodes.active=n
def cuis(pg,typ,res,spp,**kw):
    t=time.time();im=bpy.data.images.new('c',res,res,alpha=True,float_buffer=True);im.colorspace_settings.name='Non-Color';cible(im);o=PG[pg]
    for x in bpy.data.objects:x.select_set(False)
    o.select_set(True);bpy.context.view_layer.objects.active=o;Y.samples=spp;bpy.ops.object.bake(type=typ,use_clear=True,margin=0,**kw);a=np.zeros(res*res*4,np.float32);im.pixels.foreach_get(a);bpy.data.images.remove(im);a=a.reshape(res,res,4);print('CUIT',pg,typ,res,spp,'%.0fs'%(time.time()-t),'couvert %.2f'%(a[...,3]>0).mean(),'moy',a[...,:3][a[...,3]>0].mean(0).round(3) if (a[...,3]>0).any() else '',flush=True);return a.astype(np.float16)
PAS=A0.get('passe','L,F,N,emi,nor,alb,mat').split(',');PP=A0['pages'].split(',') if 'pages' in A0 else list(PG);sp=int(A0.get('spp',128));RL=int(A0.get('rl',1024))
if 'J' in PAS:
    _a=open(D+'appart.py').read();exec(_a[_a.index('def aube():'):_a.index('NN={}')]);aube()
for g in PAS:
    if g in('L','F','N','J'):
        if g!='J':groupe(g)
        for p in PP:np.savez_compressed(O_+'/%s-%s.npz'%(p,g),a=cuis(p,'DIFFUSE',RL,sp,pass_filter={'DIRECT','INDIRECT'}))
if set(PAS)&{'emi','nor','alb','mat'}:
    S.render.use_persistent_data=False
    for q,v,ls,m in FO0:
        q.default_value=v
        for l in ls:m.node_tree.links.new(l,q)
    RA=int(A0.get('ra',4096))
    if 'emi' in PAS:
        for p in PP:np.savez_compressed(O_+'/%s-emi.npz'%p,a=cuis(p,'EMIT',RL,4))
    if 'nor' in PAS:
        for p in PP:np.savez_compressed(O_+'/%s-nor.npz'%p,a=cuis(p,'NORMAL',RA//2,4,normal_space='OBJECT'))
    def montre(quoi):
        for m in MATS:
            N=m.node_tree;o_=next((n for n in N.nodes if n.type=='OUTPUT_MATERIAL' and n.is_active_output),None) or next(n for n in N.nodes if n.type=='OUTPUT_MATERIAL');e=N.nodes.get('montre') or N.nodes.new('ShaderNodeEmission');e.name='montre';e.inputs['Strength'].default_value=1;P=princ(m)
            for l in list(e.inputs[0].links):N.links.remove(l)
            if quoi=='alb':
                if P:
                    i=P.inputs['Base Color'];e.inputs[0].default_value=i.default_value
                    if i.links:N.links.new(i.links[0].from_socket,e.inputs[0])
                else:
                    b=next((n for n in N.nodes if n.type in('BSDF_DIFFUSE','BSDF_GLOSSY','EMISSION') and n.name!='montre'),None);e.inputs[0].default_value=b.inputs[0].default_value if b else (.5,.5,.5,1)
            else:
                c=N.nodes.get('rmc') or N.nodes.new('ShaderNodeCombineColor');c.name='rmc'
                for l in [l for i in c.inputs for l in i.links]:N.links.remove(l)
                for k,(s_,df) in enumerate((('Roughness',.6),('Metallic',0.),('Coat Weight',0.))):
                    if P:
                        c.inputs[k].default_value=P.inputs[s_].default_value
                        if P.inputs[s_].links:N.links.new(P.inputs[s_].links[0].from_socket,c.inputs[k])
                    else:c.inputs[k].default_value=df
                N.links.new(c.outputs[0],e.inputs[0])
            N.links.new(e.outputs[0],o_.inputs['Surface'])
    for quoi,rs in(('alb',RA),('mat',RA//2)):
        if quoi in PAS:
            montre(quoi)
            for p in PP:np.savez_compressed(O_+'/%s-%s.npz'%(p,quoi),a=cuis(p,'EMIT',rs,4 if quoi=='alb' else 2))
print('FINI %.0fs'%(time.time()-T0_))
