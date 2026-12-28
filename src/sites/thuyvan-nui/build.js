// (November 2024, all round): bare tan rock under the green top, a long white house with tall windows, red tiles and a pediment in the middle, a second one beside it, the board of the homestay
// at the kerb, a hoarding on a single pillar among the rocks (its advertisement is left out). Guessed: depth of the ledges and of the houses.
import { tools } from '../nhathovungtau/build.js';
import { towers } from '../towers.js';
import { RIM, RINGS, BOARD } from './plan.js';

export default kit => {
  const T = tools(kit, 0), [ox, oz] = kit.site.at, { V, box, panel } = T, { local, walls, sign } = towers(T, kit), G = kit.land, { hypot, max, min, round, ceil, floor } = Math;
  { // the cliff: six ledges, broken every few metres
    const pts = []; for (let i = 0; i + 1 < RIM.length; i++) { const [a, b, u] = RIM[i], [c, d, v] = RIM[i + 1], n = ceil(hypot(c - a, d - b) / 4.5); for (let k = 0; k < n; k++) pts.push([a + (c - a) * k / n - ox, b + (d - b) * k / n - oz, u + (v - u) * k / n]); }
    const prof = [[-9, 0], [8, 1], [11, .86], [12.4, .62], [15.4, .5], [17, .24], [22, 0]], grid = pts.map(([x, z, up], i) => {
      const p = pts[max(i - 1, 0)], q = pts[min(i + 1, pts.length - 1)], l = hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l, nz = (q[0] - p[0]) / l, top = G(x, z) + up * 1.5 + T.r(-.9, .9), foot = G(x + nx * 22, z + nz * 22) - 1;
      return prof.map(([o, h], k) => { const j = k && k < 6 ? T.r(-1.3, 1.3) : 0, a = x + nx * (o + j), b = z + nz * (o + j); return k ? V(a, foot + (top - foot) * h + (k > 1 && k < 6 ? T.r(-1, 1) : 0), b) : V(a, G(a, b) - .3, b); });
    });
    const tones = ['#a99a82', '#9c8d75', '#b6a88f', '#8a7d69', '#a59377'], bag = {}, green = [];
    for (let i = 0; i + 1 < grid.length; i++) for (let k = 0; k + 1 < prof.length; k++) { const a = grid[i][k + 1], b = grid[i + 1][k + 1], c = grid[i + 1][k], d = grid[i][k]; if (!k) { green.push(a, b, c, a, c, d); continue; } for (const t of [[a, b, c], [a, c, d]]) (bag[tones[floor(T.r(0, 4.99))]] ??= []).push(...t); }
    for (const [c, P] of Object.entries(bag)) T.tris(P, c); T.tris(green, '#6f7d4a');
  }
  const pic = kit.paint(128, 128, g => { g.fillStyle = '#efece4'; g.fillRect(-2, -2, 132, 132); g.fillStyle = '#4d565b'; g.fillRect(38, 26, 52, 74); g.fillStyle = '#7e8c94'; g.fillRect(42, 30, 20, 30); g.fillStyle = '#d9d4c8'; g.fillRect(0, 112, 128, 6); g.fillRect(61, 26, 5, 74); g.fillStyle = '#fbfaf6'; g.fillRect(4, 0, 12, 128); g.fillRect(112, 0, 12, 128); });
  const tiles = kit.paint(64, 64, g => { g.fillStyle = '#c4623f'; g.fillRect(-2, -2, 68, 68); g.fillStyle = '#a94f32'; for (let i = 0; i < 4; i++) { g.fillRect(0, i * 16, 64, 3); g.fillRect(i * 16, 0, 2, 64); } });
  for (const [k, h, up, gable] of [['LONG', 8, 3.6, 1], ['NORTH', 6, 2.4, 0]]) {
    const r = local(RINGS[k]), y = G(...r[0]) + (gable ? 6.6 : 4.6), low = min(...r.map(([x, z]) => G(x, z))) - .5; T.plan(r, low, y, '#efece4');
    for (const e of walls(r)) if (e.w > 6) e.on(w => { panel(-w / 2, w / 2, y - 7.4, y, .06, '#ffffff', { cell: pic, su: 3.7, sv: 3.7, glow: .2 }); box(-w / 2 - .6, w / 2 + .6, y - .35, y, -.5, .8, '#fbfaf6'); });
    // hipped roof: ridge along the longer axis
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = (a, b) => hypot(a[0] - b[0], a[1] - b[1]), s = L(r[0], r[1]) > L(r[1], r[2]) ? 0 : 1, q = [0, 1, 2, 3].map(i => r[(i + s) % 4]), e0 = m(q[1], q[2]), e1 = m(q[3], q[0]), t = min(.45, L(q[1], q[2]) / 2 / L(q[0], q[1])), A = [e0[0] + (e1[0] - e0[0]) * t, e0[1] + (e1[1] - e0[1]) * t], B = [e1[0] + (e0[0] - e1[0]) * t, e1[1] + (e0[1] - e1[1]) * t], P = [], O = { cell: tiles };
    const c = [q.reduce((v, p) => v + p[0] / 4, 0), q.reduce((v, p) => v + p[1] / 4, 0)], E = q.map(([x, z]) => { const l = hypot(x - c[0], z - c[1]); return [x + (x - c[0]) / l, z + (z - c[1]) / l]; }), face = l => { const f = l.map(([[x, z], v]) => V(x, v, z)); for (let i = 1; i + 1 < f.length; i++) { let a = f[0], b = f[i], d = f[i + 1]; if (b.clone().sub(a).cross(d.clone().sub(a)).y < 0) [b, d] = [d, b]; P.push(a, b, d); } };
    face([[E[0], y], [E[1], y], [A, y + up], [B, y + up]]); face([[E[1], y], [E[2], y], [A, y + up]]); face([[E[2], y], [E[3], y], [B, y + up], [A, y + up]]); face([[E[3], y], [E[0], y], [B, y + up]]); T.tris(P, '#c4623f');
    if (gable) { const w = walls(r).filter(e => e.w > 40).sort((a, b) => b.a[0] + b.b[0] - a.a[0] - a.b[0])[0]; w.on(() => { box(-7, 7, y - 7.4, y, 0, 1.6, '#f4f2ec'); T.slab([[-7.8, y], [7.8, y], [0, y + 3.8]], -3, 1.8, '#f4f2ec'); for (const x of [-6, -2, 2, 6]) box(x - .4, x + .4, y - 7.4, y, 1.6, 2.1, '#ffffff'); for (const x of [-4, 0, 4]) box(x - .9, x + .9, y - 4, y - 1.2, 1.55, 1.68, '#4d565b'); }); }
  }
  { const x = 522.3 - ox, z = 886 - oz, g = G(x, z); T.at(x, g, z, 2.5, () => { box(-.8, .8, 2.6, 7.4, -.1, .1, '#bfe0d6'); for (const t of [0, Math.PI]) T.at(0, 0, 0, t, () => sign(['HOMESTAY', 'HẢI MỸ'], -.8, .8, 5.6, 1.1, .13, '#e6f2ee', '#27418c')); }); T.cyl(x, g - .3, g + 2.6, z, .08, .08, 6, '#8c969c'); }
  { const x = BOARD[0] - ox, z = BOARD[1] - oz, g = G(x, z); T.cyl(x, g - .5, g + 11, z, .55, .5, 10, '#8c969c'); T.at(x, g, z, -.856, () => { box(-7.5, 7.5, 10.4, 19, -.45, .45, '#7fa9c0'); for (const s of [-1, 1]) { box(-7.7, 7.7, 10.1, 10.4, s * .75 - .2, s * .75 + .2, '#5d666b'); for (let i = -6; i <= 6; i += 3) T.beam([i, 19, s * .4], [i, 19.7, s * 1.6], .07, .07, '#6b7478', { fine: true }); } }); kit.post(x, z, .8);
    for (let i = 0; i < 7; i++) { const a = i * 2.4, d = 1.5 + i * .7, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, s = 1.1 + T.r(0, 1); T.ball(u, G(u, v) + .3, v, s * 1.3, s * .9, s, i & 1 ? '#8d8372' : '#7c7364', { n: 6, m: 4 }); } }
  return T.root;
};
