// 2252664618440129, 879344144180765. Tháp tròn hồng, kính xanh, ban công ngang.
// Ước lượng bán kính, chiều sâu và mặt khuất. Không gán tên khách sạn.
import { front } from '../front.js';
import { ring } from './plan.js';
export default kit => {
  const T = front(kit), [X, Z] = kit.site.at;
  const p = Array.from({ length: ring.length / 2 }, (_, i) => [ring[2*i] - X, ring[2*i+1] - Z]);
  T.plan(p, -1, 34.6, '#cdbfc1');
  // Hai mặt quay ra giao lộ.
  for (const [a,b] of [[p[9],p[8]], [p[8],p[7]]]) {
    const w = Math.hypot(b[0]-a[0], b[1]-a[1]);
    T.at(a[0], 0, a[1], Math.atan2(a[1]-b[1], b[0]-a[0]), () => {
      for (let y = 4; y < 33; y += 3.3) {
        T.panel(1, w-1, y+.7, y+2.6, .05, '#a99a9e');
        T.panel(1.2, 5, y+.7, y+2.6, .09, '#4f9ad0');
        T.box(0, w, y, y+.7, 0, 1.1, '#ece6e4');
        T.panel(1, w-1, y+2.65, y+3.25, .08, '#cfbfc0');
      }
    });
  }
  // Mặt nhìn sang Melody, 2040975286330466: dải cửa sổ xanh, gờ trắng từng tầng.
  for (const [a,b] of [[p[0],p[9]], [p[1],p[0]], [p[2],p[1]]]) {
    const w = Math.hypot(b[0]-a[0], b[1]-a[1]);
    T.at(a[0], 0, a[1], Math.atan2(a[1]-b[1], b[0]-a[0]), () => {
      for (let y = 4; y < 33; y += 3.3) { T.panel(0, w, y, y+.45, .06, '#ece6e4'); for (const x of w > 10 ? [w*.18, w*.55] : [w*.3]) T.panel(x, x+2.6, y+1, y+2.6, .07, '#4f9ad0'); }
    });
  }
  const [x,z] = p[9];
  T.cyl(x, 0, 36, z, 4, 4, 16, '#d2c3c4');
  T.cyl(x, 36, 36.7, z, 4.6, 4.6, 16, '#a8444c');
  T.cyl(x, 35, 35.5, z, 4.3, 4.3, 16, '#f2dad1');
  return T.root;
};
