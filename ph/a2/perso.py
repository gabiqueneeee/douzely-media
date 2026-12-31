# perso.py : les gens de la maison en mouvement : 8 poses × 5 directions par planche
import sys,os,time,json
ARG=sys.argv[1:];sys.argv=['x','cam=l','pass=all'];D='/root/ph/a2/'
exec(open(D+'base.py').read());import numpy as np
from PIL import Image as PI,ImageDraw as PD,ImageFont as PF
exec(open(D+'objets.py').read());exec(open(D+'gens.py').read());R_=math.radians
G=globals()
if 'CRI' not in G:CRI=mat('cri',(1,1,1),.02,trans=1)
if 'CHR' not in G:CHR=mat('chr',(.8,.8,.82),.12,1)
COLR=(.13,.005,.016)
if any(a.startswith('dame') for a in ARG):COLR=(.012,.016,.040)
DO={}
for s_,g_ in(('L',1),('R',-1)):
    for f_ in range(2,6):
        for j_ in(1,2,3):DO['finger%d-%d.%s'%(f_,j_,s_)]=(0,g_*(14+3*f_ if j_==1 else 26),0)
def jambes(p,pas=25,fem=0):
    A={};ph=2*pi*p
    for s,sg,d in(('L',1,0),('R',-1,pi)):
        f=ph+d;th=pas*math.sin(f)+3;kn=7+50*max(0,math.cos(f))**1.5;x=(.030 if not fem else .004)
        A['upperleg01.'+s]=(sg*x,-math.sin(R_(th)),-math.cos(R_(th)));lo=th-kn;A['lowerleg01.'+s]=(sg*(.012 if not fem else -.02),-math.sin(R_(lo)),-math.cos(R_(lo)));ft=max(-55,min(14,lo*.75-2+10*max(0,math.sin(f))));A['foot.'+s]=(sg*.08,-math.cos(R_(ft-18)),math.sin(R_(ft-18)))
    return A
def bras(p,amp=19,x=.13):
    A={};ph=2*pi*p
    for s,sg,d in(('L',1,0),('R',-1,pi)):f=ph+d;ar=-amp*math.sin(f)+2;el=14+12*max(0,-math.sin(f));A['upperarm01.'+s]=(sg*x,-math.sin(R_(ar)),-math.cos(R_(ar)));A['lowerarm01.'+s]=(sg*.03,-math.sin(R_(ar+el)),-math.cos(R_(ar+el)));A['wrist.'+s]=(-sg*.02,-math.sin(R_(ar+el+6)),-math.cos(R_(ar+el+6)))
    return A
def bal(p,k=4):ph=2*pi*p;return{'spine03':(1.5,k*math.sin(ph),0),'neck01':(0,-k*.5*math.sin(ph),0),'head':(1,-k*.5*math.sin(ph),0)}
DEV=lambda y=-.95,z=.04,x=.30:{'upperarm01.L':(.24,-.10,-.97),'lowerarm01.L':(-x,y,z),'wrist.L':(-x,y,z+.02),'upperarm01.R':(-.24,-.10,-.97),'lowerarm01.R':(x,y,z),'wrist.R':(x,y,z+.02)}
def robe(A,R,extra=None):
    Rr={**DO,**R}
    E,O,I=personne('epouse',0,0,0,0,FEM+[('mouth-corner-puller',.25)],_mtx('peau-e',FV+'peau-f.png',False,.42,sss=True),[('robe',_mtx('robe-e',FV+'robe.png',False,.30,sheen=.5),dict(cache=1,ep=.0015)),(os.environ.get('CHF','queue'),_mtx('ch-e',FV+os.environ.get('CHF','queue')+'.png',True,.40,tint=(.62,.40,.26)),{})]+_yeux(),A,Rr)
    for m in bpy.data.materials:
        if m.name.startswith('robe-e'):P=m.node_tree.nodes['Principled BSDF'];[m.node_tree.links.remove(l) for l in list(P.inputs['Base Color'].links)];P.inputs['Base Color'].default_value=(*COLR,1);P.inputs['Roughness'].default_value=.33;P.inputs['Coat Weight'].default_value=.15
    # la longue jupe de satin : elle enveloppe les hanches et les jambes, puis tombe jusqu'au sol
    PT=[]
    for o in E.children:
        if o.type=='MESH' and o.name.split('.')[0] in('gens-peau','gens-robe'):q=np.zeros(len(o.data.vertices)*3,np.float32);o.data.vertices.foreach_get('co',q);rp=np.zeros(len(o.data.vertices)*3,np.float32);o.data.attributes['rep'].data.foreach_get('vector',rp);rp=rp.reshape(-1,3);PT.append(q.reshape(-1,3)[(np.abs(rp[:,0])<.21)&(rp[:,2]<I['HD']['upperleg01.L'][2]+.175)])
    PT=np.concatenate(PT);wp=(I['pt']('upperleg01.L',0)+I['pt']('upperleg01.R',0))/2;zt=float(wp[2])+.150;hd_=I['pt']('spine05',0.);NA,NZ=72,46;Zs=np.linspace(zt,.045,NZ);AN=np.linspace(0,2*pi,NA,endpoint=False);U=np.stack([np.cos(AN),np.sin(AN)],1);SU=[];CX=[]
    ar=np.abs(PT[:,0]-wp[0])<.34
    for z in Zs:
        m=(np.abs(PT[:,2]-z)<.030)&ar;P=PT[m][:,:2] if m.sum()>8 else None
        if P is None:SU.append(SU[-1]);CX.append(CX[-1]);continue
        c=(P.max(0)+P.min(0))/2;SU.append(((P-c)@U.T).max(0));CX.append(c)
    SU=np.array(SU);CX=np.array(CX)
    from scipy.ndimage import gaussian_filter1d as GF1
    # tout est ramené à un axe commun qui glisse doucement
    ax=GF1(CX,5,axis=0);SU=SU+((CX-ax)[:,None,:]*U[None]).sum(2)
    for i in range(1,NZ):SU[i]=np.maximum(SU[i],SU[i-1]-.0022+(.0046 if i>NZ*.40 else -.0010))
    SU=GF1(GF1(SU,1.6,axis=0),1.4,axis=1,mode='wrap')+.006
    v=[]
    for i,z in enumerate(Zs):
        k=i/(NZ-1);pl=.010*max(0,k-.25)*(1+.6*k)
        for j,a_ in enumerate(AN):r=SU[i,j]*(1 if True else 1)+pl*(math.sin(a_*9+k*2)+.5*math.sin(a_*17+1));# support -> rayon approché
        th=AN;h=SU[i]+pl*(np.sin(th*9+k*2)+.5*np.sin(th*17+1));dh=(np.roll(h,-1)-np.roll(h,1))/(2*(th[1]-th[0]));xy=np.stack([h*np.cos(th)-dh*np.sin(th),h*np.sin(th)+dh*np.cos(th)],1)+ax[i];v+=[(float(x),float(y),float(z)) for x,y in xy]
    f=[(i*NA+j,i*NA+(j+1)%NA,(i+1)*NA+(j+1)%NA,(i+1)*NA+j) for i in range(NZ-1) for j in range(NA)];d=bpy.data.meshes.new('jupe-s');d.from_pydata(v,[],f)
    for p in d.polygons:p.use_smooth=True
    MS=bpy.data.materials.get('satin') or mat('satin',tuple(COLR),.27,sheen=.25,coat=.25);d.materials.append(MS);o=obj('jupe-s',d);o.parent=E;q=o.modifiers.new('s','SUBSURF');q.levels=q.render_levels=1;q=o.modifiers.new('e','SOLIDIFY');q.thickness=.003
    for m in bpy.data.materials:
        if m.name.startswith('robe-e'):P=m.node_tree.nodes['Principled BSDF'];P.inputs['Base Color'].default_value=(*COLR,1);P.inputs['Roughness'].default_value=.27
    E.scale=(.94,.94,.98);return E,O,I
JF={'upperleg01.L':(-.01,-.02,-1),'upperleg01.R':(.03,.02,-1),'lowerleg01.L':(-.015,.02,-1),'lowerleg01.R':(.02,.05,-1)}
def main(I,s,t=1.):return Vector(I['pt']('wrist.'+s,t))
def bois(n,a,b,r0,r1,m,E):
    a,b=Vector(a),Vector(b);d=b-a;o=lathe(n,[(0,0),(r0,0),(r1,d.length),(0,d.length)],m,(0,0,0),14);o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y');o.location=a;o.parent=E;return o
QB=mat('queue-b',(.42,.23,.09),.3,coat=.6);QN=mat('queue-n',(.03,.012,.006),.3,coat=.6);LAM=mat('lame',(.8,.8,.82),.15,1);PLU=mat('plume',(.42,.38,.33),1,sheen=1);LINB=mat('lin-bl',(.82,.80,.76),.9,sheen=.4);BOL=mat('bois-l',(.45,.26,.12),.6)
def linge(E,I,h,w0=None,bas=1.):
    a,b=main(I,'L',1.6),main(I,'R',1.6);o=surf('linge',lambda i,j:(b.x+(a.x-b.x)*i*1.0+.02*math.sin(j*5+i*9)*j,(a.y+(b.y-a.y)*(1-i))-.012+.016*math.sin(i*14+j*3)*(.3+j),(b.z+(a.z-b.z)*i)-.02*math.sin(pi*i)-h*j),30,24,LINB);o.parent=E;q=o.modifiers.new('s','SOLIDIFY');q.thickness=.003
def assiette(E,I):
    p=(main(I,'L',1.4)+main(I,'R',1.4))/2;PO=mat('porc',(.82,.81,.78),.15,coat=.8);o=lathe('ass',[(0,.004),(.085,.004),(.135,.020),(.138,.022),(.09,0),(0,0)],PO,(0,0,0),48);o.parent=E;o.location=(p.x,p.y-.05,p.z+.02);c=lathe('clo',[(.118,.0),(.114,.05),(.085,.10),(.03,.125),(0,.127)],LAM,(0,0,0),48);c.parent=E;c.location=(p.x,p.y-.05,p.z+.040);k=lathe('clob',[(0,0),(.008,0),(.014,.018),(0,.026)],LAM,(0,0,0),16);k.parent=E;k.location=(p.x,p.y-.05,p.z+.166)
def chef(k):
    if k[0]=='m':p=int(k[1])/8;cuisinier(0,0,0,0,{**jambes(p,22),**bras(p,15,.20)},{**DO,**bal(p,3),'neck01':(1,0,0)})
    elif k[0]=='p':p=int(k[1])/8;E,I=cuisinier(0,0,0,0,{**jambes(p,18),**DEV()},{**DO,**bal(p,1),'neck01':(1,0,0),'head':(3,0,0)});assiette(E,I)
    elif k=='a0':cuisinier(0,0,0,0,{**JAMB,'upperarm01.L':(.22,.12,-.97),'lowerarm01.L':(-.40,-.42,-.80),'wrist.L':(-.72,-.45,-.52),'upperarm01.R':(-.22,.12,-.97),'lowerarm01.R':(.40,-.42,-.80),'wrist.R':(.72,-.42,-.55)},{**DO,'neck01':(0,0,0),'head':(1,0,0)})
    elif k in('a1','a2','a3'):
        z={'a1':-.42,'a2':-.18,'a3':-.34}[k];E,I=cuisinier(0,0,0,0,{**JAMB,'upperarm01.L':(.30,-.28,-.92),'lowerarm01.L':(-.36,-.88,-.34),'wrist.L':(-.30,-.86,-.42),'upperarm01.R':(-.30,-.20,-.93),'lowerarm01.R':(.16,-.93,z),'wrist.R':(.10,-.93,z-.02)},{**DO,'spine03':(7,0,0),'neck01':(14,0,0),'head':(16,0,0)});q=main(I,'R',1.3);bois('manche',q+Vector((0,.03,.0)),q+Vector((.01,-.09,-.005)),.011,.011,QN,E);o=box('lame',-.0012,.0012,-.20,0,-.040,.004,LAM);o.parent=E;o.location=q+Vector((.01,-.09,-.004))
    elif k in('a4','a5','a6'):
        a=2*pi*int(k[1])/3;E,I=cuisinier(0,0,0,0,{**JAMB,'upperarm01.L':(.34,-.10,-.94),'lowerarm01.L':(-.20,-.95,-.22),'wrist.L':(-.20,-.95,-.24),'upperarm01.R':(-.36,-.34+.06*math.sin(a),-.88),'lowerarm01.R':(.10+.16*math.cos(a),-.95,-.12+.05*math.sin(a)),'wrist.R':(.05,-.92,-.30)},{**DO,'spine03':(4,0,0),'neck01':(10,0,0),'head':(13,0,-6)});q=main(I,'R',1.3);bois('cuil',q+Vector((-.02,.05,.10)),q+Vector((.03,-.09,-.17)),.007,.011,BOL,E)
    elif k=='a7':E,I=cuisinier(0,0,0,0,{**JAMB,**DEV()},{**DO,'neck01':(2,0,0),'head':(4,0,0)});assiette(E,I)
def rose(k):
    P0={'upperarm01.L':(.17,.03,-.98),'lowerarm01.L':(-.62,-.60,-.50),'wrist.L':(-.88,-.34,-.32),'upperarm01.R':(-.17,.03,-.98),'lowerarm01.R':(.62,-.60,-.50),'wrist.R':(.88,-.30,-.36)}
    if k[0]=='m':p=int(k[1])/8;gouvernante(0,0,0,0,{**jambes(p,18,1),**bras(p,13,.15)},{**DO,**bal(p,3),'neck01':(1,0,0)},False)
    elif k[0]=='p':p=int(k[1])/8;gouvernante(0,0,0,0,{**jambes(p,16,1)},{**DO,**bal(p,1.5),'neck01':(1,0,0)},True)
    elif k=='a0':gouvernante(0,0,0,0,P0,{**DO,'neck01':(1,0,0),'head':(3,0,0)},False)
    elif k=='a1':E,I=gouvernante(0,0,0,0,{'upperarm01.L':(.30,-.62,-.72),'lowerarm01.L':(.02,-.80,.58),'wrist.L':(-.05,-.85,.45),'upperarm01.R':(-.30,-.62,-.72),'lowerarm01.R':(-.02,-.80,.58),'wrist.R':(.05,-.85,.45)},{**DO,'neck01':(3,0,0),'head':(4,0,0)},False);linge(E,I,.62)
    elif k=='a2':E,I=gouvernante(0,0,0,0,{'upperarm01.L':(.22,-.45,-.86),'lowerarm01.L':(-.20,-.90,.26),'wrist.L':(-.25,-.92,.2),'upperarm01.R':(-.22,-.45,-.86),'lowerarm01.R':(.20,-.90,.26),'wrist.R':(.25,-.92,.2)},{**DO,'neck01':(7,0,0),'head':(9,0,0)},False);linge(E,I,.34)
    elif k=='a3':E,I=gouvernante(0,0,0,0,{**DEV(-.90,-.18,.34)},{**DO,'spine03':(4,0,0),'neck01':(12,0,0),'head':(14,0,0)},False);linge(E,I,.17)
    elif k=='a4':gouvernante(0,0,0,0,{**DEV(-.84,-.46,.26)},{**DO,'spine03':(12,0,0),'spine02':(6,0,0),'neck01':(10,0,0),'head':(12,0,0)},False)
    else:
        a={'a5':-.5,'a6':0.,'a7':.5}[k];E,I=gouvernante(0,0,0,0,{**P0,'upperarm01.R':(-.42+a*.2,-.74,.10),'lowerarm01.R':(.12+a*.8,-.76,.60),'wrist.R':(.1+a,-.6,.7)},{**DO,'neck01':(-6,0,0),'head':(-8,0,a*14)},False);q=main(I,'R',1.4);d=Vector((.1+a*1.2,-.45,.8)).normalized();bois('mdu',q-d*.06,q+d*.16,.006,.006,QN,E);bois('plu',q+d*.15,q+d*.36,.016,.05,PLU,E)
def elle(k):
    HA={'upperarm01.R':(-.52,.16,-.84),'lowerarm01.R':(.56,-.34,-.75),'wrist.R':(.72,-.45,-.52)}
    if k[0]=='m':p=int(k[1])/8;robe({**jambes(p,20,1),**bras(p,14,.12)},{**bal(p,5),'neck01':(0,0,0)})
    elif k=='a0':robe({**JF,**HA,'upperarm01.L':(.13,.05,-.99),'lowerarm01.L':(.02,-.16,-.98),'wrist.L':(0,-.15,-.98)},{'spine05':(0,4,0),'spine03':(0,-4,0),'neck01':(0,-2,0),'head':(2,-3,6)})
    elif k=='a1':robe({**JF,'upperarm01.L':(.10,-.10,-.98),'lowerarm01.L':(-.72,-.62,-.25),'wrist.L':(-.90,-.40,.05),'upperarm01.R':(-.10,-.10,-.98),'lowerarm01.R':(.62,-.68,-.36),'wrist.R':(.90,-.30,-.2)},{'spine05':(0,-3,0),'spine03':(0,3,0),'neck01':(0,2,0),'head':(3,4,-6)})
    elif k=='a2':E,O,I=robe({**JF,'upperarm01.L':(.13,.05,-.99),'lowerarm01.L':(.02,-.16,-.98),'wrist.L':(0,-.15,-.98),'upperarm01.R':(-.36,-.42,-.82),'lowerarm01.R':(-.10,-.80,.56),'wrist.R':(.0,-.7,.6)},{'spine05':(0,3,0),'spine03':(0,-3,0),'head':(2,0,5)});q=main(I,'R',1.4);bois('q1',(q.x,q.y,.01),(q.x,q.y,.72),.014,.011,QN,E);bois('q2',(q.x,q.y,.72),(q.x,q.y,1.46),.011,.006,QB,E)
    elif k in('a3','a4'):# penchée sur la table, la queue en main ; la queue elle-même est dessinée par le jeu
        t=0 if k=='a3' else 1;robe({'upperleg01.L':(.02,-.42,-.90),'lowerleg01.L':(.0,.16,-.98),'upperleg01.R':(-.08,.14,-.98),'lowerleg01.R':(-.02,.20,-.98),'upperarm01.L':(.10,-.93,-.30),'lowerarm01.L':(-.05,-.97,-.20),'wrist.L':(-.05,-.98,-.12),'upperarm01.R':(-.30,.62,.30),'lowerarm01.R':(.05,-.10-.28*t,-.97),'wrist.R':(.05,-.10-.28*t,-.97)},{'spine05':(28,0,0),'spine04':(16,0,0),'spine03':(12,0,0),'spine02':(6,0,0),'neck01':(-20,0,0),'neck02':(-12,0,0),'head':(-22,0,0)})
    elif k in('a5','a6'):
        s=1 if k=='a5' else -1;robe({'upperleg01.L':(.05*s,-.05,-1),'upperleg01.R':(.05*s,.03,-1),'lowerleg01.L':(-.05,.06,-1),'lowerleg01.R':(.04,.05,-1),'upperarm01.L':(.42,-.42,-.52+.18*s),'lowerarm01.L':(-.10,-.55,.75),'wrist.L':(-.15,-.4,.85),'upperarm01.R':(-.42,-.42,-.52-.18*s),'lowerarm01.R':(.10,-.55,.75),'wrist.R':(.15,-.4,.85)},{'spine05':(0,7*s,4*s),'spine03':(0,-6*s,3*s),'neck01':(0,-3*s,0),'head':(0,-5*s,6*s)})
    elif k=='a7':robe({**JF,'upperarm01.L':(.13,.02,-.99),'lowerarm01.L':(-.30,-.40,-.85),'wrist.L':(-.4,-.4,-.8),'upperarm01.R':(-.30,-.52,-.70),'lowerarm01.R':(.30,-.30,.86),'wrist.R':(.42,.10,.85)},{'spine03':(-3,0,0),'neck01':(-4,3,0),'head':(-7,6,-5)})
def gars(k):p=int(k[1])/8;concierge(0,0,0,0,'ch4',{**jambes(p,23),**bras(p,17,.18)},{**DO,**bal(p,3),'neck01':(1,0,0)})
def dame(k):elle(k)
S.render.engine='CYCLES';S.cycles.samples=int(os.environ.get('SPP','30'));S.cycles.use_denoising=True;S.render.film_transparent=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35;S.render.use_persistent_data=True
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.42,.36,.34,1);w.node_tree.nodes['Background'].inputs[1].default_value=.32
for loc,rot,sx,e,c in(((-1.6,1.6,3.2),(-.42,-.42,0),1.4,95,(1,.74,.48)),((1.9,.4,2.9),(-.1,.55,0),1.,52,(1,.70,.44)),((0,-2.2,2.7),(.75,0,0),1.6,70,(1,.80,.60)),((2.4,2.6,1.5),(-1.2,0,-.75+pi),1.2,22,(.45,.60,1))):
    L=bpy.data.lights.new('l','AREA');L.size=sx;L.energy=e;L.color=c;o=obj('lum',L);o.location=loc;o.rotation_euler=rot
cam=bpy.data.cameras.new('c');co=obj('cam',cam);S.camera=co;cam.lens_unit='FOV';ZO=float(os.environ.get('ZO','1'));S.render.resolution_x=int(256*ZO);S.render.resolution_y=int(366*ZO);cam.sensor_fit='VERTICAL';dist=3.0;cam.angle=2*math.atan(1.0/dist);gar={o.name for o in bpy.data.objects}
for a in ARG:# qui:poses[:directions]
    q=a.split(':');P_=q[1].split(',');Y=[int(v) for v in q[2].split(',')] if len(q)>2 else [0,45,90,135,180];P2=[]
    for p in P_:P2+=([p+str(i) for i in range(8)] if len(p)==1 else [p])
    for p in P2:
        t0=time.time();G[q[0]](p);t1=time.time()
        for y in Y:
            r=R_(y);co.location=(math.sin(r)*dist,math.cos(r)*dist,1.70);co.rotation_euler=(Vector((0,0,.94))-co.location).to_track_quat('-Z','Y').to_euler();S.render.filepath='/root/ph/perso/%s-%s-%d.png'%(q[0],p,y);bpy.ops.render.render(write_still=True)
        print('OK',q[0],p,'%.0f+%.0fs'%(t1-t0,time.time()-t1),flush=True)
        for o in list(bpy.data.objects):
            if o.name not in gar:bpy.data.objects.remove(o,do_unlink=True)
        for c in(bpy.data.meshes,):
            for d in list(c):
                if not d.users and d.name not in('lame','queue-b','queue-n','plume','lin-bl','bois-l','cri','chr'):c.remove(d)
