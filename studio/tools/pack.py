"""Prepare a site for upload: join neighbouring local scripts / styles into files under 58 KB. usage: pack.py SLUG  -> sites/SLUG/_pub"""
import sys,os,re,shutil,hashlib
s=sys.argv[1]; D=f'/home/claude/biz/sites/{s}/'; O=D+'_pub/'; shutil.rmtree(O,ignore_errors=True); os.makedirs(O); MAX=58000; made={}
NM='/home/claude/biz/fonts/node_modules/'
def cdn(t):
    """embedded fonts -> the same open font files on the public npm mirror"""
    def one(m):
        b=m.group(0)
        if 'data:' not in b: return b
        fam=re.search(r"font-family:\s*['\"]?([^'\";]+)",b).group(1).strip(); w=(re.search(r'font-weight:\s*([^;}]+)',b) or [0,'400'])[1].strip(); st='italic' if re.search(r'font-style:\s*italic',b) else 'normal'; g=re.sub(r' (Variable|VF)$','',fam).lower().replace(' ','-')
        SP={'Bricolage Big':('@fontsource-variable/bricolage-grotesque','bricolage-grotesque-latin-standard-normal.woff2','82%'),'Bricolage Small':('@fontsource-variable/bricolage-grotesque','bricolage-grotesque-latin-standard-normal.woff2','93%')}
        if fam in SP:   # one fixed cut of a variable font: the browser keeps to the width named here
            pk,f,wd=SP[fam]; v=re.search(r'"version": "([^"]+)"',open(NM+pk+'/package.json').read()).group(1); return re.sub(r'url\(["\']?data:[^)]*\)',f'url(https://cdn.jsdelivr.net/npm/{pk}@{v}/files/{f})',b).replace('font-display','font-stretch:'+wd+';font-display',1)
        for pk,fs in (('@fontsource-variable/'+g,[f'{g}-latin-{x}-{st}.woff2' for x in ('wght','standard','full')]),('@fontsource/'+g,[f'{g}-latin-{w}-{st}.woff2'])):
            if (' ' in w)!=('variable' in pk): continue
            for f in fs:
                if os.path.exists(NM+pk+'/files/'+f):
                    v=re.search(r'"version": "([^"]+)"',open(NM+pk+'/package.json').read()).group(1); u=f'https://cdn.jsdelivr.net/npm/{pk}@{v}/files/{f}'; print('font',fam,w,u); return re.sub(r'url\(["\']?data:[^)]*\)',f'url({u})',b)
        raise SystemExit(f'no public file for font {fam} {w}')
    return re.sub(r'@font-face\s*\{[^}]*\}',one,t)
rd=lambda f:(lambda x:cdn(x) if f.endswith('.css') else x.replace('No server, no outside requests: what you type','No server. Fonts load from jsDelivr; what you type'))(open(D+f,encoding='utf-8').read()); blen=lambda t:len(t.encode())
def join(names,ext,tagf):
    out=[];cur=[];n=0
    def flush():
        nonlocal cur,n
        if cur:
            t='\n'.join(('/* '+f+' */\n' if len(cur)>1 else '')+rd(f)+(';' if ext=='js' else '') for f in cur); k=ext+'-'+hashlib.md5(t.encode()).hexdigest()[:6]+'.'+ext if len(cur)>1 else cur[0]; open(O+k,'w',encoding='utf-8').write(t if len(cur)>1 else rd(cur[0])); out.append(k); cur=[];n=0
    for f in names:
        b=blen(rd(f))+60
        if f in ('ring.js','keys.js','lexicon.js','address.js','engine.js'): flush(); cur=[f]; flush(); continue
        if n+b>MAX: flush()
        cur.append(f); n+=b
    flush(); return out
SW='sw.js' if os.path.exists(D+'sw.js') else None
for h in sorted(f for f in os.listdir(D) if f.endswith('.html')):
    t=rd(h)
    def js(m): L=re.findall(r'src="([^"]+)"',m.group(0)); d=' defer' if 'defer' in m.group(0) else ''; return '\n'.join(f'<script src="{k}"{d}></script>' for k in join(L,'js',None))+'\n'
    def css(m): L=re.findall(r'href="([^"]+)"',m.group(0)); return '\n'.join(f'<link rel="stylesheet" href="{k}">' for k in join(L,'css',None))+'\n'
    if 1:
        t=re.sub(r'(?:<script(?: defer)? src="[^":]+\.js"(?: defer)?></script>\s*)+',js,t); t=re.sub(r'(?:<link rel="stylesheet" href="[^":]+\.css">\s*)+',css,t)
    open(O+h,'w',encoding='utf-8').write(t)
have=set(os.listdir(O)); allt=''.join(open(O+f,encoding='utf-8').read() for f in have)
for f in sorted(os.listdir(D)):
    if os.path.isfile(D+f) and f!='status.json' and f not in have and (f in('README.md','sw.js') or re.search(r'["\'(/]'+re.escape(f),allt)): open(O+f,'w',encoding='utf-8').write(rd(f))
if SW: L=[f for f in sorted(os.listdir(O)) if f.endswith(('.html','.css','.js')) and f!='sw.js']; x=open(O+'sw.js',encoding='utf-8').read(); y=re.sub(r"FILES = \[[^\]]*\]",'FILES = '+str(L),x); assert x!=y; open(O+'sw.js','w',encoding='utf-8').write(y)
tot=0
for f in sorted(os.listdir(O)): b=open(O+f,'rb').read(); tot+=1; print(f,len(b),'sha256:'+hashlib.sha256(b).hexdigest()+':'+O+f if len(b.decode())>=2000 else 'INLINE')
print(tot,'files')
