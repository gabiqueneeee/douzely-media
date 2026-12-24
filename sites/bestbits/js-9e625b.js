/* words.js */
/* words.js: every sentence the app can say, in English and in French.
   The fixed English text is in app.html; here is its French version (page), then the sentences that change (say). */
(function (BB) {
'use strict';
BB.page = { fr: {
  title: 'BestBits, créateur de clips : trouvez les meilleurs moments d\u2019une interview',
  skip: 'Aller aux clips', navPrices: 'Tarifs', h1: 'Trouvez les meilleurs moments d\u2019une interview',
  lead: 'Déposez la transcription de votre épisode. L\u2019outil repère les passages qui se comprennent seuls, et vous en faites des clips courts, sous-titrés.',
  useMine: 'Essayer avec mon épisode', watch: 'Voir la visite', srcH: 'Votre épisode', srcP: 'Vos fichiers restent sur cet ordinateur. Rien n\u2019est envoyé.',
  dropT: 'Choisir le fichier de transcription', dropTs: '.srt, .vtt, ou .txt avec les temps', paste: 'Ou collez la transcription ici',
  dropM: 'Ajouter l\u2019enregistrement, si vous voulez', dropMs: 'Audio ou vidéo. Les clips auront alors votre son et votre image.',
  showL: 'Nom du podcast', titleL: 'Titre de l\u2019épisode', go: 'Trouver les meilleurs moments', guess: 'Estimer les temps d\u2019après les mots', backSample: 'Fermer',
  whereH: 'Où trouver ma transcription ?', where1: 'Sur YouTube : dans YouTube Studio, ouvrez les sous-titres de votre vidéo et téléchargez-les.', where2: 'Sur Zoom : un enregistrement dans le cloud avec transcription audio contient un fichier .vtt.', where3: 'Dans Descript ou Riverside : exportez la transcription en .srt ou en texte avec les temps.', where4: 'Un texte sans aucun temps marche aussi. L\u2019outil estime alors les temps d\u2019après le nombre de mots : vérifiez-les.',
  sample: 'Exemple : podcast inventé, ponts bien réels', hint: 'Touchez un bloc pour ouvrir ce clip. Touchez l\u2019onde pour en couper un nouveau à cet endroit.',
  addL: 'Couper un autre clip à', add: 'Ajouter', rulesH: 'Comment il choisit', rulesP: 'Des règles fixes, rien de caché. Un passage gagne des points quand il :',
  rOpen: 'commence par une question ou une phrase forte', rNumber: 'donne un chiffre', rContrast: 'retourne une idée : « mais », « le contraire »', rStory: 'raconte une histoire : « un jour », « en 1907 »',
  rulesP2: 'Il en perd quand il commence par « et donc » ou « comme je l\u2019ai dit », s\u2019arrête avant la fin de l\u2019idée, ou contient l\u2019accueil ou un message aux abonnés.',
  rMin: 'Durée minimum, en secondes', rMax: 'Durée maximum, en secondes', rN: 'Nombre de passages', again: 'Relancer la recherche', againP: 'Relancer efface vos coupes et vos réponses.',
  rulesP3: 'Les règles lisent des mots. Elles n\u2019entendent ni un rire ni un long silence : écoutez avant de décider.', leftH: 'Ce qu\u2019il a écarté, et pourquoi',
  markH: 'Votre réponse pour ce clip', yes: 'Oui', change: 'À revoir', no: 'Non', noteL: 'Que faut-il changer ?',
  tabCut: 'Coupe', tabWords: 'Textes', tabLook: 'Style', tabSave: 'Fichiers', startL: 'Début', endL: 'Fin', earlier: 'Plus tôt', later: 'Plus tard', whyH: 'Pourquoi ce passage',
  titlesH: 'Titre', ownL: 'Votre propre titre', capH: 'Sous-titres', capP: 'Corrigez n\u2019importe quel mot ici. Les lignes et les temps s\u2019ajustent.',
  fixH: 'Corriger un nom partout', fixA: 'La transcription dit', fixB: 'Il faut lire', fixGo: 'Corriger', whoH: 'Qui parle',
  styleH: 'Sous-titres', sBox: 'Cadre sur le mot', sStrip: 'Bandeau plein', sFill: 'Se remplit avec la voix', fmtH: 'Format', fTall: 'Vertical\n9:16', fSquare: 'Carré\n1:1', fWide: 'Large\n16:9',
  palH: 'Couleurs', cCanary: 'Jaune', cInk: 'Noir', cPaper: 'Blanc', cSea: 'Bleu', cOwn: 'Les miennes', bgL: 'Fond', accL: 'Accent',
  charsL: 'Lettres par ligne', ch32: 'Jusqu\u2019à 32, mots plus petits', ch24: 'Jusqu\u2019à 24, mots plus grands', ch16: 'Jusqu\u2019à 16, très grands mots', namesL: 'Afficher qui parle', shiftH: 'Sous-titres en avance ou en retard ?', shiftE: 'Plus tôt', shiftL: 'Plus tard',
  vidH: 'Vidéo', vidB: 'Enregistrer la vidéo', stop: 'Arrêter', smallL: 'Fichier plus léger, 720 pixels. Mieux sur un ordinateur lent.', srtH: 'Sous-titres, .srt', srtP: 'Pour YouTube, LinkedIn ou votre logiciel de montage.', srtB: 'Télécharger les sous-titres',
  covH: 'Couverture, .png', covP: 'L\u2019image que l\u2019on voit avant de lancer le clip.', covB: 'Télécharger la couverture', txtH: 'Titre et description, .txt', txtP: 'Des mots de l\u2019épisode, prêts à coller sous la publication.', txtB: 'Télécharger le texte',
  ansH: 'Votre sélection', csvB: 'Télécharger mes réponses (.csv)', copyB: 'Copier mes réponses',
  askH: 'Pas le temps de le faire pour chaque épisode ?', askP: 'Je m\u2019appelle Gabriel. Je choisis les passages, je coupe les clips et je corrige les sous-titres à la main, en français ou en anglais. Les trois premiers clips, tirés d\u2019un de vos épisodes, sont gratuits. Vous validez chaque clip avant qu\u2019il ne sorte.', askB: 'Demander trois clips gratuits', copyMail: 'Copier l\u2019adresse',
  foot1: 'Ce que vous chargez et tapez reste dans ce navigateur. L\u2019outil garde ici, sur cet appareil, votre dernière transcription et vos coupes. Il ne garde pas l\u2019enregistrement.', clear: 'Effacer mes données', foot2: 'Sans lien avec YouTube, Zoom, Descript, Riverside ou LinkedIn.'
} };

BB.say = { en: {
  found1: '1 bit found', found: '{n} bits found', minutes: '{n} long, {w} words', sec: '{n} seconds', from: '{a} to {b}',
  r_question: 'It starts with a question: “{q}”', r_strong: 'It starts with a strong statement: “{q}”', r_number: 'It gives a number: {q}', r_contrast: 'It turns an idea round: “{q}”', r_story: 'It tells a story: “{q}”', r_ends: 'It ends when the answer is complete', r_pause: 'It ends on a pause', r_length: 'It lasts {n} seconds',
  b_middle: 'It starts in the middle of a thought: “{q}”', b_joined: 'Its first word, “{q}”, leans on what came before', b_pronoun: '“{q}” points at something a new viewer has not heard', b_second: 'A second question comes in: “{q}”', b_house: 'It contains a welcome or a message to listeners: “{q}”', b_back: 'It points back to an earlier part: “{q}”', b_hole: 'The transcript has a hole here: [inaudible]', b_filler: 'It has {n} filler words', b_asks: 'It ends on a question with no answer: “{q}”', b_unfinished: 'Its last sentence is not finished', b_goeson: 'The speaker goes on: “{q}”', b_short: 'It lasts only {n} seconds', b_long: 'It lasts {n} seconds, more than your maximum', b_fewer: 'Good, but the bits above had more reasons',
  k_question: 'The question', k_strong: 'A strong line', k_last: 'The last line', k_number: 'The number', k_first: 'The first words', k_own: 'Your own', ownPh: 'Or write your own',
  none: 'No bit fits these limits. Try a longer maximum.', guessed: 'The times are guessed from the number of words. Check them against the recording.', bare: 'This transcript has no full stops, so the cuts follow the pauses. Read each start and end with care.', other: 'The rules only know English and French. For this language they can only use the times, so choose with care.', recNeeded: 'Your transcript and your cuts are back. Add the recording again if you want sound.',
  e_empty: 'Choose a transcript file or paste the text first.', e_short: 'That is too short to be a transcript. Paste the whole text, with its times.', e_notimes: 'There are no times in this text. Add them, such as 00:12:31, or let the tool guess them from the words.', e_rtf: 'This is an .rtf document. Open it, copy the text and paste it here.', e_binary: 'This is not a text file. If it is a Word or PDF document, open it, copy the text and paste it here.', e_big: 'This file is over 8 MB, too big for a transcript. Is it the recording? Add it on the other side.', e_media: 'This browser cannot play this file. MP3, WAV, M4A and MP4 usually work.', mediaLoading: 'Reading the sound: {n}%', mediaOk: 'Recording added, {n} long.', mediaFlat: 'Recording added, {n} long. This file is too long to draw its sound, so the big waveform follows the words. The clips still have your sound.', mediaDiff: 'The recording lasts {a} and the transcript {b}. Are they the same episode?', chars: '{n} characters',
  badTime: 'Write a time inside the episode, such as 4:30.', overlap: 'That bit already exists: number {n}.',
  play: 'Play', pause: 'Pause', preview: 'Preview of clip {n}: {t}', waveAria: 'Waveform of the episode with {n} bits cut out. The list below has the same bits.', startHere: 'Start here', endHere: 'End here',
  fixed: 'Corrected {n} times.', fixed1: 'Corrected once.', fixed0: 'Those words are not in the transcript.', fixNeed: 'Fill in both boxes.', noPeople: 'The transcript does not name the speakers.', cap: 'Caption at {t}', person: 'Speaker {n}',
  vidMp4: 'The clip plays once, {n} seconds, and is recorded as an MP4 file. Keep this page open.', vidWebm: 'The clip plays once, {n} seconds, and is recorded. This browser makes a WebM file. For MP4, use a recent Chrome, Edge or Safari.', vidNone: 'This browser cannot record a video. A recent Chrome, Edge, Firefox or Safari can. The three files below work here.', silent: ' There is no recording, so the video has no sound.', sound: ' It has your sound.', recGo: 'Recording: {n}%', recOk: 'Saved: {f}, {m} MB.', recStop: 'Stopped. Nothing was saved.', recBad: 'The recording did not work. Try the smaller file, or another browser.', savedF: 'Saved: {f}',
  yours: 'Your episode', source: 'From', kwords: 'Search words', at: 'Time in the episode',
  answers: '{y} yes, {c} to change, {n} no, {o} without an answer', csv: ['Clip', 'Start', 'End', 'Seconds', 'Title', 'Answer', 'Note', 'First words'], yes: 'Yes', change: 'Change', no: 'No', open: 'No answer yet',
  copied: 'Copied.', notCopied: 'Copying did not work here. The address is {a}', mailSub: 'Three free clips from my podcast', mailBody: 'Hello Gabriel,\n\nMy podcast:\nThe episode to use (link):\nLanguage: English\n\nI host this show and I agree that you cut three sample clips from this episode for me.\n\nThank you,\n', mailBits: 'The bits I like in it:',
  clear2: 'Press again to clear everything', cleared: 'Cleared. The sample is back.',
  tPause: 'Pause', tGo: 'Continue', tSkip: 'Skip', tNext: 'Next', tMine: 'Use my own episode', tStay: 'Try the sample', tAsk: 'Ask for three free clips',
  tour: ['This is a 12-minute interview. Sample data: an invented show.', 'The tool reads the transcript and cuts out the moments that can stand alone.', 'For each one it tells you why, in words.', 'Does it stop too late? Move the end back by one sentence.', 'Pick a title. Correct a word, and the caption follows.', 'This is the clip. Each word lights up when it is said.', 'Change the captions, the shape and the colours.', 'Then answer: yes, change or no. No clip goes out without your yes.', 'Save the video, the captions, the cover and the text.'], tourEnd: 'Your turn.', tourFix: ['snapped.', 'broke.']
}, fr: {
  found1: '1 passage trouvé', found: '{n} passages trouvés', minutes: '{n}, {w} mots', sec: '{n} secondes', from: '{a} à {b}',
  r_question: 'Il commence par une question : « {q} »', r_strong: 'Il commence par une phrase forte : « {q} »', r_number: 'Il donne un chiffre : {q}', r_contrast: 'Il retourne une idée : « {q} »', r_story: 'Il raconte une histoire : « {q} »', r_ends: 'Il s\u2019arrête quand la réponse est complète', r_pause: 'Il s\u2019arrête sur une pause', r_length: 'Il dure {n} secondes',
  b_middle: 'Il commence au milieu d\u2019une idée : « {q} »', b_joined: 'Son premier mot, « {q} », dépend de ce qui précède', b_pronoun: '« {q} » renvoie à quelque chose que le spectateur n\u2019a pas entendu', b_second: 'Une deuxième question arrive : « {q} »', b_house: 'Il contient l\u2019accueil ou un message aux auditeurs : « {q} »', b_back: 'Il renvoie à un passage précédent : « {q} »', b_hole: 'La transcription a un trou ici', b_filler: 'Il contient {n} mots de remplissage', b_asks: 'Il finit sur une question sans réponse : « {q} »', b_unfinished: 'Sa dernière phrase n\u2019est pas finie', b_goeson: 'La personne continue : « {q} »', b_short: 'Il ne dure que {n} secondes', b_long: 'Il dure {n} secondes, plus que votre maximum', b_fewer: 'Bon passage, mais les autres avaient plus de raisons',
  k_question: 'La question', k_strong: 'Une phrase forte', k_last: 'La dernière phrase', k_number: 'Le chiffre', k_first: 'Les premiers mots', k_own: 'Le vôtre', ownPh: 'Ou écrivez le vôtre',
  none: 'Aucun passage ne tient dans ces limites. Essayez une durée maximum plus longue.', guessed: 'Les temps sont estimés d\u2019après le nombre de mots. Vérifiez-les avec l\u2019enregistrement.', bare: 'Cette transcription n\u2019a pas de points : les coupes suivent les pauses. Relisez bien chaque début et chaque fin.', other: 'Les règles ne connaissent que le français et l\u2019anglais. Pour cette langue, elles n\u2019ont que les temps : choisissez avec soin.', recNeeded: 'Votre transcription et vos coupes sont de retour. Ajoutez l\u2019enregistrement si vous voulez le son.',
  e_empty: 'Choisissez d\u2019abord un fichier de transcription, ou collez le texte.', e_short: 'C\u2019est trop court pour une transcription. Collez tout le texte, avec les temps.', e_notimes: 'Il n\u2019y a aucun temps dans ce texte. Ajoutez-en, comme 00:12:31, ou laissez l\u2019outil les estimer d\u2019après les mots.', e_rtf: 'C\u2019est un document .rtf. Ouvrez-le, copiez le texte et collez-le ici.', e_binary: 'Ce n\u2019est pas un fichier texte. Si c\u2019est un document Word ou PDF, ouvrez-le, copiez le texte et collez-le ici.', e_big: 'Ce fichier dépasse 8 Mo, trop pour une transcription. Est-ce l\u2019enregistrement ? Ajoutez-le de l\u2019autre côté.', e_media: 'Ce navigateur ne peut pas lire ce fichier. Les fichiers MP3, WAV, M4A et MP4 marchent en général.', mediaLoading: 'Lecture du son : {n} %', mediaOk: 'Enregistrement ajouté, durée {n}.', mediaFlat: 'Enregistrement ajouté, durée {n}. Ce fichier est trop long pour dessiner son onde : la grande onde suit donc les mots. Les clips ont bien votre son.', mediaDiff: 'L\u2019enregistrement dure {a} et la transcription {b}. Est-ce le même épisode ?', chars: '{n} caractères',
  badTime: 'Écrivez un temps de l\u2019épisode, par exemple 4:30.', overlap: 'Ce passage existe déjà : numéro {n}.',
  play: 'Lire', pause: 'Pause', preview: 'Aperçu du clip {n} : {t}', waveAria: 'Onde de l\u2019épisode, avec {n} passages découpés. La liste en dessous contient les mêmes passages.', startHere: 'Commencer ici', endHere: 'Finir ici',
  fixed: 'Corrigé {n} fois.', fixed1: 'Corrigé une fois.', fixed0: 'Ces mots ne sont pas dans la transcription.', fixNeed: 'Remplissez les deux cases.', noPeople: 'La transcription ne dit pas qui parle.', cap: 'Sous-titre à {t}', person: 'Voix {n}',
  vidMp4: 'Le clip est joué une fois, {n} secondes, et enregistré en MP4. Gardez cette page ouverte.', vidWebm: 'Le clip est joué une fois, {n} secondes, et enregistré. Ce navigateur crée un fichier WebM. Pour un MP4, utilisez un Chrome, Edge ou Safari récent.', vidNone: 'Ce navigateur ne sait pas enregistrer une vidéo. Un Chrome, Edge, Firefox ou Safari récent le peut. Les trois fichiers ci-dessous marchent ici.', silent: ' Il n\u2019y a pas d\u2019enregistrement : la vidéo est muette.', sound: ' Elle a votre son.', recGo: 'Enregistrement : {n} %', recOk: 'Téléchargé : {f}, {m} Mo.', recStop: 'Arrêté. Rien n\u2019a été gardé.', recBad: 'L\u2019enregistrement n\u2019a pas marché. Essayez le fichier plus léger, ou un autre navigateur.', savedF: 'Téléchargé : {f}',
  yours: 'Votre épisode', source: 'Extrait de', kwords: 'Mots de recherche', at: 'Temps dans l\u2019épisode',
  answers: '{y} oui, {c} à revoir, {n} non, {o} sans réponse', csv: ['Clip', 'Début', 'Fin', 'Secondes', 'Titre', 'Réponse', 'Note', 'Premiers mots'], yes: 'Oui', change: 'À revoir', no: 'Non', open: 'Pas encore de réponse',
  copied: 'Copié.', notCopied: 'La copie n\u2019a pas marché ici. L\u2019adresse est {a}', mailSub: 'Trois clips gratuits pour mon podcast', mailBody: 'Bonjour Gabriel,\n\nMon podcast :\nL\u2019épisode à utiliser (lien) :\nLangue : français\n\nJe présente ce podcast et j\u2019accepte que vous en tiriez trois clips d\u2019essai pour moi.\n\nMerci,\n', mailBits: 'Les passages que j\u2019aime :',
  clear2: 'Appuyez encore pour tout effacer', cleared: 'Effacé. L\u2019exemple est de retour.',
  tPause: 'Pause', tGo: 'Continuer', tSkip: 'Passer', tNext: 'Suivant', tMine: 'Essayer avec mon épisode', tStay: 'Jouer avec l\u2019exemple', tAsk: 'Demander trois clips gratuits',
  tour: ['Voici une interview de 12 minutes. C\u2019est un exemple : le podcast est inventé.', 'L\u2019outil lit la transcription et découpe les passages qui se comprennent seuls.', 'Pour chacun, il vous dit pourquoi, avec des mots.', 'Il s\u2019arrête trop tard ? Avancez la fin d\u2019une phrase.', 'Choisissez un titre. Corrigez un mot, et le sous-titre suit.', 'Voici le clip. Chaque mot s\u2019allume quand il est prononcé.', 'Changez les sous-titres, le format et les couleurs.', 'Puis répondez : oui, à revoir ou non. Aucun clip ne sort sans votre oui.', 'Téléchargez la vidéo, les sous-titres, la couverture et le texte.'], tourEnd: 'À vous.', tourFix: ['cassé.', 'cédé.']
} };
// French punctuation keeps a hard space, so that a line never starts with it
[BB.page.fr, BB.say.fr].forEach(function (o) { Object.keys(o).forEach(function (k) { var f = function (s) { return s.replace(/ ([?!:;\u00bb%])/g, '\u00a0$1').replace(/\u00ab /g, '\u00ab\u00a0'); }; o[k] = Array.isArray(o[k]) ? o[k].map(f) : f(o[k]); }); });
BB.fill = function (s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; }); };
})(window.BB = window.BB || {});
;
/* app.js */
/* app.js: the clip maker itself. State, screen and buttons. */
(function (BB) {
'use strict';
var $ = function (id) { return document.getElementById(id); }, esc = BB.esc, LANG = BB.pickLang(), W = BB.say[LANG], T = function (k, v) { return BB.fill(W[k], v); };
var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var LOOK = { style: 'box', fmt: 'tall', pal: 'canary', bg: '#1F6F54', accent: '#FFD60A', chars: 24, names: true };
var st = BB.st = { ep: null, sample: true, raw: '', clips: [], cur: 0, look: Object.assign({}, LOOK), rules: Object.assign({}, BB.RULES, { n: 8 }), peaks: null, view: null, media: null, fixes: [], names: {}, quiet: false };
var wave = $('wave'), view = $('view'), drop = 1, waveBase = null;
function num(n) { return n.toLocaleString(LANG === 'fr' ? 'fr-FR' : 'en-GB'); }
function sec(n) { return Math.round(n); }

/* ---------- language ---------- */
document.documentElement.lang = LANG; BB.store.set('lang', LANG);
if (LANG === 'fr') {
  var F = BB.page.fr; document.title = F.title;
  document.querySelectorAll('[data-t]').forEach(function (e) { if (F[e.getAttribute('data-t')]) e.textContent = F[e.getAttribute('data-t')]; });
  document.querySelectorAll('[data-home]').forEach(function (a) { a.href = a.getAttribute('href').replace('index.html', 'fr.html'); });
  var l = $('lang'); l.href = 'app.html?en'; l.textContent = 'English'; l.lang = l.hreflang = 'en'; $('own').placeholder = W.ownPh; $('mail').href = 'fr.html#contact';
}

/* ---------- player ---------- */
var P = BB.player = new BB.Player(function (t, on) {
  if (!st.view) return;
  var first = st.view.caps[0], poster = !on && t <= P.s + 0.02 && first && !st.rec ? first.s + (first.end - first.s) * 0.6 : t;   // before Play, show the first caption
  if (P.frame) P.frame(t); else BB.draw(view, st.view, poster);
  $('clipTime').textContent = BB.clock(t - P.s) + ' / ' + BB.clock(P.e - P.s);
  line(t); now(t);
  $('play').setAttribute('aria-label', on ? W.pause : W.play); $('playIcon').setAttribute('d', on ? 'M5 3 H10 V21 H5 Z M14 3 H19 V21 H14 Z' : 'M6 3 L21 12 L6 21 Z');
});
P.live = function (t, level) { if (st.live) { var i = Math.floor(t * BB.RATE); if (i >= 0 && i < st.live.length) st.live[i] = Math.max(st.live[i], Math.min(1, level * 1.4)); } };
$('play').onclick = function () { if (st.rec) return; if (P.on) P.pause(); else P.play().catch(function () { $('epNote').textContent = W.e_media; }); };
view.onclick = function () { $('play').click(); };

/* ---------- the big waveform ---------- */
function xOf(t) { return t / st.ep.dur * wave.clientWidth; }
function line(t) { $('line').style.left = xOf(BB.clamp(t, 0, st.ep.dur)) + 'px'; }
function drawWave() {
  if (!st.ep) return;
  var w = wave.clientWidth, h = wave.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2.5), x, i, step = w < 600 ? 4 : 6, bw = w < 600 ? 2.6 : 4, n = Math.floor(w / step), H = Math.floor(h * 0.54), p = st.peaks, per = st.ep.dur * BB.RATE / n;
  if (wave.width !== Math.round(w * d) || wave.height !== Math.round(h * d)) { wave.width = Math.round(w * d); wave.height = Math.round(h * d); }
  x = wave.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
  if (!waveBase || waveBase.n !== n || waveBase.p !== p) { waveBase = { n: n, p: p, v: [] }; for (i = 0; i < n; i++) { var m = 0, s = 0, c = 0; for (var j = Math.floor(i * per); j < (i + 1) * per && j < p.length; j++) { m = Math.max(m, p[j]); s += p[j]; c++; } waveBase.v.push(m * 0.25 + (c ? s / c : 0)); }
    var o = waveBase.v.slice().sort(function (a, b) { return a - b; }), lo = o[Math.floor(n * 0.03)] || 0, hi = o[Math.floor(n * 0.97)] || 1; waveBase.v = waveBase.v.map(function (z) { return 0.16 + 0.84 * BB.clamp((z - lo) / Math.max(0.02, hi - lo), 0, 1); }); }
  var bars = function (from, to, top, hh, col) { x.fillStyle = col; for (i = 0; i < n; i++) { var bx = i * step; if (bx + bw < from || bx > to) continue; var a = Math.min(1, waveBase.v[i]) * (hh - 6), l = Math.max(bx, from), r = Math.min(bx + bw, to); if (r > l) x.fillRect(l, top + (hh - a) / 2, r - l, a); } };
  bars(0, w, 0, H, '#000');
  st.clips.forEach(function (c, ci) {
    var r = BB.range(st.ep, c), a = xOf(r.s), b = Math.max(a + 7, xOf(r.e) - 2), k = calm ? 1 : BB.ease(BB.clamp(drop * (1 + st.clips.length * 0.16) - ci * 0.16, 0, 1)), on = ci === st.cur, y = k * (h - H - 1), hh = H - 2;
    if (k > 0) { x.fillStyle = '#FFD60A'; x.fillRect(a - 1, 0, b - a + 2, H); x.fillStyle = '#0003'; x.fillRect(a, H / 2 - 1, b - a, 2); }
    x.fillStyle = on ? '#FF5A47' : '#000'; if (c.mark === 'no') { x.strokeStyle = '#000'; x.lineWidth = 2; x.fillStyle = on ? '#FF5A47' : '#FFD60A'; x.fillRect(a, y, b - a, hh); x.strokeRect(a + 1, y + 1, b - a - 2, hh - 2); } else if (k > 0) x.fillRect(a, y, b - a, hh);
    if (k > 0) bars(a + 2, b - 2, y, hh * 0.8, on ? '#000' : c.mark === 'no' ? '#000' : '#FFD60A');
    if (k >= 1 && b - a >= 14) { var z = Math.min(16, (b - a) * 0.62); x.font = '800 ' + z + 'px ' + BB.TXT; x.textAlign = 'center'; var tx = (a + b) / 2, ty = h - 5, lab = String(ci + 1); x.fillStyle = on || c.mark === 'no' ? (on ? '#FF5A47' : '#FFD60A') : '#000'; x.fillRect(a + 2, h - z - 6, b - a - 4, z + 3); x.fillStyle = on || c.mark === 'no' ? '#000' : '#fff'; x.fillText(lab, tx, ty); }
  });
  // the playhead
  x.fillStyle = '#FF5A47'; x.fillRect(xOf(BB.clamp(P.t, 0, st.ep.dur)) - 1, 0, 3, h);
}
function dropAll() {
  if (calm || st.quiet) { drop = 1; return drawWave(); }
  var t0 = performance.now(); drop = 0; (function f(n) { drop = BB.clamp((n - t0) / 1300, 0, 1); drawWave(); if (drop < 1) requestAnimationFrame(f); })(t0);
}
BB.dropAll = dropAll; BB.redrawWave = drawWave;
wave.onclick = function (e) {
  if (st.rec) return;
  var b = wave.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, best = -1, far = 14;
  st.clips.forEach(function (c, i) { var r = BB.range(st.ep, c), a = xOf(r.s), z = xOf(r.e), d = x < a ? a - x : x > z ? x - z : 0; if (d < far) { far = d; best = i; } });
  if (best >= 0 && (y > b.height * 0.5 || far === 0)) return select(best, true);
  addAt(x / b.width * st.ep.dur);
};
function ruler() {
  var d = st.ep.dur, w = wave.clientWidth, steps = [15, 30, 60, 120, 180, 300, 600, 900, 1200, 1800, 3600], s = steps.filter(function (q) { return d / q <= w / 90; })[0] || 3600, h = '<span style="left:0">0:00</span>';
  for (var t = s; t < d - s * 0.55; t += s) h += '<span style="left:' + (t / d * 100) + '%">' + BB.clock(t) + '</span>';
  $('ruler').innerHTML = h + '<span style="left:100%">' + BB.clock(d) + '</span>';
}

/* ---------- clips ---------- */
function mk(a, b) { return { a: a, b: b, mark: '', note: '', ti: 0, own: '', list: BB.titles(st.ep, a, b) }; }
function title(c) { return c.ti === 'own' ? c.own.trim() || (c.list[0] || { t: '' }).t : (c.list[c.ti] || c.list[0] || { t: '' }).t; }
BB.clipTitle = title;
function find() {
  BB.mark(st.ep); var list = BB.choose(st.ep, st.rules); st.clips = list.map(function (w) { return mk(w.a, w.b); });
  st.cur = list.reduce(function (m, w, i) { return w.rank < list[m].rank ? i : m; }, 0);                     // open the strongest one first
}
function addAt(t) {
  var S = st.ep.sents, i = 0; while (i < S.length - 1 && S[i].e < t) i++;
  var inside = st.clips.findIndex(function (c) { return i >= c.a && i <= c.b; }); if (inside >= 0) { select(inside, true); $('addMsg').textContent = T('overlap', { n: inside + 1 }); return false; }
  // begin at the question before this place if it is near, then stop at the best end
  var a = i; for (var q = i; q >= 0 && S[i].s - S[q].s < 20; q--) if (S[q].f.q) { a = q; break; }
  var best = null; for (var b = a; b < S.length; b++) { var d = S[b].e - S[a].s; if (d + 0.6 > st.rules.max + 0.5) break; var j = BB.judge(st.ep, a, b, st.rules); if (!best || j.score > best.s) best = { b: b, s: j.score }; }
  var c = mk(a, best ? best.b : a); st.clips.push(c); st.clips.sort(function (x, y) { return x.a - y.a; }); $('addMsg').textContent = ''; lists(); select(st.clips.indexOf(c), true); return true;
}
var ICON = { yes: 'M4 13 L10 19 L21 6', change: 'M4 20 L5 15 L16 4 L20 8 L9 19 Z', no: 'M5 5 L19 19 M19 5 L5 19' };
function icon(k) { return '<svg class="ico" viewBox="0 0 24 24" role="img" aria-label="' + esc(W[k]) + '"><path d="' + ICON[k] + '"/></svg>'; }
function lists() {
  var n = st.clips.length; $('found').textContent = n === 1 ? W.found1 : T('found', { n: n });
  $('clips').innerHTML = st.clips.map(function (c, i) {
    var r = BB.range(st.ep, c); return '<li class="' + (i === st.cur ? 'on' : '') + '"><button type="button" data-i="' + i + '"' + (i === st.cur ? ' aria-current="true"' : '') + '><span class="n">' + (i + 1) + '</span><span><b>' + esc(title(c)) + '</b><small>' + T('from', { a: BB.clock(r.s), b: BB.clock(r.e) }) + ', ' + T('sec', { n: sec(r.e - r.s) }) + '</small></span>' + (c.mark ? icon(c.mark) : '<span></span>') + '</button></li>';
  }).join('');
  var cnt = { yes: 0, change: 0, no: 0, '': 0 }; st.clips.forEach(function (c) { cnt[c.mark]++; });
  $('ansCount').textContent = T('answers', { y: cnt.yes, c: cnt.change, n: cnt.no, o: cnt[''] });
  $('ansList').innerHTML = st.clips.map(function (c, i) { return '<li>' + (c.mark ? icon(c.mark) : '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12 H19"/></svg>') + '<span><b>' + (i + 1) + '. ' + esc(title(c)) + '</b><small>' + esc(c.mark ? W[c.mark] : W.open) + (c.mark === 'change' && c.note ? ': ' + esc(c.note) : '') + '</small></span></li>'; }).join('');
  $('leftList').innerHTML = BB.leftOut(st.ep, st.clips, st.rules, 8).map(function (k) { return '<li><button type="button" data-t0="' + st.ep.sents[k.a].s + '">' + BB.clock(st.ep.sents[k.a].s) + '</button> <b>' + esc(k.text) + '</b>' + esc(reason('b_', k.why)) + '</li>'; }).join('');
  var li = $('clips').children[st.cur]; if (li && window.innerWidth < 700) $('clips').scrollLeft = li.offsetLeft - $('clips').offsetLeft - 20;   // phone: the list slides sideways
  wave.setAttribute('aria-label', T('waveAria', { n: n })); mailto(); drawWave();
}
function reason(p, g) { return T(p + g.k, { q: g.q, n: g.n == null ? '' : g.k === 'short' || g.k === 'long' || g.k === 'length' ? sec(g.n) : g.n }); }
$('clips').onclick = function (e) { var b = e.target.closest('button'); if (b) select(+b.dataset.i, true); };
$('leftList').onclick = function (e) { var b = e.target.closest('button'); if (b) addAt(+b.dataset.t0 + 0.01); };
$('addAt').onsubmit = function (e) { e.preventDefault(); var v = $('addT').value.trim(), t = /:/.test(v) ? BB.toSec(v) : NaN; if (!(t >= 0 && t < st.ep.dur)) { $('addMsg').textContent = W.badTime; return; } if (addAt(t)) $('addT').value = ''; };

function select(i, go) {
  if (st.rec) return; P.pause(); st.cur = BB.clamp(i, 0, st.clips.length - 1); var on = document.activeElement, had = on && on.closest && on.closest('#clips');
  lists(); clip(); if (had) $('clips').querySelectorAll('button')[st.cur].focus({ preventScroll: true });
  if (go && window.innerWidth < 1100) $('stage').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
}
BB.select = select;
function C() { return st.clips[st.cur]; }

/* Everything that depends on the open clip. keep: do not go back to the start of the clip. */
function clip(keep) {
  var c = C(); if (!c) return; var r = BB.range(st.ep, c);
  size(); st.view = BB.view(st.ep, c, title(c), st.look, st.live || st.peaks, st.media && st.media.tagName === 'VIDEO' ? st.media : null); P.set(r.s, r.e, keep);
  $('clipLen').textContent = T('from', { a: BB.clock(r.s), b: BB.clock(r.e) });
  view.setAttribute('aria-label', T('preview', { n: st.cur + 1, t: title(c) }));
  document.querySelectorAll('input[name=mark]').forEach(function (m) { m.checked = m.value === c.mark; }); $('noteBox').hidden = c.mark !== 'change'; $('note').value = c.note;
  cutTab(); wordsTab(); saveTab(); drawWave();
}
function size() {
  var s = BB.SIZES[st.look.fmt], full = Math.min($('stage').clientWidth, window.innerWidth >= 1100 ? 340 : 420) - 20, h = window.innerWidth < 700 ? Math.min(560, window.innerHeight * 0.66) : 580, w = Math.min(full, h * s[0] / s[1]), d = Math.min(window.devicePixelRatio || 1, 2) * (window.innerWidth >= 1100 ? 1.25 : 1);
  view.style.width = Math.round(w) + 'px'; view.width = Math.round(w * d); view.height = Math.round(w * d * s[1] / s[0]);
}

/* ---------- tab 1: start and end ---------- */
function cutTab() {
  var c = C(), S = st.ep.sents, h = '', lastWho = -2, i;
  for (i = Math.max(0, c.a - 2); i <= Math.min(S.length - 1, c.b + 2); i++) {
    var s = S[i], inn = i >= c.a && i <= c.b, who = s.who >= 0 && s.who !== lastWho ? '<i>' + esc(st.ep.people[s.who].name) + '</i>' : ''; lastWho = s.who;
    h += inn ? '<p data-s="' + i + '">' + who + esc(s.text) + '</p>' : '<button type="button" data-go="' + i + '" aria-label="' + esc((i < c.a ? W.startHere : W.endHere) + ': ' + s.text) + '">' + who + esc(s.text) + '</button>';
  }
  $('script').innerHTML = h;
  document.querySelectorAll('[data-n]').forEach(function (b) { var k = b.dataset.n; b.disabled = k === 'a-1' ? c.a === 0 : k === 'a1' || k === 'b-1' ? c.a === c.b : c.b === S.length - 1; });
  var j = BB.judge(st.ep, c.a, c.b, st.rules), rr = BB.range(st.ep, c); j.good.concat(j.bad).forEach(function (g) { if (/^(length|short|long)$/.test(g.k)) g.n = rr.e - rr.s; });
  $('why').innerHTML = j.good.map(function (g) { return '<li>' + icon('yes').replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"') + '<span>' + esc(reason('r_', g)) + '</span></li>'; }).join('') + j.bad.map(function (g) { return '<li class="bad">' + icon('no').replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"') + '<span>' + esc(reason('b_', g)) + '</span></li>'; }).join('');
}
function now(t) { var S = st.ep.sents; $('script').querySelectorAll('p').forEach(function (p) { var s = S[+p.dataset.s]; p.classList.toggle('now', P.on && t >= s.s - 0.05 && t < s.e + 0.3); }); }
function move(a, b) { var c = C(), t = title(c); if (st.rec) return; c.a = BB.clamp(a, 0, st.ep.sents.length - 1); c.b = BB.clamp(b, c.a, st.ep.sents.length - 1); c.list = BB.titles(st.ep, c.a, c.b); if (c.ti !== 'own') { var i = c.list.findIndex(function (x) { return x.t === t; }); c.ti = i < 0 ? 0 : i; } P.pause(); lists(); clip(); keep(); }
$('nudge').onclick = function (e) { var b = e.target.closest('[data-n]'); if (!b) return; var c = C(), k = b.dataset.n, d = +k.slice(1); if (k[0] === 'a') move(c.a + d, c.b); else move(c.a, c.b + d); };
$('script').onclick = function (e) { var b = e.target.closest('[data-go]'); if (!b) return; var i = +b.dataset.go, c = C(); if (i < c.a) move(i, c.b); else move(c.a, i); };

/* ---------- tab 2: words ---------- */
function wordsTab() {
  var c = C(), r = BB.range(st.ep, c);
  $('titles').innerHTML = c.list.map(function (t, i) { return '<label><input type="radio" name="ti" value="' + i + '"' + (c.ti === i ? ' checked' : '') + '><span>' + esc(t.t) + '<small>' + W['k_' + t.k] + '</small></span></label>'; }).join(''); $('own').value = c.own;
  $('caps').innerHTML = st.view.caps.map(function (k, i) { return '<li><label for="cap' + i + '">' + BB.clock(k.s - r.s) + '<span class="sr"> ' + T('cap', { t: BB.clock(k.s) }) + '</span></label><textarea rows="2" id="cap' + i + '" data-c="' + i + '" spellcheck="false">' + esc(k.text) + '</textarea></li>'; }).join('');
  $('people').innerHTML = st.ep.people.length ? st.ep.people.slice(0, 8).map(function (p, i) { return '<label for="who' + i + '" class="sr">' + T('person', { n: i + 1 }) + '</label><input type="text" id="who' + i + '" data-w="' + i + '" maxlength="60" value="' + esc(p.name) + '" autocomplete="off">'; }).join('') : '<p class="quiet">' + W.noPeople + '</p>';
}
function retitle() { st.view.title = title(C()); view.setAttribute('aria-label', T('preview', { n: st.cur + 1, t: st.view.title })); lists(); redraw(); keep(); }
function redraw() { P.seek(P.t); }
$('titles').onchange = function (e) { C().ti = +e.target.value; retitle(); };
$('own').oninput = function () { var c = C(); c.own = this.value; c.ti = this.value.trim() ? 'own' : 0; document.querySelectorAll('input[name=ti]').forEach(function (r, i) { r.checked = c.ti === i; }); retitle(); };
$('caps').onchange = function (e) {
  var k = st.view.caps[+e.target.dataset.c], v = e.target.value.replace(/\s+/g, ' ').trim(); if (!k) return; if (!v) { e.target.value = k.text; return; }
  if (v === k.text.replace('\n', ' ') || !BB.fixWords(st.ep, k.si, k.i, k.j, v)) return; edited([k.si]); };
$('caps').addEventListener('focusin', function (e) { var k = st.view.caps[+e.target.dataset.c]; if (k && !P.on) P.seek(Math.min(k.end - 0.01, k.lines[0][0].e)); });
$('caps').onkeydown = function (e) { if (e.key !== 'Enter' || !e.target.dataset.c) return; e.preventDefault(); var i = +e.target.dataset.c + 1; e.target.blur(); var n = $('cap' + i); if (n) n.focus(); };
/* After a correction: the rules, the titles and the captions read the new words. */
function edited(list) {
  (list || []).forEach(function (si) { st.fixes = st.fixes.filter(function (f) { return f[0] !== si; }); st.fixes.push([si, st.ep.sents[si].words.map(function (w) { return [w.t, +w.s.toFixed(3), +w.e.toFixed(3), w.sp ? 1 : 0]; })]); });
  st.ep.freq = null; BB.mark(st.ep); st.clips.forEach(function (c) { c.list = BB.titles(st.ep, c.a, c.b); if (c.ti !== 'own' && c.ti >= c.list.length) c.ti = 0; }); lists(); clip(true); keep();
}
BB.edited = edited;
$('fix').onsubmit = function (e) {
  e.preventDefault(); var a = $('fixA').value.trim(), b = $('fixB').value.trim(); if (!a || !b) { $('fixMsg').textContent = W.fixNeed; return; }
  var before = st.ep.sents.map(function (s) { return s.text; }), n = BB.fixAll(st.ep, a, b); st.ep.people.forEach(function (p, i) { if (BB.norm(p.name) === BB.norm(a)) { p.name = b; st.names[i] = b; n++; } });
  $('fixMsg').textContent = n === 1 ? W.fixed1 : n ? T('fixed', { n: n }) : W.fixed0; if (n) edited(st.ep.sents.map(function (s, i) { return s.text !== before[i] ? i : -1; }).filter(function (i) { return i >= 0; }));
};
$('people').onchange = function (e) { var i = +e.target.dataset.w, v = e.target.value.trim().slice(0, 60); if (!v) { e.target.value = st.ep.people[i].name; return; } st.ep.people[i].name = v; st.names[i] = v; cutTab(); redraw(); keep(); };

/* ---------- tab 3: look ---------- */
function lookTab() { ['style', 'fmt', 'pal'].forEach(function (k) { document.querySelectorAll('input[name=' + k + ']').forEach(function (r) { r.checked = r.value === st.look[k]; }); }); $('ownPal').hidden = st.look.pal !== 'own'; $('bg').value = st.look.bg; $('accent').value = st.look.accent; $('chars').value = st.look.chars; $('names').checked = st.look.names; }
$('p-look').addEventListener('input', function (e) {
  var t = e.target; if (/^(style|fmt|pal)$/.test(t.name)) st.look[t.name] = t.value; else if (t.id === 'bg' || t.id === 'accent') st.look[t.id] = t.value; else if (t.id === 'chars') st.look.chars = +t.value; else if (t.id === 'names') st.look.names = t.checked; else return;
  lookTab(); clip(true); keep();
});
$('shiftBox').onclick = function (e) { var b = e.target.closest('[data-s]'); if (!b) return; P.shift = BB.clamp(Math.round((P.shift - +b.dataset.s) * 10) / 10, -600, 600); $('shiftV').textContent = (P.shift > 0 ? '\u2212' : '+') + num(Math.abs(P.shift)) + ' s'; redraw(); };

/* ---------- tab 4: files ---------- */
function saveTab() { var v = BB.videoType(), n = sec(P.e - P.s); $('vidP').textContent = !v ? W.vidNone : T(v.ext === 'mp4' ? 'vidMp4' : 'vidWebm', { n: n }) + (st.media ? W.sound : W.silent); $('dVideo').disabled = !v; }
function fname(ext) { return BB.slug(st.ep.show || 'bestbits', 24) + '-' + (st.cur + 1) + '-' + BB.slug(title(C()), 40) + '.' + ext; }
function said(f) { $('saveMsg').textContent = T('savedF', { f: f }); }
$('dSrt').onclick = function () { var f = fname('srt'); BB.saveText('\ufeff' + BB.clipSRT(st.ep, C(), st.look.chars), f, 'application/x-subrip'); said(f); };
$('dText').onclick = function () {
  var c = C(), r = BB.range(st.ep, c), f = fname('txt'), t = title(c), src = [st.ep.show, st.ep.title].filter(Boolean).join(', ');
  BB.saveText('\ufeff' + [t, '', BB.describe(st.ep, c, t), '', W.kwords + ': ' + BB.keywords(st.ep, c.a, c.b, 6).join(', '), W.at + ': ' + T('from', { a: BB.clock(r.s), b: BB.clock(r.e) }), src ? W.source + ': ' + src : ''].join('\r\n').trim() + '\r\n', f); said(f);
};
$('dCover').onclick = function () { var c = document.createElement('canvas'), s = BB.SIZES[st.look.fmt], f = fname('png'); c.width = s[0]; c.height = s[1]; BB.cover(c, st.view); c.toBlob(function (b) { BB.save(b, f); said(f); }, 'image/png'); };
$('dVideo').onclick = function () {
  if (st.rec) return; $('rec').hidden = false; $('dVideo').disabled = true; $('recStop').hidden = false; $('recMsg').textContent = T('recGo', { n: 0 }); $('saveMsg').textContent = ''; var f = fname('');
  document.body.classList.add('busy');
  st.rec = BB.record({ player: P, view: st.view, small: $('small').checked,
    step: function (k, cv) { $('recBar').value = k; $('recMsg').textContent = T('recGo', { n: Math.floor(k * 100) }); view.getContext('2d').drawImage(cv, 0, 0, view.width, view.height); },
    end: function (blob, ext) { st.rec = null; document.body.classList.remove('busy'); $('dVideo').disabled = !BB.videoType(); $('recStop').hidden = true; if (blob) { BB.save(blob, f + ext); $('recBar').value = 1; } $('recMsg').textContent = blob ? T('recOk', { f: f + ext, m: num(Math.max(0.1, Math.round(blob.size / 1e5) / 10)) }) : ext === 'stopped' ? W.recStop : W.recBad; redraw(); }
  });
};
$('recStop').onclick = function () { if (st.rec) st.rec.stop(); };

/* ---------- tabs ---------- */
var TABS = ['cut', 'words', 'look', 'save'];
BB.tab = function (k, focus) { TABS.forEach(function (x) { var on = x === k; $('t-' + x).setAttribute('aria-selected', on); $('t-' + x).tabIndex = on ? 0 : -1; $('p-' + x).hidden = !on; }); if (focus) $('t-' + k).focus(); if (window.innerWidth >= 1100) $('edit').scrollTop = 0; };
document.querySelector('.tabs').onclick = function (e) { var b = e.target.closest('button'); if (b) BB.tab(b.id.slice(2)); };
document.querySelector('.tabs').onkeydown = function (e) { var i = TABS.indexOf(document.activeElement.id.slice(2)), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (e.key === 'Home') i = 0; else if (e.key === 'End') i = 3; else if (d) i = (i + d + 4) % 4; else return; e.preventDefault(); BB.tab(TABS[i], true); };

/* ---------- answers ---------- */
document.querySelector('.marks').onchange = function (e) { C().mark = e.target.value; $('noteBox').hidden = C().mark !== 'change'; lists(); keep(); };
$('note').oninput = function () { C().note = this.value; lists(); keep(); };
function rows() { return st.clips.map(function (c, i) { var r = BB.range(st.ep, c); return [i + 1, BB.clock(r.s), BB.clock(r.e), sec(r.e - r.s), title(c), c.mark ? W[c.mark] : W.open, c.mark === 'change' ? c.note : '', BB.head(st.ep.sents[c.a], 12)]; }); }
$('dCsv').onclick = function () { var f = BB.slug(st.ep.show || 'bestbits', 24) + '-clips.csv'; BB.saveText(BB.csv([W.csv].concat(rows())), f, 'text/csv'); $('ansMsg').textContent = T('savedF', { f: f }); };
$('copyAns').onclick = function () { BB.copy(rows().map(function (r) { return r[0] + '. ' + r[4] + ' (' + T('from', { a: r[1], b: r[2] }) + '): ' + r[5] + (r[6] ? ', ' + r[6] : ''); }).join('\n'), function (ok) { $('ansMsg').textContent = ok ? W.copied : ''; }); };
function mailto() {
  var b = W.mailBody; if (!st.sample) { var y = st.clips.filter(function (c) { return c.mark === 'yes'; }).slice(0, 8).map(function (c) { return BB.clock(BB.range(st.ep, c).s) + ' ' + title(c); }); if (y.length) b += '\n' + W.mailBits + '\n' + y.join('\n') + '\n'; }
  $('mail').href = BB.mailto(W.mailSub, b);
}
$('copyMail').onclick = function () { BB.copy(BB.address(), function (ok) { $('mailMsg').textContent = ok ? W.copied : T('notCopied', { a: BB.address() }); }); };

/* ---------- loading an episode ---------- */
function setEpisode(ep, sample, raw) { P.pause(); st.ep = ep; st.sample = sample; st.raw = raw; st.fixes = []; st.names = {}; st.live = null; st.peaks = BB.textPeaks(ep); }
function show(anim) {
  var e = st.ep; $('epName').textContent = [e.show, e.title].filter(Boolean).join(', ') || W.yours; $('epInfo').textContent = T('minutes', { n: BB.clock(e.dur), w: num(e.words) });
  $('sampleTag').hidden = !st.sample; $('shiftBox').hidden = !st.media; $('epNote').textContent = e.notes.map(function (n) { return W[n] || ''; }).concat(e.lang !== 'en' && e.lang !== 'fr' ? W.other : '').filter(Boolean).join(' ');
  if (!st.clips.length) $('epNote').textContent = W.none;
  ruler(); lookTab(); lists(); clip(); if (anim) dropAll(); else { drop = 1; drawWave(); }
}
BB.loadSample = function (anim) { var s = BB.samples[LANG], raw = BB.sampleSRT(LANG); media(null); setEpisode(BB.episode(BB.parse(raw), { show: s.show, title: s.title }), true, ''); find(); show(anim); };
/* Returns false and says why when the text cannot be used. */
function loadText(raw, meta, guess) {
  var p = BB.parse(raw, { guess: guess, total: st.nextMedia ? st.nextMedia.duration : 0 }), ep = p.ok ? BB.episode(p, meta) : null;
  $('guess').hidden = !(p.why === 'notimes'); if (!ep) { $('srcMsg').textContent = W['e_' + (p.why || 'short')]; return false; }
  setEpisode(ep, false, raw); st.guess = !!guess; find(); return true;
}
function keep() { if (st.sample || st.quiet) return; clearTimeout(keep.t); keep.t = setTimeout(function () { if (st.raw.length < 2e6) BB.store.set('work', { raw: st.raw, guess: st.guess, show: st.ep.show, title: st.ep.title, clips: st.clips.map(function (c) { return { a: c.a, b: c.b, mark: c.mark, note: c.note, ti: c.ti, own: c.own }; }), cur: st.cur, look: st.look, rules: st.rules, fixes: st.fixes, names: st.names }); }, 400); }
function restore() {
  var w = BB.store.get('work'); if (!w || !w.raw || !Array.isArray(w.clips)) return false;
  try {
    var p = BB.parse(w.raw, { guess: w.guess }), ep = BB.episode(p, { show: w.show, title: w.title }); setEpisode(ep, false, w.raw); st.guess = w.guess; st.look = Object.assign({}, LOOK, w.look); st.rules = Object.assign({}, st.rules, w.rules);
    (w.fixes || []).forEach(function (f) { var s = ep.sents[f[0]]; s.words = f[1].map(function (x) { return { t: x[0], s: x[1], e: x[2], sp: !!x[3], who: s.who, turn: s.turn }; }); s.text = BB.join(s.words); }); st.fixes = w.fixes || [];
    Object.keys(w.names || {}).forEach(function (i) { if (ep.people[i]) ep.people[i].name = w.names[i]; }); st.names = w.names || {};
    BB.mark(ep); st.clips = w.clips.filter(function (c) { return ep.sents[c.a] && ep.sents[c.b]; }).map(function (c) { return Object.assign(mk(c.a, c.b), c); }); if (!st.clips.length) return false; st.cur = BB.clamp(w.cur || 0, 0, st.clips.length - 1);
    rulesOut(); show(false); $('epNote').textContent = W.recNeeded; return true;
  } catch (e) { return false; }
}
BB.restore = restore;

/* ---------- your files ---------- */
var pickT = null;
function openSource(on) { $('source').hidden = !on; $('openSource').setAttribute('aria-expanded', on); if (on) { $('source').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); $('fileT').focus({ preventScroll: true }); } }
BB.openSource = openSource;
$('openSource').onclick = function () { openSource($('source').hidden); }; $('back').onclick = function () { openSource(false); $('openSource').focus(); };
function takeText(f) {
  $('srcMsg').textContent = ''; $('guess').hidden = true; if (!f) return; if (f.size > 8e6) { $('srcMsg').textContent = W.e_big; return; }
  f.arrayBuffer().then(function (b) { var u = new Uint8Array(b), t; if (u[0] === 0xFF && u[1] === 0xFE) t = new TextDecoder('utf-16le').decode(b); else if (u[0] === 0xFE && u[1] === 0xFF) t = new TextDecoder('utf-16be').decode(b); else { t = new TextDecoder('utf-8').decode(b); if ((t.match(/\ufffd/g) || []).length > 2 && !/\u0000/.test(t.slice(0, 500))) t = new TextDecoder('windows-1252').decode(b); }
    pickT = t; $('nameT').textContent = f.name + ', ' + T('chars', { n: num(t.length) }); $('drop').classList.add('has'); if (!$('epTitle').value) $('epTitle').value = f.name.replace(/\.[a-z0-9]+$/i, '').replace(/[_]+/g, ' ').slice(0, 120); });
}
function takeMedia(f) {
  if (!f) return; var el = document.createElement(/^video\//.test(f.type) || /\.(mp4|mov|webm|m4v|mkv)$/i.test(f.name) ? 'video' : 'audio'); $('nameM').textContent = f.name; $('dropM').classList.add('has');
  el.preload = 'auto'; el.playsInline = true; el.src = URL.createObjectURL(f); el.file = f;
  el.onerror = function () { if (st.nextMedia === el) st.nextMedia = null; $('srcMsg').textContent = W.e_media; $('dropM').classList.remove('has'); };
  el.onloadedmetadata = function () { if (el.duration === Infinity) { el.currentTime = 1e7; el.ondurationchange = function () { if (isFinite(el.duration)) { el.ondurationchange = null; el.currentTime = 0; } }; } $('srcMsg').textContent = ''; };
  st.nextMedia = el;
}
function media(el) {
  if (st.media && st.media !== el) URL.revokeObjectURL(st.media.src); P.load(el); P.shift = 0; $('shiftV').textContent = ''; st.media = el; st.live = null; if (!el) return;
  el.onseeked = function () { if (!P.on && st.view) BB.draw(view, st.view, P.t); };
  var mins = BB.clock(el.duration), note = $('epNote'), diff = Math.abs(el.duration - st.ep.dur) > Math.max(60, st.ep.dur * 0.25) ? ' ' + T('mediaDiff', { a: BB.clock(el.duration), b: BB.clock(st.ep.dur) }) : '';
  BB.readPeaks(el.file, el.duration, function (k) { if (st.media === el) note.textContent = T('mediaLoading', { n: Math.round(k * 100) }); }, function (p) {
    if (st.media !== el) return; note.textContent = T(p ? 'mediaOk' : 'mediaFlat', { n: mins }) + diff;
    if (p) { st.peaks = p; waveBase = null; } else st.live = new Float32Array(Math.ceil((st.ep.dur + 2) * BB.RATE)); clip(true); drawWave();
  });
}
function go(guess) {
  var text = $('paste').value.trim() ? $('paste').value : pickT, m = st.nextMedia; if (!text) { $('srcMsg').textContent = W.e_empty; return; }
  if (!loadText(text, { show: $('show').value.trim(), title: $('epTitle').value.trim() }, guess)) return;
  $('srcMsg').textContent = ''; openSource(false); if (m) media(m); else media(null); st.nextMedia = m; BB.tab('cut'); show(true); keep(); document.querySelector('.reel').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); $('work').focus({ preventScroll: true });
}
$('go').onclick = function () { go(false); }; $('guess').onclick = function () { go(true); };
$('fileT').onchange = function () { takeText(this.files[0]); }; $('fileM').onchange = function () { takeMedia(this.files[0]); }; $('paste').oninput = function () { $('srcMsg').textContent = ''; };
[['drop', takeText], ['dropM', takeMedia]].forEach(function (d) { var e = $(d[0]); e.ondragover = function (v) { v.preventDefault(); e.classList.add('over'); }; e.ondragleave = function () { e.classList.remove('over'); }; e.ondrop = function (v) { v.preventDefault(); e.classList.remove('over'); d[1](v.dataTransfer.files[0]); }; });

/* ---------- rules ---------- */
function rulesOut() { var r = st.rules; $('rOpen').checked = r.open; $('rNumber').checked = r.number; $('rContrast').checked = r.contrast; $('rStory').checked = r.story; $('rMin').value = r.min; $('rMax').value = r.max; $('rN').value = r.n; }
$('again').onclick = function () {
  var v = function (id, a, b, d) { var x = parseFloat($(id).value); return isFinite(x) ? BB.clamp(Math.round(x), a, b) : d; }, min = v('rMin', 5, 120, 20), max = Math.max(min + 5, v('rMax', 10, 180, 60));
  st.rules = { open: $('rOpen').checked, number: $('rNumber').checked, contrast: $('rContrast').checked, story: $('rStory').checked, min: min, max: max, n: v('rN', 1, 30, 8) }; rulesOut(); find(); show(true); keep();
};
var sure = 0; $('clear').onclick = function () { var b = this; if (!sure) { sure = setTimeout(function () { sure = 0; b.textContent = LANG === 'fr' ? BB.page.fr.clear : 'Clear my data'; }, 5000); b.textContent = W.clear2; return; } clearTimeout(sure); sure = 0; clearTimeout(keep.t); BB.store.clear(); st.look = Object.assign({}, LOOK); st.rules = Object.assign({}, BB.RULES, { n: 8 }); st.nextMedia = null; pickT = null; ['paste', 'show', 'epTitle', 'fixA', 'fixB', 'addT'].forEach(function (i) { $(i).value = ''; }); $('fileT').value = $('fileM').value = ''; $('drop').classList.remove('has'); $('dropM').classList.remove('has'); $('nameT').textContent = LANG === 'fr' ? BB.page.fr.dropTs : '.srt, .vtt, or .txt with times'; $('nameM').textContent = LANG === 'fr' ? BB.page.fr.dropMs : 'Audio or video. The clips then have your sound and your picture.'; rulesOut(); BB.loadSample(false); b.textContent = LANG === 'fr' ? BB.page.fr.clear : 'Clear my data'; $('clearMsg').textContent = W.cleared; };

/* ---------- start ---------- */
var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (st.ep && !st.rec) { size(); redraw(); ruler(); drawWave(); } }, 120); });
var isTour = /tour/.test(location.hash);
if (isTour || !restore()) BB.loadSample(!isTour);
BB.fontsReady(function () { if (st.view) { st.view.memo = {}; redraw(); drawWave(); } BB.ready = true; if (BB.onReady) BB.onReady(); });
})(window.BB = window.BB || {});
;