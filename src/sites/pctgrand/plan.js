// 573685438357641, 572461825268501, 538352932296905.
// Lùi hai mặt tiền, giữ ranh chung, chừa sân trước sảnh.
export const grand = [172.73,749.85, 177.4,751.65, 176.9,753.7, 175.6,753.3, 164,786.3, 160.6,785.1];
export const blue = [168.65,748.35, 172.73,749.85, 160.6,785.1, 164,786.3, 163.4,787.7, 155.3,785.4, 162.1,761.9, 163.4,762.4,166.2,754.7];
// 1745763452876058. Chừa khoảng sân phía trước như trong ảnh nhìn về 3H.
export const shop = [182.1,754.8,187.1,756.7,186.9,757.1,184.6,756.4,181.8,764.6,179,763.7];
const houses = [
  { ring: shop, h: 13.8, wall: '#d4dfe2', roof: '#dddcd8' },
  { ring: grand, h: 23.5, wall: '#f2f3ef', roof: '#dbdfdf' },
  { ring: blue, h: 14.3, wall: '#d2dee2', roof: '#bcbfc4' },
];
export default {
  name: '3H Grand Hotel', at: [169,764], turn: 0, by: 'pctdong',
  r: 29, up: 25, look: 8, ride: [188,747], off: [24,7,-32],
  houses, clear: [grand,blue,shop,[182,753,188,755,186,758,181,756]],
};
