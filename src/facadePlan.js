// Decides what every footprint is: type, storeys, which walls face a street, which are blind party walls.
// Types, colours and proportions follow photos of the city (Trưng Nhị, Bà Triệu, Đồ Chiểu, Thùy Vân; views from both hills).
// The rules for openings live here once in JS and once in GLSL (facadeShader.js): both must give the same answer.
import { realOf } from './streets-real.js';
import { inside } from './collide.js';

export const TUBE = 0, LOW = 1, VILLA = 2, HOTEL = 3, APT = 4, GLASS = 5, SHED = 6, PUBLIC = 7;
export const BLANK = 0, FRONT = 1, SPARSE = 2, REGULAR = 3;      // wall kinds
export const R_FLAT = 0, R_TON = 1, R_TILE = 2, R_SHEET = 3;     // roofs: parapet and terrace, corrugated gable, tiled hip, flat sheet

// Integer hash, identical in GLSL, so the far shader and the near geometry agree on every window.
export function ih(a, b) {
  let h = Math.imul(a, 0x9E3779B1) ^ Math.imul(b + 0x7F4A7C15 | 0, 0x85EBCA77);
  h ^= h >>> 15; h = Math.imul(h, 0x2C1B3C6D); h ^= h >>> 12; h = Math.imul(h, 0x297A2D39); h ^= h >>> 15;
  return h >>> 0;
}
export const rn = (s, k) => (ih(s, k) >>> 8) / 16777216;

// Counted from photos taken from the lighthouse and from the Christ hill: mostly white and pale grey, then cream, a few strong colours.
export const PALETTE = ['#f3f2ee', '#f6f5f1', '#eceae4', '#f1efe8', '#e4e3df', '#dcdbd6', '#efe8d6', '#f2e8cd', '#ede0bd', '#f0dca2', '#e6c47e', '#e9b98e',
  '#cfe0ea', '#b3d0e2', '#cfe5da', '#b2d6c5', '#f0d6cc', '#c9c7c0', '#eef0ef', '#7fae96', '#f4efe2', '#e8e6e0', '#d9d2c2', '#f5f3ec'];
export const wallColor = us => PALETTE[Math.floor(rn(us, 1) * PALETTE.length)];
export function paintOf(us, type) {                          // as in the shader
  if (type === GLASS) return rn(us, 6) < .6 ? '#cdd1d3' : '#92999f';
  return type >= 3 && type !== SHED && rn(us, 6) >= .06 ? PALETTE[Math.floor(rn(us, 1) * 11)] : wallColor(us);
}
// What street photos show of real fronts (scripts/fronts.py): per frontage a paint, by its number in `paints` of world.json, and one number for the rest.
let PAINTS = []; export const setPaints = l => { PAINTS = l ?? []; };
export const GROUND = [null, 0, 4, 5, 6, 7];               // ground floor: unknown, a house, shutter, open shop, lattice gate, glazed shop
const automaticLook = v => ({ ground: GROUND[v % 6], balcony: Math.floor(v / 6) % 3, roof: Math.floor(v / 18) % 4, sign: Math.floor(v / 72) % 40 - 1, gate: Math.floor(v / 2880) - 1 });      // balcony, roof: 0 unknown; 1 none, 2 there; 1 flat, 2 tiles, 3 sheet metal. sign, gate: number in SIGN_COLORS and GATE, or -1
// Hand observations occupy the same slot as the old number. Trailing
// optional fields are omitted. Only the sign needs a string in the tile.
export function readLook(v) {
  if (!Array.isArray(v)) return automaticLook(v);
  const [bits, trim, awning, bg, fg, where, text] = v, ground = bits % 7;
  return { hand: true, gate: ground === 2 ? 2 : -1, ground: ground === 6 ? 6 : GROUND[ground], fence: ground === 6,
    balcony: Math.floor(bits / 7) % 3, roof: Math.floor(bits / 21), trim: PAINTS[trim - 1],
    awning: PAINTS[awning - 1], panel: !text && bg ? PAINTS[bg - 1] : undefined, board: text ? { text, bg: PAINTS[bg - 1], fg: PAINTS[fg - 1],
      trade: (where >> 2) & 15, where: where & 64 ? 'valance' : ['over door', 'full width', 'roof', 'vertical'][where % 4] } : null };
}
// Of 40 visible upper fronts, 25 had balconies, 19 deep. Observations override via seedLike.
export const EXTRA_BALCONY = (.625 - .42) / (1 - .42);
const railed = (us, type) => type === HOTEL ? rn(us, 3) >= .5 : rn(us, 3) < .42 || rn(us, 4) < EXTRA_BALCONY;
// Balconies, windows and cladding all follow from the seed: take the nearest seed that gives what was seen.
function seedLike(us, type, { balcony = 0, gate = -1, ground } = {}, paint) {
  for (let k = 0, s = us; k < 600; k++, s = ih(us, 900 + k) & 65535) if ((!balcony || type !== HOTEL && type > LOW || railed(s, type) === (balcony === 2)) && (paint === undefined || rn(s, 38) >= .42) && (gate < 0 || Math.floor(rn(s, ground === 6 ? 16 : 15) * 6) === gate)) return s;
  return us;
}
export const TON = ['#c3c8c4', '#d2d5d0', '#b4bab8', '#a9c6b8', '#9cc0b4', '#bcd3c4', '#8fb7ab', '#7fa9c6', '#5583ad', '#a3aaab', '#cfcaba', '#9c6354', '#8f7f72'];
export const SLAB = ['#dcdbd6', '#cfcec8', '#c3c1ba', '#e6e5e0', '#b8b4ab', '#c7b3a2', '#bd9480', '#aeb3a9'];     // flat roofs
// Visible pitched roofs: six red/terracotta, three brown, two grey or blue-grey.
export const CLAY = ['#be503a', '#a94130', '#c56440', '#b45237', '#ac4439', '#913f32', '#894735', '#784334', '#705044', '#565c62', '#637886'];

// Hand fronts with known storeys, north / old centre / south-east, 1 / 2 / 3+ floors.
// Columns: gable, hip, metal, terrace, flat. Geographic approximations, not ward boundaries.
const counts = [
  [[42,17,443,8,204], [55,17,16,38,306], [45,7,6,20,192]],
  [[5,26,82,1,47], [18,17,4,13,71], [17,6,0,5,66]],
  [[2,3,137,1,67], [4,15,7,1,184], [6,4,0,1,109]]
];
function houseRoofs(b, looks, floors) {
  const w = b.walls[b.front], width = w.len / b.units;
  const district = b.cz < -2543 ? 0 : b.cx < 219 ? 1 : 2;
  const row = counts[district][Math.min(3, floors || storeys(b.h, true, b.type).n) - 1];
  const total = row.reduce((a, c) => a + c);
  return Array.from({ length: b.units }, (_, i) => {
    const l = looks?.[i], seed = b.units === 1 ? b.seed : ih(b.seed, i) & 65535;
    let kind = l?.hand ? l.roof : 0;
    if (!kind) {
      let k = rn(seed, 803) * total;
      kind = [2, 3, 4, 5, 1][row.findIndex(n => (k -= n) < 0)];
    }
    // Preserve each observed roof. Prefer a shaded terrace to a sheet shed.
    if (b.coastal && !l?.hand && kind === 4 && b.h > 6) kind = b.h > 9 || b.p.length !== 4 ? 5 : 3;
    const tile = kind === 2 || kind === 3;
    const tint = Math.floor(rn(seed, 40) * (tile ? CLAY : TON).length);
    return { kind, seed, tint, rise: Math.min(width * (kind === 3 ? .29 : .34), 2.6) };
  });
}

const CELL = 32, key = (i, j) => (i + 512) * 1024 + j + 512;
const put = (m, k, v) => { const a = m.get(k); a ? a.push(v) : m.set(k, [v]); };

export function storeys(h, para, type) {
  const use = h - (para ? .9 : .15);
  if (type === SHED) return { n: 1, gf: use, fh: use };
  const n = Math.max(1, Math.min(60, Math.round((use - (h > 12 ? .7 : 0)) / (type === GLASS ? 3.6 : 3.2))));
  if (n === 1) return { n, gf: use, fh: use };
  const gf = Math.round(Math.min(use / n * (h > 12 ? 1.25 : 1.1), 5) * 100) / 100;
  return { n, gf, fh: (use - gf) / (n - 1) };
}

// `ids`: the number of each building in the whole city. Only the first `own` buildings are worked out;
// the rest are neighbours that may stand wall to wall with them. isHotel(b): a real hotel is known in this house. seen(b): what photos show of its front.
export function makePlan(list, height, roads = [], ids = null, own = list.length, isHotel = null, seen = null) {
  const near = new Map(), segs = new Map(), P = [];
  for (const [cls, w, l, real] of roads) {
    const profile = realOf(real), name = profile?.on[0], strip = profile?.central || ['Đường 30 Tháng 4', 'Bình Giã', 'Thống Nhất', 'Võ Nguyên Giáp'].includes(name) ? name : null;
    const minor = w < 5 || cls === 'steps' || cls === 'track';
    for (let i = 0; i + 3 < l.length; i += 2) {
      // The same street segment is tested against hundreds of house walls.
      const length = Math.hypot(l[i + 2] - l[i], l[i + 3] - l[i + 1]);
      const s = [l[i], l[i + 1], l[i + 2], l[i + 3], w, minor ? 1 : 0, strip, profile?.central || profile?.avenue, !!profile || w >= 7, length * .45];
      const n = Math.ceil(length / 16) + 1, seen = new Set();
      for (let k = 0; k <= n; k++) {
        const c = key(Math.floor((s[0] + (s[2] - s[0]) * k / n) / CELL), Math.floor((s[1] + (s[3] - s[1]) * k / n) / CELL));
        if (!seen.has(c)) { seen.add(c); put(segs, c, s); }
      }
    }
  }
  list.forEach(([h, gable, ring], n) => {
    const id = ids ? ids[n] : n;
    const p = [], m = ring.length / 2;
    let lo = 1e9, hi = -1e9, area = 0, cx = 0, cz = 0, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let i = 0; i < m; i++) {
      const x = ring[i * 2], z = ring[i * 2 + 1], j = (i + 1) % m, y = height(x, z);
      lo = Math.min(lo, y); hi = Math.max(hi, y); area += x * ring[j * 2 + 1] - ring[j * 2] * z; cx += x / m; cz += z / m;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); p.push([x, z]);
    }
    if (area > 0) p.reverse();                             // so that (-dz, dx) points out of the wall a to b
    const b = { id, h, gable, ring, p, lo, hi, cx, cz, area: Math.abs(area / 2), seed: ih(Math.round(cx * 10), Math.round(cz * 10)) & 65535 };      // from the place, not the index: the same house in any list
    // A villa cut into the slope does not stand on a podium as high as
    // the uphill corner (up to 30 m at Ô Cấp). Keep the surveyed house height.
    if (hi > 5 && hi < 85 && ((cz > -360 && cz < 1520 && cx > -1300 && cx < 440 && (cx < -880 || cz > 480)) ||
        (cz > -4200 && cz < -1430 && cx < -1450))) {
      b.coastal = true;
      b.hi = Math.min(hi, lo + 1.5 + (hi - lo) * .23);
    }
    P.push(b);
    for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) put(near, key(i, j), b);
  });
  const hit = (x, z, me) => { for (const o of near.get(key(Math.floor(x / CELL), Math.floor(z / CELL))) ?? []) if (o !== me && inside(o.ring, x, z)) return o; };
  const street = (x, z, nx, nz) => {                       // distance along the wall's normal to the kerb of the first road
    let best = 99, minor = 0, strip = null, central = false, main = false;
    const ci = Math.floor(x / CELL), cj = Math.floor(z / CELL);
    for (let i = ci - 1; i <= ci + 1; i++) for (let j = cj - 1; j <= cj + 1; j++) for (const s of segs.get(key(i, j)) ?? []) {
      const ex = s[2] - s[0], ez = s[3] - s[1], den = nx * ez - nz * ex;
      if (Math.abs(den) < s[9]) continue;
      const qx = s[0] - x, qz = s[1] - z, t = (qx * ez - qz * ex) / den, u = (qx * nz - qz * nx) / den;
      if (u < -.05 || u > 1.05 || t < -s[4] / 2 || t > 30) continue;
      const d = t - s[4] / 2 + s[5] * 3;
      if (d < best) { best = d; minor = s[5]; strip = s[6]; central = s[7]; main = s[8]; }
    }
    return [best - minor * 3, minor, strip, central, main];
  };
  P.length = own;
  for (const [index, b] of P.entries()) {
    const { p, h, seed } = b, m = p.length;
    b.walls = p.map((a, i) => {
      const e = p[(i + 1) % m], dx = e[0] - a[0], dz = e[1] - a[1], len = Math.hypot(dx, dz) || .01, nx = -dz / len, nz = dx / len;
      let shut = 0, over = 0;
      for (const t of [.2, .5, .8]) { const o = hit(a[0] + dx * t + nx * .7, a[1] + dz * t + nz * .7, b); if (o) { shut++; over = Math.max(over, o.hi + o.h - b.hi); } }
      // a party wall that a house as tall or taller covers from end to end is never seen
      const top = b.hi + h - .02, hide = shut > 1 && [.03, .25, .5, .75, .97].every(t => { const o = hit(a[0] + dx * t + nx * .15, a[1] + dz * t + nz * .15, b); return o && o.hi + o.h >= top; });
      const mx = a[0] + dx / 2, mz = a[1] + dz / 2;
      let free = 0;
      if (shut < 2) for (const t of [1.6, 3, 5, 8, 12, 18]) { if (hit(mx + nx * t, mz + nz * t, b)) break; free = t; }
      const [road, minor, strip, central, main] = shut < 2 ? street(mx, mz, nx, nz) : [99, 0];
      return { main, central: central && road < 16 && road < free + 3, strip: road < 16 && road < free + 3 ? strip : null, a, e, len, nx, nz, tx: dx / len, tz: dz / len, shut: shut > 1, hide, over, free, road: road < 16 && road < free + 3 ? road : 99, minor, kind: BLANK, units: 1, shop: false };
    });
    const long = Math.max(...b.walls.map(w => w.len)), depth = b.area / long, r = rn(seed, 60), quad = m === 4;
    // The front: nearest street, or the most open side for houses in alleys that the map does not know.
    let f = 0, best = -1e9;
    b.walls.forEach((w, i) => {
      if (w.shut) return;
      const s = (w.road < 99 ? 100 - w.road * 3 - w.minor * 12 : w.free * 2) + Math.min(w.len, 8) * (w.len < 2.4 ? .3 : 1);
      if (s > best) { best = s; f = i; }
    });
    // A surveyed wall is indexed in the same winding as place records.
    const record = seen?.(b), f_ = Array.isArray(record) ? record : record?.f;
    if (record?.w != null && b.walls[record.w] && f_?.some(Array.isArray)) f = record.w;
    b.front = f;
    const F = b.walls[f], onRoad = F.road < 12, resort = Math.hypot(b.cx - 1100, b.cz + 500) < 1300 && b.cx > 500 || Math.hypot(b.cx + 900, b.cz + 600) < 450;
    b.type = h >= 26 ? (r < .28 ? GLASS : r < .5 ? HOTEL : APT) : h >= 14 ? (b.area > 700 ? (r < .4 ? APT : r < .7 ? PUBLIC : HOTEL) : r < .82 ? HOTEL : TUBE)
      : b.area > 700 ? (h < 10 && r < .6 ? SHED : PUBLIC) : b.area > 380 && !(quad && onRoad) ? (r < .35 ? SHED : r < .75 ? PUBLIC : LOW)
      : h > 9 && F.len > 4 && F.len < 16 && r < (resort ? .5 : .14) ? HOTEL
      : b.walls.filter(w => w.shut).length === 0 && b.area > 90 && h > 5 && r < .7 ? VILLA : h < 5 || b.gable && h < 7 ? LOW : TUBE;
    // A counted upper floor rules out the single-storey warehouse heuristic.
    if (b.type === SHED && list[index][3] > 1) b.type = PUBLIC;
    // Long low blocks on a street are rows of narrow houses under one outline.
    const row = (b.type === TUBE || b.type === LOW) && F.len > 7.4 && depth > 4;
    // Street trimming can change both the length and seed. Retain the
    // observed door count so a frontage cannot disappear after trimming.
    b.units = f_?.some(Array.isArray) ? f_.length / 2 : row ? Math.max(1, Math.round(F.len / (4.2 + r * 1.2))) : 1;
    // Frontages of each wall: where a shop can have its door. scripts/match_places.mjs hands them out, so they must not depend on the places.
    b.walls.forEach((w, i) => { w.slots = i === f ? row ? b.units : b.type <= LOW ? 1 : Math.max(1, Math.round(w.len / 6)) : Math.max(1, Math.round(w.len / 5)); });
    if (b.units === 1 && b.type !== SHED && h > 9 && isHotel?.(b)) b.type = HOTEL;
    const looks = f_ && Array.from({ length: b.units }, (_, u) => f_[u * 2 + 1] ? readLook(f_[u * 2 + 1]) : null);
    // Set-back villas and small hotels on the two slopes (552410447393146,
    // 591478253384572). Guess only for detached blocks without measured fronts.
    if (b.coastal && b.units === 1 && !f_ && h >= 6 && h < 16 && b.area > 80 && b.area < 600 &&
        F.len >= 5 && F.free >= 3 && !b.walls.some(w => w.shut) && b.type !== HOTEL) {
      b.type = h >= 11 ? HOTEL : VILLA;
    }
    // A guessed villa always has a balcony. Use the observed frontage
    // instead, keeping the lot boundaries used to locate each door.
    if (h < 14 && (F.len < 20 || record?.sides) && b.type > LOW && looks?.some(l => l?.hand && (l.ground || b.type === VILLA && l.balcony))) b.type = h < 5 ? LOW : TUBE;
    const top = looks?.map(l => l?.roof).filter(Boolean);
    b.roof = b.type === SHED ? (quad ? R_TON : R_SHEET) : h >= 12 || b.type === GLASS || b.type === APT || b.type === HOTEL ? R_FLAT
      : !quad ? (r < .5 ? R_FLAT : R_SHEET) : b.type === VILLA ? (rn(seed, 61) < .75 ? R_TILE : R_FLAT)
      : b.type === LOW ? (rn(seed, 61) < .68 ? R_TON : rn(seed, 61) < .88 ? R_TILE : R_FLAT) : b.type === PUBLIC ? (rn(seed, 61) < .4 ? R_TILE : R_FLAT)
      : rn(seed, 61) < .2 ? R_TON : R_FLAT;
    const observedRoof = looks?.find(l => l?.hand && l.roof)?.roof;
    if (observedRoof || (b.type <= VILLA || b.type === HOTEL && h < 16) && F.len / b.units >= 2.4 && F.len / b.units <= 16 && b.area < 500) {
      b.caps = houseRoofs(b, looks, list[index][3]);
      const primary = b.caps.find(c => c.kind !== 1)?.kind ?? 1;
      b.roof = [0, R_FLAT, R_TILE, R_TILE, R_SHEET, R_FLAT][primary];
      b.deck = primary === 5 ? 'canopy' : primary === 1 ? 'bare' : null;
    } else if (top?.length && b.roof !== R_SHEET && b.type !== SHED) b.roof = [0, R_FLAT, R_TILE, R_TON][top.sort((a, c) => top.filter(v => v === c).length - top.filter(v => v === a).length)[0]];
    if (!b.caps && !quad && b.roof !== R_FLAT) b.roof = R_SHEET;
    if (b.deck === 'bare') b.caps = null;
    b.para = b.roof === R_FLAT || b.roof === R_SHEET;
    Object.assign(b, storeys(h, b.para, b.type));
    b.tall = b.type >= HOTEL && b.type !== SHED;
    b.walls.forEach((w, i) => {
      if (i === f) { w.kind = FRONT; w.units = b.units; }
      else if (b.tall && (!w.shut || h > w.over + 7) && w.len > 2.4) w.kind = w.shut ? SPARSE : b.type === HOTEL && b.area < 400 && w.road > 90 ? SPARSE : FRONT;
      else if (!w.shut) w.kind = w.road < 9 && w.len > 2.5 || b.type === VILLA ? REGULAR : w.free >= 1.6 && w.len > 2.5 ? SPARSE : BLANK;
      if (b.coastal && i !== f && !w.hide && w.len > 3 && !w.shut && w.free >= 1.6) {
        w.kind = REGULAR;
        w.paints = [PALETTE[b.seed % 5]];
      }
      w.shop = i === f && (b.type === TUBE || b.type === LOW) && w.road < (w.minor ? 5 : 9) && w.len / w.units > 2.6;
      const side = record?.sides?.[i];
      if (side) {
        w.kind = FRONT; w.units = side.length / 2;
        w.looks = Array.from({ length: w.units }, (_, u) => side[2 * u + 1] ? readLook(side[2 * u + 1]) : null);
        w.paints = w.looks.map((_, u) => PAINTS[side[2 * u] - 1]);
        w.seeds = w.looks.map((l, u) => seedLike(ih(b.seed, u) & 65535, b.type, l ?? undefined, w.paints[u]));
        w.shop = b.type <= LOW;
      }
      w.seed = b.seed;
      // On a slope each wall starts at its own ground; whole storeys are added below so that floors still line up.
      const out = (t, d) => height(w.a[0] + w.tx * w.len * t + w.nx * d, w.a[1] + w.tz * w.len * t + w.nz * d);
      const drop = Math.max(0, b.hi - Math.max(out(0, 0), out(.5, .6), out(1, 0))), more = drop > .4 ? Math.max(0, Math.floor((b.gf + drop - 3.1) / Math.max(b.fh, 2.6))) : 0, low = b.n > 1 || !more ? drop : 0;
      w.base = b.hi - low; w.H = h + low; w.n = b.n + (b.n > 1 ? more : 0); w.gf = b.n > 1 ? b.gf + low - more * b.fh : b.gf + low;
    });
    // Side walls take the colour of the unit they belong to.
    if (b.units > 1 && quad) { b.walls[(f + 3) % 4].seed = ih(b.seed, 0) & 65535; b.walls[(f + 1) % 4].seed = ih(b.seed, b.units - 1) & 65535; b.walls[(f + 2) % 4].seed = ih(b.seed, b.units >> 1) & 65535; }
    if (f_) {
      const w = b.walls[f], paints = Array.from({ length: b.units }, (_, u) => PAINTS[f_[u * 2] - 1]), side = [paints[0], paints.at(-1)];
      w.looks = looks; w.seeds = paints.map((c, u) => seedLike(unitSeed(w, u), b.type, looks[u] ?? undefined, c)); if (paints.some(Boolean)) w.paints = paints;
      b.walls.forEach((o, i) => { if (i === f || o.looks) return; const c = b.units === 1 ? paints[0] : quad ? side[i === (f + 3) % 4 ? 0 : 1] : null; if (c) o.paints = Array(o.units).fill(c); });
    }
  }
  return P;
}
export const unitSeed = (w, u) => w.seeds?.[u] ?? (w.units > 1 ? ih(w.seed, u) & 65535 : w.seed);

// ---- openings: same rules as in GLSL below ----
// `shop` is what fills the ground floor: 0 a house, else 4 shutter, 5 open shop, 6 lattice gate, 7 glazed shop (places.js)
export function bays(us, type, kind, shop, U, fl) {
  const r = v => Math.max(1, Math.floor(v + .5));
  if (kind !== FRONT) return r(U / 3.6);
  if (type === HOTEL) return fl < 1 ? r(U / 4.5) : r(U / 3.1);
  if (type === VILLA) return r(U / 3.2);
  if (type === APT) return r(U / 3.7);
  if (type === GLASS) return fl < 1 ? r(U / 4) : r(U / 1.6);
  if (type === SHED) return r(U / 7);
  if (type === PUBLIC) return r(U / 3.2);
  if (fl < 1) return shop ? 1 : U > 3.8 ? 2 : 1;
  return U < 3.4 ? 1 : U > 6 ? r(U / 2.6) : rn(us, 2) < .5 ? 1 : 2;
}
// Opening inside a bay: [left, right, bottom, top, what]. what: 0 none, 1 window, 2 balcony door, 3 glazing, 4 shutter, 5 open shop, 6 house door, 7 glazed shop
const mid = (bw, w, y0, y1, k) => [(bw - w) / 2, (bw + w) / 2, y0, y1, k];
export function opening(us, type, kind, shop, bw, fl, bay, nb, ch) {
  let o = [0, 0, 0, 0, 0];
  const c = rn(us, 50 + bay * 13 + fl * 31);
  if (kind === BLANK) return o;
  if (kind === SPARSE) o = c < .42 ? mid(bw, 1, 1, 2.1, 1) : o;
  else if (kind === REGULAR) o = c < .85 ? mid(bw, Math.min(1.5, bw * .55), .9, 2.25, 1) : o;
  else if (fl < 1) {
    if (type >= VILLA && (shop === 5 || shop === 7)) o = mid(bw, bw * .84, .15, Math.min(3.1, ch - .75), shop);
    else if (type === HOTEL && shop < 7) o = shop === 4 ? mid(bw, Math.min(bw * .84, 4), .15, Math.min(3, ch - .6), 4) : mid(bw, Math.min(1.5, bw * .5), .9, 2.35, 1);
    else if (type === HOTEL || type === GLASS || type === APT) o = mid(bw, bw * .84, .15, Math.min(3.1, ch - .75), 7);
    else if (type === SHED) o = c < .55 ? mid(bw, Math.min(bw * .7, 4.6), .1, Math.min(4, ch - .9), 4) : o;
    else if (type === PUBLIC || type === VILLA) o = bay * 2 === nb - nb % 2 ? mid(bw, Math.min(1.8, bw * .6), .15, 2.5, 6) : mid(bw, Math.min(1.7, bw * .55), .9, 2.35, 1);
    else if (shop) o = mid(bw, bw - .5, .15, Math.min(3, ch - .55), shop);
    else o = bay === (nb > 1 && rn(us, 12) < .5 ? 1 : 0) ? mid(bw, Math.min(bw * .72, 2.4), .15, 2.5, 6) : mid(bw, Math.min(1.6, bw * .62), .95, 2.3, 1);
  } else if (type === HOTEL) o = rn(us, 3) < .5 ? mid(bw, Math.min(1.9, bw * .6), .75, 2.4, 1) : mid(bw, Math.min(1.9, bw * .6), .06, 2.4, 2);
  else if (type === APT) o = loggia(us, bay) ? mid(bw, bw * .74, .06, 2.4, 2) : mid(bw, Math.min(bw * .42, 1.5), .9, 2.3, 1);
  else if (type === GLASS) o = mid(bw, bw - .1, .5, ch - .06, 3);
  else if (type === PUBLIC) o = mid(bw, bw * .62, .9, 2.5, 1);
  else {
    const s = rn(us, 3);
    o = s < .42 || type <= LOW && bay === 0 && railed(us, type) ? mid(bw, Math.min(bw * .66, 2.3), .06, 2.4, 2) : s < .78 ? mid(bw, Math.min(bw * .6, 1.8), .85, 2.3, 1) : mid(bw, bw * .86, .45, 2.5, 3);
  }
  o[3] = Math.min(o[3], ch - .25);
  return o;
}
export const loggia = (us, bay) => (bay + ih(us, 81) % 3) % 3 === 0;      // flats: every third bay has the balconies, windows between
export function balcony(us, type, kind, fl, n) {            // depth of the balcony on this floor, 0 for none
  if (kind !== FRONT || fl < 1 || fl >= n) return 0;
  if (type === TUBE || type === LOW) return railed(us, type) ? (rn(us, 101) < .76 ? 1.2 : .8) : 0;
  if (type === HOTEL) return rn(us, 3) >= .5 ? .9 : 0;
  if (type === APT) return 1.25;
  return type === VILLA && fl === 1 ? 1.2 : 0;
}
// Boards seen in photos fill the frontage and are a half to a quarter as high as wide, so they hide most of the first floor or stand above a low roof. How high each one is, is a guess.
// A board read from a photo as filling a narrow frontage is never one of the thin ones: MƯỜI ĐỨC, MILANO and MÊ KÔNG on Phạm Hồng Thái are about half as high as wide.
export const signSize = (U, us, room = 9, full = false) => Math.min(Math.max(1, Math.min(2.7, (U - .08) / (full && U < 4.6 ? [1.9, 2.1, 2.5] : [2.1, 2.7, 3.5])[Math.floor(rn(us, 92) * 3)])), Math.max(1, room));
// Signs hang above the opening, or on the front of the first balcony as they do on Trưng Nhị street.
export const signPlace = (U, y1, gf, D) => D > 0 ? [gf - .32, D + .06] : [y1 + .12, .3];
export const hasAwning = (us, named) => rn(us, 14) < (named ? .6 : .2);
