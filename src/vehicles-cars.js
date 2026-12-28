import * as THREE from 'three';
import { Kit, S } from './vehicles-kit.js';
import { person, wheel as bikeWheel } from './vehicles-bikes.js';

// Four-wheelers. A body is one skin lofted from side, plan and roof curves; panel gaps, windows, lamps and grilles are painted
// into one atlas (one 256 px row per body: side, front, rear, top) that is projected onto that skin.
const A = 2048, ROW = 256, SIDE = 768, END = 160;
const ease = pts => z => {                               // piecewise line with softened corners
  const f = v => { let i = 1; while (i < pts.length - 1 && v > pts[i][0]) i++; const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * Math.min(Math.max((v - a[0]) / (b[0] - a[0]), 0), 1); };
  return (f(z - .09) + f(z - .04) + 2 * f(z) + f(z + .04) + f(z + .09)) / 6;
};
// z0..z1 body, w half width, rw half roof width, r wheel, at wheel centres, glass [windscreen foot, head, rear head, foot]
const plan = (z0, z1, w, soft = 1) => [[z0, w * .8], [z0 + .06 * soft, w * .9], [z0 + .2 * soft, w * .965], [z0 + .6 * soft, w], [z1 - .5 * soft, w], [z1 - .18 * soft, w * .97], [z1 - .05 * soft, w * .91], [z1, w * .84]];
const SPEC = {
  hatch: { z: [-1.86, 1.84], w: .84, rw: .56, r: .29, at: [-1.18, 1.27], top: [[-1.86, .72], [-1.76, .8], [-1.35, .93], [-.9, 1.0], [-.12, 1.45], [.35, 1.5], [1.1, 1.47], [1.5, 1.38], [1.74, 1.02], [1.84, .9]], belt: [[-1.86, .66], [-1.6, .8], [-.9, .93], [1.4, 1.0], [1.84, .86]], low: [[-1.86, .36], [-1.6, .21], [1.5, .21], [1.84, .4]], glass: [-.93, -.14, 1.42, 1.72], doors: [-.78, .18, 1.0], win: [-.72, 1.38], lampY: [.66, .8], tailY: [.78, 1.0] },
  sedan: { z: [-2.2, 2.22], w: .87, rw: .57, r: .305, at: [-1.38, 1.27], top: [[-2.2, .7], [-2.08, .78], [-1.6, .92], [-1.05, 1.0], [-.2, 1.43], [.3, 1.47], [.8, 1.43], [1.55, 1.1], [2.1, 1.06], [2.22, .95]], belt: [[-2.2, .64], [-1.8, .8], [-1.0, .92], [1.2, .98], [2.0, .98], [2.22, .88]], low: [[-2.2, .34], [-1.9, .19], [1.8, .2], [2.22, .38]], glass: [-1.08, -.22, .86, 1.5], doors: [-.86, .14, 1.02], win: [-.84, 1.2], lampY: [.64, .78], tailY: [.78, .95] },
  suv: { z: [-2.2, 2.2], w: .92, rw: .64, r: .35, at: [-1.36, 1.3], top: [[-2.2, .88], [-2.1, .98], [-1.6, 1.08], [-1.05, 1.13], [-.3, 1.62], [.2, 1.68], [1.4, 1.65], [1.8, 1.56], [2.06, 1.14], [2.2, 1.02]], belt: [[-2.2, .8], [-1.9, .97], [-1, 1.06], [1.8, 1.12], [2.2, .98]], low: [[-2.2, .42], [-1.9, .27], [1.9, .27], [2.2, .46]], glass: [-1.08, -.32, 1.74, 2.04], doors: [-.88, .16, 1.06], win: [-.86, 1.76], lampY: [.82, .95], tailY: [.92, 1.12], trim: 1 },
  mpv: { z: [-2.22, 2.24], w: .9, rw: .66, r: .325, at: [-1.4, 1.35], top: [[-2.22, .78], [-2.1, .88], [-1.65, 1.02], [-1.15, 1.1], [-.35, 1.62], [.2, 1.72], [1.6, 1.7], [1.95, 1.6], [2.14, 1.12], [2.24, 1.0]], belt: [[-2.22, .7], [-1.85, .9], [-1.1, 1.0], [1.9, 1.05], [2.24, .92]], low: [[-2.22, .36], [-1.9, .21], [1.9, .21], [2.24, .4]], glass: [-1.18, -.37, 1.86, 2.13], doors: [-.96, .1, 1.05], win: [-.94, 1.84], lampY: [.72, .88], tailY: [.86, 1.16] },
  van: { z: [-2.85, 2.85], w: 1.0, rw: .84, r: .34, at: [-1.85, 1.7], top: [[-2.85, .95], [-2.72, 1.05], [-2.25, 1.25], [-1.5, 2.12], [-1.1, 2.32], [2.7, 2.36], [2.85, 2.24]], belt: [[-2.85, .8], [-2.4, 1.1], [-1.8, 1.24], [2.85, 1.26]], low: [[-2.85, .38], [-2.6, .24], [2.6, .28], [2.85, .4]], glass: [-2.24, -1.45, 9, 9], doors: [-1.62, -.62, .55], win: [-1.95, 2.66], posts: [-.68, .5, 1.6], lampY: [.76, 1.02], tailY: [1.0, 1.5], soft: .6, box: 1 },
  bus: { z: [-4.5, 4.5], w: 1.2, rw: 1.12, r: .46, at: [-2.75, 2.45], top: [[-4.5, 2.7], [-4.36, 2.95], [4.4, 2.98], [4.5, 2.86]], belt: [[-4.5, 1.28], [4.5, 1.32]], low: [[-4.5, .4], [-4, .3], [4, .32], [4.5, .45]], glass: [9, 9, 9, 9], doors: [-4.0, -3.35, .1, 1.1], win: [-3.2, 4.2], posts: [-1.9, -.6, .7, 2.0, 3.2], lampY: [.68, .9], tailY: [.8, 1.25], soft: .4, box: 2, front: [1.15, 2.72] },
  truck: { z: [-2.6, -1.1], w: .88, rw: .72, r: .33, at: [-1.95, 1.55], top: [[-2.6, 1.0], [-2.5, 1.12], [-2.2, 1.85], [-1.98, 1.98], [-1.2, 2.0], [-1.1, 1.94]], belt: [[-2.6, .92], [-2.4, 1.12], [-1.1, 1.14]], low: [[-2.6, .42], [-2.4, .32], [-1.1, .34]], glass: [-2.5, -2.18, 9, 9], doors: [-2.28, -1.22], win: [-2.36, -1.24], lampY: [.68, .86], tailY: [0, 0], soft: .35, box: 1, front: [1.14, 1.82] },
};
export const BODIES = Object.keys(SPEC);
for (const [i, k] of BODIES.entries()) { const s = SPEC[k]; Object.assign(s, { row: i, L: s.z[1] - s.z[0], top: ease(s.top), belt: ease(s.belt), low: ease(s.low), wid: ease(plan(...s.z, s.w, s.soft)) }); s.H = Math.max(...Array.from({ length: 40 }, (_, j) => s.top(s.z[0] + s.L * j / 39))) + .06; }

const xAt = (s, z, y) => { const w = s.wid(z), b = s.belt(z); return w * .965 - (w * .965 - Math.min(s.rw, w * .93)) * Math.min(Math.max((y - b) / (s.H - .06 - b), 0), 1); };
const PROF = [.93, .985, 1, 1, .992, 1, .985, .965];     // body side from sill to shoulder, with a soft crease

function body(k, s) {
  const tiny = k.q < .15, near = k.near, [z0, z1] = s.z, zs = [], Ra = s.r + .055;
  for (const f of near ? [0, .02, .05, .1, .17, .28, .42] : [0, .05, .16, .42]) zs.push(z0 + f * (s.soft ?? 1), z1 - f * (s.soft ?? 1));
  for (let z = z0 + .5; z < z1 - .5; z += near ? .13 : .42) zs.push(z);
  for (const c of s.at) if (c > z0 && c < z1) for (let i = 0; i <= (near ? 14 : 7); i++) zs.push(c - Math.cos(i / (near ? 14 : 7) * Math.PI) * Ra * (i % (near ? 14 : 7) ? 1 : 1.002));
  for (const g of s.glass) if (g < 9) zs.push(g);
  if (tiny) { zs.length = 0; zs.push(z0, z0 + .25, z1 - .25, z1, ...s.glass.filter(g => g < 9)); if (s.box) zs.push(z0 + s.L * .3); }
  zs.sort((a, b) => a - b);
  const st = zs.filter((z, i) => !i || z - zs[i - 1] > .012), sideN = tiny ? 1 : near ? 8 : 4, winN = tiny ? 1 : near ? 4 : 2;
  const ring = (z, f = 1, dz = 0) => {
    const w = s.wid(z), yb = s.belt(z), l0 = s.low(z), yt = Math.max(s.top(z), yb + .012); let l = l0;
    if (!tiny) for (const c of s.at) if (Math.abs(z - c) < Ra) l = Math.max(l, s.r + Math.sqrt(Ra * Ra - (z - c) ** 2));
    const h = [], R = Math.min(s.box ? .16 : .1, (yt - yb) * .6);
    for (let i = 0; i <= sideN; i++) { const y = l + (yb - l) * i / sideN, p = (y - l0) / (yb - l0) * 7, j = Math.min(p | 0, 6); h.push([w * (PROF[j] + (PROF[j + 1] - PROF[j]) * (p - j)), y]); }
    for (let i = 1; i <= winN; i++) { const y = yb + (yt - R - yb) * i / winN; h.push([xAt(s, z, y), y]); }
    const xe = xAt(s, z, yt - R), cr = s.box ? .03 : .035;
    if (tiny) h.push([xe - R, yt], [0, yt + cr]); else h.push([xe - R * .3, yt - R * .32], [xe - R * .95, yt - .01], [xe * .5, yt + cr * .7], [0, yt + cr]);
    return [...h.map(([x, y]) => [-x, y]), ...h.slice(0, -1).reverse()].map(([x, y]) => [x * f, y, z + dz]);
  };
  const P = [...(tiny ? [[0, -.02]] : [[0, -.05], [.55, -.045], [.88, -.028]]).map(([f, d]) => ring(st[0], Math.max(f, .001), d)), ...st.map(z => ring(z)), ...(tiny ? [[0, .02]] : [[.88, .025], [.55, .04], [0, .045]]).map(([f, d]) => ring(st.at(-1), Math.max(f, .001), d))];
  // flat-shade across sharp creases, smooth elsewhere; each triangle picks its own projection into the atlas
  const R = P.length, W = P[0].length, tris = [], fan = Array.from({ length: R * W }, () => []), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), id = (i, j) => i * W + j;
  const tri = (...v) => { const [p, q, r] = v.map(n => P[n / W | 0][n % W]); a.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]); b.set(r[0] - p[0], r[1] - p[1], r[2] - p[2]); c.crossVectors(a, b); const l = c.length(); if (l < 1e-7) return; const t = { v, n: [c.x / l, c.y / l, c.z / l], l }; tris.push(t); for (const n of v) fan[n].push(t); };
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < W - 1; j++) { tri(id(i, j), id(i, j + 1), id(i + 1, j)); tri(id(i, j + 1), id(i + 1, j + 1), id(i + 1, j)); }
  const flip = tris.find(t => t.n[1] < -.9 && P[t.v[0] / W | 0][t.v[0] % W][1] > s.H - .2) ? -1 : 1;
  for (const t of tris) {
    const [nx, ny, nz] = t.n.map(v => v * flip), end = Math.abs(nz) > Math.abs(ny) * 1.05 && Math.abs(nz) > Math.abs(nx) * 1.1, side = !end && Math.abs(nx) > Math.abs(ny) * .8, o = k.count;
    for (const n of t.v) {
      const p = P[n / W | 0][n % W]; a.set(0, 0, 0);
      for (const f of fan[n]) if (f.n[0] * t.n[0] + f.n[1] * t.n[1] + f.n[2] * t.n[2] > .76) a.addScaledVector(b.set(...f.n), f.l * flip); a.normalize();
      const v = s.row * ROW, U = (p[2] - z0) / s.L, X = Math.abs(p[0]) / (s.w * 1.02), Y = 1 - p[1] / s.H, m = (q, n) => Math.min(Math.max(q, 0), 1) * (n - 4) + 2;
      const px = side ? [m(U, SIDE), v + m(Y, ROW)] : end ? [SIDE + (nz > 0 ? END : 0) + m(X, END), v + m(Y, ROW)] : [SIDE + 2 * END + m(U, SIDE), v + m(X, ROW)];
      k.vert(...p, a.x, a.y, a.z, S.atlas, px[0] / A, 1 - px[1] / A);
    }
    flip > 0 ? k.i.push(o, o + 1, o + 2) : k.i.push(o, o + 2, o + 1);
  }
}

function carWheel(k, x, z, r, w, front, steel) {
  const s = Math.sign(x), hub = [r, z, front ? 2 : 1], st = o => ({ ...o, hub }), q = r - .085, c = [x, r, z];
  if (!k.near) { k.rev([[-w * .5, q], [-w * .4, r], [w * .4, r], [w * .5, q]], st(S.rubber), c, 30); k.rev(s > 0 ? [[w * .46, q], [w * .3, 0]] : [[-w * .3, 0], [-w * .46, q]], st({ ...S.alloy, c: '#7d8286' }), c, 30); return; }
  k.rev([[-w * .48, q], [-w * .52, q + .035], [-w * .46, r - .012], [-w * .3, r], [w * .3, r], [w * .46, r - .012], [w * .52, q + .035], [w * .48, q]], st(S.rubber), c, 34);
  const o = [[w * .5, q + .008], [w * .47, q - .012], [w * .2, q - .03], [-w * .3, q - .03]]; k.rev(s > 0 ? o.reverse() : o.map(([a, b]) => [-a, b]), st(S.alloy), c, 30);
  k.rev(s > 0 ? [[w * .06, q - .02], [w * .07, 0]] : [[-w * .07, 0], [-w * .06, q - .02]], st({ c: '#26282a', r: .7, m: .3 }), c, 20);   // brake and shadow behind the spokes
  if (steel) return k.rev(s > 0 ? [[w * .3, q - .02], [w * .42, q * .6], [w * .34, q * .4], [w * .46, .05], [w * .46, 0]] : [[-w * .46, 0], [-w * .46, .05], [-w * .34, q * .4], [-w * .42, q * .6], [-w * .3, q - .02]], st(S.alloy), c, 24);
  for (let i = 0; i < 5; i++) for (const d of k.near ? [-.17, .17] : [0]) {
    const a = i / 5 * 6.283, p = (R, e, g) => [x + s * w * g, r + Math.cos(a + e) * R, z + Math.sin(a + e) * R];
    k.sweep([[...p(.035, d * .5, .4), .012, .016, 3], [...p(q * .6, d * .8, .42), .012, .013, 3], [...p(q - .012, d, .34), .017, .015, 3]], st(S.alloy), { ring: 6, steps: 2, cap: 0, side: [0, Math.sin(a), -Math.cos(a)] });
  }
  k.rev(s > 0 ? [[w * .3, .05], [w * .47, .042], [w * .49, 0]] : [[-w * .49, 0], [-w * .47, .042], [-w * .3, .05]], st(S.alloy), c, 14);
}

const patch = (k, n, w, h, p, ry, st = {}) => {           // sign n of the sign row
  const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv, y = 1 - (7 * ROW + (n + 1) * 64) / A;
  for (let i = 0; i < 4; i++) uv.setXY(i, (2 + uv.getX(i) * 252) / A, y + (2 + uv.getY(i) * 60) / A);
  return k.geo(g, { ...S.atlas, ...st }, new THREE.Matrix4().makeRotationY(ry).setPosition(...p));
};
const LONG = { ...S.plate, k: 2 };                       // long car plate; the slot tells the shader which column to read

export function car(kind, q) {
  const k = new Kit(q), base = kind.startsWith('taxi') ? kind === 'taxi7' ? 'mpv' : 'sedan' : kind, s = SPEC[base], [z0, z1] = s.z, dark = { c: '#0c0d0e', r: .95, m: 0 }, rear = base === 'truck' ? 2.75 : z1;
  body(k, s);
  if (q < .15) {
    for (const z of s.at) k.box(s.w * 1.94, s.r * 1.9, s.r * 1.7, [0, s.r, z], S.rubber, 0);
    if (base === 'truck') k.box(1.76, 1.0, 3.7, [0, 1.2, .92], S.paint, 0);
    if (base !== 'truck') k.quad(.33, .165, [0, s.tailY[0] - .08, z1 + .05], S.plate);
    return k.build();
  }
  const tw = base === 'bus' ? .28 : .2;
  for (const [i, z] of s.at.entries()) for (const e of [-1, 1]) {
    const x = e * (s.w - tw * .5 - .025); carWheel(k, x, z, s.r, tw, !i, base === 'van' || base === 'truck' || base === 'bus');
    if (z < z1) { const Q = s.r + .054, l = [[e * (s.w - .02), Q], [e * (s.w - .42), Q]]; k.rev(e > 0 ? l : l.reverse(), dark, [0, s.r, z], 24); }     // wheel well seen from below
  }
  k.box(s.w * 1.86, .06, s.L - .5, [0, s.low((z0 + z1) / 2) + .06, (z0 + z1) / 2], dark, 0);
  k.box(s.w * 1.2, .24, .5, [0, s.r + .16, s.at[0]], dark, 0);
  // plates, mirrors, wipers
  const py = Math.max(s.low(z0) + .16, .5); k.quad(.47, .11, [0, py, z0 - .06], LONG, 0, Math.PI); k.box(.5, .14, .02, [0, py, z0 - .045], S.black, .004);
  if (base !== 'truck') { const y = s.tailY[0] - (s.box ? .12 : .05); k.box(.36, .19, .02, [0, y, z1 + .04], S.black, .004); k.quad(.33, .165, [0, y, z1 + .055], S.plate); }
  if (base === 'bus') for (const e of [-1, 1]) { k.pipe([[e * 1.05, 2.6, z0 + .1], [e * 1.22, 2.55, z0 - .22], [e * 1.24, 2.35, z0 - .25]], .018, S.black, 6, 3); k.box(.2, .36, .08, [e * 1.24, 2.15, z0 - .25], S.black, .03); k.quad(.16, .3, [e * 1.24, 2.15, z0 - .208], S.mirror); }
  else {
    const mz = s.box ? s.glass[1] - .42 : s.glass[0] + .42, my = s.belt(mz) + (s.box ? .16 : .1), mx = xAt(s, mz, my);
    for (const e of [-1, 1]) { k.sweep([[e * (mx - .02), my - .03, mz, .03, .02], [e * (mx + .07), my - .01, mz, .04, .03]], S.black, { ring: 6, steps: 1, side: [0, 0, 1] }); k.sweep([[e * (mx + .05), my + .02, mz, .045, .05, 3], [e * (mx + .13), my + .03, mz + .01, .05, s.box ? .12 : .068, 3], [e * (mx + .21), my + .03, mz + .03, .035, .05, 3]], s.box ? S.black : S.paint, { ring: 12, steps: 2, side: [0, 0, 1] }); k.quad(.15, .1, [e * (mx + .13), my + .03, mz + .064], S.mirror); }
  }
  if (k.near && base !== 'bus') for (const x of [-.36, .12]) { const a = s.glass[0] + .06, b = a + .3; k.pipe([[x, s.top(a) + .034, a], [x + .3, s.top(b) + .036, b]], .008, S.black, 4, 1); }
  if (!s.box && k.near) k.pipe([[-.5, .24, z1 - .2], [-.5, .24, z1 + .03]], .028, S.steel, 8, 1);
  if (base === 'suv' || base === 'mpv') for (const e of [-1, 1]) k.pipe([-.12, .0, .5, 1.1, 1.5].map((z, i) => [e * (s.rw - .07), s.top(z) + (i % 4 ? .035 : -.01), z]), .016, S.alloy, 6, 2);
  if (kind.startsWith('taxi')) {
    k.sweep([[-.24, s.H + .02, .15, .09, .08, 3], [0, s.H + .04, .15, .1, .1, 3], [.24, s.H + .02, .15, .09, .08, 3]], { c: '#f3f4ee', r: .4, m: 0 }, { ring: 12, steps: 2, side: [0, 0, 1] });
    for (const f of [0, 1]) patch(k, 0, .4, .1, [0, s.H + .05, .15 + (f ? .108 : -.108)], f ? 0 : Math.PI);
    const x = s.w + .006; for (const e of [-1, 1]) { patch(k, 1, .9, .225, [e * x, .72, -.36], e * Math.PI / 2); patch(k, 2, .9, .225, [e * x, .72, .62], e * Math.PI / 2); }
  }
  if (base === 'bus') { patch(k, 3, 1.5, .25, [0, 2.79, z0 - .056], Math.PI); for (const e of [-1, 1]) patch(k, 3, 1.2, .2, [e * 1.205, 1.16, 1.5], e * Math.PI / 2); k.sweep([[0, 3.05, -1.6, .7, .1, 4], [0, 3.07, 0, .72, .12, 4], [0, 3.05, 1.6, .7, .1, 4]], { c: '#e9ecec', r: .5, m: 0 }, { ring: 12, steps: 1, cap: .3 }); }
  if (base === 'truck') {                                // steel frame and slatted load bed
    for (const e of [-1, 1]) k.box(.08, .14, 3.8, [e * .38, .52, .9], S.black, .01);
    k.box(1.76, .08, 3.7, [0, .7, .92], S.grey, .01);
    for (const e of [-1, 1]) {
      k.box(.04, .42, 3.7, [e * .87, .94, .92], S.paint, .008); k.box(.035, .06, 3.7, [e * .87, 1.42, .92], S.paint, .006); k.box(.035, .06, 3.7, [e * .87, 1.72, .92], S.paint, .006);
      for (let i = 0; i < 7; i++) k.box(.05, 1.02, .05, [e * .885, 1.24, -.9 + i * .605], S.paint, .008);
      k.box(.16, .1, .03, [e * .66, .56, 2.79], S.tail, .008);
    }
    for (const z of [-.92, 2.76]) { k.box(1.76, .42, .04, [0, .94, z], S.paint, .008); k.box(1.76, .06, .035, [0, 1.42, z], S.paint, .006); k.box(1.76, .06, .035, [0, 1.72, z], S.paint, .006); }
    k.sweep([[0, 1.05, -.7, .72, .3, 4], [0, 1.2, .3, .76, .46, 4], [0, 1.16, 1.4, .76, .42, 4], [0, .98, 2.4, .7, .24, 4]], { c: '#4d6a58', r: .8, m: 0 }, { ring: 18, steps: 3, cap: .5 });   // tarpaulin over the goods
    k.box(1.7, .1, .06, [0, .42, 2.76], S.black, .01); k.quad(.33, .165, [0, .52, 2.8], S.plate);
  }
  return k.build();
}

const TOUR = ['#e9e6dc', '#c8523f', '#3f7fae', '#e0b84a', '#2f3437', '#7fae86'];
const dress = (g, shirt, pants) => {                     // fixed clothes for people who are part of a vehicle
  const a = g.attributes, c = new THREE.Color(), p = new THREE.Color(pants), s = new THREE.Color(shirt);
  for (let i = 0; i < a.position.count; i++) { const k = a.aMat.getX(i); if (!k) continue; c.copy(k === 2 ? p : k === 1 ? s : c.set('#ddd')); a.color.setXYZ(i, c.r, c.g, c.b); a.aMat.setX(i, 0); }
  return g;
};
export function join(k, g, dx = 0, dy = 0, dz = 0) {
  const o = k.count, a = g.attributes, P = a.position.array;
  for (let i = 0; i < P.length; i += 3) k.p.push(P[i] + dx, P[i + 1] + dy, P[i + 2] + dz);
  for (const [d, n] of [['n', 'normal'], ['t', 'uv'], ['c', 'color'], ['a', 'aMat'], ['h', 'aHub']]) for (const v of a[n].array) k[d].push(v);
  for (const i of g.index.array) k.i.push(o + i);
}
const SIT = { hip: [0, .1, 0], neck: [0, .6, .04], head: [0, .75, .0], elbow: [.24, .3, -.1], wrist: [.15, .2, -.34], knee: [.12, .12, -.42], ankle: [.13, -.28, -.4] };
const sitter = (k, i, x, y, z, o = {}) => { const m = new Kit(k.q); person(m, SIT, { fine: k.near ? 2.3 : 1.5, shorts: i % 2, sandal: 1, long: i % 3 === 1, tone: ['#c08a62', '#d6ab85', '#a8744e'][i % 3], ...o }); join(k, dress(m.build(), TOUR[i % 6], TOUR[(i * 5 + 4) % 6]), x, y, z); };

export function cart(q) {                                // open electric sightseeing car, white over sea blue
  const k = new Kit(q), white = { c: '#f2f4f2', r: .3, m: 0 }, blue = S.paint, post = { c: '#eef0ef', r: .4, m: .1 };
  for (const [i, z] of [-1.55, 1.5].entries()) for (const e of [-1, 1]) carWheel(k, e * .62, z, .28, .17, !i);
  k.sweep([[0, .52, -2.26, .52, .15, 3.4], [0, .58, -2.1, .66, .24, 3.4], [0, .68, -1.7, .7, .33, 3.4], [0, .74, -1.3, .7, .32, 3.4]], white, { ring: 26, steps: 4, cap: .4 });
  k.sweep([[0, .36, -2.3, .55, .1, 4], [0, .36, -2.1, .69, .12, 4], [0, .4, -1.95, .705, .1, 4]], blue, { ring: 20, steps: 2, cap: .4 });
  k.box(1.36, .1, 2.2, [0, .36, -.05], blue, .03); k.box(1.3, .02, 2.3, [0, .42, 0], S.black, 0); k.box(1.1, .12, 4, [0, .3, 0], S.black, .02);
  for (const e of [-1, 1]) {
    k.sweep([[e * .66, .52, 1.02, .05, .16, 3], [e * .67, .68, 1.4, .05, .22, 3], [e * .67, .66, 1.9, .05, .24, 3], [e * .64, .56, 2.2, .05, .16, 3]], blue, { ring: 12, steps: 3 });
    k.ball(.11, [e * .48, .66, -2.2], S.lens, [1, 1.25, .5]); k.box(.1, .2, .03, [e * .56, .66, 2.24], S.tail, .02); k.ball(.045, [e * .4, .38, -2.36], S.amber, [1.3, .8, .5]);
    k.pipe([[e * .62, 1.0, -1.42], [e * .6, 1.5, -1.12], [e * .58, 1.94, -.86]], .024, post, 8, 3);
    for (const z of [-.18, .95, 2.05]) k.pipe([[e * .62, .44, z], [e * .6, 1.98, z]], .02, post, 8, 1);
    k.sweep([[e * .66, 1.12, -1.2, .03, .03], [e * .8, 1.18, -1.22, .07, .09, 3]], S.black, { ring: 8, steps: 1, side: [0, 0, 1] });
  }
  k.box(1.24, .5, .12, [0, .68, 2.16], blue, .04); k.box(.44, .17, .012, [0, .42, -2.46], S.black, .003); k.quad(.33, .165, [0, .42, -2.47], S.plate, 0, Math.PI); k.quad(.33, .165, [0, .52, 2.235], S.plate);
  for (let i = 0; i < 4; i++) k.box(.56, .014, .03, [0, .56 + i * .035, -2.392 + i * .012], S.gloss, .004);
  k.sweep([[0, 1.95, -1.12, .6, .035, 5], [0, 2.02, -.6, .7, .05, 5], [0, 2.04, .6, .71, .055, 5], [0, 2.0, 2.2, .69, .05, 5], [0, 1.96, 2.42, .64, .03, 5]], white, { ring: 26, steps: 3, cap: .5 });
  k.pipe([[-.6, 1.02, -1.42], [.6, 1.02, -1.42]], .02, post, 6, 1); k.pipe([[-.58, 1.9, -.88], [.58, 1.9, -.88]], .02, post, 6, 1);
  k.box(1.2, .16, .22, [0, 1.0, -1.32], S.black, .04); k.rev([[-.012, .16], [0, .178], [.012, .16], [0, .148], [-.012, .16]], S.black, [-.32, 1.1, -1.02], 20);
  const seat = { c: '#d9cdb4', r: .7, m: 0 };
  for (const [i, z] of [-.52, .32, 1.12].entries()) { k.box(1.16, .1, .44, [0, .78, z], seat, .04); k.box(1.16, .46, .09, [0, 1.08, z + .24], seat, .04, .12); k.box(1.0, .32, .3, [0, .58, z + .02], white, .02); if (i) k.pipe([[-.6, .95, z - .28], [.6, .95, z - .28]], .014, S.steel, 6, 1); }
  k.box(1.16, .1, .4, [0, .84, 1.82], seat, .04);
  sitter(k, 4, -.32, .82, -.5); for (const [i, x, z] of [[0, .3, -.5], [1, -.3, .34], [2, .3, .34], [5, .28, 1.14], [3, -.3, 1.14]]) sitter(k, i, x, .82, z, { shades: i % 2 });
  return k.build();
}

export function cyclo(q) {                               // xích lô: passenger in front, driver on a high saddle behind
  const k = new Kit(q), R = .33, f = (pts, r = .015, st = S.chrome) => k.pipe(pts, r, st, 7, 3);
  for (const e of [-1, 1]) bikeWheel(k, -.62, R, 32, true, .03, e * .45); bikeWheel(k, .82, R, 32, false, .03);
  for (const e of [-1, 1]) {
    f([[e * .38, R, -.62], [e * .36, .62, -.55], [e * .36, .66, .05], [e * .1, .7, .4], [0, .62, .62]]); f([[e * .06, R, .82], [e * .04, .7, .62], [0, .98, .5]]);
    k.sweep([[e * .45, R * 2 + .04, -.92, .06, .01], [e * .45, R * 2 + .1, -.62, .07, .012], [e * .45, R * 2 + .03, -.3, .06, .01]], S.paint, { ring: 8, steps: 3 }); f([[e * .34, .72, -.75], [e * .4, .98, -.6], [e * .38, .98, -.1]], .02, S.black);
    f([[e * .37, .95, -.05], [e * .4, 1.5, -.1], [e * .38, 1.78, -.5]], .01);
  }
  f([[-.36, .3, -1.0], [.36, .3, -1.0]]); k.box(.62, .03, .34, [0, .3, -.95], S.steel, .008);
  const red = { c: '#a92a22', r: .55, m: 0 };
  k.box(.7, .13, .52, [0, .66, -.38], red, .05); k.box(.7, .58, .11, [0, .98, -.08], red, .05, .2);
  k.sweep([[0, 1.42, .16, .4, .02, 3], [0, 1.74, -.02, .42, .02, 3], [0, 1.86, -.4, .42, .02, 3], [0, 1.78, -.82, .42, .018, 3]], S.paint, { ring: 14, steps: 4 });
  f([[-.28, 1.1, .32], [0, 1.08, .24], [.28, 1.1, .32]], .014); k.sweep([[0, 1.1, .74, .07, .03], [0, 1.1, .52, .03, .02]], S.seat, { ring: 10, steps: 2 });
  k.rev([[-.01, 0], [-.01, .09], [.01, .09], [.01, 0]], S.steel, [.05, .42, .32], 18);
  const m = new Kit(q); person(m, { hip: [0, 1.17, .66], neck: [0, 1.66, .5], head: [0, 1.81, .45], elbow: [.26, 1.36, .4], wrist: [.28, 1.14, .34], knee: [.12, 1.0, .28], ankle: [.12, .58, .36], left: { elbow: [-.26, 1.36, .4], wrist: [-.28, 1.14, .34], knee: [-.12, .86, .3], ankle: [-.12, .4, .28] } }, { nonla: 1, fine: k.near ? 1.4 : 1.2, sandal: 1, tone: '#a8744e' });
  join(k, dress(m.build(), '#7f93a0', '#3a3d40')); sitter(k, 1, 0, .7, -.32, { shades: 1 });
  return k.build();
}

// ---- atlas: colour and mask (R how much instance paint, G gloss, B lamp)
export function atlas() {
  const make = () => { const c = document.createElement('canvas'); c.width = c.height = A; return c; }, C = make(), M = make(), g = C.getContext('2d'), m = M.getContext('2d');
  const both = f => { f(g); f(m); };
  g.fillStyle = '#000'; g.fillRect(0, 0, A, A); m.fillStyle = 'rgb(255,190,0)'; m.fillRect(0, 0, A, A);
  const mask = (p, s, l = 0) => `rgb(${p * 255 | 0},${s * 255 | 0},${l * 255 | 0})`, GL = ['#141c20', mask(0, .97)], BK = ['#1a1c1e', mask(0, .42)], GAP = ['#050606', mask(.18, .3)];
  const fill = (pts, [c, k]) => both(x => { x.beginPath(); pts.forEach(p => x.lineTo(...p)); x.closePath(); x.fillStyle = x === g ? c : k; x.fill(); });
  const line = (pts, w, [c, k]) => both(x => { x.beginPath(); pts.forEach(p => x.lineTo(...p)); x.lineWidth = w; x.lineJoin = x.lineCap = 'round'; x.strokeStyle = x === g ? c : k; x.stroke(); });
  const rect = (a, b, c, d, st) => fill([[a, b], [c, b], [c, d], [a, d]], st), seq = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  const panel = (x, y, w, h, sx, sy, ox, oy, f) => { both(c => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.setTransform(sx, 0, 0, sy, x + 2 - ox * sx, y + 2 - oy * sy); }); f(); both(c => c.restore()); };
  const LENS = ['#93a3ab', mask(0, .95, .3)], BULB = ['#ffffff', mask(0, .95, 1)], RED = ['#a5120e', mask(0, .9, 1)], DRED = ['#6d0d0b', mask(0, .9, .4)], CHR = ['#c4cacd', mask(0, .85)];
  for (const n of BODIES) {
    const s = SPEC[n], y0 = s.row * ROW, [z0, z1] = s.z, H = s.H, box = s.box, sy = -(ROW - 4) / H, soft = s.soft ?? 1;
    const winTop = z => Math.min(s.top(z) - (box ? .2 : .1), H - .06 - (box ? .2 : .11)), wb = z => s.belt(z) + (box ? .05 : .035);
    panel(0, y0, SIDE, ROW, (SIDE - 4) / s.L, sy, z0, H, () => {
      const lo = z => s.low(z);
      if (n === 'bus') { rect(z0, 0, z1, .62, ['#000', mask(1, .6)]); fill([...seq(z0, z1, 20, z => [z, .95 + .22 * Math.sin((z - z0) * .7)]), [z1, .5], [z0, .5]], ['#f0f2f0', mask(0, .7)]); }
      fill([...seq(z0, z1, 24, z => [z, lo(z) + .085]), [z1, 0], [z0, 0]], BK);
      if (s.trim) for (const c of s.at) fill(seq(0, Math.PI, 16, a => [c + Math.cos(a) * (s.r + .13), s.r + Math.sin(a) * (s.r + .13)]), BK);
      // side glass, black pillars, chrome waist line
      const W = [...seq(s.win[0], s.win[1], 26, z => [z, Math.max(winTop(z), wb(z))]), ...seq(s.win[1], s.win[0], 10, z => [z, wb(z)])]; fill(W, GL); line([...W, W[0]], .03, BK);
      line(seq(s.win[0], s.win[1], 12, z => [z, wb(z) - .012]), .016, box ? BK : CHR);
      const q = g.createLinearGradient(0, s.belt(0), 0, H); q.addColorStop(0, 'rgba(120,150,160,0)'); q.addColorStop(1, 'rgba(130,165,180,.35)'); g.save(); g.beginPath(); W.forEach(p => g.lineTo(...p)); g.clip(); g.fillStyle = q; g.fillRect(z0, 0, s.L, H);
      g.fillStyle = 'rgba(0,0,0,.45)'; for (let z = s.win[0] + .75; z < s.win[1] - .25; z += box ? .82 : .95) { g.beginPath(); g.ellipse(z, s.belt(z) + .02, .13, .3, .12, 0, 7); g.fill(); } g.restore();
      for (const p of s.posts ?? s.doors.slice(1)) line([[p, wb(p)], [p + (box ? 0 : .03), winTop(p)]], box ? .07 : .075, BK);
      // door gaps and handles
      s.doors.forEach((d, i) => { const last = i === s.doors.length - 1, y1 = lo(d) + .12, k = !box && last ? .16 : 0; line([[d - k * 1.7, winTop(d) + .02], [d, s.belt(d) + .02], [d + .02, s.belt(d) - .25], [d - k, y1 + (last && !box ? .22 : 0)], [d - k - .04, y1]], .012, GAP); });
      const y1 = lo(0) + .12; if (n !== 'bus') line([[s.doors[0], y1], [s.doors.at(-1) - .1, y1]], .012, GAP);
      for (const d of s.doors.slice(1)) if (n !== 'bus') { line([[d - .2, s.belt(d) - .12], [d - .07, s.belt(d) - .115]], .034, GAP); line([[d - .2, s.belt(d) - .115], [d - .07, s.belt(d) - .11]], .02, ['#1a1b1c', mask(.9, .85)]); }
      if (!box) { line(seq(s.at[0] + .45, z1 - .3, 10, z => [z, s.belt(z) - .2]), .01, ['#000', mask(.6, .7)]); line(seq(s.at[0] + .45, z1 - .3, 10, z => [z, s.belt(z) - .212]), .006, ['#1c1d1e', mask(1, .8)]); both(c => { c.beginPath(); c.ellipse(s.at[1] + .1, s.belt(1) - .1, .08, .075, 0, 0, 7); c.lineWidth = .009; c.strokeStyle = c === g ? GAP[0] : GAP[1]; c.stroke(); }); }
      line([[s.at[0] + .3, s.belt(s.at[0]) + .0], [s.at[0] - .35, s.belt(s.at[0] - .35) - .005]], .008, GAP);                          // bonnet edge
      if (n === 'bus') { rect(-4.05, .42, -3.32, 2.55, GL); line([[-3.68, .42], [-3.68, 2.55]], .04, BK); rect(.05, .42, 1.15, 2.55, GL); line([[.6, .42], [.6, 2.55]], .04, BK); }
      const [a, b] = s.lampY, e = .42 * soft; fill([[z0, a - .01], [z0 + e * .55, a + .02], [z0 + e, b + .03], [z0 + e * .5, b + .025], [z0, b]], LENS); line([[z0, a], [z0 + e * .55, a + .02], [z0 + e, b + .03]], .012, GAP);
      if (s.tailY[1]) { const [c, d] = s.tailY, f = (box ? .1 : .34); fill([[z1, c], [z1 - f * .6, c + .03], [z1 - f, d], [z1, d + .01]], RED); line([[z1, c], [z1 - f * .6, c + .03], [z1 - f, d], [z1, d + .01]], .01, GAP); }
    });
    const ends = (x, tail) => panel(x, y0, END, ROW, (END - 4) / (s.w * 1.02), sy, 0, H, () => {
      const z = tail ? z1 : z0, W = s.w, l = s.low(z), glass = tail ? [s.belt(z1 - .1) + (box ? .1 : .1), H - .06 - (box ? .22 : .14)] : s.front ?? [s.top(s.glass[0]) + .03, s.top(s.glass[1]) - .05];
      rect(-.1, 0, W * 1.1, l + (tail ? .12 : .08), BK);
      if (tail ? n !== 'sedan' : box) { const f = y => W * .95 - (W * .95 - s.rw) * Math.max(y - s.belt(z), 0) / (H - s.belt(z)) - .07; fill([[-.1, glass[0]], [f(glass[0]), glass[0] + .02], [f(glass[1]), glass[1]], [-.1, glass[1] + .02]], GL); if (tail && box) line([[-.1, l], [0, H]], .02, GAP); }
      if (tail) {
        const [c, d] = s.tailY, i = box ? W * .78 : n === 'sedan' ? W * .5 : W * .6;
        fill([[W * 1.1, c - .01], [i + .04, c + .02], [i, d - .02], [i + .05, d], [W * 1.1, d + .01]], RED); fill([[W * .97, c + .05], [i + .09, c + .05], [i + .07, (c + d) / 2], [W * .97, (c + d) / 2]], ['#e9ddd9', mask(0, .9, .15)]); line([[W * .97, (c + d) / 2 + .02], [i + .05, (c + d) / 2 + .02]], .014, DRED);
        line([[-.1, c - .2], [W * .62, c - .2], [W * .68, c]], .011, GAP); line([[-.1, l + .24], [W, l + .24]], .01, GAP); rect(W * .7, l + .14, W * .92, l + .18, DRED);
      } else {
        const [a, b] = s.lampY, i = W * (box ? .62 : .5);
        rect(-.1, l + .05, W * .62, l + .17, BK); for (let y = l + .06; y < l + .17; y += .035) line([[-.1, y], [W * .6, y]], .008, ['#33373a', mask(0, .5)]);
        if (n === 'bus') { rect(-.1, .62, W * .5, .92, BK); line([[-.1, .77], [W * .48, .77]], .02, CHR); }
        else { fill([[-.1, a - .03], [i - .05, a], [i - .01, b - .01], [-.1, b - .005]], BK); for (let y = a - .01; y < b - .01; y += .032) line([[-.1, y], [i - .06, y + .004]], .009, ['#6d7377', mask(0, .8)]); line([[-.1, b + .005], [i, b]], .014, CHR); }
        fill([[W * 1.1, a - .01], [i + .04, a + .0], [i, b - .02], [W * .9, b + .02], [W * 1.1, b + .02]], ['#5f6c72', mask(0, .95, .15)]);
        for (const [u, r] of [[.24, .05], [.62, .042]]) both(c => { c.beginPath(); c.arc(i + (W - i) * u + .02, (a + b) / 2, r, 0, 7); c.fillStyle = c === g ? BULB[0] : BULB[1]; c.fill(); c.lineWidth = .012; c.strokeStyle = c === g ? '#8d989d' : mask(0, .9, .3); c.stroke(); });
        line([[i + .03, a + .012], [W * .98, a + .02]], .018, BULB); line([[W * .74, l + .1], [W * .84, l + .11]], .06, LENS); line([[W * .68, l + .04], [W * .66, l + .2], [W * .9, l + .22]], .012, GAP);
      }
    });
    ends(SIDE, false); ends(SIDE + END, true);
    panel(SIDE + 2 * END, y0, SIDE, ROW, (SIDE - 4) / s.L, (ROW - 4) / (s.w * 1.02), z0, 0, () => {
      const X = z => xAt(s, z, s.top(z) - .06) - .075, [a, b, c, d] = s.glass;
      if (a < 9) { fill([[a, -.1], ...seq(a, b, 8, z => [z, X(z)]), [b, -.1]], GL); line(seq(a, b, 8, z => [z, X(z)]), .03, BK); rect(a - .05, -.1, a + .03, X(a), BK); if (n !== 'truck') { line([[a - .12, -.1], [a - .1, s.w * .78], [z0 + .16, s.w * .62]], .012, GAP); line(seq(a - .2, z0 + .3, 6, z => [z, s.w * .45]), .012, ['#000', mask(.78, .7)]); } }
      if (c < 9) { fill([[c, -.1], ...seq(c, d, 6, z => [z, X(z)]), [d, -.1]], GL); line(seq(c, d, 6, z => [z, X(z)]), .02, BK); if (n === 'sedan') { line([[d + .1, -.1], [d + .1, s.w * .72], [z1, s.w * .66]], .012, GAP); } }
      if (box) for (let z = z0 + .9; z < z1 - .2; z += .42) line([[z, -.1], [z, s.w * .75]], .02, ['#000', mask(.8, .6)]);
    });
  }
  // sign row: TAXI board, door name (invented), an empty row (no phone numbers), bus route
  const sign = (n, text, bg, fg, font, lamp = 0) => { const y = 7 * ROW + n * 64; both(x => { x.fillStyle = x === g ? bg ?? '#000' : mask(bg ? 0 : 1, .6, lamp); x.fillRect(0, y, 256, 64); x.fillStyle = x === g ? fg : mask(0, .6, lamp * 2); x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, y + 34); }); };
  sign(0, 'TAXI', '#fdfdf4', '#c8201c', '800 52px Arial, sans-serif', .4); sign(1, 'Taxi Gió Biển', null, '#1c5fa8', 'italic 700 34px Arial, sans-serif'); sign(2, '', null, '#c8201c', '700 32px Arial, sans-serif'); sign(3, '6  BÃI SAU – BẾN XE', '#14110c', '#ffb43a', '700 22px Arial, sans-serif', .5);
  // number plates in the right-hand column: two-line above, long below; the last quarter yellow (vehicles for hire)
  const X = 1856, r = (a, b) => a + Math.floor(Math.abs(Math.sin(b * 91.7 + 3.1) * 43758.5453) % 1 * (10 - a));
  m.fillStyle = mask(0, .5); m.fillRect(X, 0, 192, A);
  for (let i = 0; i < 48; i++) {
    const long = i >= 24, j = i % 24, x = long ? X : X + (j % 2) * 96, y = long ? 1000 + j * 42 : (j >> 1) * 72, w = long ? 192 : 96, h = long ? 42 : 72, hire = j >= 18, num = `${r(1, i)}${r(0, i + 50)}${r(0, i + 100)}.${r(0, i + 150)}${r(0, i + 200)}`, car = 'AAAACDEFGH'[j % 10];
    g.fillStyle = '#2a2c2e'; g.fillRect(x, y, w, h); g.fillStyle = hire ? '#f2b91e' : '#f1f2ee'; g.fillRect(x + 2, y + 2, w - 4, h - 4); g.fillStyle = '#15171a'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (long) { g.font = '700 31px "Arial Narrow", Arial, sans-serif'; g.fillText(`${j % 3 ? 72 : 51}${car}-${num}`, x + w / 2, y + h / 2 + 2, w - 14); }
    else { g.font = '700 27px "Arial Narrow", Arial, sans-serif'; g.fillText(hire ? `72${car}` : `72-${'CDEFGH'[j % 6]}${1 + j % 3}`, x + w / 2, y + 21); g.font = '700 32px "Arial Narrow", Arial, sans-serif'; g.fillText(num, x + w / 2, y + 51, w - 8); }
  }
  return [C, M].map((c, i) => { const t = new THREE.CanvasTexture(c); if (!i) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; });
}
