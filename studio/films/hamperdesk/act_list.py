"""step 1: the client pastes a list from Excel, it turns into gift tags"""
import sys; sys.path.insert(0, '/home/claude/biz/films/hamperdesk')
from ptr import Ptr
CSS = '''.note,.nav,.foot,.bar,.top,#side,.msg,.find,.fit,.cols,.after,.hd p,#toast,.link,.paste .line{display:none!important} html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none} .bench{display:block!important;max-width:none!important} #main{max-width:none!important;padding-top:14px!important}
.hd h2{font-size:46px!important} label.lab{font-size:21px!important} #paste{height:299px!important;font-size:19px!important;line-height:33px!important;background-size:100% 33px!important} .paste .btn{font-size:23px!important;padding:14px 26px!important} .tag-n{font-size:25px!important} .tag-c,.tag-d,.tag-g{font-size:18px!important} .tag-x{font-size:21px!important}'''
START = '''()=>{const s=HD.fresh(),o=HD.newOrder();o.sample=true;o.client=Object.assign({},HD.SAMPLE_CLIENT);o.from=HD.SAMPLE_FROM;o.message=HD.SAMPLE_MESSAGE;o.items=Object.assign({},HD.SAMPLE_ITEMS);o.adult=true;s.draft=o;s.orders=s.orders.filter(x=>x.status!=='new');HD.setState(s);HD.ui.view='people';HD.ui.open=null;HD.render();scrollTo(0,0)}'''
P = Ptr(700, 250); PASTE, READ = 26, 96
def start(p): p.add_style_tag(content=CSS); p.evaluate(START); P.add(p)
def at(p, f):
    if P.go(p, f, PASTE, '#paste', .42, .4): p.evaluate("()=>{const t=HD.$('#paste');t.value=HD.sampleText();t.scrollTop=0;t.scrollLeft=0}")
    if P.go(p, f, READ, '[data-do="readList"]', hide=True): p.evaluate("()=>{HD.$('[data-do=\"readList\"]').click()}")
