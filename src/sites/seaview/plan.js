import { frontage, rect } from '../frontPlan.js';
// Corner of 3 Tháng 2 and Nguyễn Hữu Cảnh. Local x runs along the restaurant front; the pink tower, the DIC stone, the screen and the wavy wall of the Gateway are in world metres.
const site = frontage('Seaview, góc Nguyễn Hữu Cảnh', [3346.8,-4325.3], 50, [3334,-4303], [
  [rect(-3.4,21,-13,0), 4, '#8a5a40', '#7c8389'], [rect(-3.4,-.6,-12,1.4), 3.4, '#9a4a35', '#a8452f'],
], [rect(-9,21.4,-14,6.5)], 6);
// tower block: centre, half sizes and the direction of its front
export const TOWER = [3347,-4397,19,17,.503], H = 55;
const [x,z,a,b,t] = TOWER, c = Math.cos(t), s = Math.sin(t);
site.houses.push({ ring: [[-a,-b],[a,-b],[a,b],[-a,b]].flatMap(([u,v]) => [x+c*u+s*v, z-s*u+c*v]), h: H, wall: '#ecd9d8', roof: '#d1566a' });
// foot of the wavy wall: beside the lane, 8.2 m from its middle
export const WAVE = [[3189,-4163.8],[3257.4,-4234.5],[3299.6,-4278.6]];
site.clear.push([3322,-4337,3334,-4337,3334,-4348,3322,-4348],[3340,-4309,3352,-4319,3347,-4325,3334,-4314],[3189,-4163.8,3300.5,-4279.4,3297,-4283,3185.5,-4167.4],[3303.5,-4299.5,3311,-4299.5,3311,-4291.5,3303.5,-4291.5]);
Object.assign(site,{ up: 14, r: 62, chunk: 2000, reach: 900 });
site.garden = [[5,1.7,.5,null],[9.5,1.8,.45,null],[14.2,1.7,.55,null],[18.5,1.8,.5,null]];
export default site;
