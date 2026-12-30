# chezmoi.py : chez Gabriel Leplingard. Le nom de la maison, le personnel, les objets en plus (étages 51 et 52, garage)
if 'cuisinier' not in globals():exec(open(D+'gens.py').read())
if 'plaque' not in globals():
    s_=open(D+'sous.py').read();exec(s_[s_.index("FT_=lambda"):s_.index("# =============================================================== le club")])
def immat(E):
    # plaques d'immatriculation, posées sur la carrosserie
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();im=PI.new('RGB',(1040,220),(232,230,222));q=PD.Draw(im);q.rounded_rectangle((8,8,1031,211),22,outline=(20,30,80),width=8);q.text((520,30),'NEW YORK',(20,30,80),fnt2(26),anchor='mt');q.text((520,128),'LEPLINGARD',(20,30,80),PF.truetype('/root/ph/fonts/DejaVuSans-Bold.ttf',116),anchor='mm');m=imat('immat',image('immat',im),.35)
    from mathutils.bvhtree import BVHTree;Mi=E.matrix_world.inverted();V=[];F=[]
    for o in E.children_recursive:
        if o.type=='MESH':
            k=len(V);M=Mi@o.matrix_world;V+=[M@v.co for v in o.data.vertices];F+=[tuple(i+k for i in p.vertices) for p in o.data.polygons]
    T=BVHTree.FromPolygons(V,F)
    for s_,zs in((-1,(.36,.40,.44,.32)),(1,(.62,.56,.50,.68))):
        b=None
        for z in zs:
            P=[T.ray_cast(Vector((x,s_*4,z+dz)),Vector((0,-s_,0)))[0] for x in(-.2,0,.2) for dz in(-.05,.05)]
            if all(p is not None for p in P):
                e=max(p.y*s_ for p in P);d=e-min(p.y*s_ for p in P)
                if b is None or d<b[0]:b=(d,e,z)
        if b:
            y=s_*(b[1]+.012);z=b[2];w,h=.26,.055;p=[(-w,y,z-h),(w,y,z-h),(w,y,z+h),(-w,y,z+h)] if s_<0 else [(w,y,z-h),(-w,y,z-h),(-w,y,z+h),(w,y,z+h)];o=quad('plaque-im',p,m);o.parent=E;c=box('plaque-imc',-w-.008,w+.008,*sorted((y-s_*.002,y-s_*.02)),z-h-.008,z+h+.008,NOI,.003);c.parent=E
def enveloppe(x,y,z,r):
    im=PI.new('RGB',(660,330),(226,214,190));q=PD.Draw(im);[q.text((330,yy),t,(34,28,24),fnt2(s,g),anchor='mm') for yy,t,s,g in((130,'M. Gabriel Leplingard',36,1),(185,'Le 51, dernier étage',25,0),(222,'New York',25,0))];q.rectangle((560,26,630,112),fill=(150,40,30));q.text((595,70),'51',(236,214,180),fnt2(34),anchor='mm');o=quad('enveloppe',[(-.11,-.055,0),(.11,-.055,0),(.11,.055,0),(-.11,.055,0)],imat('env',image('env',im),.8));o.location=(x,y,z);o.rotation_euler=(0,0,r);s=o.modifiers.new('e','SOLIDIFY');s.thickness=.003;s.offset=-1
LET=mat('lettre-or',(.72,.47,.20),.3,1,emit=(1,.86,.62),es=1.5)
def nain(x,y,z,r,s=.6):hav('garden_gnome',x,y,z,r,s)
def rez51():
    cuisinier(-4.12,-8.66,0,-pi/2-.10);gouvernante(3.02,-6.22,0,pi+.62)
    texte3d('nom-asc','LEPLINGARD',.115,(2.2,-6.965,2.60),pi,LET,.010,esp=1.12);spot('m-asc',(2.4,-5.3,3.55),(2.6,-6.9,1.3),130,64,.08);plaque('chez',laiton_grave(640,420,[(96,'51',96,1),(214,'Gabriel Leplingard',42,1),(284,'chez lui',30,0),(352,'Frapper. Le chat décide.',24,0)]),1.36,-6.965,1.55,.26,.171,pi,.008)
    enveloppe(-9.72,-3.62,.7745,1.2);enveloppe(-9.78,-3.50,.7775,1.55);hav('magnifying_glass_01',-9.95,-3.22,.774,1.1,1.).__setattr__('rotation_euler',(pi/2*0,pi/2*0,1.1)) if 0 else hav('seadogs_compass',-9.55,-3.72+.0,.774,.5,1.) if 0 else None
    # la gamelle de Marcel, le robot aspirateur, le nain qui observe
    GA=mat('gamelle',(.45,.035,.03),.25,coat=.8)
    for x,t in((1.02,0),(1.28,1)):lathe('gamelle',[(0,.012),(.070,.012),(.085,.045),(.092,.045),(.105,0),(0,0)],GA,(x,-8.42,0),40);lathe('gamelle-c',[(0,.034),(.078,.034)],mat('croq',(.16,.075,.03),.9) if not t else mat('eau-g',(.25,.35,.40),.03,coat=1),(x,-8.42,0),32)
    plaque('marcel',laiton_grave(420,130,[(66,'MARCEL',62,1)]),1.15,-8.26+.0,.26,.20,.062,pi if 0 else 0,.006) if 0 else None;im=PI.new('RGB',(620,300),(38,14,16));q=PD.Draw(im);q.rectangle((14,14,605,285),outline=(190,150,90),width=4);q.text((310,150),'MARCEL',(214,176,110),fnt2(96),anchor='mm');o=quad('gam-tapis',[(-.31,-.15,0),(.31,-.15,0),(.31,.15,0),(-.31,.15,0)],imat('gam',image('gam',im),.95));o.location=(1.15,-8.40,.003);o.rotation_euler=(0,0,pi)
    lathe('robot',[(0,.082),(.060,.082),(.062,.076),(.150,.076),(.165,.068),(.170,.050),(.170,.015),(.150,.010),(0,.010)],LQ,(2.75,-4.55,0),56);lathe('robot-l',[(.052,.0835),(.057,.0835)],mat('rob-l',(0,0,0),1,emit=(.4,.8,1),es=3),(2.75,-4.55,0),32)
    nain(-4.98,-5.72,0,pi*.75,.62);hav('boombox',-3.30,-3.02,0,pi+.3,.75);hav('carrot_cake',-1.62,-9.90,.94,.3,1.);lathe('bougie',[(0,0),(.006,0),(.006,.055),(0,.055)],mat('cire-g',(.8,.3,.3),.5),(-1.62,-9.90,1.04),10);lathe('fl',[(0,0),(.004,.006),(.0045,.012),(0,.026)],FLM,(-1.62,-9.90,1.10),10)
    hav('WetFloorSign_01',3.45,-8.05,0,.5,1.);hav('plastic_broom',4.05,-7.62,0,pi/2,1.);hav('wicker_basket_01',3.70,-8.45,0,.3,1.1);hav('tea_set_01',2.45,-11.15,-90,0,.6) if 0 else None;hav('football',-10.9,-4.35,0,.7,1.);hav('Ukulele_01',-4.6,1.3,-90,0,1) if 0 else None;hav('vintage_oil_lamp',3.95,-1.55,-90,0,1) if 0 else None
    baskets(1.42,-6.72+.05,0,pi/2+.2);hav('modified_thermos',-4.95,-7.98-.12,.92,.6,.75)
def haut52():
    # un canard géant dans le bassin, une bouée, le nain en vacances
    d=hav('rubber_duck_toy',9.6,2.15,3.70,.6+pi,3.6,name='rubber_duck_toy');nain(8.55,2.92,3.82,-2.4,.62);hav('football',5.75,.25,3.82,1.,1.);hav('boombox',13.55,-5.55,3.82,.4,.8);hav('fishermans_hat',14.2,-1.0,-90,0,1) if 0 else None
    plaque('ch52',laiton_grave(640,300,[(92,'52',84,1),(196,'Chambre de Gabriel',40,1),(250,'dormir compte aussi comme réviser',21,0)]),1.36,-7.085 if 0 else -90,5.35,.26,.12,pi,.008);hav('american_football',-.35,1.05,3.82,.5,1.);hav('baseball_bat',1.18,-.62,-90,0,1) if 0 else None;hav('vintage_microscope',0,0,-90) if 0 else None
def garage_nom():
    v=next(o for o in bpy.data.objects if o.type=='EMPTY' and o.name.startswith('CarConcept') or o.name.startswith('voiture') and o.type=='EMPTY' and not o.parent);immat(v)
    texte3d('nom-gar','GABRIEL LEPLINGARD',.20,(-6.985,-2.3,-9.+2.35),pi/2,LET,.014,esp=1.08);plaque('gar',laiton_grave(640,260,[(80,'PLACE RÉSERVÉE',46,1),(150,'à la seule voiture de l’immeuble',26,0),(205,'(les autres prennent le métro)',22,0)]),-6.985,-2.3,-9.+2.02,.62,.25,pi/2,.008);spot('g-nom',(-5.6,-2.3,-9+3.3),(-7,-2.3,-9+2.2),60,70)
    hav('tool_cart',-5.35,-3.0,-9.,.3,.9);hav('fire_hydrant',6.3,-4.5,-9.,0,.9);nain(-6.45,.35,-9.,pi/2+.4,.7);hav('boombox',-6.6,-2.95,-9.+.92,pi/2,.8) if 0 else None;hav('modified_thermos',-6.45,-2.62,-9.+.92,.2,1.);hav('strawberry_chocolate_cake',0,0,-90) if 0 else None
if 'rez' in BLOCS:rez51()
if 'haut' in BLOCS:haut52()
if 'garage' in BLOCS:garage_nom()
