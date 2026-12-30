# petit canapé profond, bouclette crème, coussins et plaid
from mathutils import noise as NZ
def bouclette(n,c,sc=150,f=.55,d=.004):
    m=mat(n,c,.95,sheen=.35);N=m.node_tree;P=N.nodes['Principled BSDF'];tc=N.nodes.new('ShaderNodeTexCoord');v=N.nodes.new('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=sc;q=N.nodes.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=sc*.45;q.inputs['Detail'].default_value=4;q.inputs['Distortion'].default_value=1.6;N.links.new(tc.outputs['Object'],v.inputs['Vector']);N.links.new(tc.outputs['Object'],q.inputs['Vector']);a=N.nodes.new('ShaderNodeMath');a.operation='SUBTRACT';N.links.new(q.outputs['Fac'],a.inputs[0]);N.links.new(v.outputs['Distance'],a.inputs[1]);b=N.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=f;b.inputs['Distance'].default_value=d;N.links.new(a.outputs[0],b.inputs['Height']);N.links.new(b.outputs[0],P.inputs['Normal'])
    x=N.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=(*(k*.72 for k in c),1);x.inputs[7].default_value=(*(min(1,k*1.12) for k in c),1);r_=N.nodes.new('ShaderNodeMapRange');r_.inputs['From Min'].default_value=-.15;r_.inputs['From Max'].default_value=.45;N.links.new(a.outputs[0],r_.inputs[0]);N.links.new(r_.outputs[0],x.inputs[0]);N.links.new(x.outputs[2],P.inputs['Base Color']);return m
BOU=bouclette('bouclette',(.66,.56,.44));CA1=mat('velours-cognac',(.27,.105,.040),.75,sheen=.8);CA2=bouclette('lin-sable',(.50,.39,.28),300,.35,.002);PLD=fin('fabric.linen',.16,tint=(.70,.52,.36),sat=.55,nor=3)
def mou(n,x0,x1,y0,y1,z0,z1,m,r=.09,puff=.02,seed=0):
    # bloc de mousse : arrondi, à peine bombé, jamais parfaitement droit
    d=bpy.data.meshes.new(n);v=[];f=[];N_=16;c=Vector(((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));h=Vector(((x1-x0)/2,(y1-y0)/2,(z1-z0)/2));idx={};uv=[]
    def add(p):
        k=tuple(round(q,5) for q in p)
        if k not in idx:
            q=Vector(p);w=Vector((q.x*h.x,q.y*h.y,q.z*h.z));i_=Vector([max(-(h[a]-r),min(h[a]-r,w[a])) for a in range(3)]);dv_=w-i_;l=dv_.length
            if l>1e-6:w=i_+dv_*(r/l)
            b=(1-q.x*q.x)*(1-q.y*q.y)+(1-q.x*q.x)*(1-q.z*q.z)+(1-q.y*q.y)*(1-q.z*q.z);nn=Vector((q.x**5*(1-q.y**2)*(1-q.z**2),q.y**5*(1-q.x**2)*(1-q.z**2),q.z**5*(1-q.x**2)*(1-q.y**2)));w+=nn*puff;w+=NZ.noise_vector((w+c)*3.1+Vector((seed,0,0)))*.006;idx[k]=len(v);v.append(tuple(c+w))
        return idx[k]
    for ax in range(3):
        for s_ in(-1,1):
            for i in range(N_):
                for j in range(N_):
                    q=[]
                    for a,b in((0,0),(1,0),(1,1),(0,1)):
                        p=[0,0,0];p[ax]=s_;p[(ax+1)%3]=-1+2*(i+a)/N_;p[(ax+2)%3]=-1+2*(j+b)/N_;q.append(add(p))
                    f.append(tuple(q if s_>0 else q[::-1]))
    d.from_pydata(v,[],f);u_=d.uv_layers.new()
    for p in d.polygons:
        p.use_smooth=True;a=[abs(q) for q in p.normal];k=a.index(max(a))
        for li in p.loop_indices:q=d.vertices[d.loops[li].vertex_index].co;u_.data[li].uv=(q.y,q.z) if k==0 else (q.x,q.z) if k==1 else (q.x,q.y)
    d.materials.append(m);o=obj(n,d);s_=o.modifiers.new('s','SUBSURF');s_.levels=1;s_.render_levels=1;return o
def coussin(w,t,m,seed=0):
    N_=26;v=[];f=[]
    for sd in(1,-1):
        for j in range(N_+1):
            for i in range(N_+1):
                a=-1+2*i/N_;b=-1+2*j/N_;e=((1-abs(a)**2.6)*(1-abs(b)**2.6))**.42;pin=1-.07*(1-a*a)*b*b-0;pi2=1-.07*(1-b*b)*a*a;z=sd*t*e*(1+.18*NZ.noise((a*2+seed,b*2,sd)));v.append((a*w*pi2,b*w*pin,z+.008*NZ.noise((a*4,b*4+seed,3))))
    K=(N_+1)**2
    for s_ in(0,1):
        for j in range(N_):
            for i in range(N_):q=[s_*K+j*(N_+1)+i,s_*K+j*(N_+1)+i+1,s_*K+(j+1)*(N_+1)+i+1,s_*K+(j+1)*(N_+1)+i];f.append(tuple(q if s_==0 else q[::-1]))
    d=bpy.data.meshes.new('coussin');d.from_pydata(v,[],f);u_=d.uv_layers.new()
    for p in d.polygons:
        p.use_smooth=True
        for li in p.loop_indices:q=d.vertices[d.loops[li].vertex_index].co;u_.data[li].uv=(q.x,q.y)
    d.materials.append(m);return obj('coussin',d)
def plaid(prof,w,m,seed=1,fr=.06):
    # un ruban de laine posé sur un profil (x,z), avec plis et franges
    L=[0];P=[Vector((a,0,b)) for a,b in prof]
    for i in range(1,len(P)):L.append(L[-1]+(P[i]-P[i-1]).length)
    T_=L[-1];nx=90;ny=40;v=[];f=[];uv=[]
    def at(s_):
        k=max(i for i in range(len(L)) if L[i]<=s_+1e-9);k=min(k,len(P)-2);t=(s_-L[k])/(L[k+1]-L[k]);return P[k].lerp(P[k+1],t),(P[k+1]-P[k]).normalized()
    for i in range(nx+1):
        s_=T_*i/nx;p,dr=at(s_);n_=Vector((-dr.z,0,dr.x));n_=-n_ if n_.z<-.5 or (abs(n_.z)<.5 and n_.x<0 and s_>T_/2) else n_
        for j in range(ny+1):
            y=(j/ny-.5)*w;y*=1-.10*math.sin(s_*5+seed);pl=.012*math.sin(y*42+s_*3.5+seed)+.016*NZ.noise((y*7+seed,s_*4,1));v.append(tuple(p+n_*(.014+abs(pl))+Vector((0,y+.02*math.sin(s_*6),0))));uv.append((y,s_))
    for i in range(nx):
        for j in range(ny):a=i*(ny+1)+j;f.append((a,a+1,a+ny+2,a+ny+1))
    d=bpy.data.meshes.new('plaid');d.from_pydata(v,[],f);u_=d.uv_layers.new()
    for p in d.polygons:
        p.use_smooth=True
        for li in p.loop_indices:u_.data[li].uv=uv[d.loops[li].vertex_index]
    d.materials.append(m);o=obj('plaid',d);so=o.modifiers.new('e','SOLIDIFY');so.thickness=.011
    fv=[];ff=[]
    for e_ in(0,nx):
        for j in range(ny*2):
            q=Vector(v[e_*(ny+1)+j//2]);dz=Vector((random.uniform(-.008,.008),random.uniform(-.006,.006),-fr*random.uniform(.8,1.1)));k=len(fv);y_=Vector((0,.0022,0));off=Vector((0,(j%2)*w/ny/2,0));fv+=[tuple(q+off-y_),tuple(q+off+y_),tuple(q+off+dz+y_*.6),tuple(q+off+dz-y_*.6)];ff.append((k,k+1,k+2,k+3))
    d=bpy.data.meshes.new('franges');d.from_pydata(fv,[],ff);d.materials.append(m);return o,obj('franges',d)
def canape(x,y,rot,LG=1.95,PR=.98):
    # repère : +x devant, y en longueur
    E=obj('canape',None);E.location=(x,y,.016);E.rotation_euler=(0,0,rot);g=lambda o:(setattr(o,'parent',E),o)[1];h=LG/2
    g(mou('base',-PR/2,PR/2-.02,-h,h,.07,.30,BOU,.07,.0,1))
    for s_ in(-1,1):a,b=sorted((s_*h,s_*(h-.24)));g(mou('accoudoir',-PR/2,PR/2-.03,a,b,.10,.60,BOU,.115,.012,2+s_))
    g(mou('dossier',-PR/2,-PR/2+.27,-h,h,.10,.80,BOU,.13,.015,5));m_=h-.23
    for i,(a,b) in enumerate(((-m_,-.005),(.005,m_))):g(mou('assise',-PR/2+.22,PR/2+.015,a,b,.27,.475,BOU,.085,.026,7+i));o=g(mou('dos',-.11,.11,a+.01,b-.01,-.22,.22,BOU,.10,.035,9+i));o.location=(-PR/2+.335,0,.66);o.rotation_euler=(0,-.20,0)
    for px,py,pz,r_,s_,m__,k in((-.02,-m_+.20,.665,(.22,1.22,.10),.245,CA1,1),(.06,-m_+.42,.63,(.35,1.16,-.18),.20,CA2,2),(-.02,m_-.20,.66,(-.2,1.22,-.12),.24,CA2,3)):
        o=g(coussin(s_,.085,m__,k));o.rotation_mode='XYZ';o.location=(px,py,pz);o.rotation_euler=(r_[0],r_[1],r_[2])
    for a in(-PR/2+.1,PR/2-.12):
        for b in(-h+.12,h-.12):g(lathe('pied-c',[(0,0),(.018,0),(.024,.08),(0,.08)],BRS,(a,b,0),16))
    return E
