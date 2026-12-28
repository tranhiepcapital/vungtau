// Lapen Center, 33A Ba Mươi Tháng Tư: five storeys of shops and a cinema under two towers of flats.
// Sources: still of youtu.be/n4oIfO8Ng8o (the front from across the road, 2018); youtu.be/BlkgPdck48Y (cinema, 2024); guland.vn listings (flats, 33A); outline from OSM way 738372473.
// Seen: grey clad blocks with thin slits left and right, between them a tall curtain wall of blue glass with "LAPEN CENTER", shops with panels at street level, an open storey of white columns over the shops, white towers with dark ribbon windows and dark grey corner strips.
// Guessed: number of storeys of the towers (22 over the shops) and their plan, back and sides, the panels' pictures (own drawings, no brands but the cinema's name).
import { tools } from '../commercial.js';
const { PI, cos, sin, abs } = Math;

export default kit => {
  const { T, R, grp, box, cyl, face, pairs, floorOf, leafCell, tree, wall } = tools(kit),
    { mesh, land } = kit,
    [X, Z] = kit.site.at,
    root = new T.Group(),
    W = l => pairs(l).map(([x, z]) => [x - X, z - Z]);
  const y0 = land(0, 0) - 0.15,
    g = grp(root, 0, y0, 0, 0.4665),
    L = 81.2,
    D = 41.7,
    H = 23.5,
    wl = (x0, z0, x1, z1, ...a) => wall(g, x0, z0, x1, z1, ...a); // frame: +z to the road, x to the right
  const clad = kit.paint(384, 384, (c, w, h) => {
    c.fillStyle = '#87838a';
    c.fillRect(-4, -4, w + 8, h + 8);
    c.strokeStyle = 'rgba(60,58,64,.35)';
    c.lineWidth = 1.5;
    for (let y = 0; y <= h; y += 48) {
      c.beginPath();
      c.moveTo(-4, y);
      c.lineTo(w + 4, y);
      c.stroke();
    }
    for (let x = 0; x <= w; x += 96) {
      c.beginPath();
      c.moveTo(x, -4);
      c.lineTo(x, h + 4);
      c.stroke();
    }
    for (const [x, y] of [
      [30, 40],
      [210, 84],
      [90, 136],
      [260, 178],
      [20, 226],
      [180, 268],
      [290, 322],
      [60, 336],
    ]) {
      c.fillStyle = '#55525a';
      c.fillRect(x, y, 82, 7);
      c.fillStyle = '#a19da3';
      c.fillRect(x, y + 7, 82, 2);
    }
  });
  const curtain = kit.paint(384, 384, (c, w, h) => {
    const q = c.createLinearGradient(0, 0, w * 0.4, h);
    q.addColorStop(0, '#8fb0c0');
    q.addColorStop(0.45, '#5c8094');
    q.addColorStop(1, '#3a5868');
    c.fillStyle = q;
    c.fillRect(-4, -4, w + 8, h + 8);
    for (let i = 0; i < 9; i++) {
      c.fillStyle = `rgba(222,236,242,${0.05 + R() * 0.1})`;
      c.beginPath();
      const x = R() * w;
      c.moveTo(x, 0);
      c.lineTo(x + 60, 0);
      c.lineTo(x - 40, h);
      c.lineTo(x - 110, h);
      c.fill();
    }
    c.fillStyle = '#263a45';
    for (let x = 0; x <= w; x += 32) c.fillRect(x - 1, -4, 3, h + 8);
    for (let y = 0; y <= h; y += 38) c.fillRect(-4, y - 1, w + 8, 2);
  });
  const shops = kit.paint(256, 128, (c, w, h) => {
    c.fillStyle = '#6d7a7c';
    c.fillRect(-4, -4, w + 8, h + 8);
    const q = c.createLinearGradient(0, 30, 0, h);
    q.addColorStop(0, '#c9b98e');
    q.addColorStop(1, '#6d6250');
    c.fillStyle = q;
    c.fillRect(6, 34, w - 12, h - 38);
    for (let i = 0; i < 16; i++) {
      c.fillStyle = ['#b04a3a', '#d8a84a', '#46382c', '#e8dcc0'][i % 4];
      c.fillRect(10 + R() * (w - 40), 62 + R() * 40, 10 + R() * 14, 8 + R() * 24);
    }
    c.fillStyle = '#2c3336';
    for (let x = 0; x <= w; x += 64) c.fillRect(x - 3, 30, 6, h);
    c.fillRect(0, 28, w, 8);
  });
  const flats = kit.paint(256, 384, (c, w, h) => {
      c.fillStyle = '#e9eaea';
      c.fillRect(-4, -4, w + 8, h + 8);
      for (let j = 0; j < 3; j++) {
        const y = j * 128;
        c.fillStyle = '#3c444b';
        c.fillRect(14, y + 38, w - 28, 58);
        for (let i = 0; i < 5; i++) {
          c.fillStyle = ['#56646e', '#6b7a84', '#4a565f', '#75858e', '#515e67'][(i * 2 + j) % 5];
          c.fillRect(18 + i * 45, y + 42, 38, 50);
        }
        c.fillStyle = '#d3d6d7';
        c.fillRect(8, y + 96, w - 16, 7);
        c.fillStyle = 'rgba(80,84,88,.3)';
        c.fillRect(-4, y, w + 8, 3);
      }
    }),
    lit = kit.paint(256, 384, (c, w, h) => {
      c.clearRect(-4, -4, w + 8, h + 8);
      c.fillStyle = '#d9d0ae';
      for (const [i, j] of [
        [0, 0],
        [1, 0],
        [3, 1],
        [2, 2],
        [4, 2],
      ])
        c.fillRect(18 + i * 45, j * 128 + 42, 38, 50);
    });
  const pave = kit.paint(256, 256, (c, w, h) => {
    c.fillStyle = '#a5a29b';
    c.fillRect(-4, -4, w + 8, h + 8);
    for (let i = 0; i < 1200; i++) {
      c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,.1)' : 'rgba(50,50,46,.1)';
      c.fillRect(R() * w, R() * h, 3, 3);
    }
    c.strokeStyle = 'rgba(70,68,62,.5)';
    for (let i = 0; i <= 256; i += 64) {
      c.beginPath();
      c.moveTo(i, 0);
      c.lineTo(i, h);
      c.moveTo(0, i);
      c.lineTo(w, i);
      c.stroke();
    }
  });
  floorOf(root, W(kit.site.paved[0]), 0.1, 5, '#ffffff', { cell: pave });
  // shops: left block, glass, right block (front), sides and back
  const a = L / 2,
    b = D / 2,
    x1 = -a + 33,
    x2 = x1 + 32,
    y5 = 5.2;
  wl(x1, b, -a, b, y5, H - y5, 2, 1, clad);
  wl(a, b, x2, b, y5, H - y5, 1, 1, clad);
  wl(-a, b, -a, -b, -0.6, H + 0.6, 2, 1, clad);
  wl(a, -b, a, b, -0.6, H + 0.6, 2, 1, clad);
  wl(-a, -b, a, -b, -0.6, H + 0.6, 4, 1, clad);
  wl(x2, b + 0.7, x1, b + 0.7, y5 - 0.4, H - y5 + 1.2, 2, 1, curtain, { material: { kind: 'gloss', glow: 0.32 } });
  for (const x of [x1, x2]) box(g, 0.3, H - y5 + 1.2, 0.9, x, y5 - 0.4, b + 0.35, '#4a5258');
  box(g, 32.4, 0.5, 1.1, (x1 + x2) / 2, H + 0.8, b + 0.3, '#5a6267');
  wl(a, b - 1.4, -a, b - 1.4, 0, y5, 11, 1, shops, { material: { glow: 0.6 } });
  box(g, L, 0.5, 1.6, 0, y5 - 0.3, b - 0.75, '#6f6b72');
  for (let i = 0; i <= 11; i++) box(g, 0.8, y5, 0.8, -a + 0.4 + (i * (L - 0.8)) / 11, 0, b - 0.4, '#77737a');
  box(g, 30, 0.3, 4, (x1 + x2) / 2, 4.7, b + 2.2, '#c9cdd0');
  for (const u of [-14, -5, 5, 14]) {
    const x = (x1 + x2) / 2 + u,
      z = b + 3.8;
    cyl(g, 0.2, 0.2, 4.7, x, 0, z, '#c9cdd0', {}, 8);
    kit.post(x * cos(g.rotation.y) + z * sin(g.rotation.y), z * cos(g.rotation.y) - x * sin(g.rotation.y), 0.2);
  }
  box(g, L, 0.9, 0.4, 0, H - 0.1, -b + 0.2, '#7b777e');
  for (const s of [-1, 1]) box(g, 0.4, 0.9, D, s * (a - 0.2), H - 0.1, 0, '#7b777e');
  for (const [u, w] of [
    [-a + 16.5, 33],
    [a - 8.1, 16.2],
  ])
    box(g, w, 0.9, 0.4, u, H - 0.1, b - 0.2, '#7b777e');
  {
    const m = mesh(new T.PlaneGeometry(L, D), '#a19f9f');
    m.rotation.x = -PI / 2;
    m.position.y = H;
    g.add(m);
  }
  // name on the glass, the cinema's on the right, three panels over the shops
  const name = kit.paint(768, 150, (c, w, h) => {
    c.fillStyle = '#f4f6f7';
    c.font = 'bold 132px "Helvetica Neue", Arial';
    c.fillText('LAPEN', 8, 120, 430);
    c.font = 'bold 78px "Helvetica Neue", Arial';
    c.fillText('CENTER', 452, 120, 300);
  });
  face(g, 15.5, 3, x1 + 18.5, 9.3, b + 0.95, 0, '#ffffff', { kind: 'cut', cell: name, glow: 1 });
  const cine = kit.paint(256, 128, (c, w, h) => {
    c.fillStyle = '#d8262c';
    c.font = 'bold 118px "Helvetica Neue", Arial';
    c.textAlign = 'center';
    c.fillText('CGV', w / 2, 106, w - 10);
  });
  face(g, 7, 3.4, x2 + 6, 19.6, b + 0.1, 0, '#ffffff', { kind: 'cut', cell: cine, glow: 1 });
  const dish = [
    ['#3a4a3c', '#e8dcc0', '#d86a3a'],
    ['#a8262a', '#f0e2c8', '#e8a83a'],
    ['#d8d2c4', '#7a2a22', '#e0a04a'],
  ].map(p =>
    kit.paint(128, 128, (c, w, h) => {
      c.fillStyle = p[0];
      c.fillRect(-4, -4, w + 8, h + 8);
      c.fillStyle = p[1];
      c.beginPath();
      c.arc(64, 74, 38, 0, 7);
      c.fill();
      for (let i = 0; i < 30; i++) {
        const t = R() * 7,
          r = R() * 28;
        c.fillStyle = [p[2], '#5a8a3a', '#f4ead0', '#c8402a'][i % 4];
        c.beginPath();
        c.arc(64 + cos(t) * r, 74 + sin(t) * r, 5, 0, 7);
        c.fill();
      }
      c.fillStyle = p[1];
      c.fillRect(30, 12, 68, 9);
    })
  );
  dish.forEach((c, i) => {
    box(g, 5.6, 5.6, 0.3, -a + 15 + i * 6.4, y5 + 0.3, b + 0.1, '#e8e8e6');
    face(g, 5.2, 5.2, -a + 15 + i * 6.4, y5 + 3.1, b + 0.27, 0, '#ffffff', { cell: c, glow: 0.7 });
  });
  box(g, 3.4, 5.4, 0.3, a - 3.2, y5 + 0.4, b + 0.1, '#b83a48');
  // towers: open storey on columns, then 21 storeys; dark corner strips, projecting bays, crown
  const N = 21,
    TH = 67.2,
    yt = H + 5;
  for (const cx of [-a + 14.5, a - 13.2]) {
    const w = 25,
      d = 31,
      cz = -0.6,
      h = grp(g, cx, 0, cz);
    for (const u of [-1, -0.34, 0.34, 1])
      for (const v of [-1, 0, 1]) if (abs(u) === 1 || v) box(h, 1.1, 5, 1.1, u * (w / 2 - 0.6), H, v * (d / 2 - 0.6), '#eceded');
    box(h, w - 5, 5, d - 5, 0, H, 0, '#6a7076');
    box(h, w + 0.8, 0.8, d + 0.8, 0, yt - 0.5, 0, '#dfe1e1');
    const S = (x0, z0, x1, z1, k) => {
      wall(h, x0, z0, x1, z1, yt, TH, k, N / 3, flats);
      wall(h, x0, z0, x1, z1, yt, TH, k, N / 3, lit, { pick: 0.5, material: { kind: 'cut', glow: 0.62 } }, 0.05);
    };
    S(w / 2, d / 2, -w / 2, d / 2, 3);
    S(-w / 2, d / 2, -w / 2, -d / 2, 4);
    S(-w / 2, -d / 2, w / 2, -d / 2, 3);
    S(w / 2, -d / 2, w / 2, d / 2, 4);
    for (const u of [-1, 1]) for (const v of [-1, 1]) box(h, 1.7, TH + 2, 1.7, (u * w) / 2, yt, (v * d) / 2, u * v > 0 ? '#53565c' : '#f0f1f1');
    for (const v of [-1, 1]) {
      box(h, 1.9, TH + 1, 0.7, w / 2 - w / 3, yt, (v * d) / 2, '#565a60');
      box(h, 1, TH + 1, 0.7, w / 2 - (w * 2) / 3, yt, (v * d) / 2, '#f0f1f1');
    }
    for (const u of [-1, 1]) for (const v of [-0.25, 0, 0.25]) box(h, 0.7, TH + 1, 1.2, (u * w) / 2, yt, v * d, v ? '#f0f1f1' : '#565a60');
    for (let j = 3; j < N; j += 3) box(h, w + 0.5, 0.22, d + 0.5, 0, yt + (j * TH) / N - 0.1, 0, '#e4e6e6');
    box(h, w, 1.5, d, 0, yt + TH, 0, '#dfe1e1');
    box(h, 9, 4, 12, 0, yt + TH + 1.5, 0, '#cfd2d3');
    box(h, 10.4, 0.4, 13.4, 0, yt + TH + 5.5, 0, '#53565c');
    box(h, 0.3, 0.5, 0.3, 0, yt + TH + 5.9, 0, '#ff5a4a', { glow: 1 });
  }

  const leaves = leafCell(['#33582a', '#426f33', '#53843d', '#669649'], 400, 9, 160);
  for (const u of [-27, -11, 17, 30]) {
    const c = cos(0.4665),
      s = sin(0.4665),
      v = b + 5.4;
    tree(root, u * c + v * s, -u * s + v * c, 5.5 + R(), { cell: leaves, cards: 30, low: 0.45 });
  }
  return root;
};
