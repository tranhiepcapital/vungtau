// Tượng đài Dầu khí in the park at Ẹo Ông Từ.
// Sources: baobariavungtau.com.vn 8.2024 (drone picture of the new place, linked from OSM), petrovietnam.petrotimes.vn 716392 (night pictures, 30 m mound, raised 3.4 m), vietnamnet.vn 2217969 (24.5 m, concrete flame
// 7.3 m, bows of the ship Mikhail Mirchin, 150 blocks of granite), laodong.vn 1270419 and khainamtransport.com (close pictures before the move).
// Seen: four bows on stepped plinths in a round blue pool, block, flaring block with bronze reliefs, shaft with drop, yellow flame and five squares, lattice neck, flame of two tall and two short blades, red at night; the round
// lawn in two rings with stairs on four sides; the pale square, planters, grove to the north with orange play frames, two rows of trees, bed at the crossing, and the pylon over the road.
// Guessed: heights read off pictures (±0.5 m), what the reliefs on the two far sides show, kinds and exact spots of trees.
// ---- small tools: solids, a floor laid over the ground, trees
const { PI, cos, sin, hypot, min, max, floor, abs, atan2, sqrt } = Math;
const tools = kit => {
  const { THREE: T, mesh, land } = kit, V = (...a) => new T.Vector3(...a), up = V(0, 1, 0), R = kit.random;
  const grp = (p, x = 0, y = 0, z = 0, t = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = t; p?.add(g); return g; };
  const box = (p, w, h, d, x, y, z, c, o, t = 0) => { const m = mesh(new T.BoxGeometry(w, h, d), c, o); m.position.set(x, y + h / 2, z); m.rotation.y = t; p.add(m); return m; };      // y: underside
  const cyl = (p, r0, r1, h, x, y, z, c, o, n = 12) => { const m = mesh(new T.CylinderGeometry(r1, r0, h, n, 1, false), c, o); m.position.set(x, y + h / 2, z); p.add(m); return m; };
  const bar = (p, a, b, r, c, o, n = 5) => { const A = V(...a), B = V(...b), m = mesh(new T.CylinderGeometry(r, r, A.distanceTo(B), n, 1, true), c, o); m.position.copy(A).lerp(B, .5); m.quaternion.setFromUnitVectors(up, B.sub(A).normalize()); p.add(m); return m; };
  const geo = (P, I, U) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P.flat(), 3)); if (U) g.setAttribute('uv', new T.Float32BufferAttribute(U.flat(), 2)); g.setIndex(I); const f = g.toNonIndexed(); f.computeVertexNormals(); return f; };
  const extrude = (p, pts, d, c, o, holes = []) => { const s = new T.Shape(pts.map(q => new T.Vector2(...q))); for (const h of holes) s.holes.push(new T.Path(h.map(q => new T.Vector2(...q)))); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), u = g.attributes.uv; g.computeBoundingBox(); const { min: a, max: b } = g.boundingBox, q = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, (q.getX(i) - a.x) / (b.x - a.x), (q.getY(i) - a.y) / (b.y - a.y)); const m = mesh(g, c, o); p.add(m); return m; };
  const face = (p, w, h, x, y, z, t, c, o) => { const m = mesh(new T.PlaneGeometry(w, h), c, o); m.position.set(x, y, z); m.rotation.y = t; p.add(m); return m; };      // y: middle
  const area = r => { let a = 0; for (let i = 0; i < r.length; i++) { const [x, z] = r[i], [u, v] = r[(i + 1) % r.length]; a += x * v - u * z; } return a; };
  const pairs = f => Array.from({ length: f.length / 2 }, (_, i) => [f[i * 2], f[i * 2 + 1]]);
  // ring [[x, z]..] cut into squares of s metres, each carrying the picture `cell`, `dy` above the ground (or level at height dy)
  function floorOf(p, ring, dy, s, c, o, level) {
    let [a, b, q, w] = [1e9, -1e9, 1e9, -1e9]; for (const [x, z] of ring) { a = min(a, x); b = max(b, x); q = min(q, z); w = max(w, z); }
    const ox = -((kit.site.at[0] + 3839.777) % 10), oz = -((kit.site.at[1] + 9730.906) % 10), P = [], U = [], I = [];
    const cut = (l, k, v, g) => { const out = []; l.forEach((e, i) => { const n = l[(i + 1) % l.length], x = g * (e[k] - v) >= 0, y = g * (n[k] - v) >= 0; if (x) out.push(e); if (x !== y) { const t = (v - e[k]) / (n[k] - e[k]); out.push([e[0] + (n[0] - e[0]) * t, e[1] + (n[1] - e[1]) * t]); } }); return out; };
    for (let i = floor((a - ox) / s); i * s + ox < b; i++) for (let j = floor((q - oz) / s); j * s + oz < w; j++) {
      const x = i * s + ox, z = j * s + oz; let l = ring; for (const [k, v, g] of [[0, x, 1], [0, x + s, -1], [1, z, 1], [1, z + s, -1]]) { l = cut(l, k, v, g); if (l.length < 3) break; } if (l.length < 3) continue;
      const v = l.map(e => new T.Vector2(e[0], e[1])), n = P.length; for (const e of l) { P.push([e[0], (level ? 0 : land(...e)) + dy, e[1]]); U.push([(e[0] - x) / s, (e[1] - z) / s]); }
      for (const [d, e, f] of T.ShapeUtils.triangulateShape(v, [])) { const s2 = (v[e].x - v[d].x) * (v[f].y - v[d].y) - (v[f].x - v[d].x) * (v[e].y - v[d].y); if (s2 > 0) I.push(n + d, n + f, n + e); else I.push(n + d, n + e, n + f); }
    }
    const m = mesh(geo(P, I, U), c, o); p.add(m); return m;
  }
  // a kerb or low wall along a line of points
  function kerb(p, pts, w, h, c, o, close = true, sink = .3) { const n = pts.length; for (let i = 0; i < (close ? n : n - 1); i++) { const [x, z] = pts[i], [u, v] = pts[(i + 1) % n], l = hypot(u - x, v - z); if (l < .05) continue; const y = min(land(x, z), land(u, v)); box(p, l + w * .8, h + sink, w, (x + u) / 2, y - sink, (z + v) / 2, c, o, -atan2(v - z, u - x)); } }
  // foliage: pictures of leaves on cards round a few clumps, lit as a ball
  const leafCell = (cols, n = 380, s = 10, N = 200) => kit.paint(N, N, g => { for (let i = 0; i < n; i++) { const a = R() * 7, q = sqrt(R()) * N * .43 * (.72 + .28 * sin(a * 5 + 1)), x = N / 2 + cos(a) * q, y = N / 2 + sin(a) * q, l = s * (.7 + R() * .6); g.save(); g.translate(x, y); g.rotate(R() * 7); g.fillStyle = cols[min(floor((i / n) * cols.length * .75 + R() * cols.length * .4), cols.length - 1)]; g.beginPath(); g.ellipse(0, 0, l, l * .45, 0, 0, 7); g.fill(); g.restore(); } });
  function tree(p, x, z, h, o = {}) {
    const { cell, w = h * .5, low = .38, cards = 58, bark = '#6d6153', tint = '#ffffff', y = land(x, z), stop = true, lean = .04 } = o, P = [], N = [], U = [], C = [], I = [], cy = y + h * (1 + low) / 2, ry = h * (1 - low) / 2, dx = (R() - .5) * h * lean, dz = (R() - .5) * h * lean;
    const top = [x + dx, y + h * (low + .28), z + dz], r = h * .016 + .05; { const m = mesh(new T.CylinderGeometry(r * .55, r * 1.25, h * (low + .3), 6, 1, true), bark); m.position.set(x + dx / 2, y + h * (low + .3) / 2 - .1, z + dz / 2); m.rotation.set(dz / h * 1.4, 0, -dx / h * 1.4); p.add(m); }
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + R(); bar(p, [x + dx * .7, y + h * (low - .04 + R() * .12), z + dz * .7], [x + dx + cos(a) * w * .5, y + h * (low + .22 + R() * .16), z + dz + sin(a) * w * .5], r * .38, bark, {}, 4); }
    const c = new T.Color(), m4 = new T.Matrix4(), q = new T.Quaternion(), a = V(), n = V();
    for (let i = 0; i < cards; i++) {
      const f = (i + .5) / cards, v = 1 - 2 * f, s = sqrt(1 - v * v), t = i * 2.4 + R() * .5, k = .5 + R() * .42, px = cos(t) * s * k * w, py = v * k * ry, pz = sin(t) * s * k * w, size = w * (.44 + R() * .22); n.set(px / w, py / ry + .35, pz / w).normalize();
      a.set(cos(t) * s + (R() - .5), v * .8 + .3 + (R() - .5), sin(t) * s + (R() - .5)).normalize(); q.setFromUnitVectors(V(0, 0, 1), a).multiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), R() * 6)); m4.makeRotationFromQuaternion(q);
      const b = P.length; c.setScalar(.62 + .38 * (v * .5 + .5) + (R() - .5) * .16); for (const [e, g] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { a.set(e * size / 2, g * size / 2, 0).applyMatrix4(m4); P.push([x + dx + px + a.x, cy + py + a.y * .85, z + dz + pz + a.z]); N.push([n.x, n.y, n.z]); U.push([(e + 1) / 2, (g + 1) / 2]); C.push([c.r, c.g, c.b]); } I.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const g = new T.BufferGeometry(); for (const [k, d, s] of [['position', P, 3], ['normal', N, 3], ['uv', U, 2], ['color', C, 3]]) g.setAttribute(k, new T.Float32BufferAttribute(d.flat(), s)); g.setIndex(I); p.add(mesh(g, tint, { kind: 'cut', cell })); if (stop) kit.post(x, z, r + .25);
  }
  return { T, V, R, grp, box, cyl, bar, geo, extrude, face, area, pairs, floorOf, kerb, leafCell, tree };
};

export default kit => {
  const { T, V, R, grp, box, cyl, bar, geo, extrude, face, pairs, floorOf, kerb, leafCell, tree } = tools(kit), { mesh, land } = kit, [X, Z] = kit.site.at, root = new T.Group(), loc = f => pairs(f).map(([x, z]) => [x - X, z - Z]);
  const speck = (g, w, h, base, n, cols) => { g.fillStyle = base; g.fillRect(-4, -4, w + 8, h + 8); for (let i = 0; i < n; i++) { g.fillStyle = cols[floor(R() * cols.length)]; g.fillRect(R() * w, R() * h, 1 + R() * 2.4, 1 + R() * 2); } };
  const granite = kit.paint(256, 256, (g, w, h) => { speck(g, w, h, '#c9c6bf', 5200, ['#b5b2ab', '#d6d3cc', '#a9a69f', '#dedbd4']); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${R() < .6 ? '70,68,62' : '230,228,220'},${.03 + R() * .05})`; g.fillRect(R() * w, R() * h * .6, 3 + R() * 9, h); } });
  const tile = kit.paint(256, 256, (g, w, h) => { speck(g, w, h, '#c3c7ca', 3200, ['#b7bcc0', '#ced1d3', '#adb2b7']); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = `rgba(${R() < .5 ? '80,90,100' : '240,240,240'},${R() * .1})`; g.fillRect(i * 32, j * 32, 32, 32); } g.strokeStyle = 'rgba(90,96,100,.55)'; g.lineWidth = 1.2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } });
  const rose = kit.paint(128, 128, (g, w, h) => { speck(g, w, h, '#c39a92', 900, ['#b88d85', '#cfa9a1', '#a97f78']); g.strokeStyle = 'rgba(100,70,66,.5)'; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, h); g.moveTo(0, i * 16); g.lineTo(w, i * 16); g.stroke(); } });
  const lawn = kit.paint(256, 256, (g, w, h) => speck(g, w, h, '#6f9a35', 9000, ['#5f8a2b', '#7fae3f', '#527a26', '#8dbb4a', '#6a9432'])), soil = kit.paint(200, 200, (g, w, h) => { speck(g, w, h, '#8a5c41', 3600, ['#7a4f37', '#9a6b4d', '#6b442f', '#a5785a']); for (let i = 0; i < 120; i++) { g.fillStyle = ['#7d7a3a', '#a4783a', '#5f7a35'][i % 3]; g.fillRect(R() * w, R() * h, 4, 2); } });
  const G = { cell: granite }, GF = { cell: granite, fine: true }, stone = '#d9d5cc', pale = '#e6e0d6', dark = '#77766f';
  const leaves = leafCell(['#2a4519', '#33531e', '#3f6526', '#4b752c', '#5a8434', '#6f9a42']), leaves2 = leafCell(['#38551f', '#466726', '#56792c', '#688a35', '#83993f'], 460, 8), bush = leafCell(['#3a5f22', '#4f7d2c', '#6a983a', '#88b04a'], 520, 7);

  // the square
  const plaza = loc(kit.site.plaza), grove = loc(kit.site.grove); floorOf(root, plaza, .13, 5, '#ffffff', { cell: tile, glow: .16 }); floorOf(root, grove, .1, 5, '#ffffff', { cell: soil });
  // rose paving along the roads, drawn as a band just inside the edge
  { const e = plaza.slice(6, 16).concat(plaza.slice(16, 18)), n = e.map(([x, z]) => { const l = hypot(x, z); return [x - x / l * 3.4, z - z / l * 3.4]; }); floorOf(root, [...e, ...n.reverse()], .17, 5, '#ffffff', { cell: rose }); }
  // bed at the crossing
  { const b = [[23.8, -13.5], [27, -10.6], [28.4, -3], [28.2, 4.6], [27.2, 6.6], [25.4, 1], [24.4, -6]]; floorOf(root, b, .3, 5, '#ffffff', { cell: soil }); kerb(root, b, .16, .36, '#c9b9ad', G); for (let i = 0; i < 26; i++) { const t = R(), x = 25.2 + 1.9 * sin(t * PI) + R() * .8, z = -11.5 + t * 16; tuft(x, z, .55 + R() * .3, i % 3 ? '#ffffff' : '#e8789a'); } }
  function tuft(x, z, s, c = '#ffffff', y = land(x, z) + .1) { for (let k = 0; k < 3; k++) { const m = mesh(new T.PlaneGeometry(s * 1.7, s * 1.5), c, { kind: 'cut', cell: bush, fine: true }); m.position.set(x, y + s * .55, z); m.rotation.y = k * 1.05 + R(); root.add(m); } }

  // ---- the monument: +z looks down the main stairs (south-west)
  const M = grp(root, 0, 0, 0, -.663), top = 3.4, prof = [[15.2, -.4], [15.2, .34], [14.95, .34], [14.95, .22], [12.95, 1.5], [12.95, 1.72], [12.7, 1.72], [12.7, 1.66], [11.95, 1.68], [11.95, 1.86], [11.75, 1.86], [11.75, 1.8], [10.55, 2.98], [10.55, 3.46], [10.3, 3.46], [10.3, top], [8.75, top], [8.75, 3.5], [8.45, 3.5], [8.45, 3.02]];
  const band = (a, b, c, o, seg = 96) => { const m = mesh(new T.LatheGeometry(prof.slice(a, b + 1).map(([r, y]) => new T.Vector2(r, y)), seg).toNonIndexed(), c, o); m.geometry.computeVertexNormals(); const n = m.geometry.attributes.normal; if (n.getY(0) + n.getX(0) * 0 < -.01) throw new Error('lathe'); M.add(m); };
  const around = (r0, y0, r1, y1, c, o, turns = 24) => { const P = [], U = [], I = []; for (let i = 0; i < turns * 4; i++) { const a = i / turns / 4 * 2 * PI, b = (i + 1) / turns / 4 * 2 * PI, n = P.length, u = i % 4 / 4; P.push([cos(a) * r0, y0, sin(a) * r0], [cos(b) * r0, y0, sin(b) * r0], [cos(b) * r1, y1, sin(b) * r1], [cos(a) * r1, y1, sin(a) * r1]); U.push([u, 0], [u + .25, 0], [u + .25, .5], [u, .5]); I.push(n, n + 2, n + 1, n, n + 3, n + 2); } M.add(mesh(geo(P, I, U), c, o)); };
  for (let i = 0; i < prof.length - 1; i++) { const [a, b] = prof[i], [c, d] = prof[i + 1], g = i === 3 || i === 11; around(a, b, c, d, g ? '#ffffff' : pale, { cell: g ? lawn : granite, glow: i === 15 ? .16 : 0 }); }
  around(8.45, 3.08, 6.2, 3.08, '#3f9fd6', { kind: 'gloss', glow: .3 }); around(6.45, 3.0, 6.4, 3.28, stone, G); around(6.4, 3.28, 0, 3.28, stone, G);
  for (let k = 0; k < 4; k++) {                                                                  // stairs on four sides, 16 steps
    const g = grp(M, 0, 0, 0, k * PI / 2), n = 16, r0 = 15.45, r1 = 10.3, w = k ? 2.5 : 3; for (let i = 0; i < n; i++) { const a = r0 - (r0 - r1) * i / n, y = .13 + (top - .13) * (i + 1) / n; box(g, w, .19 + .25, a - r1 + .3, 0, y - .44, (a + r1) / 2 - .15, i % 2 ? '#dedad1' : '#d3cfc6', G); }
    for (const s of [-1, 1]) { const m = extrude(g, [[r1 - .1, top + .16], [r1 - .1, top - .8], [r0 + .15, -.3], [r0 + .15, .45]], .34, pale, G); m.rotation.y = -PI / 2; m.position.set(s * (w / 2 + .17) + .17, 0, 0); if (!k) for (const [r, y] of [[r1 + .4, 3.35], [r1 + 2.9, 1.8]]) { cyl(g, .07, .07, 1, s * (w / 2 + .17), y, r, '#2a2a2c', { fine: true }, 6); box(g, .16, .12, .2, s * (w / 2 + .17), y + .98, r, '#2a2a2c', { fine: true }); } }
  }
  // four bows: half breadth, sheer and rake over the distance from the middle
  const S = [[2.2, 2.2, 1.2], [3.2, 2.35, 1.2], [4.2, 2.36, 1.24], [5.0, 2.25, 1.4], [5.25, 2.2, 1.5], [5.32, 2.18, 1.72], [6.0, 1.95, 2.0], [6.7, 1.62, 2.4], [7.4, 1.18, 2.78], [8.0, .7, 2.98], [8.35, .36, 3.04], [8.5, 0, 3.05]], rake = s => s - max(s - 3.4, 0) ** 1.6 * .105;
  for (let k = 0; k < 4; k++) {
    const g = grp(M, 0, 3.28, 0, PI / 4 + k * PI / 2), P = [], I = [], U = [], q = (a, b, c, d, u) => { const n = P.length; P.push(a, b, c, d); U.push([u, 0], [u + .16, 0], [u + .16, .7], [u, .7]); I.push(n, n + 1, n + 2, n, n + 2, n + 3); };
    const base = .62, at = ([s, l, h], e, y) => y ? [e * l, base + h, s] : [e * l * .86, base, rake(s)], mid = ([s, l, h], e) => { const t = .45; return [e * l * (.86 + .14 * t * t), base + h * t, rake(s) + (s - rake(s)) * t * t]; };
    for (let i = 0; i < S.length - 1; i++) { const a = S[i], b = S[i + 1], u = i % 6 / 7; for (const e of [1, -1]) { const o = (p, r, s, t) => e > 0 ? q(p, r, s, t, u) : q(r, p, t, s, u); o(at(b, e, 0), at(a, e, 0), mid(a, e), mid(b, e)); o(mid(b, e), mid(a, e), at(a, e, 1), at(b, e, 1)); } q(at(a, -1, 1), at(b, -1, 1).map((v, j) => j ? v : v), at(b, 1, 1), at(a, 1, 1), u); }
    // deck runs from edge to edge: turn it upwards
    g.add(mesh(geo(P, I.map((v, i) => v), U), stone, { cell: granite, glow: .5 }));
    for (const e of [1, -1]) { const m = mesh(new T.TorusGeometry(.17, .035, 5, 14), '#8d8a83', { fine: true }); m.position.set(e * 1.13, base + 2.2, 7.18); m.rotation.y = e * 1.02; m.rotation.x = .1; g.add(m); }
    for (const [y, h, f] of [[0, .16, 1.09], [.16, .12, .99], [.28, .16, 1.05], [.44, .18, .97]]) { const o = [...S.map(([s, l]) => [l * f * .93, rake(s) * f]), ...S.slice(0, -1).reverse().map(([s, l]) => [-l * f * .93, rake(s) * f])], m = extrude(g, o.map(([x, s]) => [x, -s]), h, f > 1 ? pale : dark, { cell: granite, glow: f > 1 ? .2 : 0 }); m.rotation.x = -PI / 2; m.position.y = y; }
  }
  const taper = (y, h, a, b, c, o, ch = 0) => { const n = ch ? 8 : 4, ring = (s, y) => ch ? [[s - ch, s], [s, s - ch], [s, ch - s], [s - ch, -s], [ch - s, -s], [-s, ch - s], [-s, s - ch], [ch - s, s]].map(([x, z]) => [x, y, z]) : [[s, s], [s, -s], [-s, -s], [-s, s]].map(([x, z]) => [x, y, z]), P = [], U = [], I = []; const A = ring(a, y), B = ring(b, y + h); for (let i = 0; i < n; i++) { const j = (i + 1) % n, k = P.length; P.push(A[i], A[j], B[j], B[i]); U.push([0, 0], [1, 0], [1, 1], [0, 1]); I.push(k, k + 1, k + 2, k, k + 2, k + 3); } const k = P.length; for (const v of B) { P.push(v); U.push([.5, .5]); } for (let i = 1; i < n - 1; i++) I.push(k, k + i, k + i + 1); M.add(mesh(geo(P, I, U), c, o)); };
  taper(3.28, 2.85, 2.12, 2.08, stone, { cell: granite, glow: .3 }); taper(6.13, .5, 1.66, 1.66, '#c6c2b9', { cell: granite, glow: .3 }); taper(6.6, .16, 1.78, 1.86, stone, G); taper(6.76, 3.4, 1.72, 2.36, stone, { cell: granite, glow: .5 });
  // bronze reliefs: painted ground with raised shapes, leaning with the block
  const bronze = kit.paint(512, 320, (g, w, h) => { speck(g, w, h, '#b09a72', 5200, ['#97845f', '#c0ab82', '#9c9474', '#c7a878']); g.strokeStyle = 'rgba(80,66,40,.6)'; g.lineWidth = 3; for (let i = 0; i < 34; i++) { g.beginPath(); const y = h - 6 - i * 5; for (let x = 0; x <= w; x += 16) g.lineTo(x, y + sin(x * .05 + i) * 4); if (i < 14) g.stroke(); } });
  const cloud = (x, y, s) => { const l = []; for (let i = 0; i < 36; i++) { const a = i / 36 * 2 * PI, q = 1 - .3 * abs(cos(a * 3.5)); l.push([x + cos(a) * s * (.9 + .2 * q), y + sin(a) * s * .36 * q + s * .1 * sin(x * 9 + cos(a) * 2)]); } return l; };
  for (let k = 0; k < 4; k++) {
    const g = grp(M, 0, 0, 0, k * PI / 2), f = grp(g, 0, 6.76, 1.72), O = { cell: bronze, glow: .55 }, F = { ...O, fine: true }, c = '#d8cbb0', c2 = '#efe2c4'; f.rotation.x = atan2(.64, 3.4);
    extrude(f, [[-1.25, .5], [1.25, .5], [1.5, 1.35], [1.55, 2.2], [1.2, 2.5], [.5, 2.75], [-.4, 2.7], [-1.1, 2.3], [-1.6, 2.4], [-1.5, 1.4]], .06, '#b9ab8e', O);
    for (const [x, y, s] of k % 2 ? [[.7, 2.55, .75], [-.2, 2.75, .5], [.2, 2.3, .55]] : [[-.95, 2.3, .8], [.95, 2.35, .85], [0, 2.8, .7], [-.4, 2.05, .5], [.55, 2.1, .5]]) extrude(f, cloud(x, y, s), .13, c2, F);
    if (k % 2) { extrude(f, [[-1.5, 1.1], [-1.35, 2.1], [-1.05, 2.45], [-.75, 1.9], [-.45, 1.6], [-.1, 1.1]], .12, c, F); extrude(f, [[-1.09, 2.4], [-1.02, 2.4], [-1.02, 2.95], [-.72, 2.98], [-.72, 3.06], [-1.02, 3.05], [-1.02, 3.2], [-1.1, 3.2], [-1.1, 3.05], [-1.4, 3.06], [-1.4, 2.98], [-1.09, 2.95]], .13, c2, F); for (let i = 0; i < 9; i++) { const w = .2 + R() * .2, h = .3 + R() * .75, x = -1.1 + i * .28; extrude(f, [[x, .52], [x + w, .52], [x + w, .52 + h], [x, .52 + h]], .1 + R() * .06, c, F); } }
    else { for (const x of [-.32, .24]) extrude(f, [[x, .7], [x + .09, .7], [x + .05, 2.55], [x + .02, 2.55]], .16, c2, F); for (let i = 0; i < 6; i++) extrude(f, [[-.34, .8 + i * .28], [.34, .8 + i * .28], [.34, .87 + i * .28], [-.34, .87 + i * .28]], .15, c2, F); extrude(f, [[-.75, 1.0], [.75, 1.0], [.85, 1.25], [-.85, 1.25]], .18, c, F); for (let i = 0; i < 13; i++) { const x = -1.2 + i * .19, h = .3 + R() * .35; extrude(f, [[x, .5], [x + .15, .5], [x + .07, .5 + h]], .1, c, F); } }
  }
  // shaft: a core with four plates, a drop cut into each
  const H = 7.5, y0 = 10.16, a0 = 1.24, a1 = 1.14, sh = [], drop = []; for (let i = 0; i <= 20; i++) { const t = i / 20 * 2 * PI, y = -cos(t), x = sin(t) * (y > -.2 ? 1 - .62 * ((y + .2) / 1.2) ** 1.25 : 1); drop.push([x * .62, y > 0 ? y * 1.45 : y * .95]); } drop.pop();
  taper(y0, H, a0 - .16, a1 - .16, '#5d5c57', { cell: granite, glow: .35 });
  for (let k = 0; k < 4; k++) {
    const g = grp(M, 0, y0, 0, k * PI / 2), f = grp(g, 0, 0, a0 - .16), W = { cell: granite, glow: .95 }; f.rotation.x = -atan2(.1, H); const ch = .17;
    extrude(f, [[-a0 + ch, 0], [a0 - ch, 0], [a1 - ch, H], [-a1 + ch, H]], .16, '#dcd8cf', W, [drop.map(([x, y]) => [x, y + 2.95])]);
    extrude(f, [[0, 2.15], [.2, 2.35], [.16, 2.6], [.34, 2.75], [.36, 3.05], [.24, 3.3], [.3, 3.62], [.1, 3.42], [.02, 3.1], [.1, 2.8], [-.02, 2.6], [-.1, 2.85], [-.12, 3.05], [-.32, 2.85], [-.3, 2.6], [-.16, 2.4]], .09, '#ffd417', { kind: 'gloss', glow: 1 });
    extrude(f, [[-.82, 1.02], [.82, 1.02], [.8, 1.46], [-.8, 1.46]], .175, '#5a5a56', { glow: .3 }); for (let i = 0; i < 5; i++) box(f, .2, .24, .04, -.6 + i * .3, 1.12, .18, '#cfcbc2', { fine: true, glow: .6 });
    const m = extrude(f, drop.map(([x, y]) => [x * 1.13, y * 1.1 + 2.92]), .19, '#8f8c85', W, [drop.map(([x, y]) => [x, y + 2.95])]); m.position.z = 0;
    for (const y of [2.05 + 3.3, 6.5]) box(f, a0 * 1.7, .025, .012, 0, y, .155, '#96938b', { fine: true });
  }
  { const o = {}; const c = (s, y) => { const h = .17; return [[s - h, y, s - .02], [s - .02, y, s - h]]; }; for (let k = 0; k < 4; k++) { const g = grp(M, 0, 0, 0, k * PI / 2), [a, b] = c(a0, y0), [d, e] = c(a1, y0 + H); g.add(mesh(geo([a, b, e, d], [0, 1, 2, 0, 2, 3], [[0, 0], [.2, 0], [.2, 1], [0, 1]]), '#d3cfc6', { cell: granite, glow: .9 })); } taper(y0 + H - .02, .12, a1 - .03, a1 - .1, '#c9c5bc', G); }
  // lattice neck
  const yn = y0 + H + .1, hn = 1.75; taper(yn, hn, .86, .66, '#4c4a48', { glow: .3 }); taper(yn + hn, .1, .78, .78, '#8a857d', { cell: granite, glow: .4 });
  for (let k = 0; k < 4; k++) { const g = grp(M, 0, yn, 0, k * PI / 2), c = '#96918a', o = { glow: .55 }, w = y => .92 - .2 * y / hn; bar(g, [w(0), 0, w(0)], [w(hn), hn, w(hn)], .1, c, o, 4); for (let i = 0; i < 3; i++) { const a = i * hn / 3, b = (i + 1) * hn / 3; bar(g, [-w(a), a + .06, w(a)], [w(a), a + .06, w(a)], .06, c, o, 4); for (const s of [-1, 1]) bar(g, [s * w(a), a + .1, w(a)], [0, b - .04, w(b)], .055, c, o, 4); } }
  // the flame: tall blades left and right that meet at the tip, short ones in front and behind; inside faces redder
  const yf = yn + hn + .1, blade = (turn, h, w, bow, th, c0, c1) => {
    const g = grp(M, 0, yf, 0, turn), n = 18, P = [], I = [], L = [], J = [], prof = t => { const x = .62 * (1 - t) ** .75 * (1 + bow * sin(PI * min(t * 1.25, 1)) * 1.25) * (t > .999 ? 0 : 1), b = w * (.82 + .3 * sin(PI * min(t * 1.45, 1))) * (t > .62 ? sqrt(max(1 - ((t - .62) / .38) ** 1.7, 0)) : 1), d = th * (1 - t * .75); return [x, b / 2, d]; };
    for (let i = 0; i <= n; i++) { const t = i / n, [x, b, d] = prof(t), y = t * h; P.push([x + d, y, b * .72], [x + d * 1.25, y, 0], [x + d, y, -b * .72], [max(x - .02, 0), y, -b], [max(x - d * .1, 0), y, 0], [max(x - .02, 0), y, b]); }
    for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) { const a = i * 6 + j, b = i * 6 + (j + 1) % 6; (j === 3 || j === 4 ? J : I).push(a, b, b + 6, a, b + 6, a + 6); }
    g.add(mesh(geo(P, I), c0, { glow: .85 }), mesh(geo(P, J), c1, { glow: 1 }));
  };
  for (const t of [0, PI]) { blade(t, 7.3, 1.02, .75, .3, '#cd7f55', '#b03c22'); blade(t + PI / 2, 4.3, .9, .95, .24, '#c4714a', '#a83620'); } cyl(M, .03, .015, .5, 0, yf + 7.2, 0, '#8a8a8a', {}, 5); cyl(M, .5, .3, 1.2, 0, yf, 0, '#a4583a', { glow: .7 }, 8);
  for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const g = grp(M, 0, 3.4, 0, k * PI / 2); box(g, .34, .26, .3, s * 2.1, 0, 9.1, '#33353a', { fine: true }); box(g, .26, .03, .2, s * 2.1, .262, 9.1, '#fff3d8', { fine: true, glow: 1 }); }
  for (let i = 0; i < 22; i++) { const a = i / 22 * 2 * PI + .14, r = i % 2 ? 13.9 : 11.2, y = i % 2 ? .95 : 2.35, c = cos(a - .663 + PI / 4), q = abs((a * 2 / PI) % 1 - .5); if (q > .36) continue; tuft(sin(a - .663) * r, cos(a - .663) * r, .4 + R() * .25, '#ffffff', y); }
  kit.wall(Array.from({ length: 24 }, (_, i) => [cos(i / 24 * 2 * PI) * 15.3, sin(i / 24 * 2 * PI) * 15.3]).flat());

  // ---- trees and planters
  const pit = (x, z, s = 1.7) => { const y = land(x, z) + .13; for (const [a, b, w, d] of [[0, s / 2, s + .2, .2], [0, -s / 2, s + .2, .2], [s / 2, 0, .2, s - .2], [-s / 2, 0, .2, s - .2]]) box(root, w, .4, d, x + a, y - .1, z + b, '#e4e0d8', GF); const m = mesh(new T.PlaneGeometry(s - .2, s - .2), '#ffffff', { cell: soil, fine: true }); m.rotation.x = -PI / 2; m.position.set(x, y + .18, z); root.add(m); };
  for (const [x, z, h] of [[-3.8, -21.4, 0], [3.2, -20.8, 6.5], [15.4, -15.6, 0], [21, -12.6, 5], [-6, -28.4, 8], [.8, -28.6, 9], [7.6, -28, 9.5], [14, -25.8, 9.5], [20, -22.2, 10], [-26, 12, 6], [-8.5, 25.2, 5], [1.5, 23, 4.5]]) { pit(x, z); if (h) tree(root, x, z, h, { cell: leaves2, w: h * .4, low: .45, cards: 34, bark: '#8a7b69' }); else tuft(x, z, .7); }
  for (const [x, z, h] of [[-28.5, 20, 9], [-33, 5, 9.5], [-24, 25.5, 7.5], [-8.5, 30.5, 7.5]]) tree(root, x, z, h, { cell: leaves, w: h * .62, low: .24, cards: 70 });
  { const spots = []; for (let i = 0; i < 400 && spots.length < 34; i++) { const z = -34 - R() * 52, t = (-34 - z) / 52, x = -9 + t * 37 + R() * (36 - 34 * t); if (spots.every(([a, b]) => hypot(a - x, b - z) > 4.6) && !(hypot(x - 11, z + 40) < 6)) spots.push([x, z]); } for (const [x, z] of spots) tree(root, x, z, 11 + R() * 4.5, { cell: R() < .7 ? leaves2 : leaves, w: 5.2 + R() * 1.6, low: .3, cards: 40, bark: '#7a6a58' }); }
  { const o = '#e2622a', y = land(11, -39); for (const [x, z, w] of [[6, -37.6, 3], [11.5, -38.2, 3.4], [16, -37, 2.6]]) { for (const s of [-1, 1]) { bar(root, [x + s * w / 2, y, z - .7], [x + s * w / 2, y + 2.2, z], .05, o, { fine: true }); bar(root, [x + s * w / 2, y, z + .7], [x + s * w / 2, y + 2.2, z], .05, o, { fine: true }); } bar(root, [x - w / 2, y + 2.2, z], [x + w / 2, y + 2.2, z], .05, o, { fine: true }); for (const s of [-.6, .6]) { bar(root, [x + s, y + .6, z], [x + s, y + 2.2, z], .02, '#444444', { fine: true }, 3); box(root, .5, .06, .3, x + s, y + .55, z, o, { fine: true }); } } }
  // lamps of the square
  for (const [x, z] of [[27, 13], [24, -20], [-31, -8], [-15, -24], [-20, 28]]) { const y = land(x, z); cyl(root, .1, .06, 7.5, x, y, z, '#d5d7d8', {}, 7); const a = atan2(-z, -x); for (const s of [-.5, .5]) { bar(root, [x, y + 7.4, z], [x + cos(a + s) * 1.3, y + 7.7, z + sin(a + s) * 1.3], .035, '#d5d7d8'); box(root, .55, .07, .24, x + cos(a + s) * 1.5, y + 7.66, z + sin(a + s) * 1.5, '#f6f1e2', { glow: 1 }, -a - s); } kit.post(x, z, .2); }
  // the pylon on the island across the road; the board there belongs to src/sites/eoongtu
  { const x = 23.2, z = 40.8, y = land(x, z), g = grp(root, x, y, z, .35), W = t => 2.7 * (1 - t) ** 1.25 + .42, h = 31, n = 10, c = '#b8bcbd', o = {}; const p = (i, j) => { const t = i / n, w = W(t), a = [[1, 1], [1, -1], [-1, -1], [-1, 1]][j & 3]; return [a[0] * w, h * (1 - (1 - t) ** 1.2), a[1] * w]; }; for (let j = 0; j < 4; j++) for (let i = 0; i < n; i++) { bar(g, p(i, j), p(i + 1, j), .09, c, o, 4); bar(g, p(i, j), p(i + 1, j + 1), .05, c, o, 3); bar(g, p(i, j + 1), p(i + 1, j), .05, c, o, 3); bar(g, p(i, j), p(i, j + 1), .05, c, o, 3); }
    for (const [yy, w] of [[20.5, 3.6], [24.5, 3], [28.5, 2.5]]) for (const s of [-1, 1]) { bar(g, [0, yy + .8, 0], [s * w, yy, 0], .07, c, o, 4); bar(g, [0, yy - .3, 0], [s * w, yy, 0], .07, c, o, 4); bar(g, [s * w, yy, 0], [s * w, yy - 1.3, 0], .1, '#7c5a45', o, 5); } kit.post(x, z, 2.9); }
  return root;
};
