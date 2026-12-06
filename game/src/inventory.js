// The Keeper's Lamp — the inventory strip: two objects, always visible,
// drawn as little icons with names. Click one to hold it, click again to put it down.

import { ITEMS } from './state.js';

export const STRIP = { x: 0, y: 720, w: 1280, h: 80 };
export const SLOTS = [
  { x: 40, y: 728, w: 190, h: 64 },
  { x: 240, y: 728, w: 190, h: 64 },
];

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawOilCan(ctx, x, y) {
  ctx.fillStyle = '#c9973f';
  roundRect(ctx, x, y + 8, 30, 34, 5);
  ctx.fill();
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(x + 24, y + 2, 16, 10);
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 6);
  ctx.lineTo(x + 44, y - 6);
  ctx.lineTo(x + 46, y + 2);
  ctx.lineTo(x + 34, y + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5c4520';
  ctx.fillRect(x + 4, y + 20, 22, 4);
}

function drawBread(ctx, x, y) {
  ctx.fillStyle = '#d9a55c';
  ctx.beginPath();
  ctx.ellipse(x + 18, y + 22, 20, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b57e35';
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 14);
  ctx.lineTo(x + 12, y + 22);
  ctx.lineTo(x + 6, y + 30);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 10);
  ctx.lineTo(x + 24, y + 20);
  ctx.lineTo(x + 16, y + 28);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 14);
  ctx.lineTo(x + 34, y + 24);
  ctx.lineTo(x + 28, y + 30);
  ctx.closePath();
  ctx.fill();
}

function drawFlint(ctx, x, y) {
  ctx.fillStyle = '#6f7076';
  ctx.beginPath();
  ctx.moveTo(x + 6, y + 34);
  ctx.lineTo(x + 14, y + 8);
  ctx.lineTo(x + 30, y + 4);
  ctx.lineTo(x + 38, y + 22);
  ctx.lineTo(x + 28, y + 38);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.moveTo(x + 34, y - 2);
  ctx.lineTo(x + 37, y + 6);
  ctx.lineTo(x + 44, y + 6);
  ctx.lineTo(x + 38, y + 11);
  ctx.lineTo(x + 41, y + 18);
  ctx.lineTo(x + 34, y + 12);
  ctx.lineTo(x + 28, y + 12);
  ctx.lineTo(x + 33, y + 6);
  ctx.lineTo(x + 30, y + 1);
  ctx.closePath();
  ctx.fill();
}

const ICONS = { oil: drawOilCan, bread: drawBread, flint: drawFlint };

/** The inventory strip: dark wood, two slots, icons + names, selected in amber. */
export function drawInventory(ctx, state) {
  ctx.fillStyle = '#241708';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = 'rgba(255,220,160,0.1)';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 2);
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'bold 13px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TAS MIRA', 460, STRIP.y + 40);
  state.inventory.forEach((id, i) => {
    const slot = SLOTS[i];
    const item = ITEMS[id];
    const selected = state.selected === id;
    ctx.fillStyle = selected ? '#4a3315' : '#33240f';
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffcd6e' : '#6b4c26';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    ICONS[id](ctx, slot.x + 10, slot.y + 12);
    ctx.fillStyle = selected ? '#ffdf9e' : '#f2e6c8';
    ctx.font = 'bold 16px Georgia, "Times New Roman", serif';
    ctx.fillText(item.name, slot.x + 56, slot.y + 33);
    ctx.fillStyle = '#a98f5f';
    ctx.font = '12px Georgia, "Times New Roman", serif';
    ctx.fillText(selected ? 'dipakai' : 'klik untuk memilih', slot.x + 56, slot.y + 50);
  });
  ctx.fillStyle = '#a98f5f';
  ctx.font = '13px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'right';
  ctx.fillText('Klik hotspot untuk berjalan ke sana — 1 / 2 pilih benda — M suara', 1240, STRIP.y + 40);
}

/** Which inventory slot (if any) the point is over. */
export function slotAt(state, x, y) {
  for (let i = 0; i < state.inventory.length; i++) {
    const s = SLOTS[i];
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return state.inventory[i];
  }
  return null;
}
