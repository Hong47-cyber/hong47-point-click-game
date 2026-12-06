// The Keeper's Lamp — game state: one object every module reads and writes.
// Flags are the NPC's memory: the gull, the logbook and the storm all remember
// what Mira already did, so the scene can be re-read after every step.

export const ITEMS = {
  oil: { id: 'oil', name: 'Minyak', hint: 'Minyak pelumas untuk besi berkarat.' },
  bread: { id: 'bread', name: 'Roti', hint: 'Roti hangat, masih mengepul.' },
  flint: { id: 'flint', name: 'Batu Api', hint: 'Batu api camar — percikan terakhir.' },
};

export function createState() {
  return {
    // Puzzle flags (the story's progress).
    flags: { crankOiled: false, gullFed: false, lampLit: false, logOpen: false, won: false },
    // Inventory: the strip always holds two objects.
    inventory: ['oil', 'bread'],
    selected: null,
    // Mira walks the floor line (feet at y = 640), starting in open floor.
    mira: { x: 420, y: 640, targetX: 420, walking: false, dir: 1, step: 0 },
    // The dialogue line the player always sees.
    dialogue: 'Badai datang. Lampunya harus menyala malam ini.',
    // The keeper's log grows as the story moves.
    log: [
      'Malam ini badai tiba. Lampu besar harus menyala, atau kapal-kapal di teluk buta arah.',
      'Engkol rumah lampu berkarat. Tanpa minyak, ia tidak mau berputar.',
    ],
    // Animation clock (ms) and storm strength (0..1, grows with progress).
    time: 0,
    storm: 0.25,
    hover: null,
    hoverLabel: '',
    muted: false,
    // Staged screenshots freeze the clock so a frame is stable.
    frozenTime: null,
  };
}

/** Storm strength from progress: the sea gets rougher as Mira gets closer. */
export function stormLevel(state) {
  const done = (state.flags.crankOiled ? 1 : 0) + (state.flags.gullFed ? 1 : 0) + (state.flags.lampLit ? 1 : 0);
  return 0.25 + done * 0.25;
}

/** Replace one inventory item with another, keeping two objects in the strip. */
export function swapItem(state, fromId, toId) {
  const at = state.inventory.indexOf(fromId);
  if (at >= 0) state.inventory[at] = toId;
  if (state.selected === fromId) state.selected = null;
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}
