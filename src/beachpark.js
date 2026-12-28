// Structures of the Bãi Sau seafront park (Thùy Vân street, 2025), modelled from aerial photographs.
// Metres, y up, y = 0 the paving, +z towards the sea, -z towards the road, +x along the shore to the north-east.
import { nearWalk, oldWalks } from './parkLayout.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const { sin, cos, abs, min, max, hypot, atan2, round, PI } = Math;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0), DOWN = V(0, -1, 0);
const lerp = (a, b, t) => a + (b - a) * t;
const at = (x, y, z, ry = 0) => new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
const random = (seed) => () => { // mulberry32
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const std = (color, roughness, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
const glow = (color, emissive, night, extra = {}) => {
  const m = std(color, 0.6, { emissive, emissiveIntensity: 0, ...extra });
  m.userData.night = night;
  return m;
};
const PAINT = std(0xffffff, 0.8, { vertexColors: true, side: THREE.DoubleSide });
const BARS = std(0xc01522, 0.7, { transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false });
const GLASS = glow(0x5d7f8c, 0xffc070, 0.75, { roughness: 0.15, metalness: 0.2 });
const STRIP = glow(0xff6a5a, 0xffa04a, 2.2);
const LINE = glow(0xefebe2, 0xffb765, 2);
const LAMP = glow(0xfff4e0, 0xffdf9e, 3.5);
// surfaces that lamps would wash with light
const LIT_DECK = glow(0xb52a2b, 0xff6a3c, 0.16);
const LIT_PAVE = glow(0xc9c8c4, 0xffb060, 0.12);
const SOFFIT = glow(0xf4f1ea, 0xffb765, 0.55, { side: THREE.DoubleSide });

const C = {
  red: 0xc4141f, deck: 0xb52a2b, redFloor: 0xa93a35, white: 0xf5f3ee, sand: 0xc99b57, floor: 0xd8ccb8, edge: 0x908b82,
  dark: 0x484b52, grass: 0x6f8f35, bush: 0x3f6b26, soil: 0x7a4a2c, pave: 0xc9c8c4, stone: 0xa9a9a6, steel: 0xb8bcc0,
  pole: 0x5b6166, trunk: 0x7b6650, green: 0x4e6b2c, yellow: 0xf0b91e, blue: 0x1d8fc4, lime: 0x8ccb2b,
};

// Collects painted geometry (hex colour) or geometry with its own material, one mesh per material.
class Builder {
  constructor(name) {
    this.group = new THREE.Group();
    this.group.name = name;
    this.parts = new Map();
  }

  add(paint, geo, matrix) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (matrix) g.applyMatrix4(matrix);
    let mat = paint;
    if (typeof paint === 'number') {
      const c = new THREE.Color(paint), n = g.attributes.position.count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) c.toArray(a, i * 3);
      g.setAttribute('color', new THREE.BufferAttribute(a, 3));
      mat = PAINT;
    }
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(g);
  }

  // y is the bottom of boxes and cylinders
  box(p, w, h, d, x, y, z, ry = 0) { this.add(p, new THREE.BoxGeometry(w, h, d), at(x, y + h / 2, z, ry)); }
  cyl(p, r0, r1, h, seg, x, y, z, open = false) { this.add(p, new THREE.CylinderGeometry(r1, r0, h, seg, 1, open), at(x, y + h / 2, z)); }
  ball(p, rx, ry, rz, x, y, z, seg = 8) { this.add(p, new THREE.SphereGeometry(1, seg, max(4, seg * 0.7 | 0)).scale(rx, ry, rz), at(x, y, z)); }

  // round bar between two points
  bar(p, a, b, r, seg = 6, r2 = r) {
    const d = b.clone().sub(a), m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()));
    this.add(p, new THREE.CylinderGeometry(r2, r, d.length(), seg, 1, true), m.setPosition(a.clone().add(b).multiplyScalar(0.5)));
  }

  tube(p, pts, r, seg, sides = 5, closed = false) { this.add(p, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), seg, r, sides, closed)); }

  quads(p, rows, out) { // grid of points, smooth normals; the first real face is turned towards `out`
    const pos = [], idx = [], n = rows[0].length;
    for (const r of rows) for (const v of r) pos.push(v.x, v.y, v.z);
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n - 1; j++) {
      const a = i * n + j;
      idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1);
    }
    const v = (k) => V(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]), face = V(0, 0, 0);
    for (let k = 0; out && k < idx.length && face.lengthSq() < 1e-8; k += 3) face.copy(v(idx[k + 1])).sub(v(idx[k])).cross(v(idx[k + 2]).sub(v(idx[k])));
    if (out && face.dot(out) < 0) idx.reverse();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    this.add(p, g);
  }

  // flat area, and a slab with vertical sides; outlines are [x, z] lists
  flat(p, line, y, holes = []) { this.add(p, new THREE.ShapeGeometry(shape(line, holes)).rotateX(-PI / 2), at(0, y, 0)); }
  slab(p, line, y, h, holes = []) { this.add(p, new THREE.ExtrudeGeometry(shape(line, holes), { depth: h, bevelEnabled: false }).rotateX(-PI / 2), at(0, y, 0)); }

  // box section w x h swept along 3D points (y is its underside); w and h may be functions of 0..1
  sweep(p, pts, w, h, { shift = 0, closed = false, sides = 'tblr' } = {}) {
    const f = (v, t) => (typeof v === 'function' ? v(t) : v), n = pts.length, edges = [[], [], [], []];
    for (let i = 0; i < n; i++) {
      const a = pts[closed ? (i + n - 1) % n : max(i - 1, 0)], b = pts[closed ? (i + 1) % n : min(i + 1, n - 1)], c = pts[i], t = i / (n - 1);
      const l = hypot(b.x - a.x, b.z - a.z) || 1, nx = -(b.z - a.z) / l, nz = (b.x - a.x) / l, W = f(w, t) / 2, H = f(h, t);
      [[shift - W, 0], [shift + W, 0], [shift + W, H], [shift - W, H]].forEach(([u, v], k) => edges[k].push(V(c.x + nx * u, c.y + v, c.z + nz * u)));
    }
    if (closed) for (const e of edges) e.push(e[0]);
    const [bl, br, tr, tl] = edges;
    if (sides.includes('t')) this.quads(p, [tl, tr], UP);
    if (sides.includes('b')) this.quads(p, [br, bl], DOWN);
    if (sides.includes('l')) this.quads(p, [bl, tl], bl[0].clone().sub(br[0]));
    if (sides.includes('r')) this.quads(p, [tr, br], br[0].clone().sub(bl[0]));
    if (!closed) for (const [i, j] of [[0, 1], [n - 1, n - 2]]) this.quads(p, [[bl[i], br[i]], [tl[i], tr[i]]], pts[i].clone().sub(pts[j]));
  }

  tree(x, y, z, h, r) {
    this.cyl(C.trunk, 0.14, 0.09, h * 0.7, 5, x, y, z, true);
    for (const [dx, dy, dz, s] of [[0, 0, 0, 1], [0.6, -0.2, 0.3, 0.7], [-0.5, -0.1, -0.5, 0.75], [-0.1, 0.45, 0.4, 0.6]]) {
      this.add(C.bush, new THREE.IcosahedronGeometry(r * s, 0).scale(1, 0.75, 1), at(x + dx * r, y + h * 0.8 + dy * r, z + dz * r, dx * 5));
    }
  }

  build() {
    for (const [mat, list] of this.parts) {
      const mesh = new THREE.Mesh(mergeGeometries(list), mat);
      mesh.castShadow = mat !== BARS;
      mesh.receiveShadow = true;
      this.group.add(mesh);
    }
    return this.group;
  }
}

const shape = (line, holes) => {
  const s = new THREE.Shape(line.map(([x, z]) => new THREE.Vector2(x, -z)));
  s.holes = holes.map((h) => new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, -z))));
  return s;
};
// smooth line through [x, z] points, `per` samples for each
function smooth(pts, closed = true, per = 5) {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z)), closed, 'centripetal'), n = (closed ? pts.length : pts.length - 1) * per;
  return Array.from({ length: closed ? n : n + 1 }, (_, i) => { const p = c.getPoint(i / n); return [p.x, p.z]; });
}
const circle = (x, z, r, n = 28, a0 = 0, a1 = 2 * PI) => Array.from({ length: n }, (_, i) => { const a = lerp(a0, a1, i / (a1 - a0 > 6.28 ? n : n - 1)); return [x + r * cos(a), z + r * sin(a)]; });
function grow(line, d) { // offset a closed outline outwards
  let area = 0;
  line.forEach(([x, z], i) => { const [u, v] = line[(i + 1) % line.length]; area += x * v - u * z; });
  const s = area > 0 ? d : -d, n = line.length;
  return line.map(([x, z], i) => {
    const a = line[(i + n - 1) % n], b = line[(i + 1) % n], l = hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [x + s * (b[1] - a[1]) / l, z - s * (b[0] - a[0]) / l];
  });
}
const lift = (line, y = 0) => line.map(([x, z]) => V(x, y, z));

// ---------------------------------------------------------------- red walkway
// Plan traced from a vertical photo; its pixels are kept as coordinates here.
const P = ([x, y, ...r]) => [(940.5 - x) * 0.088, (478 - y) * 0.088, ...r];
const px = (s) => s.trim().split(/\s+/).map((q) => P(q.split(',').map(Number)));
const RAMP1 = '545,378,.1 500,393,.35 450,415,.75 400,447,1.15 355,485,1.6 318,525,2 301,560,2.3 308,585,2.5 335,599,2.7 375,600,2.85 430,590,3.05 480,576,3.2 530,561,3.3';
const RAMP2 = '790,452,.1 825,456,.5 870,440,1.05 910,410,1.7 945,378,2.3 985,357,2.8 1030,352,3.2 1060,362,3.3 1095,383,3.3 1150,388,3.3 1200,379,3.35 1260,356,3.4 1320,333,3.45 1370,319,3.5 1415,315,3.5 1460,324,3.45 1505,350,3.35 1545,390,3.1 1572,430,2.75 1581,465,2.35 1568,490,2 1540,501,1.7 1490,499,1.25 1440,485,.8 1400,466,.4 1368,447,.1';
const HANDRAIL = 1.15, THICK = 0.36;

function path3(text, step = 1) { // evenly spaced points; y is the deck level
  const c = new THREE.CatmullRomCurve3(px(text).map(([x, z, y]) => V(x, y, z)), false, 'centripetal');
  c.arcLengthDivisions = 600;
  return c.getSpacedPoints(round(c.getLength() / step));
}

function railing(b, pts, closed = false) { // pts at deck level, about 0.33 m apart
  const up = (d) => pts.map((p) => V(p.x, p.y + d, p.z));
  const thin = (q) => q.filter((_, i) => i % 3 === 0 || i === q.length - 1);
  b.sweep(C.red, thin(up(HANDRAIL)), 0.09, 0.07, { closed });
  b.sweep(C.red, thin(up(0.1)), 0.05, 0.06, { closed, sides: 'lr' });
  b.sweep(STRIP, thin(up(HANDRAIL - 0.09)), 0.07, 0.08, { closed, sides: 'blr' });
  const lo = thin(up(0.12)), hi = thin(up(HANDRAIL));
  if (closed) { lo.push(lo[0]); hi.push(hi[0]); }
  b.quads(BARS, [lo, hi]);
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length], o = pts[max(i - 1, 0)], ry = atan2(-(q.z - o.z), q.x - o.x), post = i % 6 === 0;
    b.add(C.red, new THREE.PlaneGeometry(post ? 0.1 : 0.045, HANDRAIL), at(p.x, p.y + HANDRAIL / 2, p.z, ry));
    if (post) b.add(C.red, new THREE.PlaneGeometry(0.08, HANDRAIL), at(p.x, p.y + HANDRAIL / 2, p.z, ry + PI / 2));
  });
}

function walkway(b, text, width, from, to) {
  const mid = path3(text), under = mid.map((p) => V(p.x, max(p.y - THICK, 0.02), p.z)), n = mid.length;
  b.sweep(C.red, under, width, (t) => min(THICK, path_y(mid, t) - 0.02), { sides: 'blr' });
  b.sweep(LIT_DECK, mid, (t) => width(t) - 0.16, 0.03, { sides: 't' });
  for (const s of [-1, 1]) {
    const edge = path3(text, 0.33), m = edge.length, line = edge.map((p, i) => {
      const a = edge[max(i - 1, 0)], c = edge[min(i + 1, m - 1)], l = hypot(c.x - a.x, c.z - a.z), w = width(i / (m - 1)) / 2 - 0.07;
      return V(p.x - (c.z - a.z) / l * s * w, p.y, p.z + (c.x - a.x) / l * s * w);
    });
    const free = line.filter((p) => !from.concat(to).some(([x, z, r]) => hypot(p.x - x, p.z - z) < r));
    // a ring interrupts the railing: split where points jump
    let run = [];
    free.forEach((p, i) => {
      if (i && p.distanceTo(free[i - 1]) > 1.5) { railing(b, run); run = []; }
      run.push(p);
    });
    railing(b, run);
  }
  for (let i = 6; i < n - 3; i += 5) {
    const p = mid[i];
    if (p.y > 1.1 && !from.concat(to).some(([x, z, r]) => hypot(p.x - x, p.z - z) < r + 0.5)) b.cyl(C.red, 0.2, 0.2, p.y - THICK, 8, p.x, 0, p.z, true);
  }
}
const path_y = (pts, t) => pts[round(t * (pts.length - 1))].y;

function ringDeck(b, x, z, y, R, r, gaps) {
  b.slab(C.red, circle(x, z, R, 36), y - THICK, THICK, [circle(x, z, r, 20)]);
  b.flat(LIT_DECK, circle(x, z, R - 0.08, 36), y + 0.03, [circle(x, z, r + 0.08, 20)]);
  railing(b, lift(circle(x, z, r + 0.08, 27), y), true);
  const cuts = gaps.map(([a, w]) => [a - w, a + w]).sort((p, q) => p[0] - q[0]);
  cuts.forEach(([, a], i) => {
    const e = i + 1 < cuts.length ? cuts[i + 1][0] : cuts[0][0] + 2 * PI, n = round((e - a) * R / 0.33);
    railing(b, lift(circle(x, z, R - 0.08, n, a, e), y));
  });
  for (let i = 0; i < 6; i++) { const a = i * PI / 3 + 0.4; b.cyl(C.red, 0.18, 0.18, y - THICK, 8, x + cos(a) * (R - 0.9), 0, z + sin(a) * (R - 0.9), true); }
}

function planter(b, line, h, fill = C.bush) { // low white wall around shrubs
  b.slab(C.white, line, 0, h, [grow(line, -0.4)]);
  b.flat(fill, grow(line, -0.35), h - 0.12);
}

function helicopter(b, x, z, ry) {
  const g = (dx, y, dz) => V(x + dx * cos(ry) + dz * sin(ry), y, z - dx * sin(ry) + dz * cos(ry));
  const c = g(0, 2.9, 0);
  b.add(C.green, new THREE.SphereGeometry(1, 12, 8).scale(1.75, 1.35, 1.3), at(c.x, c.y, c.z, ry));
  const n = g(1.05, 3.05, 0);
  b.add(0x9fc3cf, new THREE.SphereGeometry(1, 10, 6).scale(0.85, 0.7, 0.95), at(n.x, n.y, n.z, ry));
  b.bar(C.green, g(-1, 3.1, 0), g(-3.6, 3.7, 0), 0.6, 8, 0.25);
  const t = g(-3.7, 3.9, 0);
  b.add(C.green, new THREE.TorusGeometry(0.55, 0.16, 5, 12), at(t.x, t.y, t.z, ry));
  b.bar(C.dark, g(0, 4.1, 0), g(0, 4.75, 0), 0.12);
  for (const a of [0.5, 2.07]) b.box(C.green, 4.6, 0.08, 0.28, c.x, 4.7, c.z, ry + a);
  for (const [dx, dz] of [[0.9, 0.8], [0.9, -0.8], [-0.9, 0.8], [-0.9, -0.8]]) b.bar(C.dark, g(dx, 0, dz * 1.15), g(dx, 2.3, dz), 0.1);
  for (const s of [-1, 1]) b.sweep(C.green, [g(0.3, 1.9, s * 1.1), g(0.5, 1.2, s * 2), g(0.6, 0.45, s * 2.9), g(0.6, 0.25, s * 3.5)], 0.7, 0.12);
}

function playhouse(b, x, z) {
  for (const [dx, roof, h] of [[-2.2, C.lime, 1.5], [2.2, C.yellow, 1.9]]) {
    for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.cyl(C.dark, 0.09, 0.09, h + 2.1, 6, x + dx + u, 0, z + v, true);
    b.box(C.blue, 2.2, 0.15, 2.2, x + dx, h, z);
    for (const s of [-1, 1]) b.box(dx < 0 ? C.blue : C.yellow, 2, 0.75, 0.08, x + dx, h + 0.15, z + s);
    b.add(roof, new THREE.ConeGeometry(1.75, 1, 4, 1).rotateY(PI / 4), at(x + dx, h + 2.55, z));
  }
  b.box(C.dark, 2.3, 0.12, 1.1, x, 1.5, z);
  for (const s of [-0.5, 0.5]) b.box(C.blue, 2.3, 0.6, 0.06, x, 1.65, z + s);
  const slide = (p, pts) => { b.sweep(p, pts, 0.8, 0.08); for (const s of [-0.4, 0.4]) b.sweep(p, pts, 0.07, 0.3, { shift: s, sides: 'tlr' }); };
  slide(C.yellow, [V(x + 3.2, 1.9, z), V(x + 4, 1.55, z), V(x + 5.3, 0.55, z), V(x + 6.1, 0.25, z)]);
  slide(C.yellow, [V(x - 3.2, 1.5, z), V(x - 3.9, 1.2, z), V(x - 4.8, 0.45, z), V(x - 5.4, 0.22, z)]);
  slide(C.blue, [V(x - 2.2, 1.5, z - 1), V(x - 2.2, 1.1, z - 1.7), V(x - 2.2, 0.4, z - 2.7), V(x - 2.2, 0.22, z - 3.2)]);
}

export function makeRedLoop() {
  const b = new Builder('redLoop');
  const [r1x, r1z] = P([566, 552]), [r2x, r2z] = P([1077, 370]), R1 = 3.7, R2 = 2.9;
  // floors, from the lowest layer up
  b.flat(C.floor, smooth(px('545,366 600,362 655,372 705,398 750,428 800,446 850,440 895,408 935,372 985,350 1040,345 1120,372 1200,370 1300,335 1400,308 1470,312 1530,350 1580,410 1590,470 1560,512 1480,522 1400,528 1300,522 1210,505 1110,545 1000,580 900,604 830,622 735,638 640,622 560,612 480,600 380,612 310,602 292,560 320,510 390,440 470,395'), true, 4), 0.05);
  const under = [];
  for (const [s, i0, i1] of [[RAMP1, 17, 99], [RAMP2, 12, 50], [RAMP2, 48, 82]]) under.push(path3(s).slice(i0, i1));
  under.forEach((q, i) => b.sweep(C.redFloor, q.map((p) => V(p.x, 0.03, p.z)), (t) => 3.3 * min(1, 0.15 + 5 * t, 0.15 + 5 * (1 - t)), 0.075 - i * 0.004, { sides: 't', shift: i ? 0 : 0.8 }));
  b.flat(C.redFloor, circle(r1x, r1z, R1 + 0.4, 30), 0.112);
  b.flat(C.redFloor, circle(r2x, r2z, R2 + 1, 30), 0.112);
  b.sweep(C.redFloor, lift(smooth(px('545,378 600,371 650,380 700,404 745,434 792,452'), false, 6), 0.03), 2.3, 0.087, { sides: 't' });
  const sands = {
    heli: '553,384 562,402 545,430 510,446 452,452 425,452 470,424 520,400',
    swing: '375,520 395,500 440,505 456,530 440,560 400,567 372,550',
    crawl: '622,388 660,392 712,416 762,447 745,464 700,460 665,437 640,408',
    ring: '612,462 655,474 692,512 712,555 733,618 722,632 660,618 600,606 560,602 540,590 560,500',
    spring: '835,606 846,565 880,522 930,492 985,481 1040,490 1085,515 1112,540 1060,555 960,586 890,604',
    grove: '920,420 955,392 1000,372 1050,384 1100,402 1160,402 1210,394 1205,420 1180,447 1130,466 1075,452 1030,430 965,428',
    net: '1216,494 1265,446 1335,414 1430,416 1500,436 1535,470 1480,484 1420,478 1375,470 1350,500 1290,515 1245,506',
  };
  for (const k in sands) {
    const line = smooth(px(sands[k]), true, 4);
    if (k !== 'swing') b.flat(C.edge, grow(line, 0.75), 0.066);
    b.flat(C.sand, line, 0.1);
  }
  b.flat(C.sand, px('742,344 884,344 896,362 872,398 752,398'), 0.1);
  for (const s of ['355,545 365,510 385,488 430,474 508,468 474,490 462,510 470,560 440,578 390,580 362,568', '548,486 505,500 484,520 470,562 495,562 520,532 530,510',
    '575,395 600,390 632,403 650,428 658,440 640,440 612,420 585,416', '735,545 745,570 775,588 800,583 830,586 828,610 785,618 748,604 728,575']) b.flat(C.dark, smooth(px(s), true, 4), 0.083);

  const w1 = () => 2.5, w2 = (t) => 2.5 + 0.8 * max(0, 1 - abs(t - 0.72) * 5);
  walkway(b, RAMP1, w1, [[r1x, r1z, R1]], []);
  walkway(b, RAMP2, w2, [[r2x, r2z, R2]], []);
  const dir = (x, z, [u, v]) => atan2(v - z, u - x);
  ringDeck(b, r1x, r1z, 3.3, R1, 1.45, [[dir(r1x, r1z, P([525, 562])), 0.36]]);
  ringDeck(b, r2x, r2z, 3.3, R2, 1.25, [[dir(r2x, r2z, P([1040, 353])), 0.47], [dir(r2x, r2z, P([1105, 386])) + 2 * PI, 0.47]].map(([a, w]) => [(a + 2 * PI) % (2 * PI), w]));
  b.tree(r1x, 0, r1z, 7.4, 1.3);
  b.tree(r2x, 0, r2z, 7.2, 1.2);
  b.cyl(C.bush, 1.7, 1.5, 0.6, 14, r2x, 0.05, r2z);
  b.cyl(C.bush, 1.7, 1.5, 0.6, 14, r1x, 0.05, r1z);

  // switchback stair from the ring down to the playground
  const [sx, sz] = P([514, 548]), [lx, lz] = P([514, 516]);
  const flight = (x0, y0, z0, x1, y1, z1, w) => {
    const n = round((y0 - y1) / 0.17), dx = x1 - x0, dz = z1 - z0, l = hypot(dx, dz), ry = atan2(-dz, dx);
    for (let i = 0; i < n; i++) b.box(C.deck, l / n + 0.05, 0.17, w, lerp(x0, x1, (i + 0.5) / n), lerp(y0, y1, (i + 1) / n), lerp(z0, z1, (i + 0.5) / n), ry);
    for (const s of [-1, 1]) {
      const ox = -dz / l * s * w / 2, oz = dx / l * s * w / 2, m = round(l / 0.33), q = Array.from({ length: m + 1 }, (_, i) => V(lerp(x0, x1, i / m) + ox, lerp(y0, y1, i / m), lerp(z0, z1, i / m) + oz));
      railing(b, q);
      b.sweep(C.red, [V(x0 + ox, y0 - 0.35, z0 + oz), V(x1 + ox, y1 - 0.3, z1 + oz)], 0.1, 0.35);
    }
  };
  flight(sx, 3.25, sz, lx, 1.75, lz, 1.5);
  b.box(C.red, 1.9, 0.25, 1.9, lx, 1.5, lz + 0.9);
  railing(b, [0, 0.33, 0.66, 1, 1.33, 1.66, 1.9].map((d) => V(lx + 0.95 - d, 1.75, lz + 1.85)));
  railing(b, [0, 0.33, 0.66, 1, 1.33, 1.66, 1.9].map((d) => V(lx + 0.95, 1.75, lz - 0.05 + d)));
  b.cyl(C.red, 0.16, 0.16, 1.5, 8, lx, 0, lz + 0.9);
  flight(lx - 0.95, 1.75, lz + 0.9, lx - 3.8, 0.1, lz + 0.9, 1.5);

  // white planters and the long curved benches facing the path
  planter(b, smooth(px('735,508 758,495 785,500 803,520 820,543 812,553 792,543 770,533 745,530'), true, 4), 0.65);
  planter(b, smooth(px('888,592 903,562 945,536 1000,521 1055,519 1078,532 1060,546 980,571 902,597'), true, 4), 0.7);
  b.flat(C.grass, px('508,592 530,612 560,622 690,633 668,596 610,600 560,592'), 0.13);
  const bush = random(5);
  for (let i = 0; i < 16; i++) { const [x, z] = P([516 + bush() * 38 + i * 1.2, 598 + bush() * 16]); b.add(C.bush, new THREE.IcosahedronGeometry(0.8, 0), at(x, 0.35, z, i)); }
  const bench = (s) => {
    const line = lift(smooth(px(s), false, 5));
    b.sweep(C.white, line, 0.45, (t) => 0.25 + 0.85 * min(1, 5 * t, 5 * (1 - t)), { shift: 0.35 });
    b.sweep(C.white, line, 0.7, (t) => 0.2 + 0.28 * min(1, 5 * t, 5 * (1 - t)), { shift: -0.2 });
  };
  bench('548,615 580,628 630,634 692,638');
  bench('692,638 684,618 668,594');
  b.flat(C.grass, smooth(px('1322,508 1375,496 1440,512 1530,522 1585,520 1592,540 1500,540 1420,526 1365,512'), true, 4), 0.125);
  bench('1310,511 1360,509 1415,524 1490,540 1560,548 1598,547');

  // play equipment
  helicopter(b, ...P([500, 424]), 0.9);
  playhouse(b, ...P([815, 366]));
  const [wx, wz] = P([412, 533]); // swing frame
  for (const s of [-1, 1]) for (const d of [-1.2, 1.2]) b.bar(C.pole, V(wx + s * 2.8, 0, wz + d), V(wx + s * 2.5, 3, wz), 0.08);
  b.bar(C.yellow, V(wx - 2.5, 3, wz), V(wx + 2.5, 3, wz), 0.09);
  for (const s of [-1.4, 1.4]) {
    for (const d of [-0.5, 0.5]) b.bar(C.pole, V(wx + s + d, 3, wz), V(wx + s + d, 0.6, wz), 0.025, 3);
    b.box(s < 0 ? C.blue : C.red, 1.1, 0.08, 0.45, wx + s, 0.55, wz);
  }
  const [cx, cz] = P([738, 447]), [gx, gz] = P([668, 414]); // crawling tunnels
  for (let i = 0; i < 5; i++) b.add(i % 2 ? 0xf5d04a : C.yellow, new THREE.TorusGeometry(0.62, 0.28, 6, 10, PI).rotateY(PI / 2), at(cx - 1.3 + i * 0.62, 0.1, cz, 0.25));
  for (let i = 0; i < 4; i++) b.ball(i ? 0x3f9a34 : C.lime, 0.6, 0.6, 0.6, gx - 1.1 + i * 0.75, 0.55, gz + sin(i * 1.7) * 0.25);
  px('868,570 880,545 903,528 930,514 962,502 1000,500 1035,503 975,410 1165,425').forEach(([x, z], i) => { // spring riders
    b.cyl(C.pole, 0.12, 0.12, 0.45, 5, x, 0.1, z, true);
    b.ball([C.blue, C.yellow, C.red, C.lime][i % 4], 0.6, 0.32, 0.28, x, 0.72, z, 6);
    b.box([C.yellow, C.blue, C.lime, C.red][i % 4], 0.12, 0.55, 0.5, x + 0.4, 0.75, z);
  });
  const [dx, dz] = P([1105, 436]);
  b.add(C.white, new THREE.SphereGeometry(1.1, 10, 5, 0, 2 * PI, 0, PI / 2), at(dx, 0.1, dz));
  const [nx, nz] = P([1272, 474]); // rope net between steel hoops
  for (let i = 0; i < 4; i++) b.add(C.steel, new THREE.TorusGeometry(1.35, 0.07, 5, 14, PI), at(nx + 2.6 - i * 1.7, 0.1, nz - 0.6 + i * 0.45, 1.3));
  for (const a of [0.5, 1.05, PI / 2, 2.1, 2.65]) b.bar(C.blue, V(nx + 2.6, 0.1 + 1.35 * sin(a), nz - 0.6 + 1.35 * cos(a)), V(nx - 2.5, 0.1 + 1.35 * sin(a), nz + 0.75 + 1.35 * cos(a)), 0.03, 3);
  // steel slide off the ring
  const s0 = V(r1x - R1 - 0.1, 0, r1z - 0.6);
  b.bar(C.steel, s0.clone().setY(3), s0.clone().add(V(-0.8, 2.6, 0)), 0.5, 8);
  b.sweep(C.steel, [V(s0.x - 0.6, 2.2, s0.z), V(s0.x - 2, 1.2, s0.z - 0.2), V(s0.x - 3.2, 0.4, s0.z - 0.4), V(s0.x - 4, 0.25, s0.z - 0.5)], 0.9, 0.3);
  return b.build();
}

// ---------------------------------------------------------------- shell pavilion, sunken plaza, planters
const S = ([x, y]) => [(858 - x) * 0.0645, (566 - y) * 0.0645];
const sp = (s) => s.trim().split(/\s+/).map((q) => S(q.split(',').map(Number)));

// fan of ribs from the raised hinge down to a scalloped rim; inner and outer are the rib ends
function fan(b, inner, outer, hi, lo) {
  const top = [], low = [], n = outer.length, U = 6, T = 8;
  const y = (t) => lo + (hi - lo) * (1 - t) ** 1.55;
  for (let i = 0; i < (n - 1) * U + 1; i++) {
    const k = min(i / U | 0, n - 2), f = i / U - k, sag = 4 * f * (1 - f), mix = (a) => [lerp(a[k][0], a[k + 1][0], f), lerp(a[k][1], a[k + 1][1], f)];
    const a = mix(inner), c = mix(outer), row = [];
    for (let j = 0; j <= T; j++) {
      const t = j / T, e = t * (1 + 0.075 * sag);
      row.push(V(lerp(a[0], c[0], e), y(t) - sag * (0.12 + 0.24 * t) + 0.2 * t * t * sag, lerp(a[1], c[1], e)));
    }
    top.push(row);
    low.push(row.map((p) => V(p.x, p.y - 0.12, p.z)));
  }
  b.quads(C.white, top, UP);
  b.quads(SOFFIT, low, DOWN);
  b.quads(C.white, [top.map((r) => r[T]), low.map((r) => r[T])], top[0][T].clone().sub(top[0][0]));
  for (let i = 0; i < n; i++) {
    const [ax, az] = inner[i], [cx, cz] = outer[i], line = [];
    for (let j = 0; j <= T; j++) { const t = -0.05 + 1.05 * j / T; line.push(V(lerp(ax, cx, t), y(max(t, 0)) + (t < 0 ? 0.2 : 0) - 0.05, lerp(az, cz, t))); }
    b.sweep(C.white, line, 0.17, 0.2);
    // raking column under the rim and post at the hinge
    b.bar(C.white, V(lerp(ax, cx, 0.78), 0, lerp(az, cz, 0.78)), V(lerp(ax, cx, 0.9), y(0.9), lerp(az, cz, 0.9)), 0.17, 6, 0.12);
    b.bar(C.white, V(lerp(ax, cx, 0.03), 0, lerp(az, cz, 0.03)), V(lerp(ax, cx, 0.03), y(0.03), lerp(az, cz, 0.03)), 0.13, 6);
  }
}

export function makeShell() {
  const b = new Builder('shell');
  fan(b, sp('898,514 902,509 914,505 928,502 942,503 955,510 963,521'), sp('817,420 822,392 863,347 926,329 990,339 1049,375 1077,436'), 6.2, 2.5);
  fan(b, sp('880,486 874,494 868,504 863,517'), sp('822,430 797,452 799,484 814,508'), 4.1, 2.3);
  fan(b, sp('990,512 995,520 998,529 1001,538'), sp('1064,466 1080,489 1077,517 1064,537'), 4.1, 2.3);
  // glazed core and counter under the shell
  // Glazing and the bank of recessed service windows on the street side.
  for(const sign of [-1,1]) {
    b.box(GLASS,4.5,2.34,.17,-4.9+sign*5.95,.08,2.75);
    for(let i=-2;i<=2;i++) b.box(0x414a50,.075,2.45,.22,-4.9+sign*5.95+i*1.08,0,2.72);
  }
  b.box(0xc6c8c6,7.45,3.1,1.9,-4.9,0,3.33);
  for(let i=-2;i<=2;i++) b.box(0x43515a,.88,1.12,.16,-4.9+i*1.34,1.12,2.37);
  const [hx, hz] = S([938, 455]);
  b.cyl(GLASS, 2.6, 2.6, 2.5, 16, hx, 0, hz, true);
  b.cyl(C.white, 2.75, 2.75, 0.2, 16, hx, 2.5, hz);
  b.flat(LIT_PAVE, smooth(sp('790,470 812,395 870,335 940,318 1020,340 1080,390 1095,470 1075,545 1000,548 930,520 865,528 805,515'), true, 4), 0.06);

  // round sunken plaza: raised rim, seat steps going down to a dark floor
  const [qx, qz] = S([1226, 487]), ring = (r0, r1, y0, y1, p) => b.slab(p, circle(qx, qz, r1, 40), y0, y1 - y0, [circle(qx, qz, r0, 40)]);
  b.flat(0xdedcd6, smooth(sp('1105,455 1112,385 1165,342 1235,335 1310,360 1365,415 1388,480 1370,510 1300,540 1200,560 1130,520'), true, 4), 0.055);
  b.flat(C.dark, circle(qx, qz, 4.3, 40), 0.075);
  ring(4.3, 4.75, 0, 0.8, C.white);
  ring(3.7, 4.3, 0.06, 0.55, 0x77797b);
  ring(3.1, 3.7, 0.06, 0.32, 0x5f6265);
  b.cyl(C.stone, 0.9, 0.7, 0.4, 12, qx, 0.07, qz);
  b.add(LAMP, new THREE.TorusGeometry(3.06, 0.05, 4, 40).rotateX(PI / 2), at(qx, 0.22, qz));
  b.sweep(LINE, lift(circle(qx, qz, 4.28, 40), 0.58), 0.06, 0.06, { closed: true });

  // yin-yang garden
  const [yx, yz] = S([553, 560]), R = 15.1, wall = (q, h) => b.sweep(C.white, lift(smooth(q, false, 6)), 0.55, (t) => h * min(1, 0.35 + 6 * t, 0.35 + 6 * (1 - t)));
  b.flat(C.pave, circle(yx, yz, R, 56), 0.055);
  b.flat(C.dark, circle(yx, yz, R, 56), 0.07, [circle(yx, yz, R - 0.35, 56)]);
  b.flat(C.stone, circle(yx, yz, R - 0.35, 56), 0.062, [circle(yx, yz, R - 2.3, 56)]);
  b.flat(C.grass, [...smooth(sp('508,378 480,392 462,420 455,455 463,500 485,540 520,563 560,574 600,588 635,615 662,650 680,692'), false, 4),
    ...smooth(sp('655,712 600,730 594,700 578,660 545,632 500,617 455,620 420,635 390,660 372,620 361,570 368,510 395,450 440,405 490,380'), false, 4)], 0.1);
  wall(sp('513,378 480,392 462,420 455,455 463,500 485,540 520,563 560,574 600,588 635,615 662,650 682,692'), 1);
  wall(sp('390,660 420,635 455,620 500,617 545,632 578,660 594,700 600,730'), 0.9);
  const bushes = random(3);
  for (const [s, r] of [['567,467', 3.8], ['687,547', 2.15], ['493,694', 2.25]]) {
    const [x, z] = sp(s)[0];
    b.slab(C.white, circle(x, z, r, 28), 0, 0.75, [circle(x, z, r - 0.5, 28)]);
    b.flat(C.soil, circle(x, z, r - 0.45, 24), 0.55);
    for (let i = 0; i < r * 4; i++) { const a = i * 2.4, d = (r - 0.9) * (0.75 + 0.25 * bushes()); b.add(C.bush, new THREE.IcosahedronGeometry(0.45, 0), at(x + d * cos(a), 0.7, z + d * sin(a), a)); }
    b.tree(x, 0.5, z, 1.7 + r, r * 0.45);
    b.sweep(LINE, lift(circle(x, z, r + 0.02, 28), 0.06), 0.05, 0.06, { closed: true, sides: 'lr' });
  }
  for (const [x, z] of sp('410,455 420,540 440,592 520,592 580,625 635,680 380,600 460,460')) for (let i = 0; i < 3; i++) b.add(C.bush, new THREE.IcosahedronGeometry(0.75, 0), at(x + bushes() * 2 - 1, 0.45, z + bushes() * 2 - 1, i));
  return b.build();
}

// ---------------------------------------------------------------- arbor
export function makeArbor() {
  const b = new Builder('arbor'), R = 174, N = 37, half = 0.17; // arc of a large circle, bulging to the sea
  const p = (a, r, y) => V(R * sin(a), y, (R + r) * cos(a) - R + 1.25);
  const line = (r) => Array.from({ length: 31 }, (_, i) => p(lerp(-half, half, i / 30), r, 0));
  b.sweep(LIT_PAVE, line(0), 4.6, 0.07, { sides: 't' });
  for (const r of [-2.5, 2.5]) b.sweep(C.white, line(r), 0.5, 0.35);
  for (const r of [-2.22, 2.22]) b.sweep(LINE, line(r).map((q) => q.setY(0.22)), 0.06, 0.06, { sides: 'tlr' });
  for (let i = 0; i < N; i++) {
    const a = lerp(-half, half, (i + 0.5) / N), hoop = (pts, seg) => b.tube(C.white, pts.map(([z, y]) => p(a + 0.0024 * y, z, y)), 0.085, seg, 5); // hoops lean along the walk
    hoop([[2.5, 0.3], [2.52, 1.5], [2.2, 2.9], [1.35, 3.95], [0.1, 4.4], [-1.05, 4.15], [-1.65, 3.5], [-1.4, 2.95], [-0.8, 2.85], [-0.45, 3.2]], 26); // from the sea side, over the top, ending in a curl
    hoop([[-2.5, 0.3], [-2.52, 1.5], [-2.2, 2.9], [-1.35, 3.95], [0, 4.4]], 10);
  }
  return b.build();
}

// ---------------------------------------------------------------- cloud-roofed pavilion
export function makeWave() {
  const b = new Builder('wave');
  const w = (s) => s.split(' ').map((q) => { const [x, y] = q.split(',').map(Number); return [(x - 840) * 0.0247, (y - 375) * 0.0555]; });
  const roof = smooth(w('355,300 400,262 500,250 620,256 720,302 800,288 870,268 960,276 1060,290 1120,310 1165,372 1265,392 1322,462 1250,499 1130,482 1040,432 900,404 800,420 690,440 560,412 430,362'), true, 5);
  const hole = smooth(w('480,325 540,298 620,302 665,335 640,365 560,362'), true, 5);
  b.slab(C.white, roof, 4.35, 0.6, [hole]);
  b.slab(0xe4e4e2, grow(roof, -1.1), 4.95, 0.05, [grow(hole, 0.3)]);
  b.flat(0x8d9499, grow(roof, -1.5), 5.02, [grow(hole, 0.45)]);
  b.flat(SOFFIT, grow(roof, -0.25), 4.33, [hole]);
  b.flat(LIT_PAVE, grow(roof, 0.35), 0.06);
  const wall = grow(roof, -2.1);
  b.slab(GLASS, wall, 0.1, 4.25, [grow(hole, 0.5)]);
  wall.forEach(([x, z], i) => { if (i % 3 === 0) b.cyl(C.white, 0.05, 0.05, 4.3, 4, x, 0.05, z, true); });
  grow(roof, -0.9).forEach(([x, z], i) => { if (i % 8 === 0) b.cyl(C.white, 0.13, 0.13, 4.35, 8, x, 0, z, true); });
  stairWell(b,-8,8);
  return b.build();
}

// ---------------------------------------------------------------- skate bowls and basketball
export function makeSkate() {
  const b = new Builder('skate'), white = 0xe6ecec, grey = 0xb4b8b8;
  const floor = smooth([[34, -5], [33, -11], [28, -14.5], [20, -15], [14, -13], [10, -14.5], [3, -12.5], [-3, -10.5], [-12, -10], [-22, -8], [-30, -4], [-34, 4], [-33, 12], [-26, 15], [-14, 15.3], [-2, 14.5], [8, 14.6], [15, 13], [18, 10], [24, 9.2], [29, 5], [31, 0]], true, 4);
  b.flat(white, floor, 0.05);
  const wall = (q, h = 0.85) => b.sweep(C.white, lift(smooth(q, false, 5)), 0.4, h);
  wall([[31.5, -1], [34, -5], [33, -11], [28, -14.5], [20, -15], [14, -13], [10, -14.5], [3, -12.5], [-3, -10.8]]);
  wall([[8, 14.8], [15, 13], [17.5, 10], [23, 9.6], [28.5, 6.5], [31, 2.5]]);
  b.slab(C.white, smooth([[20, 6.5], [22, 4], [26, 3], [28, 1.5], [26.5, 0.8], [22, 1.8], [19, 4]], true, 4), 0, 0.3);
  b.flat(C.bush, grow(smooth([[20, 6.5], [22, 4], [26, 3], [28, 1.5], [26.5, 0.8], [22, 1.8], [19, 4]], true, 4), -0.25), 0.33);

  // bowls sunk into a raised dark deck, so that nothing goes below the paving
  const D = 0.8, lobes = (x, z, r, f, n = 48) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * PI, k = r * f(a); return [x + k * cos(a), z + k * sin(a) * 0.86]; });
  const bowls = [
    [-4.2, 5.9, 6.4, (a) => 1 + 0.17 * cos(3 * a + 0.5) + 0.06 * sin(5 * a)],
    [-18.5, 7.9, 5.4, (a) => 1 + 0.12 * cos(2 * a + 0.8) + 0.08 * sin(3 * a)],
  ];
  const deck = smooth([[5, 3], [6.4, 8], [4, 13.6], [-3, 14], [-10, 13], [-17, 14.6], [-24, 14], [-26, 9], [-25, 3.5], [-19, 2], [-12.5, 1.6], [-8, -0.8], [-2, -1.6], [2.5, -0.6]], true, 5);
  b.slab(C.dark, deck, 0, D, bowls.map((q) => lobes(...q)));
  for (const [x, z, r, f] of bowls) {
    const rows = [[1, D], [0.95, D * 0.62], [0.88, D * 0.33], [0.79, D * 0.14], [0.68, 0.07]].map(([k, y]) => { const l = lift(lobes(x, z, r * k, f), y); return [...l, l[0]]; });
    b.quads(grey, rows, UP);
    b.flat(0xc6cccd, lobes(x, z, r * 0.69, f), 0.07);
    b.sweep(C.white, lift(lobes(x, z, r * 1.01, f), D - 0.02), 0.3, 0.1, { closed: true });
  }
  b.slab(C.dark, smooth([[-10.2, 10.4], [-11.4, 12], [-12.8, 11], [-11.6, 9.6]], true, 4), D, 0.35); // hump between the bowls
  // round pool at the far end with a raised back wall
  const pool = circle(-29.8, 6.5, 4.6, 32);
  b.slab(C.stone, circle(-29.8, 6.5, 4.9, 32), 0, 0.6, [pool]);
  b.quads(grey, [[4.6, 0.6], [4.2, 0.3], [3.6, 0.12], [3, 0.075]].map(([r, y]) => { const l = lift(circle(-29.8, 6.5, r, 32), y); return [...l, l[0]]; }), UP);
  b.flat(0xc6cccd, circle(-29.8, 6.5, 3.05, 32), 0.075);
  b.sweep(C.white, lift(circle(-29.8, 6.5, 4.75, 20, PI * 0.55, PI * 1.5), 0.5), 0.3, (t) => 0.1 + 0.9 * sin(PI * t));

  // street section: ramps and boxes
  const wedge = (x, z, l, w, h, p) => b.quads(p, [[V(x - l, 0.05, z - w), V(x - l, 0.05, z + w)], [V(x - l * 0.35, h, z - w), V(x - l * 0.35, h, z + w)], [V(x + l * 0.35, h, z - w), V(x + l * 0.35, h, z + w)], [V(x + l, 0.05, z - w), V(x + l, 0.05, z + w)]], UP);
  const ramp = (x, z, l, w, h, p) => { wedge(x, z, l, w, h, p); for (const s of [-w, w]) b.quads(p, [[V(x - l, 0.05, z + s), V(x + l, 0.05, z + s)], [V(x - l * 0.35, h, z + s), V(x + l * 0.35, h, z + s)]], V(0, 0, s)); };
  ramp(-14.5, -5, 1.6, 2.6, 1.1, C.white);
  ramp(-5.8, -5.6, 2, 2.6, 0.45, grey);
  b.box(C.dark, 0.3, 0.35, 3, -5.8, 0.45, -5.6, 1.2);
  ramp(0.8, -5.5, 1.3, 2.8, 0.75, C.stone);
  b.bar(C.steel, V(-11, 0.5, -3), V(-8.4, 0.5, -3.4), 0.05);
  for (const [x, z] of [[-11, -3], [-8.4, -3.4]]) b.cyl(C.steel, 0.05, 0.05, 0.5, 5, x, 0, z);

  // two painted half courts, hoops facing each other's backs as in the photo
  const court = (x, pale, deep) => {
    const z = -5.2, r = 6, arc = (q, a0, a1, n = 24) => circle(x - 0.6, z, q, n, a0, a1);
    b.flat(0xf2f5f5, [[x - 1.1, z - r - 0.6], [x - 1.1, z + r + 0.6], [x + 7.6, z + r + 0.6], [x + 7.6, z - r - 0.6]], 0.062);
    b.flat(deep, arc(r, -PI / 2, PI / 2), 0.075);
    b.flat(0xdfe6e8, [[x - 0.6, z - 1.7], [x - 0.6, z + 1.7], [x + 3.9, z + 1.7], [x + 3.9, z - 1.7]], 0.088);
    b.flat(pale, circle(x + 3.9, z, 1.7, 24), 0.1);
    b.flat(C.white, circle(x + 3.9, z, 1.72, 24), 0.112, [circle(x + 3.9, z, 1.6, 24)]);
    b.sweep(C.white, lift(arc(r, -PI / 2, PI / 2), 0.03), 0.12, 0.085, { sides: 't' });
    b.box(C.pole, 0.18, 3.1, 0.18, x - 0.9, 0, z);
    b.bar(C.pole, V(x - 0.9, 3, z), V(x + 0.3, 3.3, z), 0.08);
    b.box(C.white, 0.08, 1.1, 1.8, x + 0.32, 2.85, z);
    b.box(C.red, 0.04, 0.45, 0.6, x + 0.38, 3.05, z);
    b.add(C.red, new THREE.TorusGeometry(0.23, 0.025, 4, 10).rotateX(PI / 2), at(x + 0.64, 3.05, z));
    b.cyl(0xffffff, 0.14, 0.23, 0.4, 8, x + 0.64, 2.64, z, true);
  };
  court(6.2, 0x55b3dd, 0x2273b4);
  court(20, 0x2f8fc6, 0x4fb0dc);
  for (const [x, z] of [[14.5, 4.2], [28, -12.4]]) { // lamp posts
    b.cyl(C.pole, 0.09, 0.06, 6, 6, x, 0, z);
    for (const s of [-0.5, 0.5]) { b.box(C.pole, 0.6, 0.1, 0.3, x + s, 5.95, z); b.box(LAMP, 0.5, 0.05, 0.24, x + s, 5.9, z); }
  }
  return b.build();
}

// ---------------------------------------------------------------- small pieces
// Cột Cờ, February 2026. The bronze breaching whale rises out of curled
// breakers. Local +x points along the coast. Dimensions in metres.
export function makeWhale() {
  const b = new Builder('whale');
  const bronze = std(0x59796a,.44,{metalness:.33,side:THREE.DoubleSide});
  const ridge = std(0x94a280,.39,{metalness:.27});
  // Bake the two uplight directions into the statue's night material only.
  for (const mat of [bronze,ridge]) {
    mat.emissive.setHex(0xffc07b);
    mat.userData.night=mat === bronze ? .48 : .68;
    mat.emissiveIntensity=0;
    mat.onBeforeCompile = shader => {
      shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>', `
        vec3 n = inverseTransformDirection(normal,viewMatrix);
        float key = max(dot(n,normalize(vec3(.76,-.52,.38))),0.);
        float rim = max(dot(n,normalize(vec3(-.85,-.48,-.22))),0.);
        totalEmissiveRadiance *= (.09 + key*key + rim*vec3(.22,.65,1.1));
      `);
    };
  }
  const water = glow(0x386276,0x117fb5,.45,{roughness:.18});
  b.cyl(0x888b90,10.7,10.7,.42,80,0,0,0);
  b.cyl(water,10.25,10.25,.05,80,0,.39,0);
  b.sweep(C.white,lift(circle(0,0,10.48,96),.42),.46,.12,{closed:true});
  b.cyl(0x41494c,3.7,3.55,.38,60,0,.43,0);
  const spray = glow(0xb7ddee,0x63bcff,1.45,{transparent:true,opacity:.62,depthWrite:false});
  for(let i=0;i<64;i++) {
    const a=i*PI/32, p=(r,y)=>V(r*cos(a),y,r*sin(a));
    b.cyl(LAMP,.095,.095,.12,6,9.98*cos(a),.44,9.98*sin(a));
    if(i%2) continue;
    b.cyl(C.steel,.11,.08,.24,6,6*cos(a),.44,6*sin(a));
    b.tube(spray,Array.from({length:11},(_,j)=>{
      const t=j/10;
      return p(6+3.35*t,.68-.24*t+4*t*(1-t)*(i%4?1.2:.72));
    }),.032,10,4);
  }
  b.ball(bronze,3.55,1.17,3.5,0,1.24,0,32);
  // Variable-radius water crests on both sides of the pedestal.
  for (let i=0;i<9;i++) {
    const a=i*2*PI/9, h=i%3===0?3.65:2.4+.42*sin(2*a);
    const crest = new THREE.CatmullRomCurve3([V(3.38,.88,-.5),V(2.94,1.83,.2),
      V(2.18,h,.68),V(1.77,h+.13,.95),V(1.71,h-.19,1.28)]);
    const rows=[];
    for(let j=0;j<=18;j++) {
      const t=j/18, q=crest.getPoint(t), tangent=crest.getTangent(t);
      const u=V(0,0,1).cross(tangent).normalize(), v=tangent.clone().cross(u);
      rows.push(Array.from({length:17},(_,k)=>{
        const f=k*PI/8, r=.91-.82*t;
        return q.clone().addScaledVector(u,r*cos(f)).addScaledVector(v,1.19*r*sin(f)).applyAxisAngle(UP,a);
      }));
    }
    b.quads(bronze,rows);
    b.tube(ridge,rows.map(r=>r[8]),.045,18);
  }
  // The two large curling waves frame the opening under the whale's jaw.
  for(const side of [-1,1]) {
    const curl = new THREE.CatmullRomCurve3([[1,1.4,2],[2.3,2.6,1.75],[2.48,4,1.4],[1.62,5.32,1.1],[.8,5.05,1],[.95,4.55,1]].map(([x,y,z])=>V(x,y,z*side)));
    const rows=[];
    for(let i=0;i<=26;i++) {
      const t=i/26,p=curl.getPoint(t),d=curl.getTangent(t);
      const u=V(-d.y,d.x,0).normalize(),v=u.clone().cross(d);
      rows.push(Array.from({length:17},(_,j)=>{
        const r=.86-.72*t, a=j*PI/8;
        return p.clone().addScaledVector(u,r*cos(a)).addScaledVector(v,r*sin(a));
      }));
    }
    b.quads(bronze,rows);
    b.tube(ridge,rows.map(row=>row[2]),.038,26);
  }
  // Centreline, elevation, lateral and vertical radii from tail to snout.
  const section=[[-1.45,1.85,.55,.57],[-2.15,3.5,.63,.69],[-2.04,5,.92,.87],
    [-1.15,6.36,1.24,1.08],[.42,7.13,1.42,1.23],[2.1,7.79,1.24,.95],
    [3.38,8.13,.81,.64],[4.05,8.25,.36,.37],[4.19,8.25,.02,.025]];
  const curve=new THREE.CatmullRomCurve3(section.map(([x,y])=>V(x,y,0)));
  const body = (t,a) => {
    const u=t*(section.length-1), i=min(section.length-2,u|0);
    const r=k=>lerp(section[i][k],section[i+1][k],u-i);
    const p=curve.getPoint(t), d=curve.getTangent(t);
    return p.add(V(-d.y,d.x,0).multiplyScalar(cos(a)*r(3))).add(V(0,0,sin(a)*r(2)));
  };
  b.quads(bronze,Array.from({length:57},(_,j)=>Array.from({length:41},(_,i)=>body(j/56,i*PI/20))));
  for (let i=-7;i<=7;i++) b.tube(ridge,Array.from({length:21},(_,j)=>body(.34+j*.03,PI+i*.165)),.024,24,5);
  for(const side of [-1,1]) {
    const eye=body(.56,side*1.51);
    b.ball(0x172620,.122,.088,.091,eye.x,eye.y,eye.z,12);
    b.tube(0x263e37,[.55,.65,.75,.85,.95].map(t=>body(t,side*1.37)),.036,18);
    const fins=[];
    for(let i=0;i<=18;i++) {
      const t=i/18, w=(1-t)**.62;
      fins.push(Array.from({length:15},(_,j)=>{
        const a=j*PI/7;
        return V(.42-2.3*t+.65*w*cos(a),7.05+.65*sin(PI*t)-.36*t+.19*w*sin(a),side*(1.02+3.65*t));
      }));
    }
    b.quads(bronze,fins);
    for(let i=0;i<7;i++){
      const p=body(.69+i*.037,side*(.45+.2*(i%2)));
      b.ball(ridge,.077,.074,.078,p.x,p.y,p.z);
    }
  }
  const group=b.build();
  const bounds=new THREE.Box3().setFromObject(group);
  group.scale.y=8.8/bounds.max.y;
  return group;
}

export function makeMast() {
  const b = new Builder('mast');
  b.cyl(C.stone, 0.55, 0.5, 0.5, 8, 0, 0, 0);
  b.cyl(C.pole, 0.24, 0.12, 17.2, 8, 0, 0.5, 0);
  for (const [y, n] of [[16.4, 4], [17.5, 4]]) {
    b.box(C.pole, 3, 0.12, 0.12, 0, y, 0);
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
      const m = new THREE.Matrix4().makeRotationX(s * 0.55).setPosition(-1.2 + i * 0.8, y + 0.1, s * 0.25);
      b.add(C.dark, new THREE.BoxGeometry(0.55, 0.45, 0.22), m);
      b.add(LAMP, new THREE.BoxGeometry(0.46, 0.36, 0.05), m.clone().multiply(at(0, 0, s * 0.12)));
    }
  }
  for (const y of [15.2, 15.7]) b.box(C.pole, 0.9, 0.06, 0.9, 0, y, 0);
  return b.build();
}

export function makeTent() {
  const b = new Builder('tent'), n = 6, W = 60, T = 8, rows = [], H = 4.3;
  for (let j = 0; j <= T; j++) {
    const s = j / T, row = [];
    for (let i = 0; i <= W; i++) {
      const a = i / W * 2 * PI, k = abs(cos(a * n / 2)) ** 5, R = lerp(2.75, 4.5, k), e = lerp(2.15, 0.06, k);
      row.push(V(R * s * cos(a), e * s ** 1.3 + H * (1 - s) ** 1.7 + 1.5 * s * (1 - s), R * s * sin(a)));
    }
    rows.push(row);
  }
  b.quads(SOFFIT, rows, UP);
  b.cyl(C.steel, 0.07, 0.05, H + 0.35, 6, 0, 0, 0);
  for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; b.cyl(C.pole, 0.06, 0.06, 0.35, 5, 4.45 * cos(a), 0, 4.45 * sin(a)); }
  return b.build();
}

// White timber lookout with blue rails and a ventilated double gable.
// Tuổi Trẻ photo of Bãi Sau, 31 August 2025. Local +z faces the sea.
export function makeLifeguard() {
  const b = new Builder('lifeguard'), floor = 1.86, blue = 0x18599b, wood = 0xeee9de;
  b.box(wood,4.5,.19,3.7,0,floor-.19,0);
  for (const side of [-1,1]) {
    for(const x of [-1.65,0,1.65]) {
      b.bar(wood,V(.8*x,0,side*1.13),V(x,floor,side*1.55),.115,4);
      b.bar(wood,V(x,0,side*1.1),V(0,floor,-side*1.5),.078,4);
    }
    b.bar(wood,V(-1.3,0,side*1.13),V(1.65,floor,side*1.55),.084,4);
    b.bar(wood,V(1.3,0,side*1.13),V(-1.65,floor,side*1.55),.084,4);
    for(let i=0;i<=6;i++) b.box(blue,.09,1.04,.09,-2.16+.72*i,floor,side*1.77);
    for(let i=1;i<5;i++) if(side<0 || i===1 || i===4) b.box(blue,.09,1.04,.09,side*2.16,floor,-1.77+i*.708);
    for(const h of [.18,.92]) {
      b.box(blue,4.4,.064,.064,0,floor+h,side*1.77);
      for(const t of [-1,1]) b.box(blue,.064,.064,side===1?1.12:1.77,side*2.16,floor+h,t*(side===1?1.21:.885));
    }
    b.bar(wood,V(3.45,.04,side*.52),V(2.18,floor,side*.52),.118,4);
  }
  for(let i=1;i<=8;i++) b.box(wood,.24,.065,1.05,3.45-i*.153,floor*i/9,0);
  b.box(wood,2.16,2.37,1.95,0,floor,0);
  for(const side of [-1,1]) {
    b.box(blue,.86,1.88,.08,0,floor,side*.99);
    b.box(GLASS,.71,1.81,.09,0,floor,side*1.01);
    b.box(GLASS,.07,.75,1.24,side*1.09,floor+1.05,0);
    for(let i=1;i<13;i++) for(const t of [-1,1]) b.box(0xd6d2c9,.63,.014,.02,t*.76,floor+i*.17,side*.98);
  }
  for(const [y,w,d] of [[floor+2.85,2.32,3.45],[floor+3.63,1.7,2.84]]) {
    b.box(wood,2.15,.8,1.94,0,y-1.22,0);
    for(const z of [-.97,.97]) {
      const face = [[-1.075,y-.42],[1.075,y-.42],[0,y]];
      b.add(wood,new THREE.ShapeGeometry(new THREE.Shape(face.map(p=>new THREE.Vector2(...p)))),at(0,0,z));
    }
    for(const side of [-1,1]) {
      const ridge=V(0,y,0), edge=V(side*w,y-w*.39,0);
      b.sweep(0x5f4038,[ridge,edge],d,.09);
      for(const t of [-1,1]) b.bar(wood,V(0,y,t*d/2),V(edge.x,edge.y,t*d/2),.084,4);
      for(let i=-3;i<=3;i++) b.bar(wood,V(0,y-.07,i*d/7),V(edge.x,edge.y-.07,i*d/7),.05,4);
    }
  }
  return b.build();
}

// ---------------------------------------------------------------- beach life, instanced
const CLOTH = [0xf2f2ee, 0xd8343a, 0x24395e, 0x1f1f22, 0x3f8fc9, 0xf0a92c, 0x3b8c5a, 0xe77aa5, 0x8a8f96, 0xf4d9b0];
const geo = (f) => { const b = new Builder(''); f(b); return mergeGeometries(b.parts.get(PAINT)); };
let parts;
const figures = () => parts ??= {
  stand: geo((b) => {
    for (const s of [-1, 1]) { b.box(0xc08a64, 0.12, 0.42, 0.13, s * 0.09, 0, 0.02 * s); b.box(0xc08a64, 0.08, 0.52, 0.09, s * 0.25, 0.8, 0.03); }
    b.add(0xc08a64, new THREE.OctahedronGeometry(0.125, 0).scale(0.9, 1.2, 1), at(0, 1.5, 0.01));
    b.add(0x1c1715, new THREE.OctahedronGeometry(0.14, 0).scale(1, 0.85, 1), at(0, 1.55, -0.04));
  }),
  standCloth: geo((b) => { b.box(0xffffff, 0.38, 0.55, 0.2, 0, 0.82, 0); b.box(0x8c8c8c, 0.34, 0.42, 0.2, 0, 0.41, 0); }),
  sit: geo((b) => {
    for (const s of [-1, 1]) { b.box(0xc08a64, 0.13, 0.12, 0.62, s * 0.11, 0.05, 0.5, s * 0.15); b.box(0xc08a64, 0.08, 0.45, 0.09, s * 0.25, 0.15, 0.08); }
    b.add(0xc08a64, new THREE.OctahedronGeometry(0.125, 0).scale(0.9, 1.2, 1), at(0, 0.84, 0));
    b.add(0x1c1715, new THREE.OctahedronGeometry(0.14, 0).scale(1, 0.85, 1), at(0, 0.89, -0.05));
  }),
  sitCloth: geo((b) => { b.box(0xffffff, 0.38, 0.52, 0.22, 0, 0.17, 0); b.box(0x8c8c8c, 0.36, 0.17, 0.38, 0, 0.02, 0.1); }),
};
const dummy = new THREE.Object3D(), tint = new THREE.Color();
function instances(name, geometry, items) { // items: [x, y, z, heading, colour, scale]
  const mesh = new THREE.InstancedMesh(geometry, PAINT, items.length);
  mesh.name = name;
  items.forEach(([x, y, z, ry, c = 0xffffff, s = 1], i) => {
    dummy.position.set(x, y, z); dummy.rotation.set(0, ry, 0); dummy.scale.setScalar(s); dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, tint.set(c));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
function addPeople(group, standing, sitting) {
  const f = figures();
  for (const [k, list] of [['stand', standing], ['sit', sitting]]) if (list.length) {
    group.add(instances(k, f[k], list.map(([x, y, z, h, , s]) => [x, y, z, h, 0xffffff, s])), instances(k + 'Cloth', f[k + 'Cloth'], list));
  }
}

export function makePeople(list) {
  const g = new THREE.Group(), r = random(11);
  g.name = 'people';
  addPeople(g, list.map(([x, y, z, h = 0]) => [x, y, z, h, CLOTH[r() * CLOTH.length | 0], 0.94 + r() * 0.12]), []);
  return g;
}

export function makeBeachLife(spots) {
  const g = new THREE.Group(), r = random(2025), sets = [], canopy = [], standing = [], sitting = [];
  g.name = 'beachLife';
  const PINK = 0xe8308f, ROSE = 0xf06aa8, BLUE = 0x3f78c8, WHITE = 0xfafafa;
  spots.forEach(([X, Y, Z, H = 0], k) => {
    const put = (x, z, h, ...rest) => [X + x * cos(H) + z * sin(H), Y, Z - x * sin(H) + z * cos(H), H + h, ...rest];
    const cols = 6 + (r() * 3 | 0), blue = k % 4 === 3, rows = blue ? 2 : 2 + (r() * 2 | 0);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      if (r() < 0.06) continue;
      const x = (i - (cols - 1) / 2) * 2.9 + r() * 0.3, z = (j - (rows - 1) / 2) * 4 + r() * 0.4, turn = r() * 0.3 - 0.15;
      const a = blue ? BLUE : r() < 0.8 ? PINK : ROSE, striped = blue || (i + j * 2) % 3 === 0;
      const p = put(x, z, turn), s = 0.95 + r() * 0.1;
      sets.push(p);
      canopy.push([...p, a, s], [p[0], p[1], p[2], p[3] + PI / 4, striped ? WHITE : a, s]);
      if (r() < 0.3) sitting.push([...put(x + (r() < 0.5 ? -0.75 : 0.75), z + 0.35, 0, CLOTH[r() * CLOTH.length | 0], 1)].map((v, n) => (n === 1 ? v + 0.32 : v)));
    }
    const wide = cols * 1.45 + 3;
    for (let i = 0; i < 7; i++) (i < 5 ? standing : sitting).push(put((r() * 2 - 1) * wide, rows * 2 + 1 + r() * 6, r() * 6.28, CLOTH[r() * CLOTH.length | 0], 0.92 + r() * 0.14));
  });
  if (!sets.length) return g;
  // one pole, two loungers and a stool; the canopy is half the gores, drawn twice so that it can be striped
  g.add(instances('loungers', geo((b) => {
    b.cyl(0xe8e8e8, 0.035, 0.035, 2.3, 4, 0, 0, 0, true);
    for (const x of [-0.75, 0.75]) {
      b.box(0x3d74c0, 0.6, 0.06, 1.2, x, 0.3, 0.45);
      b.add(0x3d74c0, new THREE.BoxGeometry(0.6, 0.06, 0.85), new THREE.Matrix4().makeRotationX(0.75).setPosition(x, 0.6, -0.42));
      for (const z of [-0.1, 0.95]) b.add(0xf4f4f4, new THREE.PlaneGeometry(0.62, 0.34), at(x, 0.17, z));
    }
    b.box(C.yellow, 0.3, 0.3, 0.3, 0.15, 0, 0.5);
  }), sets), instances('umbrellas', geo((b) => {
    for (let i = 0; i < 4; i++) {
      const q = (d, y, s) => V(d * cos(i * PI / 2 + s), y, d * sin(i * PI / 2 + s)), h = PI / 8;
      b.quads(0xffffff, [[q(0, 2.5, 0), q(0, 2.5, 0)], [q(0.8, 2.3, -h), q(0.8, 2.3, h)], [q(1.4, 1.98, -h), q(1.4, 1.98, h)], [q(1.42, 1.78, -h), q(1.42, 1.78, h)]], UP);
    }
  }), canopy));
  addPeople(g, standing, sitting);
  return g;
}

// North end of the park. Approximate plan from the two aerial views in PLO's
// 19 Dec 2025 inauguration report (photos h8 and h9). s follows the seawall,
// d is inland. Keep paving and planting on the same station grid.
export function parkWalks(front) {
  const walks = oldWalks.map(([w,p])=>[0,p,w]);
  function path(k, w, points) {
    walks.push([k, smooth(points, false, 8).flat(), w]);
  }
  // Branches beside the central courts and the northern pergola seen
  // from above on inauguration day. Intermediate bends are approximate.
  path(0,3,[[1692,25],[1703,30],[1719,32],[1734,42]]);
  path(0,3,[[1721,14],[1736,10],[1765,12],[1795,15],[1818,14]]);
  path(1,2.5,[[153,32],[170,25],[190,17],[214,19],[227,26]]);
  path(1,2.5,[[210,60],[225,44],[239,43],[263,48],[281,42]]);
  path(1,2.5,[[318,53],[333,38],[353,28],[367,20],[390,21]]);
  path(1,2.5,[[350,43],[371,47],[401,42],[422,36],[449,30]]);
  // Short approaches to the two arcades and the Làng Chài court.
  path(0,2.6,[[680,46],[687,40],[689,35],[689,12]]);
  path(0,2.6,[[717,42],[712,34],[704,30]]);
  path(0,2.6,[[1133,16],[1131,23],[1132,31]]);
  path(0,2.6,[[1190,27],[1180,26],[1175,25]]);
  path(1,2.8,[[268,29],[261,36]]);
  path(1,2.8,[[326,29],[334,29],[348,33],[356,39]]);
  // Forked garden paths on the street side of the playground.
  path(0, 2.3, [[1397,35],[1418,43],[1436,48],[1459,43],[1485,47],[1508,50],[1534,44],[1554,46],[1573,42]]);
  path(0, 2.3, [[1436,48],[1457,54],[1475,52],[1485,47],[1500,40],[1517,38]]);
  path(0, 2.3, [[1459,43],[1466,35],[1478,30]]);
  path(0, 2.3, [[1508,50],[1515,58]]);
  path(0, 2.3, [[1534,44],[1544,39],[1556,37]]);
  path(0, 2.3, [[1562,39],[1572,26],[1585,19],[1600,12]]);
  path(0, 2.3, [[1572,26],[1594,35],[1612,51]]);

  // Keep the mapped approach, then split it around the standing stones.
  for (const [k, p, w] of front.walks) {
    if (k === 1 && w === 6 && p[0] > 990 && p[1] > 30) {
      const j = p.findIndex((v, i) => !(i % 2) && v < 887);
      if (j >= 0) {
        walks.push([k, p.slice(j), w]);
        path(1, 3, [p.slice(j,j+2),[899,48],[909,43],[922,44],[934,39],[945,42],[960,37],[977,41],[992,43]]);
        continue;
      }
    }
    walks.push([k,p,w]);
  }
  path(1, 5, [[872,9],[890,17],[906,14],[922,12],[938,17],[950,14],[968,10],[986,12],[995,19]]);
  path(1, 3.4, [[890,17],[899,29],[911,34],[922,30],[931,31],[943,26],[954,27]]);
  path(1, 3.4, [[899,29],[907,21],[921,19],[934,24],[943,26],[950,33],[963,37]]);
  path(1, 2, [[909,43],[911,34]]);
  path(1, 2, [[922,30],[926,25],[923,20],[922,12]]);
  path(1, 3, [[934,39],[931,31],[934,24],[938,17]]);
  path(1, 4, [[977,41],[984,30],[995,19]]);

  path(1,4,[[990,36],[1006,32],[1023,26],[1042,30],[1050,35]]);
  path(1,3,[[990,36],[1010,41],[1025,36],[1040,16],[1046,8]]);
  path(1,3,[[1025,36],[1038,41],[1050,56]]);
  return walks;
}

export function parkPlan(front) {
  const walks = parkWalks(front), trees = [], b = new Builder('parkGardens'), rand = random(415);
  function locate(k, s, d) {
    const r = front.ribbons[k];
    const i = s >= r.at(-1)[5] ? r.length - 1 : max(1, r.findIndex(p => p[5] >= s));
    const a = r[i - 1], c = r[i], t = (s - a[5]) / (c[5] - a[5]);
    return [0, 1].map(j => lerp(a[j] + d * a[j + 2], c[j] + d * c[j + 2], t));
  }
  // Keep the coconut rows but thin out the interior, where the original
  // random grove obscured the paths and extended through the new courts.
  const openPlots = [[0,300,840],[0,1620,1819],[1,0,468]];
  const rows = openPlots.map(([k,from,to])=>[k,front.ribbons[k].filter(p=>p[5]>=from && p[5]<=to)]);
  function clearPlanting(x,z) {
    for(const [k,r] of rows) {
      if(!r.length || z>r[0][1]+10 || z<r.at(-1)[1]-85) continue;
      const p=r.reduce((a,b)=>(x-a[0])**2+(z-a[1])**2 < (x-b[0])**2+(z-b[1])**2 ? a:b);
      const dx=x-p[0], dz=z-p[1], d=dx*p[2]+dz*p[3], offset=dz*p[2]-dx*p[3];
      if(abs(offset)>9 || d<0 || d>p[4]) continue;
      if(nearWalk(walks,k,p[5]+offset,d,1.1)) return true;
      if(d>12 && d<p[4]-11) return true;
    }
    return false;
  }
  // Replace the dense procedural grove here with the young, staked avenue.
  for (let i = 0; i < front.trees.length; i += 3) {
    const x = front.trees[i], z = front.trees[i+1];
    const near = (x - 1335) * .54 - (z + 583) * .842;
    const north = (x - 2181) * .63 - (z + 1684) * .777;
    if ((near > -118 && near < 101) || (north > 6 && north < 130)) continue;
    if (!clearPlanting(x,z)) trees.push(x, z, front.trees[i+2]);
  }
  function sapling(k, s, d) {
    const [x,z] = locate(k,s,d), h = 3.1 + rand() * 1.5;
    b.cyl(0x70543c,.09,.055,h,6,x,0,z);
    for (let i = 0; i < 3; i++) {
      const a = i * 2 * PI / 3 + s;
      b.bar(0x96836a,V(x+cos(a)*.84,0,z+sin(a)*.84),V(x,1.85,z),.036,4);
      const leaf = new THREE.IcosahedronGeometry(.7+rand()*.4,1).scale(.86,1.35,.82);
      b.add([0x386541,0x477d49,0x568948][i],leaf,at(x+.48*cos(a),h-.24*i,z+.48*sin(a),a));
    }
    b.cyl(0x494332,.12,.12,.14,6,x,1.76,z);
  }
  for (const [k,start,stop] of [[0,318,443],[0,518,663],[0,714,827],[1,143,266],[1,339,462]]) {
    for (let s=start;s<stop;s+=13) {
      const width=front.ribbons[k].find(v=>v[5]>=s)[4];
      for (const d of [17+rand()*3,width-16-rand()*3,(width+3)/2]) {
        if (d>width-12 || nearWalk(walks,k,s,d,2.1)) continue;
        const [x,z]=locate(k,s,d);
        if(front.features.some(([,a,b])=>hypot(x-a,z-b)<22)) continue;
        if (rand()<.25) trees.push(x,z,0);
        else sapling(k,s,d);
      }
    }
  }
  // Young trees line the open lawns on the sea side of both central courts.
  for (const [k,start,end,d] of [[0,1622,1695,18],[0,1746,1810,19],[0,1762,1808,25],
      [1,12,37,17],[1,79,103,16],[0,1655,1694,50],[1,149,201,48]]) {
    for(let s=start;s<=end;s+=8) {
      if(!nearWalk(walks,k,s,d,1.6)) sapling(k,s,d);
    }
  }
  for (let s = 1401; s < 1610; s += 9) {
    trees.push(...locate(0,s,4.6),1);
    const r = front.ribbons[0].find(v => v[5] >= s);
    trees.push(...locate(0,s,r[4]-5),1);
  }
  for (const [s,d] of [[1406,30],[1426,29],[1438,27],[1448,25],[1459,24],[1470,24],[1481,36],[1491,38],[1503,32],[1514,33],[1526,33],[1537,31],[1548,30],[1559,33],[1571,36],[1583,42],[1594,44],[1604,39],[1427,50],[1455,49],[1474,48],[1495,53],[1524,51],[1551,50],[1587,27],[1603,32]]) sapling(0,s,d);
  for (const [s,d] of [[880,36],[889,39],[898,53],[914,50],[925,52],[939,47],[956,51],[965,44],[982,49],[887,9],[902,7],[917,8],[932,8],[945,6],[975,5]]) sapling(1,s,d);

  // Rough sandstone fins, each with a different taper, lean and broken crown.
  function stone(s,d,h) {
    const [x,z] = locate(1,s,d), radius = .25 + h*.145, tilt = rand()*.44-.22;
    const geo = new THREE.DodecahedronGeometry(1,1), pos = geo.attributes.position;
    for (let i=0; i<pos.count; i++) {
      const u = pos.getX(i), v = pos.getY(i), w = pos.getZ(i);
      const t = (v+1)/2, r = radius*(1.22-.42*t+.17*sin(5*u+3*w+s));
      pos.setXYZ(i,u*r+tilt*t,h*(.5+.5*Math.sign(v)*Math.pow(abs(v),.65)+.07*u*sin(s))-.08,w*r*.76);
    }
    geo.computeVertexNormals();
    b.add([0x96755c,0xb89270,0xd1af87,0x967f69,0xc7966e][rand()*5|0],geo,at(x,0,z,s));
  }
  for (let i=0;i<22;i++) {
    const a = i*2*PI/22;
    stone(911+5.3*cos(a),26.6+3.65*sin(a),1.2+rand()*1.75);
  }
  for (const [s,d,n] of [[894,31,3],[904,38,3],[913,16,4],[929,27,3],[926,36,3],[940,32,4],[934,49,3],[945,20,3],[903,51,3],[921,48,4]]) {
    for (let i=0;i<n;i++) stone(s+(i-(n-1)/2)*1.1,d+rand()-.5,1.1+rand()*2.6);
  }
  // Circular motif in the paved forecourt beyond the pavilion.
  const [cx,cz] = locate(1,990,36);
  b.cyl(0xc5c2b9,9.5,9.5,.05,64,cx,0,cz);
  for (const r of [3,6,9]) b.sweep(0x827e77,lift(circle(cx,cz,r,64),.05),.62,.015,{closed:true, sides:'t'});
  for (let s=902;s<=922;s+=2.5) {
    const [x,z] = locate(1,s,10.5+(922-s)*.13);
    b.cyl(0xbab6ac,.43,.55,.44,12,x,0,z);
  }
  // Two cylindrical screens and an S ramp at Nguyễn An Ninh.
  const [x,z] = locate(1,960,25);
  for(const [cx,cz,r,h] of [[x,z,8.8,9.25],[x+11.6,z-13.8,6.6,6.6]]) {
    const ring=(radius,y)=>lift(circle(cx,cz,radius,72),y);
    b.cyl(0xb7b4aa,r+3,r+3,.07,64,cx,0,cz);
    b.slab(0xd2bca9,circle(cx,cz,r,64),3.87,.35,[circle(cx,cz,r*.45,48)]);
    b.sweep(C.steel,ring(r*.45,4.22),.11,.95,{closed:true});
    for (const y of [4.22,h]) b.sweep(0x995d43,ring(r,y),.34,.23,{closed:true});
    for(let i=0;i<144;i++) {
      const a=i*PI/72, u=cx+r*sin(a), v=cz+r*cos(a);
      if ((cos(a)>.96 && h<7) || (h>7 && cos(a-1.06)>.983)) continue;
      b.box(0xad7153,.11,h-4.22,.2,u,4.22,v,a);
      if (i%12===0) b.cyl(0x895338,.17,.17,h,8,u,0,v);
    }
    if(h>7) {
      b.cyl(0xae7256,r-.25,r-.25,3.87,64,cx,0,cz);
      for(let i=0;i<4;i++) {
        const a=-1.2+i*PI/2, dx=sin(a), dz=cos(a);
        b.box(0xead6b7,2.42,3.2,.55,cx+dx*r,0,cz+dz*r,a);
        b.box(0x413734,2.06,3,.16,cx+dx*(r+.24),0,cz+dz*(r+.24),a);
        b.box(LAMP,1.6,.07,.12,cx+dx*(r+.34),2.88,cz+dz*(r+.34),a);
      }
    } else stairWell(b,cx,cz);
  }
  // Tangent arcs in opposite directions pass between the slatted drums.
  const deck=[];
  const point=(u,v,y)=>V(x+.643*u+.766*v,y,z-.766*u+.643*v);
  for(let i=0;i<=120;i++) {
    const t=i/120, a=PI*(.15+min(1,i/42)*.85), f=PI*1.56*(i-42)/78;
    const y=.08+3.82*t;
    deck.push(i<42 ? point(18+7.9*cos(a),7.9*sin(a),y) : point(10.1*cos(f),-10.1*sin(f),y));
  }
  b.sweep(0xcbb9ab,deck,2.52,.32);
  for(const shift of [-1.23,1.23]) {
    b.sweep(C.red,shift<0?deck.slice(0,-4):deck,.14,1.28,{shift});
    b.sweep(LINE,deck.map(p=>p.clone().addScaledVector(UP,.26)),.035,.055,{shift:shift*1.07});
  }
  const end=deck.at(-1);
  b.box(0xcbb9ab,2.4,.32,2.3,lerp(end.x,x,.106),end.y,lerp(end.z,z,.106),1.06);
  deck.forEach((p,i)=>{ if(i%10===0) b.cyl(C.white,.16,.16,p.y,8,p.x,0,p.z); });
  for(const [s,d] of [[1004,18],[1017,20],[1038,18],[1003,47],[1015,49],[1032,46],[1044,50]]) sapling(1,s,d);
  return { walks, trees, garden:b.build() };
}

// Open circular stair heads. The dark centre represents the landing below
// grade. The shared outdoor terrain stays continuous under these structures.
function stairWell(b,x,z) {
  const arc = r=>lift(circle(x,z,r,42,.18,PI*1.85));
  b.cyl(0x36393c,4.7,4.7,.115,48,x,0,z);
  for(let i=0;i<6;i++) b.sweep(0x949896,arc(4.54-i*.31),.32,.72-i*.11,{sides:'tlr'});
  b.sweep(C.white,arc(4.94),.58,.91);
  for(let i=0;i<24;i++) {
    const a=.18+i*.244;
    b.cyl(C.steel,.035,.035,.51,5,x+4.95*cos(a),.9,z+4.95*sin(a));
  }
  b.tube(C.steel,arc(4.95).map(v=>v.setY(1.41)),.055,42);
}

export function makeVillage() {
  const b=new Builder('village');
  b.flat(LIT_PAVE,smooth([[-17,-7],[-10,-13],[11,-13],[17,-7],[13,7],[1,13],[-13,8]]),.07);
  b.box(GLASS,12,3.5,5,0,0,-6);
  for(let i=-6;i<=6;i+=2) b.box(C.white,.13,3.5,.17,i,0,-3.45);
  // Tensile sails with high poles and a sagging centre.
  for(const x of [-10,0,10]) {
    const point = (u,v)=>V(x+5*u,4.1+1.1*(u*u+v*v)+1.28*u*v,-5+5*v);
    const rows=Array.from({length:13},(_,i)=>Array.from({length:13},(_,j)=>point(i/6-1,j/6-1)));
    b.quads(SOFFIT,rows,UP);
    for(const side of [-1,1]) {
      b.tube(C.white,rows[side<0?0:12],.085,12);
      b.tube(C.white,rows.map(row=>row[side<0?0:12]),.085,12);
      for(const end of [-1,1]) {
        const tip=point(side,end);
        b.bar(C.white,V(tip.x-.8*side,0,tip.z-.6*end),tip,.115);
      }
    }
  }
  stairWell(b,0,6);
  return b.build();
}

export function makeCanopy() {
  const b=new Builder('canopy');
  b.flat(LIT_PAVE,smooth([[-17,-8],[-9,-12],[12,-11],[17,1],[12,9],[-6,12],[-16,6]]),.07);
  for (let j=0;j<2;j++) for (let i=0;i<3;i++) {
    const x=i*7.1-10+j*3.55, z=j*6.15-5, y=5.65+.38*sin(2*i+j);
    const rim=circle(x,z,4.08,6,PI/6,PI/6+2*PI);
    b.cyl(C.white,.28,.41,y,8,x,0,z);
    b.slab(0xc4ded9,rim,y,.15);
    b.sweep(0x555e60,lift(rim,y-.08),.16,.38,{closed:true});
    for(const [u,v] of rim) {
      b.bar(C.white,V(x,y-2.3,z),V(u,y,v),.12,5,.07);
      b.bar(LINE,V(x,y-.05,z),V(u,y-.05,v),.04,4);
    }
  }
  stairWell(b,10,5);
  return b.build();
}

export function makeSpiral() {
  const b=new Builder('spiral');
  // White shell with a tall split ridge and a low fan facing the promenade.
  // The landward canopy opens over the circular stair court.
  b.flat(LIT_PAVE,circle(0,0,15.6,72),.08);
  const sector=(start,end,rise,radius,flutes)=>{
    const rows=[];
    for(let i=0;i<=flutes*6;i++) {
      const t=i/(flutes*6), a=lerp(start,end,t), peak=sin(t*PI);
      const edge=radius*(.86+.14*peak+.023*sin(i*PI/6)**2);
      const row=[];
      for(let j=0;j<=8;j++){
        const f=j/8,r=lerp(4.9,edge,f);
        row.push(V(r*cos(a),3.35+rise*peak*(1-f)**1.25+.35*f+.17*sin(i*PI/6)**2,r*sin(a)));
      }
      rows.push(row);
      if(i%6===0){
        b.tube(0xd2d5d5,row,.085,10);
        const p=row[0];
        b.bar(C.white,V(p.x,0,p.z),p,.14);
        if(i%12===0) b.bar(C.white,V(row[7].x,0,row[7].z),row[7],.095);
      }
    }
    const underside=rows.map(row=>row.map(p=>p.clone().addScaledVector(UP,-.18)));
    b.quads(C.white,rows,UP);
    b.quads(SOFFIT,underside,DOWN);
    for(const j of [0,8]) b.quads(C.white,[rows.map(r=>r[j]),underside.map(r=>r[j])]);
  };
  sector(-PI+.12,-.12,4.1,15.2,10);
  sector(.04,PI-.04,2.7,12.6,14);
  const arc=(r,y)=>lift(circle(0,0,r,40,.15,PI-.15),y);
  b.sweep(GLASS,arc(8,0),.1,3.56);
  b.sweep(LINE,arc(8.1,3.49),.07,.07);
  stairWell(b,0,0);
  return b.build();
}
