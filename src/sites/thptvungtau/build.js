// 2025-08-15: 1771414453459833, 1136453008335610, 1296194885359386,
// 1035355761817248): long wall with peach plinth, white bars and pillars, posters
// east of the gate, light boxes on the pavement, tall casuarinas. Seen in press
// photos (Mực Tím 2026, the school's 40 and 65 year photos): main block of three
// storeys, gently bowed, cream with peach pilasters, broad cornice, low gable,
// steps; two-storey wings; four-storey classroom blocks with gables. Guessed:
// that the bowed footprint near the gate is that block, gate leaves and name
// board, the classroom blocks' bays, everything behind. No event decoration.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T = tools(kit, kit.site.turn), { at, box, panel, quad, plan, slab } = T, fine = { fine: true };
  const CREAM = '#efe6d3', PEACH = '#dfb09a', BROWN = '#b87c62', WHITE = '#f3f1ea', PLINTH = '#d9a48c';
  const mid = g => { g.textAlign = 'center'; g.textBaseline = 'middle'; }, fit = (g, t, x, y, w, s) => { g.font = `bold ${s}px "Helvetica Neue", Arial, sans-serif`; g.save(); g.translate(x, y); g.scale(Math.min(1, w / g.measureText(t).width), 1); g.fillText(t, 0, 0); g.restore(); };
  const bars = kit.paint(96, 64, g => { g.clearRect(-4, -4, 104, 72); g.fillStyle = '#eeeeea'; for (let i = 0; i < 8; i++) g.fillRect(i * 12 + 3, 0, 6, 64); g.fillRect(-2, 7, 100, 4); g.fillRect(-2, 53, 100, 4); });
  const leaf = kit.paint(128, 96, g => { g.clearRect(-4, -4, 136, 104); g.fillStyle = '#7f98ab'; for (let i = 0; i < 12; i++) g.fillRect(i * 10.7 + 2, 6, 5, 88); for (const y of [6, 48, 86]) g.fillRect(-2, y, 132, 6); g.fillRect(-2, 0, 5, 96); g.fillRect(125, 0, 5, 96); });
  const loggia = kit.paint(150, 110, g => { g.fillStyle = '#d9c9ab'; g.fillRect(-3, -3, 156, 116); g.fillStyle = 'rgba(80,60,40,.28)'; g.fillRect(-3, -3, 156, 16); g.fillStyle = '#75878a'; g.fillRect(16, 30, 38, 42); g.fillRect(96, 30, 38, 42); g.fillStyle = '#f1ece0'; g.fillRect(33, 30, 3, 42); g.fillRect(113, 30, 3, 42); g.fillStyle = '#7b5a45'; g.fillRect(63, 28, 24, 60); g.fillStyle = CREAM; g.fillRect(-3, 84, 156, 30); });
  const room = kit.paint(140, 124, g => { g.fillStyle = '#e9dcc4'; g.fillRect(-3, -3, 146, 130); g.fillStyle = '#8d8271'; g.fillRect(12, 10, 116, 74); g.fillStyle = '#b7a88f'; g.fillRect(12, 30, 116, 54); g.fillStyle = '#6d7f82'; g.fillRect(22, 36, 34, 30); g.fillRect(84, 36, 34, 30); g.fillStyle = '#6b5140'; g.fillRect(61, 34, 18, 50); g.fillStyle = PEACH; g.fillRect(-3, -3, 12, 130); g.fillRect(131, -3, 12, 130); g.fillStyle = '#f2ead9'; g.fillRect(9, 82, 122, 34); g.fillRect(-3, 118, 146, 9); });
  const wins = kit.paint(140, 124, g => { g.fillStyle = '#eadfca'; g.fillRect(-3, -3, 146, 130); g.fillStyle = '#f6f3ea'; g.fillRect(22, 30, 96, 56); g.fillStyle = '#72868a'; for (let i = 0; i < 4; i++) g.fillRect(26 + i * 23, 34, 19, 48); g.fillStyle = PEACH; g.fillRect(-3, 114, 146, 13); });
  const tile = T.pic.tile(), stone = T.pic.stone([128, 116, 104], 40, '#8f867b');
  const poster = (bg, a, b) => kit.paint(180, 84, g => { g.fillStyle = bg; g.fillRect(-3, -3, 186, 90); g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(12, 14, 46, 54); g.fillStyle = a; g.fillRect(70, 18, 94, 9); g.fillRect(80, 34, 74, 7); g.fillStyle = b; g.fillRect(70, 52, 94, 6); g.fillRect(-3, 76, 186, 10); });
  const P = [poster('#2f5fa6', '#f4f0d0', '#c9dcef'), poster('#e8eef2', '#2f6aa8', '#b04a45'), poster('#3a78b4', '#ffffff', '#f0d873')];

  // wall along the street
  const wall = (x0, x1) => {
    const n = Math.round((x1 - x0) / 3.6), w = (x1 - x0) / n; box(x0, x1, -.8, .32, -.2, .14, '#8d8479'); box(x0, x1, .32, 1, -.13, .06, PLINTH); box(x0, x1, 1, 1.08, -.17, .1, '#e9d6c6'); panel(x0, x1, 1.08, 2.3, -.03, '#ffffff', { kind: 'cut', cell: bars, su: 1.44, sv: 1.22 });
    for (let i = 0; i <= n; i++) { const x = x0 + i * w; box(x - .2, x + .2, -.8, 2.5, -.23, .17, WHITE); box(x - .26, x + .26, 2.5, 2.6, -.29, .23, WHITE, fine); } T.stop(x0, -.3, x1, -.3, x1, .25, x0, .25);
  };
  wall(-82, -5.4); wall(12, 66);
  for (let i = 0; i < 13; i++) if (i % 5 !== 3) panel(12.35 + i * 3.6, 15.25 + i * 3.6, 1.15, 2.4, .1, '#ffffff', { cell: P[i % 3] });

  // gate set back between two stout pillars, leaves open
  for (const s of [-1, 1]) at(3.3, 0, 0, 0, () => {
    const X = s * 5.6; box(X - .45, X + .45, -.8, 3.5, -2.5, -1.6, WHITE); box(X - .6, X + .6, 3.5, 3.7, -2.65, -1.45, PEACH); T.post(X, -2, .55);
    const a = s * 8.7, l = Math.hypot(a - X, 2), q = s > 0 ? [X, -2, Math.atan2(-2, a - X)] : [a, 0, Math.atan2(2, X - a)]; at(q[0], 0, q[1], q[2], () => { box(0, l, -.8, 1.9, -.1, .1, PLINTH); box(0, l, 1.9, 2.05, -.15, .15, WHITE); if (s > 0) panel(.35, l - .25, .75, 1.75, .13, '#ffffff', { glow: .3, cell: kit.paint(240, 84, g => { g.fillStyle = '#7a2e2a'; g.fillRect(-3, -3, 246, 90); mid(g); g.fillStyle = '#f2dfa6'; fit(g, 'TRƯỜNG THPT', 120, 26, 200, 28); fit(g, 'VŨNG TÀU', 120, 60, 190, 32); }) }); });
    at(X - s * .45, 0, -2.1, s > 0 ? 1.25 : Math.PI - 1.25, () => panel(0, 4.6, .12, 2.3, 0, '#ffffff', { kind: 'cut', cell: leaf, su: 2.3, sv: 2.2 }));
    kit.lamp(X, 3.9, -2, 5);
  });
  T.drape([[-2, -18], [8.6, -18], [8.6, 4], [-2, 4]], .05, '#e2dfd8', { cell: T.pic.paver(186, 14), su: 3 });
  box(-6.8, -3.4, -.3, 2.9, -9, -6, CREAM); box(-7.2, -3, 2.9, 3.1, -9.4, -5.6, WHITE); panel(-6.4, -3.8, 1, 2.3, -5.97, '#7d98a3', { glow: .5 });   // guard room, footprint traced
  T.stop(-6.8, -9, -3.4, -9, -3.4, -6, -6.8, -6);

  // main block: five bays on a bow
  const N = 5, AX = i => -43.6 + 27.2 * i / N, AZ = x => -40.8 + 4 * (1 - ((x + 30) / 13.6) ** 2), H = 10.6, bow = d => Array.from({ length: 11 }, (_, i) => { const x = AX(i / 2); return [x + (x + 30) * d * .03, AZ(x) + d]; });
  plan([[-43.6, -56.5], [-16.4, -56.5], ...bow(-1.6).reverse()], -.5, H, CREAM);
  for (const y of [0, 3.55, 7.1]) plan([...bow(-1.7), ...bow(y ? .05 : .4).reverse()], y - (y ? .35 : 1), y + (y ? .1 : .55), y ? '#f1e9d8' : '#a89f94');
  plan([[-44.6, -57.3], [-15.4, -57.3], ...bow(1).reverse()], H - .1, H + .55, WHITE); plan([[-43.9, -56.8], [-16.1, -56.8], ...bow(.35).reverse()], H - .6, H - .1, PEACH);
  for (let i = 0; i < N; i++) { const p = [AX(i), AZ(AX(i))], q = [AX(i + 1), AZ(AX(i + 1))], w = Math.hypot(q[0] - p[0], q[1] - p[1]); at(p[0], 0, p[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
    for (const y of [3.55, 7.1]) { panel(.3, w - .3, y + .1, y + 3.1, -1.45, '#ffffff', { cell: loggia, glow: .25 }); if (i === 2) { panel(.5, w - .5, y + .15, y + 1.05, -.12, '#f0eee6', { kind: 'cut', cell: bars, su: 1.4, sv: .9 }); } else box(.3, w - .3, y + .1, y + 1, -.25, -.08, '#f1e9d8'); }
    panel(.3, w - .3, .55, 3.2, -1.4, '#8fa3a8', { kind: 'gloss', glow: .4 }); for (let k = 1; k < 4; k++) box(w * k / 4 - .05, w * k / 4 + .05, .55, 3.2, -1.4, -1.3, WHITE, fine);
    box(-.45, .45, 0, H - .1, -.6, .16, PEACH); if (i === N - 1) box(w - .45, w + .45, 0, H - .1, -.6, .16, PEACH); if (i === 2) { box(.45, 1, 3.6, H - .2, -.5, .1, BROWN); box(w - 1, w - .45, 3.6, H - .2, -.5, .1, BROWN); box(.45, w - .45, H - 1, H - .2, -.5, .1, BROWN); } }); }
  slab([[-37.5, H + .5], [-22.5, H + .5], [-30, H + 2.3]], -52, -38.6, '#dcd8cc'); quad([-37.9, H + .5, -38.4], [-30, H + 2.4, -38.4], [-30, H + 2.4, -52], [-37.9, H + .5, -52], '#c9c4b8'); quad([-30, H + 2.4, -38.4], [-22.1, H + .5, -38.4], [-22.1, H + .5, -52], [-30, H + 2.4, -52], '#c9c4b8');
  for (let i = 0; i < 4; i++) { const w = 10.5 + i * .5; box(-30 - w / 1.4, -30 + w / 1.4, -.5, .44 - i * .13, -37.6, -36 + i * .42, i % 2 ? '#a08e80' : '#8f7f73'); }
  // two-storey wing with peach arcade
  box(-61, -43.6, -.5, 7, -52, -45, CREAM); box(-61.5, -43.6, 7, 7.4, -52.5, -42.5, WHITE); box(-61.3, -43.6, 3.35, 3.7, -45, -42.8, '#f1e9d8'); box(-61, -43.6, 3.7, 4.6, -43.05, -42.9, '#f1e9d8'); panel(-60.8, -43.8, .1, 3.2, -44.97, '#ffffff', { cell: room, su: 3.4, sv: 3.1 }); panel(-60.8, -43.8, 3.8, 6.9, -44.97, '#ffffff', { cell: loggia, su: 3.6, sv: 3.1, glow: .2 }); for (let i = 0; i < 5; i++) { const x = -60.8 + i * 4.1; box(x - .3, x + .3, -.5, 3.4, -43.3, -42.7, PEACH); box(x - .2, x + .2, 3.7, 7, -43.2, -42.8, CREAM); }

  // classroom blocks, four storeys, tiled roofs with a cross gable
  for (const [x0, x1, z0, z1] of [[-43, 25, -105, -93.5], [-40, 27.8, -131.5, -119.5], [-23, 28.2, -157, -147]]) {
    const h = 12.6, m = (z0 + z1) / 2, r = h + 3; box(x0, x1, -.5, h, z0, z1, '#e9dcc4'); panel(x0, x1, .1, h - .1, z1 + .05, '#ffffff', { cell: room, su: 3.6, sv: 3.1, glow: .16 }); quad([x1, .1, z0 - .05], [x0, .1, z0 - .05], [x0, h - .1, z0 - .05], [x1, h - .1, z0 - .05], '#ffffff', { cell: wins, su: 3.6, sv: 3.1, glow: .16 });
    const o = { cell: tile, su: 2.2, sv: 2.2 }, c = '#b5654b'; quad([x0 - .6, h - .15, z1 + 1], [x1 + .6, h - .15, z1 + 1], [x1 + .6, r, m], [x0 - .6, r, m], c, o); quad([x1 + .6, h - .15, z0 - 1], [x0 - .6, h - .15, z0 - 1], [x0 - .6, r, m], [x1 + .6, r, m], c, o);
    for (const x of [x0, x1]) slab([[z0, 0], [z1, 0], [m, 2.75]], -.05, .05, PEACH).geometry.rotateY(-Math.PI / 2).translate(x, h, 0);
    for (const x of [x0 + 9, x1 - 9]) { box(x - 2.6, x + 2.6, -.5, h, z1, z1 + 1.2, PEACH); panel(x - 1.7, x + 1.7, 3.4, h - .4, z1 + 1.24, '#ffffff', { cell: loggia, su: 3.4, sv: 3.1, glow: .2 }); slab([[x - 3.1, h], [x + 3.1, h], [x, h + 2.2]], z1 - 3, z1 + 1.3, CREAM); quad([x - 3.4, h - .1, z1 + 1.6], [x, h + 2.35, z1 + 1.6], [x, h + 2.35, m], [x - 3.4, h - .1, m], c, o); quad([x, h + 2.35, z1 + 1.6], [x + 3.4, h - .1, z1 + 1.6], [x + 3.4, h - .1, m], [x, h + 2.35, m], c, o); }
  }
  T.drape([[-57, -35], [-3, -35], [-3, -23], [-57, -23]], .05, '#e6e4de', { cell: T.pic.paver(190, 16), su: 6 });

  // casuarinas behind the wall, araucarias by the steps, flame trees in the yard
  const pine = kit.paint(150, 260, (g, w, h) => { g.clearRect(-4, -4, w + 8, h + 8); g.lineCap = 'round'; g.strokeStyle = '#6b5a4a'; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, h); g.quadraticCurveTo(w / 2 - 6, h * .5, w / 2 + 5, 14); g.stroke(); for (let i = 0; i < 84; i++) { const e = i / 84, y = h * (.8 - e * .74), l = w * .44 * (.2 + .8 * (1 - e) ** .8) * T.r(.3, 1), d = i % 2 ? 1 : -1, x = w / 2 + d * l, Y = y - T.r(10, 38); g.strokeStyle = '#6b5a4a'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(w / 2, y); g.lineTo(x, Y); g.stroke(); for (let k = 0; k < 9; k++) { const f = T.r(.2, 1.06), X = w / 2 + d * l * f, q = y + (Y - y) * f, v = T.r(.7, 1.25); g.strokeStyle = `rgb(${84 * v | 0},${104 * v | 0},${66 * v | 0})`; g.lineWidth = 2.6; g.beginPath(); g.moveTo(X, q + 3); g.quadraticCurveTo(X + d * 5, q - 6, X + d * T.r(4, 13), q + T.r(-9, 7)); g.stroke(); } } }), green = T.pic.leaves([74, 112, 40], 300, '#c8452c');
  for (let i = 0; i < 17; i++) { const x = -79 + i * 8.6 + T.r(-1.4, 1.4); if (x > -9 && x < 14) continue; T.card(x, -3 - T.r(0, 2.4), T.r(9, 13), T.r(5.6, 7.4), pine, { n: 3 }); }
  for (const x of [-41.8, -18.2]) T.card(x, -34.6, 7.5, 3, T.pic.conifer(), { n: 3 });
  for (const [x, z] of [[-52, -18], [-34, -16.5], [-17, -17.5], [16, -15], [26, -17]]) T.tree(x, z, 6.8, 3.6, green, { n: 38, size: 2.7 });
  // light boxes on the pavement
  for (const x of [28, -22]) { box(x - .75, x + .75, .1, 2.5, 2.6, 2.9, '#5b6266'); panel(x - .6, x + .6, .75, 2.25, 2.93, '#ffffff', { glow: .9, cell: kit.paint(80, 100, g => { g.fillStyle = '#c23a78'; g.fillRect(-3, -3, 86, 106); g.fillStyle = '#fff'; g.fillRect(10, 10, 60, 7); g.fillRect(16, 22, 48, 5); g.beginPath(); g.arc(40, 50, 13, 0, 7); g.fill(); g.fillStyle = '#2f9ec6'; g.fillRect(-3, 84, 86, 20); }) }); box(x - .9, x + .9, 2.5, 2.62, 2.45, 3.05, '#3e4447'); T.post(x, 2.75, .6); }
  for (const x of [-60, -30, 24, 48]) kit.lamp(x, 3, -1.2, 5); kit.lamp(-30, 4.5, -36.5, 9);
  return T.root;
};
