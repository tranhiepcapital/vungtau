import { frontage, rect } from '../frontPlan.js';
// Outline from the map (way of 62.7 m). Local x runs north along Lê Lợi; the paved court lies before the shops.
const site = frontage('Vũng Tàu Center', [-847.19,-2739.0], 8, [-823.6,-2752], [
  [rect(-32.5,32,-38,-.1),62.7,'#e9d6a6','#d9d3c4'],
], [rect(-42,40,-38,14.5)], 9);
site.r = 90; site.off = [70,14,30]; site.reach = 900;
// 1193858985757818, 1421125432461363. Các bồn trên sân lát.
site.garden = [21, -3, -23].map(x => [x,11.2,.79,null,'sao']);
export default site;
