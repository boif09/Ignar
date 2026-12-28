/* IGNAR - reglas y física, sin dibujo. Unidad: 1 casilla. La y crece hacia abajo. Paso fijo de 1/120 s. */
(function (root) {
'use strict';
const DT = 1 / 120, HW = .34, HS = 1.12, HL = .56; // medio ancho, alto de pie, alto deslizando
const P = { jump: 17, gUp: 38, g: 62, cut: 8, fall: 21, plunge: 25, wall: 4.2, wjump: 15.5, pogo: 18, stomp: 12, ring: 15.5, pad: 24, coyote: .09, buf: .13, slide: .55, crumble: .42 };

/* ---------- construcción de niveles a partir de piezas ---------- */
function Builder() { this.cols = []; this.ents = []; this.y = 0; this.cr = 0; this.marks = []; }
const B = Builder.prototype;
B.col = function (g, b, n) { for (let i = 0; i < (n || 1); i++) this.cols.push({ g: g === null ? null : g, b: b || [], k: this.y + 8, v: this.v }); };
B.flat = function (n) { this.col(this.y, null, n); };
B.ent = function (t, dx, dy, o) { this.ents.push(Object.assign({ t, x: this.cols.length + dx, y: this.y + dy }, o)); };
const PIECES = {
  f(b, n) { b.flat(n); },
  s(b, n) { for (let i = 0; i < n; i++) b.ent('spike', i + .5, 0); b.flat(n); },
  g(b, n) { b.col(null, null, n); },
  u(b, n) { b.y -= n; b.flat(3); },
  d(b, n) { b.y += n; b.flat(4); },
  p(b, n) { for (let i = 0; i < n; i++) { b.col(null, null, 3); const h = [0, -1, 1, -2, 0][i % 5]; b.col(null, [[b.y + h, b.y + h + 1]], 4); } b.col(null, null, 3); },
  c(b, n) { for (let i = 0; i < n; i++) { const id = ++b.cr; b.col(null, [[b.y, b.y + 1, id]], 2); if (i % 2) b.col(null, null, 2); } b.col(null, null, 1); },
  b(b, n) { for (let i = 0; i < n; i++) { b.ent('beetle', 3, 0, { a: .8, w: 1.6 + i * .3 }); b.flat(6); } },
  h(b, n) { for (let i = 0; i < n; i++) { b.ent('spiny', 3, 0, { a: .4, w: 1.2 }); b.flat(7); } },
  t(b, n) { for (let i = 0; i < n; i++) { b.ent('toad', 4, 0, { a: 1.7, w: 1.5 }); b.flat(8); } },
  m(b, n) { b.col(null, null, 4); for (let i = 0; i < n; i++) { b.ent('moth', 1.5, -.4, { a: .25, w: 2 }); b.col(null, null, 5); } },
  k(b, n) { const w = 3 + 5 * n; b.y += 1; for (let i = 0; i < w; i++) b.ent('crystal', i + .5, 0); b.flat(w); b.y -= 1; },
  l(b, n) { b.col(b.y, [[b.y - 9, b.y - 1]], n); },
  w(b, n) { // pozo: rebota entre paredes para subir
    const y = b.y; b.col(y, [[y - n - 5, y - 3]], 1); b.col(y, null, 4); b.y = y - n; b.flat(4); },
  r(b, n) { b.col(null, null, 4); for (let i = 0; i < n; i++) { b.ent('ring', 1.4, -2.2); b.col(null, null, 5); } },
  j(b, n) { b.flat(1); b.ent('pad', .5, 0); b.flat(2); b.y -= n; b.flat(4); },
  e(b, n) { for (let i = 0; i < n; i++) { b.ent('ghost', 4, -1.6, { a: 1.6, w: 2 }); b.flat(8); } },
  v(b, n) { const y = b.y; for (let i = 0; i < n; i++) { b.ent('spike', 3.5, 0); for (let j = 0; j < 6; j++) b.ents.push({ t: 'hang', x: b.cols.length + j + .5, y: y - 4 }); b.col(y, [[y - 9, y - 4]], 6); } },
  o(b, n) { b.flat(3); b.ent('big', 1, -3.7); for (let i = 0; i < n; i++) b.ent('spike', i + .5, 0); b.flat(n + 3); },
  i(b, n) { for (let i = 0; i < n; i++) { b.col(null, null, 3); const h = [0, -1, 0, 1][i % 4]; b.col(null, [[b.y + h, b.y + h + 9]], 2); } b.col(null, null, 3); }, // postes estrechos
  z(b, n) { for (let i = 0; i < n; i++) { b.ent('saw', 3, -1.5, { a: 1.5, w: 3 }); b.flat(6); } }, // sierras que suben y bajan
  y(b, n) { for (let i = 0; i < n; i++) { b.ent('saw', 2.5, i % 2 ? -2.7 : 0, { a: 0, w: 0 }); b.flat(5); } }, // sierras fijas: abajo se salta, arriba no
  q(b, n) { // pozo con púas en las paredes: hay que rebotar a su altura
    const y = b.y; b.col(y, [[y - n - 5, y - 3]], 1); for (let i = 0; 4.6 + i * 3 < n; i++) b.ents.push({ t: 'thorn', x: b.cols.length + (i % 2 ? 3.8 : .2), y: y - 4.6 - i * 3, f: i % 2 ? -1 : 1 }); b.col(y, null, 4); b.y = y - n; b.flat(4); },
  x(b, n) { b.v = n; b.ent('gate', .5, 0, { v: n }); b.flat(1); }, // portal: cambia la velocidad
  K(b) { b.ent('check', 0, 0, { k: 1 }); }, // punto de control solo para practicar
  C(b) { b.flat(3); b.ent('check', 0, 0); b.marks.push(b.cols.length); b.flat(3); },
};
function build(txt, speed) {
  const b = new Builder(); b.v = speed || 8.5; b.flat(12); const spans = [];
  txt.trim().split(/\s+/).forEach(tok => { const k = tok[0], n = tok.length > 1 ? +tok.slice(1) : 1; if (!PIECES[k]) throw Error('pieza ' + tok); const x0 = b.cols.length; PIECES[k](b, n); spans.push([x0, b.cols.length, tok]); });
  b.flat(5); const end = b.cols.length; b.ent('door', 1, 0); b.flat(30);
  return finish({ cols: b.cols, ents: b.ents, end: end + 1, speed: speed || 8.5, spans });
}
function finish(L) { L.ents.sort((a, b) => a.x - b.x); L.ents.forEach((e, i) => { e.id = i; }); L.bx = []; L.ents.forEach(e => { const c = Math.floor(e.x); (L.bx[c] = L.bx[c] || []).push(e); }); return L; }
function reindex(L) { L.bx = []; L.ents.forEach(e => { const c = Math.floor(e.x); (L.bx[c] = L.bx[c] || []).push(e); }); return L; }

/* ---------- estado ---------- */
const start = L => ({ x: 3, y: L.cols[3].g, vy: 0, dir: 1, gr: true, hold: false, low: false, co: 0, buf: 0, sl: 0, pl: false, wl: 0, jt: 9, t: 0, dead: null, win: false, gone: {}, cr: {}, ev: [], got: 0, ck: -1 });
// 'gone' y 'cr' nunca se modifican: se sustituyen por una copia (ver mark), así clonar es barato
const clone = s => ({ x: s.x, y: s.y, vy: s.vy, dir: s.dir, gr: s.gr, hold: s.hold, low: s.low, co: s.co, buf: s.buf, sl: s.sl, pl: s.pl, wl: s.wl, wd: s.wd, jt: s.jt, t: s.t, dead: s.dead, win: s.win, on: s.on, gone: s.gone, cr: s.cr, ev: [], got: s.got, ck: s.ck, man: s.man, left: s.left, gt: s.gt, st: s.st });
const mark = (s, k, id) => { s[k] = Object.assign({}, s[k]); s[k][id] = s.t; };
function epos(e, t) {
  switch (e.t) {
    case 'beetle': case 'spiny': return [e.x + e.a * Math.sin(e.w * t), e.y];
    case 'toad': return [e.x, e.y - e.a * Math.abs(Math.sin(e.w * t))];
    case 'moth': case 'saw': return [e.x, e.y + e.a * Math.sin(e.w * t)];
    case 'ghost': return [e.x, e.y + e.a * Math.sin(e.w * t)];
    default: return [e.x, e.y];
  }
}
// caja de golpe: medio ancho, alto, base (siempre más pequeña que el dibujo)
const BOX = { spike: [.24, .62, 0], hang: [.24, 0, 0], thorn: [.12, .7, .35], saw: [.42, .84, .42], crystal: [.42, .8, 0], beetle: [.42, .72, 0], spiny: [.42, .75, 0], toad: [.4, .75, 0], moth: [.5, .6, .3], ghost: [.42, .95, .45], ring: [1.15, 2.3, 1.15], pad: [.5, .3, 0], big: [.6, 1.1, .5], ember: [.55, .9, .45], check: [.3, 9, 0], door: [.2, 40, 20] };
const solidAt = (L, s, i, y0, y1) => { const c = L.cols[i]; if (!c) return null; if (c.g !== null && y1 > c.g) return { top: c.g, bot: 1e9 };
  for (const b of c.b) if (y1 > b[0] && y0 < b[1] && !(b[2] && s.cr[b[2]] !== undefined && s.t - s.cr[b[2]] > P.crumble)) return { top: b[0], bot: b[1], id: b[2] }; return null; };
// ¿la pared que hay justo delante es un paso bajo, de los que se cruzan agachado? Devuelve la altura de su suelo
function lowGap(L, s) { const x = s.x + s.dir * .12, c = L.cols[Math.floor(x + s.dir * HW)]; if (!c || c.g === null || s.y > c.g + .02 || c.g - s.y > 4.5) return null; return hitSolid(L, s, x, c.g - .001, HS) && !hitSolid(L, s, x, c.g - .001, HL) ? c.g : null; }
function hitSolid(L, s, x, y, h) { const a = Math.floor(x - HW), z = Math.floor(x + HW); let r = null; for (let i = a; i <= z; i++) { const q = solidAt(L, s, i, y - h, y); if (q && (!r || q.top < r.top)) r = q; } return r; }

const press = (L, s) => { s.hold = true; s.buf = P.buf; };
const release = (L, s) => { s.hold = false; if (s.low === 1 && s.vy < -P.cut) s.vy = -P.cut; if (s.low === 1) s.low = false; };
function down(L, s) { s.buf = 0; s.hold = false;
  if (s.gr) { s.sl = P.slide; s.ev.push('slide'); return; }
  if (s.pl) return; s.pl = true; s.low = false; s.vy = s.jt < .16 || lowGap(L, s) !== null ? 38 : P.plunge; s.ev.push('plunge'); }
function jump(s, v, low) { s.vy = -v; s.low = low; s.gr = false; s.co = 0; s.buf = 0; s.sl = 0; s.pl = false; }

function step(L, s, sp) {
  if (s.dead || s.win) return s; const v = sp || (L.cols[Math.floor(s.x)] || L).v || L.speed; s.t += DT; s.jt += DT; if (s.buf > 0) s.buf -= DT; if (s.co > 0) s.co -= DT; if (s.wl > 0) s.wl -= DT;
  // salto desde el suelo o la pared
  const under = s.sl > 0 && hitSolid(L, s, s.x, s.y - .001, HS);
  if (s.buf > 0) {
    if ((s.gr || s.co > 0) && !under) { jump(s, P.jump, 1); s.jt = 0; s.ev.push('jump'); if (!s.hold) { s.vy = -P.cut * 1.25; s.low = false; } }
    else if (s.wl > 0 && !s.gr) { s.dir = -s.wd; jump(s, P.wjump, 2); s.wl = 0; s.ev.push('wall'); }
  }
  if (s.sl > 0) { s.sl -= DT; if (s.sl <= 0 && hitSolid(L, s, s.x, s.y - .001, HS)) s.sl = .02; }
  const h = s.sl > 0 ? HL : HS;
  // horizontal
  let nx = s.x + s.dir * v * DT; let q = hitSolid(L, s, nx, s.y - .001, h); s.on = false;
  if (q) { if (s.vy >= 0 && s.y - q.top < .34 && !hitSolid(L, s, nx, q.top - .001, h)) { s.y = q.top; s.x = nx; } else { s.on = true; if (!s.gr) { s.wl = .1; s.wd = s.dir; if (s.pl && lowGap(L, s) === null) s.pl = false; } } } else s.x = nx;
  // vertical
  if (s.low === 1 && !s.hold) s.low = false;
  if (s.vy >= 0) s.low = false;
  if (!s.pl) { s.vy += (s.low ? P.gUp : P.g) * DT; const m = s.on && s.vy > 0 ? P.wall : P.fall; if (s.vy > m) s.vy = m; }
  const ny = s.y + s.vy * DT; q = hitSolid(L, s, s.x, ny - (s.vy < 0 ? .001 : 0), h);
  if (q && s.vy >= 0 && s.y <= q.top + .02) {
    if (!s.gr) { s.ev.push(s.pl ? 'slam' : 'land'); if (s.pl) { s.sl = P.slide; s.pl = false; } }
    s.y = q.top; s.vy = 0; s.gr = true; s.dir = 1; s.co = P.coyote; s.wl = 0;
    for (let i = Math.floor(s.x - HW); i <= Math.floor(s.x + HW); i++) { const c = L.cols[i]; if (c) for (const b of c.b) if (b[2] && b[0] === q.top && s.cr[b[2]] === undefined) { mark(s, 'cr', b[2]); s.ev.push('crack'); } }
  } else if (q && s.vy < 0) { s.vy = 0; s.low = false; }
  else { s.y = ny; if (s.gr) { s.gr = false; } }
  if (L.strict && s.on && s.gr) { s.st = (s.st || 0) + DT; if (s.st > (lowGap(L, s) !== null ? L.strict * 2.5 : L.strict)) return die(s, 'wall'); } else s.st = 0; // en Reto, pararse contra un muro mata
  // cosas
  const c0 = Math.floor(s.x) - 2, top = s.y - h, bot = s.y;
  for (let c = c0; c <= c0 + 4; c++) { const l = L.bx[c]; if (l) for (const e of l) {
    if (s.gone[e.id]) continue; const p = epos(e, s.t), k = BOX[e.t]; if (!k || Math.abs(p[0] - s.x) > k[0] + HW) continue;
    let y1 = p[1] + k[2], y0 = y1 - k[1]; if (e.t === 'hang') { y0 = p[1]; y1 = p[1] + .55; } if (bot <= y0 || top >= y1) continue;
    switch (e.t) {
      case 'spike': case 'hang': case 'thorn': case 'saw': return die(s, 'spike');
      case 'crystal': if (s.pl) { bounce(s, P.pogo, 'pogo'); } else if (s.vy >= 0) return die(s, 'spike'); break;
      case 'spiny': if (s.pl) { mark(s, 'gone', e.id); bounce(s, P.pogo, 'kill'); } else return die(s, 'enemy'); break;
      case 'beetle': case 'toad': case 'moth': case 'ghost': if (s.pl) { mark(s, 'gone', e.id); bounce(s, P.pogo, 'kill'); } else if (s.vy > 0 && !s.gr && bot - y0 < .45) { mark(s, 'gone', e.id); bounce(s, P.stomp, 'kill'); } else return die(s, 'enemy'); break;
      case 'ring': if (s.buf > 0 && !s.gr) { mark(s, 'gone', e.id); jump(s, P.ring, 2); s.ev.push('ring'); } break;
      case 'pad': if (s.vy >= 0) { jump(s, P.pad, 2); s.ev.push('pad'); } break;
      case 'big': case 'ember': mark(s, 'gone', e.id); s.got++; s.ev.push(e.t); break;
      case 'check': mark(s, 'gone', e.id); s.ck = e.id; s.ev.push('check'); break;
      case 'door': s.win = true; s.ev.push('win'); break;
    } } }
  const cc = L.cols[Math.floor(s.x)], c1 = L.cols[Math.floor(s.x) - 1]; if (cc && c1 && cc.v !== c1.v && c1.v && !(s.gt === Math.floor(s.x))) { s.gt = Math.floor(s.x); s.ev.push('gate'); } if (!cc || s.y > cc.k) return die(s, 'fall');
  return s;
}
function bounce(s, v, ev) { jump(s, v, 2); s.jt = 9; s.ev.push(ev); }
function die(s, why) { s.dead = why; s.ev.push('die'); return s; }

/* ---------- modo sin fin: tramos verificados, cada escalón más rápido y más duro ---------- */
function endless(seed, tiers, len) {
  const b = new Builder(); b.v = tiers[0].v; b.flat(14); const L = { cols: b.cols, ents: b.ents, bx: [], end: 1e9, speed: tiers[0].v, spans: [], n: 0 }; let tier = 0, bag = [];
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  L.tier = x => Math.min(tiers.length - 1, Math.floor(Math.max(0, x - 14) / len));
  L.grow = x => { while (b.cols.length < x + 60) {
    const k = L.tier(b.cols.length); if (k !== tier) { tier = k; bag = []; b.flat(2); PIECES.x(b, tiers[k].v); b.flat(3); }
    if (!bag.length) { bag = tiers[k].p.slice(); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } } // sin repetir hasta agotar el escalón
    b.flat(2); for (const t of bag.pop().split(' ')) { const x0 = b.cols.length; PIECES[t[0]](b, t.length > 1 ? +t.slice(1) : 1); L.spans.push([x0, b.cols.length, t]); }
    for (; L.n < b.ents.length; L.n++) { const e = b.ents[L.n]; e.id = L.n; const c = Math.floor(e.x); (L.bx[c] = L.bx[c] || []).push(e); } } };
  L.grow(0); return L;
}
/* ---------- el dragón del modo sin fin ----------
   Avanzar o trepar cuenta como progreso. Sin progreso (muros, rebotes para salir de un agujero, esperas) se acerca; con progreso se le gana terreno
   poco a poco, hasta la distancia a la que ronda en cada ritmo. */
const CHASE = { near: 6.6, step: .06, grace: .12, gain: 2.8, calm: .5, bite: 2.4, lose: .7, enter: 3 };
const chase0 = s => ({ x: s.x - 13, far: s.x, top: s.y, idle: 0, i: 0, v: s.x - 13 });
function chase(L, w, s, tier) { while (w.i < L.spans.length - 1 && L.spans[w.i][1] <= w.far) w.i++; const sp = L.spans[w.i], shaft = sp && s.x >= sp[0] && (sp[2][0] === 'w' || sp[2][0] === 'q'); // en los pozos hay que ir y volver: ahí casi espera
  const adv = Math.max(0, s.x - w.far), base = CHASE.near - CHASE.step * tier, gap = w.far - w.x; // distancia antes de este paso
  if (adv > 0) { w.far = s.x; w.top = s.y; w.idle = 0; } else if (s.y < w.top - .02) { w.top = s.y; w.idle = 0; } else w.idle += DT;
  if (gap > base + .02) w.x += adv + Math.min(CHASE.enter * DT, gap - base); // llega desde fuera o aprieta al subir el ritmo
  else if (w.idle > (shaft ? .7 : CHASE.grace)) w.x += (shaft ? CHASE.calm : CHASE.gain) * DT; else if (adv > 0) w.x += Math.max(0, adv - CHASE.lose * DT);
  w.v = Math.min(w.x, s.x - 1.7); // donde se ve: si vuelves hacia atrás por un rebote te pisa los talones, pero no te come por eso
  return w.far - w.x < CHASE.bite; }
root.CORE = { chase, chase0, CHASE, endless, DT, HW, HS, HL, P, PIECES, Builder, build, finish, reindex, start, clone, epos, BOX, press, release, down, step, hitSolid };
})(typeof window !== 'undefined' ? window : globalThis);
