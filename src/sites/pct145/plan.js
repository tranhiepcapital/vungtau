// Footprints from public/data/t; heights checked on photos 1252951589248736 and 1084137320116908 (hotel 31 m, mapped 36.8).
const TOWER = [404.8, 789.9, 403.9, 792, 395.3, 787.8, 395.9, 786.1, 394, 784.9, 408.5, 756.6, 410.6, 758.2, 411.8, 756, 419.2, 759.7, 418.2, 762.2, 420.7, 763.7, 421.7, 765.7, 407.5, 791.3];
const BACK = [425.9, 741.9, 417.5, 758.9, 411.8, 756, 410.6, 758.2, 408.5, 756.6, 403, 767.4, 396.4, 764.1, 411.1, 734.5, 414.4, 736.2, 416, 732.8, 423.8, 736.7, 422.1, 740], HOTEL = [383.1, 744.7, 389.9, 747.8, 388.2, 751.3, 398.1, 756, 390.8, 771.4, 364.8, 759.2, 372.6, 742.8, 381.9, 747.2];
export const RINGS = { TOWER, BACK, HOTEL };
export default {
  name: 'Chung cư 145 Phan Chu Trinh', at: [402, 765], turn: 0, r: 50, up: 60, look: 26, off: [-40, 15, 90], ride: [381, 807], reach: 1200, chunk: 600,
  houses: [{ ring: TOWER, h: 53, wall: '#efe0c4', roof: '#d7a77c' }, { ring: BACK, h: 51.8, wall: '#efe0c4', roof: '#d7a77c' }, { ring: HOTEL, h: 31, wall: '#dfe3e6', roof: '#b9b3ae' }], clear: [TOWER, BACK, HOTEL],
};
