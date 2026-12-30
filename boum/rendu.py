# rendu.py dossier frames(ex 5,20,60|a:b:n) taille spp sortie
import bpy,sys,math,os,time
import json;V={'E':26,'p':2.2,'K':13,'A':6,'T0':1050,'T1':1500,'tp':.9,'alb':.30,'cx':0,'larg':2.2,'dom':(5.0,4.4,5.0),'cz':1.7,'monde':.05,'sol':60,'kk':0,'nk':1};V.update(json.loads(os.environ.get('V','{}')))
OUT,FR,SZ,SPP,DST=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5];os.makedirs(DST,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;import glob
# on lit les volumes simulés directement (fumée et flamme affinées, température de la grille de base)
def volu(f,n):
    v=bpy.data.volumes.new(n);v.filepath=f;o=bpy.data.objects.new(n,v);S.collection.objects.link(o);return o
m=bpy.data.materials.new('v');m.use_nodes=True;N=m.node_tree;N.nodes.clear();L=N.links;out=N.nodes.new('ShaderNodeOutputMaterial')
def at(n):a=N.nodes.new('ShaderNodeAttribute');a.attribute_name=n;return a
def ma(op,a,b=None,cl=False):
    x=N.nodes.new('ShaderNodeMath');x.operation=op;x.use_clamp=cl
    for i,v in enumerate((a,b)):
        if v is None:continue
        if isinstance(v,(int,float)):x.inputs[i].default_value=v
        else:L.new(v,x.inputs[i])
    return x.outputs[0]
de,fl,te=at('density_noise').outputs['Fac'],at('flame_noise').outputs['Fac'],None
sc=N.nodes.new('ShaderNodeVolumeScatter');sc.inputs['Color'].default_value=(V['alb'],V['alb']*.9,V['alb']*.83,1);sc.inputs['Anisotropy'].default_value=.25;L.new(ma('MULTIPLY',ma('POWER',ma('MAXIMUM',de,0.),1.15),V['K']),sc.inputs['Density'])
ab=N.nodes.new('ShaderNodeVolumeAbsorption');ab.inputs['Color'].default_value=(.20,.17,.15,1);L.new(ma('MULTIPLY',de,V['A']),ab.inputs['Density'])
# la flamme : du blanc au cœur au rouge sombre sur les bords
f=ma('MULTIPLY',fl,1.,True);T=ma('ADD',ma('MULTIPLY',ma('POWER',f,V['tp']),V['T1']),V['T0']);bb=N.nodes.new('ShaderNodeBlackbody');L.new(T,bb.inputs[0]);em=N.nodes.new('ShaderNodeEmission');L.new(bb.outputs[0],em.inputs['Color']);L.new(ma('MULTIPLY',ma('POWER',f,V['p']),V['E']),em.inputs['Strength'])
a1=N.nodes.new('ShaderNodeAddShader');a2=N.nodes.new('ShaderNodeAddShader');L.new(sc.outputs[0],a1.inputs[0]);L.new(ab.outputs[0],a1.inputs[1]);L.new(a1.outputs[0],a2.inputs[0]);L.new(em.outputs[0],a2.inputs[1]);L.new(a2.outputs[0],out.inputs['Volume'])
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);S.collection.objects.link(co);S.camera=co;co.location=(0,-26,V['larg']-.18);co.rotation_euler=(math.pi/2,0,0);c.sensor_fit='HORIZONTAL';c.angle=2*math.atan(V['larg']/26)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.20,.28,.48,1);w.node_tree.nodes['Background'].inputs[1].default_value=V['monde']
l=bpy.data.lights.new('sol','AREA');l.size=V.get('lt',5);l.energy=V['sol'];l.color=(1,.62,.32);o=bpy.data.objects.new('sol',l);S.collection.objects.link(o);o.location=(V.get('x0',0),0,-1.6);o.rotation_euler=(math.pi,0,0);o.visible_camera=False
CTR=(-V['dom'][0]/2,-V['dom'][1]/2,0)
S.render.engine='CYCLES';Y=S.cycles;Y.samples=SPP;Y.use_adaptive_sampling=False;Y.use_denoising=False;Y.volume_bounces=3;Y.max_bounces=4;Y.volume_step_rate=1.4;Y.volume_max_steps=256;S.render.film_transparent=True;S.render.resolution_x=SZ;S.render.resolution_y=SZ;S.render.resolution_percentage=100;S.view_settings.view_transform='Standard'
im=S.render.image_settings;im.file_format='OPEN_EXR';im.color_mode='RGBA';im.color_depth='16'
F=[round(int(FR.split(':')[0])*(int(FR.split(':')[1])/int(FR.split(':')[0]))**(i/(int(FR.split(':')[2])-1))) for i in range(int(FR.split(':')[2]))] if ':' in FR else [int(x) for x in FR.split(',')]
for i,fr in enumerate(F):
    if i%V['nk']!=V['kk']:continue
    p=f'{DST}/{i:03d}.exr'
    if os.path.exists(p):continue
    
    for o in[o for o in S.objects if o.name.startswith('vol')]:v=o.data;bpy.data.objects.remove(o,do_unlink=True);bpy.data.volumes.remove(v)
    D=volu(f'{OUT}/cache/noise/fluid_noise_{fr:04d}.vdb','vol');D.location=CTR;D.data.materials.append(m);S.render.filepath=p;t=time.time();bpy.ops.render.render(write_still=True);print('image',i,fr,'%.0fs'%(time.time()-t),flush=True)

if SZ>300:
    # débruitage de chaque image (couleur, puis transparence)
    import OpenEXR,pyoidn,numpy as np,glob
    for f in sorted(glob.glob(DST+'/*.exr')):
        c=OpenEXR.File(f,separate_channels=True).parts[0].channels;x=np.stack([np.asarray(c[k].pixels) for k in 'RGBA'],-1).astype(np.float32);rgb=np.maximum(pyoidn.denoise(np.ascontiguousarray(np.minimum(x[...,:3],40)),hdr=True,quality='high'),0);a=np.clip(pyoidn.denoise(np.ascontiguousarray(np.repeat(np.clip(x[...,3:],0,1),3,-1)),quality='high')[...,0],0,1);np.savez_compressed(f[:-4]+'.npz',x=np.concatenate([rgb,a[...,None]],-1).astype(np.float16));os.remove(f)
