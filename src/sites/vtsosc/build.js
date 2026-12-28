// Seen: cream wall on dark slate, bushes along its top, garage mouth with three small openings, white stairs with a gate; peach fence with white balusters on rubble stone; west: peach pillars with raised squares, white gate, dark red board, pierced blocks, second gate.
// Guessed: heights and the depth of the garage. The red board carries gold lines that cannot be read with certainty, so no words. The tower itself is src/sites/oscland.
import { yard } from '../yardwall.js';
import { street } from '../vothisau.js';
export default kit => {
  const T = yard(kit), { box, panel, pic, quad } = T, { wall, on, way } = street(T, kit), cream = '#e6e6e1', peach = '#edb99c';
  const slate = kit.paint(256, 128, g => { g.fillStyle = '#3f4447'; g.fillRect(-3, -3, 262, 134); for (let j = 0; j < 6; j++) for (let i = -1; i < 8; i++) { g.fillStyle = ['#565c60', '#4b5155', '#62686b', '#454b4e'][(i * 3 + j * 5 + 8) % 4]; g.fillRect(i * 36 + j % 2 * 17, j * 21.5 + 1, 34, 19); } });
  const terrace = { base: 3.45, col: cream, cap: '#f4f0e3', bay: 7.5 };
  for (const [a, b] of [[1314, 1370.6], [1375.2, 1376.8], [1383.6, 1390]]) { wall(a, b, 11.9, terrace); wall(a, b, 11.8, { base: 1.55, stone: slate, cap: '#565c60', bay: 3.4, back: false, depth: .1 }); }
  for (let s = 1318; s < 1370; s += 7.5) on(s - .2, s + .2, 11.76, (l, r) => box(l, r, 0, 3.6, -.1, .06, '#f1ecdd'));
  on(1376.8, 1383.6, 11.8, (l, r) => { box(l, r, 2.9, 3.6, -4, .15, '#f1ecdd'); for (const x of [l, r - .35]) box(x, x + .35, -.4, 3, -4, .1, cream); panel(l, r, -1, 2.95, -4, '#cfcabb'); panel(l, r, -1, 1, -3.9, '#1f2224'); for (let i = 0; i < 3; i++) panel(-1.7 + i * 1.3, -.8 + i * 1.3, 1.7, 2.45, -3.95, '#3d362f'); T.stop(l, -.6, r, -.6, r, -.2, l, -.2); });
  on(1370.6, 1375.2, 11.8, (l, r) => { for (let i = 0; i < 9; i++) box(l + .2, r - 1.6, -.3, .2 + i * .36, -i * .3 - .3, -i * .3, '#7a3f38'); box(l, r, 0, 4, -3.2, -3, '#f4f3ef'); box(l, l + .2, 0, 3.6, -3, 0, '#f4f3ef'); panel(r - 2.6, r, 0, 1.7, .02, '#ffffff', { cell: pic.bars('#d9dde0', 11, 9), kind: 'cut', su: 1.3, sv: 1.7 }); T.stop(l, -.3, r, -.3, r, 0, l, 0); });
  // 1672392366824013. Chân tường xám, mặt tường sáng.
  wall(1390, 1412, 11.9, { base: 3.1, col: cream, cap: '#f2f1ec', bay: 6 });
  wall(1390, 1412, 11.7, { base: 1.35, stone: slate, cap: '#7a7c7c', back: false });
  wall(1412, 1454, 11.9, { base: 1.5, stone: pic.rubble(), cap: '#e3a888', fence: 1.15, bay: 2.9, cell: () => pic.urns('#f3f0ea', '#e3a888'), post: { w: .34, h: .12, col: '#d99a80', cap: '#b0603f' } });
  // west side
  const holes = kit.paint(256, 144, g => { g.fillStyle = peach; g.fillRect(-3, -3, 262, 150); g.fillStyle = '#f0e6d2'; g.fillRect(30, 30, 196, 38); g.fillStyle = '#5b5f58'; for (let i = 0; i < 10; i++) for (const y of [38, 58]) { g.beginPath(); g.moveTo(39 + i * 19.6, y - 9); g.lineTo(47 + i * 19.6, y); g.lineTo(39 + i * 19.6, y + 9); g.lineTo(31 + i * 19.6, y); g.fill(); } g.fillStyle = '#f3ead8'; g.fillRect(-3, -3, 262, 9); });
  const low = { base: 2.15, fence: 0, stone: holes, col: peach, cap: '#f3ead8', bay: 3.6, post: { w: .38, h: .3, col: peach } }; wall(1385.4, 1403.4, -13.6, low); wall(1408.8, 1424, -13.6, low);
  const pillar = s => on(s - .45, s + .45, -13.4, (l, r) => { box(l, r, -.5, 2.9, -.45, .45, peach); box(l - .12, r + .12, 2.9, 3.1, -.57, .57, '#f3ead8'); for (let i = 0; i < 4; i++) box(l + .16, r - .16, .25 + i * .66, .75 + i * .66, .45, .5, '#f3dcbc'); T.post(0, 0, .5); });
  const gate = (a, b) => on(a, b, -13.5, (l, r) => { panel(l, r, .05, 2.35, 0, '#ffffff', { cell: pic.bars('#835c4a', 10, 10), kind: 'cut', su: 1.7, sv: 2.3 }); T.stop(l, -.1, r, -.1, r, .1, l, .1); });
  pillar(1375); pillar(1380.8); gate(1375.4, 1380.4); pillar(1403.9); pillar(1408.3); gate(1404.3, 1407.9);
  on(1381.3, 1385.4, -13.3, (l, r) => { box(l, r, -.4, 2.15, -.3, 0, '#6b2530'); panel(l + .5, r - .5, 1.05, 1.2, .02, '#cfa75a'); panel(l + .7, r - .7, .75, .92, .02, '#cfa75a'); T.stop(l, -.3, r, -.3, r, 0, l, 0); });
  return T.root;
};
