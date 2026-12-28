// Footprints from public/data/t; heights and names from the evening trip of 18/5/2025 (GPS about 7 m ahead). The gap between two mapped pieces of the grand house is closed.
export const LUX = [-48, 654.2, -41.1, 658.4, -46.8, 670.2, -45.3, 671.2, -51.6, 683.4, -62.2, 676.8], XUAN = [-41.1, 658.4, -40.3, 656.7, -32.1, 661.3, -44.5, 682, -51.6, 677.4, -45.3, 671.2, -46.8, 670.2], NINH = [-32.1, 661.3, -23.7, 667, -19.4, 669.8, -31.9, 690.9, -44.5, 682],
  SAM = [-18.7, 668.7, -14.4, 670.6, -9.9, 672.3, -17.4, 691.4, -21.9, 689.7, -18.2, 680.1, -22.7, 678.3], ARCH = [-2.3, 675.2, 2.3, 677.2, -4.8, 693, -9.4, 691], DUCANH = [3.5, 690.8, 9.9, 680.1, 14.9, 683.1, 8.5, 693.9],
  LUCA = [37.7, 692.4, 48.8, 698.2, 45.2, 705, 34.2, 699.2], RICH = [44.8, 727.8, 54, 705.3, 54.7, 704.6, 56.6, 703.4, 61.2, 705.1, 54.7, 723.7, 51.4, 731], CAMY = [61.8, 705.4, 67.5, 707.6, 57.6, 733.2, 51.9, 731], DUOI = [87.4, 713.5, 95.7, 716.8, 91.8, 726.6, 83.5, 723.3];
const w = (ring, h, wall, roof = '#b9b5ac') => ({ ring, h, wall, roof }), all = [w(LUX, 14.5, '#d9d6cc'), w(XUAN, 18, '#9fb0b8'), w(NINH, 21.5, '#ddceb0'), w(SAM, 23, '#cfcac2'), w(ARCH, 9.4, '#e3dfd2'), w(DUCANH, 17.5, '#d7d8d8'), w(LUCA, 4.6, '#efebdf'), w(RICH, 17.5, '#d5d1c9'), w(CAMY, 17, '#dedbd4'), w(DUOI, 5.2, '#d9dcc4')];
// 4085234575091082, 2878211339024723. Đèn cong dọc bãi trống đối diện Camy.
export const lights = [[77.51,696.73],[102.67,706.52]];
export default {
  name: 'Khách sạn Xuân Thủy, Ninh Giang, De SAM', at: [5, 685], turn: 0, r: 112, up: 28, look: 8, off: [40, 18, -40], ride: [18, 675], reach: 320, lightReach: 240, chunk: 2000,
  houses: all, clear: [...all.map(h => h.ring), ...lights.map(([x,z]) => [x-1,z-1,x+1,z-1,x+1,z+1,x-1,z+1])],
};
