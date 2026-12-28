// Narrow five-bay stack above lobby, alternating white eyebrows and brown reveals.
// Estimated room depths, rear stair and low shop returns on the same mapped parcel.
import { logoBoard } from '../logo.js';
import { front, white, ink } from '../front.js';

export const logos = ['winmart-word-c'];
export default kit => {
  const { root, box, pane, panel, sign, rail, at } = front(kit);
  const cocoa='#62444a', cream='#ebe6df', gold='#eaca6c';
  box(-2.8,2.8,-.8,19.58,-5.6,-.45,cream);
  box(-9.85,-2.8,-.85,4.28,-5.6,-.45,white);
  box(2.8,5.1,-.85,4.22,-23.9,-.5,cream);
  pane(-2.56,2.56,.18,3.18,-.39,.7);
  pane(-9.76,-3,.21,3.18,-.4,.55);
  logoBoard({ panel },kit,'winmart-word-c','WIN',-9.6,-3.2,3.25,1.01,-.36,white,'#ae2636',[.9,.76]);
  for(const x of [-9.66,-8.52,-7.38,-6.24,-5.1,-3.96]) {
    box(x,x+.11,.08,3.18,-.39,-.23,cream);
    for(const y of [.67,1.05,1.42]) panel(x+.12,x+1.1,y,y+.23,-.32,y===1.05?'#a3312d':'#cf9e56',{glow:.58});
  }
  for(const x of [-2.43,2.43]) box(x-.14,x+.14,-.2,3.4,-.4,-.04,cocoa);
  for(let i=0;i<3;i++) box(-2.32,2.32,.02,.17+i*.14,-.42,.54-i*.26,'#887b6c');
  panel(2.94,4.91,.1,3.46,-.44,ink);
  box(-3,3,3.31,4.17,-.46,.83,cocoa);
  sign('KYO HOTEL',-2.22,2.22,3.39,.72,.87,cocoa,gold);
  for(let i=0;i<5;i++) {
    const y=4.2+3.07*i;
    box(-2.58,2.58,y,y+2.7,-.45,-.29,cocoa);
    pane(-1.64,2.17,y+.36,2.09,-.23,i%3 ? .23:.6);
    box(-2.86,2.86,y+2.65,y+3.07,-.5,.57,white);
    box(-2.73,-2.5,y,y+2.74,-.34,.42,white);
    rail(-2.42,-1.62,y,.25,.97,ink);
    at(2.8,0,-3.22,Math.PI/2,()=>pane(-1,1,y+.55,1.98,.04));
  }
  box(-2.7,2.7,19.58,21.39,-3.1,.57,cocoa);
  sign('KYO HOTEL',-2.64,2.64,19.7,1.34,.62,cocoa,gold);
  box(-2.84,2.84,21.39,21.54,-3.21,.71,ink);
  return root;
};
