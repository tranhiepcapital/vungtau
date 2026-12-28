// Seen: the open square of large slabs with nothing on it, the checkered pavement, dense banyans and sea almonds with a clear lawn and a round
// brick bed behind it, tree tubs with rainbow stripes, blue drink machines, the letters ĐƯỜNG SÁCH / THÀNH PHỐ VŨNG TÀU between surfboards and a
// white picket fence, a black booth with a white sign (its name cannot be read, so it stays blank). Across Ba Cu: folding gate between two ochre
// pillars, lawn, carved white stone, and the two-storey French house with orange tiles; corners measured from two photographs, they agree with OSM.
// Guessed: sides and back of the house, depth of the booth, trees away from the road.
import { tools } from '../commercial.js';
import { painter } from '../quangtrung/brush.js';
import { quads } from '../quangtrung/quads.js';
import plan, { plaza, park, walk, lawn, bed, house, cafe } from './plan.js';

export const logos = ['mobifone-word-w'];
export default kit => {
  const { T, grp } = tools(kit), { block, show } = quads(kit), P = painter(kit), [X, Z] = kit.site.at, root = new T.Group(), small = kit.small;
  const L = {
    slab: P(10, 10, 12, b => { b.r(-.1, -.1, 10.2, 10.2, '#c2a878'); for (let i = 0; i < 40; i++) b.oval(i * 7.3 % 10, i * 3.7 % 10, .5 + i % 5 * .2, .3 + i % 3 * .2, i % 2 ? 'rgba(255,240,210,.12)' : 'rgba(120,95,60,.08)'); for (const v of [0, 5]) b.r(v, 0, .09, 10, '#8c7852').r(0, v, 10, .09, '#8c7852'); }),
    tile: P(4, 4, 24, b => { b.r(-.1, -.1, 4.2, 4.2, '#c4ae80'); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (i % 2 === 0 && j % 2 === 0) b.r(i * .8, j * .8, .8, .8, '#73726d'); for (let i = 0; i < 5; i++) b.r(i * .8, 0, .02, 4, '#a08c66').r(0, i * .8, 4, .02, '#a08c66'); }),
    grass: P(8, 8, 16, b => { b.r(-.1, -.1, 8.2, 8.2, '#6f8f3c'); for (let i = 0; i < 900; i++) b.r(i * 3.77 % 8, i * 5.31 % 8, .05 + i % 3 * .03, .12, ['#86a549', '#5f8033', '#7b9a42', '#94ac55'][i % 4]); }),
    front: P(24.7, 9.8, 22, b => {
      b.r(-.1, -.1, 24.9, 10, '#e6e8e3').r(0, 0, 24.7, .55, '#c9cbc6').r(0, 9.3, 24.7, .5, '#d2d5d0').r(0, 4.75, 24.7, .22, '#cfd2cd');
      const low = (x, w) => b.r(x, 1.2, w, 2.3, '#7d868a').oval(x + w / 2, 3.5, w / 2, .28, '#7d868a').box(x - .08, 1.12, w + .16, 2.4, '#f4f5f1', .1).line([[x + w / 2, 1.2], [x + w / 2, 3.7]], '#5f686c', .05), up = (x, w) => { b.r(x, 5.5, w, 3, '#7a8589').box(x - .06, 5.45, w + .12, 3.1, '#f4f5f1', .12); for (let y = 5.6; y < 8.4; y += .16) b.r(x, y, w, .05, '#6a7478'); b.line([[x + w / 2, 5.5], [x + w / 2, 8.5]], '#59636a', .06); };
      for (const x of [1.1, 3.9, 6.7]) for (const u of [x, 24.7 - x - 1.7]) { low(u + .2, 1.3); up(u, 1.7); }
      b.r(9.1, 0, 6.5, 4.9, '#eceee9'); for (const x of [9.6, 14.2]) b.r(x, 1.3, .9, 2.2, '#7d868a').oval(x + .45, 3.5, .45, .25, '#7d868a').box(x - .06, 1.25, 1.02, 2.3, '#f6f7f3', .08);
      b.r(11.4, .3, 1.9, 3.3, '#7d868a').oval(12.35, 3.6, .95, .45, '#7d868a').line([[12.35, .3], [12.35, 4]], '#525b60', .07); up(9.9, 1); up(13.8, 1); up(11.6, 1.5);
    }),
    side: P(8, 9.8, 12, b => { b.r(-.1, -.1, 8.2, 10, '#dcdfd9').r(0, 9.3, 8, .5, '#cdd0ca').r(0, 4.75, 8, .22, '#c9ccc6'); for (const x of [1.4, 4.9]) b.r(x, 1.2, 1.4, 2.4, '#7d868a').r(x, 5.5, 1.6, 3, '#7a8589').box(x, 5.5, 1.6, 3, '#f4f5f1', .1); }),
    roof: P(4, 4, 16, b => { b.r(-.1, -.1, 4.2, 4.2, '#e07a4c'); for (let i = 0; i < 16; i++) b.r(i * .25, 0, .07, 4, '#b9552f').r(0, i * .25, 4, .03, '#c7633a'); }),
    letters: P(4.4, 1.55, 60, b => {
      const g = (t, y, h) => b.text(t, 2.2, y, h, '#3f9aa8', { font: '900', max: 4.2, edge: '#eef5f2', thick: .05 });
      g('ĐƯỜNG SÁCH', 1.05, .5); g('THÀNH PHỐ VŨNG TÀU', .3, .36);
    }),
    fence: P(3, .5, 40, b => { for (let x = 0; x < 3; x += .15) b.poly([[x, 0], [x + .1, 0], [x + .1, .42], [x + .05, .49], [x, .42]], '#f2f4f2'); b.r(0, .1, 3, .06, '#e6e9e7').r(0, .3, 3, .06, '#e6e9e7'); }),
    board: P(.75, 2.4, 60, b => { b.oval(.375, 1.2, .37, 1.19, '#b9c65a').oval(.375, 1.2, .3, 1.1, '#5b4630').oval(.375, 1.95, .22, .3, '#4f9fb5').oval(.375, 1.95, .13, .18, '#d9d79a'); for (let i = 0; i < 5; i++) b.r(.2, .5 + i * .2, .35, .1, '#c98f4c'); }),
    machine: P(1.4, 1.95, 50, b => b.r(-.1, -.1, 1.6, 2.2, '#2f7fb8').r(.1, .62, .72, 1.12, '#17304a').r(.16, .7, .6, .2, '#d9e4ea').r(.16, .98, .6, .2, '#c95a4a').r(.16, 1.26, .6, .2, '#e6c65a').r(.95, .8, .32, .75, '#dfe8ec').r(0, 1.78, 1.4, .17, '#69b7d6').r(.1, .12, 1.2, .35, '#4fa3cf')),
    gate: P(7.2, 1.9, 36, b => { for (let x = 0; x < 7.2; x += .36) b.r(x, 0, .05, 1.9, '#b9b3a2').line([[x, .25], [x + .36, .95]], '#a39c89', .035).line([[x, .95], [x + .36, .25]], '#a39c89', .035).line([[x, .95], [x + .36, 1.65]], '#a39c89', .035).line([[x, 1.65], [x + .36, .95]], '#a39c89', .035); }),
    pillar: P(.95, 3.1, 40, b => b.r(-.1, -.1, 1.2, 3.3, '#d3ab5f').r(.17, .3, .6, 2.3, '#b5aba2').box(.17, .3, .6, 2.3, '#e2d9c6', .07).r(.17, 1.42, .6, .08, '#e2d9c6').r(0, 2.78, .95, .32, '#8d4038')),
    clean: P(2.2, 3.4, 60, b => {
      b.r(-.1, -.1, 2.4, 3.6, '#eef3f1').oval(1.1, 3.1, .12, .17, '#2c6f9a').text('HÃY GIỮ GÌN VỆ SINH', 1.1, 2.72, .15, '#27486f', { max: 1.8 }).text('KHÔNG', 1.1, 2.47, .17, '#d0564e', { max: 1 }).text('VỨT RÁC BỪA BÃI', 1.1, 2.22, .14, '#27486f', { max: 1.7 });
      b.r(0, .62, 2.2, .75, '#8fc6b4').oval(.35, 1.5, .4, .22, '#4f9d86').oval(1.8, 1.42, .4, .3, '#3f8f7a').r(.55, 1.15, 1.1, .5, '#e3ebe4').r(0, .55, 2.2, .3, '#3f8f7a').r(-.1, -.1, 2.4, .68, '#1f6fae');
      const l = kit.logos?.get('mobifone-word-w'); if (l) { const w = 1.4 * b.q; b.c.drawImage(l, .4 * b.q, (3.4 - .28) * b.q - w * l.height / l.width / 2, w, w * l.height / l.width); }
    }),
  };
  const cut = { mesh: { kind: 'cut' } }, land = (x, z) => kit.land(x - X, z - Z);
  // A flat picture laid over the ground in squares of `s` metres, cut to the outline.
  function lay(ring, cell, s, lift, turn, col = '#ffffff') {
    const c = Math.cos(turn), n = Math.sin(turn), R = []; for (let i = 0; i < ring.length; i += 2) R.push([ring[i] * c - ring[i + 1] * n, ring[i] * n + ring[i + 1] * c]);
    const us = R.map(p => p[0]), vs = R.map(p => p[1]), pos = [], uv = [];
    let area = 0; R.forEach(([a, b], i) => { const [d, e] = R[(i + 1) % R.length]; area += a * e - d * b; }); const sign = Math.sign(area);
    for (let u = Math.floor(Math.min(...us) / s) * s; u < Math.max(...us); u += s) for (let v = Math.floor(Math.min(...vs) / s) * s; v < Math.max(...vs); v += s) {
      let q = [[u, v], [u + s, v], [u + s, v + s], [u, v + s]];
      R.forEach(([a, b], i) => { const [d, e] = R[(i + 1) % R.length], f = p => ((d - a) * (p[1] - b) - (e - b) * (p[0] - a)) * sign, o = []; q.forEach((p, k) => { const r = q[(k + 1) % q.length], g = f(p), h = f(r); if (g >= 0) o.push(p); if (g * h < 0) { const t = g / (g - h); o.push([p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t]); } }); q = o; });
      for (let k = 1; k + 1 < q.length; k++) for (const [a, b] of [q[0], q[k + 1], q[k]]) { const x = a * c + b * n, z = -a * n + b * c; pos.push(x - X, land(x, z) + lift, z - Z); uv.push((a - u) / s, (b - v) / s); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); root.add(kit.mesh(g, col, { cell }));
  }
  const along = .665;                                                                             // Quang Trung beside the park
  lay(plaza, L.slab.cell, 10, .16, along); lay(park, L.grass.cell, 16, .05, 0); lay(walk, L.tile.cell, 4, .17, along); lay(lawn, L.grass.cell, 16, .05, 0);
  // a group whose x runs from l to r (left to right as seen from the street), on the ground
  const place = (l, r, dy = 0) => { const y = Math.max(land(...l), land(...r)) + dy, g = grp(root, l[0] - X, y, l[1] - Z, -Math.atan2(r[1] - l[1], r[0] - l[0])); g.updateMatrixWorld(true); return [g, Math.hypot(r[0] - l[0], r[1] - l[1])]; };
  const stop = (p, a, b, d = .3) => kit.wall([[a, 0], [b, 0], [b, -d], [a, -d]].flatMap(([i, j]) => { const q = p.localToWorld(new T.Vector3(i, 0, j)); return [q.x, q.z]; }));

  { // the French house
    const [p, w] = place(house.l, house.r), d = 17.8, h = 9.8, o = .7, top = 13.2, a = 6.2;
    show(p, L.front, 0, 0, 0, { w });
    for (const [x, turn] of [[0, -Math.PI / 2], [w, Math.PI / 2]]) for (const k of [0, 1]) { const m = show(p, L.side, 0, 0, 0, { w: d / 2, turn }); m.position.set(x, h / 2, -d / 4 - k * d / 2); }
    { const m = show(p, L.side, 0, 0, 0, { w, turn: Math.PI }); m.position.set(w / 2, h / 2, -d); }
    const E = [[-o, o], [w + o, o], [w + o, -d - o], [-o, -d - o]], R = [[a, -d / 2], [w - a, -d / 2]], pos = [], uv = [], tri = (...q) => q.forEach(([x, y, z, u, v]) => { pos.push(x, y, z); uv.push(u, v); });
    const e = i => [E[i][0], h - .05, E[i][1]], r = i => [R[i][0], top, R[i][1]], n = 6;            // four slopes, tiles repeated along the long ones
    for (const [i, j, k, l] of [[0, 1, 1, 0], [2, 3, 0, 1]]) for (let q = 0; q < n; q++) { const f = (m, s, t) => m.map((v, z) => v + (s[z] - v) * t), A = f(e(i), e(j), q / n), B = f(e(i), e(j), (q + 1) / n), C = f(r(l), r(k), (q + 1) / n), D = f(r(l), r(k), q / n); tri([...A, 0, 0], [...B, 1, 0], [...C, 1, 1], [...A, 0, 0], [...C, 1, 1], [...D, 0, 1]); }
    tri([...e(1), 0, 0], [...e(2), 1, 0], [...r(1), .5, 1], [...e(3), 0, 0], [...e(0), 1, 0], [...r(0), .5, 1]);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); p.add(kit.mesh(g, '#ffffff', { cell: L.roof.cell }));
    block(p, w + 2 * o, .2, d + 2 * o, -o, h - .2, o, '#d2d5d0', 'flrbu');
    block(p, 6.5, .25, 1.5, w / 2 - 3.25, 4.75, 1.5, '#eceee9', 'flrtu'); for (let i = 0; i < (small ? 8 : 18); i++) block(p, .1, .75, .1, w / 2 - 3.1 + i * 6.1 / (small ? 7 : 17), 5, 1.4, '#f2f3ef', 'flr'); block(p, 6.5, .12, .2, w / 2 - 3.25, 5.75, 1.5, '#f2f3ef', 'flrt');
    for (const x of [-3.2, 2.9]) block(p, .3, 4.75, .3, w / 2 + x, 0, 1.45, '#eceee9', 'flr'); block(p, 5, .3, 1.8, w / 2 - 2.5, 0, 1.8, '#c9cbc6', 'flrt');
    block(p, .04, 2.2, .04, w / 2, 5.7, 1.6, '#d9d9d4', 'flr'); block(p, .9, .6, .02, w / 2 + .04, 7.2, 1.6, '#c8322b', 'fb');
  }
  { // gate on Quang Trung: PL north pillar, PR south pillar
    const [p, w] = place([-1126, -1170.6], [-1120.9, -1165.9], .12); show(p, L.gate, .5, 0, 0, { w: w - 1, h: 1.9, ...cut }); stop(p, 0, w);
    for (const [x, s] of [[-.45, -1], [w - .5, 1]]) {
      show(p, L.pillar, x, 0, .5); block(p, .95, 2.78, .95, x, 0, .49, '#d3ab5f', 'lrb'); block(p, 1.15, .3, 1.15, x - .1, 2.8, .6, '#8d4038', 'flrtb');
      const u = s < 0 ? x - 2.3 : x + .95; for (let i = 0; i < 3; i++) block(p, .7, 1.45, .7, u + i * .78, 0, .3, '#bd9a5b', 'flrt'); stop(p, u, u + 2.3, .7);
    }
    // low kerb and clipped hedge along the pavement
    const run = (l, r) => { const [q, n] = place(l, r, .05); block(q, n, .42, .35, 0, 0, 0, '#c9bda3', 'flrt'); block(q, n, .62, .55, 0, 0, -.5, '#5f8a35', 'flrt'); stop(q, 0, n, 1); };
    run([-1145, -1186.2], [-1128.4, -1172.4]); run([-1160.5, -1199.6], [-1145, -1186.2]); run([-1118.6, -1163.8], [-1115.4, -1161]);
    const [s] = place([-1105.4, -1189.6], [-1103.9, -1188.3]); block(s, 3, .25, 1.4, -.5, 0, .6, '#7d4a3a', 'flrt');
    const stone = kit.mesh(new T.IcosahedronGeometry(1, small ? 0 : 1), '#d6d8d4'); stone.scale.set(.95, 1.35, .35); stone.position.set(1, 1.45, 0); s.add(stone);
    const [m] = place([-1144, -1189], [-1142, -1187.3]); show(m, L.clean, 0, 1, .06); block(m, 2.2, 3.4, .1, 0, 1, .05, '#c9d1d1', 'lrtb'); for (const x of [.1, 2]) block(m, .1, 1.1, .1, x, 0, 0, '#8d9494', 'flr');
  }
  { // book street letters, surfboards, booth
    const [p, w] = place([-1092.2, -1135.4], [-1091.3, -1130.5], .15); show(p, L.letters, 0, .3, .1, { w: 3.4, h: 1.5, ...cut }); show(p, L.letters, 0, .3, .04, { w: 3.4, h: 1.5, ...cut });
    for (let i = 0; i < 2; i++) show(p, L.fence, i * w / 2, 0, .3, { w: w / 2, ...cut }); stop(p, 0, w);
    for (const [x, lean, y] of [[3.5, .12, .3], [4.2, 0, .5], [4.85, -.16, .35]]) { const m = show(p, L.board, x - .37, y, -.1 + lean, cut); m.rotation.z = lean; }
    const [c, n] = place(cafe.l, cafe.r, .1); block(c, n, 3.3, 4, 0, 0, -.02, '#26282a', 'lrbt'); block(c, n, 3.2, .1, 0, 0, -2.4, '#1b1c1e', 'f'); block(c, n + .2, .85, .2, -.1, 2.75, .25, '#dfe3e2', 'flrtu'); block(c, n, .95, .6, 0, 0, -.9, '#3a3431', 'ft');
    kit.lamp?.(cafe.l[0] - X - 1, 2.6, cafe.l[1] - Z + 2, 4, true);
  }
  for (const [x, z] of [[-1075.9, -1111.6], [-1002.8, -1020.6]]) { const p = grp(root, x - X, land(x, z) + .1, z - Z, -Math.atan2(.787, .617)); block(p, 1.4, 1.95, .8, 0, 0, 0, '#2f7fb8', 'lrtb'); show(p, L.machine, 0, 0, .01, { mesh: { glow: .3 } }); kit.post(x - X, z - Z, .8); }
  // tree tubs: bands of red, yellow, green, blue
  const tub = new T.CylinderGeometry(1, .9, 1, small ? 7 : 10, 1, true), rim = new T.CircleGeometry(1, small ? 7 : 10).rotateX(-Math.PI / 2);
  for (const [x, z] of [[-1010.3, -1029.8], [-1007, -1024.7], [-1005.4, -1021.9], [-1077.2, -1118], [-1076.8, -1115.4], [-1073.6, -1111.2]]) {
    const y = land(x, z) + .05; ['#3f78a8', '#4f9a58', '#e3c24c', '#c9543f'].forEach((c, i) => { const m = kit.mesh(tub, c); m.scale.set(.62 + i * .02, .18, .62 + i * .02); m.position.set(x - X, y + .09 + i * .18, z - Z); root.add(m); }); const m = kit.mesh(rim, '#5a4a34'); m.scale.setScalar(.66); m.position.set(x - X, y + .7, z - Z); root.add(m); kit.post(x - X, z - Z, .7);
  }
  { // round brick bed in two steps, clipped green on top
    const [x, z, r] = bed, y = land(x, z), ring = (a, h, c, top) => { const m = kit.mesh(new T.CylinderGeometry(a, a, h, 24, 1, true), c), t = kit.mesh(new T.CircleGeometry(a, 24).rotateX(-Math.PI / 2), top); m.position.set(x - X, y + h / 2, z - Z); t.position.set(x - X, y + h, z - Z); root.add(m, t); };
    ring(r, .6, '#a8603f', '#6f8f3c'); ring(r - 1.6, 1.05, '#5f8a35', '#7b9a42'); kit.post(x - X, z - Z, r);
  }
  for (const [x, z, s, , kind] of plan.garden) kit.post(x, z, kind === 'me' ? .3 : .25);
  return root;
};
