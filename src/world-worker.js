import { plantVerges, inRoadsideWoods, thickets } from './ba-thang-hai.js';
import { quayWalls } from './quay.js';
import { load as bring } from './fetch.js';
import { realOf } from './streets-real.js';
// Everything heavy about the city is worked out here, away from the page: first the whole-area parts (roads, levelled hills, far boxes, sea chart,
// coarse ground cover), then single tiles as the viewer moves. Results are plain arrays that change hands without being copied.
import { computeRoads, openRoads, levelRoads, makeStamps } from './roads.js';
import { makeHeight } from './height.js';
import { findDecks, makeWalk, toLine } from './walk.js';
import { openFar, boxIndoors, farBlocks } from './far-city.js';
import { chart } from './sea-chart.js';
import { coverPolys, paintCover, paintTile } from './cover.js';
import { makePlanOfStreets, walk as along } from './props-plan.js';
import { placeAll } from './props-place.js';
import { applyPlaces, hasHotel, houseKey } from './places.js';
import { quietBrands } from './brand-quiet.js';
import { makeLanes } from './vehicles-lanes.js';
import { dressHouses } from './townFront.js';
import { makePlan, setPaints } from './facadePlan.js';
import { shellOf, roofRows, yardRing } from './facadeShell.js';
import { makePlace, species, extras, hash as spot, patch } from './plants-place.js';
import { makeCollider } from './collide.js';
import { completePark } from './parkLayout.js';
import { replaced, replacedBox, made, inEstate, estateTrees, treeSize, KINDS, farRows, slotOf } from './khu5tang-plan.js';
import { STREET, streetScale, waterfrontTree, ENVELOPE, fitCrown, broadTree, crownStep, crownWidth, packTree, treeStep } from './plants-street.js';
import { inIsland } from './circles.js';
import { medians } from './streets-median.js';
import { frame } from './sites/halong/route.js';
import { levelFronts } from './sites/halong/lot.js';
import { SITES, taken, takenBox, cleared, onVerge, onRocks, siteRows, siteFar } from './sites/index.js';

let quay, planted = [], city, base, small, h, roads, land, walk, far, plan, polys, place, scope = { indoors: () => false }, ready = [], open;
const isOpen = new Promise(r => { open = r; }), send = (type, data, move = []) => postMessage({ type, ...data }, move);

// (`rim`: the pavement on its street side, where the street trees stand.) Mapped trees and houses where the completed park lies now, its steps to the sand included, make way for it.
let onPark = () => false; const gone = new Set();
function clearPark() {
  const S = city.seafront.ribbons.flat(), X = S.map(s => s[0]), Z = S.map(s => s[1]), x0 = Math.min(...X) - 90, x1 = Math.max(...X) + 90, z0 = Math.min(...Z) - 90, z1 = Math.max(...Z) + 90;
  onPark = (x, z, rim = 0) => x > x0 && x < x1 && z > z0 && z < z1 && S.some(([a, b, u, v, w]) => { const d = (x - a) * u + (z - b) * v; return Math.abs((x - a) * v - (z - b) * u) < 6 && d > -10 && d < w - rim; });
  for (let i = 0; i < far.n; i++) if (onPark(far.cx[i] / 2, far.cz[i] / 2)) { gone.add(i); far.hw[i] = far.hd[i] = 0; }
}
// The rocks under such a path lie just below the water: deeper than a scooter can wade (WADE in ride.js).
function reef(r) {
  const { x0, z0, nx, nz, step } = city.grid, R = 24; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < r.length; i += 2) { a = Math.min(a, r[i]); b = Math.max(b, r[i]); c = Math.min(c, r[i + 1]); d = Math.max(d, r[i + 1]); }
  for (let j = Math.max(Math.floor((c - R - z0) / step), 0); j <= Math.min((d + R - z0) / step, nz - 1); j++) for (let i = Math.max(Math.floor((a - R - x0) / step), 0); i <= Math.min((b + R - x0) / step, nx - 1); i++) {
    const k = j * nx + i, m = Math.min(Math.max((R - toLine(r, x0 + i * step, z0 + j * step)) / 16, 0), 1); if (h[k] < -1.25) h[k] += (-1.25 - h[k]) * m;
  }
}

async function start({ text, heights, farBuf, role, port, base: b, small: s }) {
  base = b; small = s; city = JSON.parse(text); plantVerges(city.cover); setPaints(city.paints); far = openFar(farBuf);
  const { grid } = city; h = new Float32Array(grid.nx * grid.nz); const raw = new Int16Array(heights); for (let i = 0; i < h.length; i++) h[i] = raw[i] * grid.scale;
  // The park at Bãi Sau is completed before anything looks at it; the page gets the result from the first worker.
  h = completePark(city, h); clearPark();
  land = makeHeight(grid, h); let decks;
  if (role !== 'second') {
    const data = computeRoads(city); roads = openRoads(data); levelRoads(city, h, land, roads); levelFronts(grid, h, land);
    const lines = k => (city[k] ?? []).map(i => city.roads[i][2]), tidal = lines('tidal'); tidal.forEach(reef); decks = findDecks(roads, land, { tidal, spans: [...lines('bridges'), ...lines('piers')], dikes: lines('dikes') });
    port?.postMessage({ data, h, decks }); send('field', { data, h, decks, front: city.seafront });
  } else {
    const f = await new Promise(r => { port.onmessage = e => r(e.data); }); roads = openRoads(f.data); h.set(f.h); decks = f.decks;
  }
  quay = quayWalls(city, roads, land);
  walk = makeWalk({ roads, land, front: city.seafront, decks });
  if (role !== 'second') { const { hw, hd } = far; far.hw = hw.slice(); far.hd = hd.slice(); for (let i = 0; i < far.n; i++) if ([replacedBox, takenBox].some(f => f(far.cx[i] / 2, far.cz[i] / 2, hw[i] / 10, hd[i] / 10, far.angle[i] / 256 * Math.PI))) far.hw[i] = far.hd[i] = 0;      // Khu 5 tầng brings its own
    const blocks = [...farBlocks(far, city.far, land, small ? 3 : 2, city.paints), farRows(land, slotOf(city)), ...siteFar(city, land)]; far.hw = hw; far.hd = hd; send('far', { blocks }, blocks.map(b => b.D.buffer)); }
  polys = coverPolys(city.cover);
  const boxes = boxIndoors(far, .6);
  const streetsOf = () => { const p = makePlanOfStreets(city, land, roads, boxes), { info } = p; p.info = r => { const I = info(r), i = r.p.length >> 2 << 1; return inEstate(r.p[i], r.p[i + 1]) || cleared(r.p[i], r.p[i + 1]) ? { ...I, buried: true } : I; }; return p; };      // no poles between the blocks of Khu 5 tầng
  if (role !== 'second') {
    plan = streetsOf();
    const houses = boxIndoors(far, 1.2);                  // no traffic through houses, nor where a road is under water
    const run = makeLanes({ city, height: land, indoors: (x, z) => houses(x, z) || land(x, z) < -.15 && walk.deck(x, z) < 0, signals: plan.signals }); let r; while (!(r = run.next()).done); const skip = new Uint8Array(r.value.count); for (const i of r.value.bad) skip[i] = 1;
    // where lamps glow in the distance, before their tile is there: x, y, z, warmth, tile slot
    const L = [], { x0, z0, size } = city.tile;
    for (const r of plan.runs) { if (r.w < 4 || plan.info(r).bare && r.w < 5) continue; const gap = r.w >= 8 ? 34 : r.w >= 5 ? 40 : 75; for (let s = gap / 2, k = 0; s < r.len; s += gap, k++) { const o = along(r, s), q = r.w >= 10 && k & 1 ? -1 : plan.info(r).side, x = o.x - o.dz * q * r.w / 2, z = o.z + o.dx * q * r.w / 2; if (walk.height(x, z) > 0) L.push(x, land(x, z) + 8.5, z, r.w >= 8 ? .6 + .4 * spot(x, z, 5) : spot(x, z, 5) * .8, Math.floor((x - x0) / size) + Math.floor((z - z0) / size) * 64); } }
    send('plan', { signals: plan.signals, skip, lamps: new Float32Array(L) });
  }
  if (role !== 'first') {
    const W = small ? 1024 : 2048, wide = (grid.nx - 1) * grid.step, deep = (grid.nz - 1) * grid.step, k = W / wide, H = Math.round(deep * k), rings = [];
    for (let i = 0; i < far.n; i++) { const x = far.cx[i] / 2, z = far.cz[i] / 2, a = far.hw[i] / 10, b = far.hd[i] / 10, t = far.angle[i] / 256 * Math.PI, c = Math.cos(t), s = Math.sin(t); rings.push([x + a * c - b * s, z + a * s + b * c, x - a * c - b * s, z - a * s + b * c, x - a * c + b * s, z - a * s - b * c, x + a * c + b * s, z + a * s - b * c]); }
    const c = paintCover(polys, rings, city.seafront.lots, grid.x0, grid.z0, W, H, k); send('cover', { cover: c }, [c.A.buffer, c.B.buffer]);
    const bed = chart(grid, h); send('sea', { bed }, [bed.buffer]);
  }
  plan ??= streetsOf();
  place = makePlace(city, land, (x, z) => scope.indoors(x, z)); open();
}

// ---- tiles
const TONE = [.6, .28, .1];
const files = new Map(), MOST = () => small ? 30 : 80;
const load = k => {
  if (!city.tiles[k]) return Promise.resolve({ buildings: [], trees: [] });
  let f = files.get(k); if (f) { files.delete(k); files.set(k, f); return f; }
  const file = d => bring(`${base}data/${d}/${k}.json`, 'json', { tries: 2 });
  // Measured street trees (scripts/street_trees.py): five whole numbers each, x and z from the tile corner, kind, height and crown, in decimetres.
  // They join the others as x, z, 100 + (pit << 4) + kind + size / 4, so that everything that asks for trees sees them.
  const known = t => {
    const { x, z } = box(...k.split('_').map(Number)), l = t.street ?? [], out = [];
    for (let i = 0; i < l.length; i += 5) {
      const u = x + l[i] / 10, v = z + l[i + 1] / 10, kind = l[i + 2], h = l[i + 3] / 10;
      if (inEstate(u, v) || atSignal(u, v) || takenBox(u, v, .3, .3, 0) || onStreet(u, v)) continue;
      // Small palms and flowering trees on avenue grass strips are not shop trees.
      const young = (kind === 32 + 8 || kind === 32 + 4) && h < 7 && realOf(city.roads[place.road(u, v).id]?.[3])?.avenue;
      const size = streetScale(kind, h, l[i + 4] / 10, young) * (young || !broadTree(kind) ? 1 : 1.2);
      out.push(u, v, packTree(kind, size, young ? 0 : crownStep(kind, l[i + 4] / 10, size)));
      // Areca palms on the median of Lê Hồng Phong stand three to a clump (527257746959930, 550441681037757).
      if (kind === 32 + 7 && realOf(city.roads[place.road(u, v).id]?.[3])?.low) for (const [d, k] of [[.55, .86], [-.5, .74]]) out.push(u + d * .8, v + d * .6 + .2 * k, packTree(kind, size * k, 0));
    }
    // Young flowering trees, 920543823570090. Stay within the narrow strip.
    if (x < 4260 && x + city.tile.size > 3990 && z < -5450 && z + city.tile.size > -5670) {
      for (let u = small ? 4000 : 3998; u < 4256; u += small ? 12 : 8) {
        const v = -5627.88 - (u-4222)*.67;
        if (u < x || u >= x + city.tile.size || v < z || v >= z + city.tile.size) continue;
        let gap = .34, best;
        for (let w=v-1; w<=v+1; w+=.05) {
          const d=roads.probe(u,w).dc;
          if (d>gap) { gap=d; best=w; }
        }
        if (!best || atSignal(u,best)) continue;
        let free=true;
        for (let i=0;i<out.length;i+=3) if (Math.hypot(out[i]-u,out[i+1]-best)<3) free=false;
        if (free) out.push(u,best,136+(.36+.035*Math.sin(u))/4);
      }
    }
    return out;
  };
  f = Promise.all([file('t'), file('p').catch(() => null)]).then(([t, p]) => { for (const [n, ring, a, b] of city.trim?.[k] ?? []) { t.buildings[n][2] = ring; if (p?.houses?.[a]) p.houses[b] = p.houses[a]; } return { ...t, trees: [...t.trees, ...known(t)].filter((_, i, a) => { i -= i % 3; return !inIsland(a[i],a[i+1]) && !onRocks(a[i], a[i + 1]) && !onPark(a[i], a[i + 1], a[i + 2] >= 100 ? 2.5 : 0); }), houses: p?.houses }; }); f.catch(() => files.delete(k));
  files.set(k, f); if (files.size > MOST()) files.delete(files.keys().next().value); return f;
};
const onStreet = (x, z) => roads.probe(x, z).dc < .3;      // lanes joined into one street are wider here than in world.json
const atSignal = (x, z) => plan.signals.some(s => Math.abs(s.x - x) < 60 && Math.abs(s.z - z) < 60 && s.heads.some(h => Math.hypot(h.x - x, h.z - z) < 1.6));
let names = null; const streetNames = () => names ??= fetch(`${base}data/p/streets.json`).then(r => r.ok ? r.json() : null).catch(() => null);      // real names; the city still stands without them
const box = (i, j) => { const { size, x0, z0 } = city.tile; return { x: x0 + i * size, z: z0 + j * size, size }; };
// The tile with its eight neighbours: own buildings first.
async function around(i, j) {
  const all = await Promise.all([[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]].map(async ([a, b]) => { const k = `${i + a}_${j + b}`; return { k, first: city.far[k]?.[0] ?? 0, ...await load(k) }; }));
  let own = 0; const buildings = [], ids = [], trees = [], b = box(i, j), near = r => r[0] > b.x - 130 && r[0] < b.x + b.size + 130 && r[1] > b.z - 130 && r[1] < b.z + b.size + 130;
  all.forEach((t, n) => { t.buildings.forEach((v, q) => { if ((!n || near(v[2])) && !gone.has(t.first + q) && !replaced(v[2]) && !taken(v[2])) { if (!n) own++; buildings.push(v); ids.push(t.first + q); } }); for (let q = 0; q < t.trees.length; q += 3) if ((!n || near([t.trees[q], t.trees[q + 1]])) && !cleared(t.trees[q], t.trees[q + 1])) trees.push(t.trees[q], t.trees[q + 1], t.trees[q + 2]); });
  const solid = buildings.length, mine = []; [...made, ...siteRows].forEach((m, n) => { if (!near([m.x, m.z])) return; buildings.push(m.row); ids.push(1e6 + n); if (Math.floor((m.x - b.x) / b.size) === 0 && Math.floor((m.z - b.z) / b.size) === 0) mine.push(m.row); });
  const E = estateTrees(city.roads), add = []; for (let q = 0; q < E.length; q += 3) if (E[q] >= b.x && E[q] < b.x + b.size && E[q + 1] >= b.z && E[q + 1] < b.z + b.size) add.push(E[q], E[q + 1], E[q + 2] + 10);
  let kept = 0; const T = all[0].trees; for (let q = 0; q < T.length; q += 3) if (!cleared(T[q], T[q + 1])) kept += 3; trees.splice(kept, 0, ...add);
  return { buildings, ids, trees, houses: Object.assign({}, ...all.map(t => t.houses)), own, solid, mine, yards: (all[0].yards ?? []).filter(w => { const r = yardRing(w), x = (r[0] + r[4]) / 2, z = (r[1] + r[5]) / 2; return !inEstate(x, z) && !cleared(x, z); }).concat(quay.get(all[0].k) ?? []), ownTrees: kept + add.length };
}
let last = null; const colliderOf = (key, t) => last?.key === key ? last.c : (last = { key, c: makeCollider(t.buildings, []) }).c;
let nearSegs = null;
function roadsNear(b, pad) {                              // numbers of the roads that touch a square
  nearSegs ??= city.roads.map(([, , p]) => { let a = 1e9, c = -1e9, d = 1e9, e = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); d = Math.min(d, p[i + 1]); e = Math.max(e, p[i + 1]); } return [a, c, d, e]; });
  const out = []; nearSegs.forEach((q, i) => { if (q[0] < b.x + b.size + pad && q[1] > b.x - pad && q[2] < b.z + b.size + pad && q[3] > b.z - pad) out.push(i); }); return out;
}
const streetsNear = (b, pad) => { const out = []; roads.streets.forEach((st, i) => { st.box ??= (() => { let a = 1e9, c = -1e9, d = 1e9, e = -1e9; for (let q = 0; q < st.p.length; q += 2) { a = Math.min(a, st.p[q]); c = Math.max(c, st.p[q]); d = Math.min(d, st.p[q + 1]); e = Math.max(e, st.p[q + 1]); } return [a, c, d, e]; })(); const q = st.box; if (q[0] < b.x + b.size + pad && q[1] > b.x - pad && q[2] < b.z + b.size + pad && q[3] > b.z - pad) out.push(i); }); return out; };
const planOf = (t, b, own = t.own) => { const p = makePlan(t.buildings, land, roadsNear(b, 60).map(i => city.roads[i]), t.ids, own, q => hasHotel(t, houseKey(q)), q => t.houses?.[houseKey(q)]); applyPlaces(p, t); quietBrands(p); return p; };

// Furniture as rows of 20 numbers (matrix, tint), sorted by 40 m cell and kind; cells: [cell, from, to] and kinds as numbers.
const GRID = 40, cellId = (x, z) => (Math.floor(x / GRID) + 500) * 1000 + Math.floor(z / GRID) + 500;
function sorted(n, cellOf) { const order = Array.from({ length: n }, (_, i) => i), c = Float64Array.from(order, cellOf), cells = []; order.sort((a, b) => c[a] - c[b]); order.forEach((i, k) => { if (!k || c[order[k - 1]] !== c[i]) cells.push(c[i], k, k); cells[cells.length - 1] = k + 1; }); return { order, cells: new Float64Array(cells) }; }
function rowsOf(I, names) {
  const F = 12, n = I.length / F, T = new Float32Array(n * 20), kinds = new Uint8Array(n), { order, cells } = sorted(n, i => cellId(I[i * F + 1], I[i * F + 3]));
  order.forEach((i, k) => {
    const a = i * F, o = k * 20, s = I[a + 5], c = Math.cos(I[a + 4]), d = Math.sin(I[a + 4]), t = I[a + 6], u = Math.cos(I[a + 7]), v = Math.sin(I[a + 7]), ct = Math.cos(t), st = Math.sin(t), q = 1 - ct;
    const R = [u * u * q + ct, v * st, u * v * q, -v * st, ct, u * st, u * v * q, -u * st, v * v * q + ct];        // columns of the lean, applied after the turn
    const put = (col, x, y, z) => { for (let r = 0; r < 3; r++) T[o + col * 4 + r] = (R[r] * x + R[3 + r] * y + R[6 + r] * z) * s; }; put(0, c, 0, -d); put(1, 0, 1, 0); put(2, d, 0, c);
    T[o + 12] = I[a + 1]; T[o + 13] = I[a + 2]; T[o + 14] = I[a + 3]; T[o + 15] = 1; for (let j = 0; j < 4; j++) T[o + 16 + j] = I[a + 8 + j]; kinds[k] = names.indexOf(I[a]);
  });
  return { table: T, kinds, cells };
}
function strands(C, pick) {
  const ids = []; for (let i = 0; i < C.length / 12; i++) if (pick(i)) ids.push(i); const { order, cells } = sorted(ids.length, q => cellId((C[ids[q] * 12] + C[ids[q] * 12 + 4]) / 2, (C[ids[q] * 12 + 2] + C[ids[q] * 12 + 6]) / 2)), T = new Float32Array(ids.length * 12);
  order.forEach((q, k) => { for (let j = 0; j < 12; j++) T[k * 12 + j] = C[ids[q] * 12 + j]; }); return { T, cells };
}

const JOBS = {
  async shell(i, j) {
    const t = await around(i, j), p = dressHouses(planOf(t, box(i, j))), shell = shellOf(p, t.yards, land), tops = roofRows(p);
    return [{ shell, tops }, [shell.pos, shell.nor, shell.col, shell.w, shell.inf, shell.index, ...tops].map(a => a.buffer)];
  },
  async cover(i, j) {
    const t = await around(i, j), b = box(i, j), c = paintTile(polys, t.buildings.map(v => v[2]), city.seafront.lots, b.x, b.z, b.size);
    return [{ A: c.A, B: c.B }, [c.A.buffer, c.B.buffer]];
  },
  async trees(i, j, names) {
    const t = await around(i, j), b = box(i, j), P = place, X = []; scope = colliderOf(`${i}_${j}`, t);
    const put = (name, x, y, z, s, street = false, wide = 1, tone = null) => {     // x, y, z, size, turn, model, bright, warm
      if (onRocks(x, z)) return;
      const q = spot(x, z, 21), hill = P.hill(x, z), wild = hill ? patch(x, z, 60) - .5 : 0;
      if (street && x < -990 && z < -400) [name, s] = waterfrontTree(x, z, name, s);
      // Encode width in the fractional model index, keeping eight floats
      // per tree. Narrow, round and spreading forms share a draw call.
      const emit = (bright, warm) => {
        const [turn, width] = street && ENVELOPE[name]
          ? fitCrown(scope, x, z, name, s, q * 6.283, wide * [.9, 1, 1.12][Math.floor(spot(x, z, 24) * 3)])
          : [q * 6.283, 1];
        X.push(x, y, z, s, turn, names.indexOf(name) + (width - 1) * .25, bright, warm);
      };
      if (tone !== null) { emit(tone * (.85 + spot(x, z, 22) * .3), .01); return; }
      const profile = street && realOf(city.roads[P.road(x, z).id]?.[3]);
      // 591478253384572, 2507058403026825. Keep the younger park row separate.
      const streetName = profile && profile.on[0], park = streetName === 'Thùy Vân', front = streetName === 'Quang Trung';
      // 1787666015335771: pale new foliage in the narrow strip, deep shade behind the footway.
      if (streetName === 'Đường 3 Tháng 2' && name === 'muong' && s < .4) {
        name = 'non';
        s *= 3.2;
        emit(1.1 + q * .3, .04);
        return;
      }
      // Me trên vỉa hè 30 Tháng 4 (573260738828078, 1302915377708856).
      if (streetName === 'Đường 30 Tháng 4' && name === 'me' && x >= 3300 && (x < 7000 || x > 7130)) {
        s = Math.min(9 / 7.7, Math.max(7 / 7.7, s));
        wide *= 1.1;
        emit(1.08 + q * .18, .03);
        return;
      }
      // Reuse the small tree mesh on both islands in light mode.
      if (small && streetName === 'Đường 3 Tháng 2' && name === 'muong') {
        name = 'me';
        s *= 1.5;
        wide = 1.32;
      }
      if (streetName === 'Đường 3 Tháng 2' && ['xacu', 'sao', 'dau'].includes(name)) {
        if (small && name === 'xacu') {
          name = x < 2800 || x > 4200 && x < 5750 ? 'dau' : 'sao';
          wide = 1.54;
        }
        emit(.54 + q * .21, .015);
        return;
      }
      if (!street && inRoadsideWoods(x, z)) {
        if (name === 'keo' || name === 'tro') s *= 1.65;
        emit(.54 + .28 * q, -.05);
        return;
      }
      if (front || park || streetName === 'Trần Phú' || streetName === 'Hạ Long' || (!street && hill && x < 800 && z > -5000)) {
        const shade = patch(x, z, 46), warm = park ? -.31 : front ? -.035 : z < -1400 ? -.045 : -.12;
        // Negative brightness selects a less saturated green on both LODs
        // without adding another attribute to the instance buffer.
        const bright = .44 + shade * .42 + spot(x, z, 22) * .18;
        const broad = name === 'bang' || name === 'phuong' || name === 'sao';
        // Scale the existing crowns, keeping trunks out of doors and driveways.
        if (street && broad) s *= front ? 1.28 : park ? (z > 60 ? 1.12 : .84) : x < -1350 && z < -3500 ? 1.18 : 1.09;
        emit(park || front ? bright : -bright, warm + (spot(x, z, 23) - .5) * .14);
        return;
      }
      // Dark, full green against the sky, as in the photos; the pale leaves made every row look young.
      if (street) { emit(TONE[0] + patch(x, z, 46) * TONE[1] + spot(x, z, 22) * .16, TONE[2] + (spot(x, z, 23) - .5) * .16); return; }
      emit(1.12 + spot(x, z, 22) * .36 + wild * .25, .06 + (spot(x, z, 23) - .5) * .16 + wild * .3);
    };
    for (let q = 0; q < t.ownTrees; q += 3) { const x = t.trees[q], z = t.trees[q + 1], k = t.trees[q + 2], [name, s] = k >= 100 ? [STREET[(Math.floor(k) - 100) & 15][0], k % 1 * 4] : k > 9 ? [KINDS[k - 10], treeSize(x, z, k - 10)] : species(P, x, z, k, false); put(name, x, land(x, z), z, s, k >= 100, k >= 100 ? crownWidth(treeStep(k)) : 1); }
    for (const [x0, z0, x1, z1] of thickets) {
      const count = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / (small ? 8 : 3.4));
      for (let i = 0; i <= count; i++) {
        const x = x0 + (x1 - x0) * i / count, z = z0 + (z1 - z0) * i / count;
        if (x < b.x || x >= b.x + b.size || z < b.z || z >= b.z + b.size) continue;
        if (P.road(x, z).d <= 3 || !P.clear(x, z, .65)) continue;
        const scale = .31 + spot(x, z, 9) * .28;
        // In light mode use only the crown of the island mesh as a bush.
        if (small) put('me', x, land(x, z) - 4 * scale, z, scale);
        else put('bui', x, land(x, z), z, scale);
      }
    }
    // Greenery over the stone crest (1775618286680224). Roots sit on
    // the coping, leaving gates and the lamp strip clear.
    if (!small && b.x < -300 && b.x+b.size > -1250 && b.z < 1100 && b.z+b.size > 250) {
      for (const [a,end,h] of [[1064,1152,2.2],[1396,1458,2.7],[1469,1511,2.1],[1916,1974,2.6]]) {
        // Match the wall bays in halong/coast.js. The first and last
        // bays at the side streets are missing, even if their centre is clear.
        const n = Math.ceil((end-a)/4.5);
        for (let j = 0; j < n; j++) {
          if ((a === 1396 && !j) || (a === 1469 && (j < 2 || j >= n-3))) continue;
          const at = k => frame(a+(end-a)*k/n).at(-9.95);
          const [u,v] = at(j), [r,t] = at(j+1), x = (u+r)/2, z = (v+t)/2;
          if (x < b.x || z < b.z || x >= b.x+b.size || z >= b.z+b.size || roads.probe(x,z).dc < 1.6 || !P.clear(x,z,.7)) continue;
          put(spot(x,z,19) < .18 ? 'giay' : 'bui',x,(land(u,v)+land(r,t))/2+h-.12,z,.85+spot(x,z,4)*.55);
        }
      }
    }
    // Planters use the city tree instances, including their distant silhouettes.
    for (const site of SITES) if (site.garden) {
      const [X,Z] = site.at, a = site.turn ?? 0, c = Math.cos(a), l = Math.sin(a);
      for (const [u,v,size,y,name = 'bui',lift = 0,tone = null] of site.garden) {
        const x = X + u*c + v*l, z = Z - u*l + v*c;
        if (x < b.x || z < b.z || x >= b.x+b.size || z >= b.z+b.size) continue;
        put(name, x, y == null ? land(x,z) + lift : Math.max(0,land(X,Z)) + y, z, size, name === 'phuong', 1, tone);
      }
    }
    for (let q = 0; q < planted.length; q += 4) { const x = planted[q], z = planted[q + 2]; if (x < b.x || z < b.z || x >= b.x + b.size || z >= b.z + b.size) continue; const [name, s] = species(P, x, z, planted[q + 3], true); put(name, x, planted[q + 1], z, s); }
    const row = new Set(), cell = (x, z) => Math.floor(x / 3) * 100003 + Math.floor(z / 3); for (let q = 0; q < t.trees.length; q += 3) if (t.trees[q + 2] >= 100) for (const u of [-3, 0, 3]) for (const v of [-3, 0, 3]) row.add(cell(t.trees[q] + u, t.trees[q + 1] + v));
    for (const e of extras(P, b, t.buildings.slice(0, t.own), small)) if (!inIsland(e[1], e[2]) && !cleared(e[1], e[2]) && !row.has(cell(e[1], e[2]))) put(e[0], e[1], land(e[1], e[2]), e[2], e[3]);
    const cells = new Map(), n = X.length / 8, T = new Float32Array(X.length), S = []; let at = 0;         // sorted by 48 m cells, each with a sphere round it
    for (let q = 0; q < n; q++) { const k = Math.floor(X[q * 8] / 48) * 10007 + Math.floor(X[q * 8 + 2] / 48), l = cells.get(k); l ? l.push(q) : cells.set(k, [q]); }
    for (const ids of cells.values()) {
      const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], from = at;
      for (const q of ids) { for (let k = 0; k < 8; k++) T[at * 8 + k] = X[q * 8 + k]; for (let k = 0; k < 3; k++) { const v = X[q * 8 + k] + (k === 1 ? 4 : 0); lo[k] = Math.min(lo[k], v); hi[k] = Math.max(hi[k], v); } at++; }
      S.push((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2, Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2 + 8, from, at);
    }
    return [{ rows: T, blocks: new Float32Array(S) }, [T.buffer]];
  },
  // furniture, ramps, marks on the ground, and what one can bump into
  async street(i, j, kinds) {
    const titles = await streetNames(), t = await around(i, j), b = box(i, j), c = colliderOf(`${i}_${j}`, t), ids = streetsNear(b, 40), ramps = [];
    const inside = (x, z) => x >= b.x && z >= b.z && x < b.x + b.size && z < b.z + b.size;
    // Find the actual kerb on the line out from the door, including on oblique plots.
    const distance = (x, z) => roads.probe(x, z).dc;
    const ramp = (x, z, nx, nz, deep, half) => {
      let d = deep;
      for (let i = 0; i < 3; i++) d += distance(x + d * nx, z + d * nz);
      x += d * nx; z += d * nz;
      if (d < 1 || d > 16 || !inside(x, z) || cleared(x, z) || walk.onFront(x, z) || walk.deck(x, z) >= land(x, z) || Math.abs(distance(x, z)) > .02) return;
      const ux = (distance(x, z + .1) - distance(x, z - .1)) * 5, uz = (distance(x - .1, z) - distance(x + .1, z)) * 5;
      const w = half > 2.6 ? .92 : .61;
      if (uz * nx - ux * nz < .8 || roads.probe(x - nx * .3, z - nz * .3).dp >= 0) return;
      for (const v of [-w, w]) if (Math.abs(distance(x + ux * v, z + uz * v)) > .025) return;
      ramps.push({ x, z, ux, uz, nx: uz, nz: -ux, w });
    };
    const stamps = makeStamps(roads, b, ids, t.trees, small), own = [...t.buildings.slice(0, t.own), ...t.mine, ...t.yards.map(w => [2, 0, yardRing(w)])];
    // Yard walls and gates are too thin for the six indoor point samples.
    const yards = t.yards.map(([x, z, a, b]) => [x, z, a - x, b - z]);
    const yardClear = (x, z, r) => yards.every(([a, b, u, v]) => {
      const t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v || 1)));
      return Math.hypot(x - a - t * u, z - b - t * v) > r + .2;
    });
    const f = placeAll({ city, land, height: walk.height, plan, scope: { ...b, roads: roadsNear(b, 140), buildings: t.buildings, trees: t.trees, indoors: (x, z) => c.indoors(x, z) || cleared(x, z) || onVerge(x, z), names: titles, fronts: planOf(t, b, t.solid), ramp, yardClear, distance } }, small);
    const green = medians(roads, walk.height, b, ids, t.trees), things = rowsOf(f.items, kinds), C = f.cables, wires = strands(C, () => true), thick = strands(C, i => C[i * 12 + 3] > .0075 && (i % 2 || C[i * 12 + 3] > .02));
    const L = f.lamps, lamps = new Float32Array(L.length * 12); L.forEach((l, k) => lamps.set([l.px, l.py, l.pz, l.r, l.sx, l.sz, l.dx, l.dz, l.x, l.y, l.z, l.warm], k * 12));
    return [{ green, meals: f.meals, bikes: f.bikes, foot: f.foot, ramps, stamps, things, wires, thick, posts: new Float32Array(f.posts), lamps, obstacles: f.obstacles, corners: f.corners, buildings: own, trees: t.trees.slice(0, t.ownTrees) }, [...green ? [green.pos.buffer, green.nor.buffer, green.uv.buffer, green.col.buffer] : [], stamps.D.buffer, stamps.cells.buffer, stamps.list.buffer, things.table.buffer, wires.T.buffer, thick.T.buffer, lamps.buffer]];
  },
  async near(i, j) {                                     // the plan of every house, for the detail in front of its walls
    const t = await around(i, j), p = dressHouses(planOf(t, box(i, j))); for (const b of p) { b.ring = null; } return [{ plan: p }, []];
  },
};
onmessage = async ({ data: m }) => {
  if (m.type === 'start') return start(m).catch(e => send('error', { error: String(e.stack ?? e) }));
  if (m.type === 'planted') { planted = m.trees; return; }      // trees of the park, laid out by seafront.js; sent before any tile is asked for
  await isOpen;
  try { const [data, move] = await JOBS[m.kind](m.i, m.j, m.names); send('tile', { id: m.id, data }, move); } catch (e) { send('tile', { id: m.id, error: String(e.stack ?? e) }); }
};
