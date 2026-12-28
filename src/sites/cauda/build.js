// Bến tàu Cầu Đá, 126 Hạ Long: the terminal of the hydrofoils, today the berth of the Côn Đảo ferry and of the pilot boats. x east, z south from (-1250, -232); y = 0 the quay, 2.5 m above the sea.
// Seen in photographs: aerial view from the south-east with the ferry at the pier (sunparadiseland.com, article on the ferry pier), view from Núi Nhỏ (mia.vn 1323), boats and piers of 2024
// (vietnamcoracle.com), the red ferry Thăng Long (tienphong.vn, tuoitre.vn 2026). From them: three groups of silver waves in slices of different height, the big dark glass mouth towards the beach,
// dark glass low in the sides, terrace with dark parasols and a green-roofed kiosk, white and red awnings, the pier under a blue and white roof, blue railings, the long pier with a blue hut,
// Guessed: heights (12 to 14 m, against the cars and the hotel next door), the backs, the letters over the mouth.
// ---- drawing tools (the same block in every landmark of the sea front): triangles are collected and handed to kit.mesh in a few pieces
import { brink } from '../strips.js';
const { sin, cos, PI, hypot, abs, max, min, floor, ceil, round, atan2, sqrt } = Math, lerp = (a, b, t) => a + (b - a) * t;
function tools(kit, turn = 0) {
  const { THREE } = kit, soups = new Map(), tones = new Map(), root = new THREE.Group(), ct = cos(turn), st = sin(turn); root.rotation.y = turn; let zone = 0;
  const tone = h => tones.get(h) ?? (tones.set(h, new THREE.Color(h).toArray()), tones.get(h)), G = (x, z) => kit.land(x * ct + z * st, z * ct - x * st), out = (x, z) => [x * ct + z * st, z * ct - x * st];
  const v3 = (a, b, c) => { const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2], n = [y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2], l = hypot(...n) || 1; return n.map(v => v / l); };
  const fan = (c, hs = []) => { const all = [c, ...hs].flat(); return THREE.ShapeUtils.triangulateShape(c, hs).filter(([i, j, k]) => { const a = all[i], b = all[j], d = all[k]; return abs((b.x - a.x) * (d.y - a.y) - (b.y - a.y) * (d.x - a.x)) > 1e-7; }).map(([i, j, k]) => { const a = all[i], b = all[j], d = all[k]; return (b.x - a.x) * (d.y - a.y) - (b.y - a.y) * (d.x - a.x) > 0 ? [i, j, k] : [i, k, j]; }); };          // triangles, always anticlockwise
  // material: { c colour, kind, glow, fine, cell }; uv in the cell; ns normals per corner (else flat)
  function tri(m, p, uv, ns) {
    const [a, b, c] = p, k = `${m.kind ?? 'matt'}|${m.glow ?? 0}|${m.fine ? 1 : 0}|${zone}`; let s = soups.get(k); if (!s) soups.set(k, s = { m, zone, P: [], N: [], T: [], C: [] });
    const n = ns ? null : v3(a, b, c), t = tone(m.c ?? '#ffffff'), [u0, v0, u1, v1] = m.cell ?? [.5, 0, .5, 0];
    for (let i = 0; i < 3; i++) { s.P.push(...p[i]); s.N.push(...(ns ? ns[i] : n)); s.T.push(u0 + (u1 - u0) * (uv ? uv[i][0] : 0), v0 + (v1 - v0) * (uv ? uv[i][1] : 0)); s.C.push(...t); }
  }
  const UV = [[0, 0], [1, 0], [1, 1], [0, 1]], quad = (m, a, b, c, d, uv = UV, ns) => { tri(m, [a, b, c], [uv[0], uv[1], uv[2]], ns && [ns[0], ns[1], ns[2]]); tri(m, [a, c, d], [uv[0], uv[2], uv[3]], ns && [ns[0], ns[2], ns[3]]); };
  // frame of a wall from p to q (plan points [x, z]): u along it, y up, w out of it. Rings run so that the front (+z) goes left to right.
  const wallOf = (p, q, y = 0) => { const L = hypot(q[0] - p[0], q[1] - p[1]) || 1, dx = (q[0] - p[0]) / L, dz = (q[1] - p[1]) / L, f = (u, h, w = 0) => [p[0] + dx * u - dz * w, y + h, p[1] + dz * u + dx * w]; f.L = L; return f; };
  const spot = (x, z, a = 0, y = 0) => wallOf([x, z], [x + cos(a), z - sin(a)], y);                 // turned by a like rotation.y
  const box = (f, m, u0, u1, y0, y1, w0, w1, faces = 'lrtbf') => {
    if (faces.includes('f')) quad(m, f(u0, y0, w1), f(u1, y0, w1), f(u1, y1, w1), f(u0, y1, w1)); if (faces.includes('k')) quad(m, f(u1, y0, w0), f(u0, y0, w0), f(u0, y1, w0), f(u1, y1, w0));
    if (faces.includes('l')) quad(m, f(u0, y0, w0), f(u0, y0, w1), f(u0, y1, w1), f(u0, y1, w0)); if (faces.includes('r')) quad(m, f(u1, y0, w1), f(u1, y0, w0), f(u1, y1, w0), f(u1, y1, w1));
    if (faces.includes('t')) quad(m, f(u0, y1, w1), f(u1, y1, w1), f(u1, y1, w0), f(u0, y1, w0)); if (faces.includes('b')) quad(m, f(u0, y0, w0), f(u1, y0, w0), f(u1, y0, w1), f(u0, y0, w1));
  };
  const face = (f, m, u0, u1, y0, y1, w = 0, uv) => quad(m, f(u0, y0, w), f(u1, y0, w), f(u1, y1, w), f(u0, y1, w), uv);
  const flat = (m, ring, y, up = true) => { const c = ring.map(([x, z]) => new THREE.Vector2(x, -z)); for (const t of fan(c)) { const p = (up ? t : [t[0], t[2], t[1]]).map(i => [ring[i][0], y, ring[i][1]]); tri(m, p); } };
  // wall u0..u1, y0..y1 with holes; hole: { p: [[u, y] ...] anticlockwise, dep, glass (material), side (material) }
  function holed(f, m, u0, u1, y0, y1, holes) {
    const V = (a, b) => new THREE.Vector2(a, b), c = [V(u0, y0), V(u1, y0), V(u1, y1), V(u0, y1)], hs = holes.map(h => h.p.map(([a, b]) => V(a, b)).reverse()), all = [c, ...hs].flat();
    for (const t of fan(c, hs)) tri(m, t.map(i => f(all[i].x, all[i].y)), t.map(i => [(all[i].x - u0) / (u1 - u0), (all[i].y - y0) / (y1 - y0)]));
    for (const { p, dep = .3, glass, side = m, noSill } of holes) {
      const a = min(...p.map(q => q[0])), b = max(...p.map(q => q[0])), d = min(...p.map(q => q[1])), e = max(...p.map(q => q[1]));
      const plain = { ...side, cell: undefined }; p.forEach((q, i) => { const r = p[(i + 1) % p.length]; if (noSill && q[1] === d && r[1] === d) return; quad(plain, f(q[0], q[1], 0), f(r[0], r[1], 0), f(r[0], r[1], -dep), f(q[0], q[1], -dep)); });
      if (glass) for (const t of fan(p.map(([x, y]) => V(x, y)))) tri(glass, t.map(i => f(p[i][0], p[i][1], -dep)), t.map(i => [(p[i][0] - a) / (b - a), (p[i][1] - d) / (e - d)]));
    }
  }
  const rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], arch = (a, b, c, d, rise = (b - a) / 2, n = 8) => { const r = (b - a) / 2, l = [[a, c], [b, c]]; for (let i = 0; i <= n; i++) { const t = PI * i / n; l.push([(a + b) / 2 + r * cos(t), d + rise * sin(t)]); } return l; };
  // moulding: profile [[out, y] ...] carried along plan points with mitred corners
  function sweep(m, path, prof, closed = false, caps = true) {
    const n = path.length, off = path.map((p, i) => { const a = path[(i - 1 + n) % n], b = path[(i + 1) % n], d1 = i || closed ? [p[0] - a[0], p[1] - a[1]] : null, d2 = i < n - 1 || closed ? [b[0] - p[0], b[1] - p[1]] : null, N = d => { const l = hypot(...d) || 1; return [-d[1] / l, d[0] / l]; };
      const u = N(d1 ?? d2), w = N(d2 ?? d1), k = max(1 + u[0] * w[0] + u[1] * w[1], .3); return [(u[0] + w[0]) / k, (u[1] + w[1]) / k]; });
    const at = (i, [o, y]) => [path[i][0] + off[i][0] * o, y, path[i][1] + off[i][1] * o];
    for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n; for (let k = 0; k + 1 < prof.length; k++) quad(m, at(i, prof[k]), at(j, prof[k]), at(j, prof[k + 1]), at(i, prof[k + 1])); }
    if (!closed && caps) for (const [i, s] of [[0, 1], [n - 1, 0]]) for (let k = 1; k + 1 < prof.length; k++) { const t = [at(i, prof[0]), at(i, prof[k]), at(i, prof[k + 1])]; tri(m, s ? [t[0], t[2], t[1]] : t); tri(m, s ? t : [t[0], t[2], t[1]]); }
  }
  const push = (path, d, closed) => { const n = path.length; return path.map((p, i) => { const a = path[(i - 1 + n) % n], b = path[(i + 1) % n], N = (s, e) => { const l = hypot(e[0] - s[0], e[1] - s[1]) || 1; return [-(e[1] - s[1]) / l, (e[0] - s[0]) / l]; }; const u = i || closed ? N(a, p) : N(p, b), w = i < n - 1 || closed ? N(p, b) : N(a, p), k = max(1 + u[0] * w[0] + u[1] * w[1], .3); return [p[0] + (u[0] + w[0]) / k * d, p[1] + (u[1] + w[1]) / k * d]; }); };
  // turned body: profile [[r, y] ...] upwards, round (x, z); smooth
  function lathe(m, x, y, z, prof, n = 10, sx = 1, sz = 1) {
    const nn = prof.map((p, i) => { const a = prof[max(i - 1, 0)], b = prof[min(i + 1, prof.length - 1)], l = hypot(b[1] - a[1], b[0] - a[0]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]; });
    for (let j = 0; j < n; j++) { const a = j / n * 2 * PI, b = (j + 1) / n * 2 * PI, P = (p, t) => [x + p[0] * sin(t) * sx, y + p[1], z + p[0] * cos(t) * sz], N = (q, t) => [q[0] * sin(t), q[1], q[0] * cos(t)];
      for (let i = 0; i + 1 < prof.length; i++) { const p = prof[i], q = prof[i + 1], uv = [[j / n, i / (prof.length - 1)], [(j + 1) / n, i / (prof.length - 1)], [(j + 1) / n, (i + 1) / (prof.length - 1)], [j / n, (i + 1) / (prof.length - 1)]];
        if (p[0] > .001) tri(m, [P(p, a), P(p, b), P(q, b)], [uv[0], uv[1], uv[2]], [N(nn[i], a), N(nn[i], b), N(nn[i + 1], b)]); if (q[0] > .001) tri(m, [P(p, a), P(q, b), P(q, a)], [uv[0], uv[2], uv[3]], [N(nn[i], a), N(nn[i + 1], b), N(nn[i + 1], a)]); } }
  }
  const cyl = (m, x, y0, y1, z, r0, r1 = r0, n = 10, cap = true) => { lathe(m, x, 0, z, [[r0, y0], [r1, y1]], n); if (cap) lathe(m, x, 0, z, [[r1, y1], [0, y1 + .001]], n); };
  const ball = (m, x, y, z, rx, ry = rx, rz = rx, n = 8) => lathe(m, x, y, z, [...Array(ceil(n / 2) + 1)].map((_, i, l) => { const t = -PI / 2 + PI * i / (l.length - 1); return [cos(t) * rx, sin(t) * ry]; }), n, 1, rz / rx);
  // stick between two points, square or round
  function stick(m, a, b, r, n = 4, r1 = r) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = hypot(...d) || 1, z = d.map(v => v / l), h = abs(z[1]) > .9 ? [1, 0, 0] : [0, 1, 0], x = v3([0, 0, 0], h, z), y = v3([0, 0, 0], z, x); const P = (p, t, q) => p.map((v, i) => v + (x[i] * cos(t) + y[i] * sin(t)) * q), N = t => x.map((v, i) => v * cos(t) + y[i] * sin(t));
    for (let j = 0; j < n; j++) { const s = (j + .5) / n * 2 * PI, e = (j + 1.5) / n * 2 * PI; quad(m, P(a, s, r), P(a, e, r), P(b, e, r1), P(b, s, r1), UV, n > 4 ? [N(s), N(e), N(e), N(s)] : undefined); } }
  // ground cover: a ring laid over the land in squares of `step`, each with the whole picture of its material
  function drape(m, ring, lift = .06, step = 4, level) {
    const xs = ring.map(p => p[0]), zs = ring.map(p => p[1]), cut = (r, k, v, s) => { const o = []; r.forEach((p, i) => { const q = r[(i + 1) % r.length], a = (p[k] - v) * s >= 0, b = (q[k] - v) * s >= 0; if (a) o.push(p); if (a !== b) { const t = (v - p[k]) / (q[k] - p[k]); o.push([lerp(p[0], q[0], t), lerp(p[1], q[1], t)]); } }); return o; };
    for (let i = floor(min(...xs) / step); i * step < max(...xs); i++) { const col = cut(cut(ring, 0, i * step, 1), 0, (i + 1) * step, -1); if (col.length < 3) continue; for (let j = floor(min(...zs) / step); j * step < max(...zs); j++) {
      const r = cut(cut(col, 1, j * step, 1), 1, (j + 1) * step, -1).filter((p, i, l) => { const q = l[(i + 1) % l.length]; return hypot(p[0] - q[0], p[1] - q[1]) > .01; }); if (r.length < 3) continue;
      for (const t of fan(r.map(([x, z]) => new THREE.Vector2(x, -z)))) { const q = t.map(k => r[k]); tri(m, q.map(([x, z]) => [x, (level ?? G(x, z)) + lift, z]), q.map(([x, z]) => [x / step - i, z / step - j])); } } }
  }
  const oval = (x, z, a, b = a, n = 24, t0 = 0, t1 = 2 * PI) => [...Array(n + (t1 - t0 < 6.28 ? 1 : 0))].map((_, i) => { const t = t0 + (t1 - t0) * i / n; return [x + a * cos(t), z - b * sin(t)]; });
  // kerb or hedge along points, following the land
  const strip = (m, path, w, h, closed, lift = 0) => { const n = path.length; for (let i = 0; i < (closed ? n : n - 1); i++) { const p = path[i], q = path[(i + 1) % n], f = wallOf(p, q), a = G(...p) + lift, b = G(...q) + lift, L = f.L, c = [f(0, a - .2, w / 2), f(L, b - .2, w / 2), f(L, b + h, w / 2), f(0, a + h, w / 2), f(0, a - .2, -w / 2), f(L, b - .2, -w / 2), f(L, b + h, -w / 2), f(0, a + h, -w / 2)]; quad(m, c[0], c[1], c[2], c[3]); quad(m, c[5], c[4], c[7], c[6]); quad(m, c[3], c[2], c[6], c[7]); if (!closed && !i) quad(m, c[4], c[0], c[3], c[7]); if (!closed && i === n - 2) quad(m, c[1], c[5], c[6], c[2]); } };
  const paint = (w, h, draw) => kit.paint(w, h, draw), noise = (c, w, h, cols, n, s = 3) => { for (let i = 0; i < n; i++) { c.fillStyle = cols[floor(kit.random() * cols.length)]; c.fillRect(kit.random() * w - s / 2, kit.random() * h - s / 2, s * (.5 + kit.random()), s * (.5 + kit.random())); } };
  const words = (text, w, h, fg, font, o = {}) => paint(w, h, c => { if (o.bg) { c.fillStyle = o.bg; c.fillRect(-4, -4, w + 8, h + 8); } c.textAlign = 'center'; c.textBaseline = 'middle'; const l = [text].flat(); l.forEach((t, i) => { let s = h / l.length * (o.fill ?? .8); c.font = font.replace('$', s); s *= min(1, w * .97 / c.measureText(t).width); c.font = font.replace('$', s); if (o.edge) { c.strokeStyle = o.edge; c.lineWidth = s * .08; c.strokeText(t, w / 2, h * (i + .54) / l.length); } c.fillStyle = fg; c.fillText(t, w / 2, h * (i + .54) / l.length); }); });
  // one mesh per zone, kind and fine: every piece of a zone gets the same bounds (an empty triangle between the corners), so the workshop puts them in the same bag
  const done = () => {
    const B = new Map(); for (const { zone: q, P } of soups.values()) { const b = B.get(q) ?? [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; B.set(q, b); for (let i = 0; i < P.length; i++) { b[i % 3] = min(b[i % 3], P[i]); b[3 + i % 3] = max(b[3 + i % 3], P[i]); } }
    for (const { m, zone: q, P, N, T, C } of soups.values()) { const b = B.get(q); P.push(...b, ...b.slice(0, 3)); for (let i = 0; i < 3; i++) { N.push(0, 1, 0); T.push(.5, 0); C.push(1, 1, 1); } const g = new THREE.BufferGeometry(); [['position', P, 3], ['normal', N, 3], ['uv', T, 2], ['color', C, 3]].forEach(([k, a, n]) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, n))); root.add(kit.mesh(g, '#ffffff', { kind: m.kind ?? 'matt', glow: m.glow ?? 0, fine: !!m.fine, cell: [0, 0, 1, 1] })); }
    return root;
  };
  return { root, G, out, tri, quad, wallOf, spot, box, face, flat, holed, rect, arch, sweep, push, lathe, cyl, ball, stick, drape, oval, strip, paint, noise, words, done, zone: q => { zone = q; }, post: (x, z, r) => kit.post(...out(x, z), r), stop: l => kit.wall(l.flatMap(p => out(...p))) };
}
export default kit => {
  const T = tools(kit), { G, tri, quad, wallOf, spot, box, face, flat, rect, sweep, push, lathe, cyl, ball, stick, drape, oval, strip, paint, noise, words } = T, R = kit.random, SEA = -kit.land(0, 0) > 0 ? -2.5 : -2.5;
  const vary = (c, w, h, col) => { c.fillStyle = col; c.fillRect(-4, -4, w + 8, h + 8); }, conc = { c: '#b9b4aa' }, dconc = { c: '#77736c' }, white = { c: '#eceeed' }, blue = { c: '#2b5f9e' }, steel = { c: '#b4babd', kind: 'gloss' }, navy = { c: '#23395c' };
  const metal = { cell: paint(128, 128, (c, w, h) => { vary(c, w, h, '#c9cdd0'); for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) { c.fillStyle = ['#ced2d4', '#c3c8cb', '#d3d6d8', '#bec4c7'][R() * 4 | 0]; c.fillRect(x * 43, y * 64, 43, 64); } c.strokeStyle = '#8f979c'; c.lineWidth = 2.5; for (const y of [0, 64, 128]) { c.beginPath(); c.moveTo(-2, y); c.lineTo(w + 2, y); c.stroke(); } for (const x of [0, 43, 86, 128]) { c.beginPath(); c.moveTo(x, -2); c.lineTo(x, h + 2); c.stroke(); } }), kind: 'gloss' }, edge = { c: '#dfe2e3', kind: 'gloss' };
  const mouth = { cell: paint(384, 288, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#453f3a'); g.addColorStop(1, '#2c2b2b'); c.fillStyle = g; c.fillRect(-2, -2, w + 4, h + 4); for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(${150 + R() * 70 | 0},${130 + R() * 60 | 0},105,.16)`; c.fillRect((R() * 9 | 0) * 43, (R() * 12 | 0) * 24, 43, 24); } c.strokeStyle = '#776c61'; c.lineWidth = 2; for (let y = 0; y <= h; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.lineWidth = 4; c.strokeStyle = '#5a534c'; for (let x = 0; x <= w; x += 43) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } c.fillStyle = '#c9c4bb'; c.fillRect(0, h * .62, w, 7); }), kind: 'gloss', glow: .5 };
  const pane = { cell: paint(160, 128, (c, w, h) => { vary(c, w, h, '#262a2d'); for (let i = 0; i < 7; i++) { c.fillStyle = `rgba(${190 + R() * 50 | 0},${160 + R() * 50 | 0},110,.4)`; c.fillRect(6 + R() * 130, 40 + R() * 40, 18, 30); } c.fillStyle = 'rgba(150,180,195,.16)'; c.fillRect(0, 0, w, 36); c.strokeStyle = '#8a9094'; c.lineWidth = 5; c.strokeRect(1, 1, w - 2, h - 2); c.lineWidth = 3; for (const x of [40, 80, 120]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } c.beginPath(); c.moveTo(0, 38); c.lineTo(w, 38); c.stroke(); }), kind: 'gloss', glow: .7 };
  const rail = { cell: paint(128, 56, (c, w, h) => { c.clearRect(-4, -4, w + 8, h + 8); c.fillStyle = '#2f66ad'; for (const y of [0, 17, 34]) c.fillRect(-2, y, w + 4, 6); for (const x of [0, 61, 122]) c.fillRect(x, 0, 7, h); }), kind: 'cut' }, rails = (p, y = 0) => { for (let i = 0; i + 1 < p.length; i++) { const f = wallOf(p[i], p[i + 1], y), n = max(1, round(f.L / 5)); for (let k = 0; k < n; k++) face(f, rail, f.L * k / n, f.L * (k + 1) / n, 0, 1.05); } };

  // ---- one slice of a wave: a rounded skin over the width W, open ends with a thick bright rim and dark glass set back
  function slice(a, dir, W, D, hl, hr, dip, o = {}) {                                      // a: middle of the front end, dir: towards the front (unit), D: depth backwards
    const s = [dir[1], -dir[0]], P = (u, y, w) => [a[0] + s[0] * u + dir[0] * w, y, a[1] + s[1] * u + dir[1] * w], r = o.r ?? 3, prof = []; const H = W / 2;
    prof.push([-H, -.2], [-H, 4.4]); for (let i = 0; i <= 4; i++) { const t = PI / 2 * i / 4; prof.push([-H + r - r * cos(t), hl - r + r * sin(t)]); } for (let i = 1; i < 7; i++) { const t = i / 7, e = t * t * (3 - 2 * t); prof.push([lerp(-H + r, H - r, t), lerp(hl, hr, e) - dip * sin(PI * t)]); } for (let i = 0; i <= 4; i++) { const t = PI / 2 * i / 4; prof.push([H - r + r * sin(t), hr - r + r * cos(t)]); } prof.push([H, 4.4], [H, -.2]);
    const n = prof.length, nn = prof.map((p, i) => { const q = prof[max(i - 1, 0)], e = prof[min(i + 1, n - 1)], l = hypot(e[0] - q[0], e[1] - q[1]) || 1, x = -(e[1] - q[1]) / l, y = (e[0] - q[0]) / l; return [s[0] * x, y, s[1] * x]; }), inn = prof.map((p, i) => { const q = prof[max(i - 1, 0)], e = prof[min(i + 1, n - 1)], l = hypot(e[0] - q[0], e[1] - q[1]) || 1; return [p[0] + (e[1] - q[1]) / l * .45, p[1] - (e[0] - q[0]) / l * .45]; });
    for (let i = 0; i + 1 < n; i++) { const p = prof[i], q = prof[i + 1], a1 = inn[i], b1 = inn[i + 1]; quad(metal, P(...p, 0), P(...q, 0), P(...q, -D), P(...p, -D), [[0, 0], [0, 1], [1, 1], [1, 0]], [nn[i], nn[i + 1], nn[i + 1], nn[i]]); quad(edge, P(...a1, 0), P(...b1, 0), P(...q, 0), P(...p, 0)); if (o.back) quad(edge, P(...p, -D), P(...q, -D), P(...b1, -D), P(...a1, -D)); quad(edge, P(...b1, 0), P(...a1, 0), P(...a1, -.9), P(...b1, -.9)); }
    const top = max(...inn.map(p => p[1])), m = o.glass ?? mouth, uv = p => [(p[0] + H) / W, p[1] / top]; for (const [w, f] of o.back ? [[-.8, 1], [-D + .3, 0]] : [[-.8, 1]]) for (let i = 1; i < 9; i++) { const l = [i, i - 1].map(k => inn[k]), q = [i - 1, i].map(k => inn[n - 1 - k]); const A = P(...l[1], w), B = P(...q[0], w), C = P(...q[1], w), E = P(...l[0], w), u = [uv(l[1]), uv(q[0]), uv(q[1]), uv(l[0])]; f ? quad(m, A, B, C, E, u) : quad(m, B, A, E, C, [u[1], u[0], u[3], u[2]]); }
    for (const sd of o.sides ?? []) { const x = sd * (H + .06), c = [P(x, .1, -.5 - (sd > 0 ? 0 : D - 1)), P(x, .1, -.5 - (sd > 0 ? D - 1 : 0))]; quad(pane, c[0], c[1], [c[1][0], 4, c[1][2]], [c[0][0], 4, c[0][2]]); }
  }
  // group A: from the mouth at the beach, bending round to the north-east
  { const sp = [[-19.7, 18.3], [-22.2, 12.6], [-25, 6.6], [-27.2, .4], [-27.6, -6], [-24.6, -12], [-19.4, -17.6]], hs = [[11.6, 9.6], [10.6, 12.8], [13.4, 11], [11.4, 13.6], [13.2, 11.2], [11, 12.8], [12.4, 10.4]], end = [-13.6, -23.7], all = [...sp, end];
    sp.forEach((p, i) => { const q = all[i + 1], l = hypot(q[0] - p[0], q[1] - p[1]), near = i < 4, d = near ? [(p[0] - q[0]) / l, (p[1] - q[1]) / l] : [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; slice(near ? p : q, i ? d : [.41, .912], i ? 14.4 + (i & 1) * .8 : 15, l + 1.6, ...(near ? hs[i] : [hs[i][1], hs[i][0]]), i & 1 ? .5 : 1.1, { sides: near ? [1] : [-1] }); }); }
  // group B: towards the terrace and the south
  for (let i = 0; i < 4; i++) slice([-34.4 - i * 5.1, -8.4 - i * .95], [.983, .184], 21.4 - (i & 1) * 1.6, 5.3, ...[[10.8, 12.6], [13, 11.2], [11.2, 13.2], [12.4, 10.6]][i], i & 1 ? .6 : 1.4, { sides: [1, -1], back: i === 3, r: 3.8 });
  // group C: along the car park
  for (let i = 0; i < 4; i++) slice([-8.7 + i * 1.15, -31 - i * 8.05], [-.143, .99], 14.6 + (i & 1) * 1.2, 8.2, ...[[10.6, 9.4], [12, 11], [10.2, 9.2], [12.2, 10.8]][i], i & 1 ? .4 : 1, { sides: [1, -1], back: i === 3, r: 4.2 });
  { const f = wallOf([-26.6, 21.4], [-12.8, 15.2]); box(f, steel, .4, 14.6, 4.1, 4.5, -.6, 1.6, 'lrtbf'); face(f, { cell: words('BẾN TÀU CÁNH NGẦM VŨNG TÀU', 640, 56, '#f3f4f4', '800 $px Arial, sans-serif'), kind: 'cut', glow: 1 }, 1.4, 13.6, 4.65, 5.7, 1.4); for (const u of [1, 5, 10, 14]) cyl(steel, f(u, 0, 1.3)[0], 0, 4.1, f(u, 0, 1.3)[2], .12, .12, 6, false); }

  // ---- quay, sea wall, terrace
  const asph = { cell: paint(128, 128, (c, w, h) => { vary(c, w, h, '#8b8883'); noise(c, w, h, ['#94918c', '#827f7a', '#8f8c86'], 1300, 3); }) }, pav = { cell: paint(192, 192, (c, w, h) => { vary(c, w, h, '#a9a399'); for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { c.fillStyle = ['#aea89e', '#a29c92', '#b5afa4', '#a7a095'][R() * 4 | 0]; c.fillRect(x * 32 + 1, y * 32 + 1, 30, 30); } }) }, quay = [[-10.5, -66], [-16, -64.5], [-19, -34], [-52, -27], [-80.5, -31], [-81, 1], [-75, 9.3], [-35, 12], [-35.6, 20.7], [-33, 24], [-28, 27], [-22, 28], [-19, 24.8], [-11.4, 33.2], [-1.4, 44], [3, 44], [2, 24], [-6, 20], [-10.4, 9], [-10.4, -6], [-4.6, -20], [-1, -36], [2, -66]];
  brink(quay, .06, G, kit.wall); { const f = wallOf([-76, 3.4], [-37, 7]), room = (a, b, w, v) => T.stop([[a, w], [b, w], [b, v], [a, v]].map(([u, k]) => { const p = f(u, 0, k); return [p[0], p[2]]; })); room(23, 31, -5, -.5); room(32, 36.5, -5, -1); T.stop([[-75.6, -23.6], [-70.4, -23.6], [-70.4, -18.4], [-75.6, -18.4]]); }     // nobody falls off; the ticket boxes and the kiosk
  flat(pav, quay, .05); drape(pav, quay, .012, 4, .05); for (let i = 1; i < 14; i++) { const f = wallOf(quay[i], quay[i + 1]), n = 1; if (i > 5) box(f, conc, 0, f.L, .05, .95, -.35, 0, 'lrtfk'); for (let k = 0; k < n; k++) face(f, dconc, 0, f.L, -7, .05); } rails([[-81, 1], [-80.5, -31], [-52, -27]].map(p => [p[0] + .3, p[1]]).reverse());
  const para = { c: '#23262a', kind: 'cut' }; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const u = -59.5 - i * 3.6, v = -20 + j * 4.6 + i * .3; lathe({ c: '#2a2d31' }, u, 2.2, v, [[1.5, 0], [.05, .55]], 6); stick({ ...steel, fine: true }, [u, 0, v], [u, 2.7, v], .04); for (const s of [-1, 1]) box(spot(u + s, v, 0), { c: '#1f2123', fine: true }, -.28, .28, 0, .8, -.28, .28, 'lrtfk'); box(spot(u, v), { c: '#d8d4cb', fine: true }, -.45, .45, .68, .74, -.45, .45, 'lrtfk'); }
  { const f = spot(-73, -21); box(f, white, -2.6, 2.6, 0, 3.4, -2.6, 2.6, 'lrfk'); for (const a of [0, 1, 2, 3]) { const q = spot(-73, -21, a * PI / 2); face(q, pane, -2.3, 2.3, .9, 3.1, 2.65); tri({ c: '#4f8a5b' }, [q(-3.6, 3.3, 3.6), q(3.6, 3.3, 3.6), q(0, 5.6, 0)]); face(q, white, -3.6, 3.6, 3.1, 3.35, 3.55); } stick(steel, [-73, 5.5, -21], [-73, 9.5, -21], .05); }
  // awnings between the terrace and the sea wall
  { const roofW = { c: '#e9ebe8' }, f = wallOf([-76, 3.4], [-37, 7]); const A = (u0, u1, w0, w1, y0, y1, m, m2 = m) => { quad(m, f(u0, y0, w1), f(u1, y0, w1), f(u1, y1, w0), f(u0, y1, w0)); quad(m2, f(u1, y0 - .02, w1), f(u0, y0 - .02, w1), f(u0, y1 - .02, w0), f(u1, y1 - .02, w0)); face(f, m, u0, u1, y0 - .4, y0, w1); }; A(0, 21, -4.5, -.6, 3.4, 4.4, roofW); quad(roofW, f(21, 3.3, -8), f(0, 3.3, -8), f(0, 4.4, -4.5), f(21, 4.4, -4.5)); for (let i = 0; i < 9; i++) A(i * 2.3, i * 2.3 + 2.3, -.6, 2.4, 2.5, 3.3, { c: i & 1 ? '#f0e3da' : '#d2573a' }); for (let u = 0; u < 22; u += 5.2) for (const w of [-7.8, -.7, 2.3]) stick(steel, f(u, 0, w), f(u, w > 0 ? 2.5 : 3.3, w), .06);
    box(f, white, 23, 31, 0, 3.2, -5, -.5, 'lrtfk'); face(f, pane, 23.3, 30.7, .9, 2.6, -.45); face(f, { cell: words('PHÒNG VÉ', 192, 40, '#ffffff', '800 $px Arial, sans-serif', { bg: '#1f58a6' }), glow: .8 }, 23, 31, 2.6, 3.4, -.4); box(f, blue, 32, 36.5, 0, 3, -5, -1, 'lrtfk'); face(f, pane, 32.4, 36, 1, 2.6, -.95); }

  // ---- piers: deck on piles, blue railings
  function pier(a, b, w, step) { const f = wallOf(a, b); box(f, conc, 0, f.L, -.7, .04, -w, 0, 'lrtfk'); for (let u = 1.5; u < f.L; u += step) for (const v of [-.8, -w + .8]) { box(f, dconc, u - .35, u + .35, -7, -.7, v - .35, v + .35, 'lrfk'); } for (let u = 1.5; u < f.L; u += step) box(f, dconc, u - .3, u + .3, -1.3, -.7, -w, 0, 'lrfk'); return f; }
  { const f = pier([-82.2, 8.1], [-87.2, 38.7], 7.2, 3.4); rails([[-75.3, 9.3], [-80.2, 39.6]]); rails([[-80.2, 39.6], [-86.8, 38.4]]); rails([[-86.8, 38.4], [-81.2, 1]]); for (let i = 0; i < 6; i++) { const u0 = 1 + i * 4.9, u1 = u0 + 4.9, m = i === 0 || i === 2 || i === 5 ? { c: '#e6e9ea' } : { c: '#2d5a92' }; for (const [w0, y0, w1, y1] of [[0, 3.6, -3.6, 4.7], [-3.6, 4.7, -7.2, 3.6]]) { quad(m, f(u0, y0, w0), f(u1, y0, w0), f(u1, y1, w1), f(u0, y1, w1)); quad(white, f(u1, y0 - .03, w0), f(u0, y0 - .03, w0), f(u0, y1 - .03, w1), f(u1, y1 - .03, w1)); } face(f, m, u0, u1, 2.9, 3.6, .01); for (const w of [-.3, -6.9]) stick(white, f(u0, 0, w), f(u0, 3.7, w), .07); } for (const w of [-.3, -6.9]) stick(white, f(30.4, 0, w), f(30.4, 3.7, w), .07); tri({ c: '#e6e9ea' }, [f(30.4, 3.6, -7.2), f(30.4, 3.6, 0), f(30.4, 4.7, -3.6)].reverse()); }
  box(wallOf([-81, -24], [-69, -24]), conc, 0, 12, -.7, .04, -16, 0, 'lrtfk');
  { const f = pier([-64.5, -37], [-58.4, -122], 6.6, 7); rails([[-64.7, -44], [-58.7, -121.6]]); rails([[-64.6, -122.2], [-71, -46]]); box(f, { c: '#3d7ebb' }, 79, 84.5, 0, 3.6, -5.6, -1, 'lrtfk'); face(f, pane, 79.6, 84, 1, 2.8, -.95); box(f, white, 78.6, 85, 3.6, 3.85, -6, -.6, 'lrtfk'); for (const u of [8, 30, 52, 74]) { stick(steel, f(u, 0, -3.3), f(u, 6, -3.3), .07, 5); lathe({ c: '#fff0cf', glow: 1 }, ...f(u, 6, -3.3), [[.05, 0], [.22, .2], [.05, .4]], 6); } }

  // ---- boats: hull from deck line and keel line, cabin with a painted band of windows
  const cab = { cell: paint(192, 64, (c, w, h) => { vary(c, w, h, '#f1f3f3'); c.fillStyle = '#1f2a33'; c.fillRect(8, 14, w - 16, 28); c.strokeStyle = '#f1f3f3'; c.lineWidth = 5; for (let x = 38; x < w; x += 30) { c.beginPath(); c.moveTo(x, 12); c.lineTo(x, 44); c.stroke(); } }), glow: .3 };
  function hull(f, L, B, y0, y1, m, m2, deck = white) { const st = [[-.5, 1], [.1, 1], [.32, .72], [.44, .36], [.5, .02]], P = (i, s, up) => f(st[i][0] * L * (up ? 1 : .94), up ? y1 + (i > 1 ? (i - 1) * (y1 - y0) * .1 : 0) : y0, s * st[i][1] * B / 2 * (up ? 1 : .8)); for (let i = 0; i + 1 < st.length; i++) { quad(m, P(i, 1, 0), P(i + 1, 1, 0), P(i + 1, 1, 1), P(i, 1, 1)); quad(m2 ?? m, P(i + 1, -1, 0), P(i, -1, 0), P(i, -1, 1), P(i + 1, -1, 1)); quad(deck, P(i, 1, 1), P(i + 1, 1, 1), P(i + 1, -1, 1), P(i, -1, 1)); } quad(m, P(0, -1, 0), P(0, 1, 0), P(0, 1, 1), P(0, -1, 1)); }
  const trunk = (f, m, u0, u1, y0, y1, b, s0, s1, top = white) => { const l = [[u0, b], [u1, b], [u1, -b], [u0, -b]], h = [[u0 + s0, b * .9], [u1 - s1, b * .9], [u1 - s1, -b * .9], [u0 + s0, -b * .9]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(m, f(l[i][0], y0, l[i][1]), f(l[j][0], y0, l[j][1]), f(h[j][0], y1, h[j][1]), f(h[i][0], y1, h[i][1])); } quad(top, ...h.map(p => f(p[0], y1, p[1]))); };
  const boat = (u, v, a, L, col) => { const f = spot(u, v, a, SEA); hull(f, L, L * .3, -.3, 1.2, { c: col }); trunk(f, cab, -L * .3, L * .22, 1.2, 2.7, L * .11, .2, 1.2); trunk(f, cab, -L * .12, L * .08, 2.7, 3.9, L * .08, .3, .6); stick(steel, f(-L * .05, 3.9, 0), f(-L * .08, 5.8, 0), .05); for (const s of [-.2, 0, .2]) box(f, { c: '#cf4a26', fine: true }, L * (s - .02), L * (s + .02), .9, 1.5, L * .15, L * .165, 'lrtbf'); };
  const dir = atan2(.997, .072), side = (t, w) => [-64.5 + 6.1 * t + w, -37 - 85 * t + w * .07]; for (let i = 0; i < 4; i++) { const p = side(.3 + i * .055, 6.6); boat(p[0], p[1], PI * .06, 11, ['#20344f', '#2e6fa0', '#3b87a8', '#e9ebea'][i]); } for (let i = 0; i < 5; i++) { const p = side(.6 + i * .075, 7.4); boat(p[0], p[1], PI * .06, 13, i & 1 ? '#7a2720' : '#22314a'); } for (let i = 0; i < 3; i++) { const p = side(.8 + i * .08, -14); boat(p[0], p[1], PI * .94, 12.5, i & 1 ? '#22314a' : '#8a2a22'); }
  { const f = spot(...side(.3, -13.4), dir, SEA), red = { c: '#c4201f', kind: 'gloss' }, str = { c: '#f2f3f3', kind: 'gloss' }, win = { cell: paint(320, 40, (c, w, h) => { vary(c, w, h, '#c4201f'); c.fillStyle = '#171d22'; c.fillRect(4, 9, w - 8, 22); c.strokeStyle = '#5a1512'; c.lineWidth = 2; for (let x = 20; x < w; x += 16) { c.beginPath(); c.moveTo(x, 9); c.lineTo(x, 31); c.stroke(); } }), kind: 'gloss', glow: .55 };
    hull(f, 52, 10.4, -.4, 3.6, red); trunk(f, win, -24, 13, 3.6, 6.2, 4.9, .6, 3); trunk(f, win, -20, 7, 6.2, 8.6, 4.2, 1, 3); trunk(f, win, -9, 2, 8.6, 10.8, 3, 1, 1.6); for (const [u0, u1, y, b] of [[-24.6, 14, 6.2, 5], [-20.6, 8, 8.6, 4.3]]) box(f, str, u0, u1, y - .1, y + .14, -b, b, 'lrtfk'); for (const s of [-1, 1]) { const q = s > 0 ? f : spot(...side(.3, -13.4), dir + PI, SEA); face(q, { cell: words('CÔN ĐẢO EXPRESS', 320, 40, '#ffffff', '800 $px Arial, sans-serif'), kind: 'cut', glow: .5 }, -9, 7, 1.5, 3.4, 5.25); for (let i = 0; i < 4; i++) quad(str, q(9 + i * 1.5, .5, 5.0), q(9.9 + i * 1.5, .5, 5.0), q(11.7 + i * 1.5, 3.2, 5.24), q(10.8 + i * 1.5, 3.2, 5.24)); } stick(str, f(-5, 10.8, 0), f(-6, 15, 0), .14); stick(str, f(-6, 13, -1.6), f(-6, 13, 1.6), .08); box(f, { c: '#d9622b' }, -18, -13, 8.7, 9.6, -3.6, 3.6, 'lrtfk'); }

  // ---- in front: lawn with palms, hoarding, cars
  const grass = { cell: paint(160, 160, (c, w, h) => { vary(c, w, h, '#7f9c3a'); noise(c, w, h, ['#8caa42', '#71903200'.slice(0, 7), '#9ab34c', '#6a8a2e'], 1500, 5); }) }, lawn = [[6.2, -10.1], [7.4, -7.6], [8.8, -3.1], [8.1, 2.3], [8.3, 6.9], [7.1, 8.7], [4.4, 9.2], [1.5, 9], [-1, 6.9], [-3.2, 3.6], [-3.8, .2], [-3.4, -3.9], [-2.6, -7.1], [-1.9, -9], [2.7, -11.5]].reverse().map(([x, z]) => [2.3 + (x - 2.3) * 1.1, -1 + (z + 1) * 1.08]); for (const r of [[[9.6, -13], [19, -14.5], [11, 13], [7.6, 11.8], [10, 7], [10, -4]], [[-1.4, 21], [8, 22], [4, 41], [3, 43], [2.4, 26]], [[8, -26.5], [21, -24], [34, -42], [20, -48], [11, -44], [6.6, -34]]]) drape(asph, r.reverse(), .05, 5); drape(grass, lawn, .2, 4); strip({ c: '#d9d6cd' }, lawn, .3, .34, true); strip({ c: '#4f7a33' }, push(lawn, -1, true), .7, .7, true); for (const p of lawn.filter((_, i) => i % 3 === 0)) T.post(...p, .5);
  const frond = { cell: paint(64, 192, (c, w, h) => { c.clearRect(-4, -4, w + 8, h + 8); c.strokeStyle = '#6f8f3f'; c.lineWidth = 5; c.beginPath(); c.moveTo(w / 2, h); c.lineTo(w / 2, 0); c.stroke(); for (let y = 4; y < h - 14; y += 5) { const l = 29 * sin(PI * min(1, (y + 30) / h)); c.strokeStyle = ['#5d8436', '#729a42', '#4f7430'][y % 3]; c.lineWidth = 4; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w / 2, y); c.lineTo(w / 2 + s * l, y + 13); c.stroke(); } } }), kind: 'cut' };
  const palm = (u, v, h) => { const g = G(u, v); lathe({ c: '#8c7d69' }, u, g, v, [[.24, -.2], [.16, 1], [.13, h]], 5); for (let i = 0; i < 11; i++) { const a = i * 2.4, e = .9 - i * .09, s = [-sin(a) * .42, 0, cos(a) * .42], P = (l, y, k) => [u + cos(a) * l + s[0] * k, g + h + y, v + sin(a) * l + s[2] * k], pt = [[0, 0], [1.3, sin(e) * 1.1], [2.5, sin(e) * 1.1 - .9]]; for (let j = 0; j < 2; j++) quad(frond, P(...pt[j], -1), P(...pt[j], 1), P(...pt[j + 1], 1), P(...pt[j + 1], -1), [[0, j / 2], [1, j / 2], [1, j / 2 + .5], [0, j / 2 + .5]]); } }; for (const [u, v, h] of [[3, -4, 6.5], [4.5, 3.5, 7.2], [1, 0, 5.8], [13, -12, 6.6], [15, 1, 6.2], [-9, 34, 5.4]]) { palm(u, v, h); T.post(u, v, .35); }
  // 1223007692756755. Quầy ở mép sân, bảng nằm xa hơn về phía Bãi Trước.
  {
    // Từ điểm 2, tâm quầy lệch trái 36°, trước hàng cau.
    const y = G(14.5,-20), f = spot(14.5,-20,.66,y), label = words('PHÒNG VÉ TÀU CAO TỐC',384,64,'#ffffff','800 $px Arial',{bg:'#15438b'});
    box(f,white,-1.65,1.65,-.25,3.3,-1.2,1.2,'lrtfk');
    box(f,blue,-1.8,1.8,2.65,3.45,-1.35,1.35,'lrtbfk');
    box(f,blue,-1.67,1.67,0,.7,-1.22,1.22,'lrfk');
    for (const a of [.66,.66+PI/2]) {
      const q=spot(14.5,-20,a,y), front=a===.66, w=front?1.65:1.2;
      face(q,pane,-w+.15,w-.15,1,2.45,front?1.21:1.66);
      const depth = front ? 1.23 : 1.68;
      face(q,{...white,fine:true},-.045,.045,1,2.45,depth);
      box(q,{...white,fine:true},-w,w,.92,1,depth-.04,depth+.16);
      face(q,{cell:label,glow:.6},-w,w,2.72,3.38,front?1.36:1.81);
    }
    T.stop([[-1.65,-1.2],[1.65,-1.2],[1.65,1.2],[-1.65,1.2]].map(([u,v])=>{const [x,,z]=f(u,0,v);return [x,z]}));
  }
  for (const [x,z,h] of [[14,-24,6],[16,-28,6.6],[18,-34,6.1],[23,-40,6.5]]) {
    palm(x,z,h); T.post(x,z,.3);
  }
  {
    // Chữ quảng cáo không đọc được. Hai mặt khác màu.
    const y=G(35,-59), f=spot(35,-59,.18,y);
    box(f,blue,-.7,.7,-.4,6,-.65,.65,'lrfk');
    T.post(35,-59,.8);
    box(f,navy,-7.4,7.4,5.8,12.4,-.32,.32,'lrtbfk');
    face(spot(35,-59,PI+.18,y),{c:'#dfbd44'},-7.3,7.3,5.9,12.3,.34);
    for(let i=-6;i<=6;i+=2) box(f,steel,i,i+.07,12.4,12.95,-.1,.1);
  }
  const car = (u, v, a, col) => { const f = spot(u, v, a, G(u, v) + .08), b = { c: col, kind: 'gloss', fine: true }, g = { c: '#20272c', kind: 'gloss', fine: true }; trunk(f, b, -2.2, 2.2, .35, 1, .9, .05, .1, b); trunk(f, g, -1.9, 1.3, 1, 1.55, .84, .4, .8, b); for (const x of [-1.35, 1.35]) for (const s of [-1, 1]) stick({ c: '#18181a', fine: true }, f(x, .3, s * .7), f(x, .3, s * .93), .33, 8); };
  if (kit.traffic) [[11, -30], [11.6, -33], [12, -36], [12.4, -39], [12.8, -42]].forEach(([u, v], i) => { car(u, v, .15, ['#e9e9e7', '#23272b', '#b9bcbe', '#7d1d1d', '#e9e9e7'][i]); T.post(u, v, 1.4); });
  T.stop([[-12.8, 15.2], [-26.6, 21.4], [-36, 3], [-36, -16], [-20, -30], [-7, -19], [-19, -2]]); T.stop([[-.5, -31], [4, -64], [-12, -66], [-16, -33]]);
  return T.done();
};
