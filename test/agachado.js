// Gesto real de agacharse (tocar = salto, deslizar = abajo) ante un túnel bajo. Uso: node test/agachado.js
require('../www/core.js'); const C = CORE;
function run(txt, x0, gestos) { const L = C.build(txt, 9.2); L.strict = .35; const s = C.start(L); s.x = x0; s.y = L.cols[Math.floor(x0)].g; const w = L.spans.filter(q => q[2][0] === 'l'), log = []; let k = 0, down = -1;
  for (let n = 0; n < 700 && !s.dead; n++) { const g = gestos[k]; if (g && down < 0 && g.cuando(s, w)) { C.press(L, s); down = n + Math.round(g.ms / 1000 / C.DT); } if (down === n) { C.down(L, s); down = -1; k++; } C.step(L, s); if (s.x > w[w.length - 1][1] + 1) return 'PASA'; } return 'muere:' + s.dead + ' x' + s.x.toFixed(1); }
let mal = 0; const caso = (n, ...a) => { const r = run(...a); if (r !== 'PASA') mal++; console.log(r.padEnd(20), n); };
for (const ms of [30, 70, 110, 150, 200]) {
  for (const t of [0, .1, .2, .4, .6]) caso(`pegado a la pared ${t}s, dedo ${ms} ms`, 'f6 l3 f6', 12, [{ ms, cuando: s => s.on && s.gr && (s.q = (s.q || 0) + C.DT) > t }]);
  caso(`antes de llegar, dedo ${ms} ms`, 'f6 l3 f6', 12, [{ ms, cuando: (s, w) => s.x > w[0][0] - 1.8 }]);
  for (const d of [-1.5, -.5, .3, .9, 1.3]) caso(`dos túneles, segundo gesto a ${d} del hueco, dedo ${ms} ms`, 'f6 l3 f2 l3 f6', 12, [{ ms: 60, cuando: (s, w) => s.x > w[0][0] - 1.8 }, { ms, cuando: (s, w) => s.x > w[0][1] + d }]); }
console.log(mal ? mal + ' FALLOS' : 'TODO PASA');
