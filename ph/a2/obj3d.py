# obj3d.py : petits objets mobiles en vraie 3D : plats du chef, linge, table, panier, colis, robot, voiture de la rue
import sys,pickle
SRC=open('/root/ph/a2/plats.py').read();exec(SRC[:SRC.index("S.render.engine='CYCLES'")]);s=open('/root/ph/a2/gens3d.py').read();exec(s[s.index('import meshoptimizer'):s.index('gar={o.name')]);exec(s[s.index('def tex(m):'):s.index('for p in P3:')])
gar={o.name for o in bpy.data.objects};NO=fin('wall.walnut',.8,tint=(.62,.36,.22),rmul=.6);R2=random.Random(4)
def pli(w,d,h,m,k=0):
    # une pièce de linge pliée : trois épaisseurs, bords ronds, un peu vivante
    for i in range(3):
        z=i*h/3;o=box('lg',-w/2+.004*i,w/2-.003*i,-d/2+.003*((i+k)%2),d/2-.002*i,z,z+h/3*.94,m,h/6.6);o.modifiers['b'].segments=4;q=o.modifiers.new('s','SUBSURF');q.levels=q.render_levels=2
        t=bpy.data.textures.new('n','CLOUDS');t.noise_scale=.09;e=o.modifiers.new('d','DISPLACE');e.texture=t;e.strength=.0045;e.mid_level=.5;e.texture_coords='GLOBAL'
def table():
    box('tl-p',-.47,.47,-.24,.24,.836,.862,NO,.006)
    for a in(-1,1):box('tl-c',-.40,.40,a*.20-.009,a*.20+.009,.775,.836,NO,.003);box('tl-c',a*.40-.009,a*.40+.009,-.20,.20,.775,.836,NO,.003)
    for a in(-1,1):
        for b in(-1,1):o=lathe('tl-j',[(0,0),(.011,0),(.012,.02),(.019,.70),(.021,.836),(0,.836)],NO,(a*.42,b*.195,0),20);lathe('tl-l',[(.0118,0),(.0128,0),(.0132,.030),(.0122,.030)],BRS,(a*.42,b*.195,0),20)
    lathe('tl-t',[(0,0),(.0065,0),(.0065,.78),(0,.78)],BRS,(-.39,-.195,.16),12).rotation_euler=(0,pi/2,0)
def panier():
    OS=mat('osier-p',(.42,.27,.13),.7);OS2=mat('osier-p2',(.33,.20,.09),.7);L_=.15;H_=.13
    for j in range(11):
        z=.006+j*.0118
        P=[]
        for i in range(72):
            a=2*pi*i/72;c,s_=math.cos(a),math.sin(a);r=(abs(c)**5+abs(s_)**5)**(-1/5);q=(.128+.018*j/10)*r;q+=.0032*(1 if (i+j)%2 else -1);P.append((q*c*1.06,q*s_*.92,z))
        tubep('os',P+[P[0]],.0062,OS if j%2 else OS2,7)
    P=[]
    for i in range(73):a=2*pi*i/72;c,s_=math.cos(a),math.sin(a);r=(abs(c)**5+abs(s_)**5)**(-1/5);P.append((.148*r*c*1.06,.148*r*s_*.92,.138))
    tubep('os',P,.0085,OS2,9);box('os-f',-.13,.13,-.115,.115,.0,.008,OS2,.003)
    for a in(-1,1):tubep('os',[(a*(.157+.012*math.sin(pi*t/10)),-.045+.009*t,.136+.036*math.sin(pi*t/10)) for t in range(11)],.0062,OS2,8)
    LB=mat('ling-p',(.78,.75,.69),.9)
    for i in range(5):o=surf('lp',lambda u,v,i=i:((u-.5)*.21+.01*math.sin(v*7+i),(v-.5)*.19+.012*math.sin(u*6+i*2),.075+.016*i+.018*math.sin(u*9+i*2.1)*math.cos(v*8+i)-.05*max(0,abs(u-.5)*2-.7)-.05*max(0,abs(v-.5)*2-.7)),26,24,mat('ling%d'%i,((.78,.75,.69),(.30,.36,.46),(.80,.78,.74),(.52,.20,.16),(.74,.70,.62))[i],.92));q=o.modifiers.new('s','SOLIDIFY');q.thickness=.004
def colis():
    K=mat('carton',(.44,.29,.16),.85);K2=mat('scotch',(.62,.50,.33),.35);b=box('co',-.21,.21,-.17,.17,0,.27,K,.004);box('co-l',-.21,.21,-.0008,.0008,.2695,.2708,mat('fente',(.10,.06,.03),.9));box('co-s',-.030,.030,-.1712,.1712,-.0002,.2712,K2,.0005);box('co-e',.06,.17,-.1715,-.1705,.12,.21,mat('etiq',(.82,.80,.76),.6))
    for i in range(4):box('co-t',.068,.068+(.09,.06,.075,.05)[i],-.1719,-.1714,.195-i*.016,.200-i*.016,mat('encre',(.05,.05,.06),.6))
    for i in range(16):x=.07+i*.0055;box('co-b',x,x+(.0012,.0025,.0018)[i%3],-.1719,-.1714,.126,.142,bpy.data.materials['encre'])
def robot():
    B=mat('rob',(.02,.02,.022),.22,coat=1);G2=mat('rob2',(.10,.10,.11),.35,.6);lathe('ro',[(0,.012),(.155,.012),(.168,.022),(.170,.060),(.165,.074),(.150,.080),(0,.081)],B,(0,0,0),96);lathe('ro-a',[(.151,.0803),(.156,.0800),(.156,.0790)],BRS,(0,0,0),96);lathe('ro-t',[(0,.081),(.046,.081),(.050,.086),(.050,.098),(.046,.102),(0,.102)],G2,(0,.03,0),48);lathe('ro-c',[(.0503,.088),(.0503,.096)],mat('ro-v',(.0,.0,.0),.05,coat=1),(0,.03,0),48);lathe('ro-l',[(0,.0812),(.008,.0812)],mat('ro-l',(.4,.8,1),.4),(0,-.10,0),20);box('ro-p',-.12,.12,-.172,-.150,.018,.055,G2,.008)
    for a in(-1,1):o=lathe('ro-r',[(0,-.012),(.030,-.012),(.030,.012),(0,.012)],mat('pneu',(.02,.02,.02),.8),(a*.10,.02,.030),32);o.rotation_euler=(0,pi/2,0)
def auto():
    kh('CarConcept',0,0,0,0,1.06,name='voiture')
L_ING=mat('linge-u',(.8,.8,.8),.92);FAIT={**{'plat%d'%k:(lambda k=k:plat(k)) for k in range(8)},'table':table,'pli0':lambda:pli(.30,.26,.026,L_ING,0),'pli1':lambda:pli(.27,.24,.022,L_ING,1),'panier':panier,'colis':colis,'robot':robot,'auto':auto}
OUT={}
for nom,f in FAIT.items():
    if len(sys.argv)>9 and nom not in sys.argv[9].split(','):continue
    f();bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();G_={}
    for o in list(bpy.data.objects):
        if o.name in gar or o.type not in('MESH','CURVE'):continue
        ev=o.evaluated_get(dg);m=ev.to_mesh();m.calc_loop_triangles();nl=len(m.loops);nt=len(m.loop_triangles)
        if not nt:continue
        P=np.zeros(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',P);LV=np.zeros(nl,np.int32);m.loops.foreach_get('vertex_index',LV);T=np.zeros(nt*3,np.int32);m.loop_triangles.foreach_get('loops',T);N=np.zeros(nl*3,np.float32);m.corner_normals.foreach_get('vector',N);K=np.zeros(nt,np.int32);m.loop_triangles.foreach_get('material_index',K);U=np.zeros((nl,2),np.float32)
        if len(m.uv_layers):q=np.zeros(nl*2,np.float32);m.uv_layers[0].uv.foreach_get('vector',q);U=q.reshape(-1,2)
        M=np.array(o.matrix_world);W=(P.reshape(-1,3)@M[:3,:3].T+M[:3,3])[LV];Nw=N.reshape(-1,3)@np.linalg.inv(M[:3,:3]);Nw/=np.linalg.norm(Nw,axis=1)[:,None]+1e-9;T=T.reshape(-1,3)
        for c in np.unique(K):
            ma=o.material_slots[c].material if len(o.material_slots) else None;x=tex(ma);k=json.dumps([x.get(q) for q in('im','c','r','me','a','tr')]);G_.setdefault(k,dict(m=x,L=[]))['L'].append((W,Nw,U,T[K==c]))
    R_o={}
    for n,(k,g) in enumerate(G_.items()):
        A=[];B=[];C=[];T=[];of=0
        for W,N,U,t in g['L']:u,iv=np.unique(t.reshape(-1),return_inverse=True);A.append(W[u]);B.append(N[u]);C.append(U[u]);T.append(iv.reshape(-1,3)+of);of+=len(u)
        A,B,C,T=map(np.concatenate,(A,B,C,T))
        if not g['m']['im']:C=C*0
        dim=float(np.ptp(A,axis=0).max());pr=.0025 if nom=='auto' else max(.00008,min(.0007,dim*.0012));k=np.concatenate([np.round(A*50000),np.round(B*40),np.round(C*8000)],1).astype(np.int64);_,ix,iv=np.unique(k,axis=0,return_index=True,return_inverse=True);T=iv.reshape(-1)[T];A,B,C=A[ix],B[ix],C[ix];I=np.ascontiguousarray(T.reshape(-1).astype(np.uint32));out=np.zeros(len(I),np.uint32);z=MO.simplify_with_attributes(out,I,np.ascontiguousarray(A),np.ascontiguousarray(np.concatenate([B,C],1)),np.array([.005,.005,.005,.01,.01],np.float32),target_index_count=36,target_error=pr,options=MO.SIMPLIFY_ERROR_ABSOLUTE);T=out[:z].reshape(-1,3)
        if not len(T):continue
        u,iv=np.unique(T.reshape(-1),return_inverse=True);R_o[n]=dict(P=A[u],N=B[u],U=C[u],T=iv.reshape(-1,3),m=g['m'])
    OUT[nom]=R_o;P=np.concatenate([x['P'] for x in R_o.values()]);print('OBJ',nom,len(R_o),sum(len(x['T']) for x in R_o.values()),P.min(0).round(3),P.max(0).round(3),{(x['m']['im'] or '')[-30:] for x in R_o.values()},flush=True)
    for o in list(bpy.data.objects):
        if o.name not in gar:bpy.data.objects.remove(o,do_unlink=True)
pickle.dump(OUT,open('/root/ph/g3/objets.pkl','wb'))
