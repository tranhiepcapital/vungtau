// White arch stacks and attic, pink letters, black Thai gable on left, green café on right.
// Inferred depth of loggias, blue roof behind parapet and side windows.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, slab, beam, arch, rail, sign, text, pane, cyl, post, at } = front(kit);
  const ivory='#dfdee0', plum='#ad2364', gold='#eeae4f', pine='#404c38';
  box(-14,14,-1,17.2,-28.4,-3.35,ivory);
  box(-13.7,13.7,17.2,18.32,-27,-3.4,'#565479');
  for (const s of [-1,1]) {
    for(let i=0;i<2;i++) {
      const x=s*(6.05+i*5.18), l=x-2.3,r=x+2.3;
      for(const y of [5.15,9.2,13.25]) {
        pane(l,r,y,3.7,-3.3);
        box(l-.3,r+.3,y-.22,y,-3.35,-.86,white);
        if(y<13) {
          slab([...arch(x,4.6,y+2.15,1.38),[r,y+3.9],[l,y+3.9]],-1.5,-.95,white);
          rail(l,r,y,-.87,.91,ink);
          box(l,r,y+3.75,y+3.85,-1.5,-.48,'#684039');
        } else box(l,r,y,y+.94,-1.2,-.95,white);
      }
      for(const u of [l,r]) {
        box(u-.18,u+.18,4.98,17.3,-3.35,-.91,white);
        box(u-.29,u+.29,16.72,17.15,-1.4,-.72,ivory);
      }
    }
    at(s*14,0,-3.5,s*Math.PI/2,()=>{
      for(let j=0;j<5;j++) for(const y of [5.5,9.6,13.65]) {
        const x=-s*(2+j*4.8);
        pane(x-1.15,x+1.15,y,2.28,.04);
      }
    });
  }
  box(-3.6,3.6,-1,18,-3.36,-1.5,white);
  for(const [y,h] of [[.28,3.8],[9.25,4.9]]) {
    slab([[-2.74,y],...arch(0,5.48,y+h,2.2),[2.74,y]],-1.5,-1.4,'#687887',{glow:.46});
    for (const x of [-1.35,0,1.35]) box(x-.048,x+.048,y,y+h+1.9,-1.4,-1.3,white);
    box(-2.75,2.75,y+h,y+h+.15,-1.4,-1.3,white);
  }
  for(const y of [6.65,8.44,16.95,17.32]) box(-3.83,3.83,y,y+.22,-2,-.29,white);
  for(const x of [-3.26,3.26]) {
    cyl(x,-.4,6.73,-.86,.34,.29,12,white);
    post(x,-.86,.35);
    box(x-.24,x+.24,8.5,17,-1.5,-.85,ivory);
  }
  slab([[-3.4,17.4],...arch(0,6.8,18.13,1.84),[3.4,17.4]],-4,-.95,white);
  pane(-1.27,1.27,17.56,1.42,-.92);
  rail(-3.5,3.5,6.85,-.52,1.48,ivory);
  text('Diamond Star Hotel',0,7.62,-.22,7.25,1.16,plum,{glow:.95,face:'Georgia'});
  for(const s of [-1,1]) {
    at(s*8.75,0,-.5,0,()=>{
      box(-5.08,5.08,-.4,5.06,-3,-2.89,s<0?'#92572b':pine);
      for(const x of [-4.8,-2.4,0,2.4]) pane(x,x+2.32,.1,3.9,-2.8,.33);
      box(-5,5,3.5,3.72,-3,.4,s<0?ink:pine);
      for(const x of [-4.7,4.7]) {
        box(x-.1,x+.1,-.4,4.9,-.15,.05,ink);
        post(x,0,.16);
      }
      for(const x of [-3,0,3]) {
        cyl(x,0,2.52,1,.045,.045,6,ink);
        cyl(x,2.45,2.88,1,1.61,.14,8,s<0?gold:'#ce628a');
        cyl(x,.77,.86,1,.58,.58,8,'#77543b');
        cyl(x,0,.77,1,.09,.08,6,ink);
        post(x,1,.55);
        if(!kit.small) for(const d of [-1,1]) {
          box(x+d*.79-.21,x+d*.79+.21,.43,.53,.8,1.22,'#614636');
          for(const z of [.84,1.16]) box(x+d*.79-.18,x+d*.79+.18,.05,.46,z,z+.05,ink);
          box(x+d*.99-.044,x+d*.99+.044,.54,1.05,.8,1.22,'#785340');
        }
      }
    });
  }
  for(const x of [-13.3,-4.27,3.98,13.17]) {
    cyl(x,.06,.79,.84,.35,.46,8,'#815542');
    post(x,.84,.38);
  }
  for(const x of [-3.57,3.57]) box(x-.1,x+.1,8.58,17.15,-.92,-.63,white);
  for(const y of [8.75,9.18,13.73,14.1]) box(-2.94,2.94,y,y+.19,-1.4,-1.23,white);
  sign('CỘNG CÀ PHÊ',7.1,10.8,3.74,.8,-.06,pine);
  slab([[-9.5,3.56],[-7.36,5.96],[-5.2,3.56]],-3,.06,ink);
  for(let i=0;i<6;i++) {
    const w=1.69-i*.29;
    panel(-7.36-w,-7.36+w,3.71+i*.32,3.91+i*.32,.09,gold,{glow:.63});
  }
  for(const s of [-1,1]) {
    const pts=[[0,6.45],[.52,5.12],[1.37,4.27],[2.5,3.68],[2.69,4.18]];
    for(let j=1;j<pts.length;j++) {
      const p=k=>[-7.36+s*pts[k][0],pts[k][1],.2];
      beam(p(j-1),p(j),.34,.18,ink);
    }
  }
  return root;
};
