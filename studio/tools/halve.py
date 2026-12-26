"""divides the offer prices by two, once, in the published sites and in their sources"""
import re,os,sys,json
M={
'flatquote':[('8,000–12,000','4,000–6,000'),('HK$1,200','HK$600'),('HK$25,000','HK$12,500'),('HK$1,800','HK$900'),('HK$3,000 to 5,000','HK$1,500 to 2,500'),('HK$3,000 至 5,000','HK$1,500 至 2,500')],
'hamperdesk':[('HK$9,800','HK$4,900'),('HK$4,900','HK$2,450'),('HK$18,000','HK$9,000'),('HK$2,000','HK$1,000')],
'squadbook':[('HK$6,000','HK$3,000'),('HK$12,000','HK$6,000'),('HK$900','HK$450'),('HK$16,800','HK$8,400'),('HK$22,800','HK$11,400'),('(6,000 + 12 &#215; 900)','(3,000 + 12 &#215; 450)'),('(12,000 + 12 &#215; 900)','(6,000 + 12 &#215; 450)')],
'opendaykit':[('HK$8,000','HK$4,000'),('HK$15,000','HK$7,500'),('HK$600','HK$300')],
'secondorder':[('US$600','US$300'),('US$900','US$450'),('US$350','US$175'),('600 US$','300 US$'),('900 US$','450 US$'),('350 US$','175 US$')],
'lightershop':[('US$900','US$450'),('HK$7,000','HK$3,500'),('US$1,250 (HK$9,800)','US$625 (HK$4,900)'),('US$300','US$150')],
'mendmyapp':[('US$120','US$60'),('US$300','US$150'),('US$850','US$425'),('US$1,650','US$825'),('US$400','US$200')],
'biendit':[('US$600','US$300'),('US$400','US$200'),('600 美元','300 美元'),('400 美元','200 美元')],
'bestbits':[('US$480','US$240'),('US$720','US$360'),('480 US$','240 US$'),('720 US$','360 US$')],
'visitornotes':[('HK$1,500','HK$750'),('HK$3,800','HK$1,900')],
'fivedaysite':[('HK$9,800','HK$4,900'),('US$1,250','US$625'),('HK$2,000','HK$1,000'),('HK$800','HK$400')],
'choirbird':[('US$5.99','US$2.99'),('US$39.99','US$19.99')],
}
def one(p,pairs,skip=()):
    s=open(p,encoding='utf8',errors='surrogateescape').read();d=dict(pairs)
    rx=re.compile('|'.join(re.escape(a).replace(r'\ ','[ \u00a0\u202f]') for a in sorted(d,key=len,reverse=True)))
    n=[0]
    def f(m):
        k=re.sub('[\u00a0\u202f]',' ',m.group(0))
        if re.match(r'[0-9]',s[m.end():m.end()+1] or ' ') or (k[0].isdigit() and re.match('[0-9,.]',s[m.start()-1:m.start()] or ' ')): return m.group(0)
        n[0]+=1;out=d[k]
        for sp in '\u00a0\u202f':
            if sp in m.group(0): out=out.replace(' ',sp)
        return out
    t=rx.sub(f,s)
    if n[0]: open(p,'w',encoding='utf8',errors='surrogateescape').write(t);print(f'{n[0]:3}',p)
# files that hold sample shops or invented menus with the same figures are left alone
SKIP={'fivedaysite':r'js-d256ec|common\.js','squadbook':r'js-8579dd','lightershop':r'js-a2190d'}
def tree(root,slug):
    for r,ds,fs in os.walk(root):
        ds[:]=[d for d in ds if d not in('node_modules','.git','_work','_make')]
        for f in sorted(fs):
            if f.endswith(('.html','.js','.mjs','.json','.webmanifest','.txt','.md')) and not(slug in SKIP and re.search(SKIP[slug],f)): one(os.path.join(r,f),M[slug])
if __name__=='__main__':
    mark='/home/claude/biz/tools/.halved'
    if os.path.exists(mark): sys.exit('already done')
    for s in M:
        for root in ('/home/claude/douzely-media/sites/'+s,'/home/claude/biz/sites/'+s):
            if os.path.isdir(root) : tree(root,s)
    one('/home/claude/biz/choirbird/sing/index.html',M['choirbird'])
    open(mark,'w').write('25 Dec 2026')
