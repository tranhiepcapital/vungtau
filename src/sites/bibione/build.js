// Curved red fascia, gold reveals, shutters, open counter and projecting lights.
// Estimated roof behind the parapet and exact bend of the two returns.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, at, box, panel, plan, beam, sign, slab } = front(kit);
  const red = '#ab112a', gold = '#d29949', pink = '#b53069';
  const edge = [[-13.8,-9],[-10,-4],[-7,-1],[-3,0],[3,0],[6,-.65],[8,-1.9],[9.4,-3.7],[10,-6],[10,-13]];
  plan([...edge,[10,-16.6],[-10,-16.6],[-10,-11.6],[-13.8,-11.6]],-.5,5.65,red);
  box(-6,6,5.65,6.25,-12,-5,'#bc7059');
  for (let i=1;i<edge.length;i++) {
    const [a,b] = edge[i-1], [c,d] = edge[i], w = Math.hypot(c-a,d-b);
    at(a,0,b,Math.atan2(b-d,c-a),() => {
      box(-.04,w+.04,5.54,5.72,0,.17,gold);
      panel(.03,w-.03,.12,3.07,.025,i===4 ? '#352d32' : '#b1a6ac',{glow:.17});
      if (i===4) {
        box(.4,w-.4,-.1,.91,.03,.44,white);
        box(.3,w-.3,.91,1,.03,.5,ink);
        for (const s of [-1,1]) {
          const x = s<0 ? w : 0;
          slab([[x,0],[x+s*.88,0],[x+s*.44,1.1],[x+s*.39,2.53],[x+s*.85,3],[x,3]],.04,.32,red);
        }
        sign('SUPER BIBIONE',.26,w-.26,3.56,1,.04,red);
      } else {
        box(.03,w-.03,.1,.72,.03,.08,'#ddd8d2');
        for (let j=.8;j<3;j+=.13) panel(.04,w-.04,j,j+.02,.05,'#918895');
        if (i===1 || i===6) sign('BIBIONE',.05,w-.05,3.83,.83,.05,red);
      }
      box(-.1,.14,-.2,5.52,0,.26,red);
      box(.14,.18,0,5.26,.02,.09,gold);
      box(.13,w,5.21,5.26,.01,.08,gold);
      box(.2,w-.12,2.65,3.07,.1,.38,pink);
      for (let x=.6;x<w;x+=1.24) {
        beam([x,5.65,0],[x,6.29,.82],.035,.035,ink);
        box(x-.13,x+.13,6.22,6.32,.69,.95,ink);
        box(x-.11,x+.11,6.19,6.22,.7,.92,white,{glow:1});
      }
    });
  }
  // The adjoining gable (541020232089595) also carries a misplaced Bibione front on the cross street.
  box(-18,-10.3,-.5,4.45,-16,-11.8,white);
  slab([[-18,4.45],[-14,5.8],[-10.3,4.45]],-16,-11.8,"#b26a52");
  panel(-17.8,-14,.05,2.8,-11.77,ink,{glow:.25});
  box(-18,-14,2.7,2.87,-11.8,-11,"#cec8bb");
  return root;
};
