// Niết Bàn Tịnh Xá, 66/7 Hạ Long. OSM: way 259518443 (precinct) and its building parts 692383461 to 692383465. The precinct is turned: local z runs down to the lane and the sea.
const T = -.711, c = Math.cos(T), s = Math.sin(T), O = [-679, 704], box = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].flatMap(([x, z]) => [O[0] + x * c + z * s, O[1] - x * s + z * c]), at = (x, z) => ({ x: O[0] + x * c + z * s, z: O[1] - x * s + z * c, turn: T });
export default {
  turn: T, floors: [   // steps in the lane, 36 steps from the gate up beside the hall, courtyard, stairs, upper court
    { turn: T + Math.PI / 2, x: [-26, -19.75], path: [[-7, -6.2], [7, -5.55]] },   // the lane's deck, sloping along x
    { x: [-3, 3], path: [[19.4, -4.3], [19.7, -4.3], [21.75, -5.35]] }, { x: [-1.66, 1.66], path: [[9.45, 1.1], [18.9, -4.15], [19.1, -4.3], [19.7, -4.3]] }, { x: [-.64, 1.7], path: [[5.9, 1.11], [9.5, 1.11]] },
    { x: [-2.7, 18.6], path: [[-2.6, 1.1], [6, 1.1]] }, { x: [5.2, 18.6], path: [[6, 1.1], [18, 1.1]] }, { x: [8.6, 13.8], path: [[-2.6, 3.9], [2.05, 1.1]] }, { x: [-2.7, 18.6], path: [[-12.6, 3.9], [-2.6, 3.9]] },
  ],
  name: 'Niết Bàn Tịnh Xá', at: O, r: 34, up: 18, look: 1, off: [-34, 20, 40], ride: [-684, 728.6], reach: 700, chunk: 200,
  houses: [
    { ring: box(-12.4, 6, 5.2, 16.7), h: 9.5, open: true, wall: '#e6bd5c', roof: '#dcdad2' }, { ring: box(-12, -20, -2.7, -2.6), h: 13.2, wall: '#b9b3a6', roof: '#a9a598' }, { ring: box(.4, -21.6, 11.8, -12.5), h: 4.4, wall: '#e6bd5c', roof: '#a9a598' },
    { ring: box(-7, 17, 18.6, 19.6), h: 6.4, open: true, wall: '#e6bd5c', roof: '#b9b3a6' },
  ],
  clear: [box(-13, -22, 20, 21.4), box(-4, 21, 4, 23)], paved: [box(-13, -22, 20, 21.6)],
  far: [{ ...at(-9.6, 19.4), w: 1, d: 1, h: 20.5, wall: '#8a5a34' }, { ...at(5.3, -6), w: 5, d: 5, h: 8.6, wall: '#e6bd5c', roof: '#b4452f', rise: 2.6 }, { ...at(4.4, -1.2), w: 1.3, d: 1, h: 6.4, wall: '#f4f3ee' }],
};
