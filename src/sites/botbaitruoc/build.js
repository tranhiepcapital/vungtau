import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { at, box, panel, slats, pack } = street(kit), brick = kit.paint(96, 96, g => { g.fillStyle = '#8c4a32'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#b98a72'; for (let j = 0; j < 12; j++) { g.fillRect(-3, j * 8, 102, 1.2); for (let i = 0; i < 6; i++) g.fillRect(i * 16 + (j % 2) * 8, j * 8, 1.2, 8); } });
  box(-1.2, 1.2, -.5, 2.7, -1.2, 1.2, '#8c4a32'); for (let i = 0; i < 4; i++) at(0, 0, 0, i * Math.PI / 2, () => panel(-1.2, 1.2, 0, 2.7, 1.22, white, { cell: brick, su: 1.6, sv: 1.6 })); box(-1.45, 1.45, 2.7, 2.9, -1.45, 1.45, '#6e4a3a'); panel(-.4, .5, .05, 2.05, 1.24, white, { cell: slats('#5a3a2c', '#472c20'), su: .9, sv: .8 });
  for (const x of [5.6, 8.2]) box(x - .06, x + .06, -.4, 2.6, -3.86, -3.74, '#8f979b'); box(5.5, 8.3, .9, 2.6, -3.76, -3.7, '#2a7fb4'); panel(5.7, 8.1, 1.1, 2.2, -3.69, '#cfe3ea');
  return pack();
};
