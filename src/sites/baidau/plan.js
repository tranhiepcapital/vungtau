// summit cross 2267874377, main entrance from Trần Phú 221906221.
const church = [-2275.5,-3702.9, -2241.8,-3722.4, -2224.5,-3693, -2258.2,-3673.5];
const chapel = [-2345,-3739, -2345,-3750, -2336,-3750, -2336,-3739];
const terrace = [-2285,-3706, -2240,-3731, -2215,-3690, -2263,-3662];
const court = [-2350,-3734, -2293,-3746, -2260,-3685, -2316,-3677];
const stairs = [-2312,-3731,-2256,-3824,-2235,-3812,-2290,-3720];
const drive = [-2408,-3611, -2318,-3697,-2302,-3682, -2394,-3596];
const at = [-2251,-3810];
// A path of build.js from a to b (metres from `at`), half as wide as `w`, `y` above the ground on its middle line.
const walk = (a, b, w, y) => ({ at: [at[0]+a[0], at[1]+a[1]], turn: Math.atan2(b[0]-a[0], b[1]-a[1]), over: 'axis', x: [-w, w], path: [[-.5, y], [Math.hypot(b[0]-a[0], b[1]-a[1])+.5, y]] });
const strip = (f, z0 = f.path[0][0], z1 = f.path.at(-1)[0]) => [[f.x[0],z0],[f.x[1],z0],[f.x[1],z1],[f.x[0],z1]].flatMap(([u,v]) => [f.at[0]+u*Math.cos(f.turn)+v*Math.sin(f.turn), f.at[1]-u*Math.sin(f.turn)+v*Math.cos(f.turn)]);
const front = { at: [at[0]+1, at[1]+112], turn: -1.046 };
// Stairs to the statue, wide steps to the car park, walks to the chapel and to the church, its platform and front steps.
const floors = [
  walk([-6,9], [-49.56,74.34], 2.45, .33), walk([-50,74.5], [-60,121.5], 4, .23), walk([-89.5,73], [-54,94], 2.3, .23), walk([-54,94], [-20,123.5], 2.6, .23),
  { ...front, x: [-19,19], path: [[-21,1.25],[21,1.25]] }, { ...front, x: [-14,14], path: [[21,1.2],[32.8,-5.15]] },
];
export default {
  garden: [-1,1].flatMap(side => Array.from({length:12}, (_,j) =>
    [-7.2-3.55*j+side*5.8,12+j*5.3+side*3.85,.29,null,'giay',1.03])),
  name: 'Đức Mẹ Bãi Dâu', at, r: 286, up: 38, look: -10,
  off: [-215,37,220], ride: [-2386,-3584.6], reach: 1800, chunk: 170,
  houses: [
    {ring: church, h: 19, wall:'#ede8db',roof:'#bd6445'},
    {ring: chapel, h: 7, wall:'#716d67',roof:'#b76242',rise:2},
  ],
  floors,
  clear: [terrace, court, stairs, drive, [-2349,-3754,-2333,-3754,-2333,-3730,-2349,-3730],
    [-2176,-4008,-2160,-4008,-2160,-3992,-2176,-3992]],
  paved: [terrace, chapel, ...floors.map(f => strip(f))],
  far: [{x:-2251,z:-3810,w:5,d:5,h:32,wall:'#f5f2ea',roof:'#f5f2ea'}],
};
