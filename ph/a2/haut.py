# haut.py : l'étage. chambre (reprise), bureau, télé, hall, salle de bain, terrasse décalée de HX
import types
av=tout();exec(open(D+'objets.py').read()) if 'phono' not in globals() else None
if 'dele' not in globals():exec(open(D+'rez.py').read())
SRC=open(D+'etage.py').read();SRC=SRC.replace("ROOM=open(D+'salon.py').read()","ROOM=open(D+'salon.py').read()")
iA,iT,iL=(SRC.index(k) for k in('# ================= la chambre','# ================= la terrasse','# ---------- lumières ----------'));CH,TE,LU=SRC[iA:iT],SRC[iT:iL],SRC[iL:]
exec(SRC[:iA])
def coupe_(src,a,b):i=src.index(a);j=src.index(b,i);return src[:i]+src[j:]
# la chambre : on libère le mur est (télé), le mur sud (bureau), la porte devient étroite
CH=CH.replace("DY0,DY1=-2.75,.75","DY0,DY1=-.42,.62").replace("(DY0,(DY0+DY1)/2,DY1):box('montant-c'","(DY0,DY1):box('montant-c'")
CH=coupe_(CH,"# commode, miroir rond","toile('toile-c'");CH=CH.replace("toile('toile-c',(-4.7,-5.36,1.75),.8,1.1,0,4)\n","").replace("toile('toile-c2',(-.55,-5.36,1.75),1.25,1.55,0,2)\n","").replace("E0,E1,EX=-5.36,-3.50,XR-.40","E0,E1,EX=-5.36,-4.05,XR-.40").replace("livres(E0+.04,E0+.62","livres(E0+.04,E0+.40").replace("livres(E1-.72","livres(E1-.45").replace("put('plant.floor-tall',.75,-4.95,0,.4,1.35,tint=(.6,.66,.55))\n","")
CH=CH.replace("(E0+.35+i*.6","(E0+.25+i*.4").replace("BY-BW/2-.40,.52,.17,.24,.03,.2","BY-BW/2-.50,.52,.17,.24,.03,.2").replace("XL+.33,BY-BW/2-.39,z","XL+.33,BY-BW/2-.49,z")
exec(CH);CX0,CX1=XL,XR
# --- télé sur panneau de marbre, console et deux manettes
TVY=-2.35;TVZ=1.32;TW,TH=2.06,1.16;box('tv-marbre',XR-.05,XR,TVY-1.45,TVY+1.45,0,ZC-.17,MAR,.004);box('led-tv',XR-.052,XR-.046,TVY-1.44,TVY-1.43,.05,ZC-.25,LG2);box('led-tv',XR-.052,XR-.046,TVY+1.43,TVY+1.44,.05,ZC-.25,LG2)
box('tv-dos',XR-.10,XR-.055,TVY-TW/2,TVY+TW/2,TVZ-TH/2,TVZ+TH/2,NOI,.006);ECR.append(dict(n='tv',P=[(XR-.1015,TVY+TW/2-.012,TVZ-TH/2+.012),(XR-.1015,TVY-TW/2+.012,TVZ-TH/2+.012),(XR-.1015,TVY-TW/2+.012,TVZ+TH/2-.012),(XR-.1015,TVY+TW/2-.012,TVZ+TH/2-.012)]))
box('tv-meuble',XR-.50,XR-.05,TVY-1.35,TVY+1.35,.18,.50,LQ,.008);box('tv-meuble-d',XR-.52,XR-.05,TVY-1.37,TVY+1.37,.50,.52,MAR,.003);box('led-tv',XR-.48,XR-.47,TVY-1.3,TVY+1.3,.172,.178,LG2)
e=grp('console-j',XR-.29,TVY+.92,.52,-.12);BLP=mat('coque',(.60,.59,.57),.32,coat=.4)
par(e,surf('cj-a',lambda i,j:(.052*math.cos(pi*(i*1.0-.5))*(1 if i<2 else 1)-.0,(-.13+.26*j)+.012*math.sin(pi*j),.02+.36*(i))if 0 else ((.050-.020*math.sin(pi*i))*1,(-.125+.25*j),.02+.37*i),16,8,BLP),surf('cj-b',lambda i,j:(-(.050-.020*math.sin(pi*i)),(-.125+.25*j),.02+.37*i),16,8,BLP),box('cj-n',-.031,.031,-.115,.115,.015,.375,LQ,.012),box('led-cj',-.034,-.0325,-.10,.10,.06,.064,mat('cj-l',(0,0,0),1,emit=(1,.80,.55),es=8)),lathe('cj-s',[(0,0),(.085,0),(.085,.012),(.03,.02),(0,.02)],NOI,(0,0,0),40))
manette(XR-.33,TVY+.42,.522,pi/2+.35,(.70,.69,.67));manette(bx+BL+.40,BY-.30,.446,-pi/2+.5,(.02,.02,.022));kh('GlassHurricaneCandleHolder',XR-.29,TVY-1.05,.52,0,.95);hav('ceramic_vase_01',XR-.29,TVY-.72,.52,.4,.62);hav('decorative_book_set_01',0,0,0) if 0 else None
# enceintes fines
for s_ in(-1,1):
    e=grp('en2',XR-.24,TVY+s_*1.66,0,-pi/2);par(e,box('en-c',-.09,.09,-.11,.11,.02,1.12,LQ,.012));[cone(e,0,z,r,c,-.111) for z,r,c in((.42,.062,(.55,.30,.12)),(.62,.062,(.55,.30,.12)),(.82,.045,(.62,.36,.15)),(.97,.018,(.80,.62,.30)))]
# --- bureau contre le mur sud : deux écrans, clavier, tour, casque, lampe
BX,BYY=-2.35,-5.02;box('bur-p',BX-1.05,BX+1.05,-5.36,-4.62,.735,.765,WO,.006);box('bur-c',BX-1.02,BX-.55,-5.34,-4.66,.10,.735,LQ,.005)
for z in(.31,.52):box('bur-f',BX-1.018,BX-.552,-4.661,-4.655,z,z+.006,BRS)
for x in(BX+.95,):box('bur-j',x-.02,x+.02,-5.34,-4.66,0,.735,BRS,.004)
for i,(x,rz) in enumerate(((BX-.33,.14),(BX+.31,-.14))):
    e=grp('ecr',x,-5.14,.765,rz);par(e,box('mon-d',-.305,.305,-.035,-.002,.13,.485,NOI,.006),box('mon-p',-.02,.02,-.06,-.03,.0,.30,CHR,.003),box('mon-s',-.11,.11,-.11,.06,0,.008,CHR,.003));bpy.context.view_layer.update();M_=e.matrix_world;ECR.append(dict(n='mon%d'%i,P=[tuple(M_@Vector(p)) for p in((.299,-.0008,.137),(-.299,-.0008,.137),(-.299,-.0008,.479),(.299,-.0008,.479))]))
box('clavier',BX-.24,BX+.20,-4.86,-4.73,.765,.779,NOI,.004)
for i in range(4):
    for j in range(14):box('touche',BX-.232+j*.0305,BX-.206+j*.0305,-4.852+i*.029,-4.827+i*.029,.779,.7845,mat('touches',(.045,.045,.048),.6) if 'touches' not in bpy.data.materials else bpy.data.materials['touches'],.002)
o=lathe('souris',[(0,.034),(.020,.031),(.030,.018),(.032,0)],NOI,(BX+.38,-4.78,.765),28);o.scale=(.95,1.5,1);box('tapis-s',BX-.45,BX+.55,-4.92,-4.66,.7652,.7662,CUI)
hav('desk_lamp_arm_01',BX-.86,-5.08,.765,2.5,.72);cup(BX+.80,-5.12,.765,1.0);hav('stationery_supplies',BX-.70,-4.80,.765,.8,.9) if 0 else None;tubep('casque',[(BX+.62+.075*math.cos(a),-5.20,.90+.095*math.sin(a)) for a in [pi*k/10 for k in range(11)]],.009,CUI);[setattr(lathe('casque-o',[(0,-.02),(.038,-.02),(.044,0),(.038,.02),(0,.02)],CUI,(BX+.62+s_*.075,-5.20,.885),28),'rotation_euler',(0,pi/2,0)) for s_ in(-1,1)]
e=grp('tour',BX+.70,-5.10,0,0);par(e,box('to-c',-.10,.10,-.22,.22,.02,.46,NOI,.008),box('to-v',.101,.103,-.20,.20,.05,.44,mat('to-v',(.01,.01,.014),.05,coat=1)));[par(e,lathe('led-to',[(.050,0),(.056,0),(.056,.003),(.050,.003)],mat('to-l',(0,0,0),1,emit=(1,.62,.28),es=5) if 'to-l' not in bpy.data.materials else bpy.data.materials['to-l'],(-.05,.2215,.11+.13*i),36)).__setattr__('rotation_euler',(-pi/2,0,0)) for i in range(3)]
hav('modern_arm_chair_01',BX,-4.10,0,pi+.22,.92)
for i in range(3):cadre=par(E_:=grp('cadre-b',BX-.72+i*.72,-5.372,1.86),box('cb-c',-.25,.25,0,.022,-.33,.33,NOI,.003));toile('toile-b%d'%i,(BX-.72+i*.72,-5.352,1.86),.36,.50,0,11+i*3,((.30,.26,.21),(.10,.12,.16),(.24,.10,.06))[i])
hav('potted_plant_04',-.35,-4.95,0,.4,1.5);hav('antique_katana_01',0,0,0) if 0 else None
# table de nuit : montre, lunettes, étui
montre(XL+.42,BY-BW/2-.26,.5205,.5);kh('SunglassesKhronos',XL+.47,BY-BW/2-.44,.5205,1.9,.95);etui(XL+.27,BY-BW/2-.22,.5205,.35);hav('Camera_01',XL+.40,BY+BW/2+.24,.5205,1.2,.72);dele('soucoupe','tasse','the',test=lambda o:abs(o.location.x-(XL+.30))<.02 and abs(o.location.y-(BY+BW/2+.26))<.02)
baskets(-1.0,-1.15,.02,2.2);journal('d',bx+1.15,BY+.52,.668,.7,'LA NUIT|LA PLUS LONGUE','Le front recule vers le nord de la ville.',D+'une.png',.26,.36)
# --- le hall : l'escalier y arrive, l'ascenseur, porte vers la terrasse
HX0,HX1,HY0,HY1=XR+.22,XR+.22+HX,-7.2,YW;HZ=ZC;DT0,DT1=-1.95,.95;SOH=bpy.data.materials.get('sol-marbre') or cmarble_('sol-marbre')
if 'cmarble' not in globals():exec(ROOM[ROOM.index('def cmarble'):ROOM.index("SOL=cmarble")])
SOH=bpy.data.materials.get('sol-marbre') or cmarble('sol-marbre',(.030,.024,.020),(.42,.30,.17),.75,3.1,.20);sx0,sx1,sy0,sy1=3.02,4.35,-6.35,-2.15
for q in((HX0,sx0,HY0,HY1),(sx1,HX1,HY0,HY1),(sx0,sx1,HY0,sy0),(sx0,sx1,sy1,HY1)):box('h-sol',*q,-.10,0,SOH)
box('h-plafond',HX0-.1,HX1,HY0,HY1,HZ,HZ+.1,CEI);box('h-ouest',HX0-.01,HX0,HY0,DY0-.0,0,HZ,WN2) if 0 else None
def mur(x0,x1,y,z0,z1,m,n='h-mur',e=.10):box(n,x0,x1,y,y+e,z0,z1,m)
BDY0,BDY1=-6.95,-6.05# porte de la salle de bain
box('h-ouest',HX0,HX0+.014,BDY1+.05,DY0-.05,0,HZ,WN2);box('h-ouest',HX0,HX0+.014,DY1+.05,HY1,0,HZ,WN2);box('h-ouest',HX0,HX0+.014,DY0-.05,DY1+.05,2.74,HZ,WN2);box('h-ouest',HX0,HX0+.014,BDY0-.05,BDY1+.05,2.36,HZ,WN2);box('h-ouest',HX0-.22,HX0,HY0-.02,BDY0-.0,0,HZ,WN2);box('h-ouest',HX0-.22,HX0-.012,BDY1,-5.4,0,HZ,CRE);box('h-ouest',HX0-.22,HX0-.012,BDY0,BDY1,2.31,HZ,CRE)
for a,b,h in((DY0,DY1,2.72),(BDY0,BDY1,2.31)):
    for y in(a-.05,b):box('h-cadre',HX0-.25,HX0+.02,y,y+.05,0,h+.05,BRZ,.004)
    box('h-cadre',HX0-.25,HX0+.02,a-.05,b+.05,h,h+.05,BRZ,.004)
box('h-sud',EV[0] if 0 else HX0-.02,1.72-.09,HY0-.1,HY0,0,HZ,WN2);box('h-sud',2.68+.09,HX1,HY0-.1,HY0,0,HZ,WN2);box('h-sud',1.72-.09,2.68+.09,HY0-.1,HY0,2.41,HZ,WN2);ascenseur((1.72,2.68),HY0-.01,0,1)
# façade est du hall : vitrée vers la terrasse ; nord : vitré
box('h-est',HX1-.10,HX1,HY0,DT0-2.4,0,HZ,WN2);box('h-est',HX1-.10,HX1,DT1+.05,HY1,0,HZ,WN2);box('h-est',HX1-.10,HX1,DT0-2.4,DT1+.05,2.72,HZ,WN2)
for y in(DT0-2.4,DT0,DT1):box('h-montant',HX1-.09,HX1-.01,y-.03,y+.03,0,2.72,BLK,.004)
box('h-rail',HX1-.10,HX1,DT0-2.4,DT1,2.66,2.74,BLK,.004);box('h-seuil',HX1-.10,HX1+.02,DT0,DT1,-.06,.004,MAR);VITR.append(dict(o=(HX1-.05,DT0-2.4,0),u=(0,2.4,0),v=(0,0,2.70)))
for x in(HX0+.02,(HX0+HX1)/2,HX1-.03):box('h-montant',x-.028,x+.028,HY1-.07,HY1+.07,0,HZ,BLK,.004)
for z0,z1 in((0,.10),(HZ-.10,HZ)):box('h-rail',HX0,HX1,HY1-.07,HY1+.07,z0,z1,BLK,.004)
VITR.append(dict(o=(HX0,HY1,0),u=(HX1-HX0,0,0),v=(0,0,HZ)));VITR.append(dict(o=(WL_,YW,0),u=(WR_-WL_,0,0),v=(0,0,ZC)))
# garde-corps de l'escalier
for (x0,y0),(x1,y1) in(((sx0,sy0+.55),(sx0,sy1)),((sx0,sy1),(sx1,sy1)),((sx1+.0,sy1),(sx1,sy0))):
    tub((x0,y0,.98),(x1,y1,.98),.021,BRS,16);L_=math.hypot(x1-x0,y1-y0);n=max(2,round(L_/.13))
    for i in range(n+1):t=i/n;tub((x0+(x1-x0)*t,y0+(y1-y0)*t,0),(x0+(x1-x0)*t,y0+(y1-y0)*t,.97),.0055,BRS,8)
box('h-console',HX0+.02,HX0+.42,-4.6,-3.0,.78,.83,MAR,.004);box('h-console-p',HX0+.02,HX0+.38,-4.5,-4.46,0,.78,BRS,.003);box('h-console-p',HX0+.02,HX0+.38,-3.14,-3.10,0,.78,BRS,.003);hav('ornate_mirror_01',HX0+.02,-3.8,1.18,pi/2,.95);hav('brass_candleholders',HX0+.22,-4.25,.83,0,.9);hav('ceramic_vase_02',HX0+.22,-3.35,.83,.4,.8);hav('binoculars',HX0+.24,-3.85,.83,.7,.9)
box('h-tapis',HX0+.10,3.0-.1,-6.0,-2.3,0,.012,fin('floor.carpet-wool',.9,tint=(.30,.085,.055),sat=.9,nor=2),.004);pot(HX1-.45,-6.65,.5,.24,NOI);hav('pachira_aquatica_01',HX1-.45,-6.65,.42,.8,1.15,keep=[3]);hav('bronze_whale_statue',4.75,1.05,0,2.2,.62)
toile('toile-h',(HX1-.105,-5.75,1.75),1.0,1.4,pi/2,9);[spot('hall-l',(x,y,HZ-.05),(x2,y2,z2),p,50) for x,y,x2,y2,z2,p in((HX0+1.1,-3.8,HX0,-3.8,1.4,44),(4.2,-5.75,HX1,-5.75,1.6,40),(2.2,-6.0,2.2,-7.1,1.0,30),(3.4,.2,3.6,-.6,0,46),(2.2,-1.2,2.2,-1.3,0,26),(4.75,-.1,4.75,1.0,.4,34))]
area('hall-led',(HX0+.10,-2.8,HZ-.04),(0,.5,0),.06,8.0,70);area('hall-l2',(3.4,-.4,HZ-.03),(0,0,0),2.4,.12,46);area('hall-l3',(2.3,-6.75,HZ-.03),(0,0,0),1.2,.10,16)
# patère : peignoir de soie
def peignoir(x,y,z,rz,c=(.03,.05,.11)):
    m=mat('soie',c,.32,sheen=.6);e=grp('peignoir',x,y,z,rz);par(e,surf('pg',lambda i,j:((i-.5)*(.36+.16*j)+.012*math.sin(i*31+j*3),-.05-.035*(1-abs(2*i-1)**2)-.028*math.sin(i*19+j*2)*(.35+j*.9),-.02-1.12*j-.05*abs(2*i-1)**3*(1-j)),60,40,m));[par(e,surf('pg-m',lambda i,j,s_=s_:(s_*(.17+.05*j+.045*math.cos(2*pi*i)),-.05+.04*math.sin(2*pi*i),-.05-.55*j),20,14,m,cu=True)) for s_ in(-1,1)];par(e,lathe('patere',[(0,0),(.02,0),(.02,.05),(.026,.055),(0,.06)],BRS,(0,0,0),16)).rotation_euler=(pi/2,0,0);return e
peignoir(HX0+.03,-5.62,1.80,-pi/2+pi)
# --- la salle de bain : marbre noir, baignoire face à la ville
SX0_,SX1_,SY0_,SY1_=-5.6,HX0-.22,-10.0,-5.55;H=2.95;MB=bpy.data.materials.get('marbre-clair') or cmarble('marbre-clair',(.62,.58,.52),(.22,.17,.12),1.1,5.2,.18)
box('s-sol',SX0_,SX1_,SY0_,SY1_,-.1,0,SOH);box('s-sol',SX1_,HX0,BDY0,BDY1,-.1,.002,MAR);box('s-plafond',SX0_,SX1_,SY0_,SY1_,H,H+.4,CEI);box('s-nord',SX0_,SX1_,SY1_,SY1_+.05,0,H,MAR);box('s-est',SX1_,SX1_+.05,SY0_,BDY0,0,H,MAR);box('s-est',SX1_,SX1_+.05,BDY1,SY1_,0,H,MAR);box('s-est',SX1_,SX1_+.05,BDY0,BDY1,2.31,H,MAR)
WSY0,WSY1=-9.6,-6.3
box('s-ouest',SX0_-.05,SX0_,SY0_,WSY0,0,H,MAR);box('s-ouest',SX0_-.05,SX0_,WSY1,SY1_,0,H,MAR)
for y in(WSY0,(WSY0+WSY1)/2,WSY1):box('s-montant',SX0_-.05,SX0_+.05,y-.026,y+.026,0,H,BLK,.004)
for z0,z1 in((0,.08),(H-.08,H)):box('s-rail',SX0_-.05,SX0_+.05,WSY0,WSY1,z0,z1,BLK,.004)
VITR.append(dict(o=(SX0_,WSY0,0),u=(0,WSY1-WSY0,0),v=(0,0,H)))
for x in(SX0_+.03,-3.2,-.9,SX1_-.03):box('s-montant',x-.026,x+.026,SY0_-.05,SY0_+.05,0,H,BLK,.004)
for z0,z1 in((0,.08),(H-.08,H)):box('s-rail',SX0_,SX1_,SY0_-.05,SY0_+.05,z0,z1,BLK,.004)
VITR.append(dict(o=(SX0_,SY0_,0),u=(SX1_-SX0_,0,0),v=(0,0,H)))
# baignoire îlot
bx_,by_=-4.35,-7.95;CER=mat('ceramique',(.80,.78,.74),.12,coat=.7)
def Fb(i,j):
    a=2*pi*i;P=[(0,.02),(.60,.02),(.72,.06),(.86,.34),(.93,.58),(1.0,.60),(.985,.615),(.94,.60),(.86,.36),(.76,.16),(.5,.12),(0,.12)];k=j*(len(P)-1);q=min(len(P)-2,int(k));t=k-q;r=P[q][0]+(P[q+1][0]-P[q][0])*t;z=P[q][1]+(P[q+1][1]-P[q][1])*t;c,s_=math.cos(a),math.sin(a);n=2.6;d_=(abs(c)**n+abs(s_)**n)**(-1/n);return (bx_+.42*r*c*d_,by_+.92*r*s_*d_,z+(.09*abs(s_)**4*(r>.8)*max(0,(z-.3)/.3)))
surf('baignoire',Fb,96,55,CER,cu=True);EAB=mat('eau-bain',(.80,.95,1),.02,trans=1);EAB.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.33
surf('eau-bain',lambda i,j:(bx_+.375*j*math.cos(2*pi*i)*(abs(math.cos(2*pi*i))**2.6+abs(math.sin(2*pi*i))**2.6)**(-1/2.6),by_+.82*j*math.sin(2*pi*i)*(abs(math.cos(2*pi*i))**2.6+abs(math.sin(2*pi*i))**2.6)**(-1/2.6),.50),64,8,EAB,cu=True)
MOU=mat('mousse',(.85,.85,.86),.6,sheen=.3);Rm=random.Random(4)
for i in range(150):
    a,r=Rm.uniform(0,6.28),Rm.uniform(0,1)**.5;x,y=bx_+.32*r*math.cos(a),by_+.10+.60*r*math.sin(a)
    if Rm.random()<.8:q=Rm.uniform(.014,.045);o=lathe('mousse',[(q*math.sin(k*pi/8),-q*math.cos(k*pi/8)*.7) for k in range(9)],MOU,(x,y,.505),12)
hav('rubber_duck_toy',bx_+.05,by_-.52,.488,2.2,.9);tubep('bain-r',[(bx_+.62,by_+.25,0),(bx_+.62,by_+.25,.85),(bx_+.62,by_+.25,.98),(bx_+.52,by_+.22,1.02),(bx_+.36,by_+.18,.99),(bx_+.35,by_+.18,.93)],.016,BRS)
box('bain-p',bx_-.46,bx_+.46,by_+.42,by_+.62,.655,.675,WO,.004);coupe(bx_+.22,by_+.52,.675,(.30,.02,.03));z=book(bx_-.12,by_+.52,.675,.15,.21,.022,1.45,(.045,.065,.085))
# double vasque, miroir, serviettes
vx=SX1_;box('v-meuble',vx-.56,vx-.01,-9.55,-7.45,.30,.82,WO,.006);box('v-plan',vx-.59,vx,-9.58,-7.42,.82,.86,MB,.004)
for y in(-9.02,-7.98):lathe('vasque',[(0,.015),(.12,.02),(.20,.09),(.215,.13),(.205,.13),(.19,.09),(.12,.035),(0,.03)],CER,(vx-.31,y,.86),56);tubep('v-rob',[(vx-.06,y,.86),(vx-.06,y,1.10),(vx-.07,y,1.17),(vx-.15,y,1.18),(vx-.22,y,1.15),(vx-.22,y,1.10)],.012,BRS)
box('v-miroir',vx-.02,vx-.012,-9.5,-7.5,1.15,2.25,mat('miroir-b',(.9,.9,.9),.01,1),.001);box('led-mir',vx-.012,vx-.004,-9.52,-7.48,1.12,1.14,LG3);box('led-mir',vx-.012,vx-.004,-9.52,-7.48,2.26,2.28,LG3);box('v-parf',vx-.18,vx-.12,-8.58,-8.52,.86,.96,CRI,.008);box('v-parf',vx-.18,vx-.13,-8.46,-8.42,.86,.93,mat('ambre',(.6,.25,.05),.05,trans=1),.006);lathe('v-parf-b',[(.012,.10),(.012,.125),(0,.125)],GOL,(vx-.15,-8.55,.86),16)
for i in range(4):mou('serviette-b',vx-.50,vx-.16,-8.62+0*i,-8.30,.36+i*.075-0,.43+i*.075,LIN,.03,.004,i) if 0 else None
hav('potted_plant_01',-5.15,-6.0,0,.3,1.3);peignoir(-1.6,SY1_-.01,1.80,0,(.62,.55,.46));[o.__setattr__('rotation_euler',(0,0,0)) for o in()]
box('s-banc',-3.4,-2.5,-6.05,-5.70,.40,.44,WO,.005);[box('s-banc-p',x-.015,x+.015,-6.02,-5.73,0,.40,BRS,.002) for x in(-3.3,-2.6)];[mou('serviette-b',-3.3,-2.95,-6.02,-5.74,.44+i*.07,.505+i*.07,LIN,.03,.004,i) for i in range(4)];hav('ceramic_vase_03',-2.68,-5.88,.44,0,.6)
for x,y,h in((-3.62,-7.35,.13),(-3.50,-7.45,.08),(-3.60,-8.75,.15),(-3.48,-8.62,.07),(-5.25,-6.9,.12),(-5.30,-9.1,.16),(-5.18,-9.0,.09)):lathe('bougie',[(0,0),(.034,0),(.034,h),(.026,h-.006),(0,h-.006)],WX_ if 'WX_' in globals() else (WX_:=mat('cire-b',(.82,.74,.60),.5,emit=(1,.72,.4),es=.5)),(x,y,0),24);pt('bougie-l',(x,y,h+.05),3.0,.012)
box('s-tapis',-3.75,-3.05,-8.6,-7.4,0,.02,fin('floor.carpet-wool',.5,tint=(.8,.75,.68),sat=.3,nor=2),.006)
area('bain-l',(bx_,by_,H-.03),(0,0,0),.10,2.6,60);area('miroir-l',(vx-.10,-8.5,1.7),(0,pi/2,0),.9,1.9,40);area('s-l',(-1.0,-7.0,H-.03),(0,0,0),1.6,.10,60);spot('s-spot',(-1.8,-6.9,H-.05),(-1.8,SY1_,1.2),26,60)
# lampes de la chambre
LUC,LUT=[],[]
XR,HXs=CX1,HX
L_=LU.split('\n');GA=[l for l in L_ if l.startswith(("for s_ in(-1,1):pt('opale","pt('abat-l'","for q in((-2.1","for x in(-5.02"))];exec('\n'.join(GA));area('tete-l',(XL+.03,BY,1.68),(pi,.35,0),.03,3.9,62);spot('bureau-l',(BX,-3.9,3.0),(BX,-5.2,.8),20,56);pt('lampe-b',(BX-.72,-4.95,1.18),9,.03);area('ecran-l',(BX,-5.05,1.08),(-pi/2,0,0),1.2,.34,5).data.color=(.55,.70,1.);area('tv-l',(XR-.14,TVY,TVZ),(0,pi/2,0),1.1,2.0,9).data.color=(.70,.80,1.);spot('tapis-l',(-2.4,-2.2,3.0),(-2.4,-2.2,0),30,95)
# ================= la terrasse =================
avT=tout();TE=TE.replace("TX0,TX1,TY0,TY1=XR+.22,13.6,-6.6,3.3","TX0,TX1,TY0,TY1=XR+.22,16.2,-6.6,3.3")
i=TE.index("# mur de la chambre, côté dehors");j=TE.index("# haie au sud et à l'est");MUR_=TE[i:j];TE=TE[:i]+TE[j:]
TE=TE.replace("tint=(.46,.42,.37),rmul=.62,nor=.5)\nbox('t-fond'","tint=(.40,.43,.47),rmul=.62,nor=.5)\nbox('t-fond'").replace('tint=(.20,.52,.58)','tint=(.26,.60,.84)')
exec(TE);exec('\n'.join(l for l in L_ if l.startswith(("pt('foyer-1'","for p in AL","for x,y,h in((4.55","[pt('bassin-l'","for x in(3.0,5.6"))))
area('bar-l',(BXa+.10,-4.98,1.40),(0,.4,0),.05,1.9,4);[area('bar-l',(BXa+.06,-4.98,z-.05),(0,.7,0),.04,1.9,5) for z in(1.86,2.30)];spot('bar-s',(BXa+1.9,-4.98,3.4),(BXa+.9,-4.98,.9),46,80)
STO=fin('wall.stone',1.8,tint=(.34,.31,.28))
for a,b,z0,z1 in((TY0,DT0-2.4,0,3.6),(DT1+.05,TY1,0,3.6),(DT0-2.4,DT1+.05,2.74,3.6)):box('t-mur',TX0-.005,TX0+.022,a,b,z0,z1,STO)
box('t-corniche',TX0-.2,TX0+.35,TY0,TY1,3.42,3.62,BLK,.01)
for y in(DT1+.45,):lathe('applique',[(.045,0),(.05,0),(.05,.26),(.045,.26)],BRS,(TX0+.08,y,1.75),24);lathe('applique-e',[(.043,.03),(.043,.23)],LG3,(TX0+.08,y,1.75),24);pt('applique-l',(TX0+.17,y,2.12),34,.03);pt('applique-l',(TX0+.17,y,1.64),34,.03)
exec(open(D+'terrasse.py').read())
for o in tout()-avT:
    if o.type=='LIGHT' and o.name.startswith(('bassin','jac')):o.visible_glossy=False;o.visible_transmission=False;o.data.color=(.34,.74,1.)
    if o.type=='LIGHT' and o.name.startswith('bassin'):o.data.energy*=.95
for x,y,p in((3.3,-1.9,26),(6.2,-1.0,20),(9.9,-3.4,34),(12.6,-1.4,24),(15.2,-2.2,22),(4.2,1.6,20)):area('t-amb',(x,y,3.3),(0,0,0),1.2,1.2,p).visible_glossy=False
bpy.context.view_layer.update()
for o in tout()-avT:
    if o.parent is None:o.location.x+=HX
for v in VITR[NVT:]:v['o']=(v['o'][0]+HX,v['o'][1],v['o'][2])
# tout l'étage monte
for o in tout()-av:
    if o.parent is None:o.location.z+=ZU
