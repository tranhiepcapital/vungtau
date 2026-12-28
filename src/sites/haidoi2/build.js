// Cream arch, blue boards, red flag, white gatehouse. Rear rooms and depth estimated.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, pane, sign, slab, arch, quad, cyl } = front(kit);
  const blue='#25608a', gold='#f6d26e', cream='#f3eee0';
  box(-4.4,4.4,-1,4.22,-12,-5,cream);
  box(-4.4,4.4,-1,4.42,-5,-4,ink);
  slab([[-2.36,0],...arch(-.45,3.8,2.62,1.24),[1.45,0]],-.41,-.38,'#232931');
  slab([[-4.4,-1],[-2.37,-1],...arch(-.45,3.84,2.65,1.26),[1.47,-1],[4.4,-1],[4.4,4.78],[-4.4,4.78]],-4,0,white);
  for(let x=-2.3;x<1.46;x+=.18) box(x,x+.05,0,2.86,-.29,-.19,'#4b5158');
  for(const y of [.24,2.14]) box(-2.35,1.47,y,y+.1,-.3,-.17,'#4b5158');
  for(const x of [-2.67,1.77]) {
    box(x-.25,x+.25,0,4,-.06,.13,cream);
    box(x-.32,x+.32,0,.76,-.04,.2,ink);
  }
  pane(2.29,4.14,1.03,1.71,.04,.4);
  box(-4.55,4.55,4.71,4.94,-4,.34,cream);
  box(-3.26,2.4,4.93,7.14,-.28,.1,blue);
  sign('HẢI ĐỘI 2 BIÊN PHÒNG',-3.47,2.55,3.98,.82,.18,blue,gold);
  for(const y of [5.28,6.82]) box(-3.26,2.4,y,y+.04,.1,.14,gold);
  cyl(-.45,6.95,9.97,-.21,.044,.039,6,ink);
  quad([-.46,8.66,-.19],[1.21,8.51,-.43],[1.14,9.73,-.54],[-.46,9.95,-.19],'#c63437',{kind:'cut'});
  return root;
};
