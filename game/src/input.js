// input.js — mouse and keyboard for The Keeper's Lantern. The pointer is the
// whole game: hover a hotspot and the cursor says what it will do; click and
// the world answers at once. Inventory items can be picked up, then used on
// a hotspot.

import { hotspotAt } from './world.js';

// Convert a pointer event on the canvas to canvas coordinates.
export function toCanvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

// The cursor label for a hotspot, or the default when hovering nothing.
export function cursorFor(state, hotspot) {
  if (state.selectedItem) {
    const item = state.inventory.includes(state.selectedItem) ? state.selectedItem : null;
    if (item && hotspot) return `Use ${item} on ${hotspot.label}`;
    if (item) return `Use ${item}…`;
    return 'Look';
  }
  if (hotspot) return `${hotspot.verb}: ${hotspot.label}`;
  return 'Look';
}

// Wire the canvas and the inventory strip. `hooks` carries what input may
// call: onHover(hotspot|null), onHotspot(hotspot, selectedItem|null),
// onDialogueAdvance(), onSelectItem(itemId|null).
export function bindInput(canvas, inventoryEl, state, hooks) {
  let hovered = null;

  function updateHover(point) {
    const hs = hotspotAt(state, point.x, point.y);
    if ((hs && hs.id) !== (hovered && hovered.id)) {
      hovered = hs;
      hooks.onHover(hs);
    }
    canvas.style.cursor = hs || state.selectedItem ? 'pointer' : 'default';
    const label = cursorFor(state, hs);
    hooks.onCursorLabel(label);
    return hs;
  }

  canvas.addEventListener('pointermove', (event) => {
    updateHover(toCanvasPoint(canvas, event));
  });

  canvas.addEventListener('pointerleave', () => {
    hovered = null;
    hooks.onHover(null);
    hooks.onCursorLabel('Look');
  });

  canvas.addEventListener('click', (event) => {
    const point = toCanvasPoint(canvas, event);
    const hs = hotspotAt(state, point.x, point.y);
    if (hs) {
      hooks.onHotspot(hs, state.selectedItem);
      return;
    }
    // Clicking empty space advances the dialogue, like turning a page.
    hooks.onDialogueAdvance();
  });

  // The inventory strip: click an item to pick it up, click again to put it down.
  inventoryEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-item]');
    if (!button) return;
    const id = button.getAttribute('data-item');
    const next = state.selectedItem === id ? null : id;
    hooks.onSelectItem(next);
  });

  // Keyboard: Escape puts the held item down; Space or Enter advances dialogue.
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.selectedItem) {
      hooks.onSelectItem(null);
    }
    if ((event.key === ' ' || event.key === 'Enter') && state.dialogue.length) {
      event.preventDefault();
      hooks.onDialogueAdvance();
    }
  });

  return {
    get hovered() {
      return hovered;
    },
  };
}
