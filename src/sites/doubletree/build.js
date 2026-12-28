// Seen: podium along the whole street, two wings with stepped tops, all under green safety net; white strips on the podium edge, the builder's banner on the south-east face, a tower crane.
// Measured from the photographs to about 5 m: outline and heights. Guessed: the back, the depth of the court, the foot of the crane. Newer photographs were not found.
import { front, white } from '../front.js';
import { shape } from './plan.js';

export default kit => {
  const { root, quad, box, beam, panel, sign } = front(kit), { podium: [L, R, P], wings, court, skew } = shape, light = '#23977d', dark = '#0b4c40';
  // One bay of net, 8 x 12 m: sheets laced side by side and overlapping every storey.
  const net = kit.paint(128, 192, g => {
    g.fillStyle = '#126e5a'; g.fillRect(-3, -3, 134, 198);
    for (let i = 0; i < 8; i++) { g.fillStyle = ['#0e6250', '#147761', '#106754', '#187f68', '#0c594a', '#137260', '#0f6552', '#177a64'][i]; g.fillRect(i * 16, -3, 16, 198); g.fillStyle = '#0a584599'; g.fillRect(i * 16, -3, 2, 198); g.fillStyle = '#3bb39966'; g.fillRect(i * 16 + 9, -3, 2, 198); }
    for (let j = 0; j < 4; j++) { g.fillStyle = '#08473970'; g.fillRect(-3, j * 48 + 4, 134, 15); g.fillStyle = '#2d9c8480'; g.fillRect(-3, j * 48, 134, 3); }
  });
  const o = { cell: net, su: 8, sv: 12 }, tint = { f: '#ffffff', r: '#e4fff4', l: '#c9e2d8', b: '#b9d6cb' };
  const hull = (l, r, b, f, y, h, k = 0, top = light) => {
    const q = r + (b - f) * k;
    quad([l, y, f], [r, y, f], [r, h, f], [l, h, f], tint.f, o); quad([r, y, f], [q, y, b], [q, h, b], [r, h, f], tint.r, o);
    quad([l, y, b], [l, y, f], [l, h, f], [l, h, b], tint.l, o); quad([q, y, b], [l, y, b], [l, h, b], [q, h, b], tint.b, o);
    quad([l, h, f], [r, h, f], [q, h, b], [l, h, b], dark);
    for (const [u, v] of [[[l, f], [r, f]], [[r, f], [q, b]], [[q, b], [l, b]], [[l, b], [l, f]]]) beam([u[0], h - .1, u[1]], [v[0], h - .1, v[1]], .3, .75, top);
  };
  hull(L, R, -58, -4, -1, P, skew);
  for (const [i, { l, r, b, f, h, crown: [a, c, d, e, t] }] of wings.entries()) {
    const k = i ? 0 : skew; hull(l, r, b, f, P, h, k); hull(a, c, d, e, h, t, k);
    // Folds that stand proud of the front and the ledge of scaffolding half way up.
    for (let x = l + 5; x < r - 3; x += 11) quad([x, P, f + .7], [x + 4.5, P, f + .7], [x + 4.5, h - 5, f + .7], [x, h - 5, f + .7], '#f2fff9', { cell: net, su: 4.5, sv: 12 }), box(x - .1, x + .1, P, h - 5, f, f + .75, dark), box(x + 4.4, x + 4.6, P, h - 5, f, f + .75, light);
    box(l - .5, r + .5, 47, 47.5, f, f + 1.1, '#34453f'); beam([r + .5, 47.2, f], [r + (b - f) * k + .5, 47.2, b], 1.1, .5, '#34453f'); box(l - 1.1, l, 47, 47.5, b, f, '#34453f');
  }
  hull(court[0], court[1], court[2], court[3], P, court[4]);
  box(L, R, P - .1, P + .5, -4.1, -3.4, '#34453f');
  for (const x of [-68, -53]) sign('DOUBLETREE BY HILTON', x, x + 12, P - 3.6, 2.6, -3.85, white, '#7d8b90');
  
  const out = z => R + (z + 8) * skew + .35; quad([out(-19), 38, -19], [out(-29), 38, -29], [out(-29), 43, -29], [out(-19), 43, -19], '#ffffff', { cell: kit.sign('DIC HOLDINGS', { w: 256, h: 128, bg: '#f4f2ee', fg: '#c22a30' }) });
  for (const [x, y] of [[-20, 58], [-31, 52], [-44, 60], [-80, 60], [-90, 53], [-101, 58], [-92, 34]]) panel(x, x + 1.6, y, y + 1.1, -7.1, white);
  // White hoarding round the northern end; the rest of the front belongs to `quangtrung`.
  for (let x = L - 2; x < -90; x += 6) panel(x, Math.min(x + 6, -90), -1, 3.4, -2.2, x % 12 ? '#dfe5e8' : '#cdd6d9'); box(L - 2.2, L - 2, -1, 3.4, -58, -2.2, '#dfe5e8');
  // Tower crane at the back of the northern wing, its jib over the roof to the sea.
  const steel = '#c98a62', X = -104, Z = -61, H = 102;
  const lattice = (p, q, side, n) => { const at = (t, e, f) => p.map((v, k) => v + (q[k] - v) * t + side[k] * e + (k === (p[1] === q[1] ? 1 : 2) ? f : 0));
    for (const [e, f] of [[-.8, 0], [.8, 0], [0, 1.5]]) beam(at(0, e, f), at(1, e, f), .24, .24, steel);
    for (let i = 0; i < n; i++) beam(at(i / n, i % 2 ? .8 : -.8, 0), at((i + 1) / n, 0, 1.5), .15, .15, steel); };
  lattice([X, 0, Z], [X, H, Z], [1, 0, 0], 26); lattice([X, H, Z - 15], [X + 12, H, 8], [1, 0, 0], 24); beam([X, H, Z], [X, H + 8, Z], .5, .5, steel);
  beam([X, H + 8, Z], [X + 8, H + 1.5, -14], .09, .09, '#6b5a50'); beam([X, H + 8, Z], [X - 2, H + 1.5, Z - 14], .09, .09, '#6b5a50'); box(X - 1.2, X + 1.2, H - 3, H, Z - 15, Z - 11, '#8d8a84'); box(X + .9, X + 2.4, H - 2.4, H - .2, Z, Z + 2, white);
  return root;
};
