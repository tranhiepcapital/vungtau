// Villa wall with an orange tile coping and a brass gate, DS Phones beside it, a low tiled kiosk and a white wall with a pattern of openings on a stone foot.
import { tools } from '../nhathovungtau/build.js';
import plan from './plan.js';

export default kit => {
  const T = tools(kit, plan.turn), { box, beam, slab, text, panel } = T, p = kit.paint, few = kit.small ? 2 : 1;
  const white = '#e6eef2', tile = '#cf6d3a', stone = '#8d8069';
  const coping = (a, b, y, z = 0) => { beam([a, y + .16, z - .22], [b, y + .16, z - .22], .62, .07, tile); beam([a, y + .16, z + .22], [b, y + .16, z + .22], .62, .07, '#d97a45'); beam([a, y + .3, z], [b, y + .3, z], .16, .1, '#b95a2c'); };

  // blue-white wall in panels, a strip of balusters under the tiles
  const strip = p(96, 24, g => { g.fillStyle = '#6f7d84'; g.fillRect(-2, -2, 100, 28); g.fillStyle = '#f4f7f8'; for (let i = 0; i < 6; i++) { g.fillRect(i * 16 + 3, 0, 7, 24); g.fillRect(i * 16, 0, 16, 4); g.fillRect(i * 16, 20, 16, 4); } });
  box(-14, .2, -.5, 2.5, -.14, .14, white); box(-14, .2, -.5, .45, -.2, .2, '#cfd8dc'); coping(-14.2, .3, 2.5); T.stop(-14, -.2, .2, -.2, .2, .2, -14, .2);
  for (let i = 0; i < 4; i++) { const a = -13.6 + i * 3.45, b = a + 2.9; panel(a + .3, b - .3, 1.75, 2.25, .15, '#ffffff', { cell: strip, su: 1.2, sv: .5 }); for (const [y, h] of [[.62, .08], [1.5, .08]]) box(a, b, y, y + h, .14, .19, '#f6f9fa'); for (const x of [a, b - .08]) box(x, x + .08, .62, 1.58, .14, .19, '#f6f9fa'); box(a - .4, a - .1, 0, 2.55, .1, .24, '#f1f5f7'); }

  // gate under its own little roof
  for (const x of [-17.2, -14.4]) box(x, x + .55, -.5, 2.9, -.3, .3, '#dfe8ec'); coping(-17.6, -13.4, 2.95);
  const brass = p(64, 80, g => { g.fillStyle = '#8a6a2c'; g.fillRect(-2, -2, 68, 84); g.fillStyle = '#c49a48'; for (const x of [4, 35]) { g.fillRect(x, 4, 25, 34); g.fillRect(x, 43, 25, 33); } g.fillStyle = '#75571f'; for (const x of [9, 40]) { g.fillRect(x, 10, 15, 22); g.fillRect(x, 49, 15, 21); } });
  box(-16.65, -14.4, 0, 2.7, -.06, .04, '#8a6a2c'); panel(-16.65, -14.4, .05, 2.7, .06, '#ffffff', { cell: brass }); T.stop(-17.2, -.3, -13.9, -.3, -13.9, .3, -17.2, .3);
  // cream wall beyond
  box(-26, -17.2, -.5, 2.3, -.12, .12, '#e4ddc2'); box(-26, -17.2, -.5, .5, -.17, .17, stone); for (let x = -26; x < -17.5; x += 2.9) box(x, x + .3, -.5, 2.42, -.18, .18, '#eee8d2'); T.stop(-26, -.2, -17.2, -.2, -17.2, .2, -26, .2);

  // villa
  box(-13, -2, -.5, 6.2, -14, -5, '#eceeec'); slab([[-9.8, 0], [9.8 - 8.4, 0], [-4.2, 2.6]], 0, 0, tile);
  for (const s of [1, -1]) T.quad(...(s > 0 ? [[-13.6, 6, -4.4], [-1.4, 6, -4.4], [-1.4, 8.4, -9.5], [-13.6, 8.4, -9.5]] : [[-1.4, 6, -14.6], [-13.6, 6, -14.6], [-13.6, 8.4, -9.5], [-1.4, 8.4, -9.5]]), tile);
  for (const x of [-13, -2]) T.tris([T.V(x, 6, -5), T.V(x, 6, -14), T.V(x, 8.3, -9.5), T.V(x, 6, -14), T.V(x, 6, -5), T.V(x, 8.3, -9.5)], '#eceeec');
  for (const x of [-11, -7.8, -4.6]) { box(x, x + 1.5, 3.8, 5.4, -5, -4.94, '#4b5c66'); box(x - .1, x + 1.6, 3.65, 3.8, -5, -4.85, '#ffffff'); }

  // DS Phones: black board over a glass front
  box(.4, 12, -.5, 5.4, -9, -.5, '#17191b'); box(.2, 12.2, 2.95, 5.6, -.5, -.1, '#131517'); box(.2, 12.2, 2.7, 2.95, -.5, .02, '#d9dcdd');
  const glass = p(96, 72, g => { g.fillStyle = '#1b1f22'; g.fillRect(-2, -2, 100, 76); g.fillStyle = '#41525b'; g.fillRect(4, 3, 42, 66); g.fillRect(50, 3, 42, 66); g.fillStyle = '#9db3bb'; g.fillRect(4, 3, 42, 14); g.fillRect(50, 3, 42, 14); g.fillStyle = '#c58a48'; g.fillRect(10, 40, 10, 22); g.fillRect(70, 36, 8, 26); });
  panel(.6, 11.8, 0, 2.7, -.45, '#ffffff', { cell: glass, su: 2.8, sv: 2.7, glow: .7 }); text('DS', 4.1, 4.3, -.06, 1.9, 1.3, '#d8402f', { glow: 1 }); text('Phones', 7.1, 4.4, -.06, 3.6, 1, '#eef0f0', { glow: 1 }); kit.lamp(6, 3, .6, 5, false);

  // tiled kiosk, signs blank
  box(12.6, 16.4, -.5, 2.7, -5, -.6, '#ddd6c4'); T.quad([12.2, 2.5, .3], [16.8, 2.5, .3], [16.8, 4, -2.8], [12.2, 4, -2.8], tile); T.quad([16.8, 2.5, -5.6], [12.2, 2.5, -5.6], [12.2, 4, -2.8], [16.8, 4, -2.8], tile); box(13, 16, .1, 2.3, -.62, -.56, '#3a322a');

  // white wall with openings, stone foot, spikes
  const lace = p(96, 40, g => { g.fillStyle = '#eef0ec'; g.fillRect(-2, -2, 100, 44); g.fillStyle = '#87918f'; g.fillRect(8, 8, 80, 24); g.strokeStyle = '#eef0ec'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { const x = 18 + i * 20; g.beginPath(); g.arc(x, 20, 8, 0, 7); g.moveTo(x - 10, 8); g.lineTo(x + 10, 32); g.moveTo(x + 10, 8); g.lineTo(x - 10, 32); g.stroke(); } });
  box(17, 35, -.5, 2.7, -.14, .14, '#eef0ec'); box(17, 35, -.5, .8, -.24, .24, stone); box(17, 35, 2.7, 2.82, -.22, .22, '#fbfcfa'); for (let x = 17; x <= 35; x += 3.6) box(x - .18, x + .18, -.5, 2.95, -.22, .22, '#f7f8f5');
  panel(17.2, 34.8, 1.35, 2.35, .15, '#ffffff', { cell: lace, su: 3.6, sv: 1 }); for (let x = 17; x < 35; x += .3 * few) box(x, x + .03, 2.8, 3.3, -.02, .01, '#d8dad6', { fine: true }); T.stop(17, -.25, 35, -.25, 35, .25, 17, .25);
  return T.root;
};
