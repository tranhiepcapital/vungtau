// Seen: deep blue canopy edge over an orange line, white square with the mark, white columns, white boards between them, white dispensers with black heads, hut with an orange tiled roof, white lattice fence, sign on two blue posts, green sheet fence.
// Guessed: depth of the shop, number of islands at the back, heights (from the width of the canopy on the map).
import { station, petrolimex, board } from '../fuel.js';

export const logos = ['petrolimex-mark-c', 'petrolimex-stack-c'];
export default kit => {
  const P = petrolimex(kit);
  const T = station(kit, { apron: [[-20,-14.8],[12,-14.8],[12,5.6],[1.4,9.2],[-19,9.2],[-20,5.6]], floor: '#5f5f60',
    canopy: { l: -9.35, r: 9.35, b: -14.8, y: 5.1, ribs: true, bands: [[.24,'#e8752a',.03],[.95,'#1d5fb4']] },
    columns: { xs: [-7.4,-1.4,6.6], zs: [-1.6,-8,-13.6], w: .5, col: '#f0efec' },
    pumps: { at: [[-4.4,-2.6],[2.6,-2.6],[-4.4,-9],[2.6,-9]], n: 3, logo: P },
    shop: { l: -5.3, r: 7, b: -21.5, f: -14.85, h: 4.6, wall: '#efe6d2' } });
  const { root, box, panel, sign, beam } = T;
  panel(-9.1,-8.2,5.42,6.2,.02,'#ffffff',{ cell: P, glow: .8 }); T.at(-9.36,0,-1,-Math.PI/2,() => panel(-.45,.45,5.42,6.2,.02,'#ffffff',{ cell: P, glow: .8 }));
  sign('CỬA HÀNG XĂNG DẦU',-6.9,-1.8,3.9,.8,-1.33,'#f3f2ef','#d2551e'); sign('PETROLIMEX',-1,6.2,3.9,.8,-1.33,'#f3f2ef','#1d5fb4');
  box(-6.9,6.2,3.9,4.7,-1.6,-1.36,'#e9e8e4');
  // hut with an orange roof behind the yard trees
  box(-19,-9.4,-.4,2.7,-24,-14.5,'#e9e2d2'); T.hip(-19.6,-8.8,-24.6,-13.9,2.7,1.9,'#bf5a30'); T.pane(-15.5,-12.5,.9,1.3,-14.46);
  // green sheet fence on the left, white lattice towards the lane on the right
  for (let i=0;i<6;i++) box(-20.1,-19.9,-.3,2.1+i%2*.05,-12.6+i*2.9,-9.8+i*2.9,i%2 ? '#3d8d6b' : '#4a9c79'); T.stop(-20.2,-12.6,-19.8,-12.6,-19.8,4.7,-20.2,4.7);
  const net = kit.paint(128,96,g => { g.clearRect(-2,-2,132,100); g.strokeStyle = '#eef0f0'; g.lineWidth = 3.4; for (let i=-4;i<9;i++) { g.beginPath(); g.moveTo(i*16,0); g.lineTo(i*16+96,96); g.moveTo(i*16+96,0); g.lineTo(i*16,96); g.stroke(); } g.strokeRect(1,1,126,94); });
  T.quad([1.5,.1,5.9],[11.5,.1,5.9],[11.5,1.45,5.9],[1.5,1.45,5.9],'#ffffff',{ kind: 'cut', cell: net, su: 2, sv: 1.35 }); T.stop(1.5,5.8,11.5,5.8,11.5,6,1.5,6);
  for (let i=0;i<6;i++) box(1.47+i*2,1.53+i*2,-.2,1.5,5.87,5.93,'#e4e6e6');
  T.pylon({ x: 8.6, z: 7.1, w: 1.9, y0: 1.5, y1: 5, frame: '#1d5fb4', cell: board(kit,208,384,[['PETROLIMEX',.26,'#f6f6f4','#1d5fb4'],['',.03,'#e8752a','#fff'],['XĂNG RON 95-III',.17,'#1d5fb4','#fff'],['DO 0.05S-II',.17,'#1d5fb4','#fff'],['DẦU MỠ NHỜN',.17,'#1d5fb4','#fff'],['THƯƠNG MẠI - DỊCH VỤ',.17,'#1d5fb4','#fff']],'#f6f6f4','petrolimex-stack-c') });
  return root;
};
