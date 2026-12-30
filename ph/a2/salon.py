# ---------- la pièce ----------
LQ=mat('laque',(.006,.006,.007),.07,coat=1);BRZ=mat('bronze',(.30,.19,.095),.30,1);IVO=mat('ivoire',(.80,.72,.58),.35,coat=.3)
def cmarble(n,base,vein,sc,w,rough):
    m=MAR.copy();m.name=n;N=m.node_tree
    for q in N.nodes:
        if q.type=='MIX':q.inputs[6].default_value=(*base,1);q.inputs[7].default_value=(*vein,1)
        if q.type=='MAPPING':q.inputs['Scale'].default_value=(sc,)*3;q.inputs['Location'].default_value=(w,w*.7,w*1.3)
        if q.type=='BSDF_PRINCIPLED':q.inputs['Roughness'].default_value=rough;q.inputs['Coat Weight'].default_value=.6;q.inputs['Coat Roughness'].default_value=.05
    return m
SOL=cmarble('sol-marbre',(.030,.024,.020),(.42,.30,.17),.75,3.1,.20)
PO=CAM=='p';YW=1.6;ZC=5.4 if PO else 3.6;XL=-5.2;XR=4.35
on=lambda p:1. if PASS in('all',p) else 0.
FI,LA,CI=on('fire'),on('lamp'),on('city')
box('sol',XL,XR,-7,YW+.2,-.1,0,SOL);TR=(3.02,XR,-6.35,-2.15)# trémie de l'escalier
box('plafond',XL,TR[0],-7,YW+.2,ZC,ZC+.115,CEI);box('plafond',TR[0],XR,-7,TR[2],ZC,ZC+.115,CEI);box('plafond',TR[0],XR,TR[3],YW+.2,ZC,ZC+.115,CEI);box('nez',TR[0]-.012,TR[0]+.004,TR[2],TR[3],ZC-.004,ZC+.22,BRS);box('nez',TR[0],XR,TR[3]-.004,TR[3]+.012,ZC-.004,ZC+.22,BRS)
PY0,PY1,PZ=-5.30,-2.75,2.72# le passage vers la bibliothèque
box('gauche',XL-.22,XL,-7,PY0,0,ZC,PLA);box('gauche',XL-.22,XL,PY1,YW+.2,0,ZC,PLA);box('gauche',XL-.22,XL,PY0,PY1,PZ,ZC,PLA);box('droite',XR,XR+.1,-7,YW+.2,0,ZC+3,WAL);box('fond',XL,XR,-7.1,-7,0,ZC,PLA)
# baies vitrées : acier noir
XW=1.05 if PO else 1.25
WL=XL if PO else -3.72;MU=(-5.17,-2.95,-.95,1.02) if PO else (-3.69,-2.06,-.42,1.22)
for x in MU:
    box('montant',x-.028,x+.028,YW-.07,YW+.07,0,ZC,BLK,.004)
    box('filet',x-.006,x+.006,YW-.074,YW-.066,0,ZC,BRZ)
for z0,z1 in((0,.10),(ZC-.10,ZC)):box('rail',WL,XW,YW-.07,YW+.07,z0,z1,BLK,.004)
g=bpy.data.materials.new('vitre');g.use_nodes=True;N=g.node_tree;N.nodes.clear();o_=N.nodes.new('ShaderNodeOutputMaterial');mx=N.nodes.new('ShaderNodeMixShader');fr=N.nodes.new('ShaderNodeFresnel');fr.inputs[0].default_value=1.45;tr=N.nodes.new('ShaderNodeBsdfTransparent');gl=N.nodes.new('ShaderNodeBsdfGlossy');gl.inputs['Roughness'].default_value=.0;gl.inputs['Color'].default_value=(1.3,1.3,1.3,1);kf=N.nodes.new('ShaderNodeMath');kf.operation='MULTIPLY';kf.inputs[1].default_value=.45;N.links.new(fr.outputs[0],kf.inputs[0]);N.links.new(kf.outputs[0],mx.inputs[0]);N.links.new(tr.outputs[0],mx.inputs[1]);N.links.new(gl.outputs[0],mx.inputs[2]);N.links.new(mx.outputs[0],o_.inputs[0])
d=bpy.data.meshes.new('vitre');d.from_pydata([(WL,YW,0),(XW,YW,0),(XW,YW,ZC),(WL,YW,ZC)],[],[(0,1,2,3)]);d.materials.append(g);VT=obj('vitre',d)
# corniche : une bande abaissée en lames de noyer, une ligne de lumière cachée derrière
ZB=ZC-.20;YB=.62;WN=fin('wall.walnut',1.1,tint=(.42,.30,.22),rot=pi/2,rmul=.55)
box('caisson',XL,XR,YB+.11,YW+.2,ZB+.03,ZC,BLK);box('rive',XL,XR,YB,YB+.035,ZB-.012,ZB+.075,BRZ,.004)
n_=int((XR-XL)/.075)
for i in range(n_):box('lame',XL+i*.075,XL+i*.075+.046,YB+.035,YW-.075,ZB,ZB+.045,WN,.003)
box('led-corniche',XL,XR,YB+.048,YB+.064,ZB+.070,ZB+.084,mat('ledc',(0,0,0),1,emit=(1,.96,.9),es=30*LA))
# joints de laiton dans le marbre du sol
for x in(-4.6,-3.2,-1.8,-.4,1.0,2.4,3.8):box('joint',x-.004,x+.004,-7,YW-.07,0,.0008,BRS)
for y in(-5,-3.6,-2.2,-.8,.6):box('joint',XL,XR,y-.004,y+.004,0,.0008,BRS)
# cheminée : marbre noir du sol au plafond
C0,C1,F0,F1=(1.05,2.92,1.33,2.55) if PO else (1.25,3.50,1.52,3.22);Z0,Z1=.40,(1.28 if PO else 1.32);YF=.92
box('filet-g',C0-.006,C0+.004,YF-.006,YF+.012,.345,ZB,BRS);box('filet-d',C1-.004,C1+.006,YF-.006,YF+.012,.345,ZB,BRS);box('jambe',C0,F0,YF,YW,0,ZC,MAR);box('jambe',F1,C1,YF,YW,0,ZC,MAR);box('bas',F0,F1,YF,YW,0,Z0,MAR);box('haut',F0,F1,YF,YW,Z1,ZC,MAR)
BRI=fin('wall.brick-red',1.0,tint=(.030,.024,.022),sat=.45,nor=1.4)
box('foyer-fond',F0,F1,YW-.10,YW-.05,Z0,Z1,BRI);box('foyer-g',F0-.01,F0+.015,YF+.02,YW-.05,Z0,Z1,BRI);box('foyer-d',F1-.015,F1+.01,YF+.02,YW-.05,Z0,Z1,BRI);box('foyer-sol',F0,F1,YF+.01,YW-.05,Z0,Z0+.012,mat('suie',(.02,.018,.016),.9))
t=.022
for a in((F0-t,F0,Z0-t,Z1+t),(F1,F1+t,Z0-t,Z1+t),(F0,F1,Z1,Z1+t),(F0,F1,Z0-t,Z0)):box('cadre',a[0],a[1],YF-.012,YF+.06,a[2],a[3],BRS,.003)
box('dalle',C0-.45,XR,.50,YF+.03,.27,.345,MAR,.006);box('socle',C0-.35,XR,.60,YF,0,.27,mat('ombre',(.015,.015,.016),.6))
# bûches
def log(x,y,z,r,l,rot,tilt=0,em=1.):
    v=[];f=[];se=22;ri=14;ox=random.random()*50
    from mathutils import noise
    for i in range(ri+1):
        for j in range(se):
            a=2*pi*j/se;u=i/ri-.5;q=r*(1+.16*noise.noise((u*5+ox,math.cos(a)*1.6,math.sin(a)*1.6))+.07*noise.noise((u*16+ox,math.cos(a)*5,math.sin(a)*5)));v.append((u*l,q*math.cos(a),q*math.sin(a)))
    for i in range(ri):
        for j in range(se):a=i*se+j;b=i*se+(j+1)%se;f.append((a,b,b+se,a+se))
    f.append(tuple(range(se))[::-1]);f.append(tuple(range(ri*se,ri*se+se)))
    d=bpy.data.meshes.new('buche');d.from_pydata(v,[],f)
    for p in d.polygons:p.use_smooth=len(p.vertices)==4
    m=bpy.data.materials.new('braise');m.use_nodes=True;N=m.node_tree;P=N.nodes['Principled BSDF'];P.inputs['Base Color'].default_value=(.012,.009,.007,1);P.inputs['Roughness'].default_value=.95
    if em:
        tc=N.nodes.new('ShaderNodeTexCoord');n=N.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=13;n.inputs['Detail'].default_value=7;N.links.new(tc.outputs['Object'],n.inputs['Vector']);k=N.nodes.new('ShaderNodeMapRange');k.inputs['From Min'].default_value=.54;k.inputs['From Max'].default_value=.72;N.links.new(n.outputs['Fac'],k.inputs[0]);P.inputs['Emission Color'].default_value=(1,.75,.6,1);w=N.nodes.new('ShaderNodeMath');w.operation='MULTIPLY';w.inputs[1].default_value=1.1*FI*em;N.links.new(k.outputs[0],w.inputs[0]);N.links.new(w.outputs[0],P.inputs['Emission Strength'])
    d.materials.append(m);o=obj('buche',d);o.location=(x,y,z);o.rotation_euler=(0,tilt,rot);return o
fx=(F0+F1)/2
LS=.86 if PO else 1
log(fx-.14*LS,1.15,Z0+.09,.070,.86*LS,.10);log(fx+.18*LS,1.31,Z0+.09,.074,.84*LS,-.16);log(fx+.02,1.22,Z0+.225,.064,.78,.32,.10);log(fx-.05,1.27,Z0+.33,.052,.60,-.5,-.14)
for i in range(26):log(fx+(random.uniform(-.40,.40) if PO else random.uniform(-.46,.46)),random.uniform(1.08,1.36),Z0+.022,random.uniform(.012,.026),random.uniform(.03,.07),random.uniform(0,3),0,1.5)
# niche : bibliothèque
NB=fin('wall.walnut',1.2,tint=(.34,.27,.23),rot=pi/2,rmul=.7)
box('niche',C1,XR,YW-.03,YW+.1,0,ZC,NB)
SH=[.345,.98,1.50,2.02,2.54]
for z in SH[1:]:box('etagere',C1,XR,YW-.40,YW-.02,z-.035,z,NB,.003)
LED=mat('led',(0,0,0),.5,emit=(1,1,1),es=7*LA)
for z in SH[1:]:box('led',C1+.02,XR-.02,YW-.06,YW-.045,z-.05,z-.036,LED)
# bois rangé
BK=mat('ecorce',(.09,.06,.042),.95);EN=fin('timber.grey-oak',.25,tint=(.75,.60,.45))
random.seed(5)
for r_ in range(5):
    for c in range(7-(r_%2)):
        ra=random.uniform(.050,.062);x=C1+.075+c*.122+(r_%2)*.06;z=.345+.06+r_*.106
        if x>XR-.05 or z>.9:continue
        o=lathe('rondin',[(ra,-.19),(ra,.19)],BK,(x,YW-.23,z),20);o.rotation_euler=(pi/2,0,random.random()*6);o=lathe('bout',[(0,0),(ra,0)],EN,(x,YW-.421,z),20,False);o.rotation_euler=(pi/2,0,0)
put('decor.books',C1+.31,YW-.20,SH[1],pi,1.0);put('decor.vase-ceramic',XR-.16,YW-.2,SH[1],0,.85,tint=(.5,.45,.42))
put('decor.books',XR-.32,YW-.20,SH[3],pi,1.0);put('decor.vase-tall',C1+.16,YW-.2,SH[3],.4,.95,tint=(.25,.25,.27));put('decor.vase-brass',C1+.62,YW-.2,SH[4],0,.8);put('decor.books',C1+.25,YW-.20,SH[4],pi,.85)
# vieille radio, cadran allumé
RX,RZ=C1+.42,SH[2];WO=fin('wall.walnut',.8,tint=(.62,.36,.22),rmul=.45);box('radio',RX-.25,RX+.25,YW-.36,YW-.14,RZ,RZ+.27,WO,.03);box('tissu',RX-.21,RX+.04,YW-.366,YW-.35,RZ+.045,RZ+.225,fin('fabric.linen',.12,tint=(.75,.52,.28),sat=.25),.006);box('cadran',RX+.075,RX+.21,YW-.366,YW-.35,RZ+.135,RZ+.215,mat('cadran',(.6,.45,.25),.4,emit=(1,.78,.42),es=2.4*LA),.004)
for x in(RX+.105,RX+.18):o=lathe('bouton',[(0,.022),(.017,.022),(.021,.016),(.021,0)],BRS,(x,YW-.36,RZ+.08),24);o.rotation_euler=(pi/2,0,0)
if not PO:
    G0,G1,GJ=XL,-4.02,WL
    box('montant-noyer',G1,GJ,1.0,YW+.1,0,ZC,NB)
    for i in range(9):o=lathe('jonc',[(.0165,0),(.0165,ZB)],NB,(G1+.018+i*.0335,1.0,0),14)
    box('fil',G1-.004,G1+.006,.974,.99,0,ZB,BRS);box('fil',GJ-.008,GJ+.002,.974,.99,0,ZB,BRS);box('niche-g',G0,G1,YW-.03,YW+.1,0,ZC,NB)
    SG=[.62,1.14,1.66,2.18,2.70];box('bahut',G0,G1,YW-.50,YW-.02,.0,.60,LQ,.006);box('bahut-dessus',G0,G1,YW-.52,YW-.02,.60,.625,MAR,.004)
    for i in(0,1):box('poignee',G1-.30-i*.44,G1-.292-i*.44,YW-.512,YW-.50,.22,.42,BRS,.002)
    for z in SG[1:]:box('etagere-g',G0,G1,YW-.40,YW-.02,z-.035,z,NB,.003);box('chant',G0,G1,YW-.404,YW-.398,z-.035,z,BRS);box('led-g',G0,G1-.02,YW-.06,YW-.045,z-.05,z-.036,LED)
    put('decor.vase-brass',-4.22,YW-.24,SG[0],0,1.15);put('decor.books',-4.58,YW-.22,SG[0],pi,1.1)
    put('decor.books',-4.26,YW-.20,SG[1],pi,1.0);put('decor.vase-ceramic',-4.62,YW-.22,SG[1],0,.95,tint=(.4,.38,.36))
    # globe de laiton
    lathe('globe-pied',[(0,0),(.07,0),(.07,.012),(.012,.02),(.010,.07),(0,.07)],BRS,(-4.60,YW-.23,SG[2]));q=lathe('globe',[(.115*math.sin(a*pi/20),-.115*math.cos(a*pi/20)) for a in range(21)],mat('globe',(.055,.075,.10),.22,coat=.6),(-4.60,YW-.23,SG[2]+.195),40)
    for a_ in(0,pi/2):o=lathe('meridien',[(.126,-.004),(.132,-.004),(.132,.004),(.126,.004),(.126,-.004)],BRS,(-4.60,YW-.23,SG[2]+.195),48);o.rotation_euler=(pi/2,.4,a_)
    put('decor.books',-4.24,YW-.20,SG[2],pi,.95)
    put('decor.vase-tall',-4.24,YW-.22,SG[3],.4,.95,tint=(.25,.25,.27));put('decor.books',-4.60,YW-.20,SG[3],pi,1.0)
    # anneaux de marbre : une sculpture
    for k,(ra,yy) in enumerate(((.10,0),(.065,.02))):
        o=lathe('anneau',[(ra+.024*math.cos(a*pi/8),.024*math.sin(a*pi/8)) for a in range(17)],IVO,(-4.26+k*.02,YW-.24+yy,SG[4]+.125-k*.03),48);o.rotation_euler=(pi/2,0,.5+k*.9)
    put('decor.books',-4.60,YW-.20,SG[4],pi,.9)
# ---------- meubles ----------
RUG=fin('floor.carpet-wool',.9,tint=(1.02,.93,.80),sat=.42,nor=2.2);RX0,RX1,RY0,RY1=(-2.2,1.75,-3.9,-.1) if PO else (-3.25,1.62,-3.7,-.12);box('tapis',RX0,RX1,RY0,RY1,0,.018,RUG,.006)
RB=fin('floor.carpet-wool',.9,tint=(.46,.35,.25),sat=.7,nor=1.6);zr=(.0178,.0194)
def cadre(k,e,st=0):# filet à redans
    a,b,c,d=RX0+k,RX1-k,RY0+k,RY1-k
    if not st:
        for q in((a,b,c,c+e),(a,b,d-e,d),(a,a+e,c,d),(b-e,b,c,d)):box('filet-tapis',*q,*zr,RB)
        return
    for q in((a+st,b-st,c,c+e),(a+st,b-st,d-e,d),(a,a+e,c+st,d-st),(b-e,b,c+st,d-st)):box('filet-tapis',*q,*zr,RB)
    for x_,sx_ in((a,1),(b,-1)):
        for y_,sy_ in((c,1),(d,-1)):
            X_=sorted((x_,x_+sx_*(st+e)));Y_=sorted((y_+sy_*st,y_+sy_*(st+e)));box('filet-tapis',*X_,*Y_,*zr,RB);X_=sorted((x_+sx_*st,x_+sx_*(st+e)));Y_=sorted((y_,y_+sy_*(st+e)));box('filet-tapis',*X_,*Y_,*zr,RB)
cadre(.10,.05);cadre(.20,.014);cadre(.30,.022,.16);cadre(.37,.010,.16);cadre(.44,.010,.16)
cx,cy,ph_=(.13,-.95,1.02) if PO else (-.05,-.72,.98);put('chair.lounge-midcentury',cx,cy,.016,ph_+pi);dx_,dy_=math.sin(ph_),-math.cos(ph_)
PO or put('ottoman.round',cx+dx_*1.02,cy+dy_*(.92 if PO else 1.02),.016,ph_+pi/2,.80,tint=(1.5,.92,.62))
PO or exec(open('/root/ph/grand.py').read())
exec(open('/root/ph/sofa.py').read())
if PO:# téléphone : un pouf en bouclette, un plaid plié dessus
    ox_,oy_=cx+dx_*1.02,cy+dy_*.92;PF=obj('pouf',None);PF.location=(ox_,oy_,.016);PF.rotation_euler=(0,0,ph_+.25)
    for o in(mou('pouf',-.36,.36,-.30,.30,.03,.42,BOU,.15,.03,4),mou('plaid-plie',-.27,.17,-.19,.19,.425,.462,PLD,.016,.006,5),mou('plaid-plie2',-.265,.165,-.185,.185,.458,.492,PLD,.015,.006,6)):o.parent=PF
if not PO:
    CN=canape(-2.42,-1.42,-.42)
    for o in plaid([(.53,.33),(.525,.47),(.50,.50),(.30,.507),(.05,.507),(-.12,.52),(-.20,.62),(-.235,.80),(-.27,.895),(-.33,.905),(-.44,.86),(-.50,.70),(-.505,.45)],.52,PLD,2):o.parent=CN;o.location=(0,.36,0)
TX,TY=(1.02,-2.62) if PO else (-1.02,-2.22);exec(open('/root/ph/table.py').read())
# livres posés à plat, tasse
def book(x,y,z,w,h,t,rot,c):
    o=box('livre',-w/2,w/2,-h/2,h/2,0,t,mat('couv',c,.55),.002);p=box('pages',-w/2+.004,w/2+.001,-h/2+.004,h/2-.004,.003,t-.003,mat('pages',(.72,.66,.55),.9))
    for q in(o,p):q.location=(x,y,z);q.rotation_euler=(0,0,rot)
    return z+t
TT=.416;z=book(TX-.33,TY+.16,TT,.21,.29,.030,.3,(.10,.13,.17));z=book(TX-.32,TY+.15,z,.19,.26,.024,.05,(.36,.12,.07));book(TX-.33,TY+.16,z,.17,.24,.02,.5,(.45,.36,.22))
POR=mat('porcelaine',(.75,.72,.66),.18,coat=.4)
def cup(x,y,z,s=1):
    lathe('soucoupe',[(0,.004),(.03,.004),(.07,.014),(.072,.018),(.03,.009),(0,.009)],POR,(x,y,z)).scale=(s,)*3;lathe('tasse',[(0,.010),(.022,.010),(.036,.032),(.041,.066),(.038,.066),(.033,.034),(.02,.016),(0,.016)],POR,(x,y,z)).scale=(s,)*3;lathe('the',[(0,.056),(.038,.056)],mat('the',(.09,.03,.01),.05),(x,y,z)).scale=(s,)*3
cup(TX+.36,TY+.10,TT)
# guéridon : lampe, tasse, livre
sx,sy=(.60,.42) if PO else (-.98,-.30);put('table.side-tall',sx,sy,.016,.2,.86);TZ=.016+.76*.86
lathe('pied',[(0,0),(.072,0),(.075,.012),(.03,.022),(.012,.05),(.011,.16),(.026,.185),(.026,.20),(.010,.22),(.009,.30)],BRS,(sx-.03,sy+.04,TZ))
sh=bpy.data.materials.new('abat');sh.use_nodes=True;P=sh.node_tree.nodes['Principled BSDF'];P.inputs['Base Color'].default_value=(.75,.66,.52,1);P.inputs['Roughness'].default_value=.9;P.inputs['Emission Color'].default_value=(1,.92,.8,1);P.inputs['Emission Strength'].default_value=1.5*LA
lathe('abat-jour',[(.150,.26),(.098,.46)],sh,(sx-.03,sy+.04,TZ));lathe('haut-abat',[(.0,.455),(.096,.455)],sh,(sx-.03,sy+.04,TZ))
cup(sx+.10,sy-.08,TZ,.9)
# lampadaire
LX,LY=-4.72,-2.15
lathe('pied2',[(0,0),(.15,0),(.15,.015),(.012,.022),(.010,1.34),(0,1.34)],BRS,(LX,LY,0));lathe('abat2',[(.20,1.30),(.135,1.62)],sh,(LX,LY,0))
# lunette astronomique en laiton
tx,ty=(-.42,.72) if PO else (-1.62,.86)
def tube(p,q,r,m,r2=None):
    p,q=Vector(p),Vector(q);dv=q-p;o=lathe('tube',[(0,0),(r,0),(r2 or r,dv.length),(0,dv.length)],m,p,28);o.rotation_mode='QUATERNION';o.rotation_quaternion=dv.to_track_quat('Z','Y');return o
hub=Vector((tx,ty,1.18));WD=fin('wall.walnut',.6,tint=(.5,.3,.2),rmul=.5)
for a in(.3,2.4,4.5):tube(hub-Vector((0,0,.06)),(tx+.42*math.cos(a),ty+.42*math.sin(a),0),.016,WD,.011)
dv=Vector((.30,.78,.27)).normalized();tube(hub-dv*.42,hub+dv*.50,.036,BRS,.042);tube(hub+dv*.50,hub+dv*.60,.050,BRS);tube(hub-dv*.42,hub-dv*.54,.022,BRS);tube(hub-dv*.54,hub-dv*.60,.028,BLK);tube(hub-Vector((0,0,.10)),hub,.022,BRS)
PO or put('plant.floor-02',.60,.98,0,2.1,1.35,tint=(.6,.66,.55))
# bougies sur la dalle
WX=mat('cire',(.82,.74,.60),.5,emit=(1,.72,.4),es=.25*LA);FLM=mat('fl',(0,0,0),1,emit=(1,.82,.5),es=90*LA)
for x,y,h in((1.02,.70,.16),(1.14,.62,.10),(.94,.60,.07)):lathe('bougie',[(0,0),(.034,0),(.034,h),(.026,h-.006),(0,h-.006)],WX,(x,y,.345));lathe('fl',[(0,0),(.005,.008),(.0055,.016),(0,.036)],FLM,(x,y,.345+h),12)
# lustre : trois anneaux de laiton, la lumière à l'intérieur
SU=((-.18,-.20,3.45),) if PO else ((-1.62,-1.0,2.62),)
RG=((.46,0,.05,-.03),(.33,.17,-.10,.07),(.21,.31,.12,.05)) if PO else ((.60,0,.05,-.03),(.43,.15,-.09,.07),(.27,.28,.11,.06))
LR=mat('led-anneau',(0,0,0),1,emit=(1,.93,.8),es=17*LA)
for x,y,z in SU:
    for ra,dz,a_,b_ in RG:
        o=lathe('anneau-l',[(ra,-.016),(ra+.016,-.016),(ra+.016,.016),(ra,.016),(ra,-.016)],BRS,(x,y,z+dz),96,False);o.rotation_euler=(a_,b_,0);o=lathe('anneau-e',[(ra-.002,-.011),(ra-.002,.011)],LR,(x,y,z+dz),96);o.rotation_euler=(a_,b_,0)
        for k in range(3):
            t_=k*2.094+ra*5;q=Vector((ra*math.cos(t_),ra*math.sin(t_),0));q.rotate(Euler((a_,b_,0)));P0=Vector((x,y,z+dz))+q;P1=Vector((x+q.x*.12,y+q.y*.12,ZC));dv_=P1-P0;o=lathe('cable',[(.0018,0),(.0018,dv_.length)],BLK,P0,6);o.rotation_mode='QUATERNION';o.rotation_quaternion=dv_.to_track_quat('Z','Y')
    lathe('rosace',[(0,-.03),(.13,-.03),(.13,0)],BRS,(x,y,ZC),40)
# rideau
def curtain(x0,x1,y,m,fold=.055,per=.15):
    v=[];f=[];nx=170;nz=26
    for j in range(nz+1):
        for i in range(nx+1):
            u=i/nx;zz=j/nz;x=x0+(x1-x0)*u;p=2*pi*x/per;amp=fold*(.75+.25*math.sin(u*9+1))*(1-.25*zz);v.append((x+.012*math.sin(p*.5+zz*2),y+amp*math.sin(p+.5*math.sin(zz*3+u*7)),.012+zz*(ZC-.06)))
    for j in range(nz):
        for i in range(nx):a=j*(nx+1)+i;f.append((a,a+1,a+nx+2,a+nx+1))
    d=bpy.data.meshes.new('rideau');d.from_pydata(v,[],f);u_=d.uv_layers.new()
    for p in d.polygons:
        p.use_smooth=True
        for li in p.loop_indices:c=d.vertices[d.loops[li].vertex_index].co;u_.data[li].uv=(c.x*2,c.z)
    d.materials.append(m);return obj('rideau',d)
VEL=fin('fabric.velvet',.5,tint=(.150,.118,.105),sat=.35)
if PO:curtain(XL+.05,-4.15,YW-.20,VEL);curtain(.62,1.0,YW-.22,VEL,.045,.095)
else:curtain(-3.78,-3.36,YW-.24,VEL,.05,.105);curtain(.86,1.20,YW-.24,VEL,.05,.10)
# tableau au-dessus du canapé

# ---------- lumières ----------
def area(n,loc,rot,sx,sy,p,sp=None):
    l=bpy.data.lights.new(n,'AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=p;o=obj(n,l);o.location=loc;o.rotation_euler=rot;o.visible_camera=False
    if sp:l.spread=sp
    return o
def pt(n,loc,p,r=.05):l=bpy.data.lights.new(n,'POINT');l.energy=p;l.shadow_soft_size=r;o=obj(n,l);o.location=loc;o.visible_camera=False;return o
if FI:
    pt('feu1',(fx-.14,1.12,Z0+.36),7,.12);pt('feu2',(fx+.18,1.18,Z0+.44),6,.12);area('feu3',(fx,YF+.02,Z0+.42),(pi/2-.02,0,0),1.3,.7,190)
    m=mat('carte',(0,0,0),1,emit=(1,1,1),es=5.5)
    for x,w,h in((-.17,.17,.36),(.0,.2,.5),(.18,.17,.4)):
        d=bpy.data.meshes.new('fl');d.from_pydata([(-w/2,0,0),(w/2,0,0),(w*.32,0,h*.5),(0,0,h),(-w*.32,0,h*.5)],[],[(0,1,2,3,4)]);d.materials.append(m);o=obj('fl',d);o.location=(fx+x,1.2,Z0+.12);o.visible_camera=False;o.visible_diffuse=False
if LA:
    pt('lampe',(sx-.03,sy+.04,TZ+.36),42,.035);pt('lampe2',(LX,LY,1.47),34,.04)
    for x,y,z in SU:
        for ra,dz,a_,b_ in RG:
            for k in range(6):pt('anneau',(x+(ra-.05)*math.cos(k*1.047),y+(ra-.05)*math.sin(k*1.047),z+dz),40*ra/6,.05).visible_glossy=False
    for x_ in((.80,) if PO else (-3.57,1.03)):area('rideau',(x_,.80,ZB-.02),(.62,0,0),.35,.06,9)
    pt('bg',(1.02,.60,.56),1.1,.02);area('niche',(3.9,YW-.44,2.9),(.5,0,0),.7,.2,5)
    for x in((1.50,2.38) if PO else (1.85,2.90,-3.90)):
        l=bpy.data.lights.new('spot','SPOT');l.energy=62;l.spot_size=1.15;l.energy=62 if x>0 else 34;l.spot_blend=.9;l.shadow_soft_size=.03;o=obj('spot',l);o.location=(x,YF-.20,ZB-.03);o.rotation_euler=(.12,0,0);o.visible_camera=False
if LA and PO:area('pouf',(.75,-2.0,2.9),(.05,.08,0),.6,.6,17)
if LA and not PO:
    area('canape',(-1.75,-1.75,2.7),(-.18,-.22,0),.5,.5,16)
if LA and not PO:# dans la caisse du piano : la fonte dorée se reflète dans le couvercle
    for u,v in((.75,.55),(1.35,.42)):l=pt('interieur',(0,0,0),4.2,.05);l.parent=G;l.location=W3(u,v,1.16);l.visible_glossy=False
if CI:
    for x in((-4.1,-2.,.17) if PO else (-2.9,-1.25,.4)):area('ville',(x,YW+.55,1.75),(-pi/2,0,0),2.1 if PO else 1.6,3.4,26)
    area('eau',(-2,YW+.5,.1),(-pi/2-.7,0,0),6,.8,10)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[1].default_value=0
VT.visible_shadow=False;VT.visible_diffuse=False;VT.visible_glossy=False;VT.visible_transmission=False
