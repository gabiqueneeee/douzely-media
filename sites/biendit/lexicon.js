/* BienDit, word lists used by the rules. Written by hand for product pages.
   Nothing here is sent anywhere: the whole test runs in the visitor's browser. */
(function (root) {
  var BD = root.BD = root.BD || {};
  var L = BD.lex = {};
  function list(s) { return s.trim().split(/\s+/); }
  function set(a) { var o = Object.create(null); a.forEach(function (w) { o[w] = 1; }); return o; }
  L.strip = function (w) { return w.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };

  /* 1. Words that lose their accents on machine-made pages.
        Only words whose bare form is not a French word are listed ("cote" and "marche" are therefore absent).
        Plurals and feminines are worked out by accentOf() below. */
  var LEFT_OUT = ' largeurs côtés ouvertée dermatologiquement dès exprès thé découverte répartir carré endommagé facilité forêt moitié sénior hydraté procès accès succès décès prenom précis ';   /* the bare form exists too */
  var ACC = list('\
qualité sécurité étanche étanchéité éclairage éclairé éclaire éclairer éclairez éclairant écran électrique électronique électricité énergie énergétique \
économie économique économiser économisez écologique écologie élégant élégance élastique élasticité épaisseur épais épaisse équipé équipement équipe étui étagère \
étiquette étape étoile étudiant étroit événement éviter évite évitez école écharpe échantillon échange échanger échec écouteur écouter écoute écoutez écriture \
également élément élevé éliminer élimine éloigner émotion énorme épaule éponge époque équilibre équilibré équivalent état établir étage éteindre éteint éteindra \
étirer étirable étonnant étranger être évaluer évolution évolutif épreuve épilation épilateur édition éducatif éducation \
léger légère légèrement légèreté lumière matériau matériaux matériel matière métallique mémoire mètre millimètre centimètre kilomètre modèle numéro numérique \
négatif nécessaire nécessite nécessité protéger protège protégé préférence préféré préparation préparer préparez précis précision précaution présenter présentation présent \
prévenir prévention prévu première dernière derrière arrière poignée poussière pièce problème procédé propriété réparer réparation réduire réduit réduction régler réglez \
réglable réglage récent récente réception récipient référence réflecteur réfléchissant réfrigérateur régulier régulière régulièrement répondre répond répondons répondrons réponse \
répétition réseau réservoir réservé résine résistant résistance résiste résister résolution résultat rétractable rétroéclairage réutilisable réveil réveiller révéler \
répartir répartition répulsif santé séance séchage sécher sèche sécurisé séparé séparément séparation sérum sélection sélectionner sélectionnez sélectionné série sévère \
spécial spéciale spécialement spécialiste spécifique spécification stéréo système télécharger téléchargez téléchargement télécommande téléphone télévision température \
tempête tête thème théière très trépied vérifier vérifiez vérification vérité véritable véhicule vélo végétal végétarien vêtement intérêt \
crème caractère caractéristique carré célèbre céramique cérémonie clé compatibilité complément complémentaire complète complètement confidentialité conçu contrôle \
contrôler contrôlez côtés création créatif créativité créer crédit cuillère câble décoration décoratif décorer découvrir découvrez découverte défaut défectueux \
délai délicat délicatement délicieux démarrer démarrage démonter démontable dépasser dépend dépense déplacer déplacement déplier dépliable désactiver \
désodorisant détachable détacher détail détaillé détecter détecteur détection détergent déterminer développer développement développé déjà diamètre différent différence \
difficulté durée dureté dégât degré débit débutant début déballage déchirer décharge \
efficacité endommagé entièrement entrée espérer espérons expérience expédition expédié expédier extérieur extérieure extrême extrêmement façon façade facilité \
fenêtre fête fêter fiabilité fidèle fidélité flexibilité fluidité fonctionnalité forêt fréquence fréquent frère généralement général générale génération généreux \
grâce gêner gênant gérer hôtel hygiène humidité idée idéal idéalement identité immédiat immédiatement imperméable inférieur intégralement intégré intérieur intéressant \
intensité irrégulier ingrédient indépendant inquiétude insérer insérez journée largeurs latéral légume liberté libérer luminosité lèvre livrée légalement \
manière mécanique mécanisme médecin médical médicament mélange mélanger mélangez ménage ménager mère méthode moitié mobilité modéré nièce \
opération opérateur orthopédique oxygène paramètre pénètre pénétrer pénétration période périphérique personnalité phénomène piège planète poème portée possède posséder \
possibilité précédent précieux précieuse prénom prêt prête privilégier procédure propreté protéine quantité rapidité réalisation réaliser réalisé réalité réaction récemment \
récupérer récupération réel réelle réellement réfléchi reflète régénérer région régime renforcée rentrée représente représenter réputation résidu rétention rétrécir \
réussir réussi révision révolution rivière sécheresse sénior siège simplicité sincère société soirée solidité sphère stabilité stérile stériliser stratégie supérieur supérieure \
sérieux sérieusement tolérance totalité transférer trésor ultérieur ultérieurement unité utilité variété vétérinaire visibilité volonté zèbre zéro \
bébé café thé canapé beauté clarté fierté santé nouveauté majorité société actualité capacité densité dignité élasticité flexibilité hydraté parité priorité publicité \
rareté rigidité sensibilité validité vivacité viscosité chaussée cheminée randonnée arrivée année idée gelée vallée dictée \
fermée ouvertée conçue équipée intégrée adaptée fabriquée livrée testée certifiée dotée composée carrée dorée argentée pliée fixée placée montée portée renforcée \
moulée brodée imprimée tissée usée cassée abîmée limitée illimitée recommandée utilisée emballée chargée rechargée connectée \
français française reçu reçue garçon leçon glaçon maçon aperçu déçu \
sûreté intérêts après auprès dès près décès succès accès progrès procès excès exprès \
déshydraté régénérant réparateur réparatrice purifiée allergène dermatologiquement hypoallergénique épiderme épicé épinglé étonné séparable irréprochable \
').filter(function (w) { return LEFT_OUT.indexOf(' ' + w + ' ') < 0; });
  /* these take a feminine in -e; for other words an added -e would be a different mistake */
  var FEM = set(list('résistant étonnant éclairant différent récent élégant présent précédent équivalent séparé réservé équilibré éclairé préféré protégé sécurisé sélectionné développé détaillé expédié réalisé réussi récupéré intégré équipé rétroéclairé modéré indépendant intéressant fréquent étudiant étroit délicat végétal médical spécial général latéral idéal supérieur extérieur intérieur inférieur éteint répété réfléchissant'));
  var ACCMAP = Object.create(null);
  ACC.forEach(function (w) { ACCMAP[L.strip(w)] = w; });
  L.ACC = ACC;
  /* returns the properly accented word, or null when nothing is missing or the word is unknown */
  L.accentOf = function (w) {
    var low = w.toLowerCase(), s = L.strip(low); if (s.length < 3) return null;
    var tries = [['', ''], ['s', 's'], ['e', 'e'], ['es', 'es'], ['x', 'x']], i, base, hit;
    for (i = 0; i < tries.length; i++) {
      if (tries[i][0] && s.slice(-tries[i][0].length) !== tries[i][0]) continue;
      base = tries[i][0] ? s.slice(0, -tries[i][0].length) : s; hit = ACCMAP[base];
      if (!hit) continue;
      if (tries[i][0].charAt(0) === 'e' && !FEM[hit]) continue;
      if (tries[i][0] === 's' && /[sxzr]$|al$|eau$|au$/.test(hit)) continue;
      if (tries[i][0] === 'x' && !/eau$/.test(hit)) continue;
      hit = hit + tries[i][1];
      if (low === hit) return null;
      /* the visitor's word must have fewer accents, never different ones: "régle" is another mistake, leave it */
      for (var k = 0; k < low.length; k++) if (low[k] !== hit[k] && low[k] !== L.strip(hit[k])) return null;
      /* "sépare", "répare", "prépare" are verbs: a word that already has an accent may end in a plain e */
      if (low !== s && L.strip(hit.slice(0, -tries[i][1].length || undefined)).slice(-1) === 'e' && low.replace(/e(s?)$/, 'é$1') === hit) return null;
      return hit;
    }
    return null;
  };

  /* 2. Nouns of product pages, by gender. Words with two genders (mode, tour, poêle, manche...) are left out on purpose. */
  L.F = list('\
batterie lampe lanterne lumière coque housse lotion peau texture odeur brosse base station recharge charge prise puissance aspiration autonomie capacité couleur taille \
longueur largeur hauteur épaisseur profondeur surface pièce maison cuisine chambre tente voiture poche main poignée sangle corde chaîne boîte caisse pochette trousse valise \
sacoche ceinture montre bague chaussure botte semelle robe jupe chemise veste doudoune écharpe casquette chaussette culotte serviette couverture couette taie nappe vaisselle \
assiette tasse bouteille gourde casserole passoire planche cuillère fourchette bouilloire cafetière théière machine télécommande enceinte caméra imprimante tablette télévision \
clé pile ampoule étagère table chaise armoire porte fenêtre serrure alarme roue selle pompe pédale balle raquette fonction application notice garantie livraison commande facture \
référence marque matière laine soie résine fibre toile maille doublure fermeture couture durée température vitesse pression résistance protection sécurité étanchéité finition forme \
édition version collection gamme offre promotion remise nouveauté idée solution qualité performance poussière saleté eau humidité pluie neige plage montagne randonnée forêt piscine \
nuit journée année semaine heure minute saison fête barbe moustache bouche dent lèvre joue jambe épaule tête oreille ride formule huile pommade mèche boucle perle bougie plante \
fleur vitre moquette serpillière éponge poubelle buse tige lame pince perceuse boussole glacière aiguille antenne bande barre bordure bretelle carte dimension étiquette griffe \
grille languette lentille litière loupe mallette peinture peluche perruque poudre poupée poussette rallonge rondelle sonnette tondeuse trottinette turbine valve visière zone \
crème lanière molette notification application étape personne famille femme fille amie image photo vidéo musique');
  L.M = list('\
aspirateur robot moteur bac réservoir filtre écran téléphone smartphone chargeur câble adaptateur bouton interrupteur capteur étui boîtier support crochet aimant sac manteau pantalon \
pull gant bonnet chapeau collier bracelet anneau maillot costume oreiller drap rideau coussin canapé fauteuil lit meuble bureau tiroir miroir cadre tableau pot verre bol plat couteau \
mixeur four réfrigérateur ventilateur radiateur chauffage thermostat casque écouteur micro clavier ordinateur appareil objectif trépied disque marteau outil cordon fil joint tuyau \
robinet savon shampoing sérum masque gel baume flacon tube parfum maquillage pinceau peigne rasoir séchoir produit article modèle lot kit ensemble pack coffret cadeau paquet emballage \
sachet carton manuel guide délai remboursement retour service matériau tissu coton cuir métal acier aluminium silicone plastique papier caoutchouc polyester nylon design style motif \
format volume diamètre angle bord coin trou poil visage cou pied doigt ongle ventre teint éclat résultat effet confort usage nettoyage lavage séchage rangement voyage camping jardin \
salon balcon garage vélo siège pneu volant jouet puzzle ballon chien chat niveau signal bruit réglage contrôle fonctionnement système logiciel réseau programme compte code numéro \
jour matin soir hiver soleil vent sol parquet carrelage escalier mur plafond arrosoir parasol hamac réchaud sifflet lumen câblage homme client ami garçon');
  /* these are also verb forms: "il le charge", "comme le montre", "elle la contrôle" are correct */
  L.VERBY = set(list('charge recharge montre forme offre marque base porte commande brosse pompe barre bande cadre filtre contrôle guide code programme perle selle grille taille pile roue balle mesure ride fête joue danse place note plante peinture tube signal griffe couche boucle poudre photo compte masque machine rallonge visage voyage usage loupe volume cible zone minute borde bague lime fleur règle carte'));
  L.gender = Object.create(null);
  L.F.forEach(function (w) { L.gender[w] = 'f'; }); L.M.forEach(function (w) { L.gender[w] = 'm'; });
  function pluralOf(w) { return /[sxz]$/.test(w) ? w : /au$/.test(w) ? w + 'x' : /al$/.test(w) ? w.slice(0, -2) + 'aux' : w === 'matériau' ? 'matériaux' : w + 's'; }
  L.pluralOf = pluralOf;
  L.nouns = Object.create(null);
  Object.keys(L.gender).forEach(function (w) { var p = pluralOf(w); L.nouns[w] = { g: L.gender[w], n: 's', sg: w }; L.nouns[p] = { g: L.gender[w], n: 'p', sg: w }; });

  /* 3. Adjectives whose four forms differ, for the agreement rules */
  var ADJ = list('\
puissant élégant résistant épais fin doux léger lourd long court silencieux bruyant lumineux intégré transparent coloré noir blanc gris bleu vert violet brun doré argenté mat brillant \
satiné rugueux moelleux naturel artificiel végétal électronique manuel sec gras frais chaud froid neuf original rond carré creux pointu arrondi principal latéral central frontal inférieur \
supérieur intérieur extérieur droit horizontal vertical universel adapté conçu fabriqué certifié testé garanti fourni inclus livré offert gratuit complet important excellent parfait \
idéal recyclé hydratant nourrissant apaisant protecteur compact antidérapant renforcé rembourré doublé tissé tricoté brodé imprimé respirant chauffant vocal quotidien personnel \
professionnel familial individuel mural amorti incassable allongé étroit précis discret raffiné soigné délicat connecté allumé chargé séparé fermé ouvert humide');
  var IRR = { doux: 'douce', long: 'longue', blanc: 'blanche', sec: 'sèche', gras: 'grasse', frais: 'fraîche', neuf: 'neuve', épais: 'épaisse', complet: 'complète', discret: 'discrète', protecteur: 'protectrice', violet: 'violette', naturel: 'naturelle', gris: 'grise' };
  function femOf(a) { return IRR[a] || (/eux$/.test(a) ? a.slice(0, -1) + 'se' : /er$/.test(a) ? a.slice(0, -2) + 'ère' : /el$/.test(a) ? a + 'le' : /ien$/.test(a) ? a + 'ne' : /e$/.test(a) ? a : a + 'e'); }
  L.adj = Object.create(null);
  ADJ.forEach(function (a) {
    var f = femOf(a); if (f === a) return;
    var mp = /[sx]$/.test(a) ? a : /al$/.test(a) ? a.slice(0, -2) + 'aux' : a + 's';
    var e = { ms: a, fs: f, mp: mp, fp: f + 's' };
    [['ms', 'm', 's'], ['mp', 'm', 'p'], ['fs', 'f', 's'], ['fp', 'f', 'p']].forEach(function (k) {
      var w = e[k[0]], o = L.adj[w]; if (o) { if (o.g !== k[1]) o.g = '*'; if (o.n !== k[2]) o.n = '*'; } else L.adj[w] = { g: k[1], n: k[2], forms: e };
    });
  });
  L.COLOUR = set(list('noir blanc gris bleu vert violet brun doré argenté mat noire blanche grise bleue verte violette brune dorée argentée mate'));

  /* 4. Small words. In French they never take a capital inside a title. */
  L.SMALL = set(list('le la les un une des du de et ou à au aux en pour par avec sans sur sous dans chez vers entre plus très ce cette ces votre vos notre nos son sa ses leur leurs que qui dont est sont mais comme'));
  /* common words that end up with a needless capital, besides the nouns and adjectives above */
  L.COMMON = set(list('\
anti convient tous toutes cas téléphone intelligente intelligent haute haut qualité fort forte aspiration balayage vadrouille lavage cheveux animaux animal étage bois tapis sol dur durs poils nouveau nouvelle nouvelles rechargeable portable imperméable étanche \
tente pêche urgence secours super lumineuse militaire goutte arrière transparente ultra mince compatible sans fil blanchissante anti-rides nuit jour femmes hommes enfants bébé bébés adulte adultes \
navigation longue vie luminosité multifonction multifonctionnel automatique facile pratique pliable réglable durable extérieur intérieur maison cuisine salle bain bains chambre bureau jardin voiture \
été hiver printemps automne grande grand petite petit mini léger légère professionnel professionnelle électrique électronique numérique sport loisirs voyage randonnée course marche yoga fitness \
mode vintage rétro moderne classique élégante cadeau anniversaire noël fête mariage décoration déco pièces pièce ensemble lot temps travail protection sensation style simple généreux mains \
soin soins visage corps cheveu ongles peau hydratante hydratant nourrissante blanc blanche coton soie cuir véritable acier inoxydable silicone verre plastique métal courte courtes longues manches \
col rond taille chaud chaude chaudes doux douce confortable respirant respirante confort type rapide charge vente livraison gratuite gratuit offre limitée capacité température contrôle commande vocale'));
  /* endings that only common words have: lets the capital-letter rule see "Chargement" or "Rangement" */
  L.commonish = function (low) {
    if (L.SMALL[low] || L.nouns[low] || L.adj[low] || L.COMMON[low] || L.COMMON[low.replace(/s$/, '')]) return true;
    if (L.accentOf(low)) return true;
    return low.length > 5 && new RegExp('(?:tions?|ments?|ages?|euses?|eurs?|iques?|ables?|ibles?|antes?|ettes?|ités?|ées?|elles?|oires?|' + 'ures?|eux)$').test(low);
  };

  /* 5. English left on the page. Words that French has adopted (design, kit, spray, box, look, set, mascara waterproof...) are not here. */
  L.EN = set(list('\
the with and for your you this that these from please note size sizes color colour colors black white yellow green grey gray pink purple weight length width height package packing included includes including \
features feature waterproof wireless shipping delivery free hot sale brand high quality best gift gifts charging lightweight easy use men women kids home kitchen \
cover phone holder material made of new water proof fast strong light power battery cable time working warranty year years day days wash hand only not very soft comfortable breathable adjustable \
durable multifunctional outdoor indoor specification specifications description product item type model number style season spring summer autumn winter cotton leather steel stainless'));
  /* at least one of these must be in the run: they cannot be French */
  L.ENSURE = set(list('the with and your you this that these from please size sizes color colour colors black white yellow green grey gray weight length width height package packing included features feature waterproof wireless shipping free hot sale high quality best gift gifts charging lightweight easy women kids home kitchen phone holder made of battery power warranty wash breathable adjustable comfortable leather steel stainless strong fast specification description'));

  /* 6. First letters: vowels, and the few h words that behave like a vowel */
  L.HMUTE = set(list('huile huiles heure heures habitude habitudes habitat habitation hiver homme hommes hôpital hôtel humidité hydratation hygiène horloge histoire humeur honneur horaire horaires humain habit habits habillage halogène haleine harmonie héritage hexagone hibernation hydrogène hypoallergénique hydratant hydratante'));
  L.NOELISION = set(list('onze onzième oui ouistiti un une uhlan ululement ouate ouï iota unième'));
  L.vowelStart = function (low) { return (/^[aeiouàâäéèêëîïôöûùüœæ]/.test(low) && !L.NOELISION[low]) || !!L.HMUTE[low]; };
})(typeof window !== 'undefined' ? window : globalThis);
