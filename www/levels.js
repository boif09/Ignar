/* Niveles de IGNAR: listas de piezas (ver PIECES en core.js). C = brasero (punto de control), o = ascua grande. */
(function (root) {
root.ZONES = [
  { n: 'Galerías de ceniza', dim: 0.12, bg: 'bg1', ink: '#12161d', rim: '#7d8ba0', ac: '#ffb35c', mist: '90,110,135' },
  { n: 'El jardín anegado', dim: 0.2, bg: 'bg2', ink: '#0a1716', rim: '#5fae97', ac: '#a6f0a8', mist: '60,125,115' },
  { n: 'Fundición de cristal', dim: 0.42, bg: 'bg3', ink: '#170f20', rim: '#a87fc4', ac: '#ff7ad0', mist: '120,75,150' },
  { n: 'La torre de las campanas', dim: 0.1, bg: 'bg4', ink: '#0b0d1b', rim: '#c9c6b0', ac: '#ffe9b0', mist: '110,115,165' }
];
root.LEVELS = [
  { n: 'Primera chispa', z: 0, v: 7.6, p: 'f8 s1 f8 s1 f7 g2 f7 u1 f5 o1 f5 g3 f6 d1 f3 s2 f6 C f3 g3 f5 u2 f4 g3 f3 s1 f6 b1 f6 d2 f4 s2 f6 o2 f4 C f2 b1 f4 g4 f5 u2 f3 s1 f5 g3 f4 d3 f3 s2 f7 g3 f4 b2 f4 o2 f4 s2 f6' },
  { n: 'Entre columnas', z: 0, v: 8, p: 'f6 s2 f6 l3 f6 g3 f4 b1 f4 l4 f6 s1 f5 u2 f4 o2 f5 l3 f4 g4 f6 C f3 p1 f6 s2 f5 b2 f4 d3 f4 l5 f5 g4 f4 u3 f3 o2 f4 p2 f6 C f3 s2 f5 l4 f4 b1 f3 g4 f4 u2 f4 p2 f5 s3 f5 l3 f4 o2 f6 g4 f5' },
  { n: 'El pozo viejo', z: 0, v: 8.2, p: 'f6 g4 f5 w5 f6 s2 f5 b2 f4 w5 f5 g4 f4 o2 f5 d5 f4 l4 f5 C f3 w6 f5 p2 f5 s3 f5 d4 f4 b2 f3 u3 f4 w6 f5 o2 f5 g5 f5 C f3 l5 f5 w7 f5 b1 f4 p2 f5 d5 f4 s3 f5 g4 f4 w5 f4 o2 f5 s2 f6' },
  { n: 'Hojas que tiemblan', z: 1, v: 8.3, p: 'f6 c2 f6 s2 f5 h1 f6 c3 f5 g4 f5 h1 f5 o2 f5 c4 f6 l4 f5 h1 f5 C f3 t1 f5 c4 f5 s3 f5 h2 f5 d3 f4 p2 f5 o3 f5 t1 f5 c4 f5 C f3 w6 f5 h2 f4 c4 f5 b2 f4 g5 f5 t2 f4 l5 f5 o3 f5 c4 f6' },
  { n: 'Polillas de luz', z: 1, v: 8.4, p: 'f6 m1 f6 s2 f5 m1 f5 h1 f5 o3 f5 g5 f5 m2 f6 t1 f4 l4 f5 C f3 m2 f5 c4 f5 h2 f5 u3 f4 s3 f5 m2 f5 o3 f5 w6 f5 t2 f5 C f3 m3 f6 b2 f4 d4 f4 p3 f5 h1 f4 m2 f5 l6 f5 s3 f5 o3 f5 m3 f6' },
  { n: 'Aguas profundas', z: 1, v: 8.6, p: 'f6 p3 f5 h2 f5 w7 f5 t2 f4 m2 f5 o3 f5 c4 f5 s3 f5 b3 f5 C f3 l6 f4 g5 f4 h2 f4 w8 f5 m3 f5 o3 f5 d5 f4 t2 f4 p3 f5 C f3 c4 f4 s3 f4 h2 f4 l5 f4 g5 f4 w7 f4 m3 f4 b2 f3 o3 f4 p3 f5 t1 f5' },
  { n: 'Cristal vivo', z: 2, v: 8.6, p: 'f8 k1 f7 s3 f5 k1 f6 h2 f4 r1 f6 o3 f5 k1 f5 g5 f4 r1 f5 v1 f5 C f3 k2 f6 b2 f4 r2 f5 w7 f5 s3 f4 k1 f5 o3 f5 v2 f5 t2 f4 C f3 k2 f5 r2 f5 h2 f4 l5 f4 k2 f5 m2 f4 v2 f5 o3 f4 r2 f4 k1 f6' },
  { n: 'Anillos de forja', z: 2, v: 8.8, p: 'f6 r2 f5 j5 f5 s3 f4 k2 f5 v2 f5 r2 f4 o3 f5 d5 f4 h2 f4 j6 f5 C f3 r3 f5 p3 f4 k2 f5 e1 f4 b3 f4 d5 f3 o3 f4 j5 f4 v3 f5 C f3 m3 f4 r3 f4 w8 f4 k2 f4 t2 f3 l6 f4 d5 f3 r2 f4 o3 f4 k3 f6' },
  { n: 'Horno abierto', z: 2, v: 9, p: 'f6 k3 f5 v3 f4 r3 f4 h2 f4 e2 f4 o3 f4 c4 f4 w8 f4 s3 f4 k2 f4 C f3 j6 f4 m3 f4 v3 f4 d5 f3 t2 f3 r3 f4 k3 f4 o3 f4 p3 f4 e2 f3 C f3 h2 f3 k3 f4 w8 f4 r3 f4 b3 f3 l7 f3 v3 f4 d5 f3 m3 f4 o3 f4 k3 f5' },
  { n: 'La subida', z: 3, v: 9.1, p: 'f6 w8 f5 j6 f4 s3 f4 w8 f4 r3 f4 e2 f3 o3 f4 k2 f4 j6 f4 w7 f4 C f3 v3 f4 m3 f4 w8 f4 h2 f3 k3 f4 d5 f3 p3 f4 o3 f4 e2 f3 r3 f4 C f3 j6 f3 w8 f4 t2 f3 c4 f3 k3 f4 v3 f3 w8 f4 s3 f3 m3 f4 o3 f4 r3 f5' },
  { n: 'Campanas mudas', z: 3, v: 9.4, p: 'f6 k3 f4 e2 f3 p5 f4 r3 f4 h2 f3 v3 f3 o3 f4 w8 f4 m3 f4 t2 f3 C f3 c4 f3 k3 f4 j6 f3 b3 f3 r3 f4 l8 f3 s3 f3 o3 f4 p5 f4 e2 f3 C f3 w8 f3 v3 f3 m3 f3 k3 f4 d5 f3 h2 f3 r3 f3 j6 f3 t2 f3 o3 f4 p5 f4 k2 f5' },
  { n: 'Lo que queda de luz', z: 3, v: 9.8, p: 'f6 r3 f4 k3 f4 w8 f3 v3 f3 p5 f4 e2 f3 o3 f4 m3 f3 h2 f3 j6 f3 s3 f3 k3 f4 C f3 c4 f3 r3 f3 t2 f3 w8 f3 d5 f3 k3 f3 b3 f3 v3 f3 o3 f4 p5 f3 m3 f3 C f3 j6 f3 k3 f3 h2 f3 r3 f3 w8 f3 e2 f3 l8 f3 s3 f3 p5 f3 v3 f3 o3 f4 m3 f3 k3 f3 r3 f6' }
];
// piezas del modo sin fin, por dificultad (todas verificadas por separado a cada velocidad)
root.ENDLESS = [ ['s1', 's2', 'g3', 'u2', 'd2', 'l3', 'b1', 'g4', 'o2'], ['s3', 'l5', 'c4', 'h1', 't1', 'p2', 'w5', 'u3', 'g5', 'b2', 'm1', 'o3'], ['h2', 'm2', 'k1', 'r1', 'v1', 'j5', 't2', 'p3', 'w7', 'e1', 'd5'], ['k2', 'r2', 'v2', 'm3', 'j6', 'w8', 'e2', 'b3', 'k3', 'r3'] ];
root.ENDLESS_V = [8.4, 9, 9.6, 10.2];
})(typeof window !== 'undefined' ? window : globalThis);
