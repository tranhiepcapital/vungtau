import { frontage, rect } from '../frontPlan.js';
const site = frontage('Petrolimex đường 3 Tháng 2', [4822.7,-5005.45], 50.4, [4829.7,-4994.8], [
  [rect(-5.3,7,-21.5,-14.8), 5, '#efe6d2', '#d8d2c4'],
  [rect(-19,-9.4,-24,-14.5), 3.6, '#e9e2d2', '#b9552f'],
], [rect(-20,12,-22,9)], 4);
const { at: [x,z], turn } = site;
site.far = [{ x: x-7.4*Math.sin(turn), z: z-7.4*Math.cos(turn), turn: -turn, w: 18.7, d: 14.8, y: 5.2, h: 1.2, wall: '#1f63b5', roof: '#c9d2d8' }];
site.garden = [[-10.5,-9,.5,null,'su'],[-13.5,-10.5,.6,null,'su'],[-17,-11,.55,null,'su']];
export default site;
