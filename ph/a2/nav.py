# nav.py : où l'on peut marcher (grille de 5 cm), et les plans pour placer les points de vue
import numpy as np,json,sys
from scipy import ndimage as nd
from PIL import Image,ImageDraw
R=.05
def grille(npz,x0,x1,y0,y1,z0,ray=.20,h=(.19,1.72)):
    G=np.load(npz,allow_pickle=True);V,I,C=G['V'],G['I'],G['C'];keep=np.ones(len(I),bool)
    for n,a,b,t in C:
        if n in('b-tapis','b-gradin','l-aile','l-tamb','l-tapis','cb-m') or t in(1,27) or n.startswith('mic-'):keep[int(a):int(a)+int(b)]=False
    ks=keep.copy()
    for n,a,b,t in C:
        if n in('bassin','eau-jac','eau-bain') or n.startswith(('marche','basket')):ks[int(a):int(a)+int(b)]=False;
    for n,a,b,t in C:
        if n.startswith('basket'):keep[int(a):int(a)+int(b)]=False
    Tk=V[I[ks]];T=V[I[keep]];z=T[:,:,2]-z0;W,H=int((x1-x0)/R)+1,int((y1-y0)/R)+1;ob=np.zeros((H,W),bool);sol=np.zeros((H,W),bool);n_=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);ar=np.linalg.norm(n_,axis=1);nz=np.abs(n_[:,2])/(ar+1e-9)
    def pose(S,M,zf):
        for t in S:
            L=max(np.linalg.norm(t[1]-t[0]),np.linalg.norm(t[2]-t[0]),np.linalg.norm(t[2]-t[1]));k=max(1,int(np.ceil(L/.03)));k=min(k,700);u,v=np.meshgrid(np.arange(k+1),np.arange(k+1));m=u+v<=k;u=u[m]/k;v=v[m]/k;p=t[0]+(t[1]-t[0])*u[:,None]+(t[2]-t[0])*v[:,None];zz=p[:,2]-z0;q=(zz>zf[0])&(zz<zf[1]);p=p[q];a=((p[:,0]-x0)/R+.5).astype(int);b=((p[:,1]-y0)/R+.5).astype(int);q=(a>=0)&(a<W)&(b>=0)&(b<H);M[b[q],a[q]]=True
    inb=(T[:,:,0].max(1)>x0)&(T[:,:,0].min(1)<x1)&(T[:,:,1].max(1)>y0)&(T[:,:,1].min(1)<y1)
    pose(T[inb&(z.max(1)>h[0])&(z.min(1)<h[1])],ob,h);zk=Tk[:,:,2]-z0;nk=np.cross(Tk[:,1]-Tk[:,0],Tk[:,2]-Tk[:,0]);nk=np.abs(nk[:,2])/(np.linalg.norm(nk,axis=1)+1e-9);pose(Tk[(Tk[:,:,0].max(1)>x0)&(Tk[:,:,0].min(1)<x1)&(zk.max(1)>-.40)&(zk.min(1)<.07)&(nk>.7)],sol,(-.40 if z0>8 else -.06,.07));sol=nd.binary_closing(sol,iterations=2)|sol
    for v in json.loads(str(G['vitres'])):
        o,u=np.array(v['o']),np.array(v['u'])
        if o[2]-z0<1.2 and o[2]+v['v'][2]-z0>.5:
            k=int(np.linalg.norm(u)/.02)+1;p=o+u*np.linspace(0,1,k)[:,None];a=((p[:,0]-x0)/R+.5).astype(int);b=((p[:,1]-y0)/R+.5).astype(int);q=(a>=0)&(a<W)&(b>=0)&(b<H);ob[b[q],a[q]]=True
    if 'geo-club' in npz:a=lambda v,o:int((v-o)/R+.5);sol[a(-6.98,y0):a(-1.03,y0),a(-4.8,x0):a(-2.0,x0)]=True
    if 'geo-hall' in npz:a=lambda v,o:int((v-o)/R+.5);ob[a(5.9,y0):a(8.15,y0),a(-.62,x0):a(.62,x0)]=False;sol[a(6.,y0):a(8.2,y0),a(-.9,x0):a(.9,x0)]=True
    yy,xx=np.mgrid[-9:10,-9:10];d=(xx**2+yy**2)*R*R<=ray*ray;l=sol&~nd.binary_dilation(ob,structure=d);return l,sol,ob
def carte(l,sol,ob,x0,y0,NN,out,ech=8):
    H,W=l.shape;a=np.zeros((H,W,3),np.uint8);a[sol]=(60,60,70);a[l]=(60,120,80);a[ob]=(190,170,120);im=Image.fromarray(a[::-1]).resize((W*ech//2,H*ech//2),Image.NEAREST);d=ImageDraw.Draw(im);k=ech/2/R
    for g in range(int(np.floor(x0)),int(x0+W*R)+1):d.line(((g-x0)*k,0,(g-x0)*k,im.height),(255,60,60) if g%5==0 else (90,40,40));d.text(((g-x0)*k+2,2),str(g),(255,255,0))
    for g in range(int(np.floor(y0)),int(y0+H*R)+1):d.line((0,im.height-(g-y0)*k,im.width,im.height-(g-y0)*k),(255,60,60) if g%5==0 else (90,40,40));d.text((2,im.height-(g-y0)*k),str(g),(0,255,255))
    for n,p in NN.items():x,y=(p[0]-x0)*k,im.height-(p[1]-y0)*k;d.ellipse((x-5,y-5,x+5,y+5),fill=(255,0,255));d.text((x+6,y-6),n,(255,255,255))
    im.save(out)
NIV=dict(rez=('/root/ph/geo-rez.npz',-12.,5.,-12.8,2.,0.),haut=('/root/ph/geo-haut.npz',-6.,20.5,-10.4,3.8,3.82),garage=('/root/ph/geo-garage.npz',-7.4,7.4,-5.6,4.8,-9.),toit=('/root/ph/geo-garage.npz',-10.,8.,-11.,6.,8.1),club=('/root/ph/geo-club.npz',-9.4,9.4,-7.4,5.4,-14.),hotel=('/root/ph/geo-hotel.npz',-13.,13.,-3.4,1.6,-19.),hall=('/root/ph/geo-hall.npz',-14.,14.,-7.4,12.8,-26.),cabine=('/root/ph/geo-cabine.npz',-1.2,1.2,-1.2,1.2,-30.))
if __name__=='__main__':
    NN={};exec(open('/root/ph/a2/noeuds.py').read())
    for n in sys.argv[1:]:
        f,x0,x1,y0,y1,z0=NIV[n];l,s,o=grille(f,x0,x1,y0,y1,z0);carte(l,s,o,x0,y0,{k:v for k,v in NN.items() if z0-.5<v[2]-1.0<z0+1.2},f'/tmp/n_{n}.png',10 if n!='haut' else 8);print(n,l.shape,l.mean().round(3))
        for k,v in NN.items():
            if z0-.5<v[2]-1.0<z0+1.2 and not l[int((v[1]-y0)/R+.5),int((v[0]-x0)/R+.5)]:print('  bloqué',k)
