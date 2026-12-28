// The whole city as one box per house, from far.bin. Pure numbers: worked out in a worker, drawn by city-far.js.
import { TON, CLAY, SLAB, PALETTE } from './facadePlan.js';

// Columns of far.bin (see scripts/prepare.py and far_looks.mjs).
export function openFar(buf) {
  const n = buf.byteLength / 15, at = (T, k) => new T(buf, k * n * 2, n), u8 = new Uint8Array(buf, n * 12);
  return { n, cx: at(Int16Array, 0), cz: at(Int16Array, 1), hw: at(Uint16Array, 2), hd: at(Uint16Array, 3), h: at(Uint16Array, 4), g: at(Int16Array, 5), angle: u8.subarray(0, n), colour: u8.subarray(n, 2 * n), roof: u8.subarray(2 * n) };
}

// Is a point inside the box of some house? Enough for questions about whole streets, before any tile is loaded. `slack`: metres taken off each side.
export function boxIndoors(F, slack = 0) {
  const C = 32, cells = new Map(), key = (i, j) => i * 100003 + j;
  for (let i = 0; i < F.n; i++) { const x = F.cx[i] / 2, z = F.cz[i] / 2, r = Math.hypot(F.hw[i], F.hd[i]) / 10; for (let a = Math.floor((x - r) / C); a <= Math.floor((x + r) / C); a++) for (let b = Math.floor((z - r) / C); b <= Math.floor((z + r) / C); b++) { const k = key(a, b), l = cells.get(k); l ? l.push(i) : cells.set(k, [i]); } }
  const co = Float32Array.from({ length: 256 }, (_, a) => Math.cos(a / 256 * Math.PI)), si = Float32Array.from({ length: 256 }, (_, a) => Math.sin(a / 256 * Math.PI));
  return (x, z) => { const l = cells.get(key(Math.floor(x / C), Math.floor(z / C))); if (l) for (const i of l) { const dx = x - F.cx[i] / 2, dz = z - F.cz[i] / 2, c = co[F.angle[i]], s = si[F.angle[i]]; if (Math.abs(dx * c + dz * s) < F.hw[i] / 10 - slack && Math.abs(dz * c - dx * s) < F.hd[i] / 10 - slack) return true; } return false; };
}

const rgb = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, PAL = PALETTE.map(rgb), TONS = TON.map(rgb), CLAYS = CLAY.map(rgb), SLABS = SLAB.map(rgb);
// BLOCK: tiles per block each way; a block is drawn in one call.
// Rows of 10 floats: x, bottom, z, angle | half width, half depth, wall height, rise of the ridge | wall colour, roof colour (packed).
// Tall and wide houses first: what is worth drawing from very far lies at the front.
function bySize(D, n) {
  const key = Float32Array.from({ length: n }, (_, i) => D[i * 11 + 6] + D[i * 11 + 7] + Math.sqrt(D[i * 11 + 4] * D[i * 11 + 5]) * 1.4 + (i * 7919 % 97) / 97), order = Uint32Array.from({ length: n }, (_, i) => i).sort((a, b) => key[b] - key[a]), out = new Float32Array(D.length);
  order.forEach((i, k) => out.set(D.subarray(i * 11, i * 11 + 11), k * 11)); return out;
}
export function farBlocks(F, far, land, BLOCK = 2, paints = []) {      // colours beyond the palette are paints read from photos
  const walls = [...PAL, ...paints.map(rgb)];
  const blocks = new Map();
  for (const [t, [from, count]] of Object.entries(far)) {
    const [i, j] = t.split('_').map(Number), k = `${Math.floor(i / BLOCK)}_${Math.floor(j / BLOCK)}`; if (!blocks.has(k)) blocks.set(k, { list: [], n: 0 });
    const b = blocks.get(k); b.list.push([from, count, i + j * 64]); b.n += count;
  }
  return [...blocks.values()].map(({ list, n }) => {
    const D = new Float32Array(n * 11), box = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; let q = 0;
    for (const [from, count, slot] of list) for (let i = from; i < from + count; i++, q += 11) {
      const x = F.cx[i] / 2, z = F.cz[i] / 2, a = F.hw[i] / 10, b = F.hd[i] / 10, h0 = F.h[i] / 10, t = F.angle[i] / 256 * Math.PI, c = Math.cos(t), s = Math.sin(t);
      let lo = land(x, z), hi = lo; for (const [u, v] of [[a, b], [a, -b], [-a, b], [-a, -b]]) { const y = land(x + u * c - v * s, z + u * s + v * c); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      const h = Math.max(h0 - Math.max(hi - lo, 0) * .5, 2.5), roof = F.roof[i] >> 4, tint = F.roof[i] & 15;
      // 4..7 gable, 8..11 hip, facing +x,+z,-x,-z in box space. Rotate
      // the symmetric box to put its front at +x without changing its bounds.
      const bay = roof >= 4 && roof < 12, swap = bay && (roof & 1), depth = swap ? b : a, width = swap ? a : b;
      // Negative complete turns carry the shape without another instance attribute.
      const angle = bay ? t + (roof & 3) * Math.PI / 2 - (roof < 8 ? 4 : 8) * Math.PI : t;
      const rise = bay ? Math.min(width * (roof < 8 ? .68 : .58), 2.6) : roof && roof < 3 ? Math.min(Math.min(a, b) * (roof === 2 ? .62 : .24), 3.2) : 0, wall = walls[F.colour[i]] ?? PAL[0], top = bay ? CLAYS[tint] : roof >= 12 ? TONS[tint] : [SLABS, TONS, CLAYS, TONS][roof][tint];
      D.set([x, lo - 1, z, angle, depth, width, hi + h - lo + 1 + (roof === 12 ? 1.82 : roof === 13 ? .45 : 0), rise, wall[0] * 65536 + wall[1] * 256 + wall[2], top[0] * 65536 + top[1] * 256 + top[2], slot], q);
      const R = a + b; box[0] = Math.min(box[0], x - R); box[1] = Math.min(box[1], lo - 1); box[2] = Math.min(box[2], z - R); box[3] = Math.max(box[3], x + R); box[4] = Math.max(box[4], hi + h + 4); box[5] = Math.max(box[5], z + R);
    }
    return { D: bySize(D, n), n, box, thin: true };
  });
}
