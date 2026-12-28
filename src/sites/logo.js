// Real logos on the boards of landmarks. Name the files of public/logo in `export const logos = [...]` of build.js; the worker has them ready before it runs.
// Without the file (a failed download, the tests) the name is written in letters.

export function drawLogo(kit, g, file, [x, y, w, h], [a, b, c, d] = [0, 0, 1, 1]) {
  const im = kit.logos?.get(file); if (!im) return false;
  const W = im.width * (c - a), H = im.height * (d - b), k = Math.min(w / W, h / H);
  g.drawImage(im, im.width * a, im.height * b, W, H, x + (w - W * k) / 2, y + (h - H * k) / 2, W * k, H * k); return true;
}
// A board of one colour with the logo on it; fill: share of the width and of the height it may take. Returns the cell.
export const logoCell = (kit, file, text, { w = 512, h = 96, bg = '#ffffff', fg = '#ffffff', fill = [.92, .8] } = {}) => kit.logos?.get(file)
  ? kit.paint(w, h, g => { g.fillStyle = bg; g.fillRect(-4, -4, w + 8, h + 8); drawLogo(kit, g, file, [w * (1 - fill[0]) / 2, h * (1 - fill[1]) / 2, w * fill[0], h * fill[1]]); })
  : kit.sign(text, { w, h, bg, fg, fit: fill[0] });
// The same as a panel l..r, y..y+h at z.
export const logoBoard = ({ panel }, kit, file, text, l, r, y, h, z, bg, fg, fill) => panel(l, r, y, y + h, z, '#ffffff', { cell: logoCell(kit, file, text, { w: Math.min(960, Math.max(96, Math.round(96 * (r - l) / h))), bg, fg, fill }), glow: .85 });
