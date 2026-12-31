import pickle,numpy as np,json,sys,zlib,os,cv2
sys.argv=['x','/root/v/site/pk'];s=open('/root/ph/a2/gens_paq.py').read();exec(s[:s.index("for q in 'chef")])
AL=pickle.load(open('/root/ph/g3/objets.pkl','rb'));ME={};GE=[]
for nom,O in AL.items():
    ech=14000 if nom!='auto' else 9000
    raw=[];PP=[]
    for n,x in O.items():
        m=x['m'];im=None
        if m['im']:im=os.path.basename(m['im']).rsplit('.',1)[0];IMG[im]=m['im']
        T=x['T'];
        while len(T):
            e=min(len(T),21000);u,iv=np.unique(T[:e].reshape(-1),return_inverse=True);tt=iv.reshape(-1,3);nv=len(u);assert nv<65536;col=[round(float(v),4) for v in (m['ti'] if im else m['c'])]
            pl(raw,tt.reshape(-1).astype(np.int64),2);uu=x['U'][u]%1.
            for c in(0,1):pl(raw,np.round(uu[:,c]*65535).astype(np.int64),3)
            p=np.round(x['P'][u]*ech).astype(np.int64);no=octa(x['N'][u])
            for c in range(3):pl(raw,p[:,c],3)
            for c in range(2):pl(raw,no[:,c],2)
            PP.append(dict(b=n,nv=nv,nt=len(tt),f=['x'],ms=[dict(s=0,n=len(tt),im=im,c=col,r=round(m['r'],3),m=round(m['me'],2),a=0,t=1 if m.get('tr',0)>.3 else 0,p=3 if nom.startswith(('pli','panier')) else 0)]));T=T[e:]
    g=zlib.compress(b''.join(raw),9);ME[nom]=PP;GE.append(('g:'+nom,g));print(nom,len(g)//1024,sum(x['nt'] for x in PP))
TT=[('meta',json.dumps(ME,separators=(',',':')).encode())]+GE
for q,p in IMG.items():
    im=cv2.imread(p,-1);r=min(1024,im.shape[0]);im=im[...,:3] if im.ndim==3 else cv2.cvtColor(im,cv2.COLOR_GRAY2BGR);im=cv2.resize(im,(r,r),interpolation=cv2.INTER_AREA);TT.append((q,cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,88])[1].tobytes()));print(q,im.shape)
ecrit('/root/v/site/pk/objets.bin',TT);print(os.path.getsize('/root/v/site/pk/objets.bin')//1024,'Ko')
