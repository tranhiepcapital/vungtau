// 1343274063435119, 1234683631479698. Biển dọc bên hẻm, chân đá đen, ban công. Tầng trên ước lượng.
import { street } from '../streetfront.js';
export default kit => {
  const { post, box, panel, text, at, pack } = street(kit);
  const cream = '#ede4d6', ink = '#182943';
  box(-1.67, 1.67, -.4, 11, -5.58, 0, cream);
  panel(-1.58, 1.25, 0, 3.4, .02, '#3a3837');
  at(1.69, 0, 0, Math.PI / 2, () => {
    panel(0, 5.56, 0, 1.15, 0, '#403c39');
    panel(.18, 2.85, 1.16, 3.29, 0, '#696260');
  });
  // 1343274063435119. Bảng xanh trắng trên nền đá, quay về xe từ phía đông.
  at(1.96, 0, .22, 1.35, () => {
    box(-1.18, 1.18, 2.92, 5.65, -.12, 0, '#faf9f3');
    text('BÌNH MINH', 0, 4.52, .02, 2.3, .97, '#184da4', { on: '#faf9f3' });
    panel(-1.18, 1.18, 4.14, 4.44, .02, '#1e50a2');
    text('NHÀ HÀNG', 0, 2.94, .02, 2.34, 1.18, '#eac84f', { on: '#17262c' });
  });
  // Biển dọc đỏ cam của đại lý két sắt, bỏ phần chữ nhỏ.
  for (const y of [3.6, 6]) box(-2.05, -1.96, y, y + .07, -.35, 2.1, ink, { fine: true });
  at(-1.96, 0, 2.12, 1.31, () => {
    box(-.61, .61, 3.47, 6.15, -.09, 0, '#ba3826');
    panel(-.52, .52, 3.86, 5.98, .015, '#ec8e35');
    panel(-.32, .39, 4.05, 4.94, .03, '#393638');
    panel(-.25, .32, 4.12, 4.85, .045, '#59524c', { fine: true });
    text('TỔNG ĐẠI LÝ', 0, 3.48, .02, 1.2, .37, '#a43123', { on: '#fff5e5' });
  });
  for (const y of [3.45, 6.95]) {
    panel(-1.41, 1.41, y, y + 2.8, .04, '#505659');
    box(-1.67, 1.67, y, y + .18, 0, .83, cream);
    box(-1.65, 1.65, y + 1, y + 1.07, .77, .83, '#323236');
    for (let i = -5; i <= 5; i++) box(i * .31, i * .31 + .04, y + .18, y + 1, .77, .81, '#323236', { fine: true });
  }
  text('Tower', 1.06, 2.47, .1, 1.09, .81, '#eeeeea', { on: ink });
  // Biển nhô vuông góc trước tiệm két sắt bên cạnh.
  box(-3.39, -3.29, 3.83, 3.91, -.32, 1.25, ink);
  at(-3.34, 0, 1.22, Math.PI / 2, () => {
    box(-.52, .52, 2.55, 3.97, -.09, 0, '#204886');
    text(['KÉT', 'SẮT'], 0, 2.62, .02, .98, 1.17, '#fff6ee', { on: '#204886' });
  });
  // Biển hẻm nhìn từ hướng xe chạy, sát góc nhà.
  at(1.94, 0, 1.98, 1.38, () => {
    box(.31, .39, -.2, 2.85, -.1, -.02, '#81ada9');
    box(-.52, .52, 2.29, 2.81, -.04, .02, '#e0e4de');
    text('HẺM 75', 0, 2.32, .035, .97, .46, '#f6f7ef', { on: '#325784' });
    post(.35, -.06, .05);
  });
  for (const [x, z] of kit.site.garden) post(x, z, .21);
  return pack();
};
