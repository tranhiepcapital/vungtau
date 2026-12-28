// Seen: cream posts and railings, name board under a blue wave, swinging gate with a pointed top, bronze relief of a shepherd and his flock, sheet gate, the dark rock
// grotto with a white statue in front of it, the white house with a round balcony.
// Left out: purple flags and a black banner, hung for a funeral that week. Guessed: details of the relief, backs of the buildings.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const T = street(kit), { box, panel, quad, cyl, fence, window, bars, pane, rail, stop, pack } = T, cream = '#ead9b4', edge = '#d9c49a', iron = '#377884';
  // 1234532478113007: blue-green iron under the shade cloth.
  const spear = bars('#217283', 8), pillar = (l, r) => { box(l, r, -.5, 3.35, -.5, .5, cream); box(l - .1, r + .1, 3.35, 3.6, -.6, .6, edge); box(l + .25, r - .25, 3.6, 3.95, -.25, .25, '#5d5a4c'); stop(l, -.5, r, -.5, r, .5, l, .5); };
  const rails = (l, r, o = {}) => fence(l, r, 0, { base: .7, h: 2.35, post: 3.3, w: .5, ph: 2.6, col: cream, cap: edge, wall: '#dfded2', cell: spear, ...o });
  // top of a wall that sweeps from y0 up to y1
  const sweep = (l, r, base, y0, y1, z, col, bump = 0) => { let p = null; for (let i = 0; i <= 8; i++) { const t = i / 8, s = t * t * (3 - 2 * t), q = [l + (r - l) * t, y0 + (y1 - y0) * s + bump * Math.sin(Math.PI * t)]; if (p) quad([p[0], base, z], [q[0], base, z], [q[0], q[1], z], [p[0], p[1], z], col); p = q; } };

  // name board
  box(-5.7, -2.9, -.5, 2.05, -.2, .2, cream); box(-5.9, -5.45, -.5, 2.6, -.3, .3, cream); sweep(-5.6, -2.9, 1.9, 2.35, 3.4, .19, '#8fb7c9'); sweep(-5.6, -2.9, 1.9, 2.35, 3.4, -.19, cream);
  panel(-5.45, -2.95, .35, 2.05, .22, white, { cell: kit.paint(300, 204, g => { g.fillStyle = '#e6e4df'; g.fillRect(-4, -4, 308, 212); g.fillStyle = '#5a2c22'; g.fillRect(145, 10, 10, 34); g.fillRect(128, 20, 44, 9); g.textAlign = 'center'; g.font = 'bold 40px Arial, sans-serif'; g.fillText('GIÁO XỨ', 150, 88, 200); g.font = 'bold 60px Arial, sans-serif'; g.fillText('TÂN CHÂU', 150, 152, 280); g.fillStyle = '#3c4346'; g.fillRect(0, 178, 300, 30); }), glow: .35 });
  pillar(-2.9, -1.9); pillar(2.3, 3.4); pillar(6.8, 7.8);
  // gate: two leaves, highest where they meet
  for (const s of [-1, 1]) { const a = .2, l = s < 0 ? -1.9 : a, r = s < 0 ? a : 2.3; panel(l, r, .1, .9, 0, iron); panel(l, r, .9, 2.7, 0, white, { cell: bars(iron, 9), kind: 'cut', su: 2.1, sv: 1.8 }); quad([l, 2.7, 0], [r, 2.7, 0], [r, s < 0 ? 4 : 2.8, 0], [l, s < 0 ? 2.8 : 4, 0], white, { cell: bars(iron, 9, false), kind: 'cut' }); T.beam([s < 0 ? l : r, 2.75, 0], [a, 4, 0], .05, .05, iron); }
  cyl(.2, .1, 4.15, 0, .06, .05, 5, iron); stop(-1.9, -.1, 2.3, -.1, 2.3, .1, -1.9, .1);
  // bronze relief
  box(3.4, 6.8, -.5, 2.95, -.25, .2, '#6d5426'); sweep(3.4, 6.8, 2.9, 3.4, 3.05, .2, '#7b602c', .25); sweep(3.4, 6.8, 2.9, 3.4, 3.05, -.25, cream, .25); box(3.4, 6.8, -.4, .45, .1, .4, cream);
  panel(3.45, 6.75, .45, 3, .22, white, { cell: kit.paint(330, 255, g => {
    g.fillStyle = '#7b602c'; g.fillRect(-4, -4, 338, 263); const lump = (x, y, a, b, c) => { g.fillStyle = '#4b3816'; g.beginPath(); g.ellipse(x + 2, y + 3, a, b, 0, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
    for (let i = 0; i < 46; i++) lump((i * 73) % 330, 12 + (i * 37) % 100, 9, 5, '#8a6d34'); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const x = i * 44 + (j % 2) * 22, y = 150 + j * 28; lump(x, y, 20, 12, '#a08042'); lump(x + 18, y - 9, 8, 7, '#b08f4e'); }
    lump(150, 105, 19, 50, '#b8954f'); lump(150, 44, 11, 13, '#c6a35b'); g.strokeStyle = '#c6a35b'; g.lineWidth = 5; g.beginPath(); g.moveTo(184, 160); g.lineTo(184, 40); g.arc(174, 40, 10, 0, Math.PI, true); g.stroke();
  }) });
  // railings on both sides, sheet gate with its posts
  rails(7.8, 19.5); rails(-15.2, -5.8); pillar(-16.2, -15.2); pillar(-20.4, -19.4); box(-19.4, -16.2, 0, 2.7, -.06, .06, '#a9b3ba'); for (let x = -19.1; x < -16.2; x += .4) box(x, x + .05, 0, 2.85, .06, .09, '#8d989f', { fine: true }); stop(-19.4, -.1, -16.2, -.1, -16.2, .1, -19.4, .1);
  rails(-54, -20.4, { col: '#e4e2d8', cap: '#c3c6bf' }); quad([-52, 2.5, .1], [-23, 2.5, .1], [-23, 3.1, -3], [-52, 3.1, -3], '#2c7d80', { kind: 'cut' });

  // grotto: planted terrace of yellow stone, then upright dark rocks, highest left of the middle
  box(-41, -19, -.5, 2.6, -22, -9.5, '#8b8069'); box(-40, -20.5, 2.6, 5, -22, -12, '#a8925c'); box(-40.2, -20.3, 5, 5.25, -22, -11.7, '#c9ab62');
  // each rock is a five-sided crag that narrows and leans, broken off slantwise at the top
  const greys = ['#524c45', '#5e574d', '#48443f', '#6a6053', '#575047'];
  const crag = (x, z, top, w, col) => {
    const a0 = T.r(0, 6), dx = T.r(-.3, .3), dz = T.r(-.2, .2), cut = T.r(.2, .9), ring = (y, k, l, tilt = 0) => [0, 1, 2, 3, 4].map(q => { const a = a0 - q * 1.257, r = w * k * (q % 2 ? .82 : 1.12); return [x + dx * l + Math.cos(a) * r, y - tilt * (1 + Math.cos(a - a0)) / 2, z + dz * l + Math.sin(a) * r]; });
    const A = ring(2.4, 1.15, 0), B = ring(top - (top - 2.4) * T.r(.2, .4), 1, .5), C = ring(top, .74, 1, cut); T.loft(A, B, col); T.loft(B, C, col); T.loft(C, C.map(() => [x + dx, top + .15 - cut * .4, z + dz]), '#756b5d');
  };
  for (let i = 0; i < 52; i++) { const u = (i * .618) % 1, d = i % 3; crag(-39.4 + u * 18.2, -14 - d * 2.2 + T.r(-.5, .5), 14.6 - 7 * Math.abs(u - .42) ** .8 * 1.7 - (2 - d) * 2 - T.r(0, 1.7), T.r(.8, 1.3), greys[i % 5]); }
  const leaf = T.pic.leaves(); for (let i = 0; i < 13; i++) T.crown(-39.5 + i * 1.6, 5.7 + (i * 7 % 4) * .55, -12.3 - (i % 2) * .5, .95, .75, .7, 14, .8, leaf);
  // white statue on the terrace
  box(-30.7, -29.5, 2.6, 6.4, -11.9, -10.8, '#cfcabd'); T.saint(-30.1, 6.4, -11.3, 2.75, '#f6f5f1', { veil: true, arms: 'pray' });

  // house with the round balcony
  box(-53, -45, -.5, 12.4, -20, -10, '#f3f3ef'); const w = window('#f3f3ef', { w: .5, h: .6, glass: '#4d5c61' });
  panel(-53, -45, .2, 11.4, -9.97, white, { cell: w, su: 4, sv: 3.7 }); T.at(-45, 0, -15, Math.PI / 2, () => panel(-5, 5, .2, 11.4, .03, white, { cell: w, su: 3.4, sv: 3.7 }));
  for (const y of [3.8, 7.5]) { cyl(-47.6, y - .15, y + .1, -10.2, 2.5, 2.5, 18, '#e3ddcf'); cyl(-47.6, y + .1, y + .95, -10.2, 2.45, 2.45, 18, '#d9d2c2'); } cyl(-47.6, 11.2, 11.6, -10.2, 2.9, 2.9, 18, '#d9d7cd'); box(-53.4, -44.6, 12.2, 12.6, -20.4, -9.6, '#d9d7cd');
  box(-44, -29, -.5, 10.6, -34, -23, '#f1efe8'); box(-44.3, -28.7, 10.6, 11, -34.3, -22.7, '#a5644c');
  return pack();
};
