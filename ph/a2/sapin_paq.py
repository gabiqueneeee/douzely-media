# allège le sapin : une aiguille sur n, un peu plus large, puis range tout pour Vita
import pickle,numpy as np,json,sys,zlib,os,cv2
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
sys.argv=['x','/root/v/site/pk'];s=open('/root/ph/a2/gens_paq.py').read();exec(s[:s.index("for q in 'chef")])
O=pickle.load(open('/root/ph/g3/sapin.pkl','rb'));k=[n for n in O if 'twigs' in n][0];x=O[k];P,T=x['P'],x['T']
Kp=np.round(P*20000).astype(np.int64);_,iv=np.unique(Kp,axis=0,return_inverse=True);iv=iv.reshape(-1);t=iv[T];n=iv.max()+1;g=coo_matrix((np.ones(len(t)*2),(np.r_[t[:,0],t[:,1]],np.r_[t[:,1],t[:,2]])),shape=(n,n));nc,lab=connected_components(g,directed=False);ct=lab[t[:,0]];tail=np.bincount(ct,minlength=nc);print('brins',nc,'tri/brin',np.percentile(tail,[5,50,95,99.9]))
pickle.dump((lab[iv],ct,nc),open('/tmp/brins.pkl','wb'))
lv=lab[iv];R=np.random.default_rng(5);od=np.argsort(lv,kind='stable');b=np.r_[0,np.nonzero(np.diff(lv[od]))[0]+1,len(od)];A=[];N_=[];U=[];TT=[];of=0;gros=[]
for i in range(len(b)-1):
    ix=od[b[i]:b[i+1]]
    if tail[lv[ix[0]]]>20:gros.append(lv[ix[0]]);continue
    if R.random()>.46:continue
    p=P[ix];c=p.mean(0);_,_,v=np.linalg.svd(p-c,full_matrices=False);d=(p-c)@v[0];a_,z_=p[d.argmin()],p[d.argmax()];r0=np.hypot(a_[0],a_[1]);r1=np.hypot(z_[0],z_[1])
    if r1<r0:a_,z_=z_,a_;ia,iz=ix[d.argmax()],ix[d.argmin()]
    else:ia,iz=ix[d.argmin()],ix[d.argmax()]
    ax=z_-a_;l=np.linalg.norm(ax);ax/=l+1e-9;w=np.cross(ax,R.normal(size=3));w/=np.linalg.norm(w)+1e-9;h=max(.0011,((p-c)@v[1]).std()*1.6)*1.55;nn=np.cross(w,ax);ra=np.array([c[0],c[1],.35]);ra/=np.linalg.norm(ra)
    if nn@ra<0:nn=-nn
    nn=nn*.45+ra*.75;m=a_+ax*l*.45
    A+=[a_-w*h*.35,a_+w*h*.35,m-w*h,m+w*h,z_];N_+=[nn]*5;U+=[x['U'][ia]]*2+[(x['U'][ia]+x['U'][iz])/2]*2+[x['U'][iz]];TT+=[(of,of+1,of+3),(of,of+3,of+2),(of+2,of+3,of+4)];of+=5
g=np.isin(ct,gros);t2=T[g];import meshoptimizer as MO
_u,_v=np.unique(t2.reshape(-1),return_inverse=True);_p=np.ascontiguousarray(P[_u].astype(np.float32));_i=np.ascontiguousarray(_v.astype(np.uint32));_o=np.zeros(len(_i),np.uint32);_k=MO.simplify(_o,_i,_p,target_index_count=int(len(_i)*.2),target_error=.0035,options=MO.SIMPLIFY_ERROR_ABSOLUTE|MO.SIMPLIFY_PRUNE);t2=_u[_o[:_k]].reshape(-1,3);print('tiges',len(_i)//3,_k//3)
u,iw=np.unique(t2.reshape(-1),return_inverse=True);A=np.concatenate([np.array(A,np.float32),P[u]]);N_=np.concatenate([np.array(N_,np.float32),x['N'][u]]);U=np.concatenate([np.array(U,np.float32),x['U'][u]]);TT=np.concatenate([np.array(TT),iw.reshape(-1,3)+of]);print('aiguilles',of//5,'triangles',len(TT))
O[k]=dict(P=A,N=N_,U=U,T=TT,m={**x['m'],'a':0})
# une seule maille par matière, format des personnages avec une pose ; plusieurs lots de 65 000 sommets
raw=[];PP=[]
for n,x in O.items():
    m=x['m'];im=None
    if m['im']:im='sapin-'+('a' if 'twigs' in n else 'b');IMG[im]=m['im']
    T=x['T'];
    while len(T):
        e=min(len(T),21000);u,iv=np.unique(T[:e].reshape(-1),return_inverse=True);tt=iv.reshape(-1,3);nv=len(u);assert nv<65536;col=[round(float(v),4) for v in ((.85,1.,.8) if im=='sapin-a' else m['ti'] if im else m['c'])]
        pl(raw,tt.reshape(-1).astype(np.int64),2);uu=x['U'][u]%1.
        for c in(0,1):pl(raw,np.round(uu[:,c]*65535).astype(np.int64),3)
        p=np.round(x['P'][u]*9000).astype(np.int64);no=octa(x['N'][u])
        for c in range(3):pl(raw,p[:,c],3)
        for c in range(2):pl(raw,no[:,c],2)
        PP.append(dict(b=n,nv=nv,nt=len(tt),f=['x'],ms=[dict(s=0,n=len(tt),im=im,c=col,r=round(m['r'],3),m=round(m['me'],2),a=0,t=1 if m.get('tr',0)>.3 else 0,p=4 if im=='sapin-a' else 0)]));T=T[e:]
g=zlib.compress(b''.join(raw),9);print('sapin',len(g)//1024,'Ko');TT=[('meta',json.dumps(dict(sapin=PP),separators=(',',':')).encode()),('geo',g)]
for q,p in IMG.items():im=cv2.imread(p);im=cv2.resize(im,(512,512),interpolation=cv2.INTER_AREA);TT.append((q,cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,88])[1].tobytes()))
ecrit('/root/v/site/pk/sapin.bin',TT);print(os.path.getsize('/root/v/site/pk/sapin.bin')//1024)
