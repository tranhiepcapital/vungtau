import * as THREE from 'three';

// Boxes in public/tex/trees/atlas.webp, in pixels of 2048. The left quarter holds four bark strips that repeat upwards.
export const ATLAS = {
  frond: [512, 0, 1536, 256],
  bang: [512, 256, 512, 512], rungA: [1024, 256, 512, 512], rungB: [1536, 256, 512, 512],
  philao: [512, 768, 512, 512], phuong: [1024, 768, 512, 512], su: [1536, 768, 512, 512],
  giay: [512, 1280, 512, 512], dense: [1024, 1280, 512, 512], la: [1536, 1280, 512, 512],
  coA: [512, 1792, 256, 256], coB: [768, 1792, 256, 256], weed: [1024, 1792, 256, 256], hoaA: [1280, 1792, 256, 256], hoaB: [1536, 1792, 256, 256], fern: [1792, 1792, 256, 256],
};
const PALM = 0, CORK = 1, ROUGH = 2, SMOOTH = 3;         // bark strips
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), { sin, cos, PI, min, max, hypot } = Math;
export const random = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const clamp = (v, a = 0, b = 1) => min(max(v, a), b), smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };

// Collects one tree. Each vertex: position, normal, uv, tint (rgb/2, light reaching it) and move (sway, flutter, leaf 0/1, phase).
class Plant {
  P = []; N = []; T = []; C = []; M = []; I = []; leaves = [];
  add(p, n, u, v, tint, ao, flutter, leaf, phase) {
    this.P.push(p.x, p.y, p.z); this.N.push(n.x, n.y, n.z); this.T.push(u, v);
    this.C.push(tint[0] / 2, tint[1] / 2, tint[2] / 2, ao); this.M.push(0, flutter, leaf, phase);
    return this.P.length / 3 - 1;
  }
  // round limb along points; the bark runs there and back round the trunk, so there is no seam
  tube(pts, radii, sides, bark, tint = [1, 1, 1], ao = 1) {
    const d = V(), s = V(), t = V(), n = V(), p = V(), first = this.P.length / 3; let len = 0;
    s.set(1, 0, 0);
    pts.forEach((q, i) => {
      d.subVectors(pts[min(i + 1, pts.length - 1)], pts[max(i - 1, 0)]).normalize();
      s.addScaledVector(d, -s.dot(d)); if (s.lengthSq() < 1e-4) s.set(0, 0, 1).addScaledVector(d, -d.z); s.normalize(); t.crossVectors(d, s);
      if (i) len += q.distanceTo(pts[i - 1]);
      for (let k = 0; k < sides; k++) {
        const a = k / sides * 2 * PI; n.copy(s).multiplyScalar(cos(a)).addScaledVector(t, sin(a));
        this.add(p.copy(q).addScaledVector(n, radii[i]), n, (bark + .04 + .92 * (1 - Math.abs(2 * k / sides - 1))) / 16, len / 14, tint, ao, 0, 0, 0);
        if (i) { const a0 = first + (i - 1) * sides + k, a1 = first + (i - 1) * sides + (k + 1) % sides; this.I.push(a0, a1, a0 + sides, a1, a1 + sides, a0 + sides); }
      }
    });
  }
  // leaf card growing from p along d, `side` across it; the far half bends down by `droop`
  card(p, d, side, len, wide, name, { tint = [1, 1, 1], droop = .25, hub = p, segs = 2, phase = 0, flutter = 1, trim = 0 } = {}) {
    const [x, y, w, h] = ATLAS[name], n = V().crossVectors(side, d).normalize(), q = V(), first = this.P.length / 3;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs, k = trim + (1 - trim) * t;
      for (const s of [-1, 1]) {
        q.copy(p).addScaledVector(d, len * (t - droop * .18 * t * t)).addScaledVector(side, s * wide / 2).addScaledVector(n, -droop * len * t * t);
        this.leaves.push([this.add(q, n, (x + 3 + (w - 6) * (s + 1) / 2) / 2048, 1 - (y + h - 3 - (h - 6) * k) / 2048, tint, 1, flutter * (.25 + .75 * t), 1, phase), hub]);
      }
      if (i) { const a = first + i * 2; this.I.push(a - 2, a - 1, a, a - 1, a + 1, a); }
    }
  }
  // Leaves are lit as one soft crown: normals lean out of the crown and of their own bunch; the inside gets less light.
  crown(c, r, { own = .25, hub = .7, whole = .75, up = .25, dark = .45, low = .7 } = {}) {
    const n = V(), o = V(), p = V();
    for (const [i, h] of this.leaves) {
      p.fromArray(this.P, i * 3); o.subVectors(p, c); o.set(o.x / r.x, o.y / r.y, o.z / r.z);
      const out = o.length(), lift = o.y;
      n.fromArray(this.N, i * 3); if (n.dot(o) < 0) n.negate(); n.multiplyScalar(own);
      n.addScaledVector(o.normalize(), whole * min(1, out * 1.3));
      if (h !== p) { o.subVectors(p, h); if (o.lengthSq() > 1e-4) n.addScaledVector(o.normalize(), hub); }
      n.y += up; n.normalize(); this.N.splice(i * 3, 3, n.x, n.y, n.z);
      this.C[i * 4 + 3] = clamp((dark + (1 - dark) * smooth(.3, 1, out)) * (low + (1 - low) * smooth(-.9, .5, lift)));
    }
  }
  done() {
    const g = new THREE.BufferGeometry(), n = this.P.length / 3, top = this.P.reduce((a, v, i) => i % 3 === 1 ? max(a, v) : a, 0);
    let R = 0; for (let i = 0; i < n; i++) { this.M[i * 4] = clamp(this.P[i * 3 + 1] / top) ** 1.6; R = max(R, hypot(this.P[i * 3], this.P[i * 3 + 1] - top / 2, this.P[i * 3 + 2])); }
    const b8 = (a, k, s) => new THREE.BufferAttribute(s ? Int8Array.from(a, v => Math.round(clamp(v, -1, 1) * 127)) : Uint8Array.from(a, v => Math.round(clamp(v) * 255)), k, true);
    const N4 = new Int8Array(n * 4); for (let i = 0; i < n * 3; i++) N4[(i / 3 | 0) * 4 + i % 3] = Math.round(this.N[i] * 127);
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N4, 4, true));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.T, 2)); g.setAttribute('aTint', b8(this.C, 4)); g.setAttribute('aMove', b8(this.M, 4));
    g.setIndex(this.I); g.userData = { mid: top / 2, R: R * 1.03, top };
    g.boundingSphere = new THREE.Sphere(V(0, top / 2, 0), R);
    return g;
  }
}

const dir = (a, e) => V(cos(a) * cos(e), sin(e), sin(a) * cos(e));
// curved limb: starts along d, is pulled towards `pull` and wanders a little
function limb(from, d, len, n, pull, bend, r, wander = .12) {
  const pts = [from.clone()], q = d.clone();
  for (let i = 0; i < n; i++) {
    q.addScaledVector(pull, bend / n).add(V(r() - .5, r() - .5, r() - .5).multiplyScalar(wander * 2)).normalize();
    pts.push(pts[i].clone().addScaledVector(q, len / n));
  }
  return pts;
}
const taper = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

// A bunch of leaf cards round `hub`. Middle distance: one or two larger cards in the same place.
function bunch(b, r, lod, hub, out, { name, far = name, n = 9, size = 1.1, spread = .7, flat = 0, droop = .3, tint = () => [1, 1, 1], hang = 0, farN = 2, farSize = 2.1, segs = 2 }) {
  const k = lod ? farN : n, S = lod ? size * farSize : size;
  for (let i = 0; i < k; i++) {
    const a = r() * 6.283, e = Math.asin(r() * 1.7 - .7), d = dir(a, e).multiplyScalar(.9).addScaledVector(out, .55);
    if (flat) d.y = d.y * (1 - flat) + flat * (.12 + r() * .3);
    if (hang) d.y = d.y * (1 - hang) - hang;
    d.normalize();
    const side = V().crossVectors(d, UP); if (side.lengthSq() < .02) side.set(1, 0, 0); side.normalize().applyAxisAngle(d, (r() - .5) * (flat ? .7 : 2.6));
    const s = S * (.8 + r() * .45), p = hub.clone().addScaledVector(d, spread * (lod ? -.25 : r() * .5) - s * .22).add(V(r() - .5, (r() - .5) * (1 - flat * .8), r() - .5).multiplyScalar(spread * (lod ? .5 : 1)));
    b.card(p, d, side, s, s, lod ? far : name, { tint: tint(r), droop: droop * (.5 + r()), hub, segs: lod ? 1 : segs, phase: r() });
  }
}

// Keep the same opaque centres at both distances. The smaller sprays only
// break up the outline up close. Tilt successive clumps across the gaps
// between forks, including a few facing down towards the rider.
function mantle(b, hubs, c, R, seed, size, tint, hanging = false) {
  const r = random(seed + 512), span = size * (hanging ? 1.74 : 1.88);
  for (let i = 0; i < hubs.length; i++) {
    if (i % 3 === 1) continue;
    const h = hubs[i][0], a = i * 2.4 + r(), tilt = !hanging && i % 5 === 0 ? .32 : .86 + r() * 1.14;
    const d = dir(a, tilt), side = V(-sin(a), 0, cos(a)).applyAxisAngle(d, r() - .5);
    const l = span * (.87 + r() * .27), w = l * (hanging ? .82 : 1.07);
    const centre = h.clone().lerp(c, i % 6 === 2 ? .57 : .1);
    // Round the underside without lowering the first branches.
    centre.y = max(centre.y, c.y - R.y + l * .39);
    // The dense atlas patch is yellower than the species-specific sprays.
    const colour = tint(r);
    colour[0] *= 1.1; colour[2] *= hanging ? 1.45 : 1.65;
    if (hanging && i % 6 === 0) {
      const down = dir(a, -1.25);
      b.card(h, down, V(-sin(a), 0, cos(a)), l * .76, w * .85, 'philao',
        { tint: [.49, .65, .77], droop: 0, hub: h, segs: 1, phase: r() });
    }
    b.card(centre.clone().addScaledVector(d, -.5 * l), d, side, l, w, 'dense',
      { tint: colour, droop: 0, hub: centre, segs: 1, phase: r(), flutter: .35 });
  }
}

// Trunk, limbs, side limbs, bunches of leaves. The skeleton uses its own random row, so near and middle versions agree.
function grow(lod, seed, o) {
  const b = new Plant(), r = random(seed), q = random(seed + 99), { bark = CORK, sides = lod ? (o.street ? 4 : 5) : 9 } = o, wood = o.wood ?? [1, 1, 1];
  const trunk = limb(V(0, -.4, 0), V((r() - .5) * .12, 1, (r() - .5) * .12).normalize(), o.trunk + .4, lod && !o.street ? 4 : 9, UP, .1, r, o.wander ?? .05);
  // Both meshes branch from the same centreline. Only decimate the bark.
  const n = trunk.length - 1, rad = trunk.map((_, i) => o.girth * (o.street ? .74 : 1) * (1 - (1 - (o.tip ?? .45)) * i / n) * (1 + .55 * max(0, 1 - i * o.trunk / n / .7)));
  const at = t => { const f = clamp(t) * n, i = min(f | 0, n - 1); return trunk[i].clone().lerp(trunk[i + 1], f - i); };
  const stem = lod && o.street ? [0, 1, 4, 7, 9] : trunk.map((_, i) => i), axis = stem.map(i => trunk[i]), widths = stem.map(i => rad[i]);
  b.tube(axis, widths, sides, bark, wood, .85);
  const s = random(seed * 7 + 1);
  const hubs = [];
  for (let i = 0; i < o.limbs; i++) {
    const t = o.limbs > 1 ? i / (o.limbs - 1) : 1, k = o.limb(t, s, i), a = k.a ?? i * 2.39996 + s() * .5, from = at(k.at), len = k.len * (.85 + s() * .3);
    const pts = limb(from, dir(a, k.up), len, 5, k.pull ?? UP, k.bend ?? .4, s, o.crook ?? .16), g = (k.girth ?? o.girth * .42) * (o.street ? .8 : 1);
    if (o.street && lod) {
      if (g > .032 && (k.at < .76 || g >= .11) && (!o.leaf.hang || i % 2 === 0)) b.tube([from, pts[4]], [g, g * .35], 3, bark, wood, .66);
    } else if (o.street) {
      b.tube([from, pts[2], pts[5]], [g, g * .68, g * .22], 3, bark, wood, .7);
    } else if (!lod || g > .06) b.tube(lod ? [pts[0], pts[2], pts[5]] : pts, lod ? [g, g * .7, g * .25] : taper(g, g * .22, 5), lod ? 3 : 6, bark, wood, .7);
    const subs = o.subs ?? 3;
    for (let j = 0; j < subs; j++) {
      const u = (o.subFrom ?? .35) + (1 - (o.subFrom ?? .35)) * (j + s() * .6) / subs, f = min(u * 5, 4.99), p = pts[f | 0].clone().lerp(pts[(f | 0) + 1], f % 1), d = V().subVectors(pts[(f | 0) + 1], pts[f | 0]).normalize();
      d.applyAxisAngle(UP, (j % 2 ? 1 : -1) * (.5 + s() * .6)); d.y += (o.subUp ?? .2) + (s() - .5) * .3; d.normalize();
      const l = len * (o.subLen ?? .42) * (1.15 - u * .5) * (.75 + s() * .5), sp = limb(p, d, l, 3, k.pull ?? UP, (k.bend ?? .4) * .6, s);
      if (!lod && o.street) b.tube([p, sp[3]], [g * .4, g * .1], 3, bark, wood, .6);
      else if (!lod) b.tube(sp, taper(g * .38, g * .1, 3), 4, bark, wood, .6);
      hubs.push([sp[3], d]); if (o.mid) hubs.push([sp[1].clone().lerp(sp[2], .5), d]);
    }
    hubs.push([pts[5], V().subVectors(pts[5], pts[4]).normalize()]);
  }
  if (o.top) hubs.push([trunk[n].clone().add(V(0, o.top, 0)), UP]);
  const box = new THREE.Box3().setFromPoints(hubs.map(h => h[0])), c = box.getCenter(V()), R = box.getSize(V()).multiplyScalar(.5).addScalar(o.leaf.size * .8);
  c.y -= R.y * .15;
  if (o.street) mantle(b, hubs, c, R, seed, o.leaf.size, o.leaf.tint, o.leaf.hang);
  const leaf = o.street ? { ...o.leaf, n: o.leaf.hang ? 3 : 2, size: o.leaf.size * .85, segs: 1 } : o.leaf;
  if (!lod || !o.street) for (const [h, d] of hubs) {
    bunch(b, q, lod, h, h.clone().sub(c).normalize().add(d).normalize(), leaf);
  }
  o.more?.(b, q, lod, hubs, c, R);
  b.crown(c, R, o.shade);
  return b.done();
}

function coconut(lod, seed, H, lean, kind) {
  const oil = kind === 'oil', royal = kind === 'royal';
  const b = new Plant(), r = random(seed), n = lod ? 2 : 12, pts = [], rad = [], P = t => V(lean * (1 - cos(t * 1.5)) * 1.05 - lean * .1 * sin(t * PI), -.4 + (H + .4) * t, lean * .22 * sin(t * 2.6));
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push(P(t)); rad.push(oil ? .42 + .045 * (i % 2) : royal ? .17 + .09 * sin(PI * t) + .14 * max(0, 1 - t * 8) : (.135 + .055 * (1 - t) + .15 * max(0, 1 - t * H / .9) ** 2) * (lod ? 1 : 1 + .05 * (i % 2))); }
  b.tube(pts, rad, lod ? 5 : 9, oil ? ROUGH : royal ? SMOOTH : PALM, royal ? [1.5, 1.52, 1.42] : [1, 1, 1], .95);
  if (royal) b.tube([P(.84), P(.9), P(1)], [.22, .24, .19], lod ? 4 : 8, SMOOTH, [.48, .78, .24]);
  if (oil && !lod) {                                    // old cut frond bases spiral up the bole
    const cut = random(seed + 1);
    for (let i = 0; i < 94; i++) {
      const a = i * 2.4 + .25 * cut(), d = dir(a, 0), p = P(.08 + i * .0098).addScaledVector(d, .36);
      b.tube([p, p.clone().addScaledVector(d, .15 + .13 * cut()).addScaledVector(UP, .34)], [.175, .036], 3, CORK, [1.16, .88, .66], .72);
    }
  }
  const top = P(1), N = lod ? (oil ? 16 : 14) : oil ? 27 : royal ? 16 : 20;
  b.tube([top.clone().add(V(0, -.35, 0)), top.clone().add(V(0, .15, 0)), top.clone().add(V(0, .75, 0))], [.15, .24, .06], lod ? 4 : 8, PALM, [.75, .8, .45], .7);
  const d = V(), side = V(), q = V(), nn = V(), e = V();
  for (let i = 0; i < N; i++) {                          // fronds: young ones stand up, old ones hang
    const t = i / (N - 1), a = i * 2.39996 + r() * .3, up = 1.32 - t * (oil ? 1.67 : royal ? 1.85 : 1.62) + (r() - .5) * .2, len = (4.1 + sin(min(t * 1.5, 1) * PI * .6) * 1.25) * (.92 + r() * .16), segs = 8, dead = t > .95;
    d.copy(dir(a, up)); side.set(-sin(a), 0, cos(a)); q.copy(top).add(V(0, .3, 0)).addScaledVector(d, .1);
    const twist = (r() - .5) * .9, tint = dead ? [1.7, 1.05, .8] : [.92 + r() * .2 + (1 - t) * .16, .95 + r() * .12, .8 + r() * .2], [x, y, w, h] = ATLAS.frond, ph = r(); let old = -1;
    tint[0] *= .27; tint[1] *= .37; tint[2] *= 1.32;
    for (let j = 0; j <= segs; j++) {
      const u = j / segs, wide = (oil ? .98 : royal ? .81 : .94) * (lod ? 1.05 : 1), roll = twist * u, fold = .5 + .75 * u * (.45 + t);
      if (!lod || j % 4 === 0) {
        nn.crossVectors(side, d).normalize(); if (nn.y < 0 && u < .2) nn.negate();
        const row = [];
        for (const s of [-1, 0, 1]) {                      // the two halves hang from the midrib like a roof
          e.copy(q); if (s) { e.addScaledVector(side, s * wide * cos(fold + s * roll)); e.addScaledVector(nn, -wide * sin(fold + s * roll)); }
          const m = nn.clone().multiplyScalar(.75).addScaledVector(side, s * .5).add(V(d.x * .15, .3, d.z * .15)).normalize();
          row.push(b.add(e, m, (x + 2 + (w - 4) * u) / 2048, 1 - (y + 2 + (h - 4) * (s + 1) / 2) / 2048, tint, .5 + .5 * smooth(0, .4, u) - (t > .6 ? .15 : 0), .15 + u, 1, ph));
        }
        if (old >= 0) for (const k of [0, 1]) b.I.push(old + k, row[0] + k, old + k + 1, old + k + 1, row[0] + k, row[0] + k + 1);
        old = row[0];
      }
      q.addScaledVector(d, len * (royal ? .74 : 1) / segs);
      d.y -= (.95 + t * .5) / segs * (.55 + u * 1.3) * hypot(d.x, d.z); d.normalize();
    }
  }
  for (let i = 0; i < (lod || kind ? 0 : 9); i++) {             // coconuts under the crown
    const a = i * 2.4, g = new THREE.IcosahedronGeometry(.15, 0), p = g.attributes.position, c = V(cos(a) * .3, -.02 - (i % 3) * .17, sin(a) * .3).add(top), ti = i % 4 ? [.55, .85, .3] : [1.2, .8, .35];
    for (let j = 0; j < p.count; j++) { const v = V().fromBufferAttribute(p, j), m = v.clone().normalize(); v.y *= 1.2; b.I.push(b.add(v.add(c), m, (SMOOTH + .3 + m.x * .2) / 16, .5 + m.y * .01, ti, .8, 0, 0, 0)); }
  }
  return b.done();
}

// Bách tán: level whorls round one straight leader, shorter and closer towards the tip (690898143663380, 1412075396728318).
function araucaria(lod) {
  const b = new Plant(), r = random(131), N = lod ? 9 : 13, M = lod ? 5 : 6, at = t => V(.12 * sin(t * 3), -.4 + 14 * t, .08 * sin(t * 5));
  b.tube((lod ? [0, .5, 1] : [0, .06, .25, .5, .75, 1]).map(at), lod ? [.24, .13, .03] : [.3, .22, .18, .13, .08, .02], lod ? 4 : 8, ROUGH, [.9, .85, .8], .85);
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), p = at(.21 + .755 * t ** .92), len = (2.85 * (1 - t) ** .85 + .5) * (.93 + r() * .14);
    for (let j = 0; j < M; j++) {
      const a = (j + (i % 2) / 2) / M * 6.283 + r() * .22, d = V(cos(a), .1 + .5 * t, sin(a)).normalize(), side = V(-sin(a), 0, cos(a)), k = .84 + r() * .3, tint = [.40 * k, .58 * k, .82 * k], phase = r(), tip = p.clone().addScaledVector(d, len);
      const o = { tint, droop: -.12, hub: p, segs: 1, phase, flutter: .25 };
      if (lod) b.card(p, d, side.clone().addScaledVector(UP, j % 2 ? 1 : -1).normalize(), len, .75 + len * .42, 'dense', o);
      else {
        b.tube([p, tip], [.045, .012], 3, ROUGH, [.8, .8, .75], .6);
        b.card(p, d, side, len, .6 + len * .42, 'dense', o); b.card(p, d, UP, len * .97, .5 + len * .24, 'dense', o);
      }
    }
  }
  b.crown(V(0, 7.5, 0), V(3.4, 6.5, 3.4), { own: .45, hub: .1, whole: .6, up: .45, dark: .5 });
  return b.done();
}

// Trained pine of the median of Lê Hồng Phong: a bent stem and rounded cushions of needles, smaller towards the top (1110892150217425).
function cloudPine(lod) {
  const b = new Plant(), r = random(151), at = t => V(.2 * sin(t * 5.2), -.2 + 3.35 * t, .16 * cos(t * 4.1) - .16);
  b.tube((lod ? [0, .35, .7, 1] : [0, .17, .34, .5, .67, .84, 1]).map(at), lod ? [.11, .085, .06, .02] : [.12, .1, .085, .075, .06, .04, .02], lod ? 3 : 6, ROUGH, [.9, .85, .8], .85);
  for (let i = 0; i < 9; i++) {
    const t = .4 + i * .075, a = i * 2.4 + .4, out = i === 8 ? 0 : .98 * (1.25 - t), R = i === 8 ? .5 : .95 * (1.22 - t), p = at(t), hub = V(p.x + cos(a) * out, p.y + .1, p.z + sin(a) * out), under = hub.clone().add(V(0, -.2, 0));
    if (out && !lod) b.tube([p, hub], [.035, .015], 3, ROUGH, [.9, .85, .8], .7);
    const n = lod ? 4 : 6;
    for (let j = 0; j < n; j++) {                          // a low dome: petals from the crest down to the rim
      const q = a + j / n * 6.283 + r() * .3, d = V(cos(q), -.45, sin(q)).normalize(), side = V(-sin(q), 0, cos(q)), k = .82 + r() * .3;
      b.card(hub.clone().add(V(0, R * .42, 0)).addScaledVector(d, -.06), d, side, R * 1.12 * k, R * (lod ? 1.75 : 1.3), 'dense', { tint: [.46 * k, .7 * k, .78 * k], droop: .22, hub: under, segs: 1, phase: r(), flutter: .25 });
    }
  }
  b.crown(V(0, 2.1, 0), V(1.3, 1.4, 1.3), { own: .3, hub: .9, whole: .3, up: .5, dark: .6, low: .5 });
  return b.done();
}

const vary = (a, c = .16) => r => { const k = 1 + (r() - .5) * c * 2, y = (r() - .5) * c; return [a[0] * (k + y), a[1] * k, a[2] * (k - y)]; };
const red = r => r() < .03 ? [.88, .35, .55] : r() < .06 ? [.75, .62, .55] : vary([.44, .56, .99])(r);

export { STREET, streetScale } from './plants-street.js';

// High leaders, a spreading fork, and the finer, level whorls of Terminalia mantaly.
const canopy = (lod, seed, trunk, girth, limbs, limb, leaf, opts) => grow(lod, seed, {
  trunk, girth, limbs, limb, bark: ROUGH, wander: .018, top: .6, tip: .28, street: true,
  leaf: { name: 'rungB', far: 'dense', segs: 1, n: 4, size: 1.9, spread: .9, tint: vary([.32, .46, .95]), farN: 1, farSize: 1.67, ...leaf },
  shade: { dark: .46, low: .74, up: .24 }, ...opts,
});

// Tamarind. A short, crooked bole forks above the sightline to the boards.
// Keep the same hubs at both distances, with fewer sprays in the middle.
function tamarind(lod) {
  const b = new Plant(), r = random(304), q = random(419);
  b.tube([V(0, -.3, 0), V(.04, .35, 0), V(-.09, 2.5, .06), V(0, 4.1, 0)], [.27, .18, .14, .09], lod ? 4 : 6, ROUGH);
  const tint = vary([.34, .49, .84], .24), hubs = [];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, t = i / 8, root = V(-.04, 3 + t, .04);
    const elbow = dir(a, .8).multiplyScalar(1.1).add(root);
    const tip = dir(a + r() * .4, .15 + t * .95).multiplyScalar(2).add(elbow);
    if (!lod) b.tube([root, elbow, tip], [.092, .062, .018], 3, ROUGH, [1, 1, 1], .7);
    else if (i < 5) b.tube([root, tip], [.09, .02], 3, ROUGH);
    for (const h of [tip, elbow.clone().lerp(tip, .32)]) {
      hubs.push([h]);
      if (!lod) bunch(b, q, lod, h, dir(a, .18), { name: 'phuong', n: 4, size: 1.46, spread: 1.1, flat: .23,
        droop: .38, tint, farN: 2, farSize: 1.46, segs: 1 });
    }
  }
  mantle(b, hubs, V(0, 5.4, 0), V(3.8, 2.25, 3.8), 304, 1.58, tint);
  b.crown(V(0, 5.4, 0), V(3.8, 2.25, 3.8));
  return b.done();
}

export const TREES = {
  sao: lod => canopy(lod, 17, 13, .285, 16,
    t => ({ at: .52 + t * .46, up: .44 + .52 * t, len: 3.1 + 1.65 * sin(t * PI), bend: .34, girth: .13 - .08 * t }),
    { name: 'rungA', size: 1.8, tint: vary([.42, .56, 1.14]) }, { bark: SMOOTH, wood: [1.04, 1.08, .99] }),
  xacu: lod => canopy(lod, 49, 8.4, .33, 15,
    t => ({ at: .62 + .38 * t, up: .4 + .94 * t, len: 5.4 + sin(PI * t), bend: .36, girth: .2 - t * .09 }),
    { size: 2.15, tint: vary([.42, .52, 1.12]) }, { bark: CORK, tip: .62, top: 3.5 }),
  muong: lod => canopy(lod, 58, 7.4, .25, 12,
    t => ({ at: .62 + .38 * t, up: .32 + .79 * t, len: 3.6 + .6 * sin(PI * t), bend: .22 }),
    { name: 'phuong', size: 2.25, flat: .4, tint: vary([.48, .58, .96]) }, { bark: SMOOTH, tip: .56, top: 2.7 }),
  bangdl: lod => canopy(lod, 29, 7.4, .16, 24,
    (t, s, i) => { const k = i >> 2; return { at: .47 + k * .10, a: i % 4 * PI / 2 + k * .81 + s() * .25, up: .1, len: 3.1 - .36 * k, bend: .06, girth: .053 - .006 * k }; },
    { name: 'la', size: 1.15, n: 4, flat: .92, droop: .14, spread: .4, tint: vary([.55, .68, 1]) },
    { subs: 2, subUp: .03, crook: .045, top: .15 }),
  // Small rounded roadside crowns, shared by keo and bằng lăng.
  keoPho: lod => canopy(lod, 101, 5.8, .18, 10,
    t => ({ at: .64 + .36 * t, up: .45 + .7 * t, len: 3.2, bend: .15 }),
    { name: 'rungA', size: 1.54, droop: .31, tint: vary([.44, .53, .91]) }, { crook: .22 }),
  // Young shrubs-turned-trees on the narrow island of 3 Tháng 2: several thin stems, pale yellow-green leaves (898369005334082, 1283857526134299).
  non: lod => grow(lod, 131, { street: true, trunk: 1.1, girth: .06, tip: .75, bark: SMOOTH, wood: [1.1, 1.05, .95], limbs: 9, subs: 3, subFrom: .4, subLen: .45, top: 1.7, crook: .2,
    limb: (t, s) => ({ at: .5 + .5 * t, up: .75 + .85 * t, len: 1.75 + .35 * s(), bend: .18, girth: .035 }),
    leaf: { name: 'rungA', size: .84, spread: .35, droop: .3, tint: vary([.8, 1.32, .42]) }, shade: { own: .5, hub: .4, whole: .7, up: .5, dark: .7 } }),
  cau: lod => coconut(lod, 74, 11, 0, 'royal'),
  codau: lod => coconut(lod, 78, 5.3, 0, 'oil'),
  duaA: lod => coconut(lod, 3, 9.5, 1.7),
  duaB: lod => coconut(lod, 11, 8.7, .5),
  // the old sea almonds of Quang Trung: broad, overlapping whorls
  bang: lod => grow(lod, 21, { street: true, trunk: 8.7, girth: .3, tip: .3, bark: CORK, wood: [.8, .8, .82], limbs: 26, subs: 4, subFrom: .35, subLen: .42, subUp: .04, top: .3, crook: .12,
    limb: (t, s, i) => { const k = min(i / 6 | 0, 4); return { at: .5 + k * .11 + (s() - .5) * .07, a: i % 6 * 1.047 + k * .7 + s() * .3, up: .2 + k * .1, len: [4.2, 4.1, 3.6, 2.8, 1.5][k], bend: .12, girth: .1 - k * .013 }; },
    leaf: { name: 'bang', n: 5, size: 1.48, spread: .7, flat: .39, droop: .25, tint: red, farN: 1, farSize: 2.1 }, shade: { own: .6, hub: .25, whole: .5, up: .6, dark: .32 } }),
  philao: lod => grow(lod, 31, { street: true, trunk: 11.5, girth: .2, tip: .16, bark: ROUGH, wood: [.95, .9, .85], limbs: 26, subs: 2, subFrom: .5, subLen: .4, top: .5,
    limb: (t, s) => ({ at: .32 + t * .66, up: .5 + t * .55, len: (3.6 - t * 2.3) * (.8 + s() * .5), bend: .1, girth: .05 - t * .025 }),
    leaf: { name: 'philao', n: 5, size: 1.72, spread: .65, hang: .72, droop: .2, tint: vary([.34, .49, .82], .14), farN: 1, farSize: 2 }, shade: { own: .3, hub: .3, whole: .6, up: .5, dark: .45 } }),
  dau: lod => grow(lod, 41, { street: true, trunk: 12, girth: .25, tip: .3, bark: SMOOTH, wood: [.96, 1, .91], wander: .025, limbs: 16, subs: 3, subFrom: .35, top: .9,
    limb: t => ({ at: .5 + t * .48, up: .35 + t * .75, len: 3.5 * sin(.62 + t * 2) + .5, bend: .5, girth: .09 - t * .04 }),
    leaf: { name: 'rungB', far: 'dense', segs: 1, n: 4, size: 1.95, spread: .8, tint: vary([.31, .44, 1.12]), farN: 1, farSize: 2 } }),
  phuong: lod => grow(lod, 51, { street: true, trunk: 4.9, girth: .3, tip: .8, bark: SMOOTH, wood: [1, .97, .92], limbs: 8, subs: 5, mid: true, subFrom: .28, subLen: .42, subUp: .12, crook: .13,
    limb: (t, s) => ({ at: .85 + t * .15, a: t * 7 * .7854 + s() * .3, up: .62 + (s() - .5) * .3, len: 4.9 + s(), pull: V(0, -1, 0), bend: .5, girth: .15 }),
    leaf: { name: 'phuong', n: 5, size: 1.55, spread: .75, flat: .8, droop: .35, tint: vary([.38, .49, 1]), farN: 1, farSize: 1.8 }, shade: { own: .45, hub: .25, whole: .5, up: .75, dark: .5 },
    more: (b, r, lod, hubs) => hubs.forEach(([h], i) => {  // scarlet flowers sit on top of the crown
      if (lod || r() < .88) return;
      for (let k = 0; k < (lod ? 1 : 4); k++) { const a = r() * 6.28, s = (lod ? .95 : .55) * (.7 + r() * .6), d = dir(a, .5 + r() * .7), p = h.clone().add(V((r() - .5) * 1.1, .28 + r() * .2, (r() - .5) * 1.1)).addScaledVector(d, -s / 2); b.card(p, d, V(-sin(a), 0, cos(a)), s, s, 'giay', { tint: [1.65, .72, .1], hub: h, segs: 1, phase: r() }); }
    }) }),
  su: lod => grow(lod, 61, { street: true, trunk: 2.6, girth: .2, tip: .85, bark: SMOOTH, wood: [1.05, 1, .95], limbs: 10, subs: 6, subFrom: .3, subLen: .42, subUp: .4, crook: .26, top: 2,
    limb: (t, s) => ({ at: .8 + t * .2, a: t * 9 * 2.4 + s() * .5, up: .3 + s() * .8, len: 3.2 + s() * .7, bend: .45, girth: .12 }),
    leaf: { name: 'su', n: 3, size: .98, spread: .35, flat: .5, droop: .35, tint: vary([.58, .66, 1]), farN: 1, farSize: 1.75 }, shade: { own: .5, hub: .4, whole: .6, up: .5, dark: .5 } }),
  giay: lod => grow(lod, 71, { trunk: .5, girth: .07, tip: .8, limbs: 9, subs: 3, subFrom: .35, top: .5,
    limb: (t, s) => ({ at: .4 + t * .6, up: .75 + s() * .6, len: 2 + s() * .8, pull: V(0, -1, 0), bend: 1.05, girth: .03 }),
    leaf: { name: 'giay', n: 4, size: .95, spread: .5, droop: .45, tint: vary([1, 1, 1], .1), farN: 1, farSize: 1.7 }, shade: { dark: .45 } }),
  // the hills carry a low, close, fine-leaved wood: round-leaved trees, feathery white leadtree, some bare grey ones
  rungA: lod => grow(lod, 81, { trunk: 3.4, girth: .17, tip: .5, bark: CORK, wood: [.75, .75, .72], limbs: 10, subs: 4, mid: true, top: 1.2,
    limb: (t, s) => ({ at: .4 + t * .6, up: .2 + t * .95, len: 3.1 - t * .6 + s() * .5, bend: .55, girth: .09 - t * .03 }),
    leaf: { name: 'rungA', far: 'dense', n: 4, size: 1.25, spread: .8, tint: vary([.95, .98, .85]), farN: 1, farSize: 2.05 } }),
  keo: lod => grow(lod, 101, { trunk: 2.6, girth: .1, tip: .6, bark: ROUGH, wood: [1, .97, .9], limbs: 10, subs: 4, mid: true, top: .9, crook: .22,
    limb: (t, s) => ({ at: .3 + t * .7, up: .45 + t * .7, len: 2.9 + s() * .7, bend: .15, girth: .055 }),
    leaf: { name: 'phuong', n: 4, size: 1.3, spread: .8, droop: .5, tint: vary([1.05, 1.02, .7]), farN: 1, farSize: 1.95 } }),
  tro: lod => grow(lod, 121, { trunk: 3.2, girth: .12, tip: .6, bark: SMOOTH, wood: [1.15, 1.1, 1.05], limbs: 9, subs: 4, mid: true, top: .8, crook: .24,
    limb: (t, s) => ({ at: .4 + t * .6, up: .6 + t * .6, len: 2.8 + s() * .7, bend: .2, girth: .06 }),
    leaf: { name: 'philao', n: 2, size: 1.3, spread: .5, droop: .1, tint: vary([1.75, 1.3, 1.75], .08), farN: 1, farSize: 1.7 }, shade: { dark: .7 } }),
  tung: araucaria,
  bui: lod => grow(lod, 111, { trunk: .4, girth: .05, tip: .8, limbs: 11, subs: 2, subFrom: .5, top: .8,
    limb: (t, s) => ({ at: .5 + t * .5, up: .12 + s() * 1.1, len: 2.1 + s() * 1.5, bend: .5, girth: .03 }),
    leaf: { name: 'phuong', far: 'dense', n: 3, size: 1.25, spread: .8, tint: vary([1, 1, .75], .24), farN: 1, farSize: 1.9 }, shade: { dark: .4, low: .4, hub: 1 } }),
  me: tamarind,
  thong: cloudPine,
};

// Small plants near the camera: crossed cards standing on the ground.
function tuft(name, seed, n, size, lean, wide = 1, tint = [1, 1, 1], ring = .35) {
  const b = new Plant(), r = random(seed);
  for (let i = 0; i < n; i++) {
    const a = i / n * PI + r() * .4, out = r() * 6.28, d = V(cos(out) * lean, 1, sin(out) * lean).normalize(), side = V(cos(a), 0, sin(a)); side.addScaledVector(d, -side.dot(d)).normalize();
    b.card(V((r() - .5) * ring * 2, -.03, (r() - .5) * ring * 2), d, side, size * (.8 + r() * .4), size * wide, name, { tint: vary(tint, .1)(r), droop: lean * .5, segs: 1, phase: r(), hub: V(0, 0, 0) });
  }
  for (const [i] of b.leaves) { const y = clamp(b.P[i * 3 + 1] / size), o = V(b.P[i * 3], 0, b.P[i * 3 + 2]).multiplyScalar(.5 / size); o.y = 1; o.normalize(); b.N.splice(i * 3, 3, o.x, o.y, o.z); b.C[i * 4 + 3] = name === 'coA' ? .8 + .2 * y : .5 + .5 * y; }
  return b.done();
}
function hedge() {                                       // one metre of clipped hedge: leafy box with loose shoots
  const b = new Plant(), r = random(5), W = .36, H = .78, hub = V(0, .35, 0);
  for (let i = 0; i < 26; i++) {
    const top = i < 10, s = i % 2 ? 1 : -1, x = (r() - .5) * .95, p = top ? V(x, H, (r() - .5) * W * 1.6) : V(x, .1 + r() * (H - .2), s * W), n = top ? V((r() - .5) * .3, 1, (r() - .5) * .3).normalize() : V((r() - .5) * .3, .15, s).normalize();
    const a = r() * 6.28, d = V(cos(a), top ? 0 : sin(a), top ? sin(a) : 0), side = V().crossVectors(d, n).normalize(), z = .55 + r() * .2; d.crossVectors(n, side).normalize();
    b.card(p.addScaledVector(d, -z / 2), d, side, z, z, 'dense', { segs: 1, droop: 0, phase: r(), flutter: .2, hub }); const l = b.leaves.length; for (let k = l - 4; k < l; k++) { const j = b.leaves[k][0]; b.N.splice(j * 3, 3, n.x, n.y + .3, n.z); b.C[j * 4 + 3] = .4 + .6 * clamp(b.P[j * 3 + 1] / H); }
  }
  return b.done();
}
export const PLANTS = {
  co: () => tuft('coA', 1, 3, .24, .12, 2.4, [1.75, 1.6, 1.15], .2), coDai: () => tuft('coB', 2, 5, .6, .35, 1.1, [1.05, 1, .75], .3), dai: () => tuft('weed', 3, 5, .75, .45, 1.1, [1, 1, .8], .25),
  hoaA: () => tuft('hoaA', 4, 4, .5, .4, 1.15, [1, 1, 1], .25), hoaB: () => tuft('hoaB', 5, 4, .5, .4, 1.15, [1, 1, 1], .25), rau: () => tuft('fern', 6, 5, .95, .55, 1.3, [1, 1.05, .8], .2), rao: hedge,
};
