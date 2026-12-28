// 575890951516821, 1097078901965263, 1707044263409106. Giữ sân trước
// The Coast thay cho ba mảnh bản đồ sát đường, giữ đường bao phía sau.
export const coast = [393.39,820.72, 426.94,830.54, 425.9,834.5, 429.8,835.8, 425.9,847.4, 410.1,842.2, 406.5,852.8, 386.9,846.3, 390.8,834.6, 388.6,833.9];
export const novena = [428.5,830.9, 443.2,835.6, 441.6,840.4, 429.4,837, 429.8,835.8, 427.2,834.9];
// 1055199983011064, 1097078901965263. Trụ sở thấp và dãy nhà trắng đối diện.
export const office = [443.3,835.5,451,837.8,449.7,842.1,442,839.8];
export const wing = [506.5,835.6,495.2,831.4,502.2,812.3,513.7,816.5];
const houses = [
  { ring: office, h: 4.4, wall: '#eee0af', roof: '#ac5042' },
  { ring: wing, h: 21, wall: '#f2f1ec', roof: '#e7e5e2' },
  { ring: coast, h: 37, wall: '#eee1c9', roof: '#d8cbb6' },
  { ring: novena, h: 16.4, wall: '#f5f3ec', roof: '#494955' },
];
export default {
  name: 'The Coast và Novena Hotel', by: 'pct145', at: [417,835], turn: 0,
  r: 105, up: 40, look: 12, off: [30,10,-42], ride: [436,824], houses,
  clear: [[394.6,817.8,429.1,827.8,427.2,834.9,388.6,833.9], coast, novena, office, wing],
};
