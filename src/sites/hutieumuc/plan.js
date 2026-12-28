import { lot } from '../halong/lot.js';
import { rect } from '../frontPlan.js';

const tower = Array.from({length:12}, (_,i) => {
  const a = i*Math.PI/6;
  return [-2+8.5*Math.sin(a), -12+8.5*Math.cos(a)];
});
const site = lot('Hủ Tiếu Mực',736,13,[
  [tower,11.6,'#ede7df'],
  [rect(6.6,25,-19,-1),4.1,'#847767'],
], [rect(-20,26,-32,1)],6);
site.garden = [8,13,18].map((x,i) => [x,1.25,1.14+.18*(i%2),null,'codau']);
site.up = 17;
export default site;
