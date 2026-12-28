// Parts shared by the landmarks along Bình Giã.
import { street } from './streetfront.js';
import { logoBoard } from './logo.js';

export function row(kit) {
  const T = street(kit), { box, panel, quad } = T;
  const slats = {}, roller = (l, r, y, h, z, col = '#d8cfa8') => panel(l, r, y, y + h, z, '#ffffff', { cell: slats[col] ??= T.slats(col, '#00000038'), su: 3, sv: 2.2 });
  const folds = {}, folding = (l, r, h, z, col = '#b9b7ad') => panel(l, r, .05, h, z, '#ffffff', { cell: folds[col] ??= kit.paint(96, 96, g => { g.fillStyle = col; g.fillRect(-3, -3, 102, 102); for (let x = 0; x < 96; x += 8) { g.fillStyle = '#0000003a'; g.fillRect(x, 0, 2, 96); g.fillStyle = '#ffffff30'; g.fillRect(x + 3, 0, 2, 96); } g.strokeStyle = '#00000030'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * 16, 30); g.lineTo(i * 16 + 16, 62); g.moveTo(i * 16 + 16, 30); g.lineTo(i * 16, 62); g.stroke(); } }), su: 1.6, sv: 2.6 });
  // sloping awning with a hanging edge; text: letters on the edge
  const stripes = {}, awning = (l, r, y, out, z, col, { stripe, drop = .4, rise = .7, text, fg = '#7a2a26', cell } = {}) => {
    const c = cell ?? (stripe && (stripes[col + stripe] ??= kit.paint(64, 32, g => { g.fillStyle = col; g.fillRect(-2, -2, 68, 36); g.fillStyle = stripe; for (let x = 0; x < 64; x += 16) g.fillRect(x, -2, 8, 36); }))), o = c ? { cell: c, su: 1.4, sv: 9 } : {}, k = c ? '#ffffff' : col;
    quad([l, y, z + out], [r, y, z + out], [r, y + rise, z], [l, y + rise, z], k, { ...o, kind: 'cut' });
    if (text) T.sign(text, l, r, y - drop, drop, z + out + .01, col, fg); else panel(l, r, y - drop, y, z + out, k, { ...o, kind: 'cut' });
  };
  // 86 px/m keeps the entire Bình Giã group at the .64 atlas scale.
  const board = (l, r, y, h, z, bg, f, res = 86) => { const w = Math.min(960, Math.round(res * (r - l))), H = Math.round(w * h / (r - l)); box(l, r, y, y + h, z - .12, z - .01, bg); panel(l, r, y, y + h, z, '#ffffff', { cell: kit.paint(w, H, g => { g.fillStyle = bg; g.fillRect(-4, -4, w + 8, H + 8); g.textAlign = 'center'; g.textBaseline = 'middle'; f(g, w, H); }), glow: .85 }); };
  const word = (g, t, x, y, size, col, { w = 9999, font = 'Arial, sans-serif', style = 'bold', edge, line = size * .16 } = {}) => { g.font = `${style} ${size}px ${font}`; if (edge) { g.lineJoin = 'round'; g.lineWidth = line; g.strokeStyle = edge; g.strokeText(t, x, y, w); } g.fillStyle = col; g.fillText(t, x, y, w); };
  // rows of windows on a wall l..r: cell from T.window
  const windows = (l, r, y, floors, high, z, cell, su = 2.6) => panel(l, r, y, y + floors * high, z, '#ffffff', { cell, su, sv: high });
  const rail = (l, r, y, z, h, col = '#dfe6e8', cell) => panel(l, r, y, y + h, z, '#ffffff', { cell: cell ?? (slats['r' + col] ??= T.bars(col, 9)), kind: 'cut', su: 1.4, sv: h });
  const logo = (...a) => logoBoard(T, kit, ...a);
  return { ...T, roller, folding, awning, board, word, windows, rail, logo };
}
