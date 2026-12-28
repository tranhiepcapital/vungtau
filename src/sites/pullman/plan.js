// Pullman Vũng Tàu with the golden dome of the DIC convention centre and the wave-roofed DIC wing, on the monument roundabout.
const ring = l => l.flatMap(([u, v]) => [Math.round((1240 + u) * 10) / 10, Math.round((v - 1330) * 10) / 10]), wall = '#c9d2d2', roof = '#b9bcba';
export default {
  name: 'Khách sạn Pullman', at: [1240, -1330], r: 105, up: 52, look: 14, off: [-150, 48, 60], ride: [1166, -1306], reach: 1400,
  houses: [
    { ring: ring([[41.6, 7.4], [61.5, 25.4], [62.9, 34.8], [49.1, 62.1], [14, 42], [27.1, 27.6]]), h: 45, wall, roof },
    { ring: ring([[14, 42], [49.1, 62.1], [22, 88.6], [.3, 97.4], [-10, 89.1], [-3.6, 67.4]]), h: 47, wall: '#4f8b88', roof },
    { ring: ring([[39.7, -51.8], [26, -66.7], [24.1, -74.9], [34.9, -86.2], [51.9, -76.8], [61.7, -64.2]]), h: 35, wall, roof },
    { ring: ring([[39.7, -51.8], [61.7, -64.2], [75.7, -36.4], [46.7, -28.8]]), h: 29, wall, roof },
    { ring: ring([[46.7, -28.8], [75.7, -36.4], [77.4, -5.9], [44.8, -4.5]]), h: 16, wall, roof },
    { ring: ring([[44.8, -4.5], [77.4, -5.9], [61.5, 25.4], [41.6, 7.4]]), h: 9, wall, roof },
    { ring: ring([[-5, -46], [32, -46], [32, 4], [-5, 4]]), h: 17, wall: '#b99a4e', roof: '#c9a959' },
  ],
  clear: [ring([[-15, -63], [13, -76], [24, -62], [22, -88], [36, -90], [80, -40], [80, 0], [66, 36], [24, 92], [0, 101], [-30, 87], [-56, 60], [-49, 0], [-48, -32], [-32, -54]])],
};
