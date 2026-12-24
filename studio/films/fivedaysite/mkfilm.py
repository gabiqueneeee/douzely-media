"""film.json"""
import json
FD='/home/claude/biz/films/fivedaysite/'; H,T,W,N=126,276,180,132; t0,w0,n0=H,H+T,H+T+W; A=[44,56,67,78,89,100,111,136]; DT=[2,34,62,92,118]; END=n0+N
fr=lambda s: f"<br><span class='fr'>{s}</span>"
C=[dict(html="Your company is open."+fr("Votre société est ouverte."),pos='tl',style='font-size:102px',**{'from':5,'to':118}),
 dict(html="Your website isn’t."+fr("Votre site, pas encore."),pos='tl',style='left:1030px;font-size:102px',**{'from':62,'to':118}),
 dict(html="Eight short<br>answers."+fr("Huit réponses courtes."),pos='tl',style='font-size:106px',**{'from':t0+14,'to':t0+150}),
 dict(html="Your free draft,<br>in three designs."+fr("Votre brouillon gratuit, en trois styles."),pos='tl',style='font-size:106px',**{'from':t0+158,'to':w0-8}),
 dict(html="We finish it<br>in five working days."+fr("Nous le terminons en cinq jours ouvrés."),pos='tl',style='left:1165px;font-size:90px',**{'from':w0+13,'to':w0+116}),
 dict(html="Live.<br>And you own it."+fr("En ligne. Et il est à vous."),pos='tl',style='left:1165px;font-size:90px',**{'from':w0+133,'to':n0-1}),
 dict(html="Your website in five working days, for HK$9,800.",pos='bc',style='color:#fff;font-size:76px;bottom:118px',out=0,**{'from':n0+66,'to':END-1}),
 dict(html="<span style='display:inline-block;background:#fff;color:#000;padding:10px 26px 12px'>gabiquene-fivedaysite.static.hf.space</span>",pos='bc',style="font-family:'Instrument Sans';font-weight:700;font-size:32px;letter-spacing:0;bottom:36px;line-height:1.1",out=0,**{'from':n0+78,'to':END-1})]
E=[[8,'creak',.5,-.4],[4,'pop',.6,-.2],[7,'pop',.6,-.2],[10,'pop',.6,-.2],[14,'pop',.6,-.2],[24,'bell',.5,-.4],[58,'creak',.9,.3],[62,'thud',1.1,.4],[63,'knock',.9,.4],[72,'swish',.4,.3],[124,'whoosh',.8]]
E+=[[t0+f,'type',.55,.2] for f in range(11,42,3)]+[[t0+a,'knock',.9,-.45] for a in A]+[[t0+a+5,'tick',.6,.2] for a in A[:-1]]+[[t0+136,'click',1.1,.2],[t0+138,'chime',.7,.2],[t0+148,'pop',.9,-.4]]
E+=[[t0+f,s,v,.3] for f in (176,210,242) for s,v in (('click',1.1),('paper',.7))]+[[w0-2,'whoosh',.8]]
E+=[[w0+t+6,'stamp',.6,-.5+.25*i] for i,t in enumerate(DT)]+[[w0+8,'thud',.7,-.1]]+[[w0+14+2*i,'type',.5,-.1] for i in range(7)]+[[w0+38+3*i,'tick',.7,-.1] for i in range(5)]+[[w0+42,'swish',.6]]+[[w0+63,'zip',.8,-.1]]+[[w0+79+3*i,'pop',.7,-.3+.1*i] for i in range(5)]+[[w0+102+4*i,'pen',.7,.1] for i in range(4)]+[[w0+121,'chime',1],[w0+122,'cheer',.5],[w0+124,'pop',.8,-.4],[w0+126,'pop',.8,.3]]
E+=[[n0-2,'whoosh',.7]]+[[n0+9+round(i*4.4),'knock',.8,-.5+.09*i] for i in range(10)]+[[n0+27+12*i,'pen',.7,-.4+.1*i] for i in range(5)]+[[n0+20,'creak',.4,.5],[n0+73,'thud',1,.4],[n0+75,'chime',.9]]
J=dict(name='FiveDaySite',font="'Big Shoulders Display'",font_css=['/home/claude/biz/sites/fivedaysite/fonts.css','/home/claude/biz/sites/fivedaysite/fonts2.css'],
 css="body .cap{font-weight:800;font-size:112px;line-height:.96;letter-spacing:-.005em;color:#000;top:58px}body .cap.bc{top:auto}.ln:has(.fr){font-size:36px;line-height:1.3;margin-top:8px}.fr{font-family:'Instrument Sans';font-weight:600;letter-spacing:-.01em}body #note{font-family:'Instrument Sans';font-weight:600;background:#000;color:#fff;border-radius:0;font-size:21px}",
 shots=[dict(src='hook',len=H),{'src':'tool','len':T,'in':'wipe','wipe':[1250,480],'ui':{'frames':'ui_tool','screen':'laptop'},'zoom':[1,1.02]},{'src':'win','len':W,'in':'up','hold':[[DT[1]+3,DT[1]+25],[DT[2]+8,DT[2]+26],[DT[4]+3,W-2]]},{'src':'name','len':N,'in':'wipe','wipe':[960,620],'hold':[[2,58]]}],
 captions=C,note='Sample data',note_at=[0,n0],poster=END-12,audio=dict(bpm=120,key='D',mood='bright',seed=5,parts=[[0,'still'],[H,'groove'],[w0,'still'],[w0+DT[1],'groove'],[w0+DT[2]+30,'full'],[n0+75,'end']],events=sorted(E)))
json.dump(J,open(FD+'film.json','w'),ensure_ascii=False,indent=1); print(END, w0, n0)
