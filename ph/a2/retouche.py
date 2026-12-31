# retouche.py dossier args… : les faces cuites du mauvais côté alors qu'on les voit de face → une page de plus
import sys,pickle,json,zlib,base64,os,shutil,numpy as np,xatlas,embreex.mesh_construction as EM,embreex.rtcore_scene as ER
sys.path.insert(0,'/tmp');from faux import faux
O=sys.argv[1];A0=dict(a.split('=') for a in sys.argv[2:]);ETG=A0.get('etage',A0['bloc'].split(',')[0]);SEUL='surplace' in A0
d=pickle.load(open(O+'/geo1.pkl','rb'));OB,PT=d['OB'],d['PT'];B=faux(OB,PT)
g=json.load(open('/root/ph/geo-complet.json'))['nav'];R_=np.random.default_rng(5);YX=[]
for f in {'rez':'rez,haut','haut':'haut,rez'}.get(ETG,ETG).split(','):
    q=g[f];a=np.frombuffer(zlib.decompress(base64.b64decode(q['m'])),np.uint8);w_,h_=q['w'],q['h'];a=(np.unpackbits(a)[:w_*h_] if len(a)<w_*h_ else a[:w_*h_]).reshape(h_,w_);j,i=np.nonzero(a);k=R_.permutation(len(i))[:2500];X=q['x0']+i[k]*.05;Y=q['y0']+j[k]*.05
    if f!=ETG:s=(X>1.55)&(X<5.3)&(Y>-7.3)&(Y<-1.6);X,Y=X[s],Y[s]
    for z in(1.62,1.05,1.75):YX.append(np.stack([X,Y,np.full(len(X),q['z']+z)],1))
YX=np.concatenate(YX)
T=np.concatenate([x['a'][:,:3][x['t']] for x in OB]).astype(np.float32);sc=ER.EmbreeScene();EM.TriangleMesh(sc,T)
NEW=[];tot=0
for i,(w,_) in B.items():
    x=OB[i];V=x['a'][:,:3].astype(np.float64);r=np.nonzero(w)[0];P=V[x['t'][r]];N=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);ar=np.linalg.norm(N,axis=1)/2;N/=(2*ar)[:,None]+1e-12;vu=np.zeros(len(r),int);n=160
    for s in range(0,n,40):
        k=np.tile(np.arange(len(r)),40);b=R_.dirichlet((1,1,1),len(k));p=(P[k]*b[:,:,None]).sum(1)+N[k]*.0006;e=YX[R_.integers(0,len(YX),len(k))]
        c2=P.mean((0,1));
        if s%80:nb=np.argsort(((YX-c2)**2).sum(1))[:400];e=YX[nb[R_.integers(0,len(nb),len(k))]]
        v=p-e;l=np.linalg.norm(v,axis=1);v/=l[:,None];h=sc.run(e.astype(np.float32),v.astype(np.float32),query='DISTANCE');ok=(h>=l-.0025)&((v*N[k]).sum(1)<-.03);np.add.at(vu,k[ok],1)
    m=vu>=1
    if (ar*m).sum()>1e-5:NEW.append((i,r[m]));tot+=(ar*m).sum()
print(ETG,len(B),'→',len(NEW),'objets',round(tot*1e4),'cm²',sorted([(OB[i]['n'],len(r)) for i,r in NEW],key=lambda x:-x[1])[:25],flush=True)
salle=lambda c:('L' if c[0]<-5.35 else 'K' if c[1]<-7.02 else 'S') if ETG=='rez' else ('T' if c[0]>5.25 else 'H') if ETG=='haut' else 'A'
if SEUL:
    for i,_ in NEW:
        for p in PT:
            if p['o']==i:p['fl']=False
    shutil.copy(O+'/geo1.pkl',O+'-avant.pkl');pickle.dump(d,open(O+'/geo1.pkl','wb'));print('sur place');sys.exit()
SA={}
for i,r in NEW:SA.setdefault(salle((OB[i]['a'][:,:3].min(0)+OB[i]['a'][:,:3].max(0))/2),[]).append((i,r))
shutil.copy(O+'/geo1.pkl',O+'-geo-avant.pkl');out=[]
for sa,L in SA.items():
    n,R=pickle.load(open(O+f'/atl-{sa}.pkl','rb'));shutil.copy(O+f'/atl-{sa}.pkl',O+f'-atl-{sa}-avant.pkl');D={}
    for i,r in L:D[i]=set(r.tolist())
    R2=[]
    for j,vi,ind,uv,pg in R:
        p=PT[j]
        if p['o'] in D and p.get('fl'):m=np.array([q not in D[p['o']] for q in p['w']]);assert len(m)==len(ind);ind=ind[m];p['w']=p['w'][m]
        if len(ind):R2.append((j,vi,ind,uv,pg))
    K=1.
    while 1:
        X=xatlas.Atlas();E=[]
        for i,r in L:
            t=OB[i]['t'][r];u,inv=np.unique(t.reshape(-1),return_inverse=True);a=OB[i]['a'][u];ps=max(.0016,min(q['p'] for q in PT if q['o']==i))*K;X.add_mesh(((a[:,:3]-a[:,:3].min(0))/ps).astype(np.float32),inv.reshape(-1,3).astype(np.uint32),a[:,3:6].astype(np.float32));E.append((i,r,u,ps))
        c=xatlas.ChartOptions();c.max_iterations=2;c.max_cost=6.;c.straightness_weight=4.;q=xatlas.PackOptions();q.resolution=4096;q.padding=2;q.blockAlign=True;q.texels_per_unit=1.;q.bilinear=True;q.max_chart_size=4088;X.generate(c,q)
        if X.atlas_count<=1:break
        K*=1.25
    for k,(i,r,u,ps) in enumerate(E):vm,ind,uv=X[k];PT.append(dict(fl=False,o=i,n=OB[i]['n'],w=r,p=ps,m2=0.));R2.append((len(PT)-1,u[vm],ind,uv.astype(np.float32),np.full(len(vm),n)))
    pickle.dump((n+1,R2),open(O+f'/atl-{sa}.pkl','wb'));out.append(f'{sa}{n}');print(sa,'page',n,len(E),'objets, échelle',round(K,2),'rempli',round(X.get_utilization(0),2),flush=True)
pickle.dump(d,open(O+'/geo1.pkl','wb'));print('PAGES',','.join(out))
