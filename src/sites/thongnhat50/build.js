// Seen: yellow planter walls and posts with orange THỐNG NHẤT, black frame with bulbs and a Budweiser board; plaster house with thatched eaves and beige parasols;
// high slanted wall "Pickleball THỐNG NHẤT 50"; black netted court; grey and rusty iron sheets up to the corner. Guessed: the rears and the court's far half.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, quad, text, bars, cyl, beam, stop, pack } = street(kit), yellow = '#edb31e', plaster = '#ded5c2', black = '#1f2224';
  // beer garden
  for (const [l, r] of [[28, 33.4], [38.6, 50]]) { box(l, r, -.5, 1.05, -.45, 0, yellow); box(l + .2, r - .2, 1.05, 1.5, -.4, -.05, '#3f6d33'); stop(l, -.5, r, -.5, r, 0, l, 0); }
  for (const x of [33.4, 38.6, 50]) { box(x - .4, x + .4, -.5, 2.3, -.6, .1, yellow); cyl(x, 2.3, 2.75, -.25, .62, .02, 4, yellow, { from: Math.PI / 4 }); }
  text('BIA HƠI HÀ NỘI', 30.6, 1.05, .04, 2.4, .3, '#e2591c'); text('THỐNG NHẤT', 30.6, .4, .04, 3.6, .62, '#e2591c', { glow: .6 });
  for (const x of [28.4, 36, 43.4, 50]) for (const z of [-1.6, -12]) box(x - .07, x + .07, -.5, 5.2, z - .07, z + .07, black); for (const z of [-1.6, -12]) { box(28.4, 50, 5.1, 5.25, z - .06, z + .06, black); box(28.4, 50, 4.3, 4.4, z - .04, z + .04, black); }
  quad([28.4, 5, -1.6], [50, 5, -1.6], [50, 5.9, -12], [28.4, 5.9, -12], '#34383a'); quad([50, 4.98, -1.6], [28.4, 4.98, -1.6], [28.4, 5.88, -12], [50, 5.88, -12], '#2a2d2f'); panel(28.4, 50, 0, 4.6, -12, '#8b8474');
  const bulbs = kit.paint(128, 16, g => { g.fillStyle = '#222'; g.fillRect(0, 2, 128, 1.5); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#fff3c4' : '#e2482e'; g.beginPath(); g.arc(8 + i * 16, 8, 4, 0, 7); g.fill(); } });
  for (const y of [3.7, 4.6]) panel(28.4, 50, y, y + .4, -1.5, white, { cell: bulbs, kind: 'cut', su: 3.4, sv: .4, glow: .9 });
  const bud = kit.paint(256, 128, g => { g.fillStyle = '#c8142a'; g.beginPath(); g.moveTo(4, 8); g.lineTo(128, 30); g.lineTo(252, 8); g.lineTo(252, 120); g.lineTo(128, 98); g.lineTo(4, 120); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic bold 46px "Times New Roman", serif'; g.fillText('Budweiser', 128, 66, 226); });
  panel(35, 38.6, 5.3, 7, -1.3, white, { cell: bud, kind: 'cut', glow: .5 });
  // thatched house
  const straw = kit.paint(96, 96, g => { g.fillStyle = '#c2a468'; g.fillRect(-3, -3, 102, 102); for (let i = 0; i < 90; i++) { g.strokeStyle = ['#8f733f', '#dcc48a', '#a88a50'][i % 3]; g.beginPath(); const x = i * 37 % 96, y = i * 53 % 96; g.moveTo(x, y); g.lineTo(x + 3 - i % 7, y + 26); g.stroke(); } });
  for (const [l, r] of [[3, 13.6], [16.4, 27]]) { box(l, r, -.5, 3.4, -13, -1, plaster); panel(l + 1.6, r - 1.6, .2, 2.7, -.96, '#23282a', { glow: .25 }); for (const x of [l, r]) quad([x - .5, -.5, .5], [x + .5, -.5, .5], [x + .25, 3.5, -.9], [x - .25, 3.5, -.9], '#e8dfcc');
    quad([l - .8, 2.9, 1.5], [r + .8, 2.9, 1.5], [r - 1, 5.4, -4.4], [l + 1, 5.4, -4.4], white, { cell: straw, su: 2.4 }); panel(l - .8, r + .8, 2.6, 2.95, 1.5, white, { cell: straw, su: 2.4, sv: .35 }); quad([r - 1, 5.4, -4.4], [r + .8, 2.9, 1.5], [r + .8, 3.4, -13], [r - 1, 5.4, -10], '#b2935a'); quad([l - .8, 2.9, 1.5], [l + 1, 5.4, -4.4], [l + 1, 5.4, -10], [l - .8, 3.4, -13], '#b2935a'); box(l + 1, r - 1, 3.4, 5.35, -13, -4.4, '#2c2f31'); }
  for (const x of [1, 7, 12, 19, 24.4]) { cyl(x, -.3, 2.6, 1.9, .05, .05, 5, '#6b5138'); cyl(x, 2.4, 2.95, 1.9, 1.7, .04, 4, '#e6dcc6', { from: .3 }); }
  // sign wall
  quad([-29, -.5, 0], [-19, -.5, 0], [-19.6, 4.4, -.8], [-28, 5.4, -.8], plaster); box(-28.4, -19.3, -.5, 4.4, -9, -.8, plaster); quad([-19, -.5, 0], [-19, -.5, -9], [-19.4, 4.4, -9], [-19.6, 4.4, -.8], '#cfc5b0'); quad([-29, -.5, -9], [-29, -.5, 0], [-28, 5.4, -.8], [-28, 5.4, -9], '#cfc5b0'); quad([-28, 5.4, -.8], [-19.6, 4.4, -.8], [-19.6, 4.4, -9], [-28, 5.4, -9], '#c8beab');
  text('Pickleball', -24, 2.7, -.2, 5.4, 1, '#5c4a35'); text('THỐNG NHẤT', -24, 2.05, -.1, 3.8, .46, '#5c4a35'); text('50', -24, 1.2, .02, 1, .62, '#5c4a35');
  box(-19, 3, -.5, 2.2, -10, -9.8, black); stop(-29, -9, -19, -9, -19, .2, -29, .2);
  // netted court
  const net = kit.paint(64, 64, g => { g.strokeStyle = '#17191b'; g.lineWidth = 3; for (let i = -64; i < 128; i += 10) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 64, 64); g.moveTo(i + 64, 0); g.lineTo(i, 64); g.stroke(); } });
  for (const [z, h] of [[-.4, 4], [-20, 4]]) { panel(-41, -29.4, z ? 1.1 : 0, h, z, white, { cell: net, kind: 'cut', su: 2.4 }); box(-41, -29.4, -.5, 1.1, z - .05, z + .05, black); for (const x of [-41, -35.2, -29.4]) box(x - .07, x + .07, -.5, h, z - .07, z + .07, black); }
  box(-41, -29.4, -.3, .08, -20, -.5, '#2f6f9e'); box(-41, -39.8, -.5, 3.8, -.55, -.3, '#26292b'); for (const x of [-40.6, -29.8]) { cyl(x, 0, 7.4, -1, .06, .05, 5, '#4a4f52'); box(x - .5, x + .5, 7.3, 7.42, -1.5, -.6, '#4a4f52'); } stop(-41, -.6, -29, -.6, -29, 0, -41, 0);
  // iron sheets to the corner
  const sheet = (l, r, col, h) => { panel(l, r, -.3, h, -.2, col, { cell: ribs, su: 1.6, sv: 3 }); };
  const ribs = kit.paint(64, 32, g => { g.fillStyle = '#ffffff'; g.fillRect(-2, -2, 68, 36); g.fillStyle = '#00000030'; for (let x = 0; x < 64; x += 8) g.fillRect(x, -2, 3, 36); });
  sheet(-48.4, -41, '#737a7c', 2.3); sheet(-50, -48.4, '#b9beb8', 2.5); sheet(-51, -50, '#8d3f2a', 2.6); sheet(-52, -51, '#a9b0a8', 2.3); sheet(-55, -52, '#7d3a28', 2.6); stop(-55, -.4, -41, -.4, -41, 0, -55, 0);
  return pack();
};
