// The Keeper's Lamp — Mira, the keeper's daughter, in her red coat.
// She reads by silhouette: red coat, dark hair in a bun, a brass lantern hook
// at her belt. She walks the floor line to wherever the player clicks.

/** Draw Mira standing at (x, 640): coat, head, legs, one arm. */
export function drawMira(ctx, state, t) {
  const m = state.mira;
  const x = m.x;
  const feetY = 640;
  const bob = m.walking ? Math.abs(Math.sin(m.step)) * 3 : Math.sin(t * 0.0016) * 1.5;
  const topY = feetY - 150 - bob;

  // Soft shadow on the floor.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(x, feetY + 4, 34, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs (dark, stepping when walking).
  const swing = m.walking ? Math.sin(m.step) * 12 : 0;
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 6, feetY - 58);
  ctx.lineTo(x - 10 + swing, feetY - 2);
  ctx.moveTo(x + 6, feetY - 58);
  ctx.lineTo(x + 10 - swing, feetY - 2);
  ctx.stroke();

  // Red coat: a flared trapezoid with a belt.
  ctx.fillStyle = '#b3372e';
  ctx.beginPath();
  ctx.moveTo(x - 16, topY + 18);
  ctx.lineTo(x + 16, topY + 18);
  ctx.lineTo(x + 24, feetY - 56);
  ctx.lineTo(x - 24, feetY - 56);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8e241f';
  ctx.fillRect(x - 24, feetY - 62, 48, 6);
  // Collar.
  ctx.fillStyle = '#8e241f';
  ctx.beginPath();
  ctx.moveTo(x - 14, topY + 20);
  ctx.lineTo(x, topY + 34);
  ctx.lineTo(x + 14, topY + 20);
  ctx.closePath();
  ctx.fill();
  // Brass hook at her belt (the keeper's mark).
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 14, feetY - 70, 5, 0, Math.PI * 1.5);
  ctx.stroke();

  // Arm, swinging a little as she walks.
  const armSwing = m.walking ? Math.sin(m.step) * 6 : Math.sin(t * 0.0016) * 2;
  ctx.strokeStyle = '#b3372e';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + m.dir * 14, topY + 26);
  ctx.lineTo(x + m.dir * 22, topY + 58 + armSwing);
  ctx.stroke();
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(x + m.dir * 22, topY + 60 + armSwing, 5, 0, Math.PI * 2);
  ctx.fill();

  // Head + hair bun.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(x, topY + 2, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e1f14';
  ctx.beginPath();
  ctx.arc(x, topY - 3, 14, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - m.dir * 4, topY - 14, 7, 0, Math.PI * 2);
  ctx.fill();
  // Face: one eye, looking the way she walks.
  ctx.fillStyle = '#20242a';
  ctx.beginPath();
  ctx.arc(x + m.dir * 6, topY + 2, 2, 0, Math.PI * 2);
  ctx.fill();
}
