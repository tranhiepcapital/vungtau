import { frontage } from '../tranphu.js';
// S380 và S381 hai bên hẻm nhỏ. Mép đông dừng trước hẻm nối Trần Phú.
export const shops = [
  [-8.6,-5,11,12,'#ead7ad',-.8],
  [-5,1.5,8,15,'#fafaf7',0],
  [1.5,4.5,8,9,'#e1e2dd',-.4],
  [4.5,9,8,9,'#d6e3df',0],
];
export default frontage('Hồng Nhung Trần Phú',[-911.4,-3745],-.14,[-909,-3737],shops,{chunk:5000});
