// 1365769201174625, 1239731304189609. Biển vàng bốn hàng chữ đỏ,
// hiên sáng dưới ban công. Ước lượng cao độ và chiều dài hiên.
import { front } from '../front.js';
export default kit => {
  const {root,box,pane,sign,at,stop} = front(kit);
  box(0,13.9,-.8,9.4,-3.95,0,'#d6bc93');
  for (const y of [4.2,7.1]) {
    for (const l of [.4,5,9.6]) pane(l,l+3.8,y,1.85,.04);
    box(0,13.9,y-.2,y,0,.68,'#f1e5cc');
    box(0,13.9,y+.68,y+.75,.59,.66,'#4a4038');
    for(let x=.1;x<13.9;x+=.4) box(x,x+.04,y,y+.68,.6,.64,'#544d42',{fine:true});
  }
  pane(.2,6.7,.1,2.95,.04);
  pane(7.2,13.7,.1,2.95,.04);
  box(0,13.9,2.95,3.12,0,1.72,'#f3f1e4');
  at(0,0,-1.98,-Math.PI/2,()=>{
    for (const y of [4.2,7.1]) pane(-1.5,1.5,y,1.85,.04);
  });
  at(.24,0,1.02,-Math.PI/2,()=>{
    box(-.99,.99,3.16,7.9,-.1,.1,'#ebba25');
    ['NỘI','THẤT','NGHĨA','HUÊ'].forEach((word,i)=>
      sign(word,-.94,.94,6.74-i*1.17,1.11,.12,'#ffda35','#b62c22'));
  });
  stop(0,-3.95,13.9,-3.95,13.9,0,0,0);
  return root;
};
