// Lê Hồng Phong / Nguyễn Văn Trỗi: toà nhà Giao Châu (102A Lê Hồng Phong) and the light-blue corner house across Nguyễn Văn Trỗi.
// World metres. Corners come from sight lines of 4 to 5 panoramas (they meet within 0.2 m), moved 6 m north-west onto the mapped outline of Giao Châu.
const F = (u, v) => [-461.3 - .2414 * u + .9704 * v, -2443.7 - .9704 * u - .2414 * v];        // Giao Châu: u along the front to the north, v towards the crossing
export const GIAO = [[-16.4, -2.3], [-2.2, -2.3], [-1.5, -.6], [0, 0], [20.3, 0], [21.8, -1.1], [24.4, -12.2], [22, -15], [10.9, -15], [10.9, -23.7], [-16.3, -23.7]].map(q => F(...q));
export const BLUE = [[-409.3, -2421.6], [-412.1, -2422.8], [-415.2, -2424.4], [-421.1, -2425], [-423.3, -2426.5], [-424, -2424.5], [-425.8, -2421], [-413.3, -2413.5]];
// Low houses behind the blue one, seen only between the trees
export const BACK = [[-425.9, -2420.6], [-429.4, -2418.7], [-428.6, -2412.9], [-421.4, -2413.1], [-414.4, -2413.9]], SHOP = [[-429.4, -2418.7], [-434.6, -2416.6], [-434, -2412.7], [-428.6, -2412.9]];
const YARD = [[-15.4, 9.4], [21.4, 3.1], [21.8, -1.1], [-2.2, -2.3], [-16.4, -2.3]].map(q => F(...q)), tree = (u, v, s, name, lift = 0) => { const [x, z] = F(u, v); return [x + 466, z + 2443, s, null, name, lift]; };
export default {
  name: 'Toà nhà Giao Châu', at: [-466, -2443], r: 50, up: 46, look: 16, off: [62, 14, -32], ride: [-431, -2466], chunk: 400,
  houses: [
    { ring: GIAO.flat(), h: 30.6, wall: '#c3c9ce', roof: '#b4b5b2' },
    { ring: BLUE.flat(), h: 24.3, wall: '#7fc4dd', roof: '#4d5a60' },
    { ring: BACK.flat(), h: 12.4, wall: '#c9c8bd', roof: '#9a9a96' }, { ring: SHOP.flat(), h: 6.6, wall: '#c9c8c2', roof: '#9a9a96' },
  ],
  clear: [YARD.flat(), [-433.5, -2429.8, -429.9, -2436.8, -408.5, -2426.4, -416, -2411.1, -427.5, -2416.7, -430, -2411.5, -435.7, -2414.3, -429.1, -2427.7]],
  paved: [YARD.flat()],
  garden: [tree(-2.6, 5, .42, 'codau'), tree(8.6, 3.2, .42, 'codau'), tree(13.2, 6.9, .95, 'bangdl'), tree(18.4, 6.2, 1.05, 'bangdl'), tree(23.5, 2, 1.05, 'bangdl'), tree(27, -4.5, 1, 'bangdl'),
    ...[-9, -7.6, -5, -3.6, 10.6, 12, 13.6].map((u, i) => tree(u, 5.6 - .17 * u, .5 + .1 * (i % 3), 'bui'))],
};
