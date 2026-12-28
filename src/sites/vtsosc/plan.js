import { site, strip, block } from '../vothisau.js';
export default site('Tường OSC Land và trường Huỳnh Khương Ninh', 1385, 12, 80, { by: 'vtscaosu',
  clear: [block(1384, 1426, 8, 18.2), block(1374, 1410, -7.5, -11), ...strip(1314, 1390, 9.2, 14.5), ...strip(1390, 1454, 9.2, 18.2), ...strip(1373, 1425, -9.4, -22)], up: 6,
  trees: [...[1397, 1406, 1416, 1425, 1435, 1444].map((s, i) => [s, 15.2 + i % 2 * 2, .85 + i % 3 * .08]), ...[1372.8, 1369, 1322, 1331, 1345, 1356].map((s, i) => i < 2 ? [s, 15.6, .55, 'duaA', 2.6] : [s, 13.2, .5, 'bui', 3.4])],
});
