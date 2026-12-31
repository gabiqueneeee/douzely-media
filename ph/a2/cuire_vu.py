ETG=A0.get('etage',BLOCS[0])
import base64,zlib,embreex.mesh_construction as EM,embreex.rtcore_scene as ER
_g=json.load(open('/root/ph/geo-complet.json') if os.path.exists('/root/ph/geo-complet.json') else open(D+'nav.json'));_nav=_g.get('nav',_g);R_=np.random.default_rng(3);YX=[]
for f in A0.get('nav',{'rez':'rez,haut','haut':'haut,rez'}.get(ETG,ETG)).split(','):
    q=_nav[f];b=zlib.decompress(base64.b64decode(q['m']));w_,h_=q['w'],q['h'];a=np.frombuffer(b,np.uint8)
    a=(np.unpackbits(a)[:w_*h_] if len(a)<w_*h_ else a[:w_*h_]).reshape(h_,w_);ps=q.get('p',.05);j,i=np.nonzero(a);k=R_.permutation(len(i))[:1500];X=q['x0']+i[k]*ps;Y_=q['y0']+j[k]*ps
    if f!=ETG:q_=(X>1.55)&(X<5.3)&(Y_>-7.3)&(Y_<-1.6);X=np.repeat(X[q_],6)[:1500];Y_=np.repeat(Y_[q_],6)[:1500]
    for z in(1.62,1.05,1.75):YX.append(np.stack([X,Y_,np.full(len(X),q['z']+z)],1))
    print('nav',f,len(i),X.min(),X.max(),Y_.min(),Y_.max())
YX=np.concatenate(YX)
off=0;VV=[];TT_=[]
for x in OB:x['v0']=off;VV.append(x['a'][:,:3]);TT_.append(x['t']+off);off+=len(x['a'])
VV=np.concatenate(VV);TA=np.concatenate(TT_);t1=time.time();sc_=ER.EmbreeScene();EM.TriangleMesh(sc_,VV[TA].astype(np.float32))
A_,B_,C_=VV[TA[:,0]],VV[TA[:,1]],VV[TA[:,2]];nr=np.cross(B_-A_,C_-A_);ar=np.linalg.norm(nr,axis=1)/2;nr/=(2*ar)[:,None]+1e-12;vu=np.zeros(len(TA),bool);ob=np.concatenate([np.full(len(x['t']),i) for i,x in enumerate(OB)]);vo=np.zeros(len(OB),bool)
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
# facettes : triangles voisins dans un même plan, jugés ensemble
Kp=np.concatenate([np.round(VV*20000).astype(np.int64),np.concatenate([np.full(len(x['a']),i) for i,x in enumerate(OB)])[:,None]],1);_,pid=np.unique(Kp,axis=0,return_inverse=True);pid=pid.reshape(-1);tp=pid[TA];nT=len(TA)
ed=np.concatenate([np.sort(tp[:,[a,b]],1) for a,b in((0,1),(1,2),(2,0))]);et=np.tile(np.arange(nT),3);od=np.lexsort((ed[:,1],ed[:,0]));ed=ed[od];et=et[od];same=(ed[1:]==ed[:-1]).all(1);e1=et[:-1][same];e2=et[1:][same];pl_=(nr[e1]*nr[e2]).sum(1)>.9985
nf,fac=connected_components(coo_matrix((np.ones(int(pl_.sum())),(e1[pl_],e2[pl_])),shape=(nT,nT)),directed=False);vF=np.zeros(nT,bool);vB=np.zeros(nT,bool);ess=np.zeros(nT);tou=np.zeros(nT);tb=np.zeros(nT)
def tire(r,tour):
    u,v=R_.random(len(r)),R_.random(len(r));f=u+v>1;u[f],v[f]=1-u[f],1-v[f];p=A_[r]+(B_[r]-A_[r])*u[:,None]+(C_[r]-A_[r])*v[:,None];e=YX[R_.integers(0,len(YX),len(r))]
    if tour%2:e2=YX[R_.integers(0,len(YX),len(r))];q=np.linalg.norm(e2-p,axis=1)<np.linalg.norm(e-p,axis=1);e=np.where(q[:,None],e2,e)
    d=p-e;l=np.linalg.norm(d,axis=1);d/=l[:,None];h=sc_.run(e.astype(np.float32),d.astype(np.float32),query='DISTANCE');return h>=l-.012,(d*nr[r]).sum(1)
for tour in range(int(A0.get('tours',240))):
    vu_f=np.zeros(nf,bool);vu_f[fac[vF|vB]]=True;r=np.nonzero(~vu_f[fac])[0]
    if not len(r):break
    ok,c=tire(r,tour);vF[r[ok&(c<0)]]=True;vB[r[ok&(c>0)]]=True
vu_f=np.zeros(nf,bool);vu_f[fac[vF|vB]]=True;vu=vu_f[fac];rr=np.nonzero(vu)[0]
for tour in range(26):ok,c=tire(rr,tour);ess[rr]+=1;tou[rr[ok&(c<-.02)]]+=1;tb[rr[ok&(c>.02)]]+=1
w=np.maximum(ar,1e-9);aF=np.bincount(fac,w,nf);mF=np.bincount(fac,w*tou,nf)/aF;mB=np.bincount(fac,w*tb,nf)/aF;env_=mB[fac]>3*mF[fac]+.3;fq=np.maximum(mF,mB)[fac]*2/26
nto=np.bincount(ob,minlength=len(OB));am=np.array([np.median(ar[ob==i]) if n else 0 for i,n in enumerate(nto)]);orga=((nto>260)&(am<3e-4))[ob]&~np.array([x['n'].startswith(('livres','vin-','baguette','po')) for x in OB])[ob]
# formes rondes : on élargit ce qui est vu de quelques rangées, sans découper en miettes
vd=vu.copy()
for _ in range(5):q=np.zeros(pid.max()+1,bool);q[tp[vd].ravel()]=True;vd|=q[tp].any(1)&orga
# un côté pour toute la pièce ronde connexe
nc_,cc=connected_components(coo_matrix((np.ones(len(e1)),(e1,e2)),shape=(nT,nT)),directed=False);cF=np.bincount(cc,w*tou,nc_);cB=np.bincount(cc,w*tb,nc_);env_=np.where(orga,(cB>1.5*cF)[cc],env_)
np.logical_or.at(vo,ob[vd],True);gd=vd|(vo[ob]&(ar<2e-6)&~orga);CL=np.where(orga,0,np.where(fq<.05,2,np.where(fq<.14,1,0)))
print('VU',int(gd.sum()),'/',nT,'surface',round(float(ar[gd].sum()),1),'/',round(float(ar.sum()),1),'m² retournés',int((env_&gd).sum()),'rondes',int(orga.sum()),'%.0fs'%(time.time()-t1),flush=True)
from scipy.spatial import cKDTree;KD=cKDTree(YX);dmin=np.full(len(OB),9.);_s=np.nonzero(gd)[0];_d=KD.query((A_[_s]+B_[_s]+C_[_s])/3)[0];np.minimum.at(dmin,ob[_s],_d)
k0=0;tx=0;PT=[]
for i,x in enumerate(OB):
    n=len(x['t']);g=gd[k0:k0+n]&(not(ETG=='rez' and x['a'][:,0].min()>5.15 and x['a'][:,2].mean()>3.3));cl=CL[k0:k0+n].copy()
    if x['dim']<.35 and not x['n'].startswith(('livre','vin')):cl[:]=0
    ef=env_[k0:k0+n]
    for c in(0,1,2,10,11,12):
        w=g&(cl==c%10)&(ef==(c>9));fl=c>9;c%=10
        if not w.any():continue
        ax=float(ar[k0:k0+n][w].sum());p=max(pas(x['n'],x['dim'],ax),1.25*dmin[i])*ECH/1000*(1,1.8,3.6)[c];cz=x['a'][:,2].mean();cx_=x['a'][:,0].mean()
        if ETG=='rez':p=max(p,.012 if cx_>5.2 else .0055 if cz>3.75 else 0)
        if ETG=='haut' and cz<3.6:p=max(p,.005)
        PT.append(dict(fl=fl,o=i,n=x['n'],w=np.nonzero(w)[0],p=p,m2=ax));tx+=ax/p**2
    x['cache']=~g;k0+=n
import collections;c=collections.Counter()
for x in PT:c[x['n']]+=x['m2']/x['p']**2/1e6
print('TEXELS %.1f M'%(tx/1e6),[(a,round(float(b),1)) for a,b in c.most_common(40)])
pickle.dump(dict(OB=OB,VE=VE,PT=PT,mats=[m.name for m in MATS]),open(O_+'/geo1.pkl','wb'))
sys.exit()

