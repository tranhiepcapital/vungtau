// Shell of every building for the far view, as plain arrays, so that a worker can make it: walls down to the ground, roofs, parapets, stair heads and sheet-metal sheds on the terraces.
import { drawQuay } from './quay.js';
import { ShapeUtils } from 'three/src/extras/ShapeUtils.js';
import { ih, rn, TON, CLAY, SLAB as SLAB_, TUBE, LOW, VILLA, SHED, PUBLIC, BLANK, FRONT, SPARSE, R_FLAT, R_TON, R_TILE, unitSeed } from './facadePlan.js';

const hex = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const TONS = TON.map(hex), CLAYS = CLAY.map(hex), SLAB = SLAB_.map(hex);

// A paint in 16 bits, spread over the unused ones: its high half in the flags of the wall, its low half beside the colour. The shader puts it together.
const five = c => { const [r, g, b] = hex(c); return Math.round(r / 255 * 31) << 11 | Math.round(g / 255 * 63) << 5 | Math.round(b / 255 * 31) || 1; };

class Shell {
  constructor(n = 4096) { this.n = 0; this.cap = n; this.i = []; this.late = []; this.make(n); }
  make(n) {
    const old = this.pos ? [this.pos, this.nor, this.col, this.w, this.inf] : null;
    this.pos = new Float32Array(n * 3); this.nor = new Int8Array(n * 4); this.col = new Uint8Array(n * 4); this.w = new Float32Array(n * 4); this.inf = new Uint16Array(n * 4);
    old?.forEach((a, k) => [this.pos, this.nor, this.col, this.w, this.inf][k].set(a)); this.cap = n;
  }
  v(x, y, z, nx, ny, nz, c, a, b, L, H, i0, i1, i2, i3) {
    if (this.n === this.cap) this.make(this.cap * 2);
    const k = this.n++, q = k * 4; this.pos[k * 3] = x; this.pos[k * 3 + 1] = y; this.pos[k * 3 + 2] = z;
    this.nor[q] = nx * 127; this.nor[q + 1] = ny * 127; this.nor[q + 2] = nz * 127;
    this.col[q] = c[0]; this.col[q + 1] = c[1]; this.col[q + 2] = c[2]; this.col[q + 3] = c[3] ?? 0;
    this.w[q] = a; this.w[q + 1] = b; this.w[q + 2] = L; this.w[q + 3] = H; this.inf[q] = i0; this.inf[q + 1] = i1; this.inf[q + 2] = i2; this.inf[q + 3] = i3;
    return k;
  }
  // vertical wall from a to b, y0..y1, with y measured from `ground`
  wall(a, b, y0, y1, ground, H, seed, bits, units, n, gf, late = false, c = [0, 0, 0], paint) {     // c: ground floor of one frontage: sign colours + 1, goods, what; paint: as photographed
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || .01, nx = -dz / L, nz = dx / L, p = paint ? five(paint) : 0, I = [seed, bits | p >> 8 << 7, units | n << 8, Math.round(gf * 100) | (this.central ? 32768 : 0)], f = y0 - ground, t = y1 - ground; c = [...c, p & 255];
    const k = this.v(a[0], y0, a[1], nx, 0, nz, c, 0, f, L, H, ...I); this.v(b[0], y0, b[1], nx, 0, nz, c, L, f, L, H, ...I);
    this.v(b[0], y1, b[1], nx, 0, nz, c, L, t, L, H, ...I); this.v(a[0], y1, a[1], nx, 0, nz, c, 0, t, L, H, ...I);
    (late ? this.late : this.i).push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  // roof plane through 3 or 4 points [x, y, z]; u runs along the first edge, v up the slope
  plane(p, color, layer, seed, down = false, panel = 0) {
    const [a, b, c] = p; let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2]; const l = Math.hypot(ux, uy, uz) || 1; ux /= l; uy /= l; uz /= l;
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const m = (Math.hypot(nx, ny, nz) || 1);
    nx /= m; ny /= m; nz /= m; const flip = (ny < -1e-9) !== down; if (flip) { nx = -nx; ny = -ny; nz = -nz; }
    let sx = ny * uz - nz * uy, sy = nz * ux - nx * uz, sz = nx * uy - ny * ux; if (sy < -1e-6) { sx = -sx; sy = -sy; sz = -sz; }
    const k = this.n;
    for (const q of p) { const dx = q[0] - a[0], dy = q[1] - a[1], dz = q[2] - a[2]; this.v(q[0], q[1], q[2], nx, ny, nz, color, dx * ux + dy * uy + dz * uz, dx * sx + dy * sy + dz * sz, 0, 0, seed, 32768, layer, panel); }
    for (let i = 1; i + 1 < p.length; i++) flip ? this.i.push(k, k + i + 1, k + i) : this.i.push(k, k + i, k + i + 1);
  }
  arrays() {                                              // plain arrays: made in a worker, handed over without copying
    const n = this.n; let lo = 1e9, hi = -1e9; for (let i = 1; i < n * 3; i += 3) { lo = Math.min(lo, this.pos[i]); hi = Math.max(hi, this.pos[i]); }
    return { n, lo, hi, pos: this.pos.slice(0, n * 3), nor: this.nor.slice(0, n * 4), col: this.col.slice(0, n * 4), w: this.w.slice(0, n * 4), inf: this.inf.slice(0, n * 4),
      shadow: this.i.length, index: new (n > 65535 ? Uint32Array : Uint16Array)(this.i.concat(this.late)) };       // inner faces of parapets come last: shadows skip them
  }
}

const mix = (a, b, t) => a + (b - a) * t;
// Point on a four-sided roof: u along the front wall, v from the street to the back.
export function onRoof(b, u, v) {
  const p = b.p, f = b.front, A = p[f], B = p[(f + 1) % 4], C = p[(f + 2) % 4], D = p[(f + 3) % 4];
  return [mix(mix(A[0], B[0], u), mix(D[0], C[0], u), v), mix(mix(A[1], B[1], u), mix(D[1], C[1], u), v)];
}
// What stands on a flat roof of one house: the same answer for the shell and for tanks and plants near the eye.
export function terrace(b, us) {
  if (b.caps) return { kind: b.deck };
  const r = rn(us, 30), W = b.walls[b.front].len / b.units, Z = b.area / b.walls[b.front].len;
  if (b.deck === 'bare' || b.p.length !== 4 || Z < 5 || W < 2.6) return { kind: 'bare' };
  if (!b.deck && b.tall && b.area > 250) return { kind: 'crown', y: 2.6 + 2 * rn(us, 33) };
  if (r < .4) return { kind: 'stair', v0: .55 + .2 * rn(us, 34), v1: Math.min(.97, .55 + .2 * rn(us, 34) + 3.6 / Z), u1: W > 5 ? .55 : .96, y: 2.3 };
  if (r < .68) return { kind: 'shed', v0: rn(us, 35) < .5 ? .02 : .35, v1: .98, y: 2.2 + .5 * rn(us, 36) };
  return { kind: r < .88 ? 'sheet' : 'bare' };
}

// Limit the front bay to the first return of the footprint inside its width.
// Clip every edge, including interior notches. Try a narrower bay on oblique lots.
export function frontBay(b, j, width) {
  const w = b.walls[b.front], x0 = j * width;
  const local = ([x, z]) => [(x - w.a[0]) * w.tx + (z - w.a[1]) * w.tz - x0, (w.a[0] - x) * w.nx + (w.a[1] - z) * w.nz];
  const target = Math.min(6, width * 1.12);
  let best = 0, bay;
  for (const cut of [.01, .07, .16, .24]) {
    const l = width * cut, r = width - l;
    let depth = target;
    for (const e of b.walls) if (e !== w) {
      let [a, y] = local(e.a), [c, z] = local(e.e);
      if (c < a) { [a, c] = [c, a]; [y, z] = [z, y]; }
      if (a > r || c < l || Math.max(y, z) < 0) continue;
      const slope = (z - y) / (c - a || 1);
      const low = y + Math.max(0, l - a) * slope, high = z - Math.max(0, c - r) * slope;
      if (Math.max(low, high) >= 0) depth = Math.min(depth, low, high);
    }
    if ((r - l) * depth > best) { best = (r - l) * depth; bay = { l: x0 + l, r: x0 + r, depth }; }
    if (depth >= target * .8) break;
  }
  return bay;
}

function frontRoofs(S, b, top) {
  const w = b.walls[b.front], width = w.len / b.units;
  const at = (x, d, h = 0) => [w.a[0] + w.tx * x - w.nx * d, top + h, w.a[1] + w.tz * x - w.nz * d];
  b.caps.forEach(({ kind, seed, tint, rise }, j) => {
    if (kind === 1) return;
    const bay = frontBay(b, j, width);
    if (!bay || bay.depth < .1) return;
    const { l, r, depth: d } = bay, mid = (l + r) / 2;
    const a = at(l, 0), c = at(r, 0), e = at(r, d), f = at(l, d);
    if (kind === 2 || kind === 3) {
      const hip = kind === 3, h = rise * (r - l) / width, t = hip ? Math.min(d * .38, h * .92) : 0;
      const u = at(mid, t, h), v = at(mid, d - t, h), color = CLAYS[tint];
      S.plane([a, f, v, u], color, 3, seed); S.plane([e, c, u, v], color, 3, seed);
      if (hip) { S.plane([a, c, u], color, 3, seed); S.plane([e, f, v], color, 3, seed); }
      else {
        const paint = hex(w.paints?.[j] ?? '#eee5d6');
        S.plane([a, c, u], paint, 5, seed); S.plane([e, f, v], paint, 5, seed);
      }
    } else if (kind === 4) {
      const h = Math.min(.52, d * .15), u = at(l, 0, h), v = at(r, 0, h);
      S.plane([u, v, e, f], TONS[tint], 7, seed);
      S.plane([a, c, v, u], TONS[tint], 7, seed);
      S.plane([a, u, f], SLAB[2], 5, seed); S.plane([c, e, v], SLAB[2], 5, seed);
    } else {
      const h = 1.82, q = [at(l, 0, h), at(r, 0, h), at(r, d, h + .42), at(l, d, h + .42)];
      S.plane(q, TONS[tint], 7, seed); S.plane(q, TONS[2], 7, seed, true);
      for (const x of [l, r - .09]) for (const z of [0, d - .09]) {
        const y = h + .42 * z / d;
        const post = [at(x, z), at(x + .09, z), at(x + .09, z, y), at(x, z, y)];
        S.plane(post, TONS[9], 5, seed); S.plane(post, TONS[9], 5, seed, true);
      }
    }
  });
}

function roofs(S, b) {
  const { p, seed, hi, h, walls } = b, m = p.length, top = hi + h, quad = m === 4, n = quad ? b.units : 1, at = (u, v, y) => { const q = onRoof(b, u, v); return [q[0], y, q[1]]; };
  const wide = walls[b.front].len / n, deep = b.area / walls[b.front].len;
  if (b.caps) frontRoofs(S, b, top);
  if (b.caps && quad) {
    const metal = b.caps.every(c => c.kind === 4);
    const color = metal ? TONS[b.caps[0].tint] : SLAB[Math.floor(rn(seed, 43) * SLAB.length)];
    S.plane([at(0, 0, top), at(1, 0, top), at(1, 1, top), at(0, 1, top)], color, metal ? 7 : 5, seed);
    return;
  }
  if (quad && (b.roof === R_TON || b.roof === R_TILE)) {
    const tile = b.roof === R_TILE;
    for (let j = 0; j < n; j++) {
      const us = n > 1 ? ih(seed, j) & 65535 : seed, u0 = j / n, u1 = (j + 1) / n, um = (u0 + u1) / 2, color = tile ? CLAYS[Math.floor(rn(us, 40) * CLAYS.length)] : TONS[Math.floor(rn(us, 40) * TONS.length)];
      const layer = tile ? 3 : rn(us, 41) < .5 ? 2 : 7, along = deep >= wide || n > 1, half = (along ? wide : deep) / 2, rise = Math.min(half * (tile ? .62 : .24), 3.2), slope = rise / half;
      const o = .4, ou = (n > 1 || walls[(b.front + 1) % 4].shut ? .02 : o) / (wide * n), ov = o / deep, L = u0 - (j ? 0 : ou), R = u1 + (j < n - 1 ? 0 : ou), y = top + .04;
      const hip = tile && n === 1 && rn(us, 42) < .55;
      if (along) {
        const e = hip ? Math.min(half / deep, .48) : -ov, yl = y - (j ? 0 : ou * wide * n * slope), yr = y - (j < n - 1 ? 0 : ou * wide * n * slope), a = at(L, -ov, yl), c = at(L, 1 + ov, yl), d = at(R, -ov, yr), f = at(R, 1 + ov, yr), r1 = at(um, e, y + rise), r2 = at(um, 1 - e, y + rise);
        S.plane([c, a, r1, r2], color, layer, us); S.plane([d, f, r2, r1], color, layer, us);
        if (hip) { S.plane([a, d, r1], color, layer, us); S.plane([f, c, r2], color, layer, us); }
        else for (const v of [0, 1]) gable(S, at(u0, v, top), at(u1, v, top), at(um, v, y + rise - .03), us, v === 0);
      } else {
        const e = hip ? Math.min(half / wide, .48) : -ou, yo = y - o * slope, a = at(-ou, -ov, yo), c = at(1 + ou, -ov, yo), d = at(-ou, 1 + ov, yo), f = at(1 + ou, 1 + ov, yo), r1 = at(e, .5, y + rise), r2 = at(1 - e, .5, y + rise);
        S.plane([a, c, r2, r1], color, layer, us); S.plane([f, d, r1, r2], color, layer, us);
        if (hip) { S.plane([d, a, r1], color, layer, us); S.plane([c, f, r2], color, layer, us); }
        else for (const u of [0, 1]) gable(S, at(u, 1, top), at(u, 0, top), at(u, .5, y + rise - .03), us, u === 0);
      }
    }
    return;
  }
  const deck = b.caps ? top : top - (b.roof === R_FLAT ? .9 : .45), w0 = walls[b.front];
  if (!b.caps) for (let i = 0; i < m; i++) S.wall(p[(i + 1) % m], p[i], deck, top, deck, 1, w0.seed, BLANK | LOW << 2, 1, 1, .9, true);
  const slab = (pts, us, sheet) => S.plane(pts, sheet ? TONS[Math.floor(rn(us, 40) * TONS.length)] : SLAB[Math.floor(rn(us, 43) * SLAB.length)], sheet ? 7 : rn(us, 44) < .3 && !b.tall ? 4 : 5, us);
  if (!quad) {
    const v = p.map(([x, y]) => ({ x, y, equals(o) { return o.x === x && o.y === y; } })), k = S.n, sheet = !b.caps && b.roof !== R_FLAT, c = sheet ? TONS[Math.floor(rn(seed, 40) * TONS.length)] : SLAB[Math.floor(rn(seed, 43) * SLAB.length)];
    for (const [x, z] of p) S.v(x, deck, z, 0, 1, 0, c, (x - p[0][0]) * w0.tx + (z - p[0][1]) * w0.tz, (x - p[0][0]) * w0.nx + (z - p[0][1]) * w0.nz, 0, 0, seed, 32768, sheet ? 7 : 5, 0);
    for (const [a, c1, d] of ShapeUtils.triangulateShape(v, [])) (p[c1][1] - p[a][1]) * (p[d][0] - p[a][0]) - (p[c1][0] - p[a][0]) * (p[d][1] - p[a][1]) > 0 ? S.i.push(k + a, k + c1, k + d) : S.i.push(k + a, k + d, k + c1);
    return;
  }
  for (let j = 0; j < n; j++) {
    const us = n > 1 ? ih(seed, j) & 65535 : seed, T = b.roof === R_FLAT ? terrace(b, us) : { kind: 'sheet' }, u0 = j / n, u1 = (j + 1) / n, U = t => mix(u0, u1, t);
    slab([at(u0, 0, deck), at(u1, 0, deck), at(u1, 1, deck), at(u0, 1, deck)], us, T.kind === 'sheet');
    if (j) for (const [a, c] of [[0, 1], [1, 0]]) { const q = onRoof(b, u0, a), r = onRoof(b, u0, c); S.wall(q, r, deck, top - .25, deck, 1, us, BLANK | LOW << 2, 1, 1, .9, true); }
    const box = (a, c, v0, v1, h1, H) => {
      const q = [onRoof(b, a, v0), onRoof(b, c, v0), onRoof(b, c, v1), onRoof(b, a, v1)];
      for (let i = 0; i < 4; i++) S.wall(q[i], q[(i + 1) % 4], deck, deck + h1, deck, h1, us, (i % 2 ? SPARSE : BLANK) | LOW << 2, 1, 1, h1);
      const y = deck + h1 + .06, x = .25 / wide, z = .25 / deep;
      S.plane([at(a - x, v0 - z, y), at(c + x, v0 - z, y), at(c + x, v1 + z, y + H), at(a - x, v1 + z, y + H)], rn(us, 45) < .5 ? TONS[Math.floor(rn(us, 46) * TONS.length)] : SLAB[3], rn(us, 45) < .5 ? 7 : 5, us);
    };
    if (T.kind === 'stair') box(U(.04), U(T.u1), T.v0, T.v1, T.y + .9, .25);
    else if (T.kind === 'crown') { box(U(.3), U(.7), .3, .7, T.y + 1, 0); if (rn(us, 37) < .5) box(U(.08), U(.24), .35, .62, 2.4, 0); }
    else if (T.kind === 'shed') {
      const y = deck + T.y + .3, q = [at(U(-.01), T.v0, y), at(U(1.01), T.v0, y), at(U(1.01), T.v1, y + .55), at(U(-.01), T.v1, y + .55)], c = TONS[Math.floor(rn(us, 46) * TONS.length)];
      S.plane(q, c, rn(us, 41) < .5 ? 2 : 7, us); S.plane(q.map(k => [k[0], k[1] - .04, k[2]]), c, 7, us, true);
    }
  }
}
function gable(S, a, b, r, us, front) {                    // triangle of wall under a pitched roof
  const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz) || 1, s = front ? 1 : -1, k = S.n, c = [0, 0, 0], h = r[1] - a[1];
  const I = [us, BLANK | LOW << 2, 1 | 1 << 8, Math.round(h * 100)];
  for (const [q, x, y] of [[a, 0, .3], [b, L, .3], [r, L / 2, h + .3]]) S.v(...q, -dz / L * s, 0, dx / L * s, c, x, y, L, h + 1, ...I);
  front ? S.i.push(k, k + 1, k + 2) : S.i.push(k, k + 2, k + 1);
}

// Yard walls and gates on the street line where no house stands close to it: [x1, z1, x2, z2, 0 wall | 1 gate], as scripts/walls.py lays them.
const POST = .11;
export const yardRing = ([a, b, c, d]) => { const l = Math.hypot(c - a, d - b) || 1, x = (b - d) / l * POST, z = (c - a) / l * POST; return [a + x, b + z, c + x, d + z, c - x, d - z, a - x, b - z]; };
function yard(S, w, land) {
  const [x1, z1, x2, z2, gate] = w, g1 = land(x1, z1), g2 = land(x2, z2), ground = Math.max(g1, g2), lo = Math.min(g1, g2) - .4, seed = ih(Math.round((x1 + x2) / 24), Math.round((z1 + z2) / 24)) & 65535, r = rn(seed, 90);
  if (w[5] >= 8 && w[5] <= 10) return drawQuay(S, w, land, seed);
  if (w[5]) {
    // Masonry infill between square piers, with a clay coping on two of the runs.
    const tile = w[5] === 2, h = tile ? 1.85 : 1.45, cap = tile ? [144, 67, 43] : [131, 131, 120];
    const block = (ring, y, top, color, panel = 0) => {
      const q = [0, 2, 4, 6].map(i => [ring[i], top, ring[i + 1]]);
      for (let i = 0; i < 4; i++) {
        const a = q[i], b = q[(i + 1) % 4];
        S.plane([b, a, [a[0], y, a[2]], [b[0], y, b[2]]], color, 5, seed, false, panel);
      }
      S.plane(q, color, 5, seed);
    };
    // 1302915377708856. One recessed arch per masonry bay or a gilded gate leaf.
    // These two styles face the right side of the directed wall segment.
    if (w[5] === 13 || w[5] === 14) {
      const gold = w[5] === 14, ring = yardRing(w), base = ground + .56;
      const length = Math.hypot(x2 - x1, z2 - z1), u = (x2 - x1) / length, v = (z2 - z1) / length;
      const point = (t, h, d = .13) => [x1 + t*u + d*v, ground + h, z1 + t*v - d*u];
      const strip = (l, r, b, h, c) => S.plane([point(r,b), point(l,b), point(l,h), point(r,h)], c, 5, seed);
      if (gold) {
        block(ring, lo, ground + 3.2, [165,128,60]);
        for (let i = 0; i < 10; i++) {
          const t = (i + .5) * length / 10;
          strip(t-.035, t+.035, .2, 3.1, [234,204,124]);
        }
      } else {
        block(ring, lo, base, [65,72,71]);
        block(ring, base, ground + 3.3, [239,239,228]);
        const mid = length/2, r = mid*.69, stone = [129,137,116];
        strip(mid-r, mid+r, .8, 1.94, stone);
        const arc = i => point(mid + r*Math.cos(i*Math.PI/8), 1.94 + r*Math.sin(i*Math.PI/8));
        for (let i = 0; i < 8; i++) S.plane([point(mid,1.94), arc(i+1), arc(i)], stone, 5, seed);
        const brass = [196,174,115];
        for (let i = -3; i <= 3; i++) {
          const x = mid + i*r/4, h = 1.94 + r*Math.sqrt(1 - i*i/16);
          S.plane([point(x+.025,.8,.15), point(x-.025,.8,.15), point(x-.025,h,.15), point(x+.025,h,.15)], brass, 5, seed);
        }
        const rim = i => point(mid + .34*Math.cos(i*Math.PI/6), 2.16 + .34*Math.sin(i*Math.PI/6), .17);
        for (let i = 0; i < 12; i++) S.plane([point(mid,2.16,.17), rim(i+1), rim(i)], brass, 5, seed);
      }
      return;
    }
    // Photo runs: plaster, exposed brick, green bars, high white wall, sheet metal.
    // 545126531707077, white pickets over a low brick plinth.
    // 1833129994116333: iron spikes above a white perimeter wall.
    if (w[5] === 12) {
      const ring = yardRing(w), white = [221, 228, 239];
      block(ring, lo, ground + 2.15, white, 6);
      block(ring, ground + 2.15, ground + 2.26, [185, 185, 174]);
      block(ring, ground + 2.26, ground + 3.06, [95, 104, 108], 5);
      block([x1-.15,z1-.15,x1-.15,z1+.15,x1+.15,z1+.15,x1+.15,z1-.15], lo, ground + 2.32, white);
      return;
    }
    // 3 Tháng 2. Reuse the plaster, iron and sheet panels on the old
    // compounds. The lower course is darker where rain splashes the wall.
    if (w[5] >= 15 && w[5] <= 20) {
      const style = w[5], ring = yardRing(w);
      const pier = h => block([x1-.15,z1-.15,x1-.15,z1+.15,x1+.15,z1+.15,x1+.15,z1-.15], lo, ground+h, [193,186,166]);
      if (style === 18 || style === 20) {
        // 1275387413772927. Two bays, mint doors between patched sheets.
        const span = (a,b) => yardRing([a*x2+(1-a)*x1,a*z2+(1-a)*z1,b*x2+(1-b)*x1,b*z2+(1-b)*z1]);
        const left = style === 18;
        const edge = span(left ? 0 : .46, left ? .54 : 1);
        block(edge, lo, ground+1.5, left ? [131,82,62] : [147,128,111], 7);
        block(edge, ground+1.5, ground+3.65, [138,139,135], 7);
        block(span(left ? .54 : 0, left ? 1 : .46), lo, ground+2.25, [116,159,137], 7);
        block(span(left ? .54 : 0, left ? 1 : .46), ground+2.25, ground+3.65, [120,93,81], 7);
      } else if (style === 17 || style === 19) {
        block(ring, lo, ground+2.55, style === 17 ? [128,91,72] : [161,168,170], 7);
      } else {
        block(ring, lo, ground+.32, [111,103,88]);
        block(ring, ground+.32, ground+.78, [164,148,123], 3);
        block(ring, ground+.78, ground+2.03, style === 16 ? [88,83,70] : [202,207,179], style === 16 ? 5 : 3);
        block(ring, ground+2.03, ground+2.11, [122,116,105]);
        pier(2.36);
      }
      return;
    }
    const pickets = w[5] === 11, style = pickets ? 5 : w[5];
    if (style >= 3) {
      const face = pickets ? [245,245,240] : [[167,163,147], [154,92,66], [58,96,79], [207,211,201], [74,120,114]][style - 3];
      const top = ground + (pickets ? 1.63 : style === 6 ? 3.1 : style === 7 ? 2.65 : 2.2);
      const base = ground + (style === 5 ? .58 : .22);
      block(yardRing(w), lo, base, pickets ? [147,73,54] : [106,103,93]);
      block(yardRing(w), base, top, face, style);
      if (style !== 7) {
        block(yardRing(w), top, top + .09, cap);
        block([x1-.15,z1-.15,x1-.15,z1+.15,x1+.15,z1+.15,x1+.15,z1-.15], lo, top + .16, [162,159,146]);
      }
      return;
    }
    block(yardRing(w), lo, ground + h, tile ? [202, 176, 136] : [153, 151, 139]);
    block(yardRing(w), ground + h, ground + h + .13, cap);
    block([x1-.19,z1-.19,x1-.19,z1+.19,x1+.19,z1+.19,x1+.19,z1-.19], lo, ground + h + .27, tile ? [173, 113, 77] : [184, 182, 167]);
    return;
  }
  const H = gate ? 2.75 : 1.75 + .45 * r, q = yardRing(w), p = i => [q[i * 2], q[i * 2 + 1]], bits = (gate ? FRONT : BLANK) | LOW << 2, c = gate && r < .6 ? [0, 0, 6] : undefined;
  S.wall(p(1), p(0), lo, ground + H, ground, H, seed, bits | (c ? 64 : 0), 1, 1, H, false, c); S.wall(p(3), p(2), lo, ground + H, ground, H, seed, bits | (c ? 64 : 0), 1, 1, H, false, c);
  if (gate) { S.wall(p(0), p(3), lo, ground + H, ground, H, seed, LOW << 2, 1, 1, H); S.wall(p(2), p(1), lo, ground + H, ground, H, seed, LOW << 2, 1, 1, H); }
  S.plane([0, 1, 2, 3].map(i => [q[i * 2], ground + H, q[i * 2 + 1]]), SLAB[3], 5, seed);
}

export function shellOf(plan, yards = [], land = null) {
  const S = new Shell(16384);
  for (const b of plan) {
    // High bit of ground floor height selects the city centre weathering.
    S.central = b.walls[b.front].central;
    const bits = b.type << 2 | (b.para ? 32 : 0);
    for (const w of b.walls) if (!w.hide || w.fronts) for (let u = 0, F = w.fronts, n = F || w.seeds || w.paints ? w.units : 1; u < n; u++) {      // frontages differ, so each is a wall of its own
      const q = t => n > 1 ? [mix(w.a[0], w.e[0], t / n), mix(w.a[1], w.e[1], t / n)] : t ? w.e : w.a, f = F?.[u];
      // Low nibble: door. Upper bits: generated finish, blank panel,
      // awning and courtyard grille. Roof and yard vertices stay untouched.
      const flags = (b.town ? 16 : 0) | (f?.panel ? 32 : 0) | (b.town && (f?.shade || w.shade?.[u]) ? 64 : 0) | (f?.yard ? 128 : 0);
      const color = f ? [f.panel || f.colors + 1, f.goods, flags | f.what] : flags ? [0, 0, flags] : undefined;
      S.wall(q(u), q(u + 1), b.lo - 1.5, b.hi + b.h, w.base, w.H, F || w.seeds || w.paints ? unitSeed(w, u) : w.seed, w.kind | bits | (w.shop ? 64 : 0), F || w.seeds || w.paints ? 1 : w.units, w.n, w.gf, false, color, w.paints?.[u]);
    }
    roofs(S, b);
  }
  S.central = false;
  for (const w of yards) yard(S, w, land);
  return S.arrays();
}


// Tanks, heaters, panels and the like on the roofs: per kind a flat list of x, y, z, cos, sin, size.
export const ROOF_KINDS = 7;
export function roofRows(plan) {
  const out = Array.from({ length: ROOF_KINDS }, () => []);
  const add = (kind, x, y, z, nx, nz, s) => out[kind].push(x, y, z, nz, nx, s);
  for (const b of plan) {
    const W = b.walls[b.front], quad = b.p.length === 4, y = b.hi + b.h, flat = b.roof === R_FLAT, n = quad ? b.units : 1, deep = b.area / W.len;
    if (b.caps) {
      if (quad && deep > 10 && W.len / n > 3) b.caps.forEach(({ kind, seed }, j) => {
        if (kind === 4 || kind !== 5 && rn(seed, 712) > .22) return;
        const [x, z] = onRoof(b, (j + .5) / n, .8);
        add(1, x, y, z, W.nx, W.nz, .95);
      });
      continue;
    }
    if (!quad) { if (flat) { add(b.tall ? 4 : 0, b.cx, y - .9, b.cz, W.nx, W.nz, 1); } continue; }
    for (let j = 0; j < n; j++) {
      const us = n > 1 ? ih(b.seed, j) & 65535 : b.seed, at = (kind, u, v, up, s = 1, turn = 0) => { const q = onRoof(b, (j + u) / n, v), c = turn ? -W.nz : W.nx, d = turn ? W.nx : W.nz; add(kind, q[0], up, q[1], c, d, s); }, r = k => rn(us, 700 + k), wide = W.len / n;
      if (!flat) { if (b.roof === R_TON && b.type !== SHED && r(0) < .35) at(1, .5, .85, y - .2, .9); if (b.type === SHED && r(1) < .3) for (const u of [.25, .5, .75]) at(3, u, .25, y + deep * .06, 1.2); if (r(2) < .25) at(6, .2, .7, y - .3, .8); continue; }
      const T = terrace(b, us), deck = y - .9;
      if (T.kind === 'stair') { const top = deck + T.y + .95; at(r(3) < .55 ? 0 : 1, .32, (T.v0 + T.v1) / 2, top + .12, .95, r(4) < .5); if (r(5) < .4 && wide > 3.6) at(2, .7, T.v0 * .6, deck, 1); }
      else if (T.kind === 'crown') { for (let i = 0; i < 4; i++) at(4, .12 + r(10 + i) * .1 + (i % 2) * .6, .12 + (i >> 1) * .7, deck, 1.1); at(1, .5, .5, deck + T.y + 1.05, 1.3); at(1, .4, .5, deck + T.y + 1.05, 1.3); }
      else if (T.kind === 'shed') { if (T.v0 > .2) at(r(3) < .5 ? 0 : 1, .5, .15, deck, 1, r(4) < .5); else if (r(6) < .3 && wide > 4) at(3, .5, .5, deck + T.y + .55, .9); }
      else { at(r(3) < .6 ? 0 : 1, .3, .8, deck, 1, r(4) < .5); if (r(5) < .3 && wide > 3.6) at(2, .65, .45, deck, 1); }
      if (T.kind !== 'sheet' && r(7) < .4) at(5, .5, Math.min(.5, .7 / deep), deck, Math.min(1, wide / 3.6)); if (r(2) < .22) at(6, .8, .9, deck, 1);
    }
  }
  return out.map(a => new Float32Array(a));
}
