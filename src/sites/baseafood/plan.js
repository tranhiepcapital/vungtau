// Baseafood, corner of Trưng Nhị and Lê Lợi. Outline from the map; the origin is the corner by the crossing. World coordinates.
const ring = [-925.2,-1156.7,-934.8,-1161.3,-938.6,-1175.8,-930.3,-1192,-911.4,-1198.3,-905.6,-1181.1,-908.2,-1180,-902.4,-1164];
export default { name: 'Baseafood', at: [-938.6,-1175.8], turn: 0, r: 46, up: 20, look: 8, off: [-34,8,-34], ride: [-955.5,-1222], reach: 500, chunk: 200,
  houses: [{ ring, h: 17, wall: '#eceae2', roof: '#d9c98e' }], // 696392983275566: mở góc nhìn qua ngã tư, bỏ nhà tự gán biển ở mép Ba Cu.
  clear: [ring, [-952,-1268,-939,-1247,-937,-1235,-945,-1199,-953,-1201]],
  garden: [[-27,-92,1.12,null,'dau'],[-28,-81,1.2,null,'dau'],[-29,-70,1.06,null,'dau']], paved: [ring] };
