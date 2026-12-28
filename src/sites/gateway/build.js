// DIC Resco DJI_0017 and DJI_0175 (2022), CafeLand 2024 and Homestay
// Vũng Tàu 2025: two curved white blocks, stepped ends, thin slab bands,
// dark glazed shops, connecting terrace, little DIC crest high on a return.
// Approximate setbacks, balcony contents, rear, crest and terrace landscaping.
// No large Gateway name visible on the highway side. Shop signs too small to read.
import { tools } from '../nhathovungtau/build.js';

export default (kit) => {
  const T = tools(kit, kit.site.turn),
    { at, panel, plan, box } = T;
  const white = '#f3f3ef',
    fine = { fine: true };
  const cells = [0, 1, 2].map((k) =>
    kit.paint(192, 192, (g) => {
      g.fillStyle = white;
      g.fillRect(-3, -3, 198, 198);
      for (let j = 0; j < 2; j++) {
        const y = j * 96;
        g.fillStyle = '#2e4354';
        g.fillRect(8, y + 5, 176, 82);
        for (let i = 0; i < 6; i++) {
          g.fillStyle = ['#536473', '#8998a3', '#6c8194', '#a6abab', '#495465', '#d3c5ad'][(i + 2 * k + j) % 6];
          g.fillRect(10 + 29 * i, y + 12, 26, 72);
        }
        if (k === 1) {
          g.fillStyle = white;
          g.fillRect(81, y, 26, 96);
        }
        g.fillStyle = '#5a6978';
        g.fillRect(9, y + 56, 175, 29);
        g.fillStyle = '#a1b0b8';
        g.fillRect(9, y + 55, 175, 3);
        for (let i = 0; i < 8; i++) g.fillRect(10 + i * 22, y + 55, 1.7, 30);
        g.fillStyle = '#d1d3d2';
        g.fillRect(9, y + 87, 174, 2);
      }
    }),
  );
  const shop = kit.paint(96, 160, (g) => {
    g.fillStyle = '#46606a';
    g.fillRect(-3, -3, 102, 166);
    g.fillStyle = '#263a40';
    g.fillRect(0, 0, 5, 160);
    g.fillRect(0, 60, 96, 5);
    g.fillStyle = '#8098a1';
    g.fillRect(6, 8, 87, 50);
  });
  const dic = kit.paint(160, 160, (g) => {
    g.fillStyle = '#164176';
    g.fillRect(-2, -2, 164, 164);
    g.fillStyle = '#c73240';
    g.beginPath();
    g.moveTo(0, 49);
    g.lineTo(74, 1);
    g.lineTo(160, 49);
    g.fill();
    g.fillStyle = white;
    g.font = '900 75px Arial';
    g.fillText('DIC', 9, 119, 142);
    g.fillStyle = '#c73240';
    g.fillRect(0, 132, 160, 20);
  });
  // Paired points on the two sides of each floor. Last number is the
  // number of residential levels on the span to the next pair.
  const west = [
    [-102, 10, -100, 8, 21],
    [-96, 18, -86, 8, 22],
    [-84, 21, -75, 5, 24],
    [-70, 21, -66, -6, 26],
    [-57, 20, -59, -19, 27],
    [-45, 17, -51, -29, 27],
    [-33, 12, -42, -37, 27],
    [-22, 5, -31, -45, 27],
    [-12, -5, -20, -50, 27],
    [-3, -15, -9, -53, 27],
    [5, -27, 3, -54, 26],
    [12, -36, 12, -54, 25],
    [20, -38, 18, -53, 23],
    [28, -39, 25, -44],
  ];
  const east = [
    [27, -3, 28, -11, 22],
    [32, 2, 35, -15, 23],
    [42, 2.8, 47, -17, 24],
    [53, 1, 50, -25, 26],
    [64, -2, 53, -37, 26],
    [75, -7, 59, -51, 26],
    [85, -15, 67, -61, 26],
    [94, -24, 77, -70, 26],
    [102, -34, 87, -77, 26],
    [106, -43, 98, -81, 26],
    [109, -54, 108, -84, 25],
    [114, -65, 117, -85, 24],
    [120, -74, 125, -85, 22],
    [131, -75, 132, -86],
  ];
  function elevation(p, q, n, k, front) {
    const dx = q[0] - p[0],
      dz = q[1] - p[1],
      w = Math.hypot(dx, dz);
    at(p[0], 0, p[1], Math.atan2(-dz, dx), () => {
      panel(0, w, -1, 6, 0.04, '#ffffff', { kind: 'gloss', cell: shop, su: 2, sv: 7, glow: 0.29 });
      panel(0, w, 6, 6 + n * 3, 0.06, '#ffffff', { cell: cells[k % 3], su: 5.4, sv: 6, glow: 0.2 });
      box(0, w, 5.7, 6.2, 0, 0.8, '#e3ded1');
      box(0, w, 6 + n * 3, 6.28 + n * 3, 0, 0.85, white);
      if (front) {
        for (let j = 1; j < n; j++) {
          const y = 6 + 3 * j;
          panel(-0.08, w + 0.08, y - 0.14, y + 0.08, 0.42, white);
          T.floor(0, w, 0.06, 0.42, y + 0.08, white, fine);
        }
        box(0, 0.54, 6, 6 + n * 3, 0, 0.49, white);
        if (k === 10) panel(0.2, 4, 3 + n * 3, 6 + n * 3, 0.55, '#ffffff', { cell: dic, glow: 0.7 });
      }
    });
  }
  for (const rows of [west, east]) {
    for (let i = 0; i < rows.length - 1; i++) {
      const [x, z, u, v, n] = rows[i],
        [a, b, c, d] = rows[i + 1];
      const footprint = [
        [x, z],
        [a, b],
        [c, d],
        [u, v],
      ];
      plan(footprint, -1, 6 + n * 3, white);
      plan(
        footprint.map(([X, Z]) => [X, Z + 0.45]),
        6 + n * 3,
        6.34 + n * 3,
        white,
      );
      if (n >= 26) {
        const cap = [
          [x, z - 2],
          [a, b - 2],
          [c, d + 2],
          [u, v + 2],
        ];
        plan(cap, 6.34 + n * 3, 8.42 + n * 3, '#70828b');
        plan(cap, 8.42 + n * 3, 8.86 + n * 3, white);
      }
      elevation([x, z], [a, b], n, i, true);
      elevation([c, d], [u, v], n, i + 1, false);
      if (i === 0) elevation([u, v], [x, z], n, 0, false);
      if (i === rows.length - 2) elevation([a, b], [c, d], n, 1, false);
    }
  }
  const deck = [
    [-23, 7],
    [-8, 3],
    [12, 1],
    [33, 1],
    [34, -16],
    [-16, -18],
  ];
  plan(deck, -1, 6, '#384e55');
  plan(deck, 6, 6.5, white);
  for (const [[a, b], [c, d]] of [[deck[0], deck[1]], [deck[1], deck[2]], [deck[2], deck[3]]]) at(a, 0, b, Math.atan2(b - d, c - a), () => {
    const w = Math.hypot(c - a, d - b);
    panel(0, w, 0, 3.4, 0.12, '#ffffff', { cell: shop, su: 2, sv: 3.4, glow: 0.3 });
    panel(0, w, 3.4, 6, 0.12, '#dfe5e6');
    panel(0, w, 3.5, 4.6, 0.2, '#c3202f', { glow: 0.3 });
    box(0, w, 5.9, 7.3, -0.2, 1.1, white);
  });
  T.floor(-5, 21, -13, -3, 6.54, '#3ca3b4', { kind: 'gloss' });
  return T.root;
};
