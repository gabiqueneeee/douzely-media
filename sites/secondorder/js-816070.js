/* engine.js */
/* engine.js: the rules that decide when an email leaves, waits or is cancelled.
   No screen code in here, so the rules can be tested on their own.

   Time is counted in minutes on the shopper's own clock. Day 1 starts at minute 0.

   The rules, in order of strength:
   1. Unsubscribed: nothing goes out. This beats everything else.
   2. No yes, no email: only people who joined the list get these emails.
   3. An order ends the flow: reminders and "first order" emails are cancelled.
   4. Quiet hours: nothing between 21:00 and 8:00. What was due then leaves at 8:00.
   5. At most one of these emails in 24 hours. If two want the same day,
      the welcome goes first, then the basket reminder, then the others. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};

  var HOUR = 60, DAY = 24 * HOUR;
  var QUIET_FROM = 21 * HOUR, QUIET_TO = 8 * HOUR;
  var GAP = DAY;                       // at least this long between two emails
  var START = 10 * HOUR + 2;           // the story starts on day 1 at 10:02

  // The eight emails, by flow. Each one waits a while after the one before it
  // (the first of each flow waits after the thing that starts the flow).
  var FLOWS = { welcome: ['w1', 'w2', 'w3'], basket: ['b1', 'b2'], comeback: ['c1', 'c2', 'c3'] };
  var ALL = ['w1', 'w2', 'w3', 'b1', 'b2', 'c1', 'c2', 'c3'];
  var FLOW_OF = {}, STEP = {};
  Object.keys(FLOWS).forEach(function (f) { FLOWS[f].forEach(function (id, i) { FLOW_OF[id] = f; STEP[id] = i; }); });
  // Lower number goes first when two emails want the same 24 hours.
  var RANK = { w1: 0, b1: 1, b2: 1, w2: 2, w3: 2, c1: 3, c2: 3, c3: 3 };

  // Days without an order before the first come-back email.
  // Things that run out: a few days before the last one is finished.
  function daysBack(shop) {
    if (shop && shop.type === 'runs') {
      var d = Math.round(Number(shop.lasts));
      if (!isFinite(d) || d < 1) d = 30;
      d = Math.min(365, d);
      return Math.max(3, d - (d > 14 ? 5 : 2));
    }
    return 60;
  }

  function waits(back) {
    return {
      w1: 0, w2: 2 * DAY, w3: 3 * DAY,
      b1: HOUR, b2: DAY,
      c1: back * DAY, c2: 10 * DAY, c3: 20 * DAY
    };
  }

  function clock(t) { return ((t % DAY) + DAY) % DAY; }
  function isQuiet(t) { var m = clock(t); return m >= QUIET_FROM || m < QUIET_TO; }
  function morningAfter(t) {
    var midnight = t - clock(t);
    return clock(t) >= QUIET_FROM ? midnight + DAY + QUIET_TO : midnight + QUIET_TO;
  }

  // The first moment an email may leave, given when it was wanted and when the last one left.
  function firstAllowed(wanted, last) {
    var t = wanted, why = [];
    if (last !== null && t < last + GAP) { t = last + GAP; why.push('gap'); }
    if (isQuiet(t)) { t = morningAfter(t); why.push('quiet'); }
    return { t: t, why: why };
  }

  function create(opts) {
    opts = opts || {};
    return {
      t: START, back: opts.back || 60,
      inShop: true, consent: false, unsubAt: null,
      basket: null,                    // { at, leftAt, run }
      orders: [], letters: [], log: [], runs: 0, serial: 0,
      visits: [{ id: 'v0', t0: START, t1: START, acts: [] }],
      lastSent: null
    };
  }

  /* ---------- planning ---------- */

  function waiting(S) { return S.letters.filter(function (l) { return l.status === 'waiting'; }); }

  // Gives every waiting email its time, following rules 4 and 5.
  function plan(S) {
    var W = waits(S.back), last = S.lastSent, todo = waiting(S), placed = {};
    var changes = [];
    // when an earlier email of the same run has already left, the next one counts from there
    S.letters.forEach(function (l) { if (l.status === 'sent') placed[l.run] = l.at; });
    while (todo.length) {
      // in each run, only the next email can be placed
      var heads = {}, list = [];
      todo.forEach(function (l) { if (!heads[l.run] || STEP[l.key] < STEP[heads[l.run].key]) heads[l.run] = l; });
      Object.keys(heads).forEach(function (r) {
        var l = heads[r], want = l.base === null ? placed[r] + W[l.key] : l.base, a = firstAllowed(Math.max(want, S.t), last);
        list.push({ l: l, want: want, t: a.t, why: a.why });
      });
      list.sort(function (a, b) { return a.t - b.t || RANK[a.l.key] - RANK[b.l.key] || a.l.serial - b.l.serial; });
      var pick = list[0], moved = true;
      // a more important email that wants the same 24 hours goes first
      while (moved) {
        moved = false;
        for (var i = 0; i < list.length; i++) {
          if (RANK[list[i].l.key] < RANK[pick.l.key] && list[i].t < pick.t + GAP) { list[i].before = pick; pick = list[i]; moved = true; break; }
        }
      }
      var L = pick.l, old = L.due;
      L.wanted = pick.want; L.why = pick.why.slice();
      // remember which email this one had to make room for
      L.behind = L.why.indexOf('gap') >= 0 ? (S._prev || null) : null;
      L.due = pick.t;
      if (old === null) changes.push({ type: 'plan', id: L.id, key: L.key, due: L.due, wanted: L.wanted, why: L.why, behind: L.behind });
      else if (old !== L.due) changes.push({ type: 'move', id: L.id, key: L.key, from: old, due: L.due, why: L.why, behind: L.behind });
      S._prev = L.key; last = pick.t; placed[L.run] = pick.t;
      todo.splice(todo.indexOf(L), 1);
    }
    S._prev = S.lastKey || null;
    return changes;
  }

  function addRun(S, flow, base) {
    var run = ++S.runs;
    FLOWS[flow].forEach(function (key, i) {
      S.letters.push({ id: 'L' + (++S.serial), serial: S.serial, key: key, flow: flow, run: run, base: i === 0 ? base : null, wanted: null, due: null, status: 'waiting', why: [], behind: null, reason: null });
    });
    return run;
  }

  function cancel(S, test, reason) {
    var out = [];
    waiting(S).forEach(function (l) {
      if (!test(l)) return;
      l.status = 'cancelled'; l.reason = { why: reason, t: S.t };
      out.push({ id: l.id, key: l.key, due: l.due });
    });
    out.sort(function (a, b) { return a.due - b.due; });
    return out.length ? [{ type: 'cancel', why: reason, list: out }] : [];
  }

  function note(S, kind, effects, extra) {
    var e = { t: S.t, kind: kind, effects: effects || [] };
    if (extra) Object.keys(extra).forEach(function (k) { e[k] = extra[k]; });
    S.log.push(e);
    return e;
  }

  function act(S, kind) {
    var v = S.visits[S.visits.length - 1];
    v.acts.push({ t: S.t, kind: kind }); v.t1 = S.t;
  }

  /* ---------- what the shopper does ---------- */

  // She comes (back) to the shop. "how": by herself, by the button in an email, or after a long time away.
  function visit(S, how) {
    if (S.inShop) return null;
    S.inShop = true;
    S.visits.push({ id: 'v' + S.visits.length, t0: S.t, t1: S.t, acts: [] });
    return note(S, 'visit', [], { how: how || 'self' });
  }

  function join(S) {
    if (S.consent) return null;
    var again = S.unsubAt !== null;
    S.consent = true; S.unsubAt = null;
    act(S, 'join');
    addRun(S, 'welcome', S.t);
    if (S.orders.length) {
      var due = S.orders[S.orders.length - 1] + S.back * DAY;
      addRun(S, 'comeback', due > S.t ? due : S.t + S.back * DAY);
    }
    return note(S, again ? 'rejoin' : 'join', plan(S));
  }

  function basket(S) {
    if (S.basket) return null;
    S.basket = { at: S.t, leftAt: null, run: null };
    act(S, 'basket');
    return note(S, 'basket');
  }

  function leave(S) {
    if (!S.inShop) return null;
    S.inShop = false; S.visits[S.visits.length - 1].t1 = S.t;
    if (S.visits[S.visits.length - 1].acts.length) act(S, 'leave');
    if (!S.basket) return note(S, 'leave', [], { what: S.visits[S.visits.length - 1].acts.some(function (a) { return a.kind === 'buy'; }) ? 'bought' : 'empty' });
    S.basket.leftAt = S.t;
    if (!S.consent) return note(S, 'leave', [{ type: 'none', why: S.unsubAt !== null ? 'unsub' : 'noconsent' }], { what: 'basket' });
    if (S.basket.run === null) {
      S.basket.run = addRun(S, 'basket', S.t + HOUR);
      return note(S, 'leave', plan(S), { what: 'basket' });
    }
    // she was back and left again: what is still waiting is timed again from now
    var W = waits(S.back), left = waiting(S).filter(function (l) { return l.run === S.basket.run; });
    if (!left.length) return note(S, 'leave', [{ type: 'none', why: 'done' }], { what: 'basket' });
    left.sort(function (a, b) { return STEP[a.key] - STEP[b.key]; });
    left[0].base = S.t + W[left[0].key];
    return note(S, 'leave', plan(S), { what: 'basket' });
  }

  function buy(S) {
    act(S, 'buy');
    S.orders.push(S.t); S.basket = null;
    // the very first hello still goes out: she asked for it
    var gone = cancel(S, function (l) { return l.key !== 'w1'; }, 'bought');
    if (S.consent) addRun(S, 'comeback', S.t + S.back * DAY);
    var effects = gone.concat(plan(S));
    if (!S.consent) effects.push({ type: 'none', why: S.unsubAt !== null ? 'unsub' : 'noconsent' });
    return note(S, 'buy', effects);
  }

  function unsubscribe(S) {
    if (!S.consent) return null;
    S.consent = false; S.unsubAt = S.t;
    if (S.inShop) act(S, 'unsub');
    var gone = cancel(S, function () { return true; }, 'unsub');
    return note(S, 'unsub', gone);
  }

  /* ---------- time ---------- */

  // The next letterbox ahead: an email that will leave, or one that stays shut.
  function nextStop(S, onlyWaiting) {
    var list = S.letters.filter(function (l) {
      return l.status === 'waiting' || (!onlyWaiting && l.status === 'cancelled' && l.due > S.t && !l.passed);
    });
    list.sort(function (a, b) { return a.due - b.due || a.serial - b.serial; });
    return list[0] || null;
  }

  // She reaches that letterbox. If the email is still allowed, it leaves now.
  function arrive(S, l) {
    if (l.due > S.t) S.t = l.due;
    if (l.status === 'cancelled') { l.passed = true; return note(S, 'shut', [], { id: l.id, key: l.key, reason: l.reason }); }
    if (!S.consent) { l.status = 'cancelled'; l.reason = { why: S.unsubAt !== null ? 'unsub' : 'noconsent', t: S.t }; return note(S, 'shut', [], { id: l.id, key: l.key, reason: l.reason }); }
    l.status = 'sent'; l.at = S.t; S.lastSent = S.t; S.lastKey = l.key; S._prev = l.key;
    var e = note(S, 'sent', [], { id: l.id, key: l.key, waited: l.why.slice(), wanted: l.wanted, behind: l.behind });
    e.effects = plan(S).filter(function (c) { return c.type === 'move'; });
    return e;
  }

  // Lets time pass until "to", sending whatever is due on the way.
  function advance(S, to) {
    var l;
    while ((l = nextStop(S)) && l.due <= to) arrive(S, l);
    if (to > S.t) S.t = to;
  }

  SO.engine = {
    HOUR: HOUR, DAY: DAY, START: START, QUIET_FROM: QUIET_FROM, QUIET_TO: QUIET_TO, GAP: GAP,
    FLOWS: FLOWS, ALL: ALL, FLOW_OF: FLOW_OF, STEP: STEP,
    daysBack: daysBack, waits: waits, clock: clock, isQuiet: isQuiet, morningAfter: morningAfter, firstAllowed: firstAllowed,
    create: create, visit: visit, join: join, basket: basket, leave: leave, buy: buy, unsubscribe: unsubscribe,
    waiting: waiting, nextStop: nextStop, arrive: arrive, advance: advance
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = SO.engine;
})(typeof window !== 'undefined' ? window : globalThis);
;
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