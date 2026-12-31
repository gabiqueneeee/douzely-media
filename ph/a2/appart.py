# appart.py : tout l'appartement d'un seul tenant. bloc=rez,haut,garage,toit ; node=… ou loc=… ; persp=angle,ratio,cap,site
import sys,os,time
A0=dict(a.split('=',1) for a in sys.argv[1:]);sys.argv=['x','cam=l','pass=all'];D='/root/ph/a2/';T0_=time.time()
exec(open(D+'base.py').read());import numpy as np
BLOCS=A0.get('bloc','rez').split(',');VITR=[];ZU=3.82;HX=3.6;AZ0=305.;AUBE='aube' in A0;NODE='S1';ANIM=[];ECR=[]
def tout():return set(bpy.data.objects)
if 'rez' in BLOCS:
    exec(open(D+'salon.py').read());exec(open(D+'ajout.py').read());lumieres_ajout();biblio(True);lumieres_biblio();exec(open(D+'objets.py').read());exec(open(D+'chat.py').read());exec(open(D+'rez.py').read());rez();cuisine()
    VITR+=[dict(o=(WL,YW,0),u=(XW-WL,0,0),v=(0,0,ZC)),dict(o=(-11.7,-5.35,0),u=(0,5.2,0),v=(0,0,ZC))]
ORZ=tout()
if 'haut' in BLOCS:exec(open(D+'haut.py').read())
if set(BLOCS)&{'garage','toit','club','hotel','hall','cabine'}:exec(open(D+'autres.py').read())
if set(BLOCS)&{'club','hotel','hall','cabine'}:exec(open(D+'sous.py').read())
O51=tout()
if set(BLOCS)&{'rez','haut','garage'}:exec(open(D+'chezmoi.py').read())
if 'hall' in BLOCS:
    if 'immat' not in globals():s_=open(D+'chezmoi.py').read();exec(s_[s_.index('def immat'):s_.index('def enveloppe')])
    immat(next(o for o in bpy.data.objects if o.type=='EMPTY' and o.name.startswith('voiture') and not o.parent))
def sup(f):
    for o in list(bpy.data.objects):
        if f(o):bpy.data.objects.remove(o,do_unlink=True)
# deux étages à la fois : on ne garde de l'autre que ce que la trémie laisse voir
if 'elague' in A0:
    bpy.context.view_layer.update();nb=len(bpy.data.objects)
    for o in list(bpy.data.objects):
        if o.type=='EMPTY':continue
        b=[o.matrix_world@Vector(c) for c in o.bound_box];cx0,cx1=min(p.x for p in b),max(p.x for p in b);cy0,cy1=min(p.y for p in b),max(p.y for p in b);cz0=min(p.z for p in b)
        if A0['elague']=='haut' and o not in ORZ and cz0>3.7 and (cx0>5.35 or cx1<1.55 or cy1<-7.4) or A0['elague']=='rez' and (o in ORZ or cz0<3.0) and (cx1<-5.0 or cy1<-7.25):bpy.data.objects.remove(o,do_unlink=True)
    bpy.ops.outliner.orphans_purge(do_local_ids=True,do_linked_ids=True,do_recursive=True);print('élagué',nb,len(bpy.data.objects))
# les vitres sont dessinées en direct ; la ville éclaire vraiment
sup(lambda o:o.name.startswith(('vitre','garde-v','ville','eau')) and o.type in('MESH','LIGHT') and not o.name.startswith('eau-'))
sup(lambda o:o.name=='garde' or o.name.startswith('garde.'))
w=bpy.data.worlds.new('w2');S.world=w;w.use_nodes=True;NW=w.node_tree.nodes;LW=w.node_tree.links;bg=NW['Background'];tcw=NW.new('ShaderNodeTexCoord');mpw=NW.new('ShaderNodeMapping');env=NW.new('ShaderNodeTexEnvironment');pe=D+('env-aube.exr' if AUBE else 'env-nuit2.exr');env.image=bpy.data.images.load(pe);LW.new(tcw.outputs['Generated'],mpw.inputs[0]);LW.new(mpw.outputs[0],env.inputs[0]);LW.new(env.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=1.
# le panorama a l'est au centre (+x) et tourne avec le cap ; ici +y regarde AZ0
mpw.inputs['Rotation'].default_value=(0,0,math.radians(-(170. if AUBE else 0.)));w.cycles.sampling_method='MANUAL';w.cycles.sample_map_resolution=1024
vl=bpy.context.view_layer
for g in('L','F','N'):vl.lightgroups.add(name=g)
w.lightgroup='N';FEU=('feu','fl','buche','foyer','bougie','cierge','braise','flamme')
def emet(o):return o.type=='LIGHT' or o.type=='MESH' and any(m and m.use_nodes and any((n.type=='BSDF_PRINCIPLED' and (n.inputs['Emission Strength'].default_value>0 or n.inputs['Emission Strength'].links)) or n.type=='EMISSION' for n in m.node_tree.nodes) for m in o.data.materials)
nl=0;TL=(1.,.735,.47);TF=(1.,.44,.135);mvu={}
FROID=('aqua','bassin','jac','neon','bleu','ecran','tv','moniteur','voiture','aq')# garde sa couleur
for o in list(bpy.data.objects):
    if o.type in('LIGHT','MESH') and emet(o):
        fe=o.name.startswith(FEU);o.lightgroup='F' if fe else 'L';nl+=1
        if o.name.startswith(FROID):continue
        t=TF if fe else TL
        if o.type=='LIGHT':o.data.color=tuple(o.data.color[i]*t[i] for i in range(3));continue
        for sl_ in o.material_slots:
            m=sl_.material
            if not m or not m.use_nodes or m.get('gardec'):continue
            k=(m.name,fe)
            if k not in mvu:
                if any(q[0]==m.name for q in mvu):m=m.copy()
                mvu[k]=m
                for n in m.node_tree.nodes:
                    if n.type=='BSDF_PRINCIPLED':
                        i=n.inputs['Emission Color']
                        if not i.links:i.default_value=(*(i.default_value[j]*t[j] for j in range(3)),1)
            sl_.material=mvu[k]
bpy.context.view_layer.update();print('scène',len(bpy.data.objects),'lampes',nl,'%.0fs'%(time.time()-T0_),flush=True)
if 'export' in A0:exec(open(D+'export.py').read());sys.exit()
if 'cuit' in A0:exec(open(D+'cuire.py').read());sys.exit()
def camera(loc,persp=None):
    c=bpy.data.cameras.new('pano');co=bpy.data.objects.new('pano',c);COL.objects.link(co);S.camera=co;co.location=loc;c.clip_start=.04;c.clip_end=400
    if persp:c.type='PERSP';c.sensor_fit='HORIZONTAL';c.angle=math.radians(persp[0]);co.rotation_euler=(pi/2+math.radians(persp[3]),0,-math.radians(persp[2]));return c,round(int(A0.get('w',800))*persp[1])
    a0,a1,b0,b1=-180,180,-78,66;c.type='PANO';c.panorama_type='EQUIRECTANGULAR';c.longitude_min,c.longitude_max,c.latitude_min,c.latitude_max=(math.radians(q) for q in(a0,a1,b0,b1));co.rotation_euler=(pi/2,0,0);return c,round(int(A0.get('w',800))*(b1-b0)/360)
def aube():
    # lampes éteintes, soleil bas au nord-ouest, ciel du matin
    for o in bpy.data.objects:
        if o.type=='LIGHT':o.hide_render=True
    for m in bpy.data.materials:
        if m.use_nodes:
            for n in m.node_tree.nodes:
                if n.type=='BSDF_PRINCIPLED':
                    q=n.inputs['Emission Strength']
                    for l in list(q.links):m.node_tree.links.remove(l)
                    q.default_value=0
    env.image=bpy.data.images.load(D+'env-aube.exr');mpw.inputs['Rotation'].default_value=(0,0,math.radians(-170.));sl=bpy.data.lights.new('soleil','SUN');sl.energy=9.;sl.angle=.012;sl.color=(1.,.60,.30);so=obj('soleil',sl);el,az=math.radians(9.),math.radians(-50.);so.rotation_euler=Vector((math.sin(az)*math.cos(el),math.cos(az)*math.cos(el),math.sin(el))).to_track_quat('Z','Y').to_euler();so.lightgroup='N'
NN={}
exec(open(D+'noeuds.py').read())
def regler(spp):
    S.render.engine='CYCLES';Y=S.cycles;Y.samples=spp;Y.use_adaptive_sampling=True;Y.adaptive_threshold=float(A0.get('th',.02));Y.adaptive_min_samples=max(8,spp//3);Y.use_denoising=False;Y.max_bounces=7;Y.diffuse_bounces=3;Y.glossy_bounces=4;Y.transmission_bounces=6;Y.transparent_max_bounces=8;Y.caustics_reflective=False;Y.caustics_refractive=False;Y.sample_clamp_indirect=4;Y.sample_clamp_direct=0;Y.blur_glossy=.5;Y.use_light_tree=True;Y.pixel_filter_type='BLACKMAN_HARRIS';Y.filter_width=1.3
    vl.cycles.denoising_store_passes=True;S.render.film_transparent=True;S.render.resolution_percentage=100;S.render.use_persistent_data=False;im=S.render.image_settings
    try:im.media_type='MULTI_LAYER_IMAGE'
    except Exception:pass
    im.file_format='OPEN_EXR_MULTILAYER';im.color_depth='16';im.exr_codec='ZIP'
regler(int(A0.get('spp',24)))
if 'aube' in A0:aube()
if 'vues' in A0:
    for v in A0['vues'].split(';'):
        n,l,p=v.split(':');c,Hp=camera(tuple(float(q) for q in l.split(',')),tuple(float(q) for q in p.split(',')));S.render.resolution_x=int(A0.get('w',800));S.render.resolution_y=Hp;S.render.filepath='/tmp/r_%s.exr'%n;t=time.time();bpy.ops.render.render(write_still=True);print('RENDU',n,'%.0fs'%(time.time()-t),flush=True)
    sys.exit()
if 'complet' in A0:
    n=A0['node'];loc=NN[n][:3];O_=A0['out'];W_=int(A0.get('w',6144));fem=[o for o in bpy.data.objects if o.get('femme')];c,Hp=camera(loc);S.render.resolution_x=W_;S.render.resolution_y=Hp;t=time.time()
    for o in fem:o.hide_render=True
    S.render.filepath=O_+'/%s.exr'%n;bpy.ops.render.render(write_still=True);print('RENDU',n,W_,Hp,'%.0fs'%(time.time()-t),flush=True)
    if fem and loc[0]>1.7 and loc[2]>3.9 and loc[2]<7 and 'noft' not in A0:
        for o in fem:o.hide_render=False
        P=[]
        for o in fem:
            if o.type in('MESH','CURVES'):
                for q in o.bound_box:P.append(o.matrix_world@Vector(q)-Vector(loc))
        L=[math.degrees(math.atan2(p.x,p.y)) for p in P];B=[math.degrees(math.atan2(p.z,math.hypot(p.x,p.y))) for p in P];m=sum(L)/len(L);L=[(q-L[0]+180)%360-180+L[0] for q in L];k=W_/360;x0,x1=math.floor(((min(L)-7+180)*k)/16)*16,math.ceil(((max(L)+7+180)*k)/16)*16;y0,y1=max(0,math.floor((66-max(B)-4)*k/16)*16),min(Hp,math.ceil((66-min(B)+9)*k/16)*16)
        c.longitude_min,c.longitude_max=math.radians(x0/k-180),math.radians(x1/k-180);c.latitude_max,c.latitude_min=math.radians(66-y0/k),math.radians(66-y1/k);S.render.resolution_x=x1-x0;S.render.resolution_y=y1-y0;S.render.filepath=O_+'/%s-e.exr'%n;t=time.time();bpy.ops.render.render(write_still=True);json.dump([x0,y0,x1-x0,y1-y0],open(O_+'/%s-e.json'%n,'w'));print('RENDU avec elle',x0,y0,x1-x0,y1-y0,'%.0fs'%(time.time()-t),flush=True)
        for o in fem:o.hide_render=True
    if n[0] in 'XY' or n in('Z6','Z7','ZB','ZA'):sys.exit()
    aube();c,Hp=camera(loc);S.render.resolution_x=W_*2//3;S.render.resolution_y=round(W_*2//3*144/360);S.cycles.samples=max(16,int(A0.get('spp',44))*3//4);S.render.filepath=O_+'/%s-j.exr'%n;t=time.time();bpy.ops.render.render(write_still=True);print('RENDU aube','%.0fs'%(time.time()-t),flush=True);sys.exit()
loc=tuple(float(q) for q in A0['loc'].split(',')) if 'loc' in A0 else NN[A0['node']][:3];P_=tuple(float(q) for q in A0['persp'].split(',')) if 'persp' in A0 else None;c,Hp=camera(loc,P_);Wp=int(A0.get('w',800));SPP=int(A0.get('spp',24))
S.render.resolution_y=Hp
if 'part' in A0:
    k,n=int(A0['part']),int(A0['parts']);px=2*pi/Wp;a,b=Wp*k//n-96,Wp*(k+1)//n+96;c.longitude_min,c.longitude_max=-pi+a*px,-pi+b*px;Wp=b-a
S.render.resolution_x=Wp
S.render.filepath=A0['out'];t=time.time();bpy.ops.render.render(write_still=True);print('RENDU',A0.get('node',''),Wp,Hp,'%.0fs'%(time.time()-t),'total %.0fs'%(time.time()-T0_),flush=True)
