// Phổ Đà Sơn Quan Âm Bồ Tát Tự, 170 Trần Phú (Bãi Dâu). OSM: node 2505544632 (the statue), ways 243122340 (main hall), 790529471 (precinct). Local z runs from the hill down to the street, x along the street.
const T = -.6794, c = Math.cos(T), s = Math.sin(T), O = [-2663.3, -3827.3], w = (...p) => { const r = []; for (let i = 0; i < p.length; i += 2) r.push(O[0] + p[i] * c + p[i + 1] * s, O[1] - p[i] * s + p[i + 1] * c); return r; }, box = (a, b, x, z) => w(a, b, x, b, x, z, a, z), at = (x, z) => { const [X, Z] = w(x, z); return { x: X, z: Z, turn: T }; };
export default {
  name: 'Quan Âm Phổ Đà Sơn', at: O, r: 50, up: 20, look: 7, off: [-46, 11, 30], ride: [-2693, -3803], reach: 900, chunk: 400,
  houses: [{ ring: box(-14.4, -49, 15.7, -28), h: 4.6, wall: '#e3cfa0', roof: '#b98544', rise: 3.4, open: true }, { ring: box(-31, -42, -22.5, -13), h: 14.5, wall: '#dcc6a6', roof: '#c9bda8' }, { ring: box(-27.6, -11.4, -21.6, -4.6), h: 3.6, wall: '#e3cfa0', roof: '#d9762f', rise: 1.4 }],
  clear: [w(-27, 29, 30, 29, 23, -34, 21, -60, -17, -60, -33, -44)], paved: [w(-24, 22, 22, 22, 18, -4, -20, -4), w(-9.5, 27.5, 3, 27.5, 3, 20, -9.5, 20), w(-3.6, -16, 4.9, -16, 4.9, -26.5, -3.6, -26.5), w(-15.4, -26.4, 16.7, -26.4, 16.7, -48, -15.4, -48)],
  turn: T, floors: [   // yard, steps at the gate, stairs, terrace and inside of the main hall (build.js, parts 1, 3 and 5)
    { x: [-23, 21], path: [[-3.4, 0], [9.5, 0], [11.9, -.17], [14.25, -.55], [16.6, -.93], [19, -1.1], [22.4, -1.1]] },
    { x: [-9.3, 2.9], path: [[22.2, -1.1], [26.2, -3.14]] },
    { x: [-3.1, 4.4], path: [[-26.5, 14.2], [-17.05, 5.7]] }, { x: [-15, 16.3], path: [[-39.3, 14.2], [-26.5, 14.2]] }],
  far: [{ ...at(0, 4), w: 3.4, d: 3, y: 5, h: 10.6, wall: '#f3f2ec' }, { ...at(0, 4), w: 4.4, d: 4.4, h: 6.4, wall: '#efeee8' }, { ...at(-3.2, 21.5), w: 11, d: 2.6, h: 7.8, wall: '#e2c79a', roof: '#d28a35', rise: 1 }],
};
