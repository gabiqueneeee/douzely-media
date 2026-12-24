"""step 2: one tag is yellow, the floor is missing; the client types it, the tag turns white"""
import sys; sys.path.insert(0, '/home/claude/biz/films/hamperdesk')
from ptr import Ptr
import act_list
CSS = act_list.CSS.replace('.hd p', '.hd,.paste') + '''.tag-edit details{display:none!important} .tag-n{font-size:27px!important} .tag-c,.tag-d,.tag-g{font-size:19px!important} .tag-x{font-size:23px!important} .tag-r{font-size:18px!important} .why{font-size:25px!important} .f-address label{font-size:19px} .f-address textarea{font-size:23px!important;min-height:104px!important} .tag-edit .btn{font-size:23px!important;padding:12px 26px!important}'''
P = Ptr(420, 430); OPEN, TYPE, SAVE = 40, 74, 122; T = 'Flat 4B, 7/F, '
def start(p):
    p.add_style_tag(content=CSS); p.evaluate(act_list.START)
    p.evaluate('''()=>{const o=HD.S.draft;HD.$('#paste').value=HD.sampleText();HD.$('[data-do="readList"]').click();const by={};o.people.forEach(q=>by[q.row]=q);by[5].phone='0000 0005';by[12].district='Causeway Bay';by[15].message='';by[21].phone='0000 0020';o.people=o.people.filter(q=>q.row!==19);HD.render();scrollTo(0,0)}''')
    P.add(p); p.clock.run_for(4000)
def at(p, f):
    if P.go(p, f, OPEN, '.tag.todo .tag-b'): p.evaluate("()=>{HD.$('.tag.todo .tag-b').click();const e=HD.$('#ptr');}")
    if f == OPEN + 1: p.evaluate("()=>{window.__y=scrollY;const e=HD.$('.tag.open textarea');window.__a=e.value;e.focus()}")
    if TYPE <= f < TYPE + 2 * len(T) and (f - TYPE) % 2 == 0: p.evaluate("s=>{const e=HD.$('.tag.open textarea');e.value=s+window.__a;e.dispatchEvent(new Event('input',{bubbles:true}))}", T[:(f - TYPE) // 2 + 1])
    if P.go(p, f, SAVE, '.tag.open [data-do="saveTag"]', hide=True): p.evaluate("()=>{HD.$('.tag.open [data-do=\"saveTag\"]').click()}")
    if f == SAVE + 1: p.evaluate("()=>{window.__y=scrollY;document.activeElement.blur()}")
    if SAVE + 4 <= f <= SAVE + 22: x = (f - SAVE - 4) / 18; p.evaluate("x=>scrollTo(0,window.__y*(1-x*x*(3-2*x)))", x)
