/* El personaje: láminas de 12 poses (4x3) pintadas para cada llama. Unidad: 1 casilla; los pies están en (x, y) y mira a la derecha. */
(function (root) {
'use strict';
const CW = 240, CH = 214, U = 88, N = 9; // casilla de la lámina y píxeles de lámina por casilla del juego
const RUN = 0, IDLE = 4, JUMP = 5, FALL = 6, DIVE = 7, SLIDE = 8, WALL = 9, OUT = 11;
// punto de apoyo de cada pose dentro de su casilla
const AX = [130, 137, 131, 134, 134, 130, 128, 123, 122, 140, 136, 118], AY = [197, 197, 197, 197, 203, 190, 196, 200, 202, 200, 203, 202];
const IMG = []; for (let i = 0; i < N; i++) { const m = IMG[i] = new Image(); m.src = 'img/hero' + i + '.webp'; }
// la pose se pinta en franjas: las de arriba (la llama) ondean, las de abajo (el cuerpo) no
function pose(g, m, f, t, amp, top) { const sx = f % 4 * CW, sy = (f / 4 | 0) * CH, n = 14, h = 6, x = -AX[f], y = -AY[f]; if (top > 0) g.drawImage(m, sx, sy, CW, top + 2, x + Math.sin(t * 13 - 5) * amp, y, CW, top + 2);
  for (let i = 0; i < n; i++) { const k = 1 - i / n, w = Math.sin(t * 13 - k * 5) * amp * k * k; g.drawImage(m, sx, sy + top + i * h, CW, h + 2, x + w, y + top + i * h, CW, h + 2); }
  const b = top + n * h; g.drawImage(m, sx, sy + b, CW, CH - b, x, y + b, CW, CH - b); }
root.HERO = function (g, x, y, S, skin, idx, o) { // o: dir, vy, sl (deslizando), pl (picado), sq (aplastado), t, gr, idle, on (en la pared), d (distancia recorrida), out (apagándose: 0..1)
  const m = IMG[idx] || IMG[0]; if (!m.width) return; const t = o.t, vy = o.vy || 0, u = S / U;
  let f = o.out !== undefined ? OUT : o.sl ? SLIDE : o.pl ? DIVE : o.idle ? IDLE : o.on ? (o.gr ? IDLE : WALL) : o.gr ? RUN + (Math.floor((o.d === undefined ? t * 9 : o.d) / .72) % 4 + 4) % 4 : vy < 3 ? JUMP : FALL;
  g.save(); g.translate(x, y); g.imageSmoothingQuality = 'medium'; const q = f === SLIDE ? .84 : 1; g.scale(o.dir * u * q * (1 + (o.sq || 0) * .3), u * q * (1 - (o.sq || 0) * .32));
  if (f === JUMP || f === FALL) g.rotate(Math.max(-.16, Math.min(.16, vy * .009))); if (o.out !== undefined) g.globalAlpha = Math.max(0, 1 - o.out);
  pose(g, m, f, t, f === IDLE ? 3 : 4.5, f === SLIDE ? 88 : f === OUT ? 24 : 6); g.restore(); };
})(typeof window !== 'undefined' ? window : globalThis);
