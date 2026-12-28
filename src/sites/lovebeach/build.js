// Seen: white ground floor with round-cornered openings over a turquoise foot, white balusters at the corner, bougainvillea, wooden balcony with "Love Beach Coffee", black awning on timber posts,
// white upper storey with hanging green, lattice door; white wall, orange door and yellow shower board to the south; steel balcony under a green awning next door.
// Guessed: depth and rooms, the back, heights to about .3 m.
import { front, white } from '../front.js';
import { a, b, A, B, K, E, S } from './plan.js';

const { PI, hypot, atan2, round } = Math;
export default kit => {
  const T = front(kit), { root, box, panel, at, r, slab, plan, quad, beam, V } = T, [X, Z] = kit.site.at, wood = '#8d6f52', aqua = '#7fdccb', dark = '#23262a', y0 = kit.land(b(E)[0] - X, b(E)[1] - Z), rel = p => [p[0] - X, p[1] - Z];
  const arc = (cx, cy, R, q) => [0, 1, 2].map(i => { const t = (q + i / 2) * PI / 2; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; }), hole = (l, r, y, t, R = .32) => [...arc(l + R, y + R, R, 2), ...arc(r - R, y + R, R, 3), ...arc(r - R, t - R, R, 0), ...arc(l + R, t - R, R, 1)];
  const cut = (w, h, f) => kit.paint(w, h, g => { g.clearRect(-3, -3, w + 6, h + 6); f(g); });
  const pickets = cut(256, 64, g => { g.fillStyle = wood; for (let x = 3; x < 256; x += 12.8) g.fillRect(x, -3, 5, 70); });
  const balus = cut(256, 80, g => { g.fillStyle = '#f7f7f4'; for (let x = 12; x < 256; x += 25.6) { g.beginPath(); g.ellipse(x, 50, 8, 22, 0, 0, 7); g.fill(); g.fillRect(x - 4, 0, 8, 80); g.fillRect(x - 8, 0, 16, 7); g.fillRect(x - 8, 73, 16, 9); } });
  const lattice = kit.paint(128, 128, g => { g.fillStyle = '#a9aba8'; g.fillRect(-3, -3, 134, 134); g.strokeStyle = '#fbfbf8'; g.lineWidth = 4; for (let x = 8; x < 128; x += 16) for (let y = 8; y < 128; y += 16) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.stroke(); g.strokeRect(x - 8, y - 8, 16, 16); } });
  const screen = cut(128, 160, g => { g.strokeStyle = '#8c7767'; g.lineWidth = 4; for (let i = -8; i < 24; i++) { g.beginPath(); g.moveTo(i * 9, 0); g.lineTo(i * 9 + 80, 160); g.moveTo(i * 9, 0); g.lineTo(i * 9 - 80, 160); g.stroke(); } g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(26, 163); g.lineTo(26, 72); g.arc(64, 72, 38, Math.PI, 0); g.lineTo(102, 163); g.fill(); g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#6d5b4e'; g.lineWidth = 6; g.beginPath(); g.moveTo(26, 163); g.lineTo(26, 72); g.arc(64, 72, 38, Math.PI, 0); g.lineTo(102, 163); g.stroke(); g.strokeRect(0, 0, 128, 163); });
  const leaves = (w, h, n, y1, cols, pink) => cut(w, h, g => { for (let i = 0; i < n; i++) { const x = kit.random() * w, y = kit.random() ** 1.3 * (y1 ?? h) * (y1 ? .55 + .45 * Math.abs(Math.sin(x * .11) * Math.cos(x * .037)) : 1); g.fillStyle = kit.random() < pink ? '#d43a94' : cols[i % cols.length]; g.beginPath(); g.ellipse(x, y, r(3, 6), r(2, 4), r(0, 3), 0, 7); g.fill(); } });
  const vine = leaves(512, 256, 2700, 256, ['#6b8a48', '#7f9a58', '#4f6d38', '#93a86a'], 0), bush = cut(256, 160, g => { for (let i = 0; i < 620; i++) { const t = r(0, 2 * PI), q = kit.random() ** .6; g.fillStyle = kit.random() < .13 ? '#d43a94' : ['#4f7140', '#66854a', '#3f5c34', '#7f9858'][i % 4]; g.beginPath(); g.ellipse(128 + Math.cos(t) * q * (84 + 34 * Math.sin(t * 3 + 1)), 78 + Math.sin(t) * q * (48 + 26 * Math.sin(t * 5)), r(4, 8), r(3, 5), r(0, 3), 0, 7); g.fill(); } });
  const word = (t, col, edge, w, font = 'bold 74px "Arial Rounded MT Bold", Arial, sans-serif') => cut(w, 96, g => { g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 7; g.save(); g.translate(w / 2, 50); g.scale(Math.min(1, (w - 12) / g.measureText(t).width), 1); g.strokeStyle = edge; g.strokeText(t, 2, 2); g.fillStyle = col; g.fillText(t, 0, 0); g.restore(); });
  // Between two points on the map: f(width) with x from p to q and z to the street
  const along = (p, q, f) => { p = rel(p); q = rel(q); const dx = q[0] - p[0], dz = q[1] - p[1]; at(p[0], y0, p[1], atan2(-dz, dx), () => f(hypot(dx, dz))); };
  const balcony = (l, w, posts = 2.6) => { box(l, w, 3.02, 3.36, -.25, .12, white); box(l, w, 2.9, 3.02, -.25, .05, '#e6e5df'); box(l, w, 4.46, 4.56, -.16, .02, wood); box(l, w, 3.5, 3.58, -.12, -.02, wood); panel(l, w, 3.55, 4.48, -.05, white, { cell: pickets, kind: 'cut' }); const n = Math.max(1, round((w - l) / posts)); for (let i = 0; i <= n; i++) { const x = l + .08 + (w - l - .16) * i / n; box(x - .08, x + .08, 3.36, 4.68, -.18, 0, '#7f634a'); } };
  const post = (x, y) => box(x - .08, x + .08, 3.36, y, -.3, -.14, wood);
  // Hạ Long: wall with two openings, dark room behind
  at(0, y0, 0, A, () => {
    slab([[S, -1], [K, -1], [K, 3], [S, 3]], -.22, 0, white, { holes: [hole(-10.5, -8.05, .35, 2.5), hole(-7.25, -3.4, .3, 2.5)] });
    box(S, K, -1, .22, 0, .05, aqua); panel(-13.7, -11.35, .5, 2.45, .02, white, { cell: lattice }); for (const x of [S, -11, -7.65]) box(x, x + .22, .2, 3, 0, .06, white);
    balcony(S, K); for (const x of [S + .1, -12.8, -7.6, K - .2]) post(x, 6.5); box(S, -12.7, 6.4, 6.52, -.3, -.14, wood); at(-13.9, 5.75, -.15, 0, () => T.put(new kit.THREE.CylinderGeometry(.5, .5, .1, 16).rotateX(PI / 2), '#eef0f0'));
    const q = [[-12.8, 6.5, .35], [K, 6.75, .35], [K, 5.7, -7], [-12.8, 5.5, -7]]; quad(...q, dark, { kind: 'cut' }); quad(q[1], q[0], q[3], q[2], '#17191c', { kind: 'cut' }); if (!kit.small) for (let x = -12.6; x < K; x += .34) box(x, x + .2, 6.36 + (x + 12.8) * .025, 6.52 + (x + 12.8) * .025, .3, .37, '#34383d');
    panel(-11.9, -7.2, 3.3, 4.42, .16, white, { cell: word('Love Beach', '#f5a32c', '#8a4a10', 480), kind: 'cut', glow: .9 }); panel(-7.1, -4, 3.3, 4.36, .16, white, { cell: word('Coffee', '#ffffff', '#8d86a0', 320), kind: 'cut', glow: .9 });
    for (const [x, y, w, h] of [[-6.7, 2.1, 3.5, 2.3], [-3.2, 1.8, 3.3, 2.1]]) { panel(x - w / 2, x + w / 2, y - h / 2, y + h / 2, .22, white, { cell: bush, kind: 'cut' }); at(x, 0, .2, .6, () => panel(-w / 2.6, w / 2.6, y - h / 2.3, y + h / 2.1, .12, white, { cell: bush, kind: 'cut' })); beam([x + .2, 0, .12], [x, y, .12], .06, .06, '#6b5138'); }
    // Room
    panel(S, -.6, -.3, 3, -5, '#4a4743', { glow: .25 }); for (const [x, z] of [[-9.2, -1.5], [-6, -1.8], [-4.4, -2.6], [-1.2, -2.6]]) { T.cyl(x, .72, .76, z, .42, .42, 10, '#d8d2c6'); T.cyl(x, -.3, .72, z, .04, .04, 5, dark); for (const s of [-.75, .75]) { box(x + s - .2, x + s + .2, .1, .45, z - .2, z + .2, '#3a3029'); box(x + s * 1.27 - .03, x + s * 1.27 + .03, .45, .95, z - .2, z + .2, '#3a3029'); } }
    // Garden wall, orange door and shower board to the south
    const g = kit.land(...rel(a(-21))) - y0; at(0, g, 0, 0, () => {
      box(-21, S, -.8, 2.95, -.2, -.02, '#f3f2ec'); box(-22.4, -21, -.8, 2.9, -.16, -.06, '#e2932c'); box(-26, -22.4, -.8, 3, -.2, -.02, '#e9e6dc'); box(-26, -25.8, -.8, 2.9, -5, -.2, '#e9e6dc');
      panel(-25.9, -22.5, .35, 2.95, .03, white, { glow: .1, cell: kit.paint(288, 216, k => { k.fillStyle = '#f6e92f'; k.fillRect(-3, -3, 294, 222); k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillStyle = '#d8543a'; for (const [t, x, y, s, w] of [['TẮM NƯỚC NGỌT', 144, 52, 46, 266], ['THAY ĐỒ', 176, 116, 40, 170]]) { k.font = `bold ${s}px Arial, sans-serif`; k.save(); k.translate(x, y); k.scale(Math.min(1, w / k.measureText(t).width), 1); k.fillText(t, 0, 0); k.restore(); } k.fillStyle = '#e08a35'; k.beginPath(); for (const [x, y] of [[96, 176], [132, 152], [132, 166], [270, 166], [270, 186], [132, 186], [132, 200]]) k.lineTo(x, y); k.fill(); }) });
    });
    box(S, S + .2, -.8, 3, -9, -.2, white); balcony(S - 2.8, S); T.stop(-26, -.2, S, -.2, S, 0, K, 0, K, -.25, -26, -.25); T.stop(-26, -5, -25.8, -5, -25.8, 0, -26, 0);
  });
  const rail = (l, w) => { box(l, w, -1, .42, -.2, 0, aqua); panel(l + .3, w - .3, .08, .34, .01, '#c9f1ea'); panel(l, w, .42, 1.02, -.1, white, { cell: balus, kind: 'cut' }); box(l, w, 1.02, 1.14, -.22, .03, white); };
  // The corner, open between posts
  along(a(K), b(E), w => {
    rail(0, w); balcony(0, w); for (const x of [0, w]) { box(x - .17, x + .17, -1, 3, -.26, .06, white); box(x - .19, x + .19, -1, .6, -.28, .08, aqua); }
    panel(w - 1.7, w - .1, 3.3, 4.2, .16, white, { cell: word('Coffee', '#ffffff', '#8d86a0', 320), kind: 'cut', glow: .9 });
    for (let i = 0; i < 7; i++) { const x = .3 + (w - .6) * i / 6; T.cyl(x, 1.14, 1.32, -.1, .09, .12, 6, i % 2 ? '#c9704a' : '#e8e4da'); T.ball(x, 1.5, -.1, .16, r(.2, .36), .16, i % 3 ? '#4f8a42' : '#7aa64e', { n: 6, m: 4 }); }
    // Fan of joists over the corner of the terrace
    for (let i = 0; i <= 14; i++) beam([-.4 + (w + .8) * i / 14, 6.95 - .3 * Math.abs(i / 7 - 1), .5], [w / 2, 6.1, -4.2], .09, .13, '#6f4d35'); beam([-.4, 6.6, .4], [w + .4, 6.6, .4], .1, .16, wood); for (const x of [0, w]) post(x || .1, 6.6);
    T.stop(0, 0, w, 0, w, -.25, 0, -.25);
  });
  // Terrace floor and the ceiling of the room
  const deck = [a(S), a(K), b(E), b(5), b(5, -9), a(S, -9)].map(rel); plan(deck, y0 + 2.98, y0 + 3.1, '#8a7a66'); plan(deck, y0 - .4, y0 + .06, '#b9b3a8');
  // Phan Chu Trinh
  at(0, y0, 0, B, () => {
    rail(E, 5); balcony(E, 5); T.stop(E, 0, 5, 0, 5, -.25, E, -.25); panel(E + .1, 5.2, 3.35, 4.45, .16, '#2b2a28'); panel(E + .15, 5.1, 3.38, 4.42, .18, white, { cell: word('Love Beach', '#f2c23c', '#5b3c10', 420, 'italic bold 78px Georgia, serif'), kind: 'cut', glow: .9 });
    quad([5, 6.5, .3], [E, 6.5, .3], [E, 5.8, -4], [5, 5.8, -4], dark, { kind: 'cut' });
    at(3.4, 0, .5, .15, () => { box(-.42, .42, .05, 1.25, -.05, .02, '#6a4a2c'); panel(-.38, .38, .1, 1.2, .03, white, { cell: kit.sign(['BÃI XE', 'LOVE BEACH'], { w: 96, h: 128, bg: '#f3d22e', fg: '#b5342a' }) }); });
    // Two-storey part: glass below, two arched loggias above
    const l = 5, m = 10.6; slab([[l, -1], [m, -1], [m, 7.1], [l, 7.1]], -.3, 0, white, { holes: [[[l + .5, .15], [l + 1.7, .15], [l + 1.7, 2.6], [l + .5, 2.6]], [[l + 1.9, .5], [m - .5, .5], [m - .5, 2.6], [l + 1.9, 2.6]], hole(l + .45, l + 2.65, 3.5, 6.3, .5), hole(l + 2.95, m - .45, 3.5, 6.3, .5)] });
    box(l - .1, m + .1, 7.1, 7.3, -.35, .1, white); for (const x of [l, m - .3]) box(x, x + .3, 7.3, 7.65, -.3, .05, white); box(l, m, 7, 7.1, -8.8, -.3, '#dcd9d1'); for (const x of [l, m - .2]) box(x, x + .2, 3, 7.1, -8.8, -.3, white); box(l, l + .45, -1, .75, 0, .04, aqua); box(m - .45, m, -1, .75, 0, .04, aqua);
    panel(l + .5, l + 1.7, .15, 2.6, -.25, '#8fd8cc'); for (const y of [.9, 1.45, 2]) panel(l + .65, l + 1.55, y, y + .42, -.24, '#3a5256', { kind: 'gloss' }); panel(l + 1.9, m - .5, .5, 2.6, -.25, '#2f3a3d', { kind: 'gloss', glow: .4 }); panel(l, m, 3.4, 7, -2.6, '#5d8f80', { glow: .2 }); T.floor(l, m, -2.6, 0, 3.4, '#a99a84');
    panel(l + .4, m - .4, 3.55, 4.35, -.12, white, { cell: pickets, kind: 'cut' }); box(l + .4, m - .4, 4.33, 4.43, -.2, -.05, wood); panel(l - .1, m + .1, 1.75, 4.45, .3, white, { cell: vine, kind: 'cut' }); panel(l + .2, m, 2.3, 4.6, .55, white, { cell: vine, kind: 'cut' });
    // Lattice door under a wooden balcony
    const n = 13.4; slab([[m, -1], [n, -1], [n, 3], [m, 3]], -.24, 0, white, { holes: [[[m + .25, 0], [n - .4, 0], [n - .4, 2.75], [m + .25, 2.75]]] }); box(n - .4, n, -1, .75, 0, .04, aqua); balcony(m, n, 1.4);
    panel(m + .25, n - .4, 0, 2.75, -.1, white, { cell: screen, kind: 'cut' }); panel(m + .25, n - .4, 0, 2.75, -1.2, '#221f22', { glow: .3 }); box(m, n, 6.3, 6.42, -3.5, .2, '#4b352b'); for (const x of [m + .1, n - .1]) post(x, 6.3); panel(m, n, 3.36, 6.3, -3.4, '#e4e1d8');
    T.stop(l, 0, m, 0, m, -.3, l, -.3); T.stop(m, 0, n, 0, n, -.3, m, -.3);
    // Next door: open ground floor, steel balcony, green awning
    const e = 21.4; for (const x of [n + .1, 17.4, e - .3]) box(x, x + .25, -1, 3, -.4, -.12, '#d8d6cf'); panel(n, e, -.4, 3, -3, '#3a3b3c', { glow: .2 }); panel(15, 18.6, -.3, 2.3, -2.95, '#22272b', { kind: 'gloss', glow: .4 }); box(n, e, 3, 3.3, -6, 0, '#dad8d0'); T.rail(n, e, 3.3, -.05, .95, '#3c4145'); panel(n, e, 3.3, 5.6, -2.6, '#c9c7c1'); for (const x of [14.6, 17.9]) panel(x, x + 2.2, 3.4, 5.3, -2.55, '#6c7477', { kind: 'gloss' });
    quad([e, 5.7, .4], [n, 5.7, .4], [n, 6.4, -3], [e, 6.4, -3], '#4e9b92', { kind: 'cut' }); for (let x = n + .2; x < e; x += 1.6) beam([x, 5.66, .4], [x, 6.36, -3], .05, .05, '#3c4145'); for (const x of [n + .1, e - .1]) box(x - .04, x + .04, 3.3, 5.7, -.05, .03, '#3c4145'); box(n, e, -.4, 6, -6.2, -6, '#cfcdc6'); box(e - .15, e, 3.3, 5.8, -6, -2.6, '#cfcdc6'); T.stop(n, -3, e, -3, e, -3.2, n, -3.2);
    kit.lamp(...((p) => [p[0], y0 + 2.7, p[1]])(T.world([3.4, .6])), 7); kit.lamp(...((p) => [p[0], y0 + 2.6, p[1]])(T.world([12, .6])), 6);
  });
  return root;
};
