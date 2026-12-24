/* copy-fr.js */
/* copy-fr.js: les textes français des huit emails. Même structure que copy-en.js.
   Écrits en français, pas traduits. {product} est donné avec son article ("la tasse du matin"),
   d'où des tournures qui marchent au masculin, au féminin et au pluriel.
   Aucun accord ne révèle si le client ou le commerçant est un homme ou une femme.
   Les espaces insécables sont ajoutées par letters.js. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};
  SO.copy = SO.copy || {};
  SO.copy.fr = {
    hello: { warm: 'Bonjour {name},', plain: 'Bonjour {name},', playful: 'Bonjour {name},' },
    helloAll: { warm: 'Bonjour,', plain: 'Bonjour,', playful: 'Bonjour,' },
    bye: { warm: 'À bientôt,', plain: '', playful: 'Depuis l’arrière-boutique,' },
    foot: 'Vous recevez ce message parce que vous êtes sur la liste de la boutique {shop}.',
    unsub: 'Se désinscrire',
    codeLabel: 'Votre code',

    w1: {
      s: { warm: 'Bienvenue chez {shop}', plain: 'Votre inscription chez {shop}', playful: 'Entrez donc. Attention à la marche' },
      p: {
        warm: 'Un petit bonjour, et ce que vous recevrez de moi.',
        plain: 'Ce que nous vous enverrons, et à quel rythme.',
        playful: 'La boutique est petite, mais vous avez trouvé la porte.'
      },
      body: {
        warm: [
          'Merci de votre inscription. <<sign|Je m’appelle {sign} et je m’occupe de {shop}.>><<!sign|Je m’occupe de {shop}.>><<sell| Vous y trouverez {sell}.>>',
          '@kind',
          'Je vous écrirai encore deux fois cette semaine. Ensuite, seulement quand j’aurai quelque chose à vous dire.',
          '@button',
          'Une question ? Répondez à ce message, il arrive chez moi.'
        ],
        plain: [
          'Vous êtes sur notre liste.<<sell| Chez {shop}, vous trouverez {sell}.>> Voici ce que nous vous enverrons :',
          { list: ['Deux autres messages courts cette semaine : une chose utile à savoir, puis par où commencer.', 'Ensuite, un message quand il y a du nouveau.', 'En bas de chaque message, un lien pour tout arrêter.'] },
          '@kind',
          '@button',
          'Une question ? Répondez à ce message. Une personne vous lira.'
        ],
        playful: [
          'Entrez, entrez. Attention à la marche, la boutique est petite.',
          '<<sign|Moi, c’est {sign}. >><<sell|Je vends {sell}, et je peux en parler plus longtemps que la politesse ne le permet.>>',
          '@kind',
          '@button',
          'Vous recevrez encore deux petits messages cette semaine. Après, il me faudra une bonne raison. Une nouveauté, ça compte. M’ennuyer un mardi, non.'
        ]
      },
      kind: {
        warm: {
          one: 'Ce qu’on achète ici est fait pour rester des années, alors rien ne presse. Regardez, hésitez, revenez.',
          runs: 'Ce que je vends est fait pour servir, et un matin il n’en reste plus. Si vous y avez pris goût, vous saurez où me trouver.',
          gift: 'Si c’est pour un cadeau, dites-moi pour qui. Aider à choisir, c’est ce que je préfère dans ce métier.'
        },
        plain: {
          one: 'Ce que nous vendons est fait pour durer. Prenez le temps de choisir.',
          runs: 'Quand quelque chose vous plaît, en reprendre demande une minute.',
          gift: 'C’est pour offrir ? Donnez-nous la date, nous vous dirons si le colis peut arriver à temps.'
        },
        playful: {
          one: 'Prenez votre temps. Rien ici n’a de date de péremption.',
          runs: 'Je vous préviens : ce que je vends a la manie de se terminer un dimanche soir.',
          gift: 'Si vous venez pour un anniversaire presque oublié, vous êtes en bonne compagnie. Dites-moi pour qui c’est.'
        }
      },
      button: { warm: 'Faire le tour de la boutique', plain: 'Voir la boutique', playful: 'J’entre' }
    },

    w2: {
      s: {
        warm: 'La première chose que je vous dirais',
        plain: ['Une chose à savoir sur {product}', 'Une chose à savoir avant d’acheter'],
        playful: 'J’ai un petit aveu à vous faire'
      },
      p: {
        warm: 'Une minute de lecture, et le choix est plus simple.',
        plain: 'Et comment nous poser vos questions.',
        playful: 'Autant vous le dire tout de suite.'
      },
      body: {
        warm: [
          '<<detail|Si vous étiez à côté de moi, devant {product}, voici la première chose que je vous dirais :>><<!detail|Si vous étiez à côté de moi dans la boutique, je vous dirais ceci : fiez-vous à ce que vous regardez encore en partant. On choisit souvent avant de s’en rendre compte.>>',
          '@detail',
          '<<detail|Une photo ne le montre pas, alors je préfère vous l’écrire.>>',
          '@kind',
          '@button'
        ],
        plain: [
          '<<detail|Une chose à savoir sur {product} avant d’acheter :>><<!detail|Une chose à savoir avant d’acheter : la personne qui répond à vos messages est celle qui tient la boutique. Demandez d’abord, commandez ensuite.>>',
          '@detail',
          '@kind',
          '@button',
          'Pour en savoir plus, répondez à ce message.'
        ],
        playful: [
          '<<detail|Il y a une chose que je raconte à tout le monde sur {product}, en général avant qu’on me pose la question.>><<!detail|J’allais vous raconter toute l’histoire de la boutique. Puis j’ai pensé que vous aviez une vie. Version courte : petite boutique, vraie personne, réponses franches.>>',
          '@detail',
          '<<detail|Voilà, vous avez fait presque toute la visite.>>',
          '@kind',
          '@button'
        ]
      },
      kind: {
        warm: {
          one: 'Si vous cherchez quelque chose à garder longtemps, posez-moi vos questions avant. La taille, la couleur, l’entretien. Je préfère répondre trois fois que vous laisser deviner.',
          runs: 'Si vous hésitez, commencez par une petite commande. Au bout de quelques semaines, vous saurez.',
          gift: 'Si c’est pour offrir, décrivez-moi la personne en deux lignes. Je préfère répondre trois fois que vous laisser dans le doute.'
        },
        plain: {
          one: 'C’est un achat pour longtemps : vérifiez bien la taille et les détails. S’il manque une information sur la page, demandez-la-nous.',
          runs: 'Vous ne connaissez pas encore ? Commencez par une petite quantité. Vous en reprendrez si cela vous plaît.',
          gift: 'C’est pour offrir ? Écrivez-nous deux lignes sur la personne, nous vous dirons si c’est un bon choix.'
        },
        playful: {
          one: 'Un doute sur la taille ou la couleur ? Demandez-moi. C’est plus rapide que de se tromper, et ça me fait plaisir.',
          runs: 'Vous n’avez jamais essayé ? Commencez petit. Si tout a disparu en une semaine, vous aurez votre réponse.',
          gift: 'C’est pour quelqu’un de difficile ? Décrivez-moi cette personne en une phrase. J’aime les défis.'
        }
      },
      button: { warm: ['Voir {product}', 'Aller voir'], plain: ['Voir {product}', 'Voir en boutique'], playful: ['Montrez-moi {product}', 'Montrez-moi'] }
    },

    w3: {
      s: {
        warm: 'Si vous ne savez pas par où commencer',
        plain: ['Par où commencer : {product}', 'Par où commencer'],
        playful: 'Commencez par là. C’est ce que je ferais'
      },
      p: {
        warm: 'Moi, je commencerais par {product}.',
        plain: 'Le prix, la livraison, et c’est tout.',
        playful: 'Un seul conseil. Je garde les onze autres pour moi.'
      },
      body: {
        warm: [
          'Si une amie me demandait par où commencer, je lui montrerais {product}.',
          '@item',
          '@kind',
          '@delivery',
          '@button',
          'C’était le dernier de mes messages de bienvenue. Désormais, je vous écrirai quand il y aura quelque chose à raconter.'
        ],
        plain: [
          'Pour découvrir la boutique, commencez par {product}.',
          '@item',
          '@kind',
          '@delivery',
          '@button',
          'C’était notre dernier message de bienvenue. Ensuite, nous écrivons quand il y a du nouveau.'
        ],
        playful: [
          'Je pourrais vous envoyer la liste de mes douze préférés. Vous la fermeriez au troisième. J’en ai donc choisi un.',
          '@item',
          '@kind',
          '@delivery',
          '@button',
          'Voilà, mon discours de bienvenue est terminé. Merci d’avoir écouté jusqu’au bout.'
        ]
      },
      kind: {
        warm: {
          one: 'C’est le genre de chose qu’on achète une fois, avec laquelle on vit, et à laquelle on finit par s’attacher.',
          runs: 'C’est une bonne première commande : il n’en faut pas plus pour savoir si vous en reprendrez.',
          gift: 'C’est aussi ce que je choisirais pour quelqu’un que je connais peu. Il est difficile de se tromper.'
        },
        plain: {
          one: 'Un seul achat, pour des années.',
          runs: 'Une petite commande suffit pour se faire une idée.',
          gift: 'Pour un cadeau, commandez quelques jours en avance. Personne n’aime courir après un colis.'
        },
        playful: {
          one: 'Un seul achat, et c’est réglé pour des années. Très mauvais pour mes affaires, très bon pour vous.',
          runs: 'Méfiez-vous de la première commande. C’est comme ça que ça commence.',
          gift: 'Pour les anniversaires, les mercis, et les gens qui disent ne rien vouloir.'
        }
      },
      button: { warm: ['Voir {product}', 'Aller voir'], plain: ['Voir {product}', 'Voir en boutique'], playful: 'Montrez-moi' }
    },

    b1: {
      s: {
        warm: 'Votre panier est toujours là',
        plain: 'Votre panier vous attend',
        playful: 'Toujours au panier, sans faire de bruit'
      },
      p: {
        warm: 'Un clic suffit pour le retrouver.',
        plain: '{Product}<<price|, {price}>>. Le lien vous y ramène.',
        playful: 'Rien ne presse. Personne ici ne regarde sa montre.'
      },
      body: {
        warm: [
          'Vous avez laissé {product} dans votre panier. Voici le chemin du retour.',
          '@item',
          '@kind',
          '@button',
          'Si quelque chose a coincé sur la page, répondez-moi. On regardera ça ensemble.'
        ],
        plain: [
          'Vous avez laissé ceci dans votre panier :',
          '@item',
          'Rien n’a été débité. Le bouton vous ramène là où vous en étiez.',
          '@kind',
          '@button',
          'Si le paiement n’a pas fonctionné, dites-nous ce que vous avez vu à l’écran.'
        ],
        playful: [
          'Vous étiez au panier. Puis le téléphone a sonné, ou les pâtes ont débordé, ou vous vous êtes rappelé que vous vouliez acheter moins de choses. Tout cela se défend.',
          '@item',
          '@kind',
          '@button',
          'Si c’est la faute du site, dites-le-moi. J’irai lui parler.'
        ]
      },
      kind: {
        warm: {
          one: 'Rien ne presse. C’est un achat pour des années, et la nuit porte conseil.',
          runs: 'Si vous vouliez d’abord vérifier ce qu’il reste dans le placard, bonne idée. Votre panier attendra.',
          gift: 'Si c’est pour offrir et que vous hésitez encore, prenez votre temps. S’il y a une date, dites-la-moi : je vous dirai si le colis peut arriver avant.'
        },
        plain: {
          one: 'Si vous préférez y réfléchir, prenez votre temps.',
          runs: 'S’il vous en reste assez, laissez de côté pour l’instant.',
          gift: 'Si c’est pour une date précise, comptez quelques jours de livraison.'
        },
        playful: {
          one: 'La nuit porte conseil. Si vous y pensez encore demain matin, vous avez votre réponse.',
          runs: 'Allez voir dans le placard. Je patiente.',
          gift: 'Si c’est un cadeau : oui, ça plaira. Si c’est pour vous et que vous appelez ça un cadeau, ça plaira encore plus.'
        }
      },
      button: { warm: 'Retrouver mon panier', plain: 'Retourner à mon panier', playful: 'Ramenez-moi' }
    },

    b2: {
      s: {
        warm: 'Avant de vous décider',
        plain: 'Votre panier : livraison et questions',
        playful: 'Après ça, je n’en parle plus'
      },
      p: {
        warm: 'La livraison, vos questions, et je vous laisse tranquille.',
        plain: 'C’est notre dernier message à ce sujet.',
        playful: 'Ensuite je retourne balayer la boutique.'
      },
      body: {
        warm: [
          'Il y a toujours {product} dans votre panier. Si vous hésitez, voici ce que je voudrais savoir à votre place.',
          '@delivery',
          'Pour le reste, écrivez-moi. Je vous répondrai franchement, même si la réponse est que ce n’est pas fait pour vous.',
          '@code',
          '@kind',
          '@button',
          'Je ne vous écrirai plus à propos de ce panier.'
        ],
        plain: [
          'Votre panier contient toujours {product}.',
          '@item',
          '@delivery',
          '@code',
          '@button',
          '@kind',
          'Une question ? Répondez à ce message.'
        ],
        playful: [
          'Un rappel, ça rend service. Deux, ça passe. Trois, c’est votre tante. Celui-ci est le deuxième, donc le dernier.',
          '@delivery',
          '@code',
          '@kind',
          '@button'
        ]
      },
      code: {
        warm: 'Si cela peut vous aider, voici {pct} % de remise sur ce panier<<newprice|, ce qui fait {newprice}>>.',
        plain: 'Ce code retire {pct} %<<newprice| : {newprice} au lieu de {price}>>.',
        playful: 'Et puisque vous avez lu jusqu’ici, {pct} % de remise<<newprice|. Ça fait {newprice}>>.'
      },
      kind: {
        warm: {
          one: 'Et si vous préférez attendre un mois, attendez. L’idée sera encore bonne.',
          runs: 'Et s’il vous en reste, gardez ce message pour le jour où il n’y en aura plus.',
          gift: 'Si c’est pour un jour précis, comptez à rebours et laissez quelques jours de plus à la poste.'
        },
        plain: {
          one: 'Si ce n’est pas pour vous, ne faites rien. Nous ne vous relancerons plus.',
          runs: 'Si vous n’en avez pas besoin, ne faites rien. Nous ne vous relancerons plus.',
          gift: 'Si vous avez trouvé un autre cadeau, ne faites rien. Nous ne vous relancerons plus.'
        },
        playful: {
          one: 'Si c’est non, c’est une très bonne réponse aussi. On s’en remettra.',
          runs: 'Si le placard était plein, bien joué. À bientôt, quand il ne le sera plus.',
          gift: 'Si vous avez finalement choisi une carte cadeau, je ne dirai rien.'
        }
      },
      button: { warm: 'Terminer ma commande', plain: 'Terminer ma commande', playful: 'Bon, d’accord, j’y retourne' }
    },

    c1: {
      s: {
        warm: { one: 'Alors, tout se passe bien ?', runs: 'Il vous en reste ?', gift: 'Le cadeau a plu ?' },
        plain: { one: 'Votre commande : tout va bien ?', runs: 'Bientôt à court ?', gift: 'Un autre cadeau à trouver ?' },
        playful: { one: 'Alors, cette cohabitation ?', runs: 'Allez voir combien il en reste', gift: 'Alors ? Ça a plu ?' }
      },
      p: {
        warm: { one: 'Cela fait {since}. J’aimerais avoir de vos nouvelles.', runs: 'En commandant maintenant, la suite arrive avant la fin.', gift: 'Et une idée pour le prochain anniversaire.' },
        plain: { one: 'Si quelque chose ne va pas, dites-le-nous.', runs: 'Comptez environ {lasts} jours d’utilisation.', gift: 'La même chose, ou une idée pour quelqu’un d’autre.' },
        playful: { one: 'Bien en vue, ou au fond du placard ?', runs: 'Je patiente.', gift: 'Je me pose la question depuis {since}.' }
      },
      body: {
        warm: {
          one: [
            'Cela fait {since} que vous avez commandé {product}, et je me demandais si tout se passait bien.',
            'Si quelque chose ne va pas, dites-le-moi. Je préfère le savoir.',
            'Si tout va bien, venez voir ce qui a changé dans la boutique. Pas besoin de liste.',
            '@button'
          ],
          runs: [
            'Si vous utilisez {product} presque tous les jours, vous devez approcher de la fin.',
            '@item',
            'En commandant maintenant, vous devriez recevoir la suite avant d’être à court.',
            '@delivery',
            '@button',
            'S’il vous en reste beaucoup, oubliez ce message. Vous connaissez votre placard mieux que moi.'
          ],
          gift: [
            'Il y a {since}, vous avez acheté {product}. Si c’était un cadeau, j’espère que vous étiez là quand on l’a ouvert.',
            'Un autre anniversaire approche sûrement. Si vous cherchez une idée, décrivez-moi la personne en deux lignes. Je vous proposerai une seule chose, et je vous dirai pourquoi.',
            '@button'
          ]
        },
        plain: {
          one: [
            'Vous avez commandé {product} il y a {since}. Deux questions :',
            { list: ['Tout est comme il faut ? Sinon, répondez-nous et nous regarderons.', 'Vous avez besoin d’autre chose ? La boutique est à un clic.'] },
            '@button'
          ],
          runs: [
            'Vous avez commandé {product} il y a {since}. Comptez environ {lasts} jours d’utilisation : vous serez peut-être bientôt à court.',
            '@item',
            '@delivery',
            '@button',
            'Pas encore ? Gardez ce message pour plus tard.'
          ],
          gift: [
            'Vous avez commandé {product} il y a {since}. S’il vous faut un autre cadeau, deux possibilités :',
            { list: ['Reprendre la même chose. Le bouton vous y mène.', 'Nous écrire pour qui, pour quand et avec quel budget. Nous vous ferons une seule proposition.'] },
            '@button'
          ]
        },
        playful: {
          one: [
            'Cela fait {since} que {product} et vous vivez sous le même toit. Ou alors tout ça dort au fond d’un placard. J’aimerais savoir.',
            'Si la vie commune se passe bien : tant mieux. Venez voir ce qui cherche encore une maison.',
            'Si c’est le placard : dites-moi pourquoi. Je m’en remettrai.',
            '@button'
          ],
          runs: [
            'D’après mes calculs, il vous reste quelques jours. Après, ce sera vous, une étagère vide et des regrets.',
            '@item',
            '@delivery',
            '@button',
            'Si mes calculs sont faux, savourez votre victoire.'
          ],
          gift: [
            'Il y a {since}, vous avez acheté {product}. Depuis, je me pose la question : c’était vraiment pour offrir, ou c’est resté chez vous ?',
            'De toute façon, quelqu’un que vous connaissez fête bientôt son anniversaire. C’est toujours le cas.',
            '@button'
          ]
        }
      },
      button: {
        warm: { one: 'Voir les nouveautés', runs: 'Commander à nouveau', gift: 'Trouver le prochain cadeau' },
        plain: { one: 'Aller à la boutique', runs: 'Commander à nouveau', gift: 'Voir la boutique' },
        playful: { one: 'Je viens voir', runs: 'Sauvez mon étagère', gift: 'Trouver une idée' }
      }
    },

    c2: {
      s: {
        warm: { one: 'Je peux vous demander quelque chose ?', runs: 'Ça vous a convenu ?', gift: 'Qui est le prochain sur la liste ?' },
        plain: { one: 'Une question pour vous', runs: 'Quelque chose n’allait pas ?', gift: 'Un cadeau à trouver ?' },
        playful: { one: 'J’ai besoin de votre avis', runs: 'C’est quelque chose que j’ai dit ?', gift: 'Vite, c’est l’anniversaire de qui ?' }
      },
      p: {
        warm: { one: 'Une ligne suffit. Je lis les réponses.', runs: 'Une ligne suffit. Cela m’aide à choisir.', gift: 'Parlez-moi de cette personne, je vous enverrai une idée.' },
        plain: { one: 'Qu’avez-vous cherché chez nous sans le trouver ?', runs: 'Si c’est le cas, dites-le-nous.', gift: 'Trois informations de votre côté, une proposition du nôtre.' },
        playful: { one: 'J’ai une étagère vide et un crayon.', runs: 'Dites-moi tout. Je suis solide.', gift: 'Moi, je ne sais pas. Vous, si.' }
      },
      body: {
        warm: {
          one: [
            'Je réfléchis à ce que je vais faire entrer dans la boutique, et j’aimerais l’avis de quelqu’un qui m’a déjà acheté quelque chose.',
            'Qu’aimeriez-vous trouver ici ? Une autre couleur, une autre taille, une idée que je n’ai pas eue ? Une ligne suffit.',
            '@code',
            '@button'
          ],
          runs: [
            'Vous n’avez pas repris {product}, et j’aimerais savoir pourquoi. Pas tout à fait à votre goût ? Trop en une fois ? Ou pas encore fini ?',
            'Une ligne suffit. Cela m’aide à décider de ce que je garde en boutique.',
            '@code',
            '@button'
          ],
          gift: [
            'Un anniversaire, une crémaillère, un merci. Il y a presque toujours quelqu’un.',
            'Dites-moi qui est le prochain et combien vous voulez dépenser. Je vous répondrai avec une idée.',
            '@code',
            '@button'
          ]
        },
        plain: {
          one: [
            'Nous choisissons nos prochains articles et nous avons une question : qu’avez-vous cherché chez nous sans le trouver ?',
            'Répondez en une ligne. Nous lisons tout.',
            '@code',
            '@button'
          ],
          runs: [
            'Vous n’avez pas repris {product}. Quelque chose n’allait pas ?',
            'Répondez en une ligne et nous verrons ce que nous pouvons faire. S’il vous en reste, oubliez ce message.',
            '@code',
            '@button'
          ],
          gift: [
            'S’il vous faut un cadeau dans les prochaines semaines, répondez avec trois informations :',
            { list: ['pour qui', 'pour quand', 'votre budget'] },
            'Nous vous ferons une seule proposition.',
            '@code',
            '@button'
          ]
        },
        playful: {
          one: [
            'J’ai une étagère vide devant moi et un crayon derrière l’oreille. Qu’est-ce que je mets dessus ?',
            'Une autre couleur ? Une autre taille ? Une idée si bonne que je dirai qu’elle vient de moi ? Une ligne suffit.',
            '@code',
            '@button'
          ],
          runs: [
            'Vous avez essayé {product}, puis plus rien. Tout est parti, ou il en reste caché derrière le riz ?',
            'Les deux réponses sont utiles. La première est meilleure pour mon moral.',
            '@code',
            '@button'
          ],
          gift: [
            'Un anniversaire approche. Je ne sais pas lequel, mais vous, si.',
            'Dites-moi une chose sur cette personne. Je vous renvoie une idée, et vous direz qu’elle est de vous.',
            '@code',
            '@button'
          ]
        }
      },
      code: {
        warm: 'Si vous voulez commander à nouveau, ce code retire {pct} %.',
        plain: 'Ce code retire {pct} % sur votre prochaine commande.',
        playful: 'Il y a aussi {pct} % de remise. Oui, j’essaie de vous corrompre.'
      },
      button: {
        warm: { one: 'Passer à la boutique', runs: 'Commander à nouveau', gift: 'Voir la boutique' },
        plain: { one: 'Aller à la boutique', runs: 'Commander à nouveau', gift: 'Voir la boutique' },
        playful: { one: 'Voir les étagères', runs: 'J’en reprends', gift: 'Chercher une idée' }
      }
    },

    c3: {
      s: { warm: 'Est-ce que j’arrête de vous écrire ?', plain: 'Voulez-vous encore recevoir nos messages ?', playful: 'Alors, on se dit au revoir ?' },
      p: {
        warm: 'Sans nouvelles de vous, ce message sera le dernier.',
        plain: 'Oui : appuyez sur le bouton. Non : ne faites rien.',
        playful: 'Un bouton pour rester. Sinon, je pars sur la pointe des pieds.'
      },
      body: {
        warm: [
          'Cela fait un moment que je n’ai pas de vos nouvelles, et il n’y a pas de mal. Les boîtes mail sont déjà bien pleines.',
          'Si vous voulez continuer à me lire, appuyez sur le bouton et vous restez sur la liste. Sinon, vous n’avez rien à faire. Ce sera mon dernier message.',
          '@button',
          '@kind'
        ],
        plain: [
          'Vous n’avez ni commandé ni cliqué depuis un moment, alors nous vérifions.',
          { list: ['Pour rester sur la liste, appuyez sur le bouton.', 'Pour partir, ne faites rien. Nous arrêterons d’écrire.'] },
          '@button',
          '@kind'
        ],
        playful: [
          'Je vous ai écrit. Vous aviez à faire. J’ai fait semblant de ne pas le remarquer.',
          'Si vous voulez me garder dans votre boîte mail, appuyez sur le bouton. Sinon, ne faites rien : je partirai sans claquer la porte.',
          '@button',
          '@kind'
        ]
      },
      kind: {
        warm: {
          one: 'Merci pour votre commande. J’espère qu’elle vous servira longtemps.',
          runs: 'Merci d’avoir essayé {product}. Si un jour il ne reste plus rien dans le placard, vous savez où me trouver.',
          gift: 'Merci de m’avoir confié un cadeau. Ce n’est pas rien.'
        },
        plain: {
          one: 'Vous pouvez commander quand vous voulez, sur la liste ou non.',
          runs: 'Vous pouvez en reprendre quand vous voulez, sur la liste ou non.',
          gift: 'S’il vous faut un cadeau un jour, la boutique est ouverte, sur la liste ou non.'
        },
        playful: {
          one: 'Vous gardez {product}, évidemment.',
          runs: 'Si un jour vous tombez sur une étagère vide, vous savez où me trouver.',
          gift: 'Et si un anniversaire vous prend par surprise, je serai là, l’air de rien.'
        }
      },
      button: { warm: 'Je reste sur la liste', plain: 'Oui, je reste sur la liste', playful: 'Restez' }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* copy-zh.js */
/* copy-zh.js: the Traditional Chinese texts (Hong Kong usage, written Chinese).
   Same structure as copy-en.js. Product names stand between 「」, so any name fits,
   Chinese or Latin. No measure words are used with the product, because we cannot know them. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};
  SO.copy = SO.copy || {};
  SO.copy.zh = {
    hello: { warm: '{name}，你好：', plain: '{name}，你好：', playful: 'Hi {name}：' },
    helloAll: { warm: '你好：', plain: '你好：', playful: 'Hi：' },
    bye: { warm: '祝好', plain: '', playful: '在櫃枱後面向你揮手的' },
    foot: '你收到這封電郵，是因為你登記了{shop}的通訊。',
    unsub: '取消訂閱',
    codeLabel: '你的優惠碼',

    w1: {
      s: { warm: '歡迎來到{shop}', plain: '你已登記{shop}的通訊', playful: '請進，小心門檻' },
      p: {
        warm: '先打個招呼，也說說你會收到甚麼。',
        plain: '我們會寄甚麼給你，多久寄一次。',
        playful: '店很小，很高興你找到了門口。'
      },
      body: {
        warm: [
          '謝謝你的登記。<<sign|我是{sign}，{shop}由我打理。>><<!sign|{shop}由我打理。>><<sell|我們賣的是{sell}。>>',
          '@kind',
          '這個星期我會再寫兩次給你。之後，有值得一說的事才會寫。',
          '@button',
          '有問題的話，直接回覆這封電郵就可以，我會收到。'
        ],
        plain: [
          '你已經在{shop}的名單上。<<sell|我們賣{sell}。>>你會收到：',
          { list: ['本星期再有兩封短電郵：一件值得知道的事，以及從哪裏開始看。', '之後，有新消息才寄。', '每封電郵底部都有連結，隨時可以停止。'] },
          '@kind',
          '@button',
          '有問題請回覆這封電郵，會有真人回答你。'
        ],
        playful: [
          '請進，小心門檻，這是一間小店。',
          '<<sign|我是{sign}。>><<sell|我賣{sell}，一說起來就停不了，請多包涵。>>',
          '@kind',
          '@button',
          '這個星期還有兩封短電郵。之後要有好理由，我才會再寫。有新貨算是好理由，星期二太悶不算。'
        ]
      },
      kind: {
        warm: {
          one: '在這裏買的東西，應該可以陪你很多年，所以不用急。慢慢看，改變主意也沒關係，隨時再回來。',
          runs: '我賣的東西就是用來用的，總有一天會用完。如果用成了習慣，你知道在哪裏找到我。',
          gift: '如果你想買禮物，告訴我是送給誰的，我可以幫忙選。這是我最喜歡的工作。'
        },
        plain: {
          one: '我們的東西是用來長久使用的，請慢慢選。',
          runs: '找到喜歡的，再買一次只需要一分鐘。',
          gift: '買來送人？告訴我們日期，我們會說清楚能否準時送到。'
        },
        playful: {
          one: '慢慢看，這裏沒有東西會過期。',
          runs: '先提醒你：我賣的東西，總愛在星期日晚上用完。',
          gift: '如果你是為了一個差點忘記的生日而來，放心，你不是第一個。告訴我是送給誰的吧。'
        }
      },
      button: { warm: '到店裏逛逛', plain: '前往網店', playful: '我進來了' }
    },

    w2: {
      s: {
        warm: '我會先告訴你的一件事',
        plain: ['關於「{product}」，有一件事值得知道', '購買之前，有一件事值得知道'],
        playful: '我有件小事要招認'
      },
      p: {
        warm: '一分鐘就讀完，選的時候會用得上。',
        plain: '也告訴你怎樣向我們提問。',
        playful: '早晚都要說，不如現在就說。'
      },
      body: {
        warm: [
          '<<detail|如果你和我一起站在「{product}」前面，我會先告訴你這件事：>><<!detail|如果你和我一起站在店裏，我會這樣說：選你臨走前還會回頭看的那一件。很多時候，你心裏早已決定了。>>',
          '@detail',
          '<<detail|這一點在照片裏看不出來，所以我想親自告訴你。>>',
          '@kind',
          '@button'
        ],
        plain: [
          '<<detail|購買「{product}」之前，有一件事值得知道：>><<!detail|購買之前，有一件事值得知道：回覆你電郵的人，就是打理這間店的人。先問，再買。>>',
          '@detail',
          '@kind',
          '@button',
          '想知道更多，請回覆這封電郵。'
        ],
        playful: [
          '<<detail|關於「{product}」，有件事我逢人就說，通常對方還沒開口問。>><<!detail|我本來想把這間店的故事從頭說起，然後想起你也有自己的生活。簡短版：小店，真人，老實回答。>>',
          '@detail',
          '<<detail|好了，這間店你已經參觀了一大半。>>',
          '@kind',
          '@button'
        ]
      },
      kind: {
        warm: {
          one: '如果你想選一件可以用很多年的東西，先問問我吧。大小、顏色、怎樣保養都可以。我寧願多答三個問題，也不想你靠猜。',
          runs: '如果拿不定主意，先買一份，用幾個星期。你自然會知道它值不值得留下。',
          gift: '如果是送給別人的，回覆說說這個人是怎樣的。我寧願多答三個問題，也不想你一直擔心。'
        },
        plain: {
          one: '這件東西你會用很久，請先看清楚尺寸和細節。頁面上沒有寫的，可以問我們。',
          runs: '第一次試？先買一份，喜歡再多買。',
          gift: '買來送人？用兩句話形容一下對方，我們會告訴你是否合適。'
        },
        playful: {
          one: '對大小或顏色有疑問就問我。比猜錯快得多，而且我很樂意回答，樂意得有點過分。',
          runs: '沒試過？先買一份。如果一個星期就用完，答案就很清楚了。',
          gift: '如果對方很難討好，用一句話形容一下。我喜歡挑戰。'
        }
      },
      button: { warm: ['看看「{product}」', '去看看'], plain: ['查看「{product}」', '在網店查看'], playful: ['給我看看「{product}」', '給我看看'] }
    },

    w3: {
      s: {
        warm: '如果你不知道從哪裏開始',
        plain: ['從這裏開始：「{product}」', '從哪裏開始'],
        playful: '從這裏開始吧，換了是我也會'
      },
      p: {
        warm: '我會先選「{product}」。',
        plain: '價錢多少，怎樣送到你手上。',
        playful: '只推薦一件，另外十一件我留給自己。'
      },
      body: {
        warm: [
          '如果朋友問我從哪裏開始，我會把「{product}」遞給對方。',
          '@item',
          '@kind',
          '@delivery',
          '@button',
          '這是最後一封歡迎電郵。以後有事想告訴你，我才會再寫。'
        ],
        plain: [
          '想試試我們的東西，可以從「{product}」開始。',
          '@item',
          '@kind',
          '@delivery',
          '@button',
          '這是最後一封歡迎電郵。之後有新消息，我們才會寄。'
        ],
        playful: [
          '我大可以寄一張清單給你，列出十二件心頭好。不過你看到第三件就會關掉，所以我只選了一件。',
          '@item',
          '@kind',
          '@delivery',
          '@button',
          '我的歡迎辭到此為止。謝謝你耐心聽完。'
        ]
      },
      kind: {
        warm: {
          one: '這種東西買一次就夠，天天放在身邊，日子久了就有感情。',
          runs: '第一次買，從它開始最合適。買一份，就知道以後會不會想再要。',
          gift: '如果要送給不太熟的人，我也會選它。很難出錯。'
        },
        plain: {
          one: '買一次，用很多年。',
          runs: '一份就足夠讓你知道是否合適。',
          gift: '如果是禮物，請提早幾天下單，就不用追着包裹跑。'
        },
        playful: {
          one: '買了一次就不用再買。對我的生意很不利，對你卻很划算。',
          runs: '第一份要小心，上癮都是這樣開始的。',
          gift: '生日、道謝，或者送給那些說「甚麼都不要」的人，都合適。'
        }
      },
      button: { warm: ['看看「{product}」', '去看看'], plain: ['查看「{product}」', '在網店查看'], playful: '給我看看' }
    },

    b1: {
      s: {
        warm: '你的購物籃還在這裏',
        plain: '你的購物籃裏還有東西',
        playful: '還在你的購物籃裏，非常有耐性'
      },
      p: {
        warm: '「{product}」還在，跟你離開時一樣。',
        plain: '「{product}」<<price|，{price}>>。按連結就可以回去。',
        playful: '不用急，這裏沒有人在看手錶。'
      },
      body: {
        warm: [
          '你把「{product}」留在購物籃裏了，我把回去的路寄給你。',
          '@item',
          '@kind',
          '@button',
          '如果頁面出了甚麼問題，回覆告訴我，我們一起處理。'
        ],
        plain: [
          '你的購物籃裏還有：',
          '@item',
          '你還未付款，也沒有被扣款。按下面的按鈕，就可以回到剛才的地方。',
          '@kind',
          '@button',
          '如果結帳時出現問題，請回覆告訴我們你看到了甚麼。'
        ],
        playful: [
          '你已經走到購物籃了。然後電話響了，或者鍋裏的麵滾出來了，或者你想起自己說過要少買一點。都說得過去。',
          '@item',
          '@kind',
          '@button',
          '如果是網站的錯，告訴我，我去跟它談談。'
        ]
      },
      kind: {
        warm: {
          one: '不用急。這是會用很多年的東西，睡一晚再決定也可以。',
          runs: '如果你是先去看看家裏還剩多少，這主意很好。購物籃會等你。',
          gift: '如果是禮物而你還在考慮，慢慢來。如果有日子要趕，告訴我，我會說清楚能否趕得及。'
        },
        plain: {
          one: '想先考慮一下，也沒有問題。',
          runs: '如果家裏還夠用，可以先放着。',
          gift: '如果要趕某個日子，請預留幾天送貨時間。'
        },
        playful: {
          one: '睡一晚再說。如果明天醒來還在想，那就是答案了。',
          runs: '先去看看櫃裏還有沒有，我在這裏等。',
          gift: '如果是禮物：對，他們會喜歡。如果是買給自己卻說成禮物，那個人會更喜歡。'
        }
      },
      button: { warm: '回到我的購物籃', plain: '前往購物籃', playful: '帶我回去' }
    },

    b2: {
      s: {
        warm: '在你決定之前',
        plain: '你的購物籃：送貨及常見問題',
        playful: '關於購物籃，最後說一次'
      },
      p: {
        warm: '送貨、疑問，然後就不再打擾你了。',
        plain: '這是最後一封關於它的電郵。',
        playful: '說完我就回去掃地。'
      },
      body: {
        warm: [
          '「{product}」還在你的購物籃裏。如果你還在猶豫，換了是我，會想知道這些。',
          '@delivery',
          '還有其他問題，回覆問我就好。我會老實回答，就算答案是它不適合你。',
          '@code',
          '@kind',
          '@button',
          '關於這個購物籃，我不會再寫了。'
        ],
        plain: [
          '「{product}」仍在你的購物籃裏。',
          '@item',
          '@delivery',
          '@code',
          '@button',
          '@kind',
          '有問題請回覆這封電郵。'
        ],
        playful: [
          '提醒一次是幫忙，兩次還可以，三次就變成你的姨媽了。這是第二次，所以也是最後一次。',
          '@delivery',
          '@code',
          '@kind',
          '@button'
        ]
      },
      code: {
        warm: '如果有幫助的話，用這個優惠碼可減 {pct}%<<newprice|，即 {newprice}>>。',
        plain: '用這個優惠碼可減 {pct}%<<newprice|：{price} 減至 {newprice}>>。',
        playful: '看你都讀到這裏了，減你 {pct}%<<newprice|，即 {newprice}>>。'
      },
      kind: {
        warm: {
          one: '如果你想等一個月再說，那就等吧。到時候它依然值得買。',
          runs: '如果家裏還有很多，留着這封電郵，等到用完那天再看。',
          gift: '如果要趕某個日子，從那天往回數，再多預幾天給郵差。'
        },
        plain: {
          one: '如果不適合你，不用做任何事。我們不會再提醒。',
          runs: '如果暫時不需要，不用做任何事。我們不會再提醒。',
          gift: '如果已經選了別的禮物，不用做任何事。我們不會再提醒。'
        },
        playful: {
          one: '如果答案是「不」，也是很好的答案。「{product}」會看得開的。',
          runs: '如果櫃裏原來還是滿的，算你厲害。用完了再見。',
          gift: '如果你最後改送禮券，我甚麼都不會說。'
        }
      },
      button: { warm: '完成訂單', plain: '完成訂單', playful: '好吧，帶我回去' }
    },

    c1: {
      s: {
        warm: { one: '用得還好嗎？', runs: '快用完了嗎？', gift: '對方喜歡嗎？' },
        plain: { one: '你的訂單一切都好嗎？', runs: ['是時候再買「{product}」嗎？', '是時候補貨嗎？'], gift: '又要買禮物了嗎？' },
        playful: { one: '你們相處得怎樣？', runs: '去看看還剩多少', gift: '怎樣？喜歡嗎？' }
      },
      p: {
        warm: { one: '{Since}了，很想知道近況。', runs: '現在買，新的會趕在舊的用完之前送到。', gift: '順便想想下一個生日。' },
        plain: { one: '如有任何問題，請告訴我們。', runs: '一份大約可用 {lasts} 天。', gift: '買同一款，或者為另一個人找個主意。' },
        playful: { one: '是家裏一分子，還是躲在櫃的深處？', runs: '我在這裏等。', gift: '這個問題我想了{since}。' }
      },
      body: {
        warm: {
          one: [
            '距離你上次買「{product}」，已經{since}了，不知道你用得怎樣？',
            '如果有甚麼不對勁，告訴我吧。我寧願知道。',
            '如果一切都好，來看看店裏多了些甚麼。不用先列清單。',
            '@button'
          ],
          runs: [
            '如果你差不多天天都用「{product}」，現在應該快見底了。',
            '@item',
            '現在下單，應該可以在用完之前收到新的。',
            '@delivery',
            '@button',
            '如果還剩很多，就當我沒說過。你家的櫃，你比我清楚。'
          ],
          gift: [
            '{since}前，你買了「{product}」。如果是禮物，希望對方拆開的時候，你也在場。',
            '下一個生日總是不遠。想要點主意的話，用兩句話說說對方是怎樣的人。我會推薦一件，並告訴你原因。',
            '@button'
          ]
        },
        plain: {
          one: [
            '你在{since}前買了「{product}」，想問你兩件事：',
            { list: ['一切正常嗎？如果不是，請回覆，我們會跟進。', '還需要其他東西嗎？網店就在這裏。'] },
            '@button'
          ],
          runs: [
            '你在{since}前買了「{product}」。一份大約可用 {lasts} 天，你可能快用完了。',
            '@item',
            '@delivery',
            '@button',
            '還未用完？留着這封電郵，遲些再看。'
          ],
          gift: [
            '你在{since}前買了「{product}」。如果又要買禮物，有兩個方法：',
            { list: ['再買同一款。按下面的按鈕就可以。', '回覆告訴我們送給誰、哪天要、預算多少。我們會推薦一件。'] },
            '@button'
          ]
        },
        playful: {
          one: [
            '{since}了。「{product}」現在不是成為家裏的一分子，就是搬到了櫃的最深處。我很想知道是哪一種。',
            '如果是家裏一分子：很好，來看看還有誰在等一個家。',
            '如果是櫃的深處：告訴我原因，我受得了。',
            '@button'
          ],
          runs: [
            '按我的計算，你還有幾天。之後就只剩下你、一個空架子，還有後悔。',
            '@item',
            '@delivery',
            '@button',
            '如果我算錯了，好好享受你的勝利。'
          ],
          gift: [
            '{since}前你買了「{product}」。我一直在想：真的送出去了，還是你自己留下了？',
            '無論如何，你認識的人之中，一定有人快要生日。總是這樣的。',
            '@button'
          ]
        }
      },
      button: {
        warm: { one: '看看有甚麼新貨', runs: '再買一次', gift: '找下一份禮物' },
        plain: { one: '前往網店', runs: '再買一次', gift: '前往網店' },
        playful: { one: '去看看', runs: '救救我的空架子', gift: '找份禮物給對方' }
      }
    },

    c2: {
      s: {
        warm: { one: '可以問你一件事嗎？', runs: '合你心意嗎？', gift: '下一份禮物送給誰？' },
        plain: { one: '有一個問題想問你', runs: ['不再買「{product}」了嗎？', '不再買了嗎？'], gift: '要找禮物嗎？' },
        playful: { one: '我需要你的意見', runs: '是我說錯了甚麼嗎？', gift: '快說，誰要生日了？' }
      },
      p: {
        warm: { one: '一句話就夠，我會讀你的回覆。', runs: '一句話就夠，可以幫我選貨。', gift: '說說那個人，我回你一個主意。' },
        plain: { one: '有甚麼是你想找，卻找不到的？', runs: '如果有甚麼不妥，請告訴我們。', gift: '你給我們三項資料，我們推薦一件。' },
        playful: { one: '我有一個空架子和一枝鉛筆。', runs: '說實話吧，我受得了。', gift: '我不知道，但你知道。' }
      },
      body: {
        warm: {
          one: [
            '我正在想下一批要進甚麼貨，想問問買過我東西的人。',
            '你希望在這裏找到甚麼？另一種顏色、另一個尺寸，還是我沒想到的東西？一句話就夠。',
            '@code',
            '@button'
          ],
          runs: [
            '你沒有再買「{product}」，我很想知道原因。不太合適？份量太多？還是未用完？',
            '一句話就夠，可以幫我決定店裏留下甚麼。',
            '@code',
            '@button'
          ],
          gift: [
            '生日、新居入伙、道謝，總有一個人要送。',
            '告訴我下一個是誰，還有大概的預算。我會回覆你一個主意。',
            '@code',
            '@button'
          ]
        },
        plain: {
          one: [
            '我們正在決定下一批進貨，有一個問題想問你：有甚麼是你想在這裏找，卻找不到的？',
            '用一句話回覆就可以，我們每封都會讀。',
            '@code',
            '@button'
          ],
          runs: [
            '你沒有再買「{product}」。是不是有甚麼不妥？',
            '用一句話回覆，我們看看可以怎樣處理。如果只是未用完，請當我們沒問過。',
            '@code',
            '@button'
          ],
          gift: [
            '如果未來幾個星期要買禮物，請回覆三項資料：',
            { list: ['送給誰', '哪天要', '預算多少'] },
            '我們會推薦一件給你。',
            '@code',
            '@button'
          ]
        },
        playful: {
          one: [
            '我站在一個空架子前面，耳朵上夾着一枝鉛筆。你說，上面該放甚麼？',
            '另一種顏色？另一個尺寸？還是一個好得讓我想據為己有的主意？一句話就夠。',
            '@code',
            '@button'
          ],
          runs: [
            '你試過「{product}」，然後就沒有消息了。是用完了，還是有些躲在米缸後面？',
            '兩個答案都有用。第一個會讓我心情好一點。',
            '@code',
            '@button'
          ],
          gift: [
            '有人快要生日了。我不知道是誰，但你知道。',
            '告訴我關於這個人的一件事。我回你一個主意，功勞歸你。',
            '@code',
            '@button'
          ]
        }
      },
      code: {
        warm: '如果你想再買，用這個優惠碼可減 {pct}%。',
        plain: '下次購物用這個優惠碼可減 {pct}%。',
        playful: '另外還有 {pct}% 的折扣。對，我在賄賂你。'
      },
      button: {
        warm: { one: '到店裏看看', runs: '再買一次', gift: '到店裏看看' },
        plain: { one: '前往網店', runs: '再買一次', gift: '前往網店' },
        playful: { one: '看看那些架子', runs: '再來一份', gift: '找找靈感' }
      }
    },

    c3: {
      s: { warm: '我還要繼續寫給你嗎？', plain: '你還想收到我們的電郵嗎？', playful: '要說再見了嗎？' },
      p: {
        warm: '如果沒有你的消息，這就是最後一封。',
        plain: '想：按一下按鈕。不想：甚麼都不用做。',
        playful: '按一下按鈕，或者讓我安靜地離開。'
      },
      body: {
        warm: [
          '有一段時間沒有你的消息了，沒關係，大家的收件箱都夠滿了。',
          '如果你想繼續收到我的電郵，按一下按鈕，就會留在名單上。如果不想，甚麼都不用做，這就是我最後一封電郵。',
          '@button',
          '@kind'
        ],
        plain: [
          '你有一段時間沒有下單或點擊連結，所以我們想確認一下。',
          { list: ['想留在名單上，請按一下按鈕。', '想離開，甚麼都不用做，我們會停止寄出。'] },
          '@button',
          '@kind'
        ],
        playful: [
          '我寫過給你，你很忙，我一直假裝沒留意。',
          '如果想我留在你的收件箱，按一下按鈕。如果不想，甚麼都不用做，我會安靜地離開，不會大力關門。',
          '@button',
          '@kind'
        ]
      },
      kind: {
        warm: {
          one: '謝謝你當日的訂單，希望它可以陪你很多年。',
          runs: '謝謝你試過「{product}」。哪天櫃裏又空了，你知道在哪裏找到我。',
          gift: '謝謝你放心讓我為你準備禮物，這對我來說不是小事。'
        },
        plain: {
          one: '不論是否在名單上，你隨時都可以下單。',
          runs: '不論是否在名單上，你隨時都可以再買。',
          gift: '哪天要買禮物，不論是否在名單上，網店都歡迎你。'
        },
        playful: {
          one: '「{product}」當然歸你。',
          runs: '哪天你面對着空空的架子，你知道在哪裏找到我。',
          gift: '哪天有個生日突然殺到，我會在這裏，裝作早就知道。'
        }
      },
      button: { warm: '讓我留在名單上', plain: '是，讓我留在名單上', playful: '留下來' }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* data.js */
/* data.js: three invented sample shops, in three languages. Nothing here is a real business. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};
  // what does not depend on the language
  var base = {
    pots: { type: 'one', tone: 'warm', colour: '#1E6B52', lasts: 30 },
    tea: { type: 'runs', tone: 'playful', colour: '#8A4A12', lasts: 30 },
    gifts: { type: 'gift', tone: 'plain', colour: '#274B8C', lasts: 30 }
  };
  var words = {
    en: {
      pots: { shop: 'Fog Lane Pottery', sell: 'handmade stoneware cups and bowls', product: 'Morning cup', price: '280', cur: 'HK$', detail: 'Each one is thrown by hand, so no two are quite the same.', delivery: 'Three working days in Hong Kong, HK$40.', sign: 'Clara' },
      tea: { shop: 'Ten Past Tea', sell: 'loose leaf tea', product: 'Breakfast tea', price: '95', cur: 'HK$', detail: 'It’s a little stronger than most, so three minutes in the pot is plenty.', delivery: 'Two working days in Hong Kong, free from HK$300.', sign: 'Jonas' },
      gifts: { shop: 'The Small Hours', sell: 'candles and cards', product: 'Winter candle', price: '240', cur: 'HK$', detail: 'It burns for about forty hours and smells of pine.', delivery: 'Sent the next working day. Allow three days.', sign: 'Inès' }
    },
    fr: {
      pots: { shop: 'Atelier Brume', sell: 'des tasses et des bols en grès faits main', product: 'la tasse du matin', price: '32', cur: '€', detail: 'Chaque pièce est tournée à la main, alors aucune ne ressemble tout à fait à une autre.', delivery: 'Trois jours ouvrés en France, 5 €.', sign: 'Claire' },
      tea: { shop: 'Dix Heures Dix', sell: 'du thé en feuilles', product: 'le thé du matin', price: '9,50', cur: '€', detail: 'Il est un peu plus corsé que les autres : trois minutes dans la théière suffisent.', delivery: 'Deux jours ouvrés en France, offerte dès 40 €.', sign: 'Jonas' },
      gifts: { shop: 'Les Petites Heures', sell: 'des bougies et des cartes', product: 'la bougie d’hiver', price: '26', cur: '€', detail: 'Elle brûle une quarantaine d’heures et sent le pin.', delivery: 'Envoi le jour ouvré suivant. Comptez trois jours.', sign: 'Inès' }
    },
    zh: {
      pots: { shop: '霧巷陶室', sell: '手造陶杯和陶碗', product: '早晨陶杯', price: '280', cur: 'HK$', detail: '每一件都是手拉坯，沒有兩件是完全一樣的。', delivery: '香港境內三個工作天送達，運費 HK$40。', sign: '嘉敏' },
      tea: { shop: '十點十分茶店', sell: '原片茶葉', product: '早餐茶', price: '95', cur: 'HK$', detail: '茶味比一般的濃一點，泡三分鐘就足夠。', delivery: '香港境內兩個工作天送達，滿 HK$300 免運費。', sign: '阿朗' },
      gifts: { shop: '小夜燭舍', sell: '蠟燭和賀卡', product: '冬日蠟燭', price: '240', cur: 'HK$', detail: '大約可以燃燒四十小時，有松木的香味。', delivery: '下一個工作天寄出，請預留三天。', sign: '伊妮' }
    }
  };
  SO.sampleNames = ['pots', 'tea', 'gifts'];
  SO.sample = function (which, lang) {
    var o = { sample: which, lang: lang, discount: false, pct: '10', code: 'HELLO10' }, b = base[which], w = words[lang][which], k;
    for (k in b) o[k] = b[k];
    for (k in w) o[k] = w[k];
    return o;
  };
  SO.currencies = ['HK$', 'US$', '€', '£', 'CA$', 'A$', 'S$', 'NT$', 'JP¥'];
})(typeof window !== 'undefined' ? window : globalThis);
;