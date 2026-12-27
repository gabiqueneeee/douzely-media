# The Blender kit for reels: rounded toys, soft studio light, words on things, things that fall.
import bpy, math, sys, os, random
from mathutils import Vector, Euler
FPS = 30
def reset(bg=(.86,.93,.98), seed=4):
    random.seed(seed); bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.fps = FPS
    s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = 14; c.use_denoising = True; c.use_adaptive_sampling = True; c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 2; c.seed = 7; c.use_light_tree = False; c.caustics_reflective = c.caustics_refractive = False; c.adaptive_threshold = .06; c.denoising_quality = 'FAST'; c.denoising_prefilter = 'FAST'
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = 1080, 1920, 60
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.render.image_settings.file_format = 'JPEG'; s.render.image_settings.quality = 95; s.render.use_persistent_data = True
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (*bg, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .75; return s
def hexc(h): h = h.lstrip('#'); f = lambda v: v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4; return tuple(f(int(h[i:i+2], 16)/255) for i in (0, 2, 4))
_m = {}
def mat(h, rough=.42, metal=0, glow=0):
    k = (h, rough, metal, glow)
    try:
        if k in _m and _m[k].name: return _m[k]
    except ReferenceError: pass
    m = bpy.data.materials.new(h); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF'].inputs; b['Base Color'].default_value = (*hexc(h), 1); b['Roughness'].default_value = rough; b['Metallic'].default_value = metal
    if glow: b['Emission Color'].default_value = (*hexc(h), 1); b['Emission Strength'].default_value = glow
    _m[k] = m; return m
def _fin(o, m, smooth=True):
    if m: o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    return o
def box(size, at=(0,0,0), m=None, r=.06, rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at, rotation=rot); o = bpy.context.object; o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if r: b = o.modifiers.new('b', 'BEVEL'); b.width = min(r, min(size)*.45); b.segments = 5; bpy.ops.object.modifier_apply(modifier='b')
    return _fin(o, m)
_unit = []
def ball(r, at=(0,0,0), m=None):  # one sphere is built, all the others are copies of it
    try: me = _unit[0]; me.name
    except (IndexError, ReferenceError):
        import bmesh; b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=48, v_segments=24, radius=1); me = bpy.data.meshes.new('ball'); b.to_mesh(me); b.free(); me.use_fake_user = True; me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); _unit[:] = [me]
    import numpy as np; q = me.copy(); v = np.empty(len(q.vertices)*3, np.float32); q.vertices.foreach_get('co', v); q.vertices.foreach_set('co', v*r); q.update(); o = bpy.data.objects.new('ball', q); bpy.context.collection.objects.link(o); o.location = at; bpy.context.view_layer.objects.active = o
    if m: q.materials.append(m)
    return o
def tube(r, h, at=(0,0,0), m=None, rot=(0,0,0), bevel=.03):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=at, rotation=rot, vertices=64); o = bpy.context.object
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 4; b.limit_method = 'ANGLE'; bpy.ops.object.modifier_apply(modifier='b')
    return _fin(o, m)
def words(t, size, at, m, rot=(math.pi/2,0,0), parent=None, font=None, depth=.012):
    c = bpy.data.curves.new('t', 'FONT'); c.body = t; c.size = size; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = depth; c.materials.append(m); f = font or os.path.join(os.path.dirname(__file__), 'Inter.otf')
    if os.path.exists(f): c.font = bpy.data.fonts.load(f, check_existing=True)
    o = bpy.data.objects.new('t', c); bpy.context.collection.objects.link(o); o.location = at; o.rotation_euler = rot
    if parent: o.parent = parent
    return o
def floor(h='#dceef9', y=9, rough=.7): # a floor that bends up into a wall
    pts = [(-30,-30,0),(30,-30,0)]; v = []; n = 16
    for i in range(n+1): a = math.pi/2*i/n; v.append((y-4+4*math.sin(a), 4-4*math.cos(a)))
    prof = [(-30,0)]+v+[(y,40)]; me = bpy.data.meshes.new('f'); vs = [(x,p[0],p[1]) for p in prof for x in (-40,40)]; me.from_pydata(vs, [], [(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(prof)-1)]); o = bpy.data.objects.new('floor', me); bpy.context.collection.objects.link(o); return _fin(o, mat(h, rough))
def light(at, look=(0,0,1), power=900, size=4, h='#ffffff'):
    d = bpy.data.lights.new('l', 'AREA'); d.energy = power; d.size = size; d.color = hexc(h); o = bpy.data.objects.new('l', d); bpy.context.collection.objects.link(o); o.location = at; o.rotation_euler = (Vector(look)-Vector(at)).to_track_quat('-Z', 'Y').to_euler(); return o
def studio(): light((-5,-6,8), power=1300, size=5, h='#fff4e4'); light((6,-4,5), power=420, size=6, h='#dbe9ff'); light((0,6,7), (0,0,2), power=600, size=4)
def camera(at, look, lens=50, dof=None):
    c = bpy.data.cameras.new('c'); c.lens = lens; o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); e = bpy.data.objects.new('look', None); bpy.context.collection.objects.link(e); e.location = look; o.location = at; k = o.constraints.new('TRACK_TO'); k.target = e; k.track_axis = 'TRACK_NEGATIVE_Z'; k.up_axis = 'UP_Y'; bpy.context.scene.camera = o
    if dof: c.dof.use_dof = True; c.dof.focus_object = e; c.dof.aperture_fstop = dof
    return o, e
def key(o, what, frame, value, ease='BEZIER'):
    setattr(o, what, value); o.keyframe_insert(what, frame=frame)
def world_physics(frames, g=-9.8):
    s = bpy.context.scene; s.gravity = (0,0,g)
    if not s.rigidbody_world: bpy.ops.rigidbody.world_add()
    s.rigidbody_world.point_cache.frame_end = frames; s.rigidbody_world.substeps_per_frame = 20; s.rigidbody_world.solver_iterations = 30
def solid(o, kind='ACTIVE', mass=1, bounce=.12, friction=.8, shape='CONVEX_HULL', animated=False):
    bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.rigidbody.object_add(type=kind); b = o.rigid_body; b.mass = mass; b.restitution = bounce; b.friction = friction; b.collision_shape = shape; b.kinematic = animated; b.use_margin = True; b.collision_margin = .004; b.linear_damping = .06; b.angular_damping = .12; return o
def release(o, frame): # waits far away, then falls from where you put it, at this picture
    b = o.rigid_body; at = o.location.copy(); global _wait; _wait += 1; far = Vector((60+_wait*4, 60, 1))
    for f, l in ((0, far), (frame-2, far), (frame-1, at), (frame, at)): o.location = l; o.keyframe_insert('location', frame=f)
    b.kinematic = True; b.keyframe_insert('kinematic', frame=0); b.kinematic = True; b.keyframe_insert('kinematic', frame=frame-1); b.kinematic = False; b.keyframe_insert('kinematic', frame=frame+1)
    for c in curves(o): 
        for k in c.keyframe_points: k.interpolation = 'CONSTANT'
_wait = 0
def curves(o):
    a = o.animation_data.action
    try: return list(a.fcurves)
    except AttributeError: return [c for l in a.layers for st in l.strips for bag in st.channelbags for c in bag.fcurves]
