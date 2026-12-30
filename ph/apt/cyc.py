# cyc.py : rendu panoramique, un calque par groupe de lumières, puis débruitage de chaque calque
import bpy,math,numpy as np,time,os
from mathutils import Vector
GR=('feu','ville','l1','l2','l3')
def groupe(regles):
    """regles : liste (préfixe d'objet, groupe). Tout ce qui émet doit appartenir à un groupe."""
    vl=bpy.context.view_layer;used=set()
    for g in GR:vl.lightgroups.add(name=g)
    for o in bpy.data.objects:
        if o.type not in('LIGHT','MESH'):continue
        em=o.type=='LIGHT' or any(m and m.use_nodes and any((n.type=='BSDF_PRINCIPLED' and (n.inputs['Emission Strength'].default_value>0 or n.inputs['Emission Strength'].links)) or n.type=='EMISSION' for n in m.node_tree.nodes) for m in o.data.materials)
        if not em:continue
        for p,g in regles:
            if o.name.startswith(p):o.lightgroup=g;used.add((p,g));break
        else:print('SANS GROUPE',o.name)
    return used
def rendre(out,loc,yaw,lon=(-100,100),lat=(-38,38),w=1024,spp=32,persp=None,near=.05,th=.02,parts=1,part=None):
    S=bpy.context.scene;c=bpy.data.cameras.new('pano');co=bpy.data.objects.new('pano',c);S.collection.objects.link(co);S.camera=co;co.location=loc;co.rotation_euler=(math.pi/2,0,math.radians(yaw));c.clip_start=near;c.clip_end=500
    if persp:c.type='PERSP';c.sensor_fit='HORIZONTAL';c.angle=math.radians(persp[0]);h=int(w*persp[1]);co.rotation_euler=(math.pi/2+math.radians(persp[2] if len(persp)>2 else 0),0,math.radians(yaw))
    else:
        c.type='PANO';c.panorama_type='EQUIRECTANGULAR';c.longitude_min=math.radians(lon[0]);c.longitude_max=math.radians(lon[1]);c.latitude_min=math.radians(lat[0]);c.latitude_max=math.radians(lat[1]);h=round(w*(lat[1]-lat[0])/(lon[1]-lon[0]))
    S.render.engine='CYCLES';Y=S.cycles;Y.samples=spp;Y.use_adaptive_sampling=True;Y.adaptive_threshold=th;Y.adaptive_min_samples=max(8,spp//3);Y.use_denoising=False;Y.max_bounces=6;Y.diffuse_bounces=3;Y.glossy_bounces=3;Y.transmission_bounces=4;Y.transparent_max_bounces=8;Y.caustics_reflective=False;Y.caustics_refractive=False;Y.sample_clamp_indirect=4;Y.sample_clamp_direct=0;Y.blur_glossy=.6;Y.use_light_tree=True;Y.pixel_filter_type='BLACKMAN_HARRIS';Y.filter_width=1.4
    vl=bpy.context.view_layer;vl.use_pass_z=True;vl.cycles.denoising_store_passes=True
    S.render.film_transparent=True;S.render.resolution_x=w;S.render.resolution_y=h;S.render.resolution_percentage=100;S.render.threads_mode='AUTO';S.render.use_persistent_data=False
    im=S.render.image_settings
    try:im.media_type='MULTI_LAYER_IMAGE'
    except Exception:pass
    im.file_format='OPEN_EXR_MULTILAYER';im.color_depth='16';im.exr_codec='ZIP';t=time.time()
    if persp or parts==1:S.render.filepath=out;bpy.ops.render.render(write_still=True);print('RENDU',out,w,h,'%.0fs'%(time.time()-t),flush=True);return
    # par tranches qui se recouvrent de 80 px, pour tenir en mémoire ; une tranche déjà faite est gardée
    px=(lon[1]-lon[0])/w
    for k in(range(parts) if part is None else [part]):
        a,b=w*k//parts,w*(k+1)//parts;A,B=a-80,b+80;f=out.replace('.exr',f'.{k}.exr')
        if os.path.exists(f):continue
        c.longitude_min=math.radians(lon[0]+A*px);c.longitude_max=math.radians(lon[0]+B*px);S.render.resolution_x=B-A;S.render.filepath=f+'.tmp.exr';u=time.time();bpy.ops.render.render(write_still=True);os.rename(f+'.tmp.exr',f);print('tranche',k,B-A,h,'%.0fs'%(time.time()-u),flush=True)
    print('RENDU',out,w,h,parts,'%.0fs'%(time.time()-t),flush=True)
