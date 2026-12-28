import { site, strip, block } from '../vothisau.js';
const row = (a, b, n, o, k, m = 'su') => Array.from({ length: n }, (_, i) => [a + (b - a) * i / (n - 1), o + i * 7 % 5, k + i * 5 % 4 * (m === 'bangdl' ? .03 : .08), m]);
export default site('Showroom UPC', 1745, -18, 145, {
  houses: [{ ring: block(1830, 1849, -14, -24), h: 4.4, wall: '#eeefea', roof: '#1f7a4a' }],
  clear: [block(1856, 1879, -7.8, -13), ...strip(1612, 1826, 9.2, 21), ...strip(1562, 1586, -10, -26), ...strip(1688, 1757, -10, -28), ...strip(1791, 1878, -10, -24)], up: 7, look: 3, reach: 400, lightReach: 190,
  trees: [...row(1618, 1685, 9, 14.5, .95), ...row(1712, 1734, 3, 17, .78, 'bangdl'), ...row(1742, 1822, 7, 14.6, .76, 'bangdl'), ...row(1564, 1584, 3, -19, .85), ...row(1692, 1754, 6, -21, .8).map(q => [q[0], q[1] - 6, .85, 'su']), ...row(1794, 1816, 3, -23, .85), ...row(1852, 1874, 3, -23, .85)],
});
