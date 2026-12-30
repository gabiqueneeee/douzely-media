# ajout.py : ce que le salon n'avait pas encore (passage, escalier, murs), puis la bibliothèque
GLZ=VT.data.materials[0]
def ro(o,rx=0,ry=0,rz=0,loc=None):
    o.rotation_euler=(rx,ry,rz)
    if loc:o.location=loc
    return o
def tub(p,q,r,m,seg=14):
    p,q=Vector(p),Vector(q);dv=q-p;o=lathe('tube',[(0,0),(r,0),(r,dv.length),(0,dv.length)],m,p,seg);o.rotation_mode='QUATERNION';o.rotation_quaternion=dv.to_track_quat('Z','Y');return o
def spot(n,loc,to,p,ang=60,r=.04,blend=.8):
    l=bpy.data.lights.new(n,'SPOT');l.energy=p;l.spot_size=math.radians(ang);l.spot_blend=blend;l.shadow_soft_size=r;o=obj(n,l);o.location=loc;o.rotation_mode='QUATERNION';o.rotation_quaternion=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y');o.visible_camera=False;o.visible_glossy=False;return o
def vit(n,P):
    d=bpy.data.meshes.new(n);d.from_pydata(P,[],[(0,1,2,3)]);d.materials.append(GLZ);o=obj(n,d);o.visible_shadow=False;o.visible_diffuse=False;o.visible_glossy=False;o.visible_transmission=False;return o
# rangées de livres : un seul maillage par étagère, chaque dos a sa couleur
BKM=bpy.data.materials.new('dos');BKM.use_nodes=True;N=BKM.node_tree;P=N.nodes['Principled BSDF'];at=N.nodes.new('ShaderNodeVertexColor');at.layer_name='c';N.links.new(at.outputs[0],P.inputs['Base Color']);P.inputs['Roughness'].default_value=.62
CB=[(.16,.045,.030),(.09,.035,.025),(.045,.065,.085),(.035,.050,.040),(.20,.13,.07),(.30,.23,.14),(.055,.040,.036),(.13,.09,.06),(.025,.028,.035),(.24,.085,.040),(.36,.31,.23)]
def livres(x0,x1,y,z,hm,prof=.21,axe='x',sens=1,seed=0,plein=.93):
    """dos vers « sens » : rangée le long de x (dos en y) ou de y (dos en x)"""
    R=random.Random(seed);v=[];f=[];c=[];x=x0
    while x<x1-.02:
        if R.random()>plein:x+=R.uniform(.05,.16);continue
        w=R.uniform(.016,.052);h=hm*R.uniform(.70,.97);d_=prof*R.uniform(.78,1);b=R.choice(CB);k=R.uniform(.7,1.25);b=tuple(q*k for q in b);n_=R.choice((1,1,2,3,4)) if R.random()<.55 else 1
        for _ in range(n_):
            if x+w>x1:break
            i=len(v);a0,a1=y,y+sens*d_
            q=[(x,a0,z),(x+w-.0012,a0,z),(x+w-.0012,a1,z),(x,a1,z)];q+=[(p[0],p[1],z+h) for p in q];v+=q if axe=='x' else [(p[1],p[0],p[2]) for p in q]
            f+=[(i,i+1,i+2,i+3),(i+4,i+7,i+6,i+5),(i,i+4,i+5,i+1),(i+1,i+5,i+6,i+2),(i+2,i+6,i+7,i+3),(i+3,i+7,i+4,i)];c+=[b,(.55,.48,.36),b,b,b,b]
            if h>.17 and R.random()<.5:# filets dorés
                for zz in(.16,.80):
                    j=len(v);e=.0007*sens;q=[(x+.001,a1+e,z+h*zz),(x+w-.002,a1+e,z+h*zz),(x+w-.002,a1+e,z+h*zz+.004),(x+.001,a1+e,z+h*zz+.004)];v+=q if axe=='x' else [(p[1],p[0],p[2]) for p in q];f.append((j,j+1,j+2,j+3));c.append((.55,.36,.13))
            x+=w
    d=bpy.data.meshes.new('livres');d.from_pydata(v,[],f);ca=d.color_attributes.new('c','FLOAT_COLOR','CORNER')
    for p,b in zip(d.polygons,c):
        for li in p.loop_indices:ca.data[li].color=(*b,1)
    d.materials.append(BKM);return obj('livres',d)
LG2=mat('led2',(0,0,0),1,emit=(1,.95,.88),es=4.2);LG3=mat('led3',(0,0,0),1,emit=(1,.95,.88),es=9)
WN2=fin('wall.walnut',1.2,tint=(.40,.31,.25),rot=pi/2,rmul=.6)
# ---- passage vers la bibliothèque : cadre de bronze, deux joues en noyer
for a,b in((PY0-.07,PY0+.01),(PY1-.01,PY1+.07)):box('cadre-p',XL-.25,XL+.03,a,b,0,PZ+.07,BRZ,.006)
box('cadre-p',XL-.25,XL+.03,PY0,PY1,PZ-.01,PZ+.07,BRZ,.006)
# lames de noyer sur le mur ouest, entre le passage et la niche
for i in range(int((1.0-.12-(PY1+.12))/.055)):y=PY1+.14+i*.055;box('lame-m',XL,XL+.030,y,y+.034,.02,ZC,WN2,.004)
# tableau : une grande toile claire, traits noirs et or
def toile(n,loc,w,h,rz,seed=1,fond=(.60,.53,.43)):
    m=bpy.data.materials.new(n);m.use_nodes=True;N=m.node_tree;P=N.nodes['Principled BSDF'];tc=N.nodes.new('ShaderNodeTexCoord');mp=N.nodes.new('ShaderNodeMapping');mp.inputs['Location'].default_value=(seed*3.1,seed,0);N.links.new(tc.outputs['Object'],mp.inputs[0])
    def bruit(sc,di,a,b,det=3):
        q=N.nodes.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=sc;q.inputs['Detail'].default_value=det;q.inputs['Distortion'].default_value=di;N.links.new(mp.outputs[0],q.inputs['Vector']);r_=N.nodes.new('ShaderNodeMapRange');r_.inputs['From Min'].default_value=a;r_.inputs['From Max'].default_value=b;N.links.new(q.outputs['Fac'],r_.inputs[0]);return r_.outputs[0]
    def mix(f_,a,b):
        x=N.nodes.new('ShaderNodeMix');x.data_type='RGBA';N.links.new(f_,x.inputs[0])
        for i_,q in((6,a),(7,b)):
            if isinstance(q,tuple):x.inputs[i_].default_value=(*q,1)
            else:N.links.new(q,x.inputs[i_])
        return x.outputs[2]
    a=mix(bruit(1.3,.6,.42,.60),fond,(.23,.20,.18));a=mix(bruit(.9,2.4,.565,.60),a,(.028,.026,.026));a=mix(bruit(1.6,3.2,.615,.635),a,(.62,.40,.14));N.links.new(a,P.inputs['Base Color']);P.inputs['Roughness'].default_value=.75
    E=obj(n,None);E.location=loc;E.rotation_euler=(0,0,rz)
    for o in(box(n,-w/2,w/2,0,.03,-h/2,h/2,m,.002),box('baguette',-w/2-.02,w/2+.02,.004,.05,-h/2-.02,h/2+.02,BRS,.002)):o.parent=E
    return E
toile('toile',(XL+.045,-6.15,1.72),1.15,1.55,-pi/2,2)
# ---- escalier flottant le long du mur est
ST=20;SR_=(ZC+.22)/ST;SY0,SD=-1.72,.225;SX0,SX1=3.10,XR
for i in range(ST-1):
    y=SY0-i*SD;z=SR_*(i+1);box('marche',SX0,SX1,y-SD-.055,y,z-.058,z,MAR,.004);box('led-marche',SX0+.03,SX1-.02,y-.030,y-.020,z-.064,z-.0585,LG2)
def gc(i,dz):y=SY0-i*SD-.11;return (SX0+.045,y,SR_*(i+1)+dz)
q0,q1=gc(-.2,0),gc(ST-1.2,0)
vit('garde',[(q0[0],q0[1],q0[2]-.02),(q1[0],q1[1],q1[2]-.02),(q1[0],q1[1],q1[2]+.92),(q0[0],q0[1],q0[2]+.92)])
tub((q0[0],q0[1],q0[2]+.94),(q1[0],q1[1],q1[2]+.94),.021,BRS,18)
for i in range(0,ST,3):p=gc(i,0);tub((p[0],p[1],p[2]-.02),(p[0],p[1],p[2]+.94),.007,BRS,10)
# sous l'escalier : console basse, livres, vase
box('console',3.55,4.30,-5.85,-4.35,.12,.52,LQ,.008);box('console-d',3.53,4.32,-5.87,-4.33,.52,.545,MAR,.004)
put('decor.vase-brass',3.95,-5.45,.545,.3,1.0);put('decor.books',3.95,-4.75,.545,pi/2,1.0);put('plant.floor-tall',3.72,-6.5,0,.6,1.25,tint=(.6,.66,.55))
toile('toile2',(XR-.045,-6.62,2.5),.5,.7,pi/2,7,(.40,.32,.24))
# filets de laiton dans le noyer du mur est
for z in(1.2,2.4,3.6,4.8):box('filet-e',XR-.004,XR+.002,-7,YW-.1,z-.003,z+.003,BRS)
# ce qu'on devine à l'étage
box('palier',2.2,XR+.1,-7,-2,ZC+2.7,ZC+2.8,CEI)
# mur du fond : noyer, une banquette, deux toiles
for i in range(int((XR-XL)/.6)+1):box('panneau',XL+i*.6+.004,XL+i*.6+.596,-7.0,-6.975,0,ZC,WN2,.003)
def lumieres_ajout():
    for i in range(1,ST-1,2):area('led-marche-l',((SX0+SX1)/2,SY0-i*SD-.03,SR_*(i+1)-.075),(0,0,0),1.0,.05,1.5)
    area('trappe',(3.7,-4.2,ZC+2.5),(0,0,0),1.0,3.0,46);spot('toile-l',(XL+1.0,-6.15,3.45),(XL,-6.15,1.6),52,46);spot('console-l',(3.3,-5.1,3.4),(4.1,-5.1,.6),26,50)
    spot('lames-l',(XL+.75,-1.2,3.5),(XL,-1.2,1.0),30,60)
# ================= la bibliothèque =================
def biblio(plein=True):
    bx0,bx1,by0,by1=-11.7,XL-.22,-6.5,1.0;H=ZC
    box('b-sol',bx0,bx1,by0,by1,-.1,0,FLO);box('b-sol',bx1-.01,XL,PY0,PY1,-.1,.0005,MAR);box('b-plafond',bx0,bx1,by0,by1,H,H+.1,CEI)
    box('b-est',bx1-.02,bx1,by0,PY0-.07,0,H,WN2);box('b-est',bx1-.02,bx1,PY1+.07,by1,0,H,WN2);box('b-est',bx1-.02,bx1,PY0-.07,PY1+.07,PZ+.07,H,WN2)
    # corniche lumineuse
    for q in((bx0,bx1,by1-.52,by1-.44),(bx0,bx1,by0+.44,by0+.52)):box('b-corniche',*q,H-.16,H-.02,WN2,.004);y=(q[2]+.092) if q[2]>0 else (q[3]-.092);box('led-b',bx0+.05,bx1-.05,y-.004,y+.004,H-.10,H-.09,LG2)
    # deux murs de livres
    SH_=[.62,1.02,1.40,1.78,2.16,2.54,2.92];D=.36;nb=5;L_=bx1-bx0-.02-.10;pw=L_/nb
    for s_,yw in((1,by1),(-1,by0)):
        yf=yw-s_*D;a,b=sorted((yw,yf))
        box('b-dos',bx0+.1,bx1-.02,*sorted((yw,yw-s_*.02)),0,H,NB)
        box('b-meuble',bx0+.1,bx1-.02,*sorted((yw,yw-s_*(D+.10))),0,.60,WN2,.005);box('b-dessus',bx0+.1,bx1-.02,*sorted((yw,yw-s_*(D+.12))),.60,.62,WN2,.003)
        for i in range(nb+1):x=bx0+.1+i*pw;box('b-montant',x-.02,x+.02,a,b,.62,H-.16,WN2,.003)
        for i in range(nb*2):x=bx0+.1+i*pw/2;box('b-porte',x+.008,x+pw/2-.008,*sorted((yw-s_*(D+.10),yw-s_*(D+.118))),.05,.57,WN2,.004);box('b-bouton',x+(pw/2-.06 if i%2==0 else .05),x+(pw/2-.05 if i%2==0 else .06),*sorted((yw-s_*(D+.118),yw-s_*(D+.140))),.28,.36,BRS,.002)
        for j,z in enumerate(SH_):
            if j:box('b-tablette',bx0+.1,bx1-.02,a,b,z-.028,z,WN2,.003);box('b-bandeau',bx0+.1,bx1-.02,*sorted((yf,yf+s_*.012)),z-.052,z-.028,WN2,.002)
            zh=(SH_[j+1] if j+1<len(SH_) else H-.16)-z-.03
            for i in range(nb):
                x=bx0+.1+i*pw;cv=(s_<0 and i==2 and j in(2,3))# place de l'horloge
                if j<len(SH_)-1:box('led-b',x+.03,x+pw-.03,*sorted((yw-s_*(D-.030),yw-s_*(D-.044))),z+zh-.001,z+zh+.001,LG2)
                if cv:continue
                if plein:
                    r_=random.Random(j*31+i*7+(3 if s_>0 else 0)).random()
                    if r_<.16:
                        put(('decor.vase-ceramic','decor.vase-tall','decor.vase-brass')[int(r_*19)%3],x+pw*.5,yw-s_*.18,z,r_*9,min(.8,zh/.45),tint=(.5,.44,.38));livres(x+.03,x+pw*.36,yw-s_*.05,z,zh-.02,.22,'x',-s_,j*50+i+(500 if s_>0 else 0));livres(x+pw*.66,x+pw-.03,yw-s_*.05,z,zh-.02,.22,'x',-s_,j*50+i+9000)
                    else:livres(x+.03,x+pw-.03,yw-s_*.05,z,zh-.02,.24,'x',-s_,j*50+i+(500 if s_>0 else 0))
    # horloge : grand cadran de laiton dans le mur sud (les aiguilles sont dessinées en direct)
    hx,hz=bx0+.1+2.5*pw,1.40+.355;hy=by0+.30;box('b-fond-h',bx0+.1+2*pw+.02,bx0+.1+3*pw-.02,by0+.27,by0+.285,1.37,2.13,WN2)
    o=lathe('horloge',[(0,.0),(.315,.0),(.335,.012),(.335,.034),(.318,.040),(.300,.024),(0,.022)],BRS,(hx,hy-.012,hz),80);o.rotation_euler=(-pi/2,0,0)
    o=lathe('cadran-h',[(0,.0255),(.299,.0255)],mat('cadran-h',(.74,.68,.56),.55),(hx,hy-.012,hz),80);o.rotation_euler=(-pi/2,0,0)
    INK=mat('encre',(.02,.02,.02),.5)
    for k in range(60):
        a=k*pi/30;l_=.034 if k%5==0 else .012;w_=.0065 if k%5==0 else .002;o=box('index',-w_/2,w_/2,-.0010,0,.278-l_,.278,INK);o.parent=None;o.location=(hx,hy+.0148,hz);o.rotation_euler=(0,a,0)
    global HORL;HORL=(hx,hy+.018,hz)
    # échelle de bibliothèque sur son rail de laiton (mur nord)
    ry=by1-D-.06;box('rail-e',bx0+.15,bx1-.1,ry-.012,ry+.012,2.60,2.625,BRS,.003);ex=-7.35
    for dx in(-.20,.20):tub((ex+dx,ry-.62,.03),(ex+dx,ry-.03,2.66),.018,BRZ)
    for i in range(8):t_=(i+.7)/8.6;y_=ry-.62+t_*.59;z_=.03+t_*2.63;box('barreau',ex-.20,ex+.20,y_-.035,y_+.035,z_-.011,z_+.011,WN2,.003)
    # baie vitrée ouest : du sol au plafond
    wy0,wy1=-5.35,-.15;box('b-ouest',bx0-.1,bx0,by0,wy0,0,H,WN2);box('b-ouest',bx0-.1,bx0,wy1,by1,0,H,WN2)
    for y in(wy0,wy0+(wy1-wy0)/3,wy0+2*(wy1-wy0)/3,wy1):box('montant-b',bx0-.07,bx0+.05,y-.026,y+.026,0,H,BLK,.004);box('filet-b',bx0+.048,bx0+.054,y-.006,y+.006,0,H,BRS)
    for z0,z1 in((0,.09),(H-.10,H)):box('rail-b',bx0-.07,bx0+.05,wy0,wy1,z0,z1,BLK,.004)
    vit('vitre-b',[(bx0,wy0,0),(bx0,wy1,0),(bx0,wy1,H),(bx0,wy0,H)])
    # bureau de noyer, plateau gainé de cuir
    X0,X1,Y0,Y1=-10.35,-9.42,-3.98,-1.62;CU=mat('cuir-vert',(.030,.050,.038),.48);
    box('bureau',X0,X1,Y0,Y1,.725,.77,WO,.006);box('sous-main',X0+.18,X1-.05,-3.35,-2.25,.7702,.7735,CU,.002)
    for a,b in((Y0+.05,Y0+.52),(Y1-.52,Y1-.05)):
        box('caisson-b',X0+.06,X1-.06,a,b,.10,.725,WO,.005)
        for z in(.14,.34,.53):box('tiroir',X1-.062,X1-.046,a+.02,b-.02,z,z+.17,WO,.003);box('poignee-b',X1-.046,X1-.030,(a+b)/2-.05,(a+b)/2+.05,z+.085,z+.094,BRS,.002)
    for x,y in((X0+.09,Y0+.09),(X1-.09,Y0+.09),(X0+.09,Y1-.09),(X1-.09,Y1-.09)):box('pied-b',x-.02,x+.02,y-.02,y+.02,0,.10,BRS,.002)
    # lampe de banquier : pied de laiton, abat-jour de verre vert
    lx,ly=-9.98,-3.30;lathe('banquier',[(0,0),(.105,0),(.108,.012),(.04,.024),(.013,.05),(.011,.30),(.018,.31),(.011,.32),(.011,.36),(0,.36)],BRS,(lx,ly,.77),40)
    vg=mat('verre-vert',(.012,.11,.050),.12,coat=.8,emit=(.05,1,.35),es=.55);vb=mat('verre-blanc',(.8,.78,.7),.6,emit=(1,.94,.82),es=9)
    def demi(n,r,l,m,z,fl=.72):
        v=[];f=[];a_=18;b_=16
        for i in range(a_+1):
            u=-1+2*i/a_;e=(1-abs(u)**5)**.3 if abs(u)<1 else 0
            for j in range(b_+1):t_=pi*j/b_;v.append((r*math.cos(t_)*(.35+.65*e),u*l/2,z+r*fl*math.sin(t_)*(.35+.65*e)))
        for i in range(a_):
            for j in range(b_):k=i*(b_+1)+j;f.append((k,k+1,k+b_+2,k+b_+1))
        d=bpy.data.meshes.new(n);d.from_pydata(v,[],f);d.materials.append(m)
        for p in d.polygons:p.use_smooth=True
        o=obj(n,d);o.location=(lx,ly,.77);return o
    demi('abat-v',.088,.30,vg,.345);demi('abat-b',.082,.292,vb,.343)
    # sur le bureau : cahiers ouverts, livres, stylo, tasse, globe
    PAP=mat('papier',(.78,.73,.63),.85)
    def cahier(x,y,rz,w=.21,h=.29):
        E=obj('cahier',None);E.location=(x,y,.7740);E.rotation_euler=(0,0,rz)
        for s_ in(-1,1):
            v=[];f=[]
            for i in range(9):
                u=i/8;z=.010*math.sin(u*pi)**.7+.004*(1-u)+.0006
                v+=[(s_*u*w,-h/2,z),(s_*u*w,h/2,z)]
            f=[(2*i,2*i+2,2*i+3,2*i+1) if s_>0 else (2*i,2*i+1,2*i+3,2*i+2) for i in range(8)];d=bpy.data.meshes.new('page');d.from_pydata(v,[],f);d.materials.append(PAP)
            for p in d.polygons:p.use_smooth=True
            o=obj('page',d);o.parent=E
            for k in range(15):
                zz=.0125 if 2<k<12 else .009;o=box('ligne',*sorted((s_*.030,s_*(w-.03-(.06 if k%5==4 else 0)))),h/2-.04-k*.0145,h/2-.0392-k*.0145,.0118,.0119,mat('encre2',(.10,.10,.16),.9) if k==0 and s_==-1 else bpy.data.materials['encre2']);o.parent=E
    cahier(-9.80,-2.78,-pi/2+.05);tub((-9.58,-3.06,.782),(-9.70,-2.99,.782),.0045,LQ,12)
    z=book(-10.10,-2.02,.77,.24,.17,.034,.12,(.09,.035,.025));z=book(-10.10,-2.03,z,.22,.155,.028,-.06,(.035,.05,.04));z=book(-10.09,-2.02,z,.21,.15,.03,.22,(.20,.13,.07));z=book(-10.10,-2.02,z,.19,.13,.022,.02,(.045,.065,.085))
    cup(-9.72,-2.28,.7735,1.05)
    # fauteuil de bureau, fauteuil de lecture, lampe, globe terrestre, tapis
    put('chair.lounge-midcentury' if 0 else 'chair.arm-modern',-8.78,-2.80,0,pi/2+pi+.12,1.0,tint=(.40,.22,.13))
    box('b-tapis',-10.9,-7.1,-4.75,-.85,0,.014,fin('floor.carpet-wool',.9,tint=(.30,.085,.055),sat=.9,nor=2),.005)
    RD=fin('floor.carpet-wool',.9,tint=(.58,.42,.26),sat=.7,nor=1.6)
    for k,e in((.12,.05),(.24,.014),(.34,.014)):
        a,b,c,d=-10.9+k,-7.1-k,-4.75+k,-.85-k
        for q in((a,b,c,c+e),(a,b,d-e,d),(a,a+e,c,d),(b-e,b,c,d)):box('b-filet',*q,.0135,.0152,RD)
    put('chair.arm-classic',-7.25,-5.10,0,pi-.75,1.0,tint=(.50,.28,.17));put('table.side-low',-8.05,-5.52,0,.1,.95);cup(-8.02,-5.48,.522,.9);book(-8.12,-5.58,.522,.16,.23,.03,.4,(.045,.065,.085))
    gx,gy=-10.75,-5.30;lathe('b-pied',[(0,0),(.19,0),(.19,.02),(.022,.04),(.018,1.32),(0,1.32)],BRS,(gx+.0,gy,0),40)# lampadaire de lecture
    lathe('abat-b2',[(.21,1.28),(.14,1.58)],sh,(gx,gy,0))
    qx,qy=-6.35,-.55;W=mat('monde',(.05,.075,.10),.25,coat=.6);lathe('b-globe-p',[(0,0),(.20,0),(.20,.03),(.03,.06),(.025,.62),(0,.62)],WO,(qx,qy,0),40);lathe('b-globe',[(.26*math.sin(a*pi/28),-.26*math.cos(a*pi/28)) for a in range(29)],W,(qx,qy,.96),56)
    for a_ in(0,pi/2):o=lathe('b-meridien',[(.275,-.006),(.288,-.006),(.288,.006),(.275,.006),(.275,-.006)],BRS,(qx,qy,.96),64);o.rotation_euler=(pi/2 if a_ else .4,.0,.5)
    # suspension au-dessus du bureau : tige de laiton et ligne de lumière
    px_,py_=-9.88,-2.80
    for dy in(-.75,.75):tub((px_,py_+dy,2.42),(px_,py_+dy,H),.004,BRS,8)
    box('barre',px_-.022,px_+.022,py_-.95,py_+.95,2.40,2.43,BRS,.004);box('pendule-e',px_-.016,px_+.016,py_-.93,py_+.93,2.394,2.399,LG3)
    put('plant.floor-tall',-11.25,.10,0,1.0,1.5,tint=(.6,.66,.55))
    VB=fin('fabric.velvet',.5,tint=(.16,.055,.038),sat=.6)
    for a,b in((wy0-.30,wy0+.10),(wy1-.10,wy1+.30)):
        o=curtain(a,b,0,VB,.05,.105);o.rotation_euler=(0,0,pi/2);o.location=(bx0+.24,0,0)
def lumieres_biblio():
    area('banquier-l',(-9.98,-3.30,1.10),(0,0,0),.10,.26,9);pt('banquier-g',(-9.98,-3.30,1.17),.8,.05)
    pt('lampadaire-l',(-10.75,-5.30,1.45),34,.05)
    for y,s_ in((1.0-.46,1),(-6.5+.46,-1)):
        area('corniche-l',(-8.6,y-s_*.02,3.50),(pi-s_*.35,0,0),5.9,.05,26)
        for i in range(5):
            x=-11.0+i*1.26
            for z in(1.0,1.75,2.5):area('livres-l',(x,y-s_*.02,z+.32),(-s_*.9,0,0),1.1,.03,2.1)
            spot('livres-s',(x,y-s_*1.0,3.45),(x,y+s_*.2,1.3),20,52)
    area('pendule-l',(-9.88,-2.80,2.385),(0,0,0),.03,1.86,20)
    for y in(-4.5,-2.75,-1.0):area('ville-b',(-11.7-.55,y,1.75),(pi/2,0,-pi/2),1.7,3.4,28)
