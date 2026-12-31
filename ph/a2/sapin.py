# sapin.py : le sapin de Noël du salon, huit vues ; les ampoules sont aussi données en 3D pour scintiller en direct
import sys,os,time,json
ARG=sys.argv[1:];sys.argv=['x','cam=l','pass=all'];D='/root/ph/a2/'
exec(open(D+'base.py').read());import numpy as np
from PIL import Image as PI,ImageDraw as PD,ImageFont as PF
from mathutils.bvhtree import BVHTree
exec(open(D+'objets.py').read());R1=random.Random(7)
b=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=H_+'fir_sapling_medium/fir_sapling_medium.gltf')
T=None
for o in [o for o in bpy.data.objects if o not in b]:
    if o.type=='MESH' and '_c_' in o.name:T=o
    elif o.type=='MESH':bpy.data.objects.remove(o,do_unlink=True)
bpy.context.view_layer.update();me=T.data;V=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',V);M=np.array(T.matrix_world);V=V.reshape(-1,3)@M[:3,:3].T+M[:3,3]
lo=V[V[:,2]<.5].mean(0);V-=[lo[0],lo[1],0];h_=V[:,2].max();tp=V[V[:,2]>h_-.12].mean(0);V[:,:2]-=np.clip(V[:,2:3]/h_,0,1)*tp[None,:2];V*=[.345,.345,.415];V[:,2]+=.10
T.parent=None;T.matrix_world=Matrix.Identity(4);me.vertices.foreach_set('co',V.astype(np.float32).ravel());me.update();print('haut',V[:,2].max(),'large',np.ptp(V[:,0]),np.ptp(V[:,1]))
for m in me.materials:
    P=next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if P and P.inputs['Base Color'].links:l=P.inputs['Base Color'].links[0].from_socket;h=m.node_tree.nodes.new('ShaderNodeHueSaturation');h.inputs['Hue'].default_value=.515;h.inputs['Saturation'].default_value=.95;h.inputs['Value'].default_value=1.25;m.node_tree.links.new(l,h.inputs['Color']);m.node_tree.links.new(h.outputs[0],P.inputs['Base Color'])
for o_a in(2.15,4.25):
    c_=T.copy();c_.data=me;COL.objects.link(c_);c_.matrix_world=Matrix.Rotation(o_a,4,'Z')@Matrix.Diagonal((.97 if o_a<3 else 1.02,)*2+((.975,) if o_a<3 else (.95,))+(1,))
me.calc_loop_triangles();tri=np.zeros(len(me.loop_triangles)*3,np.int32);me.loop_triangles.foreach_get('vertices',tri);VV=[V];TT=[tri.reshape(-1,3)]
for o_a,k_,z_ in((2.15,.97,.975),(4.25,1.02,.95)):c,s_=math.cos(o_a),math.sin(o_a);VV.append(np.stack([(V[:,0]*c-V[:,1]*s_)*k_,(V[:,0]*s_+V[:,1]*c)*k_,V[:,2]*z_],1));TT.append(tri.reshape(-1,3)+len(V)*len(TT))
V=np.concatenate(VV);BV=BVHTree.FromPolygons([tuple(v) for v in V.tolist()],[tuple(t) for t in np.concatenate(TT).tolist()])
top=float(V[:,2].max());bas=.42
def bord(a,z):# où le feuillage commence, en venant du dehors
    d=Vector((-math.cos(a),-math.sin(a),0));r=BV.ray_cast(Vector((math.cos(a)*1.6,math.sin(a)*1.6,z)),d,1.6);return r[0]
def profil(z):r=np.hypot(V[:,0],V[:,1])[abs(V[:,2]-z)<.06];return float(np.quantile(r,.93)) if len(r)>20 else .05
PR={round(z,2):profil(z) for z in np.arange(bas,top,.05)};rp=lambda z:PR[min(PR,key=lambda q:abs(q-z))]
C=[((.80,.55,.18),.14,1),((.42,.02,.025),.10,.0),((.70,.68,.64),.12,1),((.30,.012,.02),.35,.0),((.95,.72,.34),.30,1)];MB_=[mat('boule%d'%i,c,r,me_,coat=.9) for i,(c,r,me_) in enumerate(C)];VE=mat('verre-b',(1,.96,.90),.03,trans=.9);CAP=mat('cap',(.75,.55,.25),.25,1)
n=0;P0=[]
while n<96:
    z=bas+(top-.28-bas)*(1-math.sqrt(R1.random()));a=R1.uniform(0,2*pi);h=bord(a,z)
    if h is None or math.hypot(h.x,h.y)<rp(z)*.62:continue
    r=R1.uniform(.026,.042)*(1.12-.35*(z-bas)/(top-bas));q=Vector((h.x+math.cos(a)*.012,h.y+math.sin(a)*.012,z-r*.7))
    if any((q-p).length<.13 for p in P0):continue
    P0.append(q);n+=1;m=VE if n%9==0 else MB_[n%5];lathe('boule',[(r*math.sin(pi*i/22),-r*math.cos(pi*i/22)) for i in range(23)],m,q,32);lathe('capu',[(0,r+.008),(r*.22,r+.008),(r*.24,r*.94),(0,r*.94)],CAP,q,14)
AM=mat('ampoule',(0,0,0),1,emit=(1,.60,.24),es=26);BU=[];TO=9.;N_=420;fil=[]
for i in range(N_):
    k=i/N_;z=bas+.02+(top-.22-bas)*(1-(1-k)**1.0);z=bas+(top-.20-bas)*(1-math.sqrt(1-k));a=2*pi*TO*math.sqrt(k)*1.12+R1.uniform(-.05,.05);h=bord(a,z+R1.uniform(-.03,.03));rr=rp(z)
    if h is None or math.hypot(h.x,h.y)<rr*.5:continue
    p=(h.x+math.cos(a)*.010,h.y+math.sin(a)*.010,h.z);BU.append([round(q,3) for q in p]);lathe('amp',[(0,-.008),(.006,-.005),(.0075,0),(.005,.009),(0,.012)],AM,p,10)
# l'étoile
ST=mat('etoile',(.9,.62,.22),.2,1,emit=(1,.62,.22),es=.55);v=[];f=[]
for i in range(10):r=.125 if i%2==0 else .052;v.append((r*math.sin(pi*i/5),0,r*math.cos(pi*i/5)))
v+= [(0,-.034,0),(0,.034,0)];f=[(i,(i+1)%10,10) for i in range(10)]+[((i+1)%10,i,11) for i in range(10)]
for rz in(0,pi/2):d=bpy.data.meshes.new('et');d.from_pydata(v,[],f);d.materials.append(ST);o=obj('etoile',d);o.location=(0,0,top+.055);o.rotation_euler=(0,0,rz)
# pied : panier tressé et jupe de velours
lathe('pied',[(0,0),(.24,0),(.27,.30),(.25,.31),(.23,.05),(0,.05)],mat('osier',(.30,.17,.075),.7),(0,0,0),56);[lathe('jonc',[(.243+.0034*k,.012+k*.034),(.262+.0034*k,.022+k*.034),(.243+.0034*k,.034+k*.034)],mat('osier2',(.36,.21,.10),.6),(0,0,0),56) for k in range(8)]
surf('jupe',lambda i,j:((lambda a,r:(r*math.cos(a),r*math.sin(a),.012+.030*(1-j)+.010*math.sin(a*17)*j))(2*pi*i,.24+.42*j)),200,10,mat('jupe',(.16,.012,.016),1,sheen=1),cu=True)
# les cadeaux
PA=[((.035,.05,.10),(.75,.52,.22)),((.38,.02,.03),(.80,.74,.64)),((.70,.64,.54),(.35,.02,.03)),((.03,.09,.06),(.80,.58,.26)),((.62,.42,.18),(.06,.06,.08)),((.74,.72,.70),(.05,.09,.18))]
def cadeau(x,y,rz,w,d,h,i,z=0):
    e=grp('cadeau',x,y,z,rz);a,c=PA[i%6];M1=mat('pap%d'%i,a,.42,coat=.25);M2=mat('rub%d'%i,c,.32,.35,sheen=.4);L=[box('cd',-w/2,w/2,-d/2,d/2,0,h,M1,.004),box('ru',-.013,.013,-d/2-.002,d/2+.002,-.0,h+.002,M2),box('ru',-w/2-.002,w/2+.002,-.013,.013,0,h+.002,M2)]
    for s_ in(-1,1):
        o=surf('noeud',lambda i_,j,s_=s_:((lambda t:(s_*(.052*math.sin(pi*t)*1.1),(j-.5)*.026*(1-.5*abs(2*t-1)**2),h+.004+.030*math.sin(2*pi*t)*(1 if t<.5 else -.12)+.012*math.sin(pi*t)))(i_)),18,4,M2);L.append(o);s2=o.modifiers.new('s','SOLIDIFY');s2.thickness=.0014
    par(e,*L);return e
for a,r,w,d,h,i in((-1.75,.56,.34,.26,.20,0),(-1.05,.60,.24,.24,.24,1),(-2.55,.60,.30,.22,.12,2),(-.25,.62,.26,.34,.15,3),(.7,.58,.30,.24,.22,4),(1.6,.60,.36,.24,.14,5),(2.5,.58,.22,.22,.26,1),(3.15,.62,.28,.20,.16,0),(-1.45,.80,.17,.13,.09,4)):cadeau(r*math.cos(a),r*math.sin(a),a+R1.uniform(-.3,.3),w,d,h,i)
cadeau(.56*math.cos(-1.7),.56*math.sin(-1.7),.5,.16,.14,.10,5,.20);cadeau(.60*math.cos(1.62),.60*math.sin(1.62),.9,.18,.18,.10,3,.14)
S.render.engine='CYCLES';S.cycles.samples=int(os.environ.get('SPP','56'));S.cycles.use_denoising=True;S.render.film_transparent=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.45;S.cycles.max_bounces=6;S.cycles.transparent_max_bounces=24
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.42,.36,.34,1);w.node_tree.nodes['Background'].inputs[1].default_value=.22
lum=[]
for loc,rot,sx,e,c in(((-2.,-1.8,3.3),(.75,-.55,0),1.4,120,(1,.72,.45)),((2.2,-1.2,3.),(.5,.65,0),1.2,60,(1,.62,.34)),((0,2.6,2.6),(-.9,0,0),1.6,50,(.55,.68,1))):
    L=bpy.data.lights.new('l','AREA');L.size=sx;L.energy=e;L.color=c;o=obj('lum',L);o.location=loc;o.rotation_euler=rot;lum.append((o,Vector(loc),Euler(rot)))
cam=bpy.data.cameras.new('c');co=obj('cam',cam);S.camera=co;cam.lens_unit='FOV';cam.sensor_fit='VERTICAL';dist=4.2;HT=3.06;LG=2.10;cam.angle=2*math.atan(HT/2/dist);S.render.resolution_y=1000;S.render.resolution_x=int(1000*LG/HT);json.dump(dict(b=BU,top=top),open('/root/ph/sapin.json','w'))
for i in([int(q) for q in ARG] or range(8)):
    a=2*pi*i/8;t0=time.time();co.location=(math.sin(a)*-dist*0+dist*math.sin(a),-dist*math.cos(a),1.65);co.rotation_euler=(Vector((0,0,1.27))-co.location).to_track_quat('-Z','Y').to_euler()
    for o,l,r in lum:o.matrix_world=Matrix.Rotation(a,4,'Z')@(Matrix.Translation(l)@r.to_matrix().to_4x4())
    S.render.filepath='/root/ph/sap/%d.png'%i;bpy.ops.render.render(write_still=True);print('OK',i,'%.0fs'%(time.time()-t0),flush=True)
