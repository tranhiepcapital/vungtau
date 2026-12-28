import { frontage, rect, spots } from '../frontPlan.js';
// gốc: giữa mép mái phía nam; ra đường là +z
const site = frontage('Petrolimex Hoàng Hoa Thám', [-460.5, -472.1], 105.7, [-464, -448], [
  [rect(-4.6, 4.8, -21.5, -14.2), 4.2, '#efeeea', '#d8d6d0'],
], [rect(-5.6, 5, -21.5, 1)], 5);
const { at: [x, z], turn } = site, c = Math.cos(turn), s = Math.sin(turn), P = (a, b) => [x + c * a + s * b, z - s * a + c * b];
site.clear.push(...spots([-468.2, -455.4], [-465.5, -453.6], [-457.4, -448.1], [-468.2, -467.5], [-470.9, -466.2], [-475.5, -464.0], [-452.9, -449.7], [-453.4, -447.9], [-454.0, -444.8])); site.paved = [site.paved[0]];
const m = P(0, -5.9); site.far = [{ x: m[0], z: m[1], turn: -turn, w: 9.6, d: 11.8, y: 5.4, h: 1.5, wall: '#eef0f0', roof: '#c9d2d8' }]; site.reach = 150; site.lightReach = 110;
site.by = 'acbhht';
export default site;
