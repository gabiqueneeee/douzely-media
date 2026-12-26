// The journey: four places, each with its own songs. Suns open the next place.
export const MAP = [
  { w: 0, need: 0, songs: ['twinkle', 'ode', 'sailor', 'row', 'clair', 'jacques'] },
  { w: 1, need: 3, songs: ['cancan', 'saints', 'birthday', 'jingle', 'wenceslas'] },
  { w: 2, need: 9, songs: ['swan', 'danny', 'auld', 'grace', 'silent', 'lullaby'] },
  { w: 3, need: 16, songs: ['korob', 'donna', 'elise', 'king', 'greensleeves', 'scarborough', 'deck', 'sakura'] },
];
export const placeOf = Object.fromEntries(MAP.flatMap((p) => p.songs.map((s) => [s, p])));
