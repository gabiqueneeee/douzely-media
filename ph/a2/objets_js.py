# objets_js.py : la liste des objets utilisables (nom, boîte, sens), ajoutée à geo.json
import numpy as np,json,re
R_={}
def L(f):
    g=np.load(f'/root/ph/geo-{f}.npz',allow_pickle=True);V,I=g['V'],g['I'].astype(np.int64);o=[]
    for n,a,b,t in g['C']:
        p=V[np.unique(I[int(a):int(a)+int(b)])];o.append((n,p))
    return o
DECO=r'(ceramic_vase|brass_vase|horse_|bronze_|marble_bust|concrete|carved|lambis|globe$|h2-vase|jug|brass_pot|brass_pan|wooden_bowl|book_ency|ornate_mirror_X|dutch_ship_large_01_hull|gothic|WetFloor|b-porteparap|h2-cendr|piedestal|horloge|cs-|lyre-X)'
M=dict(
rez=[('food_apple|food_lime|food_pomeg|lemon|croissant|olives','manger'),('tasse|tea_set_01_cup','the'),('tea_set_01_teapot_01$','theiere'),('modified_thermos','cafe2'),('coupe$','coupe'),('football_inf','ballon'),('football_def','mou'),('bar_chair|modern_arm|ArmChair|Ottoman','sit'),('rideau','rideau'),('plastic_broom','balai'),('b-porte$','porte'),('tiroir','tiroir'),('k-four','four'),('k-plaque','plaque2'),('en-c$','enceinte'),('glassCover','cloche2')],
haut=[('food|lemon','manger'),('tasse','the'),('coupe$','coupe'),('verre-b$','eau2'),('football_inf|american','ballon'),('football_def','mou'),('modern_arm|mid_cent|banq-a|tr-b|s-banc$|metal_stool|banc$|Ottoman|pouf|couette','sit'),('rideau','rideau'),('bouteille','bouteille'),('v-rob','lavabo'),('casque$','casque'),('clavier|mon-d','ordi'),('pg$','peignoir'),('serviette','serviette'),('binoculars_left','jumelles'),('boombox','radio2'),('ornate_mirror|v-miroir','miroir2')],
garage=[('modified_thermos','cafe2'),('coupe$','coupe'),('football_inf','ballon'),('football_def','mou'),('mid_cent','sit'),('tool_cart','chariot'),('old_tyre','pneu'),('binoculars_left','jumelles'),('basket','basket2'),('fire_hydrant$','borne2'),('metal_tool_chest_lid','outils'),('vintage_suitcase_0._top','valise')],
club=[('alarm_clock','reveil'),('american|football_inf|b-swiss','ballon'),('football_def','mou'),('ArmChair|assise|bar_chair|mid_cent|fc-a|b-bancg','sit'),('b-yoga','yoga'),('bouteille','bouteille'),('cassette_player_body','radio2'),('CheeseBox_01_lid','fromage2'),('chemistry_set_beaker_large','chimie'),('cigarette_case$','etui'),('coupe$|verre-r','coupe'),('cornet','cornet'),('food|lemon','manger'),('gourde','eau2'),('kettle-b','kettle'),('ha$','halt2'),('Megaphone','megaphone'),('ornate_medieval_dagger$','dague'),('filmstrip_projector_8mm$','projecteur'),('Television','tvr2'),('treasure_chest_lid','tresor2'),('vintage_microscope_base','microscope'),('vintage_radio_transceiver$','morse'),('vintage_video_camera','camera'),('wine_barrel_01$','tonneau'),('lambis','coquillage'),('serviette','serviette'),('dartboard','dard'),('bf-c','baby'),('rideau','rideau'),('b-miroir','miroir2'),('ClassicNightstand','rien')],
hotel=[('ch-cl','cloche2'),('coupe$','coupe'),('basket','basket2'),('rideau','rideau'),('Flowers1','fleurs'),('h2-pte','hpte')],
hall=[('CashRegister_011_drawer','caisse'),('GlamVelvetSofa_fabric|mid_cent','sit'),('ba-a','bagages2'),('fire_hydrant$','borne2'),('va-c','valise')])
O=[]
for f,rg in M.items():
    J=L(f);vu=[]
    for n,p in J:
        k=next((k for e,k in rg if re.match('(?:'+e+')',n)),None)
        if k is None and re.match(DECO,n):k='deco'
        if k in(None,'rien'):continue
        mi,ma=p.min(0),p.max(0);z_=f
        if f=='garage' and mi[2]>5:z_='toit'
        if k=='deco' and (ma-mi).max()>2.2:continue
        # on n'ajoute pas deux fois le même objet fait de plusieurs morceaux
        if any(q[1]==k and q[0]==z_ and all(abs(a-b)<.03 for a,b in zip(q[2],mi)) for q in vu):continue
        vu.append((z_,k,mi));h=0
        if k=='sit':
            c=(mi+ma)/2;H_=ma[2]-mi[2]
            if n.startswith(('fc-a',)):h=-90
            elif n.startswith('assise') and f=='club':h=-90
            elif H_>.6 and n.startswith(('modern_arm','ArmChair','mid_cent','bar_chair','metal')):
                q=p[p[:,2]>mi[2]+.80*H_];d=c-q.mean(0);h=float(np.degrees(np.arctan2(d[0],d[1])))
            else:h=999
        if k=='bagages2' and len([1 for q in O if q[1]==k]):continue
        if k=='hpte':
            n_=1 if mi[1]>0 else -1
            if n_>0:mi[1]-=.10
            else:ma[1]+=.10
            mi[2]+=.03
        O.append([z_,k,*[round(float(v),3) for v in(*mi,*ma)],round(h)])
# un chariot = tout le chariot
def tout(f,e,k):
    P=np.concatenate([p for n,p in L(f) if re.match(e,n)]);mi,ma=P.min(0),P.max(0);return[f,k,*[round(float(v),3) for v in(*mi,*ma)],0]
for f,e,k in(('hall','ba-|va-','bagages2'),('club','vintage_microscope','microscope'),('club','vintage_radio_trans','morse'),('club','chemistry_set','chimie'),('rez','tea_set_01_teapot','theiere'),('club','filmstrip_projector_8mm(_01_film|_spool|_film|$)','projecteur')):
    O=[o for o in O if not(o[0]==f and o[1]==k)]+[tout(f,e,k)]
# façades qu'on ouvre alors qu'elles sont d'un seul bloc : [étage, type, coin bas gauche, largeur (vecteur), hauteur, normale, contenu]
F=[]
def fac(f,t,x,y,z,ux,uy,w,h,nx,ny,k,c):F.append([f,t,x,y,z,ux,uy,w,h,nx,ny,k,c])
# x,y = bas gauche vu de face
LQ=[.050,.048,.050];NO=[.30,.17,.095]
fac('rez','p',-4.538,-7.285,.05,0,-1,.58,.92,1,0,'frigo',LQ)
for y0,k in((-8.02,'verres'),(-8.62,'papiers'),(-10.72,'verres'),(-11.32+.6,'jeux')):
    if k!='jeux':fac('rez','p',-4.558,y0+.0,.14,0,-1,.58,.60,1,0,k,LQ)
for i,k in enumerate(('papiers','jeux','verres')):fac('rez','p',-3.67+.54*0+(-.54*(i-1))-.0,-6.417,.12,-1,0,.50,.48,0,1,k,NO)
for i,k in enumerate(('jeux','papiers')):fac('rez','p',-5.17+.43*i,1.097,.06,1,0,.41,.50,0,-1,k,NO)
for i,k in enumerate(('papiers','verres','jeux','papiers')):fac('haut','p',.897,-5.045-.325*0+(-5.045+5.045)+.325*(3-i)+.32-.0-.325*0-.0,3.87,0,-1,.31,.50,-1,0,k,NO)
for z,k in((3.94,'souvenirs'),(4.15,'papiers_t'),(4.36,'bureau')):fac('haut','t',-2.915,-4.655,z,-1,0,.44,.18,0,1,k,NO)
for y in(-3.45,-.83):
    for z,k in((4.00,'souvenirs'),(4.17,'chevet')):fac('haut','t',-5.012,y,z,0,-1,.44,.15,1,0,k,NO)
for y in(-7.50,-8.55):fac('haut','t',.838,y-.98*0-.0,4.16,0,-1,.96,.44,-1,0,'bain',NO)
for f in F:
    if f[9]:f[2]+=f[5]*f[7];f[3]+=f[6]*f[7];f[5]*=-1;f[6]*=-1
g=json.load(open('/root/v/site/vz/geo.json'));g['ob']=O;g['fa']=F;O.append(['rez','sapin',2.60,-.54,.50,3.44,.30,2.65,0]);O.append(['rez','cadeau',2.30,-.86,0,3.74,.62,.32,0]);q_=json.load(open('/root/ph/sapin.json'));g['sap']=q_;open('/root/v/site/vz/geo.json','w').write(json.dumps(g,separators=(',',':')))
from collections import Counter;print(len(O),len(F),Counter(o[1] for o in O).most_common(60))
print([o for o in O if o[1]=='sit'][:50])
