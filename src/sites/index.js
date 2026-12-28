// Landmarks, each in a folder of its own: src/sites/<id>/plan.js (what the page and the tile workers must know) and build.js (the geometry, made in
// sites-worker.js when the viewer comes near). Nothing else has to be edited to add one. How to write them: src/sites/README.md.
import { inside } from '../collide.js';

const { min, max, hypot, floor, atan2, cos, sin, PI } = Math, found = import.meta.glob('./*/plan.js', { eager: true, import: 'default' });
const boxOf = r => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < r.length; i += 2) { a = min(a, r[i]); b = max(b, r[i]); c = min(c, r[i + 1]); d = max(d, r[i + 1]); } return [a, b, c, d]; };
const meets = (p, q) => p[0] <= q[1] && p[1] >= q[0] && p[2] <= q[3] && p[3] >= q[2], hit = (l, x, z) => l.some(({ ring, box: b }) => x >= b[0] && x <= b[1] && z >= b[2] && z <= b[3] && inside(ring, x, z));
export const SITES = Object.keys(found).sort().map(k => ({ id: k.split('/')[1], houses: [], clear: [], far: [], r: 60, up: 20, look: 6, ...found[k] }));

const HOUSES = SITES.flatMap(s => s.houses.map(h => ({ ...h, box: boxOf(h.ring) }))), CLEAR = SITES.flatMap(s => s.clear.map(ring => ({ ring, box: boxOf(ring) })));
// Is this spot kept free of ordinary houses, trees and street furniture?
export const cleared = (x, z) => hit(CLEAR, x, z);
// A custom lamp line reserves the pavement for street trees and lamps only.
const VERGES = SITES.flatMap(s => (s.verge ?? []).map(ring => ({ ring, box: boxOf(ring) })));
export const onVerge = (x, z) => hit(VERGES, x, z);
const ROCKS = SITES.flatMap(s => (s.rocks ?? []).map(ring => ({ ring, box: boxOf(ring) })));
export const onRocks = (x, z) => hit(ROCKS, x, z);
// Floors laid by a site itself: no grass comes through them.
const PAVED = SITES.flatMap(s => (s.paved ?? []).map(ring => ({ ring, box: boxOf(ring) })));
export const pavedAt = (x, z) => hit(PAVED, x, z);
// Does an ordinary house give way? Its middle is in a cleared area, or it lies under one of our houses.
export function taken(ring) {
  const b = boxOf(ring), l = HOUSES.filter(h => meets(h.box, b)); if (!l.length && !CLEAR.some(c => meets(c.box, b))) return false;
  let mx = 0, mz = 0; const n = ring.length / 2, at = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n; mx += ring[i * 2] / n; mz += ring[i * 2 + 1] / n; at.push(ring[i * 2], ring[i * 2 + 1], (ring[i * 2] + ring[j * 2]) / 2, (ring[i * 2 + 1] + ring[j * 2 + 1]) / 2); }
  if (cleared(mx, mz)) return true;
  return l.some(({ ring: r, box: q }) => { if (inside(r, mx, mz) || inside(ring, (q[0] + q[1]) / 2, (q[2] + q[3]) / 2)) return true; let k = 0; for (let i = 0; i < at.length; i += 2) if (inside(r, at[i], at[i + 1])) k++; return k > at.length / 6; });
}
export const takenBox = (x, z, a, b, t) => { const c = cos(t), s = sin(t); return taken([x + a * c - b * s, z + a * s + b * c, x - a * c - b * s, z - a * s + b * c, x - a * c + b * s, z - a * s - b * c, x + a * c + b * s, z + a * s - b * c]); };
// Our houses as rows of a tile, for everything that asks where houses are (collision, traffic, trees).
export const siteRows = HOUSES.filter(h => !h.open).map(({ ring, h = 5, box: q }) => ({ row: [h, 0, ring], x: (q[0] + q[1]) / 2, z: (q[2] + q[3]) / 2 }));
// Site n fades through uTiles at the n-th empty tile (the first one is Khu 5 tầng's).
export const slotOfSite = (city, n) => { const { nx, nz } = city.tile; let k = -1; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) if (!city.tiles[`${i}_${j}`] && k++ === n) return i + j * 64; return 0; };

// All sites from afar: plain boxes for far-city.js, one per house and one per entry of `far`.
const pack = c => parseInt(c.slice(1), 16);
export function siteFar(city, land) {
  // Nearby far forms share a draw. Each instance still carries its own site fade slot.
  const blocks = new Map();
  SITES.forEach((s, n) => {
    const key = s.at.map(v => floor(v / 1000)).join('_');
    if (!blocks.has(key)) blocks.set(key, []);
    const R = blocks.get(key), slot = slotOfSite(city, n), put = (x, z, t, a, b, y, h, wall, roof, rise = 0) => R.push(x, y, z, t, a, b, h, rise, pack(wall), pack(roof), slot);
    for (const { ring: r, h = 5, wall = '#d8d0c0', roof = '#a8a49c', rise = 0, y: up = 0 } of s.houses) {
      let L = 0, t = 0; const m = r.length; for (let i = 0; i < m; i += 2) { const dx = r[(i + 2) % m] - r[i], dz = r[(i + 3) % m] - r[i + 1], l = hypot(dx, dz); if (l > L) { L = l; t = atan2(dz, dx); } }
      const c = cos(t), q = sin(t); let a = 1e9, b = -1e9, d = 1e9, e = -1e9, lo = 1e9, hi = -1e9; for (let i = 0; i < m; i += 2) { const u = r[i] * c + r[i + 1] * q, v = r[i + 1] * c - r[i] * q, y = land(r[i], r[i + 1]); a = min(a, u); b = max(b, u); d = min(d, v); e = max(e, v); lo = min(lo, y); hi = max(hi, y); }
      const u = (a + b) / 2, v = (d + e) / 2; put(u * c - v * q, u * q + v * c, t, (b - a) / 2, (e - d) / 2, lo - 1, hi - lo + 1 + up + h, wall, roof, rise);
    }
    for (const { x, z, turn = 0, w, d, y = 0, h, wall = '#e8e4da', roof = wall } of s.far) put(x, z, turn, w / 2, d / 2, land(x, z) + y, h, wall, roof);
  });
  return [...blocks.values()].filter(r => r.length).map(R => {
    const D = new Float32Array(R), b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
    for (let i = 0; i < D.length; i += 11) { const q = D[i + 4] + D[i + 5]; [[D[i] - q, D[i] + q], [D[i + 1], D[i + 1] + D[i + 6] + 3], [D[i + 2] - q, D[i + 2] + q]].forEach(([lo, hi], k) => { b[k] = min(b[k], lo); b[k + 3] = max(b[k + 3], hi); }); }
    return { D, n: D.length / 11, box: b };
  });
}
