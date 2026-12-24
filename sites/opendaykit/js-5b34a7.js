/* lang-fr.js */
/* lang-fr.js : le français de l'outil. The space before ? ! : ; is made unbreakable at the end of the file. */
(function (root) {
  'use strict';
  var M = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], MS = ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'], D = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], R = root.Rules;
  function s(n, one, many) { return n + ' ' + (n < 2 ? one : many); }
  function first(d) { return d === 1 ? '1er' : d; }
  var f = {
    join: ', ', gap: ' ', year: function (y) { return y; }, monthName: function (m, sh) { return (sh ? MS : M)[m - 1]; }, weekday: function (d) { return D[d].slice(0, 3) + '.'; }, weekdayLong: function (d) { return D[d]; },
    date: function (i, how) { var q = R.parts(i), d = R.dow(i); return how === 'short' ? D[d].slice(0, 3) + '. ' + first(q.d) + ' ' + MS[q.m - 1] : D[d] + ' ' + first(q.d) + ' ' + M[q.m - 1]; }, fullDate: function (i) { var q = R.parts(i); return first(q.d) + ' ' + M[q.m - 1] + ' ' + q.y; },
    dayMonth: function (d, m) { return first(d) + ' ' + M[m - 1]; }, month: function (y, m) { return M[m - 1] + ' ' + y; }, monthShort: function (y, m) { return MS[m - 1] + ' ' + y; },
    time: function (t) { var a = t.split(':'); return +a[0] + ' h' + (a[1] === '00' ? '' : ' ' + a[1]); },
    age: function (n) { var y = Math.floor(n / 12), m = n % 12; return !y ? m + ' mois' : s(y, 'an', 'ans') + (m ? ' et ' + m + ' mois' : ''); }, monthsOnly: function (n) { return n + ' mois'; },
    people: function (a, k) { return s(a, 'adulte', 'adultes') + (k ? ' et ' + s(k, 'enfant', 'enfants') : ''); },
    span: function (ms) { var h = Math.floor(ms / 36e5), d = Math.floor(h / 24); return d ? [d, d === 1 ? 'jour' : 'jours'] : [h < 1 ? '< 1' : h, h <= 1 ? 'heure' : 'heures']; }
  };
  var L = {
    name: 'Français', title: '{school} : visites et questions | OpenDayKit', skip: 'Aller à la pièce allumée',
    family: 'Famille', school: 'École', sideLabel: 'Côté famille ou côté école', langLabel: 'Langue', sample: 'Données d’exemple',
    sampleNote: 'L’école et les familles sont inventées. Ce que vous tapez reste dans ce navigateur.', clear: 'Effacer mes données', watch: 'Voir la démo',
    footBy: 'Cette démo garde tout dans votre navigateur. Pour une école, nous ajoutons une liste partagée en ligne, avec un accès réservé au personnel.', footHome: 'Le prix et l’auteur', footNot: 'Sans lien avec WhatsApp.',
    family_class: 'Quelle classe ?', family_hall: 'Réserver', family_library: 'Questions', family_door: 'Ma visite', family_office: 'Personnel',
    school_class: 'Classes', school_hall: 'Horaires', school_library: 'Réponses', school_door: 'Liste du jour', school_office: 'Familles',
    nWaiting: function (v) { return v.n + (v.n < 2 ? ' vous attend' : ' vous attendent'); }, nowSchool: 'Vous êtes maintenant du côté de l’école.', undo: 'Annuler', close: 'Fermer', cancel: 'Annuler', save: 'Enregistrer', 'delete': 'Supprimer', done: 'Terminé', remove: 'Retirer', copy: 'Copier', copied: 'Copié', copyNo: 'Le navigateur refuse la copie. Sélectionnez le texte et copiez-le à la main.', saved: 'Fichier enregistré', removed: 'Retiré', deleted: 'Supprimé', keepIt: 'Garder',
    clearH: 'Effacer mes données ?', clearP: 'Tout ce que vous avez tapé ou modifié dans ce navigateur sera supprimé, et l’exemple reviendra.', clearYes: 'Oui, effacer', cleared: 'Effacé. L’exemple est de retour.',
    primary: 'école primaire', primaryShort: 'Primaire', month: 'Mois', year: 'Année',

    clsH: 'Quelle classe, et quand ?', birth: 'Mois de naissance de l’enfant', clsIn: 'Votre enfant peut entrer en', clsAge: 'Le {date}, votre enfant aura au moins {age}.', clsYoung: 'Pour {when}, votre enfant est encore trop jeune.', clsNow: 'Arriver plus tôt ? {cls} accueille des enfants en cours d’année s’il reste une place.',
    lineAsk: 'Ce mois tombe juste sur la limite. Quand votre enfant est-il né ?', lineOn: 'Le {day}', lineBy: 'Au plus tard le {day}', lineFrom: 'Le {day} ou après', lineH: 'Encore une précision', lineP: 'La classe dépend du jour de naissance. Choisissez l’une des deux réponses.',
    oldH: 'L’âge de l’école primaire', oldP: 'Le {date}, votre enfant aura au moins {age}. La plus grande classe ici est {cls}.', future: 'Ce mois n’est pas encore arrivé. Choisissez un mois passé ou le mois en cours.', noClasses: 'L’école n’a pas encore indiqué ses classes.',
    stairs: 'Les années suivantes', rule: 'La règle de l’école : pour entrer en {cls}, il faut avoir au moins {age} le {date}.', toHall: 'Choisir une visite', toAsk: 'Interroger l’école',

    hallH: 'Réserver une visite', moveH: 'Choisir un autre moment', hallFor: 'Pour {cls}, {when}.', kind: 'Quel type de visite ?', day: 'Quel jour ?', left: function (v) { return s(v.n, 'place', 'places'); }, free: 'Libre', full: 'Complet', moreDays: 'Autres jours', who: 'Qui vient ?', adults: 'Adultes', kids: 'Enfants', fewer: 'Moins : {what}', more: 'Plus : {what}',
    details: 'Vos coordonnées', fillSample: 'Remplir un exemple', parent: 'Votre nom', child: 'Prénom de l’enfant', how: 'Où l’école doit-elle répondre ?', wa: 'WhatsApp', mail: 'E-mail', number: 'Numéro WhatsApp', email: 'Adresse e-mail', oneQ: 'Une question pour l’école, si vous en avez une', knows: 'L’école répond déjà :',
    kept: 'L’école garde votre nom, votre numéro ou e-mail, le prénom et le mois de naissance de votre enfant, et cette visite. Elle les supprime après {n} mois. Vous pouvez aussi les supprimer vous-même à tout moment.', book: 'Réserver cette visite', pickDay: 'Choisissez un jour libre.', tooMany: function (v) { return v.n < 2 ? 'Il ne reste qu’une place à cette heure.' : 'Il ne reste que ' + v.n + ' places à cette heure.'; }, noTimes: 'Aucune visite n’est ouverte pour le moment. Envoyez une question à l’école, elle vous écrira.', already: 'Vous avez une visite : {when}.', seeVisit: 'Voir ma visite', changeTime: 'Changer l’heure', moveIt: 'Déplacer ma visite', keepOld: 'Garder l’ancienne heure',
    errParent: 'Écrivez votre nom.', errParent2: 'Écrivez le nom du parent.', errChild: 'Écrivez le prénom de l’enfant. Un surnom suffit.', errPhone: 'Écrivez un numéro d’au moins 8 chiffres.', errMail: 'Écrivez une adresse e-mail, comme nom@example.com.',

    noVisitH: 'Aucune visite réservée', noVisitP: 'Votre visite, le fichier pour l’agenda et le chemin seront dans cette pièce.', askedH: 'L’école a votre question', askedP: 'Vous n’avez pas de visite réservée. Vous pouvez encore en choisir une.', doorH: 'Votre visite est réservée', mins: '{n} minutes', isWaiting: 'L’école a votre réservation et la confirmera par {how}.', isConfirmed: 'L’école a confirmé votre visite par {how}.',
    ics: 'Ajouter à mon agenda', icsDone: 'Fichier enregistré. Ouvrez-le pour ajouter la visite.', icsTitle: '{type}, {school}', cancelVisit: 'Annuler', cancelH: 'Annuler votre visite ?', cancelP: 'Vos places iront à une autre famille.', cancelYes: 'Oui, annuler', cancelled: 'Votre visite est annulée', bring: 'À apporter', way: 'Comment venir', rainH: 'Mauvais temps ?', rainP: 'Si l’école doit fermer, elle vous écrit.', rainBtn: 'Que se passe-t-il en cas d’orage',
    knowH: 'Ce que l’école sait de vous', knowP: '{child}, naissance en {birth}. {parent}, {to}. Votre visite et vos questions. Rien d’autre, et tout est supprimé après {n} mois.', delUs: 'Supprimer tout ce qui nous concerne', delH: 'Tout supprimer ?', delP: 'La visite est annulée. Vos noms, votre contact et vos questions quittent la liste de l’école pour de bon.', delYes: 'Oui, supprimer',

    libH: 'Poser une question', libP: 'Écrivez-la à votre façon, dans l’une des quatre langues', libEx: 'Y a-t-il un bus scolaire ?', tries: 'Essayez :', mostAsked: 'Les plus demandées', noAnswer: 'L’école n’a pas encore répondu à cette question.', noAnswerP: 'Envoyez-la. Elle entre dans la liste de l’école, et la réponse sera ici pour les familles suivantes aussi.', notIt: 'Ce n’est pas ce que vous cherchiez ?', sendQ: 'Envoyer cette question à l’école', whoAsks: 'Qui pose la question, et où faut-il répondre ?', sentH: 'Votre question est dans la liste de l’école.', sentP: 'L’école vous répondra par {how}.', onlyIn: 'L’école a écrit cette réponse en {lang} seulement.', unchecked: 'L’école n’a pas encore vérifié cette traduction.',
    in_en: 'anglais', in_tc: 'chinois traditionnel', in_sc: 'chinois simplifié', in_fr: 'français',

    tab_list: 'Familles', tab_numbers: 'Chiffres', tab_data: 'Données', steps: 'Familles par étape', step_asked: 'Question posée', step_booked: 'Visite réservée', step_visited: 'Venues', step_offered: 'Place proposée', step_accepted: 'Acceptée', step_notnow: 'Pas maintenant',
    waitH: function (v) { return v.n < 2 ? '1 famille vous attend' : v.n + ' familles vous attendent'; }, waitP: 'Celle qui attend depuis le plus longtemps est en haut.', waitNone: 'Aucune famille n’attend', waitNoneP: 'Quand une famille réserve ou pose une question, elle reste ici jusqu’à votre réponse.', allH: 'Toutes les familles ({n})', emptyStep: 'Aucune famille à cette étape.', show_wait: 'En attente', show_all: 'Toutes', addFam: 'Ajouter une famille', dueH: 'Aussi à faire aujourd’hui',
    do_confirm: 'Confirmer en {lang}', do_remind: 'Rappeler en {lang}', do_thanks: 'Remercier en {lang}', do_offer: 'Proposer une place', do_invite: 'Inviter en {lang}', do_answer: 'Répondre en {lang}', do_weather: 'Écrire en {lang}', do_write: 'Écrire la réponse', do_came: 'Ils sont venus', do_accept: 'Ils acceptent',
    k_invite: 'Inviter à une visite', k_answer: 'Répondre à la question', k_confirm: 'Confirmer la visite', k_remind: 'Rappeler la veille', k_thanks: 'Remercier après la visite', k_offer: 'Proposer une place', k_wait: 'Liste d’attente', k_weather: 'Fermeture, mauvais temps',
    msgTo: 'À {parent}, en {lang}. Modifiez ce que vous voulez.', msgLabel: 'Message', openWa: 'Ouvrir dans WhatsApp', openMail: 'Ouvrir dans l’e-mail', markSent: 'Marquer comme envoyé', youSend: 'C’est vous qui appuyez sur envoyer. L’outil n’envoie rien tout seul.', smpWa: 'Cette famille est un exemple : WhatsApp vous demandera quelle conversation utiliser. C’est vous qui appuyez sur envoyer.', smpMail: 'Cette famille est un exemple : l’adresse ne mène nulle part. C’est vous qui appuyez sur envoyer.', sameIn: 'Le même message en français', sentNote: 'Marqué comme envoyé à la famille de {child}',
    writeIn: 'Leur écrire en {lang}', clsWord: 'Classe', langWord: 'Langue', visitWord: 'Visite', noVisitYet: 'Pas encore réservée', qWord: 'Question', stepWord: 'Étape', note: 'Note pour les collègues', history: 'Historique', delFam: 'Supprimer cette famille', delFamH: 'Supprimer {child} et sa famille ?', delFamP: 'Leurs noms, leur contact, la visite et les questions quittent la liste.', moved: '{child} : {step}', missedNote: 'La famille de {child} revient à « Question posée »',
    log_asked: 'A écrit à l’école', log_booked: 'A réservé une visite', log_moved: 'A déplacé la visite', log_cancelled: 'A annulé la visite', log_missed: 'N’est pas venue', log_visited: 'Est venue', log_offered: 'Place proposée', log_accepted: 'Acceptée', log_notnow: 'Pas maintenant', log_confirm: 'Visite confirmée', log_remind: 'Rappel envoyé', log_thanks: 'Remerciée', log_wait: 'Mise en liste d’attente', log_invite: 'Invitée à une visite', log_answer: 'Réponse envoyée', log_weather: 'Prévenue de la fermeture',
    addFamP: 'Pour une famille qui a téléphoné ou qui est passée.', parentName: 'Nom du parent', how2: 'Répondre par', addIt: 'Ajouter à la liste', added: '{child} est sur la liste',
    numH: 'Les chiffres', lastDays: '{n} derniers jours', num_booked: function (v) { return v.n < 2 ? 'visite réservée' : 'visites réservées'; }, num_visited: function (v) { return v.n < 2 ? 'famille venue' : 'familles venues'; }, num_offered: function (v) { return v.n < 2 ? 'place proposée' : 'places proposées'; }, num_accepted: function (v) { return v.n < 2 ? 'place acceptée' : 'places acceptées'; },
    avgWait: 'Une famille a attendu votre réponse {t} en moyenne.', avgNone: 'Vous n’avez répondu à aucune famille sur cette période.', selfServe: function (v) { return 'Les parents ont ouvert une réponse toute prête ' + v.n + ' fois.'; }, topH: 'Ce que les parents cherchent', topNone: 'Aucune réponse ouverte sur cette période.', langsH: 'Langues des familles', langsP: 'Un bloc, c’est une famille de la liste.',
    dataH: 'Vos données', csvH: 'Emporter la liste', csvP: function (v) { return 'Un tableau avec ' + (v.n < 2 ? '1 famille' : 'les ' + v.n + ' familles') + '. Il s’ouvre dans Excel ou Numbers.'; }, csvBtn: 'Enregistrer en CSV', keepH: 'Ne garder que l’utile', keepP: 'La liste contient un prénom, un mois de naissance, le nom d’un parent, un contact, les visites et les questions. Pas de numéro d’identité, pas de photo, pas d’adresse.', keepFor: 'Supprimer une famille après', delOld: function (v) { return 'Supprimer ' + s(v.n, 'ancienne famille', 'anciennes familles'); }, noOld: 'Aucune famille de la liste n’est plus ancienne.', setupH: 'Vos réglages dans un fichier', setupP: 'Classes, horaires de visite et réponses, sans aucune famille. Envoyez-nous ce fichier : votre propre kit partira de là.', setupSave: 'Enregistrer mes réglages', setupOpen: 'Ouvrir un fichier', setupBad: 'Ce n’est pas un fichier de réglages OpenDayKit.', setupOk: 'Vos réglages sont ouverts', clearP2: 'Retour à l’école d’exemple. Tout ce que vous avez tapé est supprimé.',
    c_child: 'Enfant', c_birth: 'Mois de naissance', c_start: 'Entrée', c_by: 'Contact par', c_to: 'Contact', c_type: 'Type de visite', c_date: 'Date de visite', c_time: 'Heure', c_wait: 'Jours d’attente',

    door_sheet: 'Liste du jour', door_details: 'L’école', sheetNone: 'Personne n’est attendu', sheetNoneP: 'Quand une famille réserve, la liste de ce jour apparaît ici.', seeTimes: 'Voir les horaires', sheetSum: function (v) { return s(v.f, 'famille', 'familles') + ', ' + s(v.p, 'personne', 'personnes'); }, prevDay: 'Jour précédent', nextDay: 'Jour suivant', printIt: 'Imprimer', arrived: 'Arrivés', arrivedBtn: 'Arrivés', missedBtn: 'Pas venus', here: 'Présents', people: 'Personnes', p_notes: 'Question ou note', hello: 'Dire bonjour',
    stormH: 'L’école doit fermer ?', stormP: 'Écrivez à chaque famille du jour dans sa langue.', stormBtn: function (v) { return v.n < 2 ? 'Écrire à 1 famille' : 'Écrire aux ' + v.n + ' familles'; }, stormH2: 'L’école est fermée', stormP2: 'Chaque message annule la visite et propose les prochains horaires libres.', stormDone: 'Toutes les familles du jour sont prévenues.',

    setClsH: 'Classes et règle d’âge', setClsP: 'La réponse donnée aux parents vient d’ici. Changez la règle, et elle change aussitôt pour eux.', cutLabel: 'L’âge est compté le', startLabel: 'La rentrée est en', dayWord: 'Jour', weekdayWord: 'Jour', midYear: 'Les enfants peuvent aussi arriver en cours d’année', atLeast: 'Âge minimum', yearsWord: 'Ans', monthsWord: 'Mois', otherNames: 'Nom dans chaque langue', addCls: 'Ajouter une classe', tryRule: 'Essayer avec un mois de naissance', setsH: 'Partir d’un modèle', setsP: 'Vous pourrez ensuite changer chaque ligne.', set_hk: 'Hong Kong, de N1 à K3', set_uk: 'Noms britanniques', set_fr: 'Noms français', setDone: 'Classes remplacées',
    setHallH: 'Prochaines visites', takenOf: '{n} places prises sur {of}', bookedOne: 'Réservé', noTimes2: 'Aucune visite dans les douze prochaines semaines. Ajoutez un horaire ci-dessous.', who2: 'Qui vient', allIcs: 'Fichier agenda de toutes les visites', timesH: 'Vos horaires de visite', timesP: 'Les parents ne voient que ceux-ci, et seulement tant qu’il reste des places.', kindWord: 'Type', repeat: 'Répétition', rep_week: 'Chaque semaine', rep_month: function (v) { return ['Premier', 'Deuxième', 'Troisième', 'Quatrième'][v.n - 1] + ' du mois'; }, rep_once: 'Une fois', dateWord: 'Date', startsAt: 'Début', minsWord: 'Minutes', placesWord: 'Places', oneFam: 'Une famille', addTime: 'Ajouter un horaire', closedH: 'Jours sans visite', closedP: 'Vacances et journées pédagogiques.', from: 'Du', until: 'Au', addClosed: 'Ajouter des jours', maxPeople: 'Personnes par famille, au maximum', notice: 'Réserver au moins … jours avant',
    openQH: function (v) { return v.n < 2 ? '1 question attend une réponse' : v.n + ' questions attendent une réponse'; }, openQNone: 'Toutes les questions ont une réponse', openQNoneP: 'Quand un parent pose une question nouvelle, elle apparaît ici.', openQP: 'Écrivez la réponse une fois. Le prochain parent qui demande la trouvera.', waits: 'attend depuis {t}', answersH: 'Vos réponses ({n})', answersP: 'Touchez une réponse pour la modifier. Chaque langue indique si quelqu’un de l’école l’a vérifiée.', onlyCheck: 'À vérifier ({n})', addAns: 'Ajouter une réponse', allChecked: 'Tout est vérifié.',
    mk_ok: 'vérifié', mk_check: 'à vérifier', mk_none: 'manque', newAnsH: 'Écrire la réponse', editAnsH: 'Modifier la réponse', aWord: 'Réponse', fromTc: 'Faire un brouillon à partir du chinois traditionnel', factsHint: '{x} représente un nombre indiqué plus bas.', writeOnce: 'Une seule langue suffit. Les parents qui en lisent une autre verront ce texte jusqu’à ce que vous ajoutiez une traduction.', checkedBy: 'Quelqu’un de notre école a lu cette traduction', factsH: 'Nombres de cette réponse, les mêmes dans les quatre langues', keysWord: 'Mots que les parents peuvent taper', keysHint: 'Séparez-les par des virgules, dans n’importe quelle langue.', errAns: 'Écrivez la question et la réponse dans au moins une langue.', savedAns: 'Réponse enregistrée',
    detH: 'L’école', detP: 'Les parents voient ces textes sur leur page et dans vos messages.', sd_name: 'Nom de l’école', sd_address: 'Adresse', sd_way: 'Comment venir', sd_bring: 'À apporter, une chose par ligne', draftDone: 'Brouillon prêt. Merci de le vérifier.',

    subject: 'Votre visite, {school}',
    msg: {
      invite: 'Bonjour {parent},\nMerci d’avoir écrit à {school}.\n{child} pourrait entrer en {cls} en {start}.\n\nLes prochaines visites libres :\n{slots}\n\nDites-nous laquelle vous convient.\n{school}',
      answer: 'Bonjour {parent},\nVotre question : « {question} »\n\n{answer}\n\nSi quelque chose n’est pas clair, répondez à ce message.\n{school}',
      confirm: 'Bonjour {parent},\nVotre visite est confirmée.\n\n{type}\n{date}, {time}\n{people}\n{address}\n\nÀ apporter :\n{bring}\n\nPour changer d’horaire, répondez à ce message.\n{school}',
      remind: 'Bonjour {parent},\nNous vous attendons avec {child} {date} à {time}.\n\n{address}\n{way}\n\nSi {child} est malade, restez à la maison et prévenez-nous. Nous trouverons une autre date.\n{school}',
      thanks: 'Bonjour {parent},\nMerci d’être venus nous voir avec {child}.\n{child} pourrait entrer en {cls} en {start}. Si vous souhaitez une place, répondez « oui » et nous vous indiquerons la suite.\nVous pouvez aussi nous poser vos questions ici.\n{school}',
      offer: 'Bonjour {parent},\nNous avons le plaisir de proposer à {child} une place en {cls} à partir de {start}.\nMerci de nous dire avant {deadline} si vous l’acceptez. Un simple « oui » suffit, et nous vous enverrons le dossier d’inscription.\n{school}',
      wait: 'Bonjour {parent},\nLa classe {cls} est complète pour {start}. {child} est sur notre liste d’attente.\nNous vous écrivons dès qu’une place se libère. Vous n’avez rien à faire.\nSi vos projets changent, répondez à ce message.\n{school}',
      weather: 'Bonjour {parent},\nL’école est fermée {date} à cause du mauvais temps, et votre visite de {time} ne peut pas avoir lieu. Restez à l’abri.\n\nLes prochaines visites libres :\n{slots}\n\nDites-nous laquelle vous convient.\n{school}'
    },
    tourName: 'Démo', tourPause: 'Pause', tourPlay: 'Lire', tourNext: 'Suivant', tourBack: 'Retour', tourSkip: 'Passer la démo', tourPaused: 'En pause', tourStep: 'Étape {i} sur {n}',
    tour: ['Un parent ouvre la page de l’école. Cette école est inventée.', 'Une touche, et toute la page parle sa langue.', 'Il choisit un mois de naissance. Votre règle d’âge trouve la classe.', 'Il prend un horaire vraiment libre et dit qui vient.', 'C’est réservé, avec le fichier agenda, le chemin et ce qu’il faut apporter.', 'Une question ? 校車, bus ou navette mènent à la même réponse.', 'Côté école : toutes les familles sur une liste, la plus longue attente en haut.', 'Une touche écrit le message dans la langue de la famille.', 'Pour votre collègue à la porte : une liste à imprimer.'],
    tourEndH: 'À vous', tourEndP: 'Tout ce que vous avez vu fonctionne. Essayez avec vos propres données.', tourEndFamily: 'Essayer côté parent', tourEndSchool: 'Essayer côté école', tourEndHome: 'Prix et contact', tourAgain: 'Revoir'
  };
  /* French puts a space before ? ! : ; and inside « »: keep it on the same line as the word */
  function nb(x) { if (typeof x === 'string') return x.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); if (Array.isArray(x)) return x.map(nb); if (typeof x === 'function') return function (v) { return nb(x(v)); }; Object.keys(x).forEach(function (k) { x[k] = nb(x[k]); }); return x; }
  root.L10N = root.L10N || {}; root.L10N.fr = nb(L); root.L10N.fr.f = f;
})(typeof window === 'undefined' ? globalThis : window);
;
/* answers.js */
/* answers.js: the fifteen answers of the invented sample school, each in four languages.
   A school replaces these with its own. {half}, {full} and so on are numbers that are kept once:
   change the number and all four languages change with it. */
(function (root) {
  'use strict';
  var A = [];
  function add(o) { o.src = 'en'; o.st = o.st || { en: 'ok', tc: 'ok', sc: 'ok', fr: 'ok' }; A.push(o); }

  add({ id: 'fees', facts: { half: '6,400', full: '9,800' },
    factNames: { half: { en: 'Half day, HK$ a month', tc: '半日班，每月港元', sc: '半日班，每月港元', fr: 'Demi-journée, HK$ par mois' }, full: { en: 'Full day, HK$ a month', tc: '全日班，每月港元', sc: '全日班，每月港元', fr: 'Journée complète, HK$ par mois' } },
    'short': { en: 'Fees', tc: '學費', sc: '学费', fr: 'Tarifs' },
    q: { en: 'How much are the fees?', tc: '學費是多少？', sc: '学费是多少？', fr: 'Combien coûte l’école ?' },
    a: { en: 'Half day: HK${half} a month. Full day: HK${full} a month. You pay ten months a year, September to June. Lunch and the school bus are extra.',
      tc: '半日班每月 HK${half}，全日班每月 HK${full}。學費分十期繳交，由九月至翌年六月。午膳和校車費用另計。',
      sc: '半日班每月 {half} 港元，全日班每月 {full} 港元。一年交十个月，从九月到第二年六月。午餐和校车另外收费。',
      fr: 'Demi-journée : {half} HK$ par mois. Journée complète : {full} HK$ par mois. Vous payez dix mois par an, de septembre à juin. Le déjeuner et le bus sont en supplément.' },
    keys: 'fee, fees, price, cost, tuition, how much, pay, payment, money, expensive, discount, 學費, 收費, 費用, 幾錢, 幾多錢, 價錢, 多少錢, 貴, 繳費, 交费, 价格, 便宜, tarif, tarifs, prix, frais, combien, coût, coûte, payer, paiement, cher' });

  add({ id: 'lang', 'short': { en: 'Languages', tc: '教學語言', sc: '教学语言', fr: 'Langues' },
    q: { en: 'Which languages do the children learn in?', tc: '學校用甚麼語言教學？', sc: '学校用什么语言上课？', fr: 'Dans quelles langues les enfants apprennent-ils ?' },
    a: { en: 'English and Cantonese every day, with one teacher for each language. Mandarin on three mornings a week. Children who speak another language at home are welcome. They start with songs and single words.',
      tc: '每天用英語和廣東話上課，每種語言各有一位老師。每星期另有三個上午用普通話上課。在家說其他語言的小朋友同樣歡迎，我們會由唱歌和簡單詞語開始。',
      sc: '每天用英语和粤语上课，每种语言各有一位老师。每周另有三个上午用普通话上课。家里说其他语言的孩子也欢迎，我们会从唱歌和简单的词语开始。',
      fr: 'En anglais et en cantonais tous les jours, avec une enseignante par langue. En mandarin trois matinées par semaine. Les enfants qui parlent une autre langue à la maison sont les bienvenus : ils commencent par des chansons et des mots simples.' },
    keys: 'language, languages, english, cantonese, mandarin, putonghua, chinese, french, bilingual, speak, medium of instruction, 語言, 教學語言, 授課語言, 英文, 英語, 中文, 廣東話, 粵語, 普通話, 國語, 法文, 雙語, 兩文三語, 法语, 汉语, langue, langues, anglais, cantonais, chinois, français, bilingue, parler, parlent' });

  add({ id: 'bus', facts: { one: '1,100', two: '1,900' },
    factNames: { one: { en: 'One way, HK$ a month', tc: '單程，每月港元', sc: '单程，每月港元', fr: 'Un trajet, HK$ par mois' }, two: { en: 'Both ways, HK$ a month', tc: '來回，每月港元', sc: '往返，每月港元', fr: 'Aller-retour, HK$ par mois' } },
    'short': { en: 'School bus', tc: '校車', sc: '校车', fr: 'Bus scolaire' },
    q: { en: 'Is there a school bus?', tc: '有校車嗎？', sc: '有校车吗？', fr: 'Y a-t-il un bus scolaire ?' },
    a: { en: 'Yes, for homes up to 20 minutes from the school. One way costs HK${one} a month, both ways HK${two}. An adult rides with the children and hands each child only to a person you have named.',
      tc: '有，接送範圍為學校 20 分鐘車程以內。單程每月 HK${one}，來回每月 HK${two}。車上有保姆隨車照顧，並只會把小朋友交給您指定的人。',
      sc: '有，接送范围是学校 20 分钟车程以内。单程每月 {one} 港元，往返每月 {two} 港元。车上有跟车老师照看，下车时只把孩子交给您指定的人。',
      fr: 'Oui, pour les familles qui habitent à moins de 20 minutes de l’école. Un trajet par jour coûte {one} HK$ par mois, l’aller-retour {two} HK$. Un adulte accompagne les enfants et ne remet chaque enfant qu’à une personne que vous avez désignée.' },
    keys: 'bus, school bus, minibus, shuttle, transport, van, nanny van, commute, 校車, 校巴, 巴士, 保母車, 保姆車, 褓姆車, 接送, 坐車, 班车, 大巴, navette, car scolaire, ramassage, trajet' });

  add({ id: 'hours', facts: { am: '9:00–12:00', day: '9:00–15:30', nur: '9:30–11:30' },
    factNames: { am: { en: 'Morning class', tc: '上午班', sc: '上午班', fr: 'Classe du matin' }, day: { en: 'Full day', tc: '全日班', sc: '全日班', fr: 'Journée complète' }, nur: { en: 'Nursery', tc: '學前班', sc: '托班', fr: 'Toute petite section' } },
    'short': { en: 'School hours', tc: '上課時間', sc: '上课时间', fr: 'Horaires' },
    q: { en: 'What are the school hours?', tc: '上課時間是幾點？', sc: '几点上课，几点放学？', fr: 'Quels sont les horaires ?' },
    a: { en: 'Morning class: {am}. Full day: {day}. Nursery: {nur}. The door opens ten minutes before class.',
      tc: '上午班：{am}。全日班：{day}。學前班：{nur}。大門於上課前十分鐘開放。',
      sc: '上午班：{am}。全日班：{day}。托班：{nur}。上课前十分钟开门。',
      fr: 'Classe du matin : {am}. Journée complète : {day}. Toute petite section : {nur}. La porte ouvre dix minutes avant la classe.' },
    keys: 'hours, time, timetable, schedule, start, finish, half day, full day, morning, afternoon, opening, 上課時間, 返學, 放學, 幾點, 時間, 時間表, 半日, 全日, 上午班, 下午班, 上学, 几点, 半天, 全天, horaire, horaires, heure, heures, matin, après-midi, demi-journée, journée complète, mi-temps, emploi du temps' });

  add({ id: 'lunch', facts: { lunch: '980' },
    factNames: { lunch: { en: 'Lunch, HK$ a month', tc: '午餐，每月港元', sc: '午餐，每月港元', fr: 'Déjeuner, HK$ par mois' } },
    'short': { en: 'Lunch', tc: '午膳', sc: '午餐', fr: 'Repas' },
    q: { en: 'What do the children eat?', tc: '小朋友在學校吃甚麼？', sc: '孩子在学校吃什么？', fr: 'Que mangent les enfants ?' },
    a: { en: 'Half-day children have a snack at 10:15. Full-day children also have a hot lunch at 12:15, for HK${lunch} a month, or bring food from home. The kitchen uses no nuts. Tell us about any allergy before the first day.',
      tc: '半日班在 10:15 有茶點。全日班另有熱午餐，12:15 開始，每月 HK${lunch}，亦可自備午餐。廚房不使用果仁。如小朋友對任何食物敏感，請在開學前告訴我們。',
      sc: '半日班 10:15 有点心。全日班还有热午餐，12:15 开始，每月 {lunch} 港元，也可以自己带饭。厨房不使用坚果。如果孩子对食物过敏，请在开学前告诉我们。',
      fr: 'En demi-journée, une collation est servie à 10 h 15. En journée complète, les enfants ont aussi un déjeuner chaud à 12 h 15, pour {lunch} HK$ par mois, ou apportent leur repas. La cuisine n’utilise pas de fruits à coque. Signalez-nous toute allergie avant la rentrée.' },
    keys: 'lunch, food, eat, meal, meals, snack, canteen, menu, allergy, allergies, allergic, nuts, peanut, milk, egg, vegetarian, halal, 午膳, 午餐, 午飯, 食飯, 食物, 食乜, 茶點, 敏感, 食物敏感, 花生, 果仁, 牛奶, 雞蛋, 素食, 餐單, 吃饭, 点心, 过敏, 坚果, 鸡蛋, cantine, déjeuner, repas, goûter, collation, manger, allergie, allergies, noix, arachide, végétarien' });

  add({ id: 'nap', 'short': { en: 'Naps', tc: '午睡', sc: '午睡', fr: 'Sieste' },
    q: { en: 'Is there a nap?', tc: '有午睡時間嗎？', sc: '有午睡时间吗？', fr: 'Y a-t-il une sieste ?' },
    a: { en: 'Full-day children under four rest from 1:00 to 2:15 pm, each in a small bed with their own sheet. Children who do not sleep look at books. Half-day classes have no nap.',
      tc: '全日班四歲以下的小朋友在下午 1:00 至 2:15 休息，每人有自己的小床和床單。睡不着的小朋友可以安靜看書。半日班沒有午睡時間。',
      sc: '全日班四岁以下的孩子下午 1:00 到 2:15 休息，每人有自己的小床和床单。睡不着的孩子可以安静地看书。半日班没有午睡。',
      fr: 'En journée complète, les enfants de moins de quatre ans se reposent de 13 h à 14 h 15, chacun dans un petit lit avec son propre drap. Ceux qui ne dorment pas regardent des livres. Il n’y a pas de sieste en demi-journée.' },
    keys: 'nap, naps, sleep, sleeping, rest, bed, tired, 午睡, 瞓覺, 瞓晏覺, 晏覺, 睡覺, 休息, 小睡, 午休, 睡觉, 困, sieste, dormir, dodo, repos, lit' });

  add({ id: 'wait', 'short': { en: 'Waiting list', tc: '輪候名單', sc: '候补名单', fr: 'Liste d’attente' },
    q: { en: 'How does the waiting list work?', tc: '輪候名單怎樣安排？', sc: '候补名单怎么排？', fr: 'Comment fonctionne la liste d’attente ?' },
    a: { en: 'When a class is full, families wait in the order of their visit. When a place opens we write to the first family, who has five school days to answer. The waiting list is free.',
      tc: '班級額滿後，我們按參觀日期的先後安排輪候次序。一有學位，便會通知名單上的第一個家庭，並保留學位五個上課天。輪候不收費。',
      sc: '班级满员后，我们按参观日期的先后排队。一有名额，就通知排在第一位的家庭，并保留五个上学日。候补不收费。',
      fr: 'Quand une classe est complète, les familles attendent dans l’ordre de leur visite. Dès qu’une place se libère, nous écrivons à la première famille, qui a cinq jours d’école pour répondre. La liste d’attente est gratuite.' },
    keys: 'waiting list, waitlist, wait list, waiting, queue, full, vacancy, vacancies, places, spot, 輪候, 輪候名單, 候補, 後補, 排隊, 等位, 空位, 學位, 滿額, 額滿, 名额, 满员, 排队, liste d’attente, attente, complet, complète, place, places' });

  add({ id: 'rain', 'short': { en: 'Rainstorm', tc: '暴雨颱風', sc: '暴雨台风', fr: 'Typhon, orage' },
    q: { en: 'What happens in a rainstorm or typhoon?', tc: '暴雨或颱風時怎樣安排？', sc: '遇到暴雨或台风怎么办？', fr: 'Que se passe-t-il en cas d’orage ou de typhon ?' },
    a: { en: 'We follow the Education Bureau. When it suspends classes, the school closes and that day’s visits are cancelled. We write to every family who was coming and offer another time. If a storm starts during class, the children stay with us until it is safe to leave.',
      tc: '我們按教育局的宣布行事。如宣布停課，學校會關閉，當天的參觀亦會取消，我們會逐一通知已預約的家庭，另約時間。如在上課期間天氣轉壞，小朋友會留在學校，直至可以安全離開。',
      sc: '我们按教育局的通知执行。宣布停课时，学校关闭，当天的参观也取消，我们会逐一通知已预约的家庭，另约时间。如果上课期间天气变坏，孩子会留在学校，直到可以安全离开。',
      fr: 'Nous suivons les annonces du Bureau de l’éducation. Quand il suspend les cours, l’école ferme et les visites du jour sont annulées. Nous écrivons à chaque famille attendue pour proposer une autre date. Si le mauvais temps arrive pendant la classe, les enfants restent avec nous jusqu’à ce qu’ils puissent partir sans danger.' },
    keys: 'rain, rainstorm, storm, typhoon, weather, black rain, red rain, amber, signal, t8, t3, flood, suspended, 暴雨, 黑雨, 紅雨, 黃雨, 黑色暴雨, 落雨, 下雨, 雨, 颱風, 打風, 風球, 八號風球, 三號風球, 八號波, 停課, 天氣, 台风, pluie, orage, typhon, tempête, météo, mauvais temps, alerte' });

  add({ id: 'size', facts: { kids: '18' }, st: { en: 'ok', tc: 'ok', sc: 'ok', fr: 'check' },
    factNames: { kids: { en: 'Children in a class, at most', tc: '每班最多人數', sc: '每班最多人数', fr: 'Enfants par classe, au maximum' } },
    'short': { en: 'Class size', tc: '每班人數', sc: '每班人数', fr: 'Taille des classes' },
    q: { en: 'How many children are in a class?', tc: '每班有多少位小朋友？', sc: '每个班有多少孩子？', fr: 'Combien d’enfants y a-t-il par classe ?' },
    a: { en: 'Up to {kids} children with two teachers. The youngest class has a third adult. Teachers stay with the same class all year.',
      tc: '每班最多 {kids} 人，由兩位老師照顧。年紀最小的一班多一位助教。老師全年任教同一班。',
      sc: '每班最多 {kids} 人，由两位老师照顾。年龄最小的班多一位助教。老师全年带同一个班。',
      fr: '{kids} enfants au maximum, avec deux enseignantes. La classe des plus petits a un troisième adulte. Les enseignantes gardent la même classe toute l’année.' },
    keys: 'class size, ratio, teachers, teacher, how many children, number of children, group size, 師生比例, 每班人數, 人數, 幾多人, 老師, 每班, 师生比, 每班多少人, 人数, effectif, effectifs, enseignant, enseignants, maîtresse, élèves, nombre, encadrement' });

  add({ id: 'nappy', 'short': { en: 'Nappies', tc: '戒尿片', sc: '尿不湿', fr: 'Propreté' },
    q: { en: 'Must my child be out of nappies?', tc: '入學前要先戒尿片嗎？', sc: '入学前要先戒掉尿不湿吗？', fr: 'Mon enfant doit-il être propre ?' },
    a: { en: 'No. Send nappies and wipes in a small bag with your child’s name. Teachers help each child at their own pace and tell you how the day went.',
      tc: '不用。請把尿片和濕紙巾放在寫上名字的小袋內。老師會按小朋友的步伐教他們上廁所，並每天告訴您情況。',
      sc: '不用。请把尿不湿和湿巾放在写好名字的小袋里。老师会按孩子的节奏教他们上厕所，并每天告诉您情况。',
      fr: 'Non. Préparez des couches et des lingettes dans un petit sac à son nom. Les enseignantes avancent au rythme de chaque enfant et vous racontent chaque jour comment cela s’est passé.' },
    keys: 'nappy, nappies, diaper, diapers, potty, toilet, toilet training, pampers, 尿片, 戒片, 戒尿片, 尿布, 廁所, 如廁, 尿不湿, 纸尿裤, 厕所, 如厕, couche, couches, propre, propreté, toilettes, pot' });

  add({ id: 'interview', 'short': { en: 'Interview', tc: '面試', sc: '面试', fr: 'Entretien' },
    q: { en: 'Is there an interview?', tc: '需要面試嗎？', sc: '需要面试吗？', fr: 'Y a-t-il un entretien ?' },
    a: { en: 'Yes, a 30-minute play session with one parent in the room. We watch how your child plays and listens. There is no written test and nothing to prepare.',
      tc: '需要，是 30 分鐘的遊戲面試，由一位家長陪同。老師會觀察小朋友怎樣玩耍和聆聽。沒有筆試，也不用準備。',
      sc: '需要，是 30 分钟的游戏面试，由一位家长陪同。老师会观察孩子怎么玩、怎么听。没有笔试，也不用准备。',
      fr: 'Oui, une séance de jeu de 30 minutes, avec un parent dans la salle. Nous regardons comment votre enfant joue et écoute. Il n’y a pas de test écrit et rien à préparer.' },
    keys: 'interview, test, exam, assessment, play session, prepare, selection, 面試, 筆試, 考試, 評估, 取錄, 準備, 面见, 考试, 测试, 录取, entretien, examen, évaluation, sélection, préparer' });

  add({ id: 'apply', st: { en: 'ok', tc: 'ok', sc: 'check', fr: 'ok' }, 'short': { en: 'How to apply', tc: '報名', sc: '报名', fr: 'Inscription' },
    q: { en: 'How and when do we apply?', tc: '怎樣報名？甚麼時候報名？', sc: '怎么报名？什么时候报名？', fr: 'Comment et quand s’inscrire ?' },
    a: { en: 'Visit us first. We give you the form at the end of the visit. For September, we answer before the end of March. If a class has a place, your child can also join during the year.',
      tc: '請先預約參觀，參觀完畢後我們會給您報名表。九月入學的申請，我們會在三月底前回覆。如班級有空位，學年中途亦可插班。',
      sc: '请先预约参观，参观结束时我们会给您报名表。九月入学的申请，我们会在三月底前答复。如果班级有空位，学年中途也可以插班。',
      fr: 'Venez d’abord nous rendre visite. Nous vous remettons le formulaire à la fin de la visite. Pour la rentrée de septembre, nous répondons avant la fin mars. S’il reste une place, votre enfant peut aussi arriver en cours d’année.' },
    keys: 'apply, application, register, registration, enrol, enroll, enrolment, admission, deadline, form, join, mid-year, 報名, 申請, 入學, 截止, 報名表, 插班, 註冊, 收生, 招生, 报名, 申请, 入园, inscription, inscrire, dossier, formulaire, date limite, candidature' });

  add({ id: 'settle', 'short': { en: 'First days', tc: '開學適應', sc: '入学适应', fr: 'Premiers jours' },
    q: { en: 'How do the first days go?', tc: '開學首幾天怎樣安排？', sc: '刚开学的几天怎么安排？', fr: 'Comment se passent les premiers jours ?' },
    a: { en: 'In the first week your child stays one hour, then two, then the whole class. One parent may stay in the room for the first three days.',
      tc: '第一個星期，小朋友先上課一小時，再延長至兩小時，然後才上整節課。首三天可由一位家長留在課室陪伴。',
      sc: '第一周，孩子先上课一小时，再延长到两小时，然后才上完整节课。前三天可以有一位家长留在教室陪伴。',
      fr: 'La première semaine, votre enfant reste une heure, puis deux, puis toute la séance. Un parent peut rester dans la salle les trois premiers jours.' },
    keys: 'first day, first days, first week, settle, settling, settling in, adapt, cry, cries, crying, separation, stay with, 適應, 喊, 哭, 第一日, 第一天, 陪, 分離焦慮, 哭闹, 陪读, 分离, adaptation, pleure, pleurer, premier jour, premiers jours, séparation' });

  add({ id: 'uniform', facts: { uni: '620' }, st: { en: 'ok', tc: 'ok', sc: 'ok', fr: 'check' },
    factNames: { uni: { en: 'One set, HK$', tc: '一套，港元', sc: '一套，港元', fr: 'L’ensemble, HK$' } },
    'short': { en: 'Uniform', tc: '校服', sc: '校服', fr: 'Uniforme' },
    q: { en: 'Is there a uniform?', tc: '要穿校服嗎？', sc: '要穿校服吗？', fr: 'Y a-t-il un uniforme ?' },
    a: { en: 'From K1, yes: a polo shirt, shorts or a skirt, and a sun hat. The set costs HK${uni}. Nursery children wear their own clothes.',
      tc: 'K1 或以上需要：Polo 恤、短褲或半截裙，以及太陽帽，一套 HK${uni}。學前班可穿便服。',
      sc: 'K1 及以上需要：Polo 衫、短裤或半身裙，加一顶遮阳帽，一套 {uni} 港元。托班穿自己的衣服就可以。',
      fr: 'Oui, à partir de K1 : un polo, un short ou une jupe, et un chapeau de soleil. L’ensemble coûte {uni} HK$. Les plus petits portent leurs propres vêtements.' },
    keys: 'uniform, clothes, wear, shoes, hat, 校服, 制服, 衣服, 着咩, 鞋, 穿, uniforme, vêtement, vêtements, tenue, habits, chaussures' });

  add({ id: 'where', 'short': { en: 'Getting there', tc: '交通', sc: '交通', fr: 'Venir' },
    q: { en: 'How do we get there?', tc: '怎樣前往學校？', sc: '怎么去学校？', fr: 'Comment venir à l’école ?' },
    a: { en: '{address}\n{way}', tc: '{address}\n{way}', sc: '{address}\n{way}', fr: '{address}\n{way}' },
    keys: 'address, where, directions, map, mtr, metro, parking, park, car, taxi, location, 地址, 在哪, 邊度, 點去, 怎樣去, 交通, 港鐵, 地鐵, 泊車, 停車, 的士, 位置, 怎么去, 哪里, 出租车, adresse, où, métro, parking, garer, venir, plan, voiture' });

  root.SampleAnswers = A;
})(typeof window === 'undefined' ? globalThis : window);
;
/* sample.js */
/* sample.js: the invented school, its rules and its families. Every name, address and number here is made up.
   Dates are counted from today, so the sample never looks old. */
(function (root) {
  'use strict';
  var R = root.Rules, H = 36e5, DAY = 24 * H;

  function school(now) {
    var q = R.parts(now), y = q.m >= 7 ? q.y : q.y - 1;
    return {
      sample: true,
      name: { en: 'Paper Boat Kindergarten', tc: '紙船幼稚園', sc: '纸船幼儿园', fr: 'Paper Boat Kindergarten' },
      cutD: 1, cutM: 9, startM: 9, midYear: true,
      classes: [
        { id: 'n1', code: 'N1', y: 2, m: 0, name: { en: 'Nursery', tc: '學前班', sc: '托班', fr: 'toute petite section' } },
        { id: 'k1', code: 'K1', y: 2, m: 8, name: { en: '', tc: '幼兒班', sc: '小班', fr: 'petite section' } },
        { id: 'k2', code: 'K2', y: 3, m: 8, name: { en: '', tc: '低班', sc: '中班', fr: 'moyenne section' } },
        { id: 'k3', code: 'K3', y: 4, m: 8, name: { en: '', tc: '高班', sc: '大班', fr: 'grande section' } }
      ],
      types: [
        { id: 'open', unit: 'people', name: { en: 'Open day', tc: '開放日', sc: '开放日', fr: 'Portes ouvertes' },
          text: { en: 'Walk through all the rooms and meet the teachers.', tc: '參觀所有課室，認識老師。', sc: '参观所有教室，认识老师。', fr: 'Parcourez toutes les salles et rencontrez les enseignantes.' } },
        { id: 'group', unit: 'people', name: { en: 'Small group', tc: '小組參觀', sc: '小组参观', fr: 'Petit groupe' },
          text: { en: 'A teacher shows you round while classes are on.', tc: '上課時間由老師帶領參觀。', sc: '上课时间由老师带领参观。', fr: 'Une enseignante vous guide pendant la classe.' } },
        { id: 'one', unit: 'family', name: { en: 'One to one', tc: '單獨會面', sc: '单独参观', fr: 'Rendez-vous' },
          text: { en: 'Your family and the head teacher.', tc: '只有您一家與校長見面。', sc: '只有您一家和园长见面。', fr: 'Votre famille et la directrice.' } }
      ],
      times: [
        { id: 't1', type: 'open', rep: 'month', nth: 3, dow: 6, time: '10:00', mins: 120, places: 40 },
        { id: 't2', type: 'group', rep: 'week', dow: 2, time: '09:30', mins: 45, places: 8 },
        { id: 't3', type: 'group', rep: 'week', dow: 4, time: '09:30', mins: 45, places: 8 },
        { id: 't4', type: 'one', rep: 'week', dow: 2, time: '14:00', mins: 30, places: 1 },
        { id: 't5', type: 'one', rep: 'week', dow: 4, time: '14:00', mins: 30, places: 1 },
        { id: 't6', type: 'one', rep: 'week', dow: 5, time: '11:00', mins: 30, places: 1 }
      ],
      closed: [{ from: R.iso(y, 12, 21), to: R.iso(y + 1, 1, 3) }, { from: '2027-02-05', to: '2027-02-14' }, { from: '2027-03-26', to: '2027-04-06' }].filter(function (c) { return c.to >= now; }),
      maxPeople: 5, notice: 1, keepMonths: 12,
      address: { en: '1 Paper Boat Lane, Hong Kong (sample address)', tc: '香港紙船里 1 號（示範地址）', sc: '香港纸船里 1 号（示例地址）', fr: '1 Paper Boat Lane, Hong Kong (adresse fictive)' },
      way: { en: 'Six minutes on foot from the MTR, flat all the way, easy with a pushchair. Taxis can stop at the gate. There is no parking.',
        tc: '由港鐵站步行約六分鐘，全程平路，方便使用嬰兒車。的士可在門口停車。學校沒有泊車位。',
        sc: '从地铁站步行约六分钟，全程平路，推婴儿车也方便。出租车可以停在门口。学校没有停车位。',
        fr: 'À six minutes à pied du métro, sans côte ni escalier, facile avec une poussette. Les taxis peuvent s’arrêter devant la porte. Il n’y a pas de parking.' },
      bring: { en: 'Socks for everyone: shoes come off at the door\nA bottle of water\nNo papers: a visit needs no documents',
        tc: '每人一雙襪子（入室內須脫鞋）\n水樽\n參觀不需要帶任何文件',
        sc: '每人一双袜子（进门要脱鞋）\n水杯\n参观不需要带任何证件',
        fr: 'Des chaussettes pour tout le monde : on enlève ses chaussures à l’entrée\nUne gourde\nAucun papier : la visite ne demande aucun document' },
      st: { address: {}, way: {}, bring: {} }
    };
  }

  /* parent, child, years before the next school start, birth month, language, contact, step, visit, grown-ups, children,
     hours since the family last wrote, hours the school took to answer (null = still waiting), question, note */
  var F = [
    ['Élodie Marchand', 'Hugo', 3, 3, 'fr', 'wa', 'asked', '', 0, 0, 98, null, 'Y a-t-il un jardin ou une cour pour jouer dehors ?', ''],
    ['陳太太', '樂兒', 3, 9, 'tc', 'wa', 'asked', '', 0, 0, 51, null, '兄弟姊妹可以優先入讀嗎？', ''],
    ['王女士', '果果', 2, 2, 'sc', 'mail', 'asked', '', 0, 0, 5, null, '可以让外婆来接孩子吗？', ''],
    ['Daniel Okafor', 'Maya', 4, 6, 'en', 'mail', 'asked', '', 0, 0, 27, null, '', 'Phoned the office. Prefers mornings.'],
    ['Priya Nair', 'Aarav', 3, 5, 'en', 'wa', 'booked', 'group:0', 2, 1, 73, null, '', ''],
    ['李先生', '朗朗', 4, 11, 'tc', 'wa', 'booked', 'group:0', 1, 1, 120, 20, '', ''],
    ['Thomas Girard', 'Zoé', 3, 2, 'fr', 'mail', 'booked', 'one:0', 2, 1, 150, 6, '', 'Comes with a pushchair.'],
    ['刘女士', '小宇', 3, 7, 'sc', 'wa', 'booked', 'open:0', 2, 2, 7, null, '', ''],
    ['Emma Clarke', 'Theo', 4, 8, 'en', 'mail', 'booked', 'open:0', 2, 1, 170, 30, '', ''],
    ['黃太太', '心怡', 3, 4, 'tc', 'wa', 'booked', 'open:0', 3, 1, 200, 18, '', ''],
    ['Marco Ferri', 'Nina', 2, 3, 'en', 'wa', 'booked', 'group:1', 2, 1, 26, null, '', ''],
    ['何小姐', '梓晴', 3, 11, 'tc', 'mail', 'booked', 'one:1', 1, 1, 96, 4, '', ''],
    ['Camille Perrin', 'Jules', 4, 12, 'fr', 'wa', 'visited', 'group:-1', 2, 1, 0, null, '', ''],
    ['張先生', '子謙', 4, 10, 'tc', 'wa', 'visited', 'group:-1', 2, 1, 0, 22, '', ''],
    ['赵先生', '悠悠', 3, 8, 'sc', 'mail', 'visited', 'one:-1', 2, 1, 0, 28, '', ''],
    ['吳太太', '思穎', 3, 2, 'tc', 'wa', 'offered', 'group:-2', 1, 1, 80, 9, '', ''],
    ['Sofia Lindqvist', 'Elsa', 4, 5, 'en', 'mail', 'offered', 'one:-2', 2, 0, 150, 31, '', ''],
    ['Rohan Mehta', 'Isha', 3, 3, 'en', 'wa', 'accepted', 'group:-3', 2, 1, 130, 12, '', ''],
    ['周女士', '天天', 4, 9, 'sc', 'wa', 'accepted', 'open:-1', 2, 1, 260, 26, '', ''],
    ['Julien Faure', 'Léa', 3, 10, 'fr', 'mail', 'notnow', 'group:-3', 1, 1, 210, 15, '', 'Moving away in July.']
  ];

  function families(sc, day, t) {
    var from = R.add(day, -75), all = R.slots(sc, [], from, 150), ny = R.nextStart(sc, day);
    function pick(ref) {
      if (!ref) return null; var a = ref.split(':'), k = +a[1], list = all.filter(function (s) { return s.type === a[0] && (k < 0 ? s.date < day : s.date > R.add(day, sc.notice - 1)); });
      var s = k < 0 ? list[list.length + k] : list[k]; return s ? { type: s.type, date: s.date, time: s.time, mins: s.mins } : null;
    }
    return F.map(function (f, i) {
      var v = pick(f[7]), past = /-/.test(f[7]), then = past && v ? new Date(v.date + 'T' + v.time).getTime() + H : t - f[10] * H;
      if (past && f[10]) then = Math.min(t - f[10] * H, Math.max(then, t - 28 * DAY));
      var first = past ? Math.max(then - (4 + i % 5) * DAY, t - 29.5 * DAY) : then, open = f[11] === null, log = [[first, f[6] === 'asked' ? 'asked' : 'booked']], sent = {};
      if (f[6] !== 'asked' && (!open || past)) { sent.confirm = first + (f[11] || 16) * H; log.push([sent.confirm, 'confirm']); }
      if (past) { log.push([Math.max(then - 1, first + 1), 'visited']); if (!open) { sent.thanks = Math.min(t - H, then + f[11] * H); log.push([sent.thanks, 'thanks']); } }
      if (f[6] === 'offered' || f[6] === 'accepted') { sent.offer = Math.min(t - H, then + 30 * H); log.push([sent.offer, 'offered']); }
      if (f[6] === 'accepted') log.push([Math.min(t - H / 2, then + 60 * H), 'accepted']);
      if (f[6] === 'notnow') log.push([Math.min(t - H / 2, then + 40 * H), 'notnow']);
      return { id: 's' + i, smp: true, parent: f[0], child: f[1], by: ny - f[2] - (f[3] > 12 ? 1 : 0), bm: f[3], bd: null, lang: f[4], ch: f[5], to: f[5] === 'wa' ? '+852 0000 0000' : 'family' + (i + 1) + '@example.com',
        step: f[6], wait: open ? then : null, visit: v, ad: f[8], ki: f[9], q: f[12], note: f[13], sent: sent, log: log };
    });
  }
  function questions(fams) { return fams.filter(function (f) { return f.q; }).map(function (f) { return { id: 'q' + f.id, smp: true, text: f.q, lang: f.lang, fam: f.id, t: f.wait }; }); }
  /* which answers were opened in the last month, in a fixed pattern (sample) */
  function asks(t) {
    var n = { fees: 9, lang: 7, bus: 6, hours: 5, lunch: 4, wait: 4, nap: 3, rain: 2, size: 2, interview: 2, apply: 1 }, L = ['tc', 'en', 'sc', 'tc', 'fr', 'en', 'tc'], out = [], k = 0;
    Object.keys(n).forEach(function (id) { for (var i = 0; i < n[id]; i++) { out.push({ t: t - ((k * 37 + 11) % 700) * H, id: id, lang: L[k % 7], smp: true }); k++; } });
    return out;
  }
  root.Sample = {
    make: function (day, t) { var s = school(day), f = families(s, day, t); return { school: s, answers: JSON.parse(JSON.stringify(root.SampleAnswers)), families: f, questions: questions(f), asks: asks(t) }; },
    families: families, questions: questions, asks: asks,
    parents: { en: ['Alex Morgan', 'Robin'], tc: ['林太太', '晴晴'], sc: ['孙女士', '乐乐'], fr: ['Claire Fontanel', 'Lucie'] }
  };
})(typeof window === 'undefined' ? globalThis : window);
;