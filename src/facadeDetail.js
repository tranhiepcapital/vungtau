// Near view: real geometry in front of the drawn walls. Balconies, railings, awnings, sign boards, air conditioners, pipes, goods, pots.
// Built cell by cell around the camera, a few buildings per frame, one mesh per cell, one material for all.
import * as THREE from 'three';
import { Q } from './quality.js';
import { ih, rn, loggia, unitSeed, bays, opening, balcony, signSize, signPlace, hasAwning, paintOf, TUBE, LOW, VILLA, HOTEL, APT, GLASS, SHED, PUBLIC, BLANK, FRONT, R_FLAT, CLAY, TON } from './facadePlan.js';
import { TOWN_PAINT } from './townFront.js';
import { frontBay } from './facadeShell.js';
import { plug } from './facadeShader.js';
import { DIGITS, PLATE, SIGN_COLORS, STREET, shapeOf, STOCK } from './facadeSigns.js';
import { terrace, onRoof, shadowOnlyWithin, freed } from './facadeMesh.js';

// Material codes: 0-7 photo layers, then
const SIGN = 8, PAINT = 9, STEEL = 10, BARS = 11, ORNATE = 12, GLAZED = 13, SHEET = 23, HORIZONTAL = 24, PANEL = 25, LEAF = 14, FAN = 15, CLOTH = 16, STRIPE = 17, CAGE = 18, LAMP = 19, BALUSTER = 20, SMALL = 64, EMPTY = 1;
const GATE = ['#b9bdbd', '#a9aeb0', '#c9ccca', '#5d7f9c', '#4f7a66', '#8f3d34'];
const cache = new Map(), rgb = h => { let c = cache.get(h); if (!c) { const n = parseInt(h.slice(1), 16); cache.set(h, c = [n >> 16, n >> 8 & 255, n & 255]); } return c; };

class Near {
  constructor() { this.cap = 1 << 16; this.ci = 1 << 17; this.pos = new Float32Array(this.cap * 3); this.nor = new Int8Array(this.cap * 4); this.uv = new Float32Array(this.cap * 2); this.col = new Uint8Array(this.cap * 4); this.idx = new Uint32Array(this.ci); this.reset(); }
  reset() { this.n = this.m = 0; }
  room(v, i) {
    const up = (a, n) => { const b = new a.constructor(n); b.set(a); return b; };
    if (this.n + v > this.cap) { this.cap *= 2; this.pos = up(this.pos, this.cap * 3); this.nor = up(this.nor, this.cap * 4); this.uv = up(this.uv, this.cap * 2); this.col = up(this.col, this.cap * 4); }
    if (this.m + i > this.ci) { this.ci *= 2; this.idx = up(this.idx, this.ci); }
  }
  frame(x, y, z, tx, tz, nx, nz) { this.ox = x; this.oy = y; this.oz = z; this.tx = tx; this.tz = tz; this.nx = nx; this.nz = nz; }
  v(x, y, z, nx, ny, nz, u, w, c, code) {
    const k = this.n++;
    this.pos[k * 3] = this.ox + this.tx * x + this.nx * z; this.pos[k * 3 + 1] = this.oy + y; this.pos[k * 3 + 2] = this.oz + this.tz * x + this.nz * z;
    this.nor[k * 4] = (this.tx * nx + this.nx * nz) * 127; this.nor[k * 4 + 1] = ny * 127; this.nor[k * 4 + 2] = (this.tz * nx + this.nz * nz) * 127;
    this.uv[k * 2] = u; this.uv[k * 2 + 1] = w; this.col[k * 4] = c[0]; this.col[k * 4 + 1] = c[1]; this.col[k * 4 + 2] = c[2]; this.col[k * 4 + 3] = code;
  }
  // corners counter-clockwise from bottom left, in wall space: x along, y up, z outwards
  quad(a, b, c, d, u0, v0, u1, v1, color, code) {
    this.room(4, 6); const k = this.n, col = typeof color === 'string' ? rgb(color) : color;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    this.v(a[0], a[1], a[2], nx, ny, nz, u0, v0, col, code); this.v(b[0], b[1], b[2], nx, ny, nz, u1, v0, col, code);
    this.v(c[0], c[1], c[2], nx, ny, nz, u1, v1, col, code); this.v(d[0], d[1], d[2], nx, ny, nz, u0, v1, col, code);
    const i = this.idx, m = this.m; i[m] = i[m + 3] = k; i[m + 1] = k + 1; i[m + 2] = i[m + 4] = k + 2; i[m + 5] = k + 3; this.m += 6;
  }
  box(x0, x1, y0, y1, z0, z1, c, code) {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0;
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], x0, y0, x1, y1, c, code);
    if (z0 > .02 || z0 < -.02) this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], 0, y0, w, y1, c, code);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], 0, y0, d, y1, c, code); this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], 0, y0, d, y1, c, code);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], 0, 0, w, d, c, code); this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 0, 0, w, d, c, code);
  }
  // Lettering on a board: the mask keeps its proportions and the board's colour runs on beside it.
  letters(a, b, c, d, W, H, layer, colors) { const k = Math.max(W / H / 8, .5); this.quad(a, b, c, d, .5 - k, 0, .5 + k, 1, [layer & 255, layer >> 8, colors], SIGN); }
  upright(a, b, c, d, layer, colors) {                     // hung on its side: the text runs down
    const k = this.n; this.quad(a, b, c, d, 0, 0, 1, 1, [layer & 255, layer >> 8, colors], SIGN); [[1, 0], [1, 1], [0, 1], [0, 0]].forEach(([u, v], i) => { this.uv[(k + i) * 2] = u; this.uv[(k + i) * 2 + 1] = v; });
  }
  plate(x, y, z, text) {                                   // enamel house number, one small quad per figure
    const t = [...text].filter(ch => DIGITS.includes(ch)).slice(0, 10); if (!t.length) return; const h = .19, w = Math.min(.095, .62 / t.length), W = w * t.length + .05, x0 = x - W / 2;
    this.box(x0, x0 + W, y, y + h, 0, z, SIGN_COLORS[PLATE][0], PAINT | SMALL);
    t.forEach((ch, i) => { const q = DIGITS.indexOf(ch), u = q % 16 / 16, v = .5 - (q >> 4) * .5, a = x0 + .025 + i * w; this.quad([a, y + .015, z + .004], [a + w, y + .015, z + .004], [a + w, y + h - .015, z + .004], [a, y + h - .015, z + .004], u, v, u + .0625, v + .5, [0, 0, PLATE], SIGN | SMALL); });
  }
  geometry() {
    const g = new THREE.BufferGeometry(), n = this.n, at = (k, a, s, norm) => { const b = new THREE.BufferAttribute(a.slice(0, n * s), s, norm).onUpload(freed); g.setAttribute(k, b); return b; };
    at('position', this.pos, 3); at('normal', this.nor, 4, true); at('aUv', this.uv, 2); at('aC', this.col, 4); g.attributes.aC.normalized = true;
    g.setIndex(new THREE.BufferAttribute(this.idx.slice(0, this.m), 1).onUpload(freed)); g.computeBoundingBox(); g.computeBoundingSphere();
    return g;
  }
}

const POTS = ['#b0603f', '#8d8f8c', '#e6e3da', '#3f6f9c', '#7a4a36'], LEAVES = ['#4f7f35', '#3f6d30', '#6f9440', '#2f5f35', '#7da04a'], FLOWERS = ['#d8327a', '#e06a9c', '#f0c23a', '#e8e4ee', '#d9482f'];
function plant(B, x, y, z, s, seed) {
  const pot = POTS[seed % 5], leaf = seed % 7 < 2 ? FLOWERS[(seed >> 3) % 5] : LEAVES[(seed >> 3) % 5], h = s * (1.1 + (seed >> 6) % 5 * .22);
  B.box(x - s * .28, x + s * .28, y, y + s * .45, z - s * .28, z + s * .28, pot, PAINT | SMALL);
  for (let i = 0; i < 3; i++) { const a = i * 1.047 + (seed & 7) * .2, dx = Math.cos(a) * s * .62, dz = Math.sin(a) * s * .62, b = y + s * .44; B.quad([x - dx, b, z - dz], [x + dx, b, z + dz], [x + dx, b + h, z + dz], [x - dx, b + h, z - dz], i, 0, i + 1, 1, leaf, LEAF | SMALL); }
}
function aircon(B, x, y, z = .08) {
  B.box(x, x + .8, y, y + .56, z, z + .3, '#e6e6e0', PAINT); B.quad([x + .05, y + .03, z + .305], [x + .57, y + .03, z + .305], [x + .57, y + .53, z + .305], [x + .05, y + .53, z + .305], 0, 0, 1, 1, '#dcdcd6', FAN);
  B.box(x + .1, x + .14, y - .12, y, .0, z + .28, '#8a8a86', PAINT | SMALL); B.box(x + .66, x + .7, y - .12, y, .0, z + .28, '#8a8a86', PAINT | SMALL);
}
const RAIL = s => s < .35 ? ['#c4c7c8', BARS] : s < .55 ? ['#2d5a92', BARS] : s < .8 ? ['#2b2c2e', ORNATE] : ['#e8e6df', BALUSTER];
function rail(B, x0, x1, y, D, st, paint, glass) {
  const [c, code] = glass ? ['#a9c3c6', GLAZED] : RAIL(st), z = D - .05, h = .95;
  if (st >= .9 && !glass) { B.box(x0, x1, y, y + h, D - .12, D, paint, 0); B.box(x0, x0 + .1, y, y + h, 0, D - .12, paint, 0); B.box(x1 - .1, x1, y, y + h, 0, D - .12, paint, 0); }
  else {
    B.quad([x0, y, z], [x1, y, z], [x1, y + h, z], [x0, y + h, z], 0, 0, x1 - x0, h, c, code);
    B.quad([x0 + .03, y, 0], [x0 + .03, y, z], [x0 + .03, y + h, z], [x0 + .03, y + h, 0], 0, 0, z, h, c, code); B.quad([x1 - .03, y, z], [x1 - .03, y, 0], [x1 - .03, y + h, 0], [x1 - .03, y + h, z], 0, 0, z, h, c, code);
  }
  const t = st >= .8 ? '#eeece6' : c, k = st >= .8 ? .08 : .03;
  B.box(x0, x1, y + h, y + h + .05, z - k, z + k, t, glass ? STEEL : PAINT);
}
// A shallow bow returns to the jambs. The sign stays tangent to the centre.
// Share the cell mesh and run the rail pattern continuously around each bend.
function townBalcony(B, x0, x1, y, d, us, trim, paint) {
  const w = x1 - x0, st = rn(us, 5), bow = rn(us, 102) < .16 && w > 2.4, steps = bow ? 4 : 1;
  const code = st < .24 ? HORIZONTAL : st < .4 ? BARS : st < .48 ? ORNATE : st < .6 ? BALUSTER : st < .76 ? GLAZED : PAINT;
  const color = st < .24 ? '#afb4b5' : st < .48 ? '#36393b' : st < .6 ? '#ede8de' : st < .76 ? '#9cbcc2' : paint;
  const edge = t => d - (bow ? .27 * (2 * t - 1) ** 2 : 0);
  function panel(a, z, b, r, lo, hi, c, k, u) {
    B.quad([a, lo, z], [b, lo, r], [b, hi, r], [a, hi, z], u, 0, u + Math.hypot(b - a, r - z), hi - lo, c, k);
  }
  for (let i = 0; i < steps; i++) {
    const a = x0 + w * i / steps, b = x0 + w * (i + 1) / steps, z = edge(i / steps), r = edge((i + 1) / steps);
    panel(a, z, b, r, y - .21, y, trim, 0, a);
    B.quad([a, y, z], [b, y, r], [b, y, 0], [a, y, 0], a, 0, b, d, trim, 0);
    B.quad([a, y - .21, 0], [b, y - .21, 0], [b, y - .21, r], [a, y - .21, z], a, 0, b, d, trim, 0);
    panel(a, z, b, r, y, y + .95, color, code, a - x0);
    panel(a, z, b, r, y + .95, y + 1.01, st < .48 ? color : trim, PAINT, a);
    B.quad([a, y + 1.01, z], [b, y + 1.01, r], [b, y + 1.01, r - .1], [a, y + 1.01, z - .1], a, 0, b, .1, trim, PAINT);
  }
  for (const x of [x0, x1]) {
    panel(x, 0, x, edge(0), y - .21, y, trim, 0, 0);
    panel(x, 0, x, edge(0), y, y + .95, color, code, 0);
    panel(x, 0, x, edge(0), y + .95, y + 1.01, st < .48 ? color : trim, PAINT, 0);
  }
}
function stall(B, trade, x0, x1, g, us) {             // goods and furniture put out in front of an open shop
  const r = k => rn(us, 400 + k), W = x1 - x0;
  if (trade === 4) { B.box(x0 + .4, x1 - .4, g + 1.5, g + 1.53, .6, .63, '#aaaaaa', STEEL); for (let i = 0; i < (W - 1) / .22; i++) { const x = x0 + .5 + i * .22, c = ['#c55b6a', '#3f6f9c', '#efe9da', '#2f2f35', '#d9b44a', '#6fa08c'][ih(us, i) % 6]; B.quad([x, g + .65 + r(60 + i) * .2, .4], [x + .08, g + .65 + r(60 + i) * .2, .84], [x + .02, g + 1.5, .72], [x, g + 1.5, .5], 0, 0, .4, .8, c, CLOTH); } }
  else if (trade === 6 || trade === STOCK) for (let i = 0; i < 3; i++) { if (r(i) < .35) continue; const x = (i < 2 ? x0 + i * .7 : x1 - .7), h = .3 + r(10 + i) * .8; B.box(x, x + .4 + r(20 + i) * .25, g, g + h, .1, .5, ['#8f7a58', '#7d8286', '#5a6a72', '#a8a290'][ih(us, i) % 4], PAINT); }
}

// Where the board of one frontage hangs, how large it is and which lettering suits its shape.
function boardOf(sign, us, X, U, H, gf, D, strip, compact = false) {
  const vertical = sign.where === 'vertical', roof = sign.where === 'roof', door = sign.where === 'over door';
  if (vertical) { const h = Math.min(compact ? 2.6 : 4, H - 1); return { x: X + .12, y: Math.min(gf, H - h), z: D + .19, W: .78, h, kind: 'blade', vertical }; }
  // 1465357848007462, 1863955821061545. Bảng ngắn ở đầu tây nam của gian.
  const left = compact && (sign.text === 'HANI' || sign.text === 'SENKO');
  const W = Math.min(door ? U * .86 : U - .08, left ? 2.6 : compact ? 7.2 : 13), [y, z] = roof ? [H + .04, .1] : signPlace(U, Math.min(3, gf - .55), gf, D);
  const h = signSize(W, us, roof ? 9 : H + 1.7 - y, sign.where === 'full width') * (compact ? .66 : door ? .8 : 1), a = shapeOf(W / h), band = !compact && h > 1.2 && rn(us, 94) < (strip ? .73 : .5);
  // Street name only. House plates can be interpolated, so never copy one.
  return { x: X + (left ? .04 : (U - W) / 2), y, z: z + (sign.where && D > 0 ? .1 : 0), W, h, kind: `b${a}${band ? 's' : ''}${strip ? '@' + (band ? strip : '') : ''}`, band };
}
// Keep signs in the same mesh. UV integer offsets store the
// mask layer and RGB444 lettering. The ordinary colour bytes hold the board.
function photoBoard(B, sign, q) {
  const { x, y, z, W, h, vertical } = q, [bg, fg] = SIGN_COLORS[sign.colors] ?? SIGN_COLORS[18], [r, g, b] = rgb(sign.fg || fg);
  const ink = (r >> 4) * 256 + (g >> 4) * 16 + (b >> 4), u = B.sign(q.kind, sign.text) * 8 + 4, v = ink * 2;
  if (!q.cloth) B.box(x, x + W, y, y + h, z - .26, z - .006, sign.bg || bg, PAINT);
  const start = B.n;
  B.quad([x, y, z], [x + W, y, z], [x + W, y + h, z], [x, y + h, z], u, v, u + 1, v + 1, sign.bg || bg, q.band ? 22 : 21);
  if (vertical) [[1, 0], [1, 1], [0, 1], [0, 0]].forEach(([a, b], i) => { B.uv.set([u + a, v + b], (start + i) * 2); });
}
// A strong colour read beside a door is that of the shutter or the sign: on posts and slabs it stays a hint.
const calm = new Map();
function calmed(c, wall) {
  const k = c + wall; let o = calm.get(k); if (o) return o; const a = rgb(c), b = rgb(wall), d = Math.max(...a) - Math.min(...a), t = d < 50 ? 0 : .8;
  calm.set(k, o = '#' + a.map((v, i) => Math.round(v * (1 - t) + b[i] * .9 * t).toString(16).padStart(2, '0')).join('')); return o;
}
// The projecting pediment stays within the balcony. Keep a recessed face
// under the two tiled slopes, with a lighter plaster fillet and vent slots.
function roofTrim(B, b, j, U, H, d, trim, paint) {
  const cap = b.caps[j];
  if (cap.kind === 1 || cap.kind === 4) return;
  const bay = frontBay(b, j, U);
  if (!bay || bay.depth < .1) return;
  const { l, r } = bay, mid = (l + r) / 2, W = r - l;
  if (cap.kind === 5) {
    B.box(l, r, H + 1.68, H + 1.83, -.12, 0, '#747c80', STEEL);
    B.quad([l, H, 0], [r, H, 0], [r, H + .8, 0], [l, H + .8, 0], 0, 0, W, .8, '#666b69', HORIZONTAL);
    for (const x of [l + .05, r - .05]) {
      const q = x + Math.sign(mid - x) * Math.min(.65, W * .3);
      B.quad([x, H + 1.23, -.05], [q, H + 1.7, -.05], [q, H + 1.78, -.05], [x, H + 1.31, -.05], 0, 0, .7, .08, '#909596', STEEL);
    }
    return;
  }
  if (W < 1.5) return;
  const tile = CLAY[cap.tint], h = cap.rise * W / U, z = d || .055, face = z * .86;
  if (cap.kind === 2) {
    if (d) B.quad([l, H, face], [r, H, face], [mid, H + h, face], [mid, H + h, face], 0, 0, W, h, paint, PAINT);
    for (const x of [l, r]) {
      const end = mid + (x - mid) * (1 - .28 / h), f = face + .005;
      B.quad([end, H, f], [mid, H + h - .28, f], [mid, H + h - .12, f], [end, H + .16, f], 0, 0, W / 2, .16, '#eee6d9', PAINT);
      B.quad([x, H, 0], [mid, H + h, 0], [mid, H + h, z], [x, H, z], 0, 0, W / 2, z, tile, 3);
      B.quad([x, H, z], [mid, H + h, z], [mid, H + h - .13, z], [x, H - .13, z], 0, 0, W / 2, .13, tile, 3);
    }
    if (h > .85) for (let i = -2; i <= 2; i++) {
      const x = mid + i * .145, y = H + h * .19, t = H + h * .49 - Math.abs(i) * .055;
      B.quad([x - .04, y, face + .01], [x + .04, y, face + .01], [x + .04, t, face + .01], [x - .04, t, face + .01], 0, 0, .08, t - y, '#56483e', PAINT);
    }
  }
  B.box(l, r, H - .15, H, 0, z, tile, 3);
  if (d) {
    const out = d - .16;
    B.box(l, r, H - .22, H - .15, 0, d, trim, PAINT);
    for (const x of [l + .22, r - .22]) {
      B.box(x - .095, x + .095, H - b.fh - .15, H - .2, out - .23, out - .04, trim, PAINT);
      B.box(x - .15, x + .15, H - .42, H - .21, out - .3, out, '#eee6d9', PAINT);
    }
  }
}

function wallDetail(B, b, w, height) {
  const { type, fh } = b, { n, gf, H } = w, front = w.kind === FRONT;
  B.frame(w.a[0], w.base, w.a[1], w.tx, w.tz, w.nx, w.nz);
  if (b.para) B.box(-.04, w.len + .04, H - .06, H + .05, -.14, .07, '#dedcd5', 0);       // coping
  if (w.kind === BLANK) {
    if (b.walls[b.front].strip && !w.hide && w.len > 3 && H > 3.5) {
      // Exposed party wall: painted plinth and projecting slab ends, no false windows.
      const band = (y, h, c) => B.quad([0,y,.014], [w.len,y,.014], [w.len,y+h,.014], [0,y+h,.014], 0, 0, w.len, h, c, 1);
      band(0, .72, '#818882');
      for (let y = gf; y < H - .3; y += fh) band(y - .16, .16, '#c1beb0');
    }
    if (w.free > 1 && rn(w.seed, 90) < .5) B.box(w.len * .8, w.len * .8 + .09, .1, H, .0, .1, '#cfcfca', PAINT);
    return;
  }
  const mx = w.a[0] + w.tx * w.len / 2 + w.nx * .8, mz = w.a[1] + w.tz * w.len / 2 + w.nz * .8, g = Math.max(-1.5, height(mx, mz) - w.base + (w.road < 9 && !w.minor ? .15 : .02)), U = w.len / w.units;
  const behind = (x0, x1, y0, y1) => w.boarded?.some(q => x0 < q[1] - .1 && x1 > q[0] + .1 && y0 < q[3] && y1 > q[2]);      // the real board of a chain hangs here (brand-quiet.js)
  // An ordinary board keeps to the part of its unit that no chain board covers: [x, width], or null when too little is left.
  const room = X => { let a = X, e = X + U; for (const q of w.boarded ?? []) if (q[2] < 5.5 && q[0] < e && q[1] > a) { if (q[0] - a > e - q[1]) e = q[0]; else a = q[1]; } return e - a < Math.min(U, 1.5) - .01 ? null : [a, e - a]; };
  for (let u = 0; u < w.units; u++) {
    const us = unitSeed(w, u), X = u * U, F = w.fronts?.[u], what = F?.what ?? 0, paint = w.paints?.[u] ?? (b.town && type < HOTEL ? TOWN_PAINT[Math.floor(rn(us, 1) * TOWN_PAINT.length)] : paintOf(us, type)), seen = w.looks?.[u], trim = seen?.trim ? calmed(seen.trim, paint) : rn(us, 23) < .5 ? '#e9e9e4' : paint, st = rn(us, 5), D = n > 1 ? balcony(us, type, w.kind, 1, n) : 0;
    const cap = w === b.walls[b.front] && b.caps?.[u];
    if (b.town && front && type <= LOW && b.para && (!cap || cap.kind === 1) && w.road < 10 && U > 2.6) {
      // Stepped parapets on a common slab, without moving measured floors.
      const top = H + .14 + .65 * rn(us, 115);
      B.box(X + .05, X + U - .05, H, top, -.13, .01, paint, 0);
    }
    if (cap) roofTrim(B, b, u, U, H, type <= LOW ? balcony(us, type, w.kind, n - 1, n) : 0, trim, paint);
    const nb1 = bays(us, type, w.kind, what, U, 1), Bw = U / nb1, inset = type === HOTEL || type === APT, m = type === HOTEL ? .35 : type === APT ? .06 : .1;
    for (let fl = 1; fl < n; fl++) {
      const y = gf + (fl - 1) * fh, d = balcony(us, type, w.kind, fl, n);
      if (d) for (let k = 0; k < (inset ? nb1 : 1); k++) {
        if (type === APT && !loggia(us, k)) continue;
        const x0 = X + (inset ? k * Bw : 0) + m, x1 = X + (inset ? (k + 1) * Bw : U) - m, s = ih(us, fl * 31 + k) >>> 3;
        if (behind(x0, x1, y - .2, y + 1)) continue;
        if (type <= LOW) {
          townBalcony(B, x0, x1, y, d, us, trim, paint);
          if (cap && (cap.kind === 2 || cap.kind === 3)) {
            const z = d, tile = CLAY[cap.tint];
            B.quad([x0,y - .33, z],[x1,y - .33, z],[x1,y - .21, z - .32],[x0,y - .21, z - .32],0,0,U,.5,tile,3);
            B.quad([x0,y - .41, z],[x1,y - .41, z],[x1,y - .33, z],[x0,y - .33, z],0,0,U,.06,tile,3);
          }
          if (fl === n - 1 && d > 1 && !(cap && (cap.kind === 2 || cap.kind === 3))) {
            const e = H - (b.para ? .9 : .15);
            B.box(x0, x1, e - .16, e, 0, d, trim, 0);
          }
        } else {
          B.box(x0, x1, y - .15, y, 0, d, trim, 0); rail(B, x0, x1, y, d, st, paint, type === HOTEL || type === APT && st < .5);
        }
        if (fl < 14) {
          if (type <= LOW ? rn(us, 103) < (b.town && !w.main ? .36 : .24) && fl === 1 + ih(us, 104) % (n - 1) : s % 10 < 5) for (let q = 0; q < 1 + s % 3; q++) plant(B, x0 + .3 + (s >> q * 3 & 63) / 63 * (x1 - x0 - .6), y, d - (type <= LOW ? .43 : .3), type <= LOW ? .6 : .42, s >>> q);
          if ((type <= LOW ? rn(us, 105) < (b.town && w.minor ? .09 : .04) && fl === n - 1 : s % 11 < 2) && !b.tall && !(fl === 1 && F?.signs.length)) { B.box(x0 + .1, x1 - .1, y + 1.95, y + 1.97, d * .55, d * .55 + .02, '#dddddd', PAINT | SMALL); for (let q = 0; q < (x1 - x0 - .4) / .5; q++) { const cx = x0 + .25 + q * .5, l = .5 + (s >> q & 3) * .12; B.quad([cx, y + 1.95 - l, d * .55 + .03], [cx + .4, y + 1.95 - l, d * .55 + .03], [cx + .4, y + 1.95, d * .55], [cx, y + 1.95, d * .55], 0, 0, .4, l, ['#e9e4d8', '#6d93b8', '#c56a6a', '#3b3f4a', '#e0c66a', '#8fb58f'][(s >> q) % 6], CLOTH); } }
          if (s % 9 < 4 && (type > LOW || fh > 3.2)) aircon(B, x0 + .08, type === APT ? y + .02 : y + 2.42, .05);
        }
        if (type === VILLA) for (const x of [x0 + .1, x1 - .4]) B.box(x, x + .3, g - .3, y - .15, d - .35, d - .05, trim, 0);
      }
      else if (front && type !== GLASS && type !== SHED && rn(us, 27) < .6) B.box(X, X + U, y - .1, y + .04, 0, .08, trim, 0);
    }
    if (type === GLASS && front) for (let fl = 1; fl < n; fl++) B.box(X, X + U, gf + (fl - 1) * fh - .06, gf + (fl - 1) * fh + .12, 0, .12, '#b9bfc2', PAINT);
    if (front && type < 3 && (seen?.trim || rn(us, 18) < .6)) for (const x of [X, X + U - .16]) B.box(x, x + .16, g - .2, H - (b.para ? .06 : 0), 0, .1, trim, 0);
    // openings: sills, rain hoods, cages, air conditioners
    for (let fl = 0; fl < Math.min(n, 16); fl++) {
      const ch = fl ? fh : gf, y = fl ? gf + (fl - 1) * fh : 0, nb = bays(us, type, w.kind, what, U, fl), bw = U / nb, d = balcony(us, type, w.kind, fl, n);
      if (type === GLASS) break;
      for (let k = 0; k < nb; k++) {
        const o = opening(us, type, w.kind, what, bw, fl, k, nb, ch), x = X + k * bw, out = d && (type !== APT || loggia(us, k));
        if (o[4] !== 1 && o[4] !== 3) continue;
        if (behind(x + o[0], x + o[1], y + o[2] - .7, y + o[3] + .2)) continue;
        B.box(x + o[0] - .08, x + o[1] + .08, y + o[2] - .09, y + o[2], 0, .13, '#e2e0d9', 0);
        if (out) continue;
        if (rn(us, 28) < .5 && o[3] + .1 < ch) B.box(x + o[0] - .14, x + o[1] + .14, y + o[3] + .03, y + o[3] + .12, 0, .5, trim, 0);
        else if (type < 2 && rn(us, 19) < .3) { const c = GATE[ih(us, 6) % 6]; B.quad([x + o[0] - .1, y + o[3] - .1, .62], [x + o[1] + .1, y + o[3] - .1, .62], [x + o[1] + .1, y + o[3] + .2, .02], [x + o[0] - .1, y + o[3] + .2, .02], x, 0, x + o[1] - o[0] + .2, .6, c, STRIPE); }
        if (type < 2 && fl > (w.shop ? 1 : 0) && rn(us, 29) < .22) {          // bar cage, "chuồng cọp"
          const x0 = x + o[0] - .1, x1 = x + o[1] + .1, y0 = y + o[2] - .1, y1 = y + o[3] + .1, z = .42, c = GATE[ih(us, 5) % 5];
          B.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], 0, 0, x1 - x0, y1 - y0, c, CAGE); B.quad([x0, y0, 0], [x0, y0, z], [x0, y1, z], [x0, y1, 0], 0, 0, z, y1 - y0, c, CAGE); B.quad([x1, y0, z], [x1, y0, 0], [x1, y1, 0], [x1, y1, z], 0, 0, z, y1 - y0, c, CAGE);
          B.box(x0, x1, y0 - .04, y0, 0, z, c, PAINT); if (ih(us, k + 80) % 3) plant(B, (x0 + x1) / 2, y0, .22, .34, ih(us, k + 81) >>> 5);
        } else if (!(w.shop && fl === 1) && rn(us, 70 + k * 7 + fl * 13) < (type === HOTEL ? .6 : type === APT ? .5 : .3) && o[2] > .8 && (fl || type < 3)) aircon(B, x + Math.min(o[0], bw - .85), y + o[2] - .78);
      }
    }
    if (rn(us, 47) < .6) B.box(X + U - .3, X + U - .21, g, H - .5, 0, .09, rn(us, 48) < .6 ? '#d5d5d0' : '#8f9a9f', PAINT);       // rain pipe
    if (w !== b.walls[b.front] && !seen?.hand && !F?.signs.length && !w.boards) continue;
    // ---- ground floor on the street
    const lobby = type === HOTEL || type === GLASS || type === APT;
    if (.15 - g > .06) B.box(X + .15, X + U - .15, g - .4, .15, 0, .5, '#b9b5ac', 5);
    if (.15 - g > .32) B.box(X + .3, X + U - .3, g - .4, (.15 + g) / 2, .5, .85, '#b9b5ac', 5);
    const photo = F?.signs[0]?.where ? F.signs[0] : w.boards?.find(q => q.where && Math.floor(q.t * w.units) === u);
    const valance = photo?.where === 'valance';
    // 30 Tháng 4, ảnh 706931595558234 và 569458489199881. Giữ nguyên đoạn điểm 8.
    const frontX = w.a[0] + w.tx * (X + U / 2);
    const compact = w.strip === 'Đường 30 Tháng 4' && (frontX < 7000 || frontX > 7130);
    const free = room(X); if (photo && !valance && free) photoBoard(B, photo, boardOf(photo, us, ...free, H, gf, D, w.strip, compact));
    if (seen?.panel && free && !photo) {
      const [x, width] = free, [y, z] = signPlace(width, Math.min(3, gf - .55), gf, D);
      B.box(x + .08, x + width - .08, y, y + Math.min(1.5, width / 4), z - .2, z, seen.panel, PAINT);
    }
    const tenant = photo ?? F?.signs[0], retail = w.strip && tenant && tenant.trade < 12 && !seen?.fence;
    const canopy = retail && w.road > 1.15 && !['vertical', 'valance'].includes(photo?.where);
    if (w.shop || seen?.awning || valance || canopy) {
      const y1 = Math.min(3, gf - .55), kind = what, trade = F?.goods, [first] = F?.signs ?? [];
      const a = seen?.awning ?? w.shade?.[u] ?? GATE[Math.floor(rn(us, 15) * 6)];
      const reach = Math.min(w.strip ? 2.25 + rn(us, 95) * .95 : 1.3 + rn(us, 95) * 1.1, Math.max(.6, w.road - .3));
      if (first && !first.where && free) { const q = boardOf(first, us, ...free, H, gf, D, w.strip, compact), { x: x0, y: y0, z, h: sh } = q; photoBoard(B, first, q);
        const span = compact ? q.W : U;
        if (rn(us, 49) < .4) for (const x of [x0 + span * .25, x0 + span * .7]) { B.box(x, x + .03, y0 + sh, y0 + sh + .12, z - .05, z + .4, '#55585a', PAINT | SMALL); B.box(x - .08, x + .1, y0 + sh + .06, y0 + sh + .14, z + .35, z + .5, '#fff1cf', LAMP); } }
      if (F?.panel) {
        // Rolled edge and a contrasting stripe. Never allocate a lettering mask.
        const [bg, fg] = SIGN_COLORS[F.panel - 1], [y, z] = signPlace(U, y1, gf, D);
        const h = Math.min(1.48, signSize(U, us, H + .4 - y) * .8), left = X + .06, right = X + U - .06;
        const strip = (lo, hi, c) => B.quad([left, lo, z], [right, lo, z], [right, hi, z], [left, hi, z], 0, 0, U, hi - lo, c, PANEL);
        strip(y, y + .09, fg); strip(y + .09, y + h, bg);
        for (const x of [left, right]) B.quad([x, y, z - .12], [x, y, z], [x, y + h, z], [x, y + h, z - .12], 0, 0, .12, h, bg, PAINT);
      }
      const shade = seen?.awning || valance || w.shade?.[u] || (F?.shade ?? (canopy ? rn(us, 14) < .82 : !seen?.hand && hasAwning(us, !!first)));
      if (shade) { const x0 = X + .1, x1 = X + U - .1, yt = y1 + .08, yb = F?.shade ? Math.max(2.23, y1 - .1 - reach * .18) : y1 - .1 - reach * (w.strip ? .14 : .2), cloth = rn(us, 96) < (w.strip ? .17 : .4) ? STRIPE : SHEET;
        B.quad([x0, yb, reach], [x1, yb, reach], [x1, yt, .03], [x0, yt, .03], 0, 0, x1 - x0, reach, a, cloth);
        if (valance || !compact && canopy && yb > 2.4 && rn(us, 112) < .43) {
          const h = Math.min(.48, Math.max(.32, U / 13));
          photoBoard(B, tenant, { x: x0, y: yb - h, z: reach, W: x1 - x0, h, kind: w.strip ? 'b8@' : 'b8', cloth: true });
        } else B.quad([x0, yb - .2, reach], [x1, yb - .2, reach], [x1, yb, reach], [x0, yb, reach], 0, 0, x1 - x0, .2, a, cloth);
        for (const x of [x0 + .04, x1 - .07]) B.quad([x, y1 - .75, .02], [x + .03, y1 - .75, .02], [x + .03, yb, reach - .03], [x, yb, reach - .03], 0, 0, .03, 1, '#77797a', PAINT); }
      else if (kind === 4 || kind === 5) B.box(X + .22, X + U - .22, y1 - .02, y1 + .3, 0, .24, '#b9bdbd', PAINT);       // roller shutter box
      if (F?.shade == null && kind === 5 && w.road > 1.3 && (trade === 4 || trade === 6 || trade === STOCK) && !/\bgas\b/i.test(first?.text) && U > 4)
        stall(B, trade, X + .25, X + U / 2 - .55, g, us);
    }
    const board = w === b.walls[b.front] && (lobby && (type !== HOTEL || what === 7) || type === PUBLIC && w.road < 12);
    const zc = type === HOTEL && D > 0 ? D : 0;
    if (board && u === 0) B.box(w.len * .14, w.len * .86, Math.min(3.15, gf - .7) - .16, Math.min(3.15, gf - .7) - .02, 0, Math.min(2, Math.max(.7, w.road - .3)), '#d7d4cc', 0);
    if (u === 0) for (const [i, q] of (w.boards ?? []).entries()) {        // large buildings: the hotel over the door, others each over its own stretch
      if (q.where) continue;
      const main = q === b.hotel || w.boards.length === 1, middle = main && w === b.walls[b.front] ? .5 : q.t, unit = w.len / w.units;
      // A board known only from the map gives way to its neighbours read from photos.
      const free = Math.min(...w.boards.map(o => o !== q && o.where ? 2 * Math.abs(o.t - middle) * w.len - unit : Infinity));
      if (!q.where && free < 1.8) continue;
      const ww = Math.min(main ? 6.5 : 4.2, w.len * (main ? .7 : .9), q.where ? Infinity : free), sh = ww / (main ? 5 : 4.4), y0 = Math.min(3.15, gf - .7), x = Math.min(Math.max(w.len * (main && w === b.walls[b.front] ? .5 : q.t), ww / 2), w.len - ww / 2), z = Math.max(main && board ? .7 : .12, zc + .06);
      if (!main && w.boards.some((o, k) => k < i && Math.abs(o.t - q.t) * w.len < 4 || o === b.hotel && Math.abs(.5 - q.t) * w.len < 5.6)) continue;
      B.box(x - ww / 2, x + ww / 2, y0, y0 + sh, z - .1, z - .01, '#777777', PAINT); B.letters([x - ww / 2, y0, z], [x + ww / 2, y0, z], [x + ww / 2, y0 + sh, z], [x - ww / 2, y0 + sh, z], ww, sh, B.sign('board', q.text), q.colors);
    }
    // ---- blade sign, read from along the street: a hotel's own name, or the second tenant of a house
    const own = b.hotel && (F?.signs.includes(b.hotel) || w.boards?.includes(b.hotel)) && u === (w.shop ? w.fronts.findIndex(f => f.signs.includes(b.hotel)) : 0) ? b.hotel : null, blade = own ?? F?.signs[1] ?? (F?.signs[0] && !photo && F.signs[0].trade < 12 && rn(us, 17) < .2 ? F.signs[0] : null);
    // A short double-sided lightbox at the jamb, clear of the awning.
    if (!compact && retail && !blade && !valance && U > 3 && free?.[1] === U && w.road > D + 1.5 && rn(us, 17) < .58) {
      const tall = H > gf + 2.3 && rn(us, 116) < .51, width = tall ? .69 : 1.26, h = tall ? 2.52 : .72;
      const x = rn(us, 16) < .5 ? X + .18 : X + U - .18, y = Math.min(gf, 3.4) + .12;
      const z = Math.max(D + .16, .34), end = z + width, c = tenant.colors;
      const layer = B.sign(tall ? 'blade' : 'b1.6@', tenant.text);
      B.box(x - .06, x + .06, y, y + h, 0, end, SIGN_COLORS[c][0], PAINT);
      for (const side of [-1, 1]) {
        const u = x + side * .065, a = side > 0 ? end : z, b = side > 0 ? z : end;
        const corners = [[u,y,a], [u,y,b], [u,y+h,b], [u,y+h,a]];
        if (tall) B.upright(...corners, layer, c);
        else B.letters(...corners, width, h, layer, c);
      }
    }
    if (blade && H > gf + 2.4) {
      const bh = Math.min(own ? 5 : 3.2, H - gf - .6), bw = bh / 4, x = rn(us, 16) < .5 ? X + .12 : X + U - .12, y0 = gf + .5, z = Math.max(D, 0) + .15, l = B.sign('blade', blade.text);
      B.box(x - .08, x + .08, y0, y0 + bh, z, z + bw, '#c9cbcb', PAINT);
      B.upright([x + .085, y0, z + bw], [x + .085, y0, z], [x + .085, y0 + bh, z], [x + .085, y0 + bh, z + bw], l, blade.colors); B.upright([x - .085, y0, z], [x - .085, y0, z + bw], [x - .085, y0 + bh, z + bw], [x - .085, y0 + bh, z], l, blade.colors);
      for (const y of [y0 + .3, y0 + bh - .35]) B.box(x - .02, x + .02, y, y + .04, 0, z, '#777777', PAINT | SMALL);
    }
    if (own && H > 11 && w.len > 3.5) {                    // and once more on the roof edge
      const W = Math.min(w.len * .8, H > 20 ? 14 : 9), h = W / 4.4, x = w.len / 2, y = H + .35, z = -.25;
      for (const a of [-.42, 0, .42]) B.box(x + a * W - .04, x + a * W + .04, H - .3, y + h, z - .14, z - .06, '#6f7476', PAINT);
      B.box(x - W / 2, x + W / 2, y, y + h, z - .06, z - .01, '#8b8d8e', PAINT); B.letters([x - W / 2, y, z], [x + W / 2, y, z], [x + W / 2, y + h, z], [x - W / 2, y + h, z], W, h, B.sign('board', own.text), own.colors);
    }
  }
  for (const [t, text] of w.plates ?? []) { const u = Math.min(w.units - 1, Math.floor(t * w.units)); B.plate((w.units > 1 || w.len < 9 ? u * U : t * w.len) + .36, 2.02, .03, text); }
}
function cornerPlates(B, [x, y, z, turn, along, across]) {   // both faces of both plates of props-kinds.js `plates`
  const c = Math.cos(turn), s = Math.sin(turn);
  for (const [name, h, tx, tz] of [[along, 2.76, c, -s], [across, 2.42, -s, -c]]) { if (!name) continue; const l = B.sign('street', name), cx = x + tx * .56, cz = z + tz * .56;
    for (const f of [1, -1]) { B.frame(cx, y + h, cz, tx * f, tz * f, -tz * f, tx * f); B.letters([-.485, -.121, .012], [.485, -.121, .012], [.485, .121, .012], [-.485, .121, .012], 4, 1, l, STREET); } }
}
// The work for one cell in small steps, so that lettering a busy street never fills a frame.
function* cellWork(B, list, corners, height) {
  for (const b of list) {
    for (const w of b.walls) { for (const f of w.fronts ?? []) for (const s of f.signs.slice(1)) { B.sign('blade', s.text); yield; } for (const s of w.boards ?? []) { B.sign(s.where === 'vertical' ? 'blade' : 'board', s.text); yield; } }
    if (b.hotel) { B.sign('blade', b.hotel.text); yield; }
    for (const w of b.walls) wallDetail(B, b, w, height); roofDetail(B, b); yield;
  }
  for (const c of corners ?? []) { cornerPlates(B, c); yield; }
}
function roofDetail(B, b) {                                 // posts under sheds, plants and washing on terraces
  if (b.caps || b.p.length !== 4 || b.roof !== R_FLAT) return;
  const W = b.walls[b.front], deck = b.h - .9, deep = b.area / W.len;
  for (let j = 0; j < b.units; j++) {
    const us = b.units > 1 ? ih(b.seed, j) & 65535 : b.seed, T = terrace(b, us), at = (u, v) => { const q = onRoof(b, (j + u) / b.units, v); B.frame(q[0], b.hi + deck, q[1], W.tx, W.tz, W.nx, W.nz); };
    if (T.kind === 'shed') for (const u of [.04, .94]) for (const v of [T.v0 + .02, (T.v0 + T.v1) / 2, T.v1 - .03]) { at(u, v); B.box(-.04, .04, 0, T.y + .3 + .55 * (v - T.v0) / (T.v1 - T.v0), -.04, .04, '#8d9296', PAINT); }
    if (b.tall || T.kind === 'sheet') continue;
    for (let k = 0; k < 7; k++) { const s = ih(us, 600 + k) >>> 3; if (s % 10 < 5) { at(.08 + (s >> 4 & 255) / 255 * .84, .35 / deep + (k > 4 ? .3 : 0)); plant(B, 0, 0, 0, .5 + (s & 3) * .1, s); } }
    if (rn(us, 58) < .4) { at(.5, .3); const w = Math.min(W.len / b.units * .35, 1.6); for (const x of [-w, w]) B.box(x - .02, x + .02, 0, 1.7, -.02, .02, '#999999', PAINT); B.box(-w, w, 1.68, 1.7, -.01, .01, '#dddddd', PAINT); for (let q = 0; q < w * 3.4; q++) { const s = ih(us, 620 + q) >>> 3, x = -w + .1 + q * .56, l = .6 + (s & 3) * .15; B.quad([x, 1.68 - l, .04], [x + .46, 1.68 - l, -.03], [x + .46, 1.68, 0], [x, 1.68, 0], 0, 0, .46, l, ['#f1efe8', '#6d93b8', '#c56a6a', '#3b3f4a', '#e0c66a', '#dfe6ea'][s % 6], CLOTH); } }
  }
}

const CUT = /* glsl */`
float cut(int code, vec2 uv, vec2 px){                      // how much of a railing, cage or leaf covers this pixel
  float p=max(px.x,px.y);
  if(code==24) return max(line(every(uv.x,.92),.04,px.x),line(every(uv.y-.13,.21),.036,px.y));
  if(code==11) return max(line(every(uv.x,.12),.028,px.x),max(line(uv.y-.08,.035,px.y),line(uv.y-.8,.03,px.y)));
  if(code==12){ vec2 c=vec2(every(uv.x+.12,.24),uv.y-.62); float r=length(c); return max(max(line(every(uv.x,.24),.022,px.x),line(r-.1,.022,p)),max(max(line(uv.y-.06,.03,px.y),line(uv.y-.48,.022,px.y)),max(line(uv.y-.77,.022,px.y),line(length(vec2(c.x,uv.y-.27))-.11,.02,p)))); }
  if(code==20){ float t=uv.y/.95,w=.055+.045*sin(t*6.28*1.5-1.)*sin(t*3.14); return max(step(uv.y,.1),sat((w-abs(every(uv.x,.24)))/px.x+.5)); }
  if(code==18) return max(line(every(uv.x,.13),.02,px.x),line(every(uv.y,.42),.022,px.y));
  if(code==14){ vec2 q=vec2(fract(uv.x)-.5,uv.y); float a=0.;
    for(int i=0;i<9;i++){ float f=float(i),t=-1.15+.29*f,l=.55+.4*fract(sin(f*7.3+floor(uv.x)*3.1)*43.7); vec2 d=vec2(sin(t),cos(t)); vec2 o=q-vec2(0.,.04+.1*fract(f*.618)); float s=dot(o,d); float w=.085*sin(clamp(s/l,0.,1.)*3.14); a=max(a,step(0.,s)*step(s,l)*sat((w-abs(dot(o,vec2(d.y,-d.x))))/p+.5)); }
    return a; }
  return 1.;
}`;
const BODY = /* glsl */`
flat varying int vK; varying vec2 vU; varying vec3 vP; varying vec3 vC; varying vec3 vNw; flat varying vec3 vS;
float line(float d,float w,float px){ return sat((w*.5-abs(d))/px+.5)*min(1.,w/px); }
float every(float x,float s){ return (fract(x/s+.5)-.5)*s; }
${CUT}
vec3 thing(inout float alpha){
  vec2 dx=dFdx(vU),dy=dFdy(vU),px=max(vec2(length(vec2(dx.x,dy.x)),length(vec2(dx.y,dy.y))),1e-5); vec3 N=normalize(vNw)*(gl_FrontFacing?1.:-1.),c=vC; gN=N; gRough=.6;
  float n=nearness(vP); if(vK<64&&ign(gl_FragCoord.xy)>=n) discard;
  int k=vK&63;
  if(k<8){ vec3 b=bump(k,vU/2.4,dx/2.4,dy/2.4); c*=photo(k,vU/2.4,dx/2.4,dy/2.4); float s=textureGrad(uMatC,vec3((vP.xz+vP.zx*.3)*.21+vP.y*.09,5.),dx*.2,dy*.2).g*2.; c*=mix(1.,s,.6); gRough=b.z; vec3 t=normalize(cross(vec3(0.,1.,.01),N)); gN=normalize(N+(t*b.x+cross(N,t)*b.y)*.5); }
  else if(k==8){ ivec3 q=ivec3(vS*255.+.5); c=mix(BOARD[q.z*2],BOARD[q.z*2+1],textureGrad(uSign,vec3(vU,float(q.x+q.y*256)),dx,dy).r)*.8+.012; c*=mix(1.,textureGrad(uMatC,vec3((vP.xz+vP.zx*.3)*.21+vP.y*.09,5.),dx,dy).g*2.,.7); gRough=.4; gEmit=c*uNight*.75; }
  else if(k==21||k==22){
    int f=int(vS.y);
    vec3 ink=pow(vec3(f>>8,(f>>4)&15,f&15)/15.,vec3(2.2));
    float edge=min(min(vU.x,1.-vU.x)/px.x,min(vU.y,1.-vU.y)/px.y);
    if(k==22){ float band=sat((vU.y-.18)/px.y+.5); vec3 bg=c; c=mix(ink,bg,band); ink=mix(bg,ink,band); }
    c*=.82+.2*vU.y;
    c=mix(c,ink,textureGrad(uSign,vec3(vU,vS.x),dx,dy).r);
    c*=mix(1.,textureGrad(uMatC,vec3((vP.xz+vP.zx*.3)*.21+vP.y*.09,5.),dFdx(vP.xz)*.21,dFdy(vP.xz)*.21).g*2.,.45)*mix(.45,1.,sat(edge*.5));
    gRough=.45; gEmit=c*uNight*.75;
  }
  else if(k==25){
    float rib=line(every(vU.x,.24),.009,px.x);
    c*=mix(.74,1.,sat(vU.y*2.))*(1.-.24*rib);
    gRough=.42; gEmit=c*uNight*.38;
  }
  else if(k==10){ gRough=.28; gMetal=.7; }
  else if(k==13){ c=mix(c,vec3(.8),line(every(vU.x,1.),.04,px.x)); gRough=.06; gSky=1.; alpha=.55; }
  else if(k==14){ c=mix(vec3(.09,.2,.05),c,smoothstep(.35,.62,vU.y))*(.6+.6*vU.y); gRough=.7; gN=normalize(N+vec3(0.,1.2,0.)); }
  else if(k==15){ vec2 q=vU-.5; float r=length(q); c=mix(c,vec3(.05),sat((.47-r)/px.x+.5)*(.55+.35*sin(r*90.)*(1.-smoothstep(.01,.04,px.x)))); c=mix(c,vC,sat((.09-r)/px.x+.5)); }
  else if(k==16){ c*=.85+.15*sin(vU.x*30.); gRough=.95; }
  else if(k==17){ float w=.5; c=mix(c,vec3(.8,.81,.78),step(.5,fract(vU.x/w))); float z=every(vU.x,.125)/.125; c*=1.-.25*abs(z)*(1.-smoothstep(.02,.08,px.x)); gRough=.5; if(!gl_FrontFacing){ c*=.75; gAO=.7; } }
  else if(k==23){ float z=every(vU.x,.16)/.16; c*=1.-.3*abs(z)*(1.-smoothstep(.02,.09,px.x)); c*=mix(1.,textureGrad(uMatC,vec3(vU*vec2(.3,.2)+.3,5.),dx*.3,dy*.3).g*2.,.7); if(!gl_FrontFacing){ c*=.7; gAO=.7; } }
  else if(k==19){ gEmit=c*vec3(1.,.8,.5)*uNight*4.; }
  if(k==24||k==11||k==12||k==18||k==20||k==14) alpha=cut(k,vU,px);
  return c;
}`;

export function makeDetails(plan, height, U, small) {
  const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, alphaToCoverage: true });
  const vertex = s => s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aC; attribute vec2 aUv; flat varying int vK; varying vec2 vU; varying vec3 vP; varying vec3 vC; varying vec3 vNw; flat varying vec3 vS; uniform float uNear; uniform vec3 uEye;')
    .replace('#include <project_vertex>', '#include <project_vertex>\nvK=int(aC.a*255.+.5); vU=aUv; vP=position; vC=pow(aC.rgb,vec3(2.2)); vNw=normal; vS=aC.rgb; if(vK==21||vK==22){ vS.xy=floor(aUv/vec2(8.,2.)); vU-=vS.xy*vec2(8.,2.)+vec2(4.,0.); } if(distance(position,uEye)>(vK>=64?uNear*.45:uNear)) gl_Position=vec4(2.,2.,2.,1.);');
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); s.vertexShader = vertex(s);
    plug(s, { pars: BODY, main: 'diffuseColor.rgb=thing(diffuseColor.a); if(diffuseColor.a<.06) discard;' });
  };
  const depth = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  depth.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); s.vertexShader = vertex(s);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nflat varying int vK; varying vec2 vU; float sat(float x){ return clamp(x,0.,1.); } float line(float d,float w,float px){ return sat((w*.5-abs(d))/px+.5); } float every(float x,float s){ return (fract(x/s+.5)-.5)*s; }\n${CUT}`)
      .replace('#include <map_fragment>', 'int k=vK&63; if(k==13) discard; if(k==24||k==11||k==12||k==18||k==20||k==14){ vec2 px=max(fwidth(vU),1e-5); if(cut(k,vU,px)<.5) discard; }');
  };
  const group = new THREE.Group(), SIZE = 64, near_ = U.uNear, index = new Map(), live = new Map(), key = (i, j) => i * 4096 + j;
  // Houses come and go with their tile; a cell on the border is built again when the second tile brings its houses.
  const cancel = () => { for (const e of hold) pool.give(e); hold = []; job = null; }, again = k => { if (live.has(k)) drop(k, live.get(k)); if (job?.k === k) cancel(); };
  function add(tile, plan) { for (const b of plan) { const k = key(Math.floor(b.cx / SIZE), Math.floor(b.cz / SIZE)); b.tile = tile; index.has(k) ? index.get(k).push(b) : index.set(k, [b]); again(k); } }
  function remove(tile) { for (const [k, l] of index) if (l.some(b => b.tile === tile)) { const rest = l.filter(b => b.tile !== tile); rest.length || corners.has(k) ? index.set(k, rest) : index.delete(k); again(k); } }
  const B = new Near();
  B.frame(0, -500, 0, 1, 0, 0, 1); B.box(0, 0, 0, 0, 0, 0, [0, 0, 0], PAINT);          // drawn from the first frame, so the shaders are ready before the camera comes down
  const seed = new THREE.Mesh(B.geometry(), mat); seed.customDepthMaterial = depth; seed.castShadow = seed.receiveShadow = true; seed.frustumCulled = false; group.add(seed);
  let job = null, first = true;
  const pool = U.pool, corners = new Map(); let hold = [];         // lettering lent to the cell being built
  B.sign = (kind, text) => { const e = pool.take(kind, text); if (e) hold.push(e); return e ? e.layer : EMPTY; };
  const drop = (k, m) => { live.delete(k); for (const e of m?.userData.signs ?? []) pool.give(e); if (m) { group.remove(m); m.geometry.dispose(); } };
  const dist = (k, x, z) => { const i = Math.round(k / 4096), j = k - i * 4096; return Math.hypot(Math.max(Math.abs((i + .5) * SIZE - x) - SIZE / 2, 0), Math.max(Math.abs((j + .5) * SIZE - z) - SIZE / 2, 0)); };
  function update(eye, floor, renderer) {
    if (renderer) pool.begin(renderer);
    const x = eye.x, z = eye.z, up = eye.y - floor, reach = near_.value, low = up < reach + 60;
    for (const [k, m] of live) {
      if (!low || dist(k, x, z) > reach + 70) drop(k, m);
      // Keep the prepared cell and its lettering, but skip it while every
      // vertex is beyond the shader cutoff, even for a frontage across cells.
      else if (m) m.visible = Q.n !== 2 || m.geometry.boundingBox.distanceToPoint(eye) <= reach + 1;
    }
    if (!low) { if (job) cancel(); return; }
    const end = performance.now() + (first ? 12 : 2.5);
    while (performance.now() < end) {
      if (!job) {
        let best = null, near = reach + 30; const ci = Math.floor(x / SIZE), cj = Math.floor(z / SIZE), r = Math.ceil((reach + 30) / SIZE);
        for (let i = ci - r; i <= ci + r; i++) for (let j = cj - r; j <= cj + r; j++) { const k = key(i, j); if (!index.has(k) || live.has(k)) continue; const d = dist(k, x, z); if (d < near) { near = d; best = k; } }
        if (best === null) { first = false; return; }
        B.reset(); job = { k: best, work: cellWork(B, index.get(best), corners.get(best), height) };
      }
      if (!job.work.next().done) continue;
      const m = new THREE.Mesh(B.geometry(), mat); m.userData.signs = hold; hold = []; m.customDepthMaterial = depth; m.castShadow = m.receiveShadow = true;
      m.matrixAutoUpdate = false; shadowOnlyWithin(m, 400); live.set(job.k, m); group.add(m); job = null; if (!first) return;
    }
  }
  // Street names on the posts that stand at the corners: flat [x, y, z, turn, name along, name across, ...]
  function addCorners(list) { for (let i = 0; i < list.length; i += 6) { const k = key(Math.floor(list[i] / SIZE), Math.floor(list[i + 2] / SIZE)); if (!index.has(k)) index.set(k, []); const c = list.slice(i, i + 6); c.list = list; corners.has(k) ? corners.get(k).push(c) : corners.set(k, [c]); again(k); } }
  function dropCorners(list) { for (const [k, l] of corners) if (l.some(c => c.list === list)) { const rest = l.filter(c => c.list !== list); rest.length ? corners.set(k, rest) : corners.delete(k); if (!rest.length && !index.get(k)?.length) index.delete(k); again(k); } }
  add(-1, plan);
  return { group, update, live, add, drop: remove, addCorners, dropCorners };
}
