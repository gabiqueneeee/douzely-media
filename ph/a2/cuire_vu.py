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
for tour in range(int(A0.get('tours',260))):
    r=np.nonzero(~vu)[0]
    if not len(r):break
    u,v=R_.random(len(r)),R_.random(len(r));f=u+v>1;u[f],v[f]=1-u[f],1-v[f];p=A_[r]+(B_[r]-A_[r])*u[:,None]+(C_[r]-A_[r])*v[:,None]
    # la moitié des essais se fait depuis des points proches
    e=YX[R_.integers(0,len(YX),len(r))]
    if tour%2:e2=YX[R_.integers(0,len(YX),len(r))];q=np.linalg.norm(e2-p,axis=1)<np.linalg.norm(e-p,axis=1);e=np.where(q[:,None],e2,e)
    d=p-e;l=np.linalg.norm(d,axis=1);d/=l[:,None];fc=(d*nr[r]).sum(1)<0;r,e,d,l=r[fc],e[fc],d[fc],l[fc]
    if not len(r):continue
    h=sc_.run(e.astype(np.float32),d.astype(np.float32),query='DISTANCE',dists=(l+.01).astype(np.float32)) if 0 else sc_.run(e.astype(np.float32),d.astype(np.float32),query='DISTANCE');ok=h>=l-.012;vu[r[ok]]=True
np.logical_or.at(vo,ob[vu],True)
# part du temps où chaque face se voit de face : les tranches cachées entre deux livres n'ont pas besoin de finesse
ess=np.zeros(len(TA));tou=np.zeros(len(TA));rr=np.nonzero(vu)[0]
for tour in range(24):
    p=(A_[rr]+B_[rr]+C_[rr])/3;e=YX[R_.integers(0,len(YX),len(rr))];d=p-e;l=np.linalg.norm(d,axis=1);d/=l[:,None];fc=(d*nr[rr]).sum(1)<-.12;q=rr[fc];h=sc_.run(e[fc].astype(np.float32),d[fc].astype(np.float32),query='DISTANCE');ess[q]+=1;tou[q[h>=l[fc]-.012]]+=1
fq=np.where(ess>3,tou/np.maximum(ess,1),1.);CL=np.where(fq<.06,2,np.where(fq<.16,1,0))
# un petit objet vu est gardé avec ses triangles minuscules voisins ; les grands triangles sont jugés un par un
gd=vu|(vo[ob]&(ar<2e-5));print('VU',int(gd.sum()),'/',len(TA),'triangles ; surface',round(float(ar[gd].sum()),1),'/',round(float(ar.sum()),1),'m² ; objets',int(vo.sum()),'/',len(OB),'%.0fs'%(time.time()-t1),flush=True)
from scipy.spatial import cKDTree;KD=cKDTree(YX);dmin=np.full(len(OB),9.);_s=np.nonzero(gd)[0];_d=KD.query((A_[_s]+B_[_s]+C_[_s])/3)[0];np.minimum.at(dmin,ob[_s],_d)
k0=0;tx=0;PT=[]
for i,x in enumerate(OB):
    n=len(x['t']);g=gd[k0:k0+n];cl=CL[k0:k0+n].copy()
    if x['dim']<.5 and not x['n'].startswith(('livre','vin')):cl[:]=0
    for c in(0,1,2):
        w=g&(cl==c)
        if not w.any():continue
        ax=float(ar[k0:k0+n][w].sum());p=max(pas(x['n'],x['dim'],ax),1.25*dmin[i])*ECH/1000*(1,1.8,3.6)[c];cz=x['a'][:,2].mean();cx_=x['a'][:,0].mean()
        if ETG=='rez':p=max(p,.012 if cx_>5.2 else .0055 if cz>3.75 else 0)
        if ETG=='haut' and cz<3.6:p=max(p,.005)
        PT.append(dict(o=i,n=x['n'],w=np.nonzero(w)[0],p=p,m2=ax));tx+=ax/p**2
    x['cache']=~g;k0+=n
import collections;c=collections.Counter()
for x in PT:c[x['n']]+=x['m2']/x['p']**2/1e6
print('TEXELS %.1f M'%(tx/1e6),[(a,round(float(b),1)) for a,b in c.most_common(40)])
pickle.dump(dict(OB=OB,VE=VE,PT=PT,mats=[m.name for m in MATS]),open(O_+'/geo1.pkl','wb'))
sys.exit()

