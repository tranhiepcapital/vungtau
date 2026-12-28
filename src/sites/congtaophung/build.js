// Seen: white double arch of tubes, open iron leaves with gilded tips, the tall yellow stone with the name of the statue, a smaller one across, rubble wall with grey posts and bars, stone benches, red notice. Heights from the angles (about .3 m).
// Guessed: western end of the wall, far side of the stones, lower lines of the inscription where the photograph is too coarse.
import { front, white } from '../front.js';
import { wallAt, gate, walls } from './plan.js';

const { atan2, hypot, sin, cos, PI, round } = Math;
export default kit => {
  const T = front(kit), { root, box, panel, at, r, tube, cyl, ball, tris, V } = T, [X, Z] = kit.site.at, grey = '#6f6d69', stone = '#dcb67c';
  const bay = (a, b, f) => { const p = wallAt(a), q = wallAt(b), dx = q[0] - p[0], dz = q[1] - p[1], w = hypot(dx, dz), m = wallAt((a + b) / 2, 10.3); at(p[0] - X, kit.land(m[0] - X, m[1] - Z), p[1] - Z, atan2(-dz, dx), () => f(w)); };
  const rubble = kit.paint(256, 48, g => { g.fillStyle = '#8a7a5c'; g.fillRect(-3, -3, 262, 54); for (let y = 0; y < 3; y++) for (let x = -10 * (y % 2); x < 256;) { const w = r(14, 28); g.fillStyle = ['#d8c391', '#c8b07c', '#bda678', '#ddcda2', '#b7a486'][kit.random() * 5 | 0]; g.beginPath(); g.roundRect(x + 1, y * 16 + 1, w - 2, 14, 4); g.fill(); x += w; } });
  const bars = kit.paint(256, 96, g => { g.clearRect(-3, -3, 262, 102); g.fillStyle = '#a79c8c'; for (let x = 4; x < 256; x += 8.4) g.fillRect(x, 3, 2.6, 96); g.fillRect(-3, 12, 262, 3); g.fillRect(-3, 84, 262, 3); });
  const leaf = kit.paint(128, 128, g => { g.clearRect(-3, -3, 134, 134); g.fillStyle = '#eef0ee'; for (let x = 2; x < 128; x += 10) g.fillRect(x, 34, 4, 92); for (const y of [34, 62, 118]) g.fillRect(-3, y, 134, 5); g.fillStyle = '#c9a24c'; for (let x = 2; x < 128; x += 7) { g.fillRect(x, 6, 2.6, 30); g.fillRect(x - 1.6, 4, 6, 5); } g.fillRect(-3, 24, 134, 3); });
  const words = [['TƯỢNG ĐÀI', 66, 34, 116], ['CHÚA KITÔ VUA', 118, 36, 158], ['NÚI', 164, 32, 56], ['TAO PHÙNG', 212, 38, 156], ['02 HẠ LONG', 268, 21, 92], ['TP VŨNG TÀU', 298, 21, 100]];
  const face = text => kit.paint(192, 392, g => { g.fillStyle = stone; g.fillRect(-3, -3, 198, 398); for (let i = 0; i < 260; i++) { g.fillStyle = ['#efd6a044', '#b9854a33', '#8f683a2a', '#f3e2bb44'][i % 4]; g.beginPath(); g.ellipse(kit.random() * 192, kit.random() * 392, r(3, 22), r(2, 10), r(-.6, .6), 0, 7); g.fill(); }
    if (text) { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#5c3d22'; for (const [t, y, s, w] of words) { g.font = `bold ${s}px Georgia, "Times New Roman", serif`; g.save(); g.translate(100, y); g.scale(Math.min(1, w / g.measureText(t).width), 1); g.fillText(t, 0, 0); g.restore(); } } });
  for (const [a, b] of walls) { const n = round((b - a) / 4.4); for (let i = 0; i < n; i++) bay(a + (b - a) * i / n, a + (b - a) * (i + 1) / n, w => {
    if (!kit.small) box(0, w, -.8, .74, -.18, .16, '#a8946d'); panel(0, w, 0, .74, .18, white, { cell: rubble }); box(0, w, .74, .82, -.21, .21, '#cfc6b2'); panel(.15, w - .15, .82, 2.5, 0, white, { cell: bars, kind: 'cut' });
    for (const x of i === n - 1 ? [0, w] : [0]) { box(x - .17, x + .17, -.5, 2.72, -.17, .17, grey); box(x - .23, x + .23, 2.72, 2.82, -.23, .23, '#5e5c59'); if (!kit.small) ball(x, 2.94, 0, .13, .13, .13, '#5e5c59', { n: 6, m: 4 }); }
    if (a > 200 && i % 2 === 0) { box(1.2, 3, .4, .5, .75, 1.2, '#d9c7a4'); box(1.2, 3, .55, .95, .7, .78, '#d9c7a4'); for (const x of [1.4, 2.7]) box(x, x + .14, -.1, .9, .7, 1.15, '#cbb890'); }
    T.stop(0, -.2, w, -.2, w, .2, 0, .2);
  }); }
  bay(gate.x - 5, gate.x + 5, w => at(w / 2, 0, 0, 0, () => {
    const H = gate.half, bow = (h, y, a0, a1, z, R = .1) => tube(Array.from({ length: 13 }, (_, i) => { const t = PI * (a0 + (a1 - a0) * i / 12); return [-cos(t) * (H + y), sin(t) * (h + y), z]; }), R, kit.small ? 5 : 7, white, { k: kit.small ? 16 : 26 });
    for (const z of [-.22, .22]) bow(5.3, 0, 0, 1, z, .11); bow(5.3, .38, .34, .84, 0, .1); bow(5.3, .38, .1, .3, 0, .08);
    for (let i = 1; i < 12; i++) { const t = PI * i / 12; T.beam([-cos(t) * H, sin(t) * 5.3, -.22], [-cos(t) * H, sin(t) * 5.3, .22], .08, .08, white); if (i > 3 && i < 11) T.beam([-cos(t) * H, sin(t) * 5.3, 0], [-cos(t) * (H + .38), sin(t) * 5.68, 0], .06, .06, white); }
    for (const s of [-1, 1]) at(s * (H - .15), 0, -.1, s < 0 ? 1.15 : PI - 1.15, () => { panel(0, 3, .08, 2.55, 0, white, { cell: leaf, kind: 'cut' }); for (const x of [0, 2.95]) box(x, x + .08, 0, 2, -.05, .05, white); T.stop(0, -.08, 3, -.08, 3, .08, 0, .08); });
    // No parking for cars before the gate: the round sign on the western leaf.
    at(-H + .5, 0, .35, .35, () => { panel(-.4, .4, .5, 1.75, 0, '#cfd3d5'); T.put(new kit.THREE.CircleGeometry(.32, 18).translate(0, 1.36, .02), '#c02f3a'); T.put(new kit.THREE.CircleGeometry(.25, 18).translate(0, 1.36, .03), '#2f4fa8'); for (const q of [PI / 4, -PI / 4]) T.put(new kit.THREE.PlaneGeometry(.5, .06).rotateZ(q).translate(0, 1.36, .04), '#c02f3a'); });
    // Upright stones: rough outlines, front nearly flat.
    const rock = (x, w, h, d, p, turn, cell) => at(x, -.3, .1, turn, () => { const n = p.length, F = p.map(([a, b], i) => [a * w, b * h, d / 2 - .06 * (i % 2)]), B = p.map(([a, b], i) => [a * w * .92, b * h * .98, -d / 2 + .1 * (i % 3)]), M = p.map(([a, b]) => [a * w * 1.06, b * h * 1.012, 0]);
      const g = new kit.THREE.ShapeGeometry(T.shape(F)).translate(0, 0, d / 2 - .02), q = g.attributes.uv; for (let i = 0; i < q.count; i++) q.setXY(i, q.getX(i) / w / 1.04 + .5, q.getY(i) / h); T.put(g, white, { cell }); T.loft(M, F, '#cfa66c'); T.loft(B, M, '#b8925f'); T.stop(-w / 2, -d / 2, w / 2, -d / 2, w / 2, d / 2, -w / 2, d / 2); });
    rock(H + 2, 2, 4.1, .9, [[-.5, 0], [.5, 0], [.52, .25], [.49, .5], [.5, .78], [.42, .97], [.1, 1], [-.22, .96], [-.36, .84], [-.42, .55], [-.47, .3]], .12, face(true));
    rock(-H - 1.4, 1.15, 3.1, .8, [[-.5, 0], [.5, 0], [.46, .4], [.5, .75], [.36, .96], [.02, 1], [-.36, .93], [-.42, .5]], .1, face(false));
    kit.lamp(...((p, y) => [p[0], y + 4.6, p[1]])(T.world([0, .4]), T.land(0, .4)), 7);
  }));
  bay(233.5, 234.5, () => { cyl(.5, 0, 2.3, 3.6, .05, .05, 6, '#d8d4cc'); for (const y of [.4, 1.2, 2]) cyl(.5, y, y + .4, 3.6, .055, .055, 6, '#b8303a'); panel(-.1, 1.1, 2.1, 2.95, 3.66, white, { cell: kit.sign(['CẤM', 'KINH DOANH, BUÔN BÁN', 'TRÊN LÒNG ĐƯỜNG, VỈA HÈ'], { w: 192, h: 128, bg: '#a3222c' }) }); panel(-.1, 1.1, 2.1, 2.95, 3.64, '#b9bcbc', { kind: 'cut' }); T.post(.5, 3.6, .1); });
  return root;
};
