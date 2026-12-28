// Bến xe khách thành phố Vũng Tàu, 192 Nam Kỳ Khởi Nghĩa. OSM: ways 220891652 (station), 258733573 (offices), 258734574/258733574 (canopies), 790787275 (long shed), 580153468 (house in the middle). Local x runs along the yard from Nam Kỳ Khởi Nghĩa to Xô Viết Nghệ Tĩnh, local z towards the shed.
const T = -.5044, c = Math.cos(T), s = Math.sin(T), O = [444, -1484], w = (...p) => { const r = []; for (let i = 0; i < p.length; i += 2) r.push(O[0] + p[i] * c + p[i + 1] * s, O[1] - p[i] * s + p[i + 1] * c); return r; }, box = (a, b, x, z) => w(a, b, x, b, x, z, a, z);
export default {
  name: 'Bến xe Vũng Tàu', at: O, r: 78, up: 14, look: 1, off: [-78, 44, -14], ride: [385.5, -1531], chunk: 400,
  houses: [
    { ring: w(-51, -18.5, -51, 17, -60.5, 17, -60.5, 7, -63.2, 3, -64, -1, -63.2, -5, -60.5, -9, -60.5, -18.5), h: 8.2, wall: '#dfe5e0', roof: '#c2483c' }, { ring: box(-1.2, -7, 26.8, .6), h: 7, wall: '#e8e2d4', roof: '#dcdcd6' },
    { ring: box(-51, 33.5, 53, 41), h: 5.2, wall: '#c9794a', roof: '#6d3a30', rise: 1.4 }, { ring: box(-51, 27.5, 53, 33.5), h: 5.2, wall: '#8a4a34', roof: '#6d3a30', open: true },
  ],
  clear: [box(-68, -34, 57, 42.5), box(-47, -48, 57, -33), box(-72, -30, -60, 28)], paved: [box(-60, -31, 56, 42), box(-47, -46.5, 56, -31), box(-71.5, -30, -60, 28)],
};
