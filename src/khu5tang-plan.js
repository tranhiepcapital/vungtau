// Shared by the page, the tile workers (which leave out the ordinary houses here) and khu5tang-worker.js, which makes the geometry.
import { inside } from './collide.js';

const { hypot, min, max, floor } = Math;
export const CENTRE = [-40, -2610], REACH = 470;
export const WALL = [-148, -2822.5, -103.5, -2886.5, -23.3, -2995.1, -8, -2995.5, 160.3, -2853.6, 298, -2737.2, 260.8, -2684.2, 293.5, -2638, 187.5, -2486.7, 151.4, -2514.2, -55, -2241.1, -113.5, -2245.9, -396.2, -2458.8, -399.1, -2478.2, -317.9, -2589.7, -220.8, -2722.7];

// Plate (as painted on the wall or given in OSM), colours, shape, side of the balconies (outward direction), outline.
// Colours seen in photos: A5, A6, A7, A9, B1, B2, B3, B4, the two bent blocks at the gate on Lê Hồng Phong and the block beside the Russian gate; the others follow the same three schemes.
const NE = [.58, -.81], SW = [-.58, .81], NW = [-.8, -.6], SE = [.8, .6];
export const SLABS = [
  ['A5', 'B', 'slab', NW, [-297.4, -2600.1, -286.4, -2592.1, -232.2, -2664.9, -243.2, -2673]],
  ['A6', 'Y', 'slab', NE, [-228.5, -2700.1, -175.7, -2661.3, -168.9, -2670.3, -221.8, -2709.1]],
  ['A7', 'B', 'slab', NE, [-167, -2651.3, -87.1, -2590.5, -80.8, -2598.7, -160.7, -2659.4]],
  ['', 'G', 'slab', SW, [-185, -2633.5, -190.3, -2625.5, -136.9, -2585.5, -131.3, -2593.3]],
  ['A9', 'P', 'slab', SE, [-108, -2540.4, -96.6, -2532.4, -61.5, -2581.6, -73, -2589.6]],
  ['', 'G', 'comb', 0, [-320.7, -2565.7, -314.3, -2561.4, -311.9, -2565, -298.5, -2556, -300.8, -2552.6, -288.4, -2544.3, -286.7, -2546.8, -273.5, -2537.9, -276.1, -2534, -269.1, -2529.3, -261.2, -2540.9, -313.7, -2576.1]],
  ['', 'Y', 'comb', 0, [-343.2, -2535.2, -336.8, -2530.9, -334.4, -2534.4, -321, -2525.5, -323.3, -2522.1, -310.9, -2513.8, -309.3, -2516.3, -296, -2507.4, -298.6, -2503.5, -291.6, -2498.8, -283.7, -2510.4, -336.2, -2545.6]],
  ['', 'B', 'comb', 0, [-364.7, -2505, -358.3, -2500.7, -355.9, -2504.3, -342.5, -2495.3, -344.8, -2491.9, -332.4, -2483.6, -330.8, -2486.1, -317.5, -2477.2, -320.2, -2473.3, -313.1, -2468.6, -305.2, -2480.2, -357.7, -2515.4]],
  ['', 'G', 'comb', 0, [-372, -2463.3, -366.6, -2459.5, -364.8, -2462.1, -350.5, -2452.2, -353.1, -2448.5, -342.7, -2441.3, -340.4, -2444.7, -325.6, -2434.6, -328.7, -2430.2, -318, -2422.7, -314.9, -2427.1, -301.2, -2417.6, -303.8, -2413.8, -297.3, -2409.3, -289.1, -2421, -365, -2473.4]],
  ['', 'M', 'bent', SW, [-284.1, -2383.4, -260.1, -2366.1, -198, -2355.9, -195.5, -2369.5, -253.2, -2378.2, -276.3, -2394.6]],
  ['', 'Y', 'bent', NE, [-211.5, -2337.7, -185.4, -2318.9, -124.1, -2310.6, -122.2, -2327, -179.5, -2334, -202.9, -2349.6]],
  ['', 'M', 'bent', SW, [-144.8, -2284, -115.3, -2265.1, -55.7, -2259.7, -54.3, -2272.2, -112, -2278.6, -137, -2295.7]],
  ['', 'G', 'comb', 0, [-70.7, -2352.3, -14.9, -2312.8, -5.8, -2325.5, -13.3, -2330.8, -16.3, -2326.6, -30.5, -2336.6, -27.7, -2340.5, -40.2, -2349.3, -43.5, -2344.7, -58, -2354.9, -54.9, -2359.2, -62.1, -2364.3]],
  ['', 'G', 'slab', NE, [-48.1, -2383.5, 5.6, -2346, 12.2, -2355.3, -41.7, -2392.6]],
  ['', 'Y', 'comb', 0, [-26.4, -2415.5, 27.8, -2378.5, 35, -2389, 26.7, -2394.7, 24.6, -2391.6, 12, -2400.2, 14.6, -2403.8, .7, -2413.3, -1.7, -2409.8, -14.1, -2418.3, -11.5, -2421.9, -18.6, -2426.8]],
  ['', 'B', 'slab', NE, [-39, -2469.7, 13.8, -2432.4, 19.8, -2440.8, -33, -2478.2]],
  ['B1', 'G', 'slab', SW, [-85.3, -2649.5, -8.1, -2591.8, 2.5, -2605.8, -74.7, -2663.5]],
  ['B2', 'Y', 'slab', NE, [-70.2, -2694.8, 12.2, -2636.5, 19.5, -2646.7, -62.9, -2705]],
  ['B3', 'G', 'comb', 0, [-34.9, -2715.8, -29.3, -2711.8, -26.4, -2715.7, -10.6, -2704.5, -13.4, -2700.5, -3.2, -2693.3, -.6, -2696.8, 14.4, -2686.2, 11.6, -2682.2, 22.5, -2674.5, 25.6, -2678.9, 41.1, -2668, 38.1, -2663.9, 42.9, -2660.6, 50.6, -2671.4, -27.2, -2726.5]],
  ['', 'Y', 'comb', 0, [-104.3, -2808.6, -28.5, -2755, -20, -2766.9, -26.6, -2771.6, -28.2, -2769.4, -40.9, -2778.4, -38.9, -2781.2, -51.1, -2789.8, -53.6, -2786.4, -67.2, -2796, -64.9, -2799.3, -75.8, -2807, -77.7, -2804.4, -91.9, -2814.5, -90, -2817.3, -95.3, -2821]],
  ['', 'B', 'comb', 0, [-81.5, -2841.8, -73.5, -2836.1, -70.9, -2839.7, -58.3, -2830.9, -61.5, -2826.4, -47.4, -2816.4, -44.1, -2820.9, -31.1, -2811.7, -33.9, -2807.9, -20.3, -2798.3, -17, -2802.8, -4, -2793.7, -7.8, -2788.4, -.5, -2783.3, 8.5, -2796, -73.1, -2853.6]],
  ['B4', 'Y', 'slab', SW, [70.3, -2703, 120.8, -2665.5, 128.7, -2676.1, 78.2, -2713.6]],
  ['', 'M', 'slab', SW, [74.3, -2740, 114.8, -2713.6, 120.8, -2722.7, 81.2, -2748.8]],
  ['', 'G', 'slab', SW, [140.1, -2635.2, 215.1, -2582, 229.2, -2601.6, 154.2, -2654.8]],
  ['', 'Y', 'comb', 0, [179.8, -2670.7, 233.9, -2631.8, 242.2, -2643.4, 234.2, -2649.2, 230.7, -2644.4, 217.3, -2654, 220.3, -2658.1, 208.1, -2666.9, 204.9, -2662.4, 191, -2672.4, 194.5, -2677.2, 188, -2681.9]],
  ['', 'B', 'comb', 0, [273.9, -2638.3, 277.4, -2635.9, 266.6, -2620.5, 263, -2622.9, 255.2, -2611.7, 258.7, -2609.3, 248.1, -2594.1, 244.6, -2596.6, 240.7, -2591, 252, -2583.2, 289.4, -2636.5, 278.2, -2644.3]],
  ['', 'M', 'slab', SW, [205.4, -2701.1, 248.8, -2669.9, 259.9, -2685.2, 216.4, -2716.3]],
].map(([plate, paint, shape, side, ring]) => ({ plate, paint, shape, side, ring }));
export const STOREYS = 5, FLOOR = 3.05, BODY = STOREYS * FLOOR;       // counted in every photo; the height of a storey is measured against people and doors

const turned = r => { let a = 0; for (let i = 0; i < 8; i += 2) { const j = (i + 2) % 8; a += r[i] * r[j + 1] - r[j] * r[i + 1]; } return a > 0 ? [6, 7, 4, 5, 2, 3, 0, 1].map(k => r[k]) : r; };      // all outlines run the same way round
// Lower things: sheds for scooters, the row of shops at the end of B1, the halls of the market (the last are a guess from the outlines alone).
export const LOW = [
  ['shed', [48.2, -2641.8, 27.3, -2656.6, 10.9, -2633.8, 31.7, -2619]], ['shed', [23.9, -2792.6, 14.1, -2799.8, -2.9, -2777.1, 6.9, -2769.9]], ['shed', [-218.7, -2685.1, -237.5, -2698.5, -250.3, -2680.7, -231.5, -2667.3]],
  ['shops', [4.8, -2580.7, 18.8, -2600.2, 9.6, -2606.7, -4.4, -2587.2]],
  ['hall', [325, -2690.5, 318.2, -2696.9, 285.8, -2662.9, 292.6, -2656.5]], ['hall', [318.1, -2698.1, 301.9, -2712.8, 281.5, -2692.3, 298.5, -2676.9]], ['hall', [345.2, -2692.9, 335.7, -2701.4, 301.7, -2664.1, 311.2, -2655.6]],
].map(([kind, ring]) => ({ kind, ring: turned(ring) }));

const box = r => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < r.length; i += 2) { a = min(a, r[i]); b = max(b, r[i]); c = min(c, r[i + 1]); d = max(d, r[i + 1]); } return [a, b, c, d]; };
const TAKEN = [...SLABS, ...LOW].map(({ ring }) => ({ ring, box: box(ring) }));
// Thin towers which the building data sets on the wall of the estate, half on the pavement; the estate has none there. First corner of the outline.
const STRAY = [[-226, -2722], [-124, -2257]];
// Does an ordinary house lie under one of ours? By place: more than a third of its points, or its middle, inside; or ours inside it.
export function replaced(ring) {
  const x = ring[0], z = ring[1]; if (hypot(x - CENTRE[0], z - CENTRE[1]) > REACH) return false;
  if (STRAY.some(([u, v]) => hypot(x - u, z - v) < 1)) return true;
  const [a, b, c, d] = box(ring), at = [(a + b) / 2, (c + d) / 2]; let mx = 0, mz = 0; const n = ring.length / 2;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; at.push(ring[i * 2], ring[i * 2 + 1], (ring[i * 2] + ring[j * 2]) / 2, (ring[i * 2 + 1] + ring[j * 2 + 1]) / 2); mx += ring[i * 2] / n; mz += ring[i * 2 + 1] / n; }
  return TAKEN.some(({ ring: r, box: q }) => {
    if (q[0] > b || q[1] < a || q[2] > d || q[3] < c) return false; if (inside(r, mx, mz)) return true;
    let k = 0; for (let i = 0; i < at.length; i += 2) if (inside(r, at[i], at[i + 1])) k++; if (k > at.length / 6) return true;
    return inside(ring, (q[0] + q[1]) / 2, (q[2] + q[3]) / 2);
  });
}
export const replacedBox = (x, z, a, b, t) => { const c = Math.cos(t), s = Math.sin(t); return replaced([x + a * c - b * s, z + a * s + b * c, x - a * c - b * s, z - a * s + b * c, x - a * c + b * s, z - a * s - b * c, x + a * c + b * s, z + a * s - b * c]); };
export const made = TAKEN.map(({ ring, box: q }, i) => ({ row: [i < SLABS.length ? BODY + 1 : 4, 0, ring], x: (q[0] + q[1]) / 2, z: (q[2] + q[3]) / 2 }));      // as rows of a tile, for everything that asks where houses are
export const inEstate = (x, z) => inside(WALL, x, z);

// Outline of a comb block straightened: along the straight side u from 0 to L, away from it v; back wall at D, teeth [u0, u1, v].
export function combOf(ring) {
  const n = ring.length / 2; let q = 0, L = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n, l = hypot(ring[j * 2] - ring[i * 2], ring[j * 2 + 1] - ring[i * 2 + 1]); if (l > L) { L = l; q = i; } }
  const ax = ring[q * 2], az = ring[q * 2 + 1], j = (q + 1) % n, tx = (ring[j * 2] - ax) / L, tz = (ring[j * 2 + 1] - az) / L;
  const P = []; for (let k = 0; k < n; k++) { const i = (q + k) % n, x = ring[i * 2] - ax, z = ring[i * 2 + 1] - az; P.push([x * tx + z * tz, x * tz - z * tx]); }
  let D = 1e9; const tops = []; for (let k = 1; k < n; k++) { const [u, v] = P[k], [w, y] = P[(k + 1) % n]; if (Math.abs(v - y) < 1.2 && v > 4 && Math.abs(u - w) > 3) { D = min(D, (v + y) / 2); tops.push([max(min(u, w), 0), min(max(u, w), L), (v + y) / 2]); } }
  return { ax, az, tx, tz, L, D, teeth: tops.filter(t => t[2] > D + 1.8).sort((a, b) => a[0] - b[0]) };       // world point: a + t u + (tz, -tx) v
}

// Tall dầu trees along the lanes, as in every photo; royal rows of palms beside A9; a flame tree now and then. Flat rows x, z, kind.
export const KINDS = ['dau', 'phuong', 'bang', 'duaA', 'philao', 'rungA'];
const hash = (x, z, k = 0) => { let h = Math.imul(Math.round(x * 10) | 0, 374761393) + Math.imul(Math.round(z * 10) | 0, 668265263) + Math.imul(k + 1, 974634539) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
let rows = null;
export function estateTrees(roads) {
  if (rows) return rows; rows = [];
  const near = []; for (const [c, w, p] of roads) for (let i = 0; i + 3 < p.length; i += 2) if (hypot((p[i] + p[i + 2]) / 2 - CENTRE[0], (p[i + 1] + p[i + 3]) / 2 - CENTRE[1]) < 620) near.push([p[i], p[i + 1], p[i + 2], p[i + 3], w]);
  const road = (x, z) => { let d = 99; for (const [a, b, c, e, w] of near) { const ex = c - a, ez = e - b, t = min(max(((x - a) * ex + (z - b) * ez) / (ex * ex + ez * ez || 1), 0), 1); d = min(d, hypot(x - a - ex * t, z - b - ez * t) - w / 2); } return d; };
  const free = (x, z, r) => { for (let i = 0; i < 8; i++) { const a = i * .785; for (const t of TAKEN) if (inside(t.ring, x + Math.cos(a) * r, z + Math.sin(a) * r)) return false; } for (const c of COURTS) if (inside(c.ring, x, z)) return false; for (let i = 0; i < rows.length; i += 3) if (hypot(rows[i] - x, rows[i + 1] - z) < 4.6) return false; return true; };
  for (const [a, b, c, e, w] of near) {
    if (w < 5 || w > 7 || !inEstate((a + c) / 2, (b + e) / 2)) continue; const L = hypot(c - a, e - b), tx = (c - a) / L, tz = (e - b) / L;
    for (let s = 3; s < L - 2; s += 8.6) for (const q of [-1, 1]) for (const [out, p] of [[2.35, .78], [7.6, .24]]) {
      const j = hash(a + s, b, q * 3 + out), x = a + tx * (s + (j - .5) * 1.4) - tz * q * (w / 2 + out), z = b + tz * (s + (j - .5) * 1.4) + tx * q * (w / 2 + out);
      if (hash(x, z, 2) > p || !inEstate(x, z) || road(x, z) < 1.5 || hypot(x - 14, z + 2592) < 17 || hypot(x + 310, z + 2594) < 7 || !free(x, z, out > 5 ? 2.6 : 1.7)) continue;
      const k = hash(x, z, 5), palms = hypot(x + 78, z + 2548) < 42 && out < 5; rows.push(x, z, palms ? 3 : out < 5 || k < .8 ? 0 : k < .92 ? 1 : k < .97 ? 2 : 5);
    }
  }
  return rows;
}
export const treeSize = (x, z, k) => (k === 0 ? 1.15 : k === 3 ? .62 : 1.1) + hash(x, z, 6) * (k === 0 ? .42 : .3);

// Courts from OSM: outline, kind, fence. The play corners of the photo stand at the OSM playgrounds.
export const COURTS = [
  ['ball', [-103, -2411.7, -68.8, -2388.2, -107, -2333.2, -141.2, -2356.6]], ['tennis', [-146.9, -2442.3, -116.9, -2420.2, -129.3, -2403.7, -159.2, -2425.7]],
  ['tennis', [-221.5, -2639.3, -205.8, -2627.9, -229.2, -2596, -244.9, -2607.4]], ['tennis', [-211.1, -2618.7, -189.6, -2603.1, -209.2, -2576.2, -230.8, -2591.7]],
  ['tennis', [168.9, -2725.9, 185.4, -2714.5, 162.6, -2681.9, 146.1, -2693.3]], ['basket', [222.3, -2795, 214.1, -2785.4, 236.3, -2766.6, 244.5, -2776.2]],
  ['basket', [94.6, -2834.1, 81.8, -2818.3, 97.4, -2805.8, 110.2, -2821.6]], ['tennis', [118.1, -2862.9, 132.4, -2851.5, 109.8, -2823.8, 95.6, -2835.2]],
  ['ball', [72.2, -2864.4, 43.4, -2829.9, 70.9, -2807.4, 99.6, -2841.9]], ['ball', [101.8, -2900, 72.2, -2864.4, 99.6, -2841.9, 129.3, -2877.5]],
  ['basket', [-80.7, -2349.5, -43.6, -2321.9, -59.5, -2300.7, -96.7, -2328.3]], ['basket', [-142.2, -2570, -151.9, -2556.5, -123.1, -2536.1, -113.4, -2549.5]],
].map(([kind, ring]) => ({ kind, ring: turned(ring) }));
export const PLAY = [[110, -2657], [65, -2662], [-165, -2393]];
export const slotOf = city => { const { nx, nz } = city.tile; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) if (!city.tiles[`${i}_${j}`]) return i + j * 64; return 0; };      // an empty tile, whose place in uTiles tells the far blocks when to go

// The estate from afar: rows for city-far.js. Same slot for all.
const FAR = { Y: ['#f6ad20', '#b1aca3'], P: ['#f3c883', '#b1aca3'], G: ['#8fdcc4', '#aeb2ae'], B: ['#7fb9cf', '#a9b0b2'], M: ['#cbe8da', '#b3b6b1'] }, pack = c => parseInt(c.slice(1), 16);
export function farRows(land, slot) {
  const R = [], put = (ax, az, bx, bz, w, h, paint) => {   // box round the line a-b
    const x = (ax + bx) / 2, z = (az + bz) / 2, L = hypot(bx - ax, bz - az), y = min(land(ax, az), land(bx, bz)), top = max(land(ax, az), land(bx, bz)); R.push(x, y - 1, z, Math.atan2(bz - az, bx - ax), L / 2, w / 2, top - y + 1 + h, h > 8 ? .9 : 1.4, pack(paint[0]), pack(paint[1]), slot); };
  for (const { ring: r, paint, shape } of SLABS) {
    const P = FAR[paint];
    if (shape === 'comb') { const c = combOf(r), at = (u, v) => [c.ax + c.tx * u + c.tz * v, c.az + c.tz * u - c.tx * v]; put(...at(0, c.D / 2), ...at(c.L, c.D / 2), c.D, BODY + 1.2, P); for (const [a, b, v] of c.teeth) put(...at((a + b) / 2, c.D - 1), ...at((a + b) / 2, v), b - a, BODY + 1.1, P); }
    else for (const k of shape === 'bent' ? [0, 1] : [0]) { const n = r.length / 2, m = i => [r[i * 2], r[i * 2 + 1]], a = m(k), b = m(k + 1), c = m(n - 2 - k), d = m(n - 1 - k); const A = [(a[0] + d[0]) / 2, (a[1] + d[1]) / 2], B = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2]; put(...A, ...B, hypot(a[0] - d[0], a[1] - d[1]), BODY + 1.1, P); }
  }
  for (const { ring: r, kind } of LOW) { const w = hypot(r[2] - r[0], r[3] - r[1]); put((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, (r[4] + r[6]) / 2, (r[5] + r[7]) / 2, w, kind === 'hall' ? 5 : 3.4, kind === 'shops' ? ['#d9c07a', '#a8a59c'] : ['#8d8d88', '#8f9693']); }
  const D = new Float32Array(R), b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < D.length; i += 11) { const s = D[i + 4] + D[i + 5]; for (const [k, lo, hi] of [[0, D[i] - s, D[i] + s], [1, D[i + 1], D[i + 1] + D[i + 6] + 3], [2, D[i + 2] - s, D[i + 2] + s]]) { b[k] = min(b[k], lo); b[k + 3] = max(b[k + 3], hi); } }
  return { D, n: D.length / 11, box: b };
}
