// main.js — boots The Keeper's Lantern: wires the canvas, the dialogue box,
// the inventory strip and the cursor label, then runs the render loop.

import { CANVAS_W, CANVAS_H, HOTSPOTS, ITEMS } from './config.js';
import { drawScene } from './paint.js';
import {
  newGame,
  say,
  currentLine,
  advanceDialogue,
  clickHotspot,
  useItemOn,
  maybeEnding,
  progressText,
} from './world.js';
import { bindInput } from './input.js';
import { sound } from './sound.js';
import { applyShot, shotFromUrl } from './shots.js';

const canvas = document.getElementById('scene');
canvas.width = CANVAS_W;
canvas.height = CANVAS_H;
const dialogueEl = document.getElementById('dialogue');
const dialogueWhoEl = document.getElementById('dialogue-who');
const dialogueTextEl = document.getElementById('dialogue-text');
const dialogueHintEl = document.getElementById('dialogue-hint');
const inventoryEl = document.getElementById('inventory');
const cursorEl = document.getElementById('cursor-label');
const progressEl = document.getElementById('progress');
const titleEl = document.getElementById('title-card');

const ctx = canvas.getContext('2d');
const state = newGame();
let hoveredId = null;

function renderDialogue() {
  const line = currentLine(state);
  if (line) {
    dialogueEl.classList.remove('empty');
    dialogueWhoEl.textContent = line.who;
    dialogueTextEl.textContent = line.text;
    dialogueHintEl.textContent = state.dialogue.length > 1 ? 'Click to continue ▸' : 'Click anywhere to continue';
  } else {
    dialogueEl.classList.add('empty');
    dialogueWhoEl.textContent = 'Mira';
    dialogueTextEl.textContent = progressText(state);
    dialogueHintEl.textContent = state.hint;
  }
}

function renderInventory() {
  inventoryEl.innerHTML = '';
  for (const id of state.inventory) {
    const item = ITEMS[id];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'item' + (state.selectedItem === id ? ' selected' : '');
    button.setAttribute('data-item', id);
    button.setAttribute('title', item.blurb);
    button.innerHTML =
      '<span class="item-icon" aria-hidden="true">' +
      (id === 'key' ? '🗝' : id === 'letter' ? '✉' : '🛢') +
      '</span><span class="item-name">' +
      item.name +
      '</span>';
    inventoryEl.appendChild(button);
  }
  const slots = 3 - state.inventory.length;
  for (let i = 0; i < slots; i++) {
    const empty = document.createElement('span');
    empty.className = 'item empty';
    empty.innerHTML = '<span class="item-icon" aria-hidden="true">·</span><span class="item-name">Empty</span>';
    inventoryEl.appendChild(empty);
  }
}

function renderProgress() {
  progressEl.textContent = progressText(state);
}

function renderAll() {
  renderDialogue();
  renderInventory();
  renderProgress();
}

function onHotspot(hotspot, selectedItem) {
  if (selectedItem) {
    const key = useItemOn(state, selectedItem, hotspot.id);
    state.selectedItem = null;
    if (key) {
      if (key === 'chestOpened') sound.unlock();
      else if (key === 'oilUsed') sound.light();
      else sound.click();
      say(state, key);
    } else {
      sound.click();
      say(state, 'noFit');
    }
    renderAll();
    return;
  }
  sound.click();
  const key = clickHotspot(state, hotspot.id);
  if (hotspot.id === 'radio') sound.radio();
  if (key) say(state, key);
  if (state.won) sound.win();
  renderAll();
}

function onDialogueAdvance() {
  const next = advanceDialogue(state);
  if (next) sound.click();
  if (!state.dialogue.length) maybeEnding(state);
  renderAll();
}

function onSelectItem(next) {
  state.selectedItem = next;
  if (next) sound.pickup();
  renderAll();
}

bindInput(canvas, inventoryEl, state, {
  onHover(hs) {
    hoveredId = hs ? hs.id : null;
  },
  onCursorLabel(label) {
    cursorEl.textContent = label;
  },
  onHotspot,
  onDialogueAdvance,
  onSelectItem,
});

// Title card: shown until the first click, then it fades away.
titleEl.addEventListener('click', () => {
  titleEl.classList.add('hidden');
  state.started = true;
  if (!state.dialogue.length) say(state, 'intro');
  renderAll();
});

// Screenshot presets (?shot=1..4) hide the title card and set the scene.
const shot = shotFromUrl();
if (shot) {
  titleEl.classList.add('hidden');
  state.started = true;
  applyShot(state, shot);
}

renderAll();

// Render loop: the sea rolls, the rain falls, the lantern flickers.
let start = null;
function frame(now) {
  if (start === null) start = now;
  const time = now - start;
  drawScene(ctx, {
    time,
    lit: state.lit,
    chestOpen: state.chestOpen,
    hoveredId,
    hotspots: HOTSPOTS,
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
