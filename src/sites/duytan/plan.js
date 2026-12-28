import { frontage, rect } from '../frontPlan.js';
// Local x runs north along Lê Lợi, x = 1500 - (metres along the street); the school gate stands at x -41 .. -33.
const site = frontage('Trường THCS Duy Tân', [-874.9,-2422.58], 6.7, [-871.2,-2395], [
  [rect(-51.5,-41.6,-4,3.4), 3.9, '#eceff0', '#c98b5a'],
  [rect(70,94,-16,-2.5), 8.4, '#7cb5b2', '#8a8f8c'],
  [rect(-134,-124,-5.5,.6), 4.6, '#e8cf8d', '#4b4a48'],
], [rect(61,112,-16,2), rect(112,166,-1.6,2.4), rect(-62,26,-2,3.6), rect(-150,-62,-3,2.6)], 4);
site.chunk = 600; site.r = 60; site.off = [22,9,44];
site.garden = [[20,-4],[8,-5],[-6,-4],[-20,-5.5],[-70,-3.5],[-82,-4],[-95,-3.5],[120,-4],[134,-4.5],[148,-4],[158,-4.5]].map(([x,z],i) => [x,z,.95+(i*3%4)*.08,null,'phuong']);
export default site;
