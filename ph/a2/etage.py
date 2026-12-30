# etage.py : la chambre et la terrasse
import types
ROOM=open(D+'salon.py').read()
# on reprend du salon ses matières et ses fonctions, pas ses murs
exec(ROOM[:ROOM.index("PO=CAM=='p'")]);PO=False;LA=FI=CI=1.;XL,XR,YW,ZC=-5.6,1.4,1.6,3.25
i=ROOM.index("g=bpy.data.materials.new('vitre')");exec(ROOM[i:ROOM.index("d=bpy.data.meshes.new('vitre')")])
VT=types.SimpleNamespace(data=types.SimpleNamespace(materials=[g]))
WN=fin('wall.walnut',1.1,tint=(.42,.30,.22),rot=pi/2,rmul=.55);NB=fin('wall.walnut',1.2,tint=(.34,.27,.23),rot=pi/2,rmul=.7);WO=fin('wall.walnut',.8,tint=(.62,.36,.22),rmul=.45)
def bloc(a,b):i=ROOM.index(a);exec(ROOM[i:ROOM.index(b,i)],globals())
bloc("def log(x,y,z","fx=(F0+F1)/2");bloc("def book(","TT=.416");bloc("POR=mat(","cup(TX");bloc("sh=bpy.data.materials.new('abat')","lathe('abat-jour'");bloc("def tube(","hub=");bloc("def curtain(","VEL=");bloc("def area(n","def pt(");bloc("def pt(","\n")
exec(open('/root/ph/sofa.py').read())
s_=open(D+'ajout.py').read();exec(s_[:s_.index("# ---- passage vers la bibliothèque")]);i=s_.index("def toile(");exec(s_[i:s_.index("toile('toile'")])
RUG=fin('floor.carpet-wool',.9,tint=(1.02,.93,.80),sat=.42,nor=2.2);CRE=fin('wall.plaster-white',2.2,tint=(.62,.55,.47),nor=.5);LIN=mat('lin-blanc',(.74,.69,.61),.9,sheen=.4);LIN2=bouclette('couette',(.62,.55,.46),260,.25,.0015);VEB=fin('fabric.velvet',.6,tint=(.30,.235,.19),sat=.22);BOI=fin('floor.oak-herringbone',2.3,tint=(.46,.40,.34),nor=.9,rmul=1.25,sat=.7)
# ================= la chambre =================
DY0,DY1=-2.75,.75# la porte-fenêtre vers la terrasse
box('c-sol',XL,XR,-5.4,YW,-.12,0,BOI);box('c-plafond',XL,XR,-5.4,YW,ZC,ZC+.1,CRE);box('c-sud',XL,XR,-5.5,-5.4,0,ZC,WN2);box('c-ouest',XL-.1,XL,-5.4,YW,0,ZC,CRE)
box('c-est',XR,XR+.22,-5.4,DY0,0,ZC,CRE);box('c-est',XR,XR+.22,DY1,YW+.1,0,ZC,CRE);box('c-est',XR,XR+.22,DY0,DY1,2.72,ZC,CRE)
for y in(DY0,(DY0+DY1)/2,DY1):box('montant-c',XR+.02,XR+.12,y-.028,y+.028,0,2.72,BLK,.004)
box('rail-c',XR+.02,XR+.12,DY0,DY1,2.66,2.74,BLK,.004);box('seuil',XR,XR+.22,DY0,DY1,-.10,.004,MAR)

# baie nord
WL_,WR_=-4.55,.95;box('c-nord',XL,WL_,YW,YW+.1,0,ZC,CRE);box('c-nord',WR_,XR,YW,YW+.1,0,ZC,CRE)
for x in(WL_,WL_+(WR_-WL_)/3,WL_+2*(WR_-WL_)/3,WR_):box('montant-c',x-.028,x+.028,YW-.07,YW+.07,0,ZC,BLK,.004);box('filet-c',x-.006,x+.006,YW-.074,YW-.066,0,ZC,BRS)
for z0,z1 in((0,.10),(ZC-.10,ZC)):box('rail-c',WL_,WR_,YW-.07,YW+.07,z0,z1,BLK,.004)
vit('vitre-c',[(WL_,YW,0),(WR_,YW,0),(WR_,YW,ZC),(WL_,YW,ZC)])
# plafond : un cadre abaissé, la lumière court derrière
for q in((XL,XR,-5.4,-4.85),(XL,XR,.72,1.25),(XL,-5.05,-4.85,.72),(.85,XR,-4.85,.72)):box('c-cadre',*q,ZC-.16,ZC-.06,CRE,.004)
for q in((-5.0,.80,-4.80,-4.79),(-5.0,.80,.66,.67),(-5.0,-4.99,-4.80,.66),(.79,.80,-4.80,.66)):box('led-c',*q,ZC-.075,ZC-.065,LG2)
# tête de lit : panneaux de velours cannelés, chant de laiton, lumière derrière
BY=-2.35;HB0,HB1=BY-2.05,BY+2.05
box('c-tete-dos',XL,XL+.05,HB0,HB1,0,1.62,WN2,.004);box('c-tete-chant',XL,XL+.12,HB0,HB1,1.62,1.635,BRS,.002);box('led-t',XL+.004,XL+.012,HB0+.05,HB1-.05,1.645,1.652,LG2)
n_=26
for i in range(n_):
    y=HB0+(i+.5)*(HB1-HB0)/n_;r_=(HB1-HB0)/n_/2-.002;v=[];f=[]
    for j in range(13):a=pi*j/12;v+=[(XL+.05+r_*.8*math.sin(a),y+r_*math.cos(a),.0),(XL+.05+r_*.8*math.sin(a),y+r_*math.cos(a),1.615)]
    for j in range(12):f.append((2*j,2*j+1,2*j+3,2*j+2))
    d=bpy.data.meshes.new('cannelure');d.from_pydata(v,[],f);uv_=d.uv_layers.new()
    for p in d.polygons:
        p.use_smooth=True
        for li in p.loop_indices:c=d.vertices[d.loops[li].vertex_index].co;uv_.data[li].uv=(c.y,c.z)
    d.materials.append(VEB);obj('cannelure',d)
# le lit : sommier, matelas, couette, oreillers, plaid
bx=XL+.16;BL,BW=2.12,1.86
box('sommier-c',bx,bx+BL+.06,BY-BW/2-.04,BY+BW/2+.04,.10,.30,VEB,.02);mou('matelas',bx,bx+BL,BY-BW/2,BY+BW/2,.28,.54,LIN,.06,.004,1)
def drap(n,x0,x1,w,z,ch,m,seed,ep=.05,pli=.016):
    nx,ny=80,90;v=[];f=[];W_=w/2+.03
    for i in range(nx+1):
        x=x0+(x1-x0)*i/nx
        for j in range(ny+1):
            s=-1+2*j/ny;L=(W_+ch)*s;a=abs(L);sg=1 if L>0 else -1
            if a<W_-.05:y,zz=L,z+ep
            else:
                q=a-(W_-.05);t=min(q,.11)/.11*pi/2;y=sg*(W_-.05+.07*math.sin(t));zz=z+ep-.07*(1-math.cos(t))-max(0,q-.11)
            nz=NZ.noise((x*2.1+seed,L*2.3,1));nf=NZ.noise((x*5.5,L*4.5+seed,2));e=pli*(1.6*nz+.9*nf)
            fold=0 if a<W_ else .014*math.sin(x*26+seed+2*nz)*min(1,(a-W_)/.12)
            xx=x+.02*nf;edge=min(1,min(i,nx-i)/4)
            v.append((xx,BY+y+sg*fold+(0 if a<W_-.05 else e*.4),zz+(e if a<W_ else 0)-ep*(1-edge)**2))
    for i in range(nx):
        for j in range(ny):a=i*(ny+1)+j;f.append((a,a+ny+1,a+ny+2,a+1))
    d=bpy.data.meshes.new(n);d.from_pydata(v,[],f);uv_=d.uv_layers.new()
    for p in d.polygons:
        p.use_smooth=True
        for li in p.loop_indices:c=d.vertices[d.loops[li].vertex_index].co;uv_.data[li].uv=(c.x,c.y)
    d.materials.append(m);o=obj(n,d);so=o.modifiers.new('e','SOLIDIFY');so.thickness=.02;so.offset=1;sb=o.modifiers.new('s','SUBSURF');sb.levels=1;sb.render_levels=1;return o
drap('couette-c',bx+.52,bx+BL+.04,BW,.54,.30,LIN2,3.,.075,.020);drap('revers',bx+.50,bx+.86,BW,.575,.27,LIN,5.,.072,.012);drap('jete',bx+1.42,bx+1.98,BW,.565,.33,PLD,8.,.074,.016)
for k,(dy,x_,ry,m_,s_,t_,z_) in enumerate(((-.47,.14,1.02,LIN,(.33,.44),.10,.80),(.47,.14,1.02,LIN,(.33,.44),.10,.80),(-.45,.33,.86,LIN2,(.29,.39),.10,.75),(.45,.33,.88,LIN2,(.29,.39),.10,.75),(-.20,.52,.80,CA1,(.21,.21),.085,.70),(.24,.55,.74,CA2,(.19,.27),.075,.69))):
    o=coussin(1,1,m_,k+20)
    o.scale=(s_[0],s_[1],t_);o.rotation_euler=(0,ry,.05*(-1)**k);o.location=(bx+x_,BY+dy,z_)
# chevets, suspensions de verre opalin
OPA=mat('opaline',(.8,.76,.68),.4,emit=(1,.93,.82),es=7)
for s_ in(-1,1):
    y=BY+s_*(BW/2+.38);box('chevet',XL+.12,XL+.58,y-.24,y+.24,.16,.50,LQ,.008);box('chevet-d',XL+.12,XL+.59,y-.25,y+.25,.50,.52,MAR,.003);box('chevet-f',XL+.582,XL+.590,y-.23,y+.23,.33,.336,BRS)
    o=lathe('opale',[(.105*math.sin(a*pi/24),-.105*math.cos(a*pi/24)) for a in range(25)],OPA,(XL+.36,y,1.18),40);tub((XL+.36,y,1.285),(XL+.36,y,ZC-.16),.004,BRS,8);lathe('opale-c',[(0,0),(.03,0),(.03,.03),(0,.03)],BRS,(XL+.36,y,1.275),24)
z=book(XL+.34,BY-BW/2-.40,.52,.17,.24,.03,.2,(.045,.065,.085));book(XL+.33,BY-BW/2-.39,z,.15,.22,.024,-.1,(.24,.085,.04));put('decor.vase-ceramic',XL+.38,BY+BW/2+.44,.52,.3,.62,tint=(.5,.45,.4));cup(XL+.30,BY+BW/2+.26,.52,.9)
# banc, tapis, fauteuil près de la baie, lampadaire, rideaux
mou('banc',bx+BL+.18,bx+BL+.62,BY-.72,BY+.72,.24,.44,BOU,.07,.01,4)
for a in(.24,.56):
    for b in(-.62,.62):tub((bx+BL+a,BY+b,0),(bx+BL+a,BY+b,.25),.013,BRS,12)
box('c-tapis',-4.9,-1.2,-4.35,-.35,0,.02,RUG,.006)
put('chair.lounge-midcentury',-3.35,.42,0,pi+.95);put('table.side-tall',-2.62,.72,0,.2,.8);cup(-2.62,.72,.612,.95)
lathe('c-pied',[(0,0),(.16,0),(.16,.018),(.013,.03),(.011,1.42),(0,1.42)],BRS,(-4.95,.95,0),40);lathe('abat-c',[(.21,1.36),(.145,1.68)],sh,(-4.95,.95,0))
VEL2=fin('fabric.linen',.5,tint=(.62,.53,.43),sat=.6)
for a,b in((WL_-.62,WL_+.02),(WR_-.02,WR_+.40)):curtain(a,b,YW-.20,VEL2,.055,.12)
o=curtain(DY1-.05,DY1+.62,0,VEL2,.05,.11);o.rotation_euler=(0,0,pi/2);o.location=(XR-.16,0,0);o=curtain(DY0-.62,DY0+.05,0,VEL2,.05,.11);o.rotation_euler=(0,0,pi/2);o.location=(XR-.16,0,0)
# commode, miroir rond et toile sur le mur sud
box('commode',-3.6,-1.6,-5.36,-4.90,.14,.80,LQ,.008);box('commode-d',-3.62,-1.58,-5.38,-4.88,.80,.822,MAR,.004)
for i in range(3):box('commode-f',-3.58+i*.66,-2.96+i*.66,-4.898,-4.890,.46,.466,BRS)
put('decor.vase-brass',-3.25,-5.12,.822,0,.95);put('decor.books',-2.05,-5.12,.822,pi,1.0);put('plant.table',-1.75,-5.12,.822,0,1.2)
o=lathe('miroir',[(0,.012),(.46,.012)],mat('miroir',(.9,.88,.85),.02,1),(-2.6,-5.39,1.78),80,False);o.rotation_euler=(-pi/2,0,0);o=lathe('miroir-c',[(.46,0),(.485,0),(.485,.035),(.46,.035),(.46,0)],BRS,(-2.6,-5.39,1.78),80);o.rotation_euler=(-pi/2,0,0)
toile('toile-c',(-4.7,-5.36,1.75),.8,1.1,0,4)
put('plant.floor-tall',.75,-4.95,0,.4,1.35,tint=(.6,.66,.55))
# même décor qu'en bas : marbre noir veiné d'or de part et d'autre du lit, noyer, laiton
for a,b in((HB0-.92,HB0-.03),(HB1+.03,HB1+.92)):
    box('c-marbre',XL,XL+.07,a,b,0,ZC-.17,MAR,.004);box('c-filet',XL+.066,XL+.074,a+.02,a+.028,0,ZC-.17,BRS);box('c-filet',XL+.066,XL+.074,b-.028,b-.02,0,ZC-.17,BRS)
# lustre : les mêmes anneaux de laiton
i=ROOM.index("RG=((.46");exec("SU=((-2.35,-1.95,2.42),)\n"+ROOM[i:ROOM.index("# rideau\n",i)])
# meuble-bibliothèque sur le mur est : laque noire, marbre, tablettes éclairées
E0,E1,EX=-5.36,-3.50,XR-.40
box('c-niche',XR-.03,XR,E0,E1,0,ZC-.17,NB);box('c-montant',XR-.42,XR,E1,E1+.04,0,ZC-.17,NB,.004);box('c-chant',XR-.426,XR-.418,E1,E1+.04,0,ZC-.17,BRS)
box('c-bahut',XR-.50,XR-.02,E0,E1,0,.60,LQ,.006);box('c-bahut-d',XR-.52,XR-.02,E0,E1,.60,.625,MAR,.004)
for k in range(1,4):y=E0+(E1-E0)*k/4;box('c-poignee',XR-.512,XR-.50,y-.05,y-.042,.22,.42,BRS,.002)
SZ=[.625,1.12,1.60,2.08,2.56]
for z in SZ[1:]:box('c-etagere',XR-.40,XR-.02,E0,E1,z-.035,z,NB,.003);box('c-chant',XR-.404,XR-.398,E0,E1,z-.035,z,BRS);box('led-e',XR-.06,XR-.045,E0+.02,E1-.02,z-.05,z-.036,LG2)
for j,z in enumerate(SZ):
    zh=.40
    livres(E0+.04,E0+.62,XR-.05,z,zh,.24,'y',-1,700+j)if j%2==0 else livres(E1-.72,E1-.05,XR-.05,z,zh,.24,'y',-1,800+j)
put('decor.vase-tall',XR-.24,E1-.32,SZ[0],.4,1.0,tint=(.25,.25,.27));put('decor.books',XR-.24,E1-.74,SZ[0],-pi/2,1.0);put('decor.vase-ceramic',XR-.24,E0+.34,SZ[1],0,.95,tint=(.4,.38,.36));put('decor.vase-brass',XR-.24,E0+.80,SZ[1],0,.9)
lathe('globe-pied',[(0,0),(.07,0),(.07,.012),(.012,.02),(.010,.07),(0,.07)],BRS,(XR-.24,E1-.36,SZ[2]));lathe('globe',[(.115*math.sin(a*pi/20),-.115*math.cos(a*pi/20)) for a in range(21)],mat('globe',(.055,.075,.10),.22,coat=.6),(XR-.24,E1-.36,SZ[2]+.195),40)
for a_ in(0,pi/2):o=lathe('meridien',[(.126,-.004),(.132,-.004),(.132,.004),(.126,.004),(.126,-.004)],BRS,(XR-.24,E1-.36,SZ[2]+.195),48);o.rotation_euler=(pi/2,.4,a_)
put('decor.books',XR-.22,E1-.78,SZ[2],-pi/2,.95);put('plant.table',XR-.24,E0+.36,SZ[3],0,.9);put('decor.vase-ceramic',XR-.24,E1-.35,SZ[4],1,.8,tint=(.5,.42,.34))
for i in range(3):area('etagere-l',(XR-.07,E0+.35+i*.6,SZ[1+i]-.06),(0,-.5,0),.05,.55,1.6)
# noyer et grande toile sur le mur sud, panneaux jusqu'au plafond
for i in range(int((XR-XL)/.6)+1):box('c-panneau',XL+i*.6+.004,min(XR,XL+i*.6+.596),-5.40,-5.375,0,ZC-.02,WN2,.003)
# coin lecture devant la baie : table de marbre, second fauteuil, pouf, livres
put('ottoman.round',-3.95,-.32,.0,.5,.72,tint=(1.5,.92,.62));put('chair.lounge-midcentury',-1.25,.52,0,pi-.75)
lathe('gueridon',[(0,0),(.17,0),(.17,.02),(.045,.05),(.035,.40),(.05,.43),(0,.43)],BRS,(-2.05,.40,0),40);lathe('gueridon-d',[(0,.43),(.30,.43),(.31,.445),(.30,.46),(0,.46)],MAR,(-2.05,.40,0),72)
z=book(-2.12,.47,.46,.21,.29,.030,.3,(.10,.13,.17));z=book(-2.11,.46,z,.19,.26,.024,.05,(.36,.12,.07));cup(-1.90,.30,.46,1.0)
lathe('verre-b',[(0,0),(.030,0),(.004,.006),(.004,.075),(.034,.115),(.036,.16),(.028,.205)],GLV:=mat('cristal',(.9,.9,.9),.03,trans=1),(-2.02,.24,.46),28)
# plateau, livre ouvert et tasse au pied du lit ; plaid sur le banc
box('plateau',bx+.98,bx+1.30,BY-.62,BY-.16,.655,.668,WO,.004);cup(bx+1.08,BY-.50,.668,.95);book(bx+1.17,BY-.30,.668,.15,.21,.022,.25,(.045,.065,.085))
o=mou('plaid-b',bx+BL+.20,bx+BL+.60,BY+.12,BY+.58,.435,.475,PLD,.016,.006,5);o=mou('plaid-b2',bx+BL+.21,bx+BL+.59,BY+.13,BY+.57,.472,.505,PLD,.015,.006,6)
for i,(x_,y_,r_,m_) in enumerate(((-4.62,-4.62,.3,CA1),(-4.10,-4.72,-.2,CA2))):pass
# filets du tapis
zr=(.0198,.0214);RB=fin('floor.carpet-wool',.9,tint=(.46,.35,.25),sat=.7,nor=1.6)
for k,e in((.12,.05),(.24,.014),(.34,.012)):
    a,b,c,d=-4.9+k,-1.2-k,-4.35+k,-.35-k
    for q in((a,b,c,c+e),(a,b,d-e,d),(a,a+e,c,d),(b-e,b,c,d)):box('c-filet-t',*q,*zr,RB)
put('decor.vase-tall',-4.35,1.10,0,.7,2.1,tint=(.25,.23,.22))
toile('toile-c2',(-.55,-5.36,1.75),1.25,1.55,0,2)
# ================= la terrasse =================
PIE=fin('floor.stone',1.6,tint=(.42,.38,.34),rmul=.75,nor=.7);TEK=fin('floor.walnut',1.3,tint=(.62,.44,.30),rmul=.8,rot=pi/2);HAI=mat('haie',(.055,.095,.038),.7)
TX0,TX1,TY0,TY1=XR+.22,13.6,-6.6,3.3
PIE=fin('wall.stone',2.6,tint=(.50,.46,.41),rmul=.62,nor=.5) if 0 else fin('floor.concrete' if os.path.exists(R+'floor.concrete.glb') else 'wall.stone',2.6,tint=(.46,.42,.37),rmul=.62,nor=.5)
box('t-fond',TX0,TX1,TY0,TY1,-1.7,-1.6,BLK)
def dalles(x0,x1,y0,y1,px=1.2,py=1.2):
    nx=max(1,round((x1-x0)/px));ny=max(1,round((y1-y0)/py))
    for i in range(nx):
        for j in range(ny):
            a,b=x0+(x1-x0)*i/nx,x0+(x1-x0)*(i+1)/nx;c,e=y0+(y1-y0)*j/ny,y0+(y1-y0)*(j+1)/ny;box('dalle-t',a+.004,b-.004,c+.004,e-.004,-.12,random.uniform(-.0012,0),PIE,.004)
    box('t-joint',x0,x1,y0,y1,-.13,-.02,BLK)
dalles(TX0,TX1,TY0,-.28);dalles(TX0,4.72,-.28,TY1);dalles(12.98,TX1,-.28,TY1,.62)
# bassin à débordement, le long du vide
PX0,PX1,PY0_,PY1_=5.0,12.7,0.0,TY1-.12
EAU=bpy.data.materials.new('eau');EAU.use_nodes=True;N=EAU.node_tree;P=N.nodes['Principled BSDF'];P.inputs['Base Color'].default_value=(.80,.96,1,1);P.inputs['Roughness'].default_value=.0;P.inputs['IOR'].default_value=1.33;P.inputs['Transmission Weight'].default_value=1
q=N.nodes.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=2.4;q.inputs['Detail'].default_value=3;q.inputs['Distortion'].default_value=.7;b_=N.nodes.new('ShaderNodeBump');b_.inputs['Strength'].default_value=.16;b_.inputs['Distance'].default_value=.05;N.links.new(q.outputs['Fac'],b_.inputs['Height']);N.links.new(b_.outputs[0],P.inputs['Normal'])
d=bpy.data.meshes.new('bassin');d.from_pydata([(PX0,PY0_,-.035),(PX1,PY0_,-.035),(PX1,PY1_,-.035),(PX0,PY1_,-.035)],[],[(0,1,2,3)]);d.materials.append(EAU);o=obj('bassin',d);o.visible_shadow=False
MOS=fin('wall.stone',1.4,tint=(.20,.52,.58),nor=.4);PF_=-1.35
box('b-sol',PX0,PX1,PY0_,PY1_,PF_-.05,PF_,MOS)
for q in((PX0-.05,PX0,PY0_,PY1_),(PX1,PX1+.05,PY0_,PY1_),(PX0,PX1,PY0_-.05,PY0_),(PX0,PX1,PY1_-.001,PY1_+.05)):box('b-mur',*q,PF_,-.03,MOS)
for i in range(3):box('b-marche',PX0,PX0+1.05-.33*i,PY0_,PY1_,PF_+.0,PF_+.33*(i+1),MOS,.01)
for q in((PX0-.05,PX1+.05,PY0_-.28,PY0_),(PX0-.28,PX0,PY0_-.28,PY1_+.10),(PX1,PX1+.28,PY0_-.28,PY1_+.10)):box('margelle',*q,-.06,.018,MAR,.006)
box('deversoir',PX0,PX1,PY1_,PY1_+.10,-.4,-.030,MAR,.004)

# garde-corps de verre
for a,b in((TX0+.0,PX0-.28),(PX1+.28,TX1)):
    vit('garde-v',[(a,TY1-.02,.04),(b,TY1-.02,.04),(b,TY1-.02,1.08),(a,TY1-.02,1.08)]);box('garde-m',a,b,TY1-.045,TY1+.005,1.08,1.105,BRS,.004);box('garde-b',a,b,TY1-.05,TY1+.01,-.02,.045,BLK,.003)
vit('garde-v',[(TX1-.02,TY1,.04),(TX1-.02,-1.2,.04),(TX1-.02,-1.2,1.08),(TX1-.02,TY1,1.08)]);box('garde-m',TX1-.045,TX1+.005,-1.2,TY1,1.08,1.105,BRS,.004)
# mur de la chambre, côté dehors : pierre sombre, appliques
box('t-mur',TX0-.005,TX0+.022,TY0,DY0,0,3.6,fin('wall.stone',1.8,tint=(.34,.31,.28)));box('t-mur',TX0-.005,TX0+.022,DY1,TY1,0,3.6,fin('wall.stone',1.8,tint=(.34,.31,.28)));box('t-mur',TX0-.005,TX0+.022,DY0,DY1,2.74,3.6,fin('wall.stone',1.8,tint=(.34,.31,.28)));box('t-corniche',TX0-.2,TX0+.35,TY0,TY1,3.6,3.72,BLK,.005)
for y in(DY0-.55,DY1+.55):lathe('applique',[(.045,0),(.05,0),(.05,.26),(.045,.26)],BRS,(TX0+.08,y,1.75),24);lathe('applique-e',[(.043,.03),(.043,.23)],LG3,(TX0+.08,y,1.75),24)
# haie au sud et à l'est
def haie(x0,x1,y0,y1,h,n,seed):
    R=random.Random(seed);v=[];f=[];m=n
    box('haie-c',x0+.06,x1-.06,y0+.06,y1-.06,.35,h-.06,mat('haie-n',(.006,.010,.005),1) if 'haie-n' not in bpy.data.materials else bpy.data.materials['haie-n'])
    for _ in range(m):
        s_=R.random();A_=[(x1-x0)*(h-.35),(x1-x0)*(h-.35),(y1-y0)*(h-.35),(y1-y0)*(h-.35),(x1-x0)*(y1-y0)];t=R.random()*sum(A_);k=0
        while t>A_[k]:t-=A_[k];k+=1
        x=R.uniform(x0,x1);y=R.uniform(y0,y1);z=R.uniform(.35,h)
        if k==0:y=y0
        elif k==1:y=y1
        elif k==2:x=x0
        elif k==3:x=x1
        else:z=h
        p=Vector((x,y,z))+Vector((R.gauss(0,.05),R.gauss(0,.05),R.gauss(0,.05)));a=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(.2,1))).normalized();b=a.orthogonal().normalized();c_=a.cross(b);l=R.uniform(.030,.056);i=len(v);v+=[tuple(p-b*l),tuple(p+c_*l*.42),tuple(p+b*l),tuple(p-c_*l*.42)];f.append((i,i+1,i+2,i+3))
    d=bpy.data.meshes.new('haie');d.from_pydata(v,[],f);d.materials.append(HAI);obj('haie',d);box('bac',x0,x1,y0,y1,0,.36,BLK,.006)
haie(TX0+.1,TX1,TY0,TY0+.55,2.5,42000,1);haie(TX1-.55,TX1,TY0+.55,-1.25,2.2,20000,2)
# oliviers en pot
for x,y,s_ in((2.35,2.55,2.0),(13.0,-.7,1.7),(4.25,-5.6,1.9)):put('plant.floor-tall',x,y,0,x*3,s_,tint=(.36,.42,.33),sat=.62)
# salon d'extérieur autour du feu
FXT,FYT=6.7,-3.15
def banquette(x,y,rot,L):
    E=obj('banq',None);E.location=(x,y,0);E.rotation_euler=(0,0,rot);g_=lambda o:setattr(o,'parent',E)
    g_(box('banq-b',-L/2,L/2,-.44,.44,.10,.24,TEK,.006));g_(mou('banq-a',-L/2+.02,L/2-.02,-.42,.42,.24,.43,BOU,.06,.012,int(x*7)));g_(mou('banq-d',-L/2+.02,L/2-.02,.24,.44,.40,.76,BOU,.07,.012,int(x*9)))
    for i,(u,m_) in enumerate(((-L/2+.34,CA1),(L/2-.36,CA2))):o=coussin(.23,.09,m_,i+40);g_(o);o.location=(u,.14,.64);o.rotation_euler=(1.15,0,.12*(-1)**i)
    return E
banquette(FXT,FYT-1.72,pi,2.6);banquette(FXT+1.95,FYT-.1,pi/2+pi,2.3);[mou('pouf-t',FXT-.75+u-.33,FXT-.75+u+.33,FYT+1.35-.33,FYT+1.35+.33,.03,.40,m_,.15,.02,int(9+u*9)) for u,m_ in((0,CA2),(.95,CA1))]
lathe('brasero',[(0,0),(.40,0),(.42,.02),(.46,.34),(.46,.36),(.60,.36),(.60,.40),(.40,.40),(.38,.33),(0,.33)],MAR,(FXT,FYT,0),72,False)
random.seed(4)
for i in range(60):a=random.uniform(0,2*pi);r_=random.uniform(0,.34)**1.;o=lathe('galet',[(0,0),(.04,.012),(.05,.03),(.03,.05),(0,.055)],mat('galet',(.03,.028,.027),.6) if i==0 else bpy.data.materials['galet'],(FXT+r_*math.cos(a),FYT+r_*math.sin(a),.335),10)
box('t-tapis',FXT-2.2,FXT+1.45,FYT-1.35,FYT+1.25,.0,.012,fin('floor.carpet-wool',.9,tint=(.42,.36,.30),sat=.3,nor=2),.004)
# transats devant l'eau
for x in(9.2,10.6):
    E=obj('transat',None);E.location=(x,-1.35,0);E.rotation_euler=(0,0,pi+.04)
    for o in(box('tr-b',-.33,.33,-.98,.98,.20,.25,TEK,.006),mou('tr-c',-.31,.31,-.96,.30,.24,.34,LIN,.04,.006,int(x))):o.parent=E
    o=mou('tr-d',-.31,.31,-.02,.70,-.05,.05,LIN,.04,.006,int(x)+3);o.parent=E;o.location=(0,.28,.30);o.rotation_euler=(-.62+pi*0,0,0);o.rotation_euler=(.62,0,0)
    for a in(-.27,.27):
        for b in(-.85,.85):q_=box('tr-p',a-.02,a+.02,b-.02,b+.02,0,.2,TEK);q_.parent=E
put('table.side-low',9.9,-1.55,0,0,.7,tint=(.6,.5,.4))
# bar de marbre contre le mur, étagères de laiton éclairées par derrière
BXa,BY0,BY1=TX0+.02,-6.0,-3.95;box('bar',BXa+.95,BXa+1.40,BY0,BY1,0,1.02,MAR,.006);box('bar-d',BXa+.90,BXa+1.46,BY0-.04,BY1+.04,1.02,1.055,MAR,.004);box('bar-r',BXa+1.402,BXa+1.408,BY0+.02,BY1-.02,.10,.106,BRS)
box('bar-m',BXa,BXa+.42,BY0,BY1,0,.90,LQ,.006);box('bar-md',BXa,BXa+.44,BY0-.02,BY1+.02,.90,.925,MAR,.004);box('bar-p',BXa,BXa+.03,BY0,BY1,.92,2.70,WN2,.003)
box('led-bar',BXa+1.38,BXa+1.395,BY0+.05,BY1-.05,1.004,1.012,LG3)
def bouteille(x,y,z,h,r_,c,seed):
    lathe('bouteille',[(0,0),(r_,0),(r_*1.02,h*.03),(r_*1.02,h*.56),(r_*.42,h*.72),(r_*.36,h*.97),(r_*.42,h),(0,h)],mat('bout',c,.08,coat=.8),(x,y,z),22);lathe('etiquette',[(r_*1.03,h*.16),(r_*1.03,h*.40)],mat('etiq',(.62,.55,.42),.7),(x,y,z),22);lathe('col',[(r_*.39,h*.86),(r_*.44,h),(0,h+.002)],BRS,(x,y,z),16)
Rb=random.Random(5)
for j,z in enumerate((.925,1.42,1.86,2.30)):
    if j:box('bar-e',BXa+.02,BXa+.30,BY0,BY1,z-.022,z,NB,.003);box('bar-c',BXa+.298,BXa+.304,BY0,BY1,z-.022,z,BRS);box('led-bar',BXa+.032,BXa+.042,BY0+.03,BY1-.03,z-.04,z-.028,LG2)
    y=BY0+.10
    while y<BY1-.10 and j<4:
        if Rb.random()<.24:y+=.16;continue
        if Rb.random()<.62:bouteille(BXa+.16+Rb.uniform(-.03,.03),y,z,Rb.uniform(.26,.34),Rb.uniform(.034,.045),Rb.choice(((.10,.035,.012),(.02,.045,.02),(.30,.14,.03),(.02,.02,.022),(.16,.02,.015))),j);y+=.115
        else:
            for q in(0,.085):lathe('verre-bar',[(0,0),(.030,0),(.004,.006),(.004,.075),(.034,.115),(.036,.16),(.028,.205)],GLV,(BXa+.15,y+q,z),20)
            y+=.20
for y in(-5.55,-4.95,-4.35):put('stool.bar-metal',BXa+1.86,y,0,pi/2+Rb.uniform(-.2,.2),1.0,tint=(.35,.25,.18))
bouteille(BXa+1.12,-4.25,1.055,.31,.040,(.02,.045,.02),1);lathe('seau',[(0,0),(.085,0),(.11,.21),(.116,.215),(.10,.205),(.08,.02)],BRS,(BXa+1.16,-4.62,1.055),40)
for q in(-5.2,-5.33):lathe('verre-bar',[(0,0),(.030,0),(.004,.006),(.004,.075),(.034,.115),(.036,.16),(.028,.205)],GLV,(BXa+1.15,q,1.055),24)
put('decor.books',BXa+1.15,-5.72,1.055,pi/2,.9)
# petites tables, livres, tasses, plaids, le même tapis à filets
for x,y in((FXT-1.72,FYT-1.72),(FXT+1.95,FYT+1.42)):lathe('gueridon',[(0,0),(.15,0),(.15,.02),(.04,.05),(.03,.44),(.05,.47),(0,.47)],BRS,(x,y,0),40);lathe('gueridon-d',[(0,.47),(.25,.47),(.26,.485),(.25,.50),(0,.50)],MAR,(x,y,0),64)
z=book(FXT-1.76,FYT-1.70,.50,.17,.24,.03,.4,(.24,.085,.04));cup(FXT-1.60,FYT-1.80,.50,1.0);cup(FXT+1.95,FYT+1.36,.50,1.0);put('plant.table',FXT+1.98,FYT+1.52,.50,0,.8);put('decor.vase-brass',FXT-1.80,FYT-1.86,.50,0,.7)
for o in plaid([(.53,.33),(.525,.47),(.50,.50),(.30,.507),(.05,.507),(-.12,.52),(-.20,.62),(-.235,.80),(-.27,.895),(-.33,.905),(-.44,.86),(-.50,.70),(-.505,.45)],.55,PLD,2):o.rotation_euler=(0,0,0);o.location=(FXT-.35,FYT-1.72,-.08);o.rotation_euler=(0,0,pi/2)
for k,e in((.10,.05),(.21,.014)):
    a,b,c,d=FXT-2.2+k,FXT+1.45-k,FYT-1.35+k,FYT+1.25-k
    for q in((a,b,c,c+e),(a,b,d-e,d),(a,a+e,c,d),(b-e,b,c,d)):box('t-filet',*q,.0118,.0134,RB)
for x in(9.05,10.45):o=mou('serviette',x-.14,x+.42,-.66,-.50,.34,.46,LIN,.055,.004,int(x*3))
# jardinières basses le long du garde-corps, herbes hautes
def herbes(x0,x1,y0,y1,h,n,seed):
    R=random.Random(seed);box('jard',x0,x1,y0,y1,0,.42,BLK,.006);v=[];f=[]
    for _ in range(n):
        x=R.uniform(x0+.04,x1-.04);y=R.uniform(y0+.04,y1-.04);a=R.uniform(0,2*pi);l=h*R.uniform(.55,1.05);c_=R.uniform(.06,.34);w_=.0035;i=len(v)
        for k in range(5):t=k/4;q=c_*t*t;z_=.40+l*t*(1-.18*t*c_*3);dx=math.cos(a)*q;dy=math.sin(a)*q;w=w_*(1-t*.9);v+=[(x+dx-math.sin(a)*w,y+dy+math.cos(a)*w,z_),(x+dx+math.sin(a)*w,y+dy-math.cos(a)*w,z_)]
        for k in range(4):f.append((i+2*k,i+2*k+1,i+2*k+3,i+2*k+2))
    d=bpy.data.meshes.new('herbes');d.from_pydata(v,[],f);d.materials.append(mat('herbe',(.13,.15,.065),.7) if 'herbe' not in bpy.data.materials else bpy.data.materials['herbe']);obj('herbes',d)
herbes(TX1-.42,TX1-.08,-1.15,.85,.72,2600,3);herbes(TX0+.08,TX0+.42,1.35,3.1,.66,2300,4);herbes(3.10,4.45,2.86,3.16,.55,1700,5)
# guirlande : quatre fils, des ampoules au filament
AMP=mat('ampoule',(0,0,0),1,emit=(1,.80,.52),es=26);MAT_=[(TX0+.1,3.45),(9.4,3.25)]
def fil(p,q,n,fl):
    p,q=Vector(p),Vector(q);pr=p
    for i in range(1,n*3+1):
        t=i/(n*3);a=p.lerp(q,t);a.z-=fl*4*t*(1-t);tub(pr,a,.0035,BLK,6)
        if i%3==1:lathe('culot',[(0,-.05),(.012,-.05),(.012,0),(0,0)],BLK,a,10);lathe('ampoule',[(.026*math.sin(k*pi/10),-.026*math.cos(k*pi/10)*1.15) for k in range(11)],AMP,(a.x,a.y,a.z-.078),14);AL.append((a.x,a.y,a.z-.08))
        pr=a
AL=[]
for y0,y1 in((-5.4,-5.2),(-3.9,-3.3),(-2.4,-1.4)):fil((TX0+.05,y0,3.42),(9.6,y1,3.30),9,.42)
for y in(-5.2,-3.3,-1.4):tub((9.6,y,0),(9.6,y,3.36),.026,BLK,16)
# lanternes posées au sol
for x,y,h in((4.55,-.55,.42),(4.75,-.30,.28),(12.95,-1.0,.40),(2.2,-3.35,.40)):
    for a in(-1,1):
        for b in(-1,1):box('lanterne',x+a*.10-.008,x+a*.10+.008,y+b*.10-.008,y+b*.10+.008,0,h,BLK)
    box('lanterne',x-.115,x+.115,y-.115,y+.115,h,h+.02,BLK,.003);box('lanterne',x-.115,x+.115,y-.115,y+.115,0,.015,BLK,.003);lathe('cierge',[(0,0),(.035,0),(.035,h*.45),(0,h*.45)],mat('cire2',(.82,.74,.60),.5,emit=(1,.72,.4),es=.5) if 'cire2' not in bpy.data.materials else bpy.data.materials['cire2'],(x,y,.015),20);lathe('flamme-l',[(0,0),(.006,.010),(.0065,.02),(0,.045)],mat('fl2',(0,0,0),1,emit=(1,.82,.5),es=90) if 'fl2' not in bpy.data.materials else bpy.data.materials['fl2'],(x,y,.015+h*.45),12)
# ---------- lumières ----------
pt('foyer-1',(FXT,FYT,.62),46,.12);area('foyer-2',(FXT,FYT,.46),(pi,0,0),.6,.6,30)
for s_ in(-1,1):pt('opale-l',(XL+.36,BY+s_*(BW/2+.38),1.18),62,.10)
pt('abat-l',(-4.95,.95,1.52),70,.05)
for q in((-2.1,-4.82,5.6,.05),(-2.1,.69,5.6,.05)):area('cadre-l',(q[0],q[1],ZC-.09),(pi,0,0),q[2],q[3],105)
for x in(-5.02,.82):area('cadre-l',(x,-2.05,ZC-.09),(pi,0,0),.05,5.2,85)
area('tete-l',(XL+.03,BY,1.68),(pi,.35,0),.03,3.9,62);spot('miroir-l',(-2.6,-4.3,3.0),(-2.6,-5.3,1.3),85,60);area('bar-l',(BXa+.10,-4.98,1.40),(0,.4,0),.05,1.9,4);[area('bar-l',(BXa+.06,-4.98,z-.05),(0,.7,0),.04,1.9,5) for z in(1.86,2.30)];spot('bar-s',(BXa+1.9,-4.98,3.4),(BXa+.9,-4.98,.9),46,80);spot('marbre-l',(XL+.75,HB0-.48,3.0),(XL,HB0-.48,1.4),34,60);spot('marbre-l',(XL+.75,HB1+.48,3.0),(XL,HB1+.48,1.4),34,60);[[pt('anneau',(x+(ra-.05)*math.cos(k*1.047),y+(ra-.05)*math.sin(k*1.047),z+dz),34*ra/6,.05) for k in range(6)] for x,y,z in SU for ra,dz,a_,b_ in RG];spot('toile-l',(-.55,-4.2,3.0),(-.55,-5.36,1.7),34,62);spot('banc-l',(-2.6,-2.35,3.05),(-2.9,-2.35,.4),70,70)
for y in(DY0-.55,DY1+.55):pt('applique-l',(TX0+.17,y,2.12),34,.03);pt('applique-l',(TX0+.17,y,1.64),34,.03)
for p in AL[::2]:pt('ampoule-l',p,17,.03).visible_glossy=False
for x,y,h in((4.55,-.55,.42),(12.95,-1.0,.40),(2.2,-3.35,.40)):pt('cierge-l',(x,y,.06+h*.45),2.6,.02)
[pt('bassin-l',(x,y,-.72),30,.10) for x in(6.6,8.6,10.6,12.2) for y in(PY0_+.25,)];[area('bassin-r',(x,(PY0_+PY1_)/2,-.02),(pi,0,0),2.2,2.4,9) for x in(6.4,8.8,11.2)];area('marche-l',(3.4,TY1-.10,.05),(-pi/2-.5,0,pi),3.0,.03,1.2)
for x in(3.0,5.6,8.2,10.8):spot('haie-l',(x,TY0+1.0,.15),(x,TY0+.35,2.4),120,85)
for x in(-3.6,-1.8,0.):area('ville-c',(x,YW+.55,1.7),(-pi/2,0,0),1.8,3.2,62)
area('ville-t',(7.5,TY1+16,9),(-pi/2-.35,0,0),80,22,2100)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.42,.55,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.035
for o in bpy.data.objects:
    if o.type=='LIGHT' and o.name.startswith(('anneau','etagere-l','bassin')):o.visible_glossy=False;o.visible_transmission=False
REG=[('foyer','feu'),('ville','ville'),('bassin-l','l2'),('bassin-r','l2'),('ampoule','l3'),('haie-l','l3'),('','l1')] if NODE[0]=='T' else [('foyer','feu'),('ville','ville'),('led','l2'),('cadre-l','l2'),('tete-l','l2'),('bar','l2'),('etagere-l','l2'),('bassin-l','l2'),('bassin-r','l2'),('haie-l','l2'),('marche-l','l2'),('opal','l1'),('abat','l1'),('applique','l1'),('cierge','l1'),('flamme-l','l1'),('','l3')]
