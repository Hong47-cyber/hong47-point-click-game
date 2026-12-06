// The Keeper's Lamp — boot: canvas setup, the game loop, mouse + keyboard,
// the dialogue bar, the logbook overlay and the win banner.
// Mira walks to wherever the player clicks, then the hotspot answers at once.

import { createState, stormLevel } from './state.js';
import { drawScene } from './scene.js';
import { drawMira } from './character.js';
import { HOTSPOTS, hotspotAt, drawHotspotOverlays } from './hotspots.js';
import { drawInventory, slotAt } from './inventory.js';
import { act } from './puzzles.js';
import { logPages } from './dialogue.js';
import { sfx } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();
let pending = null;
let last = performance.now();

const WALK_SPEED = 260;

function clock() {
  return state.frozenTime !== null ? state.frozenTime : state.time;
}

function walkTo(x, id) {
  const m = state.mira;
  m.targetX = Math.max(60, Math.min(1220, x));
  m.dir = m.targetX >= m.x ? 1 : -1;
  m.walking = true;
  pending = id ? { id } : null;
}

function teleport(x) {
  const m = state.mira;
  m.x = x;
  m.targetX = x;
  m.walking = false;
  m.dir = 1;
  pending = null;
}

function update(dt) {
  if (state.frozenTime === null) state.time += dt;
  state.storm = stormLevel(state);
  const m = state.mira;
  if (m.walking) {
    const dx = m.targetX - m.x;
    const step = WALK_SPEED * (dt / 1000);
    if (Math.abs(dx) <= step) {
      m.x = m.targetX;
      m.walking = false;
      if (pending) {
        const id = pending.id;
        pending = null;
        act(state, id);
      }
    } else {
      m.x += Math.sign(dx) * step;
      m.step += dt * 0.02;
      if (Math.random() < dt / 450) sfx.step();
    }
  }
}

function wrapLines(text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

function drawDialogueBar() {
  ctx.fillStyle = '#1a120a';
  ctx.fillRect(0, 648, 1280, 72);
  ctx.fillStyle = 'rgba(255,220,160,0.12)';
  ctx.fillRect(0, 648, 1280, 2);
  ctx.font = '21px Georgia, "Times New Roman", serif';
  ctx.fillStyle = '#f2e6c8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const lines = wrapLines(`» ${state.dialogue}`, 1200);
  lines.forEach((l, i) => ctx.fillText(l, 40, 676 + i * 26));
}

function drawLogbook() {
  ctx.fillStyle = 'rgba(10,6,2,0.72)';
  ctx.fillRect(0, 0, 1280, 800);
  const x = 340;
  const y = 110;
  const w = 600;
  const h = 480;
  ctx.fillStyle = '#efe3c2';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#3a2810';
  ctx.font = 'bold 22px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.fillText('BUKU CATATAN PENJAGA', x + w / 2, y + 36);
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 40, y + 52);
  ctx.lineTo(x + w - 40, y + 52);
  ctx.stroke();
  ctx.font = '17px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  let cy = y + 66;
  for (const page of logPages(state)) {
    const lines = wrapLines(page, w - 80);
    for (const l of lines) {
      ctx.fillStyle = '#3a2810';
      ctx.fillText(l, x + 40, cy);
      cy += 24;
    }
    cy += 10;
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6b4c26';
  ctx.font = '15px Georgia, "Times New Roman", serif';
  ctx.fillText('Esc / klik untuk menutup', x + w / 2, y + h - 28);
}

function drawWinBanner() {
  // A centered panel over empty wall: it proves the win without hiding
  // the gull, the lamp or Mira.
  ctx.fillStyle = 'rgba(20,12,2,0.72)';
  ctx.beginPath();
  ctx.moveTo(482, 290);
  ctx.lineTo(878, 290);
  ctx.quadraticCurveTo(890, 290, 890, 302);
  ctx.lineTo(890, 374);
  ctx.quadraticCurveTo(890, 386, 878, 386);
  ctx.lineTo(482, 386);
  ctx.quadraticCurveTo(470, 386, 470, 374);
  ctx.lineTo(470, 302);
  ctx.quadraticCurveTo(470, 290, 482, 290);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 34px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CAHAYA MENYALA', 680, 322);
  ctx.fillStyle = '#f2e6c8';
  ctx.font = '17px Georgia, "Times New Roman", serif';
  ctx.fillText('Lampu menyala. Badai boleh datang.', 680, 358);
  ctx.fillStyle = '#c9a86a';
  ctx.font = '14px Georgia, "Times New Roman", serif';
  ctx.fillText('Klik di mana saja untuk bermain lagi', 680, 420);
}

function draw() {
  const t = clock();
  drawScene(ctx, state, t);
  drawMira(ctx, state, t);
  drawHotspotOverlays(ctx, state, t);
  drawDialogueBar();
  drawInventory(ctx, state);
  if (state.flags.logOpen) drawLogbook();
  if (state.flags.won) drawWinBanner();
}

function loop(now) {
  const dt = Math.min(50, now - last);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

function canvasPoint(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * 1280,
    y: ((e.clientY - rect.top) / rect.height) * 800,
  };
}

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPoint(e);
  state.mouse = p;
  const h = hotspotAt(p.x, p.y);
  state.hover = h ? h.id : null;
  canvas.style.cursor = h || slotAt(state, p.x, p.y) ? 'pointer' : 'default';
});

canvas.addEventListener('click', (e) => {
  const p = canvasPoint(e);
  if (state.flags.won) {
    const fresh = createState();
    Object.assign(state, fresh);
    state.frozenTime = null;
    return;
  }
  if (state.flags.logOpen) {
    state.flags.logOpen = false;
    return;
  }
  const item = slotAt(state, p.x, p.y);
  if (item) {
    state.selected = state.selected === item ? null : item;
    sfx.click();
    return;
  }
  const h = hotspotAt(p.x, p.y);
  if (h) {
    sfx.click();
    walkTo(h.standX, h.id);
    return;
  }
  walkTo(p.x, null);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') state.flags.logOpen = false;
  if (e.key === 'm' || e.key === 'M') {
    state.muted = !state.muted;
    sfx.setMuted(state.muted);
  }
  if (e.key === '1' && state.inventory[0]) state.selected = state.selected === state.inventory[0] ? null : state.inventory[0];
  if (e.key === '2' && state.inventory[1]) state.selected = state.selected === state.inventory[1] ? null : state.inventory[1];
});

// The self-test plays the whole story through the same actions a click runs.
function selfTest() {
  const checks = [];
  const s = createState();
  checks.push(['fresh', !s.flags.crankOiled && !s.flags.gullFed && !s.flags.lampLit && s.inventory.includes('oil') && s.inventory.includes('bread')]);
  act(s, 'crank');
  checks.push(['crank needs oil', !s.flags.crankOiled]);
  s.selected = 'oil';
  act(s, 'crank');
  checks.push(['oil turns crank', s.flags.crankOiled]);
  act(s, 'lamp');
  checks.push(['lamp blocked without flint', !s.flags.lampLit]);
  s.selected = 'bread';
  act(s, 'gull');
  checks.push(['bread feeds gull, flint gained', s.flags.gullFed && s.inventory.includes('flint') && !s.inventory.includes('bread')]);
  s.selected = 'flint';
  act(s, 'lamp');
  checks.push(['flint lights lamp', s.flags.lampLit && s.flags.won]);
  act(s, 'crank');
  checks.push(['crank stays oiled', s.flags.crankOiled]);
  const failed = checks.filter((c) => !c[1]).map((c) => c[0]);
  document.title = failed.length === 0 ? `SELFTEST PASS ${checks.length}/${checks.length}` : `SELFTEST FAIL: ${failed.join(', ')}`;
}

const params = new URLSearchParams(location.search);
if (params.get('selftest') === '1') selfTest();
const shot = params.get('shot');
if (shot) stageShot(shot, { state, teleport, act: (id) => act(state, id) });

requestAnimationFrame(loop);
