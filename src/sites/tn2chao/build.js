// Seen: a narrow five-storey block whose west wall is bare stained cement with two tiny windows, white recessed balconies in front; before it low shops: a green noodle board,
// a pink tea board, the green awning with the yellow NHẤT QUÁN band, a pink cart and the board for porridge at 25K. Guessed: depths, the ground floor of the tall block.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, at, quad, text, window, pack } = street(kit), cement = '#787d82';
  box(-14.8, -6.4, -.6, 16.8, -19, -1.2, '#c4c5c4'); at(-6.4, 0, -10, Math.PI / 2, () => panel(-9, 8.8, 0, 16.8, .03, white, { cell: kit.paint(256, 256, g => {
    g.fillStyle = cement; g.fillRect(-3, -3, 262, 262); g.fillStyle = '#676b70'; for (const y of [50, 102, 154, 206]) g.fillRect(-3, y, 262, 4); g.fillStyle = '#2b2d3022'; for (let i = 0; i < 90; i++) g.fillRect(i * 73 % 256, i % 4 * 52 - 6, 5 + i % 13, 26 + i * 29 % 60);
    for (const y of [66, 118]) { g.fillStyle = '#e6e6e2'; g.fillRect(168, y, 18, 22); g.fillStyle = '#4b5357'; g.fillRect(171, y + 3, 12, 16); } }) }));
  const door = window('#d9dad8', { w: .8, h: .84, glass: '#566068', frame: '#8c8f90', rail: '#e9e9e6' });
  for (let f = 1; f < 5; f++) { const y = 3.4 * f; box(-14.8, -6.4, y - .15, y + .2, -1.2, .2, '#efefec'); box(-14.8, -6.4, y + .2, y + 1.05, .05, .2, '#f1f1ee'); panel(-14.5, -6.7, y + .2, y + 3.2, -1.16, white, { cell: door, su: 3.9, sv: 3 }); }
  for (const x of [-14.65, -6.55]) box(x - .15, x + .15, 3.2, 16.8, -1.2, .2, '#efefec'); box(-14.9, -6.3, 16.6, 17.3, -1.4, .25, '#efefec'); panel(-14.4, -6.8, 0, 3.1, -1.16, '#4d4a47');
  // low shops: noodles and tea
  box(-6.2, 3.6, -.6, 4.2, -20, -.4, '#cfd3d2'); panel(-6, 3.4, 0, 2.7, -.36, white, { cell: window('#57524c', { w: .9, h: .8, glass: '#3b3a38', frame: '#857c70' }), su: 3.2, glow: .2 });
  panel(-6, -1.4, 2.9, 4.5, .1, white, { cell: kit.sign(['BÚN QUẬY PHÚ QUỐC', 'BÚN SƯỜN CHÌA', 'XÔI BẮC'], { w: 256, h: 96, bg: '#1f7a48', fg: '#f6e27a' }), glow: .3 }); quad([-1.4, 2.9, .08], [-6, 2.9, .08], [-6, 4.5, .08], [-1.4, 4.5, .08], '#8b8f8c');
  panel(-1.2, 3.4, 2.9, 4.3, .1, white, { cell: kit.sign(['TRÀ TỨ VỊ', 'HỒNG KÔNG'], { w: 256, h: 80, bg: '#e58fa6', fg: '#ffffff' }), glow: .3 }); quad([3.4, 2.9, .08], [-1.2, 2.9, .08], [-1.2, 4.3, .08], [3.4, 4.3, .08], '#8b8f8c');
  // porridge shop under its green awning
  box(3.8, 9.4, -.6, 4.4, -20, -.2, '#dddcd6'); panel(4, 9.2, 0, 2.7, -.16, white, { cell: window('#6a5d4e', { w: .9, h: .82, glass: '#3e3730', frame: '#94836c' }), su: 2.6, glow: .2 });
  quad([3.8, 2.7, 1.7], [9.4, 2.7, 1.7], [9.4, 3.5, -.1], [3.8, 3.5, -.1], '#2f7d52', { kind: 'matt' }); quad([9.4, 2.68, 1.7], [3.8, 2.68, 1.7], [3.8, 3.48, -.1], [9.4, 3.48, -.1], '#24603f');
  panel(3.8, 9.4, 2.3, 2.7, 1.71, white, { cell: kit.paint(512, 40, g => { g.fillStyle = '#f3d13c'; g.fillRect(-3, -3, 518, 46); g.fillStyle = '#c3242b'; g.font = 'bold 28px Arial, sans-serif'; g.textAlign = 'center'; g.fillText('NHẤT QUÁN  CHÁO - LÒNG HEO - SƯỜN HEO', 256, 30, 500); }) });
  box(7.2, 8.8, .2, 1.1, .3, 1.1, '#e88aa4'); box(7.1, 8.9, 1.1, 1.2, .2, 1.2, '#dfe3e4'); for (const x of [7.2, 8.8]) box(x - .04, x + .04, -.2, 2, .3, .38, '#c8ccce'); box(7.1, 8.9, 2, 2.1, .1, 1.2, '#e88aa4');
  panel(4.2, 5.6, .2, 1.5, 1.2, white, { cell: kit.sign(['CHÁO', 'LÒNG HEO', '25K'], { w: 128, h: 112, bg: '#c3242b', fg: '#ffe15a' }) }); quad([5.6, .2, 1.18], [4.2, .2, 1.18], [4.2, 1.5, 1.18], [5.6, 1.5, 1.18], '#8b8f8c');
  return pack();
};
