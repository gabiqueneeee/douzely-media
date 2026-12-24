/* words.js : every word people read, French then English. { key: ['français', 'English'] }.
   Write normal spaces: tie() makes them unbreakable where French wants it. {x} is filled in by the screen. */
(function(root) {
  'use strict';
  const T = {
    app: ['Pardon ?', 'Pardon?'],
    other: ['English', 'Français'], otherCode: ['en', 'fr'],
    home: ['Tes sujets', 'Your topics'],

    /* the try */
    tryH: ['On t’écoute.|Mais est-ce qu’on\u00a0te\u00a0suit ?', 'They’re listening.|Are they following?'],
    tryGo: ['Essaie, 15 secondes', 'Try it, 15 seconds'],
    trySkip: ['Je parle tout de suite', 'I’m ready to talk'],
    playH: ['Touche dès que tu ne suis plus.', 'Tap when you stop following.'],
    howVoice: ['Exemple, lu par la voix du téléphone.', 'Example, read by the phone’s own voice.'],
    howComputer: ['Exemple, lu par la voix de l’ordinateur.', 'Example, read by the computer’s own voice.'],
    howSilent: ['Exemple muet : suis les mots.', 'Silent example: follow the words.'],
    howOurs: ['Exemple, enregistré par nous.', 'Example, recorded by us.'],
    foundH: ['C’était là.', 'It was right here.'],
    foundP: ['C’est la phrase où tu as décroché. La voix peut la redire autrement.', 'This is the sentence that lost you. The voice can say it another way.'],
    foundGo: ['Écouter la phrase redite', 'Hear it said again'],
    missH: ['Rien de flou ?', 'Nothing foggy?'],
    missP: ['Réessaie, touche au hasard.', 'Try again, tap anywhere.'],
    againH: ['Et là, c’est clair ?', 'Is it clear now?'],
    ideaH: ['C’est tout le principe.', 'That’s the whole idea.'],
    ideaP: ['Quelqu’un décroche, tu redis, la buée s’en va.', 'Someone gets lost, you say it again, the fog goes.'],
    notH: ['Pas encore ? Ça arrive.', 'Not yet? It happens.'],
    notP: ['Dans la vraie vie, tu essaierais une autre image. À voix haute, à quelqu’un.', 'In real life you’d try another picture. Out loud, to someone.'],
    yourTurn: ['À toi : parle trois minutes', 'Your turn: talk for three minutes'],

    clear: ['Clair', 'Clear'], notYet: ['Pas encore', 'Not yet'],

    /* speak */
    whoH: ['À qui tu parles ?', 'Who are you talking to?'],
    whoP: ['Trois minutes, c’est bien. Rien ne te coupe si tu dépasses.', 'Three minutes is good. Nothing cuts you off.'],
    whoGo: ['À quelqu’un, maintenant', 'To someone, now'],
    whoAlone: ['À personne, on écoutera après', 'To nobody yet, they’ll listen later'],
    oral: ['Format Grand oral', 'Grand oral format'],
    oralH: ['20 minutes pour préparer, 10 pour parler, 10 pour échanger.', '20 minutes to prepare, 10 to talk, 10 for questions.'],
    oralGo: ['Préparer', 'Prepare'], oralNow: ['Parler tout de suite', 'Talk now'],
    prepH: ['Prépare.', 'Prepare.'], prepGo: ['J’y vais', 'I’m going in'], prepEnd: ['C’est l’heure.', 'It’s time.'],
    minutes: ['{n} minutes', '{n} minutes'], left: ['Il reste {n} minutes.', '{n} minutes left.'],
    oral10: ['10 minutes. Place aux questions.', '10 minutes. Time for questions.'],
    oral20: ['20 minutes. C’est l’heure.', '20 minutes. That’s time.'],

    handH: ['Donne ton téléphone.', 'Hand over your phone.'],
    handP: ['Ta voix est enregistrée sur ce téléphone, et nulle part ailleurs. Tout le monde ici est d’accord ?', 'Your voice is recorded on this phone and nowhere else. Is everyone here OK with that?'],
    handP2: ['Ta voix est enregistrée sur cet ordinateur, et nulle part ailleurs. Tout le monde ici est d’accord ?', 'Your voice is recorded on this computer and nowhere else. Is everyone here OK with that?'],
    handH2: ['Donne ta place.', 'Give up your seat.'],
    name: ['Qui écoute ?', 'Who’s listening?'],
    nameHint: ['Prénom ou surnom, si tu veux', 'First name or nickname, if you like'],
    nameHint2: ['Prénom ou surnom, au choix', 'First name or nickname, or nothing'],
    handGo: ['D’accord, on y va', 'Yes, let’s go'],

    framedH: ['Ouvre la page en grand.', 'Open the full page.'],
    framedP: ['Ici, elle est enfermée dans une autre page. Le micro peut y être refusé, et ta voix ne serait peut-être pas gardée.', 'Here it sits inside another page. The microphone may be refused, and your voice might not be kept.'],
    framedGo: ['Ouvrir la page en grand', 'Open the full page'],
    askH: ['Le micro ?', 'The microphone?'],
    askP: ['Ton navigateur va demander la permission. Réponds oui.', 'Your browser will ask for permission. Say yes.'],
    noH: ['Le micro est bloqué.', 'The microphone is blocked.'],
    noIphone: ['Dans Safari, touche le bouton à gauche de l’adresse, puis « Réglages du site web », puis « Micro » : « Autoriser ». Rien ? Dans les réglages de l’iPhone, cherche Safari, puis « Micro ».',
      'In Safari, tap the button to the left of the address, then “Website Settings”, then “Microphone”: “Allow”. Nothing there? In your iPhone settings, find Safari, then “Microphone”.'],
    noIphoneApp: ['Dans les réglages de l’iPhone, cherche l’application où tu lis cette page, puis allume « Micro ». Reviens ensuite ici.',
      'In your iPhone settings, find the app you’re reading this in, then switch on “Microphone”. Then come back here.'],
    noInside: ['Cette page est ouverte dans une autre application. Dans son menu, choisis « Ouvrir dans le navigateur », puis recommence là-bas.',
      'This page is open inside another app. In that app’s menu, choose “Open in browser”, then start again there.'],
    noAndroid: ['Touche le bouton à gauche de l’adresse, puis « Autorisations », puis « Micro » : autorise-le. Reviens ensuite ici.',
      'Tap the button to the left of the address, then “Permissions”, then “Microphone”: allow it. Then come back here.'],
    noDesk: ['Clique sur le bouton à gauche de l’adresse et autorise le micro. Reviens ensuite ici.', 'Click the button to the left of the address and allow the microphone. Then come back here.'],
    retry: ['Réessayer', 'Try again'], reload: ['Recharger la page', 'Reload the page'], seeTry: ['Voir l’essai', 'See the example'],
    busyH: ['Le micro est déjà pris.', 'The microphone is in use.'],
    busyP: ['Un appel ou une autre application s’en sert. Ferme-la, puis réessaie.', 'A call or another app is using it. Close it, then try again.'],
    noneH: ['Pas de micro ici.', 'No microphone here.'],
    noneP: ['Ouvre cette page sur ton téléphone.', 'Open this page on your phone.'],
    noneP2: ['Ouvre cette page dans Safari ou dans Chrome.', 'Open this page in Safari or in Chrome.'],

    rec: ['Ça enregistre', 'Recording'],
    aloneH: ['Vas-y, parle.', 'Go on, talk.'],
    done: ['J’ai fini', 'I’m done'],
    quiet: ['On ne t’entend pas. Approche le téléphone.', 'We can’t hear you. Bring the phone closer.'],
    quiet2: ['On ne t’entend pas. Approche-toi du micro.', 'We can’t hear you. Move closer to the microphone.'],
    lowRoom: ['Le téléphone est presque plein. Finis ta phrase.', 'The phone is almost full. Finish your sentence.'],
    cutH: ['Ça s’est arrêté.', 'It stopped.'],
    cutP: ['Tout est gardé jusqu’à {t}.', 'Everything is kept up to {t}.'],
    cutP2: ['On en était à {t}.', 'We were at {t}.'],
    goOn: ['Reprendre', 'Carry on'], stopHere: ['S’arrêter là', 'Stop here'],
    mumH: ['On n’a rien entendu.', 'We didn’t hear anything.'],
    mumP: ['Rien n’a été gardé. Approche le téléphone et recommence.', 'Nothing was kept. Bring the phone closer and start again.'],
    mumP2: ['Rien n’a été gardé. Approche-toi du micro et recommence.', 'Nothing was kept. Move closer to the microphone and start again.'],
    restart: ['Recommencer', 'Start again'],

    /* listen : no "tu", no "vous" */
    end: ['Terminer', 'Finish'],
    ear: ['Dès que c’est flou, un doigt sur l’écran.', 'When it gets foggy, touch the screen.'],
    told: ['C’est noté.', 'Got it.'],
    endH: ['C’est fini ?', 'Finished?'], endYes: ['Oui, c’est fini', 'Yes, finished'], endNo: ['On continue', 'Carry on'],
    leftH: ['C’est gardé.', 'It’s kept.'], leftP: ['Ta voix attend ici. Fais-la écouter à quelqu’un, tout de suite ou un autre jour.', 'Your voice is waiting here. Play it to someone, right now or another day.'],
    laterH: ['Quelqu’un a laissé sa voix ici.', 'Someone left their voice here.'],
    laterP: ['Dès que c’est flou, un doigt sur l’écran.', 'When it gets foggy, touch the screen.'],
    hear: ['Écouter', 'Listen'], later: ['Plus tard', 'Later'], listening: ['Ça parle', 'Playing'],
    zeroH: ['Rien n’était flou ?', 'Nothing foggy?'],
    zeroP: ['Alors, en une phrase : ça parlait de quoi ?', 'Then, in one sentence: what was it about?'],
    zeroGo: ['Répondre à voix haute', 'Answer out loud'], skip: ['Passer', 'Skip'],
    saidRecH: ['Ça parlait de quoi ?', 'What was it about?'], saidRecP: ['En une phrase, sans chercher.', 'In one sentence, whatever comes.'],
    saidH: ['Voilà ce qu’on a compris.', 'This is what came across.'], saidP: ['C’était ton idée ?', 'Was it what you meant?'],
    tellOther: ['Raconter à quelqu’un d’autre', 'Tell someone else'], sayOther: ['Redire autrement', 'Say it another way'],

    /* the moment */
    lostH: ['C’était où ?', 'Where did I lose you?'],
    lostP: ['Ici, à {t}. Quelqu’un a perdu le\u00a0fil.', 'Here, at {t}. Someone lost the thread.'],
    hearIt: ['Écouter ce moment', 'Hear this moment'],
    sayAgain: ['Redis-le', 'Say it again'], sayAgain20: ['Redis-le, en 20 secondes', 'Say it again, in 20 seconds'],
    replay: ['Réécouter', 'Hear it once more'], earlier: ['Un peu plus tôt', 'A bit earlier'],
    redoH: ['Redis-le autrement.', 'Say it another way.'], redoP: ['Un exemple, une image, des mots de tous les jours.', 'An example, a picture, everyday words.'],
    nowH: ['Et maintenant ?', 'And now?'], nowP: ['C’est à la personne qui écoute de répondre.', 'This one is for the person listening.'],
    firstH: ['C’était la première fois ?', 'Was that the first time?'],
    firstYes: ['Oui, première fois', 'Yes, first time'], firstNo: ['Non, déjà entendu', 'No, heard it before'],
    nyH: ['Pas encore.', 'Not yet.'], nyP: ['Une autre image ?', 'Another picture?'],
    twoH: ['Avant, après.', 'Before, after.'], twoP: ['Écoute les deux à la suite.', 'Hear both in a row.'],
    before: ['Avant', 'Before'], after: ['Après', 'After'],
    keepIt: ['Garder ce fichier', 'Keep this file'], seeLine: ['Voir ma ligne', 'See my line'],
    keepH: ['Ta voix est dans ce fichier.', 'Your voice is in this file.'], keepP: ['Il ne part que si tu l’envoies.', 'It only goes where you send it.'],
    keep: ['Garder', 'Keep'], cancel: ['Annuler', 'Cancel'],
    fileTwo: ['avant-apres', 'before-after'],

    /* the line */
    oneH: ['Il reste de la buée à un endroit.', 'One foggy patch left.'],
    oneP: ['Elle partira quand quelqu’un de nouveau te dira « Clair ».', 'It goes when someone new tells you “Clear”.'],
    manyH: ['Il reste de la buée.', 'Some fog left.'], manyP: ['Un passage à la fois. Ici, à {t}.', 'One part at a time. Here, at {t}.'],
    thinH: ['Ça s’éclaircit.', 'It’s clearing.'], thinP: ['Une personne a compris. Essaie avec quelqu’un de nouveau.', 'One person got it. Try someone new.'],
    allH: ['Plus de buée.', 'No fog left.'], allP: ['Chaque passage flou est devenu clair pour quelqu’un de nouveau.', 'Every foggy part is now clear to someone new.'],
    bareH: ['Voilà ta ligne.', 'Here’s your line.'], bareP: ['Personne n’a touché l’écran. Ça ne veut pas dire que tout était clair.', 'Nobody touched the screen. That doesn’t mean it was all clear.'],
    sayPart: ['Redire ce passage', 'Say this part again'], hearAll: ['Tout réécouter', 'Hear it all'], stop: ['Arrêter', 'Stop'],
    else: ['Raconter autre chose', 'Talk about something else'],
    fogAt: ['Buée à {t}', 'Fog at {t}'], thinAt: ['Buée légère à {t}', 'Thin fog at {t}'], clearAt: ['Clair à {t}', 'Clear at {t}'],
    prev: ['Voir la fois d’avant', 'See the time before'], next: ['Voir la dernière fois', 'See the latest time'],
    waitH: ['Une nouvelle version attend.', 'A new version is waiting.'], waitP: ['Fais-la écouter à quelqu’un.', 'Play it to someone.'], waitGo: ['La faire écouter', 'Play it to them'],

    /* topics */
    topicsH: ['Tes sujets.', 'Your topics.'], free: ['Gratuit pour l’instant.', 'Free for now.'],
    frail: ['Ce navigateur peut effacer ce qu’on n’a pas rouvert depuis sept jours. Télécharge ce qui compte.', 'This browser may erase what hasn’t been opened for seven days. Download what matters.'],
    topicsNone: ['Rien ici pour l’instant.', 'Nothing here yet.'],
    topicNew: ['Nouveau sujet', 'New topic'],
    untitled: ['Sans titre, {d}', 'Untitled, {d}'], rename: ['Nom de ce sujet', 'Name of this topic'], openIt: ['Ouvrir : {n}', 'Open: {n}'],
    copy: ['Télécharger', 'Download'], erase: ['Effacer', 'Delete'], holdIt: ['Garder le doigt pour effacer.', 'Hold to delete.'], twice: ['Toucher encore pour effacer', 'Tap again to delete'], erased: ['C’est effacé.', 'Deleted.'],
    fullH: ['Plus de place.', 'No room left.'], fullP: ['Ce qui est dit est gardé. Efface un ancien sujet pour continuer.', 'What you said is kept. Delete an old topic to go on.'],
    fullP2: ['Efface un ancien sujet, ou des photos, pour continuer.', 'Delete an old topic, or some photos, to go on.'],
    choose: ['Choisir', 'Choose'], keepOne: ['Garder un fichier', 'Keep a file'],
    shutH: ['Rien ne peut être gardé ici.', 'Nothing can be kept here.'],
    shutP: ['Quitte la navigation privée, ou ouvre cette page dans un autre navigateur.', 'Leave private browsing, or open this page in another browser.'],
    oops: ['Quelque chose a coincé. Ce qui est dit est gardé.', 'Something got stuck. What you said is kept.'],
    offline: ['Sans réseau, tout marche.', 'No network? Everything still works.'],
    noscript: ['Cette page a besoin de JavaScript.', 'This page needs JavaScript.']
  };
  const NB = '\u00a0';
  const tie = s => s.replace(/ ([?!:;»])/g, NB + '$1').replace(/« /g, '«' + NB).replace(/(\d) (?=[a-zé])/g, '$1' + NB);
  let lang = 0;
  const W = root.W = {
    T, tie,
    get lang() { return lang ? 'en' : 'fr' }, set lang(v) { lang = v === 'en' ? 1 : 0 },
    t(k, o) { let s = T[k][lang]; if (o) for (const n in o) s = s.replace('{' + n + '}', o[n]); return tie(s) },
    /* 102 -> "1 min 42" ; 9 -> "9 secondes" */
    time(s) {      
s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), r = s % 60;
      if (!m) return s + NB + (lang ? (s === 1 ? 'second' : 'seconds') : (s < 2 ? 'seconde' : 'secondes')); return m + NB + 'min' + (r ? NB + r : '')    
},
    day(ms) { return new Intl.DateTimeFormat(lang ? 'en-GB' : 'fr-FR', { weekday: 'long' }).format(new Date(ms)) },
    title(talk) { return talk.title || W.t('untitled', { d: W.day(talk.made) }) }
  };
})(typeof window === 'undefined' ? globalThis : window);
