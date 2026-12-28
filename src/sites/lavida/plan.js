import { frontage } from '../frontPlan.js';
// Hoarding of La Vida Residences: the gate stands 14 m from the middle of the side lane, the white sheets left and right of it only 7 m.
const site = frontage('La Vida Residences', [7824.1,-6966.4], 42, [7834.5,-6957], [], [[[-90,-9],[54,-2],[54,6],[40,9],[20,10.6],[-22,8.4],[-53,4.6],[-90,1]]], 5);
Object.assign(site,{ up: 13, r: 90, chunk: 400, paved: [] });
export default site;
