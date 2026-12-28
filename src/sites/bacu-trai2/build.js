// Seen: order, colours, boards, storeys, the roof letters and the big glasses of Salem, the ribbed box of DOJI. Guessed: depth, rears, goods; the pictures of children on the yellow board are plain shapes.
import { row } from '../bacufront.js';
import shops from './shops.js';
export const logos = ['doji-full-w', 'skechers-word-w'];
// 1381034246389424. Vạch qua đường và hai đĩa cấm, không chép ký hiệu mờ.
export default kit => {
  const T = row(kit, shops), { drape, at, cyl, V, tris } = T;
  for (let i = -5; i <= 5; i++) {
    const z = 8.8 + i * .95;
    drape([[2,z-.23],[5,z-.23],[5,z+.23],[2,z+.23]], .036, '#dfded4');
  }
  at(5.6, T.land(5.6, 16), 16, -Math.PI/2, () => {
    cyl(0, -.2, 3.98, 0, .05, .05, 6, '#dcdcd7');
    for (let y = .3; y < 2.5; y += .52) cyl(0, y, y+.26, 0, .055, .055, 6, '#b53731', { fine: true });
    for (const y of [3, 3.84]) {
      for (const [r,z,c] of [[.38,.07,'#ba3630'],[.3,.08,y===3 ? '#215097' : '#eae9de']]) {
        const points = [], edge = i => V(r*Math.cos(i*Math.PI/8), y+r*Math.sin(i*Math.PI/8), z);
        for (let i=0; i<16; i++) points.push(V(0,y,z), edge(i), edge(i+1));
        tris(points,c);
      }
      T.quad([-.26,y+.2,.09], [.2,y-.26,.09], [.26,y-.2,.09], [-.2,y+.26,.09], '#ba3630');
    }
  });
  return T.pack();
};
