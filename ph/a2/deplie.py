# deplie.py dossier echelle [salle] : un atlas par salle, plusieurs pages de 4096
import pickle,numpy as np,xatlas,time,sys
from concurrent.futures import ProcessPoolExecutor
O=sys.argv[1];K=float(sys.argv[2]);d=pickle.load(open(O+'/geo1.pkl','rb'));OB=d['OB'];PT=d['PT']
E=sys.argv[4] if len(sys.argv)>4 else 'rez'
def salle(c):
    if E=='rez':return 'L' if c[0]<-5.35 else 'K' if c[1]<-7.02 else 'S'
    if E=='haut':return 'T' if c[0]>5.25 else 'H'
    return 'A'
def fait(sa):
    t0=time.time();A=xatlas.Atlas();idx=[]
    for j,p in enumerate(PT):
        x=OB[p['o']];t=x['t'][p['w']];u,inv=np.unique(t.reshape(-1),return_inverse=True);a=x['a'][u]
        if salle((a[:,:3].min(0)+a[:,:3].max(0))/2)!=sa:continue
        t=inv.reshape(-1,3).astype(np.uint32)
        if p.get('fl'):t=t[:,::-1].copy();a=a.copy();a[:,3:6]*=-1
        A.add_mesh(((a[:,:3]-a[:,:3].min(0))/(p['p']*K)).astype(np.float32),t,a[:,3:6].astype(np.float32));idx.append((j,u))
    c=xatlas.ChartOptions();c.max_iterations=2;c.normal_deviation_weight=1.;c.max_cost=6.;c.normal_seam_weight=.5;c.roundness_weight=.02;c.straightness_weight=4.
    q=xatlas.PackOptions();q.resolution=4096;q.padding=2;q.blockAlign=True;q.texels_per_unit=1.;q.bilinear=True;q.bruteForce=False;q.max_chart_size=4088
    A.generate(c,q);print(sa,len(idx),'pages',A.atlas_count,A.width,A.height,'pièces',A.chart_count,[round(A.get_utilization(i),2) for i in range(A.atlas_count)],'%.0fs'%(time.time()-t0),flush=True)
    R=[]
    for k,(j,u) in enumerate(idx):
        vm,ind,uv=A[k];pg=np.array(A.get_mesh_vertex_assignment(k)[0]);R.append((j,u[vm],ind,uv.astype(np.float32),pg))
    return sa,A.atlas_count,R
if __name__=='__main__':
    S=sys.argv[3].split(',')
    with ProcessPoolExecutor(2) as ex:
        for sa,n,R in ex.map(fait,S):pickle.dump((n,R),open(O+f'/atl-{sa}.pkl','wb'))
