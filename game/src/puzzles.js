// The Keeper's Lamp — the puzzle engine: what happens when Mira reaches
// a hotspot. Every puzzle is solved from the story, never by combining
// everything with everything: oil for rust, bread for hunger, flint for fire.

import { LINES, LOG_ENTRIES } from './dialogue.js';
import { hasItem, swapItem } from './state.js';
import { sfx } from './audio.js';

function addLog(state, entry) {
  if (!state.log.includes(entry)) state.log.push(entry);
}

/** Run a hotspot's action (called after Mira walks there). Returns the line said. */
export function act(state, id) {
  const f = state.flags;
  let line = '';
  if (id === 'crank') {
    if (!f.crankOiled) {
      if (state.selected === 'oil') {
        f.crankOiled = true;
        line = LINES.crankOiled;
        addLog(state, LOG_ENTRIES.crankOiled);
        sfx.creak();
      } else if (state.selected) {
        line = LINES.crankNoOil;
      } else {
        line = LINES.crankRusty;
      }
    } else {
      line = LINES.crankDone;
    }
  } else if (id === 'gull') {
    if (!f.gullFed) {
      if (state.selected === 'bread') {
        f.gullFed = true;
        swapItem(state, 'bread', 'flint');
        line = LINES.gullFed;
        addLog(state, LOG_ENTRIES.gullFed);
        sfx.chirp();
      } else if (state.selected) {
        line = LINES.gullNoBread;
      } else {
        line = LINES.gullHungry;
      }
    } else {
      line = LINES.gullDone;
      sfx.chirp();
    }
  } else if (id === 'lamp') {
    if (f.lampLit) {
      line = LINES.lampDone;
    } else if (!f.crankOiled) {
      line = LINES.lampShut;
    } else if (!hasItem(state, 'flint')) {
      line = LINES.lampNoFlint;
    } else if (state.selected === 'flint') {
      f.lampLit = true;
      f.won = true;
      line = LINES.lampLit;
      addLog(state, LOG_ENTRIES.lampLit);
      sfx.spark();
      sfx.chime();
    } else {
      line = LINES.lampNoFlint;
    }
  } else if (id === 'logbook') {
    f.logOpen = !f.logOpen;
    line = f.logOpen ? LINES.logOpen : LINES.walking;
  }
  state.dialogue = line;
  state.selected = null;
  return line;
}

/** The verb the cursor shows for a hotspot in the current state. */
export function verbFor(state, id) {
  if (id === 'lamp') return state.flags.lampLit ? 'Lihat' : 'Nyalakan';
  if (id === 'gull') return state.flags.gullFed ? 'Bicara' : 'Beri makan';
  if (id === 'crank') return state.flags.crankOiled ? 'Lihat' : 'Minyaki';
  if (id === 'logbook') return 'Baca';
  return 'Lihat';
}
