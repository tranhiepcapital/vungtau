// SCB at Lê Lợi and Lê Hồng Phong. Fronts [a, b] run left to right as seen from the street, in world metres.
export const F = { side: [[-845.35,-2786.5],[-829,-2784.7]], main: [[-829,-2784.7],[-827.6,-2796.3]], gate: [[-827.6,-2796.3],[-827.1,-2800]] };
const m = (h, wall, roof, ...p) => ({ h, wall, roof, ring: p.flat() });
export default {
  name: 'Ngân hàng SCB', at: [-836,-2791], r: 30, up: 26, look: 12, off: [34,8,30], ride: [-808,-2768], chunk: 200, reach: 700,
  houses: [m(24,'#1e2a54','#8f959c',...F.side,F.main[1],[-844,-2798.2]), m(3.1,'#e4e4df','#b9b8b2',...F.gate,[-843.8,-2801.7],[-844,-2798.2])],
  // 576346718851932: sân mở tới góc phố, không có tường ngang vỉa hè.
  clear: [[-844,-2808,-831,-2815,-817,-2814,-821,-2782,-844,-2784]],
};
