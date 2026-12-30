import logging;logging.disable(logging.CRITICAL)
import bpy,math,random,sys,os,json
from mathutils import Vector,Matrix,Euler
A=dict(a.split('=') for a in sys.argv[1:]);CAM=A.get('cam','l');PASS=A.get('pass','all');RW=int(A.get('w',640));SPP=int(A.get('spp',48));OUT=A.get('out','/root/ph/prev.png')
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;random.seed(12);R='/root/ph/raw/';COL=S.collection
pi=math.pi
def obj(n,d):o=bpy.data.objects.new(n,d);COL.objects.link(o);return o
# ---------- matières ----------
MC={}
def fin(name,size=1.,rough=1.,tint=None,nor=1.,spec=None,rot=0,sat=1.,rmul=None):
    k=(name,size,rough,str(tint),nor,rot,sat,rmul)
    if k in MC:return MC[k]
    b=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=R+name+'.glb');n=[o for o in bpy.data.objects if o not in b];m=next(o for o in n if o.type=='MESH').data.materials[0].copy()
    for o in n:bpy.data.objects.remove(o,do_unlink=True)
    m.name=name+str(len(MC));N=m.node_tree;P=next(x for x in N.nodes if x.type=='BSDF_PRINCIPLED');tc=N.nodes.new('ShaderNodeUVMap');mp=N.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1/size,1/size,1);mp.inputs['Rotation'].default_value=(0,0,rot);N.links.new(tc.outputs[0],mp.inputs[0])
    for x in N.nodes:
        if x.type=='TEX_IMAGE':N.links.new(mp.outputs[0],x.inputs[0])
        if x.type=='NORMAL_MAP':x.inputs['Strength'].default_value=nor
    if tint or sat!=1:
        l=P.inputs['Base Color'].links[0].from_socket;h=N.nodes.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=sat;N.links.new(l,h.inputs['Color']);x=N.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;N.links.new(h.outputs[0],x.inputs[6]);x.inputs[7].default_value=(*(tint or (1,1,1)),1);N.links.new(x.outputs[2],P.inputs['Base Color'])
    if rmul is not None:
        q=P.inputs['Roughness']
        if q.links:l=q.links[0].from_socket;z=N.nodes.new('ShaderNodeMath');z.operation='MULTIPLY';z.inputs[1].default_value=rmul;N.links.new(l,z.inputs[0]);N.links.new(z.outputs[0],q)
        else:q.default_value=rmul
    MC[k]=m;return m
def mat(name,c,r=.5,metal=0,emit=None,es=0,coat=0,trans=0,sheen=0,alpha=1):
    m=bpy.data.materials.new(name);m.use_nodes=True;P=m.node_tree.nodes['Principled BSDF'];P.inputs['Base Color'].default_value=(*c,1);P.inputs['Roughness'].default_value=r;P.inputs['Metallic'].default_value=metal;P.inputs['Coat Weight'].default_value=coat;P.inputs['Transmission Weight'].default_value=trans;P.inputs['Sheen Weight'].default_value=sheen
    if emit:P.inputs['Emission Color'].default_value=(*emit,1);P.inputs['Emission Strength'].default_value=es
    return m
def marble():
    m=bpy.data.materials.new('marbre');m.use_nodes=True;N=m.node_tree;P=N.nodes['Principled BSDF'];tc=N.nodes.new('ShaderNodeTexCoord');mp=N.nodes.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(.3,.5,.4);N.links.new(tc.outputs['Object'],mp.inputs[0])
    def vein(sc,di,w,s):
        n=N.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=9;n.inputs['Roughness'].default_value=.58;n.inputs['Distortion'].default_value=di;N.links.new(mp.outputs[0],n.inputs['Vector']);a=N.nodes.new('ShaderNodeMath');a.operation='SUBTRACT';a.inputs[1].default_value=.5;N.links.new(n.outputs['Fac'],a.inputs[0]);b=N.nodes.new('ShaderNodeMath');b.operation='ABSOLUTE';N.links.new(a.outputs[0],b.inputs[0]);c=N.nodes.new('ShaderNodeMapRange');c.inputs['From Max'].default_value=w;c.inputs['To Min'].default_value=s;c.inputs['To Max'].default_value=0;N.links.new(b.outputs[0],c.inputs[0]);return c.outputs[0]
    v1=vein(.85,1.3,.012,.75);v2=vein(2.3,.8,.010,.28);v=N.nodes.new('ShaderNodeMath');v.operation='MAXIMUM';N.links.new(v1,v.inputs[0]);N.links.new(v2,v.inputs[1]);x=N.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=(.020,.021,.024,1);x.inputs[7].default_value=(.62,.58,.52,1);N.links.new(v.outputs[0],x.inputs[0]);N.links.new(x.outputs[2],P.inputs['Base Color']);P.inputs['Roughness'].default_value=.16;return m
BLK=mat('acier',(.012,.012,.014),.38,.9);BRS=mat('laiton',(.72,.47,.20),.24,1);PLA=fin('wall.plaster-white',2.6,tint=(.32,.30,.29),nor=.5);CEI=mat('plafond',(.16,.155,.15),.9);WAL=fin('wall.walnut',1.4,tint=(.40,.33,.29),rot=0,rmul=.8);FLO=fin('floor.oak-herringbone',2.3,tint=(.46,.37,.30),nor=.7,rmul=.55);MAR=marble()
# ---------- géométrie ----------
def box(n,x0,x1,y0,y1,z0,z1,m,bev=0,uv='auto'):
    v=[(x,y,z) for z in(z0,z1) for y in(y0,y1) for x in(x0,x1)];f=[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)];d=bpy.data.meshes.new(n);d.from_pydata(v,[],f);u=d.uv_layers.new()
    for p in d.polygons:
        a=[abs(c) for c in p.normal];k=a.index(max(a))
        for li in p.loop_indices:
            c=d.vertices[d.loops[li].vertex_index].co;u.data[li].uv=(c.y,c.z) if k==0 else (c.x,c.z) if k==1 else (c.x,c.y)
    d.materials.append(m);o=obj(n,d)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3;b.limit_method='ANGLE';w=o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def lathe(n,prof,m,loc,seg=48,sm=True):
    v=[];f=[];k=len(prof)
    for i in range(seg):
        a=2*pi*i/seg
        for r,z in prof:v.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(seg):
        for j in range(k-1):a=i*k+j;b=((i+1)%seg)*k+j;f.append((a,b,b+1,a+1))
    d=bpy.data.meshes.new(n);d.from_pydata(v,[],f);d.materials.append(m)
    for p in d.polygons:p.use_smooth=sm
    o=obj(n,d);o.location=loc;return o
def put(name,x,y,z=0,rot=0,s=1,only=None,tint=None,rmul=None,sat=None):
    b=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=R+name+'.glb');n=[o for o in bpy.data.objects if o not in b];e=obj(name,None)
    for o in n:
        if o.parent is None:o.parent=e
    if tint or rmul or sat is not None:
        for m in {m for o in n if o.type=='MESH' for m in o.data.materials}:
            N=m.node_tree;P=next(q for q in N.nodes if q.type=='BSDF_PRINCIPLED');i=P.inputs['Base Color']
            if i.links and (tint or sat is not None):
                l=i.links[0].from_socket;h=N.nodes.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=1 if sat is None else sat;N.links.new(l,h.inputs['Color']);q=N.nodes.new('ShaderNodeMix');q.data_type='RGBA';q.blend_type='MULTIPLY';q.inputs[0].default_value=1;N.links.new(h.outputs[0],q.inputs[6]);q.inputs[7].default_value=(*(tint or(1,1,1)),1);N.links.new(q.outputs[2],i)
            if rmul:
                i=P.inputs['Roughness']
                if i.links:l=i.links[0].from_socket;q=N.nodes.new('ShaderNodeMath');q.operation='MULTIPLY';q.inputs[1].default_value=rmul;N.links.new(l,q.inputs[0]);N.links.new(q.outputs[0],i)
    e.location=(x,y,z);e.rotation_euler=(0,0,rot);e.scale=(s,)*3;return e
