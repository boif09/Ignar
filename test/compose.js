// Compone un nivel difícil tramo a tramo, midiendo cada uno desde el estado real. Uso: node test/compose.js <nivel 1-12> <D total> <ventana mínima> <nº tramos> <segundos> <semilla>
const fs = require('fs'), { hard } = require('./gen.js'), { solve, fine } = require('./solve.js'), C = CORE; fine(5, 2);
const [k, goal, minw, N, secs, sd] = process.argv.slice(2).map(Number); let seed = sd * 7907 + k * 131; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, pick = a => a[Math.floor(rnd() * a.length)];
const pal = fs.readFileSync('test/pools.txt', 'utf8').trim().split('\n').map(l => l.split(' ')).find(l => +l[0] === k), P = pal[4].trim().split(','), v = +pal[1];
let pop = fs.readdirSync('test/shots/pool').filter(f => f === k + '.1' || f === k + '.2').flatMap(f => fs.readFileSync('test/shots/pool/' + f, 'utf8').trim().split('\n').filter(Boolean).map(x => JSON.parse(x))).concat(...fs.readdirSync('test/shots/pool').filter(f => f.startsWith('E' + k + '.')).map(f => JSON.parse(fs.readFileSync('test/shots/pool/' + f, 'utf8'))));
const V = k < 3 ? [v, v, v] : [v, +(v + .6).toFixed(1), +(v + (k > 8 ? .3 : 0)).toFixed(1)]; // velocidad de cada tercio
const used = new Set(), T = Date.now(); let txt = 'f4', from = null, tot = 0, wmin = 999, n = 0, log = []; const why = {}; let state = null;
for (let i = 0; i < N; i++) { const third = Math.floor(i / N * 3), first = i === 0 || Math.floor((i - 1) / N * 3) !== third, tg = goal / N * (.65 + .7 * i / (N - 1)); let pre = ''; if (first && i) pre += ' o2 f2 C'; if (first && k >= 3 && i) pre += ' x' + V[third] + ' f2';
  let best = null; const lim = T + secs * 1000 * (i + 1) / N; let tries = 0;
  while (tries++ < 4 || Date.now() < lim) { if (best && (best.e < .18 || Date.now() > lim)) break; if (Date.now() > lim + 4000) break;
    const near = pop.filter(b => !used.has(b.p)).sort((a, b) => Math.abs(a.D - tg) - Math.abs(b.D - tg)); let a = near[Math.floor(rnd() ** 2 * Math.min(near.length, 30))].p.split(' ');
    if (rnd() < .65) for (let q = 0; q < 2; q++) { const j = Math.floor(rnd() * (a.length - 1)); if (a[j][0] === 'f') a[j] = 'f' + pick([0, 1, 1, 2]); else if (rnd() < .6) a[j] = pick(P); else if (a.length < 11) a.splice(j, 0, pick(P), 'f' + pick([1, 1, 2])); }
    const p = a.join(' ').replace(/f0 /g, ''); if (used.has(p) || /(?:^| )(\w)\d+(?: f\d)? \1\d+(?: f\d)? \1\d/.test(p)) continue;
    const body = txt + pre + ' ' + p, L = C.build(body + ' f2 s1 f3', V[0]), end = C.build(body, V[0]).end - 6; n++; const r = solve(L, 0, { from: state, snapX: end - 2.5, stop: true, budget: 1500, ms: 2500 }); if (!r.ok || !r.snap) { why[r.ok ? 'sinsuelo' : 'no:' + r.at] = (why[r.ok ? 'sinsuelo' : 'no:' + r.at] || 0) + 1; continue; }
    const D = hard(r.wins), m = Math.min(999, ...r.wins.map(w => w.ms)); if (m < minw) { why.justo = (why.justo || 0) + 1; continue; } const e = Math.abs(Math.log((D + .01) / (tg + .01))); pop.push({ p, D }); if (!best || e < best.e) best = { e, p, D, m, snap: r.snap, body }; }
  if (!best) { log.push('?'); continue; } used.add(best.p); txt = best.body + ' f2'; state = best.snap; tot += best.D; wmin = Math.min(wmin, best.m); log.push(best.D.toFixed(2)); }
txt += ' o2 f4'; fs.writeFileSync('test/shots/pool/L' + k + '.' + sd + '.json', JSON.stringify({ k, v: V[0], p: txt, D: tot, min: wmin }));
console.log(k, 'D', tot.toFixed(2), '/', goal, 'mín', wmin, 'probados', n, 'largo', C.build(txt, V[0]).end, log.join(' '), JSON.stringify(why));
