import { frontage, rect, spots } from '../frontPlan.js';
// Dãy quán góc Trương Công Định, Hoàng Hoa Thám tới ngõ Xóm Lưới. x = mét dọc mặt tiền, người nhìn từ đường: trái là phía Xóm Lưới.
// Đường mặt tiền dựng lại từ 6 ảnh toàn cảnh; khối nhà cũ của bản đồ chìa ra vỉa hè hơn 5 m nên bỏ.
const site = { ...frontage('Lẩu cá đuối Ốc 34, Thiên Tân Hotel', [-671.1, -572.15], -50.7, [-664, -583], [
  [[[13.9, -7], [28.1, -7], [25.5, 0], [13.9, 0]], 6.8, '#26272a', '#1d1e20'], [rect(3.8, 13.8, -8, -.5), 4.6, '#222326', '#4b5355'],
  [rect(-10.9, 3.1, -12, 0), 4.6, '#26272a', '#5f7a6c'], [rect(-17.9, -11, -14, -.6), 4.2, '#dfe5e6', '#b9c0c2'],
], [rect(-18, 25.4, -8, 3), [[-18, -14], [-7, -14], [-7, -8], [-18, -8]]], 4), by: 'xomluoi', reach: 260, lightReach: 150, chunk: 500 };
site.clear.push(...spots([-691.7, -588.1], [-687.5, -589.95], [-685.5, -591.05]));      // góc trống trong ảnh 546563714674454
export default site;
