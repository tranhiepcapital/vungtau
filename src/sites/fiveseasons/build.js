// rough stone wall, black window grid, timber posts and deep thin roof.
// Estimated stair rise, planting and obscured building behind the hall.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, pane, sign, beam, pic, cyl, quad } = front(kit);
  const stone = pic.stone([126,105,79],46,'#897d69'), wood = '#68442d';
  box(-26,-4,0,9.5,-46,-31.5,'#dfd6c7');
  box(-17,13,-1,10,-25,-5,wood);
  box(-17,13,-1,3.58,-5,-1,'#a6937c');
  box(-17.3,13.1,10,10.55,-25,-.35,'#865636');
  box(-17.3,13.1,9.9,10,-6,-.35,'#382b22');
  for (let x=-16;x<12;x+=4) {
    pane(x,x+3.94,3.58,6.3,-4.94,.45);
    for (let j=1;j<=3;j++) panel(x,x+4,3.58+j*1.5,3.66+j*1.5,-4.88,ink);
    box(x-.18,x+.18,3.58,10,-2.5,-2.12,wood);
    for (const s of [-1,1]) beam([x,8,-2.3],[x+s*1.7,10,-2.3],.16,.16,wood);
  }
  for (let i=0;i<22;i++) {
    const z=-1+i*.49, y=3.58-.19*i;
    box(-10,-2,-1.6,y,z,z+.49,'#d2c6b4');
    box(-10,-2,y-.05,y+.01,z+.43,z+.52,'#e7dfd2');
  }
  for (const [l,r] of [[-16.9,-10],[2,12.8]]) {
    box(l,r,-1.8,2.8,-1,8.7,'#867054');
    panel(l,r,-1.8,2.8,8.74,white,{cell:stone,su:3});
    for (let j=0;j<10;j++) {
      const y=3.6-.41*j,z=j+1;
      const x=l===2 ? -1 : -11;
      box(x-1,x+1,-1.5,y,z-.9,z+.1,'#657134');
    }
  }
  box(-.1,2.1,-1.5,2.78,-1,7.9,'#687438');
  sign('FiveSeasons Homes',-16.86,-10.2,1,2,8.81,white,'#3e5465');
  // Drooping pairs of fronds with a central ridge.
  for (const x of [-12.7,.45,5.6]) {
    cyl(x,2.7,6.2,5,.24,.19,9,'#69523b');
    const n=kit.small?19:37;
    for(let i=0;i<n;i++) {
      const a=i*2.4,c=Math.cos(a),s=Math.sin(a), k=i%5;
      const p=(t,w) => [x+c*t*(3+k*.23)-s*w,6.2+(5-k*.62)*t-4.4*t*t-Math.abs(w)*.56,5+s*t*(3+k*.23)+c*w];
      for (let j=0;j<4;j++) {
        const t=j/4,u=t+.25;
        for (const d of [-1,1]) quad(p(t,0),p(u,0),p(u,d*(u===1?.01:.33)),p(t,d*(t?.33:.05)),k%2?'#526133':'#354925',{kind:'cut'});
      }
    }
  }
  return root;
};
