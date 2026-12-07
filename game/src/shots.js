// shots.js — screenshot presets for The Keeper's Lantern. Opening the game
// with ?shot=1..4 jumps it to a fixed, readable moment, so each screenshot
// is a real render of the game's own code at a chosen beat of the story.
// No randomness is involved: the same shot always shows the same scene.

import { say } from './world.js';

// Apply one preset to a fresh game state. Returns the dialogue key it set,
// or null when the shot number is unknown.
export function applyShot(state, shot) {
  if (shot === 1) {
    // Opening: the storm, Mira, the three hotspots glowing, intro dialogue.
    say(state, 'intro');
    return 'intro';
  }
  if (shot === 2) {
    // The radio: Mira talking to the captain of the lost boat.
    state.talkedRadio = true;
    say(state, 'radioFirst');
    return 'radioFirst';
  }
  if (shot === 3) {
    // The chest, just opened: the oil flask is now in the inventory.
    state.talkedRadio = true;
    state.chestOpen = true;
    state.hasOil = true;
    state.inventory = ['letter', 'oil'];
    say(state, 'chestOpened');
    return 'chestOpened';
  }
  if (shot === 4) {
    // The ending: the lantern burns, the boat is safe, warm light everywhere.
    state.talkedRadio = true;
    state.chestOpen = true;
    state.lit = true;
    state.won = true;
    state.inventory = ['letter'];
    say(state, 'ending');
    return 'ending';
  }
  return null;
}

// Read ?shot=N from the page URL. Returns 0 when there is none.
export function shotFromUrl() {
  try {
    const n = Number(new URLSearchParams(window.location.search).get('shot'));
    return Number.isInteger(n) && n >= 1 && n <= 4 ? n : 0;
  } catch {
    return 0;
  }
}
