# dedans.py : ce qu'on trouve en ouvrant (placards, frigo, four, tiroirs, valise, coffres)
import sys,os,time
ARG=sys.argv[1:];sys.argv=['x','cam=l','pass=all'];D='/root/ph/a2/'
exec(open(D+'base.py').read());import numpy as np
from PIL import Image as PI,ImageDraw as PD,ImageFont as PF
s=open(D+'objets.py').read();exec(s)
try:exec(open(D+'salon.py').read()[:0])
except Exception:pass
G=globals()
def df(n,v):
    if n not in G:G[n]=v
df('CRI',mat('cri',(1,1,1),.02,trans=1));df('CHR',mat('chr',(.8,.8,.82),.12,1));df('GOL',mat('gol',(.95,.62,.22),.18,1));df('NOI',mat('noi',(.012,.012,.014),.3,coat=.6));df('CUI',mat('cui',(.05,.022,.012),.5))
ANT=mat('ant',(.030,.030,.034),.55);BOI=fin('wall.walnut',.6,tint=(.62,.50,.42),rmul=.8);BLA=mat('bla',(.80,.81,.82),.35);FEU_=mat('feutre',(.030,.075,.055),.95,sheen=.6)
def lum(x,y,z,sx,sy,e,c=(1,.80,.58),r=(0,0,0)):l=bpy.data.lights.new('l','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=e;l.color=c;o=obj('l',l);o.location=(x,y,z);o.rotation_euler=r
def boite(w,h,d,m,et,me):# façade ouverte vers -y
    box('fo',-w/2,w/2,d,d+.02,0,h,m);box('ga',-w/2-.02,-w/2,-.01,d,0,h,m);box('dr',w/2,w/2+.02,-.01,d,0,h,m);box('ba',-w/2,w/2,-.01,d,-.02,0,m);box('ha',-w/2,w/2,-.01,d,h,h+.02,m)
    for z in et:box('et',-w/2,w/2,.02,d,z-.012,z,me,.002)
    for z in[*et,h]:lum(0,.05,z-.016,w*.9,.03,1.6*w,r=(0,0,0))
def bac(w,h,m):box('fd',-w/2,w/2,-h/2,h/2,-.02,0,m);[box('b',*q,0,.10,BOI) for q in((-w/2-.02,-w/2,-h/2,h/2),(w/2,w/2+.02,-h/2,h/2),(-w/2-.02,w/2+.02,-h/2-.02,-h/2),(-w/2-.02,w/2+.02,h/2,h/2+.02))];lum(-w*.4,h*.5,.7,.3,.3,5,r=(-.35,-.45,0));lum(w*.6,0,.6,.2,.4,2,c=(1,.62,.34),r=(0,.6,0))
def bout(x,y,z,h,r,c,et=(.62,.55,.42)):lathe('bo',[(0,0),(r,0),(r*1.02,h*.03),(r*1.02,h*.56),(r*.42,h*.72),(r*.36,h*.97),(r*.42,h),(0,h)],mat('bo',c,.08,coat=.8),(x,y,z),28);lathe('ei',[(r*1.03,h*.16),(r*1.03,h*.40)],mat('ei',et,.7),(x,y,z),28)
def H(n,*a,**k):
    try:return hav(n,*a,**k)
    except Exception as e:print('RATÉ',n,e)
def ch(c,x,y,w,h,z):box('ch',x-w/2,x+w/2,y-h/2,y+h/2,z,z+.028,mat('ch',c,.9,sheen=.4),.010);box('col',x-w*.16,x+w*.16,y+h*.36,y+h*.46,z+.028,z+.036,mat('co',tuple(v*1.15 for v in c),.9),.004)
def txt(im,L):
    q=PD.Draw(im)
    for x,y,s,c,k in L:q.text((x,y),s,c,fnt(k),anchor='mm')
    return im
def papier(n,x,y,z,w,h,rot,L,c=(236,226,204)):e=grp(n,x,y,z,rot);par(e,quad(n+'q',[(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],imat(n,image(n,txt(PI.new('RGB',(int(900*w/max(w,h)),int(900*h/max(w,h))),c),L)),.8)));return e
def piece_(x,y,z,r=.017,a=0):o=lathe('pi',[(0,0),(r,0),(r,.0022),(r*.86,.0022),(r*.84,.0016),(0,.0016)],GOL,(x,y,z),28);o.rotation_euler=(random.uniform(-a,a),random.uniform(-a,a),0)
def scene(k):
    if k=='verres':
        boite(.60,.52,.38,BOI,(.26,),BOI)
        for i in range(5):coupe(-.23+i*.085,.16+.05*(i%2),0);coupe(-.21+i*.085,.28,0)
        H('brass_goblets',.21,.18,0);H('tea_set_01',-.12,.20,.26,.4,.8);H('wooden_bowl_01',.19,.2,.26,0,.42);H('jug_01',.19,.24,.33,0,.7)
    if k=='papiers':
        boite(.60,.52,.38,BOI,(.26,),BOI);H('book_encyclopedia_set_01',-.10,.20,0,0,.62);H('office_notepads',.19,.16,0,.2);H('cassette_player',-.19,.18,.26,.2);H('vintage_oil_lamp',.20,.22,.26,0,.55);H('postcard_set_01',0,.16,.262,.3,.7)
    if k=='jeux':
        boite(.60,.52,.38,BOI,(.26,),BOI);H('gaming_console',-.14,.2,0,.1);H('gamepad',.14,.14,0,.4);H('chess_set',.0,.22,.26,0,.45);H('classic_laptop',.16,.24,0,-.2,.5);H('baseball_01',-.24,.14,.26)
    if k=='frigo':
        w=.58;boite(w,.90,.42,BLA,(.24,.46,.67),mat('vet',(.75,.86,.90),.05,trans=.6))
        for i in range(5):bout(-.22+i*.075,.28,.0,.225,.029,[(.02,.06,.02),(.5,.16,.04),(.02,.02,.03),(.75,.72,.66),(.10,.02,.02)][i])
        H('lemon',.18,.16,0);H('food_lime_01',.24,.2,0);H('food_pomegranate_01',.20,.27,0);H('strawberry_chocolate_cake',-.12,.2,.24,0,.9);H('CheeseBox_01',.15,.18,.24);H('food_pears_asian_01',-.17,.2,.46,.2,.9);H('bananas',.12,.2,.46,.4,.8);H('food_apple_01',-.23,.16,.67);H('food_kiwi_01',-.12,.17,.67);H('carrot_cake',.10,.2,.67)
        for i in range(2):lathe('lait',[(0,0),(.036,0),(.036,.15),(.018,.18),(.018,.2),(0,.2)],BLA,(.22-.09*i*0,.12+.12*i,.67),24)
        lum(0,.05,.88,.5,.05,4,c=(.86,.94,1))
    if k=='four':
        boite(.56,.44,.42,ANT,(.17,),CHR);H('brass_pan_01',0,.2,.17,1.2,.95);H('croissant',-.06,.2,.195,.3,.8);H('carrot_cake',.07,.2,.195,0,.6);lum(0,.2,.42,.4,.3,9,c=(1,.42,.12));lum(0,.2,.03,.4,.3,5,c=(1,.30,.06),r=(pi,0,0))
    if k=='micro':boite(.56,.36,.36,ANT,(),CHR);H('wooden_bowl_01',0,.2,.0,0,.62);[lathe('po',[(0,0),(.011,.004),(.013,.014),(0,.022)],mat('po',(.95,.84,.55),.8),(random.gauss(0,.045),.2+random.gauss(0,.04),.050+random.uniform(0,.022)),8) for _ in range(90)];lum(0,.12,.35,.3,.2,6,c=(1,.86,.62))
    if k=='bureau':bac(.42,.36,FEU_);H('stationery_supplies',-.11,.06,0,0,1.0);papier('carnet',.115,.07,.002,.12,.16,.12,[(330,140,'À faire',"#2a1a10",84),(330,300,'Réviser',"#51616b",64),(330,400,'Battre Rose',"#51616b",64),(330,500,'Dormir',"#51616b",64)]);H('magnifying_glass_01',.09,-.10,0,.8,.8);H('digital_wrist_watch',-.10,-.11,0,.3)
    if k=='souvenirs':bac(.42,.36,FEU_);H('postcard_set_01',-.07,.04,0,.2,.9);H('seadogs_compass',.13,.08,0,.2);H('vintage_lighter',.13,-.06,0,.5);H('portable_cassette_player',-.12,-.10,0,1.2);papier('carte',.03,-.11,.003,.14,.09,-.3,[(450,200,'LEPLINGARD','#2a1a10',92),(450,360,'51e étage','#6b4a2a',62)])
    if k=='chevet':bac(.42,.36,FEU_);montre(-.13,.06,0,.4);H('vintage_pocket_watch',.12,.09,0,.3);H('round_spectacles',.0,-.10,0,.2);etui(.13,-.05,0,.25);papier('note',-.02,.08,.002,.10,.12,.12,[(375,260,'Bonne nuit,','#2a1a10',84),(375,420,'Gabriel','#2a1a10',110)])
    if k=='bain':
        bac(.42,.36,mat('mb',(.72,.70,.66),.3));[box('se',-.19,-.03,-.13+i*.0,.13,.0+i*.024,.022+i*.024,mat('se',(.80,.76,.68),1,sheen=1),.010) for i in range(3)]
        lathe('pf',[(0,0),(.026,0),(.026,.05),(.010,.06),(.012,.085),(0,.085)],mat('pf',(.75,.36,.08),.03,trans=.8),(.06,.09,0),32);lathe('pf2',[(0,0),(.030,0),(.030,.03),(0,.03)],GOL,(.14,.08,0),32);box('ra',.04,.18,-.06,-.045,0,.012,NOI,.004);box('ra2',.03,.05,-.075,-.03,0,.014,CHR,.003);box('br',.03,.19,-.12,-.105,0,.010,BOI,.004);box('br2',.03,.075,-.12,-.105,.010,.022,BLA,.002)
    if k=='valise':
        bac(.56,.40,mat('do',(.26,.17,.10),.9));ch((.75,.74,.70),-.15,.03,.22,.28,0);ch((.05,.08,.16),-.15,.03,.21,.27,.036);ch((.10,.10,.11),.12,.07,.22,.20,0);H('fishermans_hat',.13,.06,.04,.2,.62);H('Camera_01',.04,-.13,0,.3);H('postcard_set_01',.18,-.12,0,.2,.55);papier('bil',-.14,-.02,.075,.17,.075,.15,[(450,110,'HONG KONG  >  LONDRES','#1b2f55',62),(450,230,'M. LEPLINGARD  1A','#222222',62)],(238,240,244))
    if k=='tresor':
        bac(.50,.34,mat('ve',(.16,.015,.02),1,sheen=1))
        for i in range(520):r_=random.gauss(0,.12);piece_(max(-.23,min(.23,random.gauss(0,.12))),max(-.15,min(.15,random.gauss(0,.08))),random.uniform(0,.03)+.035*math.exp(-r_*r_*20),a=.7)
        for i in range(9):c=[(.6,.01,.03),(.01,.35,.12),(.02,.08,.6)][i%3];o=lathe('ge',[(0,0),(.012,.008),(.009,.014),(0,.014)],mat('ge',c,.02,trans=.6,coat=1),(random.uniform(-.18,.18),random.uniform(-.11,.11),.075),8,False)
        papier('mot',.10,.05,.098,.13,.09,-.2,[(450,210,'Trop facile.','#2a1a10',92),(450,380,'Cherche les pièces.','#2a1a10',74)])
    if k=='outils':bac(.56,.30,mat('ro',(.02,.02,.022),.8));H('vintage_hand_drill',-.12,.02,0,1.3,.8);H('measuring_tape_01',.16,.08,0,.3);H('crowbar_01',.06,-.10,0,pi/2,.42);H('stationery_supplies',.12,-.02,0,0,.6)
    if k=='caisse':
        bac(.30,.28,ANT);[box('sp',-.15+i*.075-.002,-.15+i*.075+.002,-.14,.14,0,.03,ANT) for i in(1,2,3)];box('sp',-.15,.15,-.03,-.026,0,.03,ANT)
        for i in range(4):
            for j in range(5):papier('b%d%d'%(i,j),-.1125+i*.075,.055+random.uniform(-.004,.004),.003+j*.002,.064,.15,random.uniform(-.03,.03),[(190,450,str([5,10,20,100][i]),'#23402c',150),(190,250,'LE 51','#23402c',70)],[(196,206,180),(214,200,170),(186,200,190),(200,212,176)][i])
            for j in range(26):piece_(-.1125+i*.075+random.gauss(0,.014),-.085+random.gauss(0,.020),random.uniform(0,.014),.010,.4)
TA=dict(verres=(.60,.52,0),papiers=(.60,.52,0),jeux=(.60,.52,0),frigo=(.58,.90,0),four=(.56,.44,0),micro=(.56,.36,0),bureau=(.42,.36,1),souvenirs=(.42,.36,1),chevet=(.42,.36,1),bain=(.42,.36,1),valise=(.56,.40,1),tresor=(.50,.34,1),outils=(.56,.30,1),caisse=(.30,.28,1))
S.render.engine='CYCLES';S.cycles.samples=int(os.environ.get('SPP','70'));S.cycles.use_denoising=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.6
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.42,.34,1);w.node_tree.nodes['Background'].inputs[1].default_value=.14
cam=bpy.data.cameras.new('c');cam.type='ORTHO';co=obj('cam',cam);S.camera=co;garde={co.name}
for k in(ARG or TA):
    W_,H__,top=TA[k];t0=time.time()
    try:scene(k)
    except Exception as e:print('RATÉ scene',k,repr(e))
    if top:co.location=(0,0,1);co.rotation_euler=(0,0,0)
    else:co.location=(0,-1,H__/2);co.rotation_euler=(pi/2,0,0)
    cam.ortho_scale=max(W_,H__);cam.clip_start=.01;S.render.resolution_x=int(512*W_/max(W_,H__));S.render.resolution_y=int(512*H__/max(W_,H__));S.render.filepath='/root/ph/ded/%s.png'%k;bpy.ops.render.render(write_still=True);print('OK',k,'%.0fs'%(time.time()-t0),flush=True)
    for o in list(bpy.data.objects):
        if o.name not in garde:bpy.data.objects.remove(o,do_unlink=True)
