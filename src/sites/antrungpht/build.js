// 689797274044241. Ước lượng chiều cao rào trắng và khung biển, bỏ quảng cáo trên rào.
import { street } from '../streetfront.js';
export default kit => {
  const { box, panel, text, plan, local, pack } = street(kit);
  for (const { ring, h, wall } of kit.site.houses) {
    const outline = [];
    for (let i = 0; i < ring.length; i += 2) outline.push(local([ring[i], ring[i + 1]]));
    plan(outline, -.4, h, wall);
  }
  const red = '#ac2835', on = '#faf9f5';
  for (const x of [-2.15, 4.77]) box(x, x + .09, 2.34, 3.28, -1.95, -1.84, '#686668');
  box(-2.3, 5, 3.18, 5.22, -1.97, -1.8, red);
  panel(-2.24, 4.94, 3.42, 5.16, -1.78, on);
  text('THIẾT KẾ THI CÔNG TRỌN GÓI', 1.35, 4.59, -1.76, 6.85, .53, '#394555', { on });
  text('antrung.vn', 1.35, 3.43, -1.76, 6.8, 1.16, red, { on });
  return pack();
};
