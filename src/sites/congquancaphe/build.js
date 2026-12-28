// Café gate: grey pillar with a black "Coffee shop" board, red canopy over a stone wall with white balusters and lantern posts, brown gate, white gate between yellow posts, white fence.
import { tools } from '../nhathovungtau/build.js';
import plan from './plan.js';

export default kit => {
  const T = tools(kit, plan.turn), { box, quad, cyl, panel } = T, small = kit.small, fine = { fine: true }, grey = '#a3a5a2', pale = '#e4e2d6';
  // stone wall, pale posts and balusters, black lanterns
  const stone = kit.paint(128, 64, g => { g.fillStyle = '#cdbf9e'; g.fillRect(-2, -2, 132, 68); for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) { g.fillStyle = ['#d9caa6', '#bfa983', '#c9b48e', '#e0d4b6'][(x * 3 + y * 5) % 4]; g.fillRect(x * 22 + (y % 2) * 9, y * 16 + 1, 20, 14); } });
  box(-5, 0, -.5, .95, -.2, .2, '#cdbf9e'); panel(-5, 0, 0, .95, .21, '#ffffff', { cell: stone, su: 2, sv: .95 }); T.at(.01, 0, 0, Math.PI / 2, () => panel(-.2, .2, 0, .95, 0, '#c9b48e'));
  for (const x of [-4.6, -2.5, -.35]) { box(x - .24, x + .24, .95, 1.75, -.24, .24, pale); box(x - .31, x + .31, 1.75, 1.87, -.31, .31, pale); cyl(x, 1.87, 2.75, 0, .09, .05, 6, '#22262a'); cyl(x, 2.75, 3.1, 0, .1, .17, 6, '#efe9d2'); cyl(x, 3.1, 3.2, 0, .2, .04, 6, '#22262a'); }
  box(-5, 0, 1.55, 1.65, -.1, .1, pale); for (let x = -4.2; x < -.6; x += small ? .5 : .28) if (Math.abs(x + 2.5) > .3) box(x - .06, x + .06, .95, 1.55, -.06, .06, pale, fine);
  // café front in the shade, red canopy bent forward
  box(-5, 0, -.3, 3.2, -3.2, -2.9, '#3a3f40'); panel(-4.7, -.3, .8, 2.6, -2.88, '#7f8a86', { glow: .5 });
  quad([-5, 3.05, .9], [.1, 3.05, .9], [.1, 4.1, -2.6], [-5, 4.1, -2.6], '#cf2430'); quad([.1, 3.03, .9], [-5, 3.03, .9], [-5, 4.08, -2.6], [.1, 4.08, -2.6], '#7e1a20'); box(-5, .1, 2.65, 3.07, .86, .92, '#c01f2a'); quad([.1, 2.65, .9], [.1, 2.65, -2.6], [.1, 4.1, -2.6], [.1, 3.05, .9], '#b21c27'); for (const x of [-4.9, 0]) cyl(x, 0, 3, .85, .05, .05, 6, '#2e2f30');
  // pillar with a wide cap and a machine on it; the board shows on both open sides
  box(-6.9, -5.6, -.5, 3.3, -.65, .65, grey); box(-7.2, -5.3, 3.3, 3.6, -.95, .95, '#b1b3b0'); box(-7.45, -5.05, 3.6, 3.85, -1.2, 1.2, '#bcbebb'); box(-6.9, -5.6, 3.85, 4.6, -.6, .6, '#8b9094'); box(-7.1, -5.4, 4.6, 4.95, -.85, .85, '#c3c5c3'); box(-7, -5.5, -.5, .25, -.75, .75, '#8d8f8c');
  const cup = kit.paint(200, 290, g => { g.fillStyle = '#eceae4'; g.fillRect(-4, -4, 208, 298); g.fillStyle = '#17161a'; g.fillRect(6, 6, 188, 278); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f0ece2'; g.font = 'italic 600 36px Georgia, serif'; g.fillText('Coffee', 74, 44); g.font = '600 26px Georgia, serif'; g.fillText('SHOP', 150, 46); g.fillStyle = '#d98a45'; g.font = 'italic 24px Georgia, serif'; g.fillText('Enjoy this moment', 100, 92, 160); g.fillText('with a cup of coffee', 100, 120, 160);
    g.fillStyle = '#f6f4ee'; g.beginPath(); g.moveTo(52, 158); g.lineTo(142, 158); g.quadraticCurveTo(140, 214, 97, 216); g.quadraticCurveTo(54, 214, 52, 158); g.fill(); g.strokeStyle = '#f6f4ee'; g.lineWidth = 7; g.beginPath(); g.arc(144, 180, 16, -1.4, 1.6); g.stroke(); g.beginPath(); g.ellipse(97, 224, 62, 9, 0, 0, 7); g.fill(); g.fillStyle = '#5a3420'; g.beginPath(); g.ellipse(97, 159, 43, 6, 0, 0, 7); g.fill(); for (const x of [70, 97, 124]) { g.beginPath(); g.arc(x, 258, 8, 0, 7); g.fillStyle = '#eceae4'; g.fill(); } });
  panel(-6.85, -5.65, 1, 2.85, .67, '#ffffff', { cell: cup, glow: .7 }); T.at(-5.58, 0, .15, Math.PI / 2, () => panel(-.85, .85, .8, 3.2, .02, '#ffffff', { cell: cup, glow: .7 }));
  // brown gate, white gate between yellow posts, white wall with a green railing
  box(-9.4, -7, .1, 1.8, -.04, .04, '#5a3a2c'); for (let x = -9.3; x < -7; x += .3) box(x, x + .05, .1, 1.95, .04, .07, '#7a5340', fine);
  for (const x of [-9.8, -12.6]) { box(x, x + .45, -.5, 2, -.22, .22, '#e2c86a'); box(x - .06, x + .51, 2, 2.12, -.28, .28, '#f0e6bd'); } box(-12.15, -9.8, .1, .3, -.03, .03, '#f4f5f3'); box(-12.15, -9.8, 1.6, 1.68, -.03, .03, '#f4f5f3'); for (let x = -12; x < -9.8; x += small ? .4 : .2) box(x, x + .05, .2, 1.8, -.02, .02, '#f4f5f3', fine);
  box(-16, -12.6, -.5, 1.7, -.15, .15, '#e9e8e2'); box(-16, -12.6, 2.15, 2.2, -.03, .03, '#3f6b57'); for (let x = -15.9; x < -12.7; x += small ? .5 : .25) box(x, x + .04, 1.7, 2.3, -.02, .02, '#3f6b57', fine);
  // red hydrant by the gate
  cyl(-8, 0, .75, 1.4, .13, .13, 8, '#8f2a25'); T.ball(-8, .8, 1.4, .16, .14, .16, '#8f2a25', { n: 8, m: 5 }); box(-8.25, -7.75, .45, .6, 1.32, 1.48, '#8f2a25');
  T.stop(-16, -.3, -7, -.3, -7, .3, -16, .3); T.stop(-7, -.8, 0, -.8, 0, .4, -7, .4); kit.lamp(-2.5, 2.9, 0, 5); return T.root;
};
