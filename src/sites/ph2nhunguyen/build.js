// 660761673656626. Chữ nổi vàng trên nền sáng, cổng xếp và cửa hẹp bên phải.
import { street } from '../streetfront.js';
export default kit => {
  const { post, box, panel, at, text, pack } = street(kit);
  const on = '#e6e4e1';
  box(-1.3, 1.3, -.4, 7.6, -9.9, 0, '#e9e6df');
  panel(-1.18, .78, 0, 2.85, .02, '#55504d');
  for (let i = 0; i < 15; i++) {
    const x = -1.16 + i * .13;
    panel(x, x + .044, 0, 2.85, .04, '#89827a', { fine: true });
  }
  panel(.91, 1.23, 0, 2.85, .03, '#eceae4');
  panel(-1.12, 1.14, 4.4, 6.97, .03, '#374247');
  // 660761673656626. Mép trái nhô trên mái hiên, mép phải sát trụ cửa.
  box(-1.29, 1.29, 2.8, 2.94, 0, 1.8, on);
  at(0, 0, 1.03, .53, () => {
    box(-1.45, 1.45, 2.91, 5.22, -.12, 0, on);
    text('NHƯ NGUYỄN', 0, 4.03, .025, 2.86, 1.12, '#bd912d', { on });
    text(['PHUN XĂM PHONG THỦY', 'MAKEUP - NAIL - NỐI MI'], 0, 3, .025, 2.78, .95, '#39343a', { on });
  });
  for (const [x, z] of kit.site.garden) post(x, z, .21);
  return pack();
};
