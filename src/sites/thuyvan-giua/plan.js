import { plan, area } from '../thuyvan.js';
// Thùy Vân 71-115: the restaurants, Nhà nghỉ dưỡng 85, Saigon Coffee, Blue Sea, Tuyết Nhi, Asia, Mekong, Golden, Châu Khang twice, Thùy Vân hotel.
export default plan('Thùy Vân · Blue Sea, khách sạn Thùy Vân', [349, 597], [
  { id: 'quan3', s: [348, 372], d: [14, 40], h: 5, wall: '#8f8a80', list: [[5, 6.4, '#6f8fb5', 'NHÀ NGHỈ 71', '#1f4f9c', '#f3f3ec', 'open', '#b43a32'], [7, 4.6, '#ece9e0', 'HIGHLANDS COFFEE', '#8e2430', '#ffffff', 'glass', '#efece4'], [11, 5, '#8a8378', null, '', '', 'open', '#3e6aa8']] },
  { id: 'caduoi', s: [372.4, 389], d: [14, 36], h: 8, wall: '#3f6a4a' },
  { id: 'quan4', s: [389.4, 413], d: [14.5, 38], h: 5, wall: '#7d8f80', list: [[7, 6.6, '#5d8a63', 'NHÀ NGHỈ - QUÁN ĂN 83 THÙY VÂN', '#b52a2a', '#f6e27a', 'open', '#a7adae'], [6, 6.4, '#5f9a72', 'NHÀ NGHỈ 83', '#2e7a4a', '#f4f4ea', 'open', '#a7adae'], [6, 3.8, '#9a978c', 'QUÁN 76', '#e6e2d2', '#2c4a8a', 'open', '#5a80b8'], [5, 3.6, '#7d8a80', null, '', '', 'shut']] },
  { id: 'nghi85', s: [415, 440], d: [14, 50], h: 8, wall: '#dedfda' }, { id: 'saigoncoffee', s: [450, 474], d: [13.5, 27], h: 5.4, wall: '#4a4a46' },
  { id: 'bluesea', s: [476.4, 490.8], d: [11.8, 40], h: 34, wall: '#3f6fa8' }, { id: 'tuyetnhi', s: [491, 498.9], d: [11.8, 38.4], h: 27, wall: '#8d9296' }, { id: 'asia', s: [499, 506.4], d: [11.6, 38.4], h: 28.5, wall: '#9aa0a6' },
  { id: 'tragiang', s: [509, 517.4], d: [16, 27], h: 9.5, wall: '#d8bfa8' }, { id: 'quan5', s: [517.6, 531], d: [14, 28], h: 6, wall: '#b8b2a6', list: [[5, 5.6, '#c9c2b2', '5 SAIGON', '#e9e4d6', '#8a3028', 'open', '#8d8f90'], [8, 7, '#d2cdc0', 'CIRCLE K', '#b8242c', '#ffffff', 'glass']] },
  { id: 'mekong', s: [531.4, 541.2], d: [11.3, 38], h: 32, wall: '#cfc09a' }, { id: 'golden2', s: [541.4, 547.2], d: [11.8, 30], h: 25, wall: '#a9b2ba' },
  { id: 'chaukhang1', s: [547.4, 555.2], d: [11.3, 32.5], h: 37, wall: '#b3a08a' }, { id: 'chaukhang2', s: [555.6, 562.6], d: [15, 37], h: 33, wall: '#dfe0dc' },
  { id: 'thuyvan', s: [562.6, 596.8], d: [17.8, 41], h: 25, wall: '#dcd6c4', ring: [[-17.1, -21], [-17.1, -2.1], [-3.3, -3.2], [-1.7, -1.7], [3.1, -.1], [6, 0], [10.1, -1.2], [11.4, -2.4], [13.2, -5.4], [13.7, -11.1], [15.9, -18.2], [17.1, -19.1], [16.4, -21.4], [-4, -23.6]] },
], { clear: [area(347.5, 441, 11, 55), area(449.5, 508, 10, 42), area(508, 531.2, 10, 46), area(541.2, 562.5, 9, 38)] });
