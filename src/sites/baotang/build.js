// 4 Trần Phú. Palace Long Hải (June 2026), Du lịch Việt Nam (March 2026),
// Nomadic Notes p2254304628 and Tatinta: three sweeping profiles, green
// glazed end, round portico, medallions, mosaic portal and gate lettering.
// hidden rear, gate position and roof ribs. Seasonal gate banner omitted.
import { tools } from '../nhathovungtau/build.js';
import { HALL, ROUND } from './plan.js';
import { brink } from '../strips.js';

export default (kit) => {
  const T = tools(kit, kit.site.turn),
    { box, panel, cyl, at, slab, beam } = T;
  const white = '#eeeae4',
    grey = '#b7b9b7',
    gold = '#bd934a',
    teal = '#237878',
    fine = { fine: true };
  const F = T.land(-3, 42) + 1.35;
  const medal = (x, y, z, r) => {
    T.ball(x, y, z, r, r, 0.19, gold, { n: 24, m: 10 });
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      beam(
        [x + 0.4 * r * Math.sin(a), y + 0.4 * r * Math.cos(a), z + 0.18],
        [x + 0.84 * r * Math.sin(a), y + 0.84 * r * Math.cos(a), z + 0.13],
        0.055,
        0.04,
        '#e1c47d',
        fine,
      );
    }
  };
  // The layered roof rises to the east. Sample both ends of the curling lip.
  box(-53, 32, -10, 10, -15, 5, white);
  for (let j = 0; j < 3; j++) {
    const z = -13 + 7 * j;
    const edge = Array.from({ length: 51 }, (_, i) => {
      const x = -56 + 5 * j + (i * (89 - 5 * j)) / 50;
      return [x, 15 - j * 1.55 + (20 - 5 * j) / (1 + Math.exp((16 - x) / 4)) + 4 * Math.exp(-(((x + 52 - j * 4) / 10) ** 2))];
    });
    slab([[edge[0][0], 6], ...edge, [33, 6]], z - 2.6, z + 2.7, white);
    slab([...edge, ...edge.map(([x, y]) => [x, y + 0.39]).reverse()], z - 2.8, z + 2.9, grey);
    for (const dx of [-1.7, 0, 1.7])
      at(33.07, 0, z + dx, Math.PI / 2, () => {
        panel(-0.76, 0.76, 3, edge.at(-1)[1] - 5, 0.05, teal, { kind: 'gloss', glow: 0.25 });
      });
  }
  for (let x = -44; x < 30; x += 2.3) panel(x, x + 0.57, 7.9, 8.95, 5.12, '#495761');
  panel(-46, -18, -4, 6.8, 5.11, '#425356');
  for (let i = 0; i < 11; i++) {
    box(-46 + 2.4 * i, -43.55 + 2.4 * i, 6.7 - i * 0.52, 7.1 - i * 0.52, 5, 6.5, white);
    box(-46 + 2.4 * i, -45.7 + 2.4 * i, -6, 6.7 - i * 0.52, 5, 6.5, white);
  }
  cyl(-2, -7, 11, -12, 16, 16, 40, white);
  cyl(29, -8, 4, -2, 14, 14, 36, white);
  cyl(29, 4, 4.5, -2, 14.4, 14.4, 36, grey);
  medal(33.3, 25, -13, 1.7);
  box(-18, 12, -9, F + 13, 5, 27, white);
  at(-3, F, 28, 0, () => {
    cyl(0, -6, 0, 0, 16.7, 16.7, 48, grey);
    cyl(0, 0, 8, 0, 11, 11, 48, teal, { kind: 'gloss', glow: 0.19 });
    cyl(0, 7.7, 14.8, 0, 16, 16, 56, white);
    for (const y of [7.7, 8.35, 9, 9.65, 14.4]) cyl(0, y, y + 0.26, 0, 16.35, 16.35, 56, grey);
    cyl(0, 14.8, 14.9, 0, 15.75, 15.75, 48, '#ce9b8d');
    for (let i = 0; i < 24; i++) {
      const a = ((i + 0.5) * Math.PI) / 12;
      at(0, 0, 0, a, () => {
        if (i % 2 === 0) cyl(0, 0, 7.8, 14.5, 0.36, 0.36, 12, white);
        box(-0.28, 0.28, 10.8, 13.9, 15.95, 16.09, teal);
        box(-0.29, 0.29, 12, 12.14, 16, 16.16, white, fine);
        box(-0.08, 0.08, 0.1, 7.7, 10.92, 11.14, '#234948');
        box(-0.15, 0.15, 14.9, 15.08, 0.5, 15.7, white, fine);
      });
    }
    box(-2.55, 2.55, 9.65, 15.9, 15.7, 16.65, white);
    box(-2.3, 2.3, 10.2, 15.3, 16.65, 16.74, grey);
    medal(0, 12.72, 16.8, 1.42);
    box(-4, 4, 0, 5.8, 10.1, 12, '#478e9e');
    box(-2, 2, 0, 3.65, 12, 12.12, '#20414c');
    const name = kit.sign(['BẢO TÀNG BÀ RỊA - VŨNG TÀU', 'BA RIA - VUNG TAU MUSEUM'], { bg: '#31657c', fg: '#ffe8b7', w: 768, h: 130 });
    panel(-3.8, 3.8, 4, 5.46, 12.05, '#ffffff', { cell: name, glow: 0.46 });
    for (let i = 0; i < 9; i++) box(-4.8, 4.8, -4, -i * 0.17, 16 + i * 0.41, 16.42 + i * 0.41, grey);
  });
  // Solid: the glass drum with its entrance, the columns, the edge of the floor beside the steps and the cheeks of the steps.
  T.stop(...ROUND(11.15, 0, 47).flat());
  T.stop(-7.1, 38, 1.1, 38, 1.1, 40.2, -7.1, 40.2);
  for (let i = 0; i < 24; i += 2) { const a = ((i + 0.5) * Math.PI) / 12; T.post(HALL.x + 14.5 * Math.sin(a), HALL.z + 14.5 * Math.cos(a), 0.4); }
  brink(ROUND(HALL.r, 0, 47), F, T.land, (r) => T.stop(...r), { gap: 0.4, open: (x, z) => z > 28 && Math.abs(x - HALL.x) < 4.7 });
  for (const s of [-1, 1]) T.stop(HALL.x + s * 4.75, 43.9, HALL.x + s * 4.9, 43.9, HALL.x + s * 4.9, 47.6, HALL.x + s * 4.75, 47.6);
  T.drape(
    [
      [-45, 8],
      [30, 8],
      [30, 62],
      [-45, 87],
    ],
    0.18,
    '#c7bdae',
    { su: 2.5 },
  );
  // Raised garden beds follow the slope on the west of the stairs.
  for (const [x, z, w] of [
    [-36, 52, 11],
    [-32, 59, 16],
    [-22, 55, 8],
    [-29, 67, 13],
    [11, 55, 13],
    [17, 48, 9],
  ]) {
    const bed = [
      [x - w / 2, z - 2],
      [x + w / 2, z - 2],
      [x + w / 2, z + 2],
      [x - w / 2, z + 2],
    ];
    T.drape(bed, 0.35, '#78904f', { su: 1.5 });
    T.kerb(bed, 0.39, 0.29, white, { closed: true });
  }
  at(-17, T.land(-17, 77), 77, 0.33, () => {
    for (let i = -5; i <= 5; i++) {
      const x = Math.sign(i) * (5 + (Math.abs(i) - 1) * 5.5);
      if (!i) continue;
      const w = Math.abs(i) === 1 ? 0.78 : 0.39;
      box(x - w, x + w, -0.8, w > 0.5 ? 5.7 : 2.7, -0.58, 0.58, white);
      box(x - w - 0.14, x + w + 0.14, w > 0.5 ? 5.7 : 2.7, w > 0.5 ? 6 : 2.95, -0.7, 0.7, grey);
      T.stop(x - w, -0.58, x + w, -0.58, x + w, 0.58, x - w, 0.58);
      if (w > 0.5) {
        box(x - 0.42, x + 0.42, 0.45, 5, 0.57, 0.64, '#897653');
        for (let y = 1; y < 5; y++) medal(x, y, 0.65, 0.31);
      }
      if (Math.abs(i) < 5) {
        const a = x + Math.sign(i) * 2.75;
        box(a - 2.65, a + 2.65, -0.7, 0.63, -0.25, 0.25, grey);
        box(a - 2.65, a + 2.65, 2.23, 2.36, -0.12, 0.12, gold);
        for (let k = -2.4; k <= 2.4; k += 0.32) box(a + k, a + k + 0.045, 0.6, 2.3, -0.07, 0.07, gold);
        T.stop(a - 2.7, -0.24, a + 2.7, -0.24, a + 2.7, 0.24, a - 2.7, 0.24);
      }
    }
    box(-6, 6, 5.9, 7.45, -0.7, 0.7, white);
    for (const s of [-1, 1])
      slab(
        [
          [s * 5, 6],
          [s * 6.4, 6.5],
          [s * 7, 8.4],
          [s * 5, 7.4],
        ],
        -0.72,
        0.72,
        grey,
      );
    box(6.4, 10.6, 0, 3, -0.5, 0.56, white);
    const board = kit.sign(['BẢO TÀNG', 'BÀ RỊA - VŨNG TÀU', 'BA RIA - VUNG TAU MUSEUM'], { w: 512, h: 240, bg: '#774c41', fg: '#ffdfac' });
    panel(6.46, 10.54, 0.53, 2.88, 0.61, '#ffffff', { cell: board, glow: 0.4 });
  });
  return T.root;
};
