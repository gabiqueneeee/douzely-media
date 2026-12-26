# A little shop. Every app you add lands on its roof.
from kit import *
FIRST = 3
NAMES = ['REVIEWS','POP-UPS','CHAT','POP-UPS 2','UPSELL','COUNTDOWN','REVIEWS 2','WHEEL','SEARCH','OLD APP','???','POP-UPS 3']
COL = ['#ffc21a','#ff5e4d','#2f7bf6','#17915a','#ff8a2a','#8d5bd0','#e0447c','#14304a']
def build(frames, a={}):
    s = reset(bg=hexc('#dceef9')); floor('#cfe5f3'); studio(); world_physics(frames)
    g = bpy.data.objects['floor']; solid(g, 'PASSIVE', shape='MESH')
    # the shop
    W = mat('#fffaf0', .55); body = box((2.3,1.5,1.7), (0,0,.95), W, .08); solid(body, 'PASSIVE'); base = box((2.6,1.8,.12), (0,0,.06), mat('#b9c9d4'), .03); solid(base, 'PASSIVE')
    for i in range(6):
        x = -1.04+i*.416; o = box((.4,.75,.1), (x,-1.0,1.62), mat('#ff5e4d' if i%2==0 else '#fffaf0', .5), .04, (math.radians(24),0,0)); tube(.2,.1,(x,-1.32,1.475),mat('#ff5e4d' if i%2==0 else '#fffaf0', .5),(math.radians(24)+0,0,0),.02)
    roof = box((2.5,1.7,.14), (0,0,1.87), mat('#14304a'), .04); solid(roof, 'PASSIVE')
    box((.62,.06,1.05), (-.55,-.76,.62), mat('#14304a',.3), .03); ball(.045,(-.33,-.81,.62),mat('#ffc21a',.25,1)); box((.95,.06,.62), (.5,-.76,.82), mat('#9fd0ee',.08), .03)
    e = [ball(.1,(x,-.83,.9),mat('#ffffff',.2)) for x in (.33,.67)]; p = [ball(.05,(x,-.92,.9),mat('#111111',.2)) for x in (.33,.67)]
    for q in p: key(q,'location',1,q.location.copy()); key(q,'location',round(frames*.12),q.location.copy()); q.location.z += .045; q.keyframe_insert('location',frame=round(frames*.2))
    # the apps
    n = len(a.get('names', NAMES)); first = FIRST; gap = (frames*.8-first)/n
    for i,t in enumerate(a.get('names', NAMES)):
        wd = .55+.105*len(t); h = random.choice([.44,.5,.56]); o = box((wd,.62,h), (random.uniform(-.5,.5), random.uniform(-.12,.12), 6.0+random.random()*.4), mat(COL[i%8],.38), .07, (random.uniform(-.12,.12), random.uniform(-.25,.25), random.uniform(-.25,.25)))
        words(t, .205, (0,-.316,0), mat('#ffffff',.4), parent=o); words(t, .205, (0,0,h/2+.004), mat('#ffffff',.4), rot=(0,0,0), parent=o); solid(o, mass=1.2, bounce=.05, friction=.95); release(o, round(first+i*gap))
    c, l = camera((1.2,-10.4,2.9), (0,0,2.0), 46); key(c,'location',1,c.location.copy()); c.location = (.2,-13.2,4.1); c.keyframe_insert('location',frame=round(frames*.8)); key(l,'location',1,l.location.copy()); l.location = (0,0,2.75); l.keyframe_insert('location',frame=round(frames*.8))
    return s

PRICES = [15,29,25,19,20,12,15,14,19,19,24,29]
def events(frames, a={}): # when each box lands: [second, sound, how], and the bill that grows
    n = len(a.get('names', NAMES)); gap = (frames*.8-FIRST)/n; t = [(FIRST+i*gap)/FPS+.88 for i in range(n)]; P = a.get('prices', PRICES)
    return [[round(x,2),'thud',{'gain':.55+.03*i,'pitch':1.35-.05*i}] for i,x in enumerate(t)], [[round(x,2),sum(P[:i+1])] for i,x in enumerate(t)]
