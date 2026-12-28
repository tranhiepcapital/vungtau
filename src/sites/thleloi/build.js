// Two-storey colonnade, gold stone, green sliding gate and yellow booth. Estimated upper level, courtyard and back.
import { school } from '../school.js';
import { white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, fence, gate, window, sign, pic, post } = school(kit);
  const pale='#e1ece8', yellow='#d9b35d', green='#228664';
  const stone=pic.stone([206,169,119],34,'#b89562');
  box(-24,-16.4,-1,10.5,-7.7,-3.4,pale);
  box(-16.4,5.5,-1,13.6,-7.7,-3.6,pale);
  for(const x of [-23,-19,-15,-11,-7,-3,1]){
    for(const y of [.86,4.64,8.68]) window(x,x+3,y,-3.55);
    if(x< -16) continue;
    panel(x-.24,x+3.21,.05,7.72,-3.59,'#857f71');
    post(x-.48,-1.48,.29);
    box(x-.72,x-.25,0,8,-3.62,-1.42,white);
    panel(x-.72,x-.25,3.8,4.79,-1.27,white);
    box(x,x+3,11.85,12.78,-3.65,-3.42,'#c5cbc9');
    panel(x+.15,x+2.81,12,12.57,-3.38,'#7c8384');
  }
  for(const y of [3.8,7.68]){
    box(-16.45,5.62,y,y+.23,-4,-1.36,white);
    if(y>4) box(-16.45,5.62,y+.23,11.52,-3.62,-1.52,pale);
    panel(-16.45,5.62,y,y+.99,-1.31,white,{cell:stone,su:2});
  }
  for(let x=-15.8;x<4;x+=4) window(x,x+3,8.88,-1.45);
  box(-16.6,5.8,13.58,13.9,-8,-1.4,white);
  for(const [l,r] of [[-24,-9],[4.5,7.8]]){
    fence(l,r,.5,.94,yellow);
    for(let x=l;x<r;x+=.16) panel(x,x+.04,.94,2.45,.42,green);
  }
  fence(-9,-3,.62,2.97,'#695950');
  sign(['TRƯỜNG TIỂU HỌC','LÊ LỢI'],-8.85,-3.14,.81,1.97,.66,'#772129','#ffd784');
  gate(-3,4.5,.43,green);
  box(-3,4.5,-.2,.72,.35,.6,green);
  box(4.8,7.8,-1,3,-2.5,.58,yellow);
  box(4.55,8.06,3,3.3,-2.7,.88,'#e6bf70');
  panel(5,7.6,1.26,2.54,.61,ink,{glow:.24});
  return root;
};
