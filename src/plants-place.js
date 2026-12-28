import { inside } from './collide.js';

// Repeatable random numbers from a position.
export const hash = (x, z, k = 0) => { let h = Math.imul(Math.round(x * 10) | 0, 374761393) + Math.imul(Math.round(z * 10) | 0, 668265263) + Math.imul(k + 1, 974634539) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const G = 32, key = (i, j) => (i + 4096) * 8192 + j + 4096;
// slow value noise: patches some `s` metres wide
export function patch(x, z, s) {
  x /= s; z /= s; const i = Math.floor(x), j = Math.floor(z), a = x - i, b = z - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), h = (p, q) => hash(p * 7.3, q * 7.3, 9);
  return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
}

// Answers what is at a point: nearest road, land cover, buildings, park front. `indoors(x, z)` knows the houses that are loaded.
export function makePlace(city, land, indoors) {
  const roads = new Map(), covers = new Map(), put = (m, k, v) => m.has(k) ? m.get(k).push(v) : m.set(k, [v]);
  city.roads.forEach(([kind, w, p], id) => {
    for (let i = 0; i + 3 < p.length; i += 2) {
      const s = [p[i], p[i + 1], p[i + 2], p[i + 3], w, id, kind], r = w / 2 + 12;
      for (let a = Math.floor((Math.min(s[0], s[2]) - r) / G); a <= Math.floor((Math.max(s[0], s[2]) + r) / G); a++) for (let b = Math.floor((Math.min(s[1], s[3]) - r) / G); b <= Math.floor((Math.max(s[1], s[3]) + r) / G); b++) put(roads, key(a, b), s);
    }
  });
  const order = ['wood', 'mangrove', 'scrub', 'paved', 'grass', 'sand', 'rock', 'dirt', 'pitch', 'water'];      // later ones lie on top
  for (const k of order) for (const p of city.cover[k] ?? []) {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 1]); z1 = Math.max(z1, p[i + 1]); }
    for (let a = Math.floor(x0 / G); a <= Math.floor(x1 / G); a++) for (let b = Math.floor(z0 / G); b <= Math.floor(z1 / G); b++) put(covers, key(a, b), [k, p]);
  }
  const at = (x, z) => key(Math.floor(x / G), Math.floor(z / G)), R = { d: 99, w: 0, id: -1, kind: '' };
  // distance to the nearest carriageway edge (below 0 on it), up to about 12 m; the object is reused
  function road(x, z) {
    R.d = 99; R.w = 0; R.id = -1; R.kind = '';
    for (const s of roads.get(at(x, z)) ?? []) {
      const ex = s[2] - s[0], ez = s[3] - s[1], t = Math.min(Math.max(((x - s[0]) * ex + (z - s[1]) * ez) / (ex * ex + ez * ez || 1), 0), 1), d = Math.hypot(x - s[0] - ex * t, z - s[1] - ez * t) - s[4] / 2;
      if (d < R.d) { R.d = d; R.w = s[4]; R.id = s[5]; R.kind = s[6]; }
    }
    return R;
  }
  const cover = (x, z) => { let c = ''; for (const [k, p] of covers.get(at(x, z)) ?? []) if (inside(p, x, z)) c = k; return c === 'mangrove' ? 'wood' : c; };
  const clear = (x, z, r = .6) => !indoors(x, z) && !indoors(x + r, z) && !indoors(x - r, z) && !indoors(x, z + r) && !indoors(x, z - r);
  const slope = (x, z) => Math.hypot(land(x + 8, z) - land(x - 8, z), land(x, z + 8) - land(x, z - 8)) / 16;
  const hill = (x, z, y = land(x, z)) => y > 24 || y > 10 && slope(x, z) > .16;
  const shore = (x, z, r) => { for (let i = 0; i < 8; i++) if (land(x + Math.cos(i * .785) * r, z + Math.sin(i * .785) * r) < .2) return true; return false; };

  // Sea front park: stations along the wall, each with inland direction and depth.
  const front = city.seafront, { top } = front, cells = new Map();
  front.ribbons.forEach((r, k) => { for (let i = 0; i < r.length - 1; i++) for (let d = 0; d <= r[i][4]; d += 12) { const q = at(r[i][0] + r[i][2] * d, r[i][1] + r[i][3] * d), l = cells.get(q); if (!l) cells.set(q, [[k, i]]); else if (!l.some(v => v[0] === k && v[1] === i)) l.push([k, i]); } });
  const [sx, sz] = front.square;
  return { road, cover, clear, indoors, slope, hill, shore, land, front, top, ribbonCells: (x, z) => cells.get(at(x, z)), marks: city.marks, square: [sx, sz], city };
}

const MARK = { christ: 45, lighthouse: 22, bachdinh: 24, honba: 40, tamthang: 70 };
export const nearMark = (P, x, z, more = 0) => { for (const k in MARK) if (Math.hypot(x - P.marks[k][0], z - P.marks[k][1]) < MARK[k] + more) return true; return false; };

// Which tree stands here, after photographs of the city: [model, size].
export function species(P, x, z, kind, park) {
  const h = hash(x, z), q = hash(x, z, 1), s = hash(x, z, 2), pick = (...a) => { let t = h; for (let i = 0; i < a.length; i += 2) if ((t -= a[i + 1]) < 0) return a[i]; return a[0]; };
  if (kind) return [q < .6 ? 'duaA' : 'duaB', .78 + s * .42];
  if (park) return [pick('philao', .8, 'bang', .14, 'phuong', .06), .7 + s * .4];                           // Thùy Vân: rows of casuarina
  const M = P.marks, far = m => Math.hypot(x - m[0], z - m[1]);
  if (far(M.bachdinh) < 150) return [pick('su', .74, 'keo', .12, 'phuong', .07, 'giay', .07), .8 + s * .35];  // the frangipani grove
  const c = P.cover(x, z), { d, w, id } = P.road(x, z);
  if (c === 'wood' || c === 'scrub' || P.hill(x, z)) {
    if (d < 9 && h < .25) return [q < .4 ? 'phuong' : q < .7 ? 'su' : 'bang', .7 + s * .3];
    return patch(x, z, 90) > .62 ? [pick('tro', .3, 'keo', .4, 'rungA', .3), .8 + s * .5] : [pick('keo', .52, 'rungA', .36, 'tro', .05, 'phuong', .05, 'dau', .02), .8 + s * s * .75];
  }
  if (far(M.baitruoc) < 420) return [pick('bang', .74, 'tung', .06, 'phuong', .12, 'su', .08), .85 + s * .35];   // Quang Trung
  if (P.shore(x, z, 110)) return [pick(...(x > 600 ? ['philao', .56, 'bang', .34, 'phuong', .1] : ['bang', .6, 'su', .16, 'philao', .12, 'phuong', .12])), .7 + s * .35];
  if (d < 7 && w >= 5) { const a = hash(id, 3); return [h < .82 ? a < .45 ? 'dau' : a < .75 ? 'bang' : 'phuong' : pick('su', .4, 'dau', .3, 'bang', .3), .62 + s * .3]; }   // one species along a street
  return [pick('dau', .28, 'bang', .22, 'phuong', .16, 'rungA', .22, 'su', .08, 'tung', .04), .62 + s * .4];
}

// Plants that stop nobody: undergrowth that closes the woods, and bougainvillea at the walls of small houses.
// `tile` { x, z, size }: the lattices are fixed to the whole area, so neighbouring tiles fit together.
export function* extras(P, tile, buildings, small) {
  const { x0, z0, nx, nz, step } = P.city.grid, gap = small ? 11 : 6, xe = Math.min(tile.x + tile.size, x0 + (nx - 1) * step), ze = Math.min(tile.z + tile.size, z0 + (nz - 1) * step), first = (t, o, g) => o + Math.max(Math.ceil((t - o) / g), 1) * g;
  for (let z = first(tile.z, z0, gap); z < ze; z += gap) for (let x = first(tile.x, x0, gap); x < xe; x += gap) {
    const u = x + (hash(x, z, 3) - .5) * gap * 1.1, v = z + (hash(x, z, 4) - .5) * gap * 1.1, y = P.land(u, v);
    if (y < 3) continue;
    // Behind Bãi Dứa the steep gardens run together above the first shop roofs.
    const bank = y > 10 && y < 46 && u > -940 && u < -245 && v > 560 && v < 950;
    const c = P.cover(u, v), grove = Math.hypot(u - P.marks.bachdinh[0], v - P.marks.bachdinh[1]) < 130; if (!grove && !(bank && !c) && (c && c !== 'wood' && c !== 'scrub' || !c && !P.hill(u, v, y))) continue;
    if (P.road(u, v).d < 3.4 || nearMark(P, u, v, 6) || !P.clear(u, v, bank ? 1.4 : 3)) continue;
    const s = hash(u, v, 5), k = hash(u, v, 6), dry = patch(u, v, 90) > .62;
    if (bank && !c) {
      yield ['keo', u, v, 1.02 + .45 * s];
      continue;
    }
    // Mixed lower slopes: use the same planting sites, with groups of taller crowns.
    if (!grove && u < 800 && v > -5000 && y < 70 && P.hill(u, v, y) && !dry) {
      yield [k < .52 ? 'keo' : 'bui', u, v, (k < .52 ? .78 : 1.3) + s * .59];
      continue;
    }
    if (grove && k > .5) { yield ['su', u, v, .75 + s * .3]; continue; }
    yield [k < (dry ? .1 : .02) ? 'tro' : k < .34 ? 'keo' : k < .346 ? 'giay' : 'bui', u, v, (k < .34 ? .6 : 1) + s * .55];
  }
  for (const [u, v, scale] of [[-2319.7,-3543.3,.74], [-2334.8,-3555.3,1.08], [-2336.4,-3556.5,.87]]) {
    if (u >= tile.x && u < xe && v >= tile.z && v < ze && P.road(u, v).d > 1 && P.clear(u, v, .55))
      yield ['giay', u, v, scale];
  }
  const yard = small ? 34 : 21;                          // gardens and yards between the houses; up to 12 m from a street the trees are measured
  for (let z = first(tile.z, z0, yard); z < ze; z += yard) for (let x = first(tile.x, x0, yard); x < xe; x += yard) {
    const u = x + (hash(x, z, 12) - .5) * yard, v = z + (hash(x, z, 13) - .5) * yard, y = P.land(u, v), k = hash(u, v, 14);
    // Small open terraces between buildings, outside the mapped woodland.
    if (y > 6 && y < 52 && !P.cover(u, v) && (u < -1500 && v > -4000 && v < -1400 ||
        u > -1280 && u < 300 && v > -300 && v < 1450 && (u < -950 || v > 550)) &&
        P.road(u, v).d > 5 && !nearMark(P, u, v, 15) && P.clear(u, v, 1.6)) {
      yield [k < .66 ? 'keo' : 'bui', u, v, 1.03 + k * .43];
      continue;
    }
    if (y < 3.2 || k > .25 + patch(u, v, 160) * .75 || P.cover(u, v) || P.hill(u, v, y)) continue;
    const { d, w } = P.road(u, v); if (d < (w >= 5 ? 12 : 2) || P.ribbonCells(u, v) || nearMark(P, u, v, 25) || !P.clear(u, v, 1.7)) continue;
    const q = hash(u, v, 15), s = hash(u, v, 16); yield [q < .3 ? 'dau' : q < .52 ? 'rungA' : q < .66 ? 'bang' : q < .76 ? 'su' : q < .86 ? 'duaB' : q < .95 ? 'keo' : 'giay', u, v, .55 + s * .4];
  }
  for (const [h, gable, ring] of buildings) {
    const x = ring[0], z = ring[1], t = hash(x, z, 7); if (h > 11 || t > (gable ? .13 : .03)) continue;
    let cx = 0, cz = 0; for (let i = 0; i < ring.length; i += 2) { cx += ring[i]; cz += ring[i + 1]; } cx /= ring.length / 2; cz /= ring.length / 2;
    const l = Math.hypot(x - cx, z - cz) || 1, u = x + (x - cx) / l * 1.1, v = z + (z - cz) / l * 1.1;
    if (!nearMark(P, u, v, 2) && P.clear(u, v, .5) && P.road(u, v).d > (P.road(u, v).w >= 5 ? 4 : .8)) yield ['giay', u, v, .5 + t * 3];
  }
}
