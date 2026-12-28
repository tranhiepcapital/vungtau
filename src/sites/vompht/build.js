// 24320636244187046, 678852605186236, 4073478849636573. East-facing arches,
// dark rails across the projecting front. Rear depth estimated.
import { street } from '../streetfront.js';
export default kit => {
  const { box, panel, at, bars, pack } = street(kit);
  const lime = '#efeee7', edge = '#d5d3ca', rail = bars('#382f2d', 6);
  const arch = kit.paint(160, 128, g => {
    g.fillStyle = lime; g.fillRect(-3, -3, 166, 134);
    g.fillStyle = '#57443c'; g.beginPath(); g.moveTo(12, 130);
    g.lineTo(12, 42); g.quadraticCurveTo(80, -18, 148, 42);
    g.lineTo(148, 130); g.fill();
    g.fillStyle = '#332e2e'; g.fillRect(30, 43, 70, 86);
  });
  box(-3.35, 3.35, -.4, 13, -6.8, 0, lime);
  panel(-3, 3, 0, 3.45, .02, '#445356');
  for (const y of [3.6, 6.8, 10]) {
    box(-3.45, 3.45, y - .23, y, -6.8, .98, edge);
    panel(-3, 3, y, y + 2.9, .03, '#675551');
    for (const x of [-3.3, 3.08]) box(x, x + .22, y, y + 3, 0, .94, lime);
    panel(-3.1, 3.1, y, y + .98, .93, lime, { cell: rail, kind: 'cut', su: 2 });
    at(3.37, 0, -1.85, Math.PI / 2, () => {
      panel(-1.85, 1.85, y, y + 2.99, 0, lime, { cell: arch });
      panel(-1.62, 1.62, y, y + .83, .03, lime, { cell: rail, kind: 'cut' });
    });
  }
  box(-3.5, 3.5, 12.95, 13.18, -6.8, 1, lime);
  return pack();
};
