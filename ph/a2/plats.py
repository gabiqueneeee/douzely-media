# plats.py : ce que le chef prépare, vu de trois quarts ; et la voiture de profil pour la rue
import sys,os,time
sys.argv=['x','cam=l','pass=all'];D='/root/ph/a2/';exec(open(D+'base.py').read());import numpy as np
exec(open(D+'objets.py').read());R1=random.Random(3);PO=mat('porc',(.84,.83,.80),.12,coat=.9);INX=mat('inox',(.78,.78,.80),.18,1)
def assiette(r=.145,m=PO):lathe('as',[(0,.004),(r*.62,.004),(r*.72,.007),(r*.96,.020),(r,.021),(r*.98,.017),(r*.70,.001),(0,0)],m,(0,0,0),96)
def boule(x,y,z,r,m,s=(1,1,1),seg=20):o=lathe('b',[(r*math.sin(pi*i/14),-r*math.cos(pi*i/14)) for i in range(15)],m,(x,y,z),seg);o.scale=s;o.rotation_euler=(R1.uniform(-.3,.3),R1.uniform(-.3,.3),R1.uniform(0,6));return o
def herbe(n,rx,ry,z,c=(.05,.20,.03)):
    m=mat('h',c,.6)
    for _ in range(n):a,k=R1.uniform(0,6.28),math.sqrt(R1.random());o=box('h',-.0022,.0022,-.0012,.0012,0,.0010,m);o.location=(rx*k*math.cos(a),ry*k*math.sin(a),z+R1.uniform(0,.003));o.rotation_euler=(R1.uniform(-.5,.5),R1.uniform(-.5,.5),R1.uniform(0,3))
def plat(k):
    if k==0:
        assiette();OE=mat('oeuf',(.86,.56,.12),.42,coat=.25);OE.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value=.25
        surf('om',lambda i,j:((i*2-1)*.088,(.040*math.cos(pi*j)*math.sqrt(max(0,1-(i*2-1)**4)))+.006*math.sin(i*11),.008+.040*math.sin(pi*j)*math.sqrt(max(0,1-(i*2-1)**4))+.0025*math.sin(i*23+j*6)),70,24,OE);T=mat('truffe',(.035,.024,.018),.6)
        for i in range(9):o=lathe('t',[(0,0),(.0125,0),(.0125,.0012),(0,.0012)],T,(-.055+i*.0135,.004*math.sin(i*2),.049+.002*(i%2)),24);o.rotation_euler=(.25*math.sin(i),.3*math.cos(i*2),0)
        herbe(70,.12,.08,.008);[boule(.10+.006*i,.045+.008*(i%2),.012,.007,mat('tom',(.65,.05,.02),.2,coat=.6)) for i in range(3)]
    if k==1:
        assiette(.150);lathe('jus',[(0,.0072),(.066,.0070),(.072,.0045)],mat('jus',(.05,.010,.004),.08,coat=1),(0,0,0),64);BR=mat('boeuf',(.13,.045,.022),.5,coat=.35);lathe('bf',[(0,.008),(.036,.008),(.041,.014),(.042,.034),(.037,.041),(0,.042)],BR,(0,0,0),48);lathe('fg',[(0,.042),(.027,.042),(.031,.047),(.029,.054),(0,.056)],mat('foie',(.55,.33,.16),.35,coat=.5),(0,0,0),40);T=mat('truffe',(.03,.021,.016),.6)
        for i in range(3):o=lathe('t',[(0,0),(.015,0),(.015,.0014),(0,.0014)],T,(-.010+i*.011,.003*i,.057+.001*i),24);o.rotation_euler=(.1,.12,0)
        for i in range(7):a=2.2+i*.24;boule(.095*math.cos(a),.095*math.sin(a),.017,.012,mat('pdt',(.80,.55,.20),.4),(1,1,.8))
        for i in range(6):a=-.9+i*.13;o=box('asp',-.003,.003,-.034,.034,0,.006,mat('asp',(.09,.24,.05),.4),.002);o.location=(.088*math.cos(a),.088*math.sin(a),.010+.002*(i%2));o.rotation_euler=(0,0,a+1.3)
    if k==2:
        lathe('bol',[(0,.004),(.050,.004),(.088,.030),(.106,.070),(.110,.072),(.108,.066),(.092,.026),(.055,0),(0,0)],mat('bol',(.035,.05,.075),.2,coat=.9),(0,0,0),96);lathe('bou',[(0,.054),(.099,.054)],mat('bou',(.42,.17,.04),.06,coat=1),(0,0,0),64);NO_=mat('nou',(.82,.64,.32),.4,coat=.3)
        for i in range(46):
            a=R1.uniform(0,6.28);x,y=R1.gauss(-.02,.024),R1.gauss(-.012,.022);tubep('n',[(x+.045*math.cos(a+t*.9)*(1-.03*t),y+.030*math.sin(a+t*.9),.052+.006*math.sin(t*2+i)+.010*math.exp(-((x+.02)**2+y*y)*900)) for t in range(8)],.0017,NO_,6)
        for x,y in((.045,.030),(.052,-.012)):o=boule(x,y,.055,.020,mat('blanc',(.86,.82,.74),.35),(1.15,.9,.5));boule(x,y,.0625,.0095,mat('jaune',(.85,.36,.03),.25,coat=.6),(1,1,.4))
        for i in range(3):o=lathe('chs',[(0,0),(.022,0),(.022,.005),(0,.005)],mat('chs',(.48,.22,.13),.5,coat=.3),(-.050+i*.013,.047-.006*i,.058+.002*i),28);o.rotation_euler=(.3,.1,i)
        herbe(70,.05,.04,.064,(.12,.36,.06));o=box('nori',-.026,.026,-.0006,.0006,0,.050,mat('nori',(.010,.022,.012),.6));o.location=(-.035,.074,.050);o.rotation_euler=(-.25,0,.2);[boule(.0,-.056+.003*i,.060,.0055,mat('mais',(.88,.60,.08),.3)) for i in range(1)]
    if k==3:
        assiette();PA_=mat('pate',(.62,.36,.13),.7);lathe('tp',[(0,.006),(.062,.006),(.072,.034),(.068,.034),(.060,.012),(0,.012)],PA_,(0,0,0),72);lathe('cr',[(0,.030),(.068,.029)],mat('citron',(.90,.66,.06),.12,coat=.7),(0,0,0),48);ME=mat('mer',(.88,.82,.70),.6);MB_=mat('mer2',(.42,.20,.07),.6)
        for r,n in((.050,14),(.028,8),(0,1)):
            for i in range(n):a=2*pi*i/max(1,n);x,y=r*math.cos(a),r*math.sin(a);lathe('mg',[(.0125,0),(.0132,.006),(.0095,.015),(.004,.023),(0,.027)],ME,(x,y,.029+(.004 if r<.04 else 0)),18);lathe('mg2',[(.0052,.0205),(.004,.0233),(0,.0274)],MB_,(x,y,.0291+(.004 if r<.04 else 0)),14)
        for i in range(3):boule(.105,-.02+.018*i,.013,.007,mat('fr',(.55,.02,.05),.4))
    if k==4:
        assiette(.150);MY=mat('myr',(.035,.045,.13),.5);NX=mat('noix',(.36,.20,.09),.65);CH=mat('choc',(.040,.016,.008),.25,coat=.4)
        for _ in range(34):a,q=R1.uniform(0,6.28),.040*math.sqrt(R1.random());boule(-.060+q*math.cos(a),.034+q*math.sin(a),.014+R1.uniform(0,.014),.0074,MY)
        for _ in range(16):a,q=R1.uniform(0,6.28),.036*math.sqrt(R1.random());boule(.055+q*math.cos(a),.044+q*math.sin(a),.015+R1.uniform(0,.010),.012,NX,(1.1,.8,.7),9)
        for i in range(3):
            for j in range(2):o=box('ch',-.013,.013,-.010,.010,0,.007,CH,.0016);o.location=(-.02+i*.030+(.004*j),-.050+j*.020,.008+.007*(j if i==1 else 0));o.rotation_euler=(0,0,.10*i-.1)
        [boule(.012+.02*i,.075-.01*i,.013,.008,mat('fr',(.60,.03,.06),.4)) for i in range(2)]
    if k==5:
        lathe('gam',[(0,.004),(.070,.004),(.088,.046),(.096,.048),(.108,.002),(.100,0),(0,0)],INX,(0,0,0),96);PT=mat('pat',(.26,.12,.055),.45,coat=.45)
        for _ in range(60):a,q=R1.uniform(0,6.28),.062*math.sqrt(R1.random());o=box('p',-.010,.010,-.008,.008,-.006,.006,PT,.003);o.location=(q*math.cos(a),q*math.sin(a),.026+.022*(1-(q/.062)**2)*R1.random());o.rotation_euler=(R1.random()*3,R1.random()*3,R1.random()*3)
    if k==6:
        assiette();[boule(R1.gauss(0,.035),R1.gauss(0,.03),.0065,R1.uniform(.0012,.0028),mat('mi',(.45,.26,.10),.7)) for _ in range(26)];o=surf('trace',lambda i,j:(-.03+.075*i,.018*math.sin(i*3)+(j-.5)*.014*(1-i),.0052),24,4,mat('tr',(.24,.09,.03),.25,coat=.6))
    if k==7:lathe('bol',[(0,.004),(.050,.004),(.088,.030),(.106,.070),(.110,.072),(.108,.066),(.092,.026),(.055,0),(0,0)],mat('bol',(.035,.05,.075),.2,coat=.9),(0,0,0),96)
S.render.engine='CYCLES';S.cycles.samples=90;S.cycles.use_denoising=True;S.render.film_transparent=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.5
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.47,.40,1);w.node_tree.nodes['Background'].inputs[1].default_value=.35
for loc,e,sx,c in(((-.35,.35,.7),5.5,.35,(1,.84,.64)),((.5,-.1,.5),1.6,.25,(1,.74,.5))):L=bpy.data.lights.new('l','AREA');L.size=sx;L.energy=e;L.color=c;o=obj('l',L);o.location=loc;o.rotation_euler=(Vector((0,0,0))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=.34;co=obj('cam',cam);S.camera=co;t=math.radians(37);co.location=(0,-math.cos(t),math.sin(t)+.02);co.rotation_euler=(Vector((0,0,.02))-co.location).to_track_quat('-Z','Y').to_euler();S.render.resolution_x=512;S.render.resolution_y=512;gar={o.name for o in bpy.data.objects};os.makedirs('/root/ph/plats',exist_ok=True)
for k in range(8):
    plat(k);S.render.filepath='/root/ph/plats/%d.png'%k;bpy.ops.render.render(write_still=True);print('OK',k,flush=True)
    for o in list(bpy.data.objects):
        if o.name not in gar:bpy.data.objects.remove(o,do_unlink=True)
