from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
import glob
R='/home/claude/biz/fonts/node_modules/'; D='/home/claude/biz/films/mendmyapp/fonts/'
f=TTFont(glob.glob(R+'@fontsource/archivo-black/files/*latin-400-normal.woff2')[0]); f.flavor=None; f.save(D+'black.ttf')
s=[p for p in glob.glob(R+'@fontsource-variable/archivo/files/*latin-*normal.woff2') if 'ext' not in p]; print(s)
s=sorted(s,key=lambda p:('wght' not in p))[0]
for n,w in (('a7',700),('a6',600)):
    f=TTFont(s); print([a.axisTag for a in f['fvar'].axes]); L={'wght':w}; [L.setdefault(a.axisTag,a.defaultValue) for a in f['fvar'].axes]; f=instancer.instantiateVariableFont(f,L); f.flavor=None; f.save(D+n+'.ttf')
f=TTFont(glob.glob(R+'@fontsource/ibm-plex-mono/files/*latin-500-normal.woff2')[0]); f.flavor=None; f.save(D+'mono.ttf')
