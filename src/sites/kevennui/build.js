// 852708790080987, 1298159984514230. Giữ cổng ở đầu đoạn, kè thấp sau cổng.
import { coast } from '../ketpbuild.js';
export default kit=>{
  const T=coast(kit);
  T.at(4,T.land(4,93.5),93.5,-Math.PI/2,()=>{
    T.box(-2.5,2.5,-.5,2.7,-.26,0,'#373737');
    T.panel(-2.5,2.5,.12,2.68,.02,'#ffffff',{cell:kit.paint(96,96,g=>{
      g.fillStyle='#856046'; g.fillRect(-2,-2,100,100);
      g.fillStyle='#332c28'; for(let y=0;y<96;y+=6) g.fillRect(0,y,96,1.5);
    }),sv:2.6});
    T.box(2.5,8,-.5,2.22,-.34,0,'#80b7ac');
    for(const x of [-2.5,2.5]) T.box(x-.23,x+.23,-.45,2.97,-.46,.15,'#f5f3ed');
    T.stop(-2.7,-.3,8,-.3,8,0,-2.7,0);
  });
  const stripes=kit.paint(128,64,g=>{
    g.fillStyle='#f0efe9'; g.fillRect(-2,-2,132,68);
    g.fillStyle='#b73547'; g.fillRect(0,-2,64,68);
  });
  const edge=[[-11,94],[-13,86],[-17,78],[-21,69]];
  T.kerb(edge,.42,.74,'#ffffff',{cell:stripes});
  for(let i=1;i<edge.length;i++){
    const [x,z]=edge[i-1],[u,v]=edge[i];
    T.stop(x-.21,z,u-.21,v,u+.21,v,x+.21,z);
  }
  return T.root;
};
