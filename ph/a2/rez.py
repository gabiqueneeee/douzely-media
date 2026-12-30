# rez.py : le rez-de-chaussée, ce qui s'ajoute au salon et à la bibliothèque ; puis la cuisine et l'ascenseur
def dele(*noms,test=None):
    for o in list(bpy.data.objects):
        if any(o.name==n or o.name.startswith(n+'.') for n in noms) and (test is None or test(o)):bpy.data.objects.remove(o,do_unlink=True)
def mwx(o):b=[o.matrix_world@Vector(c) for c in o.bound_box];return min(p.x for p in b),max(p.x for p in b)
def rez():
    global KX0,KX1,EVx
    # --- mur du fond : ouverture vers la cuisine, porte de l'ascenseur
    dele('fond','panneau');KX0,KX1=-2.55,.35;OZ=2.72;EVx=(1.72,2.68)
    for a,b,z0,z1 in((XL,KX0,0,ZC),(KX1,EVx[0],0,ZC),(EVx[1],XR,0,ZC),(KX0,KX1,OZ,ZC),(EVx[0],EVx[1],2.32,ZC)):box('fond',a,b,-7.22,-7,z0,z1,PLA)
    for a,b in((XL,KX0-.07),(KX1+.07,EVx[0]-.06),(EVx[1]+.06,XR)):
        n=max(1,round((b-a)/.6))
        for i in range(n):box('panneau',a+(b-a)*i/n+.003,a+(b-a)*(i+1)/n-.003,-7.0,-6.975,0,ZC,WN2,.003)
    for a,b,z in((KX0-.07,KX1+.07,OZ+.07),(EVx[0]-.06,EVx[1]+.06,2.38)):
        for i in range(max(1,round((b-a)/.6))):n=max(1,round((b-a)/.6));box('panneau',a+(b-a)*i/n+.003,a+(b-a)*(i+1)/n-.003,-7.0,-6.975,z,ZC,WN2,.003)
    for a,b in((KX0-.07,KX0+.01),(KX1-.01,KX1+.07)):box('cadre-k',a,b,-7.25,-6.955,0,OZ+.07,BRZ,.006)
    box('cadre-k',KX0-.07,KX1+.07,-7.25,-6.955,OZ-.01,OZ+.07,BRZ,.006);ascenseur(EVx,-6.99,0,1)
    # --- coin musique : phonographe, vinyles, enceintes
    box('console-m',-4.72,-3.10,-6.93,-6.42,.10,.62,LQ,.008);box('console-md',-4.75,-3.07,-6.95,-6.40,.62,.645,MAR,.004)
    for i in range(3):box('poignee-m',-4.20+i*.54,-4.192+i*.54,-6.42,-6.408,.26,.46,BRS,.002)
    phono(-3.92,-6.66,.676,pi+.10);enceinte(-4.96,-6.60,pi-.22);enceinte(-2.88,-6.60,pi+.16)
    # vinyles : une caisse par terre, une pile, trois pochettes au mur
    def pochette(k,s=600):
        R_=random.Random(k);P_=((24,30,44),(120,30,24),(198,160,96),(228,216,192),(18,18,20),(44,78,72),(170,92,40));a,b,c=R_.sample(P_,3);im=PI.new('RGB',(s,s),a);q=PD.Draw(im);t=k%5
        if t==0:[q.ellipse((s*.5-r,s*.52-r,s*.5+r,s*.52+r),fill=(b if i%2 else c)) for i,r in enumerate(range(230,20,-34))]
        elif t==1:[q.rectangle((s*(.1+i*.1),s*(.85-.62*abs(math.sin(i*1.1+k))),s*(.17+i*.1),s*.85),fill=b if i%3 else c) for i in range(8)]
        elif t==2:q.polygon([(0,s),(s*.6,s*.2),(s,s)],fill=b);q.ellipse((s*.62,s*.12,s*.84,s*.34),fill=c)
        elif t==3:[q.line((s*.1,s*(.3+i*.045),s*.9,s*(.3+i*.045+.12*math.sin(i*.7+k))),b if i%2 else c,9) for i in range(13)]
        else:q.rectangle((s*.1,s*.24,s*.9,s*.9),fill=b);q.pieslice((s*.2,s*.34,s*.8,s*.94),200,340,fill=c)
        q.text((s*.08,s*.06),('MINUIT','NOCTURNE','BLUE HOUR','SWING','LE GRAND ORCHESTRE','AUTUMN','RIVE GAUCHE','42ND STREET')[k%8],c if c!=a else b,fnt(44,1,k%2));q.text((s*.08,s*.145),'STÉRÉO · 33 TOURS',b,fnt(20,0,0));return imat('poch%d'%k,image('p%d'%k,im),.45)
    for i in range(3):
        x=-4.52+i*.60;par(E_:=grp('cadre-v',x,-6.968,2.02),box('cv-c',-.20,.20,-.006,.022,-.20,.20,NOI,.003),quad('cv-p',[(.158,.0235,-.158),(-.158,.0235,-.158),(-.158,.0235,.158),(.158,.0235,.158)],pochette(i)))
    E_=grp('caisse-v',-2.86,-5.80,0,-1.45);par(E_,box('cs-f',-.19,.19,-.17,.17,.02,.035,WO),box('cs-a',-.19,.19,-.185,-.17,.02,.24,WO,.003),box('cs-a',-.19,.19,.17,.185,.02,.24,WO,.003),box('cs-a',-.19,-.175,-.17,.17,.02,.24,WO,.003),box('cs-a',.175,.19,-.17,.17,.02,.24,WO,.003))
    for i in range(16):
        o=par(E_,box('vinyl',-.155,.155,-.0018,.0018,0,.31,NOI if i%3==0 else mat('po%d'%i,random.choice(((.35,.05,.03),(.6,.45,.2),(.05,.09,.16),(.65,.6,.5),(.08,.2,.18))),.5)));o.location=(0,-.13+i*.0165,.037);o.rotation_euler=(-.16-.01*i,0,0)
    o=par(E_,quad('vinyl-p',[(-.155,0,0),(.155,0,0),(.155,0,.31),(-.155,0,.31)],pochette(9)));o.location=(0,-.155,.04);o.rotation_euler=(-.14,0,0)
    disque(grp('dq',-4.40,-6.64,.6455),0,0,0,n='disque-pose',lab=(.05,.12,.30))
    # buste sur colonne, aquarium sous l'escalier
    box('gaine',.72,1.10,-6.88,-6.50,0,1.02,MAR,.005);hav('marble_bust_01',.91,-6.69,1.02,pi+.35,1.12);dele('console','console-d');dele('decor.vase-brass','decor.books',test=lambda o:3.8<o.location.x<4.1 and -5.6<o.location.y<-4.6 and .5<o.location.z<.6) if 0 else None
    for e_ in [o for o in bpy.data.objects if o.parent is None and o.type=='EMPTY' and 3.8<o.location.x<4.1 and -5.6<o.location.y<-4.6 and .5<o.location.z<.6]:
        for c in list(e_.children_recursive)+[e_]:bpy.data.objects.remove(c,do_unlink=True)
    aquarium(3.95,-5.0)
    # chat tigré sur le canapé, champagne, journaux, baskets
    chat(-2.20,-1.47,.497,-.42+pi/2+.28);champagne(TX+.33,TY+.20,.418,.8);coupe(TX-.02,TY+.36,.418);coupe(TX+.12,TY+.40,.418)
    journal('a',TX-.24,TY-.30,.420,.55,'LA GUERRE|EST DÉCLARÉE','Des explosions secouent Manhattan. Les ponts restent ouverts.',D+'une.png',.27,.37)
    journal('b',cx+dx_*1.02+.02,cy+dy_*1.02,.438,ph_+.35,'NEW YORK|TIENT BON','« La ville ne dort toujours pas », dit le maire.',D+'une.png',.28,.38);baskets(-.62,-3.42,.02,.5)
    hav('horse_statue_01',-4.62,YW-.24,1.145,pi-.5,1.35);hav('Camera_01',TX-.40,TY+.22,.50,.4,.72);hav('mantel_clock_01',1.62,.72,.345,0,.95)
    put('plant.floor-tall',-4.80,-4.95,0,1.2,1.25,tint=(.6,.66,.55))
    for x_,z_,p_ in((-3.92,1.0,190),(-3.92,2.0,95),(.91,1.45,110),(2.2,1.1,90),(-1.1,.0,80),(-4.96,.8,60),(-2.88,.8,60)):spot('fond-l',(x_,-5.45,3.5),(x_,-6.85 if z_ else -5.6,z_),p_,42)
    for x_ in(-3.92,-1.1,.91,2.2):lathe('spot-b',[(.045,-.05),(.055,-.05),(.055,0),(0,0)],BRS,(x_,-5.45,ZC),24)
    box('tapis-k',-2.2,0,-6.6,-4.55,0,.012,fin('floor.carpet-wool',.9,tint=(.42,.12,.07),sat=.9,nor=2),.004)
def ascenseur(ev,y,z,s):
    # portes de laiton gravé, encadrement de marbre ; s : côté d'où on regarde
    a,b=ev;h=2.32;m=(a+b)/2
    box('asc-cadre',a-.09,a,y-.02,y+.05,z,z+h+.09,MAR,.004);box('asc-cadre',b,b+.09,y-.02,y+.05,z,z+h+.09,MAR,.004);box('asc-cadre',a,b,y-.02,y+.05,z+h,z+h+.09,MAR,.004);LAB=bpy.data.materials.get('laiton-b') or mat('laiton-b',(.40,.27,.13),.38,1)
    for i,(u,v) in enumerate(((a,m-.002),(m+.002,b))):
        box('asc-porte',u,v,y-.10,y-.06,z,z+h,LAB,.002)
        for k in(1,5):box('asc-filet',u+(v-u)*k/6-.002,u+(v-u)*k/6+.002,y-.061,y-.056,z+.06,z+h-.06,NOI)
        for zz in(.55,1.75):box('asc-filet',u+.03,v-.03,y-.061,y-.055,z+zz-.003,z+zz+.003,NOI)
    box('asc-ecran',m-.11,m+.11,y+.045,y+.055,z+h+.025,z+h+.068,mat('asc-e',(0,0,0),1,emit=(1,.62,.25),es=4) if 'asc-e' not in bpy.data.materials else bpy.data.materials['asc-e'],.002);box('asc-plaque',b+.15,b+.23,y-.01,y+.012,z+1.02,z+1.20,BRS,.003);lathe('asc-bouton',[(0,.010),(.016,.008),(.019,0)],mat('asc-b',(.8,.7,.5),.4,emit=(1,.7,.35),es=3) if 'asc-b' not in bpy.data.materials else bpy.data.materials['asc-b'],(b+.19,y+.012,z+1.11),24).rotation_euler=(-pi/2,0,0)
def aquarium(x,y):
    w,l,z0,h=.27,.95,.50,.66;AQ=mat('aqua-eau',(.55,.90,1),.0,trans=1);AQ.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.01
    box('aq-meuble',x-w-.02,x+w+.02,y-l-.02,y+l+.02,.04,z0-.02,LQ,.008);box('aq-socle',x-w-.03,x+w+.03,y-l-.03,y+l+.03,z0-.02,z0,BRS,.003);box('aq-haut',x-w-.02,x+w+.02,y-l-.02,y+l+.02,z0+h,z0+h+.06,LQ,.006);box('aq-fond',x+w-.01,x+w,y-l,y+l,z0,z0+h,mat('aqf',(.004,.016,.030),.6,emit=(.02,.22,.42),es=.22))
    for a in(-1,1):
        for b in(-1,1):box('aq-arete',x+a*w-.008,x+a*w+.008,y+b*l-.008,y+b*l+.008,z0,z0+h,BRS)
    SB=mat('sable',(.55,.48,.36),.95);surf('aq-sable',lambda i,j:(x-w+2*w*i,y-l+2*l*j,z0+.045+.022*math.sin(j*9+i*3)+.012*math.sin(j*23)),14,60,SB);R_=random.Random(3);RO=fin('wall.stone',.35,tint=(.30,.27,.25),nor=1.4)
    for i in range(11):
        r=R_.uniform(.04,.12);o=lathe('aq-roche',[(r*math.sin(k*pi/8)*(1+.3*R_.random()),-r*.8*math.cos(k*pi/8)) for k in range(9)],RO,(x+R_.uniform(-.05,.17),y+R_.uniform(-.85,.85),z0+.06),9);o.rotation_euler=(R_.random(),R_.random(),R_.random()*6)
    for c,n,hh in(((.05,.26,.07),260,.40),((.32,.10,.05),110,.26),((.14,.34,.05),160,.16)):
        v=[];f=[]
        for _ in range(n):
            g=R_.choice((-.7,-.42,-.1,.25,.55,.78))+R_.gauss(0,.05);px,py=x+R_.uniform(-.12,.20),y+g;a=R_.uniform(0,6.28);H=hh*R_.uniform(.5,1.1);i=len(v)
            for k in range(6):t=k/5;q=.05*t*t+.012*math.sin(t*7+a);w_=.0045*(1-t*.8);v+=[(px+math.cos(a)*q-math.sin(a)*w_,py+math.sin(a)*q+math.cos(a)*w_,z0+.05+H*t),(px+math.cos(a)*q+math.sin(a)*w_,py+math.sin(a)*q-math.cos(a)*w_,z0+.05+H*t)]
            f+=[(i+2*k,i+2*k+1,i+2*k+3,i+2*k+2) for k in range(5)]
        d=bpy.data.meshes.new('aq-algues');d.from_pydata(v,[],f);d.materials.append(mat('algue',c,.5));obj('aq-algues',d)
    area('aqua-l',(x-.02,y,z0+h-.01),(0,0,0),.30,1.75,34).data.color=(.62,.90,1.);area('aqua-l',(x-w-.02,y,z0+.35),(0,-pi/2-.5,0),.4,1.6,5).data.color=(.35,.75,1.)
    global AQU;AQU=dict(x=[x-w+.03,x+w-.05],y=[y-l+.06,y+l-.06],z=[z0+.10,z0+h-.05])
def cuisine():
    kx0,kx1,ky0,ky1,H=XL,XR,-12.4,-7.22,3.2;CAR=fin('floor.stone',1.8,tint=(.30,.27,.245),rmul=.5,nor=.5);MB=cmarble('marbre-clair',(.62,.58,.52),(.22,.17,.12),1.1,5.2,.18)
    box('k-sol',kx0,kx1,ky0,ky1,-.1,0,CAR);box('k-plafond',kx0,kx1,ky0,ky1,H,H+.4,CEI);box('k-est',kx1,kx1+.1,ky0,ky1,0,H,WN2);box('k-lin',KX1,EVx[0]-.12,ky1-.012,ky1,0,H,WN2);box('k-lin',XL,KX0,ky1-.012,ky1,0,H,WN2);box('k-lin',KX0,KX1,ky1-.012,ky1,2.79,H,WN2)
    # cage d'ascenseur
    box('k-gaine',EVx[0]-.14,EVx[1]+.14,-8.95,ky1,0,H,MAR)
    # baie sud, du sol au plafond
    for x in(kx0+.03,-2.05,1.15,kx1-.03):box('k-montant',x-.028,x+.028,ky0-.07,ky0+.07,0,H,BLK,.004);box('k-filet',x-.006,x+.006,ky0+.066,ky0+.074,0,H,BRS)
    for z0,z1 in((0,.09),(H-.09,H)):box('k-rail',kx0,kx1,ky0-.07,ky0+.07,z0,z1,BLK,.004)
    VITR.append(dict(o=(kx0,ky0,0),u=(kx1-kx0,0,0),v=(0,0,H)))
    # mur ouest : colonnes de noyer, four, plan de travail et crédence de marbre
    x0=kx0;box('k-ouest',kx0-.1,kx0,ky0,ky1,0,H,WN2);box('k-bas',x0,x0+.64,-11.4,-7.9,.10,.88,LQ,.004);box('k-plan',x0,x0+.67,-11.42,-7.9,.88,.92,MB,.004);box('k-cred',x0,x0+.02,-11.42,-7.9,.92,1.50,MB)
    for i in range(1,6):box('k-joint',x0+.638,x0+.642,-11.4+i*.583-.002,-11.4+i*.583+.002,.11,.87,BRS)
    box('k-gorge',x0+.60,x0+.645,-11.4,-7.9,.845,.88,BRS);box('k-haut',x0,x0+.38,-11.4,-7.9,2.02,H-.02,WN2,.004);box('k-etag',x0+.01,x0+.30,-11.4,-7.9,1.56,1.60,WN2,.004);box('led-k',x0+.03,x0+.045,-11.35,-7.95,1.548,1.556,LG3);box('led-k',x0+.03,x0+.045,-11.35,-7.95,2.008,2.016,LG3)
    box('k-colonne',x0,x0+.66,-7.9,-7.235,0,H,LQ,.004);box('k-four',x0+.655,x0+.668,-7.86,-7.28,1.0,1.46,mat('four',(.01,.01,.012),.05,coat=1),.003);box('k-poignee',x0+.69,x0+.705,-7.82,-7.32,1.50,1.515,BRS,.003);box('k-four',x0+.655,x0+.668,-7.86,-7.28,1.56,1.94,mat('four2',(.01,.01,.012),.05,coat=1),.003)
    # plaque, casseroles de cuivre, évier, machine à café
    box('k-plaque',x0+.10,x0+.58,-9.55,-8.75,.921,.926,mat('plaque',(.006,.006,.007),.04,coat=1),.002);hav('brass_pan_01',x0+.30,-9.35,.926,.6,.9);hav('brass_pot_01',x0+.36,-8.95,.926,.2,.8);hav('wooden_cutting_board',x0+.20,-10.45,.921,.2,1);hav('croissant',x0+.24,-10.40,.95,.5,1);hav('vintage_electric_kettle',x0+.26,-8.25,.92,-.6,1)
    box('k-evier',x0+.14,x0+.54,-11.15,-10.75,.9205,.9225,mat('evier',(.02,.02,.02),.3,.8),.01);tubep('k-robinet',[(x0+.09,-10.95,.92),(x0+.09,-10.95,1.20),(x0+.10,-10.95,1.33),(x0+.20,-10.95,1.36),(x0+.29,-10.95,1.32),(x0+.29,-10.95,1.24)],.012,BRS)
    for i,(n,s) in enumerate((('ceramic_vase_01',.55),('brass_pot_02',.55),('ceramic_vase_03',.5),('wooden_bowl_01',.9),('brass_vase_01',.55),('ceramic_vase_02',.55))):hav(n,x0+.16,-11.1+i*.56,1.60,i*1.3,s)
    # îlot de marbre, tabourets, suspensions, fruits, fleurs
    ix0,ix1,iy0,iy1=-2.9,.35,-10.35,-9.15;box('k-ilot',ix0+.05,ix1-.05,iy0+.32,iy1-.04,.08,.88,WN2,.004);box('k-ilot-d',ix0,ix1,iy0,iy1,.88,.94,MB,.006);box('k-jambe',ix0,ix0+.06,iy0,iy1,0,.90,MB,.004);box('k-jambe',ix1-.06,ix1,iy0,iy1,0,.90,MB,.004);box('led-k',ix0+.1,ix1-.1,iy0+.34,iy0+.35,.868,.878,LG2)
    for i,x in enumerate((-2.25,-1.28,-.31)):hav('bar_chair_round_01',x,iy0-.12,0,pi+.2*(i-1),.90)
    for x in(-2.15,-1.28,-.40):
        lathe('k-susp',[(.0,.30),(.02,.29),(.025,.22),(.05,.19),(.115,.05),(.12,0),(.112,0),(.10,.05),(.03,.18)],BRS,(x,-9.72,1.72),48);lathe('k-ampoule',[(.045*math.sin(k*pi/12),-.045*math.cos(k*pi/12)) for k in range(13)],mat('k-amp',(0,0,0),1,emit=(1,.85,.62),es=22) if 'k-amp' not in bpy.data.materials else bpy.data.materials['k-amp'],(x,-9.72,1.79),20);tub((x,-9.72,2.0),(x,-9.72,H),.003,BLK,6);pt('susp-k',(x,-9.72,1.72),24,.04)
    hav('wooden_bowl_01',-.62,-9.55,.94,0,1.5)
    for i,(n,a,b,z,s) in enumerate((('food_apple_01',0,0,.03,1),('food_pomegranate_01',.09,.02,.035,1),('lemon',-.075,.045,.04,1),('food_lime_01',.02,-.085,.04,1),('food_apple_01',-.05,-.05,.075,1),('lemon',.05,.07,.075,1))):hav(n,-.62+a,-9.55+b,.94+z,i,s)
    kh('GlassVaseFlowers',-1.55,-9.62,.94,.4,1.35,keep=[1,2,3] if 0 else None);kh('IridescentDishWithOlives',-2.35,-9.55,.94,.3,.62);coupe(-1.05,-9.95,.94,(.30,.02,.03));journal('c',-1.95,-9.95,.942,-.2,'ILS VISENT|LES TOURS','Le Chrysler touché, Midtown évacué.',D+'une.png',.28,.38)
    # mur de vin : casiers de laiton rétroéclairés derrière une vitre
    wx=kx1;wy0,wy1=-12.0,-9.10;box('vin-fond',wx-.03,wx,wy0,wy1,.10,2.85,NB);box('vin-cadre',wx-.52,wx,wy0-.06,wy0,.0,2.92,BLK,.004);box('vin-cadre',wx-.52,wx,wy1,wy1+.06,.0,2.92,BLK,.004);box('vin-cadre',wx-.52,wx,wy0,wy1,2.85,2.92,BLK,.004);box('vin-cadre',wx-.52,wx,wy0,wy1,0,.10,BLK,.004)
    Rv=random.Random(8);BV=[mat('bv%d'%i,c,.07,coat=1) for i,c in enumerate(((.012,.022,.012),(.05,.012,.010),(.10,.055,.012),(.010,.010,.012)))];CP=[mat('cap%d'%i,c,.3,.7) for i,c in enumerate(((.30,.03,.03),(.65,.45,.16),(.03,.03,.035)))]
    P0=[(0,0),(.036,0),(.0375,.01),(.0375,.185),(.030,.215),(.0145,.245),(.0135,.262)];P1=[(.0140,.250),(.0140,.295),(.0155,.297),(.0155,.303),(0,.304)]
    b0=lathe('vin-b',P0,BV[0],(0,0,-9),14).data;c0=lathe('vin-c',P1,CP[0],(0,0,-9),14).data;dele('vin-b','vin-c',test=lambda o:o.location.z<-8);b0=[b0.copy() for _ in BV] if 0 else None
    ML={}
    def bt(k,x,y,z):
        for nm,P_,L_ in(('vin-b',P0,BV),('vin-c',P1,CP)):
            i=Rv.randrange(len(L_));key=(nm,i)
            if key not in ML:o=lathe(nm,P_,L_[i],(0,0,0),14);ML[key]=o.data
            else:o=obj(nm,ML[key])
            o.location=(x,y,z);o.rotation_euler=(0,-pi/2,0)
    nz=13;ny=22
    for j in range(nz):
        z=.17+j*.205
        for yy in(-.36,-.12):tub((wx+yy,wy0,z-.006),(wx+yy,wy1,z-.006),.0045,BRS,8)
        for i in range(ny):
            if Rv.random()<.08:continue
            bt(0,wx-.08,wy0+.10+i*(wy1-wy0-.2)/(ny-1),z+.036)
    for y in(wy0+.01,wy1-.01):box('led-vin',wx-.05,wx-.04,y-.006,y+.006,.12,2.83,LG3)
    for z in(.115,2.835):box('led-vin',wx-.05,wx-.04,wy0,wy1,z-.004,z+.004,LG3)
    VITR.append(dict(o=(wx-.50,wy0,.1),u=(0,wy1-wy0,0),v=(0,0,2.75)));area('vin-l',(wx-.42,(wy0+wy1)/2,2.80),(0,.25,0),.05,2.7,26);area('vin-l',(wx-.42,(wy0+wy1)/2,.14),(pi,-.25,0),.05,2.7,14)
    # petite table ronde devant la baie, deux chaises
    lathe('k-table',[(0,0),(.24,0),(.24,.02),(.05,.05),(.04,.70),(.10,.73),(.44,.735),(.45,.75),(.44,.765),(0,.765)],MB,(2.55,-11.2,0),64);hav('modern_arm_chair_01',1.65,-11.35,0,pi/2+.1,.86);hav('tea_set_01',2.55,-11.2,.765,.5,.9)
    pot(-4.7,-11.95,.46,.22,NOI);hav('pachira_aquatica_01',-4.7,-11.95,.38,0,1.05,keep=[0])
    area('plafond-k',(-1.2,-9.6,H-.03),(0,0,0),3.0,.12,60);area('plafond-k2',(2.2,-11.0,H-.03),(0,0,0),.6,.6,26);area('plafond-k3',(-4.2,-9.6,H-.03),(0,0,0),.12,3,30);area('k-led-l',(x0+.10,-9.65,1.54),(0,-.4,0),.05,3.3,14);area('k-led-l',(x0+.08,-9.65,2.0),(0,-.4,0),.05,3.3,8);spot('k-spot',(1.0,-8.2,3.1),(1.6,-7.4,.8),20,60)
