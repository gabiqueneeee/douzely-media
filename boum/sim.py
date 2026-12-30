# sim.py graine résolution : une vraie explosion en volume (feu + fumée), simulée puis rendue image par image
import bpy,sys,math,random,os,time;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import manfix;manfix.go()
SD=int(sys.argv[1]);RES=int(sys.argv[2]);OUT=sys.argv[3];MODE=sys.argv[4] if len(sys.argv)>4 else 'sim';random.seed(SD);import json;V={'beta':2.6,'alpha':-.2,'burn':.42,'vel':1.6,'vor':.42,'fuel':1.7,'ts':1.1,'dis':150,'fv':.9,'fs':1.0,'nf':150,'f1':6,'temp':2.2,'dom':(5.0,4.4,5.0)};V.update(json.loads(os.environ.get('V','{}')));NF=int(V['nf'])
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.frame_start=1;S.frame_end=NF;S.render.fps=30
def ob(n,m):o=bpy.data.objects.new(n,m);S.collection.objects.link(o);return o
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,V['dom'][2]/2-.05));D=bpy.context.object;D.scale=V['dom'];bpy.ops.object.transform_apply(location=False,scale=True)
m=D.modifiers.new('f','FLUID');m.fluid_type='DOMAIN';d=m.domain_settings;d.domain_type='GAS';d.resolution_max=RES;d.use_adaptive_domain=True;d.adapt_margin=6;d.use_noise=True;d.noise_scale=2;d.noise_strength=1.6;d.noise_pos_scale=1.8;d.vorticity=V['vor'];d.alpha=V['alpha'];d.beta=V['beta'];d.use_dissolve_smoke=True;d.dissolve_speed=int(V['dis']);d.use_dissolve_smoke_log=False;d.burning_rate=V['burn'];d.flame_smoke=V['fs'];d.flame_vorticity=V['fv'];d.flame_max_temp=3.4;d.flame_ignition=1.5;d.flame_smoke_color=(.05,.045,.04);d.cfl_condition=3;d.time_scale=V['ts']
d.use_collision_border_bottom=True
for k in('front','back','left','right','top'):setattr(d,f'use_collision_border_{k}',False)
d.cache_type='ALL';d.cache_directory=os.path.join(OUT,'cache');d.cache_frame_start=1;d.cache_frame_end=NF;d.cache_data_format='OPENVDB';d.cache_noise_format='OPENVDB' if hasattr(d,'cache_noise_format') else None
# la charge : une boule centrale et des jets, allumés pendant une fraction de seconde
def src(loc,r,v,f0,f1,fuel):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=r,location=loc);o=bpy.context.object;q=o.modifiers.new('f','FLUID');q.fluid_type='FLOW';w=q.flow_settings;w.flow_type='BOTH';w.flow_behavior='INFLOW';w.fuel_amount=fuel*V['fuel']/1.7;w.density=1.2;w.temperature=V['temp'];w.smoke_color=(.05,.045,.04);w.use_initial_velocity=True;w.velocity_coord=[x*V['vel'] for x in v];w.velocity_normal=2.4*V['vel'];w.subframes=2;w.surface_distance=1.2;w.volume_density=1
    for f,x in((f0-1,False),(f0,True),(f1,True),(f1+1,False)):w.use_inflow=x;w.keyframe_insert('use_inflow',frame=max(0,f))
    for fc in(o.animation_data.action.fcurves if hasattr(o.animation_data.action,'fcurves') else []):
        for k in fc.keyframe_points:k.interpolation='CONSTANT'
    o.hide_render=True;return o
if V.get('mode')=='feu':
    # un quartier qui brûle : plusieurs foyers continus, qui respirent, et du vent
    for i in range(int(V.get('nb',6))):
        x,y=V['x0']+random.uniform(-1,1)*V.get('ex',.5),random.uniform(-.4,.4);r=random.uniform(.13,.27);o=src((x,y,.12+r*.4),r,(0,0,random.uniform(.7,1.5)),1,NF-1,random.uniform(.8,1.5));w=o.modifiers['f'].flow_settings
        for f in range(1,NF,14):w.fuel_amount=max(.25,random.uniform(.5,1.7))*V['fuel']/1.7;w.keyframe_insert('fuel_amount',frame=f)
    bpy.ops.object.effector_add(type='WIND',location=(-6,0,4),rotation=(0,math.pi/2,0));wf=bpy.context.object.field;wf.strength=V.get('vent',1.);wf.flow=.4;wf.noise=.6;bpy.ops.object.effector_add(type='TURBULENCE',location=(0,0,4));tf=bpy.context.object.field;tf.strength=V.get('turb',1.);tf.size=1.4;tf.flow=0
else:
    F1=int(V['f1'])
    src((0,0,.30),.34,(0,0,4.2),2,F1,1.8)
    for i in range(9):a=i*.698+random.uniform(-.3,.3);r_=random.uniform(.16,.42);src((math.cos(a)*r_,math.sin(a)*r_,random.uniform(.14,.30)),random.uniform(.09,.19),(math.cos(a)*random.uniform(1.6,4.4),math.sin(a)*random.uniform(1.6,4.4),random.uniform(1.2,5.4)),2+i%3,F1-1+random.randint(0,3),1.7)
    for i in range(4):a=random.uniform(0,6.28);r_=random.uniform(.3,.7);src((math.cos(a)*r_,math.sin(a)*r_,.2),random.uniform(.10,.16),(math.cos(a)*1.2,math.sin(a)*1.0,random.uniform(2.,3.6)),F1+3+i*4,F1+7+i*4,1.5)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT,'s.blend'))
if MODE=='sim':
    t=time.time();bpy.context.view_layer.objects.active=D;D.select_set(True)
    with bpy.context.temp_override(object=D,active_object=D,scene=S):print('bake',bpy.ops.fluid.bake_all())
    print('sim %.0fs'%(time.time()-t),flush=True);bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT,'s.blend'))
