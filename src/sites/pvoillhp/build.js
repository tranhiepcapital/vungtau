// PV OIL petrol station near the hill end of Lê Hồng Phong: blue canopy with a white lower edge, light blue shop behind, blue totem, mesh fence, and the dark blue car board of the shop across the lane.
import { tools } from '../nhathovungtau/build.js';
import plan from './plan.js';

export default kit => {
  const T = tools(kit, plan.turn), { box, panel, text, quad, beam } = T, blue = '#2fa0cc', sky = '#5fbbe2', white = '#f1f4f5', grey = '#9aa3a6';
  // canopy: thin white edge below, blue band above
  box(-6.4, 6.4, 5.25, 6.1, -12.8, 0, blue); box(-6.45, 6.45, 4.95, 5.25, -12.85, .05, white); box(-6.2, 6.2, 4.9, 4.95, -12.6, -.2, '#dfe5e8', { glow: .35 });
  text('PV OIL', -3.7, 5.68, .06, 4.4, .84, '#ffffff', { glow: .8 }); T.at(6.46, 5.68, -2.6, Math.PI / 2, () => text('PV OIL', 0, 0, 0, 4.4, .84, '#ffffff', { glow: .8 }));
  beam([2.6, 6, -5], [2.6, 9.2, -5], .06, .06, grey); quad([2.6, 8.2, -5], [3.9, 8.1, -5], [3.9, 9, -5], [2.6, 9.1, -5], '#d8202a');
  // forecourt, shop, long blue board under the canopy
  const y = T.land(0, -3) + .05; box(-8, 8, -1, y, -12.8, 5.5, '#8d8d89');
  box(-6, 6.4, -1, 4.95, -13.4, -8.6, sky); panel(-5.6, -3.4, y, 2.5, -8.56, '#22323c', { glow: .4 }); panel(-2.6, 5.8, .9, 2.6, -8.56, '#2b3f4b', { glow: .5 }); panel(-3, 6, 3.3, 4.6, -8.55, '#2a6fb5'); text('CỬA HÀNG XĂNG DẦU', 1.5, 3.95, -8.5, 7.6, .7, '#ffffff', { glow: .6 });
  box(5.9, 6.3, y, 4.95, -8.6, -3.4, sky);
  for (const x of [-3.6, 2.6]) {
    box(x - 1.9, x + 1.9, y, y + .17, -4.6, -3.2, '#6b6f72'); T.stop(x - 1.9, -4.6, x + 1.9, -4.6, x + 1.9, -3.2, x - 1.9, -3.2); box(x - .22, x + .22, y, 4.95, -4.1, -3.7, '#e6eaec');
    for (const u of [x - 1.2, x + 1.2]) { box(u - .5, u + .5, y + .17, y + 1.95, -4.25, -3.55, '#e8eef1'); panel(u - .44, u + .44, y + 1.2, y + 1.85, -3.53, '#1b6fa8', { glow: .5 }); panel(u - .44, u + .44, y + .3, y + 1.1, -3.53, sky); if (!kit.small) beam([u + .56, y + 1.7, -3.9], [u + .56, y + .5, -3.7], .05, .05, '#22262a'); }
  }
  // totem with a red and white flame shape, fence and kiosk with a pale green roof
  box(6.9, 8.3, y, 6.4, 1.6, 2.1, blue); for (const [z, r] of [[2.12, 0], [1.58, Math.PI]]) T.at(7.6, 0, z, r, () => { panel(-.32, .32, 4.7, 5.8, .01, white); panel(-.16, .16, 4.85, 5.5, .02, '#d3242c'); text('PV OIL', 0, 4.2, .02, 1.2, .34, '#ffffff', { glow: .8 }); panel(-.55, .55, 1.3, 3.7, .01, '#1d6c9c'); });
  const mesh = kit.paint(32, 32, g => { g.fillStyle = '#6d7679'; g.fillRect(0, 0, 32, 32); g.strokeStyle = '#c3cacb'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(32, 32); g.moveTo(32, 0); g.lineTo(0, 32); g.stroke(); });
  for (const [a, b] of [[-1.6, 1.4], [4, 6.8]]) { panel(a, b, .25, 1.75, 5.2, '#ffffff', { cell: mesh, su: .5 }); quad([b, .25, 5.18], [a, .25, 5.18], [a, 1.75, 5.18], [b, 1.75, 5.18], '#7d8688'); for (const x of [a, b]) beam([x, 0, 5.2], [x, 1.9, 5.2], .07, .07, grey); }
  box(1.4, 4, 0, 2, 3.9, 5.3, '#8b9a95'); quad([1.1, 2.1, 5.6], [4.3, 2.1, 5.6], [4.3, 2.6, 4.4], [1.1, 2.6, 4.4], '#cfe3d6'); quad([4.3, 2.1, 3.4], [1.1, 2.1, 3.4], [1.1, 2.6, 4.4], [4.3, 2.6, 4.4], '#cfe3d6');
  // board of the car shop at the mouth of the lane
  box(-17.3, -16.6, 3.3, 7.9, .4, 3.6, '#16264a'); T.at(-16.58, 0, 2, Math.PI / 2, () => { panel(-1.6, 0, 6.1, 7.9, .01, '#1c3c78'); panel(0, 1.6, 5.6, 7.9, .01, '#3f9fd0'); panel(-1.6, 1.6, 5.3, 5.6, .02, '#d9694a'); text('Ô TÔ', 0, 4.75, .02, 2.4, .8, '#f5cf2d', { glow: .7 }); panel(-1.4, 1.4, 3.45, 4.1, .01, '#b9c6d2'); }); T.at(-16.95, 0, 3.62, 0, () => text('Ô TÔ', 0, 5.6, 0, .66, .3, '#f5cf2d'));
  kit.lamp(0, 4.8, -2, 9, false); return T.root;
};
