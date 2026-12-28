// Open court, mesh fascia, benches and pale rounded tower behind the restaurant.
// Estimated tower height, kitchen, table layout and colours behind the tree.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, beam, post, drape, text, plan, quad, pane, cyl } = front(kit);
  const honey='#e9d098', steel='#293247', wood='#88624a';
  const edge=Array.from({length:9},(_,i)=>[-2.6-4*Math.cos(i*Math.PI/16),-6+4*Math.sin(i*Math.PI/16)]);
  edge.push([5.4,-2],[5.4,-18],[-6.6,-18]);
  plan(edge,-1,26.2,honey);
  box(-4.6,4.6,26.2,28,-16,-5,white);
  for(let y=5;y<26;y+=3.14) {
    plan(edge,y,y+.49,white);
    for(let i=1;i<=9;i++) {
      const [x,z]=edge[i-1],[u,v]=edge[i];
      quad([x-.04,y+.85,z+.05],[u-.04,y+.85,v+.05],[u-.04,y+2.59,v+.05],[x-.04,y+2.59,z+.05],'#656769',{glow:i%3 ? .18:.47});
    }
    for(const x of [-2.6,1.4,4.8]) box(x,x+.61,y,y+3.14,-2,-1.86,white);
  }
  drape([[-6.5,-3],[6,-3],[6,8.65],[-6.5,8.65]],.17,'#c8bdb1');
  pane(-2.8,5.32,.23,4.32,-1.88,.71);
  for(const x of [-2.6,1.42,5.1]) {
    box(x-.14,x+.14,-.25,4.55,-2,-1.4,white);
    post(x,-1.6,.19);
  }
  box(-2.8,6,4.54,4.78,-2,6.7,white);
  for(const x of [-6,-2.8,5.9]) {
    box(x-.09,x+.09,-.45,6.74,7.34,7.52,steel);
    post(x,7.43,.13);
    box(x-.11,x+.11,4.44,4.63,-3,7.45,steel);
  }
  for(const y of [4.41,6.71]) box(-6.22,6.2,y,y+.12,7.3,7.62,steel);
  for(let x=-6.2;x<5.8;x+=kit.small ? .34:.16) for(const s of [-1,1])
    beam([x,4.52,7.43],[x+s*.39,6.71,7.43],.026,.027,'#a88454');
  text('BỀ BỀ - GHẸ - CHẢ MỰC',0,5.67,7.69,10.65,1.1,white,{glow:.88});
  box(-5.7,-2,-.35,1.17,6,7,wood);
  text(['BÁNH CANH','Mực Quậy'],-3.85,1.49,7.06,3.64,1.32,white,{glow:.9,py:180});
  for(const z of [.1,2.6,5.1]) for(const x of [-4,-.44,3.74]) {
    box(x-1,x+1,.87,.96,z-.39,z+.39,wood);
    for(const d of [-.73,.73]) {
      box(x-.94,x+.94,.55,.63,z+d-.18,z+d+.18,wood);
      for(const t of [-1,1]) box(x+d-.045,x+d+.045,.08,.87,z+t*.35-.04,z+t*.35+.04,ink);
      if(!kit.small) for(const t of [-1,1]) box(x+t*.74,x+t*.74+.07,.08,.55,z+d,z+d+.06,ink);
    }
    post(x,z,.84);
    if(x>-3) cyl(x,4.46,4.54,z,.13,.13,8,'#fff5d9',{glow:1});
  }
  return root;
};
