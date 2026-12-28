// 1493472024695939 (ki-ốt), 1233941884535198, 1767122907451864,
// 8419226048205232 (đèn). Chiều cao và khoảng lùi ước từ ảnh.
// Màn hình để tối, không chép quảng cáo.
import { tools } from '../nhathovungtau/build.js';
import { booth, boothTurn } from './plan.js';
import { spot } from './fronts-plan.js';

export function shore(kit) {
  const { root, at, box, cyl, panel, post, stop, tris, V } = tools(kit);
  const [X, Z] = kit.site.at, fine = { fine: true }, iron = '#333b42';
  function place([x, z], turn, draw) {
    at(x - X, kit.land(x - X, z - Z), z - Z, turn, draw);
  }
  place([-1022, -990], .61, () => {
    cyl(0, -.35, 4.9, 0, .35, .29, 8, '#497887');
    cyl(0, 0, .65, 0, .49, .49, 8, iron, fine);
    post(0, 0, .45);
    box(-2.45, 2.45, 4.8, 8.8, -.23, .23, '#858c94');
    panel(-2.27, 2.27, 4.98, 8.62, .24, '#35373e');
    for (const x of [-2, -1, 0, 1, 2]) box(x-.04, x+.04, 5, 8.6, -.32, -.23, iron, fine);
  });
  for (const p of [[-1017,-987], ...[590, 620, 665, 688].map(s => spot(s, -11))]) {
    place(p, 2.24, () => {
      post(0, 0, .19);
      cyl(0, -.3, 13, 0, .16, .075, 6, iron, { open: true });
      cyl(0, 0, .8, 0, .24, .19, 6, iron, fine);
      for (const y of [11.6, 12.45]) {
        box(-1, 1, y-.06, y+.06, -.06, .06, iron);
        for (const x of [-.8, 0, .8]) {
          box(x-.2, x+.2, y, y+.29, -.22, .12, '#232832');
          panel(x-.17, x+.17, y+.04, y+.25, .125, '#bcc2c1', fine);
        }
      }
    });
  }
  place(booth, boothTurn, () => {
    stop(-.93,-.93,.93,-.93,.93,.93,-.93,.93);
    box(-.93,.93,-.3,2.75,-.93,.93,'#995e39');
    for (let i = 0; i < 4; i++) at(0, 0, 0, i * Math.PI/2, () => {
      panel(-.72,.72,.26,2.44,.94,'#b77c50');
      for (let j = 1; j < 15; j++) {
        const y = .26 + j*.145;
        panel(-.72,.72,y,y+.018,.946,'#714529',fine);
      }
      box(-1.25,1.25,2.65,2.83,1.04,1.25,'#663d29');
      tris([V(-1.25,2.83,1.25), V(1.25,2.83,1.25), V(0,3.48,0)], '#584c44');
    });
  });
  return root;
}
