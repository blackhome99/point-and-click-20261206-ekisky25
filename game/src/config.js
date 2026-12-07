// config.js — data for The Keeper's Lantern: scene layout, hotspots, dialogue,
// items and the puzzle chain. No logic here, only the facts the game reads.

export const CANVAS_W = 1280;
export const CANVAS_H = 720;

export const GAME_TITLE = "The Keeper's Lantern";
export const GAME_SUBTITLE = 'a point-and-click tale of one stormy night';

// Hotspots: rectangles in canvas coordinates. Each has an id, a label shown
// on hover, a short "look" line, and the verb the cursor shows.
export const HOTSPOTS = [
  {
    id: 'lantern',
    label: 'Brass lantern',
    verb: 'Light',
    rect: { x: 545, y: 300, w: 130, h: 150 },
    look: 'The brass lantern. Grandfather polished it every Sunday. Its wick is dry as bone.',
  },
  {
    id: 'radio',
    label: 'Old radio',
    verb: 'Talk',
    rect: { x: 150, y: 250, w: 150, h: 120 },
    look: 'The old radio crackles. The captain of the lost boat is on the other end.',
  },
  {
    id: 'window',
    label: 'Round window',
    verb: 'Look',
    rect: { x: 830, y: 110, w: 330, h: 330 },
    look: 'Through the round window: the storm sea, and far away, one faint lamp on the water.',
  },
  {
    id: 'chest',
    label: 'Sea chest',
    verb: 'Open',
    rect: { x: 880, y: 540, w: 260, h: 130 },
    look: 'Grandfather\u2019s sea chest. Iron bands, salt stains, and a brass lock.',
  },
];

// Inventory items. The strip starts with the key and the letter.
export const ITEMS = {
  key: {
    id: 'key',
    name: 'Brass key',
    blurb: 'Heavy, warm from Mira\u2019s pocket. It opens the sea chest.',
  },
  letter: {
    id: 'letter',
    name: 'Folded letter',
    blurb: 'Grandfather\u2019s handwriting: \u201cThe light is a promise, Mira. Keep it.\u201d',
  },
  oil: {
    id: 'oil',
    name: 'Oil flask',
    blurb: 'Lamp oil, from the sea chest. Just enough for one long night.',
  },
};

// Dialogue script. Lines are shown one at a time in the dialogue box.
// `once` lines only play the first time; `after` lines replace them later,
// so the radio captain remembers what Mira has done.
export const DIALOGUE = {
  intro: [
    { who: 'Mira', text: 'The storm came in fast tonight. Somewhere out there, a fishing boat is lost.' },
    { who: 'Mira', text: 'Grandfather always said: the light is a promise. Tonight, I have to keep it.' },
  ],
  lanternDry: [
    { who: 'Mira', text: 'The lantern is ready — but the wick is dry. I need oil before it will burn.' },
  ],
  lanternLit: [
    { who: 'Mira', text: 'There. The flame catches. Warm light fills the whole cottage.' },
  ],
  radioFirst: [
    { who: 'Radio', text: '— Keeper\u2019s cottage, do you hear me? This is the boat Sinar. We are near the rocks!' },
    { who: 'Mira', text: 'I hear you, Sinar. Hold on. I will light the great lantern for you.' },
    { who: 'Radio', text: '— Hurry, keeper. The rocks are close, and our lamp is almost out.' },
  ],
  radioAfter: [
    { who: 'Radio', text: '— Keeper! We see your light! It is bright as the sun. We are turning for home.' },
    { who: 'Mira', text: 'Good. Follow the light, Sinar. I will keep it burning all night.' },
  ],
  windowStorm: [
    { who: 'Mira', text: 'Waves as tall as houses. And there — a tiny lamp, far away, bobbing on the water.' },
  ],
  windowSafe: [
    { who: 'Mira', text: 'The boat is turning. Its lamp grows smaller, safer, heading home.' },
  ],
  chestLocked: [
    { who: 'Mira', text: 'Locked. The brass key in my pocket should fit this lock.' },
  ],
  chestOpened: [
    { who: 'Mira', text: 'The chest opens. Inside: a flask of lamp oil, and grandfather\u2019s old cap.' },
  ],
  oilUsed: [
    { who: 'Mira', text: 'I fill the lantern with oil. One strike of the match — and the night turns to gold.' },
  ],
  letterRead: [
    { who: 'Letter', text: '\u201cThe light is a promise, Mira. Keep it, and no boat will ever be lost on your watch.\u201d' },
  ],
  keyLook: [
    { who: 'Mira', text: 'The brass key. It has opened grandfather\u2019s chest a hundred times.' },
  ],
  noFit: [
    { who: 'Mira', text: 'That does not fit here. The story wants something else.' },
  ],
  ending: [
    { who: 'Mira', text: 'The light is lit. The boat is safe. Somewhere, grandfather is smiling.' },
    { who: 'Narrator', text: 'The Keeper\u2019s Lantern — thank you for playing.' },
  ],
};

// Hint shown when the player idles, pointing at the next step.
export const HINTS = {
  start: 'The radio is crackling. Maybe someone out there needs help.',
  needOil: 'The lantern needs oil. Grandfather kept his oil in the sea chest.',
  needKey: 'The chest is locked. Something in my pocket might open it.',
  lit: 'The lantern burns! Look out the window.',
  done: 'The boat is safe. The night is yours.',
};
