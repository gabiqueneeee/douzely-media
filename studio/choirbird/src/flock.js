// The birds you can find. Nothing is random: each one has its own way of being found.
const B = (id, name, how, body, p1, p2, p3, crest, tail, size, note) => ({ id, name, how, body, p1, p2, p3, crest, tail, size, note });
export const BIRDS = [
  B('hum', 'Little Hum', 'It was here first', '#e6504a', '#fff1d3', '#f58a2c', '#fbc740', 0, 1, 1, 'Goes wherever your voice goes.'),
  B('twinkle', 'Stardrop', 'Fly “Twinkle, Twinkle”', '#2b5f9e', '#fccf4a', '#fff1d3', '#6db1c9', 11, 1, 0.86, 'Blinks on the long notes.'),
  B('ode', 'Joybell', 'Fly “Ode to Joy”', '#f9a72e', '#e6403f', '#fff1d3', '#5b2a86', 13, 3, 0.95, 'Walks up stairs for fun.'),
  B('jacques', 'Late Monk', 'Fly “Frère Jacques”', '#7a4a2e', '#f4e3a5', '#c98a4b', '#f58a2c', 0, 1, 0.92, 'Has slept through every bell.'),
  B('clair', 'Moonquill', 'Fly “Au clair de la lune”', '#dfe6ee', '#2b4580', '#8fa9c9', '#fccf4a', 12, 3, 0.9, 'Will lend you its pen.'),
  B('row', 'Paddlewing', 'Fly “Row, Row, Row Your Boat”', '#1f9c90', '#fff1d3', '#f58a2c', '#0f5a66', 0, 3, 0.88, 'Only turns left.'),
  B('birthday', 'Candletail', 'Fly “Happy Birthday”', '#f28bb0', '#fff1d3', '#fccf4a', '#c2356f', 11, 2, 0.95, 'Insists that it is somebody’s birthday.'),
  B('saints', 'Brasswing', 'Fly “When the Saints”', '#c98a1c', '#fff1d3', '#7a2f1c', '#fccf4a', 0, 1, 1.08, 'Louder than it needs to be.'),
  B('wenceslas', 'Frostcrown', 'Fly “Good King Wenceslas”', '#8b2338', '#f3f0e6', '#d6b24a', '#f3f0e6', 13, 1, 1, 'Leaves footprints in the air.'),
  B('jingle', 'Jinglejay', 'Fly “Jingle Bells”', '#1f7a4d', '#e6403f', '#fff1d3', '#fccf4a', 11, 3, 0.86, 'You hear it before you see it.'),
  B('auld', 'Firstfoot', 'Fly “Auld Lang Syne”', '#23415e', '#c2356f', '#6fa08c', '#fccf4a', 0, 3, 0.98, 'Always arrives just after midnight.'),
  B('silent', 'Snowhush', 'Fly “Silent Night”', '#f3f0e6', '#a9c7d6', '#dfe6ee', '#5b9a9a', 0, 1, 1.04, 'Lands without a sound.'),
  B('lullaby', 'Pillowdove', 'Fly “Brahms’ Lullaby”', '#cdb7e6', '#fff1d3', '#a884cf', '#f28bb0', 0, 1, 1.02, 'Yawns in tune.'),
  B('grace', 'Gracebill', 'Fly “Amazing Grace”', '#fbbd7d', '#8d2f86', '#fff1d3', '#e6504a', 12, 2, 1.06, 'One breath, one very long line.'),
  B('deck', 'Hollyhop', 'Fly “Deck the Halls”', '#0f5a3c', '#e6403f', '#7dbf6a', '#fff1d3', 13, 3, 0.84, 'Can’t sit through a fa la la.'),
  B('scarborough', 'Thymefinch', 'Fly “Scarborough Fair”', '#7d8f5a', '#5b2a86', '#d9d3a0', '#e4a3b4', 12, 1, 0.88, 'Smells faintly of parsley.'),
  B('greensleeves', 'Lady Sleeve', 'Fly “Greensleeves”', '#1b5b52', '#c4d9a9', '#d6b24a', '#0e3a3a', 13, 2, 1.04, 'Sways before it turns.'),
  B('sakura', 'Petaltail', 'Fly “Sakura”', '#ffd3dc', '#e36c8f', '#fff6ee', '#5a2b3c', 0, 2, 0.94, 'Drops one feather each spring.'),
  B('ribbon', 'Sunburst', 'Fill all five stripes of your ribbon', '#ffb52e', '#e6403f', '#fff0a8', '#f47b36', 13, 2, 1.05, 'Wakes the sun up.'),
  B('gold', 'Goldwing', 'Win a gold record', '#e8b923', '#fff3c4', '#b07a10', '#fff3c4', 12, 3, 1.12, 'Knows what it is worth.'),
  B('run', 'Skyrunner', 'Reach 1,000 metres in Sky Run', '#17245a', '#1f9c90', '#fccf4a', '#e6403f', 11, 3, 0.92, 'Has never once looked down.'),
  B('week', 'Seven-Day Swift', 'Sing on seven different days', '#c2356f', '#fccf4a', '#1f9c90', '#2b5f9e', 11, 2, 0.9, 'Rests twice a week, like you.'),
  B('range', 'Stretchneck', 'Grow your range by two notes', '#6a3478', '#f58b72', '#fbbd7d', '#1f9c90', 12, 1, 1.14, 'Two notes taller than last month.'),
  B('hour', 'Old Marathon', 'Sing for one hour in all', '#4d647a', '#f58a2c', '#dfe6ee', '#e6403f', 0, 2, 1.1, 'Started slowly.'),
  B('loop', 'Loopling', 'Make a loop with three birds', '#2f8f9e', '#f28bb0', '#fccf4a', '#5b2a86', 13, 1, 0.8, 'Goes round. Goes round. Goes round.'),
];
export const birdById = Object.fromEntries(BIRDS.map((b) => [b.id, b]));
// ribbons you can wear; each opens at a level
export const RIBBONS = [
  { name: 'Classic', level: 1, c: ['#e6403f', '#f58a2c', '#fbc740', '#1f9c90', '#2b5f9e'] },
  { name: 'Sherbet', level: 3, c: ['#ff7a93', '#ffb38a', '#fff0b8', '#a8e0c8', '#8fb8f0'] },
  { name: 'Lagoon', level: 5, c: ['#0d3b66', '#14746f', '#2fa39a', '#9fd8bf', '#fff1d3'] },
  { name: 'Ember', level: 7, c: ['#2a0a18', '#7a1130', '#d6322c', '#ff8a1f', '#ffe08a'] },
  { name: 'Piano', level: 9, c: ['#1b1420', '#fff6e6', '#1b1420', '#fff6e6', '#e6403f'] },
  { name: 'Gold record', level: 12, c: ['#8a5a08', '#d99b16', '#ffe07a', '#fff7d0', '#d99b16'] },
];
