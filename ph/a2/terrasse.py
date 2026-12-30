# terrasse.py : billard, jacuzzi, sa femme au bord de l'eau (repère de la terrasse avant décalage)
NVT=len(VITR);VITR.append(dict(o=(TX0,TY1-.02,ZU*0+.04),u=(PX0-.28-TX0,0,0),v=(0,0,1.04)));VITR.append(dict(o=(PX1+.28,TY1-.02,.04),u=(TX1-PX1-.28,0,0),v=(0,0,1.04)));VITR.append(dict(o=(TX1-.02,-1.2,.04),u=(0,TY1+1.2,0),v=(0,0,1.04)))
# billard : tapis bleu nuit, bois de noyer, poches de cuir
BIX,BIY=13.1,-3.95;LJ,WJ=2.24,1.12;ZB_=.80;FEU_=fin('fabric.linen',.25,tint=(.035,.075,.16),sat=.2,nor=.4);e=grp('billard',BIX,BIY,0,0);F2=FEU_
par(e,box('bi-lit',-WJ/2-.05,WJ/2+.05,-LJ/2-.05,LJ/2+.05,ZB_-.04,ZB_,F2))
pc=.062;pm=.066
for sx_ in(-1,1):
    for a,b in((-LJ/2+pc,-pm),(pm,LJ/2-pc)):
        x0=sx_*WJ/2;v=[(x0,a,ZB_+.036),(x0,b,ZB_+.036),(x0+sx_*.05,a-.02*(a<-1),ZB_+.040),(x0+sx_*.05,b+.02*(b>1),ZB_+.040),(x0+sx_*.012,a,ZB_),(x0+sx_*.012,b,ZB_)];d=bpy.data.meshes.new('bande');d.from_pydata(v,[],[(0,1,3,2),(4,5,1,0),(4,0,2),(5,3,1)]);d.materials.append(F2);par(e,obj('bi-bande',d))
for sy_ in(-1,1):
    a,b=-WJ/2+pc,WJ/2-pc;y0=sy_*LJ/2;v=[(a,y0,ZB_+.036),(b,y0,ZB_+.036),(a-.02,y0+sy_*.05,ZB_+.040),(b+.02,y0+sy_*.05,ZB_+.040),(a,y0+sy_*.012,ZB_),(b,y0+sy_*.012,ZB_)];d=bpy.data.meshes.new('bande');d.from_pydata(v,[],[(0,1,3,2),(4,5,1,0),(4,0,2),(5,3,1)]);d.materials.append(F2);par(e,obj('bi-bande',d))
for sx_ in(-1,1):
    for a,b in((-LJ/2+.02,-.07),(.07,LJ/2-.02)):par(e,box('bi-bois',*sorted((sx_*(WJ/2+.05),sx_*(WJ/2+.17))),a,b,ZB_-.03,ZB_+.045,WO,.012))
for sy_ in(-1,1):par(e,box('bi-bois',-WJ/2+.02,WJ/2-.02,*sorted((sy_*(LJ/2+.05),sy_*(LJ/2+.17))),ZB_-.03,ZB_+.045,WO,.012))
POC=[(sx_*(WJ/2+.028),sy_*(LJ/2+.028)) for sx_ in(-1,1) for sy_ in(-1,1)]+[(sx_*(WJ/2+.045),0) for sx_ in(-1,1)]
for x,y in POC:par(e,lathe('bi-poche',[(.057,.004),(.055,-.09),(.03,-.14),(0,-.15)],NOI,(x,y,ZB_),32),lathe('bi-laiton',[(.057,.036),(.066,.047),(.105,.047),(.112,.040),(.112,-.03)],GOL,(x,y,ZB_),40),lathe('bi-trou',[(0,.0008),(.057,.0008)],mat('trou',(.002,.002,.002),1) if 'trou' not in bpy.data.materials else bpy.data.materials['trou'],(x,y,ZB_),32))
par(e,box('bi-c',-WJ/2-.12,WJ/2+.12,-LJ/2-.12,LJ/2+.12,ZB_-.24,ZB_-.03,WO,.02),box('bi-f',-WJ/2-.125,WJ/2+.125,-LJ/2-.125,LJ/2+.125,ZB_-.20,ZB_-.192,GOL))
for a in(-1,1):
    for b in(-1,1):par(e,lathe('bi-pied',[(0,0),(.05,0),(.055,.03),(.04,.06),(.05,.30),(.075,.50),(.085,.58),(0,.58)],WO,(a*(WJ/2-.02),b*(LJ/2-.06),0),28))
for s_ in(-1,1):
    for k in(1,2,3):
        for sx_ in(-1,1):par(e,lathe('bi-point',[(0,.0005),(.005,.0005)],IVO,(sx_*(WJ/2+.11),s_*LJ/2*k/4,ZB_+.0452),12))
# rampe de laiton au-dessus, portique noir
for y in(-LJ/2-.62,LJ/2+.62):
    for x in(-1.0,1.0):box('bi-port',BIX+x-.03,BIX+x+.03,BIY+y-.03,BIY+y+.03,0,2.75,BLK,.004)
    box('bi-port',BIX-1.03,BIX+1.03,BIY+y-.03,BIY+y+.03,2.69,2.75,BLK,.004)
for x in(-1.0,0,1.0):box('bi-port',BIX+x-.03,BIX+x+.03,BIY-LJ/2-.65,BIY+LJ/2+.65,2.69,2.75,BLK,.004)
for y in(-.72,0,.72):lathe('bi-abat',[(.02,.20),(.05,.17),(.17,.02),(.175,0),(.168,0),(.16,.02),(.04,.16)],BRS,(BIX,BIY+y,1.86),44);lathe('bi-amp',[(.04*math.sin(k*pi/12),-.04*math.cos(k*pi/12)) for k in range(13)],LG3,(BIX,BIY+y,1.92),20);tub((BIX,BIY+y,2.05),(BIX,BIY+y,2.70),.004,BLK,8);spot('billard-l',(BIX,BIY+y,1.90),(BIX,BIY+y,0),260,120,.05)
box('bi-tapis',BIX-1.15,BIX+1.15,BIY-1.75,BIY+1.75,0,.012,fin('floor.carpet-wool',.9,tint=(.30,.085,.055),sat=.9,nor=2),.004)
# râtelier : queues, triangle
box('ratelier',15.42,15.50,-5.4,-4.5,.05,1.75,WO,.006) if 0 else None
for i in range(4):tub((BIX+1.02,BIY-1.45+i*.07,.02),(BIX+1.0,BIY-1.62+i*.06,1.47),.0085,(WO,IVO,WO,LQ)[i],12)
# jacuzzi rond, surélevé, eau lumineuse
JX,JY,JR,JH=14.55,1.15,1.18,.62;lathe('jac-ext',[(JR+.16,0),(JR+.16,JH-.05),(JR+.18,JH-.04),(JR+.18,JH),(JR,JH),(JR-.03,JH-.05),(JR-.03,.42),(JR-.45,.40),(JR-.48,.10),(0,.10)],TEK if 0 else MAR,(JX,JY,0),96)
for i in range(72):a=2*pi*i/72;o=box('jac-latte',-.045,.045,-.012,.012,.02,JH-.06,TEK,.003);o.location=(JX+(JR+.172)*math.cos(a),JY+(JR+.172)*math.sin(a),0);o.rotation_euler=(0,0,a+pi/2)
EJ=EAU.copy();EJ.name='eau-jac';surf('eau-jac',lambda i,j:(JX+(JR-.035)*j*math.cos(2*pi*i),JY+(JR-.035)*j*math.sin(2*pi*i),JH-.115+.012*math.sin(j*17+i*31)*math.sin(i*2*pi*5+j*8)*(j<.98)),96,30,EJ,cu=True).visible_shadow=False
Rj=random.Random(9)
for i in range(420):
    a,r=Rj.uniform(0,6.28),(Rj.random()**.5)*(JR-.08);n_=NZ.noise((r*math.cos(a)*2.2,r*math.sin(a)*2.2,3))
    if n_>.02:q=Rj.uniform(.008,.030);lathe('jac-mousse',[(q*math.sin(k*pi/6),-q*.6*math.cos(k*pi/6)) for k in range(7)],bpy.data.materials.get('mousse') or mat('mousse',(.85,.85,.86),.6),(JX+r*math.cos(a),JY+r*math.sin(a),JH-.11),10)
for i in range(3):box('jac-marche',JX-JR-.17-.36*(1),JX-JR-.10,JY-.45,JY+.45,0,.31,TEK,.008) if i==0 else None
for a in range(6):pt('jac-l',(JX+.75*math.cos(a*1.05),JY+.75*math.sin(a*1.05),.30),9,.05).data.color=(.45,.85,1.)
mou('serviette',JX-1.95,JX-1.55,JY-1.35,JY-1.0,.0,.10,LIN,.04,.004,3);champagne(JX-JR-.55,JY-.70,.0,2.);[setattr(o,'name','bassin-c') for o in()]
for x in(6.6,8.6,10.6,12.2):pass
herbes(TX1-.42,TX1-.08,2.45,3.2,.72,900,7)
SITE=dict(billard=(BIX,BIY),jac=(JX,JY,JR,JH),bassin=(PX0,PX1,PY0_,PY1_),femme=(8.05,-.14))

if 'sansfemme' not in A0:
    exec(open(D+'femme.py').read());avF=tout();femme(7.75,PY0_-.115,.018,-.10);NOMF=tout()-avF
    for o in NOMF:o['femme']=1
    coupe(8.25,PY0_-.22,.018)
