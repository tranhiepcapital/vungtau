// 1067102348217234. Ban công hở, cửa cuốn, mái xanh. Bề ngang ước lượng.
import { front, white } from '../front.js';
import { row } from './plan.js';
export default kit => {
  const {root,box,pane,sign,stop} = front(kit);
  row.forEach((wall,i)=>{
    const l=-8+i*5, r=l+5, h=kit.site.houses[i].h;
    box(l,r,-.8,h,-10,0,wall);
    box(l+.2,r-.2,0,3,0,.05,i===1?'#325854':'#a6a59a');
    for(let y=4;y<h-1;y+=3) {
      pane(l+.4,r-.4,y,1.9,.08);
      box(l,r,y-.2,y,0,.85,white);
      box(l,r,y+.7,y+.8,.76,.85,'#535862',{fine:true});
    }
    box(l,r,2.8,3,0,1.3,i===1?'#44bba8':wall);
    if(i===1) sign('YẾN KICHI',l,r,3,1,.12,'#302130');
    stop(l,-10,r,-10,r,0,l,0);
  });
  return root;
};
