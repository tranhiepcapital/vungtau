// Bạch Dinh (Villa Blanche), modelled from photographs of the sea front, the corner and the entrance.
// Metres, y up, origin at ground level under the centre of the house, sea front towards +z.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const { sin, cos, abs, min, max, hypot, PI } = Math;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const std = (color, roughness = 0.85, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
const glow = (color, emissive, night) => {
  const m = std(color, 0.5, { emissive, emissiveIntensity: 0 });
  m.userData.night = night;
  return m;
};
const at = (x, y, z, ry = 0) => new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);

// Collects geometry per material and merges it into one mesh each.
class Builder {
  constructor(name) {
    this.group = new THREE.Group();
    this.group.name = name;
    this.parts = new Map();
    this.place = null; // optional matrix applied to everything added
  }

  add(mat, geo, matrix) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (matrix) g.applyMatrix4(matrix);
    if (this.place) g.applyMatrix4(this.place);
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(g);
  }

  // y is the bottom of the box
  box(mat, w, h, d, x = 0, y = 0, z = 0, ry = 0) {
    this.add(mat, new THREE.BoxGeometry(w, h, d), at(x, y + h / 2, z, ry));
  }

  // box between corners
  span(mat, x0, x1, y0, y1, z0, z1) {
    this.box(mat, x1 - x0, y1 - y0, z1 - z0, (x0 + x1) / 2, y0, (z0 + z1) / 2);
  }

  // y is the bottom of the cylinder
  cyl(mat, rTop, rBottom, h, seg, x, y, z, open = false) {
    this.add(mat, new THREE.CylinderGeometry(rTop, rBottom, h, seg, 1, open), at(x, y + h / 2, z));
  }

  ball(mat, rx, ry, rz, x, y, z, seg = 8) {
    this.add(mat, new THREE.SphereGeometry(1, seg, max(4, seg * 0.7 | 0)).scale(rx, ry, rz), at(x, y, z));
  }

  // rectangular beam from p to q (both on its centre line); w is horizontal, h upright
  beam(mat, p, q, w, h) {
    const d = q.clone().sub(p), len = d.length();
    const zAxis = d.normalize(), xAxis = V(0, 1, 0).cross(zAxis).normalize(), yAxis = zAxis.clone().cross(xAxis);
    const m = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis).setPosition(p.clone().add(q).multiplyScalar(0.5));
    this.add(mat, new THREE.BoxGeometry(w, h, len), m);
  }

  // flat polygon (3 or 4 corners in order), turned to face `hint`
  face(mat, pts, hint) {
    const n = pts[1].clone().sub(pts[0]).cross(pts[2].clone().sub(pts[0])).normalize();
    if (n.dot(hint) < 0) { pts = [...pts].reverse(); n.negate(); }
    const tri = pts.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(tri.flatMap((i) => pts[i].toArray()), 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(tri.flatMap(() => n.toArray()), 3));
    this.add(mat, g);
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

const M = {
  wall: std(0xf6f3ea, 0.85),
  trim: std(0xffffff, 0.78),
  eave: std(0xe6e1d4, 0.9),
  stone: std(0x8a7f74, 0.97),
  brick: std(0x9a5a4a, 0.9),
  brickLight: std(0xad7362, 0.9),
  paving: std(0xb5aca0, 0.95),
  shutter: std(0xb4bcc2, 0.75),
  shutterBack: glow(0x6d757c, 0xffb566, 0.55),
  window: glow(0x2b3036, 0xffc070, 1.5),
  lamp: glow(0xfff3d6, 0xffd48a, 3),
  tile: std(0xddcfb4, 0.85),
  tileEdge: std(0xb79f88, 0.88),
  tileWorn: std(0xa97a69, 0.9),
  frieze: std(0x9b9a80, 0.8),
  ochre: std(0xcdb78a, 0.8),
  glaze: std(0x94654f, 0.75),
  leaf: std(0x4d7a3a, 0.95),
  pot: std(0x9c4a33, 0.85),
};

const FOOT = -8, TERRACE_FOOT = -12;
const HX = 14.6, HZ = 8.6;     // half sizes of the walls; the eaves reach 16 x 10
const EX = 16, EZ = 10;
const FLOOR = 1.3, WALL = 11.1, SOFFIT = FLOOR + WALL;
const TERRACE = FLOOR - 0.2, GARDEN = 0.25;

// openings: [x, sill height above FLOOR, width, spring height above FLOOR]
const G_SPRING = 3.1, U_SILL = 6, U_SPRING = 8.7, U_W = 2.2;
const LONG = {
  ground: [-11.4, -5.7, 0, 5.7, 11.4].map((x) => ({ x, w: 3 })),
  upper: [-11.5, -7.1, -4.26, -1.42, 1.42, 4.26, 7.1, 11.5],
  sills: [[-12.9, -10.1], [-8.5, 8.5], [10.1, 12.9]],
  medallions: [-13.75, -9.3, 9.3, 13.75],
  half: HX,
};
const SHORT = {
  ground: [{ x: -4.9, w: 1.7 }, { x: 0, w: 3 }, { x: 4.9, w: 1.7 }],
  upper: [-3.9, 0, 3.9],
  sills: [[-5.3, 5.3]],
  medallions: [-7.1, 7.1],
  half: HZ,
};

function archPath(x, y0, w, spring, Type = THREE.Path) {
  const r = w / 2, s = new Type();
  s.moveTo(x - r, y0);
  s.lineTo(x + r, y0);
  s.lineTo(x + r, spring);
  s.absarc(x, spring, r, 0, PI, false);
  s.closePath();
  return s;
}

// Louvred shutters filling an arch, in the plane z = 0. `open` leaves the lower part as a dark window.
function shutters(b, x, y0, w, spring, m, { open = false, door = false } = {}) {
  const put = (mat, geo, dx, dy, dz) => b.add(mat, geo, m.clone().multiply(at(dx, dy, dz)));
  const r = w / 2, transom = spring - 0.1;
  b.add(M.shutterBack, new THREE.ShapeGeometry(archPath(x, y0, w, spring, THREE.Shape), 8), m);
  const inner = open ? (w > 2.5 ? 0.85 : r - 0.12) : 0; // half width of the open part
  const pitch = 0.3;
  for (let y = y0 + 0.2; y < spring + r - 0.1; y += pitch) {
    const half = y > spring ? Math.sqrt(max(0, r * r - (y - spring) ** 2)) : r;
    if (half < 0.2 || abs(y - transom) < 0.12) continue;
    const slat = (a, c) => c - a > 0.05 && put(M.shutter, new THREE.PlaneGeometry(c - a, pitch * 0.74).rotateX(-0.45), x + (a + c) / 2, y, 0.05);
    if (open && y < transom) { slat(-half, -inner); slat(inner, half); } else slat(-half, half);
  }
  const bar = (dx, ya, yb, t = 0.11) => put(M.shutter, new THREE.PlaneGeometry(t, yb - ya), x + dx, (ya + yb) / 2, 0.1);
  const leaves = w > 2.5 ? 6 : 4;
  for (let i = 0; i <= leaves; i++) {
    const dx = (i / leaves - 0.5) * (w - 0.1);
    const top = spring + Math.sqrt(max(0, r * r - dx * dx)) - 0.04;
    bar(dx, open && abs(dx) < inner ? transom : y0, max(top, spring), i === leaves / 2 ? 0.16 : 0.11);
  }
  put(M.shutter, new THREE.PlaneGeometry(w, 0.2), x, transom, 0.11);
  if (!open) { put(M.shutter, new THREE.PlaneGeometry(w, 0.14), x, y0 + 0.08, 0.11); return; }
  put(M.window, new THREE.PlaneGeometry(inner * 2, transom - y0), x, (transom + y0) / 2, 0.12);
  if (door) return;
  put(M.shutter, new THREE.PlaneGeometry(0.07, transom - y0), x, (transom + y0) / 2, 0.14);
  // leaves folded back into the room side of the piers
  for (const s of [-1, 1]) {
    b.add(M.shutter, new THREE.BoxGeometry(0.62, transom - y0 - 0.1, 0.05),
      m.clone().multiply(at(x + s * (inner + 0.16), (transom + y0) / 2, 0.36, -s * 1.0)));
  }
}

// Drops the faces that lie against the wall and are never seen.
function dropBack(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position.array, n = g.attributes.normal.array, pos = [], nor = [];
  for (let i = 0; i < p.length; i += 9) {
    if (n[i + 2] < -0.9) continue;
    pos.push(...p.slice(i, i + 9));
    nor.push(...n.slice(i, i + 9));
  }
  return new THREE.BufferGeometry()
    .setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    .setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
}

// One facade in local coordinates: x along the wall, y above FLOOR, z = 0 at the wall face.
function facade(b, spec, m, { open = [], groundOpen = [], door = false } = {}) {
  const put = (mat, geo, x, y, z) => b.add(mat, mat === M.wall ? geo : dropBack(geo), m.clone().multiply(at(x, y, z)));
  const box = (mat, w, h, d, x, y, z) => put(mat, new THREE.BoxGeometry(w, h, d), x, y + h / 2, z);
  const H = spec.half, T = 0.42, inset = m.clone().multiply(at(0, 0, -T + 0.04));

  const wall = new THREE.Shape();
  wall.moveTo(-H, 0); wall.lineTo(H, 0); wall.lineTo(H, WALL); wall.lineTo(-H, WALL); wall.closePath();
  const isDoor = (g) => door && g.x === 0;
  for (const g of spec.ground) wall.holes.push(archPath(g.x, isDoor(g) ? 0.03 : 0.75, g.w, G_SPRING));
  for (const x of spec.upper) wall.holes.push(archPath(x, U_SILL, U_W, U_SPRING));
  put(M.wall, new THREE.ExtrudeGeometry(wall, { depth: T, bevelEnabled: false, curveSegments: 8 }), 0, 0, -T);

  spec.ground.forEach((g, i) => {
    const isD = isDoor(g), r = g.w / 2;
    shutters(b, g.x, isD ? 0.03 : 0.75, g.w, G_SPRING, inset, { open: isD || groundOpen.includes(i), door: isD });
    // brick arch: voussoirs in two reds, corbels and a carved keystone
    const band = r > 1 ? 0.5 : 0.36, n = r > 1 ? 11 : 7, mid = r + 0.06 + band / 2;
    for (let k = 0; k < n; k++) {
      const a = ((k + 0.5) / n) * PI, len = (PI * mid) / n;
      const geo = new THREE.BoxGeometry(band, len * 1.08, k % 2 ? 0.2 : 0.17).rotateZ(a);
      put(k % 2 ? M.brick : M.brickLight, geo, g.x + cos(a) * mid, G_SPRING + sin(a) * mid, 0.05);
    }
    for (const s of [-1, 1]) box(M.glaze, band + 0.06, 0.38, 0.34, g.x + s * mid, G_SPRING - 0.4, 0.08);
    if (r > 1) box(M.ochre, 0.36, 0.72, 0.46, g.x, G_SPRING + r + 0.02, 0.1);
    if (isD) return;
    // sill panel with little square tiles
    box(M.trim, g.w + 0.3, 0.12, 0.3, g.x, 0.68, 0.06);
    box(M.trim, g.w + 0.2, 0.1, 0.24, g.x, 0.1, 0.04);
    const tiles = r > 1 ? 5 : 3;
    for (let k = 0; k < tiles; k++) put(M.ochre, new THREE.PlaneGeometry(0.32, 0.32), g.x + ((k - (tiles - 1) / 2) * (g.w - 0.3)) / tiles, 0.44, 0.012);
  });

  // upper windows: capitals, balustrades and a continuous sill
  spec.upper.forEach((x, i) => {
    shutters(b, x, U_SILL, U_W, U_SPRING, inset, { open: open.includes(i) });
    for (let k = 0; k < 5; k++) put(k % 3 ? M.trim : M.ochre, new THREE.CylinderGeometry(0.12, 0.09, 0.5, 3, 1, true), x + (k - 2) * 0.42, U_SILL + 0.27, 0.02);
    box(M.trim, U_W, 0.11, 0.24, x, U_SILL + 0.51, 0.02);
  });
  for (const [a, c] of spec.sills) box(M.trim, c - a, 0.24, 0.42, (a + c) / 2, U_SILL - 0.24, 0.14);
  const xs = spec.upper, gap = 0.31;
  const caps = new Set();
  xs.forEach((x, i) => {
    for (const s of [-1, 1]) {
      const n = xs[i + s], pier = n === undefined ? 9 : abs(n - x) - U_W;
      if (pier < 1.8) caps.add([(x + n) / 2, pier + 0.06].join());
      else caps.add([x + s * (U_W / 2 + gap - 0.03), gap * 2].join());
    }
  });
  for (const c of caps) { const [x, w] = c.split(',').map(Number); box(M.frieze, w, 0.3, 0.26, x, U_SPRING - 0.22, 0.02); }

  for (const x of spec.medallions) {
    put(M.glaze, new THREE.CylinderGeometry(0.5, 0.5, 0.16, 10).rotateX(PI / 2), x, U_SPRING - 0.05, 0.08);
    put(M.ochre, new THREE.CylinderGeometry(0.33, 0.36, 0.1, 7).rotateX(PI / 2), x, U_SPRING - 0.05, 0.2);
    put(M.glaze, new THREE.ConeGeometry(0.2, 0.5, 4).rotateX(PI), x, U_SPRING - 0.72, 0.08);
    box(M.frieze, 1.5, 0.2, 0.12, x, U_SPRING - 0.16, 0.0);
  }

  // painted frieze: green ground, ochre scrolls, a portrait roundel every few metres
  box(M.frieze, H * 2 + 0.08, 0.84, 0.1, 0, WALL - 0.94, 0);
  for (const y of [WALL - 0.98, WALL - 0.14]) box(M.glaze, H * 2 + 0.12, 0.07, 0.14, 0, y, 0);
  const n = 2 * Math.round(H / 0.72) + 1, step = (H * 2) / n;
  const scroll = new THREE.RingGeometry(0.16, 0.27, 4, 1, 0, PI * 1.4);
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * step;
    if ((i - (n - 1) / 2) % 5 === 0) {
      put(M.ochre, new THREE.CircleGeometry(0.33, 12), x, WALL - 0.52, 0.06);
      put(M.glaze, new THREE.CircleGeometry(0.2, 8), x, WALL - 0.52, 0.07);
    } else put(M.ochre, scroll.clone().rotateZ(i % 2 ? PI : 0), x, WALL - 0.52 + (i % 2 ? 0.05 : -0.05), 0.06);
  }

  // brackets under the eaves
  const count = Math.round((H * 2) / 2.45);
  for (let i = 0; i <= count; i++) box(M.eave, 0.26, 0.26, 1.15, (i / count - 0.5) * (H * 2 - 0.5), WALL - 0.26, 0.6);
  // brick band on top of the basement
  box(M.brick, H * 2 + 0.2, 0.3, 0.2, 0, -0.3, 0);
  for (let i = 0; i < H * 2 / 1.2 - 0.5; i++) box(M.brickLight, 0.6, 0.1, 0.1, -H + 0.6 + i * 1.2, -0.4, 0.06);
}

// Hipped roof laid in shallow overlapping courses.
function tiledRoof(b, { y, ex, ez, rx, h, n }) {
  const p = (sx, sz, t) => V(sx * (ex + (rx - ex) * t), y + h * t, sz * ez * (1 - t));
  const up = V(0, 0.09, 0);
  const sides = [[-1, 1, 1, 1], [-1, -1, 1, -1], [1, -1, 1, 1], [-1, -1, -1, 1]];
  for (const [ax, az, cx, cz] of sides) {
    const out = V(ax === cx ? ax : 0, 0, az === cz ? az : 0);
    for (let i = 0; i < n; i++) {
      const a = p(ax, az, i / n), c = p(cx, cz, i / n), d = p(cx, cz, (i + 1) / n), e = p(ax, az, (i + 1) / n);
      const pts = [a.clone().add(up), c.clone().add(up), d, e];
      b.face(M.tile, i === n - 1 && ax === cx ? pts.slice(0, 3) : pts, V(0, 1, 0));
      b.face(M.tileEdge, [a, c, c.clone().add(up), a.clone().add(up)], out);
    }
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.beam(M.tileEdge, p(sx, sz, 0).add(up), p(sx, sz, 1).add(up), 0.24, 0.16);
  b.box(M.tileEdge, rx * 2 + 0.2, 0.22, 0.3, 0, y + h - 0.02, 0);
  // worn darker tiles on the left of the sea front
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 130; k++) {
    const i = Math.floor(rnd() * (n - 1)), t0 = (i + 0.06) / n, t1 = (i + 0.94) / n;
    const left = -(ex + (rx - ex) * t1) + 0.3, x = left + rnd() ** 1.3 * (-2.5 - left), w = 0.25 + rnd() * 0.75;
    const q = (dx, t) => V(dx, y + h * t + 0.09 * (1 - (t * n - i)) + 0.02, ez * (1 - t));
    b.face(M.tileWorn, [q(x, t0), q(x + w, t0), q(x + w, t1), q(x, t1)], V(0, 1, 0));
  }
}

function balustrade(b, pts, { height = 0.95, gap = 0.66, postEvery = 3.6 } = {}) {
  let sincePost = postEvery, sinceBar = 0;
  const post = (p) => b.box(M.trim, 0.34, height + 0.14, 0.34, p.x, p.y, p.z);
  for (let i = 0; i < pts.length - 1; i++) {
    const p = pts[i], q = pts[i + 1], len = hypot(q.x - p.x, q.z - p.z), lift = (y) => V(0, y, 0);
    b.beam(M.trim, p.clone().add(lift(height - 0.07)), q.clone().add(lift(height - 0.07)), 0.3, 0.14);
    b.beam(M.trim, p.clone().add(lift(0.1)), q.clone().add(lift(0.1)), 0.3, 0.24);
    for (; sinceBar < len; sinceBar += gap) {
      const c = p.clone().lerp(q, sinceBar / len);
      if (sincePost + sinceBar >= postEvery) { post(c); sincePost = -sinceBar; } else b.cyl(M.trim, 0.12, 0.15, height - 0.3, 3, c.x, c.y + 0.2, c.z, true);
    }
    sinceBar -= len;
    sincePost += len;
  }
  post(pts.at(-1));
}

const arcPoints = (cx, cz, r, a0, a1, y, n) => Array.from({ length: n + 1 }, (_, i) => {
  const a = a0 + ((a1 - a0) * i) / n;
  return V(cx + r * cos(a), y, cz + r * sin(a)); // angle 0 is +x, PI / 2 is +z
});

function grounds(b) {
  const slab = (x0, x1, z0, z1, y) => {
    b.span(M.stone, x0, x1, TERRACE_FOOT, y - 0.15, z0, z1);
    b.span(M.paving, x0, x1, y - 0.15, y, z0, z1);
  };
  const disc = (x, z, r, y, seg) => {
    b.cyl(M.stone, r, r + 0.3, y - 0.15 - TERRACE_FOOT, seg, x, TERRACE_FOOT, z);
    b.cyl(M.paving, r, r, 0.15, seg, x, y - 0.15, z);
  };
  // upper terrace: narrow against the house, then full width with a rounded lobe at each end
  slab(-9.3, 9.3, HZ, 12.3, TERRACE);
  slab(-17, 17, 12.3, 20, TERRACE);
  for (const s of [-1, 1]) disc(s * 17, 15.5, 5.5, TERRACE - 0.04, 28);
  // lower garden: a wide semicircle
  const GZ = 17, R = 15;
  disc(0, GZ, R, GARDEN, 56);

  // central stair
  const n = 7, sw = 2.3, z0 = 20, run = 0.4;
  for (let i = 0; i < n; i++) b.span(M.paving, -sw, sw, GARDEN - 0.3, TERRACE - ((i + 1) * (TERRACE - GARDEN)) / (n + 1), z0 + i * run, z0 + (i + 1) * run);
  const a0 = Math.asin((20 - GZ) / R);
  balustrade(b, arcPoints(0, GZ, R - 0.2, a0, PI - a0, GARDEN, 30));
  for (const s of [-1, 1]) {
    balustrade(b, [V(s * sw, TERRACE, z0 - 0.2), V(s * sw, GARDEN, z0 + n * run + 0.2)], { gap: 0.5, postEvery: 9 });
    balustrade(b, [V(s * (sw + 0.35), TERRACE, 19.8), V(s * 14, TERRACE, 19.8)]);
    const lobe = arcPoints(17, 15.5, 5.3, PI * 0.7, -PI * 0.72, TERRACE, 20).map((p) => V(s * p.x, p.y, p.z));
    balustrade(b, lobe);
    // side stairs running down along the house to the drive
    const steps = 7;
    for (let i = 0; i < steps; i++) b.span(M.paving, ...(s > 0 ? [9.3 + i * 0.42, 9.72 + i * 0.42] : [-9.72 - i * 0.42, -9.3 - i * 0.42]), -1, TERRACE - ((i + 1) * TERRACE) / (steps + 1), 9.2, 11.6);
    for (const z of [9.2, 11.7]) balustrade(b, [V(s * 9.2, TERRACE, z), V(s * 12.4, 0.1, z)], { gap: 0.5, postEvery: 9, height: 0.85 });
    // lamps on the stair posts
    b.ball(M.lamp, 0.2, 0.2, 0.2, s * (sw + 0.35), TERRACE + 1.28, 19.8);
    b.ball(M.lamp, 0.2, 0.2, 0.2, s * 14, TERRACE + 1.28, 19.8);
    // clipped trees in pots by the door
    for (const x of [2.9, 8.3]) {
      b.cyl(M.pot, 0.55, 0.36, 0.55, 10, s * x, TERRACE, 9.7);
      b.cyl(M.glaze, 0.06, 0.09, 1.3, 5, s * x, TERRACE + 0.5, 9.7, true);
      for (const [r, y] of [[0.62, 1.05], [0.48, 1.55], [0.32, 2]]) b.ball(M.leaf, r, r * 0.5, r, s * x, TERRACE + y, 9.7, 6);
    }
  }
  // round flower bed
  b.cyl(M.leaf, 1.9, 2, 0.35, 18, 0, GARDEN, 26.4);
  b.cyl(M.ochre, 1.45, 1.5, 0.08, 18, 0, GARDEN + 0.33, 26.4);
  b.cyl(M.leaf, 0.08, 0.7, 1.9, 9, 0, GARDEN + 0.35, 26.4);
}

export function makeBachDinh() {
  const b = new Builder('bachDinh');
  // stone and brick basement
  b.box(M.stone, HX * 2 + 0.1, FLOOR - 0.3 - FOOT, HZ * 2 + 0.1, 0, FOOT, 0);
  for (const s of [-1, 1]) for (const z of [-4.9, 0, 4.9]) {
    b.box(M.trim, 0.12, 0.8, 1.5, s * (HX + 0.06), 0.2, z);
    b.box(M.window, 0.1, 0.55, 1.2, s * (HX + 0.1), 0.32, z);
  }

  const up = (x, z, ry) => at(x, FLOOR, z, ry);
  facade(b, LONG, up(0, HZ, 0), { open: [1, 3, 7], groundOpen: [3], door: true });
  facade(b, LONG, up(0, -HZ, PI), { open: [1, 3, 4, 5, 6], door: true });
  facade(b, SHORT, up(HX, 0, PI / 2), { open: [1], groundOpen: [1] });
  facade(b, SHORT, up(-HX, 0, -PI / 2), { open: [1] });

  // thin wide eaves, gutter strip and roof
  b.span(M.trim, -EX, EX, SOFFIT, SOFFIT + 0.3, -EZ, EZ);
  b.span(M.eave, -EX - 0.06, EX + 0.06, SOFFIT + 0.2, SOFFIT + 0.36, -EZ - 0.06, EZ + 0.06);
  const ry = SOFFIT + 0.36, ROOF = 2.6, ex = EX - 0.75, ez = EZ - 0.6;
  tiledRoof(b, { y: ry, ex, ez, rx: 9.2, h: ROOF, n: 14 });
  // low gabled roofs that run out over each end, towards the back
  for (const s of [-1, 1]) {
    const x0 = s * 9.5, x1 = s * 13, zc = -4.6, hw = 2.7, top = ry + 1.95, low = ry + 0.75;
    for (const k of [-1, 1]) b.face(M.tile, [V(x0, top, zc), V(x1, top, zc), V(x1, low, zc + k * hw), V(x0, low, zc + k * hw)], V(0, 1, 0));
    b.face(M.wall, [V(x1 - s * 0.1, top - 0.05, zc), V(x1 - s * 0.1, low - 0.05, zc - hw), V(x1 - s * 0.1, low - 0.05, zc + hw)], V(s, 0, 0));
    b.span(M.wall, min(x0, x1 - s * 0.1), max(x0, x1 - s * 0.1), ry, low - 0.02, zc - hw + 0.1, zc + hw - 0.1);
    b.beam(M.tileEdge, V(x0, top, zc), V(x1, top, zc), 0.2, 0.14);
    for (const k of [-1, 1]) b.beam(M.tileEdge, V(x1, top, zc), V(x1, low, zc + k * hw), 0.16, 0.14);
  }
  b.box(M.wall, 0.75, 2.5, 0.75, -10.6, ry + 0.4, 2.2); // chimney
  b.box(M.eave, 0.95, 0.18, 0.95, -10.6, ry + 2.9, 2.2);

  // doorstep on the sea front
  b.span(M.trim, -2, 2, TERRACE, FLOOR - 0.02, HZ, HZ + 0.6);

  // entrance canopy on the landward side
  const cz0 = -HZ - 6.4, cw = 5;
  b.span(M.stone, -cw - 0.2, cw + 0.2, FOOT, FLOOR - 0.2, cz0 - 0.1, -HZ);
  b.span(M.paving, -cw - 0.2, cw + 0.2, FLOOR - 0.2, FLOOR - 0.05, cz0 - 0.1, -HZ);
  for (let i = 0; i < 6; i++) b.span(M.paving, -3, 3, -1, FLOOR - 0.05 - (i + 1) * 0.21, cz0 - 0.1 - (i + 1) * 0.36, cz0 - 0.1 - i * 0.36);
  b.span(M.trim, -cw - 0.4, cw + 0.4, FLOOR + 3.5, FLOOR + 3.77, cz0 - 0.4, -HZ);
  b.span(M.eave, -cw - 0.5, cw + 0.5, FLOOR + 3.7, FLOOR + 3.85, cz0 - 0.5, -HZ);
  for (const x of [-cw + 0.3, cw - 0.3]) for (const z of [cz0 + 0.3, cz0 + 3.9]) {
    b.cyl(M.trim, 0.2, 0.25, 3.55, 8, x, FLOOR - 0.05, z);
    b.cyl(M.trim, 0.38, 0.22, 0.4, 8, x, FLOOR + 3.1, z);
    b.box(M.trim, 0.62, 0.25, 0.62, x, FLOOR - 0.05, z);
  }
  for (const x of [-2.2, 2.2]) b.ball(M.lamp, 0.22, 0.1, 0.22, x, FLOOR + 3.45, cz0 + 2.4);

  grounds(b);
  return b.build();
}
