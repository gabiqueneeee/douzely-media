"""step 2: the office pastes the bank lines, SquadBook finds each family, the list shows who has paid"""
import sys; sys.path.insert(0, '/home/claude/biz/films/squadbook')
from fing import *
F = Fing(300, 560); PASTE, REC = 26, 118
def start(p):
    p.clock.set_system_time('2027-01-09T18:20:00'); p.add_style_tag(content=CSS + '.club,.bar,.desk>nav,.bank .row{display:none!important}#bank{font-size:17px!important;height:236px!important}.bank label{font-size:22px!important}')
    p.evaluate("()=>{SB.s=DATA.sample();SB.s.news=[];SB.ui.bank='';location.hash='office/bank';SB.render(true);scrollTo(0,0)}"); F.add(p)
def at(p, f):
    if F.go(p, f, PASTE, '#bank', click=False): p.evaluate("()=>SB.setBank(DATA.bankLines(SB.s))")
    if f == 44: at.y = p.evaluate("()=>{const e=[...document.querySelectorAll('.bank>div')][1];return e?e.getBoundingClientRect().top+scrollY-2:300}")
    if f >= 44: glide(p, f, 44, 66, 0, at.y)
    F.go(p, f, REC, '[data-k=record]')
    if f in (REC + 1, REC + 2): p.evaluate("()=>scrollTo(0,0)")
