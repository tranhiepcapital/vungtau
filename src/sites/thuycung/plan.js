// Picture hoarding of the aquarium project along the sea side of Trần Phú. Stations in metres along the middle of the road from Bãi Trước (0 at -1464,-1413).
const road = [[-1464.3, -1413.5], [-1497.7, -1422.1], [-1541.1, -1435.1], [-1555.3, -1439.3], [-1624.3, -1461.9], [-1644, -1471], [-1651.3, -1475.3], [-1659, -1481.2], [-1670.6, -1493.1], [-1676.1, -1501], [-1686.4, -1515.9],
  [-1694.8, -1525.5], [-1722, -1561.4], [-1730.3, -1570.1], [-1741.1, -1581.5], [-1756.1, -1590.2], [-1787.4, -1608.3], [-1817, -1622.9]], { hypot, max, min, round, atan2 } = Math, S = [0];
for (let i = 1; i < road.length; i++) S.push(S[i - 1] + hypot(road[i][0] - road[i - 1][0], road[i][1] - road[i - 1][1]));
const normal = road.map((_, i) => { const a = road[max(i - 1, 0)], b = road[min(i + 1, road.length - 1)], l = hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]; });
// Point at station s, `off` metres to the sea.
export function spot(s, off = 13.3) {
  const i = max(1, S.findIndex((q, i) => i && q >= s)), t = (s - S[i - 1]) / (S[i] - S[i - 1]), p = j => [road[j][0] + normal[j][0] * off, road[j][1] + normal[j][1] * off], a = p(i - 1), b = p(i);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
// Runs of panels read from the photographs, [from, to]; between the second and the third the gate to the shore.
export const runs = [[108.6, 180], [184, 234], [247.5, 326]], gate = [235, 246.5];
const strip = (a, b, f, g) => [...spot(a, f), ...spot(b, f), ...spot(b, g), ...spot(a, g)].map(v => round(v * 10) / 10), cuts = ([a, b]) => { const n = Math.ceil((b - a) / 18); return Array.from({ length: n }, (_, i) => [a + (b - a) * i / n, a + (b - a) * (i + 1) / n]); };
const at = spot(212, 9), foot = spot(212, 0);
export default {
  name: 'VUNG TAU AQUARIUM', at, r: 116, up: 7, look: 3, off: [70, 30, -60], ride: foot, chunk: 400, reach: 600, houses: [],
  clear: [...runs, gate].flatMap(cuts).map(([a, b]) => strip(a, b, 10.6, 17)),
  far: runs.flatMap(cuts).map(([a, b]) => { const p = spot(a), q = spot(b), dx = p[0] - q[0], dz = p[1] - q[1]; return { x: (p[0] + q[0]) / 2, z: (p[1] + q[1]) / 2, turn: atan2(-dz, dx), w: hypot(dx, dz), d: .3, y: 1.4, h: 2.9, wall: '#4f97a6', roof: '#c9ced0' }; }),
};
