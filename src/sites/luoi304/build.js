// 2300057573742044. Chân tường trắng và lưới xanh, chiều dài ước theo hàng cây.
import {tools} from '../nhathovungtau/build.js';
export default kit=>{
  const T=tools(kit,kit.site.turn);
  const cell=kit.paint(96,96,g=>{
    g.fillStyle='#478e7b';g.fillRect(-2,-2,100,100);
    g.fillStyle='#82b19d';
    for(let k=0;k<96;k+=6){g.fillRect(k,0,1,96);g.fillRect(0,k,96,1);}
  });
  for(let x=-21;x<9;x+=3){
    const y=T.land(x,0);
    T.box(x,x+3,y-.5,y+1.65,-.25,0,'#e3e5dd');
    T.panel(x,x+3,y+1.65,y+2.65,0,'#ffffff',{cell,su:1.5});
    T.box(x,x+.1,y,y+2.7,-.2,.04,'#b4bbaf',{fine:true});
  }
  T.stop(-21,-.25,9,-.25,9,0,-21,0);
  return T.root;
};
