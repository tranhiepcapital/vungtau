import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, at, plan, box, panel, sign, text, quad, window, pack } = street(kit), disc = (x, z, r, n = 14) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i * 2 * Math.PI / n), z + r * Math.sin(i * 2 * Math.PI / n)]);
  const face = (x, z, r, a0, a1, n, f) => { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + .5) / n, w = Math.tan((a1 - a0) / n / 2) * r; at(x + r * Math.sin(a), 0, z + r * Math.cos(a), a, () => f(-w, w, i)); } };
  plan(disc(-2.6, -23.5, 6.6), -.5, 12, '#e6e8e4'); face(-2.6, -23.5, 6.65, -1.6, 1.6, 6, (l, r) => { panel(l, r, 3.8, 5.2, 0, '#eef0ec'); panel(l + .2, r - .2, .1, 3, 0, '#4c5a5c', { glow: .6 }); panel(l, r, 10.6, 12.2, 0, white, { cell: window('#e6e8e4', { w: .6, h: .6 }), su: r - l, sv: 1.6 }); });
  const ad = [0, 1, 2, 3, 4, 5].map(i => kit.paint(171, 256, g => { g.translate(-i * 1024 / 6, 0); const q = g.createLinearGradient(0, 0, 1024, 256); q.addColorStop(0, '#0c5a68'); q.addColorStop(.5, '#1f9aa0'); q.addColorStop(1, '#0f4a5c'); g.fillStyle = q; g.fillRect(-3, -3, 1030, 262); g.fillStyle = '#1b2a34'; g.fillRect(610, 20, 90, 220); g.fillRect(760, 70, 70, 170); g.fillStyle = '#6fe0e4'; g.fillRect(630, 60, 50, 14); g.fillStyle = '#ffffff'; g.font = '700 92px sans-serif'; g.fillText('Ultra X', 190, 160); }));
  const n = 6; face(-2.6, -23.5, 6.95, -.95, .95, n, (l, r, i) => { box(l, r, 5, 10.6, -.2, 0, '#2a3a40'); panel(l, r, 5.1, 10.5, .02, white, { cell: ad[i], su: r - l, sv: 5.4, glow: .4 }); });
  face(-2.6, -23.5, 7.05, -.5, .9, 3, (l, r, i) => { panel(l, r, 2.9, 3.9, 0, '#e8c832'); if (i === 1) text('TRÀ TRÁI CÂY', 0, 3, .02, 2.8, .7, '#b8322c'); });
  at(10.2, 0, -29.2, .75, () => { box(-10.5, 10.5, -.5, 11, -10.6, 0, '#e9eae6'); panel(-10.5, 10.5, 3.6, 10.8, .03, white, { cell: window('#e9eae6', { w: .5, h: .5, rail: '#6a6e70' }), su: 4.2, sv: 3.6 }); panel(-10.5, 10.5, 2.6, 3.4, .1, '#b8322c'); panel(-10, 10, .1, 2.6, .04, '#59676a', { glow: .4 }); });
  // round house
  plan(disc(19, -12, 5.4), -.5, 18, '#eceeec'); face(19, -12, 5.45, -2.2, 1.2, 8, (l, r, i) => { for (let y = 5; y < 17; y += 3.6) panel(l, r, y, y + 2, 0, i === 3 || i === 4 ? '#5fc46a' : '#2f9a74', { glow: .2 }); panel(l + .1, r - .1, .1, 3, 0, '#4a5a56', { glow: .5 }); panel(l, r, 3.2, 4.6, .02, '#2f9a48'); }); at(19 - 5.7 * Math.sin(.6), 0, -12 + 5.7 * Math.cos(.6), -.6, () => text('ĐẤT VIỆT', 0, 3.4, 0, 4.6, 1, white, { glow: .5 }));
  return pack();
};
