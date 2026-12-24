"""film of the app: a list pasted from Excel -> gift tags -> address labels"""
CSS = '''.note,.nav,.foot,.bar,#side,.msg,.find,.fit,.cols,.after,.hd p,#toast,.link{display:none!important} html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none} .bench{display:block!important;max-width:none!important} #main{max-width:none!important} #paste{height:372px!important;font-size:16.5px} .top{padding-bottom:10px}'''
def start(p):
    p.add_style_tag(content=CSS)
    p.evaluate('''()=>{const s=HD.fresh(),o=HD.newOrder();o.sample=true;o.client=Object.assign({},HD.SAMPLE_CLIENT);o.from=HD.SAMPLE_FROM;o.message=HD.SAMPLE_MESSAGE;o.items=Object.assign({},HD.SAMPLE_ITEMS);o.adult=true;s.draft=o;s.orders=s.orders.filter(x=>x.status!=='new');HD.setState(s);HD.ui.view='people';HD.ui.open=null;HD.render();scrollTo(0,0)}''')
PASTE, READ, LABELS = 14, 50, 160
def at(p, f):
    if f == PASTE: p.evaluate("()=>{const t=HD.$('#paste');t.value=HD.sampleText();t.scrollTop=0;t.scrollLeft=0}")
    if f == READ: p.evaluate("()=>{HD.$('[data-do=\"readList\"]').click()}")
    if f == LABELS: p.evaluate('''()=>{const o=HD.S.draft,by={};o.people.forEach(q=>by[q.row]=q);by[5].phone='0000 0005';by[6].address='4/F, '+by[6].address;by[12].district='Causeway Bay';by[15].message='';by[21].phone='0000 0020';o.people=o.people.filter(q=>q.row!==19);
      o.day=HD.workdays(HD.earliest(HD.now(),HD.S.shop),6,HD.S.shop);HD.act.send();const x=HD.byRef(o.ref);x.status='confirmed';x.snap=HD.snapshot(HD.S.shop);HD.after=null;HD.ui.pick='o:'+x.id;HD.ui.what='labels';HD.ui.view='labels';HD.render();scrollTo(0,0)}''')

    if LABELS + 22 <= f <= LABELS + 72: x = (f - LABELS - 22) / 50; p.evaluate(f"()=>scrollTo(0,{400 * x * x * (3 - 2 * x):.2f})")
