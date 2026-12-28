// Corner of Nguyễn An Ninh and the alley at (1000,-3015). Fronts [a, b] run left to right as seen from the street, in world metres.
export const F = { long: [[979.8,-3034.2],[984.4,-3031.5]], side: [[984.4,-3031.5],[996.5,-3024.5]], main: [[996.5,-3024.5],[1004.8,-3034]] };
const m = (h, wall, roof, ...p) => ({ h, wall, roof, ring: p.flat() });
export default {
  name: 'FPT Shop Nguyễn An Ninh', at: [996,-3030], r: 26, up: 14, look: 6, off: [16,8,24], ride: [1008,-3009], chunk: 200, reach: 500,
  houses: [m(10.9,'#2c2d30','#8d8f8e',...F.side,F.main[1],[993.6,-3044]), m(6,'#c9c6bd','#a9a59c',[1004.8,-3034],[1009.8,-3041.1],[993.5,-3055.9],[990.1,-3052.2],[993.6,-3044]), m(10,'#e2e5e6','#b9bcbb',...F.long,[989,-3038.4],[984.3,-3041])],
  clear: [[984,-3030.8,991.5,-3023.6,997.6,-3017.6,1001.2,-3019,1006.6,-3030.5,1004.9,-3033.9,996.5,-3024.6]],
};
