// Three mapped pieces of one deep plot (859 to 865 m along the street) are Vui Hotel; the white house over the road is 162.
export const VUI = [-115.3, 432.1, -99, 428.7, -100.2, 423, -116.5, 426.5], CHIIC = [-134.7, 427.7, -131.8, 438, -143.4, 440.7, -146.3, 430.7];
// 1041471757938217, 1318848729212375. Khoảng giữa Vui và nhà 876, biển tím xanh.
export const BAR = [-115,432.6, -104,430.4, -103,437.7, -114.2,438.9];
export default {
  name: 'Vui Hotel & Apartment, 85A Phan Chu Trinh', by: 'pcttay', at: [-122, 432], turn: 0, r: 40, up: 30, look: 9, off: [-22, 9, 34], ride: [-122, 452], reach: 240, lightReach: 220, chunk: 300,
  houses: [{ ring: BAR, h: 4.2, wall: '#d9d5ce', roof: '#777471' }, { ring: VUI, h: 27, wall: '#8d7f74', roof: '#77706a' }, { ring: CHIIC, h: 21, wall: '#e6e6e4', roof: '#c9c9c6' }], clear: [BAR, VUI, CHIIC],
};
