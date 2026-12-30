# autres.py : le garage dans le ciel, puis le toit (héliport)
if 'phono' not in globals():
    exec(open(D+'salon.py').read()[:open(D+'salon.py').read().index("PO=CAM=='p'")]) if 0 else None
def prep():
    global LQ,BRZ,IVO,WO,WN2,LG2,LG3,TEK,sh
    R_=open(D+'salon.py').read();exec(R_[:R_.index("PO=CAM=='p'")],globals());globals()['ZC']=3.6
    i=R_.index("def area(n");exec(R_[i:R_.index("if FI:",i)],globals());WO=fin('wall.walnut',.8,tint=(.62,.36,.22),rmul=.45)
    a_=open(D+'ajout.py').read();globals()['VT']=__import__('types').SimpleNamespace(data=__import__('types').SimpleNamespace(materials=[mat('v',(1,1,1))]));exec(a_[:a_.index("# ---- passage vers la bibliothèque")],globals());i=R_.index("def book(");exec(R_[i:R_.index("TT=.416")],globals());i=R_.index("POR=mat(");exec(R_[i:R_.index("cup(TX")],globals());exec(open('/root/ph/sofa.py').read(),globals());exec(open(D+'objets.py').read(),globals());exec(open(D+'rez.py').read(),globals())
if 'phono' not in globals():prep()
def garage():
    Z=-9.;gx0,gx1,gy0,gy1,H=-7.,7.,-5.2,4.4,3.4;av=tout()
    SG=mat('g-resine',(.030,.031,.034),.13,coat=.6);N=SG.node_tree;P=N.nodes['Principled BSDF'];t=N.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=1.1;t.inputs['Detail'].default_value=6;tc=N.nodes.new('ShaderNodeTexCoord');N.links.new(tc.outputs['Object'],t.inputs['Vector']);k=N.nodes.new('ShaderNodeMapRange');k.inputs['To Min'].default_value=.07;k.inputs['To Max'].default_value=.24;N.links.new(t.outputs[0],k.inputs[0]);N.links.new(k.outputs[0],P.inputs['Roughness'])
    PA=mat('g-panneau',(.018,.018,.020),.45);box('g-sol',gx0,gx1,gy0,gy1,-.1,0,SG);box('g-plafond',gx0,gx1,gy0,gy1,H,H+.1,mat('g-pl',(.012,.012,.013),.8))
    ex=(4.2,5.16);
    for a,b,z0,z1 in((gx0,ex[0]-.09,0,H),(ex[1]+.09,gx1,0,H),(ex[0]-.09,ex[1]+.09,2.41,H)):box('g-sud',a,b,gy0-.1,gy0,z0,z1,PA)
    for i in range(int((ex[0]-.12-gx0)/.12)):box('g-lame',gx0+i*.12,gx0+i*.12+.05,gy0,gy0+.045,.02,H,WN2,.004)
    box('g-ouest',gx0-.1,gx0,gy0,gy1,0,H,PA);ascenseur(ex,gy0+.01,0,1)
    for a,b,ax in((gx0,gx1,'x'),):
        for i in range(6):x=a+(b-a)*i/5;box('g-montant',x-.035,x+.035,gy1-.08,gy1+.08,0,H,BLK,.004)
    for i in range(4):y=gy0+(gy1-gy0)*i/3;box('g-montant',gx1-.08,gx1+.08,y-.035,y+.035,0,H,BLK,.004)
    for z0,z1 in((0,.10),(H-.10,H)):box('g-rail',gx0,gx1,gy1-.08,gy1+.08,z0,z1,BLK,.004);box('g-rail',gx1-.08,gx1+.08,gy0,gy1,z0,z1,BLK,.004)
    VITR.append(dict(o=(gx0,gy1,Z),u=(gx1-gx0,0,0),v=(0,0,H)));VITR.append(dict(o=(gx1,gy0,Z),u=(0,gy1-gy0,0),v=(0,0,H)))
    # plafond : nid d'abeille de lumière au-dessus de la voiture
    LH=mat('neon-h',(0,0,0),1,emit=(1,.96,.90),es=13);R_=.92;LH['gardec']=1
    for q in range(-3,4):
        for r in range(-2,3):
            cx_=R_*1.5*q;cy_=R_*math.sqrt(3)*(r+q/2-(q//2)+ (0)) - .55
            if abs(cx_)>4.6 or abs(cy_)>2.6:continue
            for k in range(6):
                a,b=(k*pi/3,(k+1)*pi/3);p=(cx_+R_*math.cos(a),cy_+R_*math.sin(a));s=(cx_+R_*math.cos(b),cy_+R_*math.sin(b));m=((p[0]+s[0])/2,(p[1]+s[1])/2)
                if k<3 or abs(cx_)>3.9 or abs(cy_)>1.6:
                    o=box('neon-g',-R_/2+.03,R_/2-.03,-.018,.018,-.012,.012,LH);o.location=(*m,H-.10);o.rotation_euler=(0,0,math.atan2(s[1]-p[1],s[0]-p[0]))
    area('neon-l',(0,-.4,H-.14),(0,0,0),7.5,4.4,210).visible_glossy=False
    # plateau tournant et voiture
    lathe('g-plateau',[(0,.045),(2.75,.045),(2.78,.035),(2.78,0)],mat('g-pt',(.05,.05,.055),.22,.6),(0,-.5,0),128);lathe('g-anneau',[(2.80,.004),(2.86,.004)],mat('neon-a',(0,0,0),1,emit=(1,.62,.30),es=7),(0,-.5,0),128)
    c=kh('CarConcept',0,-.5,.045,math.radians(-62),1.06,name='voiture')
    # établi, pneus, enseigne, affiches
    hav('metal_tool_chest',-5.9,-4.6,0,pi,1.25);[hav('old_tyre',-6.35,2.9,i*.22,i*.7,.9) if i<3 else None for i in range(3)];box('g-etabli',gx0+.05,gx0+.75,-3.6,-1.0,.86,.92,WO,.006);box('g-etabli-c',gx0+.05,gx0+.70,-3.55,-1.05,.10,.86,LQ,.006)
    for i in range(1,4):box('g-ep',gx0+.70,gx0+.712,-3.55+i*.625-.004,-3.55+i*.625+.004,.12,.84,BRS)
    baskets(gx0+.40,-1.45,.92,.3);hav('football',-5.6,3.4,0,0,1);hav('vintage_suitcase',gx0+.40,-2.2,.92,1.4,.9);champagne(gx0+.42,-3.0,.92,1.)
    cu=bpy.data.curves.new('neon-v','FONT');cu.body='VITA';cu.font=bpy.data.fonts.load('/root/ph/fonts/DejaVuSans.ttf');cu.size=1.15;cu.fill_mode='NONE';cu.bevel_depth=.016;cu.align_x='CENTER';NV=mat('neon-v',(0,0,0),1,emit=(1,.42,.20),es=16);NV['gardec']=1;cu.materials.append(NV);o=obj('neon-txt',cu);o.location=(-1.2,gy0+.11,1.42);o.rotation_euler=(pi/2,0,pi);o.data.space_character=1.25;bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));me.materials.clear();me.materials.append(NV);n=obj('neon-vita',me);n.matrix_world=o.matrix_world.copy();bpy.data.objects.remove(o)
    area('neon-vl',(-1.2,gy0+.25,1.8),(-pi/2,0,0),4,.7,22).data.color=(1,.42,.20);kh('SheenWoodLeatherSofa',0,0,0) if 0 else None;put('chair.lounge-midcentury',5.4,2.6,0,-2.3+pi);hav('modern_coffee_table_01',4.6,3.3,0,.4,.8);journal('g',4.6,3.3,.32,.6,'LE PONT|TIENT TOUJOURS','La circulation reprend sur Brooklyn Bridge.',D+'une.png',.28,.38);pot(6.4,3.8,.5,.24,NOI);hav('pachira_aquatica_01',6.4,3.8,.42,.3,1.05,keep=[0])
    for o in tout()-av:
        if o.parent is None:o.location.z+=Z
def helico(x,y,z,rz):
    e=grp('helico',x,y,z,rz);CO=mat('he-coque',(.006,.007,.009),.10,.3,coat=1);VE=mat('he-verre',(.004,.006,.008),.02,coat=1)
    # fuselage : sections (position, demi-largeur, bas, haut, exposant)
    SE=[(-2.15,.02,.95,1.0,2),(-2.05,.22,.72,1.12,2.2),(-1.7,.52,.50,1.42,2.4),(-1.1,.76,.40,1.86,2.6),(-.3,.86,.36,2.06,2.8),(.6,.86,.38,2.10,2.8),(1.4,.74,.50,2.08,2.6),(2.1,.50,.86,1.98,2.4),(2.8,.26,1.22,1.86,2.2),(4.2,.17,1.42,1.80,2),(5.6,.12,1.58,1.84,2),(6.3,.07,1.66,1.84,2)]
    def F(i,j,g=0):
        k=j*(len(SE)-1);q=min(len(SE)-2,int(k));t=k-q;t=t*t*(3-2*t)*.35+t*.65;A=[SE[q][m]+(SE[q+1][m]-SE[q][m])*t for m in range(5)];a=2*pi*i;c,s=math.cos(a),math.sin(a);n=A[4];d=(abs(c)**n+abs(s)**n)**(-1/n);return ((A[1]+g)*c*d,A[0],(A[2]+A[3])/2+((A[3]-A[2])/2+g)*s*d)
    par(e,surf('he-corps',F,96,120,CO,cu=True))
    def V(i,j):p=F(.07+.36*i if 1 else i,.10+.27*j,.006);return p
    par(e,surf('he-pare',V,48,40,VE));
    for s_ in(0,1):
        par(e,surf('he-vitre',lambda i,j,s_=s_:F((.03+.115*i) if s_ else (.355+.115*i),.375+.085*j,.006),20,16,VE),surf('he-vitre',lambda i,j,s_=s_:F((.03+.115*i) if s_ else (.355+.115*i),.47+.075*j,.006),20,16,VE))
    par(e,surf('he-filet',lambda i,j:F(i,.24+.46*0+.004*j,.004),4,2,CO,cu=True));[par(e,surf('he-filet',lambda i,j,b=b:F(b+.008*i,.16+.80*j,.004),2,120,GOL)) for b in(-.012,.504)]
    par(e,lathe('he-mat',[(.10,0),(.07,.20),(.05,.34),(0,.36)],NOI,(0,.25,2.05),24),lathe('he-moyeu',[(0,0),(.17,.01),(.17,.07),(0,.10)],CHR,(0,.25,2.36),28))
    for k in range(4):o=par(e,box('he-pale',.15,4.7,-.09,.09,-.006,.012,NOI,.004));o.location=(0,.25,2.42);o.rotation_euler=(0,.012,k*pi/2+.42)
    par(e,box('he-derive',-.03,.03,5.6,6.35,1.0,2.75,CO,.02),box('he-stab',-.75,.75,5.2,5.5,1.70,1.74,CO,.01));o=par(e,lathe('he-fen',[(.34,-.04),(.38,0),(.34,.04)],CHR,(0,6.0,1.72),40));o.rotation_euler=(0,pi/2,0)
    for k in range(5):o=par(e,box('he-pal2',-.004,.004,.03,.32,-.03,.03,CHR));o.location=(.05,6.0,1.72);o.rotation_euler=(k*2*pi/5,0,0)
    for s_ in(-1,1):par(e,tubep('he-patin',[(s_*.95,-1.75,.16),(s_*.95,-1.60,.05),(s_*.95,-1.2,.04),(s_*.95,0,.04),(s_*.95,1.5,.04),(s_*.95,1.7,.05)],.045,CHR),tubep('he-jambe',[(s_*.50,-.75,.50),(s_*.80,-.75,.34),(s_*.95,-.75,.05)],.035,CHR),tubep('he-jambe',[(s_*.50,.85,.50),(s_*.80,.85,.34),(s_*.95,.85,.05)],.035,CHR));par(e,lathe('neon-nav',[(0,0),(.03,.01),(.03,.05),(0,.06)],mat('nav%d'%s_,(0,0,0),1,emit=((1,.03,.02) if s_<0 else (.03,1,.12)),es=22),(s_*.75,5.35,1.74),14))
    return e
def toit():
    Z=8.1;av=tout();cx_,cy_,R_=-1.2,-2.0,6.4;AS=fin('floor.concrete',2.4,tint=(.20,.20,.21),rmul=.75,nor=.8);SO=fin('floor.concrete',3.,tint=(.30,.285,.27),rmul=.9,nor=.6)
    box('r-dalle',-9.5,7.6,-10.6,5.6,-.55,-.34,SO);lathe('r-pad',[(0,0),(R_,0),(R_,-.34),(0,-.34)],AS,(cx_,cy_,0),96,False);PB_=mat('r-blanc',(.62,.61,.58),.6);PJ=mat('r-jaune',(.62,.40,.05),.6)
    lathe('r-cercle',[(R_-.55,.004),(R_-.38,.004)],PJ,(cx_,cy_,0),128);lathe('r-cercle',[(3.35,.004),(3.62,.004)],PB_,(cx_,cy_,0),128)
    for q in((-1.15,-.72,-1.55,1.55),(.72,1.15,-1.55,1.55),(-.72,.72,-.2,.2)):box('r-h',cx_+q[0],cx_+q[1],cy_+q[2],cy_+q[3],.0,.005,PB_)
    lathe('r-bord',[(R_-.02,.0),(R_+.05,.0),(R_+.05,-.10),(R_,-.12)],BLK,(cx_,cy_,0),96);
    for k in range(24):a=2*pi*k/24;lathe('r-feu',[(.0,.07),(.045,.06),(.06,0)],mat('neon-r',(0,0,0),1,emit=(1,.86,.60),es=20) if 'neon-r' not in bpy.data.materials else bpy.data.materials['neon-r'],(cx_+(R_-.17)*math.cos(a),cy_+(R_-.17)*math.sin(a),.0),16);(pt('r-feu-l',(cx_+(R_-.17)*math.cos(a),cy_+(R_-.17)*math.sin(a),.22),4.5,.03).__setattr__('visible_glossy',False) if k%2==0 else None)
    lathe('r-led',[(R_+.02,-.30),(R_+.02,-.24)],mat('neon-rl',(0,0,0),1,emit=(1,.60,.28),es=5),(cx_,cy_,0),96)
    helico(cx_,cy_,.0,math.radians(-28))
    # édicule de l'ascenseur, marches, garde-corps de verre
    box('r-edic',1.45,2.95,-10.4,-8.9,-.34,2.45,PLA) if 0 else None;ex=(3.2,4.16);y=-9.4;ST_=fin('wall.stone',1.8,tint=(.34,.31,.28));
    for a,b,z0,z1 in((ex[0]-.5,ex[0]-.09,-.34,2.6),(ex[1]+.09,ex[1]+.5,-.34,2.6),(ex[0]-.09,ex[1]+.09,2.07,2.6)):box('r-edic',a,b,y-.1,y,z0,z1,ST_)
    box('r-edic',ex[0]-.5,ex[0]-.4,y-1.6,y,-.34,2.6,ST_);box('r-edic',ex[1]+.4,ex[1]+.5,y-1.6,y,-.34,2.6,ST_);box('r-edic-t',ex[0]-.6,ex[1]+.6,y-1.7,y+.6,2.6,2.72,BLK,.01);ascenseur(ex,y+.01,-.34,1);spot('r-ed-l',(3.68,y+.45,2.55),(3.68,y+.3,-.3),60,95)
    for i in range(2):box('r-marche',2.6,4.4,-6.6+0*i-.35*i,-6.2-.35*i,-.34,-.115-.11*i,SO,.01) if 0 else None
    G_=[(-9.4,-10.5),(7.5,-10.5),(7.5,5.5),(-9.4,5.5)]
    for i in range(4):
        a,b=G_[i],G_[(i+1)%4];VITR.append(dict(o=(a[0],a[1],Z-.30),u=(b[0]-a[0],b[1]-a[1],0),v=(0,0,1.05)));tub((a[0],a[1],.72),(b[0],b[1],.72),.02,BRS,12);n=6
        for k in range(n):t=k/n;x,yy=a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t;box('r-poteau',x-.02,x+.02,yy-.02,yy+.02,-.34,.72,BLK)
    # manche à air, mât aux feux rouges, deux fauteuils et une table devant la ville
    lathe('r-mat',[(.05,-.34),(.035,4.6),(0,4.6)],CHR,(-8.6,4.6,0),16);surf('r-manche',lambda i,j:(-8.6-.12-1.5*j,4.6+(.20-.10*j)*math.cos(2*pi*i),4.35-.25*j*j+(.20-.10*j)*math.sin(2*pi*i)),24,12,mat('manche',(.70,.16,.03),.7),cu=True);lathe('neon-ro',[(0,0),(.06,.02),(.06,.10),(0,.13)],mat('nav-r',(0,0,0),1,emit=(1,.03,.02),es=30),(-8.6,4.6,4.62),20)
    put('chair.lounge-midcentury',5.0,3.4,-.34,pi+.5);put('chair.lounge-midcentury',6.4,3.7,-.34,pi-.3);lathe('gueridon',[(0,0),(.17,0),(.17,.02),(.045,.05),(.035,.40),(.05,.43),(0,.43)],BRS,(5.75,4.2,-.34),40);lathe('gueridon-d',[(0,.43),(.30,.43),(.31,.445),(.30,.46),(0,.46)],MAR,(5.75,4.2,-.34),72);coupe(5.68,4.15,.12);coupe(5.85,4.26,.12);hav('binoculars',5.6,4.32,.12,.6,.9)
    for x,yy in((-9.0,-10.1),(7.1,-10.1),(7.1,1.0),(-9.0,-3)):pot(x,yy,.6,.32,NOI,-.34);put('plant.floor-tall',x,yy,.10,x,1.6,tint=(.36,.42,.33),sat=.62) if 0 else hav('pachira_aquatica_01',x,yy,.18,x,1.1,keep=[0])
    for a in(.6,2.2,3.9,5.5):spot('r-proj',(cx_+7.0*math.cos(a),cy_+7.0*math.sin(a),.25),(cx_,cy_,1.0),190,60).data.color=(1,.88,.72)
    area('r-amb',(5.7,3.2,3.2),(0,0,0),1.4,1.4,26).visible_glossy=False
    for o in tout()-av:
        if o.parent is None:o.location.z+=Z
if 'garage' in BLOCS:garage()
if 'toit' in BLOCS:toit()
