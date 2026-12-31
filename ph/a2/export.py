# export.py : la géométrie allégée de l'appartement (pour marcher dedans), export=chemin.npz
import meshoptimizer as MO
SAUTE=('po-tas-x','pop','jeton','b-et','neon-et','lingot-x','bo-n','cb-bti','h2-moulure','vitre','franges','poil','cheveux','herbes','haie','vin-b','vin-c','aq-algues','led-','bi-point','bi-lit-','galet','touche','ligne','index','jac-mousse','mousse','glace','coupe-v','culot','filet','joint','r-cercle','r-h','lame-m','vinyl','abat-e','bi-trou','oeil','truffe','fond-e','case','cadre-e','terreau','v-parf','mo-','jac-latte','potted_plant_01_pebbles','potted_plant_02_dirt','bouchon')
GARDE=('haie-c','led-marche-x','filet-x')
TAG=dict(femme=1,chat=2,disque=3,bras=4,rideau=5,plante=6,bassin=7,jac=8,bain=9,miroir=10,porteg=11,ported=12,pale=13,clavier=14)
def tag(o):
    n=o.name.split('.')[0]
    if o.get('femme') or o.parent and o.parent.get('femme'):return 1
    if n=='chat':return 2
    if n in('ph-disque','ph-disque-l','ph-feutre'):return 3
    if n.startswith('rideau'):return 5
    if n=='bassin':return 7
    if n=='eau-jac':return 8
    if n=='eau-bain':return 9
    if n in('miroir-b','v-miroir'):return 10
    if n=='he-pale':return 13
    if n=='touches':return 14
    if n=='cab-portg':return 24
    if n=='cab-portd':return 25
    if n=='sac-frappe' or n=='sac-frappe-l':return 26
    if o.get('secret'):return 27
    if n=='l-aile':return 28
    return 0
bpy.context.view_layer.update();FX_=[]
for o in bpy.data.objects:
    k=o.name.split('.')[0]
    if o.type=='MESH' and k in('bougie','cierge'):b=[o.matrix_world@Vector(c) for c in o.bound_box];FX_.append([round(sum(p.x for p in b)/8,3),round(sum(p.y for p in b)/8,3),round(max(p.z for p in b),3)])
dg=bpy.context.evaluated_depsgraph_get();OV=[];OI=[];OC=[];nv=0;t0=time.time();brut=0
def ajoute(P,T,nom,tg,err=None,plein=False):
    global nv,brut
    if not len(T):return
    brut+=len(T);K=np.round(P/2e-4).astype(np.int64);_,i,inv=np.unique(K,axis=0,return_index=True,return_inverse=True);P=P[i].astype(np.float32);T=inv.reshape(-1)[T];T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]
    if not len(T):return
    dim=(P.max(0)-P.min(0));D_=float(dim.max())
    if D_<.022 and nom not in('fil','cable'):return
    if nom.startswith('gens-'):err=.0035
    if len(T)>12 and not plein:
        P=np.ascontiguousarray(P-P.min(0)*0);I=np.ascontiguousarray(T.reshape(-1).astype(np.uint32));out=np.zeros(len(I),np.uint32);e=err or min(.0045,max(.0014,D_*.0045));sc=1.;k=MO.simplify(out,I,P,target_index_count=12,target_error=e,options=MO.SIMPLIFY_ERROR_ABSOLUTE|MO.SIMPLIFY_PRUNE);T=out[:k].reshape(-1,3)
        if not len(T):return
        u,inv=np.unique(T.reshape(-1),return_inverse=True);P=P[u];T=inv.reshape(-1,3)
    OV.append(P);OI.append((T+nv).astype(np.uint32));OC.append((nom,int(sum(len(x) for x in OI[:-1])),len(T),tg));nv+=len(P)
for o in list(bpy.data.objects):
    if o.type not in('MESH','CURVE') or not o.visible_camera or o.hide_render:continue
    n=o.name
    if n.startswith(SAUTE) and not n.startswith(GARDE):continue
    m=o.evaluated_get(dg).to_mesh()
    if m is None or not len(m.polygons):continue
    m.calc_loop_triangles();P=np.zeros(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',P);P=P.reshape(-1,3);T=np.zeros(len(m.loop_triangles)*3,np.int32);m.loop_triangles.foreach_get('vertices',T);T=T.reshape(-1,3);tg=tag(o)
    if tg==2:N_=np.zeros(len(m.vertices)*3,np.float32);m.vertices.foreach_get('normal',N_);P=P+N_.reshape(-1,3)*.0055
    M=np.array(o.matrix_world);P=P@M[:3,:3].T+M[:3,3]
    if n.startswith('haie-c'):c=(P.max(0)+P.min(0))/2;h=(P.max(0)-P.min(0))/2+.075;P=c+np.sign(P-c)*h
    ajoute(P,T,n.split('.')[0],tg,.010 if n.startswith(('livres','plant','pachira','pot')) or tg==5 else None,plein=False);o.evaluated_get(dg).to_mesh_clear()
# chevelure : enveloppe des mèches
for o in bpy.data.objects:
    if o.type=='CURVES' and o.name.startswith('cheveux'):
        from skimage.measure import marching_cubes as MC_;from scipy.ndimage import gaussian_filter
        A=np.zeros(len(o.data.points)*3,np.float32);o.data.attributes['position'].data.foreach_get('vector',A);M=np.array(o.matrix_world);A=A.reshape(-1,3)@M[:3,:3].T+M[:3,3];r=.009;lo=A.min(0)-.04;sh_=np.ceil((A.max(0)+.04-lo)/r).astype(int);H_g=np.zeros(sh_,np.float32);np.add.at(H_g,tuple(((A-lo)/r).astype(int).T),1);H_g=gaussian_filter(H_g,1.1);v,f,_,_=MC_(H_g,.55);ajoute((v+.5)*r+lo,f.astype(np.int32),'cheveux',1,.004)
if 'rez' in BLOCS:
    wx=4.35;P=np.array([(wx-.33,-12,.10),(wx-.33,-9.1,.10),(wx-.33,-9.1,2.85),(wx-.33,-12,2.85)]);ajoute(P,np.array([(0,1,2),(0,2,3)]),'vin',0,plein=True)
for e in ECR:ajoute(np.array(e['P']),np.array([(0,1,2),(0,2,3)]),e['n'],20,plein=True)
V=np.concatenate(OV);I=np.concatenate(OI);print('GEO',len(V),'sommets',len(I),'triangles, avant',brut,'%.0fs'%(time.time()-t0))
np.savez_compressed(A0['export'],V=V,I=I,C=np.array(OC,dtype=object),vitres=np.array(json.dumps(VITR)),ecrans=np.array(json.dumps(ECR)),site=np.array(json.dumps(dict(globals().get('SITE',{}),aqu=globals().get('AQU'),feux=FX_,hx=HX,zu=ZU))))
import collections;k=collections.Counter()
for n,a,b,t in OC:k[n]+=b
print(k.most_common(24))
