// Seen: red truss arch with the golden letters COFFEE & TEA, white boat behind it, OASIS SEA in wooden letters as tall as a man on a rubble wall, timber deck with a sloping roof and paper lanterns, plank gate with the name above.
// Guessed: depth, the back, the shape of the boat towards the sea, heights to about .4 m. Christmas things of that month are left out.
import { front, white } from '../front.js';

const { PI, sin, cos, hypot, atan2 } = Math, gold = '#c58f4a', side = '#74502c', wood = '#a56b3a', red = '#c02a3a';
// Outlines in a box of w x h
const S = (() => { const L = [], R = [], P = []; for (let i = 0; i <= 9; i++) { const t = .15 + i / 9 * (1.5 * PI - .3); P.push([.5 + .3 * cos(t), .745 + .165 * sin(t)]); } for (let i = 1; i <= 9; i++) { const t = PI / 2 - .15 - i / 9 * (1.5 * PI - .3); P.push([.5 + .32 * cos(t), .27 + .18 * sin(t)]); }
  P.forEach((p, i) => { const a = P[Math.max(i - 1, 0)], b = P[Math.min(i + 1, P.length - 1)], l = hypot(b[0] - a[0], (b[1] - a[1]) * 1.5), n = [-(b[1] - a[1]) * 1.5 / l, (b[0] - a[0]) / l], w = .135; L.push([p[0] + n[0] * w, p[1] + n[1] * w / 1.5]); R.unshift([p[0] - n[0] * w, p[1] - n[1] * w / 1.5]); }); return [[...L, ...R]]; })();
const ring = (a, b) => Array.from({ length: 18 }, (_, i) => [.5 + a * cos(i * PI / 9), .5 + b * sin(i * PI / 9)]);
const SHAPE = { S, O: [ring(.5, .5), ring(.33, .37)], I: [[[.3, 0], [.7, 0], [.7, 1], [.3, 1]]], E: [[[.08, 0], [.92, 0], [.92, .16], [.34, .16], [.34, .43], [.8, .43], [.8, .58], [.34, .58], [.34, .84], [.92, .84], [.92, 1], [.08, 1]]], A: [[[0, 0], [.24, 0], [.33, .24], [.67, .24], [.76, 0], [1, 0], [.64, 1], [.36, 1]], [[.39, .4], [.5, .74], [.61, .4]]] };
export default kit => {
  const T = front(kit), { root, box, panel, at, r, slab, quad, beam, tube, cyl, ball, floor } = T, y0 = kit.land(0, 0), { THREE } = kit;
  const cut = (w, h, f) => kit.paint(w, h, g => { g.clearRect(-3, -3, w + 6, h + 6); f(g); });
  const rubble = kit.paint(256, 48, g => { g.fillStyle = '#5f5a4c'; g.fillRect(-3, -3, 262, 54); for (let y = 0; y < 3; y++) for (let x = -10 * (y % 2); x < 256;) { const w = r(14, 32); g.fillStyle = ['#a59c82', '#8f8870', '#b7ad92', '#7e7a68'][kit.random() * 4 | 0]; g.beginPath(); g.roundRect(x + 1, y * 16 + 1, w - 2, 14, 4); g.fill(); x += w; } });
  const cross = (col, s, w) => cut(128, 128, g => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); for (let i = -128; i < 256; i += s) { g.moveTo(i, 0); g.lineTo(i + 128, 128); g.moveTo(i, 128); g.lineTo(i + 128, 0); } g.stroke(); g.strokeRect(1, 1, 126, 126); });
  const lattice = cross('#a4713f', 18, 5), rails = cross('#8a5a33', 64, 6), planks = kit.paint(256, 128, g => { g.fillStyle = '#6b4526'; g.fillRect(-3, -3, 262, 134); for (let x = 0; x < 256; x += 16) { g.fillStyle = ['#c08a4c', '#b57f43', '#c9955a'][x / 16 % 3]; g.fillRect(x + 1, -3, 13, 134); } });
  const green = cut(256, 160, g => { for (let i = 0; i < 700; i++) { const t = r(0, 2 * PI), q = kit.random() ** .5, x = 128 + cos(t) * q * (96 + 20 * sin(t * 5)), y = 84 + sin(t) * q * (58 + 14 * sin(t * 3 + 1)); g.fillStyle = ['#4f7140', '#66854a', '#3f5c34', '#88a35c', '#e9ece0'][kit.random() < .03 ? 4 : i % 4]; g.beginPath(); g.ellipse(x, y, r(4, 9), r(3, 6), r(0, 3), 0, 7); g.fill(); } });
  const bush = (l, w, y, h, z) => { panel(l, w, y, y + h, z, white, { cell: green, kind: 'cut' }); at((l + w) / 2, 0, z - .15, .7, () => panel((l - w) / 2.4, (w - l) / 2.4, y, y + h * 1.1, 0, white, { cell: green, kind: 'cut' })); };
  at(0, y0, 0, 0, () => {
    // Deck and rubble wall on the pavement
    box(-14.5, 15, -1.6, .42, -13, -.35, '#8d857a'); floor(-14.5, 15, -13, -.35, .44, '#9a8b78'); quad([-14.5, -.42, 0], [15, -.42, 0], [15, .52, 0], [-14.5, .52, 0], white, { cell: rubble, su: 3.6, sv: 2 }); box(-14.5, 15, -1.6, -.42, -.36, 0, '#8f8870'); quad([-14.52, -1.6, -13], [-14.52, -1.6, 0], [-14.52, .5, 0], [-14.52, .5, -13], white, { cell: rubble, su: 5, sv: 1 }); box(-14.5, 15, .5, .56, -.4, .04, '#b0a78e'); T.stop(-14.5, -.4, 15, -.4, 15, 0, -14.5, 0); box(-9.5, -6, .3, .38, .06, .5, '#8a6f55');
    // Letters as tall as a man
    [['O', 0, 1.75], ['A', 1.95, 1.75], ['S', 3.95, 1.45], ['I', 5.45, 1.1], ['S', 6.95, 1.45], ['S', 9.6, 1.45], ['E', 11.4, 1.35], ['A', 13.2, 1.6]].forEach(([c, x, w], i) => { const [p, hole] = SHAPE[c].map(q => q.map(([a, b]) => [x + (a - .5) * w, .68 + b * 2.25])), holes = hole ? [hole] : [];
      slab(p, -.62, -.14, side, { holes }); T.put(new THREE.ShapeGeometry(T.shape(p, holes)).translate(0, 0, -.125), gold, { glow: .12 }); box(x - .04, x + .04, .4, .7, -.4, -.34, '#444'); });
    // Two floors of timber behind them
    panel(-1.4, 4.7, .45, 2.75, -1.6, white, { cell: lattice, kind: 'cut' }); panel(-1.4, 15, .4, 2.9, -2.1, '#39463a', { glow: .15 }); box(-2.4, 15, 2.9, 3.12, -8, -1.3, '#3c4a44'); box(-2.4, 15, 3.1, 3.2, -8, -1.25, wood); quad([-2.4, 3.2, -1.3], [15, 3.2, -1.3], [15, 4.1, -1.3], [-2.4, 4.1, -1.3], white, { cell: rails, kind: 'cut', su: 1.8, sv: 2 }); box(-2.4, 15, 4.08, 4.16, -1.36, -1.24, wood);
    for (let i = 0; i < 6; i++) { const x = -2.3 + i * 3.43; box(x, x + .2, .4, 6, -1.6, -1.4, wood); box(x, x + .16, 3.1, 5.4, -7.8, -7.6, wood); beam([x + .1, 6.05, -.7], [x + .1, 5.45, -8], .12, .16, '#7d4e2a'); }
    const n = kit.small ? 26 : 52; for (let i = 0; i < n; i++) { const x = -2.6 + 17.8 * (i + .5) / n; box(x - .05, x + .05, 5.62, 6.02, -.72, -.66, '#8a5a33'); } box(-2.7, 15.2, 5.58, 5.66, -.74, -.62, wood);
    quad([-2.8, 6.2, -.5], [15.3, 6.2, -.5], [15.3, 5.55, -8.4], [-2.8, 5.55, -8.4], '#a9a49c'); quad([15.3, 6.1, -.5], [-2.8, 6.1, -.5], [-2.8, 5.45, -8.4], [15.3, 5.45, -8.4], '#c9b8a4'); box(-2.8, 15.3, 6.06, 6.24, -.56, -.48, '#6d4527');
    ['#c5303a', '#3f9b82', '#d98a35', '#c5303a', '#e6ddcf', '#c5303a', '#3f9b82', '#c5303a'].forEach((c, i) => ball(-1.2 + i * 2.1, 5.15 - .15 * (i % 2), -1.7 - i % 3 * .6, .24, .17, .24, c, { n: 8, m: 5, glow: .7 }));
    // Boat, bow to the road
    at(-5.2, 0, -5.4, -.35, () => {
      const rib = (z, w, y, d) => [[-w, y, z], [-w * .55, d, z], [0, d - .25, z], [w * .55, d, z], [w, y, z]], R = [rib(-6.5, 2.4, 3.35, 1.3), rib(-1, 2.4, 3.4, 1.3), rib(1.6, 1.5, 3.55, 1.55), [[-.05, 3.75, 3.4], [-.04, 3, 3], [0, 2.4, 2.7], [.04, 3, 3], [.05, 3.75, 3.4]]];
      for (let i = 0; i < 3; i++) T.loft(R[i + 1], R[i], '#e4e2d8', { open: true, kind: 'cut' }); quad([-2.4, 3.36, -1], [2.4, 3.36, -1], [2.4, 3.3, -6.5], [-2.4, 3.3, -6.5], '#c9c2b2'); T.tris([T.V(-2.4, 3.36, -1), T.V(-1.5, 3.5, 1.6), T.V(0, 3.7, 3.4), T.V(-2.4, 3.36, -1), T.V(0, 3.7, 3.4), T.V(1.5, 3.5, 1.6), T.V(-2.4, 3.36, -1), T.V(1.5, 3.5, 1.6), T.V(2.4, 3.36, -1)], '#c9c2b2');
      box(-1.9, 1.9, .4, 1.35, -6, .6, '#55585a'); for (const s of [-1, 1]) { const p = [[s * 2.42, 2.5, -.9], [s * 1.56, 2.65, 1.5], [s * 1.54, 3.3, 1.55], [s * 2.44, 3.15, -.9]]; quad(...(s > 0 ? [p[1], p[0], p[3], p[2]] : p), white, { kind: 'cut', cell: cut(256, 64, g => { g.fillStyle = '#3d5058'; g.font = 'bold 34px Arial, sans-serif'; g.textAlign = 'center'; g.fillText('OASIS SEA', 128, 34); g.strokeStyle = '#5f8f98'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= 256; x += 8) g.lineTo(x, 50 + 6 * sin(x * .07)); g.stroke(); }) }); }
    });
    // White steps to the left
    for (let i = 0; i < 9; i++) box(-13.8, -11.8, .3 + i * .3, .42 + i * .3, -4.4 - i * .34, -4 - i * .34, '#d9d6cc'); for (const x of [-13.8, -11.8]) { beam([x, 1.4, -4], [x, 3.9, -7], .06, .06, '#efeee8'); for (let i = 0; i < 9; i++) box(x - .02, x + .02, .4 + i * .3, 1.42 + i * .3, -4.2 - i * .34, -4.16 - i * .34, '#efeee8'); } box(-14.4, -8, 3, 3.15, -12, -7, '#8a7f70');
    // Truss arch with the letters standing along it
    const l = -13.2, w = -3.2, top = 4.25, foot = 2.35, pt = (t, dy = 0, z = 0) => [l + (w - l) * t, foot + (top - foot) * sin(PI * (.08 + .84 * t)) + dy, z], N = kit.small ? 14 : 22;
    at(0, 0, -1.7, 0, () => {
      for (const [dy, z] of [[0, .2], [0, -.2], [-.42, 0]]) tube(Array.from({ length: 9 }, (_, i) => pt(i / 8, dy, z)), .045, kit.small ? 4 : 6, red, { k: N });
      for (let i = 0; i < N; i++) for (const z of [.2, -.2]) beam(pt(i / N, 0, z), pt((i + .5) / N, -.42, 0), .03, .03, red), beam(pt((i + .5) / N, -.42, 0), pt((i + 1) / N, 0, z), .03, .03, red);
      for (const x of [l + .1, w - .1]) for (const z of [-.2, .2]) box(x - .05, x + .05, .4, 2.75, z - .05, z + .05, red);
      [...'COFFEE&TEA'].forEach((c, i) => { const t = [.05, .15, .25, .345, .44, .535, .655, .77, .87, .965][i], p = pt(t), a = pt(t - .02), b = pt(t + .02), g = at(p[0], p[1], 0, 0, () => { const cell = cut(96, 112, k => { k.font = 'bold 128px Georgia, serif'; k.textAlign = 'center'; k.textBaseline = 'alphabetic'; k.translate(48, 104); k.scale(Math.min(1, 88 / k.measureText(c).width), 1); k.lineWidth = 6; k.strokeStyle = '#7a5226'; k.strokeText(c, 0, 0); k.fillStyle = '#d5a559'; k.fillText(c, 0, 0); }); for (const z of [.12, 0, -.12]) panel(-.45, .45, .02, 1.24, z, z === .12 ? white : '#9a7444', { cell, kind: 'cut', glow: z === .12 ? .5 : 0 }); }); g.rotation.z = atan2(b[1] - a[1], b[0] - a[0]); });
    });
    bush(-14.6, -12.2, .3, 2.2, -1.2); bush(-12.8, -10.6, .3, 1.1, -.8); bush(-3.9, -1.5, 1.5, 2.2, -1.1); bush(-3.6, -1.3, .1, 2, -.7); bush(-2.4, -.9, -.1, 1.3, .1); bush(-14.6, -11.8, .3, 1.8, -7); for (const x of [-3.4, 2.95, 8.3, 12.4]) { T.turned([[.14, .5], [.1, .62], [.28, .9], [.34, 1.1], [.3, 1.1]], x, 0, -.5, 8, '#ebe9e2'); ball(x, 1.3, -.5, .36, .3, .36, '#5c7f45', { n: 7, m: 5 }); }
    T.stop(-13.4, -1.9, -13, -1.9, -13, -1.5, -13.4, -1.5);
    // Plank gate
    at(0, kit.land(...T.world([17, 0])) - y0, 0, 0, () => { box(15.2, 19, -1, .06, -6, -.1, '#8d857a'); panel(15.4, 18.6, .15, 2.7, -.2, white, { cell: planks }); panel(18.6, 15.4, .15, 2.7, -.26, '#7a5230', { kind: 'cut' }); for (const x of [15.2, 16.95, 18.6]) box(x, x + .14, 0, 3.3, -.3, -.12, '#596773'); for (const y of [2.72, 3.2]) box(15.2, 18.74, y, y + .1, -.3, -.12, '#596773'); panel(15.4, 18.6, 3.3, 3.85, -.18, white, { kind: 'cut', glow: .8, cell: cut(256, 48, g => { g.font = 'bold 44px Arial, sans-serif'; g.textAlign = 'center'; g.lineWidth = 5; g.strokeStyle = '#8f2f4c'; g.strokeText('OASIS SEA', 128, 40); g.fillStyle = '#f0a9bb'; g.fillText('OASIS SEA', 128, 40); }) }); cyl(19, -.5, 4.2, -.2, .2, .16, 8, '#8f8478'); T.stop(15.2, -.35, 19.2, -.35, 19.2, 0, 15.2, 0); });
    const p = T.world([-8, -.2]), q = T.world([6, .3]); kit.lamp(p[0], y0 + 3.6, p[1], 9); kit.lamp(q[0], y0 + 3.3, q[1], 9);
  });
  return root;
};
