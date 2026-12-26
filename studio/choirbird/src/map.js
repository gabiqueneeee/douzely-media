// The journey: four places, each with its own songs. Suns open the next place.
export const MAP = [
  { w: 0, need: 0, songs: ['twinkle', 'ode', 'jacques', 'clair', 'row'] },
  { w: 1, need: 3, songs: ['birthday', 'saints', 'wenceslas', 'jingle'] },
  { w: 2, need: 9, songs: ['auld', 'silent', 'lullaby', 'grace'] },
  { w: 3, need: 16, songs: ['deck', 'scarborough', 'greensleeves', 'sakura'] },
];
export const placeOf = Object.fromEntries(MAP.flatMap((p) => p.songs.map((s) => [s, p])));
