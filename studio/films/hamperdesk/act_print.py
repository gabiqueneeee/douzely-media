"""step 3: address labels, then gift cards"""
import sys; sys.path.insert(0, '/home/claude/biz/films/hamperdesk')
from ptr import Ptr
import act_list
CSS = act_list.CSS + '''.opts .field,.first figcaption,.hd{display:none!important} .seg button,.opts .btn{font-size:22px!important} .count-n{font-size:24px!important} .prev{display:grid!important;grid-template-columns:430px 1fr!important;gap:26px!important;align-items:start} .first{width:430px!important;margin:0!important} .first .cell{width:430px!important;max-width:none!important} .pages{display:block!important} .pages figure{margin:0!important;width:100%!important} .pages figure+figure{display:none} .pages figcaption{display:none}'''
P = Ptr(560, 118); CARDS = 78
def start(p):
    p.add_style_tag(content=CSS); p.evaluate(act_list.START)
    p.evaluate('''()=>{const o=HD.S.draft,by={};HD.$('#paste').value=HD.sampleText();HD.$('[data-do="readList"]').click();o.people.forEach(q=>by[q.row]=q);by[5].phone='0000 0005';by[6].address='Flat 4B, 7/F, '+by[6].address;by[12].district='Causeway Bay';by[15].message='';by[21].phone='0000 0020';o.people=o.people.filter(q=>q.row!==19);
      o.day=HD.workdays(HD.earliest(HD.now(),HD.S.shop),6,HD.S.shop);HD.act.send();const x=HD.byRef(o.ref);x.status='confirmed';x.snap=HD.snapshot(HD.S.shop);HD.after=null;HD.ui.pick='o:'+x.id;HD.ui.what='labels';HD.ui.view='labels';HD.render();scrollTo(0,0)}''')
    P.add(p); p.clock.run_for(4000)
def at(p, f):
    if P.go(p, f, CARDS, '[data-do="what"][data-a="cards"]'): p.evaluate("()=>{HD.$('[data-do=\"what\"][data-a=\"cards\"]').click();scrollTo(0,0)}")
