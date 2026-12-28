// Builds Khu 5 tầng: every flat of the 27 blocks, walls, courts, gates, shops, market. Runs once, in its own worker, when the viewer comes near.
// Features follow photographs (tadale.com 2026, anchoivungtau.vn 2021, congdoanpetrovietnam.vn 2023, petrotimes.vn 2014-2021): see docs/KYTHUAT.md.
import { SLABS, LOW, WALL, COURTS, PLAY, FLOOR as FH, STOREYS, BODY, combOf, inEstate, replaced } from './khu5tang-plan.js';
import { inside } from './collide.js';
import { makeHeight } from './height.js';
import { CELL, SIGN, paint } from './khu5tang-atlas.js';

const { hypot, min, max, floor, round, cos, sin, PI } = Math;
const lin = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, mem = new Map();
const rgb = c => { let r = mem.get(c); if (!r) { const n = parseInt(c.slice(1), 16); mem.set(c, r = [n >> 16, n >> 8 & 255, n & 255].map(v => lin(v / 255) * 255)); } return r; };
const seq = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Growing arrays of one mesh. Colour: linear rgb, and a fourth byte: light at night (walls) or "closes at a distance" (fine things).
class Bag {
  constructor() { this.cap = 4096; this.n = 0; this.P = new Float32Array(this.cap * 3); this.N = new Int8Array(this.cap * 4); this.T = new Uint16Array(this.cap * 2); this.C = new Uint8Array(this.cap * 4); }
  grow() { const k = this.cap *= 2; for (const [a, s] of [['P', 3], ['N', 4], ['T', 2], ['C', 4]]) { const o = this[a], b = new o.constructor(k * s); b.set(o); this[a] = b; } }
  quad(p, nx, ny, nz, cell, col, lit = 0, shade = 1, lo = 1) {
    if (this.n + 4 > this.cap) this.grow(); const [r, g, b] = rgb(col), [u0, v0, u1, v1] = cell;
    for (let k = 0; k < 4; k++) { const i = this.n++, s = k < 2 ? shade * lo : shade; this.P.set(p[k], i * 3); this.N.set([nx * 127, ny * 127, nz * 127], i * 4); this.T[i * 2] = (k === 0 || k === 3 ? u0 : u1) * 65535; this.T[i * 2 + 1] = (k < 2 ? v0 : v1) * 65535; this.C.set([r * s, g * s, b * s, lit * 255], i * 4); }
  }
  free(p, cell, col, lit = 0, shade = 1) { const a = p[0], u = p[1].map((v, i) => v - a[i]), w = p[3].map((v, i) => v - a[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = hypot(...n) || 1; this.quad(p, n[0] / l, n[1] / l, n[2] / l, cell, col, lit, shade); }
  done() { const n = this.n; return { n, P: this.P.slice(0, n * 3), N: this.N.slice(0, n * 4), T: this.T.slice(0, n * 2), C: this.C.slice(0, n * 4) }; }
}
// A wall seen from outside: u along it, y up, d out of it.
class Face {
  constructor(W, F, ax, az, bx, bz, Y) { this.W = W; this.F = F; this.L = hypot(bx - ax, bz - az); this.ax = ax; this.az = az; this.tx = (bx - ax) / this.L; this.tz = (bz - az) / this.L; this.nx = -this.tz; this.nz = this.tx; this.Y = Y; }
  at(u, y, d) { return [this.ax + this.tx * u + this.nx * d, this.Y + y, this.az + this.tz * u + this.nz * d]; }
  wall(u0, u1, y0, y1, d, cell, col, lit, shade, lo, bag = this.W) { bag.quad([this.at(u0, y0, d), this.at(u1, y0, d), this.at(u1, y1, d), this.at(u0, y1, d)], this.nx, 0, this.nz, cell, col, lit, shade, lo); }
  fine(u0, u1, y0, y1, d, cell, col, solid = 0, shade = 1) { this.wall(u0, u1, y0, y1, d, cell, col, solid, shade, 1, this.F); }
  slant(a, b, y0, y1, cell, col, lit = 0, shade = 1, bag = this.W) { bag.free([this.at(a[0], y0, a[1]), this.at(b[0], y0, b[1]), this.at(b[0], y1, b[1]), this.at(a[0], y1, a[1])], cell, col, lit, shade); }
  side(u, y0, y1, d0, d1, way, cell, col, shade = .8) { const p = way > 0 ? [this.at(u, y0, d1), this.at(u, y0, d0), this.at(u, y1, d0), this.at(u, y1, d1)] : [this.at(u, y0, d0), this.at(u, y0, d1), this.at(u, y1, d1), this.at(u, y1, d0)]; this.W.quad(p, this.tx * way, 0, this.tz * way, cell, col, 0, shade); }
  flat(u0, u1, y, d0, d1, up, col, shade = 1, cell = CELL.plain, bag = this.W) { const p = [this.at(u0, y, d1), this.at(u1, y, d1), this.at(u1, y, d0), this.at(u0, y, d0)]; bag.quad(up > 0 ? p : [p[3], p[2], p[1], p[0]], 0, up, 0, cell, col, 0, shade); }
  // f: faces to leave out, of 'l' 'r' 't' 'b'
  box(u0, u1, y0, y1, d0, d1, col, cell = CELL.plain, skip = '', bag = this.W) {
    this.wall(u0, u1, y0, y1, d1, cell, col, 0, 1, 1, bag); const w = this.W; this.W = bag;
    if (!skip.includes('l')) this.side(u0, y0, y1, d0, d1, -1, CELL.plain, col, .92); if (!skip.includes('r')) this.side(u1, y0, y1, d0, d1, 1, CELL.plain, col, .92);
    if (!skip.includes('t')) this.flat(u0, u1, y1, d0, d1, 1, col, 1, CELL.plain, bag); if (!skip.includes('b')) this.flat(u0, u1, y0, d0, d1, -1, col, .7, CELL.plain, bag); this.W = w;
  }
}
// Three schemes from the photographs, and what goes with them.
const PAINT = {
  Y: { wall: '#ffb71e', trim: '#a01f3f', fin: '#a01f3f', para: '#f8f6f0', band: '#a01f3f', hood: '#9c1c3a', soffit: '#eadfca', brick: true, spandrel: false },
  P: { wall: '#f9cf8a', trim: '#d27f88', fin: '#f9d595', para: '#eeebe6', band: '#d27f88', hood: '#eeebe6', soffit: '#ecd9ae', brick: false, spandrel: false },
  G: { wall: '#70e6c2', trim: '#80b4dc', fin: '#80b4dc', para: '#f8f8f5', band: '#80b4dc', hood: '#80b4dc', soffit: '#d5e6de', brick: true, spandrel: true },
  B: { wall: '#83d6c8', trim: '#6ea6da', fin: '#6ea6da', para: '#f6f6f3', band: '#6ea6da', hood: '#6ea6da', soffit: '#cfe0e6', brick: true, spandrel: true },
  M: { wall: '#c0eed8', trim: '#8dbbd6', fin: '#9fc3dc', para: '#f8f8f5', band: '#8dbbd6', hood: '#8dbbd6', soffit: '#e2ece6', brick: false, spandrel: true },
};
const CAGE = ['#e9e9e4', '#dfe3e2', '#cfd3d1', '#b9c0be', '#7f8a86', '#e9e9e4'];

// Whatever residents have hung into an opening u0..u1, y0..y1, standing `out` metres before the wall. c: chamfered corners
function enclose(f, r, u0, u1, y0, y1, out, back, c, gf) {
  const k = r(), col = CAGE[floor(r() * CAGE.length)], put = (a, b, cell, tint, solid) => f.slant(a, b, y0, y1, cell, tint, solid, 1, f.F);
  const ring = (cell, tint, solid) => { if (c) { put([u0, back], [u0 + c, out], cell, tint, solid); put([u1 - c, out], [u1, back], cell, tint, solid); } else { put([u0, back], [u0, out], cell, tint, solid); put([u1, out], [u1, back], cell, tint, solid); } const m = (u0 + u1) / 2; put([u0 + c, out], [m, out], cell, tint, solid); put([m, out], [u1 - c, out], cell, tint, solid); };
  if (k < (gf ? .74 : .56)) ring(k < .3 ? CELL.bars : k < .4 ? CELL.slats : k < .5 ? CELL.barsV : CELL.barsX, col, 1);
  else if (k < .7) ring(CELL.slats, ['#e6e6e1', '#cfd6d4', '#d9d4c6'][floor(r() * 3)], 1);
  else if (k < .76) ring(CELL.net, ['#5e8d74', '#5b6a70', '#79a08a'][floor(r() * 3)], 1);
  else if (k < .83) { put([u0 + c, out], [u1 - c, out], CELL.glass, '#ffffff', 1); }
  if (k < .72 && r() < .4 || r() < .1) { const t = ['#b9c2c1', '#8fb0ba', '#5f9a83', '#c9c4b6'][floor(r() * 4)]; f.F.free([f.at(u0, y1 - .02, out + .42), f.at(u1, y1 - .02, out + .42), f.at(u1, y1 + .26, back), f.at(u0, y1 + .26, back)], CELL.roof, t, 1); }        // sheet above it
  return k;
}
function things(f, r, u0, u1, y, out, back) {            // laundry, pots, boxes behind the parapet
  const w = u1 - u0; if (r() < .42) { const a = u0 + r() * w * .3, b = min(a + .9 + r() * 1.5, u1 - .1); f.fine(a, b, y + .95, y + 2.2, back + (out - back) * (.35 + r() * .4), r() < .5 ? CELL.wash : CELL.wash2, '#ffffff'); }
  if (r() < .36) { const a = u0 + .3 + r() * (w - 1.2), s = .5 + r() * .6; f.fine(a, a + s * 1.3, y + .95, y + .95 + s, out - .12, r() < .5 ? CELL.leaf : CELL.leaf2, '#ffffff'); f.fine(a + .1, a + s * 1.2, y + .7, y + 1.15, out + .06, CELL.leaf2, '#d8e6c8'); }
}
const cooler = (f, r, u, y, d = 0) => { f.box(u, u + .82, y, y + .56, d, d + .3, '#e4e4de', CELL.fan, 't'); if (r() < .6) f.wall(u + .86, u + .9, y - 1.6, y + .3, d + .03, CELL.plain, '#e9e9e4'); };
const window = (f, r, u0, u1, y0, y1, d, gf) => {
  const k = r(), lit = r() < .42 ? .55 + r() * .45 : 0; f.wall(u0, u1, y0, y1, d + .02, k < .5 ? CELL.win : k < .78 ? CELL.win2 : CELL.winB, '#ffffff', lit);
  if (gf || r() < .45) f.fine(u0 - .04, u1 + .04, y0 - .04, y1 + .04, d + .1, r() < .5 ? CELL.bars : CELL.barsV, CAGE[floor(r() * 4)], 1);
};
const hood = (f, P, u0, u1, y0, y1) => { f.box(u0 - .16, u1 + .16, y1, y1 + .3, 0, .42, P.hood); f.box(u0 - .16, u0 - .02, y0 - .1, y1, 0, .3, P.hood, CELL.plain, 't'); f.box(u1 + .02, u1 + .16, y0 - .1, y1, 0, .3, P.hood, CELL.plain, 't'); };

// Stairs: a lattice of baked blocks between two fins, white landings, a canopy and a door at the foot.
function stairs(f, r, P, u, w, door, top) {
  for (const a of [u, u + w - .42]) f.box(a, a + .42, -1, top, -.1, .78, P.fin, CELL.plaster, 'b');
  const a = u + .42, b = u + w - .42, cell = P.brick ? CELL.lattice : CELL.louvre;
  for (let k = 0; k < STOREYS; k++) { const y = k * FH; if (k || !door) f.wall(a, b, y, y + FH - .5, .32, cell, P.brick ? '#ffffff' : P.para, r() < .7 ? .35 : 0); if (k) f.box(a, b, y - .5, y, .1, .42, P.para, CELL.plain, 'lr'); }
  if (door) { f.wall(a, b, -.4, FH - .5, .1, CELL.door2, '#ffffff', .4); f.box(u - .5, u + w + .5, FH - .62, FH - .3, 0, 1.7, P.trim); for (const c of [u - .4, u + w + .2]) f.box(c, c + .2, -1, FH - .62, 1.35, 1.55, P.wall, CELL.plain, 'tb'); f.box(u - .3, u + w + .3, -1, -.1, 0, 1.5, '#a9a59c', CELL.plain, 'b'); }
}
// Side with the balconies: [window, projecting loggia] and its mirror image, fins in between.
function balconies(f, r, P, o = {}) {
  const top = BODY + .1, L = f.L, S = 2.6, groups = max(1, round((L - S) / 27)), stair = o.stair ?? (L > 40), n = stair ? groups : 0, span = (L - n * S) / (n + 1); let u = 0;
  for (let g = 0; g <= n; g++) {
    const m = max(1, round(span / 6.5)), M = span / m;
    for (let i = 0; i < m; i++) {
      const flip = (i + g) & 1, W = M * .4, w0 = flip ? u + M - W : u, w1 = w0 + W, b0 = flip ? u + .16 : w1, b1 = flip ? w0 : u + M - .16;
      f.box(flip ? u + M - .15 : u - .15, flip ? u + M + .15 : u + .15, -1, top, 0, .5, i || g ? P.spandrel ? P.fin : P.wall : P.fin, CELL.plaster, 'b');
      for (let k = 0; k < STOREYS; k++) {
        const y = k * FH, gf = !k, e = y + FH;
        // window bay
        f.wall(w0, w1, y, e, 0, CELL.plaster, P.wall, 0, 1, .96);
        if (P.spandrel) f.box(w0, w1, y - .1, y + .88, 0, .16, P.para, r() < .5 ? CELL.stain : CELL.stain2, 'lrb'); f.box(w0, w1, e - .34, e - .1, 0, .2, P.band, CELL.plain, 'lr');
        const a = w0 + .22, wide = P.brick ? W * .6 : W * .72, sx = flip ? w1 - .22 - wide : a; window(f, r, sx, sx + wide, y + .95, y + 2.42, 0, gf); if (P.brick) { const q = flip ? w0 + .1 : sx + wide + .06; f.wall(q, q + W - wide - .36, y + .95, y + 2.42, .03, CELL.brick, '#ffffff'); }
        if (r() < .66) cooler(f, r, flip ? w0 + .2 : w1 - 1.1, y + (P.spandrel ? .92 : .22), P.spandrel ? .16 : 0);
        // loggia: dark room behind, white parapet with cut corners in front
        const D = .82, c = .42, y1 = e - .34; f.wall(b0, b1, y, e, -.95, CELL.plaster, P.wall, 0, .5, .8); f.side(b0, y, e, -.95, 0, 1, CELL.plain, P.wall, .5); f.side(b1, y, e, -.95, 0, -1, CELL.plain, P.wall, .5);
        const dr = b0 + .3 + r() * (b1 - b0 - 2.6); f.wall(dr, dr + 2, y + .02, y + 2.3, -.92, r() < .5 ? CELL.door : CELL.win2, '#ffffff', r() < .4 ? .8 : 0, .8);
        const st = [CELL.stain, CELL.stain2, CELL.plaster][floor(r() * 3)], pt = y + .98; f.slant([b0, .06], [b0 + c, D], y - .04, pt, st, P.para, 0, .96); f.wall(b0 + c, b1 - c, y - .04, pt, D, st, P.para); f.slant([b1 - c, D], [b1, .06], y - .04, pt, st, P.para, 0, .96);
        f.slant([b1, .06], [b1 - c, D - .1], y, pt, CELL.plain, P.para, 0, .55); f.wall(b1 - c, b0 + c, y, pt, D - .1, CELL.plain, P.para, 0, .55); f.flat(b0 + c * .4, b1 - c * .4, pt, D - .1, D, 1, P.para);
        f.flat(b0, b1, y - .04, -.95, D - .05, -1, P.soffit, .62); f.flat(b0, b1, y, -.95, D - .1, 1, '#a9a49a', .7);
        f.slant([b0, .1], [b0 + c, D + .03], y - .3, y - .04, CELL.plain, P.band); f.wall(b0 + c, b1 - c, y - .3, y - .04, D + .03, CELL.plain, P.band); f.slant([b1 - c, D + .03], [b1, .1], y - .3, y - .04, CELL.plain, P.band);
        enclose(f, r, b0 + .02, b1 - .02, pt, y1, D - .03, .05, c, gf); things(f, r, b0 + .3, b1 - .3, y, D, -.6); if (r() < .22) cooler(f, r, b0 + c + r() * 1.2, y + .2, D);
      }
      f.box(b0, b1, BODY - .3, top, -.95, 0, P.trim, CELL.plain, 'lrt'); u += M;
    }
    if (g < n) { stairs(f, r, P, u, S, false, top); u += S; }
  }
}
// The other long side: kitchens, each window in its own cage, narrow coloured panels, stairs with the doors of the house.
function kitchens(f, r, P, o = {}) {
  const top = BODY + .1, L = f.L, S = 2.7, n = o.stair ?? (L > 12 ? max(1, round(L / 21)) : 0), span = (L - n * S) / (n || 1) / (n ? 2 : 1); let u = 0;
  const run = (from, len, plate) => {
    const m = max(1, round(len / 3.3)), M = len / m;
    for (let i = 0; i < m; i++) for (let k = 0; k < STOREYS; k++) {
      const a = from + i * M, y = k * FH, gf = !k; f.wall(a, a + M, y, y + FH, 0, CELL.plaster, P.wall, 0, 1, .97);
      if (i) f.box(a - .28, a + .28, y + .5, y + FH - .3, 0, .12, k & 1 ? P.para : P.trim, CELL.plain, 'tb'); f.box(a, a + M, y - .06, y + .1, 0, .09, P.wall, CELL.plain, 'lr');
      const w = min(1.55, M - 1), x = a + (M - w) / 2 + .12, y0 = y + .82, y1 = y + 2.4, c = r(); window(f, r, x, x + w, y0, y1, 0, false);
      if (c < .72) { const d = .5; enclose(f, r, x - .12, x + w + .12, y0 - .15, y1 + .1, d, .02, 0, gf); f.flat(x - .12, x + w + .12, y0 - .15, 0, d, 1, '#c9cdca'); f.flat(x - .12, x + w + .12, y0 - .16, 0, d, -1, '#c9cdca', .6); if (r() < .4) f.fine(x + .1, x + 1, y0 - .1, y0 + .6, d - .15, CELL.leaf, '#ffffff'); if (r() < .3) f.fine(x, x + w, y0 + .4, y1, d * .6, CELL.wash, '#ffffff'); }
      if (r() < .4) cooler(f, r, x + r() * .7, y + .08); if (k && r() < .12) f.wall(a + .3, a + .34, y - 2, y + 2, .04, CELL.plain, '#8d8d88');
    }
    for (let i = 0; i <= m; i += 4) f.wall(from + min(i * M, len - .1), from + min(i * M, len - .1) + .1, -.4, top, .1, CELL.plain, '#dcdcd6');
    if (plate && SIGN[plate]) { f.fine(from + 1.2, from + 1.95, FH + .15, FH + .9, .16, SIGN[plate], '#ffffff'); }
  };
  if (!n) return run(0, L, o.plate); for (let g = 0; g < n; g++) { run(u, span, g ? '' : o.plate); u += span; stairs(f, r, P, u, S, true, top); doors.push([...f.at(u + S / 2, 0, 3.4), f.nx, f.nz]); u += S; run(u, span, ''); u += span; }
}
// End wall: painted plaster with the joints of the panels, a white strip of slits in the middle, hooded windows on some.
function gable(f, r, P, o = {}) {
  const L = f.L, m = L / 2, win = o.win && L > 8;
  for (let k = 0; k < STOREYS; k++) {
    const y = k * FH; f.wall(0, L, y, y + FH, 0, CELL.joint, P.wall); f.wall(m - .62, m + .62, y + .2, y + 2.65, .03, CELL.plaster, '#fbfaf6');
    if (win) for (const a of [m - L * .33 - .6, m + L * .33 - .6]) { window(f, r, a, a + 1.2, y + .95, y + 2.2, 0, !k); hood(f, P, a, a + 1.2, y + .95, y + 2.2); }
  }
  if (!win) f.fine(m - 2.6, m - 1.6, .9, 2, .06, CELL.win, '#ffffff', 1); if (o.plate && SIGN[o.plate]) f.fine(m + 1.4, m + 2.3, FH + .6, FH + 1.5, .1, SIGN[o.plate], '#ffffff', 1);
}
// End pavilion of a comb block, 8 m: plain wall with a hooded window, and a loggia behind bars.
function pavilion(f, r, P, flip) {
  const L = f.L, W = L * .56, w0 = flip ? L - W : 0, b0 = flip ? .1 : W, b1 = flip ? L - W : L - .1;
  for (let k = 0; k < STOREYS; k++) {
    const y = k * FH, e = y + FH, gf = !k; f.wall(w0, w0 + W, y, e, 0, CELL.joint, P.wall); const a = w0 + W / 2 - .7; window(f, r, a, a + 1.4, y + .9, y + 2.25, 0, gf); hood(f, P, a, a + 1.4, y + .9, y + 2.25); if (r() < .4) cooler(f, r, a + .3, y + .3);
    f.wall(b0, b1, y, e, -.9, CELL.plaster, P.wall, 0, .5); f.side(b0, y, e, -.9, 0, 1, CELL.plain, P.wall, .5); f.side(b1, y, e, -.9, 0, -1, CELL.plain, P.wall, .5); f.wall(b0, b1, y - .05, y + 1, .05, CELL.stain, P.para); f.flat(b0, b1, y - .05, -.9, .05, -1, P.soffit, .6); f.flat(b0, b1, y + 1, -.05, .05, 1, P.para); f.wall(b0, b1, e - .32, e - .05, .08, CELL.plain, P.band);
    const c = r(); f.fine(b0, b1, y + 1, e - .32, .03, c < .45 ? CELL.bars : c < .8 ? CELL.slats : CELL.barsX, CAGE[floor(r() * CAGE.length)], 1); things(f, r, b0 + .1, b1 - .1, y, .02, -.6);
  }
  f.box(flip ? L - W - .1 : W - .1, flip ? L - W + .1 : W + .1, -1, BODY, 0, .1, P.trim, CELL.plain, 'tb');
}
const flank = (f, r, P) => { for (let k = 0; k < STOREYS; k++) { const y = k * FH, a = f.L / 2 - .5; f.wall(0, f.L, y, y + FH, 0, CELL.joint, P.wall); if (f.L > 2.5) { window(f, r, a, a + 1, y + 1, y + 2.1, 0, false); f.box(a - .12, a + 1.12, y + 2.1, y + 2.34, 0, .35, P.hood); } } };
// Open galleries of a comb block: the way to the flats, white parapets, coloured edge, beams below, doors and small high windows behind.
function gallery(f, r, P) {
  const L = f.L, B = -1.75, m = max(2, round(L / 3.3)), M = L / m;
  for (let k = 0; k < STOREYS; k++) {
    const y = k * FH;
    for (let i = 0; i < m; i++) { const a = i * M; f.wall(a, a + M, y, y + FH, B, CELL.plaster, P.wall, 0, .72, .92); if (!(i % 2) || r() < .3) f.wall(a + .3, a + 1.2, y + .02, y + 2.1, B + .03, CELL.door, '#ffffff', 0, .85); f.wall(a + 1.7, a + 2.5, y + 1.5, y + 2.2, B + .03, CELL.win, '#ffffff', r() < .35 ? .9 : 0, .85);
      if (k) f.box(a + .1, a + .32, y - .42, y - .16, B, .02, P.trim, CELL.plain, 't'); if (r() < .13) f.fine(a + .3, a + .3 + min(M, 2.2), y + (k ? .5 : 1.1), y + (k ? 1.5 : 2.2), k ? .06 : -.5, r() < .5 ? CELL.wash : CELL.wash2, '#ffffff'); }
    f.flat(0, L, y, B, 0, 1, '#aaa69c', .8); if (k) { f.flat(0, L, y - .16, B, 0, -1, P.soffit, .7); f.wall(0, L, y - .36, y, .04, CELL.plain, P.band); f.flat(0, L, y - .36, -.1, .04, -1, P.band, .7);
      for (let i = 0; i < m; i++) f.wall(i * M, (i + 1) * M, y, y + 1.02, .02, r() < .6 ? CELL.stain : CELL.stain2, P.para); f.wall(L, 0, y, y + 1.02, -.1, CELL.plain, P.para, 0, .6); f.flat(0, L, y + 1.02, -.1, .02, 1, P.para); }
  }
  for (let i = 1; i < 3; i++) f.box(L / 2 - 1.6, L / 2 + 1.6, -1, -.2 * i + .1, -.1, i * .45, '#b39a62', CELL.plain, 'b');       // steps
  f.flat(0, L, BODY, B, 0, -1, P.soffit, .7);
}

// Deep eaves on brackets with a coloured edge, a low hipped roof of grey sheets, water tanks, dishes.
function polyOut(p, d) {                                  // convex outline pushed out by d; corners clockwise from above as in the plan
  const n = p.length; return p.map((q, i) => { const a = p[(i + n - 1) % n], b = p[(i + 1) % n], e = (s, t) => { const l = hypot(t[0] - s[0], t[1] - s[1]); return [-(t[1] - s[1]) / l, (t[0] - s[0]) / l]; }, m = e(a, q), k = e(q, b), c = 1 + m[0] * k[0] + m[1] * k[1]; return [q[0] + (m[0] + k[0]) / c * d, q[1] + (m[1] + k[1]) / c * d]; });
}
function roof(W, F, p, Y, P, r, { hip = true, out = 1, brackets = true, skip = [] } = {}) {
  const y = Y + BODY, o = polyOut(p, out), i = polyOut(p, out - .45), n = p.length, tone = ['#a9aaa5', '#9da19e', '#b3aea4', '#989d9b'][floor(r() * 4)];
  for (let k = 0; k < n; k++) { const a = o[k], b = o[(k + 1) % n], f = new Face(W, F, a[0], a[1], b[0], b[1], y); f.wall(0, f.L, .02, .62, 0, CELL.plain, P.trim); const g = new Face(W, F, i[k][0], i[k][1], i[(k + 1) % n][0], i[(k + 1) % n][1], y);
    W.free([f.at(0, .62, 0), f.at(f.L, .62, 0), g.at(g.L, .5, 0), g.at(0, .5, 0)], CELL.plain, P.trim);
    const w = new Face(W, F, ...p[k], ...p[(k + 1) % n], y); W.free([w.at(0, .04, 0), w.at(w.L, .04, 0), f.at(f.L, .02, 0), f.at(0, .02, 0)], CELL.plain, P.soffit, 0, .8);
    if (brackets && !skip.includes(k)) { const m = max(1, round(w.L / 3.25)); for (let j = 0; j <= m; j++) { const u = min(max(j * w.L / m, .15), w.L - .15); w.box(u - .13, u + .13, -.3, .05, 0, out - .06, P.soffit, CELL.plain, 't'); } } }
  const flat = q => { for (let k = 1; k + 1 < n; k += 2) { const l = q[min(k + 2, n - 1)]; W.quad([[q[0][0], y + .5, q[0][1]], [q[k][0], y + .5, q[k][1]], [q[k + 1][0], y + .5, q[k + 1][1]], [l[0], y + .5, l[1]]], 0, 1, 0, CELL.plaster, tone, 0, .9); } }; flat(i);
  if (!hip || n !== 4) return; const h = polyOut(p, -.35), e = (a, b) => hypot(a[0] - b[0], a[1] - b[1]); let q = h; if (e(q[0], q[1]) < e(q[1], q[2])) q = [h[1], h[2], h[3], h[0]];
  const w = e(q[1], q[2]), l = e(q[0], q[1]), rise = min(w * .13, 1.9), t = min(w / 2 / l, .5), m0 = [(q[0][0] + q[3][0]) / 2, (q[0][1] + q[3][1]) / 2], m1 = [(q[1][0] + q[2][0]) / 2, (q[1][1] + q[2][1]) / 2], R0 = [m0[0] + (m1[0] - m0[0]) * t, y + .8 + rise, m0[1] + (m1[1] - m0[1]) * t], R1 = [m1[0] + (m0[0] - m1[0]) * t, y + .8 + rise, m1[1] + (m0[1] - m1[1]) * t], v = a => [a[0], y + .8, a[1]];
  const long = (a, b, c, d) => { const m = max(1, round(l / 6)), mix = (s, t, k) => s.map((v, i) => v + (t[i] - v) * k); for (let k = 0; k < m; k++) W.free([mix(a, b, k / m), mix(a, b, (k + 1) / m), mix(d, c, (k + 1) / m), mix(d, c, k / m)], CELL.roof, ['#8f9493', '#9a9d99', '#87908f', '#a39a8e'][floor(r() * 4)], 0, .95 + r() * .1); };
  long(v(q[0]), v(q[1]), R1, R0); long(v(q[2]), v(q[3]), R0, R1); W.free([v(q[1]), v(q[2]), R1, R1], CELL.roof, '#8f9493'); W.free([v(q[3]), v(q[0]), R0, R0], CELL.roof, '#8f9493');
  for (let k = 0; k < 4; k++) { const a = q[k], b = q[(k + 1) % 4], f = new Face(W, F, a[0], a[1], b[0], b[1], y); f.wall(0, f.L, .5, .8, 0, CELL.plain, '#b8b5ac', 0, .8); }
}
function tank(W, F, x, y, z, r) {
  const k = 10, R = .62, H = 1.5, b = r() < .7 ? '#c9d0d3' : '#3f74b5', f = new Face(W, F, x - .8, z, x + .8, z, y); f.box(0, 1.6, 0, 1.2, -.8, .8, '#a7a59d', CELL.plain, 'b');
  for (let i = 0; i < k; i++) { const a = i / k * 2 * PI, c = (i + 1) / k * 2 * PI, p = [x + cos(a) * R, z + sin(a) * R], q = [x + cos(c) * R, z + sin(c) * R]; W.free([[q[0], y + 1.2, q[1]], [p[0], y + 1.2, p[1]], [p[0], y + 1.2 + H, p[1]], [q[0], y + 1.2 + H, q[1]]], CELL.plain, b); W.free([[q[0], y + 1.2 + H, q[1]], [p[0], y + 1.2 + H, p[1]], [x, y + 1.5 + H, z], [x, y + 1.5 + H, z]], CELL.plain, b); }
}
function dish(F, x, y, z, a) { const R = .55, c = cos(a), s = sin(a); for (let i = 0; i < 8; i++) { const p = i * PI / 4, q = p + PI / 4, v = t => [x + c * .25 + cos(t) * R * -s, y + .9 + sin(t) * R, z + s * .25 + cos(t) * R * c]; F.free([v(p), v(q), [x, y + .75, z], [x, y + .75, z]], CELL.plain, '#c3c5c2', 1); } F.free([[x - .03, y, z], [x + .03, y, z], [x + .03, y + .8, z], [x - .03, y + .8, z]], CELL.plain, '#777', 1); }

let doors = [], land, boxes = [], posts = [];
const base = ring => { let y = -1e9, lo = 1e9; for (let i = 0; i < ring.length; i += 2) { const h = land(ring[i], ring[i + 1]); y = max(y, h); lo = min(lo, h); } return [y + .35, y + .35 - lo + .6]; };

function slab(s, n, W, F) {
  const r = seq(n * 7919 + 17), P = PAINT[s.paint], [Y, foot] = base(s.ring), R = s.ring, q = R.length / 2, pt = i => [R[(i % q) * 2], R[(i % q) * 2 + 1]];
  const plinth = p => { for (let k = 0; k < p.length; k++) { const a = p[k], b = p[(k + 1) % p.length], f = new Face(W, F, a[0], a[1], b[0], b[1], Y); f.wall(0, f.L, -foot, .32, .05, CELL.plain, P.trim, 0, .9, .75); f.flat(0, f.L, .32, 0, .05, 1, P.trim); } };
  if (s.shape === 'comb') {
    const c = combOf(R), at = (u, v) => [c.ax + c.tx * u + c.tz * v, c.az + c.tz * u - c.tx * v], face = (a, b, d, e) => new Face(W, F, ...at(a, b), ...at(d, e), Y), { L, D, teeth: T } = c;
    balconies(face(0, 0, L, 0), r, P); const last = T.length - 1;
    gable(face(L, 0, L, T[last][2]), r, P, { win: n % 3 === 0 }); gable(face(0, T[0][2], 0, 0), r, P, { win: n % 3 === 0 });
    T.forEach(([a, b, v], i) => {
      const e = i === last ? L : b, o = i ? a : 0, f = face(e, v, o, v); if (i === 0 || i === last) pavilion(f, r, P, i === 0); else kitchens(f, r, P, { stair: 1, plate: s.plate });
      if (i) flank(face(o, v, o, D - 1.7), r, P); if (i < last) { flank(face(e, D - 1.7, e, v), r, P); gallery(face(T[i + 1][0], D, e, D), r, P); }
      roof(W, F, [at(e, v), at(o, v), at(o, D - .5), at(e, D - .5)], Y, P, r, { hip: false, skip: [2] });
    });
    const body = [at(0, 0), at(L, 0), at(L, D), at(0, D)]; roof(W, F, body, Y, P, r); plinth([at(0, 0), at(L, 0), at(L, D), at(0, D)]); for (const [a, b, v] of T) plinth([at(b, v), at(a, v), at(a, D), at(b, D)]);
    for (let u = 6; u < L - 4; u += 9 + r() * 14) { const [x, z] = at(u, D * .5 + (r() - .5) * 2); if (r() < .75) tank(W, F, x, Y + BODY + 1.6, z, r); const [a, b] = at(u + 3, .6); dish(F, a, Y + BODY + .5, b, r() * 6); }
    for (const [a, b, v] of T) { const [x, z] = at((a + b) / 2, v - 2); tank(W, F, x, Y + BODY + .5, z, r); }
  } else {
    const m = q === 4 ? 1 : 2, faces = [], long = f => f.L > 25;
    for (let i = 0; i < q; i++) faces.push(new Face(W, F, ...pt(i), ...pt(i + 1), Y));
    let ends = 0; for (const f of faces) { if (!long(f) && f.L < 18.5 && !(q > 4 && f.L > 24)) { gable(f, r, P, { win: q > 4 || ends && n % 2, plate: ends++ ? '' : s.plate }); continue; } f.nx * s.side[0] + f.nz * s.side[1] > .2 ? balconies(f, r, P, q > 4 && f.L < 40 ? { stair: false } : {}) : kitchens(f, r, P, { plate: s.plate }); }
    for (let k = 0; k < m; k++) { const p = [pt(k), pt(k + 1), pt(q - 2 - k), pt(q - 1 - k)]; roof(W, F, p, Y, P, r, { skip: q > 4 ? [k ? 3 : 1] : [] }); const mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      for (let t = .12; t < .9; t += .1 + r() * .12) { const a = mid(p[0], p[1], t), b = mid(p[3], p[2], t), c = mid(a, b, .32 + r() * .3); if (r() < .7) tank(W, F, c[0], Y + BODY + 1.5, c[1], r); const e = mid(a, b, .02); if (r() < .6) dish(F, e[0], Y + BODY + .5, e[1], r() * 6); } }
    plinth(Array.from({ length: q }, (_, i) => pt(i)));
  }
}

// A scooter of a few boxes, for the rows in the sheds and at the doors.
function scooter(F, x, z, a, r) {
  const y = land(x, z), f = new Face(F, F, x - cos(a) * .9, z - sin(a) * .9, x + cos(a) * .9, z + sin(a) * .9, y), c = ['#b8232c', '#26303a', '#e6e6e2', '#27548f', '#7d868c', '#1f1f22', '#8d1f2c'][floor(r() * 7)], b = (...q) => f.box(...q, CELL.plain, 'b', F);
  b(.02, .54, 0, .54, -.05, .05, '#17181a'); b(1.26, 1.78, 0, .54, -.05, .05, '#17181a'); b(.12, .95, .42, .74, -.14, .14, c); b(.15, 1, .74, .84, -.13, .13, '#1c1c1e'); b(.85, 1.4, .24, .36, -.15, .15, '#33363a'); b(1.28, 1.44, .3, 1.02, -.16, .16, c); b(1.2, 1.3, .98, 1.06, -.34, .34, '#222');
}
const lamp = (W, x, z, dx, dz) => { const y = land(x, z), f = new Face(W, W, x - .06, z, x + .06, z, y); f.box(0, .12, 0, 7.5, -.06, .06, '#aeb4b6', CELL.plain, 'tb'); W.free([[x, y + 7.4, z], [x + dx * 1.9, y + 7.9, z + dz * 1.9], [x + dx * 1.9, y + 8, z + dz * 1.9], [x, y + 7.5, z]], CELL.plain, '#aeb4b6'); W.free([[x, y + 7.5, z], [x + dx * 1.9, y + 8, z + dz * 1.9], [x + dx * 1.9, y + 7.9, z + dz * 1.9], [x, y + 7.4, z]], CELL.plain, '#aeb4b6'); posts.push(x, z, .12); };
function flags(F, x, z, dx, dz, h = 4.6) { const y = land(x, z) + h; for (const [cell, s] of [['flagVN', 1], ['flagRU', -1]]) { const a = [x, y, z], b = [x + dx * .95 * s, y + .45, z + dz * .95 * s], o = s > 0 ? [a, b] : [b, a]; F.free([[o[0][0], o[0][1] - .65, o[0][2]], [o[1][0], o[1][1] - .65, o[1][2]], o[1], o[0]], SIGN[cell], '#ffffff', 1); } }

function ground(W, ring, inset, lift, cell, col) {      // sheet that follows the terrain
  const p = polyOut([0, 2, 4, 6].map(i => [ring[i], ring[i + 1]]), -inset), L = hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]), B = hypot(p[3][0] - p[0][0], p[3][1] - p[0][1]), n = max(2, round(L / 4)), m = max(2, round(B / 4));
  const at = (a, b) => { const x = (p[0][0] * (1 - a) + p[1][0] * a) * (1 - b) + (p[3][0] * (1 - a) + p[2][0] * a) * b, z = (p[0][1] * (1 - a) + p[1][1] * a) * (1 - b) + (p[3][1] * (1 - a) + p[2][1] * a) * b; return [x, land(x, z) + lift, z]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) W.quad([at(i / n, j / m), at((i + 1) / n, j / m), at((i + 1) / n, (j + 1) / m), at(i / n, (j + 1) / m)], 0, 1, 0, cell, col);
}
const line = (W, a, b, w, col) => { const L = hypot(b[0] - a[0], b[1] - a[1]), n = max(1, round(L / 5)), nx = -(b[1] - a[1]) / L * w / 2, nz = (b[0] - a[0]) / L * w / 2, at = (t, s) => { const x = a[0] + (b[0] - a[0]) * t + nx * s, z = a[1] + (b[1] - a[1]) * t + nz * s; return [x, land(x, z) + .085, z]; }; for (let i = 0; i < n; i++) W.quad([at(i / n, 1), at((i + 1) / n, 1), at((i + 1) / n, -1), at(i / n, -1)], 0, 1, 0, CELL.plain, col); };
function court({ kind, ring }, W, F, clear) {
  const p = [0, 2, 4, 6].map(i => [ring[i], ring[i + 1]]), d = (a, b) => hypot(a[0] - b[0], a[1] - b[1]); let q = d(p[0], p[1]) > d(p[1], p[2]) ? p : [p[1], p[2], p[3], p[0]]; const L = d(q[0], q[1]), B = d(q[1], q[2]);
  ground(W, q.flat(), .3, .045, kind === 'ball' ? CELL.turf : CELL.plaster, kind === 'ball' ? '#ffffff' : kind === 'tennis' ? '#4f8a63' : '#a9a79c');
  const at = (u, v) => { const a = u / L, b = v / B; return [(q[0][0] * (1 - a) + q[1][0] * a) * (1 - b) + (q[3][0] * (1 - a) + q[2][0] * a) * b, (q[0][1] * (1 - a) + q[1][1] * a) * (1 - b) + (q[3][1] * (1 - a) + q[2][1] * a) * b]; }, seg = (...a) => line(W, at(a[0], a[1]), at(a[2], a[3]), .1, '#eef0ea'), rect = (a, b, c, e) => { seg(a, b, c, b); seg(c, b, c, e); seg(c, e, a, e); seg(a, e, a, b); }, mu = L / 2, mv = B / 2;
  const ring8 = (u, v, R) => { for (let i = 0; i < 20; i++) seg(u + cos(i * .31416) * R, v + sin(i * .31416) * R, u + cos((i + 1) * .31416) * R, v + sin((i + 1) * .31416) * R); };
  const upright = (u, v, h, c = '#e8e8e4') => { const [x, z] = at(u, v), f = new Face(W, F, x - .06, z, x + .06, z, land(x, z)); f.box(0, .12, 0, h, -.06, .06, c, CELL.plain, 'b'); posts.push(x, z, .1); return [x, land(x, z) + h, z]; }, bar = (a, b, c = '#e8e8e4') => { const y = .06; W.free([[a[0], a[1] - y, a[2]], [b[0], b[1] - y, b[2]], [b[0], b[1] + y, b[2]], [a[0], a[1] + y, a[2]]], CELL.plain, c); W.free([[b[0], b[1] - y, b[2]], [a[0], a[1] - y, a[2]], [a[0], a[1] + y, a[2]], [b[0], b[1] + y, b[2]]], CELL.plain, c); };
  if (kind === 'ball') { rect(1.6, 1.6, L - 1.6, B - 1.6); seg(mu, 1.6, mu, B - 1.6); ring8(mu, mv, min(B * .14, 5)); for (const s of [0, 1]) { const u = s ? L - 1.6 : 1.6, w = s ? -1 : 1; rect(u, mv - B * .2, u + w * 6, mv + B * .2); const a = upright(u, mv - 2, 2.1), b = upright(u, mv + 2, 2.1); bar(a, b); F.free([[a[0], a[1] - 2.1, a[2]], [b[0], b[1] - 2.1, b[2]], b, a], CELL.net, '#ffffff'); } }
  else if (kind === 'tennis') { const u = mu - 11.9, v = mv - 5.5; rect(u, v, L - u, B - v); rect(u, v + 1.37, L - u, B - v - 1.37); rect(mu - 6.4, v + 1.37, mu + 6.4, B - v - 1.37); seg(mu - 6.4, mv, mu + 6.4, mv); const a = upright(mu, v - .9, 1.05), b = upright(mu, B - v + .9, 1.05); F.free([[a[0], a[1] - 1, a[2]], [b[0], b[1] - 1, b[2]], b, a], CELL.net, '#26332c', 1); bar(a, b); }
  else { rect(1.5, 1.5, L - 1.5, B - 1.5); seg(mu, 1.5, mu, B - 1.5); ring8(mu, mv, 1.8); for (const s of [0, 1]) { const u = s ? L - 1.2 : 1.2, w = s ? -1 : 1; ring8(u + w * 5.5, mv, 1.8); const a = upright(u, mv, 3.6, '#2d6f9f'), [x, z] = at(u + w * .9, mv - .9), [x2, z2] = at(u + w * .9, mv + .9), y = a[1] - .3; F.free([[x, y, z], [x2, y, z2], [x2, y + 1.05, z2], [x, y + 1.05, z]], CELL.plain, '#f3f3ef', 1); bar(a, [(x + x2) / 2, y + .4, (z + z2) / 2], '#2d6f9f'); } }
  // green fence of chain link with a gate in one side
  const H = kind === 'ball' ? 5.2 : 3.6; for (let k = 0; k < 4; k++) { const a = p[k], b = p[(k + 1) % 4], l = d(a, b), n = max(2, round(l / 3)), f = new Face(W, F, a[0], a[1], b[0], b[1], 0); let from = 0;
    const shut = to => { if (to - from > .5) { const e = f.at(from, 0, 0), g = f.at(to, 0, 0); boxes.push([e[0] + f.nx * .1, e[2] + f.nz * .1, g[0] + f.nx * .1, g[2] + f.nz * .1, g[0] - f.nx * .1, g[2] - f.nz * .1, e[0] - f.nx * .1, e[2] - f.nz * .1]); } };
    for (let i = 0; i < n; i++) { const u = i * l / n, v = (i + 1) * l / n, m = f.at((u + v) / 2, 0, 0), s = f.at(u, 0, 0), y = land(m[0], m[2]); f.Y = y; f.box(u - .05, u + .05, -.3, H, -.05, .05, '#1f6b4c', CELL.plain, 'b'); if (k === 1 && i === n >> 1 || !clear(m[0], m[2], .3)) { shut(u); from = v; continue; } for (let h = 0; h < H; h += 1.8) f.fine(u, v, h, min(h + 1.8, H), 0, CELL.link, '#2c7d5b'); f.box(u, v, H - .06, H, -.03, .03, '#1f6b4c', CELL.plain, 'lr'); } shut(l); }
}

// Walls along the streets. Panels of 4 m where nothing stands in the way; kinds: arch (green and maroon, or ochre), white with ovals, stone, painted, plain.
const WALLS = {
  mural: { wall: '#4a90c8', cap: '#3a7cb8', rail: '#1f5f4b', h: 1.9 }, green: { wall: '#3aa862', arch: '#7d1f2c', cap: '#2f9a55', rail: '#3a3d3c', h: 2.1 }, ochre: { wall: '#d9b774', arch: '#8a5a3e', cap: '#e0c284', rail: '#24735a', h: 1.75 },
  white: { wall: '#ffffff', arch: '#3f93cc', cap: '#74cdb8', h: 1.9, oval: true, foot: '#2c302f' }, school: { wall: '#e9e6df', arch: '#d4d2cc', cap: '#8e2f3c', rail: '#7a3b42', h: 1.8 }, stone: { wall: '#ffffff', cap: '#c9b48e', h: 2, cell: 'stone' }, plain: { wall: '#cfc9bb', cap: '#bdb6a6', h: 2.3 },
};
function fence(line, kind, W, F, clear, mur = { n: 0 }) {
  const S = WALLS[kind], T = .26;
  for (let i = 0; i + 3 < line.length; i += 2) {
    const f = new Face(W, F, line[i], line[i + 1], line[i + 2], line[i + 3], 0), n = max(1, round(f.L / 4)), M = f.L / n; let from = null;
    const shut = to => { if (from !== null && to > from) { const c = (u, d) => { const p = f.at(u, 0, d); return [p[0], p[2]]; }; boxes.push([...c(from, .15), ...c(to, .15), ...c(to, -.15), ...c(from, -.15)]); } from = null; };
    for (let k = 0; k < n; k++) {
      const a = k * M, b = a + M, ok = [0, .25, .5, .75, 1].every(t => { const p = f.at(a + M * t, 0, 0); return clear(p[0], p[2], .5); }), p = f.at((a + b) / 2, 0, 0), e0 = f.at(a, 0, 0), e1 = f.at(b, 0, 0), y = max(land(e0[0], e0[2]), land(e1[0], e1[2])); f.Y = y;
      if (!ok) { shut(a); continue; } from ??= a; const cell = S.cell ? CELL[S.cell] : kind === 'ochre' || kind === 'plain' ? CELL.stain2 : S.foot ? CELL.plain : CELL.plaster;
      for (const s of [1, -1]) { const g = s > 0 ? f : new Face(W, F, e1[0], e1[2], e0[0], e0[2], y), u = s > 0 ? a : 0, d = s > 0 ? T / 2 : T / 2;
        if (kind === 'mural' && s > 0) { const c = SIGN.mural, q = mur.n++ % 6; f.fine(a, b, -.05, S.h, d + .01, [c[0] + (c[2] - c[0]) * q / 6, c[1], c[0] + (c[2] - c[0]) * (q + 1) / 6, c[3]], '#ffffff', 1); }
        g.wall(u, u + M, -1.2, S.h, d - .02, cell, S.wall, 0, s > 0 ? 1 : .9, .85);
        if (S.foot) g.wall(u, u + M, -1.2, .3, d + .03, CELL.plain, S.foot);
        if (S.arch) { const x0 = u + .75, x1 = u + M - .22, m = 6, y0 = S.oval ? .5 : .12, y1 = S.h - .3; if (S.oval) { for (const h of [.35, .85]) g.wall(u + .28, u + .52, h, h + .42, d + .015, CELL.plain, S.arch); } else { for (let j = 0; j < m; j++) { const v = t => y1 - (2 * t - 1) ** 2 * .42, s0 = j / m, s1 = (j + 1) / m, w = x1 - x0; W.free([g.at(x0 + s0 * w, y0, d + .01), g.at(x0 + s1 * w, y0, d + .01), g.at(x0 + s1 * w, v(s1), d + .01), g.at(x0 + s0 * w, v(s0), d + .01)], CELL.plaster, S.arch); } for (const h of [.16, .72, 1.28]) g.wall(u + .36, u + .6, h, h + .42, d + .01, CELL.plain, S.arch); } }
      }
      f.box(a, b, S.h, S.h + .13, -T / 2 - .06, T / 2 + .06, S.cap, CELL.plain, 'lr'); f.box(a - .17, a + .17, -1, S.h + .2, -.2, .2, S.wall, CELL.plain, 'b'); if (S.rail) f.fine(a, b, S.h + .1, S.h + 1, 0, CELL.rail, S.rail);
    }
    shut(f.L);
  }
}
const pillar = (W, x, z, w, h, col, ball) => { const y = land(x, z), f = new Face(W, W, x - w / 2, z, x + w / 2, z, y); f.box(0, w, -.5, h, -w / 2, w / 2, col, CELL.plaster, 'b'); f.box(-.1, w + .1, h, h + .16, -w / 2 - .1, w / 2 + .1, col); if (ball) for (let i = 0; i < 6; i++) { const a = i * PI / 3, b = a + PI / 3, R = .22, q = (t, u) => [x + cos(t) * R * u, y + h + .4, z + sin(t) * R * u]; W.free([q(b, 1), q(a, 1), [x, y + h + .62, z], [x, y + h + .62, z]], CELL.plain, '#ffffff', .8); W.free([q(a, 1), q(b, 1), [x, y + h + .16, z], [x, y + h + .16, z]], CELL.plain, '#ffffff', .8); } posts.push(x, z, w / 2); };
const parasol = (F, x, z, R, h, c1, c2) => { const y = land(x, z); for (let i = 0; i < 8; i++) { const a = i * PI / 4, b = a + PI / 4; F.free([[x + cos(b) * R, y + h, z + sin(b) * R], [x + cos(a) * R, y + h, z + sin(a) * R], [x, y + h + R * .42, z], [x, y + h + R * .42, z]], CELL.plain, i & 1 ? c1 : c2, 1); } F.free([[x - .03, y, z], [x + .03, y, z], [x + .03, y + h + .3, z], [x - .03, y + h + .3, z]], CELL.plain, '#bbbbbb', 1); };

function gates(W, F) {
  // Tiểu khu 2, 25A Lê Hồng Phong: granite plaque in a white wall, pillars with globes, flags
  { const x = -223.6, z = -2325.2, t = [.8, .6], a = [x - t[0] * 15, z - t[1] * 15 ], b = [x - t[0] * 3.5, z - t[1] * 3.5]; const f = new Face(W, F, a[0], a[1], b[0], b[1], land(...b)); f.box(0, 11.5, -1, 2.1, -.25, .25, '#f0f0ed', CELL.plain, 'b'); f.fine(2.2, 9.4, .25, 1.95, .29, SIGN.gate2, '#ffffff', 1); for (const u of [.4, 1, 1.6, 10, 10.6]) f.box(u, u + .3, 0, 1.95, .25, .33, '#e2e2de', CELL.plain, 'b'); boxes.push([a[0], a[1], b[0], b[1], b[0] - t[1] * .5, b[1] + t[0] * .5, a[0] - t[1] * .5, a[1] + t[0] * .5]); pillar(W, b[0] + t[0] * .5, b[1] + t[1] * .5, .6, 2.6, '#f0f0ed', true); pillar(W, x + t[0] * 4.4, z + t[1] * 4.4, .6, 2.6, '#f0f0ed', true); flags(F, b[0], b[1], t[0], t[1], 3.4); }
  // Tiểu khu 1, Nguyễn Thái Học: guard house, white iron gate, stone walls beside it (the walls come with fence)
  { const g = [-316.5, -2589], t = [.59, -.81]; const f = new Face(W, F, g[0] + t[0] * 10.6, g[1] + t[1] * 10.6, g[0] + t[0] * 4.6, g[1] + t[1] * 4.6, land(g[0] + t[0] * 7, g[1] + t[1] * 7) + .1); f.box(0, 6, -.5, 3, -4.4, 0, '#f4f4f1', CELL.plaster, 'b'); f.box(-1.6, 6.5, 3, 3.45, -4.8, .9, '#f4f4f1'); f.wall(1.8, 3.4, 0, 2.3, .04, CELL.win2, '#ffffff', .9); f.fine(.5, 1.2, 1.2, 1.9, .06, SIGN.blue, '#ffffff', 1); const c = (u, d) => { const p = f.at(u, 0, d); return [p[0], p[2]]; }; boxes.push([...c(0, 0), ...c(6, 0), ...c(6, -4.4), ...c(0, -4.4)]);
    const gate = new Face(W, F, g[0] - t[0] * 9.4, g[1] - t[1] * 9.4, g[0] - t[0] * 3.6, g[1] - t[1] * 3.6, land(...g)); gate.fine(0, 5.8, 0, 1.9, 0, CELL.rail, '#f2f2ee'); pillar(W, g[0] + t[0] * 3.9, g[1] + t[1] * 3.9, .5, 2.2, '#e6c06a'); pillar(W, g[0] - t[0] * 3.5, g[1] - t[1] * 3.5, .5, 2.2, '#e6c06a'); flags(F, ...c(3, -1), t[0], t[1], 4.2); }
  // side gate beside A9: grey pillars, notice in three languages, barrier
  { const p = [-55.5, -2580], t = [.82, .57]; for (const k of [-3.9, 3.9]) pillar(W, p[0] + t[0] * k, p[1] + t[1] * k, .7, 2.7, '#cfd0ca'); const f = new Face(W, F, p[0] - t[0] * 4.4, p[1] - t[1] * 4.4, p[0] - t[0] * 8.6, p[1] - t[1] * 8.6, land(...p)); f.fine(0, 4.2, .1, 2, 0, CELL.barsV, '#8b8f90', 0); f.fine(1, 2.8, 1, 2, .1, SIGN.notice, '#ffffff', 1); }
  // red and white mast
  { const x = -236, z = -2556, y = land(x, z), H = 38, R = k => 1.15 - .8 * k / H; for (let k = 0; k < H; k += 2.4) for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .6, b = a + PI / 2, c = floor(k / 7.2) & 1 ? '#f1f1ee' : '#b8322f', at = (t, h) => [x + cos(t) * R(h), y + h, z + sin(t) * R(h)]; F.free([at(b, k), at(a, k), at(a, min(k + 2.4, H)), at(b, min(k + 2.4, H))], CELL.mast, c, 0); } for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .6; F.free([[x + cos(a) * 1.6, y + 27, z + sin(a) * 1.6], [x + cos(a + PI / 2) * 1.6, y + 27, z + sin(a + PI / 2) * 1.6], [x + cos(a + PI / 2) * 1.6, y + 28, z + sin(a + PI / 2) * 1.6], [x + cos(a) * 1.6, y + 28, z + sin(a) * 1.6]], CELL.rail, '#b8322f', 0); } F.free([[x - .05, y + H, z], [x + .05, y + H, z], [x + .02, y + H + 6, z], [x - .02, y + H + 6, z]], CELL.plain, '#c9c9c4', 1); posts.push(x, z, 1.2); }
}
function play([x, z], W, F, r) {                          // green roofed tower with slides on sand, low wall of pale stone round it
  const y = land(x, z), S = 4.6, b = (a, c, y0, y1, d0, d1, col, cell) => new Face(W, F, x + a, z, x + c, z, y).box(0, c - a, y0, y1, d0, d1, col, cell); ground(W, [x - S, z - S, x - S, z + S, x + S, z + S, x + S, z - S], 0, .06, CELL.plaster, '#cfa978');
  for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { b(a * 1.1 - .06, a * 1.1 + .06, 0, 3.1, c * 1.1 - .06, c * 1.1 + .06, '#22302a'); posts.push(x + a * 1.1, z + c * 1.1, .15); } b(-1.1, 1.1, 1.1, 1.22, -1.1, 1.1, '#2a4a38'); b(-1.1, 1.1, 0, 1.05, -1.12, -1.05, '#c9b083'); b(-1.1, 1.1, 1.2, 2, 1.05, 1.12, '#1f7a4a');
  for (let i = 0; i < 6; i++) { const a = i * PI / 3, c = a + PI / 3, q = (t, R, h) => [x + cos(t) * R, y + h, z + sin(t) * R]; W.free([q(c, 1.95, 3), q(a, 1.95, 3), q(a, .7, 4), q(c, .7, 4)], CELL.tile, '#33c55c'); W.free([q(c, .7, 4), q(a, .7, 4), q(a, .1, 5.2), q(c, .1, 5.2)], CELL.tile, '#33c55c'); }
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const h = k => 1.2 * (1 - k / 5) ** 1.3 + .12, u = k => 1.1 + k * .62, p = (k, d) => [x + s * u(k), y + h(k), z + d]; F.free([p(i, -.3), p(i + 1, -.3), p(i + 1, .3), p(i, .3)], CELL.plain, '#2fae55', 1); for (const d of [-.3, .3]) F.free([p(i, d), p(i + 1, d), [x + s * u(i + 1), y + h(i + 1) + .25, z + d], [x + s * u(i), y + h(i) + .25, z + d]], CELL.plain, '#249048', 1); }
  for (const s of [-1, 1]) new Face(W, F, x - S, z + s * S, x + S, z + s * S, y).box(0, S * 2, -.4, .5, -.2, .2, '#ddd2b8', CELL.stain); posts.push(x - 1.9, z, .4, x + 1.9, z, .4);
}
function low({ kind, ring }, n, W, F, traffic) {
  const r = seq(n * 311 + 5), p = [0, 2, 4, 6].map(i => [ring[i], ring[i + 1]]), y = max(...p.map(q => land(...q))), faces = p.map((a, i) => new Face(W, F, ...a, ...p[(i + 1) % 4], y)), long = faces.reduce((a, f) => f.L > a.L ? f : a), B = faces.find(f => f.L !== long.L && f !== long && Math.abs(f.nx * long.nx + f.nz * long.nz) < .5).L;
  const gabled = (h, rise, over, col, bays) => { for (let b = 0; b < bays; b++) { const d0 = -B * b / bays + (b ? 0 : over), d1 = -B * (b + 1) / bays - (b === bays - 1 ? over : 0), dm = (d0 + d1) / 2, m = max(1, round(long.L / 5)), u = k => -over + (long.L + 2 * over) * k / m; for (let k = 0; k < m; k++) for (const [a, c, q] of [[d0, dm, 0], [dm, d1, 1]]) { const lo = q ? h + rise : h, hi = q ? h : h + rise, t = ['#8d9695', '#a3a49e', '#7f8c93', '#a08c7c'][floor(r() * 4)], v = [long.at(u(k), lo, a), long.at(u(k + 1), lo, a), long.at(u(k + 1), hi, c), long.at(u(k), hi, c)]; W.free(v, CELL.roof, r() < .8 ? col : t); W.free([v[1], v[0], v[3], v[2]], CELL.roof, '#6d7070', 0, .7); } } };
  if (kind === 'shed') {
    gabled(2.9, 1.1, .8, '#8c9596', B > 16 ? 2 : 1);
    for (const f of faces) { const m = max(2, round(f.L / 3.4)); for (let i = 0; i < m; i++) f.box(i * f.L / m, i * f.L / m + .18, -1, 3, -.18, 0, '#e6dfcd', CELL.plain, 'tb'); if (f !== long) f.box(0, f.L, -1, .7, -.15, 0, '#d9b774', CELL.stain, 'b'); if (f !== long) f.fine(0, f.L, .7, 2.2, -.08, CELL.link, '#5d7f72'); }
    if (traffic) for (let d = 2.2; d < B - 1.5; d += 3.1) for (let u = .8; u < long.L - .8; u += .74 + r() * .25) { if (r() < .16) continue; const q = long.at(u, 0, -d); scooter(F, q[0], q[2], Math.atan2(long.nz, long.nx) + (r() - .5) * .2, r); }
  } else if (kind === 'hall') {
    gabled(4.1, 1.3, .6, '#8f9a9b', max(1, round(B / 9))); const cloth = ['#3d6fb0', '#d9d7cf', '#c2473c', '#3f8f63', '#d8a634'];
    for (const f of faces) { const m = max(2, round(f.L / 3.3)), M = f.L / m; for (let i = 0; i < m; i++) { const a = i * M; f.box(a, a + .2, -1, 4.1, -.2, 0, '#cfcabd', CELL.plain, 'tb'); const k = r(); if (k < .22) f.wall(a + .2, a + M, 0, 3, -.08, CELL.shutter, ['#5b8fa8', '#8e9a98', '#4f8f78'][floor(r() * 3)]); else { f.wall(a + .2, a + M, 0, 3.4, -1.9, CELL.goods, '#ffffff', .6, .75); f.box(a + .35, a + M - .15, -.4, .8, -1, .35, ['#b9b4a6', '#7fa3b5', '#c9b48e'][floor(r() * 3)], CELL.plain, 'b'); f.F.free([f.at(a + .35, .82, .35), f.at(a + M - .15, .82, .35), f.at(a + M - .15, .98, -1), f.at(a + .35, .98, -1)], CELL.fruit, '#ffffff', 1);
          const c = cloth[floor(r() * 5)]; f.F.free([f.at(a + .1, 2.25, 1.7), f.at(a + M, 2.25, 1.7), f.at(a + M, 2.95, 0), f.at(a + .1, 2.95, 0)], CELL.stripe, c, 1); } f.wall(a, a + M, 3, 4.1, -.05, CELL.plaster, '#ddd6c4', 0, .95); } }
  } else {
    // the shops at Số 2 Pasteur: yellow parapet, dark red band, boards, green and striped blinds, parasols
    const boards = ['nga', 'juice', 'tuyet', 'ngoc', 'fruit', 'tata']; let b = 0; W.quad(p.map(q => [q[0], y + 4, q[1]]), 0, 1, 0, CELL.plaster, '#a8a59c');
    for (const f of faces) { f.wall(0, f.L, -1, 2.7, -.02, CELL.plaster, '#a94a45'); f.wall(0, f.L, 2.7, 3.35, 0, CELL.plaster, '#96363a'); f.wall(0, f.L, 3.35, 4.3, 0, CELL.stain, '#ddd08f'); f.box(0, f.L, 4.3, 4.42, -.2, .12, '#8a3338', CELL.plain, 'lr'); const m = max(2, round(f.L / 3.9)), M = f.L / m, front = f.nx > .3 || f.nz > .3;
      for (let i = 0; i < m; i++) { const a = i * M; f.box(a - .1, a + .15, -1, 2.7, 0, .12, '#8a3338', CELL.plain, 'tb'); if (!front) { f.wall(a + .8, a + 2, 1, 2.2, .02, CELL.win2, '#ffffff', .5); continue; } f.wall(a + .3, a + M - .2, 0, 2.5, .02, i % 3 === 1 ? CELL.shutter : CELL.win2, i % 3 === 1 ? '#8fa39c' : '#ffffff', i % 3 === 1 ? 0 : 1, .8); f.box(a + .5, a + M * .55, -1, 1.05, 0, .55, '#b9ac90', CELL.plain, 'b'); f.fine(a + M * .6, a + M - .3, 0, 1.7, .35, CELL.goods, '#c9c4b8', 1); if (b < boards.length) f.fine(a + .25, a + M - .2, 2.75, 4.05, .1, SIGN[boards[b++]], '#ffffff', 1);
        f.F.free([f.at(a + .05, 2.2, 2.2), f.at(a + M, 2.2, 2.2), f.at(a + M, 2.85, .1), f.at(a + .05, 2.85, .1)], CELL.stripe, i & 1 ? '#3c9a84' : '#d8d3c6', 1); f.fine(a + .05, a + M, 1.85, 2.2, 2.2, CELL.plain, i & 1 ? '#2f7f6e' : '#e4e0d6', 1); f.fine(a + .5, a + 1.6, 1.05, 1.55, .5, CELL.goods, '#d4cfc4', 1); const q = f.at(a + M * .5, 0, 3.1); parasol(F, q[0], q[2], 1.35, 2.05, i & 1 ? '#7e2436' : '#2f6b4d', i & 1 ? '#a9a49a' : '#3a7a59'); posts.push(q[0], q[2], .1); } }
  }
}

onmessage = ({ data: { grid, h, roads, houses, small, traffic } }) => {
  paint(small ? 1024 : 2048).then(map => postMessage({ map }, [map])); land = makeHeight(grid, h); const near = roads.filter(([, w]) => w >= 3);
  const own = [...SLABS, ...LOW].map(s => s.ring), solid = [...own, ...houses.filter(r => !replaced(r))], cells = new Map(); for (const r of solid) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < r.length; i += 2) { a = min(a, r[i]); b = max(b, r[i]); c = min(c, r[i + 1]); d = max(d, r[i + 1]); } for (let i = floor((a - 2) / 24); i <= (b + 2) / 24; i++) for (let j = floor((c - 2) / 24); j <= (d + 2) / 24; j++) { const k = i * 4096 + j; cells.has(k) ? cells.get(k).push(r) : cells.set(k, [r]); } }
  const built = (x, z) => (cells.get(floor(x / 24) * 4096 + floor(z / 24)) ?? []).some(r => inside(r, x, z)), onRoad = (x, z, g) => near.some(([, w, p]) => { for (let i = 0; i + 3 < p.length; i += 2) { const ex = p[i + 2] - p[i], ez = p[i + 3] - p[i + 1], t = min(max(((x - p[i]) * ex + (z - p[i + 1]) * ez) / (ex * ex + ez * ez || 1), 0), 1); if (hypot(x - p[i] - ex * t, z - p[i + 1] - ez * t) < w / 2 + g) return true; } return false; });
  const clear = (x, z, g) => !built(x, z) && !onRoad(x, z, g);
  const groups = new Map(), bag = (x, z) => { const k = `${floor((x + 40) / 190)},${floor((z + 2610) / 190)}`; if (!groups.has(k)) groups.set(k, { W: new Bag(), F: new Bag() }); return groups.get(k); }, mid = r => { let x = 0, z = 0, n = r.length / 2; for (let i = 0; i < n; i++) { x += r[i * 2] / n; z += r[i * 2 + 1] / n; } return [x, z]; };
  const send = (k, g) => { const W = g.W.done(), F = g.F.done(); postMessage({ k, W, F }, [W, F].flatMap(m => [m.P.buffer, m.N.buffer, m.T.buffer, m.C.buffer])); };
  SLABS.forEach((s, n) => { const g = bag(...mid(s.ring)); slab(s, n, g.W, g.F); }); LOW.forEach((s, n) => { const g = bag(...mid(s.ring)); low(s, n, g.W, g.F, traffic); });
  for (const c of COURTS) { const g = bag(...mid(c.ring)); court(c, g.W, g.F, (x, z) => clear(x, z, -.5)); } const r = seq(99); for (let q of PLAY) { const [a, b] = q; for (let i = 0; i < 90; i++) { const x = a + cos(i * 2.4) * i * .2, z = b + sin(i * 2.4) * i * .2; if ([[-5, -5], [5, -5], [-5, 5], [5, 5], [0, 0], [0, 5], [5, 0], [0, -5], [-5, 0]].every(([u, v]) => clear(x + u, z + v, 1.8))) { q = [x, z]; break; } } const g = bag(...q); play(q, g.W, g.F, r); }
  const side = (a, b, o, kind) => { const L = hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L * o, nz = (b[0] - a[0]) / L * o; return [[a[0] + nx, a[1] + nz, b[0] + nx, b[1] + nz], kind]; }, mur = { n: 0 };
  const lines = [[[-327, -2577.5, -399.1, -2478.2, -396.2, -2458.8], 'mural'], [[-331, -2571.9, -303, -2609.9], 'stone'], [[-220.8, -2722.7, -303, -2609.9], 'mural'], [[-219, -2725, -148, -2822.5, -140, -2834], 'school'],
    [[-113.5, -2245.9, -396.2, -2458.8], 'white'], [[-55, -2241.1, -113.5, -2245.9], 'white'], [[160.3, -2853.6, 298, -2737.2], 'white'], [[298, -2737.2, 260.8, -2684.2, 293.5, -2638, 187.5, -2486.7, 151.4, -2514.2, -55, -2241.1], 'plain'], [[-103.5, -2886.5, -23.3, -2995.1, -8, -2995.5, 99, -2905], 'plain'],
    side([-221, -2723], [-114, -2645], 6.4, 'green'), side([-114, -2645], [-43, -2594], 6.4, 'ochre'), side([-43, -2594], [-114, -2645], 6.4, 'ochre'), side([-114, -2645], [-221, -2723], 6.4, 'school')];
  for (const [l, kind] of lines) for (let i = 0; i + 3 < l.length; i += 2) { const n = max(1, round(hypot(l[i + 2] - l[i], l[i + 3] - l[i + 1]) / 60)); for (let k = 0; k < n; k++) { const q = t => [l[i] + (l[i + 2] - l[i]) * t, l[i + 1] + (l[i + 3] - l[i + 1]) * t], a = q(k / n), b = q((k + 1) / n), g = bag((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); fence([...a, ...b], kind, g.W, g.F, clear, mur); } }
  { const g = bag(-229, -2325); gates(g.W, g.F); }
  if (traffic) for (const [x, , z, nx, nz] of doors) { const g = bag(x, z), k = floor(r() * 6); for (let i = 0; i < k; i++) { const a = x - nz * (2.4 + i * .8), b = z + nx * (2.4 + i * .8); if (clear(a, b, 1.2)) { scooter(g.F, a, b, Math.atan2(nz, nx) + (r() - .5) * .3, r); posts.push(a, b, .4); } } }
  // hedges, lamp posts with the two flags along the lanes
  for (const [, w, p] of roads) if (w >= 5 && w < 7) for (let i = 0; i + 3 < p.length; i += 2) { const L = hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1]), tx = (p[i + 2] - p[i]) / L, tz = (p[i + 3] - p[i + 1]) / L; if (!inEstate((p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2)) continue;
    for (const s of [-1, 1]) for (let u = 4; u < L - 4; u += 5) { const o = w / 2 + 3.4, x = p[i] + tx * u - tz * s * o, z = p[i + 1] + tz * u + tx * s * o; if (r() < .3 || !clear(x, z, 1.6) || !clear(x + tx * 4, z + tz * 4, 1.6) || !inEstate(x, z)) continue; const g = bag(x, z), f = new Face(g.W, g.F, x, z, x + tx * 4.4, z + tz * 4.4, land(x, z)); f.box(0, 4.4, -.3, .55, -.35, .35, '#ffffff', CELL.hedge, 'lrtb'); new Face(g.W, g.F, x + tx * 4.4, z + tz * 4.4, x, z, f.Y).wall(0, 4.4, -.3, .55, .35, CELL.hedge, '#ffffff'); f.side(0, -.3, .55, -.35, .35, -1, CELL.hedge, '#ffffff'); f.side(4.4, -.3, .55, -.35, .35, 1, CELL.hedge, '#ffffff'); f.flat(0, 4.4, .55, -.35, .35, 1, '#ffffff', 1, CELL.hedge); posts.push(x + tx, z + tz, .4, x + tx * 3.2, z + tz * 3.2, .4); }
    for (let u = 16; u < L - 8; u += 34) { const o = w / 2 + .55, x = p[i] + tx * u - tz * o, z = p[i + 1] + tz * u + tx * o; if (!inEstate(x, z) || built(x, z)) continue; const g = bag(x, z); lamp(g.W, x, z, tz, -tx); flags(g.F, x, z, tx, tz, 5.2); } }
  // the front of the market on Nguyễn Tri Phương
  { const g = bag(322, -2716), f = new Face(g.W, g.F, 352, -2696.5, 309, -2731.5, land(330, -2714)); const y = 4.2; for (const u of [16, 25]) { const q = f.at(u, 0, 0); pillar(g.W, q[0], q[2], .45, y, '#c9b48e'); } f.fine(15.6, 25.6, y - .2, y + 1.3, .1, SIGN.market, '#ffffff', 1);
    for (let u = 1; u < 42; u += 2.7) { if (u > 14.5 && u < 25) continue; const q = f.at(u, 0, r() * .9); if (!clear(q[0], q[2], 1.2)) continue; const c = [['#c23b36', '#e9e4d8'], ['#2f62a8', '#e9e4d8'], ['#2f8a57', '#d9c948'], ['#d8842c', '#e9e4d8']][floor(r() * 4)]; parasol(g.F, q[0], q[2], 1.45, 2.1, ...c); const s = new Face(g.W, g.F, q[0] - .9, q[2], q[0] + .9, q[2], land(q[0], q[2])); s.box(0, 1.8, 0, .7, -.5, .5, '#a8a08c', CELL.plain, 'b'); s.F.free([s.at(0, .72, .5), s.at(1.8, .72, .5), s.at(1.8, .85, -.5), s.at(0, .85, -.5)], CELL.fruit, '#ffffff', 1); posts.push(q[0], q[2], .9); } }
  for (const [k, g] of groups) send(k, g); postMessage({ end: true, boxes, posts: new Float32Array(posts) });
};
