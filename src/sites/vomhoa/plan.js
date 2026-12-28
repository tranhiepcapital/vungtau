import { frontage, rect } from '../frontPlan.js';
const p = frontage('Vòm hoa Trần Hưng Đạo', [-573.8,-543.2], 69.8, [-568,-520], [[rect(-6.4,6.4,-.5,.5), 8.4, '#e8edf0']], [rect(-7.2,-6.1,-.7,.7), rect(6.1,7.2,-.7,.7)], 6);
export default { ...p, houses: [], up: 10, far: [{ x: -573.8, z: -543.2, turn: -p.turn, w: 13, d: .4, y: 6.2, h: 1.8, wall: '#d9dfe0' }] };
