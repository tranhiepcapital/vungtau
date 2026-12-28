// Linh Sơn Cổ Tự, 104 Hoàng Hoa Thám. OSM: way 580493816 (precinct), 259528271 (main hall), 259528275 (round pavilion). The origin is the middle of the hall's front; local z runs to the street, local x to the west.
const T = Math.PI - .108, c = Math.cos(T), s = Math.sin(T), O = [93.05, -265.75], w = (...p) => { const r = []; for (let i = 0; i < p.length; i += 2) r.push(O[0] + p[i] * c + p[i + 1] * s, O[1] - p[i] * s + p[i + 1] * c); return r; }, box = (a, b, x, z) => w(a, b, x, b, x, z, a, z);
export default {
  turn: T, floors: [{ x: [-6.1, 6.7], path: [[-.8, .79], [8.5, .79]] }, { x: [-2, 2.8], path: [[8.5, .78], [8.7, .66], [10.05, .04]] }],      // raised forecourt behind the middle gate and its five steps
  garden: [-1,1].flatMap(q => [3.33,4.15,4.97].map(x => [.4+q*x,8.94,.14,.14])),
  name: 'Linh Sơn Cổ Tự', at: O, r: 72, up: 14, look: 3, off: [-6, 5, -30], ride: [104, -280.4], chunk: 400,
  houses: [{ ring: box(-6.3, -24.1, 6.3, 0), h: 5.4, wall: '#ecd592', roof: '#c9753f', rise: 2.6 }, { ring: box(17.4, -66.3, 30.7, -31.3), h: 11.4, wall: '#ecd57e', roof: '#c98a58' }, { ring: box(-21.4, -64.6, -10.9, -20.8), h: 7.2, wall: '#d8d5cb', roof: '#b9b6ae' }, { ring: box(32.5, -66, 44, -33), h: 7.5, wall: '#dcd6c4', roof: '#2f5a43', rise: 2.6 }],
  clear: [box(-28, -7, -6, 13), box(-10.9, -66, 17.4, 9), box(-7, 4, 20, 13.5)], paved: [box(-27, -6.5, -6, 9), box(-10.9, -20, 17, 8), box(-10.9, -66, 17.4, -20), box(-13, 7, 7.5, 12)],
};
