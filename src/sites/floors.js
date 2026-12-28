// Floors a landmark lays above the ground, for the scooter. In plan.js:
//   floors: [{ x: [from, to], path: [[z, y], ...] }]
// in metres of the landmark's own frame (turned by `turn`), y from the ground at `at`; the height runs straight between the points of `path`, z rising.
// A floor may have a frame of its own, for stairs along x and parts turned otherwise: `at: [x, z]` in world metres (y then counts from the ground there), `turn`.
// `over: true`: y counts from the ground under the rider (paths laid on a slope); `over: 'axis'`: from the ground on the floor's own line x = 0, for steps lying level across the slope. `ring`: flat outline in world metres, the floor ends there (corners).
import { inside } from '../collide.js';
export function makeFloors(sites, land) {
  const all = sites.filter(s => s.floors).map(s => ({ s, l: s.floors.map(f => { const at = f.at ?? s.at, t = f.turn ?? s.turn ?? 0; return { f, at, y0: land(...at), c: Math.cos(t), k: Math.sin(t) }; }) }));
  // The highest declared floor here that can be stepped onto from height y; -Infinity when there is none.
  return (x, y, z) => {
    let best = -Infinity;
    for (const { s, l } of all) {
      if (Math.abs(x - s.at[0]) > s.r * 2 || Math.abs(z - s.at[1]) > s.r * 2) continue;
      for (const { f, at, y0, c, k } of l) {
        const dx = x - at[0], dz = z - at[1], u = dx * c - dz * k, v = dx * k + dz * c, p = f.path; if (u < f.x[0] || u > f.x[1] || v < p[0][0] || v > p.at(-1)[0] || f.ring && !inside(f.ring, x, z)) continue;
        let i = 1; while (i < p.length - 1 && v > p[i][0]) i++;
        const [a, ya] = p[i - 1], [b, yb] = p[i], h = (f.over === 'axis' ? land(at[0] + v * k, at[1] + v * c) : f.over ? land(x, z) : y0) + ya + (yb - ya) * (v - a) / (b - a || 1);
        if (h <= y && h > best) best = h;
      }
    }
    return best;
  };
}
