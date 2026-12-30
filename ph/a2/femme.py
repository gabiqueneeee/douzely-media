# femme.py : une femme élégante, assise au bord du bassin, face à la ville (adulte, maillot une pièce)
def femme(x,y,z,rot=0.):
    import json,importlib.util as iu;from mathutils.bvhtree import BVHTree
    sp=iu.spec_from_file_location('corps','/root/ph/femme/corps.py');co_=iu.module_from_spec(sp);sp.loader.exec_module(co_);V,F,G_=co_.charge();FD='/root/ph/femme/';nV=len(V)
    rig=json.load(open(FD+'rig.default.json'));rig=rig.get('bones',rig);wt=json.load(open(FD+'weights.default.json'))['weights'];jc={g:V[sorted({i for f in fs for i in F[f]})].mean(0) for g,fs in G_.items() if g.startswith('joint')}
    def pos(q):
        s=q.get('strategy')
        if s=='CUBE' and q['cube_name'] in jc:return jc[q['cube_name']]
        if s=='MEAN':return V[q['vertex_indices']].mean(0)
        if s=='VERTEX':return V[q['vertex_index']]
        return np.array(q['default_position'])
    HD={b:pos(r['head']) for b,r in rig.items()};TL={b:pos(r['tail']) for b,r in rig.items()}
    AIM={'upperleg01.L':(.10,-.985,.03),'upperleg01.R':(-.02,-.99,-.05),'lowerleg01.L':(-.06,-.30,-.95),'lowerleg01.R':(.10,.10,-.99),'foot.L':(0,-.62,-.78),'foot.R':(.05,-.55,-.83),'upperarm01.L':(.27,.44,-.85),'lowerarm01.L':(.10,.30,-.95),'wrist.L':(.25,.95,-.12),'upperarm01.R':(-.20,-.02,-.98),'lowerarm01.R':(.22,-.86,-.46),'wrist.R':(.25,-.95,-.18)}
    ROT={'spine05':(-5,0,0),'spine04':(-4,0,0),'spine03':(-3,0,3),'spine02':(4,0,4),'spine01':(4,0,3),'neck01':(4,0,6),'neck02':(2,0,8),'neck03':(0,0,8),'head':(-4,3,10)}
    M={}
    def mat_(b):
        if b in M:return M[b]
        p=rig[b].get('parent');A=mat_(p).copy() if p else Matrix.Identity(4);h=Vector(HD[b])
        if b in ROT:r=Euler([math.radians(q) for q in ROT[b]]).to_matrix().to_4x4();A=A@Matrix.Translation(h)@r@Matrix.Translation(-h)
        if b in AIM:
            c=(A.to_3x3()@Vector(TL[b]-HD[b])).normalized();q=c.rotation_difference(Vector(AIM[b]).normalized()).to_matrix().to_4x4();w=A@h;A=Matrix.Translation(w)@q@Matrix.Translation(-w)@A
        for d in(('.L','.R'),):
            pass
        M[b]=A;return A
    for b in rig:
        # les doigts se plient un peu
        if b.startswith('finger') and '-1.' in b and not b.startswith('finger1'):ROT[b]=(0,0,0)
        mat_(b)
    W=np.zeros(nV);P=np.zeros((nV,3));arm=np.zeros(nV);hom=np.concatenate([V,np.ones((nV,1))],1)
    for b,L in wt.items():
        if not L or b not in M:continue
        i=np.array([q[0] for q in L]);w=np.array([q[1] for q in L]);k=i<nV;i,w=i[k],w[k];A=np.array(M[b]);P[i]+=w[:,None]*(hom[i]@A.T)[:,:3];W[i]+=w
        if b.startswith(('upperarm','lowerarm','wrist','finger','metacarpal')):arm[i]+=w
    ok=W>.01;P[ok]/=W[ok][:,None];P[~ok]=V[~ok]
    fb=[F[f] for f in G_['body']];us=sorted({i for f in fb for i in f});ix={i:k for k,i in enumerate(us)};d=bpy.data.meshes.new('femme');d.from_pydata([tuple(P[i]) for i in us],[],[tuple(ix[i] for i in f) for f in fb])
    for n,D_ in(('rep',V[us]),):a=d.attributes.new(n,'FLOAT_VECTOR','POINT');a.data.foreach_set('vector',D_.astype(np.float32).ravel())
    a=d.attributes.new('bras','FLOAT','POINT');a.data.foreach_set('value',arm[us].astype(np.float32))
    o=obj('femme-t',d);s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=2;bpy.context.view_layer.update();m=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(o);n=len(m.vertices);R=np.zeros(n*3,np.float32);m.attributes['rep'].data.foreach_get('vector',R);R=R.reshape(-1,3);B=np.zeros(n,np.float32);m.attributes['bras'].data.foreach_get('value',B);X,Y,Z=np.abs(R[:,0]),R[:,1],R[:,2];ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1))
    bk=ss(-.035,.030,Y);zl=(.043+1.02*np.maximum(0,X-.028))*(1-bk)+(.020+.80*np.maximum(0,X-.060))*bk;bas=(Z-zl)*.75
    hf=.578-.062*np.exp(-(X/.042)**2)-.9*np.maximum(0,X-.125);hb=.262+1.45*np.maximum(0,X-.050);ht=hf*(1-bk)+np.minimum(hb,.500)*bk-Z
    corps_=np.minimum(bas,ht*.8);xs=.098*(1-bk)+(.098+.10*np.maximum(0,.60-Z))*bk;brt=.0085-np.abs(X-xs);brt=np.where((Z>.36)&(Z<.70),brt,-1);sd=np.maximum(corps_,brt);sd=np.where(B>.45,-1,sd);sd=np.where(Z>.72,-1,sd)
    Q=np.zeros(n*3,np.float32);m.vertices.foreach_get('co',Q);Q=Q.reshape(-1,3);No=np.zeros(n*3,np.float32);m.vertices.foreach_get('normal',No);No=No.reshape(-1,3);Q=Q+No*(.0026*ss(-.0005,.0035,sd))[:,None]
    zmin=Q[(np.abs(R[:,2]-.03)<.06)&(R[:,1]>.0)][:,2].min();cy_=float(np.median(Q[(np.abs(R[:,2]-.1)<.05)][:,1]));Q=Q-np.array([0,cy_,zmin],np.float32);m.vertices.foreach_set('co',Q.ravel());a=m.attributes.new('sd','FLOAT','POINT');a.data.foreach_set('value',sd.astype(np.float32));m.update()
    for p in m.polygons:p.use_smooth=True
    # peau, lèvres, maillot de soie émeraude
    pm=bpy.data.materials.new('peau');pm.use_nodes=True;N=pm.node_tree;P_=N.nodes['Principled BSDF'];nz=N.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=9;nz.inputs['Detail'].default_value=6;tc=N.nodes.new('ShaderNodeTexCoord');N.links.new(tc.outputs['Object'],nz.inputs['Vector']);mx=N.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=(.50,.285,.185,1);mx.inputs[7].default_value=(.62,.375,.255,1);N.links.new(nz.outputs[0],mx.inputs[0])
    at=N.nodes.new('ShaderNodeAttribute');at.attribute_name='sd';gt=N.nodes.new('ShaderNodeMapRange');gt.inputs['From Min'].default_value=-.0004;gt.inputs['From Max'].default_value=.0004;N.links.new(at.outputs['Fac'],gt.inputs[0]);P_.inputs['Roughness'].default_value=.40;P_.inputs['Subsurface Weight'].default_value=.35;P_.inputs['Subsurface Radius'].default_value=(.012,.005,.003);P_.inputs['Subsurface Scale'].default_value=1.;P_.inputs['Coat Weight'].default_value=.12;P_.inputs['Coat Roughness'].default_value=.3;N.links.new(mx.outputs[2],P_.inputs['Base Color'])
    bp=N.nodes.new('ShaderNodeTexNoise');bp.inputs['Scale'].default_value=420;bu=N.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.10;bu.inputs['Distance'].default_value=.0006;N.links.new(tc.outputs['Object'],bp.inputs['Vector']);N.links.new(bp.outputs[0],bu.inputs['Height']);N.links.new(bu.outputs[0],P_.inputs['Normal'])
    P2=N.nodes.new('ShaderNodeBsdfPrincipled');P2.inputs['Base Color'].default_value=(.010,.075,.055,1);P2.inputs['Roughness'].default_value=.34;P2.inputs['Sheen Weight'].default_value=.35;P2.inputs['Specular IOR Level'].default_value=.6;ms=N.nodes.new('ShaderNodeMixShader');N.links.new(gt.outputs[0],ms.inputs[0]);N.links.new(P_.outputs[0],ms.inputs[1]);N.links.new(P2.outputs[0],ms.inputs[2]);N.links.new(ms.outputs[0],N.nodes['Material Output'].inputs[0]);m.materials.clear();m.materials.append(pm)
    E=grp('femme',x,y,z,rot+pi);o=obj('femme-corps',m);o.parent=E
    # cheveux : longues mèches ondulées dans le dos
    bv=BVHTree.FromPolygons([tuple(v) for v in Q],[tuple(p.vertices) for p in m.polygons]);A=np.array(M['head']);off=np.array([0,cy_,zmin]);th=lambda p:(A@np.append(p,1))[:3]-off;c=np.array([0,-.055,.880]);h=np.array([0,.60,.80]);sc_=np.where((Z>.79)&(B<.1))[0];dn=R[sc_]-c;dn/=np.linalg.norm(dn,axis=1)[:,None];sc_=sc_[(dn@h)>.06]
    Ra=np.random.default_rng(6);nb=36000;i=Ra.choice(sc_,nb);p0=Q[i]+Ra.normal(0,.0022,(nb,3));nn=No[i];Gd=Q[Ra.choice(sc_,170)];cl=np.argmin(((p0[:,None]-Gd[None])**2).sum(2),1);ph=Ra.uniform(0,6.28,170)[cl];am=Ra.uniform(.7,1.3,170)[cl];K=16;L=Ra.uniform(.40,.52,nb)*np.where(p0[:,2]>np.percentile(p0[:,2],60),1.06,.95);pt_=np.zeros((nb,K,3),np.float32);pt_[:,0]=p0-nn*.001;bk_=Vector((0,1,0));dr=nn*.22+np.array([0,.60,.02]);dr/=np.linalg.norm(dr,axis=1)[:,None];hc_=th(c)
    for k in range(1,K):
        t=k/(K-1);g=np.array([0,.10*(1-t),-1.]);dr=dr*.62+g*(.16+.40*t);dr/=np.linalg.norm(dr,axis=1)[:,None];q=pt_[:,k-1]+dr*(L/(K-1))[:,None]
        gd=Gd[cl]-p0;q=q+gd*(.10*t);w=.0052*am*t**.7;q=q+np.stack([w*np.cos(t*15+ph),w*.6*np.sin(t*15+ph),0*w],1)
        for j in range(nb):
            r=bv.find_nearest(Vector(q[j]),.09)
            if r[0] is not None:
                s_=(Vector(q[j])-r[0]).dot(r[1]);e=.004+.013*((j*.618)%1)*min(1,t*3)
                if s_<e:q[j]=tuple(Vector(q[j])+r[1]*(e-s_))
        dr=q-pt_[:,k-1];dr/=np.linalg.norm(dr,axis=1)[:,None]+1e-9;pt_[:,k]=q
    hc=bpy.data.hair_curves.new('cheveux');hc.add_curves([K]*nb);hc.attributes['position'].data.foreach_set('vector',pt_.ravel());ra=hc.attributes.get('radius') or hc.attributes.new('radius','FLOAT','POINT');ra.data.foreach_set('value',np.tile(np.linspace(.00016,.00006,K),nb).astype(np.float32));t=np.tile(np.linspace(0,1,K),nb);v=np.repeat(Ra.uniform(.7,1.3,nb),K);col=(np.array([.022,.0095,.0045])*(1-t**1.6)[:,None]+np.array([.085,.038,.016])*(t**1.6)[:,None])*v[:,None];ca=hc.attributes.new('teinte','FLOAT_COLOR','POINT');ca.data.foreach_set('color',np.concatenate([col,np.ones((len(col),1))],1).astype(np.float32).ravel())
    hm=bpy.data.materials.new('cheveux');hm.use_nodes=True;H=hm.node_tree;H.nodes.clear();oo=H.nodes.new('ShaderNodeOutputMaterial');hb_=H.nodes.new('ShaderNodeBsdfHairPrincipled');hb_.parametrization='COLOR';ha=H.nodes.new('ShaderNodeAttribute');ha.attribute_name='teinte';H.links.new(ha.outputs['Color'],hb_.inputs['Color']);hb_.inputs['Roughness'].default_value=.24;hb_.inputs['Radial Roughness'].default_value=.38;H.links.new(hb_.outputs[0],oo.inputs[0]);hc.materials.append(hm);ho=bpy.data.objects.new('cheveux',hc);COL.objects.link(ho);ho.parent=E
    # yeux
    for sd_ in('l','r'):
        fe=[F[f] for f in G_['helper-%s-eye'%sd_]];ue=sorted({i for f in fe for i in f});je={i:k for k,i in enumerate(ue)};VE_=V[ue];ce=VE_.mean(0);de=bpy.data.meshes.new('oeil-f');de.from_pydata([tuple(th(p)) for p in VE_],[],[tuple(je[i] for i in f) for f in fe]);ai=de.attributes.new('ir','FLOAT','POINT');ai.data.foreach_set('value',np.hypot(VE_[:,0]-ce[0],VE_[:,2]-ce[2]).astype(np.float32)*(1+9*(VE_[:,1]>ce[1])))
        for p in de.polygons:p.use_smooth=True
        me_=bpy.data.materials.get('oeil-f') or mat('oeil-f',(.7,.66,.62),.08,coat=1);Ne=me_.node_tree
        if not me_.get('fait'):
            me_['fait']=1;a_=Ne.nodes.new('ShaderNodeAttribute');a_.attribute_name='ir';c_=Ne.nodes.new('ShaderNodeValToRGB');Ne.links.new(a_.outputs['Fac'],c_.inputs[0]);z_=c_.color_ramp.elements;z_[0].position=.0024;z_[0].color=(.002,.002,.002,1);z_[1].position=.0066;z_[1].color=(.55,.52,.49,1);q_=z_.new(.0032);q_.color=(.10,.045,.018,1);q_=z_.new(.0058);q_.color=(.06,.028,.012,1);Ne.links.new(c_.outputs[0],Ne.nodes['Principled BSDF'].inputs['Base Color'])
        de.materials.append(me_);oe=obj('oeil-f',de);oe.parent=E
    # boucles d'oreilles, lunettes relevées, coupe posée à côté
    for s_ in(-1,1):
        q=th(np.array([s_*.0735,-.030,.845]));o=lathe('creole',[(.0125+.0013*math.cos(k*pi/6),.0013*math.sin(k*pi/6)) for k in range(13)],GOL,tuple(q-np.array([0,0,.013])),28);o.rotation_euler=(pi/2,0,.2);o.parent=E
    return E
