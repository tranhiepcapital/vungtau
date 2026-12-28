import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Style of a part: c base colour, k instance colour slot (0 none, 1 paint or shirt, 2, 3), r roughness, m metalness,
// e special: 1 head lamp, 2 tail lamp, 3 number plate, 4 painted from the car atlas, 5 amber lamp; hub [y, z, 1 spins | 2 spins and steers].
export const S = {
  paint: { c: '#ffffff', k: 1, r: .26, m: 0 }, paint2: { c: '#ffffff', k: 2, r: .32, m: 0 }, black: { c: '#17191b', r: .55, m: 0 }, gloss: { c: '#101214', r: .16, m: 0 },
  grey: { c: '#4a4e52', r: .6, m: .1 }, rubber: { c: '#1b1b1c', r: .92, m: 0 }, seat: { c: '#201f1f', r: .74, m: 0 }, chrome: { c: '#d9dde0', r: .14, m: 1 }, steel: { c: '#8d9296', r: .36, m: .85 },
  alloy: { c: '#aeb3b8', r: .34, m: .75 }, engine: { c: '#7c8084', r: .5, m: .6 }, lens: { c: '#a3b2ba', r: .06, m: .35, e: 1 }, tail: { c: '#b3140f', r: .16, m: 0, e: 2 }, amber: { c: '#e88a1c', r: .18, m: 0, e: 5 },
  glass: { c: '#1c2529', r: .05, m: .2 }, mirror: { c: '#c8d2d8', r: .04, m: 1 }, plate: { c: '#ffffff', r: .5, m: 0, e: 3 }, skin: { c: '#c4906a', r: .62, m: 0 }, atlas: { c: '#ffffff', k: 1, r: .3, m: 0, e: 4 },
};
export const detail = { k: 1 };                           // above 1: fewer triangles, for what is made while it is set
const col = new THREE.Color(), V = () => new THREE.Vector3(), t = V(), s = V(), u = V(), hint = V(), A = V(), B = V(), C = V();
const spow = (v, e) => Math.sign(v) * Math.abs(v) ** e;
const cat = (a, b, c, d, f) => .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3);

// Collects parts of one model into a single geometry. q is the quality: 1 close by, about .4 from 40 m on.
export class Kit {
  constructor(q = 1) { this.q = q; this.near = q > .5; this.p = []; this.n = []; this.t = []; this.c = []; this.a = []; this.h = []; this.i = []; }
  get count() { return this.p.length / 3; }
  vert(x, y, z, nx, ny, nz, st, tu = 0, tv = 0) {
    col.set(st.c); this.p.push(x, y, z); this.n.push(nx, ny, nz); this.t.push(tu, tv); this.c.push(col.r, col.g, col.b);
    this.a.push(st.k ?? 0, st.r, st.m, st.e ?? 0); const h = st.hub; h ? this.h.push(h[0], h[1], h[2]) : this.h.push(0, 0, 0);
    return this.count - 1;
  }
  geo(g, st, m) {                                        // any three.js geometry
    if (m) g.applyMatrix4(m);
    const o = this.count, { position: P, normal: N, uv: T } = g.attributes;
    for (let i = 0; i < P.count; i++) this.vert(P.getX(i), P.getY(i), P.getZ(i), N.getX(i), N.getY(i), N.getZ(i), st, T?.getX(i), T?.getY(i));
    if (g.index) for (const i of g.index.array) this.i.push(o + i); else for (let i = 0; i < P.count; i++) this.i.push(o + i);
    return this;
  }
  box(w, h, d, [x, y, z], st, r = .01, rx = 0, ry = 0, rz = 0) {
    const g = this.near && r ? new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d);
    return this.geo(g, st, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z));
  }
  ball(r, [x, y, z], st, [sx, sy, sz] = [1, 1, 1], rx = 0, th = Math.PI) {
    const g = new THREE.SphereGeometry(r, Math.round(6 + 14 * this.q / detail.k), Math.round(4 + 8 * this.q / detail.k), 0, 6.2832, 0, th).scale(sx, sy, sz);
    return this.geo(g, st, new THREE.Matrix4().makeRotationX(rx).setPosition(x, y, z));
  }
  quad(w, h, [x, y, z], st, rx = 0, ry = 0) { return this.geo(new THREE.PlaneGeometry(w, h), st, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, 0, 'YXZ')).setPosition(x, y, z)); }
  // Smooth body along a path. Rows are [x, y, z, half width, half thickness, squareness]; cap rounds the ends (0 flat).
  sweep(rows, st, { ring = 16, steps = 4, cap = 1, side = [1, 0, 0] } = {}) {
    ring /= detail.k; steps /= detail.k; ring = this.near ? Math.max(5, Math.round(ring * (.25 + .75 * this.q))) : Math.max(4, Math.min(8, Math.round(ring * .36))); steps = Math.max(1, Math.round(steps * this.q));
    const at = (i, k) => rows[Math.min(Math.max(i, 0), rows.length - 1)][k] ?? 2, line = [];
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < steps || i === rows.length - 2 && j === steps; j++)
      line.push([0, 1, 2, 3, 4, 5].map(k => k < 5 || at(i, 5) !== at(i + 1, 5) ? cat(at(i - 1, k), at(i, k), at(i + 1, k), at(i + 2, k), j / steps) : at(i, 5)));
    const o = this.count, n = line.length, ends = cap ? this.near ? [.95, .8, .55, .2] : [.5] : [.001], rings = [];
    const push = (v, k, off) => rings.push([v, k, off]);
    for (const k of [...ends].reverse()) push(0, k, -Math.sqrt(1 - k * k) * cap * Math.min(line[0][3], line[0][4]) * (cap ? 1 : 0));
    for (let i = 0; i < n; i++) push(i, 1, 0);
    for (const k of ends) push(n - 1, k, Math.sqrt(1 - k * k) * cap * Math.min(line[n - 1][3], line[n - 1][4]) * (cap ? 1 : 0));
    const P = [];
    for (const [i, k, off] of rings) {
      const a = line[Math.max(i - 1, 0)], b = line[Math.min(i + 1, n - 1)], [x, y, z, w, h, e] = line[i];
      t.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); hint.set(...side);
      s.copy(hint).addScaledVector(t, -hint.dot(t)).normalize(); u.crossVectors(s, t);
      const row = [];
      for (let j = 0; j < ring; j++) {
        const q = j / ring * 2 * Math.PI, cx = spow(Math.cos(q), 2 / e) * w * k, cy = spow(Math.sin(q), 2 / e) * h * k;
        row.push([x + t.x * off + s.x * cx + u.x * cy, y + t.y * off + s.y * cx + u.y * cy, z + t.z * off + s.z * cx + u.z * cy]);
      }
      P.push(row);
    }
    this.skin(P, st, true);
    if (!cap) for (const f of [0, 1]) {                   // flat ends get their own normals
      const r = P[f ? P.length - 2 : 1], m = r.reduce((q, v) => [q[0] + v[0] / ring, q[1] + v[1] / ring, q[2] + v[2] / ring], [0, 0, 0]);
      A.set(...r[0]).sub(B.set(...m)); C.set(...r[ring >> 2]).sub(B); A.cross(C).normalize().multiplyScalar(f ? -1 : 1);
      const k = this.vert(...m, A.x, A.y, A.z, st), q = r.map(v => this.vert(...v, A.x, A.y, A.z, st));
      for (let j = 0; j < ring; j++) f ? this.i.push(k, q[(j + 1) % ring], q[j]) : this.i.push(k, q[j], q[(j + 1) % ring]);
    }
    return this;
  }
  // Surface through rows of points; smooth normals over the whole sheet.
  skin(P, st, closed = false, uvOf) {
    const o = this.count, R = P.length, W = P[0].length, N = new Float32Array(R * W * 3), at = (i, j) => P[i][j];
    const tri = (a, b, c) => {
      const pa = at(...a), pb = at(...b), pc = at(...c);
      A.set(pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]); B.set(pc[0] - pa[0], pc[1] - pa[1], pc[2] - pa[2]); C.crossVectors(A, B);
      if (C.lengthSq() < 1e-16) return;
      for (const [i, j] of [a, b, c]) { const k = (i * W + j) * 3; N[k] += C.x; N[k + 1] += C.y; N[k + 2] += C.z; }
      this.i.push(o + a[0] * W + a[1], o + b[0] * W + b[1], o + c[0] * W + c[1]);
    };
    for (let i = 0; i < R - 1; i++) for (let j = 0; j < (closed ? W : W - 1); j++) {
      const k = (j + 1) % W; tri([i, j], [i + 1, j], [i, k]); tri([i, k], [i + 1, j], [i + 1, k]);
    }
    for (let i = 0; i < R; i++) for (let j = 0; j < W; j++) {
      const k = (i * W + j) * 3, l = Math.hypot(N[k], N[k + 1], N[k + 2]) || 1, v = P[i][j], T = uvOf?.(v, i, j);
      this.vert(v[0], v[1], v[2], N[k] / l, N[k + 1] / l, N[k + 2] / l, st, T?.[0], T?.[1]);
    }
    return this;
  }
  pipe(pts, r, st, ring = 8, steps = 4) { return this.sweep(pts.map(p => [...p, r, r]), st, { ring, steps, cap: .4 }); }
  // Turned round an axle along x: profile rows are [x, radius].
  rev(prof, st, [x0, y0, z0], seg = 32) {
    seg /= detail.k; seg = this.near ? Math.max(8, Math.round(seg * (.3 + .7 * this.q))) : seg > 24 ? 12 : 7;
    const nor = prof.slice(1).map((b, i) => { const a = prof[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    const mix = (i, j) => { const a = nor[i], b = nor[j]; if (!b || a[0] * b[0] + a[1] * b[1] < .6) return a; const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y); return [x / l, y / l]; };
    for (let i = 0; i < prof.length - 1; i++) {
      const o = this.count, na = mix(i, i - 1), nb = mix(i, i + 1);
      for (let j = 0; j <= seg; j++) for (const [p, n] of [[prof[i], na], [prof[i + 1], nb]]) {
        const q = j / seg * 6.2832, cy = Math.cos(q), cz = Math.sin(q); this.vert(x0 + p[0], y0 + cy * p[1], z0 + cz * p[1], n[0], cy * n[1], cz * n[1], st);
      }
      for (let j = 0; j < seg; j++) { const a = o + j * 2; this.i.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    return this;
  }
  build() {
    const g = new THREE.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a), k));
    f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.t, 2); f('color', this.c, 3); f('aMat', this.a, 4); f('aHub', this.h, 3);
    g.setIndex(this.count > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.i), 1) : new THREE.BufferAttribute(new Uint16Array(this.i), 1));
    return g;
  }
}

// ---- soft shapes (people, gloves): smooth unions of simple bodies, meshed with surface nets
export const cone = (a, b, ra, rb, st = [1, 1, 1]) => {    // capsule from a to b, optionally flattened by st
  const ax = a[0] * st[0], ay = a[1] * st[1], az = a[2] * st[2], bx = b[0] * st[0] - ax, by = b[1] * st[1] - ay, bz = b[2] * st[2] - az, l = bx * bx + by * by + bz * bz || 1e-9, k = 1 / Math.max(...st);
  const m = Math.max(ra, rb) / Math.min(...st) + .02;
  return { d: (x, y, z) => { const px = x * st[0] - ax, py = y * st[1] - ay, pz = z * st[2] - az, f = Math.min(Math.max((px * bx + py * by + pz * bz) / l, 0), 1); return (Math.hypot(px - bx * f, py - by * f, pz - bz * f) - ra - (rb - ra) * f) * k; },
    lo: [0, 1, 2].map(i => Math.min(a[i], b[i]) - m), hi: [0, 1, 2].map(i => Math.max(a[i], b[i]) + m) };
};
export const blob = (c, r) => { const k = Math.min(...r); return { d: (x, y, z) => (Math.hypot((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]) - 1) * k, lo: c.map((v, i) => v - r[i] - .02), hi: c.map((v, i) => v + r[i] + .02) }; };
export function soft(parts, k, { cut, bump } = {}) {
  const f = (x, y, z) => {
    let d = parts[0].d(x, y, z);
    for (let i = 1; i < parts.length; i++) { const e = parts[i].d(x, y, z), h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; }
    if (bump) d += bump(x, y, z);
    return cut ? Math.max(d, cut(x, y, z)) : d;
  };
  return { f, lo: [0, 1, 2].map(i => Math.min(...parts.map(p => p.lo[i]))), hi: [0, 1, 2].map(i => Math.max(...parts.map(p => p.hi[i]))) };
}
// Coarse blocks far from the surface are skipped, so cost follows the surface, not the volume.
export function net(kit, { f, lo, hi }, h, style) {
  h *= detail.k;
  const pick = typeof style === 'function' ? style : () => style, n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h / 4) * 4 + 1), [nx, ny, nz] = n, D = new Float32Array(nx * ny * nz).fill(1), id = new Int32Array(D.length).fill(-1);
  const seen = new Uint8Array(D.length), F = (x, y, z) => f(lo[0] + x * h, lo[1] + y * h, lo[2] + z * h), blocks = [];
  for (let k = 0; k < nz - 1; k += 4) for (let j = 0; j < ny - 1; j += 4) for (let i = 0; i < nx - 1; i += 4) {
    const mid = F(i + 2, j + 2, k + 2);
    if (Math.abs(mid) > h * 6) { if (mid < 0) for (let c = k; c < k + 5; c++) for (let b = j; b < j + 5; b++) for (let a = i; a < i + 5; a++) { const q = (c * ny + b) * nx + a; if (!seen[q]) D[q] = -1; } continue; }
    blocks.push([i, j, k]);
    for (let c = k; c < k + 5; c++) for (let b = j; b < j + 5; b++) for (let a = i; a < i + 5; a++) { const q = (c * ny + b) * nx + a; if (!seen[q]) { seen[q] = 1; D[q] = F(a, b, c); } }
  }
  const at = (a, b, c) => (c * ny + b) * nx + a, E = h * .4, w = [0, 0, 0];
  for (const [i, j, k] of blocks) for (let c = k; c < k + 4; c++) for (let b = j; b < j + 4; b++) for (let a = i; a < i + 4; a++) {
    let m = 0, sum = 0; w[0] = w[1] = w[2] = 0;
    for (let e = 0; e < 8; e++) if (D[at(a + (e & 1), b + (e >> 1 & 1), c + (e >> 2))] < 0) m |= 1 << e;
    if (!m || m === 255) continue;
    for (let e = 0; e < 8; e++) for (let q = 0; q < 3; q++) {
      const g = e | 1 << q; if (g === e || !(m >> e & 1) === !(m >> g & 1)) continue;
      const p = [e & 1, e >> 1 & 1, e >> 2], d0 = D[at(a + p[0], b + p[1], c + p[2])], p2 = [g & 1, g >> 1 & 1, g >> 2], d1 = D[at(a + p2[0], b + p2[1], c + p2[2])];
      p[q] = d0 / (d0 - d1); w[0] += p[0]; w[1] += p[1]; w[2] += p[2]; sum++;
    }
    let x = lo[0] + (a + w[0] / sum) * h, y = lo[1] + (b + w[1] / sum) * h, z = lo[2] + (c + w[2] / sum) * h;
    let gx = f(x + E, y, z) - f(x - E, y, z), gy = f(x, y + E, z) - f(x, y - E, z), gz = f(x, y, z + E) - f(x, y, z - E); const l = Math.hypot(gx, gy, gz) || 1, d = f(x, y, z);
    gx /= l; gy /= l; gz /= l; x -= gx * d; y -= gy * d; z -= gz * d;
    id[at(a, b, c)] = kit.vert(x, y, z, gx, gy, gz, pick(x, y, z));
  }
  const face = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? kit.i.push(a, c, b, a, d, c) : kit.i.push(a, b, c, a, c, d); };
  for (const [i, j, k] of blocks) for (let c = k; c < k + 4; c++) for (let b = j; b < j + 4; b++) for (let a = i; a < i + 4; a++) {
    const o = at(a, b, c), v = D[o] < 0;
    if (b && c && v !== D[o + 1] < 0) face(id[o], id[at(a, b - 1, c)], id[at(a, b - 1, c - 1)], id[at(a, b, c - 1)], !v);
    if (a && c && v !== D[o + nx] < 0) face(id[o], id[at(a, b, c - 1)], id[at(a - 1, b, c - 1)], id[at(a - 1, b, c)], !v);
    if (a && b && v !== D[o + nx * ny] < 0) face(id[o], id[at(a - 1, b, c)], id[at(a - 1, b - 1, c)], id[at(a, b - 1, c)], !v);
  }
  return kit;
}

// Surroundings for reflections: sky, a row of houses, asphalt. Used until the scene has its own environment.
export function streetEnv() {
  const c = document.createElement('canvas'), W = c.width = 1024, H = c.height = 512, g = c.getContext('2d'), rnd = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
  let q = g.createLinearGradient(0, 0, 0, H * .52); q.addColorStop(0, '#3f7fb8'); q.addColorStop(.7, '#a9cfe2'); q.addColorStop(1, '#eef3f0'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${.1 + rnd(i) * .22})`; g.beginPath(); g.ellipse(rnd(i + .3) * W, 90 + rnd(i + .6) * 120, 30 + rnd(i) * 60, 6 + rnd(i + .1) * 12, 0, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, H * .5, 0, H); q.addColorStop(0, '#8d8f90'); q.addColorStop(1, '#4d4e50'); g.fillStyle = q; g.fillRect(0, H * .5, W, H);
  for (let x = 0, i = 0; x < W; i++) {                   // the street runs along z: open sky ahead and behind
    const w = 14 + rnd(i) * 26, a = x / W * 4 % 2, open = Math.abs(a - 1), h = (20 + rnd(i + .5) * 60) * (.25 + open);
    g.fillStyle = ['#d8cdb4', '#b9a98c', '#cfd4d2', '#a7b3b0', '#c79f7a', '#8f8a80'][i % 6]; g.fillRect(x, H * .5 - h, w, h);
    g.fillStyle = 'rgba(40,50,56,.6)'; for (let y = H * .5 - h + 5; y < H * .5 - 6; y += 11) for (let v = x + 3; v < x + w - 5; v += 9) g.fillRect(v, y, 5, 6);
    if (rnd(i + .8) > .5) for (let n = 0; n < 34; n++) { const a = rnd(n + i * 3.3) * 6.28, r = rnd(n * 1.7 + i) ** .6; g.fillStyle = ['#2f4a26', '#46662f', '#5f8040', '#283d22'][n % 4]; g.beginPath(); g.ellipse(x + Math.cos(a) * r * 17, H * .5 - 20 + Math.sin(a) * r * 11, 3.5, 2.6, a, 0, 7); g.fill(); }
    x += w;
  }
  const tex = new THREE.CanvasTexture(c); tex.mapping = THREE.EquirectangularReflectionMapping; tex.colorSpace = THREE.SRGBColorSpace; return tex;
}
