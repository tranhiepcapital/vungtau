// 487997010257278. Nền đất trống bên đường gom, cột và dây thấp.
// Ước khoảng cách theo cửa nhánh. Chừa nhà tôn phía sau máy.
const at = [7343.7,-6639.8], turn = Math.PI/2 + 2.097;
const strip = (a,b,l,r) => [[a,l],[b,l],[b,r],[a,r]].flatMap(([u,v]) =>
  [at[0]+u*Math.cos(turn)+v*Math.sin(turn),at[1]-u*Math.sin(turn)+v*Math.cos(turn)]);
export default {
  name: 'Đường dây dọc đường gom 3 Tháng 2', at, turn, ride: at,
  r: 65, reach: 150, lightReach: 85, chunk: 240, shade: false,
  up: 10, look: 4, off: [12,7,20], houses: [],
  clear: [strip(1,33,3.7,24)], paved: [strip(-4,32,-6.7,-2.5)],
};
