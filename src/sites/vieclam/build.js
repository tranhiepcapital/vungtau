// Pink stone portal, flag, rounded window bay and dark grille to the right.
// Estimated stair depth, side and rear offices.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, plan, quad, rail, pane, panel, sign, cyl, stop, drape } = front(kit);
  const pink='#bc819b', stone='#baaead', mint='#6baeb5';
  box(-8.55,5,-1,11.5,-19.8,-4,white);
  box(-3,5,-1,10.7,-26.9,-19.8,'#dee1df');
  const edge=Array.from({length:9},(_,i)=>[-5.4-3.1*Math.cos(i*Math.PI/16),-4+3.1*Math.sin(i*Math.PI/16)]);
  edge.push([3,-.9],[3,-4]);
  plan(edge,4.17,11.37,'#dededf');
  plan(edge,11.37,11.73,white);
  for(const y of [4.88,8.31]) {
    for(let j=1;j<edge.length-1;j++) {
      const [x,z]=edge[j-1],[u,v]=edge[j];
      quad([x-.025,y,z+.04],[u-.025,y,v+.04],[u-.025,y+2.52,v+.04],[x-.025,y+2.52,z+.04],j%3?mint:'#52747d',{glow:.36});
      box(x-.045,x+.045,y-.13,y+2.58,z-.09,z+.16,white);
    }
    for(let x=-5.4;x<3;x+=.7) box(x-.05,x+.05,y-.14,y+2.66,-.92,-.6,white);
    box(-5.4,3,y+1.86,y+1.95,-.86,-.68,white);
  }
  box(3,5,-1,11.52,-4,-.9,white);
  panel(3.26,4.76,1,10.86,-.87,ink);
  for(let y=1;y<10.87;y+=kit.small?.21:.11) panel(3.26,4.76,y,y+.042,-.84,'#ababac');
  pane(-7,2.98,.7,3.3,-3.94);
  drape([[-8.5,-4],[5,-4],[5,1.4],[-8.5,1.4]],.16,stone);
  for(const x of [-5.72,3.58]) {
    box(x-.5,x+.5,-.6,4.33,.2,1.12,stone);
    panel(x-.42,x+.42,0,4.36,1.15,pink);
  }
  box(-6.22,4.08,3.58,4.54,.21,1.13,pink);
  sign('SÀN GIAO DỊCH VIỆC LÀM TỈNH BÀ RỊA - VŨNG TÀU',-6.14,4,3.7,.71,1.17,pink);
  rail(-5.24,3.12,.06,.56,2.98,'#807779');
  stop(-6.22,.2,4.08,.2,4.08,1.14,-6.22,1.14);
  for(const [l,r] of [[-9,-6.22],[4.08,7]]) {
    box(l,r,-1,2.7,.24,.59,stone);
    panel(l+.14,r-.14,.6,2.4,.61,'#e7cb53');
    stop(l,.24,r,.24,r,.59,l,.59);
  }
  cyl(-1,4.5,6.71,.59,.046,.046,6,ink);
  quad([-1,5.5,.6],[-.43,5,.98],[-.38,6.07,1],[-1,6.6,.6],'#c02429',{kind:'cut'});
  return root;
};
