"""film of the app: Mei leaves a cup in the basket -> the reminder leaves one hour later -> what it says -> she buys, the rest is cancelled. Real rules, real texts, sample shop."""
CSS = '''.top,.steps,.foot,.waits,.inbox,.diary,.next.pad,#restart,.skip,#a-next{display:none!important} html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none} body{overflow:hidden}

.who{padding:9px 26px 8px!important} .who h2{font-size:42px!important;font-family:var(--big)!important} .clock{left:26px!important;transform:scale(1.3);transform-origin:0 0} .toast{right:22px!important;top:12px!important;transform:scale(1.12);transform-origin:100% 0}
.cap{min-height:74px!important;padding:9px 26px!important} .cap p{font-size:21px!important;line-height:1.3!important} .cap .btn{font-size:19px}
.acts{display:grid!important;grid-template-columns:repeat(2,1fr)!important;gap:12px!important;padding:12px 26px!important} .acts .btn{font-size:22px!important;min-height:54px!important} .follow{display:block!important;padding:0!important}
[data-act=basket],[data-act=join],[data-act=away],[data-act=unsub]{display:none!important} .over{width:600px!important;height:522px!important;zoom:1.0} .rd-bar{display:none!important} .press{background:var(--tomato)!important;color:#fff!important;border-color:var(--tomato)!important}'''
RUN = "k=>{SO.app.act(k)}"
def start(p):
    p.add_style_tag(content=CSS)
    p.evaluate("()=>{const A=SO.app;A.o=SO.sample('pots','en');A.edits={};A.links={};A.who='Mei';document.querySelector('#i-who').value='Mei';A.fillForm();A.flag();A.resetStory();A.show('follow');scrollTo(0,0);A.story.street().speed=1.15}")
    p.clock.run_for(300)
    for k in ('join', 'hold', 'next', 'hold', 'day', 'basket'):   # what happened before the shot starts
        p.evaluate(RUN, k)
        for _ in range(90): p.clock.run_for(100)
    p.evaluate("()=>{const A=SO.app;A.story.street().finish&&0;scrollTo(0,0);document.querySelector('#toast').hidden=true}")
LEAVE, WALK, READ, SHUT, BUY = 14, 34, 96, 160, 168
def press(p, sel, on): p.evaluate("([s,o])=>document.querySelector(s).classList.toggle('press',o)", [sel, on])
def at(p, f):
    if f == LEAVE - 5: press(p, '[data-act=leave]', True)
    if f == LEAVE: p.evaluate(RUN, 'leave')
    if f == LEAVE + 7: press(p, '[data-act=leave]', False)
    if f == WALK: p.evaluate(RUN, 'next')
    if f == READ - 5: press(p, '.cap .btn', True)
    if f == READ: p.evaluate("()=>{document.querySelector('#toast').hidden=true;SO.app.openLetter('b1',{plain:true})}")
    if f == READ + 2: press(p, '.cap .btn', False)
    if f == SHUT: p.evaluate("()=>{SO.app.close()}")
    if f == BUY - 5: press(p, '[data-act=buy]', True)
    if f == BUY: p.evaluate(RUN, 'buy')
    if f == BUY + 7: press(p, '[data-act=buy]', False)
