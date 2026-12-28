// Cổng xanh, mái đỏ, nhà ba tầng và phù điêu tròn. Không đọc rõ chữ.
// Ước lượng chiều sâu sân, phía sau, nhịp cửa và chiều cao tường.
import { front, white } from '../front.js';
import { rect } from '../frontPlan.js';

export default kit => {
  const { root, box, pane, slab, ball, rail, stop, drape, post } = front(kit);
  const blue = '#78bfe3', red = '#92273b', trim = '#b2cddc';
  drape(rect(-15,15,0,14), .09, '#c8bcb0');
  box(-15,15,-1,10.8,-20,0,'#e6e8ea');
  for (const y of [0,3.6,7.2]) {
    for (const x of [-12,-8,-4,0,4,8,12]) pane(x-1.1,x+1.1,y+.72,2.15,.03,.2);
    box(-15.25,15.25,y+3.34,y+3.6,-.1,.65,trim);
    box(-3.6,3.6,y+3.3,y+3.6,0,2,white);
    if (y) rail(-3,3,y,1.85,.85,white);
  }
  for (const x of [-3,3]) box(x-.29,x+.29,-.2,11,1.2,1.8,white);
  slab([[-4,10.8],[0,13],[4,10.8]],0,2,white);
  ball(0,11.65,2.02,.61,.61,.07,'#ce9636');
  ball(0,11.65,2.08,.48,.48,.06,'#b12b28');
  box(-8,-4,-.5,3,10,13,white);
  slab([[-8.3,3],[-6,3.8],[-3.7,3]],9.8,13.2,'#ae6051');
  pane(-7,-5,1,1.45,13.02);
  for (const [l,r] of [[-15,-3],[3,15]]) {
    stop(l,13.5,r,13.5,r,14,l,14);
    box(l,r,-.6,.45,13.6,13.95,blue);
    rail(l,r,.45,13.8,1.85,white);
    box(l,r,2.3,2.48,13.6,14,blue);
    for (let x=l;x<=r;x+=4) box(x-.19,x+.19,0,2.65,13.5,14,blue);
  }
  for (const x of [-3,3]) box(x-.32,x+.32,0,4,13.4,14.1,blue);
  box(-3.5,3.5,3.47,4.46,13.2,14.3,red);
  box(-3.7,3.7,4.46,4.63,13,14.5,'#6c2833');
  for (const [x,z] of kit.site.garden) post(x,z,.22);
  return root;
};
