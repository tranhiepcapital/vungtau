// Seen: white two-storey corner block with curtained windows, the orange board BÁNH XÈO RAU RỪNG "Bống", the white valance Trà Sữa Trà Tắc MỘC under a striped awning;
// Thanh Trà bakery with a green band, strip windows, green and white awnings; an older gabled floor behind both. Guessed: depths, rear, the inside of the shops.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, quad, cyl, window, pack } = street(kit), green = '#2f9340';
  const curtain = kit.paint(128, 64, g => { g.fillStyle = '#5d6673'; g.fillRect(-3, -3, 134, 70); for (let x = 4; x < 124; x += 8) { g.fillStyle = x % 16 ? '#b9bfcb' : '#a3aab8'; g.fillRect(x, 4, 7, 58); } g.fillStyle = '#ffffffcc'; g.fillRect(62, 0, 4, 64); });
  const strip = kit.paint(128, 64, g => { g.fillStyle = '#edf0f0'; g.fillRect(-3, -3, 134, 70); for (let x = 3; x < 128; x += 32) { g.fillStyle = '#7f949b'; g.fillRect(x, 5, 27, 56); g.fillStyle = '#d5dcdc'; g.fillRect(x + 3, 5, 9, 56); } });
  const stripes = (a, b) => kit.paint(64, 32, g => { g.fillStyle = a; g.fillRect(-3, -3, 70, 38); g.fillStyle = b; for (let x = 0; x < 64; x += 16) g.fillRect(x, -3, 8, 38); });
  const shop = kit.paint(256, 96, g => { g.fillStyle = '#2f3532'; g.fillRect(-3, -3, 262, 102); g.fillStyle = '#f3e6b8'; for (let x = 10; x < 250; x += 40) g.fillRect(x, 6, 26, 4); for (let r = 0; r < 3; r++) for (let x = 6; x < 250; x += 13) { g.fillStyle = ['#d8a25a', '#e8d2a0', '#b5562f', '#f2efe4'][(x * 7 + r) % 4]; g.fillRect(x, 24 + r * 19, 9, 10); } g.fillStyle = '#ffffff55'; for (let r = 0; r < 3; r++) g.fillRect(0, 35 + r * 19, 256, 3); });
  const awn = (l, r, y, d, cell) => { quad([l, y - .75, d], [r, y - .75, d], [r, y, .05], [l, y, .05], white, { cell, su: 2.4, sv: 2 }); quad([r, y - .77, d], [l, y - .77, d], [l, y - .02, .05], [r, y - .02, .05], '#51605e'); };
  // MỘC corner
  box(-13, 0, 3, 6.6, -12, 0, '#e9ecec'); box(-13, 0, -.5, 3, -12, -4, '#d9b13a'); for (const x of [-13, -6.6, -.35]) box(x, x + .35, -.5, 3, -.4, 0, '#e4e6e4');
  panel(-13, 0, .1, 2.8, -3.95, white, { cell: shop, su: 6.5, sv: 2.7, glow: .4 }); panel(-11.8, -8.2, 4, 6, .03, white, { cell: curtain }); panel(-6, -1.8, 4, 6, .03, white, { cell: curtain });
  quad([-13, 6.6, 0], [-13, 6.6, -12], [-13, 3, -12], [-13, 3, 0], '#dfe3e3');
  awn(-13.4, -7.2, 3.5, 2.6, stripes('#2f7f78', '#2a6f8c')); awn(-7.2, 0, 3.9, 2.2, stripes('#4d8f98', '#8fb7bb'));
  const banhxeo = kit.paint(512, 128, g => { g.fillStyle = '#e9a51e'; g.fillRect(-4, -4, 520, 136); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#8a2a12'; g.font = 'bold 34px Arial, sans-serif'; g.fillText('BÁNH XÈO RAU RỪNG', 240, 40, 330); g.font = 'italic bold 46px "Times New Roman", serif'; g.fillStyle = '#c23a1a'; g.fillText('Bống', 240, 88); g.fillStyle = '#5a3a1a'; g.beginPath(); g.ellipse(456, 62, 40, 34, 0, 0, 7); g.fill(); g.fillStyle = '#f0c65a'; g.beginPath(); g.ellipse(456, 62, 31, 25, 0, 0, 7); g.fill(); g.fillStyle = '#4f8a34'; g.beginPath(); g.ellipse(448, 56, 12, 9, 0, 0, 7); g.fill(); });
  box(-12.4, -7.4, 3.3, 4.6, 1.3, 1.45, '#b77e14'); panel(-12.4, -7.4, 3.3, 4.6, 1.47, white, { cell: banhxeo, glow: .7 });
  const moc = kit.paint(720, 144, g => { g.fillStyle = '#f6f5f0'; g.fillRect(-4, -4, 728, 152); g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#1f5a3c'; g.font = 'italic bold 56px "Times New Roman", serif'; g.fillText('Trà Sữa', 260, 42, 260); g.fillText('Trà Tắc', 260, 102, 260); g.fillStyle = '#2f7f4a'; g.font = '900 120px "Times New Roman", serif'; g.fillText('MỘC', 560, 80, 290); g.fillStyle = '#c0202a'; g.fillText('MỘC', 556, 76, 290); });
  panel(-7.2, 0, 1.95, 3.35, 2.24, white, { cell: moc, glow: .7 }); for (const x of [-13.2, -7.2, -.1]) cyl(x, -.4, 3, 2.2, .04, .04, 5, '#7b8380');
  // Thanh Trà
  box(0, 13.6, 2.9, 6.8, -12, 0, '#eef0ef'); box(0, 13.6, -.5, 2.9, -12, -1.2, '#d9dcd6'); panel(.2, 13.4, 5, 6.7, .03, white, { cell: strip, su: 5, sv: 1.7 });
  const tra = kit.paint(960, 112, g => { g.fillStyle = green; g.fillRect(-4, -4, 968, 120); g.fillStyle = '#ffffff'; for (const x of [240, 480, 720]) g.fillRect(x, 0, 2, 112); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic bold 72px "Snell Roundhand", "Times New Roman", serif'; g.fillStyle = '#7a4a2a'; g.fillText('Thanh Trà', 463, 47, 330); g.fillStyle = '#f7e9d2'; g.fillText('Thanh Trà', 460, 44, 330); g.fillStyle = '#174f28'; g.font = 'bold 38px Arial, sans-serif'; g.fillText('bakery', 590, 90); });
  box(0, 13.6, 3.35, 4.9, 0, .2, green); panel(0, 13.6, 3.35, 4.9, .22, white, { cell: tra, glow: .7 }); panel(.3, 13.3, .05, 2.8, -1.17, white, { cell: shop, su: 7.5, sv: 2.75, glow: .5 });
  awn(.2, 11.8, 3.2, 2.2, stripes('#7fc0a4', '#dfece4')); panel(.2, 11.8, 2, 2.48, 2.22, white, { cell: kit.sign('Thanh Trà bakery        Thanh Trà bakery', { w: 960, h: 48, bg: '#dcebe2', fg: '#3d6b52', fit: .8 }) }); panel(12, 13.4, .1, 2.6, .02, green);
  for (const x of [.4, 5.9, 11.7]) cyl(x, -.4, 2.4, 2.1, .04, .04, 5, '#7b8380'); box(1, 9, -.2, 1.05, .1, .8, '#dfe5e2'); panel(1.1, 8.9, .15, .95, .82, white, { cell: shop, su: 4, sv: .8, glow: .4 });
  // older floor behind
  box(-3, 13.6, 6.6, 9, -15, -7, '#cfcfc6'); panel(-2.6, 13.2, 6.9, 8.9, -6.97, white, { cell: window('#cfcfc6', { w: .5, h: .5, glass: '#6d5a55', frame: '#a8705f' }), su: 4.2 }); quad([-3.3, 9, -6.6], [13.9, 9, -6.6], [13.9, 10.2, -11], [-3.3, 10.2, -11], '#8b8d8a'); quad([13.9, 9, -15.4], [-3.3, 9, -15.4], [-3.3, 10.2, -11], [13.9, 10.2, -11], '#8b8d8a');
  for (const [x, f] of [[-3, 1], [13.6, -1]]) quad([x, 9, f > 0 ? -15 : -7], [x, 9, f > 0 ? -7 : -15], [x, 10.15, -11], [x, 10.15, -11], '#c4c4ba');
  return pack();
};
