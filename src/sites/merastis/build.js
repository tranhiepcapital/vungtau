import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, at, box, panel, text, window, pack } = street(kit), cream = '#ece3cf', H = 35;
  box(-14.5, 15.5, -.6, H, -39, -1, cream);
  const slot = kit.paint(64, 96, g => { g.fillStyle = '#5fa59c'; g.fillRect(-3, -3, 70, 102); g.fillStyle = '#3b7a76'; g.fillRect(-3, 72, 70, 24); g.fillStyle = '#d9e8e2'; g.fillRect(-3, 0, 70, 3); g.fillRect(31, -3, 2, 102); }), louvre = window(cream, { w: .72, h: .4, glass: '#a9aaa2', band: '#d9cfba' });
  const side = (l, r, n) => { const d = (r - l) / n; for (let i = 0; i < n; i++) { const c = l + d * (i + .5); panel(c - d * .2, c + d * .2, 3, H - 3, .04, white, { cell: slot, su: d * .4, sv: 3.4, glow: .2 }); box(c + d * .32, c + d * .42, 0, H - 1.4, 0, .5, '#f4eee0'); } };
  at(0, 0, -1, 0, () => side(-14.5, 15.5, 6)); at(15.5, 0, -20, Math.PI / 2, () => { side(-1, 19, 4); panel(-19, -8, 12, H - 2, .04, white, { cell: louvre, su: 5.5, sv: 3.4 }); box(-8, -1, 0, H - 2, 0, 1.2, '#4f9c94'); panel(-8, -1, 3, H - 2, 1.24, white, { cell: slot, su: 1.75, sv: 3.4, glow: .2 }); }); at(-14.5, 0, -20, -Math.PI / 2, () => panel(-19, 19, 8, H - 2, .04, white, { cell: louvre, su: 4.75, sv: 3.4 }));
  box(-12.5, 13.5, H, H + 1.8, -37, -3, '#b9c4c0'); box(-17, 18, H + 1.8, H + 2.5, -41.5, 2.2, '#e9e6dc'); for (const [r, z, a, x] of [[0, 1.4, 0, 6], [0, -12, Math.PI / 2, 17]]) at(x, 0, z, a, () => text('MERASTIS', 0, H + 2.7, 0, 13, 2.3, white, { glow: 1 }));
  return pack();
};
