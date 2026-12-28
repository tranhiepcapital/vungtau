import { plan, area } from '../thuyvan.js';
// Thùy Vân 129-151: ibis Styles, Mepros, Green Hotel, the old and the new Victory Hotel, the shops up to Tháng Mười.
export default plan('Thùy Vân · ibis Styles, Victory', [800, 1200], [
  { id: 'ibis', s: [800, 826], d: [25.2, 89], h: 47, wall: '#d3d7d8', ring: [[-13, -1.6], [6.4, 0], [15, -64], [-5, -64]] },
  { id: 'mepros', s: [928, 951], d: [21, 53], h: 62, wall: '#244e61', ring: [[-11.5,-13], [-10.8,-8], [-9,-4.2], [-6,-1.4], [-2,0], [2.5,0], [7.8,-1.2], [11.5,-31], [-8.5,-32]] },
  { id: 'green', s: [948, 974], d: [22.2, 53], h: 32, wall: '#dfe2e2', ring: [[-12, -3], [9, 0], [12, -28], [-8.6, -31]] },
  { id: 'victory1', s: [987, 1014], d: [25, 46], h: 18, wall: '#e0d4a0' }, { id: 'nhahang', s: [983, 1018], d: [14, 23], h: 4, wall: '#2f4a3c' },
  { id: 'victory2', s: [1033, 1081], d: [27, 92], h: 53, wall: '#dcdedd' },
  { id: 'quan6', s: [1101, 1139], d: [19, 41], h: 5, wall: '#8c8a80', list: [[8, 4.6, '#3f6f9c', null, '', '', 'open', '#3f6f9c'], [6, 5.2, '#c9c4b4', null, '', '', 'open', '#5d8a63'], [12, 5, '#6b5538', 'LÀNG NƯỚNG ĐÊM', '#e0b62e', '#6a2018', 'open', '#c89a2e'], [9, 5.2, '#e6e8e8', 'PHARMACITY', '#2350a0', '#ffffff', 'glass']] },
  { id: 'quan7', s: [1139.4, 1200], d: [15, 36], h: 5, wall: '#9a968a', list: [[9, 4.6, '#b8a888', 'CƠM NIÊU 55', '#a8322c', '#f3e6b4', 'open', '#5a7f5c'], [7, 4.4, '#c9c4b4', 'KIM ANH', '#e9e6da', '#24568f', 'open', '#5b83ad'], [7, 4.8, '#e8e6e0', 'SeABank', '#e9e7e2', '#c4262e', 'glass'], [16, 4.2, '#a3a094', null, '', '', 'open', '#4f7a5c'], [16, 6.8, '#e6e6e0', 'THÁNG MƯỜI Hotel & Resort', '#f0f0ea', '#a8323c', 'open', '#5b83ad']] },
], { clear: [area(976, 1022, 12, 24), area(1023, 1083, 14, 109), area(1100, 1201, 12, 53)] });
