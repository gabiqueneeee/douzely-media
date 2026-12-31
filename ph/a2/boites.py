# boites.py : la boîte de chaque pièce (pour les reflets), par lancer de rayons
import pickle,json,sys,numpy as np,embreex.mesh_construction as EM,embreex.rtcore_scene as ER
G=json.load(open('/root/ph/geo-complet.json'))['n'];O={}
Z=dict(H=('/tmp/ch',{'H':['C1','C2'],'H2':['H2','H1'],'B':['B1','B3'],'T':['T1','T3'],'T2':['T6','T9']}),
 G=('/tmp/c_garage',{'G':['G1','G3']}),U=('/tmp/c_toit',{'U':['U1','U2']}),
 C=('/tmp/c_club',{'Z1':['Z1'],'Z3':['Z3','Z2'],'Z5':['Z5'],'Z6':['Z6'],'Z8':['Z8'],'ZA':['ZA'],'ZB':['ZB'],'ZC':['ZC']}),
 O=('/tmp/c_hotel',{'Y1':['Y1'],'Y2':['Y2','Y4'],'Y3':['Y3','Y5']}),W=('/tmp/c_hall',{'W1':['W1','W2'],'W5':['W5'],'W7':['W6','W7']}),E=('/tmp/c_cabine',{'X1':['X1']}))
rng=np.random.default_rng(1)
for z,(d,R) in Z.items():
    g=pickle.load(open(d+'/geo1.pkl','rb'));T=[]
    for o in g['OB']+g['VE']:
        a=np.asarray(o['a'])[:,:3];f=o.get('t')
        if f is None:print(o.keys());sys.exit()
        T.append(a[np.asarray(f)].reshape(-1,3,3))
    T=np.concatenate(T).astype(np.float32);sc=ER.EmbreeScene();EM.TriangleMesh(sc,T)
    O[z]={}
    for r,ps in R.items():
        P=np.array([G[p][:3] for p in ps]);H=[];
        for p in P:
            v=rng.normal(size=(6000,3));v/=np.linalg.norm(v,axis=1)[:,None];h=sc.run(np.repeat(p[None],6000,0).astype(np.float32),v.astype(np.float32),query='DISTANCE');k=h<1e6;H.append(np.c_[(p+v*h[:,None])[k],v[k]])
        H=np.concatenate(H);b=[]
        for s in(-1,1):
            for a in range(3):
                q=H[(H[:,3+a]*s>.75)][:,a];b.append(round(float(np.median(q)),2) if len(q)>20 else round(float(P[:,a].mean()+s*(30 if a<2 else 12)),2))
        O[z][r]={'p':P.round(2).tolist(),'b':b};print(z,r,O[z][r],flush=True)
json.dump(O,open('/root/ph/a2/boites.json','w'))
