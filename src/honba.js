// Miếu Hòn Bà, the small temple on the summit of Hòn Bà islet, modelled from photographs.
// Metres, y up, origin at ground level under the centre of the temple, front towards +z.
// The gate and shore steps are in the child "slope", which has its own ground-level origin.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const { sin, max, PI } = Math;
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
  cream: std(0xeadfbe, 0.88),
  white: std(0xf8f5ec, 0.82),
  base: std(0xaaa398, 0.96),
  paving: std(0xcdbfa8, 0.95),
  tile: std(0xc8402f, 0.75),
  tileDark: std(0x9c2f25, 0.8),
  gateTile: std(0xd2552f, 0.78),
  red: std(0xa8281f, 0.7),
  yellow: std(0xe7b53c, 0.6),
  green: std(0x2f4a3c, 0.8),
  window: glow(0x39434a, 0xffc070, 1.6),
  lamp: glow(0xfff0d0, 0xffd48a, 3),
};
const FOOT = -8;
const UP = V(0, 1, 0);

// Ribbed roof plane between the eave edge a-b and the top edge d-c.
function slopeRoof(b, mat, a, c, d, e, ribs, thick = 0.16) {
  const drop = V(0, -thick, 0), low = (p) => p.clone().add(drop);
  const out = V(0, 0, 0).add(a).add(c).sub(d).sub(e).setY(0).normalize();
  b.face(mat, [a, c, d, e], UP);
  b.face(M.white, [low(a), low(c), low(d), low(e)], V(0, -1, 0));
  b.face(M.tileDark, [a, c, low(c), low(a)], out);
  const side = c.clone().sub(a).setY(0).normalize();
  b.face(M.tileDark, [a, e, low(e), low(a)], side.clone().negate());
  b.face(M.tileDark, [c, d, low(d), low(c)], side);
  for (let i = 0; i <= ribs; i++) b.beam(mat, a.clone().lerp(c, i / ribs).setY(a.y + 0.03), e.clone().lerp(d, i / ribs).add(V(0, 0.03, 0)), 0.09, 0.09);
}

// Hipped roof whose corners sweep up by `lift`. rx, rz: half sizes of the flat top or ridge.
function hipRoof(b, mat, { x, y, z, ex, ez, rx, rz, h, lift = 0, gap = 0.45 }) {
  const n = lift ? 8 : 1;
  const rise = (u) => lift * Math.abs(u) ** 3;
  for (const [hx, hz, along] of [[0, 1, ex], [0, -1, ex], [1, 0, ez], [-1, 0, ez]]) {
    const eave = (u) => (hx ? V(x + hx * ex, y + rise(u), z + u * ez) : V(x + u * ex, y + rise(u), z + hz * ez));
    const top = (u) => (hx ? V(x + hx * rx, y + h, z + u * rz) : V(x + u * rx, y + h, z + hz * rz));
    const ribs = Math.max(1, Math.round((along * 2) / gap / n));
    for (let i = 0; i < n; i++) {
      const u = (i / n) * 2 - 1, w = ((i + 1) / n) * 2 - 1;
      slopeRoof(b, mat, eave(u), eave(w), top(w), top(u), ribs);
    }
    for (const s of [-1, 1]) if (hz) b.beam(M.tileDark, eave(s).add(V(0, 0.06, 0)), top(s).add(V(0, 0.06, 0)), 0.2, 0.2);
  }
}

// small upturned horn at a roof corner
function horn(b, mat, p, dx, dz, s) {
  const q = p.clone().add(V(dx * 0.4 * s, 0.22 * s, dz * 0.4 * s));
  b.beam(mat, p, q, 0.16 * s, 0.16 * s);
  b.beam(mat, q, q.clone().add(V(dx * 0.12 * s, 0.4 * s, dz * 0.12 * s)), 0.11 * s, 0.11 * s);
}

// window with a white surround; dir is the outward side: 'z', '-z', 'x' or '-x'
function opening(b, x, y, z, w, h, dir, frame = M.white) {
  const ry = { z: 0, x: PI / 2, '-z': PI, '-x': -PI / 2 }[dir], m = at(x, y + h / 2, z, ry);
  b.add(frame, new THREE.BoxGeometry(w + 0.24, h + 0.24, 0.12), m);
  b.add(M.window, new THREE.BoxGeometry(w, h, 0.18), m);
  b.add(frame, new THREE.BoxGeometry(0.07, h, 0.22), m);
}

// low wall or railing with posts
function rail(b, p, q, h = 0.75) {
  const n = Math.max(1, Math.round(p.distanceTo(q) / 1.6)), lift = (v, y) => v.clone().add(V(0, y, 0));
  b.beam(M.white, lift(p, h - 0.06), lift(q, h - 0.06), 0.2, 0.12);
  b.beam(M.white, lift(p, h * 0.42), lift(q, h * 0.42), 0.1, 0.1);
  for (let i = 0; i <= n; i++) { const c = p.clone().lerp(q, i / n); b.box(M.white, 0.2, h, 0.2, c.x, c.y, c.z); }
}

// two dancing cranes and a red sun painted on the front wall
function mural(b, x, y, z) {
  const line = (mat, pts, r) => {
    for (let i = 0; i < pts.length - 1; i++) b.beam(mat, V(x + pts[i][0], y + pts[i][1], z), V(x + pts[i + 1][0], y + pts[i + 1][1], z), 0.05, r);
  };
  for (const s of [-1, 1]) {
    line(M.green, [[s * 1.75, 0.95], [s * 1.95, 0.45], [s * 1.6, 0.1], [s * 1.75, -0.35], [s * 1.25, -0.85]], 0.2);
    line(M.green, [[s * 1.75, 0.95], [s * 1.2, 0.85]], 0.13);
    line(M.green, [[s * 1.6, 0.1], [s * 0.95, 0.35]], 0.16);
    line(M.green, [[s * 1.7, -0.2], [s * 0.95, -0.25]], 0.16);
  }
  b.add(M.red, new THREE.CircleGeometry(0.3, 12), at(x, y + 0.15, z + 0.03));
  b.add(M.red, new THREE.CircleGeometry(0.16, 8), at(x + 0.25, y - 0.4, z + 0.03));
}

function temple(b) {
  const F = 0.4, U = 3.2, E = 5.85; // ground floor, upper floor, main eave
  // platform and forecourt
  b.span(M.base, -9, 9, FOOT, F - 0.1, -5.5, 5.5);
  b.span(M.paving, -9.1, 9.1, F - 0.1, F, -5.6, 5.6);

  // ground floor: main block, and a lower wing on the left under a roof terrace
  b.span(M.cream, -3.4, 8.2, F, U - 0.2, -5, 3.1);
  b.span(M.cream, -8.4, -3.4, F, U - 0.2, -4.6, 1.6);
  b.span(M.white, -8.7, 8.6, U - 0.2, U, -5.2, 3.35);
  for (const x of [-7.3, -5]) opening(b, x, F + 0.9, 1.6, 1.1, 1.3, 'z');
  opening(b, -8.4, F + 0.9, -1.5, 1.2, 1.3, '-x');
  opening(b, -2.2, F, 3.1, 1.3, 2.15, 'z');
  opening(b, 1.3, F + 0.9, 3.1, 1.5, 1.2, 'z');
  opening(b, 5, F, 3.1, 1.1, 2.1, 'z', M.red);
  for (const z of [-2.8, 0.6]) opening(b, 8.2, F + 0.9, z, 1.3, 1.2, 'x');
  for (const x of [-6, -1, 4.5]) opening(b, x, F + 0.9, x < -3 ? -4.6 : -5, 1.3, 1.2, '-z');

  // flat porch in the middle, tiled hoods over the side doors
  b.span(M.white, -4.4, -0.2, U - 0.55, U - 0.35, 3, 5);
  for (const x of [-4.1, -0.5]) b.box(M.white, 0.28, U - 0.55 - F, 0.28, x, F, 4.7);
  slopeRoof(b, M.tile, V(3.9, 2.55, 4.5), V(6.1, 2.55, 4.5), V(6.1, 3, 3.1), V(3.9, 3, 3.1), 6, 0.12);
  slopeRoof(b, M.tile, V(-9, 2.5, 3.4), V(-6.2, 2.5, 3.4), V(-6.2, 3.05, 1.6), V(-9, 3.05, 1.6), 7, 0.12);
  for (const x of [-8.7, -6.5]) b.box(M.white, 0.24, 2.05, 0.24, x, F, 3.15);

  // upper floor: the hall with the crane mural
  b.span(M.cream, -2.7, 2.5, U, E, -4.8, 3);
  b.span(M.white, -2.78, 2.58, E - 0.3, E, -4.88, 3.08);
  mural(b, -0.1, U + 1.3, 3.03);
  for (const z of [-3, 0.8]) opening(b, -2.7, U, z, 1.3, 2, '-x');
  for (const z of [-3, 0.2]) opening(b, 2.5, U, z, 1.5, 2, 'x');
  opening(b, 0, U + 0.8, -4.8, 1.5, 1.2, '-z');

  // main roof with the little upper tier
  const cz = -0.9;
  hipRoof(b, M.tile, { x: -0.1, y: E + 0.1, z: cz, ex: 3.1, ez: 4.5, rx: 1.3, rz: 1.3, h: 1.35, gap: 0.42 });
  b.span(M.yellow, -1.35, 1.35, E + 1.2, E + 1.95, cz - 1.35, cz + 1.35);
  for (const s of [-1, 1]) {
    b.box(M.window, 0.8, 0.26, 0.06, s * 0.62, E + 1.6, cz + 1.36);
    b.box(M.window, 0.06, 0.26, 0.8, 1.36 * s, E + 1.6, cz);
  }
  hipRoof(b, M.tile, { x: 0, y: E + 1.9, z: cz, ex: 2.05, ez: 2.05, rx: 0.3, rz: 0.06, h: 0.95, lift: 0.28, gap: 0.42 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) horn(b, M.tileDark, V(sx * 2, E + 2.2, cz + sz * 2), sx * 0.7, sz * 0.7, 0.8);
  b.box(M.tileDark, 0.8, 0.16, 0.2, 0, E + 2.8, cz);
  b.ball(M.yellow, 0.13, 0.2, 0.13, 0, E + 3.05, cz);

  // veranda on the right under a long lean-to roof
  slopeRoof(b, M.tile, V(8.95, 5, 3.7), V(8.95, 5, -5.2), V(2.4, 6.2, -5.2), V(2.4, 6.2, 3.7), 20);
  b.beam(M.tileDark, V(8.95, 5.06, 3.7), V(2.4, 6.26, 3.7), 0.2, 0.18);
  b.beam(M.tileDark, V(8.95, 5.06, -5.2), V(2.4, 6.26, -5.2), 0.2, 0.18);
  for (const z of [-4.8, -2.1, 0.6, 3.1]) b.box(M.white, 0.28, 1.72, 0.28, 8.3, U, z);
  b.box(M.white, 0.28, 2.2, 0.28, 5.6, U, 3.1);
  b.box(M.white, 0.24, 0.24, 8.3, 8.3, 4.72, -0.85);
  rail(b, V(8.3, U, 3.1), V(8.3, U, -4.8));
  rail(b, V(2.7, U, 3.1), V(8.3, U, 3.1));
  b.span(M.cream, 2.5, 8.2, U, 5.05, -5, -4.8);
  for (const [z, s] of [[-5, -1], [-4.8, 1]]) b.face(M.cream, [V(2.5, 5.05, z), V(8.2, 5.05, z), V(2.5, 6.1, z)], V(0, 0, s));

  // open terrace on the left with posts and a light frame
  rail(b, V(-8.5, U, 1.7), V(-2.9, U, 1.7));
  rail(b, V(-8.5, U, 1.7), V(-8.5, U, -5));
  rail(b, V(-8.5, U, -5), V(-2.9, U, -5));
  for (const x of [-6.2, -3.2]) for (const z of [-3.6, 1.4]) b.box(M.white, 0.24, 2.3, 0.24, x, U, z);
  for (const z of [-3.6, 1.4]) b.box(M.white, 3.8, 0.2, 0.24, -4.7, U + 2.3, z);
  for (let i = 0; i < 7; i++) b.box(M.white, 0.1, 0.14, 5.4, -6.4 + i * 0.55, U + 2.5, -1.1);

  // forecourt parapet, open where the summit stair arrives
  rail(b, V(-9, F, 5.45), V(4.9, F, 5.45), 0.65);
  rail(b, V(-9, F, 5.45), V(-9, F, -5.45), 0.65);
  rail(b, V(7.7, F, 5.45), V(9, F, 5.45), 0.65);
  rail(b, V(9, F, 5.45), V(9, F, 3.6), 0.65);
  for (const x of [4.9, 7.7]) b.ball(M.lamp, 0.17, 0.17, 0.17, x, F + 0.8, 5.45);
  b.ball(M.lamp, 0.15, 0.15, 0.15, -2.3, U - 0.65, 4.1);

  // summit stair, following the top of the hill down to the front
  const n = 20, z0 = 5.6, run = 0.5, level = (i) => F - 0.09 * i - 0.0042 * i * i; // the hill steepens
  for (let i = 0; i < n; i++) b.span(M.paving, 5.1, 7.5, FOOT, level(i + 1), z0 + i * run, z0 + (i + 1) * run);
  for (const x of [5, 7.6]) for (let i = 0; i < n; i += 5) b.beam(M.white, V(x, level(i) + 0.05, z0 + i * run), V(x, level(i + 5) + 0.05, z0 + (i + 5) * run), 0.22, 0.6);
}

// Gate over the lower path. Origin on the ground between its posts; steps go down 0.45 m per metre.
function gate(b) {
  const w = 2.2, foot = FOOT - 6;
  b.span(M.base, -3, 3, FOOT, 0.05, -1.3, 1.2);
  b.span(M.paving, -3, 3, 0.05, 0.15, -1.3, 1.2);
  for (const s of [-1, 1]) {
    b.box(M.red, 0.5, 3.9, 0.5, s * w, 0.15, 0);
    b.box(M.base, 0.72, 0.35, 0.72, s * w, 0.15, 0);
    for (const dz of [-1, 1]) for (let i = 0; i < 6; i++) b.box(M.yellow, 0.24, 0.3, 0.04, s * w, 0.75 + i * 0.5, dz * 0.26);
  }
  b.box(M.gateTile, 5, 0.95, 0.3, 0, 3.1, 0);
  for (const y of [3.05, 4]) b.box(M.red, 5.1, 0.12, 0.4, 0, y, 0);
  // blocks standing for the letters of the name
  for (const dz of [-1, 1]) [-1.45, -1.05, -0.65, -0.1, 0.3, 0.7, 1.25, 1.6].forEach((x) => b.box(M.yellow, 0.27, 0.42, 0.04, x, 3.38, dz * 0.16));
  hipRoof(b, M.gateTile, { x: 0, y: 4.12, z: 0, ex: 3.3, ez: 1.15, rx: 2.5, rz: 0.06, h: 0.75, lift: 0.14, gap: 0.4 });
  b.box(M.white, 5.1, 0.14, 0.2, 0, 4.86, 0);
  for (const s of [-1, 1]) {
    for (const dz of [-1, 1]) horn(b, M.white, V(s * 3.25, 4.24, dz * 1.1), s * 0.8, dz * 0.5, 0.45);
    b.ball(M.lamp, 0.17, 0.22, 0.17, s * 1.75, 2.72, 0);
  }
  // white altar house behind the right post
  b.span(M.white, 1.5, 4.4, FOOT, 3, -3.6, -1.5);
  b.span(M.base, 1.3, 4.6, 3, 3.15, -3.8, -1.3);
  b.span(M.window, 2, 3.9, 1.7, 2.5, -1.52, -1.46);

  // steps to the shore, bending once
  const n = 32, run = 0.4, fall = 0.18, bend = (z) => -0.9 * sin(max(0, z - 2) * 0.16);
  const nose = (i) => V(bend(1.2 + i * run), 0.15 - i * fall, 1.2 + i * run);
  for (let i = 0; i < n; i++) { const p = nose(i); b.box(M.paving, 2.4, p.y - fall - foot, run + 0.02, p.x, foot, p.z + run / 2); }
  for (const s of [-1, 1]) for (let i = 0; i < n; i += 4) {
    const lift = V(s * 1.3, 0.12, 0);
    b.beam(M.white, nose(i).add(lift), nose(i + 4).add(lift), 0.24, 0.6);
  }
}

export function makeHonBa() {
  const b = new Builder('honBa');
  temple(b);
  const group = b.build();
  const s = new Builder('slope');
  gate(s);
  const slope = s.build();
  slope.position.set(-6, -6.4, 22); // main.js moves it onto the real ground
  group.add(slope);
  return group;
}
