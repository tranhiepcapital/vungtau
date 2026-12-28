import { site, strip, block, W } from '../vothisau.js';
export default site('Lẩu cá đuối Vũng Tàu, tường khu Đền Liệt sĩ', 1990, 12, 140, { by: 'vtsdoi',
  houses: [{ ring: block(1889.5, 1896, -14.6, -20.2), h: 2.7, wall: '#e9ecee', roof: '#b4553a', rise: 1.6 }],
  clear: [block(1994, 2021, -10, -33), block(2094, 2114, -7, -11), block(1850, 1885, 10, 23), ...strip(1843, 1932, 9.2, 15), block(1889, 1948, -9.8, -22), block(2154, 2182, 8.4, 15.5), block(2093, 2113, -9.6, -24)], paved: [...strip(1953, 2100, 10.6, 34, 37), block(1889, 1926, -9.8, -22)], up: 9, reach: 420, lightReach: 200,
  trees: [...Array.from({ length: 9 }, (_, i) => [1847 + i * 10.5, 15.6 + i % 3 * 1.6, .79 + i % 3 * .04, 'bangdl']), [1938, -16.4, .55, 'su'], [1947, -16.4, .5, 'su'], [2170, 14, 1.72, 'tung'], [2159, 11, .7, 'tung'], [2180, 11, .7, 'tung']],
});
export const BEND = [[2102, 10.9], [2114, 13.4], [2126, 18.6], [2134, 25], [2139, 33]].map(q => W(...q));
