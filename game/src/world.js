// world.js — the game's memory: state, inventory, the puzzle chain and the
// dialogue engine. The painter reads this state; input writes to it.

import { HOTSPOTS, ITEMS, DIALOGUE, HINTS } from './config.js';

// A fresh game: the storm, the dry lantern, a locked chest, two objects.
export function newGame() {
  return {
    started: false,
    lit: false,
    chestOpen: false,
    hasOil: false,
    talkedRadio: false,
    sawWindow: false,
    won: false,
    selectedItem: null,
    inventory: ['key', 'letter'],
    dialogue: [],
    dialogueIndex: 0,
    hint: HINTS.start,
    log: [],
  };
}

export function itemOf(id) {
  return ITEMS[id] || null;
}

export function hotspotAt(state, x, y) {
  for (const hs of HOTSPOTS) {
    const r = hs.rect;
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return hs;
  }
  return null;
}

// Say a list of dialogue lines: replaces the box content, starts at line 0.
export function say(state, key) {
  const lines = DIALOGUE[key] || [];
  state.dialogue = lines.slice();
  state.dialogueIndex = 0;
  state.log.push({ type: 'say', key });
  return lines[0] || null;
}

export function currentLine(state) {
  if (!state.dialogue.length) return null;
  return state.dialogue[Math.min(state.dialogueIndex, state.dialogue.length - 1)];
}

// Advance the dialogue box; returns the next line, or null when it ends.
export function advanceDialogue(state) {
  if (!state.dialogue.length) return null;
  state.dialogueIndex += 1;
  if (state.dialogueIndex >= state.dialogue.length) {
    state.dialogue = [];
    state.dialogueIndex = 0;
    return null;
  }
  return state.dialogue[state.dialogueIndex];
}

function takeItem(state, id) {
  if (!state.inventory.includes(id)) {
    state.inventory.push(id);
    state.log.push({ type: 'take', item: id });
  }
}

function removeItem(state, id) {
  state.inventory = state.inventory.filter((i) => i !== id);
  state.log.push({ type: 'use', item: id });
}

function refreshHint(state) {
  if (state.won) state.hint = HINTS.done;
  else if (state.lit) state.hint = HINTS.lit;
  else if (state.hasOil) state.hint = HINTS.needOil;
  else if (state.chestOpen) state.hint = HINTS.needOil;
  else state.hint = HINTS.start;
}

// Use an inventory item on a hotspot. Returns a dialogue key to say.
export function useItemOn(state, itemId, hotspotId) {
  if (itemId === 'key' && hotspotId === 'chest' && !state.chestOpen) {
    state.chestOpen = true;
    removeItem(state, 'key');
    takeItem(state, 'oil');
    state.hasOil = true;
    refreshHint(state);
    return 'chestOpened';
  }
  if (itemId === 'oil' && hotspotId === 'lantern' && !state.lit) {
    state.lit = true;
    removeItem(state, 'oil');
    refreshHint(state);
    return 'oilUsed';
  }
  if (itemId === 'letter') return 'letterRead';
  if (itemId === 'key') return 'keyLook';
  return null;
}

// Click a hotspot with no item selected. Returns a dialogue key to say.
export function clickHotspot(state, hotspotId) {
  state.log.push({ type: 'click', hotspot: hotspotId });
  if (hotspotId === 'lantern') {
    if (state.lit) return 'lanternLit';
    return 'lanternDry';
  }
  if (hotspotId === 'radio') {
    state.talkedRadio = true;
    if (state.lit) return 'radioAfter';
    return 'radioFirst';
  }
  if (hotspotId === 'window') {
    state.sawWindow = true;
    if (state.lit && !state.won) {
      state.won = true;
      refreshHint(state);
      return 'windowSafe';
    }
    if (state.won) return 'windowSafe';
    return 'windowStorm';
  }
  if (hotspotId === 'chest') {
    if (state.chestOpen) return 'chestOpened';
    return 'chestLocked';
  }
  return null;
}

// The ending lines, said once the boat is safe.
export function maybeEnding(state) {
  if (state.won && state.dialogue.length === 0) {
    say(state, 'ending');
    return true;
  }
  return false;
}

// One-line summary of where the player stands, for the HUD hint.
export function progressText(state) {
  if (state.won) return 'The boat is safe. The light burns on.';
  if (state.lit) return 'The lantern burns. Look out the window.';
  if (state.hasOil) return 'Oil in hand. The lantern is waiting.';
  if (state.chestOpen) return 'The chest is open. Take the oil.';
  if (state.talkedRadio) return 'The boat needs the light. The lantern is dry.';
  return 'A stormy night. Someone out there needs the light.';
}
