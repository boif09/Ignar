/* Niveles del modo Reto y tramos del modo sin fin. Compuestos y medidos con test/compose.js, test/evolve.js y test/junta.js. */
(function (root) {
root.HARD = [
 {
  "v": 9.2,
  "p": "f4 u1 f2 s2 f2 g4 f1 K f2 f2 g3 f2 u2 f2 s3 f1 g4 f1 K f2 f2 g4 f2 i1 f3 b1 f1 K f2 f2 o2 f2 C u2 f1 g4 f2 s1 f2 l3 f1 K f2 f2 u2 f2 g4 f2 s1 f2 l3 f1 K f2 f2 b1 f1 s3 f2 g3 f1 y1 f1 K f2 f2 o2 f2 C g3 f1 y1 f2 s3 f2 l3 f4 l3 f1 K f2 f2 s1 s1 f2 g3 f3 i1 f1 K f2 f2 o2 f4",
  "D": 0.73
 },
 {
  "v": 9.5,
  "p": "f4 l4 f2 s2 f3 i2 f1 i2 f2 p1 f1 K f2 f2 u2 f1 p1 f2 s3 f1 b1 f1 K f2 f2 s3 f2 p1 f1 s3 f3 b1 f1 K f2 f2 o2 f2 C g4 f3 p1 f1 y2 f1 u2 f1 b1 f2 s3 f1 K f2 f2 l4 f1 u2 f2 s3 f3 b1 f1 K f2 f2 p1 f1 g4 f3 p1 f1 l4 f1 K f2 f2 o2 f2 C p1 f1 l4 f2 g4 f3 s3 f1 g4 f1 K f2 f2 l4 f1 b1 f1 i2 f1 i2 f2 b1 f1 K f2 f2 l4 f2 s2 f1 i2 f1 g4 f2 i2 f2 p1 f1 K f2 f2 o2 f4",
  "D": 0.88
 },
 {
  "v": 9.8,
  "p": "f4 q6 f3 b1 f2 s3 f1 i2 f1 K f2 f2 q6 f1 d4 f2 s3 f2 i2 f1 K f2 f2 q6 f3 s3 f2 i2 f1 i2 f1 K f2 f2 o2 f2 C x10.4 f2 b1 f1 s3 f2 s3 f2 b1 f1 K f2 f2 g5 f2 s2 f2 g5 f3 l3 f1 K f2 f2 q6 f1 q6 f2 p2 f2 s3 f2 s3 f1 w6 f1 K f2 f2 o2 f2 C x9.8 f2 q6 f3 s3 f2 s3 f1 w6 f1 K f2 f2 i2 f1 s2 s2 b1 f1 y2 f1 K f2 f2 q6 f2 l3 f2 s3 f2 s3 f2 w6 f1 K f2 f2 o2 f4",
  "D": 1.77
 },
 {
  "v": 10,
  "p": "f4 z1 f2 c3 f1 s2 f1 h1 f1 K f2 f2 y3 f1 s3 f2 l4 f1 c3 f1 K f2 f2 s2 f2 c4 f2 g5 f2 s2 f1 K f2 f2 o2 f2 C x10.6 f2 c4 f1 c3 f1 s2 f1 h1 f2 z1 f2 y3 f1 K f2 f2 t1 f1 c4 f1 s2 f1 g5 f2 z1 f2 y3 f1 K f2 f2 s3 f1 s2 y3 f1 K f2 f2 o2 f2 C x10 f2 y3 f2 s3 f2 s3 f1 z1 f2 y3 f1 K f2 f2 s2 f1 z1 f1 y3 f1 s2 f2 z1 f1 K f2 f2 c4 f1 s2 f1 g5 f1 z1 y3 f1 K f2 f2 o2 f4",
  "D": 1.94
 },
 {
  "v": 10.2,
  "p": "f4 u2 f2 i2 f2 m1 f1 K f2 f2 i2 f2 u2 f1 s2 f1 m2 f1 K f2 f2 i2 f2 z1 f1 s2 f1 i3 f1 K f2 f2 o2 f2 C x10.8 f2 l3 f2 m1 f1 z1 f1 i3 f1 i2 f1 K f2 f2 i3 f2 s3 f2 s3 f2 h1 f1 K f2 f2 s2 f1 m1 f1 i2 f2 h1 f2 i2 f1 h1 f1 K f2 f2 o2 f2 C x10.2 f2 i3 f1 s3 h1 f1 K f2 f2 i2 f1 s3 f1 m2 m1 f1 h1 f2 m2 f1 K f2 f2 s3 f1 m2 m1 f1 h1 i2 f1 K f2 f2 o2 f4",
  "D": 2.14
 },
 {
  "v": 10.5,
  "p": "f4 c4 f1 q7 f1 m2 q7 q7 f1 d5 f1 K f2 f2 i3 f1 h2 f1 z1 f1 h2 f2 s3 f1 K f2 f2 m2 c4 f2 s3 f1 K f2 f2 h2 f1 s3 f1 h2 f1 s3 f1 K f2 f2 o2 f2 C x11.1 f2 h2 f1 z1 f1 h2 f1 s3 f1 K f2 f2 s3 f1 q7 f2 p3 f1 s3 f2 s3 f1 K f2 f2 q7 f2 s3 f1 m2 f1 s3 f1 h2 f1 K f2 f2 o2 f2 C x10.5 f2 i3 f1 s2 f1 p3 f1 K f2 f2 s3 f1 p3 f2 d5 f1 p3 f1 s3 s3 f1 K f2 f2 q7 f1 s3 f2 d5 f1 s3 f2 m2 f1 h2 f1 K f2 f2 o2 f4",
  "D": 2.6
 },
 {
  "v": 10.9,
  "p": "f4 r2 f1 s3 f2 s2 f1 l4 f1 K f2 f2 l4 f1 s3 f2 l4 f1 K f2 f2 r2 f1 s2 f2 s3 f1 K f2 f2 o2 f2 C x11.5 f2 k2 f1 s2 f2 k2 f1 r2 f1 K f2 f2 z1 f2 r2 f1 s2 f2 s2 f2 l4 f1 K f2 f2 r2 f1 s2 f2 r2 f1 K f2 f2 o2 f2 C x10.9 f2 r2 f1 s2 f1 s2 f1 z1 f1 K f2 f2 s3 f1 r2 f1 s3 f1 K f2 f2 z2 f1 j5 f2 s3 f1 s3 f1 K f2 f2 o2 f4",
  "D": 2.96
 },
 {
  "v": 11.5,
  "p": "f4 c4 f1 s3 y3 f1 d5 e1 f2 l4 f1 K f2 f2 s2 f1 v2 f2 j6 f2 s3 f2 s3 f1 K f2 f2 s3 f1 d5 f2 s3 e1 f2 c4 f1 q8 f1 K f2 f2 s3 v2 z2 q8 f1 K f2 f2 o2 f2 C x12.1 f2 q8 f2 j6 f2 s3 f2 s3 f1 K f2 f2 s3 f2 d5 f2 s3 v2 f2 s2 f1 q8 f1 K f2 f2 s3 f2 d5 f1 s3 c4 f2 c4 f1 q8 f1 K f2 f2 o2 f2 C x11.8 f2 z2 k2 z2 f2 q8 f1 K f2 f2 s3 f1 d5 f1 s3 i3 f2 q8 f1 K f2 f2 c4 f1 d5 f1 s3 e1 f1 c4 f1 q8 f1 K f2 f2 o2 f4",
  "D": 3.17
 },
 {
  "v": 10.7,
  "p": "f4 v2 f1 v2 f2 r1 f1 i3 f2 r1 f1 K f2 f2 k2 f1 v1 f1 s2 f1 s2 f1 y3 f1 v1 f1 K f2 f2 r1 f1 s3 f2 v1 f1 r1 f1 K f2 f2 k1 f1 s3 f2 s3 f2 y3 f1 K f2 f2 o2 f2 C x11.3 f2 v2 k1 f1 s2 f2 s3 f1 K f2 f2 v1 v2 f1 k2 f2 s2 f2 s3 f1 K f2 f2 r1 i3 f1 s2 f2 s2 f2 r1 f1 K f2 f2 o2 f2 C x10.7 f2 v2 f1 s3 f1 r1 f1 K f2 f2 s2 f2 r1 f2 s2 f2 s3 f1 K f2 f2 i3 f1 s2 f2 s2 f2 r1 f1 K f2 f2 o2 f4",
  "D": 3.17
 },
 {
  "v": 11.2,
  "p": "f4 r2 f2 s3 f1 r2 f1 b2 f1 e1 f1 K f2 f2 s3 f2 r2 f1 z2 f2 s3 f1 b2 z2 f1 K f2 f2 z2 f1 k2 f2 s3 f1 i3 r2 f1 s3 f1 K f2 f2 o2 f2 C x11.8 f2 z2 f2 z2 k2 f2 s3 f1 s3 f1 K f2 f2 z2 f1 k2 f2 i3 s2 f1 r2 f1 s3 f1 K f2 f2 r2 v2 s3 f1 e1 f1 b2 f1 e1 f1 K f2 f2 o2 f2 C x11.5 f2 z2 f2 z2 f2 k2 f2 i3 f1 s3 f1 s3 f1 K f2 f2 z2 f1 s3 f1 r2 f2 s3 f1 K f2 f2 r2 s3 f1 e1 f1 b2 f1 e1 f1 K f2 f2 o2 f4",
  "D": 4.39
 },
 {
  "v": 12.4,
  "p": "f4 r3 f1 v2 f1 z2 f2 q9 f1 s3 f2 q9 f1 K f2 f2 r3 f2 s3 f1 q9 f1 q9 f1 r3 f1 K f2 f2 r3 f1 r3 f2 h2 f2 k2 f2 r3 f1 K f2 f2 o2 f2 C x13 f2 r3 f2 m3 f2 m3 f2 k2 f1 r3 f1 K f2 f2 r3 f2 m3 f1 k2 r3 f1 K f2 f2 r3 f2 s3 f2 z2 f1 q9 f1 c4 f1 r3 f1 K f2 f2 o2 f2 C x12.7 f2 r3 f2 s3 f1 q9 f1 c4 f1 r3 f1 K f2 f2 r3 f2 m3 f1 m3 f2 k2 f1 r3 f1 K f2 f2 s3 f1 r3 f2 m3 f2 r3 f1 r3 f1 K f2 f2 o2 f4",
  "D": 4.75
 },
 {
  "v": 11.9,
  "p": "f4 k2 f2 e1 f2 k2 f2 r2 f2 s2 f1 K f2 f2 s2 f1 r2 f1 v2 f1 s2 f1 K f2 f2 s2 f1 r2 f2 v2 f2 s2 f1 K f2 f2 v2 e1 f2 k2 s3 f1 m2 f2 r2 f2 s2 f1 K f2 f2 o2 f2 C x12.5 f2 k2 e1 f2 s2 f2 k2 s3 f1 r2 f2 s2 f1 K f2 f2 m2 e1 f2 s2 k2 s3 f1 r2 f2 i3 f1 K f2 f2 k2 e1 f1 s2 f2 z2 s3 f1 r2 f2 i3 f1 K f2 f2 o2 f2 C x12.2 f2 k2 e1 f2 s2 k2 s3 f1 r2 f2 s2 f1 K f2 f2 k2 e1 f2 k2 m2 f1 r2 f2 s2 f1 K f2 f2 v2 s3 f1 v2 f2 s2 f1 e1 f2 s3 f1 K f2 f2 o2 f4",
  "D": 5.53
 }
];
root.STRICT = .35;
root.TIER_LEN = 120;
root.TIERS = [
 {
  "v": 8.6,
  "p": [
   "u1 f3 y1 f4 i1 f3",
   "b1 f3 g3 f4 s2 f3",
   "u1 f3 s1 f4 y1 f3",
   "u1 f3 s2 f3",
   "b1 f4 s2 f4 s1 f3",
   "s1 f4 g4 f3 s1 f3",
   "i1 f4 g3 f3",
   "u1 f3 s1 f3",
   "l3 f3 i1 f3",
   "u1 f4 b1 f3 s2 f3",
   "g4 f3 s1 f3",
   "s1 f3 i1 f3",
   "g4 f3 i1 f4 g3 f3",
   "s1 f3 g3 f4 g3 f3",
   "b1 f3 g3 f3",
   "g4 f3 s2 f3 g4 f3",
   "y1 f3 g3 f4 i1 f3",
   "s2 f3 i1 f3"
  ]
 },
 {
  "v": 9.2,
  "p": [
   "u1 f2 s2 f1 g4 f3",
   "b1 f1 u2 f2 g3 f1 l3 f3",
   "g3 f1 s3 f3 l3 f3",
   "s1 f3 s1 f3 y1 f3",
   "l3 f1 y1 f1 s3 f1 s1 f3",
   "s1 f2 s1 f2 g3 f3 i1 f3",
   "u2 f1 i1 f2 l3 f3",
   "g4 f2 i1 f3 b1 f3",
   "l3 f2 u2 f3 s1 f3",
   "s1 f2 l3 f1 g3 f3",
   "g3 f1 y1 f2 i1 f3 l3 f3",
   "s3 f2 y1 f2 g3 f2 s2 f3"
  ]
 },
 {
  "v": 9.5,
  "p": [
   "u2 f1 s3 f3 b1 f3",
   "s2 f3 u2 f1 b1 f2 s3 f3",
   "p1 f1 g4 f3 p1 f3 l4 f3",
   "l4 f2 s2 f3 i2 f1 i2 f2 p1 f3",
   "l4 f2 s2 f3 i2 f2 p1 f3",
   "l4 f2 s2 f1 i2 f1 i2 f2 p1 f3",
   "u2 f3 d2 f1 i2 f1 d2 f3",
   "s3 f3 s3 f3 l4 f3"
  ]
 },
 {
  "v": 9.8,
  "p": [
   "q6 f3 d4 f2 s3 f2 i2 f3",
   "q6 f3 s3 f2 i2 f1 i2 f3",
   "i2 f2 b1 f3 l3 f2 l3 f3 y2 f1 p2 f3",
   "q6 f3 s3 f2 i2 i2 f3",
   "s3 f1 d4 f2 s2 f1 b1 f3",
   "i2 f2 b1 f3 p2 f2 l3 f3 y2 f1 p2 f3",
   "y2 f1 s3 f1 b1 f3",
   "s2 f3 s2 f2 w6 f2 g5 f3",
   "g5 f2 s2 f2 g5 f3 l3 f3",
   "b1 f2 i2 f2 s2 f3 b1 f3",
   "q6 f3 s3 f2 s3 f1 w6 f3",
   "b1 f1 s3 f1 b1 f3",
   "q6 f1 s2 f2 i2 f3"
  ]
 },
 {
  "v": 10,
  "p": [
   "c4 f2 g5 f2 h1 f2 s2 f3",
   "s2 f2 c4 f2 g5 f2 s2 f3",
   "t1 f2 h1 f2 y3 f1 z1 f2 s2 f3",
   "h1 f2 y3 f1 s2 f3",
   "y3 f1 s3 f2 l4 f1 c3 f3",
   "s2 f1 z1 f2 l4 f1 y3 f3",
   "z1 f1 t1 f1 l4 f1 s2 f3",
   "s2 f1 h1 f2 g5 f1 t1 f3",
   "y3 f2 s3 f1 h1 f2 z1 f3",
   "t1 f1 y3 f1 s3 f2 z1 f1 c3 f3",
   "y3 f2 s3 f1 z1 f2 y3 f3",
   "h1 f1 s3 f2 g5 f3",
   "s3 f2 g5 f2 s3 f1 g5 f3",
   "c4 f2 c3 f1 t1 f2 c3 f3",
   "s3 f1 t1 f2 z1 f1 h1 f3"
  ]
 },
 {
  "v": 10.2,
  "p": [
   "l3 f2 z1 f1 s2 f2 l3 f3",
   "m1 f1 z1 f1 i3 f2 i2 f3",
   "m1 f2 s2 f2 i3 f2 s2 f3",
   "m1 f1 z1 f1 m2 f2 i2 f3",
   "z1 f1 m1 f1 z1 f1 i3 f2 i2 f3",
   "m2 f1 s3 f1 m2 f3",
   "i3 f2 s3 f2 h1 f3",
   "i2 f2 z1 f1 s2 f1 i3 f3",
   "m1 f1 s2 f2 i3 f2 s2 f3",
   "i3 f2 s2 f1 l3 f3",
   "s3 f1 m2 f1 h1 f2 i2 f3",
   "h1 f2 m2 f1 i2 f2 m1 f3",
   "z1 f2 i2 f2 m1 f3",
   "h1 f2 z1 f1 s2 f3"
  ]
 },
 {
  "v": 10.5,
  "p": [
   "c4 f2 s2 y3 f2 l4 f1 l4 f2 i3 f3",
   "s2 f2 s2 y3 f2 l4 f1 l4 f2 i3 f3",
   "s2 f2 s2 y3 f2 l4 f1 l4 f2 s3 f3",
   "c4 f2 s2 y3 f2 l4 f1 l4 i3 f3",
   "c4 f2 s2 y3 f2 l4 f1 i3 f2 i3 f3",
   "c4 f2 s2 y3 q7 l4 f2 l4 f3",
   "h2 f1 z1 f1 h2 f1 s3 f3",
   "h2 f1 z1 f1 h2 f1 z1 f3",
   "c4 f2 s2 y3 f2 q7 f1 l4 f2 c4 f3",
   "m2 f1 q7 f2 s3 f3",
   "s3 f1 q7 f2 p3 f1 s3 f2 s3 f3",
   "h2 f1 z1 f1 h2 f1 q7 f3",
   "m2 f2 z1 f2 c4 f3",
   "c4 f1 h2 f2 d5 f2 s3 f3",
   "q7 f2 s3 f1 d5 f1 h2 f3",
   "s3 f1 q7 f2 s3 f2 m2 f3"
  ]
 },
 {
  "v": 10.7,
  "p": [
   "k1 f1 s3 f2 s3 f2 y3 f3",
   "r1 f1 s3 f2 y3 f1 r1 f3",
   "r1 f2 s3 f1 y3 f3",
   "k1 f1 s3 f2 s3 i3 f3",
   "y3 f2 v2 f2 r1 f1 r1 f1 s2 f3",
   "s2 f1 r1 f1 v1 f1 r1 f1 i3 f3",
   "k1 f1 s3 f2 s3 f2 v2 f3",
   "y3 f1 v2 f2 r1 f1 r1 f1 s2 f3",
   "k1 f1 v2 f2 s3 f1 r1 f3",
   "k1 f1 s3 f1 y3 f1 r1 f3",
   "k2 f1 s2 f1 y3 f1 v1 f3",
   "k2 f1 s2 f2 v1 f1 s2 f3",
   "v2 f1 s2 f1 v2 f1 s2 f3",
   "i3 f1 s2 f2 i3 f2 s2 f3"
  ]
 },
 {
  "v": 10.9,
  "p": [
   "r2 f1 s2 f2 s3 f3",
   "r2 f1 s3 f2 s2 f1 l4 f3",
   "k2 f1 s2 f2 k2 f1 s3 f1 d5 f1 r2 f3",
   "k2 f1 s2 f2 k2 f1 s3 f1 d5 f1 s3 f3",
   "r2 f2 s3 f1 r2 f1 k2 f3",
   "l4 f1 r2 f1 s3 f3",
   "l4 f2 r2 f1 s3 f3",
   "r2 f1 s2 r2 f3",
   "d5 f2 z2 f1 s2 f3",
   "z1 f1 s2 f2 z1 f3",
   "j5 f2 z2 f2 d5 f1 z2 f3",
   "j5 f2 z2 f1 j5 f2 z2 f3",
   "j5 f1 z2 f1 k2 f3",
   "j5 f2 z1 f2 k2 f3",
   "k2 f2 d5 f2 j5 f2 z1 f3",
   "l4 f2 j5 f2 k2 f3",
   "j5 f2 z2 f1 j5 f1 l4 f3"
  ]
 },
 {
  "v": 11.2,
  "p": [
   "z2 f2 r2 f1 z2 f2 s3 f1 b2 z2 f3",
   "s3 f2 z2 f2 i3 f2 b2 f1 z2 f3",
   "b2 f2 v2 s2 f1 i3 f3",
   "s3 f2 s2 f2 i3 f1 b2 f2 z2 f3",
   "s3 i3 f1 z2 f2 i3 f2 b2 f2 z2 f3",
   "s2 f2 s3 f2 r2 i3 f3",
   "s3 f1 i3 f1 s3 f2 s2 f1 k2 f3",
   "s3 f2 z2 f2 i3 f2 b2 f2 z2 f3",
   "b2 f2 v2 s2 f1 z2 f3"
  ]
 },
 {
  "v": 11.5,
  "p": [
   "d5 f2 q8 f1 y3 s3 f2 s3 f3",
   "s3 d5 z2 f2 q8 f3",
   "d5 f1 q8 f1 y3 s3 f2 s3 f3",
   "d5 f2 q8 y3 s3 f2 s3 f3",
   "d5 f2 q8 f1 y3 s2 f2 s3 f3",
   "d5 f2 q8 y3 s2 f2 s3 f3",
   "d5 f2 s3 f1 y3 s3 f2 s3 f3",
   "j6 f2 i3 f2 j6 f2 z2 f2 j6 f3"
  ]
 },
 {
  "v": 11.9,
  "p": [
   "s3 f1 s3 f1 i3 c4 f3",
   "s3 f1 s3 f1 k2 c4 f3",
   "k2 f2 e1 f2 k2 f2 r2 f2 s2 f3",
   "c4 f1 s2 f1 r2 v2 f1 s2 f3",
   "c4 f1 s2 f1 r2 f1 v2 f2 s2 f3",
   "s2 f1 r2 f2 v2 f1 s3 f3",
   "s3 f2 s3 f2 k2 f1 c4 f3",
   "s3 f2 s3 f1 k2 c4 f3",
   "s3 f2 s3 f1 k2 f1 c4 f3",
   "s3 f2 s3 f2 k2 f1 k2 f3",
   "e1 f2 r2 f2 l4 f1 z2 f3",
   "s2 f1 r2 f2 v2 f2 s2 f3"
  ]
 },
 {
  "v": 12.4,
  "p": [
   "r3 f1 s3 f1 q9 f1 c4 f1 r3 f3",
   "r3 f1 s3 f1 q9 f1 k2 f2 v2 f1 r3 f3",
   "l5 f2 s3 f1 q9 f1 c4 f1 r3 f3",
   "r3 f2 m3 f2 k2 f2 r3 f3",
   "p3 f1 v2 f1 y3 f2 v2 f2 r3 f1 p3 f3",
   "p3 f1 v2 f1 i4 f1 s3 f1 r3 f2 p3 f3",
   "r3 f2 s3 f1 q9 f1 c4 f1 r3 f3",
   "m3 f1 p3 f2 m3 f2 y3 f3",
   "z2 f1 k2 f2 s2 f1 h2 f3",
   "i4 f2 h2 f1 k2 f1 y3 f1 h2 f3",
   "z2 f1 h2 f2 z2 f2 s2 f3",
   "v2 f1 e2 f1 s3 f2 h2 f3",
   "s3 f1 v2 f2 l5 f2 s3 f2 e2 f3",
   "e2 f1 q9 f1 s2 f2 q9 f3",
   "i4 f1 c4 f1 z2 f2 l5 f1 m3 f3",
   "s2 f2 m3 f1 y3 f1 q9 f3"
  ]
 }
];
})(typeof window !== 'undefined' ? window : globalThis);
