// Gốc ở mặt tiền, x sang phải khi đứng ngoài nhìn vào, z hướng ra đường.
// Cùng kích thước cho dấu nhà, va chạm và hình dựng gần.
export function frontage(name, at, turn, ride, parts, extra = {}) {
  const c = Math.cos(turn), s = Math.sin(turn);
  const ring = (l, r, back, front) => [[l, back], [r, back], [r, front], [l, front]]
    .flatMap(([x, z]) => [at[0] + c*x + s*z, at[1] - s*x + c*z]);
  const houses = parts.map(([l, r, depth, h, wall, z = 0, roof = '#bcb9b1']) =>
    ({ ring: ring(l, r, z-depth, z), h, wall, roof }));
  return { name, at, turn, ride, houses, clear: houses.map(h => h.ring), chunk: 300, shade: false,
    r: 40, up: 18, look: 5, off: [s*30, 8, c*30], reach: 190, lightReach: 65, ...extra };
}

// Các mặt tiền cùng đoạn cong. Mỗi dòng là tâm mép ngoài, góc quay,
// ngang, sâu, cao và màu. Cao bằng 0 là sân trống.
// Cột cuối tùy chọn mở rộng vùng trống ra sau tường.
export function strip(name, by, fronts, trees, ride) {
  const at = [0,1].map(i => {
    const v = fronts.map(f => f[i]);
    return (Math.min(...v)+Math.max(...v))/2;
  }), houses = [], clear = [], paved = [];
  let r = 0;
  for (const [x,z,a,w,d,h,wall,yard] of fronts) {
    const [house] = frontage(name,[x,z],a,ride,[[-w/2,w/2,d,h,wall]]).houses;
    clear.push(yard ? frontage(name,[x,z],a,ride,[[-w/2,w/2,yard,h,wall]]).clear[0] : house.ring);
    if (h) houses.push(house);
    else paved.push(house.ring);
    r = Math.max(r, Math.hypot(x-at[0],z-at[1])+w);
  }
  const garden = trees.map(([x,z,k,s])=>[x-at[0],z-at[1],s,null,k]);
  return { name, by, fronts, at, ride, houses, clear, paved, garden, r, chunk:1200,
    reach:135, lightReach:60, up:12, look:4, off:[0,10,30], shade:false };
}
