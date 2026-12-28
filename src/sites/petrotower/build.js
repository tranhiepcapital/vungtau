// 8 Hoàng Diệu. Seen: GN Air (pv-tower-2323.jpg), Keppel's two Vung Tau
// photos: stone base, eight curved window bands, recessed fan, pale cap.
// side returns, bronze title reading and rear. Small tenant signs illegible.
import { tools } from '../nhathovungtau/build.js';

export default (kit) => {
  const T = tools(kit, kit.site.turn),
    { at, box, panel, beam, plan, quad } = T;
  const sand = '#e9cabc',
    brick = '#865048',
    rim = '#f6e2ce',
    rose = '#bf8f7d';
  const pane = kit.paint(96, 160, (g) => {
    g.fillStyle = '#416278';
    g.fillRect(-3, -3, 102, 166);
    g.fillStyle = '#728c9b';
    g.fillRect(5, 3, 39, 152);
    g.fillStyle = '#bfc3bd';
    g.fillRect(0, 0, 5, 160);
    g.fillRect(0, 96, 96, 4);
  });
  const glass = { cell: pane, kind: 'gloss', glow: 0.22, su: 1.44, sv: 2.46 };
  const arc = (r, i) => [3.2 + r * Math.sin((i - 10) * 0.059), -3 + r * Math.cos((i - 10) * 0.059)];
  const curve = (r) => Array.from({ length: 21 }, (_, i) => arc(r, i));
  const base = [[-18.8, 15], [-6.5, -25], [0, -29.6], [6, -30.5], [15, -25], [25, 14], [23, 21], ...curve(30).reverse(), [-16.5, 20]];
  plan(base, -4, 9, brick);
  const left = [-12, 19],
    right = [18.4, 19],
    a = [-5.9, -24],
    b = [13, -24];
  plan([left, a, b, right], 9, 39.5, sand);
  T.cyl(3.5, 8, 40, -21, 9.6, 9.6, 28, sand);
  const side = (p, q, baseWall = false) => {
    const dx = q[0] - p[0],
      dz = q[1] - p[1],
      w = Math.hypot(dx, dz);
    at(p[0], 0, p[1], Math.atan2(-dz, dx), () => {
      if (baseWall) {
        const n = Math.max(1, Math.round(w / 5));
        for (let i = 0; i < n; i++)
          for (const y of [0.3, 4.4]) {
            const x = (w * (i + 0.5)) / n;
            panel(x - (w * 0.32) / n, x + (w * 0.32) / n, y, y + 3, 0.08, '#8e8080', glass);
          }
      } else {
        for (let i = 0; i < 8; i++) {
          const y = 9 + i * 3.65;
          panel(1.2, w - 1.2, y + 0.23, y + 2.64, 0.08, '#ffffff', glass);
          box(0.5, w - 0.5, y, y + 0.18, 0, 0.32, rim);
          box(0.5, w - 0.5, y + 2.7, y + 2.99, 0, 0.22, rose);
        }
        for (const x of [0, w - 1]) box(x, x + 1, 9, 39.7, 0, 0.39, sand);
      }
    });
  };
  side(a, left);
  side(right, b);
  side(b, a);
  side(base[1], base[0], true);
  side(base[5], base[4], true);
  for (const i of [1, 2, 3]) side(base[i + 1], base[i], true);
  // The nose towards Bùng binh Lam Sơn (22/6/2025, 1094888635788319): seven curved window bands, the fan, a pale crown with the Manulife board.
  const nose = (r, y, k, n = 12) => { const a = 1.48 - (2.96 * k) / n; return [3.5 + r * Math.sin(a), y, -21 - r * Math.cos(a)]; };
  for (let i = 0; i < 12; i++) {
    const wrap = (r, y, h, c, o) => quad(nose(r, y, i), nose(r, y, i + 1), nose(r, y + h, i + 1), nose(r, y + h, i), c, o);
    for (let j = 0; j < 7; j++) {
      const y = 9.3 + 3.65 * j;
      wrap(9.72, y + 0.15, 2.3, '#d1bcb5', glass);
      wrap(9.86, y - 0.35, 0.5, rim);
      wrap(9.86, y + 2.45, 0.4, rim);
    }
    wrap(9.9, 39.4, 0.7, rim);
  }
  for (let i = 0; i < 9; i++) {
    const p = (r, k) => { const t = 1.35 - (2.7 * k) / 9; return [3.5 + r * 0.8 * Math.sin(t), 35.1 + r * 0.42 * Math.cos(t) ** 0.7, -30.75]; };
    beam(p(8.6, i), p(8.6, i + 1), 0.3, 0.3, rim);
    beam([3.5 + (4 - i) * 0.7, 35.1, -30.75], p(8.4, i + 0.5), 0.3, 0.24, sand, { fine: true });
  }
  at(9.6, 0, -23.6, Math.PI, () => {
    box(-0.5, 12.7, 39.9, 42.4, -9, 0, sand);
    box(0.6, 11.6, 42.4, 45.6, -8, -0.4, sand);
    box(0.4, 11.8, 45.6, 45.9, -8.2, -0.2, rim);
    panel(1.6, 10.6, 42.7, 45.2, -0.3, '#ffffff', { cell: kit.paint(360, 100, (g) => {
      g.fillStyle = '#f6f6f3'; g.fillRect(-4, -4, 368, 108);
      g.fillStyle = '#1f8f5a'; for (const x of [22, 44, 66]) { g.beginPath(); g.moveTo(x, 24); g.lineTo(x + 14, 18); g.lineTo(x + 14, 78); g.lineTo(x, 84); g.fill(); }
      g.fillStyle = '#3b3f42'; g.font = '700 58px Arial'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('Manulife', 98, 54, 248);
    }), glow: 0.4 });
  });
  for (let i = 0; i < 20; i++) {
    const f = (r, y, k) => {
      const [x, z] = arc(r, k);
      return [x, y, z];
    };
    const wrap = (r, y, h, c, o) => quad(f(r, y, i), f(r, y, i + 1), f(r, y + h, i + 1), f(r, y + h, i), c, o);
    for (let j = 0; j < 2; j++) if (i % 4 !== 0) wrap(30.1, j * 4 + 0.18, 3.04, '#84797a', glass);
    for (let j = 0; j < 8; j++) {
      const y = 9 + 3.65 * j;
      wrap(26.1, y + 0.15, 2.47, '#d1bcb5', glass);
      wrap(26.14, y, 0.15, rim);
      wrap(26.15, y + 2.62, 1.03, rose);
      wrap(26.32, y + 2.68, 0.2, rim);
      wrap(26.35, y + 3.45, 0.2, sand);
    }
    if (i % 2 === 0) beam(f(19, 38.8, i), f(26, 38.8, i), 0.44, 0.32, rim, { fine: true });
    wrap(26, 38.5, 0.57, sand);
  }
  for (const s of [-1, 1]) box(3.2 + 13.3 * s - 2, 3.2 + 13.3 * s + 2, 9, 39.5, 17.8, 20.72, sand);
  plan([...curve(26.3), [15, 15], [-9, 15]], 38.05, 38.4, sand);
  // Fan across the forehead above the last band.
  for (let i = -5; i <= 5; i++) {
    const a = i * 0.245,
      point = (t) => [3.2 + 10 * Math.sin(t), 38.44 + 2.75 * Math.cos(t), 23.54];
    beam(point(a), point(a + 0.245), 0.25, 0.27, rim);
    if (i % 2 === 0) beam([3.2 + i * 0.83, 38.3, 22.9], point(a), 0.26, 0.22, sand);
  }
  T.cyl(3.2, 39.5, 42.7, 7, 11, 10, 32, sand);
  T.cyl(3.2, 42.7, 43, 7, 10.3, 10.3, 32, rim);
  box(-1, 7, 40.3, 41.15, 17.2, 17.9, '#6d5652');
  panel(4.5, 12.3, 7.4, 8.8, 27.15, '#ffffff', { cell: kit.sign('PETRO TOWER', { fg: '#ebd1a7', bg: brick }), glow: 0.38 });
  return T.root;
};
