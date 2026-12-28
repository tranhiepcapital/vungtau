// Crenellations, pointed caps, small arches, lime aprons and striped posts. Estimated rear wing and yard.
import { school } from '../school.js';
import { white, ink } from '../front.js';

export default kit => {
  const { root, box, cyl, panel, slab, sign, fence, gate, window, arch } = school(kit);
  const rose='#cd5871', blush='#eeb7ab', lime='#c2d66c', mint='#8adaba';
  box(-11,-5.9,-1,10.6,-54,-21.8,blush);
  box(-10.4,5,-1,13.9,-21.8,-6,white);
  box(-7.5,3.5,0,12,-6,-5.87,rose);
  for(const x of [-7.6,3.6]){
    box(x-1.83,x+1.83,-1,14,-8,-5.38,blush);
    cyl(x,14,16.5,-5.99,1.65,0,4,'#d4604e');
    for(const y of [4.1,7.65,11.4]){
      window(x-1.17,x+1.17,y,-5.31);
      panel(x-1.24,x+1.24,y+1.78,y+2.04,-5.22,mint);
    }
  }
  for(let x=-9;x<5;x+=1.14) box(x,x+.59,13.9,14.5,-6.45,-5.71,white);
  for(const x of [-3.88,-.12]){
    for(const y of [4,7.55,11.1]){
      box(x-1.51,x+1.51,y-.78,y+2.39,-6,-5.7,white);
      window(x-1.13,x+1.13,y,-5.65);
      if(y>10) continue;
      panel(x-1.52,x+1.52,y-.77,y,-5.43,lime);
      slab([...arch(x,3.1,y+1.7,.47),...arch(x,3.1,y+1.94,.49).reverse()],-5.75,-5,mint);
      slab([[x-.57,y+2.55],[x,y+3.17],[x+.57,y+2.55]],-5.7,-5.46,'#db644c');
    }
  }
  sign('TRƯỜNG MẦM NON 19/5',-5.62,1.62,12.95,.92,-5.4,white,'#a72132');
  for(const x of [-10,-4.9,.9,5.3]){
    fence(x-.38,x+.38,-.84,3.25,'#8bbc32');
    for(let y=0;y<3;y+=.75) slab([[x-.38,y],[x+.38,y+.38],[x+.38,y+.55],[x-.38,y+.17]],-.83,-.8,'#27763c');
  }
  fence(-10,-5,-1,1.45,'#ffe292');
  fence(1,5.5,-1,2,'#ffe292');
  // Shaded vestibule beyond the folding gate and painted hills on the enclosure.
  slab([[-4.65,0],...arch(-2,5.3,2.23,.82),[.65,0]],-5.83,-5.8,'#66493f',{glow:.22});
  sign('TRƯỜNG MẦM NON 19/5',1.35,4.85,1.14,.52,-.94,'#ffe292','#823729');
  for(const x of [-9.45,-7.24,1.4,3.05]){
    const w=x<0?2.1:1.61;
    slab(arch(x+w/2,w,.06,.72),-.97,-.93,'#bed376');
    for(const dx of [.4,.8,1.2]){
      panel(x+dx,x+dx+.043,.19,.74,-.91,'#629342');
      cyl(x+dx,.67,.84,-.9,.09,.13,6,dx===.8?rose:'#e89941');
    }
  }
  gate(-4.9,.9,-1.13,'#eceae8',true);
  slab([...arch(-2,6.4,2.56,.62),...arch(-2,6.4,2.92,.7).reverse()],-1.4,-.75,mint);
  return root;
};
