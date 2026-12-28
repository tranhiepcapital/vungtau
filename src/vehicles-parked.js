import { bayChance } from './pavement-sample.js';
import { SITES } from './sites/index.js';
import { SIZE, dressBike, dressCar, rnd, pose } from './vehicles-wear.js';

// Parked scooters in slanting rows on the shop side of the pavement, and cars nose to tail along the wider streets
// (as on Thùy Vân and Quang Trung). Decided tile by tile from positions, drawn by 60 m cells around the viewer.
const CELL = 60, ck = (i, j) => i * 100003 + j;

export function makeParked({ city, height, roads, cleared, indoors, lanes: { edges, onRoad } }) {
  const cells = new Map(), P = [0, 0, 0, 0, 0, 0];
  let boxes, T; const inside = (x, z) => x >= T.x && z >= T.z && x < T.x + T.size && z < T.z + T.size;
  const put = (v, x, y, z) => { const k = ck(Math.floor(x / CELL), Math.floor(z / CELL)); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(Object.assign(v, { x, y, z, tile: T.n })); };
  const stand = (v, x, z, hx, hz, half, roll = 0) => { if (!inside(x, z)) return false; const y = height(x, z), dy = height(x + hx * half, z + hz * half) - height(x - hx * half, z - hz * half); if (Math.abs(dy) > .5) return false; P[0] = x; P[1] = y; P[2] = z; P[3] = hx; P[4] = hz; P[5] = dy / half / 2; pose(v.m, P, roll); put(v, x, y, z); return true; };
  const place = (e, s, lat) => { const f = Math.min(Math.max(s / e.ds, 0), e.n - 1e-3), i = f | 0, t = f - i, nx = e.NX[i] + (e.NX[i + 1] - e.NX[i]) * t, nz = e.NZ[i] + (e.NZ[i + 1] - e.NZ[i]) * t; return [e.X[i] + (e.X[i + 1] - e.X[i]) * t + nx * lat, e.Z[i] + (e.Z[i + 1] - e.Z[i]) * t + nz * lat, nx, nz]; };
  // outline of what one bumps into when riding
  const box = (x, z, hx, hz, l, w) => { const a = l / 2, b = w / 2, ring = [[-a, -b], [a, -b], [a, b], [-a, b]].flatMap(([u, v]) => [x + hx * u - hz * v, z + hz * u + hx * v]); ring.soft = true; boxes.push(ring); };
  const near_ = new Map(), { x0: tx, z0: tz, size } = city.tile;
  for (const e of edges) if (e.w >= 5) { const seen = new Set(); for (let k = 0; k <= e.n; k++) for (const d of [-14, 14]) { const t = ck(Math.floor((e.X[k] + d - tx) / size), Math.floor((e.Z[k] + d - tz) / size)); if (!seen.has(t)) { seen.add(t); near_.has(t) ? near_.get(t).push(e) : near_.set(t, [e]); } } }
  // The lane graph smooths corners. Check nose, middle and tail against the
  // painted junction and actual kerb as well, including divided crossings.
  const fits = (x, z, nx, nz, kind) => {
    const [length, width] = SIZE[kind];
    for (const d of [-length / 2, 0, length / 2]) {
      const u = x + nz * d, v = z - nx * d, f = roads.probe(u, v);
      if (f.box < width / 2 || f.dc > -width / 2 || f.dc < -1.5 || cleared(u, v)) return false;
      for (let j = 0; j < f.n; j++)
        if (roads.streets[f.id[j]].w >= 6 && f.d[j] < 4.6 + width / 2 && Math.abs(f.ux[j] * nx + f.uz[j] * nz) > .6) return false;
      for (const side of [-1, 1]) if (indoors(u + nx * side, v + nz * side)) return false;
    }
    return true;
  };
  // The worker checked these scooters against the same posts, trees and stalls as the pavement.
  function* add(t, bikes = [], meals = []) {
  boxes = []; T = t; const rings = boxes;
  const food = new Set(meals);
  for (let i = 0; i < bikes.length; i += 5) {
    const x = bikes[i], z = bikes[i + 1], hx = bikes[i + 2], hz = bikes[i + 3], v = dressBike(bikes[i + 4], true);
    v.still = true;
    if (!stand(v, x, z, hx, hz, .62, -.09)) continue;
    for (let axis = 0; axis < 3; axis++) for (let j = 0; j < 3; j++) v.m[axis * 4 + j] *= v.scale[axis];
    // Keep the original soft collision only for scooters present all day.
    const chance = rnd(bikes[i + 4] + 71);
    v.from = chance < .1 ? 0 : food.has(i) && chance > .55 ? 2 : 1;
    if (!v.from) box(x, z, hx, hz, 1.75, .64);
  }
  // bays drawn by a site: x, z, heading, kind, seed
  for (const site of SITES) for (const [x, z, hx, hz, kind, seed] of site.cars ?? []) if (inside(x, z)) { const v = dressCar(kind, seed, true); v.still = true; if (stand(v, x, z, hx, hz, 1.4)) box(x, z, hx, hz, SIZE[kind][0] * .96, SIZE[kind][1] * .94); }
  let work = 0;
  for (const e of near_.get(ck(t.i, t.j)) ?? []) for (const side of [1, -1]) {
    if (++work % 6 === 0) { yield; boxes = rings; T = t; }
    const end = e.len - e.trimB - 7, sea = e.w === 22 || e.w === 11;
    // cars at the kerb
    if (side > 0 ? e.parkR : e.parkL) {
      for (let s = e.trimA + 7, n = 0; s < end; n++) {
        const h = rnd(e.id * 3.7 + n * 1.31 + side * .7), [x, z, nx, nz] = place(e, s, side * (e.w / 2 - 1.08));
        const bay = side > 0 && e.row?.coast && e.w === 14 && z > 680;
        // The ordinary parking lottery also runs here. Leave the crossing
        const open = bay && x > -805 && x <= -735;
        const quay = bay && x > -735 && x < -605 || side > 0 && e.row?.coast && e.w === 14.5 && x < -1870;
        const kind = quay ? (h < .55 ? 'sedan' : 'suv') : h < .5 ? h < .2 ? 'sedan' : 'suv' : h < .72 ? 'mpv' : h < .85 ? 'hatch' : h < .95 ? 'van' : sea ? 'taxi' : 'truck', L = SIZE[kind][0];
        const bays = Math.abs((x + 396.2) * .7988 + (z + 2458.8) * .6016 - 178) < 156 && Math.abs((z + 2458.8) * .7988 - (x + 396.2) * .6016 - 12) < 8;      // Khu 5 tầng: cars in the bays, not at the kerb
        if (!open && !bays && (side < 0 || !e.quayOnly || quay) && rnd(n * 5.3 + e.id) < (quay ? .6 : bayChance(e.row?.on[0], sea ? .72 : .5, x, side)) && inside(x, z) && !onRoad(x, z, 2.5, e) && fits(x, z, nx, nz, kind)) {
          const fwd = e.one || side > 0 ? 1 : -1, v = dressCar(kind, h * 91 + e.id, true); v.still = true; if (stand(v, x, z, nz * fwd, -nx * fwd, 1.4)) { box(x, z, nz * fwd, -nx * fwd, L * .96, SIZE[kind][1] * .94); }
        }
        s += L + .9 + rnd(n * 2.9 + e.id) * 1.4;
      }
    }
  }
  return rings;
  }
  function drop(t) { for (const [k, c] of cells) { const l = c.filter(v => v.tile !== t.n); if (l.length !== c.length) l.length ? cells.set(k, l) : cells.delete(k); } }
  const blocked = (x, z, r = .5) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const v of cells.get(ck(Math.floor(x / CELL) + i, Math.floor(z / CELL) + j)) ?? []) if (Math.hypot(v.x - x, v.z - z) < r + (v.car ? 1.6 : .8)) return true; return false; };
  function near(x, z, r, f) {
    for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) { const c = cells.get(ck(i, j)); if (c) for (const v of c) { const d = Math.hypot(v.x - x, v.z - z); if (d < r) f(v, d); } }
  }
  return { near, blocked, add, drop };
}
