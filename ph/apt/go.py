# go.py node=S1 w=1000 spp=24 out=/tmp/x.exr [persp=ang,ratio[,tilt]] : rend un point de vue
import sys,os
A0=dict(a.split('=',1) for a in sys.argv[1:]);sys.argv=['x','cam=l','pass=all'];D='/root/ph/apt/'
exec(open(D+'base.py').read())
NODE=A0.get('node','S1');BAS=NODE[0] in 'SL'
#        position, cap (0 = nord, + = ouest), longitudes, latitudes
NN={'S1':((-.40,-5.0,1.50),0,(-100,100),(-46,42)),'S2':((-.55,-1.65,1.42),0,(-105,105),(-46,42)),'L1':((-6.35,-3.55,1.55),90,(-100,100),(-46,42)),'L2':((-8.62,-2.78,1.24),90,(-105,105),(-46,42)),'C1':((-.35,-4.45,1.55),22,(-105,105),(-46,42)),'T1':((2.35,-3.1,1.62),-38,(-125,125),(-46,46)),'T2':((6.7,-4.30,1.18),0,(-125,125),(-46,46)),'T3':((6.4,-.45,1.58),0,(-180,180),(-46,46))}
if BAS:
    exec(open(D+'salon.py').read());exec(open(D+'ajout.py').read());lumieres_ajout();biblio(True);lumieres_biblio()
    REG=[('feu','feu'),('fl','feu'),('buche','feu'),('ville','ville'),('eau','ville')]
    if NODE[0]=='S':REG+=[('abat-b','l2'),('banquier','l2'),('lampadaire-l','l2'),('corniche-l','l2'),('livres-','l2'),('pendule','l2'),('barre','l2'),('led-marche','l2'),('trappe','l2'),('led','l2'),('niche','l2'),('anneau','l3'),('spot','l3'),('canape','l3'),('toile-l','l3'),('console-l','l3'),('lames-l','l3'),('rideau','l3'),('interieur','l3'),('','l1')]
    else:REG+=[('banquier','l1'),('abat-v','l1'),('abat-b','l1'),('lampadaire-l','l1'),('livres-s','l3'),('pendule','l3'),('','l2')]
else:
    exec(open(D+'etage.py').read())
import importlib.util as u_
sp=u_.spec_from_file_location('cyc',D+'cyc.py');cy=u_.module_from_spec(sp);sp.loader.exec_module(cy);cy.groupe(REG)
loc,yaw,lon,lat=NN[NODE]
if 'loc' in A0:loc=tuple(float(q) for q in A0['loc'].split(','))
if 'yaw' in A0:yaw=float(A0['yaw'])
bpy.context.view_layer.update()
if 'glb' in A0:print('OBJ',len(bpy.data.objects),sum(len(o.data.polygons) for o in bpy.data.objects if o.type=='MESH'))
cy.rendre(A0['out'],loc,yaw,lon,lat,int(A0.get('w',1000)),int(A0.get('spp',24)),tuple(float(q) for q in A0['persp'].split(',')) if 'persp' in A0 else None,th=float(A0.get('th',.03)),parts=int(A0.get('parts',1)),part=int(A0['part']) if 'part' in A0 else None)
