"""step 3: the coach ticks the children, the phone has no signal"""
import sys; sys.path.insert(0, '/home/claude/biz/films/squadbook')
from fing import *
TICKS = [(24, 'Ada', 'here'), (40, 'Felix', 'here'), (56, 'Hana', 'late'), (72, 'Inès', 'here'), (88, 'Jonah', 'away'), (104, 'Kai', 'here'), (120, 'Lok Yan', 'here')]
F = Fing(330, 600); P = {}
def start(p):
    p.clock.set_system_time('2027-01-09T08:52:00')
    p.add_style_tag(content=CSS + '.pitch{display:flex;flex-direction:column}.signal{order:-1;margin:0 0 12px!important;background:var(--yellow);color:var(--night)!important;padding:9px 12px;border-radius:4px;font-size:18px!important;line-height:1.25}')
    p.evaluate("()=>{SB.s=DATA.sample();SB.s.news=[];location.hash='coach/fu8';SB.render(true);scrollTo(0,0)}"); p.context.set_offline(True); p.wait_for_timeout(200); p.evaluate("()=>SB.render(true)"); F.add(p)
    for t, n, w in TICKS: P[t] = '[data-k="m-%s-%s"]' % (p.evaluate("n=>SB.s.children.find(x=>x.name.startsWith(n)).id", n), w)
def at(p, f):
    n = min([t for t in P if t + 5 >= f] or [0])
    if n: F.go(p, f, n, P[n], lead=11 if n > 24 else 18)
