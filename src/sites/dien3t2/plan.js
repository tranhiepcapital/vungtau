// 110 kV line on the sea side of 3 Tháng 2 at Nguyễn Hữu Cảnh. Poles: [x, z, height, lattice].
// Each pole stands where the bearings of at least two photos cross; the four lie on one line. Heights to about 2 m.
export function line(name, poles, ride) {
  const at = [0,1].map(k => (poles[0][k]+poles.at(-1)[k])/2);
  return { name, at, r: 95, ride, up: 24, look: 12, off: [-40,14,-45], chunk: 900, reach: 400, lightReach: 100, shade: false, clear: [], houses: [], turn: 0, poles, far: poles.map(([x,z,h]) => ({ x, z, turn: 0, w: .9, d: .7, h, wall: '#a5a7a5' })) };
}
export default line('Đường dây cao thế ngã tư Nguyễn Hữu Cảnh', [[3254,-4189,22],[3302,-4234,22],[3355,-4280.5,21,1],[3393,-4310,20]], [3311,-4278]);
