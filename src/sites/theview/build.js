// Deep arched porch, paired towers, peach arches, open roof frame, stone and balusters.
// Estimated terrace levels against the sloping terrain, upper works and back wing.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, beam, arch, slab, pane, sign, stop, pic, rail, turned } = front(kit);
  const peach = '#df9478', ivory = '#e8e5df', stone = pic.stone([232,231,230],18,'#d4d3d1');
  box(.3,16,-2,12,-34.8,-14.5,ivory);
  box(-16.8,16.9,-6,6.9,-14.5,-4,white);
  box(-16.8,16.9,-6,2.7,-4,-1,ivory);
  box(-16.8,16.9,6.9,7.16,-14.5,-3.6,white);
  for (let x=-15;x<2;x+=3.65) {
    slab([[x-1,2.7],...arch(x,2,5.6,.96),[x+1,2.7]],-4,-3.78,peach);
    slab([[x-.87,2.7],...arch(x,1.74,5.6,.84),[x+.87,2.7]],-3.78,-3.72,'#555361',{glow:.4});
    box(x-.05,x+.05,2.7,5.65,-3.72,-3.62,white);
  }
  for (const x of [-16,-11,-6,-1,3]) {
    box(x-.09,x+.09,7.1,11.8,-5,-4.8,white);
    beam([x,7.2,-5],[x,11.7,-7],.12,.12,white);
    box(x-.1,x+.1,11.6,11.84,-14,-4.5,ivory);
  }
  box(-16.3,3.5,11.5,11.9,-5,-4.6,'#c9ac91');
  box(-2,3,7.1,9.9,-12,-6,peach);
  panel(-1.8,2.8,7.3,9.5,-5.97,ink,{glow:.2});
  // Recessed arch and open loggia with a triangular pediment.
  box(3,16.9,6.9,12,-14.5,-4,white);
  for (const x of [4,15]) {
    box(x-1.7,x+1.7,2.7,11.8,-5,-2,white);
    for (const y of [3,6,9]) {
      box(x-1.84,x+1.84,y-.2,y,-5,-1.76,ivory);
      for (const u of [x-.8,x+.8]) pane(u-.31,u+.31,y+.4,1.8,-1.96);
    }
    box(x-1.95,x+1.95,11.8,12.2,-6,-1.7,white);
  }
  pane(6,13,1,6,-3.94);
  slab([[5.5,1], ...arch(9.5,8,4.25,2.7),[13.5,1],[14,1],[14,9.1],[5,9.1],[5,1]],-2,.32,white);
  sign('THE VIEW',6.85,12.15,7.2,1.12,.36,white,'#65523c');
  for (const x of [5.3,13.7]) box(x-.24,x+.24,.8,12.55,.25,.8,white);
  box(4.9,14.1,8.9,9.16,-4,.82,ivory);
  rail(5,14,9.16,.64,.9,white);
  slab([[4.6,12.4],[9.5,14.1],[14.4,12.4]],-6,1,white);
  box(4.6,14.4,12.24,12.44,-6,1.1,ivory);
  // Roadside retaining wall. Turned spindles close up, flat profiles on light.
  box(-10,17,-7,.78,-1,4.1,white);
  panel(-10,17,-7,.78,4.13,white,{cell:stone,su:2.2});
  stop(-10,-1,17,-1,17,4.1,-10,4.1);
  for (const y of [.78,1.88]) box(-10,17,y,y+.15,3.72,4.24,white);
  for (let x=-10;x<17;x+=.31) {
    if (kit.small) slab([[x-.09,.93],[x-.05,1.4],[x-.09,1.6],[x-.06,1.88],[x+.06,1.88],[x+.09,1.6],[x+.05,1.4],[x+.09,.93]],3.93,4.06,white);
    else turned([[.1,.93],[.1,1.05],[.05,1.34],[.11,1.58],[.07,1.8],[.1,1.88]],x,0,4,6,white);
  }
  for (let x=-10;x<=17;x+=4.5) {
    box(x-.19,x+.19,.78,2.17,3.7,4.25,white);
    box(x-.1,x+.1,2.17,2.48,3.9,4.1,ink);
    box(x-.08,x+.08,2.21,2.43,4.1,4.13,'#fae6bb',{glow:1});
  }
  return root;
};
