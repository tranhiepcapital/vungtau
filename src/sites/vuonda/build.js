// Also 754148733617141, 1230980848521809 (23/6/2025): the names of RUỘNG Food Garden.
// Seen: RUỘNG Food Garden, a timber frame under cream sheets, black and yellow striped gable, marquee sign, windmill; three-storey house with the pink board "Trâm" and an orange border; rough stone wall with a planted foot, date palms and a blue hall behind it.
// The lettering of the blue hall could not be read, so none is shown. Guessed: depths.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, quad, text, window, beam, stop, pack } = street(kit), wood = '#5e3422';
  const sheet = kit.paint(96, 32, g => { g.fillStyle = '#e6d6b2'; g.fillRect(-3, -3, 102, 38); g.fillStyle = '#8a5a3a'; g.fillRect(0, -3, 14, 38); g.fillStyle = '#ffffff44'; g.fillRect(50, -3, 10, 38); });
  quad([35, 4.6, .4], [51, 4.6, .4], [51, 6.6, -7], [35, 6.6, -7], white, { cell: sheet, su: 1.8, sv: 8 }); quad([51, 4.6, -14], [35, 4.6, -14], [35, 6.6, -7], [51, 6.6, -7], '#d8c8a2'); quad([51, 4.55, .4], [35, 4.55, .4], [35, 6.5, -7], [51, 6.5, -7], '#6a4a34'); box(34.8, 51.2, 6.5, 6.8, -7.2, -6.8, '#f0ece2');
  for (let x = 35.4; x < 51; x += 5.1) { box(x - .13, x + .13, -.5, 4.7, -.1, .16, wood); beam([x, 3.2, 0], [x + 1.3, 4.5, 0], .14, .14, wood); if (x > 36) beam([x, 3.2, 0], [x - 1.3, 4.5, 0], .14, .14, wood); } box(35, 51, 4.3, 4.6, -.1, .16, wood); box(35, 51, 3.05, 3.25, -.06, .12, wood); box(35, 51, -.5, 4.4, -14, -8, '#4a2f22'); panel(35.4, 50.6, .3, 3.6, -7.95, '#2a1c16', { glow: .4 });
  const stone = kit.paint(128, 96, g => { g.fillStyle = '#a98f6c'; g.fillRect(-3, -3, 134, 102); for (let i = 0; i < 60; i++) { g.fillStyle = ['#c9b48e', '#b89f78', '#d6c39f'][i % 3]; g.beginPath(); g.ellipse(i * 47 % 128, i * 29 % 96, 9, 7, i, 0, 7); g.fill(); } });
  box(35, 43, -.5, .7, -.3, .2, '#a98f6c'); panel(35, 43, -.2, .7, .22, white, { cell: stone, su: 3, sv: 1 }); stop(35, -8, 51, -8, 51, -14, 35, -14);
  // RUỘNG: the name on the timber wall, the marquee sign above it, the striped gable, the windmill
  box(50.4, 51.2, -.5, 3.1, -.6, .5, '#4c5257'); box(43.6, 50.4, -.5, .5, -.1, .4, '#b8a78a'); box(43.6, 50.4, .5, 3, -.1, .12, '#7a3f26');
  const ribs = kit.paint(64, 32, g => { g.fillStyle = '#ffffff'; g.fillRect(-2, -2, 68, 36); g.fillStyle = '#00000030'; for (let x = 0; x < 64; x += 8) g.fillRect(x, -2, 3, 36); });
  for (const [l, r, h, c] of [[51.3, 55, 3.4, '#5f9a7c'], [55, 58.4, 2.6, '#9aa3a5'], [60, 63.8, 2.4, '#5f9a7c']]) { box(l, r, -.5, h, -.12, 0, c); panel(l, r, -.4, h, .02, c, { cell: ribs, su: 1.6, sv: 3 }); stop(l, -.15, r, -.15, r, .1, l, .1); }
  const names = kit.paint(480, 168, g => { g.fillStyle = '#7a3f26'; g.fillRect(-4, -4, 488, 176); g.fillStyle = '#5f2f1c'; for (let y = 20; y < 168; y += 21) g.fillRect(-4, y, 488, 2); g.fillStyle = '#35b3d6'; g.beginPath(); g.arc(62, 56, 26, 0, 7); g.moveTo(40, 70); g.lineTo(62, 108); g.lineTo(84, 70); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(62, 56, 10, 0, 7); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e8485a'; g.font = 'bold 62px Arial, sans-serif'; g.fillText('RUỘNG', 288, 46, 300); g.fillStyle = '#ffffff'; g.font = 'bold 40px Arial, sans-serif'; g.fillText('FOOD GARDEN', 288, 106, 300); });
  panel(44, 50, .8, 2.9, .14, white, { cell: names, glow: .6 });
  const marquee = kit.paint(256, 224, g => { g.fillStyle = '#d3372c'; g.beginPath(); g.moveTo(128, 2); g.lineTo(166, 40); g.lineTo(252, 46); g.lineTo(238, 176); g.lineTo(160, 184); g.lineTo(128, 222); g.lineTo(96, 184); g.lineTo(18, 176); g.lineTo(4, 46); g.lineTo(90, 40); g.fill(); g.fillStyle = '#4a3f58'; g.fillRect(28, 58, 200, 106); g.fillStyle = '#ffe9a8'; for (let i = 0; i < 12; i++) for (const y of [52, 170]) { g.beginPath(); g.arc(24 + i * 19, y, 4, 0, 7); g.fill(); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff7d8c'; g.font = 'bold 52px Arial, sans-serif'; g.fillText('RUỘNG', 128, 96, 186); g.fillStyle = '#a8f0d0'; g.font = 'bold 22px Arial, sans-serif'; g.fillText('FOOD GARDEN', 128, 140, 180); });
  panel(47.4, 50.8, 4.6, 7.6, .7, white, { cell: marquee, kind: 'cut', glow: .7 }); box(49, 49.2, 3, 5, .5, .66, '#5a2a22');
  const hazard = kit.paint(256, 144, g => { g.fillStyle = '#e2a51e'; g.fillRect(-4, -4, 264, 152); g.fillStyle = '#2a2420'; for (let x = -160; x < 280; x += 48) { g.beginPath(); g.moveTo(x, 148); g.lineTo(x + 24, 148); g.lineTo(x + 124, -4); g.lineTo(x + 100, -4); g.fill(); } });
  quad([34.8, 4.1, 1.2], [42.4, 4.1, 1.2], [38.6, 7.9, .9], [38.6, 7.9, .9], white, { cell: hazard }); quad([42.4, 4.1, 1.1], [34.8, 4.1, 1.1], [38.6, 7.9, .8], [38.6, 7.9, .8], '#2a2420');
  quad([42.4, 4.1, 1.2], [42.4, 4.1, -4], [38.6, 7.9, -4], [38.6, 7.9, .9], '#c08a1c'); quad([34.8, 4.1, -4], [34.8, 4.1, 1.2], [38.6, 7.9, .9], [38.6, 7.9, -4], '#c08a1c');
  text('RUỘNG', 38.6, 5.5, 1.35, 4.6, 1.2, '#d3203a', { glow: .7 }); text('FOOD GARDEN', 38.6, 4.65, 1.35, 5.4, .7, '#ffffff', { glow: .7 });
  for (const x of [35, 42.2]) box(x - .14, x + .14, -.5, 4.1, .9, 1.2, '#d49a2a');
  for (const x of [43.3, 45.3]) beam([x, -.3, 1.4], [44.3, 2.6, 1.4], .12, .12, '#b86a2a'); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .6; beam([44.3, 2.6, 1.5], [44.3 + 1.5 * Math.cos(a), 2.6 + 1.5 * Math.sin(a), 1.5], .1, .1, '#c9b79a'); } panel(43.6, 45, 1.6, 2.5, 1.62, white, { cell: kit.sign('RUỘNG', { w: 128, h: 80, bg: '#a8242c', fg: '#f3d27a' }) });
  // Trâm
  box(-.6, 7, -.6, 7.4, -11, -.4, '#dcd9d0'); box(-.7, 7.1, 6.9, 7.6, -.5, .5, '#c0532e'); for (const x of [-.7, 6.75]) box(x, x + .35, 3.2, 7, -.5, .5, '#c0532e'); panel(-.3, 6.7, 4.8, 6.9, -.36, white, { cell: window('#dcd9d0', { w: .8, h: .8, frame: '#4a4f52' }), su: 3.5 });
  box(-.7, 7.1, 3.1, 4.9, .3, .55, '#e58fae'); text('Trâm', 3.2, 3.45, .58, 3, 1.15, '#7a3f1c', { font: 'italic bold', face: '"Snell Roundhand", "Times New Roman", serif' }); panel(-.2, 6.6, .05, 2.9, -.36, white, { cell: window('#3a3634', { w: .92, h: .78, glass: '#4f5a5e', frame: '#6a6460' }), su: 3.4, sv: 2.9 });
  // green sheets, stone wall
  panel(-24, -16.6, -.3, 2.3, .1, '#4f8f72', { cell: kit.paint(64, 32, g => { g.fillStyle = '#ffffff'; g.fillRect(-2, -2, 68, 36); g.fillStyle = '#00000030'; for (let x = 0; x < 64; x += 8) g.fillRect(x, -2, 3, 36); }), su: 1.6, sv: 3 });
  box(-47.6, -24, -.5, 2.8, -.5, 0, '#b89f78'); panel(-47.6, -24, 0, 2.75, .03, white, { cell: stone, su: 3.4, sv: 2.75 }); box(-47.6, -24, -.4, .45, .1, .7, '#8f5a40'); box(-47.4, -24.2, .45, .75, .16, .64, '#4b7a3a'); stop(-47.6, -.5, -24, -.5, -24, .7, -47.6, .7);
  box(-41, -26, -.6, 6.4, -12, -8, '#2f8fd0'); box(-41.2, -25.8, 6.4, 6.6, -12.2, -7.8, '#d8e2e8');
  return pack();
};
