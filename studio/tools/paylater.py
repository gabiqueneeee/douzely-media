import glob,os
R=['/home/claude/douzely-media/sites/','/home/claude/biz/sites/']
E=[
('hamperdesk/index.html','HK$2,450 when we start, HK$2,450 when it is live. A season','You pay nothing at the start, only once it works for you. A season'),
('hamperdesk/js-*.js','開始時付 HK$2,450，啟用時付 HK$2,450。節日','開始時無需付款，用得滿意才付款。節日'),
('hamperdesk/js-*.js',"HK$2,450 au départ, HK$2,450 à la mise en ligne. Une saison","Rien à payer au départ, seulement une fois que ça marche pour vous. Une saison"),
('bestbits/index.html','<b>You approve every clip before it goes anywhere.</b>','<b>You approve every clip before it goes anywhere. You pay at the end of the month, only if you’re happy with them.</b>'),
('bestbits/fr.html','<b>Vous validez chaque clip avant qu’il ne sorte.</b>','<b>Vous validez chaque clip avant qu’il ne sorte. Vous payez en fin de mois, seulement s’ils vous plaisent.</b>'),
('biendit/index.html','For your 10 most important product pages.','For your 10 most important product pages. You pay only once you’re happy with them.'),
('biendit/js-*.js','适用于您最重要的 10 个商品页。','适用于您最重要的 10 个商品页，满意后才付款。'),
('biendit/js-*.js','Pour vos 10 fiches produits les plus importantes.','Pour vos 10 fiches produits les plus importantes. Vous ne payez qu’une fois satisfait du résultat.'),
('lightershop/index.html','<p>For the first three shops.</p>','<p>For the first three shops. You pay only once it’s done and your store works.</p>'),
('mendmyapp/index.html','and what to repair first.</p></li>','and what to repair first. You pay after you’ve read it, and only if it helped.</p></li>'),
('mendmyapp/index.html','You get the SQL or code and a note of what changed.</p></li>','You get the SQL or code and a note of what changed. You pay only once it works.</p></li>'),
('mendmyapp/index.html','code, database, hosting and web address.</p></li>','code, database, hosting and web address. You pay only once it works.</p></li>'),
('opendaykit/index.html','The kit has one fixed price.','The kit has one fixed price, and you pay only once it works for you.'),
('opendaykit/js-*.js','整套工具一口價，包括','整套工具一口價，用得滿意才付款，包括'),
('secondorder/index.html','set up in your email tool and tested.</span></th>','set up in your email tool and tested. You pay only once they work for you.</span></th>'),
('secondorder/fr.html','installés dans votre outil d’envoi et testés.</span></th>','installés dans votre outil d’envoi et testés. Vous ne payez qu’une fois que ça marche pour vous.</span></th>'),
('secondorder/fr.html','<b>L’outil de ce site tourne dans votre navigateur et n’envoie rien. Pour l’installation, vous nous donnez un accès à votre outil d’envoi, et vous pouvez le retirer quand c’est fini.</b>','<b>L’outil de ce site</b>'),
('squadbook/index.html','for the first two academies. After that, HK$6,000.','for the first two academies. After that, HK$6,000. You pay only once it works for you.'),
('visitornotes/index.html','<p class="price">HK$750</p><p>once</p>','<p class="price">HK$750</p><p>once, and only when you’re happy with the notes</p>'),
]
for r in R:
    for g,a,b in E:
        n=0
        for f in glob.glob(r+g):
            s=open(f,encoding='utf8',newline='').read();c=s.count(a)
            if c: open(f,'w',encoding='utf8',newline='').write(s.replace(a,b));n+=c
        if n!=1: print('??',n,r[-12:],g,a[:40])
