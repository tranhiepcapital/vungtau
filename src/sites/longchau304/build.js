// 633280079124421, 8966453926781606, 3327056930768116. Mặt xanh quấn góc, băng tiêm chủng trắng. Ước lượng cạnh khuất.
import { front, white } from '../front.js';
import { logoBoard } from '../logo.js';
export const logos = ['longchau-full-w'];
export default kit => {
  const T = front(kit), { box, sign, at, panel, pack } = T, blue = '#10479f';
  box(-5.5,5.5,-.4,7.4,-4.9,0,blue);
  const side = w => {
    panel(-w,w,0,2.8,.02,'#355367');
    for (const x of [-w,0,w]) box(x-.08,x+.08,0,2.8,0,.1,white,{fine:true});
    sign('TIÊM CHỦNG VẮC XIN',-w,w,2.8,1,.04,white,blue);
    logoBoard(T,kit,logos[0],'LONG CHÂU',-w,w,3.85,2.45,.04,blue,white);
    sign('FPT PHARMA',-w,w,6.35,.94,.04,'#183774');
  };
  side(5.5);
  at(5.5,0,-2.45,Math.PI/2,() => side(2.45));
  return pack();
};
