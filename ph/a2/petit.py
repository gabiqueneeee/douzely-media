# petit.py dossier : petites versions (1536 px) et liste des points de vue, ajoutée à geo.json
import sys,json,os,glob
from PIL import Image
D=sys.argv[1];O='/root/v/site/vz/';g=json.load(open(O+'geo.json'));g['inf']={}
for f in sorted(glob.glob(D+'/*.json')):
    n=os.path.basename(f)[:-5]
    if n not in g['n'] or not os.path.exists(f'{D}/{n}-i.webp'):continue
    j=json.load(open(f));g['inf'][n]={k:j[k] for k in('w','h','a','e') if k in j}|({'j':1} if os.path.exists(f'{D}/{n}-j.webp') else {});w=min(1536,j['w']);h=round(w*j['h']/j['w'])
    for s,t,q in(('i','p',82),('j','q',80),('a','pa',80)):
        p=f'{D}/{n}-{s}.webp'
        if not os.path.exists(p):continue
        o=O+f'{n}-{t}.webp'
        if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(p):
            i=Image.open(p);i=i.convert('L') if s=='a' else i.convert('RGB');i.resize((w,h),Image.LANCZOS).save(o,quality=q,method=6)
        if os.path.abspath(D)!=os.path.abspath(O):os.system(f'cp -u {p} {O}{n}-{s}.webp')
    for s in('r','e','ea'):
        if os.path.exists(f'{D}/{n}-{s}.webp') and os.path.abspath(D)!=os.path.abspath(O):os.system(f'cp -u {D}/{n}-{s}.webp {O}')
json.dump(g,open(O+'geo.json','w'),separators=(',',':'));print(len(g['inf']),'vues',sum(os.path.getsize(p) for p in glob.glob(O+'*-p.webp'))//1024,'Ko petites')
