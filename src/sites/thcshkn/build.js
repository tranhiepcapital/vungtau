// Seen: dark stone footing, peach coping, white balusters between terracotta posts, two ramps with peach parapets climbing to a gate with peach posts, blue and red boards on the wall, tall trees behind.
// Guessed: slope and width of the ramps, the lintel; the name is true, its place on the lintel is guessed; what the boards say cannot be read and is left out.
import { yard } from '../yardwall.js';
import { white } from '../front.js';

export default kit => {
  const T = yard(kit), { root, box, panel, run, pic, land, beam, sign } = T, peach = '#e3a888', clay = '#b0603f', H = 1.55;
  run([[-31,0],[24,0]],{ base: H, stone: pic.rubble(), cap: peach, fence: 1.02, bay: 2.9, cell: () => pic.urns('#f3f0ea',clay), post: { w: .34, h: .12, col: peach, cap: clay }, gaps: [[28.4,33.6]] });
  box(23.1,24.4,-.6,H+1.3,-.32,.05,peach); box(23,24.5,H+1.3,H+1.42,-.4,.12,clay);
  // landing and ramps on both sides
  const y = land(0,1.5);
  box(-2.8,2.8,-.8,y+H,0,2.8,'#777067'); T.quad([-2.8,y+H+.02,2.8],[2.8,y+H+.02,2.8],[2.8,y+H+.02,0],[-2.8,y+H+.02,0],'#a8a29a');
  T.quad([-2.8,-.4,2.82],[2.8,-.4,2.82],[2.8,y+H,2.82],[-2.8,y+H,2.82],'#e6e0d6',{ cell: pic.rubble(), su: 2, sv: 1.6 }); box(-2.8,2.8,y+H,y+H+.72,2.62,2.86,peach);
  for (const s of [-1,1]) { const e = 17, g = land(s*e,1.5), A = s*2.8, B = s*e, Y = y+H, at = (x,h,z) => [x,h,z];
    const f = (a,b,c,d,col,o) => s > 0 ? T.quad(a,b,c,d,col,o) : T.quad(b,a,d,c,col,o);
    f(at(A,g-.4,2.8),at(B,g-.4,2.8),at(B,g+.05,2.8),at(A,Y,2.8),'#e6e0d6',{ cell: pic.rubble(), su: 2, sv: 1.6 }); f(at(A,Y+.02,2.8),at(B,g+.07,2.8),at(B,g+.07,0),at(A,Y+.02,0),'#a8a29a');
    f(at(A,Y,2.86),at(B,g+.05,2.86),at(B,g+.7,2.86),at(A,Y+.72,2.86),peach); f(at(A,Y+.72,2.86),at(B,g+.7,2.86),at(B,g+.7,2.62),at(A,Y+.72,2.62),'#efbda0'); f(at(B,g+.05,2.62),at(A,Y,2.62),at(A,Y+.72,2.62),at(B,g+.7,2.62),peach); }
  T.stop(-17,0,17,0,17,2.9,-17,2.9);
  // gate posts, lintel and grey iron leaves
  for (const s of [-1,1]) { box(s*2.45-.42,s*2.45+.42,y+H-.4,y+H+2.75,-.7,.1,peach); box(s*2.45-.5,s*2.45+.5,y+H+2.1,y+H+2.2,-.78,.18,clay); }
  box(-3.3,3.3,y+H+2.75,y+H+3.15,-1.1,.5,'#eec3a8'); sign('TRƯỜNG THCS HUỲNH KHƯƠNG NINH',-2.7,2.7,y+H+2.77,.36,.52,'#eec3a8','#9c2a22');
  T.at(-2,y+H,-.3,0,() => { for (const h of [.15,1.1,1.95]) box(0,4,h,h+.06,-.03,.03,'#7c8b90'); for (let i=0;i<=20;i++) box(i*.2-.015,i*.2+.015,.1,2,-.015,.015,'#7c8b90'); });
  // boards on the wall south of the ramp
  box(17.4,19.4,y+1.2,y+2.8,.06,.12,'#23568f'); box(19.5,20.8,y+1.2,y+2.9,.06,.12,'#8f2429'); panel(17.6,19.2,y+1.4,y+2.6,.13,'#3f8fc4'); panel(19.65,20.65,y+1.4,y+2.7,.13,'#b93a38');
  return root;
};
