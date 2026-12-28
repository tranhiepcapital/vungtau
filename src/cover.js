// What covers the ground, painted from the map's areas and houses. A = grass, wood, sand, water; B = rock, earth, pitch, built.
// Two versions: one coarse sheet of the whole area, and a fine tile (2 m per texel) for each tile near the viewer. Runs in a worker.
export const COVER = 256, EDGE = 16;                      // texels of a fine tile, and of the rim painted round it so that neighbours meet
const COL = { grass: ['#f00', '#000', '#000'], sand: ['#00f', '#000', '#000'], rock: ['#000', '#f00', '#000'], scrub: ['#6a0', '#000', '#000'], wood: ['#0f0', '#000', '#000'], mangrove: ['#0f0', '#000', '#000'],
  dirt: ['#000', '#0f0', '#000'], paved: ['#000', '#000', '#0f0'], pitch: ['#000', '#00f', '#000'], water: ['#000', '#000', '#f00'] };

// x0, z0: world position of the first texel; W, H: size in texels; s: texels per metre; houses: a list of rings
export function paintCover(polys, houses, lots, x0, z0, W, H, s, margin = 0) {
  const sheet = (k = 1) => { const c = new OffscreenCanvas(Math.round(W * k), Math.round(H * k)), g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.setTransform(s * k, 0, 0, s * k, -x0 * s * k, -z0 * s * k); return g; };
  const a = sheet(), b = sheet(), c = sheet(), low = sheet(.25), fill = (g, p, col) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fillStyle = col; g.fill(); };
  const x1 = x0 + W / s, z1 = z0 + H / s;
  for (const [k, p, box] of polys) { if (box[0] > x1 || box[1] < x0 || box[2] > z1 || box[3] < z0 || !COL[k]) continue; [a, b, c].forEach((g, i) => fill(g, p, COL[k][i])); }
  for (const p of houses) fill(low, p, '#0f0');           // drawn small, then stretched: soft yards round the houses
  low.setTransform(1, 0, 0, 1, 0, 0); low.globalAlpha = .5; for (const o of [2, -2]) { low.drawImage(low.canvas, o, 0); low.drawImage(low.canvas, 0, o); }
  c.globalCompositeOperation = 'lighter'; c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(low.canvas, 0, 0, W, H);
  c.setTransform(s, 0, 0, s, -x0 * s, -z0 * s); for (const p of lots) fill(c, p, '#0f0');
  const [A, B, C] = [a, b, c].map(g => g.getImageData(margin, margin, W - 2 * margin, H - 2 * margin).data);
  for (let i = 0; i < A.length; i += 4) { A[i + 3] = C[i]; B[i + 3] = C[i + 1]; }
  return { A: new Uint8Array(A.buffer), B: new Uint8Array(B.buffer), W: W - 2 * margin, H: H - 2 * margin };
}
export const coverPolys = cover => ['grass', 'sand', 'rock', 'scrub', 'wood', 'mangrove', 'dirt', 'paved', 'pitch', 'water'].flatMap(k => (cover[k] ?? []).map(p => {
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); c = Math.min(c, p[i + 1]); d = Math.max(d, p[i + 1]); } return [k, p, [a, b, c, d]];
}));
export const paintTile = (polys, houses, lots, tx, tz, size) => { const s = COVER / size; return paintCover(polys, houses, lots, tx - EDGE / s, tz - EDGE / s, COVER + 2 * EDGE, COVER + 2 * EDGE, s, EDGE); };
