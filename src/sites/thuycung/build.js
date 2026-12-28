// Seen: white framed sea pictures 4.1 m wide on steel posts over a low concrete wall, arm lamps, orange letters on top ("THỦY CUNG VŨNG TÀU", "VUNG TAU AQUARIUM", "Hồ Mây Park Vũng Tàu"), navy board with the project notice at the first end, a gap, the gate to the shore.
// The pictures are free drawings of the same kind and colours, no copies. Guessed: order of the pictures, which name stands on the unreadable letters, details of the gate.
import { front, white } from '../front.js';
import { spot, runs, gate } from './plan.js';

const { atan2, hypot, sin, cos, PI } = Math;
export default kit => {
  const T = front(kit), { root, box, panel, at, beam, cyl, slab } = T, [X, Z] = kit.site.at, steel = '#8f979b', r = T.r;
  const frame = (g, draw) => { g.fillStyle = '#e9edef'; g.fillRect(-3, -3, 190, 134); g.save(); g.beginPath(); g.roundRect(9, 13, 166, 102, 8); g.clip(); draw(g); g.restore(); g.fillStyle = '#7d8a92'; g.fillRect(52, 5, 80, 4); };
  const sea = (g, a, b) => { const q = g.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(0, 0, 184, 128); };
  const fish = (g, n, c) => { for (let i = 0; i < n; i++) { const x = r(12, 170), y = r(22, 95), s = r(3, 8); g.fillStyle = c[i % c.length]; g.beginPath(); g.ellipse(x, y, s, s * .42, 0, 0, 7); g.moveTo(x + s, y); g.lineTo(x + s * 1.7, y - s * .5); g.lineTo(x + s * 1.7, y + s * .5); g.fill(); } };
  const people = (g, n) => { for (let i = 0; i < n; i++) { const x = r(50, 130), h = r(20, 34); g.fillStyle = ['#e8d9d2', '#26394e', '#c8555a', '#eef0ea'][i % 4]; g.fillRect(x, 112 - h, 8, h); g.fillStyle = '#3b2a26'; g.beginPath(); g.arc(x + 4, 109 - h, 4, 0, 7); g.fill(); } };
  const land = g => { g.fillStyle = '#2f6a4a'; g.beginPath(); g.moveTo(0, 60); for (let x = 0; x <= 184; x += 23) g.lineTo(x, 44 + 14 * sin(x * .05 + 1)); g.lineTo(184, 74); g.lineTo(0, 74); g.fill(); g.fillStyle = '#e3dcc8'; for (let i = 0; i < 16; i++) g.fillRect(20 + i * 9, 62 + i % 3 * 3, 6, 8); };
  const pictures = [
    g => { sea(g, '#2b97b5', '#0c4a78'); g.strokeStyle = '#123f5c'; g.lineWidth = 4; for (const R of [44, 66, 92]) { g.beginPath(); g.arc(92, 118, R, PI, 0); g.stroke(); } fish(g, 9, ['#bfe6ea', '#f0c64a', '#1b3a55']); people(g, 5); },
    g => { sea(g, '#3fae8a', '#155f74'); g.strokeStyle = '#bfe3c4'; g.lineWidth = 3; g.beginPath(); g.arc(92, 128, 76, PI, 0); g.stroke(); fish(g, 6, ['#dff3dc', '#7bd0c0']); people(g, 3); },
    g => { sea(g, '#1c5fa8', '#0a2350'); fish(g, 16, ['#4fa8dc', '#8fd2ee', '#e58a3a']); people(g, 3); },
    g => { sea(g, '#2a7f94', '#10323f'); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#1d4a4e' : '#4d8f8a'; g.beginPath(); g.ellipse(r(10, 170), 108, r(8, 20), r(8, 26), 0, 0, 7); g.fill(); } fish(g, 8, ['#d9eef0', '#14303e']); },
    g => { sea(g, '#a9d3e6', '#2f8d9e'); land(g); g.fillStyle = '#2a4f68'; g.fillRect(44, 22, 14, 48); g.fillStyle = '#eef4f2'; g.beginPath(); g.ellipse(112, 92, 44, 11, 0, 0, 7); g.fill(); },
    g => { sea(g, '#cfe6ee', '#3fa7a8'); land(g); g.fillStyle = '#f3f1ea'; g.fillRect(70, 84, 60, 8); g.fillStyle = '#7fc1a0'; g.fillRect(0, 98, 184, 30); },
    g => { sea(g, '#8fc6d8', '#2c7f70'); g.fillStyle = '#eef6f7'; for (let i = 0; i < 9; i++) g.fillRect(56 + i * 9, 34 + i % 3 * 4, 6, 60); g.fillStyle = '#2f7a4d'; g.beginPath(); g.ellipse(24, 80, 40, 40, 0, 0, 7); g.ellipse(168, 84, 36, 38, 0, 0, 7); g.fill(); },
    g => { sea(g, '#5a3fae', '#1a1f5c'); g.strokeStyle = '#e9a6e0'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(92, 104); g.lineTo(30 + i * 25, 26); g.stroke(); } },
  ].map(d => kit.paint(184, 128, g => frame(g, d)));
  const notice = kit.paint(184, 128, g => { g.fillStyle = '#252a66'; g.fillRect(-3, -3, 190, 134); g.fillStyle = '#e8eaf2'; g.textAlign = 'center'; g.font = 'bold 9px "Helvetica Neue", Arial, sans-serif'; g.fillText('BẢNG THÔNG TIN DỰ ÁN', 92, 14); g.fillStyle = '#aab0d2'; for (let i = 0; i < 5; i++) for (const x of [10, 98]) g.fillRect(x, 23 + i * 6, 60 + i * 7 % 16, 2); g.fillStyle = '#d7dbe6'; for (const x of [10, 68, 126]) g.fillRect(x, 58, 48, 62); g.fillStyle = '#8d93ad'; for (const x of [15, 73, 131]) for (let i = 0; i < 10; i++) g.fillRect(x, 66 + i * 5, 38 - i * 11 % 14, 1.4); });
  const letters = (t, w) => kit.paint(w, 56, g => { g.clearRect(-3, -3, w + 6, 62); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 50px "Arial Narrow", "Helvetica Neue", Arial, sans-serif'; const k = Math.min(1, w * .97 / g.measureText(t).width); g.translate(w / 2, 30); g.scale(k, 1); g.lineWidth = 5; g.strokeStyle = '#e8a77c'; g.strokeText(t, 0, 0); g.fillStyle = '#a5532c'; g.fillText(t, 0, 0); });
  const VN = letters('THỦY CUNG VŨNG TÀU', 400), EN = letters('VUNG TAU AQUARIUM', 400), HO = letters('Hồ Mây Park Vũng Tàu', 400);
  // Frame at a station: +x runs away from Bãi Trước, +z to the road.
  const bay = (a, b, f) => { const p = spot(a), q = spot(b), dx = q[0] - p[0], dz = q[1] - p[1], w = hypot(dx, dz), x = p[0] - X, z = p[1] - Z, y = kit.land((p[0] + spot((a + b) / 2, 9)[0]) / 2 - X, (p[1] + spot((a + b) / 2, 9)[1]) / 2 - Z); at(x, y, z, atan2(-dz, dx), () => f(w)); };
  // Long members in light quality: only the face to the road and the top
  const bar = (l, e, y0, y1, z0, z1, col, o) => { if (!kit.small) return box(l, e, y0, y1, z0, z1, col, o); panel(l, e, y0, y1, z1, col, o); T.floor(l, e, z0, z1, y1, col, o); };
  let n = 0;
  for (const [i, [from, to]] of runs.entries()) {
    const count = Math.round((to - from) / 4.35), step = (to - from) / count;
    for (let j = 0; j < count; j++) bay(from + j * step, from + (j + 1) * step, w => {
      const pic = !i && !j ? notice : pictures[i === 1 ? (n * 3 + 4) % 8 : i ? 4 + n % 3 : j < 5 ? 4 + j % 3 : n % 4]; n++;
      bar(.04, w - .1, 1.45, 4.3, -.12, .02, '#cfd5d8'); panel(.04, w - .1, 1.45, 4.3, .05, white, { cell: pic, glow: .4 });
      if (n % 4 === 0) panel(-.09, .09, 1.6, 4.2, .1, '#d8b733');
      bar(0, w, -1.6, .85, -.2, .16, j % 3 === 1 ? '#8e8f8d' : '#a3a4a1'); if (j % 3 === 0) panel(w * .4, w * .4 + 1, .02, .84, .18, '#7c4a48');
      for (const y of [1.25, 4.36]) kit.small ? panel(0, w, y - .05, y + .05, -.2, steel) : box(0, w, y - .05, y + .05, -.3, -.2, steel); if (j % 2 === 0) cyl(w - .05, .8, 4.7, -.32, .11, .11, kit.small ? 4 : 6, '#b7b9ae');
      for (const x of kit.small ? [w * .5] : [w * .27, w * .75]) { if (!kit.small) beam([x, 4.3, -.05], [x + .1, 4.95, .55], .05, .05, '#53595d'); bar(x - .1, x + .32, 4.92, 5.02, .45, .72, '#3b4145', { glow: .3 }); }
      if (j % 4 === 1) kit.lamp(...T.world([w / 2, .7]).flatMap((v, k) => k ? [T.land(w / 2, .7) + 4.9, v] : [v]), 4, false);
      T.stop(0, -.3, w, -.3, w, .2, 0, .2);
    });
  }
  for (const [s, cell, w] of [[121.5, VN, 4.6], [139.5, EN, 4.6], [156, VN, 4.6], [170, EN, 4.6], [194.6, VN, 5.4], [207.7, EN, 5.4], [229.6, HO, 5], [262, EN, 4.6], [284, HO, 4.6], [305, VN, 4.6]]) bay(s - w / 2, s + w / 2, l => { panel(0, l, 4.55, 5.3, .02, white, { cell, kind: 'cut', glow: .5 }); for (const x of [.3, l / 2, l - .3]) box(x - .03, x + .03, 4.3, 4.7, -.04, 0, steel); });
  // Gate to the shore: a barrel roof on posts, a rust-red pylon with letters.
  bay(gate[0] + 1, gate[0] + 6.6, w => {
    const arc = Array.from({ length: 9 }, (_, i) => [w / 2 - w / 2 * cos(i * PI / 8), 2.7 + 1.25 * sin(i * PI / 8)]); slab([...arc, ...[...arc].reverse().map(([x, y]) => [w / 2 + (x - w / 2) * .95, y - .16])], -3, 0, '#7d8f7c');
    slab(arc, -2.9, -2.8, '#b59a6e'); for (const x of [.1, w - .1]) for (const z of [-.2, -2.8]) box(x - .08, x + .08, -.3, 2.8, z - .08, z + .08, '#5d574f'), T.post(x, z, .15);
  });
  bay(gate[0] + 7.6, gate[0] + 9.8, w => { box(0, w, -.4, 4.4, -.9, 0, '#9a4a2c'); for (const y of [2.6, 3, 3.4, 3.8]) box(.4, w - .4, y, y + .14, 0, .04, '#e9cfae'); T.stop(0, -.9, w, -.9, w, 0, 0, 0); });
  return root;
};
