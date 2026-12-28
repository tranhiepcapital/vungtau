// The bodies: people in clothes, built from smooth rings around a skeleton. Metres, facing +z, their left is +x, 1.66 m tall.
// Every vertex carries two bones, a material number, an option number (hair styles, hats, bags: shown or not per person)
// and the way it moves when the person is a woman, so one geometry serves many people.
import * as THREE from 'three';

const { sin, cos, abs, min, max, PI, hypot, exp, round, sign, floor } = Math;
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => min(max(v, a), b);
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const gauss = (d, s) => exp(-d * d / (s * s));

export const BONE = { hip: 0, spine: 1, chest: 2, head: 3, armL: 4, foreL: 5, handL: 6, armR: 7, foreR: 8, handR: 9, thighL: 10, shinL: 11, footL: 12, thighR: 13, shinR: 14, footR: 15, front: 16, back: 17 };
export const BONES = 18;
const A = .38, UP = .275, FORE = .235;                   // arms hang 22 degrees away from the body in the rest pose
export const JOINT = {
  hip: [0, .93, 0], spine: [0, 1.03, -.01], chest: [0, 1.17, -.015], head: [0, 1.445, -.01], shoulder: [.163, 1.352, -.012],
  elbow: [.163 + UP * sin(A), 1.352 - UP * cos(A), -.012], wrist: [.163 + (UP + FORE) * sin(A), 1.352 - (UP + FORE) * cos(A), -.012],
  thigh: [.086, .87, 0], knee: [.09, .46, .008], ankle: [.092, .08, -.01],
};
export const MAT = { skin: 0, top: 1, bottom: 2, hair: 3, shoe: 4, leaf: 5, white: 6, accent: 7, dark: 8, face: 9, sole: 10, wood: 11, fruit: 12, metal: 13 };
export const OPT = { short: 1, bob: 2, long: 3, tail: 4, bun: 5, nonla: 6, cap: 7, pack: 8, tote: 9, scarf: 10, mask: 11, phone: 12, glasses: 13, sack: 14 };
export const TOOL = { broom: 1, rod: 2, racquet: 3, pole: 4, pram: 5, ring: 6, glass: 7, tray: 8, fan: 9, balloon: 10 };

const hash = n => abs(sin(n * 127.1 + 11.7) * 43758.5453) % 1;
function noise(x, y) {                                   // smooth value noise, -1..1
  const i = floor(x), j = floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), h = (a, b) => hash(a * 1.37 + b * 57.3);
  return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v) * 2 - 1;
}
function spline(rows, t, k) {                            // Catmull-Rom through table rows, column k
  const n = rows.length - 1, s = clamp(t) * n, i = min(floor(s), n - 1), f = s - i;
  const b = rows[i][k] ?? 0, c = rows[i + 1][k] ?? 0, a = i ? rows[i - 1][k] ?? 0 : 2 * b - c, d = i + 2 <= n ? rows[i + 2][k] ?? 0 : 2 * c - b;
  return b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
}

class Body {
  constructor(q) { this.q = q; this.pos = []; this.fem = []; this.nor = []; this.uv = []; this.bone = []; this.info = []; this.idx = []; }

  // A sheet of nu x nv cells. at(u, v, fem) gives a point; bones(p, u, v) gives [bone, bone, share of the first].
  sheet({ at, bones, mat, nu, nv, opt = 0, ao = () => 1, uv, wrap = true, out }) {
    const base = this.pos.length / 3, w = nu + 1, m = [], P = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, a = at(u, v, 0), b = at(u, v, 1);
      m.push([a[0] + b[0], a[1] + b[1], a[2] + b[2]]); P.push(a);
      this.pos.push(...a); this.fem.push(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      const [b0, b1 = 0, s = 1] = bones(a, u, v); this.bone.push(b0, b1, s, mat); this.info.push(opt, ao(a, u, v));
      this.uv.push(...(uv ? uv(a, u, v) : [u, v]));
    }
    const N = [], get = (i, j) => m[clamp(j, 0, nv) * w + (wrap ? (i + nu) % nu : clamp(i, 0, nu))];
    let turn = 0;
    const mid = Array.from({ length: nv + 1 }, (_, j) => { const c = [0, 0, 0]; for (let i = 0; i < nu; i++) for (let k = 0; k < 3; k++) c[k] += get(i, j)[k] / nu; return c; });
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const a = get(i - 1, j), b = get(i + 1, j), c = get(i, j - 1), d = get(i, j + 1);
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - c[0], vy = d[1] - c[1], vz = d[2] - c[2];
      let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx], l = hypot(...n);
      if (l < 1e-9) { const s = j < nv / 2 ? 1 : -1, e = get(0, j + s * 2), f = get(0, j); n = [0, 0, 0]; const c0 = mid[clamp(j + s, 0, nv)], c1 = mid[j]; for (let k = 0; k < 3; k++) n[k] = c1[k] - c0[k]; l = hypot(...n) || 1; N.push([n[0] / l, n[1] / l, n[2] / l, 1]); continue; }
      n = n.map(q => q / l); N.push(n);
      const p = get(i, j), r = out ? out(p) : [p[0] - mid[j][0], p[1] - mid[j][1], p[2] - mid[j][2]];
      turn += (n[0] * r[0] + n[1] * r[1] + n[2] * r[2]) * l;
    }
    const s = turn < 0 ? -1 : 1;
    for (const n of N) { const k = n[3] ? 1 : s; this.nor.push(n[0] * k, n[1] * k, n[2] * k); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = base + j * w + i, b = a + 1, c = a + w, d = c + 1;
      s > 0 ? this.idx.push(a, b, d, a, d, c) : this.idx.push(a, d, b, a, c, d);
    }
  }

  // Rings stacked upwards. Table rows: [y, half width, front, back, centre x, centre z]; `fem` is the same table for a woman.
  loft({ man, fem = man, side = 1, n = 2.2, seg = 20, rows, fold, cx = 0, cz = 0, start = 0, ...o }) {
    const e = 2 / n, q = this.q;
    const nu = max(q.seg0, round(seg * q.seg)), nv = max(q.row0, round((rows ?? man.length * 2) * q.row));
    const at = (u, v, f) => {
      const T = f ? fem : man, t = (u - .5) * 2 * PI + start, s = sin(t), c = cos(t), y = spline(T, v, 0);
      const k = fold ? fold(t, v, y) : 0, X = sign(s) * abs(s) ** e, Z = sign(c) * abs(c) ** e;
      return [side * (cx + (T[0].length > 4 ? spline(T, v, 4) : 0) + X * (spline(T, v, 1) + k)), y, cz + (T[0].length > 5 ? spline(T, v, 5) : 0) + Z * ((c > 0 ? spline(T, v, 2) : spline(T, v, 3)) + k)];
    };
    const r = spline(man, .5, 1);
    this.sheet({ at, nu, nv, uv: (p, u, v) => [(u - .5) * 2 * PI * r * 1.05, spline(man, v, 0)], ...o });
  }

  // Rings along a line from a in direction d; rows: [distance, half width along s, half width along f, shift along s, shift along f]
  tube({ a, d, f = [0, 0, 1], man, thin = 1, side = 1, seg = 12, rows, move = 0, fold, ...o }) {
    const s = [d[1] * f[2] - d[2] * f[1], d[2] * f[0] - d[0] * f[2], d[0] * f[1] - d[1] * f[0]], l = hypot(...s); s.forEach((v, i) => s[i] = v / l);
    const g = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]], q = this.q;
    const nu = max(q.seg0, round(seg * q.seg)), nv = max(q.row0, round((rows ?? man.length * 2) * q.row));
    const at = (u, v, w) => {
      const t = (u - .5) * 2 * PI, y = spline(man, v, 0), k = fold ? fold(t, v, y) : 0, m = w ? thin : 1;
      const X = sin(t) * (spline(man, v, 1) * m + k) + (man[0].length > 3 ? spline(man, v, 3) : 0), Z = cos(t) * (spline(man, v, 2) * m + k) + (man[0].length > 4 ? spline(man, v, 4) : 0);
      return [side * (a[0] + d[0] * y + s[0] * X + g[0] * Z - w * move), a[1] + d[1] * y + s[1] * X + g[1] * Z, a[2] + d[2] * y + s[2] * X + g[2] * Z];
    };
    const r = spline(man, .5, 1);
    this.sheet({ at, nu, nv, uv: (p, u, v) => [(u - .5) * 2 * PI * r, spline(man, v, 0)], ...o });
  }

  ball({ c, r, seg = 12, rows = 8, ...o }) {
    const nu = max(4, round(seg * this.q.seg)), nv = max(3, round(rows * this.q.row));
    this.sheet({ nu, nv, uv: (p, u, v) => [u * r[0] * 6, v * r[1] * 3], at: (u, v) => { const t = u * 2 * PI, p = (v - .5) * PI; return [c[0] + r[0] * sin(t) * cos(p), c[1] + r[1] * sin(p), c[2] + r[2] * cos(t) * cos(p)]; }, ...o });
  }

  // Any three.js geometry fixed to one bone
  solid(geo, bone, mat, opt = 0, ao = 1) {
    const g = geo.index ? geo : geo, n = this.pos.length / 3, p = g.attributes.position, m = g.attributes.normal, t = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      this.pos.push(p.getX(i), p.getY(i), p.getZ(i)); this.nor.push(m.getX(i), m.getY(i), m.getZ(i)); this.fem.push(0, 0, 0);
      this.uv.push(t ? t.getX(i) * .3 : 0, t ? t.getY(i) * .3 : 0); this.bone.push(bone, 0, 1, mat); this.info.push(opt, ao);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.idx.push(n + g.index.getX(i)); else for (let i = 0; i < p.count; i++) this.idx.push(n + i);
  }

  build() {
    const g = new THREE.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k));
    f('position', this.pos, 3); f('normal', this.nor, 3); f('uv', this.uv, 2); f('aFem', this.fem, 3); f('aBone', this.bone, 4); f('aInfo', this.info, 2);
    g.setIndex(this.idx); return g;
  }
}

export const LEVELS = [{ seg: .82, row: .74, seg0: 5, row0: 2, fine: true, level: 0 }, { seg: .42, row: .36, seg0: 4, row0: 1, level: 1 }, { seg: .2, row: .17, seg0: 3, row0: 1, level: 2 }];

// ------------------------------------------------------------ bone shares
const B = BONE, sided = (side, l) => side > 0 ? l : l + 3;
const trunk = p => {                                     // hips, spine, chest, and a little of the arm at the shoulder
  const [x, y] = p;
  if (y > 1.24 && abs(x) > .1) { const a = smooth(.115, .2, abs(x)) * smooth(1.24, 1.32, y) * .55; return [B.chest, x > 0 ? B.armL : B.armR, 1 - a]; }
  return y < 1.09 ? [B.hip, B.spine, 1 - smooth(.95, 1.09, y)] : [B.spine, B.chest, 1 - smooth(1.09, 1.24, y)];
};
const leg = side => p => {
  const t = sided(side, B.thighL), y = p[1];
  if (y > .66) return [B.hip, t, smooth(.8, .97, y)];
  return y > .25 ? [t, t + 1, smooth(.4, .52, y)] : [t + 1, t + 2, smooth(.055, .1, y)];
};
const arm = side => (p, u, v, d) => { const a = sided(side, B.armL); return d < .37 ? [a, a + 1, 1 - smooth(UP - .045, UP + .045, d)] : [a + 1, a + 2, 1 - smooth(UP + FORE - .03, UP + FORE + .015, d)]; };
const skirt = (from, to) => p => {                       // front and back cloth follow whichever leg is further that way
  const k = smooth(from, to, p[1]);
  if (k > .02) { const f = p[2] > 0; return [B.hip, f ? B.front : B.back, k]; }
  return [B.front, B.back, smooth(-.09, .09, p[2])];
};

// ------------------------------------------------------------ head
const CHIN = 1.436;
//            y      half width, front z, back z
const HEAD = [[0, .012, .066, -.052], [.004, .024, .075, -.03], [.014, .036, .082, -.012], [.034, .0495, .0845, .02], [.058, .0585, .0845, .055], [.085, .0655, .084, .078], [.112, .0705, .083, .09],
  [.14, .0735, .0865, .096], [.165, .0725, .0835, .095], [.188, .063, .070, .086], [.206, .049, .051, .069], [.219, .030, .028, .044], [.2255, .012, .008, .016], [.2265, .0005, 0, 0]];
function skull(t, y, fem) {                              // point of the bare head at angle t (0 = front), height y above the chin
  let i = 1; while (i < HEAD.length - 1 && HEAD[i][0] < y) i++;
  const a = HEAD[max(i - 2, 0)], b = HEAD[i - 1], c = HEAD[i], d = HEAD[min(i + 1, HEAD.length - 1)], f = clamp((y - b[0]) / (c[0] - b[0]));
  const k = n => { const m1 = (c[n] - a[n]) / (c[0] - a[0] || 1) * (c[0] - b[0]), m2 = (d[n] - b[n]) / (d[0] - b[0] || 1) * (c[0] - b[0]), g = f * f, h = g * f; return (2 * h - 3 * g + 1) * b[n] + (h - 2 * g + f) * m1 + (3 * g - 2 * h) * c[n] + (h - g) * m2; };
  const s = sin(t), q = cos(t), jaw = fem ? lerp(.9, 1, smooth(.02, .1, y)) : 1, X = sign(s) * abs(s) ** .92 * max(k(1), 0) * jaw * (fem ? .97 : 1);
  let Z = q > 0 ? q ** .9 * k(2) : -(abs(q) ** .92) * k(3);
  if (q > 0) {
    const e = abs(X), S = smooth(0, .3, q);
    const nose = gauss(X, lerp(.0075, .0135, smooth(.115, .078, y))) * smooth(.128, .082, y) * smooth(.066, .0745, y) * (fem ? .0165 : .019);
    Z += S * (nose + .003 * gauss(e - .012, .006) * gauss(y - .078, .007)
      - .0085 * gauss(e - .031, .0165) * gauss(y - .112, .0115) + .0035 * gauss(e - .031, .011) * gauss(y - .1105, .0065) + (fem ? .001 : .003) * gauss(y - .131, .008) * gauss(e - .024, .025)
      + .0052 * gauss(X, .02) * (gauss(y - .0565, .0058) + gauss(y - .0465, .0062)) - .0022 * gauss(X, .024) * gauss(y - .0515, .0022) - .003 * gauss(y - .036, .008) * gauss(X, .025)
      + .004 * gauss(y - .015, .014) * gauss(X, .02) + .003 * gauss(e - .043, .018) * gauss(y - .084, .018));
  }
  return [X, y, Z];
}
const onHead = () => [B.head];
function head(b) {
  const q = b.q, nu = [30, 12, 6][q.level], nv = [28, 9, 4][q.level];
  b.sheet({
    nu, nv, mat: MAT.face, bones: onHead,
    at: (u, v, f) => {                                   // more points on the face than behind
      const s = u * 2 - 1, t = s * PI * (.62 + .38 * s * s), y = q.fine ? .2265 * v : .2265 * lerp(.03, 1, v) ** .9, p = skull(t, y, f); return [p[0], CHIN + p[1], p[2]];
    },
    uv: p => p[2] > .005 ? [.5 + p[0] / .17, (p[1] - CHIN) / .23] : [p[0] > 0 ? .985 : .015, (p[1] - CHIN) / .23],
    ao: p => lerp(.55, 1, smooth(-.005, .04, p[1] - CHIN)),
  });
  if (q.level < 2) for (const s of [-1, 1]) {
    b.ball({ c: [s * .0745, CHIN + .1, -.006], r: [.0085, .029, .0165], seg: q.fine ? 10 : 12, rows: 8, mat: MAT.skin, bones: onHead, ao: (p, u, v) => .75 + .25 * abs(sin(u * 6.3)) });
  }
  b.loft({ man: [[1.345, .075, .05, .07, 0, -.02], [1.385, .06, .048, .062, 0, -.014], [1.41, .053, .05, .056, 0, -.008], [1.44, .051, .055, .055, 0, 0], [1.48, .052, .06, .06, 0, .002]],
    fem: [[1.345, .065, .045, .062, 0, -.02], [1.385, .05, .042, .054, 0, -.013], [1.41, .044, .043, .048, 0, -.006], [1.44, .043, .048, .048, 0, 0], [1.48, .045, .055, .056, 0, .002]],
    seg: 16, rows: 6, mat: MAT.skin, ao: p => lerp(1, .6, smooth(1.39, 1.45, p[1])), bones: p => [B.chest, B.head, 1 - smooth(1.375, 1.45, p[1])] });
}

// ------------------------------------------------------------ hair. Each strand line starts at the crown and runs down to `end`, `thick` off the skull.
function hair(b, name) {
  const opt = OPT[name], q = b.q, side = t => abs(sin(t)) , nu = [24, 12, 6][q.level], nv = [11, 6, 3][q.level];
  const back = t => smooth(.9, 1.75, abs(t));            // 0 on the face, 1 behind the ears
  const ends = {
    short: t => lerp(lerp(.176, .150, smooth(.35, .8, abs(t))), lerp(.122, .055, smooth(1.5, 2.3, abs(t))), smooth(.95, 1.25, abs(t))),
    tail: t => lerp(lerp(.183, .152, smooth(.3, .9, abs(t))), lerp(.115, .04, smooth(1.5, 2.3, abs(t))), smooth(1, 1.4, abs(t))),
    bun: t => ends.tail(t),
    bob: t => lerp(lerp(.170, .15, smooth(.3, .75, abs(t))), -.005, smooth(.95, 1.15, abs(t))),
    long: t => lerp(lerp(.186, .15, smooth(.2, .8, abs(t))), lerp(-.02, -.21, smooth(1.2, 2.2, abs(t))), smooth(1.0, 1.2, abs(t))),
  }, end = ends[name], loose = name === 'bob' || name === 'long';
  b.sheet({
    nu, nv, mat: MAT.hair, opt, uv: (p, u, v) => [u * 1.2, v],
    bones: p => p[1] < CHIN + .03 && name === 'long' ? [B.head, B.chest, smooth(CHIN - .14, CHIN + .03, p[1])] : [B.head],
    ao: (p, u, v) => lerp(1, .72, v ** 3), out: p => [p[0], p[1] - CHIN - .1, p[2] + .01],
    at: (u, v, f) => {
      const t = (u * 2 - 1) * PI, e = end(t), y = lerp(.2264, e, v ** 1.45), clump = noise(t * 5, y * 9) * .0045 + noise(t * 13, y * 7) * .003;
      const vol = name === 'short' ? lerp(.0035, .02, smooth(.12, .19, y)) : loose ? .017 : .0115, edge = 1 - smooth(.8, 1, v) * (loose && back(t) > .5 ? .25 : 1);
      let p;
      if (y > .1 || !loose) p = skull(t, max(y, .002), f);
      else { p = skull(t, .1, f); const k = (.1 - y); p = [p[0] * (1 - k * (name === 'long' ? .15 : .4)), y, p[2] - k * (name === 'long' ? .1 : .16) * -cos(t)]; if (name === 'long' && p[2] < -.05) p[2] = min(p[2], -.088 - .06 * smooth(.02, -.1, y) + .03 * smooth(-.1, -.2, y)); }
      const h = (vol + clump) * edge + .0015, l = hypot(p[0], p[2] + .004, max(p[1] - .1, 0)) || 1;
      return [p[0] + p[0] / l * h, CHIN + p[1] + max(p[1] - .1, 0) / l * h, p[2] + (p[2] + .004) / l * h];
    },
  });
  if (name === 'tail') b.loft({ man: [[CHIN - .13, .004, .004, .004, 0, -.135], [CHIN - .08, .018, .014, .014, 0, -.14], [CHIN + .02, .025, .02, .02, 0, -.142], [CHIN + .1, .02, .018, .018, 0, -.13], [CHIN + .14, .012, .012, .012, 0, -.105]], seg: 10, rows: 8, mat: MAT.hair, opt, bones: onHead, uv: (p, u, v) => [u * .3, v] });
  if (name === 'bun') b.ball({ c: [0, CHIN + .115, -.12], r: [.036, .034, .03], seg: 12, rows: 7, mat: MAT.hair, opt, bones: onHead });
}

// ------------------------------------------------------------ hats, bags and small things
function nonla(b) {
  const y = CHIN + .148, n = [28, 14, 8][b.q.level], o = { opt: OPT.nonla, bones: onHead };
  b.sheet({ ...o, mat: MAT.leaf, nu: n, nv: b.q.fine ? 5 : 2, uv: (p, u, v) => [u, v * .27], at: (u, v) => { const t = u * 2 * PI, r = .212 * v + .001; return [r * sin(t), y + .195 * (1 - v) + .01 * sin(v * PI), r * cos(t) - .012]; }, ao: () => 1, out: p => [p[0], .1, p[2]] });
  if (b.q.level < 2) for (const s of [-1, 1]) b.tube({ ...o, a: [s * .074, CHIN + .15, .02], d: [-s * .33, -.92, .18], man: [[0, .004, .0015], [.17, .004, .0015]], seg: 4, rows: 2, mat: MAT.accent });
}
function cap(b) {
  const o = { opt: OPT.cap, bones: onHead, mat: MAT.accent };
  b.sheet({ ...o, nu: max(6, round(24 * b.q.seg)), nv: max(2, round(8 * b.q.row)), out: p => [p[0], p[1] - CHIN - .1, p[2]], at: (u, v) => { const t = (u * 2 - 1) * PI, p = skull(t, lerp(.2264, .142, v), 0), l = hypot(p[0], p[2]) || 1; return [p[0] * (1 + .02 / l), CHIN + p[1] + .034 * (1 - v * .8), p[2] * (1 + .02 / l)]; } });
  b.sheet({ ...o, wrap: false, nu: max(3, round(12 * b.q.seg)), nv: 2, out: () => [0, 1, 0], at: (u, v) => { const t = (u - .5) * 2.1, r = .092 + v * .068 * cos(t * .75); return [sin(t) * (.088 + v * .012), CHIN + .147 - v * .012 - .02 * (t * t) * .3, cos(t) * r - .004]; } });
}
function pack(b, opt = OPT.pack) {
  b.loft({ man: [[1.02, .10, .02, .07], [1.04, .125, .035, .1], [1.15, .135, .04, .12], [1.28, .125, .04, .1], [1.36, .09, .025, .06], [1.375, .02, .005, .01]], n: 3.4, cz: -.135, seg: 14, rows: 9, mat: MAT.accent, opt, bones: () => [B.chest], ao: () => .95 });
  if (b.q.level < 2) for (const s of [-1, 1]) strap(b, [[s * .085, 1.10, .118], [s * .1, 1.24, .124], [s * .1, 1.345, .088], [s * .09, 1.392, 0], [s * .085, 1.34, -.12]], .017, opt, MAT.accent);
}
function strap(b, pts, w, opt, mat, bones = () => [B.chest]) {
  const rows = pts.map(p => [...p]);
  b.sheet({ wrap: false, nu: 1, nv: b.q.fine ? 10 : 4, mat, opt, bones, out: p => [p[0] * .2, p[1] - 1.2, p[2]], at: (u, v) => { const x = spline(rows, v, 0); return [x + (u - .5) * 2 * w, spline(rows, v, 1), spline(rows, v, 2)]; } });
}

// ------------------------------------------------------------ limbs
const DIR = [sin(A), -cos(A), 0];
const armBones = side => (p) => { const x = abs(p[0]) - JOINT.shoulder[0], y = p[1] - JOINT.shoulder[1]; return arm(side)(p, 0, 0, x * DIR[0] + y * DIR[1]); };
function arms(b, { sleeve, cuff = .058, loose = 0, mat = MAT.top }) {
  for (const side of [1, -1]) {
    const o = { a: JOINT.shoulder, d: DIR, side, thin: .86, move: .013, bones: armBones(side) };
    const under = (p, u, v) => lerp(.62, 1, clamp(abs(u - .25) * 3.2)) ; // the side next to the body is darker
    if (sleeve) {
      const L = sleeve, s = [[-.012, .003, .003, -.03], [-.009, .02, .03, -.026], [.004, .036, .048, -.018], [.028, .049, .057, -.008], [.07, .056, .061], [L * .55 + .02, lerp(.055, cuff, .4), lerp(.058, cuff, .4)], [L * .85, cuff + loose * .5, cuff + .003 + loose * .5], [L, cuff + loose, cuff + .003 + loose]];
      b.tube({ ...o, man: s, seg: 16, rows: L > .3 ? 20 : 12, mat, ao: under, fold: (t, v, y) => (L > .3 ? .0045 * noise(t * 1.4 + side, y * 26) * smooth(.02, .15, y) + .005 * gauss(y - UP, .05) * sin(y * 210) * max(0, cos(t)) : .003 * noise(t * 2 + side, y * 14) * smooth(0, .1, y)) });
      if (b.q.fine) b.tube({ ...o, man: [[L, cuff + loose, cuff + .003 + loose], [L - .012, cuff + loose - .008, cuff + loose - .006], [L - .05, cuff * .6, cuff * .6]], seg: 16, rows: 2, mat, ao: () => .45 });
    }
    const f = sleeve ? sleeve - .06 : -.02, bare = [[-.012, .003, .003, -.028], [-.009, .02, .028, -.024], [.004, .035, .046, -.016], [.028, .045, .053, -.006], [.06, .047, .052], [.12, .041, .046], [.2, .037, .042], [.27, .034, .037], [.3, .036, .039], [.34, .037, .039], [.40, .030, .033], [.46, .022, .028], [.515, .0175, .026]].filter(r => r[0] >= f);
    if (f < .47) b.tube({ ...o, man: bare, seg: 14, rows: sleeve ? 11 : 16, mat: MAT.skin, ao: under });
    hand(b, side);
  }
}
function hand(b, side) {
  const D = UP + FORE, a = JOINT.shoulder.map((v, i) => v + DIR[i] * D), h = sided(side, B.handL), o = { side, move: .013, thin: .9, mat: MAT.skin, bones: () => [h] };
  const S = [cos(A), sin(A), 0];                         // away from the body: the back of the hand
  const palm = [[-.035, .0165, .024], [-.012, .0175, .0255], [.012, .016, .028], [.045, .0145, .037, -.001, .002], [.075, .0125, .04, -.003, .002], [.095, .009, .036, -.005, .002], [.1, .003, .03, -.005, .002]];
  if (!b.q.fine) { b.tube({ ...o, a, d: DIR, man: [...palm.slice(0, 6), [.14, .010, .032, -.014], [.17, .004, .02, -.026]], seg: 9, rows: 4 }); return; }
  b.tube({ ...o, a, d: DIR, man: palm, seg: 12, rows: 6 });
  const finger = (z, len, r, d0, c) => {                 // curls towards the palm
    const p = [a[0] + DIR[0] * d0 - S[0] * .004, a[1] + DIR[1] * d0 - S[1] * .004, a[2] + z];
    b.tube({ ...o, a: p, d: DIR, man: [[-.012, r * .8, r * .8], [.004, r, r], [len * .4, r * .98, r * .98, -len * .08 * c], [len * .75, r * .86, r * .86, -len * .3 * c], [len * .97, r * .62, r * .62, -len * .52 * c], [len, r * .1, r * .1, -len * .55 * c]].map(q => [q[0], q[1], q[2], -(q[3] ?? 0) * -1]), seg: 6, rows: 6 });
  };
  finger(.031, .062, .0085, .092, .8); finger(.0115, .071, .0088, .096, .9); finger(-.0075, .066, .0083, .094, 1); finger(-.0255, .052, .0074, .088, 1.1);
  const t = [a[0] + DIR[0] * .03 - S[0] * .006, a[1] + DIR[1] * .03 - S[1] * .006, a[2] + .026], d = [DIR[0] * .8 - S[0] * .25, DIR[1] * .8 - S[1] * .25, .55], l = hypot(...d);
  b.tube({ ...o, a: t, d: d.map(v => v / l), f: [1, 0, 0], man: [[-.02, .009, .012], [.01, .0105, .012], [.04, .0095, .0095], [.058, .007, .007], [.064, .001, .001]], seg: 7, rows: 6 });
}
const BARE = [[.03, .03, .036, .042, .092, -.012], [.075, .0295, .035, .04, .092, -.011], [.12, .031, .036, .042, .092, -.01], [.2, .038, .038, .05, .092, -.01], [.3, .049, .043, .064, .091, -.006], [.36, .0505, .045, .062, .091, -.003], [.42, .047, .049, .05, .09, .002], [.47, .0505, .0565, .046, .09, .006], [.52, .054, .056, .052, .089, .005], [.62, .066, .066, .067, .087, .002], [.74, .076, .078, .08, .084, 0], [.88, .078, .084, .092, .083, 0]];
function bareLegs(b, top) {
  const man = BARE.filter(r => r[0] <= top + .09), fem = man.map(([y, w, f, k, x, z]) => [y, w * (y > .5 ? 1.02 : .9), f * (y > .5 ? 1 : .9), k * (y > .5 ? 1.02 : .92), x - .004, z]);
  for (const side of [1, -1]) b.loft({ man, fem, side, seg: 14, rows: round(man.length * 1.6), mat: MAT.skin, bones: leg(side), ao: (p, u) => lerp(1, .62, smooth(.4, .8, p[1])) });
}
function trousers(b, { hem = .055, cuff = .066, wide = 0, mat = MAT.bottom, under = false }) {
  const knee = .062 + wide * .5, long = hem < .3;
  const man = [[hem, cuff, cuff + .006, cuff + .006, .093, -.006], ...(long ? [[hem + .03, cuff, cuff + .005, cuff + .006, .093, -.006], [.22, (knee + cuff) / 2, (knee + cuff) / 2 + .002, (knee + cuff) / 2 + .012, .092, -.006], [.36, knee, knee, knee + .01, .091, -.002], [.47, knee + .002, knee + .008, knee + .002, .09, .004], [.6, .074 + wide * .3, .076 + wide * .3, .076 + wide * .3, .088, .002]] : [[hem + .02, cuff, cuff + .004, cuff + .006, .091, 0], [lerp(hem, .74, .5), (cuff + .083) / 2, (cuff + .084) / 2, (cuff + .09) / 2, .087, 0]]), [.74, .084 + wide * .1, .09, .09, .084, 0], [.83, .088, .101, .1, .082, 0], [.95, .078, under ? .086 : .1, under ? .084 : .096, .078, 0]];
  const fem = man.map(([y, w, f, k, x, z]) => [y, w * (y > .7 ? 1.04 : .97), f, k * (y > .7 ? 1.05 : .96), x, z]);
  const o = { mat, ao: p => lerp(1, .68, smooth(.55, .82, p[1])) };
  for (const side of [1, -1]) {
    b.loft({ ...o, man, fem, side, seg: 16, rows: long ? 24 : 10, bones: leg(side), fold: (t, v, y) => {
      if (!long) return .005 * noise(t * 1.7 + side * 3, y * 11) * smooth(.8, .6, y);
      const back = max(0, -cos(t)), stack = gauss(y - hem - .05, .07);
      return .0035 * noise(t * 1.5 + side * 5, y * 18) + .006 * gauss(y - .47, .09) * back * sin(y * 150 + t) + .007 * stack * sin(y * 130 + sin(t + side) * 1.6) + wide * .1 * sin(t * 5) * smooth(.6, .1, y);
    } });
    if (b.q.fine) b.loft({ ...o, man: [[hem, cuff, cuff + .006, cuff + .006, .093, -.006], [hem + .015, cuff - .006, cuff, cuff, .093, -.006], [hem + .09, cuff * .5, cuff * .5, cuff * .5, .092, -.004]], side, seg: 16, rows: 3, bones: leg(side), ao: () => .4 });
  }
  const u = under ? .9 : 1, slim = T => T.map(([y, ...r]) => [y, ...r.map(v => v * u)]);   // out of the way below a loose shirt
  b.loft({ ...o, man: slim([[.765, .05, .045, .05], [.785, .12, .07, .1], [.84, .16, .088, .12], [.92, .168, .107, .118], [1.0, .157, .106, .1]]), fem: slim([[.765, .05, .045, .05], [.785, .125, .07, .105], [.84, .168, .088, .128], [.92, .17, .105, .124], [1.0, .146, .1, .096]]), seg: 20, rows: 7, bones: trunk });
}
function shoes(b, kind) {                                // 'shoe', 'sandal' or 'bare'
  for (const side of [1, -1]) {
    const f = sided(side, B.thighL) + 2, o = { side, cx: .094, bones: () => [f], seg: 18, n: 2.5 }, skin = kind !== 'shoe';
    const upper = skin
      ? [[.012, .038, .152, .058, 0, 0], [.022, .042, .156, .062, 0, 0], [.036, .040, .148, .06, 0, 0], [.05, .036, .118, .056, -.002, 0], [.066, .033, .078, .052, -.002, 0], [.085, .031, .046, .046, -.002, -.004], [.11, .029, .034, .04, -.002, -.01]]
      : [[.014, .043, .166, .068], [.03, .0455, .17, .071], [.048, .043, .16, .069], [.064, .038, .128, .064], [.08, .036, .088, .06], [.096, .037, .056, .057], [.108, .036, .05, .055]];
    b.loft({ ...o, man: upper, fem: upper.map(r => [r[0], r[1] * .9, r[2] * .92, r[3] * .94, ...r.slice(4)]), rows: 9, mat: skin ? MAT.skin : MAT.shoe, ao: p => lerp(.6, 1, smooth(0, .05, p[1])) });
    if (kind === 'bare' || b.q.level > 1) continue;
    const s = skin ? [.047, .172, .076] : [.05, .176, .077];
    b.loft({ ...o, man: [[0, s[0] - .003, s[1] - .004, s[2] - .003], [.004, ...s], [.016, ...s], [.02, s[0] - .004, s[1] - .004, s[2] - .004], [.021, .01, .06, .01]], rows: 5, mat: skin ? MAT.shoe : MAT.sole, ao: () => .8 });
    if (skin && b.q.fine) for (const [z, y, h] of [[.085, .044, .013], [.045, .066, .01]]) // straps across the foot
      b.sheet({ wrap: false, nu: 8, nv: 1, mat: MAT.shoe, bones: () => [f], out: p => [p[0] - side * .092, .1, 0], at: (u, v) => { const t = (u - .5) * PI * 1.02; return [side * .094 + sin(t) * .0455, .012 + cos(t) ** .7 * y || .012, z + (v - .5) * 2 * h - sin(t) * side * .004]; } });
  }
}

// ------------------------------------------------------------ tops. Rows: [y, half width, front, back]
const TEE_M = [[.8, .194, .124, .138], [.86, .188, .122, .137], [.96, .166, .117, .114], [1.06, .163, .117, .106], [1.16, .174, .123, .113], [1.25, .184, .122, .119], [1.315, .184, .106, .116], [1.366, .172, .082, .1], [1.392, .134, .066, .086], [1.408, .078, .058, .072], [1.414, .064, .058, .064]];
const TEE_F = [[.8, .2, .12, .15], [.86, .194, .117, .146], [.96, .157, .108, .106], [1.06, .146, .107, .096], [1.16, .154, .126, .1], [1.235, .163, .137, .104], [1.31, .167, .104, .104], [1.363, .158, .077, .091], [1.387, .120, .061, .078], [1.402, .073, .053, .066], [1.408, .06, .053, .059]];
const cut = (T, hem, wide = 0) => T.map(([y, ...r], i) => y < .97 ? [lerp(hem, .97, (y - .8) / .17), ...r.map(v => v + wide)] : [y, ...r.map(v => v + (y < 1.3 ? wide : wide * .3))]);
function shirt(b, { hem = .8, wide = 0, mat = MAT.top, collar = false, tucked = false, placket = false, bones = trunk, folds = 1 }) {
  const man = tucked ? cut(TEE_M, .95, wide).map(r => r[0] < .99 ? [r[0], .15, .098, .094] : r) : cut(TEE_M, hem, wide), fem = tucked ? cut(TEE_F, .95, wide).map(r => r[0] < .99 ? [r[0], .14, .092, .09] : r) : cut(TEE_F, hem, wide);
  const drape = (t, v, y) => folds * (.0045 * noise(t * 1.6, y * 13) * smooth(1.3, 1.1, y) + .0055 * sin(t * 7 + noise(t, 3) * 3) * smooth(1.02, hem, y) + .003 * gauss(y - 1.0, .06) * sin(y * 120 + t * 2));
  b.loft({ man, fem, seg: 26, rows: 20, mat, bones, fold: drape, ao: p => lerp(1, .7, smooth(.14, .19, abs(p[0])) * smooth(1.3, 1.22, p[1])) * lerp(.85, 1, smooth(hem - .01, hem + .06, p[1])) });
  if (b.q.fine && !tucked) b.loft({ man: man.slice(0, 2).map((r, i) => [r[0] + i * .02, ...r.slice(1).map(v => v - .004 - i * .02)]), fem: fem.slice(0, 2).map((r, i) => [r[0] + i * .02, ...r.slice(1).map(v => v - .004 - i * .02)]), seg: 26, rows: 2, mat, bones, ao: () => .4 });
  if (b.q.level > 1) return;
  if (collar) b.sheet({ wrap: false, nu: b.q.fine ? 18 : 8, nv: 2, mat, bones: () => [B.chest], ao: (p, u, v) => .85 + .15 * v, out: p => [p[0], 0, p[2] + .01],
    at: (u, v, f) => { const t = (u * 2 - 1) * (PI - .16) + PI, k = f ? .9 : 1, open = gauss(abs(abs(t - PI) - PI), .5), r = [.062, .067, .077][round(v * 2)] * k, y = [1.398, 1.432, 1.402][round(v * 2)] - open * .028 * (v > .9 ? 2 : v > .4 ? .8 : .6) - (f ? .008 : 0); return [sin(t) * r, y, cos(t) * r - .008 + open * .014 * (1 + v)]; } });
  else b.loft({ man: [[1.402, .066, .062, .066], [1.411, .067, .064, .066], [1.417, .062, .059, .061]], fem: [[1.396, .062, .057, .061], [1.405, .063, .059, .061], [1.411, .058, .054, .056]], seg: 18, rows: 2, mat, bones: () => [B.chest], ao: () => .82 });
  if (placket && b.q.fine) for (let i = 0; i < 6; i++) { const y = 1.35 - i * .075; b.ball({ c: [0, y, spline(man, (() => { let a = 0, c = 1; for (let k = 0; k < 20; k++) { const m = (a + c) / 2; spline(man, m, 0) < y ? a = m : c = m; } return a; })(), 2) + .001], r: [.005, .005, .003], seg: 6, rows: 3, mat: MAT.white, bones: trunk }); }
}
function gown(b, { hem = .42, flare = .2, mat = MAT.top }) { // the skirt of a dress, from the waist down
  const T = f => [[hem, flare, flare * .92, flare * .92], [hem + .03, flare * .985, flare * .9, flare * .9], [lerp(hem, .84, .5), lerp(flare, .18, .5) + .008, lerp(flare, .13, .5) + .008, lerp(flare, .14, .5) + .008], [.84, .182, .118, .135], [.93, .168, .112, .122], [1.03, .149 - f * .003, .107, .098]];
  b.loft({ man: T(0), fem: T(1), seg: 30, rows: 14, mat, bones: skirt(.68, .9), fold: (t, v, y) => .016 * sin(t * 9 + sin(t * 2)) * smooth(.9, hem, y) + .004 * noise(t * 2, y * 8), ao: p => lerp(.82, 1, smooth(hem, hem + .1, p[1])) });
}
function hood(b) {                                       // the sun jacket's hood, pushed back
  b.loft({ man: [[1.355, .1, .03, .09], [1.375, .105, .03, .105], [1.40, .095, .04, .1], [1.425, .078, .045, .08], [1.43, .068, .045, .066]], cz: -.012, seg: 18, rows: 6, mat: MAT.top, bones: () => [B.chest], ao: () => .9 });
}
function mask(b) {
  b.sheet({ wrap: false, nu: b.q.fine ? 14 : 5, nv: b.q.fine ? 7 : 2, mat: MAT.white, opt: OPT.mask, bones: onHead, out: p => [p[0], 0, p[2]], ao: (p, u, v) => .88 + .12 * sin(v * 9),
    at: (u, v, f) => { const t = (u * 2 - 1) * 1.28, y = lerp(.012 + .03 * smooth(.7, 1.28, abs(t)), .096 - .012 * smooth(.2, 1.2, abs(t)), v), p = skull(t, y, f), l = hypot(p[0], p[2]); return [p[0] * (1 + .005 / l), CHIN + y, p[2] * (1 + .005 / l) + .004 * cos(t) + .004 * gauss(t, .5)]; } });
}
function glasses(b) {
  if (!b.q.fine) return;
  for (const s of [-1, 1]) {
    b.solid(new THREE.TorusGeometry(.0185, .0016, 4, 16).scale(1.1, .85, 1).rotateY(s * .22).translate(s * .032, CHIN + .11, .0865), B.head, MAT.dark, OPT.glasses);
    b.solid(new THREE.BoxGeometry(.002, .003, .085).rotateY(s * .14).translate(s * .064, CHIN + .115, .042), B.head, MAT.dark, OPT.glasses);
  }
  b.solid(new THREE.BoxGeometry(.018, .002, .002).translate(0, CHIN + .113, .092), B.head, MAT.dark, OPT.glasses);
}
const GRIP = JOINT.wrist.map((v, i) => v + DIR[i] * .085);   // middle of the left hand; mirror x for the right
function phone(b) {                                      // in the left hand, on the palm side
  if (b.q.level > 1) return;
  b.solid(new THREE.BoxGeometry(.009, .15, .072).rotateZ(A).translate(GRIP[0] - .024 * cos(A) + .02 * DIR[0], GRIP[1] - .024 * sin(A) + .02 * DIR[1], GRIP[2] + .004), B.handL, MAT.dark, OPT.phone);
}
function tote(b) {                                       // shoulder bag on the right, hanging at the hip
  b.loft({ man: [[.8, .02, .10, .10], [.82, .032, .125, .125], [.95, .034, .13, .13], [1.03, .02, .12, .12], [1.035, .004, .11, .11]], n: 3, cx: -.225, cz: .01, seg: 12, rows: 6, mat: MAT.accent, opt: OPT.tote, bones: () => [B.spine] });
  if (b.q.level < 2) strap(b, [[-.215, 1.02, .08], [-.2, 1.2, .105], [-.165, 1.392, .03], [-.185, 1.25, -.13], [-.215, 1.02, -.07]], .008, OPT.tote, MAT.accent);
}
function sack(b) {                                       // thin market bag hanging from the right hand
  b.loft({ man: [[GRIP[1] - .36, .02, .05, .05], [GRIP[1] - .34, .06, .1, .1], [GRIP[1] - .24, .065, .115, .115], [GRIP[1] - .13, .035, .08, .08], [GRIP[1] - .02, .008, .02, .02]], cx: -GRIP[0], cz: GRIP[2], seg: 12, rows: 7, mat: MAT.accent, opt: OPT.sack, bones: () => [B.handR], fold: (t, v) => .006 * sin(t * 6 + v * 5) });
}
function scarf(b) {                                      // the red scarf of primary school
  b.loft({ man: [[1.388, .074, .072, .07], [1.405, .078, .078, .072], [1.422, .068, .066, .063]], cz: -.004, seg: 16, rows: 3, mat: MAT.accent, opt: OPT.scarf, bones: () => [B.chest] });
  for (const s of [-1, 1]) b.sheet({ wrap: false, nu: 2, nv: 3, mat: MAT.accent, opt: OPT.scarf, bones: () => [B.chest], out: () => [0, 0, 1], at: (u, v) => [s * (.006 + v * .035) + (u - .5) * .05 * (1 - v * .75), 1.395 - v * .17, .083 + v * .052 + .004 * sin(u * 3)] });
}

// ------------------------------------------------------------ the wardrobe
export const KINDS = {
  tee(b) { shirt(b, { hem: .79, wide: .004 }); arms(b, { sleeve: .185, cuff: .062, loose: .004 }); trousers(b, { hem: .49, cuff: .088, under: true }); bareLegs(b, .5); shoes(b, 'sandal'); pack(b); tote(b); sack(b); },
  shirt(b) { shirt(b, { tucked: true, collar: true, placket: true, wide: .003 }); arms(b, { sleeve: .2, cuff: .058, loose: .006 }); trousers(b, {}); shoes(b, 'shoe'); b.loft({ man: [[.965, .165, .112, .111], [.968, .168, .115, .113], [.994, .167, .113, .111], [.997, .16, .108, .106]], fem: [[.965, .156, .107, .104], [.968, .159, .11, .106], [.994, .157, .108, .104], [.997, .15, .102, .1]], seg: 24, rows: 3, mat: MAT.dark, bones: trunk }); pack(b); scarf(b); glasses(b); },
  dobo(b) { shirt(b, { hem: .74, wide: .013, folds: 1.5, collar: false }); arms(b, { sleeve: .25, cuff: .069, loose: .008 }); trousers(b, { hem: .1, cuff: .084, wide: .022, under: true }); bareLegs(b, .05); shoes(b, 'sandal'); sack(b); },
  dress(b) { shirt(b, { tucked: true, folds: .6 }); gown(b, {}); arms(b, { sleeve: .12, cuff: .06, loose: .004 }); bareLegs(b, .78); shoes(b, 'sandal'); tote(b); glasses(b); },
  aodai(b) {
    shirt(b, { hem: .9, folds: .35 }); arms(b, { sleeve: .5, cuff: .034, loose: .002 }); trousers(b, { hem: .03, cuff: .105, wide: .04, mat: MAT.white }); shoes(b, 'shoe'); tote(b);
    b.loft({ man: [[1.395, .06, .058, .06], [1.43, .053, .056, .054]], fem: [[1.39, .055, .052, .055], [1.428, .047, .051, .049]], seg: 16, rows: 2, mat: MAT.top, bones: p => [B.chest, B.head, .8] });
    for (const f of [1, -1]) b.sheet({                   // two long panels, open at the sides from the waist
      wrap: false, nu: max(3, round(14 * b.q.seg)), nv: max(3, round(16 * b.q.row)), mat: MAT.top, out: p => [p[0], 0, f], ao: () => 1, uv: (p, u, v) => [(u - .5) * .4, p[1]],
      bones: p => { const k = smooth(.72, .93, p[1]); return [B.hip, f > 0 ? B.front : B.back, k]; },
      at: (u, v) => { const y = lerp(.99, .2, v), t = (u - .5) * PI * .98, w = lerp(.158, .19, smooth(0, .3, v)) + v * .015, d = (f > 0 ? .118 : .125) + .03 * smooth(0, .2, v) + .03 * v + .012 * sin(u * 14) * v; return [sin(t) * w, y, f * (cos(t) ** .7 || 0) * d]; } });
  },
  jacket(b) { shirt(b, { hem: .77, wide: .014, folds: 1.7 }); arms(b, { sleeve: .5, cuff: .04, loose: .001 }); hood(b); trousers(b, { cuff: .058, wide: -.004, under: true }); shoes(b, 'shoe'); mask(b); pack(b); tote(b); },
  trunks(b) {
    b.loft({ man: TEE_M.map(([y, ...r]) => [y, ...r.map((v, i) => v * [.955, .93, .95][i] * (y < 1.03 ? .84 : 1))]).slice(1), seg: 24, rows: 18, mat: MAT.skin, bones: trunk, ao: p => lerp(1, .75, smooth(.14, .19, abs(p[0]))) * (1 - .12 * gauss(p[0], .008) * smooth(1.32, 1.2, p[1])) });
    arms(b, {}); trousers(b, { hem: .54, cuff: .094 }); bareLegs(b, .54); shoes(b, 'bare');
  },
  swim(b) {                                              // one-piece with short sleeves and a small skirt
    shirt(b, { tucked: true, wide: -.004, folds: .3 }); arms(b, { sleeve: .13, cuff: .05 }); gown(b, { hem: .69, flare: .2 }); trousers(b, { hem: .6, cuff: .073 }); bareLegs(b, .6); shoes(b, 'bare');
  },
  bikini(b) {                                            // a plain two-piece: wide band with straps, full briefs; grown women only
    const off = [.005, .013, .02][b.q.level], grow = (T, k) => T.map(([y, ...r]) => [y, ...r.map(v => v + k)]), under = p => lerp(1, .75, smooth(.13, .18, abs(p[0])) * smooth(1.02, 1.1, p[1]));
    b.loft({ man: [[.765, .045, .04, .045], [.785, .12, .066, .1], [.84, .161, .084, .121], [.92, .163, .099, .117], [1.0, .142, .095, .093], [1.06, .134, .096, .09], [1.16, .143, .111, .093], [1.235, .152, .12, .097], [1.31, .158, .095, .098], [1.363, .151, .071, .086], [1.387, .115, .057, .074], [1.402, .07, .05, .063], [1.408, .058, .05, .056]], seg: 24, rows: 22, mat: MAT.skin, bones: trunk, ao: under });
    b.loft({ man: grow([[.765, .045, .04, .045], [.785, .12, .066, .1], [.84, .161, .084, .121], [.905, .164, .098, .118], [.945, .157, .0985, .111]], off), seg: 24, rows: 8, mat: MAT.bottom, bones: trunk, ao: () => .95 });
    b.loft({ man: grow([[1.165, .1435, .111, .093], [1.2, .148, .117, .095], [1.235, .152, .12, .097], [1.275, .156, .109, .098], [1.3, .1575, .099, .098]], off), seg: 24, rows: 6, mat: MAT.top, bones: trunk, ao: under });
    if (b.q.level < 2) for (const s of [-1, 1]) strap(b, [[s * .075, 1.28, .112], [s * .085, 1.35, .087], [s * .088, 1.396, -.002], [s * .085, 1.35, -.094], [s * .08, 1.28, -.108]], .008, 0, MAT.top);
    arms(b, {}); bareLegs(b, .8); shoes(b, 'bare');
  },
};
const HAIR = { tee: ['short', 'bob', 'tail'], shirt: ['short', 'bob', 'tail'], dobo: ['short', 'bun', 'tail'], dress: ['long', 'bob', 'tail'], aodai: ['long', 'bun'], jacket: ['short', 'tail', 'long'], trunks: ['short'], swim: ['tail', 'bun', 'bob'], bikini: ['long', 'tail', 'bun', 'bob'] };
export function makeBody(kind, level) {
  const b = new Body(LEVELS[level]);
  KINDS[kind](b); head(b); HAIR[kind].forEach(h => hair(b, h)); nonla(b); cap(b); phone(b);
  return b.build();
}

// Things people hold or push, moved by the same bones. One geometry with every tool, shown by number.
export function makeTools(level) {
  const b = new Body(LEVELS[level]), R = B.handR, g = [-GRIP[0], GRIP[1], GRIP[2]], G = (geo, x = 0, y = 0, z = 0) => geo.translate(g[0] + x, g[1] + y, g[2] + z), T = TOOL, M = MAT, fine = level < 1;
  const rod = (r0, r1, l, n = 6) => new THREE.CylinderGeometry(r1, r0, l, n).rotateX(PI / 2);
  // in the rest pose +z is "up" once the forearm is level
  b.solid(G(rod(.012, .012, 1.35), 0, 0, -.32), R, M.wood, T.broom);
  b.solid(G(new THREE.CylinderGeometry(.03, .16, .38, 9).scale(1, 1, .45).rotateX(PI / 2), 0, 0, -1.1), R, M.leaf, T.broom, .8);
  b.solid(G(new THREE.CylinderGeometry(.003, .012, 3.4, 5).translate(0, 1.4, 0).rotateX(PI * .78)), R, M.dark, T.rod);
  b.solid(G(rod(.012, .009, .4), 0, 0, .14), R, M.dark, T.racquet);
  b.solid(G(new THREE.TorusGeometry(.105, .006, 4, 18).scale(.85, 1.1, 1).rotateX(PI / 2).rotateZ(PI / 2), 0, 0, .45), R, M.accent, T.racquet);
  if (fine) for (let i = -3; i <= 3; i++) { b.solid(G(new THREE.BoxGeometry(.001, .0015, .2), 0, i * .024, .45), R, M.white, T.racquet); b.solid(G(new THREE.BoxGeometry(.001, .16, .0015), 0, 0, .45 + i * .03), R, M.white, T.racquet); }
  // carrying pole on the right shoulder with two baskets of fruit
  const C = B.chest, px = -.12, py = 1.42;
  b.sheet({ nu: 5, nv: 10, mat: M.wood, opt: T.pole, bones: () => [C], at: (u, v) => { const t = u * 2 * PI, z = (v - .5) * 1.7; return [px + sin(t) * .022, py + cos(t) * .012 - .1 * (z / .85) ** 2, z]; } });
  for (const s of [-1, 1]) {
    const z = s * .8;
    for (let k = 0; k < 3; k++) { const t = k * 2.1 + .4, r = .23; b.tube({ a: [px, py - .09, z], d: [sin(t) * r / .72, -.95, cos(t) * r / .72], man: [[0, .003, .003], [.74, .003, .003]], seg: 4, rows: 1, mat: M.wood, opt: T.pole, bones: () => [C] }); }
    b.sheet({ nu: fine ? 18 : 9, nv: 4, mat: M.leaf, opt: T.pole, bones: () => [C], ao: (p, u, v) => .6 + .35 * v, uv: (p, u, v) => [u, v * .1], at: (u, v) => { const t = u * 2 * PI, r = [.02, .18, .23, .245, .235][round(v * 4)]; return [px + sin(t) * r, .57 + [0, 0, .05, .13, .13][round(v * 4)], z + cos(t) * r]; } });
    for (let i = 0; i < (fine ? 22 : 9); i++) { const t = i * 2.4, r = .2 * Math.sqrt((i + .5) / (fine ? 22 : 9)); b.ball({ c: [px + sin(t) * r, .69 + .07 * (1 - r / .2) + .01 * hash(i), z + cos(t) * r], r: [.045, .042, .045], seg: fine ? 7 : 12, rows: fine ? 5 : 8, mat: M.fruit, opt: T.pole, bones: () => [C], uv: () => [s * .5 + .5, hash(i * 3 + s)] }); }
  }
  // pram: hood, basket, frame and wheels, pushed at arm's length
  const H = B.hip, z0 = .62, wheel = (x, z, r) => { b.solid(new THREE.TorusGeometry(r, .014, 5, 14).rotateY(PI / 2).translate(x, r + .012, z), H, M.dark, T.pram); b.solid(new THREE.CylinderGeometry(r * .3, r * .3, .02, 6).rotateZ(PI / 2).translate(x, r + .012, z), H, M.metal, T.pram); };
  for (const x of [-.22, .22]) {
    wheel(x, z0 - .2, .1); wheel(x, z0 + .42, .085);
    for (const [a, c] of [[[x, .11, z0 + .42], [x, .98, z0 - .32]], [[x, .11, z0 - .2], [x, .62, z0 + .16]]]) { const d = c.map((v, i) => v - a[i]), l = hypot(...d); b.tube({ a, d: d.map(v => v / l), f: [1, 0, 0], man: [[0, .011, .011], [l, .011, .011]], seg: 6, rows: 1, mat: M.metal, opt: T.pram, bones: () => [H] }); }
  }
  b.solid(new THREE.CylinderGeometry(.014, .014, .46, 6).rotateZ(PI / 2).translate(0, .98, z0 - .32), H, M.dark, T.pram);
  b.sheet({ nu: 14, nv: 5, mat: M.accent, opt: T.pram, bones: () => [H], ao: (p, u, v) => .7 + .3 * v, at: (u, v) => { const t = u * 2 * PI; const r = [.02, .6, .85, 1, 1, .92][round(v * 5)]; return [sin(t) * .2 * r, .42 + [0, .01, .07, .2, .22, .2][round(v * 5)], z0 + .14 + cos(t) * .32 * r]; } });
  b.sheet({ wrap: false, nu: 8, nv: 10, mat: M.accent, opt: T.pram, bones: () => [H], ao: () => .9, out: p => [p[0], p[1] - .6, p[2] - z0 - .02], at: (u, v) => { const a = lerp(-.25, 1.75, v), t = (u - .5) * PI; return [sin(t) * .205, .62 + sin(a) * .3 * (.35 + .65 * cos(t)), z0 + .02 - cos(a) * .26 * (.35 + .65 * cos(t))]; } });
  b.sheet({ nu: 20, nv: 9, mat: M.accent, opt: T.ring, bones: () => [H], uv: (p, u, v) => [u * 1.2, v * .3], at: (u, v) => { const t = u * 2 * PI, p = v * 2 * PI; return [sin(t) * (.29 + .1 * cos(p)), 1.06 + .095 * sin(p), cos(t) * (.29 + .1 * cos(p))]; }, out: p => { const l = hypot(p[0], p[2]); return [p[0] - p[0] / l * .29, p[1] - 1.06, p[2] - p[2] / l * .29]; } });
  b.solid(G(new THREE.CylinderGeometry(.034, .027, .12, 10).rotateX(PI / 2), 0, 0, .02), R, M.shoe, T.glass);
  b.solid(G(new THREE.CircleGeometry(.12, 14).rotateX(-PI / 2).rotateZ(0), 0, -.16, 0), R, M.leaf, T.fan);
  return b.build();
}
