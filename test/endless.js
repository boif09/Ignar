// Recorrido completo del modo sin fin (todos los escalones). Uso: node test/endless.js <semilla> [metros]
require('../www/core.js'); require('../www/hard.js'); const C = CORE, { solve, fine } = require('./solve.js'), { hard } = require('./gen.js'), seed = +process.argv[2], M = +process.argv[3] || 1800, T = Date.now(); fine(+process.argv[4] || 5, +process.argv[5] || 3);
const L = C.endless(seed, TIERS, TIER_LEN); L.grow(M + 40); const y = L.cols[M].g; L.end = M; (L.bx[M] = L.bx[M] || []).push({ t: 'door', x: M, y: y === null ? L.cols[M - 6].g || 0 : y, id: 1e6 });
const r = solve(L, 0, { ms: 80000 }); 
const D = []; for (const w of r.wins) (D[Math.floor(w.x / 300)] = D[Math.floor(w.x / 300)] || []).push(w); console.log('semilla', seed, r.ok ? 'llega a ' + M : 'CAE en ' + r.at + ' x' + r.x.toFixed(0) + ' ' + r.why, 'mín', Math.min(...r.wins.map(w => w.ms)), 'D cada 300 m:', D.map(d => hard(d).toFixed(2)).join(' '), ((Date.now() - T) / 1000).toFixed(0) + 's');
