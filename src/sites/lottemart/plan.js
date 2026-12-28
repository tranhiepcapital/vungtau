// Lotte Mart Vũng Tàu, corner of 3 Tháng 2 and Thi Sách: round corner with the poster and the letters, silver crown, cream walls.
const ring = l => l.flatMap(([u, v]) => [Math.round((1178 + u) * 10) / 10, Math.round((v - 1432) * 10) / 10]), wall = '#d8cbb0', roof = '#a9a69e';
export default {
  name: 'Lotte Mart', at: [1178, -1432], r: 75, up: 24, look: 10, off: [-62, 16, 66], ride: [1151, -1385], reach: 800,
  houses: [
    { ring: ring([[80, -8.7], [65.7, -68.4], [41.1, -63.1], [38, -64.6], [38, 1.5]]), h: 16, wall, roof },
    { ring: ring([[38, 1.5], [38, -64.6], [7.7, -78.7], [3.3, -69.9], [-15.4, -32.5], [-9, -4.3], [13.6, 7.5]]), h: 16, wall, roof },
    { ring: ring([[-10, -4], [-9, 6], [0, 11.6], [11, 10], [13.6, -2], [4, -12]]), h: 22, wall: '#cfccc6', roof: '#b9bdbf' },
  ],
  clear: [ring([[-20, -30], [-33, 0], [-34, 13], [-25, 26], [-13, 35], [-2, 37], [40, 17.5], [82, 1], [80, -10], [66, -70], [40, -65], [7, -81]])],
};
