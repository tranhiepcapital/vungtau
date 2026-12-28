// Round end, white pillars, roof letters, open ground floor and canvas shades. Pier and rear estimated.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, pane, sign, rail, at, post, stop, cyl } = front(kit);
  const red='#883b33', cream='#e3ded4', n=12, r=9;
  box(-20,26,-4,.58,-32,0,'#aaa198');
  stop(-20,0,26,0,26,-32,-20,-32);
  for(const [x,z] of kit.site.garden) post(x,z,.2);
  at(-2,0,-12,0,()=>{
    cyl(0,0,11.48,0,5,5,n,cream);
    for(const y of [3.7,7.45,11.2]) cyl(0,y,y+.48,0,r+.4,r+.4,24,white);
    // Tum kính tròn lệch về đầu nhìn từ Bãi Trước, mái đua hai tầng.
    cyl(5,11.48,15.1,2,3.2,3.2,16,'#719598');
    for(const y of [11.55,14.55]) cyl(5,y,y+.42,2,3.95,3.95,16,white);
    cyl(5,15,15.65,2,3,2.65,16,cream);
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4;
      cyl(5+3.2*Math.cos(a),11.8,14.6,2+3.2*Math.sin(a),.12,.12,5,white);
    }
    for(let i=0;i<n;i++) at(0,0,0,i*Math.PI/6,()=>{
      box(-.18,.18,.5,11.42,7.7,8.47,white);
      for(const y of [4,7.75]) {
        box(-2.22,2.22,y,y+3.5,6.5,7.93,cream);
        pane(-1.98,1.98,y+.11,2.88,7.97,i%3?.23:.64);
        if (kit.small) box(-2.33,2.33,y+.8,y+.88,8.73,8.8,ink);
        else rail(-2.33,2.33,y,8.76,.88,ink);
        box(-2.22,2.22,y+3.08,y+3.44,7.93,8.26,white);
      }
      if(!kit.small) box(-.04,.04,11.48,12.46,8.63,8.7,ink);
      if(!kit.small) box(-2.34,2.34,12.4,12.46,8.66,8.72,ink);
      if(i===10) sign('HỦ TIẾU MỰC',-4.95,4.95,11.55,1.46,9.38,white,red);
    });
  });
  for(let x=7;x<25;x+=4.5) {
    for(const z of [-2,-9]) box(x-.11,x+.11,.5,4.1,z-.11,z+.11,ink);
    box(x-.08,x+.08,4,4.2,-18,-.75,ink);
    for(let j=0;j<4;j++) box(x,x+4.42,3.97,4.05,-9+j*2,-7.12+j*2,'#d7c299');
    cyl(x,.5,2.62,-1.4,.04,.04,6,ink);
    cyl(x,2.6,3.08,-1.4,1.55,.06,8,white);
  }
  box(6,25,.5,3.9,-19,-10,cream);
  pane(6,25,.64,3,-9.96,.55);
  box(6,25,3.84,4.14,-10,-.8,ink);
  sign('HỦ TIẾU MỰC',9,18,.64,1.04,.04,white,red);
  return root;
};
