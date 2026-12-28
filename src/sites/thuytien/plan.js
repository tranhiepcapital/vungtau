// Footprints from public/data/t. Photos 928421922022912 and 2362173304129961 with the footprints drawn over them: the white block is 60 m (mapped 69), the rear wing of Oyster Bay beside it 59 m (mapped 28); the front of Oyster Bay is in src/sites/oysterbay. Heights are above Trần Phú street, so `at` lies on the flat ground by it, not on the slope under the building.
const WHITE = [-2222.4, -2963.9, -2234.5, -2963, -2238.1, -2963.6, -2267.2, -2978.8, -2278.8, -2990.8, -2279.8, -2994.6, -2277.1, -2999.6, -2250.5, -3015.3, -2203.6, -2998.7, -2218.6, -2965.2];
const EAST = [-2258.8, -2964.6, -2229.5, -2949.7, -2240.6, -2931.1, -2263.5, -2946.7, -2263.7, -2957.7], JOINT = [-2263.7, -2959.7, -2263.5, -2946.7, -2282.5, -2946.4, -2282.7, -2959.4];
export const RINGS = { WHITE, EAST, JOINT };
export default {
  name: 'Chung cư Thuỷ Tiên', at: [-2300, -2985], turn: 0, r: 110, up: 70, look: 30, off: [-45, 32, 125], ride: [-2337, -2870], reach: 1400, chunk: 600,
  houses: [{ ring: WHITE, h: 53, wall: '#e3e6e8', roof: '#c6cacc' }, { ring: EAST, h: 52, wall: '#8593a6', roof: '#c9c4b4' }],
  clear: [WHITE, EAST, [-2257.4, -3022.4, -2250.7, -3015.1, -2261.1, -3009, -2266.1, -3014.4], [-2270.7, -2946.9, -2276.8, -2946.5, -2281.5, -2942.4, -2305.4, -2940.8, -2305.8, -2963.1, -2282.6, -2964.2, -2277.3, -2959.8, -2266, -2959.6, -2264, -2957.7, -2258.8, -2964.6, -2229.5, -2949.7, -2240.6, -2931]],
};
