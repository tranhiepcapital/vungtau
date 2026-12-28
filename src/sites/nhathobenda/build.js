// Nhà thờ Bến Đá (parish church of the Assumption, finished on 31.12.2004), 456 Trần Phú.
// Seen in photographs of the diocese (giaophanbaria.org, 2012 and 2016): the white front with its lopsided tent roof, the peak leaning forward, the long hollow slope to the north, tall window strips, white cross, red doors, pointed canopy, terrace with parapet, lower hall behind columns, side stair, stone clad walls, wide steps, lawns with hedges, palms and araucaria; the bell tower of white fins with louvres and a cross.
import { tools, turnedKit, skin, mix, clamp } from '../thichca/build.js';
import * as THREE from 'three';
const { sin, cos, PI, max, min, hypot, round, atan2 } = Math, TAU = PI * 2, T = 2.0839;

export default kit => {
  const root = new THREE.Group(); root.rotation.y = T; const K = turnedKit(kit, T), { G, put, M, box, cyl, slab, plate, wall, tuft, tree, stick, pot } = tools(K), add = (...o) => root.add(...o.flat(9).filter(Boolean)), fine = { fine: true }, land = K.land;
  const WHITE = '#efeee9', SHADE = '#dfddd5', ROOF = '#9b9a9c', F = -.6, D = 3.3;
  const paint = (w, h, f, bg) => kit.paint(w, h, (g, W, H) => { if (bg) { g.fillStyle = bg; g.fillRect(-4, -4, W + 8, H + 8); } else g.clearRect(-4, -4, W + 8, H + 8); f(g, W, H); }), R = kit.random;
  const cutPlate = (cell, w, h, x, y, z, ry = 0, c = '#ffffff', o = {}) => { const m = M(new THREE.PlaneGeometry(w, h), c, { cell, kind: 'cut', ...o }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
  // ---------------------------------------------------------------- pictures
  const GL = '#7f9a9f', pane = (g, x, y, w, h) => { g.fillStyle = GL; g.fillRect(x, y, w, h); g.fillStyle = '#a9bdc0'; g.fillRect(x + w * .15, y, w * .2, h); g.fillStyle = '#5d686a'; for (let j = y; j < y + h; j += 26) g.fillRect(x, j, w, 2); g.strokeStyle = '#c9ccca'; g.lineWidth = 2; g.strokeRect(x, y, w, h); };
  const north = paint(640, 320, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(-4, -4, W + 8, H + 8); pane(g, 0, 0, W, 20); pane(g, 0, 0, 22, 118); [[205, 170], [318, 205], [420, 236], [520, 262]].forEach(([x, b]) => { pane(g, x, 0, 26, b); g.fillStyle = '#4b5558'; g.fillRect(x + 2, b - 40, 22, 36); }); g.fillStyle = '#e2e0d9'; g.fillRect(118, 20, 2, 300); }), south = paint(256, 320, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(-4, -4, W + 8, H + 8); pane(g, 0, 0, W, 24); pane(g, W - 26, 0, 26, 118); pane(g, 90, 0, 26, 200); });
  const flank = paint(512, 96, (g, W, H) => { for (let i = 0; i < 9; i++) { pane(g, i * 57 + 20, 8, 14, 76); g.fillStyle = '#dddbd3'; g.fillRect(i * 57 + 46, 0, 3, H); } }, '#ffffff'), door = paint(128, 128, (g, W, H) => { g.fillStyle = '#8e3a2a'; g.fillRect(6, 4, W - 12, H); g.fillStyle = '#6a281d'; for (let i = 0; i < 4; i++) { g.fillRect(12 + i * 27, 34, 22, 90); g.fillRect(12 + i * 27, 9, 22, 18); } g.fillStyle = '#a8503c'; for (let i = 0; i < 4; i++) g.fillRect(17 + i * 27, 44, 12, 34); }, WHITE), dark = paint(64, 96, (g, W, H) => { g.fillStyle = '#4a2a20'; g.fillRect(4, 4, W - 8, H); g.fillStyle = '#17120f'; g.fillRect(12, 12, W - 24, H); }, '#e4d8cc');
  const stone = paint(256, 128, (g, W, H) => { for (let j = 0; j < 9; j++) { let x = -((j * 17) % 30); while (x < W) { const w = 18 + R() * 26, v = 122 + R() * 58 | 0; g.fillStyle = `rgb(${v + 4},${v},${v - 8})`; g.fillRect(x + 1, j * 14.3 + 1, w - 2, 12.4); x += w; } } }, '#6e6b66'), slate = paint(256, 256, (g, W, H) => { for (let j = 0; j < 20; j++) for (let i = 0; i < 16; i++) { const v = 214 + R() * 40 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(i * 16 + (j & 1) * 8 - 8, j * 12.8, 15.4, 12); } }, '#bdbdbd'), bars = paint(128, 48, (g, W) => { g.fillStyle = '#ffffff'; for (const y of [2, 14, 26, 38]) g.fillRect(-4, y, W + 8, 3); for (const x of [0, 62, 124]) g.fillRect(x, 0, 4, 52); });
  const tiles = paint(128, 128, (g, W, H) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const v = 196 + R() * 18 | 0; g.fillStyle = `rgb(${v},${v - 6},${v - 18})`; g.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); } }, '#a9a294'), tar = paint(128, 128, (g, W, H) => { for (let i = 0; i < 500; i++) { const v = 132 + R() * 36 | 0; g.fillStyle = `rgba(${v},${v - 2},${v - 8},.5)`; g.fillRect(R() * W, R() * H, 4, 4); } }, '#97948d'), lawn = paint(128, 128, (g, W, H) => { for (let i = 0; i < 900; i++) { g.fillStyle = ['#5d9a2c', '#6fae35', '#7dbb3c', '#4f8a28'][i & 3]; g.fillRect(R() * W, R() * H, 3, 5); } g.fillStyle = '#d9cf4a'; for (let i = 0; i < 40; i++) g.fillRect(R() * W, R() * H, 2, 2); }, '#66a332');
  const leaf = paint(128, 48, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 22, W, 4); for (let i = 0; i < 30; i++) { const x = i * 4.2 + 2, l = 22 * sin(PI * min(1, .18 + i / 33)); g.beginPath(); g.moveTo(x, 24); g.lineTo(x + 8, 24 - l); g.lineTo(x + 5, 24); g.lineTo(x + 8, 24 + l); g.fill(); } });

  // ================================================================ 1. roof: two hollow slopes hanging from a ridge which sinks and rises again to the tower
  const ridge = v => [mix(-5.5, .3, v), 17 - 18 * v + 14 * v * v, mix(7, -35, v)], eN = v => [mix(17.2, 14, v), 4.5 + 4 * v * v, mix(.4, -36, v)], eS = v => [mix(-14.4, -8.2, v), 4.3 + 2.6 * v * v, mix(.2, -38, v)];
  const on = (e, u, v, drop = 0) => { const a = ridge(v), b = e(v); return [mix(a[0], b[0], u), mix(a[1], b[1], u) - 1.25 * sin(PI * u) * (e === eN ? 1 : .35) - drop, mix(a[2], b[2], u)]; };
  add(M(skin((u, v) => on(eN, 1 - u, 1 - v), 5, 7, 2, 1), ROOF, { cell: slate }), M(skin((u, v) => on(eS, u, 1 - v), 3, 7, 2, 1), ROOF, { cell: slate })); for (const [e, q] of [[eN, 1], [eS, 0]]) { const d = .55, f = u => q ? u : 1 - u; add(M(skin((u, v) => on(e, f(u), 1 - v, d), 1, 1, 8, 8), WHITE)); const under = skin((u, v) => on(e, 1 - f(u), 1 - v, d + .01), 1, 1, 8, 8); add(M(under, WHITE)); add(M(skin((u, v) => { const p = on(e, f(u), 0, d * (1 - v) - .06 * v); return [p[0], p[1], p[2] + .03]; }, 1, 1, 12, 1), WHITE), M(skin((u, v) => { const w = q ? u : 1 - u, p = on(e, 1, w, d * (1 - v) - .06 * v); return [p[0] * 1.004, p[1], p[2]]; }, 1, 1, 10, 1), WHITE)); }
  add(...Array.from({ length: 8 }, (_, i) => { const a = ridge(i / 8), b = ridge((i + 1) / 8); a[1] += .02; b[1] += .02; return stick(a, b, .16, .16, SHADE, 5); }));

  // ================================================================ 2. front wall in two folded planes, cross, doors, canopy
  const top = x => { const u = x > -5.5 ? (x + 5.5) / 22.7 : (-5.5 - x) / 8.9; return on(x > -5.5 ? eN : eS, u, .11, .5)[1]; }, fold = [-5.2, 2.6], N = [15.6, -.6], S = [-13, -.8], face = (a, b, cell, n) => M(skin((u, v) => { const x = mix(a[0], b[0], u), z = mix(a[1], b[1], u); return [x, mix(D, top(x), v), z]; }, 1, 1, n, 1), WHITE, { cell, glow: .22 }); add(face(fold, N, north, 14), face(S, fold, south, 6));
  add(box(.46, 4, .32, -5.05, 9.6, 3.1, '#ffffff', { glow: .5 }), box(2.1, .42, .32, -5.05, 12, 3.1, '#ffffff', { glow: .5 }));
  const onWall = x => x > fold[0] ? mix(fold[1], N[1], (x - fold[0]) / (N[0] - fold[0])) : mix(S[1], fold[1], (x - S[0]) / (fold[0] - S[0])), rN = atan2(3.2, 20.8), rS = -atan2(3.4, 7.8); for (const x of [-1.6, 2.6, 6.8]) add(plate(door, 3, 2.9, x, D + 1.45, onWall(x) + .05, rN, { glow: .15 })); add(plate(door, 2.6, 2.9, -8.8, D + 1.45, onWall(-8.8) + .05, rS, { glow: .15 }));
  { const P = [[-9.6, 8.6], [8.6, .9], [-4, 2.4], [-12.6, -.4]], y = p => 6.55 + (p[1] > 5 ? .75 : 0), poly = (q, o) => { const g = new THREE.BufferGeometry(), a = q.flat(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.computeVertexNormals(); return M(g, WHITE, o); }, A = P.map(p => [p[0], y(p), p[1]]), B = P.map(p => [p[0], y(p) + (p[1] > 5 ? .4 : .75), p[1]]);
    add(poly([A[0], A[2], A[1], A[0], A[3], A[2]]), poly([B[0], B[1], B[2], B[0], B[2], B[3]]), poly([A[0], A[1], B[1], A[0], B[1], B[0]]), poly([A[3], A[0], B[0], A[3], B[0], B[3]])); for (let i = 0; i < 9; i++) { const u = .22 + i * .075, a = [mix(-9.6, 8.6, u), mix(8.6, .9, u)]; add(box(.12, .3, max(.4, a[1] - onWall(a[0]) - .5), a[0], 6.5 + (1 - u) * .5, (a[1] + onWall(a[0])) / 2, SHADE, fine)); } for (const [x, z] of [[-8.6, 5.6], [-5, 5.2], [-1, 3.6]]) add(cyl(.17, .17, .04, 8, x, 6.72, z, '#fff3d0', { glow: 1, fine: true })); }

  // ================================================================ 3. body: walls under the eaves, rear
  const side = (e, k, q) => M(skin((u, v) => { const w = q ? 1 - u : u, W = mix(.03, .985, w), p = e(W), x = p[0] + k, y0 = land(x, p[2]) - .6, a = on(e, .93, W, .5); return [x, mix(min(y0, D), a[1], v), p[2]]; }, 1, 1, 10, 1), WHITE, { cell: flank, glow: .15 }); add(side(eN, -1.5, 1), side(eS, 1.3, 0));
  add(M(skin((u, v) => { const n = u < .62, k = n ? 1 - u / .62 : (u - .62) / .38, p = on(n ? eN : eS, k * .92, .985, .3); return [p[0], mix(land(p[0], p[2]) - .5, p[1], v), p[2]]; }, 1, 1, 10, 1), SHADE)); K.wall([16, -.6, 13, -36, -7.4, -38, -13.2, -.8, -5.2, 2.7]);
  add(box(5.2, 3.6, 27, 17.6, land(17.6, -14) - .8, -17, WHITE), box(5.6, .25, 27.4, 17.6, land(17.6, -14) + 2.8, -17, SHADE)); K.wall([14, -30, 20.2, -30, 20.2, -3.5, 14, -3.5]);

  // ================================================================ 4. bell tower: white fins, louvres between them, cross
  { const g = put(G(), .4, 0, -34.6, 0, 1.06); add(g); const fin = (p, z, t = .5) => { const s = new THREE.Shape(p.map(q => new THREE.Vector2(...q))), e = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }); e.translate(0, 0, z); e.deleteAttribute('uv'); return M(e, WHITE, { glow: .1 }); };
    for (const z of [1.3, -1.8]) g.add(fin([[-3.6, 5], [-.55, 5], [-.55, 21.2], [-1.35, 22.4], [-2.2, 16]], z), fin([[.55, 5], [4, 5], [2.6, 16], [1.9, 21.6], [.55, 23.2]], z)); g.add(box(5.4, 8, 2.8, .1, 4, 0, WHITE)); for (let i = 0; i < 9; i++) g.add(box(3.2 - i * .12, .28, 2.5, 0, 12.6 + i * .98, 0, i & 1 ? SHADE : '#c9c8c2')); g.add(box(.9, 13, .3, 0, 9.4, -.2, '#77797a'), box(.5, 3.6, .5, 0, 22, 0, WHITE), box(.26, 2.6, .22, 0, 25, 0, '#ffffff', { glow: .6 }), box(1.5, .26, .22, 0, 26.3, 0, '#ffffff', { glow: .6 }));
    const bell = new THREE.LatheGeometry([[.05, .8], [.25, .74], [.32, .4], [.5, 0]].map(p => new THREE.Vector2(...p)).reverse(), 10); g.add(put(M(bell, '#8d6a34', { fine: true, kind: 'gloss' }), 0, 15.2, 1)); }

  // ================================================================ 5. terrace over the lower hall
  { const deck = [-13.4, -2, -15.6, 9.2, -9.3, 9.5, -7.1, 6.8, .5, 12.1, 1.9, 13.1, 11.1, 13.6, 13.1, 12.8, 15, 11.9, 15, -2]; add(slab(deck, D, .45, WHITE)); const yard = [15, -1, 15, 11.9, 20.1, 9.4, 21.5, 12.3, 27.2, 12.6, 27.6, 1, 16.4, -1.2]; add(slab(yard, D, .3, '#d8d3c6'));
    const cl = (p, stop) => add(wall(p, (x, z) => land(x, z) - .6, () => D, .3, '#ffffff', { cell: stone, stop })); cl([15, -1, 15, 11.9, 20.1, 9.4, 21.5, 12.3, 27.2, 12.6, 27.6, 1, 16.4, -1.2], false); const ring = (p, o = {}) => add(wall(p, () => D - .1, () => D + .5, .2, WHITE, { stop: false, ...o })); ring([-13.4, -2, -15.6, 9.2, -9.3, 9.5, -7.1, 6.8, .5, 12.1, 1.9, 13.1, 11.1, 13.6, 13.1, 12.8]); ring([20.97, 11.2, 21.5, 12.3, 27.2, 12.6, 27.6, 1, 16.4, -1.2]);
    const rail = (p) => { for (let i = 0; i + 3 < p.length; i += 2) { const [a, b, c, d] = p.slice(i, i + 4), l = hypot(c - a, d - b); add(cutPlate(bars, l, .5, (a + c) / 2, D + .74, (b + d) / 2, -atan2(d - b, c - a), '#c9cdcd')); } }; rail([-15.6, 9.2, -9.3, 9.5, -7.1, 6.8, .5, 12.1, 1.9, 13.1, 11.1, 13.6, 13.1, 12.8]); rail([20.97, 11.2, 21.5, 12.3, 27.2, 12.6, 27.6, 1]);
    // Terrace, yard and side stair are open to the scooter (floors in plan.js). Stops are flat, the same for both levels: the deck's edge stops below as well, so the lower hall behind the columns stays shut.
    const edge = (...p) => { for (let i = 0; i + 3 < p.length; i += 2) { const [a, b, c, d] = p.slice(i, i + 4), l = hypot(c - a, d - b), x = (d - b) / l * .1, z = (a - c) / l * .1; K.wall([a + x, b + z, c + x, d + z, c - x, d - z, a - x, b - z]); } };
    edge(-13, -2, -13.4, -2, -15.6, 9.2, -9.3, 9.5, -7.1, 6.8, .5, 12.1, 1.9, 13.1, 11.1, 13.6, 13.1, 12.8, 15, 11.9, 18.6, 10.15, 18.6, 13.55, 12.2, 13.55); edge(20.97, 11.2, 21.5, 12.3, 27.2, 12.6, 27.6, 1, 16, -1.2); edge(11.3, 15.75, 21.4, 15.75, 21.4, 11.6);
    ring([13.1, 12.8, 15, 11.9, 18.6, 10.15, 18.6, 13.6], { cap: undefined }); add(slab([18.5, 10.1, 18.5, 11.1, 21.1, 11.1, 20.1, 9.3], D, .3, '#d8d3c6'));   // guessed: parapet and joint between landing and yard
    // lower hall: floor, back wall with dark doors, columns
    add(box(30.6, 1.6, 16, -.3, F - 1.6, 6.6, '#cbbfb0'), box(30, 3.6, .3, -.2, F, 3.4, WHITE), box(.3, 3.6, 12, -15.2, F, 3.4, WHITE)); for (const x of [-11.4, -6, 0, 5.6, 11]) add(plate(dark, 2.4, 2.8, x, F + 1.4, 3.57, 0, { glow: .25 })); for (const [x, z] of [[-14.4, 8.4], [-9.6, 8.6], [-6.6, 6.4], [-2.6, 9], [1.6, 11.8], [6.4, 12.4], [10.8, 12.6]]) { add(box(.42, 3.5, .42, x, F, z, WHITE), box(.46, .9, .46, x, F, z, '#c9aa9c')); } for (const x of [-10, -3, 4, 11]) add(box(1.3, .06, .25, x, D - .5, 7, '#ffffff', { glow: 1, fine: true }));
    // stair along the front up to the terrace
    const n = 22, x0 = 11.6, x1 = 19, h = (D - F) / n; for (let i = 0; i < n; i++) add(box((x1 - x0) / n + .02, h * (i + 1) + 1.2, 1.9, mix(x0, x1, (i + .5) / n), F - 1.2, 14.6, i & 1 ? '#c4bfb2' : '#d2cdc0')); const st = z => add(M(skin((u, v) => { const x = mix(x0 - .3, x1, u); return [x, mix(F, D, u) + mix(-.4, 1, v), z]; }, 1, 1, 6, 1), WHITE), M(skin((u, v) => { const x = mix(x1, x0 - .3, u); return [x, mix(D, F, u) + mix(-.4, 1, v), z - .22]; }, 1, 1, 6, 1), WHITE), M(skin((u, v) => { const x = mix(x0 - .3, x1, u); return [x, mix(F, D, u) + 1, mix(z, z - .22, v)]; }, 1, 1, 6, 1), WHITE)); st(15.7); for (const q of [0, 1]) add(M(skin((u, v) => { const w = q ? u : 1 - u; return [mix(x0 + .6, x1, w), mix(F + .3, D, w) + mix(-.3, .9, v), 13.62]; }, 1, 1), WHITE)); add(box(2.6, D + 2.4, 4.6, 20, -2.4, 13.3, '#b5b2ab'), box(2.7, .1, 4.7, 20, D - .06, 13.3, '#d8d3c6'), box(.22, 1, 4.6, 21.3, D, 13.3, WHITE), box(2.6, 1, .22, 20, D, 15.5, WHITE)); }

  // ================================================================ 6. forecourt, broad steps, lawns
  const sheet = (x0, z0, x1, z1, a, b, cell, y) => add(M(skin((u, v) => { const x = mix(x0, x1, u), z = mix(z1, z0, v); return [x, y ?? land(x, z) + .07, z]; }, a, b, 2, 2), '#ffffff', { cell })); for (let i = 0; i < 2; i++) sheet(-15.6 + i * 15.3, 3.6, -.3 + i * 15.3, 14.6, 4, 3, tiles, F + .02);
  { const n = 17, z0 = 14.6, dz = .6, y1 = land(4, z0 + n * dz) + .06, h = (F - y1) / n; for (let i = 0; i < n; i++) { const z = z0 + (i + .5) * dz, l = mix(-7.6, -5.2, clamp((z - 9) / 7)), r = mix(11.3, 15.2, clamp((z - 16) / 2)); const g = new THREE.BoxGeometry(r - l, h + 1.2, dz + .02), I = g.index.array; g.setIndex([...I.slice(0, 18), ...I.slice(24, 30)]); const m = M(g, i & 1 ? '#c9bfa8' : '#d8cfb9'); m.position.set((l + r) / 2, F - i * h - .6 + h / 2, z); add(m); } }   // no undersides and backs
  sheet(-17, 25, 4, 47, 5, 5, tar); sheet(4, 25, 26, 47, 5, 5, tar);
  const green = (a, b, c, d) => { const y = (x, z) => land(x, z) + .42; add(M(skin((u, v) => { const x = mix(mix(a[0], b[0], u), mix(d[0], c[0], u), v), z = mix(mix(a[1], b[1], u), mix(d[1], c[1], u), v); return [x, y(x, z), z]; }, 2, 2, 4, 4), '#ffffff', { cell: lawn })); const p = [...a, ...b, ...c, ...d, ...a]; add(wall(p, (x, z) => land(x, z) - .5, (x, z) => y(x, z) + .42, .55, '#4a7a2c')); }; green([-17, 23.6], [-5.9, 24.2], [-5, 15.4], [-16.6, 14.8]); green([15.3, 25.2], [26, 25.8], [26.6, 13.4], [15.6, 16.4]); add(wall([26.9, 12.8, 26.7, 26.6, 15, 26], (x, z) => land(x, z) - .5, (x, z) => land(x, z) + .85, .4, '#ffffff', { cell: stone, cap: '#4a7a2c', capH: .3, over: .1 }));

  // ================================================================ 7. palms, araucaria, frangipani, shrubs, lamps
  const palm = (x, z, h, l = 2.7) => { const y = land(x, z), a = R() * 6, b = [x + sin(a) * .4, y + h, z + cos(a) * .4]; add(stick([x, y, z], b, .17, .12, '#a59a86', 6)); for (let i = 0; i < 10; i++) { const t = i * TAU / 10 + a, e = i & 1 ? .75 : .35; add(M(skin((u, v) => { const r = u * l, s = (v - .5) * .95; return [b[0] + cos(t) * r - sin(t) * s, b[1] + e * r - .36 * r * r * (e > .5 ? 1.1 : 1), b[2] + sin(t) * r + cos(t) * s]; }, 1, 1, 4, 1), i & 1 ? '#5d9438' : '#6fa83f', { cell: leaf, kind: 'cut' })); } K.post(x, z, .3); };
  palm(17.4, 20.5, 4.6); palm(19, 18.6, 5.2); palm(23.4, 16.8, 5); palm(24.6, 18.8, 4.4); palm(-8, 20, 4.8); palm(-13.5, 18.4, 5.2);
  const fir = (x, z, h) => { const y = land(x, z); add(stick([x, y, z], [x, y + h, z], .12, .03, '#6b5a44', 5)); for (let i = 0; i < 9; i++) add(put(M(new THREE.ConeGeometry((1 - i / 10) * h * .2, .75, 9, 1, true), i & 1 ? '#3f6b35' : '#4d7c3f'), x, y + h * (.2 + i * .092), z)); K.post(x, z, .35); }; fir(13.8, 17.8, 7); fir(-6.4, 15.6, 6);
  { const x = 22.5, z = 23, y = land(x, z) + .4, t = []; for (let i = 0; i < 7; i++) { const a = i * TAU / 7, p = [x + cos(a) * .7, y + 1.6 + (i & 1) * .3, z + sin(a) * .7], q = [x + cos(a) * 1.9, y + 2.9 + (i % 3) * .4, z + sin(a) * 1.9]; t.push(stick([x, y + .7, z], p, .13, .09, '#8d7a68', 5), stick(p, q, .09, .05, '#8d7a68', 4), tuft(...q, .55, '#5f9a3a'), ...[0, 1, 2].map(j => tuft(q[0] + cos(j * 2.1 + i) * .5, q[1] + .3 + j * .12, q[2] + sin(j * 2.1 + i) * .5, .24, '#cf3a34', {}, 2))); } add(stick([x, y - .4, z], [x, y + .8, z], .2, .15, '#8d7a68', 6), t); }
  for (const [x, z] of [[-9.8, 10.4], [2.6, 14], [-4.6, 9.6]]) add(pot(x, F, z, .34, '#a8452f', '#5d9a45'));
  for (const [x, z] of [[-17, 30], [25.8, 31]]) { const y = land(x, z); add(stick([x, y, z], [x, y + 5, z], .07, .05, '#2c2f31', 5), box(1.5, .05, .06, x, y + 4.5, z, '#2c2f31')); for (const u of [-.7, 0, .7]) add(put(M(new THREE.IcosahedronGeometry(.2, 1), '#fff2cf', { glow: 1 }), x + u, y + (u ? 4.8 : 5.2), z)); K.post(x, z, .2); }
  // 9532990243395221, 571082538946072, 1526396894691627.
  // Bia xám lệch phải trục nhà thờ, hai dải gạch kính.
  const zGate = 63, granite = '#b7b6b2', ink = '#454447';
  const gateBars = paint(128,128,g=>{
    g.fillStyle='#232426';
    for(let i=2;i<128;i+=8) g.fillRect(i,0,2,128);
    for(const j of [5,20,103,121]) g.fillRect(0,j,128,4);
  });
  for (const [l,r] of [[-10,0],[7,10],[16,24]]) {
    const y = land((l+r)/2,zGate);
    add(box(r-l,1,.32,(l+r)/2,y-.48,zGate,granite));
    for(let x=l;x<r;x+=2) {
      const w = min(2,r-x);
      add(plate(gateBars,w,1.95,x+w/2,y+1.46,zGate,0,{kind:'cut'}));
    }
    K.wall([l,zGate-.16,r,zGate-.16,r,zGate+.16,l,zGate+.16]);
  }
  for(const x of [0,7,10,16,24]) {
    const y=land(x,zGate);
    add(box(.62,3.12,.65,x,y-.36,zGate,granite),box(.7,.14,.73,x,y+2.76,zGate,SHADE));
    K.post(x,zGate,.34);
  }
  {
    const y=land(13,zGate), blocks=paint(80,160,g=>{
      g.fillStyle='#a4a7a7'; g.fillRect(-2,-2,84,164);
      g.fillStyle='#dce3e4';
      for(let i=0;i<4;i++) for(let j=0;j<8;j++) g.fillRect(i*20+1,j*20+1,17,17);
    });
    add(box(6,3,.45,13,y-.55,zGate,granite));
    for(const s of [-1,1]) {
      add(plate(blocks,1,1.94,13+s*2.35,y+1.46,zGate+.24));
      add(stick([13,y+3.15,zGate],[13+s*2.1,y+2.42,zGate],.16,.16,SHADE,4));
    }
    add(box(3.45,.44,.4,13,y+2.44,zGate,granite));
    for(const [word,w,h,b] of [['GIÁO XỨ',1.52,.4,2.12],['BẾN ĐÁ',3.36,.94,1.32]])
      add(plate(kit.sign(word,{w:384,h:96,bg:granite,fg:ink}),w,h,13,y+b,zGate+.25));
    K.wall([10,62.7,16,62.7,16,63.3,10,63.3]);
  }
  return root;
};
