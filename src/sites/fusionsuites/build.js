// Wooden podium behind slats, painted blue band on the street side and the west side, tower of wooden slats with pale green panels, planters, palms.
// Guessed: number of floors (the photographs cut the top), rear and east sides, the feather pattern of the picture.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, at, box, panel, sign, text, beam, plan, pack, land } = street(kit), wood = '#b98a5c', H = 70;
  box(-15.4, 15.4, -.7, H, -34.4, -.1, '#cfc8b4'); box(-13, 11, H, H + 5, -30, -6, '#dfe3e2');
  const facade = kit.paint(256, 128, g => {
    g.fillStyle = '#2d3438'; g.fillRect(-3, -3, 262, 134); const pale = ['#b9e2cf', '#cfe08a', '#a8c9cc', '#54666b'];
    for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) { const x = i * 32, y = j * 64, k = (i * 3 + j * 5) % 7; g.fillStyle = pale[(i + j * 3) % 4]; g.fillRect(x, y + 6, 32, 58); g.fillStyle = '#26303488'; g.fillRect(x + 3, y + 12, 26, 32); if (k < 4) for (let q = 0; q < 6; q++) { g.fillStyle = q & 1 ? '#a67a4e' : '#c49a6a'; g.fillRect(x + 1 + q * 5.3, y + 6, 3, 58); } }
    g.fillStyle = '#efeadb'; for (let j = 0; j < 2; j++) g.fillRect(-3, j * 64, 262, 6);
  });
  const art = kit.paint(512, 128, g => {
    g.fillStyle = '#2f7fa6'; g.fillRect(-3, -3, 518, 134); g.lineCap = 'round';
    for (let i = 0; i < 260; i++) { const x = kit.random() * 512, y = kit.random() * 128, a = Math.sin(x / 60) * 1.2 + y / 90; g.strokeStyle = ['#8fd0e4', '#1c587c', '#5fb0d0', '#b9e4ee'][i % 4]; g.globalAlpha = .55; g.lineWidth = 1 + i % 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 24 * Math.cos(a), y + 24 * Math.sin(a), x + 44 * Math.cos(a + .8), y + 44 * Math.sin(a + .8)); g.stroke(); } g.globalAlpha = 1;
  });
  const slats = kit.paint(128, 96, g => { g.fillStyle = '#5a5148'; g.fillRect(-3, -3, 134, 102); for (let i = 0; i < 16; i++) { g.fillStyle = '#d9c9a8'; g.fillRect(i * 8, -3, 3.4, 102); } g.fillStyle = wood; g.fillRect(-3, 42, 134, 9); });
  const face = (l, r) => {
    panel(l, r, .1, 8.6, .02, white, { cell: slats, su: 6, sv: 8.5, glow: .25 }); panel(l, r, 9, 14.6, .1, white, { cell: art, su: (r - l) / 2, sv: 6, glow: .3 });
    for (const [a, b] of [[8.6, 9], [14.6, 15]]) box(l - .2, r + .2, a, b, -.1, .5, white); panel(l, r, 15, H, .02, white, { cell: facade, su: 15.5, sv: 6.9, glow: .12 }); box(l, r, H - .3, H + .6, -.2, .25, white);
  };
  face(-15.45, 15.45); at(15.42, 0, -17.2, Math.PI / 2, () => face(-17.2, 17.2)); at(-15.42, 0, -17.2, -Math.PI / 2, () => face(-17.2, 17.2));
  text('fusionsuites', -8.6, 11, .16, 7.6, 1.5, white, { glow: .8 });
  beam([15.2, 8.6, .4], [10.6, .1, 1.2], .5, .5, wood); beam([15.2, 8.6, .4], [15.4, .1, -4.4], .5, .5, wood);
  box(-14.6, -7, 0, 7.4, 0, .35, '#eeeae0'); panel(-13.4, -8.2, .1, 4.4, .4, '#6b5a40', { glow: .7 }); box(-14.2, -5.4, 4.8, 5.15, 0, 5, '#7b7468');
  for (const [l, r] of [[-15, -8.2], [-7.6, -2], [-1.4, 5.6], [17, 24]]) { box(l, r, -.5, 1.05, 7, 7.4, '#cfc3ae'); box(l, r, -.5, 1.05, 9.4, 9.8, '#d8ccb8'); box(l, r, .6, .98, 7.4, 9.4, '#4c6a34'); }
  kit.lamp(-10.8, 4.6, 3); return pack();
};
