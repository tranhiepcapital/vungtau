import { white } from './front.js';
import { street } from './streetfront.js';

// Phần dùng chung của các dãy quán Hoàng Hoa Thám vòng hai (hh2…): biển vẽ tay, mái bạt sọc, lòng quán tối, cửa xếp.
const sans = '"Helvetica Neue", Arial, sans-serif';
export function shops(kit) {
  const T = street(kit), { box, panel, quad } = T;
  // A drawn board. draw(g, t, W, H); t(words, x, y, width, size, colour, font, face) writes centred words, as fractions of the board.
  const art = (l, r, y0, y1, z, bg, draw, { h = 96, glow = .35 } = {}) => {
    const W = Math.min(560, Math.round(h * (r - l) / (y1 - y0)));
    panel(l, r, y0, y1, z, white, { glow, cell: kit.paint(W, h, g => {
      g.fillStyle = bg; g.fillRect(-3, -3, W + 6, h + 6); g.textAlign = 'center'; g.textBaseline = 'middle';
      draw(g, (s, x, y, w, q, col, font = 'bold', face = sans) => { let e = q * h; g.font = `${font} ${e}px ${face}`; e *= Math.min(1, w * W / Math.max(1, g.measureText(s).width)); g.font = `${font} ${e}px ${face}`; g.fillStyle = col; g.fillText(s, x * W, y * h); }, W, h);
    }) });
  };
  const cloth = (a, b, n = 6) => kit.paint(96, 24, g => { g.fillStyle = a; g.fillRect(-3, -3, 102, 30); g.fillStyle = b; for (let i = 0; i < n; i++) g.fillRect(i * 96 / n, -3, 48 / n, 30); });
  // sloping awning from the wall (y1, z0) down to (y0, z1), with a hanging strip of depth `drop`
  const awn = (l, r, y1, z0, y0, z1, cell, { drop = 0, col = white, under = '#6d7274' } = {}) => {
    quad([l, y0, z1], [r, y0, z1], [r, y1, z0], [l, y1, z0], white, { cell, su: 2.4, sv: 9 }); quad([r, y0 - .02, z1], [l, y0 - .02, z1], [l, y1 - .02, z0], [r, y1 - .02, z0], under);
    if (drop) panel(l, r, y0 - drop, y0, z1, col);
  };
  // dim room with shelves; tints are the goods
  const room = (tints, bg = '#25282a') => kit.paint(160, 96, g => {
    g.fillStyle = bg; g.fillRect(-3, -3, 166, 102); g.fillStyle = '#ffffff12'; g.fillRect(-3, 70, 166, 30); g.fillStyle = '#f1e7c4'; for (const x of [28, 80, 132]) g.fillRect(x - 9, 9, 18, 2.5);
    for (let j = 0; j < 3; j++) { g.fillStyle = '#ffffff20'; g.fillRect(4, 44 + j * 17, 152, 2); for (let i = 0; i < 15; i++) { if ((i * 7 + j * 5) % 6 === 0) continue; g.fillStyle = tints[(i * 3 + j) % tints.length]; g.fillRect(6 + i * 10, 34 + j * 17 + (i * j) % 4, 7, 10 - (i * j) % 4); } }
  });
  const folding = (col, line) => kit.paint(96, 96, g => { g.fillStyle = col; g.fillRect(-3, -3, 102, 102); g.fillStyle = line; for (let x = 4; x < 96; x += 8) g.fillRect(x, -3, 1.6, 102); g.lineWidth = 1; g.strokeStyle = line; for (let y = 0; y < 96; y += 32) for (let x = 0; x < 96; x += 16) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16, y + 32); g.moveTo(x + 16, y); g.lineTo(x, y + 32); g.stroke(); } });
  const brick = kit.paint(64, 64, g => { g.fillStyle = '#b39a86'; g.fillRect(-3, -3, 70, 70); for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) { g.fillStyle = ['#a5563f', '#b46549', '#96503b'][(i + j * 2) % 3]; g.fillRect(i * 16 - (j % 2) * 8, j * 8, 14.6, 6.6); } });
  // plastic stools or chairs
  const stools = (l, col, h = .42) => { for (const [x, z] of l) box(x - .15, x + .15, .04, h, z - .15, z + .15, col); };
  const parasol = (x, z, a, b) => { T.cyl(x, 0, 2.2, z, .03, .03, 5, '#c9cccc'); T.cyl(x, 2.05, 2.55, z, 1.3, .05, 8, a, { open: true }); T.cyl(x, 1.98, 2.08, z, 1.32, 1.3, 8, b, { open: true }); };
  return { ...T, art, cloth, awn, room, folding, brick, stools, parasol };
}
