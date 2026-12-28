// Mapped houses at 1054, 1062 and 1066 to 1074 m along the street (the last two pieces joined); heights read from the evening trip of 18/5/2025.
export const VILLA = [-79, 614.1, -76.5, 621.5, -90.2, 626.3, -92.8, 618.9], CAO = [-69.5, 625.5, -76.4, 630.5, -79.2, 625.7, -72, 621.4], DUC = [-69.9, 625.8, -66.4, 630.4, -63.5, 634.3, -72.1, 640.9, -75.4, 637.3, -78.9, 632.7];
// 713955571201530, 2044571366072803. Tường sườn xám kín s1010.
export const GREY = [-91.8,571.3,-90.1,576.7,-115.4,584.9,-117.1,579.5];
export default {
  name: 'Tạp hóa Đức Hòa, Phan Chu Trinh', at: [-73, 627], turn: 0, r: 75, up: 29, look: 7, off: [26, 8, 20], ride: [-52, 640], by: 'pctdong', reach: 240, lightReach: 220, chunk: 300,
  houses: [{ ring: GREY, h: 27.7, wall: '#a3a5a7', roof: '#999b9d' }, { ring: VILLA, h: 9.6, wall: '#e8e4da', roof: '#a5523a' }, { ring: CAO, h: 18, wall: '#e2d9c4', roof: '#c9c0ac' }, { ring: DUC, h: 13.6, wall: '#dfe0d8', roof: '#c4c5bd' }], clear: [GREY, VILLA, CAO, DUC],
};
