# piano à queue, laqué noir, couvercle ouvert vers la pièce
G=obj('piano',None);G.location=(-3.10,.30,0);G.rotation_euler=(0,0,-.16);PL_,PW_=1.95,1.48
def gp(o):o.parent=G;return o
CT=[(0,0),(.6,0),(1.2,0),(1.66,.015),(1.87,.10),(1.95,.27),(1.90,.46),(1.74,.61),(1.52,.74),(1.32,.90),(1.16,1.10),(1.00,1.30),(.80,1.43),(.55,1.48),(.25,1.48),(0,1.48)]
def spl(P,n=8):
    o=[]
    for i in range(3,len(P)-3):
        a,b,c,d=(Vector((*P[k],0)) for k in(i-1,i,i+1,i+2))
        for j in range(n):t=j/n;q=.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3);o.append((q.x,q.y))
    return P[:3]+o+P[-3:]
OL=spl(CT);W3=lambda u,v,z:(u-PL_/2,PW_/2-v,z)# grave au fond, côté courbe vers la caméra
def prisme(n,L,z0,z1,m,f=None,sm=True):
    k=len(L);v=[W3(u,w,z0) for u,w in L]+[W3(u,w,z1) for u,w in L];F=[(i,(i+1)%k,k+(i+1)%k,k+i) for i in range(k)]+[tuple(range(k))[::-1],tuple(range(k,2*k))];d=bpy.data.meshes.new(n);d.from_pydata(v,[],F);d.materials.append(m)
    for p in d.polygons:p.use_smooth=sm and len(p.vertices)==4
    d.validate();o=obj(n,d);bpy.context.view_layer.objects.active=o;w=o.modifiers.new('e','EDGE_SPLIT');w.split_angle=.6;return gp(o)
def inset(L,e):
    cx_=sum(p[0] for p in L)/len(L);cy_=sum(p[1] for p in L)/len(L);o=[]
    for i in range(len(L)):
        a=Vector(L[i-1]);b=Vector(L[(i+1)%len(L)]);t=(b-a);n=Vector((-t.y,t.x));n.normalize();p=Vector(L[i])
        if n.dot(Vector((cx_,cy_))-p)<0:n=-n
        o.append(tuple(p+n*e))
    return o
def ceinture(z0,z1,e,m):
    I_=inset(OL,e);k=len(OL);v=[W3(*p,z0) for p in OL]+[W3(*p,z1) for p in OL]+[W3(*p,z1) for p in I_]+[W3(*p,z0) for p in I_];F=[]
    for i in range(k):j=(i+1)%k;F+=[(i,j,k+j,k+i),(k+i,k+j,2*k+j,2*k+i),(2*k+i,2*k+j,3*k+j,3*k+i)]
    d=bpy.data.meshes.new('ceinture');d.from_pydata(v,[],F);d.materials.append(m)
    for p in d.polygons:p.use_smooth=True
    o=obj('ceinture',d);w=o.modifiers.new('e','EDGE_SPLIT');w.split_angle=.6;return gp(o)
ceinture(.64,1.0,.04,LQ);prisme('dessous',inset(OL,.02),.64,.68,LQ)
OR_=mat('cadre-or',(.62,.40,.13),.34,1);prisme('table-harm',inset(OL,.045),.88,.89,fin('wall.oak',.8,tint=(.75,.5,.28)))
C_=[p for p in inset(OL,.075) if p[0]>.40];C_=[(.40,.08)]+[p for p in C_ if p[1]<.3 or p[0]>.41]+[(.40,1.40)];prisme('cadre-fonte',C_,.905,.918,OR_)
for i in range(44):
    w=.12+i*.0285;um=max((u for u,q in OL if abs(q-w)<.045 and u>.9),default=1.2)-.12;o=box('corde',.46-PL_/2,um-PL_/2,PW_/2-w-.0011,PW_/2-w+.0011,.930,.932,BRS if i<14 else mat('acier-c',(.6,.6,.62),.25,1) if i==14 else bpy.data.materials['acier-c']);gp(o)
gp(box('etouffoirs',.62-PL_/2,.68-PL_/2,PW_/2-1.36,PW_/2-.10,.935,.965,LQ,.004))
# couvercle : deux parties, la grande levée à 38 degrés
TH=math.radians(38);LD=[p for p in OL if p[0]>.44];LD=[(.44,-.01)]+[p for p in LD if p[1]<.5 or p[0]>.45]+[(.44,1.49)]
def lid(n,L,t0,t1,m):
    k=len(L);f=lambda u,v,t:(u-PL_/2,PW_/2-v*math.cos(TH)-t*math.sin(TH),1.004+v*math.sin(TH)+t*math.cos(TH)*1.);v=[f(u,w,t0) for u,w in L]+[f(u,w,t1) for u,w in L];F=[(i,(i+1)%k,k+(i+1)%k,k+i) for i in range(k)]+[tuple(range(k))[::-1],tuple(range(k,2*k))];d=bpy.data.meshes.new(n);d.from_pydata(v,[],F);d.materials.append(m);d.validate();o=obj(n,d);w=o.modifiers.new('b','BEVEL');w.width=.004;w.segments=2;w.limit_method='ANGLE';return gp(o)
lid('couvercle',LD,0,.022,LQ);lid('rabat',[(.45,.0),(.86,.0),(.86,1.46),(.45,1.46)],.024,.044,LQ)
a=Vector((1.02-PL_/2,PW_/2-1.20,.97));b=Vector((1.02-PL_/2,PW_/2-1.02*math.cos(TH),1.0+1.02*math.sin(TH)));dv_=b-a;o=lathe('bequille',[(.009,0),(.009,dv_.length)],LQ,a,12);o.rotation_mode='QUATERNION';o.rotation_quaternion=dv_.to_track_quat('Z','Y');gp(o)
# clavier
gp(box('sommier',-.02-PL_/2,.36-PL_/2,PW_/2-1.48,PW_/2,.62,.72,LQ,.006));gp(box('touches',.0-PL_/2,.155-PL_/2,PW_/2-1.36,PW_/2-.12,.72,.745,IVO,.002))
for i in range(52):
    if i%7 in(0,2,3,5,6):y_=PW_/2-.12-(i+1)*.02385;gp(box('dieze',.052-PL_/2,.155-PL_/2,y_-.005,y_+.005,.745,.757,LQ,.001))
gp(box('joue1',-.02-PL_/2,.20-PL_/2,PW_/2-.11,PW_/2,.72,.86,LQ,.01));gp(box('joue2',-.02-PL_/2,.20-PL_/2,PW_/2-1.48,PW_/2-1.37,.72,.86,LQ,.01));gp(box('cylindre',.155-PL_/2,.18-PL_/2,PW_/2-1.37,PW_/2-.11,.74,.92,LQ,.004))
q=box('pupitre',-.01,.01,-.42,.42,0,.26,LQ,.004);q.location=(.36-PL_/2,0,.985);q.rotation_euler=(0,.28,0);gp(q)
# pieds, roulettes, lyre
for u,v in((.22,.16),(.22,1.32),(1.62,.36)):
    x_,y_=u-PL_/2,PW_/2-v;gp(lathe('pied-p',[(.036,.08),(.040,.14),(.062,.50),(.066,.56),(.085,.60),(.085,.64)],LQ,(x_,y_,0),8,False));gp(lathe('roulette',[(0,0),(.028,.004),(.036,.030),(.028,.058),(.022,.082),(0,.082)],BRS,(x_,y_,0),24))
gp(box('lyre',.30-PL_/2,.35-PL_/2,-.10,-.07,.10,.64,LQ,.006));gp(box('lyre',.30-PL_/2,.35-PL_/2,.07,.10,.10,.64,LQ,.006));gp(box('lyre-b',.27-PL_/2,.38-PL_/2,-.14,.14,.08,.14,LQ,.008))
for y_ in(-.07,0,.07):gp(box('pedale',.12-PL_/2,.30-PL_/2,y_-.012,y_+.012,.085,.10,BRS,.004))

