# paquets.py : regroupe les images des points de vue (512 fichiers au plus par version) ; à lancer en dernier
# un paquet = longueur (4 octets), sommaire JSON {nom:[début,longueur]}, puis les fichiers bout à bout
import os,json,glob,struct,shutil
S='/root/v/site/';D='/root/v/site/pk/';shutil.rmtree(D,ignore_errors=True);os.makedirs(D)
def pk(o,L):
    T={};b=b''
    for n,p in L:d=open(p,'rb').read();T[n]=[len(b),len(d)];b+=d
    h=json.dumps(T,separators=(',',':')).encode();open(D+o,'wb').write(struct.pack('<I',len(h))+h+b)
g=json.load(open(S+'vz/geo.json'));N=sorted(g['inf']);V=S+'vz/'
def L_(n,k):return[(f'{n}-{x}',f'{V}{n}-{x}.webp') for x in k if os.path.exists(f'{V}{n}-{x}.webp')]
for n in N:pk(f'{n}-P.bin',L_(n,('p','pa','r')));pk(f'{n}-I.bin',L_(n,('i','a','e','ea')))
J=[n for n in N if os.path.exists(f'{V}{n}-j.webp')];g['jg']={}
for i in range(0,len(J),3):
    pk(f'J{i//3}.bin',[x for n in J[i:i+3] for x in L_(n,('q','j'))])
    for n in J[i:i+3]:g['jg'][n]=i//3
pk('sons.bin',[(os.path.basename(p)[:-4],p) for p in sorted(glob.glob(S+'snd/v-*.mp3')+glob.glob(S+'snd/p-*.mp3'))])
json.dump(g,open(V+'geo.json','w'),separators=(',',':'));F=glob.glob(D+'*');print(len(F),'paquets',sum(map(os.path.getsize,F))//10**6,'Mo, le plus gros',max(map(os.path.getsize,F))//1024,'Ko')
