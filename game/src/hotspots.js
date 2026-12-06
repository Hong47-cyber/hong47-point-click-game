// The Keeper's Lamp — the four hotspots: what can be clicked, where Mira
// stands to use it, and the ring + label that makes each one look usable.

export const HOTSPOTS = [
  {
    id: 'lamp',
    name: 'Lampu Besar',
    rect: { x: 600, y: 60, w: 200, h: 240 },
    standX: 700,
    ring: { x: 700, y: 175, r: 92 },
    verb: 'Nyalakan',
  },
  {
    id: 'gull',
    name: 'Camar',
    rect: { x: 355, y: 330, w: 120, h: 80 },
    standX: 430,
    ring: { x: 415, y: 378, r: 52 },
    verb: 'Bicara',
  },
  {
    id: 'crank',
    name: 'Engkol',
    rect: { x: 995, y: 395, w: 170, h: 170 },
    standX: 990,
    ring: { x: 1080, y: 470, r: 86 },
    verb: 'Putar',
  },
  {
    id: 'logbook',
    name: 'Buku Catatan',
    rect: { x: 60, y: 540, w: 240, h: 100 },
    standX: 360,
    ring: { x: 180, y: 585, r: 74 },
    verb: 'Baca',
  },
];

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const r = h.rect;
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return h;
  }
  return null;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawChip(ctx, cx, y, text, hot) {
  ctx.font = 'bold 15px Georgia, "Times New Roman", serif';
  const w = ctx.measureText(text).width + 20;
  ctx.fillStyle = hot ? 'rgba(255,205,110,0.95)' : 'rgba(20,16,10,0.72)';
  roundRect(ctx, cx - w / 2, y, w, 24, 12);
  ctx.fill();
  ctx.fillStyle = hot ? '#241708' : '#f2e6c8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, y + 13);
}

/** Pulsing rings + name chips over every hotspot; the hovered one glows. */
export function drawHotspotOverlays(ctx, state, t) {
  for (const h of HOTSPOTS) {
    const hot = state.hover === h.id;
    const pulse = 0.55 + 0.35 * Math.sin(t * 0.003 + h.ring.x);
    ctx.save();
    ctx.strokeStyle = hot ? `rgba(255,205,110,${0.95})` : `rgba(255,220,150,${pulse * 0.6})`;
    ctx.lineWidth = hot ? 3 : 2;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.ellipse(h.ring.x, h.ring.y, h.ring.r, h.ring.r * 0.82, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    drawChip(ctx, h.ring.x, h.ring.y - h.ring.r - 22, `${h.verb} — ${h.name}`, hot);
  }
  // The cursor's answer: a small tag by the mouse when it hovers a hotspot.
  if (state.hover && state.mouse) {
    const h = HOTSPOTS.find((v) => v.id === state.hover);
    if (h) drawChip(ctx, state.mouse.x + 8, state.mouse.y - 30, h.verb, true);
  }
}
