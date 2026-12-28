// Across the road, 610229958762379, 1223607342254917, 1245540150286119 (23/6/2025): a rusty pale-green iron gate, then the cream compound wall with posts, spikes and red foot, a dark car port behind.
// Seen: six floors, grey balconies, dark louvres at the east edge, the blue advertisement of Cozy fruit tea on the west wall, green letters COZY TEA on the roof, a railing and a mast. Guessed: depth, rear.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, at, cyl, text, bars, window, stop, pack } = street(kit), grey = '#6b7074';
  box(-5.5, 5.5, -.6, 19.4, -17, -1.1, '#dcdedd'); box(-5.5, -5.1, -.5, 19.6, -1.1, 0, '#c8cbca'); box(5.1, 5.5, -.5, 19.6, -1.1, 0, '#c8cbca');
  const rail = bars('#3c4145', 7);
  panel(-5, 5, .05, 3, -1.07, white, { cell: window('#4a4440', { w: .92, h: .78, glass: '#5b4a3a', frame: '#8a6a48' }), su: 3.3, sv: 2.95, glow: .4 }); box(-5.5, 5.5, 3, 3.35, -1.1, 1.3, '#2f8a56');
  for (let f = 1; f < 6; f++) { const y = 3.35 + (f - 1) * 3.2; box(-5.5, 5.5, y, y + .28, -1.1, .15, grey); panel(-5, 5, y + .3, y + 3.1, -1.07, white, { cell: window('#8b8580', { w: .9, h: .74, glass: '#4d5c66', frame: '#b7a58f' }), su: 3.3, sv: 2.8, glow: .2 }); panel(-5.1, 5.1, y + .3, y + 1.2, .05, white, { cell: rail, kind: 'cut', su: 2, sv: .9 }); }
  box(-5.7, 5.7, 19.3, 19.7, -17.1, .2, grey); box(4.3, 5.6, 3.4, 19.3, .1, .3, '#3b4045'); box(-2, 3, 19.7, 21.6, -14, -9, '#c7c9c6'); panel(-5.5, 5.5, 19.7, 20.6, .1, white, { cell: rail, kind: 'cut', su: 2, sv: .9 });
  cyl(-1, 19.7, 25.5, -11, .12, .05, 6, '#8c9092'); for (const a of [-.5, .5]) box(-1 + a - .1, -1 + a + .1, 22.6, 24.4, -11.1, -10.9, '#d6d9d8');
  text('COZY TEA', .9, 19.9, .3, 6.4, 1.3, '#23934a', { glow: .7, font: 'italic bold' });
  const ad = kit.paint(960, 520, g => {
    const k = g.createLinearGradient(0, 0, 0, 520); k.addColorStop(0, '#1d8fcb'); k.addColorStop(1, '#6cc6ea'); g.fillStyle = k; g.fillRect(-4, -4, 968, 528);
    g.fillStyle = '#ffffff'; g.fillRect(84, 52, 356, 178); g.fillStyle = '#17713a'; g.beginPath(); g.moveTo(110, 62); g.lineTo(414, 62); g.lineTo(432, 140); g.lineTo(414, 220); g.lineTo(110, 220); g.lineTo(92, 140); g.fill();
    g.fillStyle = '#1f8fc9'; for (const [x, y] of [[84, 52], [440, 52], [84, 230], [440, 230]]) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = 'bold 128px "Trebuchet MS", Arial, sans-serif'; g.fillText('Cozy', 262, 138, 290);
    g.font = '900 78px "Trebuchet MS", Arial, sans-serif'; g.strokeStyle = '#0d5b8c'; g.lineWidth = 12; g.strokeText('TRÀ HOA QUẢ', 268, 310, 420); g.fillText('TRÀ HOA QUẢ', 268, 310, 420); g.font = 'bold 38px "Trebuchet MS", Arial, sans-serif'; g.fillStyle = '#b3203a'; g.fillText('NGON RÕ VỊ, VỊ RÕ NGON', 268, 398, 410);
    g.strokeStyle = '#ee8a22'; g.lineWidth = 42; g.beginPath(); g.ellipse(726, 292, 168, 158, .3, 0, 7); g.stroke(); g.strokeStyle = '#ffc558'; g.lineWidth = 12; g.beginPath(); g.ellipse(722, 286, 168, 158, .3, .4, 4); g.stroke(); g.fillStyle = '#ee8a22'; g.beginPath(); g.ellipse(560, 480, 150, 24, -.12, 0, 7); g.fill();
    g.fillStyle = '#e8792a'; g.fillRect(676, 60, 74, 48); g.fillStyle = '#dfe9c0'; g.beginPath(); g.moveTo(684, 106); g.lineTo(742, 106); g.lineTo(772, 176); g.lineTo(772, 470); g.lineTo(654, 470); g.lineTo(654, 176); g.fill(); g.fillStyle = '#7fae3a'; g.fillRect(654, 200, 118, 170); g.fillStyle = '#d6335e'; g.fillRect(654, 370, 118, 100); g.fillStyle = '#17713a'; g.fillRect(666, 206, 94, 46); g.fillStyle = '#ffffff'; g.font = 'bold 34px "Trebuchet MS", Arial, sans-serif'; g.fillText('Cozy', 713, 231, 84);
    g.fillStyle = '#2f8a3c'; g.fillRect(796, 200, 134, 76); g.fillStyle = '#e8658e'; g.fillRect(796, 276, 134, 130); g.fillStyle = '#ffffff'; g.font = 'italic bold 54px "Times New Roman", serif'; g.fillText('Mới', 863, 240);
  });
  at(-5.5, 0, -17, -Math.PI / 2, () => { box(.5, 16.4, 9.9, 18.9, 0, .22, '#e8eaea'); panel(.6, 16.3, 10, 18.8, .25, white, { cell: ad, glow: .5 }); });
  // compound wall on the south side, drawn from the street: x runs west there, 0 at its east end
  at(-12, 0, 30, Math.PI, () => {
    const spikes = kit.paint(96, 48, g => { g.strokeStyle = '#8c8f8a'; g.lineWidth = 3; for (let x = 6; x < 96; x += 12) { g.beginPath(); g.moveTo(x, 48); g.lineTo(x, 8); g.stroke(); } g.fillStyle = '#8c8f8a'; g.fillRect(-2, 30, 100, 3); });
    box(0, 33, -.5, 2, -.22, 0, '#e3d9ba'); box(0, 33, -.4, .45, -.26, .05, '#a08a72'); box(0, 33, 2, 2.12, -.3, .08, '#cfc4a2'); panel(0, 33, 2.12, 2.6, -.1, white, { cell: spikes, kind: 'cut', su: 1.4 });
    for (let x = 0; x < 33.5; x += 4.1) box(x - .2, x + .2, -.5, 2.35, -.32, .1, '#d8cda9'); stop(0, -.3, 33, -.3, 33, .1, 0, .1);
    panel(33.4, 39.6, .05, 2.5, -.12, white, { cell: kit.paint(192, 96, g => { g.fillStyle = '#9dbba4'; g.fillRect(-3, -3, 198, 102); g.fillStyle = '#7d9c86'; for (let x = 0; x < 192; x += 12) g.fillRect(x, -3, 3, 102); g.fillStyle = '#8a5a3c88'; for (let i = 0; i < 22; i++) g.fillRect(i * 53 % 192, 60 + i * 17 % 36, 9, 4 + i % 9 * 3); g.fillStyle = '#6f8b78'; for (const y of [4, 46, 90]) g.fillRect(-3, y, 198, 4); g.fillRect(94, -3, 4, 102); }) }); stop(33.4, -.3, 39.6, -.3, 39.6, 0, 33.4, 0);
    for (const x of [33.3, 39.8]) box(x - .25, x + .25, -.5, 2.8, -.4, .1, '#d8cda9');
    box(3, 21, 2.9, 3.1, -3.6, -.9, '#5d6163');
  });
  return pack();
};
