// 1440957176823235, 1728289234442571, 2151127165399111. Faded fascia,
// creeper-covered wall on the west. Leave the writing low contrast.
import { street } from '../streetfront.js';
export default kit => {
  const { box, panel, bars, text, pack, stop } = street(kit);
  box(-4, 4, -.4, 4.3, -6.8, 0, '#aaa99c');
  panel(-3.76, 3.76, 0, 3.12, .02, '#253b35');
  panel(-3.76, 3.76, 0, 3.12, .05, '#ffffff', { cell: bars('#485b4f', 5), su: 3, kind: 'cut' });
  box(-4, 4, 3.12, 4.14, 0, .25, '#b2b4aa');
  text('QUÁN CƠM', 0, 3.37, .26, 3.2, .49, '#747e76', { on: '#b2b4aa' });
  box(-12.45, -4, -.4, 2.9, -.34, 0, '#394438');
  box(-12.45, -4, 2.65, 3.18, -.49, .16, '#30442d');
  stop(-12.45,-.34,-4,-.34,-4,0,-12.45,0);
  return pack();
};
