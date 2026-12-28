// Footprints from public/data/t; 25 storeys with a stepped crown to 89 m in photo 3758154337738760 (footprints drawn over it).
const A = [2979.9, -4183.1, 2956, -4160.6, 2950.6, -4159, 2940.5, -4162.6, 2938.1, -4167, 2939.8, -4176, 2949.2, -4196.8, 2976.6, -4226.3, 2999, -4196.2], B = [3017.1, -4215.1, 2997.7, -4234.5, 3044.7, -4280.8, 3064.1, -4261.4], C = [3080.8, -4287.1, 3055.9, -4290.5, 3065.6, -4360.4, 3090.5, -4357];
export const RINGS = { A, B, C };
export default {
  name: 'Chung cư DIC Phoenix', at: [3020, -4255], turn: 0, r: 140, up: 95, look: 40, off: [180, 45, 160], ride: [3167, -4130], reach: 1500, chunk: 800,
  houses: [A, B, C].map(ring => ({ ring, h: 86, wall: '#e6eaea', roof: '#cfd3d3' })), clear: [A, B, C],
};
