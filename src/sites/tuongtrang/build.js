import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, box, panel, slab, arch, window, roof, pack } = street(kit), wall = '#f0efe9', iron = '#1c1d1f', course = '#d3d2cb';
  const net = kit.paint(128, 128, g => { g.strokeStyle = iron; g.fillStyle = iron; g.lineWidth = 3; for (let x = 4; x < 128; x += 15) g.fillRect(x, -3, 3, 134); for (let y = 16; y < 128; y += 32) for (let x = 12; x < 128; x += 30) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.stroke(); } g.fillRect(-3, 0, 134, 6); g.fillRect(-3, 120, 134, 10); });
  const post = (l, r) => { box(l, r, -.5, 4.7, -.75, .25, wall); box(l - .06, r + .06, -.5, .8, -.8, .32, '#8b9198'); for (let y = 1.2; y < 4.5; y += .55) box(l - .02, r + .02, y, y + .06, -.77, .27, course); box(l - .3, r + .3, 4.7, 5.1, -1, .5, wall); };
  post(-1.7, -.2); post(5.2, 6.7);
  for (const [l, r, c] of [[-4.8, -1.7, -3], [6.7, 9.2, 7.6]]) { slab([[l, -.4], [r, -.4], [r, 3.6], [l, 3.6]], -.35, 0, wall); box(l, r, 3.6, 3.9, -.5, .2, wall); panel(c - .45, c + .45, .05, 2.5, .02, iron); slab(arch(c, .9, 2.3, .45), 0, .03, iron); }
  box(-7, -4.8, -.4, 3.6, -.35, -.02, wall); panel(-6.8, -5, .1, 2.8, .01, '#6b2f1f'); panel(-.2, 5.2, 0, 1.6, -.2, iron); panel(-.2, 5.2, 1.6, 4.1, -.2, '#ffffff', { cell: net, kind: 'cut', su: 2.7, sv: 2.5 }); slab([[1, 4.05], [4, 4.05], [3.2, 4.45], [2.5, 4.6], [1.8, 4.45]], -.24, -.18, iron);
  box(-4, 9, -.6, 7.6, -22, -9, '#eeeeea'); panel(-4, 9, .4, 7.4, -8.96, white, { cell: window('#eeeeea', { w: .5, h: .6, glass: '#6d7d80' }), su: 3.25, sv: 3.5 }); box(-4.5, 9.5, 7.6, 8.6, -22.5, -8.4, wall);
  return pack();
};
