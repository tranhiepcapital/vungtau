// Buff stone, giant paired columns, dark recessed windows, raised lettering, royal palms.
// Estimated roof, steps behind wall, palm heights and front garden depth.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, turned, cyl, quad, text, rail, post, stop, drape } = front(kit);
  const tan='#d1aa85', trim='#edd0a5', dark='#382d32', rose='#996c59';
  box(-13.9,13.9,-1,14.4,-23,-2,tan);
  for(const y of [1,13.63,14.24]) box(-14.1,14.1,y,y+.36,-23,-1.5,trim);
  for(const x of [-11.6,-8.2,-4.8,0,4.8,8.2,11.6]) {
    for(const y of [1.74,5.72,9.74]) {
      const w=x?1.03:1.76;
      panel(x-w,x+w,y,y+2.81,-1.94,dark,{glow:y>9 ? .12:.33});
      box(x-w-.19,x+w+.19,y-.11,y,-2,-1.73,trim);
      if(!kit.small) for(const u of [x-w,x,x+w]) box(u-.04,u+.04,y,y+2.86,-1.95,-1.78,rose);
    }
  }
  box(-8,8,-1,3.21,-2,1.6,rose);
  box(-8.1,8.1,3.2,3.4,-2,1.72,trim);
  rail(-8,8,3.38,1.42,.95,trim);
  for(const x of [-7.31,-6.14,-2.58,-1.41,1.41,2.58,6.14,7.31]) {
    turned([[.52,3.4],[.52,3.66],[.39,3.86],[.32,12.75],[.5,13.09],[.5,13.28]],x,0,.61,kit.small ? 7:14,trim);
    box(x-.55,x+.55,13.27,13.63,-.05,1.28,trim);
  }
  box(-8.3,8.3,13.6,14.69,-2,1.57,trim);
  text('KHO BẠC NHÀ NƯỚC',0,2.17,1.66,14,1.18,'#f7d9ad',{glow:.57,face:'Georgia'});
  box(-8,8,-.55,.72,1.6,3.5,rose);
  stop(-8,1.6,8,1.6,8,3.5,-8,3.5);
  for(let j=0;j<3;j++) box(-8,8,.69+j*.24,1+j*.24,1.6,3.5-j*.46,['#446327','#969837','#546a2c'][j]);
  drape([[-14,0],[14,0],[14,6],[-14,6]],.12,'#bbaa93');
  for(const s of [-1,1]) {
    rail(s*11-2.87,s*11+2.87,0,2,2.36,ink);
    stop(s*11-2.9,1.9,s*11+2.9,1.9,s*11+2.9,2.1,s*11-2.9,2.1);
  }
  for(const x of [-12,-8,-4,0,4,8,12]) {
    const h=13.2+Math.sin(x*2)*.7;
    cyl(x,-.7,h-1.53,5,.28,.21,8,'#887c73');
    cyl(x,h-1.53,h,5,.23,.19,8,'#79843d');
    post(x,5,.3);
    for(let i=0;i<(kit.small ? 17:41);i++) {
      const a=i*2.4,c=Math.cos(a),s=Math.sin(a),k=i%5;
      const p=(t,w)=>[x+c*t*(3.18+.19*k)-s*w,h+(5.5-k*1.18)*t-4.85*t*t-.7*Math.abs(w),5+s*t*(3.18+.19*k)+c*w];
      for(let j=0;j<4;j++) {
        const t=j/4,u=t+.25;
        for(const d of [-1,1]) quad(p(t,0),p(u,0),p(u,d*(j===3 ? .02:.42)),p(t,d*(j ? .42:.06)),i%2?'#345230':'#516b3a',{kind:'cut'});
      }
    }
  }
  return root;
};
