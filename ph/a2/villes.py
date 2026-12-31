# villes.py : un paquet par panorama ; puis la géométrie, un paquet compressé par étage (geo.json ne garde que le plan)
import os,json,struct,gzip,base64
S='/root/v/site/';D=S+'pk/'
def pk(o,L):
    T={};b=b''
    for n,d in L:T[n]=[len(b),len(d)];b+=d
    h=json.dumps(T,separators=(',',':')).encode();open(D+o,'wb').write(struct.pack('<I',len(h))+h+b)
R=lambda p:open(p,'rb').read()
B=S+'bg/';pk('V-pan.bin',[(x,R(B+f)) for x,f in(('pan','pan.webp'),('pan-m','pan-m.webp'),('pan-y','pan-y.webp'),('pan-s','pan-s.webp'),('panp','panp.webp'))])
pk('V-pan6.bin',[(x,R(B+f)) for x,f in(('pan','pan6.webp'),('pan-m','pan-m.webp'),('pan-y','pan-y.webp'),('pan-s','pan-s.webp'),('panp','panp.webp'))])
for k in('pansh','panhk','pansin','panbor'):pk(f'V-{k}.bin',[(k+x,R(f'/root/pan2/out/{k}{x}.webp')) for x in('','-m','-y','-s','p')])
g=json.load(open(S+'vz/geo.json'))
if 'd' in g['z'][0]:json.dump(g,open('/root/ph/geo-complet.json','w'),separators=(',',':'))
else:
    z=json.load(open('/root/ph/geo-complet.json'))['z'];g['z']=z
for i,z in enumerate(g['z']):open(D+f'G{i}.bin','wb').write(base64.b64decode(z.pop("d")))
json.dump(g,open(S+'vz/geo.json','w'),separators=(',',':'))
print({f:os.path.getsize(D+f)//1024 for f in sorted(os.listdir(D)) if f[0] in'V' or f[0]=='G' and f[2]=='.'},'geo',os.path.getsize(S+'vz/geo.json')//1024)
