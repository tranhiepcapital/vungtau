// How logos and words are laid out on the boards of brandSigns.js. A box: [x0, x1, y0, y1] in metres.
// Where a logo lands: the largest box of its own shape inside the measured one.
export function fitBox([x0, x1, y0, y1], aspect) {
  const w = Math.min(x1 - x0, (y1 - y0) * aspect), h = w / aspect, x = (x0 + x1) / 2, y = (y0 + y1) / 2;
  return [x - w / 2, x + w / 2, y - h / 2, y + h / 2];
}
// The words go into the larger free part of the board, beside or below the logo.
export function wordBox([x0, x1, y0, y1], a) {
  const p = Math.min(.12, (y1 - y0) * .1), all = [x0 + p, x1 - p, y0 + p, y1 - p]; if (!a) return all;
  const free = [[x0 + p, a[0] - p, y0 + p, y1 - p], [a[1] + p, x1 - p, y0 + p, y1 - p], [x0 + p, x1 - p, y0 + p, a[2] - p / 2]].filter(q => q[1] - q[0] > .3 && q[3] - q[2] > .12);
  const best = free.sort((p, q) => (q[1] - q[0]) * (q[3] - q[2]) - (p[1] - p[0]) * (p[3] - p[2]))[0]; if (!best) return null;
  const h = Math.min(best[3] - best[2], (a[3] - a[2]) * .7), y = (best[2] + best[3]) / 2; return [best[0], best[1], y - h / 2, y + h / 2];      // small beside the logo, as on the real boards
}
// Shelves on one sheet: [w, h] in, [x, y] out; null when full.
export function shelves(sizes, W, H) {
  const out = [], order = sizes.map((s, i) => i).sort((a, b) => sizes[b][1] - sizes[a][1]); let x = 0, y = 0, row = 0;
  for (const i of order) { const [w, h] = sizes[i]; if (x + w > W) { x = 0; y += row; row = 0; } if (y + h > H || w > W) return null; out[i] = [x, y]; x += w; row = Math.max(row, h); }
  return out;
}
