// Co.opmart Vũng Tàu in Hodeco Plaza: the corner of Nguyễn Thái Học and Nguyễn An Ninh.
// Sources: stills of youtu.be/0YLV0W-dL3o (the whole front from the crossing); guland.vn and batdongsan.com.vn listings (21 storeys, flats from the 4th, three street fronts); outline from OSM way 220886394.
// Seen: white slab of flats with a rounded corner tower whose storeys have ribbon windows, grid of blue-grey loggias and small windows, "HODECO PLAZA" on the roof, a three-storey white shop front under a wide dark frame with a blue end, "co.opmart" on it, trees before it.
// Guessed: back and courtyard sides, the low link's height at the back, ground-floor doors, storey heights (74 m in all).
import { tools } from '../commercial.js';
const { PI, hypot, min, max, atan2, cos, sin } = Math;

export default kit => {
  const { T, R, grp, box, face, pairs, floorOf, leafCell, tree, wall } = tools(kit),
    { mesh, land } = kit,
    [X, Z] = kit.site.at,
    root = new T.Group(),
    F = { fine: true },
    W = l => pairs(l).map(([x, z]) => [x - X, z - Z]);
  const Q = W(kit.site.houses[0].ring),
    y0 = land(0, 0) - 0.3,
    P = 14.5,
    N = 18,
    H = 59.4,
    top = y0 + P + H;
  const flats = kit.paint(256, 384, (g, w, h) => {
      g.fillStyle = '#eceff0';
      g.fillRect(-4, -4, w + 8, h + 8);
      for (let j = 0; j < 3; j++) {
        const y = j * 128;
        g.fillStyle = '#5f7686';
        g.fillRect(22, y + 18, 122, 100);
        g.fillStyle = '#3e525f';
        g.fillRect(22, y + 18, 122, 20);
        for (let i = 0; i < 3; i++) {
          g.fillStyle = ['#7f98a8', '#8fa8b6', '#718a9a'][(i + j) % 3];
          g.fillRect(26 + i * 40, y + 38, 35, 42);
        }
        g.fillStyle = '#dfe5e8';
        g.fillRect(18, y + 82, 130, 7);
        g.fillStyle = '#c3cdd2';
        g.fillRect(22, y + 89, 122, 29);
        g.strokeStyle = '#93a2aa';
        g.lineWidth = 2;
        for (let x = 28; x < 144; x += 9) {
          g.beginPath();
          g.moveTo(x, y + 89);
          g.lineTo(x, y + 118);
          g.stroke();
        }
        g.fillStyle = '#50646f';
        g.fillRect(176, y + 36, 46, 56);
        g.fillStyle = '#f7f8f8';
        g.fillRect(197, y + 36, 4, 56);
        g.fillRect(172, y + 92, 54, 6);
        g.fillStyle = 'rgba(70,84,92,.35)';
        g.fillRect(-4, y, w + 8, 4);
      }
    }),
    lit = kit.paint(256, 384, (g, w, h) => {
      g.clearRect(-4, -4, w + 8, h + 8);
      for (const [x, y, a, b] of [
        [26, 38, 35, 42],
        [66, 38, 35, 42],
        [176, 292, 46, 56],
        [26, 294, 35, 42],
        [176, 164, 46, 56],
      ]) {
        g.fillStyle = '#d9d2b4';
        g.fillRect(x, y, a, b);
      }
    });
  const round = kit.paint(256, 384, (g, w, h) => {
    g.fillStyle = '#eef1f2';
    g.fillRect(-4, -4, w + 8, h + 8);
    for (let j = 0; j < 3; j++) {
      g.fillStyle = '#5a6f7c';
      g.fillRect(-4, j * 128 + 34, w + 8, 52);
      g.fillStyle = '#e6eaec';
      for (let x = 0; x < w; x += 64) g.fillRect(x, j * 128 + 34, 5, 52);
      g.fillStyle = '#c9d0d4';
      g.fillRect(-4, j * 128 + 86, w + 8, 6);
      g.fillStyle = 'rgba(70,84,92,.3)';
      g.fillRect(-4, j * 128, w + 8, 4);
    }
  });
  const shop = kit.paint(256, 256, (g, w, h) => {
      g.fillStyle = '#e9ecef';
      g.fillRect(-4, -4, w + 8, h + 8);
      g.strokeStyle = '#c6ccd1';
      g.lineWidth = 2;
      for (let x = 0; x <= w; x += 64) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      for (let y = 0; y <= h; y += 42) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(w, y);
        g.stroke();
      }
    }),
    glass = kit.paint(256, 128, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, '#6f8b98');
      q.addColorStop(0.6, '#b8c4c2');
      q.addColorStop(1, '#8a8f88');
      g.fillStyle = q;
      g.fillRect(-4, -4, w + 8, h + 8);
      for (let i = 0; i < 22; i++) {
        g.fillStyle = ['#c8453a', '#e8c04a', '#4f8a5a', '#3f6fae', '#e8e4da'][i % 5];
        g.fillRect(R() * w, 60 + R() * 40, 8 + R() * 16, 10 + R() * 22);
      }
      g.fillStyle = '#e4e8ea';
      for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 5, h);
      g.fillRect(0, 30, w, 5);
    });
  const pave = kit.paint(256, 256, (g, w, h) => {
    g.fillStyle = '#a3a19a';
    g.fillRect(-4, -4, w + 8, h + 8);
    for (let i = 0; i < 1200; i++) {
      g.fillStyle = R() < 0.5 ? 'rgba(255,255,255,.1)' : 'rgba(50,50,46,.1)';
      g.fillRect(R() * w, R() * h, 3, 3);
    }
    g.strokeStyle = 'rgba(70,68,62,.5)';
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, h);
      g.moveTo(0, i);
      g.lineTo(w, i);
      g.stroke();
    }
  });
  floorOf(root, W(kit.site.paved[0]), 0.1, 5, '#ffffff', { cell: pave });
  // ring runs with the outside on its left: corner A (rounded, at the crossing) first. Sides: 0 Nguyễn An Ninh, 1 Trương Văn Bang, 2-6 back, 7 Nguyễn Thái Học
  const n = Q.length,
    area = Q.reduce((s, [x, z], i) => s + x * Q[(i + 1) % n][1] - z * Q[(i + 1) % n][0], 0),
    side = i => (area > 0 ? [Q[i], Q[(i + 1) % n]] : [Q[(i + 1) % n], Q[i]]),
    len = ([a, b]) => hypot(b[0] - a[0], b[1] - a[1]),
    put = (i, y, h, nx, ny, cell, o, off, a = 0, b = 1) => {
      const [p, q] = side(i);
      wall(root, p[0] + (q[0] - p[0]) * a, p[1] + (q[1] - p[1]) * a, p[0] + (q[0] - p[0]) * b, p[1] + (q[1] - p[1]) * b, y, h, nx, ny, cell, o, off);
    };
  const A = Q[0],
    cut = 7.5,
    trim = i => {
      const [p] = side(i),
        l = len(side(i)),
        at0 = p === A;
      return i === 0 || i === 7 ? (at0 ? [cut / l, 1] : [0, 1 - cut / l]) : [0, 1];
    };
  for (let i = 0; i < n; i++) {
    const l = len(side(i)),
      [a, b] = trim(i),
      k = max(1, Math.round((l * (b - a)) / 7.2));
    put(i, y0 + P, H, k, N / 3, flats, {}, 0, a, b);
    put(i, y0 + P, H, k, N / 3, lit, { pick: 0.42, material: { kind: 'cut', glow: 0.62 } }, 0.04, a, b);
    put(i, y0 - 0.5, P + 0.5, max(1, Math.round(l / 9)), 2, shop, {}, 0, a, b);
    // piers between the bays, parapet
    const [p, q] = side(i),
      dx = (q[0] - p[0]) / l,
      dz = (q[1] - p[1]) / l,
      t = -atan2(dz, dx),
      ox = dz,
      oz = -dx;
    for (let j = 0; j <= k; j++) {
      const u = l * (a + ((b - a) * j) / k);
      box(root, 0.5, H, 0.55, p[0] + dx * u + ox * 0.12, y0 + P, p[1] + dz * u + oz * 0.12, '#f2f4f4', {}, t);
    }
    if (i === 7 || i === 0)
      for (let j = 3; j < N; j += 3) {
        const u = (l * (a + b)) / 2;
        box(root, l * (b - a), 0.22, 0.5, p[0] + dx * u + ox * 0.1, y0 + P + (j * H) / N - 0.1, p[1] + dz * u + oz * 0.1, '#e3e8ea', {}, t);
      }
    box(root, l * (b - a), 1.5, 0.4, p[0] + (dx * l * (a + b)) / 2, top, p[1] + (dz * l * (a + b)) / 2, '#eef1f2', {}, t);
  }
  // The roof follows the same arc as the corner windows.

  // the rounded corner: a drum of ribbon windows from pavement to roof
  {
    const [p, q, r] = [Q[0], Q[1], Q[n - 1]],
      u = [(q[0] - p[0]) / hypot(q[0] - p[0], q[1] - p[1]), (q[1] - p[1]) / hypot(q[0] - p[0], q[1] - p[1])],
      v = [(r[0] - p[0]) / hypot(r[0] - p[0], r[1] - p[1]), (r[1] - p[1]) / hypot(r[0] - p[0], r[1] - p[1])],
      c = [p[0] + (u[0] + v[0]) * cut, p[1] + (u[1] + v[1]) * cut],
      a0 = atan2(p[1] + v[1] * cut - c[1], p[0] + v[0] * cut - c[0]);
    let a1 = atan2(p[1] + u[1] * cut - c[1], p[0] + u[0] * cut - c[0]);
    while (a1 - a0 > PI) a1 -= 2 * PI;
    while (a1 - a0 < -PI) a1 += 2 * PI;
    const S = 9,
      rr = cut,
      pt = i => {
        const a = a0 + ((a1 - a0) * i) / S;
        return [c[0] + cos(a) * rr, c[1] + sin(a) * rr];
      };
    for (let i = 0; i < S; i++) {
      const e = pt(i),
        f = pt(i + 1),
        [a, b] = a1 > a0 ? [e, f] : [f, e];
      wall(root, a[0], a[1], b[0], b[1], y0 + P, H, 1, N / 3, round);
      wall(root, a[0], a[1], b[0], b[1], top, 1.5, 1, 1, shop);
      wall(root, a[0], a[1], b[0], b[1], y0 - 0.5, P + 0.5, 1, 2, shop);
      if (i % 2) wall(root, a[0], a[1], b[0], b[1], y0 + P, H, 1, N / 3, lit, { pick: 0.2, material: { kind: 'cut', glow: 0.5 } }, 0.05);
    }
    const ring = [...Array.from({ length: S + 1 }, (_, i) => pt(i)), ...Q.slice(1)];
    const roof = mesh(new T.ShapeGeometry(new T.Shape(ring.map(([x, z]) => new T.Vector2(x, -z)))), '#b4babd');
    roof.rotation.x = -PI / 2;
    roof.position.y = top + 0.2;
    root.add(roof);
    // name on the roof
    const name = kit.paint(768, 96, (g, w, h) => {
        g.fillStyle = '#2b5f9e';
        g.textAlign = 'center';
        g.font = 'bold 88px "Helvetica Neue", Arial';
        g.fillText('HODECO PLAZA', w / 2, 80, w - 10);
      }),
      [d, e] = side(7),
      l = len(side(7)),
      k = side(7)[0] === A ? 13 : l - 13,
      dx = (e[0] - d[0]) / l,
      dz = (e[1] - d[1]) / l;
    for (const u of [-9, -4.5, 0, 4.5, 9]) box(root, 0.15, 4, 0.15, d[0] + dx * (k + u), top, d[1] + dz * (k + u), '#798492');
    face(root, 20, 2.5, d[0] + dx * k + dz * 0.4, top + 2.9, d[1] + dz * k - dx * 0.4, atan2(dz, -dx), '#ffffff', { kind: 'cut', cell: name, glow: 0.8 });
  }
  // the shop front on Nguyễn Thái Học: white panels below a wide dark frame, blue end, doors
  {
    const [p, q] = side(7),
      l = len([p, q]),
      dx = (q[0] - p[0]) / l,
      dz = (q[1] - p[1]) / l,
      g = grp(root, (p[0] + q[0]) / 2 + dz * 1.2, y0, (p[1] + q[1]) / 2 - dx * 1.2, atan2(dz, -dx)),
      L = l - 2;
    const far = p === A ? -1 : 1;
    // The arcade projects beyond the solid footprint used by the tile worker.
    for (let i = 0; i <= 9; i++) {
      const u = -L / 2 + (i * L) / 9;
      kit.post(g.position.x - dx * u + dz * 0.9, g.position.z - dz * u - dx * 0.9, 0.4);
    }
    for (let i = 0; i < 9; i++) face(g, L / 9, 9.5, -L / 2 + ((i + 0.5) * L) / 9, 9.85, 1.4, 0, '#ffffff', { cell: shop });
    box(g, L, 0.5, 2.6, 0, 4.9, 0.1, '#d5dade');
    for (let i = 0; i < 9; i++) {
      face(g, L / 9 - 0.4, 4.2, -L / 2 + ((i + 0.5) * L) / 9, 2.4, -0.2, 0, '#ffffff', { cell: glass, glow: 0.55 });
      box(g, 0.7, 5, 0.8, -L / 2 + (i * L) / 9, 0, 0.9, '#eef0f1');
    }
    box(g, 0.7, 5, 0.8, L / 2, 0, 0.9, '#eef0f1');
    box(g, L + 7, 0.8, 5.6, far * 2.2, 14.6, 1.2, '#39434f');
    box(g, 1, 14.8, 4.6, far * (L / 2 + 4.4), 0, 0.9, '#5b6a8c');
    box(g, 3, 9.4, 1.6, far * (L / 2 + 2.2), 5, 0.7, '#8f9cc0');
    box(g, 6.5, 9.2, 0.5, -far * (L / 2 - 3.4), 5.2, 1.5, '#2f62b2');
    for (let i = 0; i < 8; i++) {
      if (i < 5) box(g, 1, 0.9, 0.1, -L / 2 + 14 + i * 3, 11.8, 1.42, '#4d6170', F);
      box(g, 1, 0.9, 0.1, -L / 2 + 14 + i * 3, 9.2, 1.42, '#4d6170', F);
    }
    const logo = kit.paint(768, 176, (c, w, h) => {
      c.textBaseline = 'alphabetic';
      c.font = 'bold 150px "Arial Rounded MT Bold", "Helvetica Neue", Arial';
      const a = c.measureText('co.op').width,
        b = c.measureText('mart').width,
        k = min(1, (w - 20) / (a + b));
      c.save();
      c.scale(k, 1);
      c.fillStyle = '#25459c';
      c.fillText('co.op', 10, 128);
      c.fillStyle = '#d5247c';
      c.fillText('mart', 10 + a, 128);
      c.restore();
    });
    face(g, 17, 3.8, far * 6, 12.2, 1.62, 0, '#ffffff', { kind: 'cut', cell: logo, glow: 0.9 });
    box(g, 12, 0.3, 3.4, 2, 5.3, 2.6, '#2f62b2');
    box(g, 11.2, 1.1, 0.25, 2, 5.4, 4.1, '#25459c');
    for (const x of [-3.5, 7.5]) {
      box(g, 0.24, 5.4, 0.24, x, 0, 3.9, '#c4cdd6');
      kit.post(g.position.x - dx * x + dz * 3.9, g.position.z - dz * x - dx * 3.9, 0.2);
    }
    face(g, 11, 1, 2, 5.95, 4.25, 0, '#ffffff', { cell: kit.sign('SIÊU THỊ CO.OPMART VŨNG TÀU', { w: 768, h: 72, bg: '#25459c' }), glow: 0.6 });
  }

  const leaves = leafCell(['#2f5426', '#3d6a2f', '#4c7d38', '#5d8f44'], 420, 9, 160);
  for (const [x, z, h] of [
    [243, -3328, 8.5],
    [249, -3337.5, 9.5],
    [256, -3348, 9],
  ])
    tree(root, x - X, z - Z, h, { cell: leaves, cards: 44 });
  return root;
};
