// Seen: gate of three bays under orange tiles, cream ridges with upturned dark red tips, two green and gold dragons facing a flaming pearl, name board in gold on maroon,
// couplets in white rounds on the posts, iron gates standing open, two white lions, low yellow wall with balusters, blue railing towards Hẻm 213.
// Guessed: the characters themselves (drawn as plain strokes), the length of the wall along the lane. Left out: board about building work, vehicles.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const T = street(kit), { box, panel, quad, cyl, beam, limb, bars, roof, stop, pack, at } = T, { sin, PI } = Math;
  const ochre = '#b8682c', yellow = '#e8cc6c', cream = '#ecd79a', maroon = '#4a211e', tiles = '#d8663a', gold = '#e0a62e', iron = '#7d6238';
  const couplet = kit.paint(48, 256, g => { g.fillStyle = cream; g.fillRect(-3, -3, 54, 262); g.fillStyle = '#3a1a1c'; g.beginPath(); g.moveTo(24, 5); g.lineTo(42, 24); g.lineTo(42, 232); g.lineTo(24, 251); g.lineTo(6, 232); g.lineTo(6, 24); g.fill();
    for (let i = 0; i < 7; i++) { const y = 40 + i * 29; g.fillStyle = '#d9d6cf'; g.beginPath(); g.arc(24, y, 10, 0, 7); g.fill(); g.fillStyle = '#3a1a1c'; g.fillRect(18, y - 5, 12, 2); g.fillRect(17, y, 14, 2); g.fillRect(23, y - 7, 2, 14); g.fillRect(19 + i % 3, y + 4, 9, 2); } });
  const post = (x, h) => { box(x - .36, x + .36, -.5, h, -.36, .36, ochre); box(x - .46, x + .46, h - .22, h, -.46, .46, maroon); panel(x - .24, x + .24, .5, Math.min(h - .4, 2.75), .37, white, { cell: couplet }); stop(x - .36, -.36, x + .36, -.36, x + .36, .36, x - .36, .36); };
  // tiled roof with cream ridges and tips that turn up
  const cap = (l, r, y, d, rise) => {
    const e = d * .85; roof(l, r, -d, d, y, rise, tiles, { inset: e, under: cream });
    box(l + e - .1, r - e + .1, y + rise - .06, y + rise + .14, -.1, .1, cream); box(l + e - .1, r - e + .1, y + rise + .14, y + rise + .2, -.13, .13, maroon);
    for (const [x, s] of [[l, 1], [r, -1]]) for (const z of [-d, d]) { beam([x, y + .05, z], [x + s * e, y + rise + .05, 0], .12, .12, cream); limb([[x + s * .3, y + .16, z * .78, .08, .1], [x, y + .1, z, .08, .1], [x - s * .22, y + .22, z * 1.14, .06, .08], [x - s * .3, y + .42, z * 1.18, .02, .03]], 5, maroon); }
  };
  post(-2.35, 4.25); post(2.35, 4.25); post(-4.4, 3); post(4.4, 3);
  cap(-5.15, -2.1, 3, .95, .75); cap(2.1, 5.15, 3, .95, .75); cap(-3.25, 3.25, 4.25, 1.2, 1.15);
  box(-2, 2, 3.45, 4.2, -.14, .14, cream); for (const z of [.16, -.16]) panel(-1.95, 1.95, 3.52, 4.12, z, maroon);
  T.text('ĐỀN THỜ ĐỨC QUAN THÁNH', 0, 3.66, .18, 3.7, .34, '#d9b75c');
  for (const s of [-1, 1]) { box(s * 3.38 - .67, s * 3.38 + .67, 2.35, 2.8, -.1, .1, maroon); panel(s * 3.38 - .6, s * 3.38 + .6, 2.4, 2.75, .11, '#6a3328'); }

  // dragons on the ridge, heads towards the pearl
  for (const s of [-1, 1]) {
    const p = []; for (let i = 0; i <= 10; i++) { const t = i / 10; p.push([s * (1.95 - 1.35 * t), 5.72 + sin(t * 9) * .15 + (t > .75 ? (t - .75) * 1.1 : 0), sin(t * 6) * .07, .05 + .07 * sin(t * PI), .05 + .07 * sin(t * PI)]); }
    limb(p, 6, '#3d6b3a'); limb(p.map(([x, y, z, a, b]) => [x, y + .1, z, a * .5, b * .5]), 4, gold);
    const h = p[10]; T.ball(h[0] - s * .08, h[1] + .03, h[2], .16, .11, .1, '#4a7a40', { n: 6, m: 4 }); beam([h[0], h[1] + .08, 0], [h[0] + s * .2, h[1] + .28, 0], .04, .03, gold); beam([s * 1.95, 5.7, 0], [s * 2.1, 6.1, 0], .07, .05, '#3f7f58');
  }
  T.ball(0, 5.95, 0, .2, .2, .09, '#e2622c', { n: 8, m: 5 }); for (let i = -2; i < 3; i++) beam([i * .09, 6.05, 0], [i * .1, 6.5 - Math.abs(i) * .13, 0], .08, .04, gold);

  // iron gates: the middle pair stands open, the side doors are shut
  const spear = bars(iron, 8);
  for (const s of [-1, 1]) {
    at(s * 1.95, 0, -.2, s < 0 ? 1.25 : PI - 1.25, () => { panel(0, 1.85, .12, 2.55, 0, white, { cell: spear, kind: 'cut', su: 1.9, sv: 2.43 }); panel(0, 1.85, .12, 2.55, -.01, white, { cell: spear, kind: 'cut', su: 1.9, sv: 2.43 }); beam([0, 2.5, 0], [1.85, 2.95, 0], .05, .05, iron); });
    const a = s * 3.38; panel(a - .68, a + .68, .1, 2.3, 0, white, { cell: spear, kind: 'cut', su: 1.9, sv: 2.2 }); panel(a - .68, a + .68, .1, .9, -.02, '#5b4a34'); stop(a - .68, -.1, a + .68, -.1, a + .68, .1, a - .68, .1);
  }
  // lions on their plinths
  for (const s of [-1, 1]) { const x = s * 3.1, o = { n: 6, m: 5 }, pale = '#eeede8';
    box(x - .62, x + .62, -.3, .22, .6, 1.3, '#d3d4ce'); T.ball(x + s * .18, .5, .95, .44, .32, .3, pale, o); T.ball(x + s * .4, .62, .95, .2, .34, .22, '#e2e1da', o);
    for (let i = 0; i < 7; i++) { const a = i * .9; T.ball(x - s * .16 + Math.cos(a) * .24, .92 + Math.sin(a) * .2, .93, .13, .13, .2, i % 2 ? '#dddcd5' : pale, { n: 5, m: 3 }); }
    T.ball(x - s * .24, .88, 1.08, .2, .2, .2, '#f6f5f0', o); box(x - s * .4 - .1, x - s * .4 + .1, .74, .84, 1.02, 1.26, '#c9c8c0', { fine: true }); for (const d of [0, .2]) cyl(x - s * (.38 - d), .2, .62, 1.1, .08, .07, 5, '#e9e8e2');
    stop(x - .62, .6, x + .62, .6, x + .62, 1.3, x - .62, 1.3); }

  // west: low wall with balusters between ochre posts, and the higher wall that runs back behind it
  box(-9.6, -9.1, -.5, 2.65, -.25, .25, '#d08436'); box(-9.7, -9, 2.65, 2.78, -.32, .32, maroon); T.ball(-9.35, 2.98, 0, .17, .2, .17, '#6b6a66', { n: 6, m: 4 }); stop(-9.6, -.2, -9.1, -.2, -9.1, .2, -9.6, .2);
  box(-9.5, -9.3, -.5, 4.5, -5.4, -.25, yellow); stop(-9.5, -5.4, -9.3, -5.4, -9.3, -.2, -9.5, -.2);
  // what shows through the gate: yellow wall on the left, pale green sheets on the right
  box(-9.3, 1, -.5, 4.3, -5.5, -5.35, yellow); box(-9.3, 1, -.5, .3, -5.36, -5.3, maroon); box(1, 4.9, -.5, 3.6, -5.5, -5.35, '#a9cfc3'); for (let x = 1.2; x < 4.9; x += .45) box(x, x + .08, 0, 3.6, -5.35, -5.31, '#86b3a5', { fine: true });
  // east: ochre post, then the blue railing along the lane
  box(4.76, 5.3, -.5, 2.75, -.25, .25, '#d08436'); box(4.7, 5.36, 2.75, 2.88, -.3, .3, maroon); stop(4.76, -.25, 5.3, -.25, 5.3, .25, 4.76, .25);
  at(5.1, 0, -2.8, PI / 2 + .07, () => { box(-2.55, 2.55, -.5, 1.25, -.1, .1, yellow); box(-2.55, 2.55, -.5, .3, -.14, .14, maroon); for (const z of [.02, -.02]) panel(-2.55, 2.55, 1.25, 2.7, z, white, { cell: bars('#2467b8', 7), kind: 'cut', su: 1.7, sv: 1.45 }); });
  stop(4.8, -5.4, 5, -5.4, 5.3, -.2, 5.1, -.2);
  box(-6.28, -4.76, -.5, 2, -.12, .12, yellow);
  box(-6.28, -4.76, 2, 2.12, -.18, .18, maroon);
  stop(-6.28, -.2, -4.76, -.2, -4.76, .2, -6.28, .2);
  // 1225632242387945, 1025029959621129: shuttered bay in front of the yellow wall.
  box(-9.06, -6.28, -.4, 3.8, -5.25, .55, '#89998e');
  panel(-8.91, -6.44, 0, 2.98, .58, '#273e48');
  panel(-8.91, -6.44, .04, 2.95, .61, white, { cell: bars('#607273', 6), kind: 'cut' });
  box(-9.1, -6.23, 3.75, 3.89, -5.3, .92, '#525b55');
  box(-9.06, -6.28, 3, 3.17, .55, 1.21, '#39474d');
  return pack();
};
