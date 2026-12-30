# ponts.py : pont de Brooklyn, pont de Manhattan, Williamsburg, statue, quais
def mat1(n,c,r=.8,me=0.,em=None,es=0.,smp='AUTO'):
    g=G(n);sh=g.bs(c,r,.4,me)
    if em:sh=g.add(sh,g.em(em,es))
    return g.fin(sh,smp)
PIER=mat1('granit',(.23,.19,.155),.9);BLEU=mat1('acier-bleu',(.10,.15,.22),.55,.3);CAB=mat1('cable',(.16,.17,.18),.5,.4);PERLE=mat1('perles',(0,0,0),1,0,(.86,.94,1.),55.,'NONE');PERLB=mat1('perles-b',(0,0,0),1,0,(.62,.80,1.),50.,'NONE');ROU=mat1('feu-r',(0,0,0),1,0,(1,.05,.03),160.,'NONE');CHA=mat1('feu-c',(0,0,0),1,0,(1,.72,.40),60.,'NONE')
def ob2(n,v,f,m,sm=False):
    d=bpy.data.meshes.new(n);d.from_pydata(v,[],f);d.materials.append(m)
    if sm:
        for p in d.polygons:p.use_smooth=True
    o=bpy.data.objects.new(n,d);COL.objects.link(o);return o
def boite(Vv,Ff,c,ax,L,W,z0,z1):
    # boîte orientée : centre au sol c, axe ax (unitaire), longueur L selon l'axe, largeur W
    nx,ny=-ax[1],ax[0];k=len(Vv)
    for z in(z0,z1):
        for a,b in((-1,-1),(1,-1),(1,1),(-1,1)):Vv.append((c[0]+ax[0]*a*L/2+nx*b*W/2,c[1]+ax[1]*a*L/2+ny*b*W/2,z))
    Ff+= [(k,k+3,k+2,k+1),(k+4,k+5,k+6,k+7)]+[(k+i,k+(i+1)%4,k+4+(i+1)%4,k+4+i) for i in range(4)]
def tube(Vv,Ff,P,r,n=5):
    k0=len(Vv)
    for i,p in enumerate(P):
        a=Vector(P[max(0,i-1)]);b=Vector(P[min(len(P)-1,i+1)]);t=(b-a).normalized();u=t.cross(Vector((0,0,1)));u=u.normalized() if u.length>1e-4 else Vector((1,0,0));w=u.cross(t)
        for j in range(n):q=2*pi*j/n;e=Vector(p)+u*(r*math.cos(q))+w*(r*math.sin(q));Vv.append(tuple(e))
    for i in range(len(P)-1):
        for j in range(n):a=k0+i*n+j;b=k0+i*n+(j+1)%n;Ff.append((a,b,b+n,a+n))
def perles(P,pas,r,m,nom):
    Vv=[];Ff=[];s=0;nx_=0
    for i in range(len(P)-1):
        a,b=Vector(P[i]),Vector(P[i+1]);L=(b-a).length
        while nx_<=s+L:
            p=a.lerp(b,(nx_-s)/max(L,1e-6));k=len(Vv);Vv+=[(p.x+r,p.y,p.z),(p.x-r,p.y,p.z),(p.x,p.y+r,p.z),(p.x,p.y-r,p.z),(p.x,p.y,p.z+r),(p.x,p.y,p.z-r)];Ff+=[(k,k+2,k+4),(k+2,k+1,k+4),(k+1,k+3,k+4),(k+3,k,k+4),(k+2,k,k+5),(k+1,k+2,k+5),(k+3,k+1,k+5),(k,k+3,k+5)];nx_+=pas
        s+=L
    ob2(nom,Vv,Ff,m)
def pont(nom,T0,T1,side,tour,tablier,creux,larg,ecart,fin0,fin1,m,pm,gothique):
    T0,T1=Vector((*T0,0)),Vector((*T1,0));ax=(T1-T0).normalized();sp=(T1-T0).length;n=Vector((-ax.y,ax.x,0));A0=T0-ax*side;A1=T1+ax*side
    zt=lambda s:tablier-(.000055)*(s-sp/2)**2 if -side<=s<=sp+side else 0
    def zd(s):
        if -side<=s<=sp+side:return tablier-(4.5*((s-sp/2)/(sp/2+side))**2)
        q=(-side-s)/fin0 if s<-side else (s-sp-side)/fin1;return (tablier-4.5)*(1-min(1,q))+Z0+.5
    Vv,Ff=[],[];ss=[-side-fin0+i*12 for i in range(int((sp+2*side+fin0+fin1)/12)+1)]
    for a,b in zip(ss[:-1],ss[1:]):
        p=T0+ax*((a+b)/2);z=(zd(a)+zd(b))/2;boite(Vv,Ff,(p.x,p.y),ax,12.4,larg,z-(2.4 if gothique else 7.5),z-.25)
        if (a<-side or a>sp+side) and int(a/12)%3==0 and z>9:boite(Vv,Ff,(p.x,p.y),ax,3.4,larg*.9,Z0-1,z-2.4)
    ob2(nom+'-tablier',Vv,Ff,PIER if gothique else m)
    # treillis latéraux
    Vv,Ff=[],[]
    for sd in(-1,1):
        P=[T0+ax*s+n*(sd*larg/2)+Vector((0,0,zd(s))) for s in ss if -side<=s<=sp+side]
        for dz,r in((4.2 if gothique else 1.5,.28),(0,.3)):tube(Vv,Ff,[(p.x,p.y,p.z+dz) for p in P],r,4)
        for i in range(len(P)-1):tube(Vv,Ff,[(P[i].x,P[i].y,P[i].z),(P[i+1].x,P[i+1].y,P[i+1].z+(4.2 if gothique else 1.5))],.14,3)
    # câbles, suspentes, haubans
    for q in ecart:
        o=n*q
        def cab(s):
            if 0<=s<=sp:return creux+(tour-creux)*((s-sp/2)/(sp/2))**2
            u=(-s if s<0 else s-sp)/side;return tour+(tablier-3-tour)*u-26*u*(1-u)
        P=[T0+ax*s+o+Vector((0,0,cab(s))) for s in np.linspace(-side,sp+side,90)];tube(Vv,Ff,[tuple(p) for p in P],.30 if gothique else .36,5);perles([tuple(p+Vector((0,0,.9))) for p in P],13.5,.42,pm,nom+'-perles')
        for s in np.arange(-side+9,sp+side,9 if gothique else 11):
            p=T0+ax*s+o;z=cab(s)
            if z>zd(s)+.5:tube(Vv,Ff,[(p.x,p.y,zd(s)),(p.x,p.y,z)],.085,3)
        if gothique:
            for c0,sg in((0,1),(0,-1),(sp,1),(sp,-1)):
                for d_ in range(12,122,10):p=T0+ax*(c0+sg*d_)+o;t=T0+ax*c0+o;tube(Vv,Ff,[(p.x,p.y,zd(c0+sg*d_)),(t.x,t.y,tour-2-d_*.05)],.06,3)
    ob2(nom+'-cables',Vv,Ff,CAB if gothique else m)
    # tours
    for T in(T0,T1):
        Vv,Ff=[],[]
        if gothique:
            W=38;boite(Vv,Ff,(T.x,T.y),ax,20,45,-1,7)
            for sd,w in((-1,9),(0,8.5),(1,9)):p=T+n*(sd*(W/2-4.5));boite(Vv,Ff,(p.x,p.y),ax,14.5,w,7,tour-12)
            boite(Vv,Ff,(T.x,T.y),ax,14.5,W,7,tablier-2)
            # deux ogives : arrondi en gradins
            for sd in(-1,1):
                cx=sd*(W/2-4.5)/2;hw=((W/2-4.5)-9)/2+.25+.0
                for j in range(9):
                    y0=tour-24+j*1.35;f=((j+1)/9)**1.6;w=hw*f
                    for q in(-1,1):p=T+n*(cx+q*(hw-w/2));boite(Vv,Ff,(p.x,p.y),ax,14,max(.3,w),y0,y0+1.4)
            boite(Vv,Ff,(T.x,T.y),ax,15,W,tour-12,tour-3);boite(Vv,Ff,(T.x,T.y),ax,17,W+2,tour-3,tour);boite(Vv,Ff,(T.x,T.y),ax,13,W-3,tour,tour+1.6);ob2(nom+'-tour',Vv,Ff,PIER)
            for q in(-1,1):
                for sd in(-1,0,1):
                    l=bpy.data.lights.new('spot-pont','SPOT');l.energy=90000;l.color=(1,.70,.42);l.spot_size=1.3;l.spot_blend=.8;l.shadow_soft_size=.6;lo=bpy.data.objects.new('spot-pont',l);COL.objects.link(lo);p=T+ax*(q*19)+n*(sd*13);lo.location=(p.x,p.y,tablier+1);lo.rotation_euler=(Vector((0,0,1))*46-ax*(q*13)).to_track_quat('-Z','Y').to_euler()
        else:
            boite(Vv,Ff,(T.x,T.y),ax,24,46,-1,9)
            for sd in(-1,1):
                for q in(-1,1):p=T+n*(sd*(larg/2-2)*(.95))+ax*(q*2.6);boite(Vv,Ff,(p.x,p.y),ax,2.3,3.2,9,tour)
                p=T+n*(sd*(larg/2-2)*.33);boite(Vv,Ff,(p.x,p.y),ax,4.4,2.4,9,tour-6)
            for z in(26,58,74,tour-5):boite(Vv,Ff,(T.x,T.y),ax,5.2,larg-1,z,z+4.2)
            for z0_,z1_ in((62,74),(78,tour-5)):
                for c in(-.64,0,.64):
                    for g_ in(-1,1):p=T+n*(c*(larg/2-2)-g_*4);q=T+n*(c*(larg/2-2)+g_*4);tube(Vv,Ff,[(p.x,p.y,z0_),(q.x,q.y,z1_)],.35,4)
            for sd in(-1,1):p=T+n*(sd*(larg/2-2)*.95);tube(Vv,Ff,[(p.x,p.y,tour),(p.x,p.y,tour+4)],1.6,8)
            ob2(nom+'-tour',Vv,Ff,m)
            for q in(-1,1):
                for sd in(-1,1):
                    l=bpy.data.lights.new('spot-pont','SPOT');l.energy=110000;l.color=(.42,.64,1.);l.spot_size=1.2;l.spot_blend=.8;l.shadow_soft_size=.6;lo=bpy.data.objects.new('spot-pont',l);COL.objects.link(lo);p=T+ax*(q*17)+n*(sd*13);lo.location=(p.x,p.y,tablier+1);lo.rotation_euler=(Vector((0,0,1))*50-ax*(q*13)).to_track_quat('-Z','Y').to_euler()
        for sd in(-1,1):p=T+n*(sd*(larg/2-3));perles([(p.x,p.y,tour+3),(p.x,p.y,tour+3.1)],9,.6,ROU,nom+'-rouge')
    # chaussée et circulation
    for sd in(-1,1):ruban([(p.x,p.y) for p in(T0+ax*s+n*(sd*larg*.24) for s in ss)],larg*.40,lambda p,T0=T0,ax=ax:zd((Vector((*p,0))-T0).dot(ax))+.12,dict(rnd=random.random(),bu=.55,wi=larg*.40,**{'or':.35}))
pont('brooklyn',(-251,86),(-581,419),284,84,40.5,44,26,(-12.2,-4.2,4.2,12.2),250,330,CAB,PERLE,True)
pont('manhattan',(143,250),(-37,660),221,102,42,49,36,(-15,-5,5,15),420,420,BLEU,PERLB,False)
pont('williamsburg',(1100,1200),(1545,1010),181,102,43,49,36,(-15,15),500,500,BLEU,PERLB,False)
# statue de la Liberté : socle, silhouette, flambeau, éclairée par en dessous
sx_,sy_=xy(-74.04454,40.68925);VERT=mat1('cuivre',(.26,.42,.36),.8)
def tour_(P,m,loc,n=20,sx=1.):
    Vv=[(loc[0]+r*math.cos(2*pi*i/n)*sx,loc[1]+r*math.sin(2*pi*i/n),loc[2]+z) for r,z in P for i in range(n)];Ff=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(P)-1) for i in range(n)];return ob2('statue',Vv,Ff,m,True)
Vv,Ff=[],[];boite(Vv,Ff,(sx_,sy_),(1,0),70,70,2,14);boite(Vv,Ff,(sx_,sy_),(1,0),22,22,14,34);boite(Vv,Ff,(sx_,sy_),(1,0),17,17,34,47);ob2('socle',Vv,Ff,PIER)
tour_([(5.6,0),(5.4,6),(4.9,14),(4.6,22),(4.2,28),(3.0,31),(1.5,32.5),(1.9,34.5),(1.8,36.5),(1.0,38)],VERT,(sx_,sy_,47));Vv,Ff=[],[];tube(Vv,Ff,[(sx_-3,sy_,47+29),(sx_-4.6,sy_,47+36),(sx_-5,sy_,47+43)],1.0,8)
for i in range(7):a=pi*(i+.5)/7;tube(Vv,Ff,[(sx_,sy_,47+37),(sx_+3.6*math.cos(a),sy_,47+37+3.6*math.sin(a))],.16,4)
ob2('bras',Vv,Ff,VERT);tour_([(.2,0),(1.2,.8),(1.0,2.4),(.1,4)],mat1('flamme',(0,0,0),1,0,(1,.72,.35),60.),(sx_-5,sy_,47+43.5),10)
for i in range(4):
    a=pi/4+i*pi/2;l=bpy.data.lights.new('spot-lib','SPOT');l.energy=160000;l.color=(.86,1,.90);l.spot_size=1.1;l.spot_blend=.8;l.shadow_soft_size=1;lo=bpy.data.objects.new('spot-lib',l);COL.objects.link(lo);p=Vector((sx_+math.cos(a)*42,sy_+math.sin(a)*42,15));lo.location=p;lo.rotation_euler=(Vector((sx_,sy_,66))-p).to_track_quat('-Z','Y').to_euler()
# bateaux et quais
Vv,Ff=[],[];Wv,Wf=[],[]
for lo_,la_,cap in((-74.0020,40.7040,.6),(-74.0120,40.6975,2.2),(-73.9960,40.7078,1.0),(-74.0260,40.6900,.2),(-73.9790,40.7092,.4)):
    x,y=xy(lo_,la_);ax=(math.cos(cap),math.sin(cap));boite(Vv,Ff,(x,y),ax,28,8,0,3);boite(Vv,Ff,(x,y),ax,20,6.6,3,8);boite(Wv,Wf,(x,y),ax,19,6.9,4,5.6)
ob2('ferry',Vv,Ff,mat1('coque',(.4,.4,.38),.5));ob2('ferry-l',Wv,Wf,mat1('hublots',(0,0,0),1,0,(1,.78,.48),5.,'NONE'))
