import { openStrip } from './ba-thang-hai.js';
import { frame } from './sites/halong/route.js';
import { inIsland } from './circles.js';
import { STRIPE } from './roads.js';
import { walk } from './props-plan.js';
import { CYCLE, GO, WARN, LAMP, POLE, TALL } from './props-clock.js';
import { shopPavement } from './shop-pavement.js';
import { hash } from './props-hash.js';
import { SIGN, pennantAt, NAMEPLATE, signAt } from './props-atlas.js';

// Decides what stands where. Everything follows from positions, so the city is the same on every visit.
const key = (i, j) => (i + 4096) * 8192 + j + 4096, add = (m, k, v) => { const l = m.get(k); l ? l.push(v) : m.set(k, [v]); };

// Works on one tile: `scope` = { x, z, size, roads (ids near it), buildings, trees (of the tile and its neighbours) }, `plan` = props-plan.js.
// Everything is worked out a little beyond the border and then kept only inside, so neighbouring tiles agree on what stands between them.
const PAD = 95, METAL = [[.4, .37, .32], [.11, .2, .26], [.38, .42, .43], [.3, .32, .33], [.1, .38, .67], [.017, .065, .045]];
export function placeAll(ctx, slim) {
  const { city, land, plan, scope } = ctx, { indoors } = scope, height = (x, z) => ctx.height(x, z);
  const far = (x, z, m) => x < scope.x - m || z < scope.z - m || x >= scope.x + scope.size + m || z >= scope.z + scope.size + m;
  const items = [], cables = [], posts = [], lamps = [], obstacles = [], corners = [];
  const plain = id => title(id) === 'Bình Giã';            // streets-real.js: `plain`
  const title = id => scope.names?.streets[scope.names.roads[id]];     // real street names, when the data has them
  const lin = {}, tintOf = c => lin[c] ??= [1, 3, 5].map(i => (parseInt(c.slice(i, i + 2), 16) / 255) ** 2.2);

  // --- what is where: roads, trees, things already placed, building walls, the seafront park
  const G = 16, roads = new Map(), trunks = new Map(), taken = new Map(), walls = new Map(), park = new Set();
  const cell = (x, z) => key(Math.floor(x / G), Math.floor(z / G));
  scope.roads.forEach(id => { const [, w, p] = city.roads[id];
    for (let i = 0; i + 3 < p.length; i += 2) { const r = w / 2 + 15, a = p[i], b = p[i + 1], c = p[i + 2], d = p[i + 3]; if (far((a + c) / 2, (b + d) / 2, PAD + 40 + Math.hypot(c - a, d - b) / 2)) continue;
      for (let u = Math.floor((Math.min(a, c) - r) / G); u <= Math.floor((Math.max(a, c) + r) / G); u++) for (let v = Math.floor((Math.min(b, d) - r) / G); v <= Math.floor((Math.max(b, d) + r) / G); v++) add(roads, key(u, v), [a, b, c, d, w, id]); }
  });
  const near = { d: 99, x: 0, z: 0, w: 0, id: -1 };      // nearest carriageway edge; d < 0 on the road
  const road = (x, z, skip = -1, face) => { near.d = 99; near.id = -1; for (const s of roads.get(cell(x, z)) ?? []) { if (s[5] === skip || face && s[4] < 3.5) continue; const ex = s[2] - s[0], ez = s[3] - s[1], t = Math.min(Math.max(((x - s[0]) * ex + (z - s[1]) * ez) / (ex * ex + ez * ez || 1), 0), 1), px = s[0] + ex * t, pz = s[1] + ez * t, d = Math.hypot(x - px, z - pz) - s[4] / 2; if (face && (px - x) * face.nx + (pz - z) * face.nz < .78 * Math.hypot(px - x, pz - z)) continue; if (d < near.d) { near.d = d; near.x = px; near.z = pz; near.w = s[4]; near.id = s[5]; } } return near; };
  const T = scope.trees; for (let i = 0; i < T.length; i += 3) add(trunks, cell(T[i], T[i + 1]), [T[i], T[i + 1], .35]);
  const hit = (map, x, z, r) => { const i = Math.floor(x / G), j = Math.floor(z / G); for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) for (const t of map.get(key(a, b)) ?? []) if (Math.hypot(t[0] - x, t[1] - z) < t[2] + r) return true; return false; };
  scope.buildings.forEach(([h, , r], id) => { for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) add(walls, cell((r[i] + r[j]) / 2, (r[i + 1] + r[j + 1]) / 2), [r[j], r[j + 1], r[i], r[i + 1], h, id]); });
  for (const r of city.seafront.ribbons) for (const [x, z, a, b, w] of r) for (let d = -30; d <= w; d += 5) park.add(key(Math.floor((x + a * d) / 8), Math.floor((z + b * d) / 8)));
  const [qx, qz, qa] = city.seafront.square, inPark = (x, z) => { if (park.has(key(Math.floor(x / 8), Math.floor(z / 8)))) return true; const dx = x - qx, dz = z - qz, u = dx * Math.cos(qa) - dz * Math.sin(qa), v = dx * Math.sin(qa) + dz * Math.cos(qa); return Math.abs(u) < 110 && v > -51 && v < 48; };
  const marks = [[city.marks.christ, 45], [city.marks.lighthouse, 24], [city.marks.bachdinh, 34], [city.marks.honba, 45]];
  const { x0, z0, nx: gx, nz: gz, step } = city.grid, x1 = x0 + (gx - 1) * step - 8, z1 = z0 + (gz - 1) * step - 8;      // roads run on past the edge of the land
  const open = (x, z, gap) => (city.boxes ?? []).some(([a, b, c, d, w]) => { const ex = c - a, ez = d - b, l = Math.hypot(ex, ez), s = ((x - a) * ex + (z - b) * ez) / l; return Math.max(-s, s - l) < STRIPE + gap && Math.abs((x - a) * ez - (z - b) * ex) / l < w / 2 + gap; });      // inside a junction
  const clear = (x, z, r, gap = r, tree = r) => {        // room for a thing of radius r, at least `gap` from any carriageway
    if (inIsland(x, z) || road(x, z).d < gap || open(x, z, gap) || plan.edge(x, z) < Math.min(gap, .3) || x < x0 + 8 || z < z0 + 8 || x > x1 || z > z1 || inPark(x, z) || indoors(x, z) || hit(taken, x, z, r) || hit(trunks, x, z, tree) || land(x, z) < .6) return false;
    for (let a = 0; a < 6; a++) if (indoors(x + Math.cos(a * 1.047) * r, z + Math.sin(a * 1.047) * r)) return false;
    for (const [m, q] of marks) if (Math.hypot(x - m[0], z - m[1]) < q) return false;
    return true;
  };
  const put = (kind, x, z, dx, dz, { r = .3, y, s = 1, lean = 0, leanTo = 0, tint, data = 0, solid = 0, own = true } = {}) => {   // (dx, dz) is the way it faces
    if (!far(x, z, 0)) items.push(kind, x, y ?? height(x, z), z, Math.atan2(dx, dz), s, lean, leanTo, ...(Array.isArray(tint) ? tint : tint ? tintOf(tint) : [1, 1, 1]), data);
    if (own) add(taken, cell(x, z), [x, z, r]); if (solid) stop(x, z, solid);
  };
  const stop = (x, z, r) => { if (!far(x, z, 0)) obstacles.push(x, z, r); };
  const cable = (a, b, sag, r, c = 0) => { if (far((a[0] + b[0]) / 2, (a[2] + b[2]) / 2, 0)) return; const v = .008 + c * .02; cables.push(a[0], a[1], a[2], r, b[0], b[1], b[2], sag, v, v, v * 1.08, 1); };

  const { nodes, runs, median } = plan, nodeAt = new Map(); for (const n of nodes) if (!far(n.x, n.z, 160)) add(nodeAt, cell(n.x, n.z), [n.x, n.z, n.w / 2 + 5]);
  const atJunction = (x, z, r) => { const i = Math.floor(x / G), j = Math.floor(z / G); for (let a = i - 2; a <= i + 2; a++) for (let b = j - 2; b <= j + 2; b++) for (const t of nodeAt.get(key(a, b)) ?? []) if (Math.hypot(t[0] - x, t[1] - z) < t[2] + r) return true; return false; };
  const coast = (x, z) => { for (let a = 0; a < 8; a++) if (land(x + Math.cos(a * .785) * 75, z + Math.sin(a * .785) * 75) < .1) return true; return false; };
  const wallNear = (x, z, far, out) => { out.length = 0; const i = Math.floor(x / G), j = Math.floor(z / G); for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) for (const q of walls.get(key(a, b)) ?? []) { const ex = q[2] - q[0], ez = q[3] - q[1], t = Math.min(Math.max(((x - q[0]) * ex + (z - q[1]) * ez) / (ex * ex + ez * ez || 1), .15), .85), px = q[0] + ex * t, pz = q[1] + ez * t, d = Math.hypot(px - x, pz - z); if (d < far && d > .8) out.push([d, px, pz, q[4], q[5]]); } return out.sort((m, n) => m[0] - n[0]); };
  const lampLight = (x, y, z, px, pz, dx, dz, r, warm) => { if (far(px, pz, 0)) return; const e = 5, h = height(px, pz); lamps.push({ x, y, z, px, py: h + .02, pz, r, dx, dz, warm, sx: (land(px + e, pz) - land(px - e, pz)) / (2 * e), sz: (land(px, pz + e) - land(px, pz - e)) / (2 * e) }); };
  const mast = (x, y, z, h, r0, r1, c) => { if (far(x, z, 0)) return; const v = METAL[c]; posts.push(x, y, z, r0, x, y + h, z, 0, ...v, r1 / r0); };
  const beam = (a, b, r, c) => { if (far(a[0], a[2], 0)) return; const v = METAL[c]; posts.push(a[0], a[1], a[2], r, b[0], b[1], b[2], 0, ...v, .6); };

  // Estimated span over the service lane and the main carriageway.
  // Paradise: blue panels above the outbound lanes (1379515016525618).
  for (const [cx,cz,dx,dz] of [[8223.5,-9369.5,.124,-Math.sqrt(1-.124**2)], [1742.3,-2576.6,-Math.SQRT1_2,Math.SQRT1_2]]) {
    if (far(cx,cz,20)) continue;
    const feet = [-12, 12].map(d => [cx + d * dz, cz - d * dx]);
    if (feet.every(([x, z]) => clear(x, z, .24, .42))) {
      put('laneFrame', cx, cz, dx, dz, { own: false });
      for (const [x, z] of feet) { stop(x, z, .22); add(taken, cell(x, z), [x, z, .24]); }
    }
  }

  // 545126531707077 and reverse view 531866139737296, beside the white pickets.
  if (!far(8057.7, -8103.3, PAD) && clear(8057.7, -8103.3, .14, .25))
    put('sign', 8057.7, -8103.3, -.83, -.56, { r: .14, solid: .08, data: signAt(SIGN.noParking) });

  // Nguyễn An Ninh, the red noses of the median behind the crossings: no entry above keep right (548919344842390, 1148276550336977).
  for (const [x, z] of [[1884.7, -2210.2], [1803.7, -2300]]) if (!far(x, z, PAD)) {
    put('sign', x, z, -.69, -.72, { r: .14, solid: .08, s: 1.15, data: signAt(SIGN.noEntry) });
    put('sign', x + .04, z + .04, -.69, -.72, { r: .14, own: false, s: .85, data: signAt(SIGN.keepRight) });
  }

  // --- signals first: they keep their places at the large junctions
  for (const { id, offset, heads } of plan.signals) for (const h of heads) { if (far(h.x, h.z, PAD)) continue; put('signal', h.x, h.z, -h.dz, h.dx, { r: 1.8, solid: .16, tint: [offset, h.group, id] }); mast(h.x, height(h.x, h.z), h.z, 6.3, .11, .085, 3); beam([h.x, height(h.x, h.z) + 5.8, h.z], [h.x + h.dz * 4.6, height(h.x, h.z) + 6.2, h.z - h.dx * 4.6], .06, 3); }

  // Lamps of the streets known from photos that do not stand in one row at the kerb: masts with two arms between the halves, posts with globes
  function posts2(r, { half, lamp }) {
    const dual = lamp === 2, gap = r.real.globes ? (r.real.lampStep ?? 42) : dual ? 36 : 24;
    for (const q of half ? [-1] : [1, -1]) for (let s = q > 0 ? 10 : 10 + gap / 2; s < r.len - 6; s += gap) for (const ds of [0, 4, -4, 8]) {
      const o = walk(r, Math.min(Math.max(s + ds, 2), r.len - 2)); if (far(o.x, o.z, 60)) break; let e = r.w / 2 + .75;
      if (half) { if (half === 1 && o.dx + o.dz * .01 < 0) break; let g = median(o.x, o.z, o.dx, o.dz, -1, r.w); if (!g) continue; g = median.gap; e = r.w / 2 + g / 2; if (g < .8) break; }      // from one half only
      const x = o.x - o.dz * q * e, z = o.z + o.dx * q * e, fx = o.dz * q, fz = -o.dx * q; if (r.real.globes && openStrip(x, z) || atJunction(x, z, -2) || !clear(x, z, .25, .25, .8)) continue; const y = height(x, z);
      put(dual ? 'lampDual' : r.real.twin ? 'lampTwin' : 'lampGlobe', x, z, fx, fz, { r: .4, solid: .16 });
      if (dual) { mast(x, y, z, 9.6, .1, .055, 2); beam([x - fx * 2.2, y + 10, z - fz * 2.2], [x + fx * 2.2, y + 10, z + fz * 2.2], .04, 2); for (const k of [1, -1]) lampLight(x + fx * 1.95 * k, y + 10, z + fz * 1.95 * k, x + fx * 4 * k, z + fz * 4 * k, fx * k, fz * k, 14, .1); }
      else { mast(x, y, z, 3.9, .06, .045, 5); lampLight(x, y + 3.85, z, x + fx, z + fz, fx, fz, 7, .1); }
      break;
    }
  }

  // Bãi Dứa, 672392309048636. Use the existing hillside masts from
  // halong/coast.js, including the same clearance test at side streets.
  if (!far(-485,900,340)) {
    let last;
    for (let s = 1827; s <= 2187; s += 36) {
      const [x,z] = frame(s).at(-8.15);
      if (far(x,z,50) || road(x,z).d < .6) { last = null; continue; }
      const y = land(x,z);
      if (last) for (const [h,r] of [[5.9,.043],[6.2,.024],[6.8,.015],[7.1,.012]]) {
        cable([last.x,last.y+h,last.z],[x,y+h,z],.42+(h-6)*.13,r);
      }
      last = { x,y,z };
    }
  }

  // --- power poles on one side, lamps on the other
  const found = [];
  for (const r of plan.runsNear(scope)) {
    if (r.len < 24) continue;
    const { alley, seed, side, divided, buried, tall, bare } = plan.info(r);
    if (!buried) {
      // Sparse feeder poles on the outer verge, without shop drops or spare coils.
      const feeder = r.real?.wires;
      let prev = null, n = 0; if (bare) continue;          // drives through empty ground stay bare
      for (let s = 7 + seed * 8; s < r.len - 5; s += (feeder ? 40 : 31) + 3 * hash(r.id, n, 5)) {
        let P = null; { const o = walk(r, s); if (far(o.x, o.z, PAD)) { n++; prev = null; continue; } }
        for (const [ds, g] of [[0, .42], [3, .42], [-3, .42], [6, .42], [-6, .42], [2, .9], [-4, .9], [9, .42], [0, 1.5]]) { if (s + ds < 3 || s + ds > r.len - 3) continue; const o = walk(r, s + ds), e = r.w / 2 + g, x = o.x - o.dz * side * e, z = o.z + o.dx * side * e; if (atJunction(x, z, -3) || !clear(x, z, .2, Math.min(g, .4) - .15, .55)) continue; P = { x, z, dx: o.dx, dz: o.dz, fx: o.dz * side, fz: -o.dx * side }; break; }
        // The palm frontage in the west has clear sky above the shop signs.
        if (P && r.real?.on[0] === 'Trương Công Định' && P.x < -540) { prev = null; n++; continue; }
        n++; if (!P) { if (prev && ++prev.miss > 1) prev = null; continue; }
        const h = hash(P.x, P.z), y = P.y = height(P.x, P.z), lean = tall ? .012 * h : .035 * (h - .3), H = tall ? TALL : POLE;
        const trafo = tall && n % 9 === 5 && clear(P.x + P.dx * 1.25, P.z + P.dz * 1.25, .25, .2, .5) && clear(P.x - P.dx * 1.25, P.z - P.dz * 1.25, .25, .2, .5) && r.w >= 8;
        if (trafo) { put('transformer', P.x, P.z, P.fx, P.fz, { r: 1.6 }); for (const q of [-1.25, 1.25]) { stop(P.x + P.dx * q, P.z + P.dz * q, .22); mast(P.x + P.dx * q, y, P.z + P.dz * q, TALL, .17, .1, 0); } beam([P.x - P.dx * .6, y + 4.05, P.z - P.dz * .6], [P.x + P.dx * .6, y + 4.05, P.z + P.dz * .6], .5, 3); }
        else { put(feeder && slim ? 'feeder' : tall ? 'poleR' : 'poleH', P.x, P.z, P.fx, P.fz, { lean, leanTo: h * 6, r: .85, solid: .2 }); mast(P.x, y, P.z, H, tall ? .17 : .14, tall ? .1 : .08, 0); if (tall) beam([P.x - P.fx * .65, y + 11.3, P.z - P.fz * .65], [P.x + P.fx * 1.35, y + 11.3, P.z + P.fz * 1.35], .05, 3);
          if (!feeder && !tall && h > .82 && clear(P.x + P.dx * .8, P.z + P.dz * .8, .15, .2, .4)) { const x = P.x + P.dx * .8, z = P.z + P.dz * .8; put('poleH', x, z, P.fx, P.fz, { lean: .03, leanTo: h * 9, r: .3, solid: .2 }); mast(x, y, z, H, .14, .08, 0); } }   // an old pole left beside its successor
        if (!feeder) put('tangle' + (h * 7 % 3 | 0), P.x, P.z, P.fx, P.fz, { own: false });
        posts.push(P.x, y + 5.1, P.z, .24, P.x, y + 6.7, P.z, 0, .012, .012, .013, .8);
        if (!feeder && h < .5 && !trafo) put('meters', P.x, P.z, P.fx, P.fz, { own: false });
        const arm = !feeder && !tall && n % 2 === 0; if (arm) { put('armLamp', P.x, P.z, P.fx, P.fz, { own: false }); lampLight(P.x + P.fx * 1.9, y + 7.72, P.z + P.fz * 1.9, P.x + P.fx * 2, P.z + P.fz * 2, P.fx, P.fz, 7.5, .35); beam([P.x, y + 6.7, P.z], [P.x + P.fx * 1.9, y + 7.75, P.z + P.fz * 1.9], .035, 3); }
        const hook = (Q, k, z0 = .2) => [Q.x + Q.fx * z0, Q.y + k, Q.z + Q.fz * z0], v = i => hash(P.x + i, P.z, i + 9);
        if (prev && Math.hypot(prev.x - P.x, prev.z - P.z) < 74) {
          const L = Math.hypot(prev.x - P.x, prev.z - P.z), k = (L / 32) ** 2, N = feeder ? 2 : slim ? 6 : alley ? 9 : 13;
          let through = false; for (let t = .1; t < .95; t += .1) if (indoors(prev.x + (P.x - prev.x) * t, prev.z + (P.z - prev.z) * t)) through = true;   // no cable through a house corner
          if (!through) {
            if (r.real?.med === 5 && !r.real.poles || title(r.id) === 'Bình Giã') {
              // Coax and service leads loosely tied below the power lines.
              for (let i = 0; i < 3; i++) cable(hook(prev, 4.8 + v(i) * .5, -.12), hook(P, 4.75 + v(i + 6) * .5, -.09),
                Math.min(.84, (.34 + .56 * v(i + 31)) * k), i ? .009 : .027);
            }
            for (let i = 0; i < 4; i++) cable(hook(prev, 5.6 + i * .35), hook(P, 5.6 + i * .35), (.32 + .05 * v(i)) * k, .009, .5);                       // the four low-voltage lines on their spools
            for (let i = 0; i < N; i++) { const a = 5.1 + v(i) * 1.15, b = 5.1 + v(i + 20) * 1.15, thick = i < 3; cable(hook(prev, a, .16 + v(i + 3) * .16), hook(P, b, .16 + v(i + 5) * .16), Math.min((.38 + v(i + 40) ** 2 * (alley ? .75 : .95)) * k, a - 3.9), thick ? .024 + v(i) * .012 : .006 + v(i + 7) * .008, v(i + 8)); }
            if (tall && prev.tall) for (const q of [-.42, .35, 1.22]) cable(hook(prev, 11.68, q), hook(P, 11.68, q), .55 * k, .008, 1.5);
          }
        }
        if (feeder) { P.miss = 0; prev = P; continue; }
        for (const [i, q] of wallNear(P.x, P.z, 15, found).slice(0, 14).entries()) {                                                  // drops to the houses, on both sides of the road
          if (i % 3 && q[0] > 5 || i > (slim ? 3 : 11)) continue; const hy = height(q[1], q[2]) + Math.min(q[3] - .4, 3.4 + v(i + 60) * 2.2); if (Math.abs(hy - y - 5) > 3) continue;
          const c = [q[1], hy, q[2]]; cable(hook(P, 5.2 + v(i + 70) * 1.1), c, .1 + q[0] * .035, .006 + v(i) * .004, v(i + 80)); if (i % 2) cable(hook(P, 5.4 + v(i + 50) * .8), c, .2 + q[0] * .05, .005, 1); }
        P.tall = tall; P.miss = 0;
        if (!tall && !alley && hash(P.x, P.z, 77) < .3 || tall && r.w < 11 && hash(P.x, P.z, 77) < .24) {                                                // bundles across the road
          const w = r.w + 1.1; let E = null; for (const g of [w - .25, w + .2, w + 1]) { const x = P.x + P.fx * g, z = P.z + P.fz * g; if (clear(x, z, .2, .25, .5) && !atJunction(x, z, -3)) { E = { x, z, y: height(x, z), fx: -P.fx, fz: -P.fz }; break; } }
          if (E) { put('poleH', E.x, E.z, E.fx, E.fz, { lean: .03 * h, leanTo: h * 11, r: .85, solid: .2 }); mast(E.x, E.y, E.z, POLE, .14, .08, 0); put('tangle' + (h * 11 % 3 | 0), E.x, E.z, E.fx, E.fz, { own: false });
            for (let i = 0; i < 5; i++) cable(hook(P, 5.5 + v(i) * 1.1), hook(E, 5.5 + v(i + 5) * 1.1), .18 + v(i + 9) * .3, i ? .006 + v(i) * .006 : .024, v(i + 2));
            for (const [i, q] of wallNear(E.x, E.z, 13, found).slice(0, 6).entries()) if (!(i % 2)) cable(hook(E, 5.3 + v(i + 30) * .9), [q[1], height(q[1], q[2]) + Math.min(q[3] - .4, 3.5 + v(i + 33) * 2), q[2]], .15 + q[0] * .04, .007, v(i)); }
        }
        prev = P;
      }
    }
    if (alley) continue;
    // lamps: blue masts on wide roads (both sides on boulevards), swan necks on ordinary town streets
    if (r.real?.globes) { posts2(r, r.real); continue; }
    const real = r.real?.lamp; if (r.real && (r.real.lamp === 2 || r.real.lamp === 4)) { posts2(r, r.real); if (r.real.lamp === 2 || !r.real.half) continue; }
    const sides = real ? r.real.half ? [1] : r.w >= 11 ? [1, -1] : [-side] : r.w >= 13 && !divided || r.w >= 20 ? [1, -1] : [buried ? (divided ? 0 : -side) : -side]; if (r.w < 8 && !(r.real?.half === 1)) continue;
    const lampStep = r.real?.lampStep ?? 34;
    for (const q0 of sides) for (let s = 16, n = 0; s < r.len - 6; s += lampStep, n++) {
      { const o = walk(r, Math.min(s, r.len)); if (far(o.x, o.z, 60)) continue; }
      for (const [ds, g] of [[0, .6], [3, .6], [-3, .6], [6, .6], [-6, .6], [9, .6], [0, 1.1]]) {
        const o = walk(r, Math.min(Math.max(s + ds + (q0 < 0 && sides.length > 1 ? 17 : 0), 2), r.len - 2)); let q = q0;
        if (!q) { const right = median(o.x, o.z, o.dx, o.dz, 1, r.w, r.id); q = right ? -1 : 1; if (n % 2 && !(ds || g > .6)) { const gap = right || median(o.x, o.z, o.dx, o.dz, -1, r.w, r.id); if (gap >= 1.5) { const e = r.w / 2 + gap / 2 + .3, x = o.x - o.dz * -q * e, z = o.z + o.dx * -q * e; if (clear(x, z, .25, .4, .5) && !atJunction(x, z, 0)) { put('lantern', x, z, o.dx, o.dz, { r: .4, solid: .14 }); lampLight(x, height(x, z) + 4.4, z, x, z, o.dx, o.dz, 6, .2); mast(x, height(x, z), z, 4.7, .07, .045, 1); } } } }
        const x = o.x - o.dz * q * (r.w / 2 + g), z = o.z + o.dx * q * (r.w / 2 + g); if (atJunction(x, z, -2) || !clear(x, z, .25, g - .2, .9)) continue;
        const fx = o.dz * q, fz = -o.dx * q, sea = real ? real === 5 : r.w >= 11 || buried, y = height(x, z), reach = sea ? 1.4 : 1.95, top = sea ? LAMP - .55 : 8.25;
        // Globe standards along the open quay, 1656014071612210.
        if (r.real?.on[0] === 'Trần Phú' && r.w > 14 && q > 0 && x < -1780) {
          put('lampGlobe', x,z,fx,fz,{ r:.4, solid:.16, s:1.18 });
          mast(x,y,z,4.6,.07,.05,5);
          lampLight(x,y+4.55,z,x+fx,z+fz,fx,fz,8,.1);
          break;
        }
        put(sea ? 'lampSea' : real === 3 ? 'lampBlue' : 'lampTown', x, z, fx, fz, { r: .4, solid: .16 }); mast(x, y, z, sea ? LAMP + .5 : 8.7, sea ? .1 : .075, sea ? .055 : .045, sea ? 1 : real === 3 ? 4 : 2); beam([x, y + top - .2, z], [x + fx * 2.3, y + top + (sea ? .75 : 0), z + fz * 2.3], sea ? .05 : .035, sea ? 1 : real === 3 ? 4 : 2);
        lampLight(x + fx * reach, y + top - .06, z + fz * reach, x + fx * 2.6, z + fz * 2.6, fx, fz, 13, .15);
        const f = hash(x, z, 3); if (sea && f < .34) put('pennant', x, z, fx, fz, { own: false, data: pennantAt(hash(r.id, 4) * 4 | 0) }); else if (f > .82) put('flag', x + fx * .05, z + fz * .05, o.dx, o.dz, { y: y + 3.4, own: false });
        break;
      }
    }
  }

  // --- small things along the kerb of roads with a pavement
  plan.runsNear(scope).forEach(r => {
    if (r.w < 5) return; const wide = r.w >= 8, split = plan.info(r).divided;                       // nothing but planters and lanterns on the median
    const row = (kind, every, g, opt, face = 1) => { for (const q of [1, -1]) for (let s = every * (.2 + .6 * hash(r.id * q, every, 2)); s < r.len - 5; s += every * (.75 + .5 * hash(s, r.id, 3))) {
      const o = walk(r, s), x = o.x - o.dz * q * (r.w / 2 + g), z = o.z + o.dx * q * (r.w / 2 + g); if (far(x, z, 12) || (kind !== 'planter' || r.real?.half) && split && median(o.x, o.z, o.dx, o.dz, q, r.w)) continue; if (r.real?.half && kind === 'planter' && q < 0) continue; const e = opt(o, q, x, z); if (atJunction(x, z, 1) || !clear(x, z, e.r, e.gap ?? e.r + .1, e.r + .3)) continue;
      const fx = o.dz * q * face, fz = -o.dx * q * face; if (e.dir) put(kind, x, z, e.dir[0], e.dir[1], e); else put(kind, x, z, fx, fz, e); e.then?.(x, z, fx, fz, o); } };
    if (r.real?.avenue) return;  // no bins or benches along the photographed verges
    row('manhole', wide ? 31 : 48, .86, () => ({ r: .55, s: .78 }));
    if (r.real?.plain) return;
    if (wide) {
      if (r.w >= 10) row('shelter', 420, 1.75, () => ({ r: 1.95, gap: 1.1, solid: .5, then: (x, z, fx, fz, o) => { for (const d of [-1.7, 1.7]) stop(x + o.dx * d - fx * .5, z + o.dz * d - fz * .5, .3); } }));
      row('bin', 75, .75, (o, q, x, z) => ({ r: .42, gap: .3, solid: .4, tint: hash(x, z, 5) < .6 ? '#2f8148' : '#e0671c' }));
      row('hydrant', 150, .5, () => ({ r: .2, solid: .2 })); row('cabinet', 170, 2.5, (o, q, x, z) => ({ r: .7, solid: .5, tint: hash(x, z, 6) < .5 ? '#9aa39f' : '#6f8f80' }));
      row('postbox', 640, 2.3, () => ({ r: .4, solid: .3 })); if (r.w >= 13) row('bench', 95, 2.2, () => ({ r: .85, solid: .5 }), -1);
      row('planter', r.w >= 13 ? 90 : 160, 2.2, (o, q, x, z) => ({ r: .6, solid: .55, s: .85 + hash(x, z) * .3 }));
      row('barrier', 520, 1.3, () => ({ r: 1, solid: .5, then: (x, z, fx, fz, o) => { for (const d of [-1.4, 1.5]) if (clear(x + o.dx * d, z + o.dz * d, .2)) put('cone', x + o.dx * d, z + o.dz * d, fx, fz); } }));
    } else row('bin', 130, .5, (o, q, x, z) => ({ r: .4, gap: .28, solid: .4, tint: hash(x, z, 5) < .6 ? '#2f8148' : '#e0671c' }));
    const S = wide ? [SIGN.noParking, SIGN.noStop, SIGN.limit50, SIGN.parking, SIGN.crossing, SIGN.children, SIGN.noTruck, SIGN.noParking] : [SIGN.noParking, SIGN.limit40, SIGN.children, SIGN.noTruck, SIGN.noParking, SIGN.slow];
    row('sign', wide ? 105 : 190, .45, (o, q, x, z) => ({ r: .14, gap: .25, solid: .08, dir: [o.dz * q, -o.dx * q], data: signAt(S[hash(x, z, 7) * S.length | 0]), tint: [1, 1, 1] }));
  });

  // name plates and bollards at corners: one post per junction, in the first corner that has room
  const between = (x, z) => {                              // on the strip between two halves of a street
    const by = [];
    for (const [a, b, c, d, w, id] of roads.get(cell(x, z)) ?? []) {
      if (w < 5 || !title(id)) continue;
      const ex = c - a, ez = d - b, l = ex * ex + ez * ez || 1, t = ((x - a) * ex + (z - b) * ez) / l; if (t < 0 || t > 1) continue;
      const u = x - a - ex * t, v = z - b - ez * t, r = Math.hypot(u, v); if (r > w / 2 && r < w / 2 + 9) by.push([u / r, v / r, title(id)]);
    }
    for (const p of by) for (const q of by) if (p[2] === q[2] && p[0] * q[0] + p[1] * q[1] < -.9) return true;
    return false;
  };
  for (const n of nodes) {
    if (far(n.x, n.z, 40) || inPark(n.x, n.z)) continue; const a = n[0], b = n.find(q => Math.abs(q.dx * a.dx + q.dz * a.dz) < .8) ?? n[1], turn = hash(n.x, n.z) * 4 | 0, got = [];
    for (let k = 0; k < 4 && got.length < 2; k++) { const e = (k + turn) % 4, u = e & 1 ? 1 : -1, v = e & 2 ? 1 : -1; for (const g of [.6, 1.2, 2, 3, 4, 5]) { const x = n.x + a.dx * u * (b.w / 2 + g) + b.dx * v * (a.w / 2 + g), z = n.z + a.dz * u * (b.w / 2 + g) + b.dz * v * (a.w / 2 + g); if (clear(x, z, .15, .35, .5) && near.d < 3.5 && !between(x, z)) { got.push([x, z, u, v]); break; } } }
    const along = title(a.id) ?? n.map(q => Math.abs(q.dx * a.dx + q.dz * a.dz) > .8 && title(q.id)).find(Boolean), across = title(b.id) ?? n.map(q => Math.abs(q.dx * a.dx + q.dz * a.dz) < .8 && title(q.id)).find(Boolean);
    if (got[0] && (along || across)) { const [x, z] = got[0]; put('plates', x, z, a.dz, -a.dx, { r: .3, solid: .07, data: NAMEPLATE, tint: [NAMEPLATE, 1, 1] }); if (!far(x, z, 0)) corners.push(x, height(x, z), z, Math.atan2(a.dz, -a.dx), along ?? across, across ?? along); }
    if (got[1] && n.w >= 10 && !n.some(q => plain(q.id))) { const [x, z, u] = got[1]; for (let i = 0; i < 4; i++) { const X = x + a.dx * u * i * 1.3, Z = z + a.dz * u * i * 1.3; if (clear(X, Z, .16, .3, .3)) put('bollard', X, Z, a.dx, a.dz, { r: .3, solid: .15 }); } }
  }

  const reserve = (x, z, r) => add(taken, cell(x, z), [x, z, r]);
  const foot = [], display = (kind, x, z, dx, dz, opt) => {
    put(kind, x, z, dx, dz, opt);
    if (opt.r && !far(x, z, 0)) foot.push(x, z, opt.r);
  };
  const meals = [], bikes = shopPavement(scope.fronts, { meals, title, plain, far, road, put: display, reserve, height, ramp: scope.ramp,
    clear: (x, z, r, gap, tree) => clear(x, z, r, gap, tree) && scope.distance(x, z) >= gap && scope.yardClear(x, z, r) });
  return { items, bikes, meals, foot, cables, posts, lamps, obstacles, corners };
}

// State of the two directions of a signalled junction at `time` (uniforms.uTime): colour and whole seconds left.
export function phase(offset, group, time) {
  const t = (((time + offset - group * CYCLE / 2) % CYCLE) + CYCLE) % CYCLE;
  return t < GO ? { state: 'green', left: Math.ceil(GO - t) } : t < WARN ? { state: 'yellow', left: Math.ceil(WARN - t) } : { state: 'red', left: Math.ceil(CYCLE - t) };
}
