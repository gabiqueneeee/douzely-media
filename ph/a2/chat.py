# chat.py : un chat tigré, vrai poil (courbes), assis
def chat(x,y,z,rot,s=1.38):
    from mathutils.bvhtree import BVHTree
    from mathutils import noise as nz
    e=hav('concrete_cat_statue',0,0,0,0,1,name='chat');b=next(o for o in e.children_recursive if o.type=='MESH');bpy.context.view_layer.update();Mx=b.matrix_world.copy();me=b.data;bpy.data.objects.remove(e,do_unlink=True);b.parent=None;b.matrix_world=Mx
    # repère d'origine de la statue (hav recentre) : on remet les coordonnées natives
    dx=Vector((-(-.078+.075),-(-.1+.15),0));E=grp('chat-e',x,y,z,rot,s);b.parent=E;b.matrix_parent_inverse=Matrix();b.matrix_basis=Matrix.Translation((0,0,0));b.location=(0,0,0);b.rotation_euler=(0,0,0)
    me.calc_loop_triangles();V=np.array([v.co for v in me.vertices],np.float32);Mz=np.array(Mx.to_3x3());V=V@Mz.T;T=np.array([t.vertices for t in me.loop_triangles]);Nm=np.array([v.normal for v in me.vertices],np.float32)@Mz.T
    me.transform(Matrix(Mx.to_3x3().to_4x4()));A_,B_,C_=V[T[:,0]],V[T[:,1]],V[T[:,2]];cr=np.cross(B_-A_,C_-A_);ar=np.linalg.norm(cr,axis=1)/2;R_=np.random.default_rng(4)
    def tir(n,w=None):
        p=ar*(w if w is not None else 1);k=R_.choice(len(T),n,p=p/p.sum());u,v=R_.random(n),R_.random(n);f=u+v>1;u[f],v[f]=1-u[f],1-v[f];P=A_[k]+(B_[k]-A_[k])*u[:,None]+(C_[k]-A_[k])*v[:,None];N=Nm[T[k,0]]*(1-u-v)[:,None]+Nm[T[k,1]]*u[:,None]+Nm[T[k,2]]*v[:,None];return P,N/np.linalg.norm(N,axis=1)[:,None]
    ct=(A_+B_+C_)/3;w=np.where(ct[:,2]>.17,1.8,1.);P,N=tir(190000,w);X,Y,Z=P.T;n=len(P);ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1))
    W=np.array([nz.noise(Vector((float(p[0])*38,float(p[1])*38,float(p[2])*38))) for p in P]);W2=np.array([nz.noise(Vector((float(p[0])*110+7,float(p[1])*110,float(p[2])*110))) for p in P])
    tete=ss(.172,.190,Z-(Y+.03)*.25*0)*(Y<.012);hx=X-.008+.0
    # sens du poil
    F=np.stack([0*X,.45+0*X,-.9+0*X],1);nose=np.array([-.003,-.108,.207]);d=P-nose;d/=np.linalg.norm(d,axis=1)[:,None]+1e-6;F=F*(1-tete)[:,None]+d*tete[:,None];pat=(Z<.045)&(Y<-.02);F[pat]=(0,-.6,-.4);que=(Z<.028)&(Y>.02);F[que]=(0,-1,0)
    F=F-N*(F*N).sum(1)[:,None];F/=np.linalg.norm(F,axis=1)[:,None]+1e-6
    ore=ss(.255,.266,Z);L=.0125+0*X;poit=ss(.10,.02,np.abs(Z-.13))*ss(-.03,-.06,Y)*(1-tete);L+=.005*poit;L=np.where(tete>.5,.0045+.006*np.clip(np.linalg.norm(P-nose,axis=1)/.07,0,1)**1.5,L);L=L*(1-ore)+.0042*ore;L=np.where(pat,.004,L);L*=R_.uniform(.75,1.15,n)
    # robe : roux, rayures noires, ventre et museau crème
    on_=np.sin((Z*.55+Y*1.0+.012*W)*330+W*1.7);ray=ss(.18,.55,on_);jb=ss(.10,.085,Z)*ss(-.02,-.035,Y);ray=ray*(1-jb)+jb*ss(.35,.7,np.sin(Z*420+W*1.5));qr=que*1.;ray=ray*(1-qr)+qr*ss(.1,.5,np.sin(Y*300+X*90))
    fr=ss(.232,.240,Z)*(1-ore);rt=ss(.35,.75,np.sin(np.abs(hx-(Z-.23)*.10)*900+1.2+W*.8))*fr;jo=(1-fr)*ss(.028,.034,np.abs(hx))*ss(.30,.7,np.sin(Z*700+Y*260+W));dos=ss(.05,.0,np.abs(hx))*ss(.012,.03,Y)*0;ray=ray*(1-tete)+tete*np.maximum(rt,jo);ray=np.maximum(ray,ore*ss(.272,.280,Z)*.9)
    cre=np.maximum(poit*ss(.034,.016,np.abs(X-.012)),tete*np.maximum(ss(.020,.013,np.linalg.norm((P-nose)*(1,.7,1.05),axis=1)),ss(.198,.188,Z)));cre=np.maximum(cre,ss(.030,.018,Z)*(Y<-.03));ey=[np.array((-.0165,0,.2275)),np.array((.0235,0,.2310))]
    for q in ey:r=np.hypot((P-q)[:,0],(P-q)[:,2]*1.25)*(1+0*X)+100*(Y>-.05);cre=np.maximum(cre,.7*ss(.0165,.0125,r)*ss(.0100,.0115,r));ray=np.maximum(ray,.55*ss(.0105,.0092,r))
    base=np.array([.42,.185,.060])*(1+.30*W2[:,None]);base=base*(1-(.35*ss(.0,.09,Y)*ss(.05,.0,np.abs(X)))[:,None]);col=base*(1-ray[:,None])+np.array([.022,.012,.008])*ray[:,None];col=col*(1-cre[:,None])+np.array([.66,.56,.44])*cre[:,None]*(1+.2*W2[:,None])
    ok=np.ones(n,bool)
    for q in ey:ok&=(np.hypot((P-q)[:,0]*1.0,(P-q)[:,2]*1.35)>.0070)|(Y>-.05)
    ok&=np.linalg.norm(P-np.array([-.003,-.1035,.2115]),axis=1)>.0056
    P,N,F,L,col=P[ok],N[ok],F[ok],L[ok],col[ok];n=len(P);K=5;pts=np.zeros((n,K,3),np.float32);J=R_.normal(0,.16,(n,3))
    for k in range(K):t=k/(K-1);a=.62*(1-t)+.10;dr=N*a+F*(1-a)+J;pts[:,k]=(pts[:,k-1]+dr/np.linalg.norm(dr,axis=1)[:,None]*(L/(K-1))[:,None]) if k else P-N*.0004
    # moustaches
    mo=[]
    for sd in(-1,1):
        for i in range(7):q=nose+np.array([sd*.008-.0,.004,-.004+i*.0016]);v=np.array([sd*1.,.10+.25*R_.random(),.25-.09*i+.1*R_.random()]);mo.append([q+v*t*.042+np.array([0,0,-.010*t*t]) for t in np.linspace(0,1,K)])
    mo=np.array(mo,np.float32);allp=np.concatenate([pts,mo]);col=np.concatenate([col,np.full((len(mo),3),.85)]);m=len(allp)
    hc=bpy.data.hair_curves.new('poil');hc.add_curves([K]*m);hc.attributes['position'].data.foreach_set('vector',allp.ravel());ra=hc.attributes.get('radius') or hc.attributes.new('radius','FLOAT','POINT');r_=np.tile(np.array([.00016,.00016,.00013,.00009,.00002]),(m,1));ra.data.foreach_set('value',r_.astype(np.float32).ravel());ca=hc.attributes.new('robe','FLOAT_COLOR','CURVE');ca.data.foreach_set('color',np.concatenate([np.clip(col,0,1),np.ones((m,1))],1).astype(np.float32).ravel())
    pm=bpy.data.materials.new('poil');pm.use_nodes=True;NN=pm.node_tree;NN.nodes.clear();o_=NN.nodes.new('ShaderNodeOutputMaterial');h=NN.nodes.new('ShaderNodeBsdfHairPrincipled');h.parametrization='COLOR';at=NN.nodes.new('ShaderNodeAttribute');at.attribute_name='robe';NN.links.new(at.outputs['Color'],h.inputs['Color']);h.inputs['Roughness'].default_value=.36;h.inputs['Radial Roughness'].default_value=.55;h.inputs['Random Roughness'].default_value=.2;NN.links.new(h.outputs[0],o_.inputs[0])
    hc.materials.append(pm);ho=bpy.data.objects.new('poil',hc);COL.objects.link(ho);ho.parent=E
    sk=mat('peau-chat',(.30,.13,.05),.8);me.materials.clear();me.materials.append(sk)
    # yeux d'ambre, pupille fendue ; truffe
    bv=BVHTree.FromPolygons([tuple(v) for v in V],[tuple(int(i) for i in t) for t in T]);AM=bpy.data.materials.new('oeil');AM.use_nodes=True;q_=AM.node_tree;Pq=q_.nodes['Principled BSDF'];tc=q_.nodes.new('ShaderNodeTexCoord');se=q_.nodes.new('ShaderNodeSeparateXYZ');q_.links.new(tc.outputs['Object'],se.inputs[0]);ab=q_.nodes.new('ShaderNodeMath');ab.operation='ABSOLUTE';q_.links.new(se.outputs[0],ab.inputs[0]);cr_=q_.nodes.new('ShaderNodeValToRGB');q_.links.new(ab.outputs[0],cr_.inputs[0]);cr_.color_ramp.elements[0].position=.0026;cr_.color_ramp.elements[0].color=(.003,.003,.003,1);cr_.color_ramp.elements[1].position=.0031;cr_.color_ramp.elements[1].color=(.62,.36,.05,1);q_.links.new(cr_.outputs[0],Pq.inputs['Base Color']);Pq.inputs['Roughness'].default_value=.08;Pq.inputs['Coat Weight'].default_value=1
    for q in ey:
        h_=bv.ray_cast(Vector((q[0],-.3,q[2])),Vector((0,1,0)))[0]
        if h_:o=lathe('oeil',[(.0082*math.sin(k*pi/16),-.0082*math.cos(k*pi/16)) for k in range(17)],AM,(q[0],h_.y+.0040,q[2]),32);o.scale=(1,1,.86);o.parent=E
    h_=bv.ray_cast(Vector((-.003,-.3,.2115)),Vector((0,1,0)))[0];o=lathe('truffe',[(.0052*math.sin(k*pi/10),-.0052*math.cos(k*pi/10)) for k in range(11)],mat('truffe',(.16,.05,.045),.35),(-.003,h_.y+.0016,.2110),20);o.scale=(1,.7,.72);o.parent=E;return E
