// こうえん: a spring neighbourhood park as a pop-up paper diorama (trial for なんで？ずかん). Own palette, ground and pieces.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { layeredCard } from 'papercraft/lib/paperkit-3d.js';
import * as EX from 'papercraft/examples/countryside.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from './harness.js';

const C = { ground: '#d6dcae', wash: '#b4cc8c', washB: '#c9d79a', washWarm: '#e2dcae', path: '#f1e3bf', sand: '#ecd093', sandD: '#d9b672',
  leafA: '#5f9d5c', leafB: '#86b96a', leafC: '#f0a9b8', bush: '#4f9a78', bushB: '#8fb65e', trunk: '#7a5236', ink: '#3a2a1c',
  red: '#d9573f', blue: '#3f8ec6', yellow: '#f2c24d', cream: '#fff3dc', steel: '#7f93ab', wood: '#b9824e', skin: '#fbdcc4',
  hill: '#8fb37c', hillB: '#aecb92', stone: '#b9ad98' };
const pathL = P2.pathLine([[-34, 12], [-20, 4], [-13, -6], [-2, -12], [10, -11], [19, -4], [30, -9], [44, -22]]);
const SAND = { x: -6.5, z: 1.5, rx: 6.2, rz: 3.6 };
const sandPts = (k) => Array.from({ length: 40 }, (_, i) => { const a = i / 40 * Math.PI * 2, w = 1 + 0.06 * Math.sin(a * 3 + 1) + 0.04 * Math.sin(a * 5); return [SAND.x + Math.cos(a) * SAND.rx * k * w, SAND.z + Math.sin(a) * SAND.rz * k * w]; });
const inSand = (x, z, k = 1) => ((x - SAND.x) / (SAND.rx * k)) ** 2 + ((z - SAND.z) / (SAND.rz * k)) ** 2 < 1;
const PLAY = [3, -3];
const QQ = new URLSearchParams(location.search);
const TALL = innerHeight > innerWidth * 1.2;
const H = createHarness({ ground: C.ground, view: TALL ? { pitch: +(QQ.get('pi') || 48), dist: 62, target: [3, 1.5, +(QQ.get('tz') || 4)], closer: +(QQ.get('cl') || 1.2) } : { pitch: 46, dist: 62, target: [2, 1.5, -5] }, bounds: { x0: -64, x1: 64, z0: -62, z1: 38 }, play: false, subject: PLAY, focus: [3, 1.5, -3] });
const { flags } = H;
let RES = 1;
const popup = (pts, paint, o = {}) => H.popup(pts, paint, { res: RES, ...o });

H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
  washes([C.wash, C.wash, C.washB, C.washB, C.washWarm]);
  torn(bandOf(pathL.pts, 1.7), C.path);
  line(pathL.pts, 1.6, P2.rgba('#fbf1d8', 0.45));
  for (let k = 0; k < 900; k++) { const p = pathL.pts[Math.floor(rnd() * pathL.pts.length)], x = p[0] + (rnd() - 0.5) * 2.8, z = p[1] + (rnd() - 0.5) * 2.8; if (pathL.dist(x, z) > 1.4) continue; const r = (0.05 + rnd() * 0.06) * ppu;
    g.fillStyle = rnd() < 0.6 ? P2.rgba(P2.shade(C.path, -0.3), 0.5) : P2.rgba('#fff6e2', 0.7); g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill(); }
  // the sandpit: a pale rim, the sand, a darker dug middle, rake lines and dots
  torn(sandPts(1.14), '#f6ecd0'); torn(sandPts(1.0), C.sand, 'rgba(255,246,220,0.5)'); torn(sandPts(0.55), P2.rgba(C.sandD, 0.45), 'rgba(0,0,0,0)');
  for (let k = 0; k < 220; k++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.9, x = SAND.x + Math.cos(a) * SAND.rx * r, z = SAND.z + Math.sin(a) * SAND.rz * r, l = (0.5 + rnd() * 0.8) * ppu;
    g.strokeStyle = k % 3 ? P2.rgba('#fff3d0', 0.75) : P2.rgba(P2.shade(C.sandD, -0.2), 0.5); g.lineWidth = 0.1 * ppu; g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.12 * ppu, X(x) + l / 2, Z(z)); g.stroke(); }
  // a play mat under the swing and slide: a torn warm patch with a dotted border
  const mat = Array.from({ length: 36 }, (_, i) => { const a = i / 36 * 6.283; return [PLAY[0] + 5 + Math.cos(a) * 15 * (1 + 0.05 * Math.sin(a * 4)), PLAY[1] - 3 + Math.sin(a) * 7.5 * (1 + 0.06 * Math.sin(a * 3 + 2))]; });
  torn(mat, P2.rgba('#e9d9a6', 0.85));
  drifts((x, y) => {
    if (rnd() < 0.7) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#6f9a52' : '#8fb262', 0.8); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 5 - rnd() * 5); g.stroke(); }
    else { g.fillStyle = ['#fff3dc', '#f0a9b8', '#f2c24d'][Math.floor(rnd() * 3)]; for (let q = 0; q < 5; q++) { const t = q / 5 * 6.283; g.beginPath(); g.arc(x + Math.cos(t) * 2.2, y + Math.sin(t) * 2.2, 1.6, 0, 7); g.fill(); } }
  });
});

let rnd = P2.rng(77);
const D = P2.draw2, between = (a, b) => a + rnd() * (b - a);
const mound = (w, h, lobes = 7, depth = 0.18) => P2.shape.mound(rnd, { w, h, lobes, depth });
const tuft = (w, h, n) => P2.shape.mound(rnd, { w, h, lobes: n, depth: 0.42 });
const peak = (w, h, lean = 0.15) => { const p = [[w / 2, 0]]; for (let i = 1; i < 28; i++) { const t = i / 28, x = w / 2 - t * w, k = Math.min(1, Math.abs(x / (w / 2) - lean)); p.push([x, h * (1 - Math.pow(k, 1.7)) * (0.95 + 0.05 * Math.sin(t * 11))]); } p.push([-w / 2, 0]); return p; };
const rot = (g, x, y, a, fn) => { g.save(); g.translate(x, y); g.rotate(a); fn(); g.restore(); };
const half = (g, x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI); g.closePath(); g.fill(); };
const text = (g, s, x, y, size) => { g.save(); g.translate(x, y); g.scale(size / 40, -size / 40); g.font = '900 40px "Arial Rounded MT Bold", "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); };
// a child: toy proportions (big head), drawn back to front; pose: 'stand' | 'sit' | 'cheer'
function kidParts(g, ink, { shirt, hair, pants, pose = 'stand', x = 0, y = 0, s = 1, mouth = 'smile', stripe = null }) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const F = (c, how) => { g.fillStyle = ink(c, how); };
  if (pose === 'sit') { F(pants); D.rect(g, -0.1, 0.55, 1.05, 0.36, 0.16); D.rect(g, 0.62, -0.2, 0.34, 0.95, 0.14); F('#4a3b36'); D.rect(g, 0.58, -0.32, 0.52, 0.22, 0.1); }
  else { F(pants); D.rect(g, -0.42, 0.05, 0.36, 1.0, 0.12); D.rect(g, 0.06, 0.05, 0.36, 1.0, 0.12); F('#4a3b36'); D.rect(g, -0.5, 0, 0.48, 0.22, 0.1); D.rect(g, 0.02, 0, 0.48, 0.22, 0.1); }
  F(shirt);
  if (pose === 'cheer') { rot(g, -0.5, 1.75, 0.5, () => D.rect(g, -0.16, 0, 0.32, 0.95, 0.15)); rot(g, 0.5, 1.75, -0.5, () => D.rect(g, -0.16, 0, 0.32, 0.95, 0.15)); }
  else { rot(g, -0.52, 1.8, 2.75, () => D.rect(g, -0.16, 0, 0.32, 0.9, 0.15)); rot(g, 0.52, 1.8, -2.75, () => D.rect(g, -0.16, 0, 0.32, 0.9, 0.15)); }
  D.poly(g, [[-0.62, 0.85], [0.62, 0.85], [0.5, 1.95], [-0.5, 1.95]]);
  if (stripe) { F(stripe); D.rect(g, -0.58, 1.2, 1.16, 0.2); D.rect(g, -0.54, 1.55, 1.08, 0.2); }
  F(C.skin);
  if (pose === 'cheer') { D.ell(g, -0.98, 2.62, 0.2, 0.2); D.ell(g, 0.98, 2.62, 0.2, 0.2); } else { D.ell(g, -0.86, 1.0, 0.19, 0.19); D.ell(g, 0.86, 1.0, 0.19, 0.19); }
  D.ell(g, 0, 2.55, 0.78, 0.74);
  F(hair); half(g, 0, 2.66, 0.8, 0.68); D.ell(g, -0.66, 2.6, 0.16, 0.3); D.ell(g, 0.66, 2.6, 0.16, 0.3);
  F('#3a2e2a', 'print'); D.ell(g, -0.27, 2.45, 0.075, 0.09); D.ell(g, 0.27, 2.45, 0.075, 0.09);
  F('#f3a59a', 'print'); D.ell(g, -0.48, 2.25, 0.13, 0.1); D.ell(g, 0.48, 2.25, 0.13, 0.1);
  F('#b5564a', 'print'); if (mouth === 'open') D.ell(g, 0, 2.17, 0.13, 0.15); else { g.beginPath(); g.ellipse(0, 2.24, 0.2, 0.13, 0, Math.PI, Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
}
const kid = (o) => P2.drawnPiece((g, ink) => kidParts(g, ink, o), { w: 3.2, h: 3.9, name: 'kid' });
const K = {
  tree: (leaf) => { const h = between(8, 10.5), w = h * between(0.78, 0.9); return [P2.roughen(EX.shape.tree(rnd, { w, h, lobes: 7 + Math.floor(rnd() * 3), canopy: 0.76, trunk: 0.24 }), rnd), EX.paintTree({ leaf: leaf || [C.leafA, C.leafB, C.leafA][Math.floor(rnd() * 3)], trunk: C.trunk, ink: C.ink }, { trunkTop: 0.24 })]; },
  shrub: () => { const w = between(4, 5); return [P2.roughen(mound(w, w * 0.6, 9, 0.12), rnd), EX.paintBush({ leaf: C.leafB }, { bands: 2 })]; },
  flowers: () => [P2.roughen(mound(6, 2.0, 11, 0.25), rnd), EX.paintBush({ leaf: '#79a868' }, { bands: 0, flowers: true, motifs: false })],
  tuft: () => [tuft(3.4, 2.2, 7), EX.paintBush({ leaf: '#93b866' }, { bands: 2, flowers: false, motifs: false })],
  rock: () => { const w = between(3, 4.2); return [P2.roughen(mound(w, w * 0.5, 4, 0.1), rnd), EX.paintRock({ stone: C.stone, ink: C.ink })]; },
  hill: (k) => [P2.roughen(peak(12 - k * 1.8, 8 - k * 1.8), rnd), EX.paintHill({ ground: P2.shade(C.hill, -0.16 + k * 0.12), accent: '#fff3dc', ink: C.ink })],
  bench: () => [EX.props.bench(2.2), EX.paintWood({ wood: C.wood })],
  // the swing: an A-frame card, and each seat on its ropes as its own card hanging just in front of it
  swing: () => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); };
    F('#3a7fb4'); D.poly(g, [[-4.7, 0], [-3.9, 0], [-3.1, 6.9], [-3.7, 6.9]]); D.poly(g, [[4.7, 0], [3.9, 0], [3.1, 6.9], [3.7, 6.9]]);
    F(C.red); D.rect(g, -3.9, 6.7, 7.8, 0.62, 0.3);
    F(C.cream, 'print'); D.rect(g, -3.5, 6.9, 7.0, 0.12); }, { w: 9.8, h: 7.6, simplify: 1.2, name: 'swing' }),
  seat: (rider) => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); };
    F(C.cream); D.rect(g, -0.72, 1.9, 0.24, 4.9); D.rect(g, 0.48, 1.9, 0.24, 4.9);
    F(C.yellow); D.rect(g, -0.95, 1.62, 1.9, 0.36, 0.14);
    if (rider) kidParts(g, ink, { shirt: '#f29a3c', hair: '#6b4a36', pants: '#7a5cc4', pose: 'sit', x: -0.15, y: 1.5, s: 0.95 }); }, { w: 3.4, h: 7.0, simplify: 1.2, name: 'seat' }),
  // the slide from the side: ladder, deck with a little roof, the chute
  slide: () => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); };
    F(C.steel); D.rect(g, -3.6, 0, 0.36, 4.6); D.rect(g, -2.1, 0, 0.36, 4.6); for (const y of [0.8, 1.7, 2.6, 3.5]) D.rect(g, -3.5, y, 1.6, 0.26);
    F(C.yellow); D.poly(g, [[-1.8, 4.3], [-1.2, 4.6], [3.9, 0.5], [4.4, 0.5], [4.4, 0], [3.4, 0], [-1.8, 3.6]]);
    F(C.red); D.rect(g, -3.9, 4.2, 2.6, 0.5, 0.2); D.rect(g, -3.75, 4.6, 0.3, 1.9); D.rect(g, -1.85, 4.6, 0.3, 1.9); D.poly(g, [[-4.3, 6.3], [-2.65, 7.5], [-1.0, 6.3]]);
    F(C.cream, 'print'); for (const [x, y] of [[-0.3, 3.35], [1.0, 2.3], [2.3, 1.25]]) rot(g, x, y, -0.68, () => D.rect(g, -0.4, 0, 0.8, 0.14));
    kidParts(g, ink, { shirt: C.blue, hair: '#3a2e2a', pants: '#e8664a', pose: 'cheer', x: -2.65, y: 4.7, s: 0.62, mouth: 'open' }); }, { w: 9.2, h: 7.7, simplify: 1.2, name: 'slide' }),
  seesaw: () => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); };
    F(C.steel); D.poly(g, [[-0.8, 0], [0.8, 0], [0, 1.5]]);
    rot(g, 0, 1.45, 0.14, () => { F(C.wood); D.rect(g, -4.2, -0.16, 8.4, 0.34, 0.12); F(C.red); D.rect(g, -3.3, 0.18, 0.2, 0.7); D.rect(g, 3.1, 0.18, 0.2, 0.7);
      kidParts(g, ink, { shirt: '#e8664a', hair: '#3a2e2a', pants: '#4a6a8a', pose: 'sit', x: -4.0, y: -0.38, s: 0.82 });
      g.save(); g.scale(-1, 1); kidParts(g, ink, { shirt: '#8fd080', hair: '#8a5a3a', pants: '#d8960f', pose: 'sit', x: -4.0, y: -0.38, s: 0.82, mouth: 'open' }); g.restore(); }); }, { w: 10.4, h: 4.6, simplify: 1.2, name: 'seesaw' }),
  castle: () => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); };
    F('#e2c27c'); D.rect(g, -1.5, 0, 3.0, 1.3); F('#ecd093'); D.rect(g, -1.9, 0, 0.8, 1.9); D.rect(g, 1.1, 0, 0.8, 1.9); for (const x of [-1.2, -0.3, 0.6]) D.rect(g, x, 1.2, 0.5, 0.4);
    F('#d9b672'); D.poly(g, [[-2.05, 1.85], [-1.5, 2.7], [-0.95, 1.85]]); D.poly(g, [[0.95, 1.85], [1.5, 2.7], [2.05, 1.85]]);
    F('#c79a55', 'print'); half(g, 0, 0, 0.42, 0.75); F(C.red); D.rect(g, -0.06, 1.5, 0.12, 1.2); D.poly(g, [[0.04, 2.7], [0.04, 2.15], [0.8, 2.42]]); }, { w: 4.4, h: 3.0, simplify: 1.2, name: 'castle' }),
  bucket: () => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); }; F(C.red); D.poly(g, [[-0.5, 0], [0.5, 0], [0.68, 1.0], [-0.68, 1.0]]); F(C.cream); D.rect(g, -0.72, 0.9, 1.44, 0.2, 0.08);
    F(C.blue); rot(g, 1.25, 0, -0.35, () => { D.rect(g, -0.09, 0.4, 0.18, 1.1, 0.08); D.ell(g, 0, 0.36, 0.3, 0.4); }); D.rect(g, 0.4, 0, 1.1, 0.14); }, { w: 4.2, h: 2.0, name: 'bucket' }),
  balloons: () => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); };
    F(C.wood); D.rect(g, -0.12, 0, 0.24, 2.4); F(C.cream); D.rect(g, -0.05, 2.3, 0.1, 1.6); rot(g, 0, 2.4, 0.5, () => D.rect(g, -0.05, 0, 0.1, 1.9)); rot(g, 0, 2.4, -0.5, () => D.rect(g, -0.05, 0, 0.1, 1.9));
    F(C.blue); D.ell(g, -1.0, 4.3, 0.8, 0.95); F(C.yellow); D.ell(g, 1.0, 4.3, 0.8, 0.95); F(C.red); D.ell(g, 0, 4.9, 0.88, 1.05);
    F('#fff6e0', 'print'); D.ell(g, -0.3, 5.3, 0.16, 0.26, 0.5); D.ell(g, -1.3, 4.65, 0.14, 0.22, 0.5); D.ell(g, 0.72, 4.65, 0.14, 0.22, 0.5); }, { w: 4.2, h: 6.2, simplify: 1.2, name: 'balloons' }),
  lamp: () => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); }; F('#4f6076'); D.rect(g, -0.12, 0, 0.24, 4.2); D.rect(g, -0.4, 0, 0.8, 0.22, 0.08); F('#ffe9a8'); D.ell(g, 0, 4.6, 0.55, 0.6); F('#4f6076'); D.poly(g, [[-0.7, 5.05], [0, 5.5], [0.7, 5.05]]); }, { w: 1.8, h: 5.7, name: 'lamp' }),
  // the app's own mark: a round paper tag with a question mark on a short stick
  tag: (col) => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); }; F(C.wood); D.rect(g, -0.09, 0, 0.18, 1.5); F(col); D.ell(g, 0, 2.1, 0.95, 0.95); F(C.cream); D.ell(g, 0, 2.1, 0.74, 0.74); F(col, 'print'); text(g, '?', 0, 2.06, 1.15); }, { w: 2.2, h: 3.2, name: 'tag' }),
  dog: () => P2.drawnPiece((g, ink) => { const F = (c, h) => { g.fillStyle = ink(c, h); }; F('#c98a4a'); D.rect(g, -0.75, 0, 0.26, 0.7, 0.1); D.rect(g, 0.35, 0, 0.26, 0.7, 0.1); rot(g, -0.85, 0.95, 0.7, () => D.rect(g, -0.09, 0, 0.18, 0.75, 0.09));
    D.ell(g, -0.1, 0.85, 0.9, 0.45); F('#fff3dc'); D.ell(g, 0.2, 0.72, 0.42, 0.26); F('#c98a4a'); D.ell(g, 0.85, 1.35, 0.5, 0.46); F('#8a5a3a'); D.ell(g, 0.5, 1.5, 0.17, 0.36, 0.3); F('#3a2e2a', 'print'); D.ell(g, 0.98, 1.42, 0.06, 0.07); D.ell(g, 1.3, 1.25, 0.09, 0.07); }, { w: 3.0, h: 2.0, name: 'dog' }),
};
function bushStack(x, z, { yaw = 0, scale = 1, sway = 0.6 } = {}) {
  const w = between(5.5, 7.5), col = rnd() < 0.55 ? C.bush : C.bushB, inner = P2.mix(col, col === C.bush ? '#e6efb4' : '#f6c8cf', 0.55);
  const node = layeredCard([
    { pts: P2.roughen(mound(w, w * 0.42, 6, 0.2), rnd), paint: EX.paintBush({ leaf: P2.shade(col, -0.1) }, { bands: 0, motifs: false, grass: false }) },
    { pts: P2.roughen(mound(w * 0.74, w * 0.3, 5, 0.14), rnd), paint: EX.paintBush({ leaf: inner, stem: P2.shade(col, -0.35) }, { bands: 0 }), z: 0.4 },
  ], H.cardOpts(x, z, scale, null, RES));
  return popup(null, null, { node, height: w * 0.42, x, z, yaw, scale, sway });
}
const keepOut = [], mark = (x, z, r) => keepOut.push([x, z, r]);
const free = (x, z, m = 0) => pathL.dist(x, z) > 2.2 + m && !inSand(x, z, 1.25 + m * 0.1) && keepOut.every(([hx, hz, r]) => Math.hypot(x - hx, z - hz) > r + m);
const FLOWERS = [];

if (flags.TEST) { { const sw = K.swing(); console.log('VALID swing', JSON.stringify(P2.validateOutline(sw[0])), sw[0].length); }
  popup(...K.swing(), { x: 0, z: -6 }); popup(...kid({ shirt: C.red, hair: '#3a2e2a', pants: '#4b6ea8' }), { x: 6, z: -3 }); popup(...K.tree(), { x: -6, z: -8, cross: true }); }
else build();

function build() {
  const [px, pz] = PLAY;
  popup(...K.swing(), { x: px + 1, z: pz - 6.5, yaw: 0.1, scale: 1.25, solid: 3 });
  for (const [dx, rider] of [[-1.6, false], [1.9, true]]) popup(...K.seat(rider), { x: px + 1 + dx, z: pz - 6.2, yaw: 0.1, scale: 1.25, sway: rider ? 0.35 : 0.2 });
  mark(px + 1, pz - 6.5, 6.5);
  popup(...K.slide(), { x: px + 12.5, z: pz - 2.5, yaw: -0.2, scale: 1.3, solid: 3 }); mark(px + 12.5, pz - 2.5, 6.5);
  popup(...K.seesaw(), { x: px + 5.5, z: pz + 3.2, yaw: 0.06, scale: 1.1, sway: 0.15 }); mark(px + 5.5, pz + 3.2, 6);
  popup(...K.castle(), { x: SAND.x - 0.6, z: SAND.z - 0.6, scale: 1.25 }); popup(...K.bucket(), { x: SAND.x + 2.6, z: SAND.z + 1.3, yaw: 0.2 });
  popup(...kid({ shirt: '#8a64c8', hair: '#3a2e2a', pants: '#4a6a8a', pose: 'sit' }), { x: SAND.x - 3.4, z: SAND.z + 0.9, yaw: 0.5, scale: 1.05 });
  mark(SAND.x, SAND.z, 7);
  // children on the mat and the path
  for (const [x, z, o, yaw] of [[px - 4.5, pz - 1.5, { shirt: '#fff3dc', stripe: C.red, hair: '#6b4a36', pants: '#7a5cc4', pose: 'cheer', mouth: 'open' }, 0.2], [px + 9, pz + 6.2, { shirt: C.yellow, hair: '#8a5a3a', pants: C.red }, -0.3],
    [-14.5, -3.5, { shirt: '#8fd080', hair: '#3a2e2a', pants: '#4a6a8a', mouth: 'open' }, 0.3], [20.5, -8.5, { shirt: C.red, hair: '#3a2e2a', pants: '#2f6fb0', pose: 'cheer' }, -0.2]]) { popup(...kid(o), { x, z, yaw, scale: 1.05, sway: 0.1 }); mark(x, z, 1.6); }
  popup(...K.dog(), { x: -12, z: -2.2, yaw: -0.3, scale: 1.1 }); popup(...K.dog(), { x: 22.6, z: -7.4, yaw: 0.3, scale: 0.95 });
  popup(...K.balloons(), { x: px - 8.5, z: pz - 7.5, sway: 0.5, scale: 1.1 }); mark(px - 8.5, pz - 7.5, 2);
  for (const [x, z, yaw] of [[-9, -11.5, 0.5], [13.5, -13.5, -0.1]]) { popup(...K.bench(), { x, z, yaw, scale: 1.25 }); mark(x, z, 2.6); }
  for (const [x, z] of [[-17.5, 2.5], [15.5, -7], [26, -12.5]]) { popup(...K.lamp(), { x, z }); mark(x, z, 1.2); }
  // the app's question tags, one by each thing a child might ask about
  for (const [x, z, col] of [[px + 5.6, pz - 5.2, '#8a64c8'], [px + 17.2, pz + 0.6, '#8a64c8'], [px + 11, pz + 4.6, '#8a64c8'], [SAND.x + 4.6, SAND.z - 1.2, '#8a64c8'], [-11.2, -4.6, '#e8664a'], [px - 2.6, pz - 0.2, '#e8664a']]) popup(...K.tag(col), { x, z, sway: 0.25 });
  // blossom trees round the playground, hills at the far edge
  for (const [x, z, s] of [[-13, -15, 1.1], [-2, -19, 1], [24, -17, 1.15], [30, -2, 1], [-22, -7, 1.05], [-24, 9, 1.2], [12, -21, 0.95]]) { popup(...K.tree(rnd() < 0.6 ? C.leafC : null), { x, z, cross: true, sway: 0.8, scale: s }); mark(x, z, 4.2); }
  for (const [hx, hz] of [[-30, -34], [8, -38], [38, -32]]) { for (let k = 0; k < 3; k++) popup(...K.hill(k), { x: hx + (k - 1) * 0.8, z: hz + k * 1.3 }); mark(hx, hz + 1.3, 6); }
  // the fill: groups of different pieces, woods further out, seeded per cell
  const cellSeed = (gx, gz, salt) => (Math.imul(Math.round(gx * 10), 73856093) ^ Math.imul(Math.round(gz * 10), 19349663) ^ Math.imul(salt, 83492791)) >>> 0;
  const placed = [], trees = [];
  const far = (x, z) => Math.hypot((x - px - 4) / 1.5, z - pz + 2);
  for (let gz = -46; gz <= 20; gz += 3.3) for (let gx = -48; gx <= 48; gx += 3.3) {
    rnd = P2.rng(cellSeed(gx, gz, 23));
    const x = gx + (rnd() - 0.5) * 2.6, z = gz + (rnd() - 0.5) * 2.6, d = far(x, z);
    if (!H.inFrame(x, z, 0.12, 4) || !free(x, z, 1.2) || placed.some(([ax, az]) => Math.hypot(x - ax, z - az) < 3.2)) continue;
    const dense = d > 17 ? 0.95 : d > 11 ? 0.8 : 0.4; if (rnd() > dense) continue;
    placed.push([x, z]);
    if (d > 15 && z < 3 && rnd() < 0.5 && trees.every(([tx, tz]) => Math.hypot(x - tx, z - tz) > 5)) { trees.push([x, z]); popup(...K.tree(rnd() < 0.35 ? C.leafC : null), { x, z, cross: true, sway: 0.8, scale: 0.9 + rnd() * 0.3 }); continue; }
    const kinds = ['bush', 'flowers', 'shrub', 'tuft', 'rock', 'flowers', 'tuft'], n = 2 + Math.floor(rnd() * 3);
    for (let i = 0; i < n; i++) { const k = kinds[Math.floor(rnd() * kinds.length)], ax = x + (i - (n - 1) / 2) * 2.6 + (rnd() - 0.5), az = z + (i % 2) * 1.1 + (rnd() - 0.5) * 0.6; if (!free(ax, az, 0.6)) continue;
      if (k === 'bush') bushStack(ax, az, { yaw: (rnd() - 0.5) * 0.5, scale: 0.9 + rnd() * 0.25 }); else { popup(...K[k](), { x: ax, z: az, yaw: (rnd() - 0.5) * 0.6, scale: 0.8 + rnd() * 0.3, sway: k === 'rock' ? 0 : 0.6 }); if (k === 'flowers') FLOWERS.push([ax, az]); } }
  }
  // big blurred pieces across the bottom edge
  rnd = P2.rng(303);
  for (const [sx, dz, s, kind] of (H.frame.tall ? [[-1.0, 9, 1.5, 'tree'], [1.0, 10, 1.4, 'bush']] : [[-1.05, 5.2, 2.0, 'tree'], [-0.35, 6.9, 1.8, 'bush'], [1.05, 7.2, 2.1, 'tree'], [0.35, 8.2, 1.5, 'bush']])) { const p = H.groundAt(sx, -1); if (!p) continue;
    if (kind === 'bush') bushStack(p.x, p.z + dz, { scale: s, yaw: (rnd() - 0.5) * 0.4 }); else popup(...K.tree(C.leafC), { x: p.x, z: p.z + dz, cross: true, scale: s, sway: 0.6 }); }
}

if (!flags.TEST && !new URLSearchParams(location.search).has('nolife')) {
  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 41, wind: [0.94, 0.34] });
  life.fallers({ count: 70, cut: 'leaf', colors: ['#f6c3cd', '#f0a9b8', '#fff3dc'], size: [0.16, 0.24], land: 9 });
  life.flock({ size: 3, height: 3.6, colors: ['#e9dcc0', '#d9c8a8'] });
  life.flyers({ count: 8, colors: ['#f0a9b8', '#f2c24d', '#8fb9e8'], anchors: FLOWERS.slice(0, 8), roam: 1.4 });
  life.cloudShadows({ count: 3 });
  life.reset(H.target); H.onStep((t, dt) => life.update(dt, H.target)); H.onRestart(() => life.reset(H.target));
}
H.start();
