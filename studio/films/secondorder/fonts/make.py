from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
R='/home/claude/biz/fonts/node_modules/@fontsource-variable/'
B=R+'bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2'; I=R+'instrument-sans/files/instrument-sans-latin-wght-normal.woff2'
D='/home/claude/biz/films/secondorder/fonts/'
for n,s,l in (('big',B,dict(opsz=96,wdth=82,wght=800)),('bigw',B,dict(opsz=96,wdth=100,wght=800)),('small',B,dict(opsz=30,wdth=93,wght=700)),('ins',I,dict(wght=600))):
    f=TTFont(s); f=instancer.instantiateVariableFont(f,l,overlap=instancer.OverlapMode.REMOVE if False else instancer.OverlapMode.KEEP_AND_SET_FLAGS); f.flavor=None; f.save(D+n+'.ttf'); print(n)
