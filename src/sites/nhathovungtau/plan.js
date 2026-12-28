const turn = -69.3 * Math.PI / 180, at = [-617, -1008], c = Math.cos(turn), s = Math.sin(turn);
const world = (...l) => l.flatMap((v, i) => i & 1 ? [] : [at[0] + v * c + l[i + 1] * s, at[1] - v * s + l[i + 1] * c]);
const isle = world(-17.8, -46.2, 17.2, -46, 17.2, 30.8, 12.8, 42.2, -13, 42.4, -17.8, 32.4), west = world(-6, 51, -18, 51, -17.8, 86, -14.5, 88.4, -5.5, 93), east = world(2.2, 51, 2.6, 95, 15.6, 87.5, 16.8, 84, 17, 51);
export default {
  name: 'Nhà thờ Vũng Tàu', at, turn, r: 48, up: 29, look: 7, off: [-52, 16, 34], ride: world(1, 50),
  houses: [
    { ring: world(-8.3, -13, 7.3, -13, 7.3, 23, 3, 23, 3, 26.8, -4, 26.8, -4, 23, -8.3, 23), h: 7.4, rise: 7.8, wall: '#eda55f', roof: '#d2582f' },
    { ring: world(-12.3, -13, 11, -13, 11, 2.5, -12.3, 2.5), h: 7.4, rise: 7.8, wall: '#eda55f', roof: '#d2582f' },
    { ring: world(-12.3, -22, 11, -22, 11, -13, -12.3, -13), h: 4.6, rise: 3.6, wall: '#eda55f', roof: '#d2582f' },
    { ring: world(7.3, 17, 12.4, 17, 12.4, 22, 7.3, 22), h: 20, rise: 4, wall: '#eda55f', roof: '#2f6b52' },
  ],
  floors: [   // court, ramp at the gate, steps of the porch on three sides, the two paved triangles across the street
    { x: [-18, 17.3], path: [[-46.3, .3], [42.4, .3]], ring: isle }, { x: [-3.2, 2.2], path: [[42.2, .3], [44.4, -.37]] }, { x: [-3.6, 2.6], path: [[26.6, 1], [28.4, .3]] },
    { turn: turn + Math.PI / 2, x: [-26, -23.3], path: [[2.75, 1], [4.4, .3]] }, { turn: turn + Math.PI / 2, x: [-26, -23.3], path: [[-5.4, .3], [-3.75, 1]] },
    { x: [-18, -5.4], path: [[51, -.32], [93, -.32]], ring: west }, { x: [2.2, 17], path: [[51, -.31], [95, -.31]], ring: east },
  ],
  paved: [isle],
  clear: [world(-19, -47.4, 18.3, -47, 18.3, 43.6, -19, 43.8)],
};
