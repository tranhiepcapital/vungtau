// Swept glass corner, clipped stone shop entrance, six bays of iron balconies and dark attic.
// Estimated side windows, floor heights and roof depth.
import { logoBoard } from '../logo.js';
import { front, white, ink } from '../front.js';

export const logos = ['gs25-full-w'];
export default kit => {
  const { root, box, panel, plan, pane, sign, at, rail } = front(kit);
  const tan = '#b3aa96', grey = '#41474f', n = kit.small ? 6 : 12;
  const edge = r => Array.from({length:n+1},(_,i) => {
    const t = Math.PI*i/(2*n);
    return [-17-r*Math.cos(t),-5.3+r*Math.sin(t)];
  });
  const deck = r => [[-17-r,-13],...edge(r),[5.7,r-5.3],[5.7,-13]];
  plan([[-22.3,-13],[-22.3,-5.3],[-17,0],[5.7,0],[5.7,-13]],-1,5,tan);
  at(-19.65,0,-2.65,-Math.PI/4,() => {
    pane(-2.15,2.15,.5,3.31,.04,.8);
    logoBoard({ panel },kit,'gs25-full-w','GS25',-2.6,2.6,3.82,1.04,.09,grey,'#82dce3',[.9,.62]);
    for (let i=0;i<3;i++) box(-2.6,2.6,-.4,.53-.15*i,i*.27,.27+i*.27,ink);
  });
  plan(deck(6.4),4.9,5.2,white);
  plan(deck(5.3),5.2,25.6,white);
  const arc = edge(5.34);
  for (let i=0;i<6;i++) {
    const y = 5.2+i*3.4;
    for (let j=1;j<=n;j++) {
      const [a,b] = arc[j-1], [c,d] = arc[j];
      at(a,0,b,Math.atan2(b-d,c-a),() => {
        panel(0,Math.hypot(c-a,d-b),y+.16,y+2.96,0,j%3 ? '#8fb0b2' : '#7f9fa3',{glow:i%3===1?.5:.16});
        panel(0,.05,y+.16,y+2.96,.025,white);
      });
    }
  }
  function bays(l,r,count) {
    const step = (r-l)/count;
    box(l,r,3.74,4.85,0,.15,grey);
    for (let j=0;j<count;j++) {
      const x=l+j*step;
      pane(x+.21,x+step-.21,.32,3.4,.04,.68);
      if (j%2===0) box(x,x+.34,.1,4.8,.01,.35,tan);
      for (let i=0;i<6;i++) {
        const y=5.2+i*3.4;
        pane(x+.24,x+step-.24,y,2.92,.04,(i+j)%4===0?.7:.14);
        rail(x+.12,x+step-.12,y,.91,1.03,ink);
      }
      box(x,x+.37,5.2,25.8,0,1.04,white);
      box(x+.91,x+step-.91,25.9,27.53,-.3,.16,white);
      pane(x+1,x+step-1,26,1.34,.19);
    }
    for (let i=1;i<=6;i++) box(l,r,4.88+i*3.4,5.23+i*3.4,0,1.06,white);
    box(r-.34,r,5.2,25.8,0,1.04,white);
  }
  bays(-17,5.7,6);
  sign('aquatel',-7,-1.6,3.75,1.08,.19,grey,'#f2d4a1');
  at(-22.3,0,-5.3,-Math.PI/2,() => { bays(-7.7,0,2); sign('aquatel',-6,-1,3.75,1,.19,grey); });
  plan(deck(6),25.6,26,white);
  plan(deck(5.1),26,28.1,grey);
  plan(deck(5.35),28.1,28.3,white);
  return root;
};
