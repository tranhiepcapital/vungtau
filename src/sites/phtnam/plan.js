// South side of Phạm Hồng Thái across from Giáo xứ Tân Châu up to Hẻm 179: old yard walls and the cream house set back behind them.
// Places worked out from the bearings of 20 photographs of 22/6/2025, good to about two metres.
import { spot, strip } from './line.js';
export default {
  name: 'Tường cũ Phạm Hồng Thái', at: spot(520, 9), turn: 2.031, r: 100, up: 13, look: 3, off: [30, 6, 22], ride: spot(515, -2), reach: 420, chunk: 400,
  houses: [],
  clear: [strip(456.6, 505, 7.6, 32), strip(444, 456.6, 19, 32), strip(505, 560, 7.6, 13), strip(560, 624.3, 7.6, 13)],
  // the cream house and the white block behind it, over a mapped house that is too low
  far: [
    { x: -331.6, z: -3285.6, turn: 1.183, w: 14, d: 14, h: 11, wall: '#efe0b0', roof: '#d9d6cc' },
    { x: -340, z: -3280, turn: 1.183, w: 17, d: 8, h: 13.2, wall: '#f1f1ee', roof: '#d9d9d6' },
  ],
};
