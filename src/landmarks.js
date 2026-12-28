// Christ statue and lighthouse of Vũng Tàu, modelled after photographs, built from code only.
// Metres, y up, front faces +z, origin at ground level under the main volume.
// Every group is merged to one mesh per material.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const { sin, cos, abs, min, max, pow, exp, sign, hypot, PI } = Math;
const TAU = PI * 2;
const FOOT = -8; // foundations go this deep, landmarks stand on slopes
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => min(1, max(0, t));
const smooth = (a, b, t) => { const k = clamp01((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const bump = (x, c, w) => exp(-(((x - c) / w) ** 2));

// Smooth curve through [x, y] knots (Catmull-Rom on y, eased between knots).
function curve(knots) {
  return (x) => {
    if (x <= knots[0][0]) return knots[0][1];
    const last = knots.length - 1;
    if (x >= knots[last][0]) return knots[last][1];
    let i = 0;
    while (x > knots[i + 1][0]) i++;
    const [x0, y0] = knots[i], [x1, y1] = knots[i + 1];
    const slope = (j) => {
      const a = knots[max(0, j - 1)], b = knots[min(last, j + 1)];
      return (b[1] - a[1]) / (b[0] - a[0]);
    };
    const d = x1 - x0, t = (x - x0) / d, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * d * slope(i)
      + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * d * slope(i + 1);
  };
}

// ---------------------------------------------------------------- materials

const std = (color, roughness = 0.85, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
const glow = (color, emissive, night, extra = {}) => {
  const m = std(color, 0.35, { emissive, emissiveIntensity: 0, ...extra });
  m.userData.night = night;
  return m;
};

const M = {
  concrete: std(0xdddedb, 0.9),
  pale: std(0xf1efe9, 0.8),
  shade: std(0xa9a79f, 0.95),
  plinth: std(0xdfe3e6, 0.85),
  fin: std(0x8f9ba5, 0.85),
  bronze: std(0x7d6b42, 0.6, { metalness: 0.25 }),
  niche: std(0x24405f, 0.6),
  stone: std(0x8b857b, 0.95),
  paving: std(0xb9a48f, 0.95),
  step: std(0xa39d92, 0.95),
  white: std(0xf8f6f1, 0.82),
  trim: std(0xffffff, 0.75),
  base: std(0x8a7f78, 0.7),
  dark: std(0x2f3a40, 0.55, { metalness: 0.3 }),
  window: glow(0x43535c, 0xffc070, 1.5),
  lamp: glow(0xfff3d6, 0xffd48a, 3),
  lantern: glow(0xa9c2c9, 0xffe2a0, 4),
};

// ---------------------------------------------------------------- geometry

class Builder {
  constructor(name) {
    this.group = new THREE.Group();
    this.group.name = name;
    this.parts = new Map();
  }

  add(mat, geo, matrix) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (matrix) {
      g.applyMatrix4(matrix);
      if (matrix.determinant() < 0) flipWinding(g);
    }
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(g);
    return this;
  }

  // y is the bottom of the box
  box(mat, w, h, d, x = 0, y = 0, z = 0, ry = 0) {
    return this.add(mat, new THREE.BoxGeometry(w, h, d), at(x, y + h / 2, z, ry));
  }

  // y is the bottom of the cylinder
  cyl(mat, rTop, rBottom, h, seg, x = 0, y = 0, z = 0, ry = 0) {
    return this.add(mat, new THREE.CylinderGeometry(rTop, rBottom, h, seg), at(x, y + h / 2, z, ry));
  }

  ball(mat, rx, ry, rz, x, y, z, seg = 12) {
    const m = new THREE.Matrix4().makeScale(rx, ry, rz).setPosition(x, y, z);
    return this.add(mat, new THREE.SphereGeometry(1, seg, max(6, seg * 0.7 | 0)), m);
  }

  // round bar between two points
  bar(mat, a, b, r, seg = 5, r2 = r) {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
    const m = new THREE.Matrix4().compose(p.add(q).multiplyScalar(0.5), quat, new THREE.Vector3(1, 1, 1));
    return this.add(mat, new THREE.CylinderGeometry(r2, r, d.length(), seg), m);
  }

  build() {
    for (const [mat, list] of this.parts) {
      const mesh = new THREE.Mesh(mergeGeometries(list), mat);
      mesh.castShadow = mesh.receiveShadow = true;
      this.group.add(mesh);
    }
    return this.group;
  }
}

function at(x, y, z, ry = 0) {
  return new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
}

function flipWinding(g) {
  for (const a of Object.values(g.attributes)) {
    for (let i = 0; i < a.count; i += 3) {
      for (let c = 0; c < 3; c++) {
        const t = a.getComponent(i + 1, c);
        a.setComponent(i + 1, c, a.getComponent(i + 2, c));
        a.setComponent(i + 2, c, t);
      }
    }
  }
}

// Surface from fn(u, v) -> [x, y, z]. wrap joins u=1 to u=0 with shared vertices.
// Winding is chosen automatically: outward for wrapped solids, towards `hint` for open patches.
function surface(nu, nv, fn, { wrap = false, caps = false, hint = null } = {}) {
  const pos = [], idx = [], cols = wrap ? nu : nu + 1;
  for (let j = 0; j <= nv; j++) for (let i = 0; i < cols; i++) pos.push(...fn(i / nu, j / nv));
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * cols + i, b = j * cols + ((i + 1) % cols), c = a + cols, d = b + cols;
      idx.push(a, b, d, a, d, c);
    }
  }
  if (caps) {
    for (const j of [0, nv]) {
      const mid = [0, 0, 0], k = pos.length / 3;
      for (let i = 0; i < cols; i++) for (let c = 0; c < 3; c++) mid[c] += pos[(j * cols + i) * 3 + c] / cols;
      pos.push(...mid);
      for (let i = 0; i < nu; i++) {
        const a = j * cols + i, b = j * cols + ((i + 1) % cols);
        if (j) idx.push(a, b, k); else idx.push(b, a, k);
      }
    }
  }
  const V = (i) => new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
  const centre = new THREE.Vector3();
  for (let i = 0; i < pos.length / 3; i++) centre.add(V(i));
  centre.multiplyScalar(3 / pos.length);
  let sign = 0;
  for (let i = 0; i < idx.length; i += 3) {
    const a = V(idx[i]), b = V(idx[i + 1]), c = V(idx[i + 2]);
    const n = b.sub(a).cross(c.sub(a));
    sign += hint ? n.x * hint[0] + n.y * hint[1] + n.z * hint[2] : n.dot(a.sub(centre));
  }
  if (sign < 0) for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Flat-shaded solid through rings of equal length, for planar, faceted forms.
// `axis` is the direction the rings are stacked in; rings may be concave.
function loft(rings, axis = 'y') {
  const n = rings[0].length, V = (p) => new THREE.Vector3(...p), pts = rings.map((r) => r.map(V));
  const [a, c] = axis === 'y' ? ['x', 'z'] : axis === 'x' ? ['y', 'z'] : ['x', 'y'];
  const centre = pts.flat().reduce((s, p) => s.add(p), V([0, 0, 0])).divideScalar(n * rings.length);
  const mid = (r) => r.reduce((s, p) => s.add(p), V([0, 0, 0])).divideScalar(n);
  const sides = [], out = [];
  const normal = (p, q, r) => q.clone().sub(p).cross(r.clone().sub(p));
  for (let j = 0; j < pts.length - 1; j++) for (let i = 0; i < n; i++) {
    const k = (i + 1) % n, [p, q, r, s] = [pts[j][i], pts[j][k], pts[j + 1][k], pts[j + 1][i]];
    sides.push([p, q, r], [p, r, s]);
  }
  const volume = sides.reduce((v, t) => v + normal(...t).dot(t[0].clone().sub(centre)), 0);
  for (const [p, q, r] of sides) out.push(...(volume < 0 ? [p, r, q] : [p, q, r]));
  for (const [ring, next] of [[pts[0], pts[1]], [pts.at(-1), pts.at(-2)]]) {
    const dir = mid(ring).sub(mid(next));
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(ring.map((p) => new THREE.Vector2(p[a], p[c])), [])) {
      const t = [ring[i], ring[j], ring[k]];
      out.push(...(normal(...t).dot(dir) < 0 ? [t[0], t[2], t[1]] : t));
    }
  }
  const g = new THREE.BufferGeometry().setFromPoints(out);
  g.computeVertexNormals();
  return g;
}

// Frame with x from p to q, y straight up the face and z along its normal, origin at p.
function onFace(p, q, normal) {
  const x = new THREE.Vector3(...q).sub(new THREE.Vector3(...p)), w = x.length();
  x.normalize();
  const z = new THREE.Vector3(...normal);
  z.addScaledVector(x, -z.dot(x)).normalize();
  const y = new THREE.Vector3(0, 1, 0);
  y.addScaledVector(z, -y.dot(z)).normalize(); // slanted bands are sheared, their ends stay upright
  return { w, m: new THREE.Matrix4().makeBasis(x, y, z).setPosition(...p) };
}

// Greek-key band standing on the line p-q
function keyBand(b, p, q, normal, h, units) {
  const { w, m } = onFace(p, q, normal), u = w / units, t = h * 0.17;
  const put = (mat, x0, x1, y0, y1, d) => b.add(mat, new THREE.BoxGeometry(x1 - x0, y1 - y0, d), m.clone().multiply(at((x0 + x1) / 2, (y0 + y1) / 2, 0)));
  put(M.shade, 0, w, 0, h, 0.12);
  put(M.pale, 0, w, 0, t * 0.7, 0.2);
  put(M.pale, 0, w, h - t * 0.7, h, 0.2);
  for (let i = 0; i < units; i++) {
    const x = i * u;
    put(M.pale, x + u * 0.08, x + u * 0.62, h * 0.62, h * 0.62 + t, 0.2);
    put(M.pale, x + u * 0.45, x + u * 0.62, h * 0.3, h * 0.62, 0.2);
    put(M.pale, x + u * 0.45, x + u, h * 0.24, h * 0.24 + t, 0.2);
  }
}

// Square pierced symbol, s metres wide, centred on m
function symbol(b, m, s) {
  const put = (mat, w, h, x, y, d) => b.add(mat, new THREE.BoxGeometry(w * s, h * s, d), m.clone().multiply(at(x * s, y * s, 0)));
  put(M.dark, 1, 1, 0, 0, 0.04);
  put(M.pale, 0.1, 0.94, 0, 0, 0.12);
  for (const y of [-0.12, 0.2]) put(M.pale, 0.86, 0.09, 0, y, 0.12);
  for (const x of [-1, 1]) {
    put(M.pale, 0.09, 0.32, x * 0.38, 0.3, 0.12);
    put(M.pale, 0.09, 0.36, x * 0.24, -0.31, 0.12);
    put(M.pale, 0.09, 0.36, x * 0.43, -0.31, 0.12);
    put(M.pale, 0.2, 0.08, x * 0.16, 0.4, 0.12);
  }
}

function archShape(w, h, inset = 0) {
  // rectangle with a semicircular head; origin at the middle of the sill
  const r = w / 2 - inset, spring = h - w / 2, s = new THREE.Shape();
  s.moveTo(-r, inset);
  s.lineTo(r, inset);
  s.lineTo(r, spring);
  s.absarc(0, spring, r, 0, PI, false);
  s.closePath();
  return s;
}

// faces that sit against a wall are never seen
function dropBack(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal, pos = [], nor = [];
  for (let i = 0; i < p.count; i += 3) {
    if (n.getZ(i) < -0.9) continue;
    for (let j = i; j < i + 3; j++) {
      pos.push(p.getX(j), p.getY(j), p.getZ(j));
      nor.push(n.getX(j), n.getY(j), n.getZ(j));
    }
  }
  return new THREE.BufferGeometry()
    .setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    .setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
}

const archCache = new Map();
function archWindow(b, w, h, m) {
  const key = `${w}|${h}`;
  if (!archCache.has(key)) {
    const outer = archShape(w + 0.44, h + 0.22);
    outer.holes.push(archShape(w, h, 0.02));
    archCache.set(key, {
      glass: new THREE.ShapeGeometry(archShape(w, h), 5),
      frame: dropBack(new THREE.ExtrudeGeometry(outer, { depth: 0.22, bevelEnabled: false, curveSegments: 5 })),
    });
  }
  const g = archCache.get(key);
  const put = (x, y, z) => m.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z));
  const frame = M.trim;
  b.add(M.window, g.glass, put(0, 0, 0.05));
  b.add(frame, g.frame, put(0, 0, 0));
  b.add(frame, new THREE.PlaneGeometry(0.09, h - 0.1), put(0, h / 2, 0.09));
  b.add(frame, new THREE.PlaneGeometry(w, 0.09), put(0, h - w / 2, 0.09));
  b.add(frame, new THREE.BoxGeometry(w + 0.7, 0.16, 0.4), put(0, -0.05, 0.16));
}

// ---------------------------------------------------------------- Christ

const mirror = (half) => [...half, ...half.map(([x, y, z]) => [-x, y, z]).reverse()];
const DECK = 7.3; // top of the plinth
const FEET = DECK + 2.6; // the figure stands on the dome

// `figure` is the height from the feet to the top of the halo; the arms always span 18.3 m.
// The photographs show about 22 m (32 m with the plinth). Any extra length goes into the robe,
// between the hem and the cape, so head, arms and chest keep their shape.
export function makeChrist({ figure = 32 } = {}) {
  const b = new Builder('christ');
  christPlinth(b);

  const k = (figure - 11.1) / 10.9;
  const Y = (h) => FEET + (h <= 3 ? h : h <= 13.9 ? 3 + (h - 3) * k : h + figure - 22);
  const ring = (h, half) => mirror(half.map(([x, z, dy = 0]) => [x, Y(h) + dy, z]));
  const C = M.concrete;

  // robe: a flat centre panel between two receding facets, flared to the hem
  b.add(C, loft([
    ring(0, [[0.75, 2.3, 1.25], [2.05, 1.15], [1.95, -1.5]]),
    ring(3, [[0.7, 2.14], [1.86, 1.08], [1.8, -1.5]]),
    ring(14.2, [[0.55, 1.65], [1.3, 0.95], [1.3, -1.5]]),
    ring(17.5, [[0.5, 1.3], [1.2, 0.95], [1.2, -1.3]]),
  ]));
  b.add(C, loft([
    ring(0, [[0.72, 2.5, 1.35], [0.72, 1.9, 1.35]]),
    ring(3, [[0.68, 2.32], [0.68, 1.8]]),
    ring(14.2, [[0.54, 1.82], [0.54, 1.3]]),
  ]));
  keyBand(b, [-0.74, Y(0) + 1.33, 2.48], [0.74, Y(0) + 1.33, 2.48], [0, 0.04, 1], 0.72, 3);
  for (const s of [-1, 1]) {
    const inner = [s * 0.75, Y(0) + 1.27, 2.3], outer = [s * 2.05, Y(0) + 0.02, 1.15];
    keyBand(b, s > 0 ? inner : outer, s > 0 ? outer : inner, [s * 0.66, 0.04, 0.75], 0.62, 4);
    // foot under the hem
    b.ball(M.pale, 0.36, 0.3, 0.8, s * 0.55, FEET + 0.1, 2.0, 12);
    b.cyl(M.pale, 0.24, 0.32, 1.3, 8, s * 0.5, FEET + 0.1, 1.45);
  }

  // mantle: thick straight sides falling from the arms, closed at the back
  const mantle = (h, grow = 1, f = 0) => ring(h, [[1.5, -0.3], [2.08 - f, 0.75 + f], [2.62 * grow, 0.6 + f], [2.74 * grow, -1.25 * grow], [1.7, -2.15 * grow]]);
  b.add(C, loft([
    ring(1.75, [[1.5, -0.3], [1.9, 0.45], [2.2, 0.35], [2.3, -1.0], [1.5, -1.8]]),
    mantle(2.55), mantle(14.5),
  ]));
  for (const [lo, hi] of [[2.5, 2.78], [2.88, 3.16]]) b.add(M.pale, loft([mantle(lo, 1.03, 0.08), mantle(hi, 1.03, 0.08)]));

  // shoulders, and the short cape with a folded flap on each side of the chest
  b.add(C, loft([
    ring(13.95, [[2.7, 0.9], [2.78, -1.3], [1.7, -2.25]]),
    ring(16.2, [[2.95, 0.95], [2.95, -1.2], [1.7, -2.05]]),
    ring(17.45, [[2.95, 0.6], [2.95, -0.9], [1.6, -1.6]]),
    ring(17.95, [[0.95, 0.5], [1.0, -0.7], [0.8, -1.1]]),
  ]));
  for (const s of [-1, 1]) {
    const flap = (h, p) => p.map(([x, z]) => [s * x, Y(h), z]);
    b.add(C, loft([
      flap(13.92, [[1.28, 0.4], [1.28, 1.75], [1.75, 2.1], [2.8, 1.25], [2.82, 0.2]]),
      flap(16.0, [[1.08, 0.4], [1.08, 1.65], [1.8, 1.72], [2.97, 1.12], [2.97, 0.2]]),
      flap(17.6, [[0.85, 0.2], [0.85, 0.95], [1.5, 0.95], [2.9, 0.65], [2.9, 0]]),
    ]));
  }
  keyBand(b, [-1.25, Y(14.0), 1.86], [1.25, Y(14.0), 1.86], [0, 0, 1], 0.36, 7);
  keyBand(b, [-0.8, Y(17.15), 1.4], [0.8, Y(17.15), 1.4], [0, 0.1, 1], 0.26, 5);
  for (const h of [8, 10.2, 12.4]) {
    const z = lerp(2.32, 1.82, (Y(h) - Y(3)) / (Y(14.2) - Y(3)));
    symbol(b, at(0, Y(h), z + 0.03), 0.86);
  }

  // sacred heart
  const heart = new THREE.Shape();
  heart.moveTo(0, -0.5);
  heart.bezierCurveTo(-0.35, -0.25, -0.55, 0, -0.5, 0.22);
  heart.bezierCurveTo(-0.44, 0.48, -0.12, 0.46, 0, 0.25);
  heart.bezierCurveTo(0.12, 0.46, 0.44, 0.48, 0.5, 0.22);
  heart.bezierCurveTo(0.55, 0, 0.35, -0.25, 0, -0.5);
  b.add(M.pale, new THREE.ExtrudeGeometry(heart, { depth: 0.2, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 1, curveSegments: 5 }), at(0, Y(16.1), 1.48));
  b.box(M.pale, 0.09, 0.5, 0.12, 0, Y(16.4), 1.5);
  b.box(M.pale, 1.7, 0.07, 0.1, 0, Y(16.05), 1.52);

  for (const s of [-1, 1]) christArm(b, s, Y(17.5) - 17.5);
  christHead(b, Y(18) - 18);
  return b.build();
}

function christArm(b, side, up) {
  const m = new THREE.Matrix4().makeScale(side, 1, 1).setPosition(0, up, 0);
  // box sleeve with a keel below; [x, top, bottom, half depth]
  const section = ([x, hi, lo, d], g = 0) => {
    const e = lerp(hi, lo, 0.62);
    return [[x, hi + g, d * 0.86 + g], [x, e, d + g], [x + (hi - lo) * 0.12, lo - g, d * 0.45 + g], [x + (hi - lo) * 0.12, lo - g, -d * 0.45 - g], [x, e, -d - g], [x, hi + g, -d * 0.86 - g]];
  };
  const upper = [[2.4, 17.5, 15.05, 1.1], [4.75, 18.27, 16.2, 1.0]];
  const lower = [[3.4, 17.86, 15.95, 0.9], [4.9, 18.34, 16.15, 1.1], [7.0, 19.05, 17.35, 0.86]];
  b.add(M.concrete, loft(upper.map((r) => section(r)), 'x'), m);
  b.add(M.concrete, loft(lower.map((r) => section(r)), 'x'), m);
  // cuff with a key pattern, hollow end
  const c0 = [6.4, 18.85, 17.0, 0.93], c1 = [7.1, 19.09, 17.36, 0.86];
  b.add(M.pale, loft([section(c0, 0.05), section(c1, 0.05)], 'x'), m);
  b.add(M.shade, loft([section([7.08, 19.0, 17.5, 0.76]), section([7.13, 19.0, 17.5, 0.76])], 'x'), m);
  for (const f of [1, -1]) for (let i = 0; i < 3; i++) {
    const y = 18.72 - i * 0.42, z = f * (0.94 + i * 0.02);
    b.add(M.shade, new THREE.BoxGeometry(0.4, 0.08, 0.1), m.clone().multiply(at(6.72, y, z)));
    b.add(M.shade, new THREE.BoxGeometry(0.08, 0.26, 0.1), m.clone().multiply(at(6.56 + (i % 2) * 0.34, y - 0.14, z)));
  }
  // open hand: wrist, flat palm turned up and forward, long fingers
  const turn = new THREE.Matrix4().makeRotationZ(0.07).setPosition(6.9, 18.5, 0.1).multiply(new THREE.Matrix4().makeRotationX(0.65));
  const h = m.clone().multiply(turn);
  const thick = curve([[0, 0.3], [0.45, 0.24], [0.8, 0.17], [1, 0.12]]), wide = curve([[0, 0.34], [0.35, 0.36], [0.7, 0.52], [1, 0.46]]);
  b.add(M.pale, surface(14, 8, (u, v) => [lerp(0, 1.3, v), thick(v) * cos(u * TAU), wide(v) * sin(u * TAU)], { wrap: true, caps: true }), h);
  const finger = (from, to, r) => {
    const p = new THREE.Vector3(...from), q = new THREE.Vector3(...to), d = q.clone().sub(p);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
    b.add(M.pale, new THREE.CapsuleGeometry(r, d.length(), 2, 7), h.clone().multiply(new THREE.Matrix4().compose(p.add(q).multiplyScalar(0.5), quat, new THREE.Vector3(1, 1, 1))));
  };
  finger([1.15, 0, 0.36], [1.93, 0.04, 0.42], 0.1);
  finger([1.2, 0, 0.12], [2.12, 0.02, 0.14], 0.11);
  finger([1.2, 0, -0.12], [2.05, 0.02, -0.14], 0.105);
  finger([1.12, 0, -0.35], [1.8, 0.05, -0.42], 0.09);
  finger([0.45, 0.12, -0.3], [1.05, 0.42, -0.5], 0.11);
}

function christHead(b, up) {
  const place = at(0, up, 0), HC = 19.62;
  b.cyl(M.pale, 0.58, 0.7, 1.5, 16, 0, up + 17.3, 0.2);
  // long, narrow face with a short beard
  const faceZ = (x, y) => 0.34 + 1.02 * pow(max(0, 1 - y * y), 0.4) * (1 - 0.32 * (x / 0.8) ** 2);
  b.add(M.pale, surface(44, 30, (u, v) => {
    const t = u * TAU - TAU * Math.round(u), p = v * PI, y = -cos(p), r = pow(sin(p), 0.8), a = abs(t);
    const jaw = 1 - 0.27 * smooth(-0.15, -0.95, y);
    let z = 1.02 * r * cos(t);
    if (a < 1.4) {
      z -= 0.24 * bump(a, 0.42, 0.24) * bump(y, 0.17, 0.11); // eye sockets
      z -= 0.1 * bump(a, 0.75, 0.25) * bump(y, -0.3, 0.2); // hollow cheeks
      z -= 0.05 * bump(a, 0, 0.3) * bump(y, -0.41, 0.04); // mouth
      z += 0.2 * bump(a, 0.18, 0.3) * bump(y, -0.78, 0.2); // forked beard
    }
    return [0.82 * r * jaw * sin(t), HC + 1.42 * y, z + 0.34];
  }, { wrap: true }), place);
  const fy = (y) => up + HC + 1.42 * y;
  // nose: narrow bridge, broader tip
  b.add(M.pale, loft([
    [[-0.07, 0.42, 1.15], [0, 0.42, 1.36], [0.07, 0.42, 1.15]],
    [[-0.11, 0.05, 1.15], [0, 0.05, 1.48], [0.11, 0.05, 1.15]],
    [[-0.2, -0.2, 1.1], [0, -0.19, 1.56], [0.2, -0.2, 1.1]],
    [[-0.13, -0.27, 1.1], [0, -0.27, 1.42], [0.13, -0.27, 1.1]],
  ]), at(0, up + HC, 0));
  for (const s of [-1, 1]) {
    b.ball(M.pale, 0.18, 0.09, 0.12, s * 0.34, fy(0.16), faceZ(0.34, 0.16) - 0.15, 10);
    b.bar(M.pale, [s * 0.1, fy(0.29), 1.3], [s * 0.4, fy(0.32), 1.2], 0.06, 6);
    b.bar(M.pale, [s * 0.4, fy(0.32), 1.2], [s * 0.64, fy(0.25), 0.92], 0.06, 6, 0.03);
    b.bar(M.pale, [0, fy(-0.31), 1.22], [s * 0.32, fy(-0.4), 1.08], 0.07, 6, 0.04);
  }
  b.ball(M.pale, 0.2, 0.05, 0.1, 0, fy(-0.47), 1.2, 10);
  // smooth hood of hair, open round the face, spreading on to the shoulders
  const radius = curve([[17.5, 1.42], [18.1, 1.24], [18.8, 1.08], [19.6, 1.03], [20.3, 0.96], [20.8, 0.72], [21.08, 0.36], [21.17, 0.03]]);
  b.add(M.concrete, surface(44, 24, (u, v) => {
    const t = u * TAU - TAU * Math.round(u), h = lerp(21.17, 17.5, pow(v, 1.2)), r = radius(h);
    let z = r * 1.22 * cos(t) + 0.16;
    const limit = lerp(0.62, 0.78, smooth(19, 17.6, h));
    if (z > limit) z = lerp(z, limit - 0.5 * (1 - abs(sin(t))), smooth(20.72, 20.25, h));
    return [r * sin(t), h, z];
  }, { wrap: true, caps: true }), place);

  // halo: flat ring, flared spokes at the top and the sides, lightning rods
  const HY = 19.8, R = 2.2;
  const halo = new THREE.Shape().absarc(0, 0, R, 0, TAU, false);
  halo.holes.push(new THREE.Path().absarc(0, 0, R - 0.27, 0, TAU, true));
  b.add(M.concrete, new THREE.ExtrudeGeometry(halo, { depth: 0.26, bevelEnabled: false, curveSegments: 32 }), at(0, up + HY, -0.78));
  for (const a of [0, PI / 2, PI]) {
    const spoke = new THREE.Shape();
    spoke.moveTo(0.6, -0.2);
    spoke.quadraticCurveTo(1.5, -0.2, 1.93, -0.72);
    spoke.lineTo(2.05, 0);
    spoke.lineTo(1.93, 0.72);
    spoke.quadraticCurveTo(1.5, 0.2, 0.6, 0.2);
    spoke.closePath();
    const m = new THREE.Matrix4().makeRotationZ(a).setPosition(0, up + HY, -0.75);
    b.add(M.concrete, new THREE.ExtrudeGeometry(spoke, { depth: 0.2, bevelEnabled: false, curveSegments: 5 }), m);
    const pocket = new THREE.Shape([new THREE.Vector2(1.5, 0), new THREE.Vector2(1.88, -0.42), new THREE.Vector2(1.88, 0.42)]);
    b.add(M.shade, new THREE.ExtrudeGeometry(pocket, { depth: 0.24, bevelEnabled: false }), m);
  }
  const HZ = -0.65;
  for (const o of [-0.22, 0, 0.22]) b.bar(M.dark, [o, up + HY + R - 0.1, HZ], [o * 1.3, up + HY + R + (o ? 0.8 : 1.3), HZ], 0.03, 4);
  b.bar(M.dark, [0, up + HY + R + 1.1, HZ], [0, up + HY + R + 1.4, HZ], 0.07, 5);
  for (const s of [-1, 1]) for (const o of [-0.25, 0, 0.25]) b.bar(M.dark, [s * (R - 0.1), up + HY + o, HZ], [s * (R + (o ? 0.9 : 1.2)), up + HY + o * 1.4, HZ], 0.025, 4);
}

// front of the plinth curves gently inwards
const frontZ = (x, edge, z) => z - 0.75 * (1 - (x / edge) ** 2);

function christPlinth(b) {
  const LAND = 0.9, SOFFIT = LAND + 2.0, WALL = SOFFIT + 0.45;
  // plan with canted corners; e: half front, w: half width, zf: front edge
  const plan = (y, e, w, zf, cant = 2.5) => {
    const pts = [];
    for (let i = 0; i <= 10; i++) { const x = lerp(-e, e, i / 10); pts.push([x, y, frontZ(x, e, zf)]); }
    pts.push([w, y, zf - cant], [w, y, -zf + cant], [e, y, -zf], [-e, y, -zf], [-w, y, -zf + cant], [-w, y, zf - cant]);
    return pts;
  };
  // landing and broad stairs, which run on below grade for sloping ground
  b.box(M.stone, 19, LAND - FOOT, 17.5, 0, FOOT, 0.75);
  b.box(M.step, 19.2, 0.1, 17.7, 0, LAND - 0.02, 0.75);
  for (let i = 1; i < 12; i++) b.box(i % 2 ? M.stone : M.step, 13, LAND - i * 0.18 - FOOT, 0.45, 0, FOOT, 9.35 + i * 0.4);
  for (const s of [-1, 1]) b.add(M.stone, loft([-1, 1].map((e) => [[s * 6.8 + e * 0.35, FOOT, 9.4], [s * 6.8 + e * 0.35, FOOT, 14.2], [s * 6.8 + e * 0.35, -0.75, 14.2], [s * 6.8 + e * 0.35, 1.45, 9.4]]), 'x'));

  // recessed ground storey, flaring soffit, then walls that lean in towards the top
  b.add(M.plinth, loft([plan(LAND, 5.0, 6.1, 5.0), plan(SOFFIT, 5.0, 6.1, 5.0)]));
  b.add(M.stone, loft([plan(LAND, 5.1, 6.25, 5.1), plan(LAND + 0.55, 5.1, 6.25, 5.1)]));
  b.add(M.plinth, loft([plan(SOFFIT, 5.0, 6.1, 5.0), plan(WALL, 6.15, 7.6, 6.2), plan(DECK, 5.85, 7.2, 5.85)]));
  b.add(M.trim, loft([plan(DECK - 0.02, 5.95, 7.32, 5.97), plan(DECK + 0.16, 5.95, 7.32, 5.97)]));
  // lattice windows of the ground storey
  for (const s of [-1, 1]) {
    const m = at(s * 2.7, LAND + 1.12, frontZ(2.7, 5, 5) + 0.1, s * -0.08);
    b.add(M.trim, new THREE.BoxGeometry(2.1, 1.65, 0.24), m);
    b.add(M.dark, new THREE.BoxGeometry(1.75, 1.3, 0.28), m);
    const bar = (w, h, x, y) => b.add(M.trim, new THREE.BoxGeometry(w, h, 0.34), m.clone().multiply(at(x, y, 0)));
    for (const y of [-0.42, 0, 0.42]) bar(1.25, 0.12, 0, y);
    for (const x of [-0.62, 0.62]) { bar(0.12, 0.35, x, 0.48); bar(0.12, 0.35, x, -0.48); }
    bar(0.12, 1.3, 0, 0);
  }
  // fins on the canted corners and the sides
  const fins = (p, q, n) => {
    // p, q: bottom corners; the wall leans in by the same factor everywhere
    const nx = q[1] - p[1], nz = p[0] - q[0], len = hypot(nx, nz), sgn = sign(nx * (p[0] + q[0]) + nz * (p[1] + q[1]));
    for (let i = 0; i < n; i++) {
      const t = (i + 1) / (n + 1), x = lerp(p[0], q[0], t), z = lerp(p[1], q[1], t), f = 0.948;
      const o = 0.03, dx = (sgn * nx / len) * o, dz = (sgn * nz / len) * o;
      b.bar(M.fin, [x + dx, WALL + 0.3, z + dz], [x * lerp(1, f, 0.95) + dx, DECK - 0.35, z * lerp(1, f, 0.95) + dz], 0.17, 4);
    }
  };
  for (const s of [-1, 1]) {
    fins([s * 6.15, 6.2], [s * 7.6, 3.7], 5);
    fins([s * 7.6, 3.7], [s * 7.6, -3.7], 11);
    fins([s * 7.6, -3.7], [s * 6.15, -6.2], 5);
  }

  // Last Supper relief, set in the curved front
  const W = 4.75, y0 = WALL + 0.35, y1 = DECK - 0.4;
  const wallZ = (x, y) => { const t = (y - WALL) / (DECK - WALL), e = lerp(6.15, 5.85, t); return frontZ(x, e, lerp(6.2, 5.85, t)); };
  const people = [-3.3, -2.75, -2.25, -1.75, -1.25, -0.7, 0, 0.7, 1.2, 1.7, 2.2, 2.7, 3.2];
  const figureAt = (x, y) => {
    let d = 0;
    people.forEach((c, i) => {
      const head = i === 6 ? 2.45 : 2.12 + 0.17 * sin(i * 2.3) + 0.14 * abs(c) / 3.3;
      d = max(d, 0.42 * smooth(0.22, 0.12, hypot(x - c, (y - head) * 0.85)));
      d = max(d, 0.32 * smooth(0.27, 0.12, abs(x - c - 0.1 * sin(i * 1.7 + y * 3))) * smooth(head - 0.12, head - 0.4, y) * smooth(0.9, 1.1, y));
    });
    d = max(d, 0.46 * smooth(3.55, 3.4, abs(x)) * smooth(1.32, 1.22, y) * smooth(1.0, 1.06, y)); // table
    d = max(d, (0.26 + 0.07 * sin(x * 7)) * smooth(3.5, 3.35, abs(x)) * smooth(1.1, 1.0, y) * smooth(0.12, 0.25, y)); // cloth
    return d;
  };
  const patch = (fn, nu, nv) => surface(nu, nv, fn, { hint: [0, 0, 1] });
  b.add(M.bronze, patch((u, v) => {
    const x = lerp(-W, W, u), y = lerp(y0, y1, v);
    return [x, y, wallZ(x, y) + 0.06 + figureAt(x, (y - y0) * (3.2 / (y1 - y0))) * 1.05 + 0.02 * sin(x * 3) * sin(y * 4)];
  }, 120, 26));
  for (const s of [-1, 1]) {
    const x = s * 3.95, y = (y0 + y1) / 2 + 0.6;
    b.box(M.niche, 0.8, 1.2, 0.2, x, y - 0.6, wallZ(x, y) + 0.08, -s * 0.17);
    b.box(M.trim, 0.14, y1 - y0 + 0.2, 0.3, s * (W + 0.07), y0 - 0.1, wallZ(W, (y0 + y1) / 2));
  }
  for (const [y, h] of [[y0 - 0.12, 0.14], [y1, 0.14]]) for (let i = 0; i < 10; i++) {
    const x = lerp(-W, W, (i + 0.5) / 10), slope = (2 * 0.75 * x) / 6 ** 2;
    b.box(M.trim, 0.98, h, 0.3, x, y, wallZ(x, y), -slope);
  }

  // balustrade with rings and crosses
  const edge = plan(0, 5.8, 7.15, 5.8).map(([x, , z]) => [x, z]), top = DECK + 0.16;
  edge.forEach(([x, z], i) => {
    const [x2, z2] = edge[(i + 1) % edge.length], len = hypot(x2 - x, z2 - z), n = max(1, Math.round(len / 1.1));
    for (const y of [0.12, 0.98]) b.bar(M.trim, [x, top + y, z], [x2, top + y, z2], y > 0.5 ? 0.07 : 0.045, 5);
    const ang = Math.atan2(-(z2 - z), x2 - x);
    for (let j = 0; j < n; j++) {
      const c = (j + 0.5) / n, px = lerp(x, x2, c), pz = lerp(z, z2, c), m = at(px, top + 0.55, pz, ang);
      b.add(M.trim, new THREE.TorusGeometry(0.34, 0.035, 3, 12), m);
      b.add(M.trim, new THREE.BoxGeometry(0.05, 0.8, 0.05), m);
      b.add(M.trim, new THREE.BoxGeometry(0.6, 0.05, 0.05), m);
      b.box(M.trim, 0.09, 0.95, 0.09, lerp(x, x2, j / n), top, lerp(z, z2, j / n), ang);
    }
  });
  // floodlights aimed at the statue
  for (const [x, z] of [[-5.8, 5.8], [5.8, 5.8], [-5.8, -5.8], [5.8, -5.8]]) {
    const m = at(x, top + 1.35, z, Math.atan2(-x, -z)).multiply(new THREE.Matrix4().makeRotationX(-0.7));
    b.box(M.trim, 0.2, 1.1, 0.2, x, top, z);
    b.add(M.dark, new THREE.BoxGeometry(0.6, 0.42, 0.36), m);
    b.add(M.lamp, new THREE.BoxGeometry(0.5, 0.32, 0.08), m.clone().multiply(at(0, 0, 0.17)));
  }

  // white dome and the ladder stair up its front
  const profile = [];
  const R = 5.1, sunk = 2.2, a0 = Math.acos(sunk / R);
  for (let i = 0; i <= 10; i++) { const a = a0 * (1 - i / 10); profile.push(new THREE.Vector2(R * sin(a), R * cos(a) - sunk)); }
  b.add(M.plinth, new THREE.LatheGeometry(profile, 44), at(0, DECK + 0.1, 0));
  for (let i = 0; i < 10; i++) {
    const a = lerp(a0, 0.52, i / 9), y = R * cos(a) - sunk + DECK + 0.1, z = R * sin(a);
    b.box(M.shade, 1.15, 0.12, 0.42, 0, y + 0.03, z);
    for (const s of [-1, 1]) if (i < 9) {
      const a2 = lerp(a0, 0.52, (i + 1) / 9);
      b.bar(M.trim, [s * 0.65, y + 0.1, z], [s * 0.65, R * cos(a2) - sunk + DECK + 0.2, R * sin(a2)], 0.1, 4);
    }
  }
}

// ---------------------------------------------------------------- lighthouse

export function makeLighthouse() {
  const b = new Builder('lighthouse');
  const lathe = (mat, pts, seg = 40) => b.add(mat, new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), seg));
  // each entry is its own hard-edged band
  const bands = (mat, pts, seg) => { for (let i = 0; i < pts.length - 1; i++) lathe(mat, [pts[i], pts[i + 1]], seg); };

  // paved terrace and polished foot
  b.cyl(M.stone, 7.6, 7.6, -FOOT, 40, 0, FOOT, 0);
  b.cyl(M.paving, 7.7, 7.7, 0.1, 40, 0, -0.02, 0);
  b.cyl(M.base, 4.75, 4.85, 0.3, 40, 0, 0, 0);
  // tower wall with its sloped skirt
  bands(M.white, [[3.1, 0.3], [3.1, 0.85], [2.68, 1.25]]);
  lathe(M.white, [[2.68, 1.2], [2.55, 11.1]]);
  // rings between the buttresses
  for (const y of [4.1, 7.65]) bands(M.white, [[2.58, y - 0.24], [3.02, y - 0.12], [3.02, y + 0.14], [2.5, y + 0.16]]);
  // four buttresses on the diagonals, kicked out at the foot
  const rib = new THREE.Shape([[1.6, 0.3], [4.5, 0.3], [3.4, 3.35], [3.2, 11.8], [1.6, 11.75]].map((p) => new THREE.Vector2(...p)));
  const ribGeo = new THREE.ExtrudeGeometry(rib, { depth: 0.56, bevelEnabled: false }).translate(0, 0, -0.28);
  for (let i = 0; i < 4; i++) b.add(M.white, ribGeo, new THREE.Matrix4().makeRotationY(PI / 4 + (i * PI) / 2));
  // gallery: coved underside, solid parapet, light railing
  bands(M.white, [[2.55, 11.0], [3.42, 11.85], [3.45, 12.8], [3.2, 12.8], [3.2, 12.6], [0, 12.6]]);
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU, r = i % 6 ? 0.022 : 0.045;
    b.bar(M.trim, [sin(a) * 3.33, 12.8, cos(a) * 3.33], [sin(a) * 3.33, i % 6 ? 13.8 : 13.9, cos(a) * 3.33], r, 4);
  }
  for (const [y, r] of [[12.92, 0.025], [13.8, 0.04]]) b.add(M.trim, new THREE.TorusGeometry(3.33, r, 4, 48), new THREE.Matrix4().makeRotationX(PI / 2).setPosition(0, y, 0));
  // second drum with flat ribs
  bands(M.white, [[2.08, 12.6], [2.08, 14.5], [1.98, 14.75], [1.5, 14.8]]);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + PI / 6; b.box(M.white, 0.28, 2.05, 0.16, sin(a) * 2.1, 12.6, cos(a) * 2.1, a); }
  // glazed lantern, two rows of panes
  b.cyl(M.lantern, 1.56, 1.56, 1.95, 12, 0, 14.75, 0);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU, a2 = ((i + 1) / 12) * TAU, r = 1.6;
    b.bar(M.fin, [sin(a) * r, 14.75, cos(a) * r], [sin(a) * r, 16.7, cos(a) * r], 0.045, 4);
    for (const y of [14.82, 15.72]) b.bar(M.fin, [sin(a) * r, y, cos(a) * r], [sin(a2) * r, y, cos(a2) * r], 0.04, 4);
  }
  // pale cap, ball and mast
  bands(M.white, [[0, 16.62], [1.92, 16.62], [1.92, 16.86]]);
  lathe(M.white, [[1.92, 16.86], [1.62, 17.12], [1.1, 17.38], [0.5, 17.52], [0, 17.56]]);
  b.ball(M.white, 0.4, 0.36, 0.4, 0, 17.64, 0, 14);
  b.bar(M.dark, [0, 17.9, 0], [0, 21, 0], 0.05, 5, 0.03);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.4; b.bar(M.dark, [0, 20.4, 0], [sin(a) * 1.6, 17.1, cos(a) * 1.6], 0.012, 3); }

  // balustrade round the open side of the terrace
  const N = 44, from = 0.3 * PI, arc = 1.05 * PI, P = (i, r = 7.35) => { const a = from + (i / N) * arc; return [sin(a) * r, cos(a) * r]; };
  for (let i = 0; i <= N; i++) {
    const [x, z] = P(i), post = i % 11 === 0;
    if (post) b.box(M.trim, 0.36, 1.05, 0.36, x, 0.08, z, from + (i / N) * arc);
    else b.cyl(M.trim, 0.09, 0.12, 0.7, 6, x, 0.2, z);
    if (i < N) {
      const [x2, z2] = P(i + 1);
      b.bar(M.trim, [x, 0.95, z], [x2, 0.95, z2], 0.13, 5);
      b.bar(M.trim, [x, 0.16, z], [x2, 0.16, z2], 0.12, 4);
    }
  }

  // closed vaulted passage from the west side down to a small service building
  const vault = new THREE.Shape();
  vault.moveTo(-1.35, -2);
  vault.lineTo(1.35, -2);
  vault.lineTo(1.35, 1.9);
  vault.absarc(0, 1.9, 1.35, 0, PI, false);
  vault.closePath();
  const x0 = -10.4, len = 8.2, drop = 0.09;
  b.add(M.white, new THREE.ExtrudeGeometry(vault, { depth: len, bevelEnabled: false, curveSegments: 9 }),
    new THREE.Matrix4().makeRotationZ(drop).setPosition(x0, -0.65, 0).multiply(new THREE.Matrix4().makeRotationY(PI / 2)));
  b.box(M.stone, 4, 0.4 - FOOT, 3.1, -8.8, FOOT - 0.35, 0);
  const cx = -13.6;
  b.box(M.stone, 7.6, 0.25 - FOOT, 6, cx, FOOT, 0);
  b.box(M.white, 7, 3, 5.4, cx, 0.25, 0);
  b.box(M.trim, 7.5, 0.24, 5.9, cx, 3.25, 0);
  b.box(M.white, 7.1, 0.4, 5.5, cx, 3.49, 0);
  for (const x of [-2.3, 0, 2.3]) {
    archWindow(b, 1, 1.7, at(cx + x, 1.1, 2.7));
    archWindow(b, 1, 1.7, at(cx + x, 1.1, -2.7, PI));
  }
  for (const s of [-1, 1]) b.ball(M.lamp, 0.15, 0.15, 0.15, cx + s * 1.15, 2.6, 2.85, 8);
  const g = b.build();

  // two-sided light beam: turn it about y, show it at night
  const L = 260, R = 13, segs = 20, beam = new THREE.Object3D();
  beam.name = 'beam';
  beam.position.set(0, 15.75, 0);
  const pos = [], col = [], idx = [];
  for (const s of [-1, 1]) {
    const start = pos.length / 3;
    const rows = [[1, 0.3, 1], [L * 0.3, lerp(0.3, R, 0.3), 0.4], [L, R, 0]];
    for (const [x, r, k] of rows) {
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * TAU;
        pos.push(s * x, r * sin(a), r * cos(a));
        col.push(k, k, k);
      }
    }
    for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < segs; i++) {
      const p = start + j * segs + i, q = start + j * segs + ((i + 1) % segs);
      idx.push(p, q, q + segs, p, q + segs, p + segs);
    }
  }
  const cone = new THREE.BufferGeometry();
  cone.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  cone.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  cone.setIndex(idx);
  const light = new THREE.Mesh(cone, new THREE.MeshBasicMaterial({
    color: 0xffe6b0, vertexColors: true, transparent: true, opacity: 0.09, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false,
  }));
  light.castShadow = light.receiveShadow = false;
  beam.add(light);
  beam.visible = false;
  g.add(beam);
  return g;
}
