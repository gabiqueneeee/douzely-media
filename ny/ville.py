# ville.py : New York en vraie 3D (empreintes et hauteurs officielles), la nuit, vue de la penthouse
import bpy,json,math,random,sys,os,time,numpy as np
from mathutils import Vector
A=dict(a.split('=',1) for a in sys.argv[1:]);D=os.path.dirname(os.path.abspath(__file__))+'/'
random.seed(5);RN=np.random.default_rng(5);LAT0,LON0=40.7036,-73.9917;KX=111320*math.cos(math.radians(LAT0));KY=110950;Z0=2.;pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;COL=S.collection
xy=lambda lo,la:((lo-LON0)*KX,(la-LAT0)*KY)
t0=time.time()
# ---------------- facettes ----------------
V=[];LI=[];PT=[];UV=[];AT={k:[] for k in('rnd','wu','fh','pl','gw','gh','ct','al','gl','he','cr')};MI=[];nv=0
def face(P,uv,at,mi):
    global nv
    n=len(P);V.extend(P);LI.extend(range(nv,nv+n));PT.append(n);UV.extend(uv);nv+=n;MI.append(mi)
    for k in AT:AT[k].append(at.get(k,0.))
def ring(P):
    if P[0]==P[-1]:P=P[:-1]
    Q=[]
    for p in P:
        if not Q or math.hypot(p[0]-Q[-1][0],p[1]-Q[-1][1])>.8:Q.append(p)
    R=[]
    n=len(Q)
    for i in range(n):
        a,b,c=Q[i-1],Q[i],Q[(i+1)%n];cr=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);L=math.hypot(c[0]-a[0],c[1]-a[1])+1e-6
        if abs(cr)/L>.35:R.append(b)
    if len(R)<3:return None
    ar=sum(R[i-1][0]*R[i][1]-R[i][0]*R[i-1][1] for i in range(len(R)))/2
    return (R if ar>0 else R[::-1]),abs(ar)
def prism(R,z0,z1,at,roof=1,R2=None,ub=0.,vb=None):
    n=len(R);T=R2 or R;u=ub;vb=z0 if vb is None else vb
    for i in range(n):
        a,b=R[i],R[(i+1)%n];c,d=T[(i+1)%n],T[i];L=math.hypot(b[0]-a[0],b[1]-a[1])
        face([(a[0],a[1],z0),(b[0],b[1],z0),(c[0],c[1],z1),(d[0],d[1],z1)],[(u,z0-vb),(u+L,z0-vb),(u+L,z1-vb),(u,z1-vb)],at,0);u+=L
    if roof:face([(p[0],p[1],z1) for p in T],[(p[0],p[1]) for p in T],at,1)
def cen(R):return sum(p[0] for p in R)/len(R),sum(p[1] for p in R)/len(R)
def axe(R):
    # grand axe du bâtiment
    b=max(range(len(R)),key=lambda i:math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]));return math.atan2(R[b][1]-R[b-1][1],R[b][0]-R[b-1][0])
def sc(R,sx,sy=None):
    sy=sx if sy is None else sy;c=cen(R);a=axe(R);ca,sa=math.cos(a),math.sin(a);o=[]
    for p in R:
        x,y=p[0]-c[0],p[1]-c[1];u,v=(x*ca+y*sa)*sx,(-x*sa+y*ca)*sy;o.append((c[0]+u*ca-v*sa,c[1]+u*sa+v*ca))
    return o
def rect(cx,cy,w,h,a=0):
    ca,sa=math.cos(a),math.sin(a);return [(cx+x*ca-y*sa,cy+x*sa+y*ca) for x,y in((-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2))]
def poly(cx,cy,r,n=12,a=0):return [(cx+r*math.cos(a+2*pi*i/n),cy+r*math.sin(a+2*pi*i/n)) for i in range(n)]
SOL=dict(rnd=.5,wu=3,fh=3,pl=0,gw=.1,gh=.1,ct=0,al=.10,gl=0,he=1,cr=0)# mur plein
def style(h,yr,ar,d,rn):
    y=int(yr) if yr and yr.isdigit() else 1925
    if h<14:s=dict(wu=2.2,fh=3.2,pl=.17,gw=.42,gh=.50,ct=.12,al=.10,gl=0)
    elif y<1946 or(h<45 and y<1965):s=dict(wu=2.0+rn*.7,fh=3.5,pl=.23+.10*rn,gw=.46,gh=.52,ct=.2,al=.13,gl=0)
    elif y<1980:s=dict(wu=2.4+rn,fh=3.3,pl=.30,gw=.62,gh=.50,ct=.28,al=.12,gl=0) if rn<.55 else dict(wu=1.6,fh=3.8,pl=.34,gw=.84,gh=.56,ct=.62,al=.07,gl=.6)
    else:s=dict(wu=1.5,fh=3.9,pl=.30,gw=.90,gh=.62,ct=.50,al=.05,gl=1.) if(h>90 and rn<.62) else dict(wu=2.6+rn*.8,fh=3.1,pl=.30,gw=.74,gh=.62,ct=.24,al=.09,gl=.5)
    s.update(rnd=rn,he=h,cr=0);return s
# ---------------- bâtiments ----------------
B=[];seen=set()
for f in('b0','b1','b2'):
    if not os.path.exists(D+f+'.json'):continue
    for x in json.load(open(D+f+'.json')):
        k=x.get('bin') if f!='b2' else None
        try:h=float(x.get('height_roof') or 0)*.3048;g=float(x.get('ground_elevation') or 6)*.3048
        except Exception:continue
        if h<2.5 or not x.get('the_geom'):continue
        for pg in x['the_geom']['coordinates']:
            c=pg[0][0];key=(round(c[0],6),round(c[1],6))
            if key in seen:continue
            seen.add(key);r=ring([xy(*p) for p in pg[0]])
            if r and r[1]>12:B.append((r[0],r[1],h,g,x.get('construction_year')))
print('bâtiments',len(B),'%.0fs'%(time.time()-t0),flush=True)
# tours connues : position -> forme
LM={'wtc1':(40.71298,-74.01340),'esb':(40.74844,-73.98566),'chr':(40.75162,-73.97546),'woo':(40.71241,-74.00814),'w40':(40.70694,-74.00966),'p70':(40.70646,-74.00747),'van':(40.75302,-73.97852),'boa':(40.75556,-73.98468),'nyt':(40.75619,-73.99013),'cit':(40.75848,-73.97030),'mun':(40.71300,-74.00389),'st57':(40.76461,-73.97750),'p432':(40.76167,-73.97180),'cpt':(40.76636,-73.98106),'hy30':(40.75385,-74.00108),'rock':(40.75898,-73.97934),'met':(40.75343,-73.97672),'gry8':(40.71086,-74.00557),'ex20':(40.70613,-74.00944)}
def dedans(P,R):
    x,y=P;o=False
    for i in range(len(R)):
        a,b=R[i-1],R[i]
        if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1]+1e-12)+a[0]:o=not o
    return o
LX={k:xy(v[1],v[0]) for k,v in LM.items()};LB={}
for i,(R,ar,h,g,y) in enumerate(B):
    c=cen(R)
    for k,p in LX.items():
        if h>90 and math.hypot(c[0]-p[0],c[1]-p[1])<90:
            q=(0 if dedans(p,R) else 1,-h)
            if k not in LB or q<LB[k][0]:LB[k]=(q,i)
LB={v[1]:k for k,v in LB.items()};print('repères',sorted(LB.values()))
NEAR=[]
for i,(R,ar,h,g,yr) in enumerate(B):
    c=cen(R);d=math.hypot(*c)
    if d<34:continue
    rn=random.random();st=style(h,yr,ar,d,rn);z0=Z0;zt=max(Z0,min(g,18))+h;H=zt-z0;y=int(yr) if yr and yr.isdigit() else 1925;k=LB.get(i)
    if k=='wtc1':
        a=axe(R);s=dict(st,wu=1.5,fh=4,pl=.42,gw=.93,gh=.72,ct=.62,al=.05,gl=1,he=417);q=rect(*c,61,61,a);prism(q,z0,60,dict(s,pl=.9,ct=.9,gw=.96),0);t=rect(*c,43.5,43.5,a+pi/4);n=4
        for j in range(4):
            a0,a1=q[j],q[(j+1)%4];b0,b1=t[(j)%4],t[(j+3)%4]
            # huit triangles : la tour vrillée
            face([(*a0,60),(*a1,60),(*b0,417)],[(0,60),(61,60),(30,417)],s,0);face([(*a1,60),(*t[(j+1)%4],417),(*b0,417)],[(0,60),(22,417),(-22,417)],s,0)
        face([(*p,417) for p in t],t,s,1);prism(poly(*c,12,16),417,427,dict(SOL,cr=1.2,ct=.9),1);prism(poly(*c,2.2,8),427,541,dict(SOL,cr=2.2,ct=.95),1,poly(*c,.5,8));continue
    if k in('esb','chr','woo','w40','p70','mun','ex20','rock','met'):
        F={'esb':((0,.06,1,1),(.06,.23,.80,.86),(.23,.30,.66,.80),(.30,.80,.50,.66),(.80,.86,.42,.56),(.86,.92,.26,.40)),'chr':((0,.18,1,1),(.18,.34,.80,.80),(.34,.72,.56,.56),(.72,.80,.50,.50)),'woo':((0,.48,1,1),(.48,.80,.46,.52),(.80,.88,.36,.42)),'w40':((0,.30,1,1),(.30,.52,.74,.74),(.52,.86,.50,.52)),'p70':((0,.28,1,1),(.28,.50,.76,.76),(.50,.80,.52,.52),(.80,.92,.34,.34)),'mun':((0,.72,1,1),(.72,.84,.26,.30),(.84,.94,.18,.2)),'ex20':((0,.35,1,1),(.35,.88,.44,.44),(.88,1,.30,.30)),'rock':((0,.10,1,1),(.10,.80,.86,.8),(.80,1,.66,.7)),'met':((0,.14,1,1),(.14,1,.80,.7))}[k]
        HT={'esb':373,'chr':262,'woo':215,'w40':245,'p70':270,'mun':165}.get(k,H);s=dict(st,wu=2.,fh=3.7,pl=.30,gw=.44,gh=.55,ct=.22,al=.20,gl=0,he=HT);mx=math.sqrt(ar)
        for a0,a1,sx,sy in F:
            if k in('esb','chr') and ar>5200:f=math.sqrt(5200/ar) if a0>0 else 1;sx*=f;sy*=f
            Q=sc(R,sx,sy);prism(Q,z0+a0*HT,z0+a1*HT,dict(s,cr=.55 if a0>.75 else .10 if a0>.4 else 0))
        r_=max(5,min(14,math.sqrt(ar)*.15));zt_=z0+F[-1][1]*HT
        if k=='esb':prism(poly(*c,9,12),zt_,381,dict(SOL,cr=1.6,ct=.75),1,poly(*c,5,12));prism(poly(*c,1.6,8),381,443,dict(SOL,cr=1.2,ct=.8),1,poly(*c,.4,8))
        elif k=='chr':
            for j in range(6):prism(poly(*c,13-j*2.05,16),zt_+j*9.,zt_+(j+1)*9.,dict(SOL,cr=1.5,ct=.78,al=.4),1,poly(*c,11.4-j*2.05,16))
            prism(poly(*c,1.6,8),zt_+54,319,dict(SOL,cr=.9,ct=.8),1,poly(*c,.2,8))
        elif k in('woo','w40','p70','mun'):
            top={'woo':241,'w40':283,'p70':290,'mun':177}[k];w=math.sqrt(ar)*{'woo':.19,'w40':.20,'p70':.13,'mun':.07}[k];q=rect(*c,w*2,w*2,axe(R));prism(q,zt_,zt_+(top-zt_)*.72,dict(SOL,cr=.8,ct=.10 if k!='w40' else .16,al=.35),1,rect(*c,w*.45,w*.45,axe(R)));prism(poly(*c,.9,6),zt_+(top-zt_)*.72,top,dict(SOL,cr=.8,ct=.5),1,poly(*c,.2,6))
        continue
    if k in('van','boa','nyt','cit','st57','cpt','hy30'):
        HT={'van':397,'boa':288,'nyt':228,'cit':279,'st57':435,'cpt':472,'hy30':387}[k];s=dict(st,wu=1.5,fh=4,pl=.44,gw=.9,gh=.7,ct=.7,al=.05,gl=1,he=HT);f=min(1,math.sqrt({'van':3000,'boa':3000,'nyt':2300,'cit':2100,'st57':520,'cpt':1500,'hy30':3300}[k]/ar))
        prism(R,z0,z0+HT*.10,s);T=sc(R,f)
        if k=='st57':
            for j in range(9):prism(sc(R,f*(1-j*.09),f),z0+HT*(.10+j*.10),z0+HT*(.10+(j+1)*.10),dict(s,ct=.2,pl=.34,cr=.3 if j>6 else 0))
        elif k=='van':
            for j,(a0,a1,q) in enumerate(((.10,.50,1),(.50,.70,.9),(.70,.88,.8),(.88,.96,.66))):prism(sc(R,f*q),z0+HT*a0,z0+HT*a1,dict(s,cr=.4 if j>2 else 0))
            prism(poly(*c,2,8),z0+HT*.96,427,dict(SOL,cr=1.2,ct=.9),1,poly(*c,.4,8))
        else:
            prism(T,z0+HT*.10,z0+HT*(.90 if k!='cpt' else 1),s,1);prism(sc(R,f*.98),z0+HT*(.90 if k!='cpt' else 1),z0+HT*1.0001+(6 if k=='cpt' else 0),dict(s,cr=.8,pl=.8),1,sc(R,f*.62) if k in('boa','hy30','cit') else None)
            if k in('boa','nyt'):prism(poly(*c,1.8,8),z0+HT,{'boa':366,'nyt':319}[k],dict(SOL,cr=1.3,ct=.9),1,poly(*c,.3,8))
        continue
    if h>150 and y<1950:T=((0,.32,1),(.32,.60,.78),(.60,.86,.56),(.86,1,.36))
    elif h>95 and y<1950:T=((0,.50,1),(.50,.82,.80),(.82,1,.52))
    elif h>170 and ar>2600:f=max(.34,math.sqrt((2300 if h>250 else 2600)/ar));T=((0,.12,1),(.12,.965,f),(.965,1,f*.86))
    elif h>110 and ar>4200:f=math.sqrt(3400/ar);T=((0,.16,1),(.16,1,f))
    elif h>120:T=((0,.965,1),(.965,1,.84))
    else:T=((0,1,1),)
    for j,(a0,a1,f) in enumerate(T):prism(R if f==1 else sc(R,f),z0+H*a0,z0+H*a1,dict(st,cr=(.35 if rn<.4 else .1) if h>150 and a0>.8 else 0))
    if d<1500 and ar>70:NEAR.append((R,ar,z0+H,h,y,rn,d,c))
# toits proches : châteaux d'eau, blocs de ventilation, édicules
WT=0
for R,ar,z,h,y,rn,d,c in NEAR:
    a=axe(R)
    def dans(k=.62):
        p=random.choice(R);q=random.choice(R);t=random.random();return (c[0]+((p[0]*t+q[0]*(1-t))-c[0])*k,c[1]+((p[1]*t+q[1]*(1-t))-c[1])*k)
    if d<900:
        for i in range(int(min(9,1+ar/260))):
            p=dans();
            if not dedans(p,R):continue
            w=random.uniform(1.4,4.2);prism(rect(*p,w,random.uniform(1.2,3.2),a),z,z+random.uniform(1.1,2.8),dict(SOL,al=random.uniform(.10,.26)))
        if ar>140:
            p=dans(.5)
            if dedans(p,R):prism(rect(*p,random.uniform(3,5.5),random.uniform(3,6),a),z,z+random.uniform(2.8,3.8),dict(SOL,al=.13))
    if h>17 and y<1965 and rn<.62 and WT<420:
        p=dans(.55)
        if dedans(p,R):
            WT+=1;r=random.uniform(1.5,2.1);b=z+random.uniform(2.6,5);hh=random.uniform(3,3.9)
            for q in range(4):prism(poly(p[0]+r*.7*math.cos(q*pi/2+.7),p[1]+r*.7*math.sin(q*pi/2+.7),.11,4),z,b,dict(SOL,al=.06),0)
            prism(poly(*p,r,14),b,b+hh,dict(SOL,al=.11),1,poly(*p,r*.94,14));prism(poly(*p,r*1.06,14),b+hh,b+hh+1.3,dict(SOL,al=.09),1,poly(*p,.12,14))
print('facettes',len(PT),'châteaux d’eau',WT,'%.0fs'%(time.time()-t0),flush=True)
# New Jersey, au loin : pas de données, un tapis bas et quelques tours
NJ=[(-74.030,40.80),(-74.012,40.785),(-74.020,40.752),(-74.029,40.727),(-74.0325,40.715),(-74.038,40.706),(-74.053,40.694),(-74.074,40.676),(-74.088,40.655),(-74.14,40.646),(-74.34,40.62),(-74.34,40.95),(-73.95,40.95)]
njp=[xy(*p) for p in NJ]
for i in range(2600):
    lo=-74.03-abs(random.gauss(0,.045));la=random.uniform(40.655,40.79);p=xy(lo,la)
    if not dedans(p,njp):continue
    q=math.exp(-((lo+74.037)/.008)**2-((la-40.720)/.012)**2);h=random.uniform(7,18)+q*random.uniform(20,170)*(random.random()<.5);rn=random.random();w=random.uniform(14,34);prism(rect(*p,w,w*random.uniform(.5,1),random.random()*3),Z0,Z0+h,style(h,'2005' if h>60 else '1930',w*w,1,rn))
# ---------------- maillage ----------------
def mesh(name,V,LI,PT,UV,MI,AT,mats):
    d=bpy.data.meshes.new(name);d.vertices.add(len(V));d.vertices.foreach_set('co',np.array(V,np.float32).ravel());d.loops.add(len(LI));d.loops.foreach_set('vertex_index',np.array(LI,np.int32));d.polygons.add(len(PT));st=np.concatenate([[0],np.cumsum(PT)[:-1]]);d.polygons.foreach_set('loop_start',st.astype(np.int32));d.polygons.foreach_set('material_index',np.array(MI,np.int32))
    u=d.uv_layers.new(name='uv');u.data.foreach_set('uv',np.array(UV,np.float32).ravel())
    for k,v in AT.items():a=d.attributes.new(k,'FLOAT','FACE');a.data.foreach_set('value',np.array(v,np.float32))
    for m in mats:d.materials.append(m)
    d.update(calc_edges=True);d.validate();o=bpy.data.objects.new(name,d);COL.objects.link(o);return o
class G:
    def __init__(s,n):
        s.m=bpy.data.materials.new(n);s.m.use_nodes=True;s.N=s.m.node_tree.nodes;s.L=s.m.node_tree.links;s.N.clear();s.o=s.N.new('ShaderNodeOutputMaterial')
    def l(s,a,b):
        if isinstance(a,(int,float)):b.default_value=a
        elif isinstance(a,tuple):b.default_value=a if len(a)==len(b.default_value) else (*a,1)
        else:s.L.new(a,b)
    def ma(s,op,*v,cl=False):
        n=s.N.new('ShaderNodeMath');n.operation=op;n.use_clamp=cl
        for i,x in enumerate(v):s.l(x,n.inputs[i])
        return n.outputs[0]
    def at(s,k):n=s.N.new('ShaderNodeAttribute');n.attribute_name=k;return n.outputs['Fac']
    def uv(s):n=s.N.new('ShaderNodeUVMap');n.uv_map='uv';x=s.N.new('ShaderNodeSeparateXYZ');s.L.new(n.outputs[0],x.inputs[0]);return x.outputs[0],x.outputs[1]
    def xyz(s,a,b,c=0.):n=s.N.new('ShaderNodeCombineXYZ');s.l(a,n.inputs[0]);s.l(b,n.inputs[1]);s.l(c,n.inputs[2]);return n.outputs[0]
    def wn(s,v,w=None):
        n=s.N.new('ShaderNodeTexWhiteNoise');n.noise_dimensions='4D' if w is not None else '3D';s.L.new(v,n.inputs['Vector'])
        if w is not None:s.l(w,n.inputs['W'])
        return n.outputs['Value'],n.outputs['Color']
    def mix(s,f,a,b,t='MIX'):
        n=s.N.new('ShaderNodeMix');n.data_type='RGBA';n.blend_type=t;s.l(f,n.inputs[0]);s.l(a,n.inputs[6]);s.l(b,n.inputs[7]);return n.outputs[2]
    def em(s,c,k):n=s.N.new('ShaderNodeEmission');s.l(c,n.inputs[0]);s.l(k,n.inputs[1]);return n.outputs[0]
    def add(s,a,b):n=s.N.new('ShaderNodeAddShader');s.L.new(a,n.inputs[0]);s.L.new(b,n.inputs[1]);return n.outputs[0]
    def bs(s,c,r,sp=.5,me=0.):n=s.N.new('ShaderNodeBsdfPrincipled');s.l(c,n.inputs['Base Color']);s.l(r,n.inputs['Roughness']);s.l(me,n.inputs['Metallic']);n.inputs['Specular IOR Level'].default_value=sp;return n.outputs[0]
    def fin(s,sh,ems='NONE'):s.L.new(sh,s.o.inputs[0]);s.m.cycles.emission_sampling=ems;return s.m
AUBE='aube' in A
def facade():
    g=G('facade');m=g.ma;u,v=g.uv();rn,wu,fh,pl,gw,gh,ct,al,gl,he,cr=(g.at(k) for k in('rnd','wu','fh','pl','gw','gh','ct','al','gl','he','cr'))
    cu,cv=m('DIVIDE',u,wu),m('DIVIDE',v,fh);iu,iv=m('FLOOR',cu),m('FLOOR',cv);fu,fv=m('FRACT',cu),m('FRACT',cv);R=m('MULTIPLY',rn,997.)
    w=m('MULTIPLY',m('LESS_THAN',m('ABSOLUTE',m('SUBTRACT',fu,.5)),m('MULTIPLY',gw,.5)),m('LESS_THAN',m('ABSOLUTE',m('SUBTRACT',fv,.54)),m('MULTIPLY',gh,.5)))
    n1,c1=g.wn(g.xyz(iu,iv,R));nf,cf=g.wn(g.xyz(iv,R,3.));sx=g.N.new('ShaderNodeSeparateColor');g.L.new(c1,sx.inputs[0]);a_,b_,c_=sx.outputs
    # bureaux : par plateaux entiers ; logements : fenêtre par fenêtre
    pa=m('MULTIPLY',pl,m('ADD',m('MULTIPLY',m('LESS_THAN',nf,.34),m('MULTIPLY',gl,2.0)),m('SUBTRACT',1.,m('MULTIPLY',gl,.62))));rz=m('LESS_THAN',v,4.6)
    li=m('MAXIMUM',m('LESS_THAN',n1,pa),m('MULTIPLY',rz,m('LESS_THAN',n1,.62)))
    br=m('MULTIPLY',m('ADD',.10,m('MULTIPLY',m('POWER',a_,3.2),2.4)),m('ADD',.45,m('MULTIPLY',g.wn(g.xyz(iv,R,9.))[0],.9)));grad=m('ADD',.62,m('MULTIPLY',fv,.7))
    k=m('MULTIPLY',m('MULTIPLY',m('MULTIPLY',w,li),br),grad);tc=m('ADD',m('ADD',ct,m('MULTIPLY',m('SUBTRACT',rn,.5),.36)),m('MULTIPLY',m('SUBTRACT',b_,.5),.42),cl=True)
    col=g.mix(m('MULTIPLY',tc,2.,cl=True),(1,.47,.17),(1,.74,.46));col=g.mix(m('SUBTRACT',m('MULTIPLY',tc,2.),1.,cl=True),col,(.58,.88,.92))
    # couronnes éclairées et lueur de la rue au pied
    cc=g.mix(ct,(1,.55,.22),(.92,.96,1.))
    wall=g.mix(rn,(1,.80,.66),(.88,.91,1.));al2=m('MULTIPLY',al,2.1 if AUBE else 1.2);wall=g.mix(1.,wall,g.xyz(al2,al2,al2),'MULTIPLY')
    base=g.mix(w,wall,(.012,.014,.018));rough=m('SUBTRACT',.85,m('MULTIPLY',w,.77))
    sh=g.bs(base,rough,.55);e=g.em(col,m('MULTIPLY',k,1.6 if not AUBE else .5));e2=g.em(cc,m('MULTIPLY',cr,m('MULTIPLY',m('ADD',.10,m('MULTIPLY',m('SUBTRACT',1.,w),.34)),.4 if AUBE else 1.)));return g.fin(g.add(g.add(sh,e),e2))
def toit():
    g=G('toit');m=g.ma;rn,al=g.at('rnd'),g.at('al');u,v=g.uv();t=g.N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=.35;g.L.new(g.xyz(u,v,rn),t.inputs['Vector']);c=g.mix(rn,(.045,.043,.042),(.17,.165,.16));c=g.mix(m('MULTIPLY',t.outputs[0],.6),c,(.05,.05,.055))
    return g.fin(g.bs(c,.9,.3))
FA,TO=facade(),toit();mesh('ville',V,LI,PT,UV,MI,AT,[FA,TO]);del V,LI,PT,UV,MI
# ---------------- sol, eau ----------------
def ngon(name,P,z,m):
    d=bpy.data.meshes.new(name);d.from_pydata([(p[0],p[1],z) for p in P],[],[tuple(range(len(P)))]);d.materials.append(m);o=bpy.data.objects.new(name,d);COL.objects.link(o);return o
g=G('terre');t=g.N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=.02;tc=g.N.new('ShaderNodeTexCoord');g.L.new(tc.outputs['Object'],t.inputs['Vector']);TE=g.fin(g.bs(g.mix(t.outputs[0],(.016,.019,.014),(.05,.048,.045)),.95,.2))
for x in json.load(open(D+'boro.json')):
    for pg in x['the_geom']['coordinates']:
        r=ring([xy(*p) for p in pg[0]][::1])
        if r and r[1]>1500 and min(math.hypot(*p) for p in r[0])<26000:ngon('terre',r[0],Z0-.4,TE)
ngon('terre-nj',njp,Z0-.4,TE)
g=G('eau');tc=g.N.new('ShaderNodeTexCoord');mp=g.N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,1);g.L.new(tc.outputs['Object'],mp.inputs[0]);n1=g.N.new('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=.045;n1.inputs['Detail'].default_value=5;n1.inputs['Roughness'].default_value=.62;g.L.new(mp.outputs[0],n1.inputs['Vector']);n2=g.N.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=.0045;n2.inputs['Detail'].default_value=3;g.L.new(mp.outputs[0],n2.inputs['Vector'])
bp=g.N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.36;bp.inputs['Distance'].default_value=1.2;g.L.new(n1.outputs[0],bp.inputs['Height']);p=g.N.new('ShaderNodeBsdfPrincipled');p.inputs['Base Color'].default_value=(.006,.013,.018,1);g.l(g.ma('ADD',.05,g.ma('MULTIPLY',n2.outputs[0],.14)),p.inputs['Roughness']);p.inputs['IOR'].default_value=1.33 if AUBE else 1.75;g.L.new(bp.outputs[0],p.inputs['Normal']);EA=g.fin(p.outputs[0])
ngon('eau',[(-60000,-60000),(60000,-60000),(60000,60000),(-60000,60000)],0,EA)
# ---------------- rues ----------------
V=[];LI=[];PT=[];UV=[];MI=[];nv=0;AT={'rnd':[],'bu':[],'wi':[],'or':[]}
CH=[]
def ruban(P,w,z,at,mi=0):
    if at.get('bu',0)>.3:CH.append(([(round(p[0],1),round(p[1],1),round(z(p) if callable(z) else z,1)) for p in P],round(w,1),at['bu']))
    s=0.
    for i in range(len(P)-1):
        a,b=P[i],P[i+1];L=math.hypot(b[0]-a[0],b[1]-a[1])
        if L<.5:continue
        nx,ny=-(b[1]-a[1])/L*w/2,(b[0]-a[0])/L*w/2;za,zb=(z(a) if callable(z) else z),(z(b) if callable(z) else z);face([(a[0]-nx,a[1]-ny,za),(b[0]-nx,b[1]-ny,zb),(b[0]+nx,b[1]+ny,zb),(a[0]+nx,a[1]+ny,za)],[(s,0),(s+L,0),(s+L,1),(s,1)],at,mi);s+=L
PONT=('BROOKLYN BRG','MANHATTAN BRG')
for x in json.load(open(D+'st.json')):
    n=x.get('full_street_name','');ty=x.get('rw_type','1')
    if ty in('6','10','14','5','7','8') or any(k in n for k in PONT) or 'BIKE' in n or 'PED' in n or 'BROOKLYN BRIDGE' in n:continue
    try:w=max(7,min(26,float(x.get('streetwidth') or 32)*.3048+3))
    except Exception:w=11
    av='AVE' in n or 'BROADWAY' in n or 'ST'==n[-2:] and w>15 or 'BLVD' in n;hw=ty in('2','3','9')
    for l in x['the_geom']['coordinates']:ruban([xy(*p) for p in l],w,Z0+(.25 if ty!='3' else 14)+(6 if 'BROOKLYN QUEENS' in n and 0 else 0),dict(rnd=random.random(),bu=.62 if hw else .34 if av else .13,wi=w,**{'or':1. if hw else random.random()*.8}))
g=G('rue');m=g.ma;s_,t_=g.uv();rn,bu,wi,oo=g.at('rnd'),g.at('bu'),g.at('wi'),g.at('or')
la=m('FRACT',m('ADD',m('DIVIDE',s_,29.),rn));dx=m('MULTIPLY',m('SUBTRACT',la,.5),29.);sd=m('MULTIPLY',m('SUBTRACT',t_,.5),wi);
pool=m('EXPONENT',m('MULTIPLY',m('ADD',m('POWER',m('DIVIDE',dx,8.),2.),m('POWER',m('DIVIDE',m('SUBTRACT',m('ABSOLUTE',sd),m('MULTIPLY',wi,.36)),5.),2.)),-1.))
lamp=g.em(g.mix(oo,(1,.70,.42),(1,.44,.14)),m('ADD',m('MULTIPLY',pool,.40 if not AUBE else .16),.035))
# circulation : phares blancs d’un côté, feux rouges de l’autre
lane=m('FLOOR',m('DIVIDE',sd,3.1));cs=m('FLOOR',m('DIVIDE',s_,8.5));cf=m('MULTIPLY',m('FRACT',m('DIVIDE',s_,8.5)),8.5);lf=m('MULTIPLY',m('FRACT',m('DIVIDE',sd,3.1)),3.1);nn,nc=g.wn(g.xyz(cs,lane,m('MULTIPLY',rn,991.)));inl=m('LESS_THAN',m('ABSOLUTE',sd),m('SUBTRACT',m('MULTIPLY',wi,.5),1.6));car=m('MULTIPLY',m('LESS_THAN',nn,bu),inl)
hd=m('MULTIPLY',m('LESS_THAN',m('ABSOLUTE',m('SUBTRACT',cf,1.2)),.55),m('LESS_THAN',m('ABSOLUTE',m('SUBTRACT',m('ABSOLUTE',m('SUBTRACT',lf,1.55)),.62)),.34));beam=m('MULTIPLY',m('EXPONENT',m('MULTIPLY',cf,-.32)),m('LESS_THAN',m('ABSOLUTE',m('SUBTRACT',lf,1.55)),1.1));way=m('GREATER_THAN',sd,0.)
c1=g.em((1,.93,.80),m('MULTIPLY',m('MULTIPLY',car,way),m('ADD',m('MULTIPLY',hd,15.),m('MULTIPLY',beam,.35))));c2=g.em((1,.035,.012),m('MULTIPLY',m('MULTIPLY',car,m('SUBTRACT',1.,way)),m('ADD',m('MULTIPLY',hd,7.),m('MULTIPLY',beam,.05))))
if AUBE:pass
RU=g.fin(g.add(g.add(g.bs((.028,.028,.030),.55,.5),lamp),g.add(c1,c2)),'FRONT')
RUE=(V,LI,PT,UV,MI,AT)
exec(open(D+'ponts.py').read())
mesh('rues',V,LI,PT,UV,MI,AT,[RU]);print('rues',len(PT),'%.0fs'%(time.time()-t0),flush=True)
# ---------------- ciel, rendu ----------------
if 'liste' in A:
    T=[]
    for R,ar,h,g_,y in B:
        c=cen(R);d=math.hypot(*c)
        if d>300 and h>22 and d<9000:T.append((round(c[0]),round(c[1]),round(h+g_),round(math.sqrt(ar))))
    json.dump(dict(ch=CH,bat=T),open(D+'liste.json','w'));print('liste',len(CH),len(T));sys.exit()
exec(open(D+'ciel.py').read())
if __name__=='__main__' and 'out' in A:
    import importlib.util as u_
    c=bpy.data.cameras.new('p');co=bpy.data.objects.new('p',c);COL.objects.link(co);S.camera=co;co.location=(0,0,float(A.get('z',196)));c.clip_end=80000;c.clip_start=1;W_=int(A.get('w',1200))
    if 'persp' in A:
        an,ra,yaw,ti=(float(q) for q in A['persp'].split(','));c.angle=math.radians(an);c.sensor_fit='HORIZONTAL';co.rotation_euler=(pi/2+math.radians(ti),0,-math.radians(yaw));H_=int(W_*ra)
    else:
        a0,a1=(float(q) for q in A.get('lon','-180,180').split(','));b0,b1=(float(q) for q in A.get('lat','-70,30').split(','));c.type='PANO';c.panorama_type='EQUIRECTANGULAR';c.longitude_min,c.longitude_max,c.latitude_min,c.latitude_max=(math.radians(q) for q in(a0,a1,b0,b1));co.rotation_euler=(pi/2,0,0);H_=round(W_*(b1-b0)/(a1-a0))
    if 'part' in A:
        k_,n_=int(A['part']),int(A['parts']);px=(a1-a0)/W_;x0_,x1_=W_*k_//n_-160,W_*(k_+1)//n_+160;c.longitude_min,c.longitude_max=math.radians(a0+x0_*px),math.radians(a0+x1_*px);W_=x1_-x0_
    S.render.engine='CYCLES';Y=S.cycles;Y.samples=int(A.get('spp',24));Y.use_adaptive_sampling=False;Y.use_denoising=False;Y.max_bounces=4;Y.diffuse_bounces=2;Y.glossy_bounces=3;Y.transmission_bounces=0;Y.sample_clamp_indirect=6;Y.use_light_tree=True;Y.caustics_reflective=False;Y.filter_width=1.2
    vl=bpy.context.view_layer;vl.use_pass_z=True;vl.cycles.denoising_store_passes=True;S.render.film_transparent=True;S.render.resolution_x=W_;S.render.resolution_y=H_;S.render.resolution_percentage=100;im=S.render.image_settings
    try:im.media_type='MULTI_LAYER_IMAGE'
    except Exception:pass
    im.file_format='OPEN_EXR_MULTILAYER';im.color_depth='32';im.exr_codec='ZIP';S.render.filepath=A['out'];t1=time.time();bpy.ops.render.render(write_still=True);print('RENDU',W_,H_,'%.0fs'%(time.time()-t1),'total %.0fs'%(time.time()-t0),flush=True)
