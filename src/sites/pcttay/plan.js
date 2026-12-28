// Footprints from public/data/t; the names were placed by sight lines from the evening trip of 18/5/2025 (its GPS runs about 7 m ahead).
export const GREEN = [-290.5, -24.5, -312.7, -8.9, -321, -20.8, -310.7, -28.1, -308.2, -24.1, -295.7, -32], HONGBINH = [-265.3, -21.6, -274.3, -30.1, -265.7, -44.8, -256.4, -36.2],
  GLORY = [-246.9, 2.5, -256.8, -16.4, -246.2, -21.8, -247.1, -23.7, -233.9, -30.5, -230.6, -27.8, -237.3, -23.5, -228.7, -7], HONEY = [-233.7, 14, -242.1, 2.3, -227.6, -7.8, -219.2, 4],
  DOWN = [-215.4, 35.7, -221.9, 28.6, -207, 15, -200.5, 22.2], BINHAN = [-201, 46.9, -205.8, 46.4, -215.6, 36, -200, 21.8, -185.4, 37.3], XUAN = [-186.7, 66, -168.1, 55.4, -165.5, 59.8, -184.1, 70.4],
  NAMI = [-178.1, 78.5, -183, 69.8, -165.5, 59.8, -160.5, 68.5], TERRACE = [-175.4, 83.4, -177.9, 78.9, -160.2, 69, -157.6, 73.5], BH = [-165.9, 92.9, -166, 90.7, -164.8, 88.2, -150.2, 80.4, -140.5, 98.9, -157.8, 107.9], SUN = [-135.3, 109.2, -152.5, 117.9, -157.6, 107.8, -140.4, 99.1];
const w = (ring, h, wall, roof = '#b9b5ac') => ({ ring, h, wall, roof }), all = [w(GREEN, 25.2, '#d8d6cc'), w(HONGBINH, 25.8, '#e4e4e0'), w(GLORY, 27.5, '#cfcac0'), w(HONEY, 9, '#a9c6a0'), w(DOWN, 19, '#d6cfc0'), w(BINHAN, 28, '#d9d2c6'), w(XUAN, 21, '#d9d3a4'), w(NAMI, 24, '#cfd6d0'), w(TERRACE, 8, '#b7a48f', '#9a4a35'), w(BH, 24, '#d9d8d3'), w(SUN, 20, '#e9e8e2')];
export default {
  name: 'Dãy khách sạn Phan Chu Trinh', at: [-225, 45], turn: 0, r: 125, up: 34, look: 10, off: [60, 26, 70], ride: [-160, 113], reach: 700, lightReach: 260, chunk: 2000,
  houses: all, clear: all.map(h => h.ring),
};
