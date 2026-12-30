# objets.py : tout ce qu'on ajoute à l'appartement (fonctions ; repère : z vers le haut, face avant vers -y)
H_='/root/ph/hav/';K_='/root/kh/g/Models/'
def _imp(p,x,y,z,rot,s,keep=None,cen=True,name=None):
    b=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=p);n=[o for o in bpy.data.objects if o not in b];bpy.context.view_layer.update()
    if keep is not None:
        ms=sorted([o for o in n if o.type=='MESH'],key=lambda o:o.name);kp=[ms[i] for i in keep] if isinstance(keep,(list,tuple)) else [o for o in ms if keep in o.name];W_={o:o.matrix_world.copy() for o in kp}
        for o in n:
            if o not in kp:bpy.data.objects.remove(o,do_unlink=True)
        for o in kp:o.parent=None;o.matrix_world=W_[o]
        n=kp;bpy.context.view_layer.update()
    e=obj(name or os.path.basename(p).split('.')[0],None);P=[o.matrix_world@Vector(c) for o in n if o.type=='MESH' for c in o.bound_box];c=Vector(((min(p.x for p in P)+max(p.x for p in P))/2,(min(p.y for p in P)+max(p.y for p in P))/2,min(p.z for p in P))) if cen else Vector()
    for o in n:
        if o.parent is None:
            m=o.matrix_world.copy();o.parent=e;o.matrix_parent_inverse=Matrix();o.matrix_basis=Matrix.Translation(-c)@m
        if name:o.name=name
    e.location=(x,y,z);e.rotation_euler=(0,0,rot);e.scale=(s,)*3;return e
def hav(n,x,y,z=0,rot=0,s=1,keep=None,name=None):return _imp(H_+n+'/'+n+'.gltf',x,y,z,rot,s,keep,True,name)
def kh(n,x,y,z=0,rot=0,s=1,keep=None,name=None):return _imp(K_+n+'/glTF-Binary/'+n+'.glb',x,y,z,rot,s,keep,True,name)
def grp(n,x,y,z=0,rot=0,s=1):e=obj(n,None);e.location=(x,y,z);e.rotation_euler=(0,0,rot);e.scale=(s,)*3;return e
def par(e,*L):
    for o in L:o.parent=e
    return L[0] if len(L)==1 else L
def surf(n,F,nu,nv,m,cu=False,cv=False,sm=True):
    v=[F(i/nu,j/nv) for i in range(nu+(0 if cu else 1)) for j in range(nv+(0 if cv else 1))];A_,B_=nu+(0 if cu else 1),nv+(0 if cv else 1);f=[(i*B_+j,((i+1)%A_)*B_+j,((i+1)%A_)*B_+(j+1)%B_,i*B_+(j+1)%B_) for i in range(nu) for j in range(nv)];d=bpy.data.meshes.new(n);d.from_pydata(v,[],f);u_=d.uv_layers.new()
    for p in d.polygons:p.use_smooth=sm
    d.materials.append(m);return obj(n,d)
def tubep(n,P,r,m,seg=10):
    # tube le long d'une courbe
    c=bpy.data.curves.new(n,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=max(2,seg//4);c.resolution_u=6;s=c.splines.new('NURBS');s.points.add(len(P)-1);s.use_endpoint_u=True;s.order_u=min(4,len(P));c.use_fill_caps=True
    for q,p in zip(s.points,P):q.co=(*p,1)
    c.materials.append(m);return obj(n,c)
def image(n,arr):# PIL -> image Blender
    p='/tmp/tx_%s.png'%n;arr.save(p);im=bpy.data.images.load(p);im.pack();return im
def imat(n,im,r=.6,es=0,ext='EXTEND'):
    m=mat(n,(1,1,1),r);N=m.node_tree;P=N.nodes['Principled BSDF'];t=N.nodes.new('ShaderNodeTexImage');t.image=im;t.extension=ext;N.links.new(t.outputs[0],P.inputs['Base Color'])
    if es:N.links.new(t.outputs[0],P.inputs['Emission Color']);P.inputs['Emission Strength'].default_value=es
    return m
def quad(n,P,m):# P : bas gauche, bas droite, haut droite, haut gauche
    d=bpy.data.meshes.new(n);d.from_pydata(P,[],[(0,1,2,3)]);u=d.uv_layers.new()
    for l,c in zip(d.loops,((0,0),(1,0),(1,1),(0,1))):u.data[l.index].uv=c
    d.materials.append(m);return obj(n,d)
from PIL import Image as PI,ImageDraw as PD,ImageFont as PF
def fnt(s,b=1,serif=1):
    for p in(('/root/ph/fonts/DejaVuSerif%s.ttf' if serif else '/root/ph/fonts/DejaVuSans%s.ttf')%('-Bold' if b else ''),'/usr/share/fonts/truetype/liberation/Liberation%s-%s.ttf'%('Serif' if serif else 'Sans','Bold' if b else 'Regular')):
        if os.path.exists(p):return PF.truetype(p,s)
    return PF.load_default(s)
GOL=mat('or-poli',(.83,.56,.24),.14,1);NOI=mat('noir-mat',(.010,.010,.011),.55);VIN=mat('vinyle',(.006,.006,.007),.22,coat=.3);CHR=mat('chrome',(.75,.75,.77),.10,1);CUI=mat('cuir-noir',(.018,.016,.015),.42);BLC=mat('blanc-laque',(.78,.77,.74),.22,coat=.5)
CRI=bpy.data.materials.get('cristal') or mat('cristal',(.9,.9,.9),.03,trans=1)
def disque(e,x,y,z,r=.148,lab=(.42,.05,.03),n='disque'):
    par(e,lathe(n,[(0,.002),(.052,.002)]+[(.055+k*(r-.058)/18,.0020+(.0005 if k%2 else 0)) for k in range(19)]+[(r,.001),(r,0)],VIN,(x,y,z),64),lathe(n+'-l',[(0,.0032),(.050,.0032),(.050,.002)],mat('label',lab,.5),(x,y,z),48),lathe(n+'-a',[(0,.012),(.0035,.011),(.0035,.002)],CHR,(x,y,z),12))
def phono(x,y,z,rot):
    e=grp('phono',x,y,z,rot);w=.23
    par(e,box('ph-b',-w-.015,w+.015,-w-.015,w+.015,0,.03,WO,.008),box('ph-c',-w+.01,w-.01,-w+.01,w-.01,.03,.17,WO,.006),box('ph-h',-w-.005,w+.005,-w-.005,w+.005,.17,.20,WO,.008))
    for a in(-1,1):
        for b in(-1,1):par(e,lathe('ph-pied',[(0,0),(.022,0),(.026,.012),(.016,.03),(0,.03)],GOL,(a*w,b*w,-.028),20),box('ph-col',a*(w-.005)-.012,a*(w-.005)+.012,b*(w-.005)-.012,b*(w-.005)+.012,.03,.17,GOL,.004))
    for s_ in(-1,1):par(e,tubep('ph-orn',[(-.10*s_,-w+.004,.10),(-.07*s_,-w-.002,.13),(-.02*s_,-w-.002,.10),(-.05*s_,-w-.002,.075),(-.075*s_,-w-.002,.095)],.0035,GOL))
    par(e,lathe('ph-ros',[(0,.008),(.02,.006),(.024,0)],GOL,(0,-w+.008,.10),24)).rotation_euler=(pi/2,0,0)
    par(e,lathe('ph-plateau',[(0,.014),(.150,.014),(.154,.010),(.154,0)],GOL,(0,-.02,.202),72),lathe('ph-feutre',[(0,.0155),(.148,.0155)],mat('feutre-r',(.20,.02,.02),.95),(0,-.02,.202),48));disque(e,0,-.02,.2178,n='ph-disque')
    # manivelle
    par(e,tubep('ph-man',[(w-.01,.02,.11),(w+.05,.02,.11),(w+.055,.02,.11),(w+.055,.02,.03),(w+.055,.02,.02)],.0055,GOL),lathe('ph-manche',[(0,0),(.010,0),(.013,.03),(.009,.06),(0,.06)],WO,(w+.055,.02,.02),16)).__class__
    q=e.children[-1];q.rotation_euler=(0,pi/2,0)
    # bras et tête de lecture (posée sur le disque)
    par(e,lathe('ph-colonne',[(0,0),(.030,0),(.030,.012),(.017,.02),(.015,.10),(0,.10)],GOL,(.14,.19,.20),24),tubep('ph-bras',[(.14,.19,.29),(.14,.19,.32),(.13,.12,.315),(.10,.03,.29),(.082,-.045,.262)],.0095,GOL),lathe('ph-tete',[(0,-.012),(.030,-.012),(.033,0),(.030,.012),(0,.012)],GOL,(.080,-.055,.258),28),tubep('ph-aig',[(.080,-.055,.245),(.079,-.06,.2215)],.0016,CHR));e.children[-2].rotation_euler=(pi/2-.35,0,.3)
    # pavillon : col recourbé puis corolle à huit pétales
    COL_=[(.14,.19,.30),(.14,.235,.34),(.13,.28,.42),(.10,.29,.52),(.06,.25,.60)];par(e,tubep('ph-col2',COL_,.017,GOL,16))
    A0_=Vector((.06,.25,.60));ax=Vector((-.10,-.80,.56)).normalized();u=ax.orthogonal().normalized();v=ax.cross(u);R_=lambda t:.017+.018*t+.235*t**2.6
    def F(i,j):
        a=2*pi*i;r=R_(j)*(1+.085*j**3*abs(math.cos(4*a))**.7-.03*j**3);c=ax*(.52*j-.055*max(0,j-.82)/.18*(j**8));return tuple(A0_+c+u*(r*math.cos(a))+v*(r*math.sin(a)))
    p=par(e,surf('ph-pav',F,192,40,GOL,cu=True));so=p.modifiers.new('e','SOLIDIFY');so.thickness=.0022
    PT_=[F((i+.5)/8*1.0+1/16*0,1) for i in range(8)];par(e,tubep('ph-ourlet',[F(i/96,1) for i in range(97)],.0035,GOL,8))
    return e
def cone(e,x,z,r,c,y0):
    for o in(lathe('hp-c',[(r*1.16,.004),(r*1.10,.012),(r,.010),(r*.92,.012),(r*.86,-.002),(r*.30,-.040)],NOI,(x,y0,z),56),lathe('hp-d',[(r*.32,-.040),(r*.26,-.026),(r*.12,-.016),(0,-.013)],mat('hp',c,.28,.8),(x,y0,z),40),lathe('hp-a',[(r*1.17,0),(r*1.17,.008),(r*1.10,.012)],CHR,(x,y0,z),56)):o.parent=e;o.rotation_euler=(pi/2,0,0)
def enceinte(x,y,rot,h=1.22):
    e=grp('enceinte',x,y,0,rot);w,d=.17,.20;par(e,box('en-c',-w,w,-d,d,.05,h,LQ,.02),box('en-cote',-w-.012,-w+.002,-d+.02,d-.01,.06,h-.01,WO,.01),box('en-cote',w-.002,w+.012,-d+.02,d-.01,.06,h-.01,WO,.01),box('en-s',-w-.04,w+.04,-d-.03,d+.03,.015,.045,NOI,.006))
    for a in(-1,1):
        for b in(-1,1):par(e,lathe('en-p',[(0,0),(.004,0),(.016,.02),(0,.02)],CHR,(a*(w+.02),b*(d+.01),0),12))
    for z,r,c in((.30,.112,(.55,.30,.12)),(.60,.112,(.55,.30,.12)),(.87,.066,(.62,.36,.15)),(1.06,.026,(.80,.62,.30))):cone(e,0,z,r,c,-d-.001)
    return e
def journal(n,x,y,z,rot,titre,sous,photo,w=.30,h=.41,pli=0):
    W,H=900,1230;im=PI.new('RGB',(W,H),(226,218,200));q=PD.Draw(im);R_=random.Random(len(titre));q.text((W/2,58),'LE COURRIER DU SOIR',(20,18,16),fnt(62),anchor='mm');q.line((40,104,W-40,104),(20,18,16),3);q.text((46,112),'NEW YORK',(40,36,32),fnt(18,0));q.text((W/2,122),'ÉDITION SPÉCIALE',(110,20,14),fnt(20),anchor='mm');q.text((W-46,112),'2 $',(40,36,32),fnt(18,0),anchor='ra');q.line((40,142,W-40,142),(20,18,16),2)
    for i,l in enumerate(titre.split('|')):q.text((W/2,196+i*84),l,(14,12,11),fnt(82 if len(l)<15 else 66),anchor='mm')
    y0=196+84*len(titre.split('|'))-30;q.text((W/2,y0+10),sous,(50,44,40),fnt(27,0),anchor='mm');y0+=40
    ph=PI.open(photo).convert('L').resize((W-80,470)) if photo and os.path.exists(photo) else PI.new('L',(W-80,470),60);im.paste(PI.merge('RGB',[ph.point(lambda v,k=k:int(24+v*.78*k)) for k in(1,.97,.90)]),(40,y0));y1=y0+500
    for c in range(4):
        x0=40+c*208;yy=y1
        while yy<H-46:
            l=190 if R_.random()>.12 else R_.randint(60,150);q.line((x0,yy,x0+l,yy),(96,90,82),3);yy+=11 if R_.random()>.04 else 26
    m=imat('journal-'+n,image('j_'+n,im),.92);nx,ny=16,20;ph_=R_.random()*6
    F=lambda i,j:((i-.5)*w,(j-.5)*h,.0035+.0045*math.sin(i*4+ph_)*math.sin(j*3.3+ph_)+.012*max(0,abs(i-.5)-.40)*10*.25+pli*max(0,(j-.62))**2);v=[F(i/nx,j/ny) for i in range(nx+1) for j in range(ny+1)];f=[(i*(ny+1)+j,(i+1)*(ny+1)+j,(i+1)*(ny+1)+j+1,i*(ny+1)+j+1) for i in range(nx) for j in range(ny)];d=bpy.data.meshes.new('journal');d.from_pydata(v,[],f);u_=d.uv_layers.new()
    for l in d.loops:c=d.vertices[l.vertex_index].co;u_.data[l.index].uv=(c.x/w+.5,c.y/h+.5)
    for p in d.polygons:p.use_smooth=True
    d.materials.append(m);o=obj('journal',d);so=o.modifiers.new('e','SOLIDIFY');so.thickness=.004;so.offset=-1;o.location=(x,y,z);o.rotation_euler=(0,0,rot);return o
def baskets(x,y,z,rot,t=(1,1,1)):
    a=kh('MaterialsVariantsShoe',x,y,z,rot,.98,name='basket');b=kh('MaterialsVariantsShoe',x+.115*math.sin(-rot),y+.115*math.cos(rot),z,rot+.18,.98,name='basket')
    for e in(a,b):
        for o in e.children_recursive:
            if o.type=='MESH':
                for s_ in o.material_slots:
                    N=s_.material.node_tree;P=next(q for q in N.nodes if q.type=='BSDF_PRINCIPLED');i=P.inputs['Base Color']
                    if i.links and not s_.material.get('t'):
                        l=i.links[0].from_socket;h=N.nodes.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=0;h.inputs['Value'].default_value=1.6;N.links.new(l,h.inputs['Color']);N.links.new(h.outputs[0],i);s_.material['t']=1
def cadre_photo(x,y,z,rot):return hav('standing_picture_frame_01',x,y,z,rot)
def sdfmesh(n,f,b,res,m):
    from skimage.measure import marching_cubes as MC_
    X=[np.arange(b[i][0],b[i][1]+res,res) for i in range(3)];G_=np.stack(np.meshgrid(*X,indexing='ij'),-1).astype(np.float32);D_=f(G_);v,fa,_,_=MC_(D_,0,spacing=(res,)*3);v+=np.array([b[i][0] for i in range(3)]);d=bpy.data.meshes.new(n);d.from_pydata(v.tolist(),[],[tuple(int(k) for k in q[::-1]) for q in fa])
    for p in d.polygons:p.use_smooth=True
    d.materials.append(m);return obj(n,d)
import numpy as np
def manette(x,y,z,rot,c=(.72,.72,.70),rx=0):
    # manette au dessin original : corps arrondi, deux poignées, deux sticks, croix, quatre boutons
    sm=lambda a,b,k:(lambda h:b+(a-b)*h-k*h*(1-h))(np.clip(.5+.5*(b-a)/k,0,1))
    def cap(p,a,b,r0,r1):a,b=np.array(a),np.array(b);h=np.clip(((p-a)@(b-a))/((b-a)@(b-a)),0,1);return np.linalg.norm(p-a-h[...,None]*(b-a),axis=-1)-(r0+(r1-r0)*h)
    def f(p):
        q=p*np.array([1,1,1.25]);d=cap(q,(-.045,.012,.026),(.045,.012,.026),.026,.026)
        for s_ in(-1,1):d=sm(d,cap(q,(s_*.052,.006,.026),(s_*.068,-.062,.014),.024,.0165),.02)
        return d
    k=('m%.2f'%c[0]);e=grp('manette',x,y,z,rot);e.rotation_euler=(rx,0,rot);cm=mat('mnt',c,.42);par(e,sdfmesh('mn-c',f,((-.10,.10),(-.09,.05),(-.02,.06)),.0032,cm))
    for a,b in((-.026,-.010),(.026,-.010)):par(e,lathe('mn-s',[(0,.0),(.008,0),(.007,.008),(.0115,.010),(.0115,.0135),(.008,.0145),(0,.0125)],NOI,(a,b,.0385),24),lathe('mn-b',[(.0135,.001),(.0125,.0035),(.0105,.001)],NOI,(a,b,.0385),24))
    for a,b in((.010,0),(-.010,0),(0,.010),(0,-.010)):par(e,lathe('mn-t',[(0,.0035),(.0036,.003),(.0044,0)],NOI,(.056+a,.018+b,.0405),16));par(e,box('mn-x',-.056+a-.0042,-.056+a+.0042,.018+b-.0042,.018+b+.0042,.040,.0438,NOI,.001))
    par(e,box('mn-l',-.024,.024,.0215,.0235,.0415,.0425,mat('mnl',(0,0,0),1,emit=(1,.75,.4),es=6),.0004));return e
def montre(x,y,z,rot):
    e=grp('montre',x,y,z,rot);par(e,lathe('mo-b',[(0,0),(.020,0),(.0215,.003),(.0215,.008),(.019,.0105),(.0175,.0095)],GOL,(0,0,0),48),lathe('mo-c',[(0,.0092),(.0178,.0092)],mat('mo-cad',(.012,.03,.022),.3,coat=1),(0,0,0),40),box('mo-a',-.0006,.0006,0,.012,.0095,.0099,GOL),box('mo-a',0,.009,-.0006,.0006,.0095,.0099,GOL),lathe('mo-r',[(0,0),(.003,0),(.003,.005),(0,.005)],GOL,(.0215,0,.005),12))
    e.children[-1].rotation_euler=(0,pi/2,0)
    for s_ in(-1,1):par(e,surf('mo-br',lambda i,j,s_=s_:((j-.5)*.019*(1-.15*i),s_*(.019+.075*i),.0055-.004*i+.006*math.sin(i*3)*.3),14,6,CUI))
    return e
def etui(x,y,z,rot):
    # la boîte, fermée, sobre
    W,H=300,420;im=PI.new('RGB',(W,H),(14,14,16));q=PD.Draw(im);q.rectangle((14,14,W-15,H-15),outline=(188,146,84),width=3);q.text((W/2,150),'CLASSIC',(206,164,98),fnt(44),anchor='mm');q.text((W/2,212),'préservatifs',(206,190,160),fnt(27,0),anchor='mm');q.text((W/2,330),'12',(206,164,98),fnt(48),anchor='mm');e=grp('etui',x,y,z,rot)
    par(e,box('et-b',-.031,.031,-.044,.044,0,.020,NOI,.0012),quad('et-f',[(-.030,-.043,.0203),(.030,-.043,.0203),(.030,.043,.0203),(-.030,.043,.0203)],imat('etui',image('etui',im),.45)));return e
def coupe(x,y,z,vin=(.55,.36,.10),h=1):
    lathe('coupe',[(0,.001),(.030,0),(.004,.006),(.0035,.085),(.018,.115),(.026,.165),(.0225,.215),(.0217,.215),(.025,.165),(.0165,.118),(0,.104)],CRI,(x,y,z),28);lathe('coupe-v',[(0,.106),(.016,.1185),(.0243,.165),(0,.165)],mat('champ',vin,.02,trans=.85),(x,y,z),24)
def champagne(x,y,z,rot=0):
    lathe('seau',[(0,0),(.075,0),(.105,.20),(.112,.206),(.112,.214),(.100,.206),(.072,.012),(0,.012)],CHR,(x,y,z),48);e=grp('ch-b',x+.01,y,z+.05,rot);e.rotation_euler=(.30,.12,rot);par(e,lathe('ch-v',[(0,0),(.043,0),(.044,.02),(.044,.15),(.036,.19),(.016,.24),(.0145,.30),(0,.30)],mat('ch-vert',(.010,.028,.012),.06,coat=1),(0,0,0),32),lathe('ch-o',[(.0168,.235),(.0162,.302),(0,.306)],GOL,(0,0,0),24),lathe('ch-e',[(.0447,.06),(.0447,.13)],mat('ch-et',(.66,.56,.36),.6),(0,0,0),32))
    for i in range(24):a,r=random.uniform(0,6.28),random.uniform(0,.085);o=box('glace',-.012,.012,-.012,.012,-.012,.012,CRI,.003);o.location=(x+r*math.cos(a),y+r*math.sin(a),z+.19+random.uniform(-.01,.012));o.rotation_euler=(random.random()*3,random.random()*3,0)
def pot(x,y,h,r,m,z=0):lathe('pot',[(0,0),(r*.78,0),(r,h),(r*.93,h),(r*.90,h-.05),(0,h-.05)],m,(x,y,z),48);lathe('terreau',[(0,h-.045),(r*.9,h-.045)],mat('terreau',(.02,.014,.01),1),(x,y,z),24)
