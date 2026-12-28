// 1356273059079214. Chữ trên mái, ban công hoa lệch bên, cửa trệt rộng.
// Độ sâu ban công và cách chia cửa phía trong ước lượng.
import { front, white } from '../front.js';
export default kit => {
  const { box, pane, rail, sign, pack } = front(kit);
  const steel='#62696a';
  box(-4.7,4.7,-.4,14.3,-8.65,0,'#f5f4ea');
  box(-4.2,4.2,0,3.55,0,.04,'#36383a');
  for (const y of [4.5,7.6,10.7]) {
    pane(-4.25,.1,y,2.52,.02);
    pane(1.6,3.8,y+.63,1.7,.02);
    box(-4.55,.43,y-.18,y,-.03,.8,white);
    rail(-4.5,.37,y,.78,.95,steel);
    box(-3.7,-1.4,y+.1,y+.43,.28,.65,'#976952',{fine:true});
    for (let i=0;i<7;i++) {
      const x=-3.55+i*.33;
      box(x,x+.32,y+.43,y+.7+i%3*.13,.3,.68,'#537746',{fine:true});
      if (y>10) box(x,x+.18,y+.65+i%3*.13,y+.89+i%3*.13,.66,.74,'#cf4772',{fine:true});
    }
  }
  box(-4.8,4.8,14.25,14.45,-8.65,.85,white);
  box(-4.65,4.65,3.36,4.48,0,.82,white);
  sign('NHÀ NGHỈ',-4.65,-1,3.36,1.12,.84,white,'#255b9a');
  sign('THÀNH CÔNG',-1,4.65,3.36,1.12,.84,white,'#ba9051');
  return pack();
};
