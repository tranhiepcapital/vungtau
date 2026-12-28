// Shared by the landmarks along Võ Thị Sáu (vts...): places are given as `s` metres along the middle of the road from Phan Chu Trinh to the great roundabout, and `off` metres to the side (+ east).
// In the photographs of 9 November 2024 the recorded place runs about 8 m ahead (the side lanes at 1103, 1140, 1307, 1494 and 1881 were compared); the numbers here are already corrected.
const L = [[140.2,726.6],[185.5,635.6],[204.8,596.8],[214.2,575.8],[228.6,543.9],[258,478.3],[265.8,450.2],[277.1,422.3],[287.3,387.9],[293.6,371.1],[299.7,345.9],[305.7,321.2],[319.4,258.1],[334.5,197.6],[341,170.6],[349.5,135.1],[356.5,101.6],[361.3,78.9],[363.4,68.4],[366.3,47.7],[367.2,42.4],[369,31.3],[373,16.9],[378.5,2.3],[382.5,-8.3],[388,-21.8],[401.1,-45],[417.5,-67.8],[430.4,-85.2],[467.5,-129.9],[500.2,-170.1],[514.9,-194],[538.6,-238.3],[556.3,-273],[560,-280.5],[576.1,-311.8],[616.6,-391],[652.4,-455.7],[698.1,-550.3],[718.6,-594.5],[724.6,-607.3],[734.3,-630.8],[739.9,-644.5],[746.4,-663.7],[768.6,-733.5],[860.1,-999.5],[879.4,-1049.9],[891.7,-1090.7],[932.8,-1213.3],[958.5,-1283.8],[973.1,-1331.4]];
const cut = []; { let s = 0; for (let i = 0; i + 1 < L.length; i++) { cut.push(s); s += Math.hypot(L[i + 1][0] - L[i][0], L[i + 1][1] - L[i][1]); } }
const along = i => { const [a, b] = L[i], [c, d] = L[i + 1], l = Math.hypot(c - a, d - b); return [(c - a) / l, (d - b) / l]; };
export function W(s, off) {
  let i = 0; while (i + 1 < cut.length && cut[i + 1] <= s) i++;
  // the direction turns gradually over 12 m so that long walls bend without steps
  const [a, b] = L[i], [u, v] = along(i), k = s - cut[i]; let x = 0, z = 0;
  for (const d of [-6, -2, 2, 6]) { let j = 0; while (j + 1 < cut.length && cut[j + 1] <= s + d) j++; const [p, q] = along(j); x -= q; z += p; }
  const n = Math.hypot(x, z); return [a + u * k + x / n * off, b + v * k + z / n * off];
}
const steps = (a, b, d = 14) => { const n = Math.max(1, Math.round(Math.abs(b - a) / d)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };
// strips of ground between two offsets, as nearly straight world rings
export const strip = (a, b, o, p, d = 40) => steps(a, b, d).slice(1).map((e, i, l) => { const c = i ? l[i - 1] : a; return [W(c, o), W(e, o), W(e, p), W(c, p)].flat(); });
export const block = (a, b, o, p) => [W(a, o), W(b, o), W(b, p), W(a, p)].flat();
export function site(name, s, off, half, more = {}) {
  const at = W(s, off).map(v => Math.round(v * 10) / 10), garden = (more.trees ?? []).map(([e, o, k, m = 'su', lift = 0]) => { const [x, z] = W(e, o); return [x - at[0], z - at[1], k, null, m, lift]; });
  delete more.trees;
  return { name, at, turn: 0, r: half, up: 9, look: 4, off: [-Math.sign(off) * 26, 10, 14], ride: W(s, -2.2 * Math.sign(-off)), reach: half + 260, lightReach: 170, chunk: 5000, shade: false, houses: [], ...more, garden };
}
// for build.js; T from yard(kit)
export function street(T, kit) {
  const [X, Z] = kit.site.at, loc = (s, off) => { const [x, z] = W(s, off); return [x - X, z - Z]; };
  // from left to right as seen from the road: on the west side s grows, on the east side it falls
  const way = (a, b, off) => steps(off > 0 ? Math.max(a, b) : Math.min(a, b), off > 0 ? Math.min(a, b) : Math.max(a, b)).map(s => loc(s, off));
  const wall = (a, b, off, o) => T.run(way(a, b, off), o);
  // f(l, r): x to the right, +z towards the road, y = 0 on the ground
  const on = (a, b, off, f) => { const w = way(a, b, off), [p, q] = w[0], [c, d] = w.at(-1), h = Math.hypot(c - p, d - q) / 2, x = (p + c) / 2, z = (q + d) / 2; T.at(x, T.land(x, z), z, Math.atan2(q - d, c - p), () => f(-h, h)); };
  return { loc, way, wall, on };
}
