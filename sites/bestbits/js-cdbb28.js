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
/* page.js */
/* page.js: the public page. Scrolling the page moves the playhead along the sample episode. */
(function (BB) {
'use strict';
var $ = function (id) { return document.getElementById(id); }, L = document.documentElement.lang === 'fr' ? 'fr' : 'en', W = BB.say[L], cv = $('strip'), tag = $('tag'), line = $('line'), box = cv.parentNode;
var s = BB.samples[L], ep = BB.mark(BB.episode(BB.parse(BB.sampleSRT(L)), { show: s.show, title: s.title })), peaks = BB.textPeaks(ep);
var figs = [].slice.call(document.querySelectorAll('.cut')), cuts = figs.map(function (f) { return [+f.dataset.s, +f.dataset.e]; });
BB.store.set('lang', L);

/* ---------- the strip and the line ---------- */
var bars = [], step = 5, W0 = 0;
function level(a, b) { var m = 0, n = 0, i; for (i = Math.floor(a * BB.RATE); i < b * BB.RATE && i < peaks.length; i++) { m += peaks[i]; n++; } return n ? m / n : 0; }
function measure() {
  W0 = document.documentElement.clientWidth; step = W0 < 700 ? 4 : 7; var n = Math.floor(W0 / step), d = ep.dur / n, i, o; bars = [];
  for (i = 0; i < n; i++) bars.push(level(i * d, (i + 1) * d)); o = bars.slice().sort(function (a, b) { return a - b; });
  var lo = o[Math.floor(n * 0.03)], hi = o[Math.floor(n * 0.97)]; bars = bars.map(function (v) { return 0.14 + 0.86 * BB.clamp((v - lo) / (hi - lo), 0, 1); });
}
function progress() { var max = document.documentElement.scrollHeight - innerHeight; return max > 0 ? BB.clamp(scrollY / max, 0, 1) : 0; }
function paint() {
  var big = W0 < 1100 ? 84 : 170, small = W0 < 1100 ? 40 : 46, h = Math.max(small, big - Math.max(0, scrollY - box.offsetTop0)), d = Math.min(devicePixelRatio || 1, 2), p = progress(), px = p * W0, x, i;
  if (cv.style.height !== h + 'px') cv.style.height = h + 'px'; var cw = Math.round(W0 * d), ch = Math.round(h * d); if (cv.width !== cw) cv.width = cw; if (cv.height !== ch) cv.height = ch;
  x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.fillStyle = '#FFD60A'; x.fillRect(0, 0, W0, h);
  var bw = step * 0.62, H = h - (h > small + 1 ? 14 : 12);
  for (i = 0; i < bars.length; i++) {
    var bx = i * step, t = (bx + bw / 2) / W0 * ep.dur; if (cuts.some(function (c) { return t >= c[0] && t <= c[1]; })) continue;
    var a = bars[i] * H; x.globalAlpha = bx < px ? 1 : 0.42; if (h > small + 30) x.globalAlpha = 1; x.fillStyle = '#000'; x.fillRect(bx, (h - a) / 2, bw, a);
  }
  x.globalAlpha = 1; cuts.forEach(function (c) { x.fillStyle = '#000'; var a = c[0] / ep.dur * W0, b = c[1] / ep.dur * W0; if (h <= small + 30) { x.fillStyle = '#FF5A47'; x.fillRect(a, h - 8, b - a, 5); } else x.fillRect(a, h / 2 - 1, b - a, 2); });
  x.fillStyle = '#FF5A47'; x.fillRect(Math.min(px, W0 - 4), 0, 4, h);
  if (h <= small + 1) { x.fillStyle = '#000'; x.fillRect(0, h - 3, W0, 3); }
  line.style.transform = 'translateX(' + Math.min(px, W0 - 4) + 'px)'; tag.textContent = BB.clock(p * ep.dur); tag.style.transform = 'translateX(' + BB.clamp(px - tag.offsetWidth / 2, 0, W0 - tag.offsetWidth) + 'px)';
}
box.onclick = function (e) { var max = document.documentElement.scrollHeight - innerHeight; scrollTo({ top: e.clientX / W0 * max, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };

/* ---------- three blocks, cut out of the strip, become three clips ---------- */
function beams() {
  var hero = $('hero').getBoundingClientRect(), svg = $('beams'), top = (W0 < 1100 ? 84 : 170) - box.offsetHeight, h = '';
  svg.setAttribute('viewBox', '0 0 ' + hero.width + ' ' + hero.height);
  figs.forEach(function (f, i) {
    var y = f.offsetTop + f.offsetParent.offsetTop, a = cuts[i][0] / ep.dur * W0, b = cuts[i][1] / ep.dur * W0, l = f.offsetLeft + f.offsetParent.offsetLeft, q = l + f.offsetWidth;
    if (f.offsetParent === $('hero')) { y = f.offsetTop; l = f.offsetLeft; q = l + f.offsetWidth; }
    h += '<path fill="#FFF1A8" d="M ' + [a, top].join(' ') + ' L ' + [b, top].join(' ') + ' L ' + [q, y].join(' ') + ' L ' + [l, y].join(' ') + ' Z"/>';
    var n = 13, m = '', d = (cuts[i][1] - cuts[i][0]) / n, v = [], k; for (k = 0; k < n; k++) v.push(level(cuts[i][0] + k * d, cuts[i][0] + (k + 1) * d)); var mx = Math.max.apply(0, v), mn = Math.min.apply(0, v);
    v.forEach(function (z, k) { var hh = 14 + 84 * (z - mn) / (mx - mn || 1); m += '<rect x="' + (k * 10 + 1) + '" y="' + (50 - hh / 2).toFixed(1) + '" width="6" height="' + hh.toFixed(1) + '"/>'; });
    var g = f.querySelector('.mini'); g.setAttribute('viewBox', '0 0 130 100'); g.setAttribute('preserveAspectRatio', 'none'); g.innerHTML = m;
  });
  svg.innerHTML = h;
}

/* ---------- the live clip ---------- */
var all = BB.choose(ep, Object.assign({}, BB.RULES, { n: 8 })), clip = all.reduce(function (b, c) { return Math.abs(ep.sents[c.a].s - 575) < Math.abs(ep.sents[b.a].s - 575) ? c : b; }), look = { style: 'box', fmt: 'tall', pal: 'ink', chars: 24, names: true };
var demo = $('demo'), btn = $('demoPlay'), view, P = new BB.Player(function (t, on) { if (!view) return; BB.draw(demo, view, !on && t <= P.s + 0.02 ? P.s + 1.6 : t); btn.textContent = on ? btn.dataset.stop : btn.dataset.play; });
function fresh() { view = BB.view(ep, clip, BB.titles(ep, clip.a, clip.b)[0].t, look, peaks, null); P.set(view.r.s, view.r.e, true); P.seek(P.t); }
btn.onclick = demo.onclick = function () { if (P.on) P.pause(); else P.play(); };
document.querySelectorAll('input[name=demo]').forEach(function (r) { r.onchange = function () { look.style = r.value; look.pal = { box: 'ink', strip: 'canary', fill: 'sea' }[r.value]; fresh(); if (!P.on && !matchMedia('(prefers-reduced-motion: reduce)').matches) P.play(); }; });
if (window.IntersectionObserver) new IntersectionObserver(function (e) { if (!e[0].isIntersecting && P.on) P.pause(); }).observe(demo);

/* ---------- contact ---------- */
$('mail').href = BB.mailto(W.mailSub, W.mailBody);
$('copyMail').onclick = function () { BB.copy(BB.address(), function (ok) { $('mailMsg').textContent = ok ? W.copied : W.notCopied.replace('{a}', BB.address()); }); };

function all0() { box.offsetTop0 = document.querySelector('.bar').offsetHeight; measure(); beams(); paint(); }
var busy = false; addEventListener('scroll', function () { if (!busy) { busy = true; requestAnimationFrame(function () { busy = false; paint(); }); } }, { passive: true });
addEventListener('resize', all0); all0(); BB.fontsReady(function () { all0(); fresh(); });
})(window.BB = window.BB || {});
;