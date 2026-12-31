# sous.py : le club privé (50e), le couloir d'hôtel, le hall et la rue, la cabine d'ascenseur
R_s=open(D+'salon.py').read()
if 'curtain' not in globals():i_=R_s.index('def curtain(');exec(R_s[i_:R_s.index('VEL=',i_)]);VEL=fin('fabric.velvet',.5,tint=(.150,.118,.105),sat=.35)
A_s=open(D+'ajout.py').read()
if 'toile' not in globals():exec(A_s[A_s.index('def toile('):A_s.index("toile('toile'")])
ZCL,ZHO,ZHA,ZCA=-14.,-19.,-26.,-30.
FT_=lambda n:next((p for p in('/root/ph/fonts/'+n,'/root/ph/fonts/DejaVuSerif-Bold.ttf') if os.path.exists(p)))
def fnt2(s,g=1):return PF.truetype(FT_('LibreBaskerville-Bold.ttf' if g else 'LibreBaskerville-Regular.ttf'),s)
def texte3d(n,s,h,loc,rz,m,ep=.006,police=None,al='CENTER',esp=1.):
    cu=bpy.data.curves.new(n,'FONT');cu.body=s;cu.font=bpy.data.fonts.load(FT_(police or 'LibreBaskerville-Bold.ttf'),check_existing=True);cu.size=h*1.38;cu.extrude=ep;cu.bevel_depth=min(.0012,ep*.2);cu.align_x=al;cu.space_character=esp;cu.materials.append(m);o=obj(n+'-t',cu);o.location=loc;o.rotation_euler=(pi/2,0,rz);bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));me.materials.clear();me.materials.append(m);q=obj(n,me);q.matrix_world=o.matrix_world.copy();bpy.data.objects.remove(o);return q
def neon(n,s,h,loc,rz,c,es=14,ep=.012):
    cu=bpy.data.curves.new(n,'FONT');cu.body=s;cu.font=bpy.data.fonts.load('/root/ph/fonts/DejaVuSans.ttf',check_existing=True);cu.size=h;cu.fill_mode='NONE';cu.bevel_depth=ep;cu.align_x='CENTER';cu.space_character=1.15;m=mat('neon-'+n,(0,0,0),1,emit=c,es=es);m['gardec']=1;cu.materials.append(m);o=obj('neon-t',cu);o.location=loc;o.rotation_euler=(pi/2,0,rz);bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));me.materials.clear();me.materials.append(m);q=obj('neon-'+n,me);q.matrix_world=o.matrix_world.copy();bpy.data.objects.remove(o);return q
def plaque(n,im,cx,y,z,w,h,rz=0,ep=.012,r=.35,metal=False):
    # plaque gravée : image sur une fine boîte ; (cx,y) centre du mur, rz : 0 = regarde vers -y
    E=grp('pl-'+n,cx,y,z,rz);m=imat('pl-'+n,image('pl-'+n,im),r)
    if metal:m.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=1
    par(E,box('pl-b',-w/2-.006,w/2+.006,-ep,0,-h/2-.006,h/2+.006,BRS,.002),quad('pl-f',[(-w/2,-ep-.0008,-h/2),(w/2,-ep-.0008,-h/2),(w/2,-ep-.0008,h/2),(-w/2,-ep-.0008,h/2)],m));return E
def laiton_grave(W,H,L,fond=(186,142,78),encre=(34,22,12)):
    im=PI.new('RGB',(W,H),fond);q=PD.Draw(im);q.rectangle((10,10,W-11,H-11),outline=encre,width=3)
    for y,t,s,g in L:q.text((W/2,y),t,encre,fnt2(s,g),anchor='mm')
    return im
def monte(Z,av):
    for o in tout()-av:
        if o.parent is None:o.location.z+=Z
    for v in VITR:
        if v.get('nz'):v['o']=(v['o'][0],v['o'][1],v['o'][2]+Z);del v['nz']
    for e in ECR:
        if e.pop('nz',0):e['P']=[(p[0],p[1],p[2]+Z) for p in e['P']]
def fauteuil(x,y,rot,m,z=0,s=1.):
    # fauteuil de cinéma, capitonné, face avant vers -y
    E=grp('faut',x,y,z,rot,s);par(E,box('fc-b',-.40,.40,-.38,.40,.04,.24,LQ,.02),mou('fc-a',-.29,.29,-.46,.20,.22,.46,m,.07,.016,1),mou('fc-d',-.30,.30,.14,.40,.34,1.08,m,.08,.02,2),mou('fc-t',-.24,.24,.10,.30,.88,1.10,m,.06,.012,3))
    for s_ in(-1,1):a,b=sorted((s_*.30,s_*.44));par(E,mou('fc-c',a,b,-.42,.36,.08,.62,m,.05,.006,4+s_));par(E,lathe('fc-g',[(.045,.615),(.052,.63),(.040,.63),(.036,.60)],BRS,(s_*.37,-.30,0),28))
    return E
def casier(x0,x1,z,y,cols,rows,R_,axe=1):
    BV=[mat('cv%d%d'%(i,int(x0*10)),c,.07,coat=1) for i,c in enumerate(((.012,.022,.012),(.05,.012,.010),(.10,.055,.012),(.010,.010,.012)))];CP=[mat('cc%d%d'%(i,int(x0*10)),c,.3,.7) for i,c in enumerate(((.30,.03,.03),(.65,.45,.16),(.03,.03,.035)))];ML={}
    P0=[(0,0),(.036,0),(.0375,.01),(.0375,.185),(.030,.215),(.0145,.245),(.0135,.262)];P1=[(.0140,.250),(.0140,.295),(.0155,.297),(.0155,.303),(0,.304)]
    for j in range(rows):
        for i in range(cols):
            if R_.random()<.10:continue
            for nm,P_,L_ in(('vin-b',P0,BV),('vin-c',P1,CP)):
                k=(nm,R_.randrange(len(L_)))
                if k not in ML:o=lathe(nm,P_,L_[k[1]],(0,0,0),14);ML[k]=o.data
                else:o=obj(nm,ML[k])
                o.location=(x0+(i+.5)*(x1-x0)/cols,y,z+j*.13);o.rotation_euler=(pi/2*axe,0,0)
def borne(x,y,rot,c,titre,k):
    # borne d'arcade au dessin original ; l'écran est joué en direct
    E=grp('borne',x,y,0,rot);w=.34;LK=mat('bo-%s'%k,(.010,.010,.013),.28,coat=.6);CO=mat('bc-%s'%k,(0,0,0),1,emit=c,es=5);CO['gardec']=1
    pr=[(-.40,0),(.34,0),(.34,1.86),(-.16,1.90),(-.26,1.70),(-.06,1.60),(.02,1.10),(-.38,.94),(-.40,.80)];v=[];f=[]
    for s_ in(-1,1):v+=[(s_*w,a,b) for a,b in pr]
    n=len(pr);f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)];d=bpy.data.meshes.new('bo-c');d.from_pydata(v,[],f);d.materials.append(LK);o=obj('bo-c',d);par(E,o)
    for s_ in(-1,1):
        for a,b in zip(pr[2:],pr[3:]):par(E,tubep('bo-n',[(s_*(w+.004),a[0],a[1]),(s_*(w+.004),(a[0]+b[0])/2,(a[1]+b[1])/2),(s_*(w+.004),b[0],b[1])],.006,CO,6))
    im=PI.new('RGB',(900,240),(6,6,10));q=PD.Draw(im);q.text((450,120),titre,tuple(int(80+175*v_) for v_ in c),PF.truetype('/root/ph/fonts/DejaVuSans-Bold.ttf',118 if len(titre)<9 else 84),anchor='mm');mt=imat('bt-%s'%k,image('bt-%s'%k,im),.4,es=2.6);mt['gardec']=1;par(E,quad('bo-m',[(-w+.02,-.265,1.715),(w-.02,-.265,1.715),(w-.02,-.168,1.885),(-w+.02,-.168,1.885)],mt))
    P=[(-.27,-.004,1.13),(.27,-.004,1.13),(.27,-.075,1.57),(-.27,-.075,1.57)];par(E,quad('bo-e',P,mat('bo-ec%s'%k,(.01,.01,.012),.1)));c_,s_=math.cos(rot),math.sin(rot);ECR.append(dict(n='arc%s'%k,P=[(x+p[0]*c_-(p[1]-.004)*s_,y+p[0]*s_+(p[1]-.004)*c_,p[2]) for p in P],nz=1))
    par(E,tubep('bo-j',[(-.16,-.20,1.00),(-.16,-.205,1.05),(-.16,-.21,1.09)],.007,CHR),lathe('bo-b',[(.020*math.sin(i*pi/10),1.105-.020*math.cos(i*pi/10)) for i in range(11)],mat('bo-r',(.55,.03,.03),.2,coat=1),(-.16,-.21,0),20))
    for i,(a,b) in enumerate(((.04,-.17),(.12,-.17),(.20,-.17),(.04,-.24),(.12,-.24),(.20,-.24))):par(E,lathe('bo-p',[(0,.012),(.014,.012),(.018,.004),(.018,0)],mat('bp%d%s'%(i,k),(.02,.02,.02),.3,emit=((1,.2,.1),(1,.7,.1),(.2,.6,1))[i%3],es=1.2),(a,b,1.005+(b+.17)*.4),18))
    par(E,box('bo-mon',-.10,.10,-.405,-.398,.38,.62,NOI,.004));area('neon-bl',(x+math.sin(rot)*.45,y-math.cos(rot)*.45,1.4),(-pi/2,0,rot),.5,.5,5).data.color=c;return E
def jukebox(x,y,rot):
    E=grp('jukebox',x,y,0,rot);A1=mat('neon-j1',(0,0,0),1,emit=(1,.42,.10),es=2.4);A2=mat('neon-j2',(0,0,0),1,emit=(.95,.12,.30),es=2.);A3=mat('neon-j3',(0,0,0),1,emit=(.25,.65,1),es=4)
    for a in(A1,A2,A3):a['gardec']=1
    def arc(r,z0,n=18):return[(-r,0,.10)]+[(-r,0,.10+(z0-.10)*i/4) for i in range(1,5)]+[(-r*math.cos(pi*i/n),0,z0+r*math.sin(pi*i/n)) for i in range(1,n)]+[(r,0,z0-(z0-.10)*i/4) for i in range(5)]
    c=bpy.data.meshes.new('ju-c');P=arc(.44,1.02,24);v=[(p[0],-.02,p[2]) for p in P]+[(p[0],.32,p[2]) for p in P];n=len(P);c.from_pydata(v,[],[tuple(range(n)),tuple(range(n,2*n))[::-1]]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]);c.materials.append(WO);par(E,obj('ju-c',c))
    for r,m_,dy in((.42,A1,-.05),(.365,A2,-.055),(.31,CHR,-.04)):(lambda r=r,dy=dy,q=(.022 if m_ is not CHR else .010):par(E,surf('neon-ju' if m_ is not CHR else 'ju-chr',lambda i,j:(lambda s,t:(lambda x,z,nx,nz:(x+nx*q*math.cos(t),dy+q*math.sin(t),z+nz*q*math.cos(t)))(*((-r,.10+s,-1,0) if s<.92 else ((-r*math.cos((s-.92)/r),1.02+r*math.sin((s-.92)/r),-math.cos((s-.92)/r),math.sin((s-.92)/r)) if s<.92+pi*r else (r,1.02-(s-.92-pi*r),1,0)))))(i*(1.84+pi*r),2*pi*j),90,10,m_,cv=True)))()
    par(E,box('ju-g',-.27,.27,-.05,-.02,.16,.62,mat('ju-gr',(.55,.40,.18),.3,1),.01));[par(E,box('ju-l',-.25+i*.05,-.245+i*.05,-.058,-.05,.18,.60,NOI)) for i in range(11)]
    par(E,box('ju-v',-.27,.27,-.04,-.02,.80,1.24,mat('ju-f',(.02,.012,.02),.3,emit=(1,.5,.2),es=.25),.004));disque(E,0,-.055,1.0,.15,(.6,.35,.05),'ju-d');[setattr(o,'rotation_euler',(pi/2,0,0)) for o in E.children if o.name.startswith('ju-d')]
    for i in range(10):par(E,box('ju-t',-.22+i*.045,-.182+i*.045,-.062,-.04,.68,.74,mat('ju-tt',(.8,.74,.6),.4) if i%3 else mat('ju-tr',(.6,.05,.04),.4),.002))
    area('neon-jl',(x+math.sin(rot)*.6,y-math.cos(rot)*.6,.95),(-pi/2,0,rot),.7,.9,16).data.color=(1,.42,.16);return E
def poker(x,y):
    FE=mat('feutre',(.012,.085,.050),.95,sheen=.5);E=grp('poker',x,y,0,0)
    ov=lambda a,b,z:[(a*math.cos(t)*(1),b*math.sin(t),z) for t in [2*pi*i/72 for i in range(72)]]
    def anneau(n,a0,b0,a1,b1,z0,z1,m):par(E,surf(n,lambda i,j:((lambda t,k:((a0+(a1-a0)*k)*math.cos(t),(b0+(b1-b0)*k)*math.sin(t),z0+(z1-z0)*math.sin(k*pi)))(2*pi*i,j)),96,12,m,cu=True))
    d=bpy.data.meshes.new('pk-t');d.from_pydata(ov(1.02,.62,.755),[],[tuple(range(72))]);d.materials.append(FE);par(E,obj('pk-t',d));anneau('pk-b',.98,.58,1.18,.78,.745,.80,CUI);par(E,surf('pk-j',lambda i,j:((1.16-.10*j)*math.cos(2*pi*i),(.76-.10*j)*math.sin(2*pi*i),.76-.12*j),96,4,WO,cu=True),lathe('pk-p',[(0,0),(.34,0),(.34,.03),(.10,.08),(.09,.55),(.30,.66),(0,.66)],WO,(-.45,0,0),40),lathe('pk-p',[(0,0),(.34,0),(.34,.03),(.10,.08),(.09,.55),(.30,.66),(0,.66)],WO,(.45,0,0),40),tubep('pk-l',[(.70*math.cos(2*pi*i/48),.38*math.sin(2*pi*i/48),.7560) for i in range(49)],.003,BRS))
    R_=random.Random(4);CJ=[mat('jeton%d'%i,c,.35) for i,c in enumerate(((.55,.03,.03),(.02,.02,.022),(.03,.10,.35),(.70,.66,.58),(.05,.30,.10)))]
    for bx,by in((-.55,-.36),(.5,-.38),(.62,.30),(-.55,.34),(.0,.05)):
        for k in range(4):
            hh=R_.randint(3,11)
            for q in range(hh):par(E,lathe('jeton',[(0,.0035),(.0185,.0035),(.0195,.0015),(.0185,0),(0,0)],CJ[(k+R_.randint(0,1))%5],(bx+k*.045+R_.uniform(-.001,.001),by+R_.uniform(-.001,.001)+.01*(k%2),.756+q*.0036),20)) if q in(0,hh-1) or hh<5 else None
            par(E,lathe('jetons',[(0,hh*.0036),(.019,hh*.0036),(.019,0)],CJ[(k+1)%5],(bx+k*.045,by+.01*(k%2),.756),20))
    def carte(x_,y_,r_,s,c):
        im=PI.new('RGB',(180,252),(238,234,224));q=PD.Draw(im);col=(170,20,20) if c in '♥♦' else (18,18,20);f_=PF.truetype('/root/ph/fonts/DejaVuSans-Bold.ttf',52);q.text((14,4),s,col,f_);q.text((12,56),c,col,f_);q.text((90,140),c,col,PF.truetype('/root/ph/fonts/DejaVuSans-Bold.ttf',110),anchor='mm');w,h=.032,.0445;o=quad('carte',[(-w,-h,0),(w,-h,0),(w,h,0),(-w,h,0)],imat('ca'+s+c,image('ca%s%d'%(s,'♠♥♦♣'.index(c)),im),.35));o.parent=E;o.location=(x_,y_,.7575);o.rotation_euler=(0,0,r_)
    for i,(s,c) in enumerate((('A','♠'),('R','♠'),('D','♠'),('V','♠'),('10','♠'))):carte(-.16+i*.080,.20,.02*(i-2),s,c)
    carte(-.05,-.42,.12,'G','♥') if 0 else carte(-.05,-.42,.12,'A','♥');carte(.03,-.42,-.10,'A','♦')
    return E
def babyfoot(x,y,rot):
    E=grp('baby',x,y,0,rot);WD_=WO;par(E,box('bf-c',-.72,.72,-.38,.38,.62,.90,WD_,.01),box('bf-t',-.66,.66,-.32,.32,.80,.805,mat('bf-v',(.02,.16,.06),.6)))
    for a,b in((-.62,-.30),(.62,-.30),(-.62,.30),(.62,.30)):par(E,box('bf-p',a-.05,a+.05,b-.05,b+.05,0,.62,WD_,.006))
    par(E,box('bf-h',-.72,.72,-.39,-.33,.88,.925,BRS,.004),box('bf-h',-.72,.72,.33,.39,.88,.925,BRS,.004),box('bf-h',-.73,-.67,-.39,.39,.88,.925,BRS,.004),box('bf-h',.67,.73,-.39,.39,.88,.925,BRS,.004),box('bf-in',-.665,.665,-.325,.325,.795,.90,NOI) if 0 else grp('x',0,0))
    CA=mat('bf-r',(.45,.03,.03),.3,coat=1);CB_=mat('bf-b',(.03,.08,.30),.3,coat=1)
    for i,(k,m_) in enumerate(((1,CA),(2,CA),(3,CB_),(5,CA),(5,CB_),(3,CA),(2,CB_),(1,CB_))):
        px=-.56+i*.16;s_=1 if m_ is CA else -1;o=tub((px,-.56,.90),(px,.56,.90),.0075,CHR,12);o.parent=E;par(E,lathe('bf-po',[(0,0),(.016,0),(.018,.05),(.013,.10),(0,.10)],NOI,(px,s_*(-.56),.90),18));E.children[-1].rotation_euler=(pi/2*s_,0,0)
        for q in range(k):yy=(q-(k-1)/2)*(.52/max(k,1));par(E,box('bf-j',px-.012,px+.012,yy-.016,yy+.016,.825,.925,m_,.005),lathe('bf-tt',[(.013*math.sin(t*pi/8),.938-.013*math.cos(t*pi/8)) for t in range(9)],m_,(px,yy,0),12))
    par(E,lathe('bf-ba',[(.016*math.sin(t*pi/10),.821-.016*math.cos(t*pi/10)) for t in range(11)],mat('bf-bl',(.75,.72,.66),.5),(.05,.07,0),18));return E
def sac(x,y,H):
    SK=mat('sac-c',(.085,.018,.012),.40);o=lathe('sac-frappe',[(0,.62),(.15,.63),(.175,.67),(.178,1.0),(.180,1.35),(.175,1.66),(.15,1.70),(0,1.71)],SK,(x,y,0),56);n_=lathe('sac-frappe',[(.1795,1.10),(.1815,1.11),(.1815,1.17),(.1795,1.18)],BRS,(x,y,0),56)
    for k in range(4):a=k*pi/2+.4;tub((x+.13*math.cos(a),y+.13*math.sin(a),1.70),(x,y,1.98),.004,CHR,8).name='sac-frappe-l'
    tub((x,y,1.98),(x,y,H),.007,CHR,8);lathe('sac-ros',[(0,-.02),(.07,-.02),(.07,0)],BLK,(x,y,H),24);return o
def haltere(x,y,z,r,L,m,rot=0):
    E=grp('halt',x,y,z,rot);o=par(E,lathe('ha',[(0,-L/2),(r,-L/2+.004),(r,-L/2+.05),(.014,-L/2+.052),(.014,L/2-.052),(r,L/2-.05),(r,L/2-.004),(0,L/2)],m,(0,0,0),12,False));o.rotation_euler=(0,pi/2,0);return E
def tapis_course(x,y,rot):
    E=grp('tapisc',x,y,0,rot);par(E,box('tc-b',-.42,.42,-.95,.85,.06,.18,LQ,.03),box('tc-t',-.27,.27,-.92,.74,.18,.186,mat('tc-m',(.012,.012,.013),.8)),box('tc-r',-.40,-.28,-.92,.72,.18,.20,CHR,.006),box('tc-r',.28,.40,-.92,.72,.18,.20,CHR,.006))
    for s_ in(-1,1):par(E,tubep('tc-m',[(s_*.38,.66,.15),(s_*.38,.74,.75),(s_*.38,.70,1.12),(s_*.38,.30,1.10)],.024,CHR,12))
    m=mat('tc-e',(0,0,0),1,emit=(.20,.65,1),es=1.4);m['gardec']=1;o=par(E,box('tc-c',-.36,.36,-.02,.02,0,.26,LQ,.02));o.location=(0,.72,1.16);o.rotation_euler=(-.35,0,0);q=par(E,box('neon-tc',-.28,.28,-.026,-.021,.04,.21,m,.004));q.location=(0,.72,1.16);q.rotation_euler=(-.35,0,0);return E
def banc_dev(x,y,rot):
    E=grp('banc',x,y,0,rot);par(E,mou('bd-a',-.15,.15,-.70,.55,.40,.50,CUI,.03,.006,3),box('bd-s',-.04,.04,-.60,.60,.33,.40,BLK,.006),box('bd-p',-.30,.30,-.62,-.56,0,.06,BLK,.006),box('bd-p',-.30,.30,.48,.54,0,.06,BLK,.006),box('bd-v',-.03,.03,-.62,-.56,.05,.34,BLK),box('bd-v',-.03,.03,.48,.54,.05,.34,BLK))
    for s_ in(-1,1):par(E,box('bd-m',s_*.55-.03,s_*.55+.03,.46,.52,0,1.12,BLK,.005),box('bd-c',s_*.55-.03,s_*.55+.03,.38,.46,1.0,1.03,CHR,.004))
    o=par(E,tub((-1.05,.42,1.055),(1.05,.42,1.055),.014,CHR,16));DI=mat('disq',(.012,.012,.013),.45);DR=mat('disr',(.42,.025,.02),.4);
    for s_ in(-1,1):
        for k,(r_,e_,m_) in enumerate(((.225,.05,DR),(.225,.04,DI),(.16,.03,DI))):q=par(E,lathe('bd-d',[(.026,0),(r_-.02,0),(r_,.008),(r_,e_-.008),(r_-.02,e_),(r_*.62,e_),(r_*.60,e_*.7),(r_*.3,e_*.7),(r_*.28,e_),(.026,e_)],m_,(s_*(.70+k*.055)-(e_ if s_<0 else 0),.42,1.055),56));q.rotation_euler=(0,pi/2,0)
    return E
def distrib_pop(x,y,rot):
    E=grp('popcorn',x,y,0,rot);RG=mat('pop-r',(.42,.02,.02),.25,coat=1);par(E,box('po-c',-.30,.30,-.24,.24,.30,.86,RG,.012),box('po-t',-.32,.32,-.26,.26,1.52,1.62,RG,.02),box('po-f',-.28,.28,-.22,.22,.86,.90,BRS,.004),box('po-l',-.27,.27,-.21,.21,1.50,1.52,LG2))
    for a in(-1,1):
        for b in(-1,1):par(E,box('po-m',a*.29-.012,a*.29+.012,b*.23-.012,b*.23+.012,.88,1.53,BRS,.002))
    for a in(-1,1):q=par(E,lathe('po-r',[(.20,-.02),(.23,-.02),(.23,.02),(.20,.02),(.20,-.02)],BRS,(a*.33,.05,.23),40));q.rotation_euler=(0,pi/2,0)
    R_=random.Random(2);PM=mat('pop',(.78,.64,.34),.8,sheen=.4);
    base=lathe('pop',[(.017*math.sin(t*pi/5)*(1+.3*(t%2)),-.017*math.cos(t*pi/5)) for t in range(6)],PM,(0,0,-99),7)
    par(E,surf('po-tas',lambda i,j:(-.26+.52*i,-.20+.40*j,.93+.18*math.sin(pi*i)**.5*math.sin(pi*j)**.5+.02*math.sin(i*31)*math.sin(j*27)),26,20,PM))
    for i in range(170):o=obj('pop',base.data);a,b=R_.uniform(-.25,.25),R_.uniform(-.19,.19);o.parent=E;o.location=(a,b,.945+.18*math.sin(pi*(a+.26)/.52)**.5*math.sin(pi*(b+.20)/.40)**.5+R_.uniform(-.005,.015));o.rotation_euler=(R_.random()*6,R_.random()*6,0)
    bpy.data.objects.remove(base);par(E,lathe('po-m',[(0,1.30),(.11,1.30),(.12,1.40),(.10,1.42),(0,1.42)],CHR,(0,0,0),32));im=PI.new('RGB',(600,160),(120,8,8));q=PD.Draw(im);q.text((300,80),'POP-CORN',(250,214,140),fnt2(86),anchor='mm');par(E,quad('po-e',[(-.27,-.262,1.53),(.27,-.262,1.53),(.27,-.262,1.61),(-.27,-.262,1.61)],imat('po-e',image('po-e',im),.4,es=.5)));pt('po-pl',(x,y,1.42),7,.05);return E
def affiche(n,x,y,z,rz,titre,sous,c0,c1,w=.68,h=1.0,dess=None):
    W,H=680,1000;a=np.linspace(0,1,H)[:,None,None];im=PI.fromarray((np.array(c0)*(1-a)+np.array(c1)*a).repeat(W,1).clip(0,255).astype(np.uint8));q=PD.Draw(im);dess and dess(q,W,H)
    for i,l in enumerate(titre.split('|')):q.text((W/2,90+i*92),l,(246,232,206),fnt2(84 if len(l)<11 else 58),anchor='mm')
    q.text((W/2,H-120),sous,(240,224,196),fnt2(25,0),anchor='mm');q.text((W/2,H-76),'UN FILM DE GABRIEL LEPLINGARD',(240,210,150),fnt2(27),anchor='mm');q.text((W/2,H-38),'avec Marcel le chat, le Chef et Mme Rose',(220,206,184),fnt2(20,0),anchor='mm')
    E=grp('aff-'+n,x,y,z,rz);par(E,box('af-c',-w/2-.03,w/2+.03,-.035,0,-h/2-.03,h/2+.03,BLK,.006),quad('af-i',[(-w/2,-.037,-h/2),(w/2,-.037,-h/2),(w/2,-.037,h/2),(-w/2,-.037,h/2)],imat('af-'+n,image('af-'+n,im),.35,es=.10)));return E
def vitrine(x,y,rot,w,d,h,z0=.86):
    E=grp('vitrine',x,y,0,rot);par(E,box('vi-b',-w/2,w/2,-d/2,d/2,0,z0,LQ,.008),box('vi-t',-w/2+.02,w/2-.02,-d/2+.02,d/2-.02,z0,z0+.012,mat('vi-v',(.035,.012,.012),.95,sheen=.6)),box('vi-h',-w/2,w/2,-d/2,d/2,z0+h,z0+h+.03,BRS,.003))
    for a in(-1,1):
        for b in(-1,1):par(E,box('vi-m',a*(w/2-.006)-.006,a*(w/2-.006)+.006,b*(d/2-.006)-.006,b*(d/2-.006)+.006,z0,z0+h,BRS))
    spot('vi-l',(x,y,z0+h-.01),(x,y,z0),9,110,.02);return E
def valise(w,h,p,c):
    E=grp('valise',0,0,0);m=mat('val%.2f%.2f'%(w,h),c,.42,coat=.2);par(E,box('va-c',-w/2,w/2,-p/2,p/2,0,h,m,.022))
    for x in(-w*.28,w*.28):par(E,box('va-s',x-.018,x+.018,-p/2-.003,p/2+.003,-.001,h+.003,mat('val-s',(.30,.17,.07),.5),.003),box('va-b',x-.022,x+.022,-p/2-.008,-p/2-.002,h*.62,h*.62+.035,BRS,.003))
    for x in(-1,1):
        for z in(0,1):par(E,box('va-k',x*(w/2-.02)-.024,x*(w/2-.02)+.024,-p/2-.004,p/2+.004,z*(h-.045)-.002,z*(h-.045)+.047,BRS,.008))
    par(E,tubep('va-p',[(-.07,0,h),(-.065,0,h+.035),(0,0,h+.045),(.065,0,h+.035),(.07,0,h)],.009,CUI));return E
def cote(n,x,y,z,rz,L,w=.17):return plaque(n,laiton_grave(520,150,[(52 if len(L)>1 else 75,L[0],44,1)]+([(104,L[1],27,0)] if len(L)>1 else [])),x,y,z,w,w*150/520,rz,.004)
def etoile_sol(x,y,R_,z,ms):
    for k in range(16):
        a=k*pi/8;b=a+pi/16;c=a-pi/16;L_=R_ if k%2==0 else R_*.62;q=.24*R_
        for s_,m_ in((1,ms[0]),(-1,ms[1])):
            e=b if s_>0 else c;d=bpy.data.meshes.new('etoile');d.from_pydata([(x,y,z),(x+q*math.cos(e),y+q*math.sin(e),z),(x+L_*math.cos(a),y+L_*math.sin(a),z)],[],[(0,1,2) if s_<0 else (0,2,1)]);d.materials.append(m_);obj('r-h-etoile',d)
# =============================================================== le club privé (50e étage)
def club():
    av=tout();x0,x1,y0,y1,H=-9.,9.,-7.,5.,3.3;xc=-2.2;globals()['ZC']=H
    SO=fin('floor.oak-herringbone',2.3,sat=.62,tint=(.50,.40,.33),nor=.8,rmul=.7);VERT=mat('mur-vert',(.018,.040,.032),.55,sheen=.2);VR=fin('fabric.velvet',.6,tint=(.42,.05,.05),sat=.9);BLEU=fin('fabric.velvet',.6,tint=(.06,.10,.22),sat=.8);MOQ=fin('floor.carpet-wool',.9,tint=(.16,.03,.03),sat=.9,nor=2);GOM=mat('gomme',(.020,.020,.022),.85);R_=random.Random(21)
    box('b-sol',x0,x1,y0,y1,-.1,0,SO);box('b-plafond',x0,x1,y0,y1,H,H+.1,mat('b-plaf',(.030,.028,.027),.8))
    ex=(4.2,5.16);[box('b-sud',a,b,y0-.1,y0,z0,z1,WN2) for a,b,z0,z1 in((x0,ex[0]-.09,0,H),(ex[1]+.09,x1,0,H),(ex[0]-.09,ex[1]+.09,2.41,H))];ascenseur(ex,y0+.01,0,1)
    for x in(x0,-6.6,-4.4,xc,.6,3.4,6.2,x1):box('b-montant',x-.035,x+.035,y1-.07,y1+.07,0,H,BLK,.004);box('b-filet',x-.006,x+.006,y1-.075,y1-.068,0,H,BRS)
    for y in(-3.2,-.45,2.3):box('b-montant',x1-.07,x1+.07,y-.035,y+.035,0,H,BLK,.004)
    for y in(-.8,2.1):box('b-montant',x0-.07,x0+.07,y-.035,y+.035,0,H,BLK,.004)
    for z0,z1 in((0,.10),(H-.10,H)):box('b-rail',x0,x1,y1-.07,y1+.07,z0,z1,BLK,.004);box('b-rail',x1-.07,x1+.07,-3.2,y1,z0,z1,BLK,.004);box('b-rail',x0-.07,x0+.07,-.8,y1,z0,z1,BLK,.004)
    VITR.append(dict(o=(x0,y1,0),u=(x1-x0,0,0),v=(0,0,H),nz=1));VITR.append(dict(o=(x1,-3.2,0),u=(0,y1+3.2,0),v=(0,0,H),nz=1));VITR.append(dict(o=(x0,-.8,0),u=(0,y1+.8,0),v=(0,0,H),nz=1))
    box('b-est',x1,x1+.1,y0,-3.2,0,H,WN2);box('b-ouest',x0-.1,x0,y0,-.8,0,H,WN2)
    # poutres de noyer et lumière au plafond
    for x in(-.3,2.0,4.3,6.6):box('b-poutre',x-.07,x+.07,-3.1,y1-.1,H-.16,H,WN2,.004);box('led-b',x+.075,x+.085,-3.0,y1-.2,H-.10,H-.09,LG2)
    for x in(.85,3.15,5.45,7.8):
        for y in(-1.6,1.2,3.6):lathe('spot-b',[(.045,-.01),(.055,-.01),(.055,0),(0,0)],BRS,(x,y,H),20);spot('b-sp',(x,y,H-.02),(x,y,0),85,78)
    for x,y in((1.0,-4.4),(3.4,-4.6),(4.7,-5.6)):lathe('spot-b',[(.045,-.01),(.055,-.01),(.055,0),(0,0)],BRS,(x,y,H),20);spot('b-sp',(x,y,H-.02),(x,y,0),95,80)
    for x,y,p in((1.0,.2,85),(4.3,.2,85),(7.4,1.0,85),(1.5,3.4,70),(5.5,3.4,70),(1.6,-3.9,80),(3.6,-5.4,70),(7.4,-5.2,50)):area('b-amb',(x,y,H-.04),(0,0,0),2.4,2.0,p).visible_glossy=False
    for x,y in((-7.4,-4),(-4.4,-4)):area('b-ambc',(x,y,H-.05),(0,0,0),2.2,3.6,14).visible_glossy=False
    area('b-coffre-l',(-.1,-6.,2.5),(0,0,0),3.4,1.2,150).visible_glossy=False
    # ---- cinéma
    cy0,cy1=y0,-1.;box('b-cine',xc-.12,xc,cy0,-2.75,0,H,VERT);box('b-cine',xc-.12,xc,-1.45,cy1+.12,0,H,VERT);box('b-cine',xc-.12,xc,-2.75,-1.45,2.35,H,VERT);box('b-cine-n',x0,xc-.12,cy1,cy1+.12,0,H,VERT);box('b-cine-c',xc-.135,xc-.12,cy0,-2.75,0,H,VR);box('b-moq',x0,xc-.12,cy0,cy1,0,.012,MOQ);box('b-cine-l',x0,xc-.12,cy1-.02,cy1,0,H,VR);box('b-cine-l',x0,xc-.12,cy0,cy0+.02,0,H,VR);box('b-cine-t',x0,xc-.12,cy0,cy1,H-.03,H-.005,mat('nuit',(.004,.005,.010),.9))
    for a,b in((-2.80,-2.75),(-1.45,-1.40)):box('b-cadre',xc-.15,xc+.02,a,b,0,2.40,BRS,.004)
    box('b-cadre',xc-.15,xc+.02,-2.80,-1.40,2.35,2.41,BRS,.004);neon('cine','CINÉMA',.24,(xc+.03,-2.1,2.55),pi/2,(1,.30,.12),12,.008)
    ET=mat('etoiles',(0,0,0),1,emit=(1,.93,.82),es=26);ET['gardec']=1
    for i in range(210):r=R_.choice((.0035,.0035,.005,.008));lathe('neon-et',[(0,0),(r,0)],ET,(R_.uniform(x0+.1,xc-.2),R_.uniform(cy0+.1,cy1-.1),H-.032),6)
    sw,sh_=4.5,2.53;sy=(cy0+cy1)/2;zs=.62;box('b-ecr',x0+.02,x0+.07,sy-sw/2-.08,sy+sw/2+.08,zs-.08,zs+sh_+.06,NOI,.006);P=[(x0+.075,sy+sw/2,zs),(x0+.075,sy-sw/2,zs),(x0+.075,sy-sw/2,zs+sh_),(x0+.075,sy+sw/2,zs+sh_)];P=[P[1],P[0],P[3],P[2]];ECR.append(dict(n='cine',P=P,nz=1));area('neon-ec',(x0+.25,sy,1.9),(0,-pi/2,0),2.4,4.2,38).data.color=(.70,.80,1.)
    for a,b in((sy-sw/2-.75,sy-sw/2-.12),(sy+sw/2+.12,sy+sw/2+.75)):o=curtain(a,b,0,VR,.05,.12);o.rotation_euler=(0,0,pi/2);o.location=(x0+.22,0,0)
    box('b-gradin',-4.75,xc-.12,cy0,cy1,0,.20,MOQ,.004);box('led-g',-4.756,-4.752,cy0+.05,cy1-.05,.02,.03,LG2)
    for x,z in((-6.15,0),(-4.05,.20)):
        for k,y in enumerate((-5.55,-4.52,-3.49)):fauteuil(x,y,-pi/2,VR,z)
    for x,z,y in((-6.1,0,-6.35),(-4.0,.2,-2.72)):lathe('gueridon',[(0,0),(.13,0),(.13,.02),(.03,.04),(.025,.52),(.20,.54),(.20,.56),(0,.56)],BRS,(x,y,z),36)
    cornet=lambda x,y,z:(lathe('cornet',[(.050,0),(.068,.17),(.064,.17),(.046,.004),(0,.004)],imat('cor%d'%int(x*100+y*10),image('cornet',PI.fromarray(np.tile(np.array([[[150,14,14]]*16+[[225,216,196]]*16],np.uint8),(32,8,1)))),.7),(x,y,z),32),surf('po-tas',lambda i,j:(x+.062*j*math.cos(2*pi*i),y+.062*j*math.sin(2*pi*i),z+.165+.035*(1-j*j)+.006*math.sin(i*40+j*9)),30,8,mat('pop2',(.78,.64,.34),.8),cu=True))
    cornet(-6.12,-6.38,.56);cornet(-4.0,-2.75,.76);hav('modified_thermos',-6.0,-6.27,.56,0,.8) if 0 else None
    for y in(cy0+.02,cy1-.02):
        for x in(-7.6,-5.6,-3.6):s_=1 if y<-4 else -1;lathe('b-app',[(.02,-.16),(.05,-.14),(.075,.14),(.07,.14),(.045,-.13)],BRS,(x,y+s_*.07,1.95),28);pt('b-apl',(x,y+s_*.07,2.10),9,.03);pt('b-apl',(x,y+s_*.09,1.72),4,.03)
    hav('filmstrip_projector_8mm',xc-.42,-4.5,1.30,pi/2,1.25);box('b-tabp',xc-.62,xc-.14,-4.85,-4.15,1.26,1.30,WO,.006);[box('b-tabj',xc-.60,xc-.57,a,a+.03,.2,1.26,BLK) for a in(-4.83,-4.20)]
    distrib_pop(xc-.55,-6.45,-pi/2)
    def d1(q,W,H):[q.ellipse((W/2-r,520-r,W/2+r,520+r),outline=(255,190,90),width=6) for r in(210,150)];[q.polygon([(80+i*52,860),(80+i*52,860-h_),(120+i*52,860-h_),(120+i*52,860)],fill=(10,12,22)) for i,h_ in enumerate((120,190,150,260,210,330,240,180,220,140))];q.polygon([(330,330),(350,330),(420,420),(260,420)],fill=(240,230,210))
    def d2(q,W,H):q.ellipse((200,360,480,640),fill=(224,150,50));[q.polygon(p,fill=(224,150,50)) for p in([(215,430),(230,300),(320,380)],[(465,430),(450,300),(360,380)])];[q.ellipse((a,460,a+44,510),fill=(20,20,10)) for a in(265,372)];q.polygon([(325,530),(355,530),(340,550)],fill=(150,40,40));[q.line((a,545+i*14,b,535+i*22),fill=(250,230,200),width=3) for i in range(3) for a,b in((300,160),(380,520))]
    def d3(q,W,H):q.polygon([(80,840),(300,470),(380,470),(600,840)],fill=(30,30,36));[q.rectangle((336,840-i*70,344,800-i*70),fill=(240,220,160)) for i in range(6)];q.rounded_rectangle((250,600,430,720),30,fill=(190,24,24));q.rectangle((280,610,400,650),fill=(20,20,30));[q.rectangle((a,690,a+34,704),fill=(255,90,60)) for a in(262,384)]
    affiche('raid',.35-1.9,y0+.002,1.72,pi,'LE DERNIER|RAID','Ils visaient la ville. Il visait la note.',(20,30,70),(170,60,30),dess=d1) if 0 else None
    affiche('raid',xc+.002,-3.45,1.68,pi/2,'LE DERNIER|RAID','Ils visaient la ville. Il visait 9 à l’ESAT.',(16,24,60),(170,70,30),dess=d1);affiche('chat',xc+.002,-4.35,1.68,pi/2,'MARCEL','Il voit tout. Il ne dira rien.',(60,20,50),(20,16,30),dess=d2)
    # ---- salle de sport
    box('b-gom',x0,xc-.12,cy1+.12,y1,0,.014,GOM);MI=mat('miroir-g',(.86,.87,.88),.02,1);box('b-miroir',x0+.25,-3.0,cy1+.121,cy1+.135,.12,2.75,MI)
    for y in(cy1+.12,1.0,2.4,y1-.05):box('b-cloison',xc-.10,xc-.04,y-.03,y+.03,0,H,BLK,.004)
    VITR.append(dict(o=(xc-.07,cy1+.12,0),u=(0,1.0-cy1-.12,0),v=(0,0,H),nz=1));VITR.append(dict(o=(xc-.07,2.4,0),u=(0,y1-2.4,0),v=(0,0,H),nz=1));box('b-cloison',xc-.10,xc-.04,cy1+.12,y1,H-.12,H,BLK,.004)
    tapis_course(-7.9,3.9,0);tapis_course(-6.6,3.9,0);banc_dev(-4.0,1.1,pi/2);sac(-7.7,1.0,H)
    box('b-rack',-6.7,-4.9,cy1+.20,cy1+.55,.30,.33,BLK,.004);box('b-rack',-6.7,-4.9,cy1+.24,cy1+.50,.70,.73,BLK,.004);[box('b-rack',x-.03,x+.03,cy1+.18,cy1+.60,0,.80,BLK,.004) for x in(-6.7,-4.9)];HX_=mat('halt',(.015,.015,.017),.5)
    for i in range(6):
        for z,b in((.42,0),(.80,1)):[haltere(-6.52+i*.29,cy1+(.38 if not b else .37)+dy,z,.045+.007*i*(1-b*.4),.19+.012*i,HX_,pi/2) for dy in(0,)]
    for i,(x,y) in enumerate(((-4.6,-.35),(-4.25,-.33),(-3.95,-.36))):r=.085+.012*i;lathe('kettle-b',[(0,0),(r*.72,0),(r,r*.7),(r*.92,r*1.35),(r*.45,r*1.75),(0,r*1.8)],HX_,(x,y,.014),32);tubep('kettle-a',[(x-r*.55,y,r*1.55),(x-r*.62,y,r*2.4),(x,y,r*2.95),(x+r*.62,y,r*2.4),(x+r*.55,y,r*1.55)],.014,HX_)
    box('b-yoga',-6.0,-4.2,2.55,3.15,.014,.022,mat('yoga',(.10,.045,.16),.8),.003);lathe('b-swiss',[(.32*math.sin(t*pi/24),.334-.32*math.cos(t*pi/24)) for t in range(25)],mat('swiss',(.045,.09,.13),.35),(-3.2,4.3,0),48);kh('CommercialRefrigerator',-2.75,.02+.35,0,-pi/2,.72) if 0 else None
    box('b-bancg',-3.5,-2.5,3.0,3.4,.38,.44,WO,.006);[box('b-bancg',a,a+.05,3.05,3.35,0,.38,BLK) for a in(-3.45,-2.6)];[box('serviette',-3.4+.02*(i%2),-3.0-.02*(i%2),3.05,3.35,.44+i*.05,.485+i*.05,mat('serv%d'%i,(.70,.66,.58),.95,sheen=.5),.016) for i in range(3)];lathe('gourde',[(0,0),(.035,0),(.036,.17),(.022,.20),(.022,.23),(0,.23)],mat('gour',(.02,.16,.13),.3,.6),(-2.75,3.2,.44),28);baskets(-3.2,3.15,0,.4);hav('football',-8.4,-.35,.014,0,1);hav('american_football',-8.0,-.4,.014,.7,1) if os.path.exists(H_+'american_football/ok') else None
    neon('force','PLUS FORT',.30,(-7.2,cy1+.16,2.95),pi,(.25,.70,1),12,.010) if 0 else neon('force','UNE DE PLUS',.26,(x0+.02,.65 if 0 else -.35,2.45),pi/2,(1,.36,.14),13,.009) if 0 else None
    cote('dc',-3.05,cy1+.12,2.90,pi,('UNE SÉRIE DE PLUS',),.9)
    for x in(-8,-6.4,-4.8,-3.2):box('led-gym',x-.02,x+.02,cy1+.5,y1-.4,H-.02,H-.008,LG3);area('b-gl',(x,2.2,H-.05),(0,0,0),.05,4.6,34)
    # ---- grand salon de jeux : poker, bornes, juke-box, flipper de table, baby-foot, fléchettes
    TA=fin('floor.carpet-wool',.9,tint=(.10,.16,.15),sat=.7,nor=2.2);poker(2.9,2.0);box('b-tapis',.8,5.0,.5,3.5,0,.012,TA,.004)
    for a in(.45,1.65,2.6,3.75,4.7,5.85):put('chair.lounge-midcentury' if 0 else 'chair.arm-classic',2.9+1.72*math.cos(a),2.0+1.30*math.sin(a),.012,a+pi/2,.95)
    lathe('b-abat',[(.10,.30),(.42,.0),(.41,.0),(.09,.29)],mat('abat-v',(.012,.075,.045),.25,coat=.6),(2.9,2.0,1.85),64);lathe('b-abat-i',[(.09,.285),(.405,.002)],mat('abat-w',(.8,.72,.55),.6),(2.9,2.0,1.85),64);tub((2.9,2.0,2.15),(2.9,2.0,H),.006,BRS,8);lathe('b-amp',[(.05*math.sin(k*pi/12),-.05*math.cos(k*pi/12)) for k in range(13)],mat('b-ampm',(0,0,0),1,emit=(1,.85,.62),es=20),(2.9,2.0,1.99),20);spot('b-pk',(2.9,2.0,1.95),(2.9,2.0,0),150,115,.05)
    borne(.42-.0,-4.55,pi,(1,.24,.10),'ESCADRILLE','0') if 0 else borne(xc+.42,.05,pi/2,(1,.24,.10),'ESCADRILLE','0');borne(xc+.42,-.80,pi/2,(.15,.65,1),'BRIQUES','1');jukebox(xc+.36,3.1,pi/2)
    babyfoot(7.4,.2,pi/2);hav('dartboard',7.6,y0+4.0 if 0 else -3.075,1.73,pi,1.) if 0 else None
    # ---- le bar du milieu
    box('b-bar',4.5,6.7,-1.45,-.95,.08,1.04,WN2,.008);box('b-bar-t',4.42,6.78,-1.56,-.86,1.04,1.09,MAR,.008);box('b-bar-s',4.55,6.65,-1.42,-.98,0,.08,BRS);box('led-bar',4.5,6.7,-.946,-.94,1.02,1.03,LG3);tubep('b-bar-r',[(4.5,-.78,.20),(5.6,-.78,.20),(6.7,-.78,.20)],.018,BRS)
    for i in range(22):box('b-bar-l',4.55+i*.098,4.60+i*.098,-.95,-.935,.12,1.0,WO,.004)
    for i,x in enumerate((4.85,5.6,6.35)):hav('bar_chair_round_01',x,-.55,0,.15*(i-1),1.)
    for i,(x,c,h_) in enumerate(((4.65,(.10,.045,.012),.30),(4.78,(.012,.02,.012),.33),(4.92,(.20,.12,.03),.27),(6.45,(.05,.012,.010),.31),(6.58,(.02,.04,.07),.29))):bouteille_(x,-1.38,1.09,h_,.038,c)
    champagne(5.55,-1.30,1.09,.5);[coupe(5.15+i*.09,-1.18-.05*(i%2),1.09,(.60,.38,.10)) for i in range(3)];hav('wooden_bowl_01',6.1,-1.2,1.09,0,.8);[hav(n,6.1+a,-1.2+b,1.115,i,1.) for i,(n,a,b) in enumerate((('lemon',-.05,0),('food_lime_01',.05,.02),('lemon',.0,-.06),('food_lime_01',.01,.06)))];hav('strawberry_chocolate_cake',5.0+.95,-1.05,1.09,.4,.9) if 0 else hav('carrot_cake',5.92,-1.32,1.09,.4,.9)
    for x in(4.95,5.6,6.25):lathe('b-susp',[(.0,.20),(.02,.19),(.09,.02),(.10,0),(.092,0),(.02,.16)],BRS,(x,-1.2,1.95),40);tub((x,-1.2,2.14),(x,-1.2,H),.003,BLK,6);lathe('b-amp',[(.032*math.sin(k*pi/10),-.032*math.cos(k*pi/10)) for k in range(11)],bpy.data.materials['b-ampm'],(x,-1.2,2.0),16);spot('b-bs',(x,-1.2,1.98),(x,-1.2,0),45,100)
    # sculptures et armes
    lathe('piedestal',[(0,0),(.20,0),(.20,.05),(.15,.08),(.15,.92),(.20,.95),(.20,1.0),(0,1.0)],MAR,(8.35,-2.55,0),40);hav('horse_head',8.35,-2.55,1.0,-2.2,1.35);lathe('piedestal',[(0,0),(.20,0),(.20,.05),(.15,.08),(.15,.72),(.20,.75),(.20,.8),(0,.8)],MAR,(-1.75,4.55,0),40) if 0 else None;hav('ornate_war_hammer',x1-.0,-0,-90) if 0 else None
    toile('b-toile',(3.05,y0+.045,1.95) if 0 else (1.35+.0,yf_-.0,-90),.8,1.,0,4) if 0 else None
    # ---- cave de verre, au sud-est
    vx0,vy1=5.75,-3.4;box('b-sold',vx0,x1,y0,vy1,0,.010,fin('floor.stone',1.6,tint=(.34,.29,.24),rmul=.8));[box('b-cavem',a-.025,a+.025,vy1-.025,vy1+.025,0,H,BLK,.003) for a in(vx0,7.0,8.1,x1-.03)];[box('b-cavem',vx0-.025,vx0+.025,b-.025,b+.025,0,H,BLK,.003) for b in(-5.4,y0+.03)];box('b-cavem',vx0,x1,vy1-.025,vy1+.025,2.5,2.55,BLK,.003)
    VITR.append(dict(o=(7.0,vy1,0),u=(x1-7.0,0,0),v=(0,0,2.5),nz=1));VITR.append(dict(o=(vx0,y0,0),u=(0,vy1-y0,0),v=(0,0,2.5),nz=1))
    for j in range(17):
        z=.16+j*.135
        for y in(-.42,-.12):tub((x1+y,y0+.1,z-.006),(x1+y,vy1-.15,z-.006),.004,BRS,6)
    E=grp('casier',x1-.02,y0+.15,.185,pi/2);b_=tout();casier(0,3.2,0,0,26,17,random.Random(9),1)
    for o in tout()-b_:
        if o.parent is None:o.parent=E
    box('vin-fond',x1-.012,x1-.002,y0,vy1,0,2.5,WN2);[box('led-vin',x1-.05,x1-.04,y-.006,y+.006,.12,2.45,LG3) for y in(y0+.05,-5.2,vy1-.06)];area('vin-l',(x1-.55,-5.2,2.44),(0,.5,0),.05,3.2,30)
    hav('wine_barrel_01',6.35,-6.45,.01,.4,1.);hav('wine_barrel_01',7.2,-6.5,.01,1.4,1.);hav('wine_barrel_01',6.35,-6.45,.88,2.1,.98);hav('round_wooden_table_01',7.25,-4.75,.01,0,.82);b_z=.01+.82*.80
    zt=.838;bouteille_(7.12,-4.62,zt,.31,.040,(.012,.020,.012));bouteille_(7.32,-4.52,zt,.31,.040,(.06,.012,.010));[lathe('verre-r',[(0,.001),(.034,0),(.004,.006),(.0035,.085),(.030,.115),(.042,.155),(.034,.215),(.0332,.215),(.041,.155),(.0285,.118),(0,.090)],CRI,(a,b,zt),28) for a,b in((7.45,-4.78),(7.02,-4.85))];hav('CheeseBox_01',7.30,-4.92,zt,.4,.9);hav('brass_candleholders',7.22,-4.72,zt,.3,.8) if 0 else None;spot('b-cv',(7.2,-4.8,H-.1),(7.2,-4.8,0),70,60)
    # ---- salon de cuir, horloge, étagères de souvenirs
    canape(8.1,2.9,pi,2.05) if 'canape' in globals() else None;hav('modern_coffee_table_01',6.85,2.9,.0,pi/2,.9);hav('mid_century_lounge_chair',6.3,4.1,0,2.6,1.);journal('b',6.85,3.05,.36,.5,'LE CLUB|DU 50e','Entrée réservée : un seul nom sur la liste.',D+'une.png',.28,.38);coupe(6.75,2.62,.355,(.45,.20,.04));hav('cigarette_case',6.95,2.68,.355,.8,1.);pot(8.45,4.45,.5,.24,NOI);hav('pachira_aquatica_01',8.45,4.45,.42,.3,1.05,keep=[0])
    hav('vintage_grandfather_clock_01',2.55,y0+.32,0,0 if 0 else pi,1.);hav('horse_head',5.35+.15,-2.6+.0,1.05,-.6,1.) if 0 else None
    # mur sud : bibliothèque de souvenirs ; un pan coulisse devant le coffre
    bx=[xc+.05,-.62,.86,2.1];yf=-5.0;box('b-coffre-m',xc,-.62,yf-.10,yf,0,H,WN2);box('b-coffre-m',.42,2.1,yf-.10,yf,0,H,WN2);box('b-coffre-m',-.62,.42,yf-.10,yf,2.55,H,WN2);[box('led-cof',a,b,y0+.03,y0+.04,.03,.045,LG3) for a,b in((xc+.05,1.95),)];box('b-coffre-e',2.0,2.1,y0,yf-.10,0,H,WN2)
    def meuble(a,b,n,tg=None):
        e0=tout();box('b-mb',a,b,yf,yf+.02,0,2.55,WN2);[box('b-mb',q,q+.03,yf,yf+.34,0,2.55,WN2,.003) for q in(a,b-.03)];
        for k in range(6):z=.06+k*.49;box('b-tab',a,b,yf,yf+.34,z,z+.03,WN2,.003);box('led-t',a+.04,b-.04,yf+.02,yf+.03,z-.006,z-.001,LG3) if k else None
        box('b-mb',a,b,yf,yf+.34,0,.06,LQ);return e0
    zk=[.09+k*.49 for k in range(5)];e0=meuble(xc+.02,-.62,0)
    hav('dutch_ship_large_01',-1.42,yf+.17,zk[2],0,.0125);livres(xc+.06,-1.35,yf+.33,zk[0],.36,seed=11);hav('boombox',-.98,yf+.17,zk[0],pi,.8);livres(xc+.06,-1.70,yf+.33,zk[1],.34,seed=12);hav('vintage_microscope',-1.42,yf+.17,zk[1],2.6,.85);hav('cassette_player',-.95,yf+.17,zk[1],pi,.9);hav('vintage_video_camera',-1.95,yf+.18,zk[3],pi-.4,1.4);hav('lambis_shell',-1.4,yf+.17,zk[3],.4,.9);livres(-1.15,-.66,yf+.33,zk[3],.33,seed=14);hav('american_football',-1.85,yf+.17,zk[4],.2,.95);hav('garden_gnome',-1.30,yf+.17,zk[4],pi-.2,.72);hav('alarm_clock_01',-.88,yf+.17,zk[4],pi,1.)
    e0=meuble(-.62,.42,1);livres(-.58,.38,yf+.33,zk[0],.36,seed=21);livres(-.58,.05,yf+.33,zk[1],.35,seed=22);hav('book_encyclopedia_set_01',.20,yf+.18,zk[1],pi,.75);hav('marble_bust_01',-.1,yf+.17,zk[2],pi,.62);livres(-.58,-.35,yf+.33,zk[2],.33,seed=23);livres(.12,.38,yf+.33,zk[2],.35,seed=24);livres(-.58,.38,yf+.33,zk[3],.34,seed=25);livres(-.58,.38,yf+.33,zk[4],.33,seed=26)
    bpy.context.view_layer.update();S_=grp('bib-secrete',0,0,0,0)
    for o in tout()-e0-{S_}:
        o['secret']=1
        if o.parent is None:o.parent=S_
    e0=meuble(.42,2.0,2);hav('horse_statue_01',.85,yf+.17,zk[2],pi,.8);livres(.46,1.2,yf+.33,zk[0],.36,seed=31);hav('chemistry_set',1.6,yf+.17,zk[0],pi,.75);hav('Ukulele_01',1.5,yf+.17,zk[2],pi,.8) if 0 else hav('carved_wooden_elephant',1.5,yf+.17,zk[2],pi-.4,.8);hav('ornate_medieval_dagger',.85,yf+.18,zk[1],.3,.9);hav('vintage_radio_transceiver',1.45,yf+.17,zk[1],pi,.8);hav('bronze_shark_statue',.9,yf+.17,zk[3],pi,.7);livres(1.3,1.96,yf+.33,zk[3],.34,seed=33);hav('jug_01',.8,yf+.17,zk[4],0,.9);hav('Megaphone_01',1.45,yf+.17,zk[4],2.4,.8)
    # coffre secret : or, trésor, tableau, acte de propriété
    BE=mat('coffre-b',(.055,.050,.048),.6);box('b-cof',xc,2.0,y0,y0+.02,0,H,VERT);box('b-cof-t',xc,2.0,y0,yf-.1,2.55,2.6,NOI);box('b-moq2',xc,2.0,y0,yf-.1,0,.012,fin('floor.carpet-wool',.9,tint=(.28,.20,.08),nor=2));box('b-cof-o',xc,xc+.02,y0,yf-.1,0,2.55,VERT)
    ORR=mat('lingot',(.90,.62,.22),.18,1);pal=(-1.62,-6.35);box('b-pal',pal[0]-.42,pal[0]+.42,pal[1]-.34,pal[1]+.34,.012,.42,LQ,.01)
    def ling(x,y,z,r):x,y,z=pal[0]+(x-pal[0])*1.5,pal[1]+(y-pal[1])*1.35,.42+(z-.42)*1.5;v=[(-.09,-.037,0),(.09,-.037,0),(.09,.037,0),(-.09,.037,0),(-.078,-.026,.038),(.078,-.026,.038),(.078,.026,.038),(-.078,.026,.038)];d=bpy.data.meshes.new('lingot');d.from_pydata(v,[],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]);d.materials.append(ORR);o=obj('lingot',d);o.scale=(1.35,1.5,1.5);o.location=(x,y,z);o.rotation_euler=(0,0,r);b=o.modifiers.new('b','BEVEL');b.width=.003;b.segments=2
    for k in range(6):
        n=6-k
        for i in range(n):[ling(pal[0]+(i-(n-1)/2)*(.095 if k%2 else .095),pal[1]+dy,.42+k*.0385,pi/2) for dy in(-.10,.10)] if k%2==0 else [ling(pal[0]+dx,pal[1]+(i-(n-1)/2)*.085,.42+k*.0385,0) for dx in(-.10,.10)]
    hav('treasure_chest',.95,-6.45,.012,pi+.25,.9);hav('gothic_statue',1.65,-5.75,.012,-pi/2,.5) if 0 else None
    im=PI.new('RGB',(900,640),(236,226,200));q=PD.Draw(im);q.rectangle((24,24,875,615),outline=(120,80,30),width=5);q.rectangle((36,36,863,603),outline=(120,80,30),width=2);[q.text((450,y_),t,(40,28,14),fnt2(s_,g),anchor='mm') for y_,t,s_,g in((110,'ACTE DE PROPRIÉTÉ',46,1),(190,'Les étages 50, 51 et 52, le toit',26,0),(228,'et tout ce qui s’y trouve appartiennent à',26,0),(310,'Gabriel Leplingard',56,1),(392,'à la seule condition de travailler dur',26,0),(430,'et de caresser le chat tous les jours.',26,0),(530,'Fait à Manhattan',22,0))];q.ellipse((690,470,800,580),fill=(150,24,20));q.text((745,525),'GL',(236,200,150),fnt2(38),anchor='mm');plaque('acte',im,-.1,y0+.02,1.62,.80,.569,pi,.02,.6)
    spot('b-or',(-1.5,-6.0,2.5),(pal[0],pal[1],.4),260,60,.10);spot('b-or',(.8,-5.6,2.5),(.95,-6.4,.3),110,50,.03);spot('b-or',(-.1,-5.9,2.52),(-.1,-6.95,1.6),70,42,.03);lathe('piedestal',[(0,0),(.20,0),(.20,.05),(.15,.08),(.15,.92),(.20,.95),(.20,1.0),(0,1.0)],MAR,(-.1,-6.45,.012),40);E=grp('duck-or',-.1,-6.45,1.012,pi-.2);dk=hav('rubber_duck_toy',0,0,0,0,1.6,name='canard-or');dk.parent=E
    for o in dk.children_recursive:
        if o.type=='MESH':o.data.materials.clear();o.data.materials.append(ORR)
    # vitrines au milieu, sabre, casque, pierre de lune, téléphone public, fauteuil de barbier
    vitrine(3.3,-3.2,0,.62,.62,.62);hav('moon_rock_01',3.3,-3.2,.875,.4,.6);cote('lune',3.3,-3.2-.315,.70,0,('PIERRE DE LUNE','Ne pas la ramener'),.30);cote('lune2',3.3,-3.2+.315,.70,pi,('PIERRE DE LUNE','Ne pas la ramener'),.30)
    vitrine(4.65,-1.35,.0,.62,.62,.62) if 0 else None;hav('korean_public_payphone_01',5.42,y0+.30,0,pi,1.) if 0 else hav('korean_public_payphone_01',3.62,y0+.17,1.12,pi,1.);spot('b-tel',(3.6,-5.9,H-.05),(3.6,-7,1.5),50,46)
    hav('BarberShopChair_01',.75,-3.35,0,.5,1.);hav('Television_01',xc+.42,4.35,.62,pi/2+.25,.95);hav('ClassicNightstand_01',xc+.42,4.35,0,pi/2+.25,1.05)
    hav('dartboard',1.45,yf+.345,1.72,pi,1.) if 0 else None
    hav('bull_head',vx0-.0,-7+.14,2.6,pi,.8) if 0 else None
    cl=neon('club','LE CLUB',.42,(8.94,-1.85,2.35),-pi/2,(1,.34,.13),14) if 0 else neon('club','LE 50',.44,(2.05+.6,y0+.03,2.72),pi,(1,.34,.13),14,.013)
    hav('kite_shield',5.62,-6.93,.95,pi,.55) if 0 else None;plaque('priv',laiton_grave(640,360,[(90,'50',90,1),(190,'CLUB PRIVÉ',44,1),(262,'M. Gabriel Leplingard',34,0),(312,'et ses invités, s’il en a envie',22,0)]),5.75,y0+.003,1.55,.36,.2025,pi,.006)
    # cible de fléchettes sur le pilier de la salle de sport
    box('b-pan',xc-.16,xc+.06,3.62,3.98,0,H,WN2) if 0 else None;E=hav('dartboard',xc+.02,-5.0+.33,1.70,pi/2,1.) if 0 else None;box('b-panfl',5.35,5.65,-3.36,-3.30,0,H,WN2) if 0 else None
    hav('dartboard',8.92,-1.8-0,1.70,-pi/2,1.) if 0 else None
    hav('dartboard',2.105,-5.95,1.50,pi/2,1.);spot('b-fl',(3.0,-5.95,H-.05),(2.1,-5.95,1.70),46,40);box('b-ligne',4.45-.01,4.45+.01,-6.3,-5.6,0,.003,BRS)
    lathe('b-porteparap',[(.11,0),(.13,.02),(.13,.55),(.12,.55),(.12,.02),(0,.02)],BRS,(5.9-.35,y0+.35,0),32)
def bouteille_(x,y,z,h,r_,c):
    lathe('bouteille',[(0,0),(r_,0),(r_*1.02,h*.03),(r_*1.02,h*.56),(r_*.42,h*.72),(r_*.36,h*.97),(r_*.42,h),(0,h)],mat('bout2',c,.08,coat=.8),(x,y,z),24);lathe('etiquette',[(r_*1.03,h*.16),(r_*1.03,h*.40)],mat('etiq2',(.62,.55,.42),.7),(x,y,z),24);lathe('col',[(r_*.39,h*.86),(r_*.44,h),(0,h+.002)],BRS,(x,y,z),16)
# =============================================================== le couloir d'hôtel (le même à chaque étage)
def moquette_deco(n,W,H,bg,li,ac):
    # éventails à l'ancienne, répétables
    im=PI.new('RGB',(W*2,H*2),bg);q=PD.Draw(im);R_=W
    for j in range(-1,3):
        for i in range(-1,3):
            cx,cy=i*W+(W//2 if j%2 else 0),j*H+H
            for k,(f_,c) in enumerate(((1,li),(.93,bg),(.80,li),(.76,bg),(.55,ac),(.50,bg),(.28,li),(.22,bg))):r=R_*.5*f_;q.ellipse((cx-r,cy-r*1.0,cx+r,cy+r*1.0),fill=c)
    return im.crop((W//2,H//2,W//2+W,H//2+H*1))
def hotel():
    av=tout();L=12.6;w=1.12;H=2.75;globals()['ZC']=H;P1=fin('fabric.linen',.7,tint=(.13,.21,.185),sat=.6);LAMB=WN2
    d=PI.new('RGB',(512,512),(26,14,16));q=PD.Draw(d)
    for cy in(-256,0,256,512,768):
        for cx in range(-256,900,256):
            x_=cx+(128 if (cy//256)%2 else 0)
            for r,c in((128,(150,104,52)),(121,(26,14,16)),(104,(98,22,24)),(84,(26,14,16)),(80,(150,104,52)),(75,(26,14,16)),(44,(150,104,52)),(38,(98,22,24))):q.pieslice((x_-r,cy+128-r,x_+r,cy+128+r),180,360,fill=c)
    im=image('moq',d.filter(__import__('PIL.ImageFilter',fromlist=['x']).GaussianBlur(.8)).point(lambda v:min(255,int(v*1.55))));MQ=imat('moq-h',im,.95,ext='REPEAT');N=MQ.node_tree;P=N.nodes['Principled BSDF'];P.inputs['Sheen Weight'].default_value=.4;t=next(n for n in N.nodes if n.type=='TEX_IMAGE');uv=N.nodes.new('ShaderNodeTexCoord');mp=N.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1/.56,1/.56,1);N.links.new(uv.outputs['UV'],mp.inputs[0]);N.links.new(mp.outputs[0],t.inputs[0]);nz=N.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=420;bu=N.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.5;bu.inputs['Distance'].default_value=.004;tc=N.nodes.new('ShaderNodeTexCoord');N.links.new(tc.outputs['Object'],nz.inputs['Vector']);N.links.new(nz.outputs[0],bu.inputs['Height']);N.links.new(bu.outputs[0],P.inputs['Normal'])
    ax=2.0;ay=-3.0 # palier de l'ascenseur, au sud
    box('h2-sol',-L,L,-w,w,-.1,0,MQ);box('h2-sol',-ax,ax,ay,-w,-.1,0,MQ);box('h2-pl',-L,L,-w,w,H,H+.1,CEI);box('h2-pl',-ax,ax,ay,-w,H,H+.1,CEI)
    for s_ in(-1,1):box('h2-bord',-L,L,s_*w-.10*(s_>0),s_*w+.10*(s_<0),0,.006,MAR) if s_>0 else [box('h2-bord',a,b,-w,-w+.10,0,.006,MAR) for a,b in((-L,-ax),(ax,L))]
    def mur(x0,x1,y0,y1,ax_='x'):
        box('h2-mur',x0,x1,y0,y1,0,H,P1)
    PX=[-10.6,-7.2,-3.9,3.9,7.2,10.6];dw=.94;SITE_P=[]
    def pan(a,b,s_):# un pan de mur en longueur, côté s_ (1 = nord)
        y0,y1=(w,w+.12) if s_>0 else (-w-.12,-w);yf=s_*w;ins=lambda e:tuple(sorted((yf,yf-s_*e)));box('h2-mur',a,b,y0,y1,0,H,P1)
        box('h2-lamb',a,b,*ins(.022),.10,.96,LAMB,.002);box('h2-plin',a,b,*ins(.030),0,.12,LQ,.004);box('h2-cim',a,b,*ins(.040),.94,.975,BRS,.003);box('h2-corn',a,b,*ins(.11),H-.12,H-.06,CRE_,.004);box('led-h',a,b,yf-s_*.085,yf-s_*.075,H-.055,H-.045,LG2)
        n=max(1,round((b-a)/.62));
        for i in range(n):u0=a+(b-a)*i/n+.05;u1=a+(b-a)*(i+1)/n-.05;[box('h2-mou',p0,p1,*ins(.034),z0,z1,LAMB,.003) for p0,p1,z0,z1 in((u0,u1,.20,.225),(u0,u1,.845,.87),(u0,u0+.025,.20,.87),(u1-.025,u1,.20,.87))]
    CRE_=mat('corniche',(.30,.26,.21),.6);PO_=fin('wall.walnut',1.1,tint=(.52,.30,.18),rot=pi/2,rmul=.5)
    def porte(x,s_,k):
        yf=s_*w;y=lambda e:yf+s_*e;b2=lambda n,a,b,c,d_,z0,z1,m,bv=0:box(n,a,b,*sorted((y(c),y(d_))),z0,z1,m,bv)
        b2('h2-pte',x-dw/2,x+dw/2,.04,.09,0,2.18,PO_,.003);[b2('h2-cad',a,b,-.03,.12,0,2.26,LQ,.005) for a,b in((x-dw/2-.09,x-dw/2),(x+dw/2,x+dw/2+.09))];b2('h2-cad',x-dw/2-.09,x+dw/2+.09,-.03,.12,2.18,2.27,LQ,.005);b2('h2-fil',x-dw/2-.095,x-dw/2-.085,-.034,.0,0,2.275,BRS);b2('h2-fil',x+dw/2+.085,x+dw/2+.095,-.034,.0,0,2.275,BRS)
        for z0,z1 in((.22,.95),(1.10,2.02)):[b2('h2-pm',p0,p1,.026,.042,q0,q1,PO_,.004) for p0,p1,q0,q1 in((x-.34,x+.34,z0,z0+.03),(x-.34,x+.34,z1-.03,z1),(x-.34,x-.31,z0,z1),(x+.31,x+.34,z0,z1))]
        sd=1 if k%2 else -1;hx=x+sd*(dw/2-.08);tubep('h2-poi',[(hx,y(.04),1.03),(hx,y(-.012),1.03),(hx-sd*.03,y(-.018),1.03),(hx-sd*.13,y(-.016),1.03)],.0085,BRS);b2('h2-ser',hx-.022,hx+.022,.030,.040,.96,1.13,LQ,.003);o=lathe('h2-oeil',[(0,.006),(.007,.006),(.011,0)],BRS,(x,y(.040),1.52),16);o.rotation_euler=(pi/2*s_,0,0)
        b2('h2-plaq',x-.075,x+.075,.030,.040,1.62,1.71,BRS,.003);SITE_P.append([round(x,3),round(y(.0285),4),1.665,s_]);b2('h2-seuil',x-dw/2,x+dw/2,-.0,.10,0,.008,BRS)
        lathe('spot-b',[(.040,-.008),(.050,-.008),(.050,0),(0,0)],BRS,(x,yf-s_*.30,H),20);spot('h2-sp',(x,yf-s_*.30,H-.02),(x,yf-s_*.05,.6),46,66)
    def trous(L_,a,b):
        X=[a];
        for x in L_:X+=[x-dw/2-.09,x+dw/2+.09]
        X.append(b);return[(X[i],X[i+1]) for i in range(0,len(X),2)]
    for a,b in trous(PX,-L,L):pan(a,b,1)
    for a,b in trous([p for p in PX if p<0],-L,-ax)+trous([p for p in PX if p>0],ax,L):pan(a,b,-1)
    for s_ in(1,-1):
        for k,x in enumerate(PX):porte(x,s_,k);box('h2-hautp',x-dw/2-.09,x+dw/2+.09,*sorted((s_*w,s_*(w+.12))),2.26,H,P1);box('h2-nuit',x-dw/2,x+dw/2,*sorted((s_*(w+.10),s_*(w+.12))),0,2.2,NOI)
    # appliques de laiton et d'albâtre
    AL=mat('albatre',(.85,.78,.66),.5,emit=(1,.90,.74),es=3.2)
    for x in(-9.0,-5.55,5.55,9.0):
        for s_ in(-1,1):yf=s_*w;tubep('h2-app',[(x,yf,1.52),(x,yf-s_*.05,1.50),(x,yf-s_*.085,1.56),(x,yf-s_*.085,1.62)],.008,BRS);lathe('h2-app-b',[(.0,0),(.05,.0),(.05,.012),(0,.012)],BRS,(x,yf-s_*.085,1.615),24);lathe('h2-alb',[(.045,.012),(.052,.10),(.060,.24),(.056,.24),(.042,.02)],AL,(x,yf-s_*.085,1.615),28);pt('h2-al',(x,yf-s_*.10,1.93),24,.05);pt('h2-al',(x,yf-s_*.10,1.45),5,.04)
    for x in(-10.5,-7,-3.6,0,3.6,7,10.5):area('h2-amb',(x,0,H-.03),(0,0,0),2.6,1.5,34).visible_glossy=False
    area('h2-amb',(0,-2,H-.03),(0,0,0),3,1.4,40).visible_glossy=False
    # bouts du couloir : une baie, un rideau, une plante
    for s_ in(-1,1):
        x=s_*L;box('h2-bm',*sorted((x-.05,x+.05)),-w,-w+.05,0,H,BLK);box('h2-bm',*sorted((x-.05,x+.05)),w-.05,w,0,H,BLK);[box('h2-bm',*sorted((x-.05,x+.05)),-w,w,a,b,BLK,.004) for a,b in((0,.10),(H-.10,H),(1.02,1.07))];VITR.append(dict(o=(x,-w,0),u=(0,2*w,0),v=(0,0,H),nz=1))
        for a,b in((-w+.03,-w+.34),(w-.34,w-.03)):o=curtain(a,b,0,VEL,.04,.10);o.rotation_euler=(0,0,pi/2);o.location=(s_*(L-.16),0,0)
        pot(s_*(L-.62),-.62,.44,.20,NOI);hav('pachira_aquatica_01',s_*(L-.62),-.62,.36,.4+s_,.92,keep=[0])
    # palier : ascenseur au sud, console et miroir en face
    ev=(-.48,.48);yS=ay
    for a,b,z0,z1 in((-ax,ev[0]-.09,0,H),(ev[1]+.09,ax,0,H),(ev[0]-.09,ev[1]+.09,2.41,H)):box('h2-asc',a,b,yS-.1,yS,z0,z1,MAR)
    ascenseur(ev,yS+.01,0,1)
    for s_ in(-1,1):box('h2-mur',*sorted((s_*ax,s_*(ax+.12))),yS,-w,0,H,P1);box('h2-lamb',*sorted((s_*ax,s_*(ax-.022))),yS,-w,.10,.96,LAMB);box('h2-cim',*sorted((s_*ax,s_*(ax-.040))),yS,-w,.94,.975,BRS,.003);box('h2-plin',*sorted((s_*ax,s_*(ax-.03))),yS,-w,0,.12,LQ);box('h2-corn',*sorted((s_*ax,s_*(ax-.11))),yS,-w,H-.12,H-.06,CRE_);box('led-h',s_*(ax-.08)-.005,s_*(ax-.08)+.005,yS,-w,H-.055,H-.045,LG2)
    box('h2-cons',-.75,.75,w-.36,w-.03,.80,.84,MAR,.005);[box('h2-cons-p',a,a+.03,b,b+.03,0,.80,BRS,.003) for a in(-.72,.69) for b in(w-.34,w-.08)];box('h2-cons-e',-.70,.70,w-.32,w-.06,.18,.20,WO,.004);hav('ornate_mirror_01',0,w-.03,1.22,0,.92) if 0 else None
    lathe('h2-vase',[(0,0),(.07,0),(.11,.10),(.10,.20),(.045,.29),(.06,.33),(.05,.33),(.03,.28),(0,.05)],mat('vase-b',(.03,.05,.09),.12,coat=1),(-.42,w-.19,.84),48);kh('GlassVaseFlowers',.36,w-.20,.84,.4,1.5);hav('brass_candleholders',.02,w-.2,.84,.2,1.,keep=[2]);hav('alarm_clock_01',-.05,w-.20,.20,0,1.);[box('h2-serv',.25,.62,w-.30,w-.08,.20+i*.05,.245+i*.05,mat('hs%d'%i,(.70,.66,.58),.95,sheen=.5),.016) for i in range(4)];None
    # chariot du service d'étage, cireuse, journaux au pas des portes, seau à glace
    cx=5.0;cy=.62;E=grp('chariot',cx,cy,0,.04);[par(E,box('ch-t',-.42,.42,-.24,.24,z,z+.02,WO,.004),tubep('ch-r',[(-.42,-.24,z+.05),(0,-.24,z+.05),(.42,-.24,z+.05),(.42,.24,z+.05),(0,.24,z+.05),(-.42,.24,z+.05),(-.42,-.24,z+.05)],.005,BRS)) for z in(.30,.80)];[par(E,tub((a,b,.06),(a,b,.86),.010,BRS,12),lathe('ch-ro',[(0,-.012),(.045,-.012),(.045,.012),(0,.012)],NOI,(a,b,.045),24)) for a in(-.42,.42) for b in(-.24,.24)]
    for o in E.children:
        if o.name.startswith('ch-ro'):o.rotation_euler=(pi/2,0,0)
    NAP=mat('nappe',(.74,.71,.65),.9,sheen=.4);par(E,box('ch-n',-.40,.40,-.235,.235,.82,.824,NAP),lathe('ch-cl',[(.15,0),(.150,.01),(.142,.06),(.11,.105),(.05,.128),(.012,.132),(.012,.145),(.018,.156),(0,.166)],mat('argent2',(.80,.79,.76),.10,1),(-.16,.02,.832),56),lathe('ch-as',[(0,.002),(.155,.004),(.17,.012),(.17,.008),(0,0)],mat('porc',(.80,.78,.74),.15,coat=.6),(-.16,.02,.824),48));champagne(cx+.20,cy+.04,.824,.8);coupe(cx+.05,cy-.14,.824);coupe(cx+.36,cy-.12,.824);journal('h',-6.55,.80,.004,.25,'LE 51e|ALLUMÉ','Qui donc habite tout là-haut ?',D+'une.png',.28,.38);baskets(7.0,-.84,.0,1.6);kh('MaterialsVariantsShoe',0,0,-90) if 0 else None
    im=PI.new('RGB',(220,560),(140,18,18));q=PD.Draw(im);q.ellipse((60,30,160,130),fill=(40,8,8));[q.text((110,y_),t,(250,232,200),fnt2(s_,1),anchor='mm') for y_,t,s_ in((230,'NE PAS',38),(285,'DÉRANGER',30),(400,'révisions',30),(440,'en cours',30))];x=PX[1];y=w;e=.0;box('h2-dnd',x+.36,x+.44,w+.008,w+.012,.76,.99,imat('dnd',image('dnd',im),.6)) if 0 else quad('h2-dnd',[(x-.43,w+.010,.80),(x-.345,w+.010,.80),(x-.345,w+.010,1.015),(x-.43,w+.010,1.015)],imat('dnd',image('dnd',im),.6))
    hav('fire_alarm',-ax+.0,-2.2,1.45,pi/2,.9) if 0 else None;hav('concrete_cat_statue',1.55,-2.6,0,.6,.9);lathe('h2-cendr',[(0,0),(.13,0),(.13,.62),(.15,.64),(.13,.66),(.12,.64),(0,.64)],BRS,(-1.65,-2.65,0),40)
    for n,x,s_,sd in(('a',-1.55-.0,1,5),('b',1.55,1,8)):toile('h2-toile-'+n,(x,w-.045,1.72),.62,.82,0,sd) if 1 else None
    toile('h2-toile-c',(-5.55,w-.045,1.70),.01,.01,0,1) if 0 else None
    for x in(-1.0,1.0):lathe('spot-b',[(.040,-.008),(.050,-.008),(.050,0),(0,0)],BRS,(x,-1.9,H),20);spot('h2-sp',(x,-1.9,H-.02),(x*.6,-2.9,1.0),46,80);spot('h2-sp',(x,.2,H-.02),(x*.5,w,1.2),36,70)
    globals().setdefault('SITE',{})['portes']=[[p[0],p[1],p[2]+ZHO,p[3]] for p in SITE_P]
# =============================================================== le hall et la rue
def tableau_(n,x,y,z,w,h,s_,k):
    # grandes toiles abstraites du hall : aplats, arcs dorés, un peu de matière
    W,H=int(700*w/max(w,h)),int(700*h/max(w,h));R_=random.Random(30+k);im=PI.new('RGB',(W,H),((214,202,180),(24,34,52),(206,196,178))[k]);q=PD.Draw(im)
    C=(((26,38,58),(172,84,44),(196,152,78),(60,66,62)),((196,152,78),(150,52,34),(222,206,178),(70,96,110)),((38,52,46),(196,152,78),(120,40,32),(24,28,34)))[k]
    for i in range(5):a,b=R_.uniform(-.1,.7)*W,R_.uniform(-.1,.7)*H;q.rectangle((a,b,a+R_.uniform(.25,.7)*W,b+R_.uniform(.2,.6)*H),fill=C[i%4])
    for i in range(3):r_=R_.uniform(.18,.42)*H;cx,cy=R_.uniform(.2,.8)*W,R_.uniform(.25,.8)*H;q.pieslice((cx-r_,cy-r_,cx+r_,cy+r_),R_.choice((0,90,180,270)),R_.choice((360,450,540)),fill=C[(i+1)%4])
    for i in range(7):r_=(.16+.045*i)*H;q.arc((W*.62-r_,H*.42-r_,W*.62+r_,H*.42+r_),20,250,fill=(206,164,92),width=3)
    a=np.asarray(im).astype(np.float32);g=np.random.default_rng(k);n1=g.normal(0,1,(H//6+1,W//6+1));n1=np.kron(n1,np.ones((6,6)))[:H,:W];a+=(n1*3.4+g.normal(0,4,(H,W))+4*np.sin(np.arange(W)*.9+n1))[...,None];im=PI.fromarray(np.clip(a,0,255).astype(np.uint8))
    m=imat(n,image(n,im),.75);X=x+s_*.035;P_=[(X,y+s_*w/2,z-h/2),(X,y-s_*w/2,z-h/2),(X,y-s_*w/2,z+h/2),(X,y+s_*w/2,z+h/2)];quad(n,P_,m)
    box(n+'-c',min(x,X-s_*.004),max(x,X-s_*.004),y-w/2-.02,y+w/2+.02,z-h/2-.02,z+h/2+.02,BRS)
def devanture(xx,i):
    # une vraie vitrine de rue : la salle, le comptoir, les lampes, dessinés puis éclairés
    W,H=1100,700;im=PI.new('RGB',(W,H),(60,34,18));q=PD.Draw(im);R_=random.Random(5+i)
    for y in range(H):k=1-abs(y-210)/560;q.line((0,y,W,y),fill=tuple(int(max(0,v*k)) for v in((150,84,36),(168,106,54),(140,112,78))[(0 if i==0 else 1 if i==1 else 2)]) if i else tuple(int(max(0,v*k)) for v in(120,30,34)))
    if i==1:
        for e in range(3):
            y=170+e*92;q.rectangle((90,y+62,1010,y+70),fill=(46,24,12))
            for k in range(26):
                if R_.random()<.8:h=R_.randint(26,56);x=104+k*35;c=R_.choice(((40,70,40),(140,60,24),(210,180,130),(90,30,24),(200,140,60)));q.rectangle((x,y+62-h,x+15,y+62),fill=c);q.rectangle((x+5,y+50-h,x+10,y+62-h),fill=c)
        q.rectangle((60,500,1040,H),fill=(52,26,13));q.rectangle((60,488,1040,502),fill=(196,150,86))
    elif i==0:
        q.polygon([(380,0),(720,0),(900,560),(200,560)],fill=(168,52,44));q.rectangle((0,560,W,H),fill=(36,12,14));q.rectangle((640,360,860,560),fill=(16,8,10));q.polygon([(640,360),(860,300),(880,330),(860,362)],fill=(16,8,10));q.ellipse((500,300,548,352),fill=(14,8,10));q.rounded_rectangle((484,350,566,520),18,fill=(14,8,10));q.line((548,400,640,470),fill=(14,8,10),width=16);q.line((430,250,430,560),fill=(20,12,12),width=6);q.ellipse((420,236,442,262),fill=(20,12,12))
    else:
        q.rectangle((0,520,W,H),fill=(60,40,30));q.rectangle((640,360,1010,540),fill=(52,30,18));q.rectangle((640,350,1010,364),fill=(200,160,100));q.rectangle((120,240,330,560),fill=(70,48,34));q.rectangle((136,256,314,560),fill=(210,170,110));q.rectangle((222,256,228,560),fill=(70,48,34));[q.rectangle((680+k*54,200,712+k*54,240),fill=(80,56,40)) for k in range(6)]
    for x in((220,440,660,880) if i==1 else (150,950) if i==0 else (480,820)):
        q.line((x,0,x,96),fill=(20,12,8),width=4)
        for r in range(70,0,-4):f=(1-r/70)**1.6;q.ellipse((x-r,120-r,x+r,120+r),fill=tuple(int(a*(1-f)+b*f) for a,b in zip(im.getpixel((min(W-1,x+72),120)),(255,232,180))))
    m=imat('devant%d'%i,image('devant%d'%i,im),.4);N=m.node_tree;P=N.nodes['Principled BSDF'];t=next(n for n in N.nodes if n.type=='TEX_IMAGE');N.links.new(t.outputs[0],P.inputs['Emission Color']);P.inputs['Emission Strength'].default_value=1.15;m['gardec']=1
    quad('s-vit',[(xx-1.8,23.96,.35),(xx+1.8,23.96,.35),(xx+1.8,23.96,2.6),(xx-1.8,23.96,2.6)],m)
    for a in(-1.86,-.62,.58,1.80):box('s-vitm',xx+a,xx+a+.06,23.88,23.97,.05,2.66,BLK)
    box('s-vitm',xx-1.86,xx+1.86,23.86,23.97,0,.35,BLK);box('s-vitm',xx-1.86,xx+1.86,23.88,23.97,2.60,2.70,BLK)
def hall():
    av=tout();x0,x1,y0,y1,H=-8.,8.,-7.,7.,5.0;globals()['ZC']=H;SM=cmarble('hall-clair',(.52,.47,.40),(.24,.18,.12),.8,4.2,.12);SN=cmarble('hall-noir',(.022,.018,.016),(.42,.30,.17),.75,3.1,.12);VR=fin('fabric.velvet',.6,tint=(.07,.14,.13),sat=.8);TAP=fin('floor.carpet-wool',.9,tint=(.40,.04,.04),sat=.95,nor=1.6);PL2=mat('hall-pl',(.30,.265,.22),.7)
    box('l-sol',x0,x1,y0,y1,-.1,0,SM);[box('l-bande',*q,0,.003,SN) for q in((x0+.6,x1-.6,y0+.6,y0+.9),(x0+.6,x1-.6,y1-.9,y1-.6),(x0+.6,x0+.9,y0+.9,y1-.9),(x1-.9,x1-.6,y0+.9,y1-.9))];lathe('r-cercle',[(2.05,.004),(2.25,.004)],SN,(0,0,0),96);etoile_sol(0,0,1.95,.004,(SN,mat('laiton-sol',(.45,.29,.12),.28,1)))
    box('l-pl',x0,x1,y0,y1,H,H+.1,PL2);lathe('l-coupole',[(2.5,0),(2.5,.02),(2.35,.03)],BRS,(0,0,H-.04),96);lathe('led-cp',[(2.56,-.02),(2.60,-.02)],LG3,(0,0,H-.01),96)
    for a,b in((x0,x0+.14),(x1-.14,x1)):box('led-ha',a,b,y0,y1,H-.16,H-.15,LG2);box('l-corn',a-.0,b+.0,y0,y1,H-.24,H-.17,PL2)
    # murs : noyer, pilastres de marbre, filets
    ev=((-3.9,-2.94),(-.48,.48),(2.94,3.9))
    X=[x0]+[q for a,b in ev for q in(a-.09,b+.09)]+[x1]
    for i in range(0,len(X),2):box('l-sud',X[i],X[i+1],y0-.1,y0,0,H,WN2)
    for a,b in ev:box('l-sud',a-.09,b+.09,y0-.1,y0,2.41,H,WN2);ascenseur((a,b),y0+.01,0,1)
    for s_ in(-1,1):
        x=x0 if s_<0 else x1;box('l-mur',*sorted((x,x+s_*.1)),y0,y1,0,H,WN2)
        for y in(-6.4,-3.2,0,3.2,6.4):box('l-pil',*sorted((x,x-s_*.14)),y-.24,y+.24,0,H-.2,SN,.006);box('l-cap',*sorted((x,x-s_*.18)),y-.28,y+.28,H-.42,H-.30,BRS,.005);box('l-soc',*sorted((x,x-s_*.18)),y-.28,y+.28,0,.16,BRS,.005)
    for x in(-5.6,-1.7,1.7,5.6):box('l-pil',x-.24,x+.24,y0,y0+.12,0,H-.2,SN,.006);box('l-cap',x-.28,x+.28,y0,y0+.16,H-.42,H-.30,BRS,.005)
    # façade de verre, porte à tambour, tapis rouge
    for x in(x0,-5.4,-2.9,-1.35,1.35,2.9,5.4,x1):box('l-mont',x-.05,x+.05,y1-.08,y1+.08,0,H,BRS if abs(x)<2 else BLK,.004)
    for a,b in((x0,-1.35),(1.35,x1)):box('l-rail',a,b,y1-.08,y1+.08,0,.14,BLK,.004);box('l-rail',a,b,y1-.08,y1+.08,2.75,2.85,BLK,.004)
    box('l-rail',x0,x1,y1-.08,y1+.08,H-.12,H,BLK,.004);box('l-imp',-1.35,1.35,y1-.35,y1+.35,2.45,2.85,BRS,.01)
    VITR.append(dict(o=(x0,y1,0),u=(-1.35-x0,0,0),v=(0,0,H),nz=1));VITR.append(dict(o=(1.35,y1,0),u=(x1-1.35,0,0),v=(0,0,H),nz=1))
    texte3d('l-51','LE 51',.30,(0,y1-.36,2.55),0,mat('lettre-n',(.05,.035,.02),.4),.01);texte3d('l-51b','LE 51',.30,(0,y1+.36,2.55),pi,mat('lettre-n2',(.05,.035,.02),.4),.01)
    lathe('l-tamb',[(1.18,2.40),(1.22,2.40),(1.22,2.45),(0,2.45)],BRS,(0,y1,0),64);lathe('l-tamb',[(1.18,0),(1.22,0),(1.22,.05),(1.18,.05)],BRS,(0,y1,0),64);tub((0,y1,0),(0,y1,2.42),.035,BRS,20)
    for k in range(4):
        a=k*pi/2+.5;c,s=math.cos(a),math.sin(a);tub((c*1.12,y1+s*1.12,.02),(c*1.12,y1+s*1.12,2.40),.016,BRS,12).name='l-aile';tub((c*.05,y1+s*.05,1.0),(c*1.12,y1+s*1.12,1.0),.014,BRS,12).name='l-aile';tub((c*.05,y1+s*.05,.10),(c*1.12,y1+s*1.12,.10),.02,BRS,12).name='l-aile'
    box('l-tapis',-1.0,1.0,2.6,14.6,.003,.016,TAP,.004)
    # réception
    E=grp('recep',4.9,-.6,0,-pi/2);par(E,box('re-c',-1.9,1.9,-.40,.30,.06,1.06,WN2,.01),box('re-p',-1.98,1.98,-.50,.42,1.06,1.12,SN,.008),box('re-s',-1.86,1.86,-.36,.26,0,.06,BRS,.004),box('led-re',-1.88,1.88,-.42,-.41,1.035,1.045,LG3))
    for i in range(38):par(E,lathe('re-l',[(.022,.10),(.022,1.02)],WO,(-1.85+i*.1,-.40,0),10))
    par(E,texte3d('re-n','RÉCEPTION',.10,(0,-.43,.50),0,BRS,.006));hav('CashRegister_01',4.95,-1.95,1.12,-pi/2,.8);lathe('sonnette',[(.045,0),(.048,.008),(.042,.022),(.022,.040),(.006,.046),(.006,.056),(0,.058)],BRS,(4.60,-.35,1.12),36);hav('vintage_telephone_wall_clock',0,0,-90) if 0 else None;hav('desk_lamp_arm_01',4.95,.85,1.12,-2.2,.7);hav('stationery_supplies',4.85,-.95,1.12,-pi/2,.8);None
    im=PI.new('RGB',(900,640),(232,224,204));q=PD.Draw(im);q.line((450,20,450,620),fill=(170,150,120),width=3);[q.text((225,y_),t,(40,34,28),fnt2(s_,g),anchor='mm') for y_,t,s_,g in((70,'Livre d’or',38,1),(150,'« Vue imprenable. »',22,0),(190,'« Le chat m’ignore. »',22,0),(230,'« Qui a gagné au billard ? »',20,0),(270,'« Pas moi. »',22,0))];[q.text((675,y_),t,(40,34,28),fnt2(s_,g),anchor='mm') for y_,t,s_,g in((150,'Bienvenue chez',24,0),(210,'M. Leplingard',34,1))];m=imat('livre-or',image('livre-or',im),.8);o=quad('l-livre',[(-.21,-.15,0),(.21,-.15,0),(.21,.15,0),(-.21,.15,0)],m);o.location=(4.62,.25,1.126);o.rotation_euler=(0,0,-pi/2);box('l-livre-c',4.46,4.78,.02,.48,1.12,1.125,CUI)
    # casiers à clés derrière la réception
    gx=x1-.02;box('l-cas',gx-.26,gx,-2.6,1.4,1.0,3.2,WN2,.006);KE=mat('cle',(.75,.52,.22),.25,1);R_=random.Random(5);EN=mat('enveloppe',(.70,.64,.52),.8)
    for i in range(14):
        for j in range(7):
            y=-2.52+i*.28;z=1.08+j*.295;box('l-casn',gx-.262,gx-.20,y,y+.245,z,z+.255,NOI);tub((gx-.268,y+.12,z+.20),(gx-.268,y+.12,z+.13),.004,KE,8) if R_.random()<.7 else None;lathe('l-cle',[(.0,0),(.018,.0),(.018,.006),(0,.006)],KE,(gx-.270,y+.12,z+.115),14).__setattr__('rotation_euler',(0,pi/2,0)) if R_.random()<.7 else None
            if R_.random()<.35:box('l-env',gx-.30,gx-.21,y+.04,y+.05,z+.01,z+.15,EN)
    plaque('cas',laiton_grave(900,170,[(60,'M. GABRIEL LEPLINGARD',46,1),(122,'51e et 52e étages',30,0)]),gx-.268,-.6,3.33,.95,.18,-pi/2,.006);area('l-casl',(gx-.7,-.6,3.6),(0,.7,0),.1,3.6,40)
    # tableau des étages, entre les ascenseurs
    plaque('dir',laiton_grave(620,900,[(80,'LE 51',62,1),(190,'52   Chambre et terrasse',28,0),(240,'51   M. Gabriel Leplingard',28,1),(290,'50   Club privé',28,0),(365,'13 à 40   Hôtel',28,0),(440,'G   Garage',28,0),(490,'RDC   Hall',28,0),(610,'Le toit est réservé',24,0),(645,'aux hélicoptères',24,0),(740,'Merci de ne pas',22,0),(772,'nourrir le chat.',22,0),(815,'Il ment.',22,1)]),1.7+.0-.0,y0+.123,1.65,.40,.58,pi,.006) if 0 else plaque('dir',laiton_grave(620,900,[(80,'LE 51',62,1),(190,'52   Chambre et terrasse',28,0),(240,'51   M. Gabriel Leplingard',26,1),(290,'50   Club privé',28,0),(365,'10 à 40   Hôtel',28,0),(440,'G   Garage',28,0),(490,'RDC   Hall',28,0),(610,'Le toit est réservé',24,0),(645,'aux hélicoptères',24,0),(740,'Merci de ne pas',22,0),(772,'nourrir le chat.',22,0),(815,'Il ment.',22,1)]),1.7,y0+.123,1.60,.40,.58,pi,.006)
    # salon : canapés, table, lampes, statue, plantes
    box('l-tap2',-7.0,-3.2,-.9,3.7,.003,.014,fin('floor.carpet-wool',.9,tint=(.12,.20,.19),sat=.8,nor=2.2),.004)
    sf=lambda x,y,r,s=1.:kh('GlamVelvetSofa',x,y,.014,r,s);sf(-6.35,1.4,pi/2,1.);put('chair.lounge-midcentury',-3.80,2.45,.014,pi/2-.5,1.) ;put('chair.lounge-midcentury',-3.80,.35,.014,pi/2+.4,1.);hav('coffee_table_round_01',-5.05,1.4,.014,0,1.15);journal('l',-5.15,1.25,.46+.02,.6,'IL EST|RENTRÉ','L’ascenseur du 51e aperçu en marche.',D+'une.png',.28,.38) if 0 else None;hav('decorative_book_set_01',-4.9,1.6,.5,0,1.) if os.path.exists(H_+'decorative_book_set_01/ok') else None
    hav('horse_head',-6.9,-2.6,1.0,1.9,1.5);lathe('piedestal',[(0,0),(.26,0),(.26,.06),(.20,.10),(.20,.92),(.26,.95),(.26,1.0),(0,1.0)],SN,(-6.9,-2.6,0),40);hav('marble_bust_01',-6.9,5.1,1.0,1.9,1.35);lathe('piedestal',[(0,0),(.26,0),(.26,.06),(.20,.10),(.20,.92),(.26,.95),(.26,1.0),(0,1.0)],SN,(-6.9,5.1,0),40)
    for x,y,n in((-7.2,3.85,'pachira_aquatica_01'),(7.1,3.9,'pachira_aquatica_01'),(-7.1,-6.2,'anthurium_botany_01'),(7.1,-6.2,'anthurium_botany_01')):pot(x,y,.6,.32,NOI);hav('pachira_aquatica_01',x,y,.52,x,1.25,keep=[0])
    hav('vintage_grandfather_clock_01',7.62,2.0-.0,0,-pi/2,1.15);kh('SheenWoodLeatherSofa',6.6,5.2,0,pi+.35,1.) if 0 else None
    # chariot à bagages
    E=grp('bagages',2.7,-4.4,0,.35);par(E,box('ba-p',-.62,.62,-.34,.34,.14,.18,fin('floor.carpet-wool',.5,tint=(.40,.04,.04),sat=.95),.01),tubep('ba-a',[(-.60,-.30,.16),(-.60,-.30,1.2),(-.58,-.28,1.75),(-.2,-.1,1.92),(.2,.1,1.92),(.58,.28,1.75),(.60,.30,1.2),(.60,.30,.16)],.018,BRS,14),tubep('ba-a',[(.60,-.30,.16),(.60,-.30,1.2),(.58,-.28,1.75),(.2,-.1,1.93),(-.2,.1,1.93),(-.58,.28,1.75),(-.60,.30,1.2),(-.60,.30,.16)],.018,BRS,14))
    for a in(-.5,.5):
        for b in(-.26,.26):o=par(E,lathe('ba-r',[(0,-.02),(.07,-.02),(.07,.02),(0,.02)],NOI,(a,b,.07),24));o.rotation_euler=(pi/2,0,0)
    for i,(a,b,z,w_,h_,p_,c) in enumerate(((-.16,.02,.18,.74,.50,.26,(.10,.045,.022)),(.30,-.02,.18,.24,.62,.44,(.030,.045,.040)),(-.18,.02,.69,.56,.36,.22,(.20,.10,.045)),(-.05,.20,.18,.60,.20,.18,(.045,.045,.05)))):v=valise(w_,h_,p_,c);v.parent=E;v.location=(a,b,z)
    # lustre monumental : pluie de tiges de verre
    TV=mat('tige',(.95,.92,.85),.12,trans=.6,emit=(1,.90,.72),es=.9);R_=random.Random(7);bas=lathe('lu-t',[(0,0),(.011,.004),(.011,.34),(0,.35)],TV,(0,0,-99),8)
    for i in range(300):
        r=1.45*math.sqrt(R_.random());a=R_.uniform(0,2*pi);z=H-.35-1.25*(1-(r/1.5)**1.5)-R_.uniform(0,.35);o=obj('lu-t',bas.data);o.location=(r*math.cos(a),r*math.sin(a),z);i%4==0 and tub((r*math.cos(a),r*math.sin(a),z+.35),(r*math.cos(a),r*math.sin(a),H),.0015,BRS,5)
    bpy.data.objects.remove(bas);lathe('lu-p',[(0,-.05),(1.5,-.05),(1.52,-.02),(1.5,0),(0,0)],BRS,(0,0,H),96)
    for k in range(6):a=k*pi/3;pt('l-lu',(.8*math.cos(a),.8*math.sin(a),H-1.0),95,.15)
    for x,y in((-6.2,-4.5),(-3.4,-4.8),(3.4,-4.8),(6.4,-4.2),(-5.1,1.4),(-6.2,5.2),(5.0,-1.6),(5.0,.4),(6.2,4.6),(0,4.6)):lathe('spot-b',[(.05,-.01),(.065,-.01),(.065,0),(0,0)],BRS,(x,y,H),20);spot('l-sp',(x,y,H-.02),(x*1.02,y,0),110,52)
    for s_ in(-1,1):
        for y in(-4.8,-1.6,1.6,4.8):spot('l-mur',(s_*6.6,y,H-.1),(s_*8.0,y,1.6),150,70);lathe('spot-b',[(.05,-.01),(.065,-.01),(.065,0),(0,0)],BRS,(s_*6.6,y,H),18)
    for x in(-4.6,-2.3,2.3,4.6):spot('l-mur',(x,-5.6,H-.1),(x,-7,1.7),130,70)
    for x in(-5,0,5):[area('l-amb',(x,y,H-.06),(0,0,0),3,3,70).__setattr__('visible_glossy',False) for y in(-4,4)]
    tableau_('l-toile',-7.95,-4.8,2.3,1.5,2.0,1,0);tableau_('l-toile2',-7.95,1.6,2.4,2.2,1.5,1,1);tableau_('l-toile3',7.95,4.8,2.3,1.5,2.0,-1,2)
    # ---- la rue : marquise, cordons, trottoir, voiture, réverbères, façades d'en face
    TR=fin('floor.concrete',2.2,tint=(.17,.17,.175),rmul=.55,nor=.8);AS=fin('floor.concrete',3.,tint=(.045,.045,.050),rmul=.32,nor=1.);PB_=mat('s-blanc',(.5,.49,.46),.6)
    box('s-trot',-22,22,y1,12.2,-.12,0,TR);box('s-bord',-22,22,12.2,12.4,-.14,-.005,fin('wall.stone',1.4,tint=(.30,.29,.28)),.01);box('s-route',-22,22,12.4,21.5,-.22,-.16,AS);box('s-trot',-22,22,21.5,24,-.16,-.02,TR);[box('r-h-ligne',a,a+1.6,16.85,17.0,-.16,-.155,PB_) for a in range(-20,20,3)]
    box('s-marq',-1.9,1.9,y1+.1,12.0,3.05,3.25,LQ,.01);box('led-ma',-1.88,1.88,11.99,12.0,3.06,3.08,LG3);[box('led-ma',s_*1.89-.01,s_*1.89+.01,y1+.2,12.0,3.055,3.075,LG3) for s_ in(-1,1)];[tub((s_*1.7,11.7,0),(s_*1.7,11.7,3.05),.045,BRS,20) for s_ in(-1,1)];texte3d('s-51','LE 51',.42,(0,12.01,3.32),pi,mat('lettre-l',(0,0,0),1,emit=(1,.75,.42),es=7),.02)
    for x in(-1.1,0,1.1):
        for y in(8.4,10.6):lathe('spot-b',[(.05,-.01),(.065,-.01),(.065,0),(0,0)],BRS,(x,y,3.05),18);spot('s-sp',(x,y,3.03),(x,y,0),45,70)
    CO=mat('cordon',(.42,.02,.03),.8,sheen=.6)
    for s_ in(-1,1):
        Y=(8.2,9.6,11.0)
        for y in Y:lathe('s-pot',[(0,0),(.15,0),(.15,.02),(.03,.05),(.022,.10),(.022,.90),(.035,.92),(.045,.97),(.03,1.01),(0,1.03)],BRS,(s_*1.35,y,0),32)
        for a,b in zip(Y,Y[1:]):tubep('s-cord',[(s_*1.35,a+(b-a)*t/8,.90-.26*math.sin(pi*t/8)) for t in range(9)],.020,CO,12)
    for x in(-2.9,2.9):lathe('s-bac',[(0,0),(.36,0),(.42,.7),(.38,.7),(.34,.62),(0,.62)],NOI,(x,8.0,0),40);hav('fir_sapling',x,8.0,.55,x,1.0) if 0 else hav('pachira_aquatica_01',x,8.0,.58,x,1.15,keep=[0])
    c=kh('CarConcept',3.9,14.0,-.16,-pi/2 if 0 else pi/2,1.06,name='voiture');hav('fire_hydrant',-6.2,11.6,0,0,1.);hav('metal_trash_can',-7.4,11.7,0,0,1.) if 0 else None;hav('street_rat',-5.7,11.5,0,2.2,1.)
    for x in(-12,-4.2+.0,8.6,16):hav('street_lamp_01',x,11.75,0,pi if 0 else 0,1.);pt('s-rev',(x,11.9,4.2),160,.15);spot('s-revs',(x,12.6,5.6),(x,14.5,0),420,110,.15)
    for x in(-14,-5,5,14):area('s-amb',(x,15.5,9),(.35,0,0),7,5,420).visible_glossy=False
    # façades : fenêtres allumées au hasard
    R_=random.Random(12);W,H_i=1024,1024
    def fac(k,c):
        a=PI.new('RGB',(W,H_i),c);e=PI.new('RGB',(W,H_i),(0,0,0));q,qe=PD.Draw(a),PD.Draw(e)
        for i in range(8):
            for j in range(8):
                x,y=i*128+30,j*128+22;q.rectangle((x-6,y-6,x+74,y+96),fill=tuple(int(v*1.5) for v in c));q.rectangle((x,y,x+68,y+90),fill=(12,14,18))
                if R_.random()<.42:t=R_.choice(((255,196,120),(255,214,150),(255,176,96),(190,210,255)));f_=R_.uniform(.25,1);qe.rectangle((x,y,x+68,y+90),fill=tuple(int(v*f_) for v in t));qe.rectangle((x+32,y,x+36,y+90),fill=(0,0,0));R_.random()<.5 and qe.rectangle((x,y,x+68,y+R_.randint(14,50)),fill=tuple(int(v*f_*.35) for v in t))
        m=imat('fac%d'%k,image('fac%d'%k,a),.85,ext='REPEAT');N=m.node_tree;P=N.nodes['Principled BSDF'];t=N.nodes.new('ShaderNodeTexImage');t.image=image('face%d'%k,e);N.links.new(t.outputs[0],P.inputs['Emission Color']);P.inputs['Emission Strength'].default_value=1.5;m['gardec']=1
        for n in N.nodes:
            if n.type=='TEX_IMAGE':u=N.nodes.new('ShaderNodeUVMap');mp=N.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1/9.6,1/9.6,1);N.links.new(u.outputs[0],mp.inputs[0]);N.links.new(mp.outputs[0],n.inputs[0])
        return m
    FA=[fac(i,c) for i,c in enumerate(((58,38,30),(44,42,42),(66,54,42),(34,36,42)))];x=-22.
    for i,(w_,h_) in enumerate(((7.2,13),(6.0,9.5),(8.4,15.5),(6.6,11),(9.6,14),(6.6,10))):box('s-fac',x,x+w_-.05,24,27,-.02,h_,FA[i%4]);box('s-corn',x-.05,x+w_,23.8,24,h_-.35,h_,FA[(i+1)%4]);x+=w_
    for i,(xx,t,c) in enumerate(((-9.5,'JAZZ',(1,.22,.30)),(1.2,'CAFÉ DE NUIT',(1,.62,.20)),(11.5,'HÔTEL',(.25,.65,1)))):neon('s%d'%i,t,.75 if i!=1 else .60,(xx,23.95,3.1),0,c,18,.022);devanture(xx,i);area('neon-sl',(xx,23.2,2.6),(-pi/2,0,0),4,1.2,90).data.color=c
    concierge(5.75,-.55,0,-pi/2);concierge(-2.3,8.0,0,pi/2+.25,'ch2')
def cabine():
    av=tout();w,d,H=.86,.80,2.40;SN=cmarble('cab-sol',(.022,.018,.016),(.42,.30,.17),.75,3.1,.14);MI=mat('cab-mir',(.86,.87,.88),.02,1)
    box('cb-sol',-w,w,-d,d,-.05,0,SN);box('cb-pl',-w,w,-d,d,H,H+.05,LQ);[box('cb-c',*sorted((s_*w,s_*(w+.05))),-d,d,0,H,WN2) for s_ in(-1,1)];box('cb-f',-w,w,-d-.05,-d,0,H,WN2);box('cb-mir',-w+.10,w-.10,-d,-d+.006,.98,2.22,MI,.002)
    for s_ in(-1,1):[box('cb-j',*sorted((s_*w,s_*(w-.006))),y-.003,y+.003,0,H,BRS) for y in(-.27,.27)];box('cb-pt',*sorted((s_*w,s_*(w-.012))),-d,d,0,.14,BRS);tubep('cb-m',[(s_*(w-.06),-d+.06,.92),(s_*(w-.06),0,.92),(s_*(w-.06),d-.16,.92)],.017,BRS,14);[tub((s_*w,y,.92),(s_*(w-.06),y,.92),.010,BRS,10) for y in(-d+.2,d-.3)]
    tubep('cb-m',[(-w+.06,-d+.06,.92),(0,-d+.06,.92),(w-.06,-d+.06,.92)],.017,BRS,14)
    for q in((-w+.05,w-.05,-d+.05,-d+.07),(-w+.05,w-.05,d-.07,d-.05),(-w+.05,-w+.07,-d+.05,d-.05),(w-.07,w-.05,-d+.05,d-.05)):box('led-cb',*q,H-.03,H-.02,LG3)
    area('cb-l',(0,0,H-.04),(0,0,0),1.2,1.1,46);[lathe('spot-b',[(.03,-.006),(.04,-.006),(.04,0),(0,0)],BRS,(a,b,H),20) for a in(-.4,.4) for b in(-.35,.35)]
    # face avant : portes, bandeau, boutons
    o0,o1=-.46,.46;[box('cb-av',a,b,d,d+.05,0,H,LQ) for a,b in((-w,o0),(o1,w))];box('cb-av',o0,o1,d,d+.05,2.12,H,LQ);LAB=mat('laiton-b2',(.52,.36,.17),.30,1)
    for n,a,b in(('cab-portg',o0-.03,-.0015),('cab-portd',.0015,o1+.03)):box(n,a,b,d+.052,d+.075,0,2.14,LAB,.001);[box(n,a+(b-a)*k-.002,a+(b-a)*k+.002,d+.050,d+.053,.10,2.04,NOI) for k in(.25,.75)]
    box('cb-noir',-w,w,d+.30,d+.32,-.05,H,NOI);box('cb-bout',.53,.80,d-.012,d,.78,1.90,BRS,.004);NB=[(('PH',''),1.755)]+[(tuple(str(r_*5+c_+1) if r_*5+c_<58 else '' for c_ in range(5)),1.055+r_*.052) for r_ in range(12)]
    for nb_,z in NB:
        ph_=nb_[0]=='PH';e_=1.55 if ph_ else .56;x0_=.665 if ph_ else .571+(.047 if nb_[0]=='56' else 0)
        for t,x in zip(nb_,[x0_+.047*c_ for c_ in range(5)]):
            if not t:continue
            im=PI.new('RGB',(160,160),(246,236,214));PD.Draw(im).text((80,78),t,(40,26,12),fnt2(92 if len(t)<2 else 84),anchor='mm');m=imat('bt'+t,image('bt'+t,im),.4,es=.32);q_=lathe('cb-btn',[(.031*e_,.004),(.033*e_,.010),(.028*e_,.012)],CHR,(x,d-.012,z),28);q_.rotation_euler=(pi/2,0,0);quad('cb-bti',[(x-.0265,d-.0225,z-.0265),(x+.0265,d-.0225,z-.0265),(x+.0265,d-.0225,z+.0265),(x-.0265,d-.0225,z+.0265)],m) if 0 else quad('cb-bti',[(x-.0215*e_*1.25,d-.0165,z-.0215*e_*1.25),(x+.0215*e_*1.25,d-.0165,z-.0215*e_*1.25),(x+.0215*e_*1.25,d-.0165,z+.0215*e_*1.25),(x-.0215*e_*1.25,d-.0165,z+.0215*e_*1.25)],m)
    lathe('cb-al',[(0,.012),(.018,.012),(.022,0)],mat('alarme',(.45,.03,.02),.3),(.665,d-.012,.92),24).rotation_euler=(pi/2,0,0);P=[(-.16,d-.004,2.19),(.16,d-.004,2.19),(.16,d-.004,2.31),(-.16,d-.004,2.31)];box('cb-ec',-.18,.18,d-.003,d,2.175,2.325,NOI,.002);ECR.append(dict(n='etage',P=P,nz=1))
    plaque('cab',laiton_grave(620,300,[(70,'CHARGE MAXIMALE',34,1),(135,'8 personnes',30,0),(180,'ou 1 chat vexé',30,0),(245,'Penthouse Leplingard : PH',26,1)]),-.665,d-.0,1.52,.24,.116,0,.004)
if 'gens' not in globals():exec(open(D+'gens.py').read())
for n_,f_,z_ in(('club',club,ZCL),('hotel',hotel,ZHO),('hall',hall,ZHA),('cabine',cabine,ZCA)):
    if n_ in BLOCS:a_=tout();f_();monte(z_,a_)
