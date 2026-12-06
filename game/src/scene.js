// The Keeper's Lamp — the painted room: wood walls, a round storm window,
// the great lamp, the crank, the gull's sill and the logbook desk.
// Every speck of art is drawn here from canvas paths (no image files, no copies).

/** Deterministic random: the same seed paints the same room every load. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20261207);
const PLANK_SHADE = Array.from({ length: 20 }, () => 0.85 + rand() * 0.3);
const RAIN_DROPS = Array.from({ length: 46 }, () => ({ x: rand(), y: rand(), len: 14 + rand() * 22, sp: 0.35 + rand() * 0.5 }));
const FLOOR_KNOTS = Array.from({ length: 7 }, () => ({ x: 60 + rand() * 1160, y: 612 + rand() * 22, r: 3 + rand() * 4 }));

const FLOOR_Y = 600;
const WINDOW = { x: 330, y: 250, r: 130 };
const LAMP = { x: 700, y: 175 };
const CRANK = { x: 1080, y: 470, r: 68 };
const DESK = { x: 60, y: 545, w: 240, h: 95 };
const GULL = { x: 415, y: 388 };

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWall(ctx) {
  for (let i = 0; i < 20; i++) {
    const s = PLANK_SHADE[i];
    ctx.fillStyle = `rgb(${Math.round(96 * s)},${Math.round(66 * s)},${Math.round(40 * s)})`;
    ctx.fillRect(i * 64, 0, 64, FLOOR_Y);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(i * 64, 0, 2, FLOOR_Y);
    ctx.fillStyle = 'rgba(255,220,160,0.05)';
    ctx.fillRect(i * 64 + 2, 0, 3, FLOOR_Y);
  }
  // Floor boards.
  for (let y = FLOOR_Y; y < 648; y += 16) {
    ctx.fillStyle = y % 32 === 0 ? '#5a3d24' : '#4c3018';
    ctx.fillRect(0, y, 1280, 16);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0, y, 1280, 1);
  }
  for (const k of FLOOR_KNOTS) {
    ctx.fillStyle = 'rgba(30,18,8,0.5)';
    ctx.beginPath();
    ctx.ellipse(k.x, k.y, k.r, k.r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Door, far left, where Mira starts.
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(8, 300, 86, 340);
  ctx.strokeStyle = '#241407';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 300, 86, 340);
  ctx.beginPath();
  ctx.arc(51, 300, 43, Math.PI, 0);
  ctx.fillStyle = '#3a2412';
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#c9973f';
  ctx.beginPath();
  ctx.arc(80, 480, 6, 0, Math.PI * 2);
  ctx.fill();
  // Ceiling beam.
  ctx.fillStyle = '#2e1c0d';
  ctx.fillRect(0, 0, 1280, 26);
  ctx.fillStyle = 'rgba(255,220,160,0.06)';
  ctx.fillRect(0, 26, 1280, 3);
}

function drawWindow(ctx, state, t) {
  const { x, y, r } = WINDOW;
  const storm = state.storm;
  // Brass rim.
  ctx.beginPath();
  ctx.arc(x, y, r + 12, 0, Math.PI * 2);
  ctx.fillStyle = '#8a6a2f';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r + 4, 0, Math.PI * 2);
  ctx.fillStyle = '#5c4520';
  ctx.fill();
  // Storm sky + sea, clipped to the round glass.
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  const flash = t % 7000 < 160 ? 0.5 : 0;
  const sky = ctx.createLinearGradient(0, y - r, 0, y + r);
  sky.addColorStop(0, `rgb(${30 + flash * 120},${44 + flash * 120},${72 + flash * 100})`);
  sky.addColorStop(1, `rgb(${16 + flash * 60},${30 + flash * 60},${52 + flash * 60})`);
  ctx.fillStyle = sky;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  // Clouds.
  ctx.fillStyle = 'rgba(12,18,34,0.7)';
  for (let i = 0; i < 3; i++) {
    const cx = x - 90 + i * 80 + Math.sin(t * 0.0001 + i * 2) * 12;
    ctx.beginPath();
    ctx.ellipse(cx, y - 78 + i * 14, 62, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Sea: three rolling wave bands.
  for (let band = 0; band < 3; band++) {
    ctx.beginPath();
    const baseY = y + 18 + band * 34;
    ctx.moveTo(x - r, baseY);
    for (let px = -r; px <= r; px += 8) {
      const wave = Math.sin(px * 0.03 + t * 0.0016 + band * 1.7) * (6 + storm * 10);
      ctx.lineTo(x + px, baseY + wave);
    }
    ctx.lineTo(x + r, y + r);
    ctx.lineTo(x - r, y + r);
    ctx.closePath();
    ctx.fillStyle = band === 0 ? '#274b6e' : band === 1 ? '#1d3a58' : '#152c46';
    ctx.fill();
    // Foam crest on the top band.
    if (band === 0) {
      ctx.strokeStyle = 'rgba(200,225,245,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let px = -r; px <= r; px += 8) {
        const wave = Math.sin(px * 0.03 + t * 0.0016) * (6 + storm * 10);
        const py = baseY + wave;
        if (px === -r) ctx.moveTo(x + px, py);
        else ctx.lineTo(x + px, py);
      }
      ctx.stroke();
    }
  }
  // Rain streaks, falling faster as the storm grows.
  ctx.strokeStyle = 'rgba(190,215,240,0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const d of RAIN_DROPS) {
    const dx = x - r + d.x * r * 2;
    const dy = y - r + ((d.y * r * 2 + t * d.sp * (0.4 + storm)) % (r * 2));
    ctx.moveTo(dx, dy);
    ctx.lineTo(dx - 4, dy + d.len);
  }
  ctx.stroke();
  // Mullion cross.
  ctx.strokeStyle = '#5c4520';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x + r, y);
  ctx.moveTo(x, y - r);
  ctx.lineTo(x, y + r);
  ctx.stroke();
  ctx.restore();
  // Windowsill.
  ctx.fillStyle = '#6b4c26';
  ctx.fillRect(x - r - 14, y + r + 2, r * 2 + 28, 14);
  ctx.fillStyle = 'rgba(255,220,160,0.12)';
  ctx.fillRect(x - r - 14, y + r + 2, r * 2 + 28, 3);
}

function drawLamp(ctx, state, t) {
  const { x, y } = LAMP;
  const lit = state.flags.lampLit;
  if (lit) {
    // Golden glow washing the room.
    const glow = ctx.createRadialGradient(x, y, 10, x, y, 520);
    glow.addColorStop(0, 'rgba(255,196,90,0.34)');
    glow.addColorStop(0.5, 'rgba(255,170,60,0.12)');
    glow.addColorStop(1, 'rgba(255,170,60,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1280, 648);
    // Light rays.
    ctx.save();
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#ffd27a';
    for (let i = 0; i < 5; i++) {
      const a = -0.5 + i * 0.35 + Math.sin(t * 0.0004 + i) * 0.03;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a - 0.09) * 560, y + Math.sin(a - 0.09) * 560 + 240);
      ctx.lineTo(x + Math.cos(a + 0.09) * 560, y + Math.sin(a + 0.09) * 560 + 240);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  // Hanging chain from the beam.
  ctx.strokeStyle = '#4a3315';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x, 26);
  ctx.lineTo(x, 52);
  ctx.stroke();
  // Brass dome: a half-dome with a finial knob on top.
  const domeGrad = ctx.createLinearGradient(x - 78, 40, x + 78, 110);
  domeGrad.addColorStop(0, '#d9ab4a');
  domeGrad.addColorStop(0.55, '#a8873c');
  domeGrad.addColorStop(1, '#6b4c26');
  ctx.fillStyle = domeGrad;
  ctx.beginPath();
  ctx.arc(x, 96, 78, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a3315';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#c9973f';
  ctx.beginPath();
  ctx.arc(x, 18, 7, 0, Math.PI * 2);
  ctx.fill();
  // Housing band under the dome.
  ctx.fillStyle = '#5c4520';
  ctx.fillRect(x - 92, 94, 184, 14);
  ctx.fillStyle = 'rgba(255,220,160,0.25)';
  ctx.fillRect(x - 92, 94, 184, 3);
  // Glass body with brass mullions.
  ctx.beginPath();
  ctx.moveTo(x - 66, 108);
  ctx.lineTo(x - 52, 214);
  ctx.quadraticCurveTo(x, 234, x + 52, 214);
  ctx.lineTo(x + 66, 108);
  ctx.closePath();
  if (lit) {
    const g = ctx.createRadialGradient(x, y + 60, 6, x, y + 60, 95);
    g.addColorStop(0, '#fff3c4');
    g.addColorStop(0.6, '#ffc44e');
    g.addColorStop(1, 'rgba(255,170,60,0.3)');
    ctx.fillStyle = g;
  } else {
    ctx.fillStyle = 'rgba(178,198,212,0.4)';
  }
  ctx.fill();
  ctx.strokeStyle = '#5c4520';
  ctx.lineWidth = 4;
  ctx.stroke();
  // Mullions: one vertical, one horizontal bar across the glass.
  ctx.strokeStyle = '#6b4c26';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, 108);
  ctx.lineTo(x, 228);
  ctx.moveTo(x - 62, 160);
  ctx.lineTo(x + 62, 160);
  ctx.stroke();
  // The bulb / wick, visible through the glass.
  ctx.beginPath();
  ctx.arc(x, y + 62, lit ? 17 : 12, 0, Math.PI * 2);
  ctx.fillStyle = lit ? '#fff6c9' : '#3a3a3a';
  ctx.fill();
  if (lit) {
    ctx.beginPath();
    ctx.arc(x, y + 62, 27 + Math.sin(t * 0.004) * 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,230,140,0.35)';
    ctx.fill();
  }
  // Brass base + finial under the glass.
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(x - 58, 226, 116, 12);
  ctx.beginPath();
  ctx.arc(x, 246, 8, 0, Math.PI * 2);
  ctx.fill();
}

function drawCrank(ctx, state, t) {
  const { x, y, r } = CRANK;
  const oiled = state.flags.crankOiled;
  const angle = oiled ? t * 0.0012 : -0.35;
  // Mount plate.
  ctx.fillStyle = '#4a3315';
  roundRect(ctx, x - r - 18, y - r - 18, (r + 18) * 2, (r + 18) * 2, 10);
  ctx.fill();
  // Gear teeth + wheel.
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = oiled ? '#a8873c' : '#7d5a34';
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-7, -r - 12, 14, 16);
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2810';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r - 26, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r + 8);
    ctx.lineWidth = 9;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#3a2810';
  ctx.fill();
  ctx.restore();
  // Handle.
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(r + 26, -14);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(r + 26, -14, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#8a6a2f';
  ctx.fill();
  ctx.restore();
  // Rust patches while it is still stuck.
  if (!oiled) {
    ctx.fillStyle = 'rgba(140,70,25,0.55)';
    ctx.beginPath();
    ctx.ellipse(x - 30, y - 34, 22, 12, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + 34, y + 26, 18, 10, -0.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGull(ctx, state, t) {
  const { x, y } = GULL;
  const fed = state.flags.gullFed;
  const bob = Math.sin(t * 0.002 + 1) * 2;
  // Perched white gull, drawn by silhouette.
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.fillStyle = '#f2f0e8';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 20, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(26, -18, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13a';
  ctx.beginPath();
  ctx.moveTo(36, -20);
  ctx.lineTo(50, -15);
  ctx.lineTo(36, -12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#20242a';
  ctx.beginPath();
  ctx.arc(29, -21, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Folded wing + tail.
  ctx.fillStyle = '#d8d5c8';
  ctx.beginPath();
  ctx.ellipse(-6, -4, 24, 10, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-30, -6);
  ctx.lineTo(-46, -16);
  ctx.lineTo(-44, -2);
  ctx.closePath();
  ctx.fill();
  // Thin legs on the sill.
  ctx.strokeStyle = '#e8a13a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, 18);
  ctx.lineTo(-8, 26);
  ctx.moveTo(6, 18);
  ctx.lineTo(6, 26);
  ctx.stroke();
  // The stolen flint in its beak — gone once it is fed.
  if (!fed) {
    ctx.fillStyle = '#6f7076';
    ctx.beginPath();
    ctx.moveTo(48, -14);
    ctx.lineTo(60, -8);
    ctx.lineTo(56, 2);
    ctx.lineTo(46, -2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.arc(52, -9, 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // A grateful sparkle where the flint was.
    ctx.fillStyle = '#ffd76a';
    const tw = 0.5 + 0.5 * Math.sin(t * 0.005);
    ctx.globalAlpha = tw;
    ctx.beginPath();
    ctx.arc(52, -10, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawDesk(ctx, state) {
  const { x, y, w, h } = DESK;
  ctx.fillStyle = '#5c3a1c';
  roundRect(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(x + 12, y + h, 10, 648 - y - h);
  ctx.fillRect(x + w - 22, y + h, 10, 648 - y - h);
  // The open logbook.
  ctx.save();
  ctx.translate(x + w / 2, y + 26);
  ctx.rotate(-0.04);
  ctx.fillStyle = '#efe3c2';
  ctx.beginPath();
  ctx.moveTo(-78, -20);
  ctx.lineTo(0, -26);
  ctx.lineTo(0, 26);
  ctx.lineTo(-78, 20);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(78, -20);
  ctx.lineTo(0, -26);
  ctx.lineTo(0, 26);
  ctx.lineTo(78, 20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(60,50,30,0.65)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-68, -12 + i * 11);
    ctx.lineTo(-10, -15 + i * 11);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, -15 + i * 11);
    ctx.lineTo(68, -12 + i * 11);
    ctx.stroke();
  }
  // Quill.
  ctx.strokeStyle = '#f2f0e8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(84, 30);
  ctx.quadraticCurveTo(96, 6, 88, -18);
  ctx.stroke();
  ctx.restore();
}

/** The whole painted room, in draw order: wall, window, lamp, crank, gull, desk. */
export function drawScene(ctx, state, t) {
  drawWall(ctx);
  drawWindow(ctx, state, t);
  drawLamp(ctx, state, t);
  drawCrank(ctx, state, t);
  drawGull(ctx, state, t);
  drawDesk(ctx, state);
}
