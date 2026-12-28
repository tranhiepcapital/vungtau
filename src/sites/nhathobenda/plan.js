// Nhà thờ Bến Đá, 456 Trần Phú, on the slope of Núi Lớn. OSM: way 235158736 (church), 235158739 (terrace), 235158737 and 235158738 (lawns), 235158740 (forecourt). Local z runs down to the street, x to the north.
const T = 2.0839, c = Math.cos(T), s = Math.sin(T), O = [-1898, -4926], w = (...p) => { const r = []; for (let i = 0; i < p.length; i += 2) r.push(O[0] + p[i] * c + p[i + 1] * s, O[1] - p[i] * s + p[i + 1] * c); return r; }, box = (a, b, x, z) => w(a, b, x, b, x, z, a, z), at = (x, z) => { const [X, Z] = w(x, z); return { x: X, z: Z, turn: T }; };
export default {
  turn: T, garden: [[17,23.6],[18.9,24],[20.6,24.2],[-7.6,22.8],[-9.6,22.9]].map(([x,z]) => [x,z,.29]),
  name: 'Nhà thờ Bến Đá', at: O, r: 75, up: 20, look: 6, off: [36, 9, -44], ride: w(12, 47), reach: 1300, chunk: 400,
  houses: [{ ring: w(16.4, 0, 13.1, -35.3, -7.1, -37.8, -13.5, -2), h: 8, wall: '#eceae4', roof: '#8f8f90', rise: 5 }, { ring: box(-15.4, 0, 27.6, 12), h: 3.4, open: true, wall: '#d9d6cc', roof: '#e6e4dc' }],
  floors: [   // forecourt under the deck's edge, broad steps, side stair (along x), landing, yard and terrace before the church doors
    { x: [-15.6, 11.3], path: [[6, -.58], [14.6, -.58]] }, { x: [-5.4, 11.3], path: [[14.6, -.4], [24.8, -3.17]] }, { x: [11.3, 15.2], path: [[16.7, -.97], [24.8, -3.17]] },
    { turn: T + Math.PI / 2, x: [-15.6, -13.6], path: [[11.3, -.58], [11.6, -.5], [18.8, 3.32]] }, { x: [18.5, 21.4], path: [[9.4, 3.34], [15.6, 3.34]] }, { x: [15, 27.6], path: [[-1.2, 3.3], [12.6, 3.3]] }, { x: [-15.6, 15], path: [[-2, 3.3], [13.6, 3.3]] },
  ],
  clear: [box(-18.4, -37, 28, 47), box(-10,47,24,64)], paved: [box(-17, 13, 26, 48), w(-15.8, -1, 28, -1, 28, 13, -15.8, 13)],
  far: [{ ...at(.4, -34.5), w: 6, d: 3.6, y: 6, h: 17.5, wall: '#eeece6' }],
};
