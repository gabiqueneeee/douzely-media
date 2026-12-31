# moi.py : Gabriel en costume, de dos en marchant (8 poses), et debout de tous les côtés
import sys,os,time,json
ARG=sys.argv[1:];sys.argv=['x','cam=l','pass=all'];D='/root/ph/a2/'
exec(open(D+'base.py').read());import numpy as np
from PIL import Image as PI,ImageDraw as PD,ImageFont as PF
exec(open(D+'objets.py').read());exec(open(D+'gens.py').read());G=globals()
# costume bleu nuit, chemise blanche, cravate bordeaux, pochette
a=np.array(PI.open(FV+'suit-h.png').convert('RGB')).astype(np.float32)/255;l=a.mean(-1);h,w=l.shape;yy,xx=np.mgrid[0:h,0:w]/h*700
cl=(l<.42)&~((xx>505)&(yy>325)&(yy<500));t=a.copy();k=l[...,None]/.165
t=np.where(cl[...,None],np.clip(np.array([.085,.128,.275])*k**1.25,0,1),t)
cr=(xx>250)&(xx<292)&(yy>52)&(yy<128)&(a[...,2]>a[...,0]*1.12)&(l<.62);t[cr]=np.array([.30,.030,.055])*(.7+.8*l[cr][:,None])
raie=((xx*1.9)%7<.55)&cl&(yy<325);t[raie]*=1.10
im=PI.fromarray((np.clip(t,0,1)*255).astype(np.uint8)).resize((2048,2048),PI.LANCZOS);q=PD.Draw(im)
for f in((430,178),):x,y=f[0]*2048/700,f[1]*2048/700;q.polygon([(x,y+8),(x+68,y-6),(x+66,y-30),(x+44,y-18),(x+22,y-34),(x+2,y-12)],fill=(236,234,228))
im.save(FV+'costume.png')
CH=os.environ.get('CH','ch2')
DO={}
for s_,g_ in(('L',1),('R',-1)):
    for f_ in range(2,6):
        for j_ in(1,2,3):DO['finger%d-%d.%s'%(f_,j_,s_)]=(0,g_*(14+3*f_ if j_==1 else 26),0)
def moi(AIM,ROT={}):
    ROT={**DO,**ROT};x=moi_(AIM,ROT);x[0].scale=(.905,.93,1.03);return x
def moi_(AIM,ROT):
    return personne('moi',0,0,0,0,HOM+[('male-young-averagemuscle-averageweight-idealproportions',.35)],_mtx('peau-moi',FV+'peau-hj.png',False,.44,sss=True),[('suit-h',_mtx('cost',FV+'costume.png',False,.58,bump=1100,sheen=.3),dict(cache=1)),('shoes',_mtx('shoes-m',FV+'shoes.png',False,.16),dict(cache=1,bas=1)),(CH,_mtx('ch-moi',FV+CH+'.png',True,.42,tint=tuple(float(q) for q in os.environ.get('TI','.42,.30,.22').split(','))),{})]+_yeux(),AIM,ROT)
R_=math.radians
def marche(p):
    A={};ph=2*pi*p
    for s,sg,d in(('L',1,0),('R',-1,pi)):
        f=ph+d;th=25*math.sin(f)+3;kn=7+54*max(0,math.cos(f))**1.5
        A['upperleg01.'+s]=(sg*.035,-math.sin(R_(th)),-math.cos(R_(th)));lo=th-kn;A['lowerleg01.'+s]=(sg*.012,-math.sin(R_(lo)),-math.cos(R_(lo)));ft=max(-55,min(14,lo*.75-2+10*max(0,math.sin(f))));A['foot.'+s]=(sg*.10,-math.cos(R_(ft-18)),math.sin(R_(ft-18)))
        ar=-19*math.sin(f)+2;el=14+12*max(0,-math.sin(f));A['upperarm01.'+s]=(sg*.125,-math.sin(R_(ar)),-math.cos(R_(ar)));A['lowerarm01.'+s]=(sg*.03,-math.sin(R_(ar+el)),-math.cos(R_(ar+el)));A['wrist.'+s]=(-sg*.02,-math.sin(R_(ar+el+6)),-math.cos(R_(ar+el+6)))
    return A,{'spine03':(1.5,4*math.sin(ph),0),'neck01':(0,-2*math.sin(ph),0),'head':(1,-2*math.sin(ph),0)}
DEB={**JAMB,'upperleg01.L':(.05,.0,-1),'upperleg01.R':(-.075,-.05,-1),'lowerleg01.L':(.01,.01,-1),'lowerleg01.R':(-.03,.0,-1),'upperarm01.L':(.12,.03,-.98),'lowerarm01.L':(.03,-.16,-.98),'wrist.L':(.0,-.18,-.98),'upperarm01.R':(-.12,.05,-.98),'lowerarm01.R':(-.03,-.20,-.97),'wrist.R':(-.0,-.22,-.97)}
S.render.engine='CYCLES';S.cycles.samples=int(os.environ.get('SPP','64'));S.cycles.use_denoising=True;S.render.film_transparent=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.42,.36,.34,1);w.node_tree.nodes['Background'].inputs[1].default_value=.30
for loc,rot,sx,e,c in(((-1.6,1.6,3.2),(-.42,-.42,0),1.4,95,(1,.74,.48)),((1.9,.4,2.9),(-.1,.55,0),1.,52,(1,.70,.44)),((0,-2.2,2.7),(.75,0,0),1.6,60,(1,.80,.60)),((2.4,2.6,1.5),(-1.2,0,-.75+pi),1.2,22,(.45,.60,1))):
    L=bpy.data.lights.new('l','AREA');L.size=sx;L.energy=e;L.color=c;o=obj('lum',L);o.location=loc;o.rotation_euler=rot
cam=bpy.data.cameras.new('c');co=obj('cam',cam);S.camera=co;cam.lens_unit='FOV';W_,H__=(320,640);S.render.resolution_x=W_;S.render.resolution_y=H__;cam.sensor_fit='VERTICAL';dist=3.0;cam.angle=2*math.atan(1.0/dist)
gar={o.name for o in bpy.data.objects}
def pris(nom,yaw,ze=1.75):
    a=R_(yaw);co.location=(math.sin(a)*dist,math.cos(a)*dist,ze);d=Vector((0,0,.94))-co.location;co.rotation_euler=d.to_track_quat('-Z','Y').to_euler();S.render.filepath='/root/ph/moi/%s.png'%(os.environ.get('PX','')+nom);t0=time.time();bpy.ops.render.render(write_still=True);print('OK',nom,'%.0fs'%(time.time()-t0),flush=True)
def vide():
    for o in list(bpy.data.objects):
        if o.name not in gar:bpy.data.objects.remove(o,do_unlink=True)
if 'VUES' in os.environ:VU=[int(q) for q in os.environ['VUES'].split(',')]
else:VU=(0,-32,32,180,150,210,90,270)
todo=ARG or['deb']+['m%d'%i for i in range(8)]
for k in todo:
    if k=='deb':
        moi(DEB,{'head':(1,0,3)})
        for i,y in enumerate(VU):pris('d%d'%i,y,1.75 if abs(y)<90 or y>270 else 1.62)
    else:moi(*marche(int(k[1:])/8));pris(k,0)
    vide()
