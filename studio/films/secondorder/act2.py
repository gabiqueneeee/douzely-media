"""the eight emails, scrolled slowly"""
CSS='.top,.steps,.foot,.quick,.skip,#a-next,.next.pad{display:none!important}html{scroll-behavior:auto!important}::-webkit-scrollbar{display:none}#v-emails{padding-top:0!important}#v-emails h2{font-size:52px!important}.mailrow b,.mailrow strong{font-size:22px!important}'
def start(p):
    p.add_style_tag(content=CSS); p.evaluate("()=>{const A=SO.app;A.o=SO.sample('pots','en');A.fillForm();A.flag();A.show('emails');scrollTo(0,0)}")
def at(p,f):
    x=max(0,min(1,(f-18)/125)); x=x*x*(3-2*x); p.evaluate("x=>scrollTo(0,x*(document.documentElement.scrollHeight-innerHeight)*.96)",x)
