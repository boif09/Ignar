// Resuelve niveles eligiendo siempre el centro de la ventana válida y mide esa ventana (margen de reacción en ms).
require('../www/core.js'); const C = CORE;
let STEP = 5, RES = 3; // decisiones cada 42 ms; ventana medida de 25 en 25 ms
const fine = (s, r) => { STEP = s; RES = r; };
function act(L, s, a, sp) { if (a === 'tap' || a === 'long' || a === 'mid') { C.press(L, s); s.man = a === 'tap' ? 7 : a === 'mid' ? 24 : 999; } else if (a === 'down') { C.down(L, s); s.man = 0; } }
function adv(L, s, n, sp) { for (let i = 0; i < n && !s.dead && !s.win; i++) { C.step(L, s, sp); if (s.hold && --s.man <= 0) { C.release(L, s); } else if (s.hold && s.vy >= 0 && s.man < 990) C.release(L, s); } s.ev.length = 0; return s; }
const can = (s, a) => a === 'down' ? !s.pl && !(s.gr && s.sl > .2) : (s.gr || s.co > 0 || s.wl > 0 || s.nr);
function near(L, s) { s.nr = false; for (let c = Math.floor(s.x) - 1; c <= s.x + 2; c++) for (const e of L.bx[c] || []) if (e.t === 'ring' && !s.gone[e.id] && Math.abs(e.x - s.x) < 1.5) s.nr = true; }
const key = s => { let k = Math.round(s.x * 8); k = k * 4096 + Math.round(s.y * 8) + 2048; k = k * 64 + Math.round(s.vy) + 26; k = k * 2 + (s.dir > 0 ? 1 : 0); k = k * 2 + (s.pl ? 1 : 0); k = k * 4 + (s.low || 0); k = k * 64 + (s.hold ? Math.min(60, s.man) : 0); k = k * 8 + (s.sl > 0 ? Math.ceil(s.sl * 6) : 0); k = k * 4 + (s.st > 0 ? Math.min(3, Math.ceil(s.st * 9)) : 0); return k * 32 + s.left; };
// ¿se puede llegar a goalX (y estar a salvo) desde s? left: pulsaciones que quedan; fail / good: estados ya resueltos
function reach(L, s0, goal, sp, budget, left, fail, good) {
  const seen = new Set(), st = [s0]; s0.left = left; s0.up = null; let n = 0; const ok = s => { for (let q = s; q; q = q.up) if (q.k) good.add(q.k); return s; };
  while (st.length) { if (n++ >= budget) return null; const s = st.pop(); if (s.win || (s.x >= goal && s.gr)) return ok(s); const k = key(s); if (good.has(k)) return ok(s); if (seen.has(k) || fail.has(k)) continue; s.k = k; seen.add(k); near(L, s);
    if (s.left > 0) for (const a of ACTS) if (can(s, a) && !(s.gr && a === 'down' && !tunnel(L, s))) { const c = C.clone(s); c.k = 0; c.up = s; c.left--; act(L, c, a); adv(L, c, STEP, sp); if (!c.dead) st.push(c); }
    const c = C.clone(s); c.k = 0; c.up = s; adv(L, c, STEP, sp); if (!c.dead) st.push(c); }
  seen.forEach(k => fail.add(k)); return null;
}
const ACTS = ['down', 'tap', 'mid', 'long'];
function tunnel(L, s) { for (let i = 0; i < 6; i++) { const c = L.cols[Math.floor(s.x) + i]; if (c && c.b.some(b => b[1] > s.y - 1.1 && b[0] < s.y - 1)) return true; } return false; }
function solve(L, sp, opt) { // devuelve {ok, wins:[{x,ms,a}], path}
  opt = opt || {}; const B = opt.budget || 1500; let s = opt.from ? C.clone(opt.from) : C.start(L), snap = null; if (!opt.from) s.t = opt.t0 || 0; const see = rs => { if (opt.snapX && !snap) { const q = rs.find(r => r.gr && r.sl <= 0 && r.x >= opt.snapX); if (q) { snap = C.clone(q); snap.hold = false; snap.low = false; snap.buf = 0; snap.wn = wins.length; } } }; let wins = [], path = []; let guard = 0; const spanEnd = x => { for (const q of L.spans) if (q[1] > x + .5) return q[1]; return L.end; };
  const T0 = Date.now(); while (!s.win && guard++ < 900) { if (opt.ms && Date.now() - T0 > opt.ms) return { ok: false, at: 'tiempo', wins, path, x: s.x };
    // cuánto se puede seguir sin tocar
    const roll = [C.clone(s)]; let c = C.clone(s); let stuck = 0; while (!c.dead && !c.win && roll.length < 180 / RES) { const ox = c.x; adv(L, c, RES, sp); stuck = Math.abs(c.x - ox) < .01 ? stuck + 1 : 0; if (c.dead || stuck > 30 / RES) break; roll.push(C.clone(c)); }
    if (c.win) { path.push(...roll.map(r => [r.x, r.y, r.gr])); s = c; break; }
    if (!c.dead && stuck <= 30 / RES) { const K = 24 / RES, m = roll[Math.min(K, roll.length - 1)]; see(roll.slice(0, K)); if (snap && opt.stop) return { ok: true, wins, path, snap }; path.push(...roll.slice(0, K).map(r => [r.x, r.y, r.gr])); s = C.clone(m); continue; }
    const goal = Math.min(L.end, Math.min(spanEnd(c.x) + 1.5, c.x + 3)); let best = null;
    for (const left of [0, 1, 2, 4, 8, 20]) { const fail = new Set(), good = new Set();
      for (const a of ['long', 'mid', 'tap', 'down']) { let run = null; for (let i = 0; i < roll.length; i++) { near(L, roll[i]); let ok = false; if (can(roll[i], a) && !(a === 'down' && roll[i].gr && !tunnel(L, roll[i]))) { const d = C.clone(roll[i]); act(L, d, a); adv(L, d, 1, sp); ok = !d.dead && !!reach(L, d, goal, sp, B, left, fail, good); }
        if (ok) { if (!run) run = [i, i]; run[1] = i; } if ((!ok || i === roll.length - 1) && run) { const w = run[1] - run[0] + 1; if (!best || w > best.w * 1.15) best = { a, w, i: Math.floor((run[0] + run[1]) / 2) }; run = null; } } }
      if (best && (best.w * RES >= 12 || (wins.length > 3 && wins[wins.length - 4].x > s.x - 1))) break; }
    if (!best) return { ok: false, x: s.x, at: (L.spans.find(q => q[1] > c.x) || [])[2], why: c.dead, wins, path };
    see(roll.slice(0, best.i + 1)); if (snap && opt.stop) return { ok: true, wins, path, snap }; path.push(...roll.slice(0, best.i + 1).map(r => [r.x, r.y, r.gr])); s = C.clone(roll[best.i]); act(L, s, best.a); wins.push({ t: Math.round(s.t / C.DT), x: s.x, ms: Math.round(best.w * RES / .12), a: best.a }); adv(L, s, 3, sp);
  }
  return { ok: s.win, wins, path, t: s.t, x: s.x, snap };
}
module.exports = { fine, solve, act, adv, reach };
if (require.main === module) {
  const V = { s: [1, 2, 3], g: [2, 3, 4, 5], u: [1, 2, 3], d: [1, 3, 5], p: [1, 3, 5], c: [2, 4], b: [1, 3], h: [1, 2], t: [1, 2], m: [1, 2, 3], k: [1, 2, 3], l: [3, 6, 9], w: [5, 8, 10], r: [1, 2, 3], j: [4, 5, 6], e: [1, 2], v: [1, 2, 3], o: [1, 2] };
  const only = process.argv[2]; for (const sp of (process.argv[3] || '8.5,10').split(',').map(Number)) for (const k in V) { if (only && !only.includes(k)) continue; const out = []; for (const n of V[k]) { const L = C.build(`f6 ${k}${n} f8`, sp), t0 = Date.now(), r = solve(L); out.push(k + n + ':' + (r.ok ? Math.min(...r.wins.map(w => w.ms), 999) + 'ms/' + r.wins.length : 'NO(' + r.why + '@' + r.x.toFixed(1) + ')') + (Date.now() - t0 > 3000 ? ' lento' : '')); } console.log(sp, out.join('  ')); }
}
