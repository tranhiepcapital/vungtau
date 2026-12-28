// Gate and garden wall of Bạch Dinh on Trần Phú. Stations along the road as in `thuycung`, 12.5 m to the hill.
import { spot as station } from '../thuycung/plan.js';
export const spot = (s, off = 0) => station(s, -12.5 - off);
export const gate = 226.1, walls = { stone: [[92.8, 126]], cream: [[126, 169], [171.6, 217], [238, 322]] };
const strip = (a, b, f, g) => [...spot(a, f), ...spot(b, f), ...spot(b, g), ...spot(a, g)].map(v => Math.round(v * 10) / 10), at = spot(gate);
const cuts = ([a, b]) => { const n = Math.ceil((b - a) / 18); return Array.from({ length: n }, (_, i) => strip(a + (b - a) * i / n, a + (b - a) * (i + 1) / n, -.8, 1.4)); };
// Low houses the map sets on the front; the photographs show only trees behind the wall there.
const gone = [[-1565, -1455], [-1641, -1490], [-1631, -1479.5], [-1665, -1516], [-1652, -1498], [-1724, -1589], [-1728, -1593], [-1702, -1566.5]].map(([x, z]) => [x - 1.5, z - 1.5, x + 1.5, z - 1.5, x + 1.5, z + 1.5, x - 1.5, z + 1.5]);
const booth = (a, b) => ({ ring: strip(a, b, 5, 9.3), h: 3.1, wall: '#eceae4', roof: '#b4553c' });
export default {
  name: 'Cổng Bạch Dinh', at, r: 120, up: 9, look: 3.5, off: [-22, 5, 16], ride: station(gate, 3), chunk: 400, reach: 600,
  houses: [booth(216.4, 221.2), booth(231.2, 236.8)],
  clear: [...Object.values(walls).flat().flatMap(cuts), strip(215, 238, -4, 11), ...gone],
};
