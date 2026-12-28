import { frontage, rect } from '../frontPlan.js';
const site = frontage('Quán 83 Lê Lợi',[-899.8,-2208],6,[-887,-2229],[
  [rect(-3,4,-6,0),8.6,'#c9cbcb','#999693'],
], [rect(-3,4,-6,3)]);
site.by = 'vcbleloi';
// 1365769201174625. Thân dầu sát đầu hiên, tránh trục nhìn vào bảng.
site.clear.push([-898,-2213,-896,-2213,-896,-2211,-898,-2211]);
site.garden = [[-3.6,1.5,1.02,null,'dau']];
export default site;
