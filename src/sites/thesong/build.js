// 28 Thi Sách. Seen in thesongvungtau.com.vn (tong-the-the-song.jpg), VOV
// Aug 2024, Người Lao Động Dec 2023 and CafeF June 2022: unequal U wings,
// paired strips of end windows, white ledges, glazed balconies, footbridge,
// perforated podium with red A, pool deck, script on stone. An Gia night views.
// Guessed: floor spacing, pool and bridge dimensions, script strokes, rear bays.
import { tools } from '../nhathovungtau/build.js';

export default (kit) => {
  const T = tools(kit, kit.site.turn),
    { box, panel, at, floor, beam } = T;
  // 679069501505029. Dải ban công trong bóng râm nhìn từ Thùy Vân.
  const stone = '#898989',
    white = '#a4adb0',
    glass = '#39535e',
    fine = { fine: true };
  const bay = kit.paint(192, 100, (g) => {
    g.fillStyle = '#344650';
    g.fillRect(-3, -3, 198, 106);
    for (let i = 0; i < 6; i++) {
      g.fillStyle = ['#596d75', '#83949a', '#536571', '#465564', '#b0aaa0', '#586976'][i];
      g.fillRect(i * 32 + 2, 9, 28, 86);
    }
    g.fillStyle = '#2d414b';
    g.fillRect(0, 61, 192, 39);
    g.fillStyle = '#57737e';
    g.fillRect(0, 65, 192, 33);
    g.fillStyle = '#84959d';
    g.fillRect(0, 61, 192, 2);
    for (let i = 0; i < 4; i++) g.fillRect(i * 48, 62, 2, 38);
  });
  const strip = kit.paint(210, 96, (g) => {
    g.fillStyle = stone;
    g.fillRect(-3, -3, 216, 102);
    for (const x of [25, 48, 96, 151, 174]) {
      g.fillStyle = glass;
      g.fillRect(x, 15, x === 96 ? 18 : 8, 52);
      g.fillStyle = '#99abb3';
      g.fillRect(x, 39, 8, 3);
    }
    g.fillStyle = '#a69f94';
    g.fillRect(78, 0, 3, 96);
  });
  // Each elevation is a run of repeated bays behind projecting slab edges.
  function face(x, z, a, w, end = false) {
    at(x, 0, z, a, () => {
      panel(-w / 2, w / 2, 0, 5, 0.04, glass, { glow: 0.27 });
      panel(-w / 2, w / 2, 5, 110, 0.05, '#ffffff', { cell: end ? strip : bay, su: end ? w : 6, sv: 3, glow: end ? 0.04 : 0.19 });
      for (let i = 0; i <= 35; i++) {
        const y = 5 + 3 * i;
        if (end && ![0, 4, 5, 15, 16, 25, 26, 33, 35].includes(i)) continue;
        box(-w / 2 - 0.1, w / 2 + 0.1, y, y + 0.25, -0.04, 0.69, white, { glow: i % 5 === 0 ? 0.75 : 0.24 });
        if (!end) panel(-w / 2, w / 2, y + 0.25, y + 0.46, 0.06, '#263238', fine);
      }
      if (!end)
        for (let i = 0; i <= Math.round(w / 6); i++) {
          const u = w * (i / Math.round(w / 6) - 0.5);
          box(u - 0.17, u + 0.17, 4.8, 111, 0, 0.48, i % 3 ? stone : white);
          if (i % 3 === 0) box(u - 0.05, u + 0.05, 5, 111, 0.48, 0.52, '#ffd698', { glow: 0.95 });
        }
    });
  }
  const { PI } = Math;
  box(-36, 36.7, -2, 112, -40, -20, stone);
  box(-36, -14.3, -2, 111.9, -20, 13, stone);
  box(14.6, 36.7, -2, 111.9, -20, 43, stone);
  face(0, -40, PI, 72.7);
  face(0.15, -20, 0, 28.9);
  face(-36, -13.5, -PI / 2, 53);
  face(36.7, 1.5, PI / 2, 83);
  face(-14.3, -3.5, PI / 2, 33);
  face(14.6, 11.5, -PI / 2, 63);
  face(-25.15, 13, 0, 21.7, true);
  face(25.65, 43, 0, 22.1, true);
  box(-11, 11, 112, 115, -36, -24, '#aaa8a3');
  floor(18, 32, -14, 34, 112, '#45adba', { kind: 'gloss' });
  for (const x of [-25, 25]) box(x - 7, x + 7, 111.8, 114, -32, -19, stone);
  box(-15, 15, 13, 16.4, 6, 10, '#504a46');
  for (let i = 0; i < 16; i++) beam([-14 + i * 1.8, 13, 10.1], [-12.2 + i * 1.8, 16.3, 10.1], 0.14, 0.14, white, fine);
  // Street podium and its white pleated screen
  box(-36, -4, -2, 15, 13, 44, '#b1aba1');
  floor(-29, -10, 21, 35, 15.09, '#58afbe', { kind: 'gloss' });
  for (let i = 0; i < 5; i++) {
    const x = -32 + 6 * i;
    T.cyl(x, 15, 18, 38, 0.14, 0.11, 6, '#796957');
    for (let k = 0; k < 7; k++) {
      const a = k * 0.898;
      beam([x, 18, 38], [x + 1.7 * Math.sin(a), 17.5, 38 + 1.7 * Math.cos(a)], 0.45, 0.2, '#5a7d3a', fine);
    }
  }
  const screen = kit.paint(60, 128, (g) => {
    g.fillStyle = '#e5e6e7';
    g.fillRect(-2, -2, 64, 132);
    g.fillStyle = '#a9b0b7';
    g.fillRect(0, 0, 9, 128);
    for (let y = 0; y < 128; y += 8) for (let x = 13; x < 59; x += 8) g.fillRect(x, y, 4, 4);
  });
  for (const [x, z, a, w] of [
    [-20, 44, 0, 32],
    [-36, 28.5, -PI / 2, 31],
    [-4, 28.5, PI / 2, 31],
  ])
    at(x, 0, z, a, () => {
      panel(-w / 2, w / 2, 0.2, 4.8, 0.1, '#ffffff', { cell: bay, su: 5, sv: 5, glow: 0.35 });
      panel(-w / 2, w / 2, 5, 15, 0.1, '#ffffff', { cell: screen, su: 1.2, sv: 3 });
      for (let u = -w / 2; u < w / 2; u += 1.2) box(u, u + 0.1, 5, 15, 0.08, 0.42, white, { glow: 0.4 });
      box(-w / 2, w / 2, 4.7, 5, 0, 1.1, '#45454a');
    });
  for (const s of [-1, 1]) beam([-7, 13.8, 44.65], [-7 + s * 1.45, 10.3, 44.65], 0.78, 0.34, '#bd2638', { glow: 0.6 });
  T.drape(
    [
      [-37, 70],
      [37, 70],
      [37, 43],
      [-37, 43],
    ],
    0.1,
    '#c6c2ba',
  );
  box(-2, 3, -0.6, 3.5, 46, 49, '#b4b3aa');
  box(-2.3, 3.3, 3.5, 3.8, 45, 50, white);
  T.stop(-2, 46, 3, 46, 3, 49, -2, 49);
  // The Sóng in white script. The lower loop of the S runs below The.
  const logo = kit.paint(600, 400, g => {
    g.scale(5, 5);
    g.strokeStyle = white;
    g.lineJoin = g.lineCap = 'round';
    const stroke = (width, x, y, ...curves) => {
      g.beginPath();
      g.lineWidth = width;
      g.moveTo(x, y);
      for (const c of curves) {
        if (c.length === 2) g.lineTo(...c);
        else g.bezierCurveTo(...c);
      }
      g.stroke();
    };
    stroke(2.7, 13, 4, [0, 9, 11, 31, 40, 14], [17, 43]);
    stroke(4.1, 41, 14, [17, 43]);
    stroke(1.8, 20, 31, [40, 28]);
    stroke(4.2, 56, 9, [29, 43]);
    stroke(2.9, 32, 40, [47, 24, 60, 23, 46, 39], [39, 47, 51, 45, 57, 40]);
    stroke(3, 57, 40, [76, 35, 71, 24, 61, 33], [44, 49, 65, 47, 74, 39]);
    stroke(3.7, 12, 49, [11, 76, 51, 84, 70, 54], [80, 38, 97, -9, 107, 17]);
    stroke(3, 90, 34, [85, 27, 75, 44, 82, 44], [89, 44, 95, 27, 87, 34]);
    stroke(2, 89, 29, [95, 25]);
    stroke(2.7, 98, 34, [91, 44], [100, 33, 109, 31, 101, 41], [98, 45, 102, 46, 106, 42]);
    stroke(2.7, 117, 36, [109, 30, 99, 51, 113, 41], [117, 36], [105, 57], [100, 62, 101, 55, 110, 50]);
  });
  at(-20, T.land(-20, 58), 58, -0.19, () => {
    box(-6, 6, -0.8, 0.85, -2.5, 1.6, '#85817a');
    box(-5.95, 5.95, 0.85, 0.93, -2.45, 1.54, '#709141');
    box(-5.9, 5.9, 0.93, 1.63, -2.4, -0.36, '#686968');
    box(-5.84, 5.84, 1.63, 1.71, -2.36, -0.39, '#78944e');
    box(-5.8, 5.8, 1.71, 3.38, -2.35, -2, '#555657');
    panel(-5.25, 1.4, 1.23, 5.65, -0.21, '#ffffff', { kind: 'cut', cell: logo, glow: 1 });
    T.stop(-6, -2.5, 6, -2.5, 6, 1.6, -6, 1.6);
    for (let i = 0; i < 6; i++) box(-10, -6, -0.7, 0.96 - i * 0.16, -2.5 + i * 0.55, -1.95 + i * 0.55, '#b8b6ad');
  });
  return T.root;
};
