// 3791155031133777. Biển cảnh báo điện, không đọc chắc trị số phía dưới.
import { tools } from '../nhathovungtau/build.js';
export default kit => {
  const T = tools(kit,kit.site.turn);
  for (let i=-1;i<10;i++) T.box(-.045,.045,i*.31,(i+1)*.31,-.045,.045,i%2 ? '#f6f1df' : '#b82928');
  T.post(0,0,.09);
  T.box(-.34,.34,1.89,2.68,.05,.085,'#14628c');
  T.panel(-.34,.34,1.89,2.68,.09,'#ffffff',{cell:kit.paint(144,160,g => {
    g.fillStyle='#14628c'; g.fillRect(-3,-3,150,166);
    g.fillStyle='#ffffff'; g.textAlign='center'; g.font='bold 21px Arial';
    g.fillText('CHIỀU CAO',72,48,133); g.fillText('AN TOÀN',72,81,133);
  })});
  for (const [r,z,color] of [[.48,.06,'#b82928'],[.37,.07,'#f6cf3b']])
    T.tris([T.V(-r,3.06-r*.58,z),T.V(r,3.06-r*.58,z),T.V(0,3.06+r*1.16,z)],color);
  T.beam([.04,3.31,.09],[-.055,3.09,.09],.032,.032,'#252421');
  T.beam([-.055,3.09,.09],[.04,3.11,.09],.032,.032,'#252421');
  T.beam([.04,3.11,.09],[-.04,2.94,.09],.032,.032,'#252421');
  return T.root;
};
