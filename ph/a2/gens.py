# gens.py : le personnel de la maison (corps et vêtements MakeHuman, CC0), debout
import gzip as _gz
FV='/root/ph/femme/vet/'
def _lit():
    V=[];F=[];G={};g=None;UV=[];FU=[]
    for l in open('/root/ph/femme/base.obj'):
        a=l.split()
        if not a:continue
        if a[0]=='v':V.append([float(q) for q in a[1:4]])
        elif a[0]=='vt':UV.append([float(q) for q in a[1:3]])
        elif a[0]=='g':g=a[1];G.setdefault(g,[])
        elif a[0]=='f':G[g].append(len(F));F.append([int(q.split('/')[0])-1 for q in a[1:]]);FU.append([int(q.split('/')[1])-1 for q in a[1:]])
    return np.array(V),F,G,np.array(UV),FU
def _cib(V,n,w):
    p=next(q for q in(FV+n+'.target.gz','/root/ph/femme/'+n+'.target.gz') if os.path.exists(q))
    for l in _gz.open(p,'rt'):
        a=l.split()
        if len(a)==4 and a[0][0]!='#':V[int(a[0])]+=w*np.array([float(q) for q in a[1:]])
def _mtx(n,p,alpha=False,r=.6,hsv=None,tint=None,bump=0,sheen=0,sss=False,zcol=None,uni=False,bas=None):
    m=bpy.data.materials.new(n);m.use_nodes=True;N=m.node_tree;P=N.nodes['Principled BSDF'];t=N.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(p,check_existing=True);o=t.outputs[0]
    if hsv:h=N.nodes.new('ShaderNodeHueSaturation');h.inputs['Hue'].default_value,h.inputs['Saturation'].default_value,h.inputs['Value'].default_value=hsv;N.links.new(o,h.inputs['Color']);o=h.outputs[0]
    if tint:x=N.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;N.links.new(o,x.inputs[6]);x.inputs[7].default_value=(*tint,1);o=x.outputs[2]
    if zcol:# deux couleurs : sous / au-dessus d'une hauteur du corps au repos
        z0,lo,hi=zcol;a=N.nodes.new('ShaderNodeAttribute');a.attribute_name='rep';s=N.nodes.new('ShaderNodeSeparateXYZ');N.links.new(a.outputs['Vector'],s.inputs[0]);k=N.nodes.new('ShaderNodeMath');k.operation='GREATER_THAN';k.inputs[1].default_value=z0;N.links.new(s.outputs[2],k.inputs[0]);x=N.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=(*lo,1);x.inputs[7].default_value=(*hi,1);N.links.new(k.outputs[0],x.inputs[0]);y=N.nodes.new('ShaderNodeMix');y.data_type='RGBA';y.blend_type='MULTIPLY';y.inputs[0].default_value=1;h=N.nodes.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=0;h.inputs['Value'].default_value=1.5;N.links.new(o,h.inputs['Color']);N.links.new(h.outputs[0],y.inputs[6]);N.links.new(x.outputs[2],y.inputs[7]);o=y.outputs[2]
    if uni:# le haut en couleur unie (pas de logo)
        u=N.nodes.new('ShaderNodeMix');u.data_type='RGBA';u.inputs[7].default_value=(.80,.78,.74,1);N.links.new(k.outputs[0],u.inputs[0]);N.links.new(o,u.inputs[6]);o=u.outputs[2]
    if bas:# collants : tout ce qui est sous une hauteur
        a=N.nodes.new('ShaderNodeAttribute');a.attribute_name='rep';s=N.nodes.new('ShaderNodeSeparateXYZ');N.links.new(a.outputs['Vector'],s.inputs[0]);k=N.nodes.new('ShaderNodeMath');k.operation='LESS_THAN';k.inputs[1].default_value=bas;N.links.new(s.outputs[2],k.inputs[0]);u=N.nodes.new('ShaderNodeMix');u.data_type='RGBA';u.inputs[7].default_value=(.030,.022,.020,1);N.links.new(k.outputs[0],u.inputs[0]);N.links.new(o,u.inputs[6]);o=u.outputs[2]
    N.links.new(o,P.inputs['Base Color']);P.inputs['Roughness'].default_value=r;P.inputs['Sheen Weight'].default_value=sheen;P.inputs['Specular IOR Level'].default_value=.35
    if alpha:N.links.new(t.outputs[1],P.inputs['Alpha'])
    if sss:P.inputs['Subsurface Weight'].default_value=.3;P.inputs['Subsurface Radius'].default_value=(.012,.005,.003);P.inputs['Subsurface Scale'].default_value=1.;P.inputs['Coat Weight'].default_value=.08
    if bump:
        z=N.nodes.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=bump;z.inputs['Detail'].default_value=3;c=N.nodes.new('ShaderNodeTexCoord');b=N.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=.18;b.inputs['Distance'].default_value=.0012;N.links.new(c.outputs['Object'],z.inputs['Vector']);N.links.new(z.outputs[0],b.inputs['Height']);N.links.new(b.outputs[0],P.inputs['Normal'])
    return m
def personne(nom,x,y,z,rot,cibles,peau,habits,AIM,ROT,extra=None):
    """habits : liste (fichier, matière, options) ; renvoie le parent et les fonctions de placement"""
    from mathutils.bvhtree import BVHTree
    V0,F,G,UV,FU=_lit()
    for n,w in cibles:_cib(V0,n,w)
    C=lambda P:np.stack([P[:,0],-P[:,2],P[:,1]],1)*.1
    V=C(V0);nV=len(V);rig=json.load(open('/root/ph/femme/rig.default.json'));rig=rig.get('bones',rig);wt=json.load(open('/root/ph/femme/weights.default.json'))['weights'];jc={g:V[sorted({i for f in fs for i in F[f]})].mean(0) for g,fs in G.items() if g.startswith('joint')}
    def pos(q):
        s=q.get('strategy')
        if s=='CUBE' and q['cube_name'] in jc:return jc[q['cube_name']]
        if s=='MEAN':return V[q['vertex_indices']].mean(0)
        if s=='VERTEX':return V[q['vertex_index']]
        return np.array(q['default_position'])
    HD={b:pos(r['head']) for b,r in rig.items()};TL={b:pos(r['tail']) for b,r in rig.items()};M={}
    def mb(b):
        if b in M:return M[b]
        p=rig[b].get('parent');A=mb(p).copy() if p else Matrix.Identity(4);h=Vector(HD[b])
        if b in ROT:r=Euler([math.radians(q) for q in ROT[b]]).to_matrix().to_4x4();A=A@Matrix.Translation(h)@r@Matrix.Translation(-h)
        if b in AIM:c=(A.to_3x3()@Vector(TL[b]-HD[b])).normalized();q=c.rotation_difference(Vector(AIM[b]).normalized()).to_matrix().to_4x4();w=A@h;A=Matrix.Translation(w)@q@Matrix.Translation(-w)@A
        M[b]=A;return A
    for b in rig:mb(b)
    BN=list(M);A_=np.stack([np.array(M[b]) for b in BN]);W=np.zeros((nV,len(BN)),np.float32)
    for k,b in enumerate(BN):
        L=wt.get(b)
        if L:i=np.array([q[0] for q in L]);w=np.array([q[1] for q in L]);j=i<nV;W[i[j],k]+=w[j]
    # les volumes d'aide (yeux, vêtements) reprennent le poids du corps le plus proche
    from scipy.spatial import cKDTree as KD
    ub=np.array(sorted({i for f in G['body'] for i in F[f]}));s=W.sum(1);nu=np.where(s<.01)[0];_,j=KD(V[ub]).query(V[nu]);W[nu]=W[ub[j]];W/=W.sum(1,keepdims=True)
    def skin(P,Wq):T=np.einsum('nk,kij->nij',Wq,A_);return np.einsum('nij,nj->ni',T[:,:3,:3],P)+T[:,:3,3]
    P=skin(V,W);sol=min(P[ub][:,2].min(),1e9);E=grp(nom,x,y,z,rot)
    def maille(n,P_,Q,U,uq,m,rep,sub=0):
        d=bpy.data.meshes.new(n);d.from_pydata(P_.tolist(),[],[tuple(int(i) for i in f if i>=0) for f in Q]);u=d.uv_layers.new();k=0;fl=[]
        for f in uq:fl+=[U[i] for i in f if i>=0]
        u.data.foreach_set('uv',np.array(fl,np.float32).ravel());a=d.attributes.new('rep','FLOAT_VECTOR','POINT');a.data.foreach_set('vector',rep.astype(np.float32).ravel())
        for p in d.polygons:p.use_smooth=True
        d.materials.append(m);o=obj(n,d);o.parent=E
        if sub:s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=sub
        return o
    HB=[];O={}
    for k,m,op in habits:
        z_=np.load(FV+k+'.npz');ref,w=z_['ref'],z_['w'];r0=(V[ref]*w[...,None]).sum(1)+C(z_['off'])*op.get('e',1.);wq=np.einsum('nk,nkb->nb',w,W[ref]);wq/=wq.sum(1,keepdims=True)
        p=skin(r0,wq);Q,uq=z_['q'],z_['uq']
        if 'garde' in op:g=op['garde'](r0);ok=[i for i,f in enumerate(Q) if all(g[j] for j in f if j>=0)];Q,uq=Q[ok],uq[ok]
        if op.get('bas'):sol=min(sol,p[:,2].min())
        O[k]=(p,Q,r0,uq,z_['uv'],wq);HB.append((k,p,Q,r0,uq,z_['uv'],m,op))
    dz=np.array([0,0,sol])
    bvs=[BVHTree.FromPolygons([tuple(v) for v in p],[tuple(int(i) for i in f if i>=0) for f in Q]) for k,p,Q,_,_,_,_,op in HB if op.get('cache')]
    # normales du corps, pour enlever la peau sous les vêtements
    FB=[F[f] for f in G['body']];FA=np.array([f if len(f)==4 else f+[f[-1]] for f in FB]);nn=np.cross(P[FA[:,2]]-P[FA[:,0]],P[FA[:,3]]-P[FA[:,1]]);Nv=np.zeros_like(P);[np.add.at(Nv,FA[:,c],nn) for c in range(4)];Nv/=np.linalg.norm(Nv,axis=1)[:,None]+1e-9;cac=np.zeros(nV,bool)
    for i in ub:
        for b in bvs:
            r=b.ray_cast(Vector(P[i]-Nv[i]*.012),Vector(Nv[i]),.075)
            if r[0] is not None:cac[i]=True;break
    if globals().get('FIGE') is not None:cac=FIGE.setdefault(nom,cac)
    gd=[k for k,f in enumerate(FB) if not all(cac[i] for i in f)];FB2=[FB[k] for k in gd];FU2=[FU[G['body'][k]] for k in gd];us=sorted({i for f in FB2 for i in f});ix={i:k for k,i in enumerate(us)}
    maille('gens-peau',P[us]-dz,[[ix[i] for i in f] for f in FB2],UV,FU2,peau,V[us],1)
    for k,p,Q,r0,uq,U,m,op in HB:
        o=maille('gens-'+k,p-dz,Q,U,uq,m,r0,op.get('sub',1))
        if op.get('ep'):s=o.modifiers.new('e','SOLIDIFY');s.thickness=op['ep'];s.offset=1
    hd=lambda q:np.array(M['head']@Vector(q))-dz
    pt=lambda b,t=1.:np.array(M[b]@Vector(HD[b]+(TL[b]-HD[b])*t))-dz
    E['O']=0;return E,O,dict(hd=hd,pt=pt,V=V,dz=dz,maille=maille,skin=skin,HD=HD,haut=float((P[ub]-dz)[:,2].max()),M=M)
def tablier(E,O,I,k,cond,m,off=.007,nom='gens-tab',ep=.0025):
    p,Q,r0,uq,U,wq=O[k];c=cond(r0);ok=[i for i,f in enumerate(Q) if all(c[j] for j in f if j>=0)]
    Q2,u2=Q[ok],uq[ok];FA=np.where(Q2<0,Q2[:,2:3],Q2);n=np.cross(p[FA[:,2]]-p[FA[:,0]],p[FA[:,3]]-p[FA[:,1]]);N=np.zeros_like(p);[np.add.at(N,FA[:,c_],n) for c_ in range(4)];N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
    us=sorted({int(j) for f in Q2 for j in f if j>=0});ix={j:i for i,j in enumerate(us)};o=I['maille'](nom,(p+N*off)[us]-I['dz'],[[ix[int(j)] if j>=0 else -1 for j in f] for f in Q2],U,u2,m,r0[us],1);s=o.modifiers.new('e','SOLIDIFY');s.thickness=ep;s.offset=1;return o
def drape(E,O,I,m,z0,z1,larg,nom='gens-tab',pose=.010,ep=.0025,cles=None):
    # un tissu qui tombe devant : épouse les volumes, puis pend tout droit ; larg(z) = demi-largeur
    from scipy.ndimage import gaussian_filter as GF,maximum_filter as MX
    P=np.concatenate([O[k][0]-I['dz'] for k in(cles or O) if k in('tee','suit-f','suit-h')]);X=np.linspace(-.30,.30,61);Z=np.linspace(z1,z0,90);Y=np.full((90,61),9.);kx=np.round((P[:,0]+.30)/.01).astype(int);kz=np.round((z1-P[:,2])/(z1-z0)*89).astype(int);q=(kx>=0)&(kx<61)&(kz>=0)&(kz<90)&(P[:,1]<.06);np.minimum.at(Y,(kz[q],kx[q]),P[q,1]);Y[Y>8]=.05
    Y=-MX(-Y,(5,7));f=Y.min(1)
    for i in range(1,90):Y[i]=np.minimum(Y[i],Y[i-1]+.0009*(1 if Z[i]<1.06 else 9))
    Y=GF(Y,(2.2,2.6))-pose
    def F(i,j):
        z_=z1+(z0-z1)*j;w=larg(z_);x_=(2*i-1)*w;a=(x_+.30)/.01;b=j*89;i0,j0=int(min(59,a)),int(min(88,b));u,v=a-i0,b-j0;y=(Y[j0,i0]*(1-u)+Y[j0,i0+1]*u)*(1-v)+(Y[j0+1,i0]*(1-u)+Y[j0+1,i0+1]*u)*v
        return(x_,y+.006*math.sin(x_*70+1)*max(0,j-.45),z_)
    o=surf(nom,F,60,80,m);o.parent=E;s=o.modifiers.new('e','SOLIDIFY');s.thickness=ep;return o
HOM=[('caucasian-male-young',1.),('universal-male-young-averagemuscle-averageweight',1.),('male-young-averagemuscle-averageweight-idealproportions',.6),('male-young-averagemuscle-averageweight-maxheight',.25) if 0 else ('mouth-corner-puller',.35)]
FEM=[('caucasian-female-young',1.),('universal-female-young-averagemuscle-averageweight',.8),('female-young-averagemuscle-averageweight-idealproportions',.7),('mouth-corner-puller',.4)]
JAMB={'upperleg01.L':(.06,.0,-1),'upperleg01.R':(-.06,.0,-1),'lowerleg01.L':(.02,.03,-1),'lowerleg01.R':(-.02,.03,-1)}
def _yeux(op={}):return[('yeux',_mtx('yeux-g',FV+'yeux.png',True,.06),dict(sub=0)),('cils',_mtx('cils-g',FV+'cils.png',True,.6),dict(sub=0)),('sour',_mtx('sour-g',FV+'sour.png',True,.7,**op),dict(sub=0))]
def cuisinier(x,y,z,rot,A2=None,R2=None):
    A={**JAMB,'upperarm01.L':(.34,-.22,-.92),'lowerarm01.L':(-.30,-.92,-.10),'wrist.L':(-.30,-.95,.02),'upperarm01.R':(-.36,-.24,-.90),'lowerarm01.R':(.10,-.98,-.16),'wrist.R':(.05,-1,-.06)};R={'spine03':(4,0,0),'neck01':(8,0,0),'head':(10,0,-8)};A.update(A2 or {});R.update(R2 or {})
    bl=_mtx('tee-g',FV+'tee.png',False,.75,bump=900,sheen=.2,zcol=(-.02,(.030,.030,.034),(1.15,1.12,1.06)),uni=True);E,O,I=personne('cuisinier',x,y,z,rot,HOM+[('universal-male-young-averagemuscle-maxweight',.35)],_mtx('peau-c',FV+'peau-hm.png',False,.46,sss=True),[('tee',bl,dict(cache=1)),('shoes',_mtx('shoes-g',FV+'shoes.png',False,.35),dict(cache=1,bas=1)),('ch1',_mtx('ch-c',FV+'ch1.png',True,.5,tint=(.8,.6,.45)),{}),('mous',_mtx('mous-g',FV+'mous.png',True,.6),dict(sub=0))]+_yeux(),A,R)
    NT=mat('tab-noir',(.030,.032,.036),.8,sheen=.3);drape(E,O,I,NT,.56,1.38,lambda z:.215 if z<1.06 else .215-.095*min(1,(z-1.06)/.10)**.7);[setattr(tubep('gens-lien',[(s_*.10,-.13,1.375),(s_*.085,-.06,1.47),(s_*.06,.03,1.51)],.006,NT),'parent',E) for s_ in(-1,1)]
    # toque
    h=I['hd']((0,.012,.0));V=I['V'];top=V[:,2][:13000].max();q=I['hd']((0,-.018,top-.040));T=mat('toque',(.82,.80,.77),.85,sheen=.3)
    o=surf('gens-toque',lambda i,j:((lambda a,r,zz:(r*math.cos(a),r*1.12*math.sin(a),zz))(2*pi*i,(.088+.001*math.cos(40*pi*i)) if j<.32 else (.088+.030*math.sin((j-.32)/.68*pi*.80))*(1-(max(0,j-.86)/.14)**2*.98)*(1+.018*math.cos(28*pi*i)),(j/.32*.075) if j<.32 else .075+(j-.32)/.68*.115)),160,44,T,cu=True);o.parent=E;o.location=q;o.rotation_euler=(.16,0,-.06)
    n=I['pt']('neck01',.45);f=surf('gens-foul',lambda i,j:((.066+.016*math.cos(2*pi*j))*math.cos(2*pi*i)*(1+.02*math.sin(9*i*2*pi)),(.070+.016*math.cos(2*pi*j))*math.sin(2*pi*i),.014*math.sin(2*pi*j)-.02*math.cos(2*pi*(i+.25))),64,14,mat('foulard',(.42,.035,.03),.7,sheen=.4),cu=True,cv=True);f.parent=E;f.location=(n[0],n[1]-.004,n[2]-.012);f.rotation_euler=(.30,0,0)
    return E,I
def gouvernante(x,y,z,rot,A2=None,R2=None,plateau=True):
    A={**JAMB,'upperleg01.L':(-.035,-.01,-1),'upperleg01.R':(.035,.02,-1),'lowerleg01.L':(-.03,.03,-1),'lowerleg01.R':(.03,.05,-1),'upperarm01.L':(.20,-.02,-.98),'lowerarm01.L':(-.34,-.94,.02),'wrist.L':(-.30,-.95,.10),'upperarm01.R':(-.22,.06,-.97),'lowerarm01.R':(.06,-.20,-.98),'wrist.R':(.05,-.12,-.99)};R={'neck01':(2,0,0),'head':(3,0,6)};A.update(A2 or {});R.update(R2 or {})
    E,O,I=personne('gouvernante',x,y,z,rot,FEM,_mtx('peau-g',FV+'peau-f.png',False,.44,sss=True,bas=-.10),[('suit-f',_mtx('suitf-g',FV+'suit-f.png',False,.7,bump=900,sheen=.25,zcol=(-3,(1,1,1),(.055,.055,.065))),dict(cache=1)),('shoes',_mtx('shoes-f',FV+'shoes.png',False,.3),dict(cache=1,bas=1)),('chignon',_mtx('chi-g',FV+'chignon.png',True,.45,hsv=(.5,.7,.35),tint=(.55,.34,.22)),{})]+_yeux(),A,R)
    WT=mat('tab-blanc',(.80,.78,.74),.8,sheen=.4);drape(E,O,I,WT,.545,1.20,lambda z:.165+.02*math.sin(max(0,(.95-z)/.4)*3) if z<1.0 else .165-.072*min(1,(z-1.0)/.05));tablier(E,O,I,'suit-f',lambda r:(r[:,2]>.128)&(r[:,2]<.172),WT,.016,'gens-cein')
    if not plateau:return E,I
    p=I['pt']('wrist.L',1.);PL=mat('argent',(.80,.79,.76),.13,1);t=lathe('gens-plateau',[(0,.004),(.150,.004),(.158,.016),(.166,.016),(.156,0),(0,0)],PL,(0,0,0),72);t.parent=E;t.location=(p[0]-.03,p[1]-.10,p[2]+.030)
    for dx,dy in((-.05,-.03),(.05,.02)):
        c=lathe('gens-coupe',[(0,.001),(.030,0),(.004,.006),(.0035,.085),(.018,.115),(.026,.165),(.0225,.215),(.0217,.215),(.025,.165),(.0165,.118),(0,.104)],CRI,(0,0,0),28);c.parent=E;c.location=(p[0]-.03+dx,p[1]-.10+dy,p[2]+.036);v=lathe('gens-vin',[(0,.106),(.016,.1185),(.0243,.165),(0,.165)],mat('champ-g',(.60,.38,.10),.02,trans=.85),(0,0,0),24);v.parent=E;v.location=c.location
    return E,I
def concierge(x,y,z,rot,ch='ch4',A2=None,R2=None):
    A={**JAMB,'upperarm01.L':(.20,-.06,-.97),'lowerarm01.L':(-.48,-.68,-.55),'wrist.L':(-.75,-.55,-.35),'upperarm01.R':(-.20,-.06,-.97),'lowerarm01.R':(.48,-.68,-.55),'wrist.R':(.75,-.50,-.42)};R={'head':(2,0,0)};A.update(A2 or {});R.update(R2 or {})
    E,O,I=personne('concierge',x,y,z,rot,HOM+[('universal-male-young-maxmuscle-averageweight',.25)],_mtx('peau-v',FV+'peau-hj.png',False,.44,sss=True),[('suit-h',_mtx('suit-g',FV+'suit-h.png',False,.62,bump=1100,sheen=.25),dict(cache=1)),('shoes',_mtx('shoes-h',FV+'shoes.png',False,.25),dict(cache=1,bas=1)),(ch,_mtx('ch-v',FV+ch+'.png',True,.45),{})]+_yeux(),A,R);return E,I
