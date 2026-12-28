// Seen: flat blue canopy with an orange line, pale columns, blue shop behind, tall white and blue price board with the mark standing apart towards the road, facing the traffic.
// Place of board and canopy from four photographs; the map point lies 20 m farther south-east. Guessed: depth, number of islands, everything on the back.
import { station, petrolimex, board } from '../fuel.js';

export const logos = ['petrolimex-mark-c', 'petrolimex-stack-c'];
export default kit => {
  const P = petrolimex(kit), T = station(kit, { apron: [[-9,-10.5],[9,-10.5],[9,15],[-9,15]], floor: '#8d8b87',
    canopy: { l: -7, r: 7, b: -10, y: 5.3, ribs: true, bands: [[.22,'#e8752a',.03],[1.05,'#1d5fb4']] },
    columns: { xs: [-4.6,4.6], zs: [-2.4,-7.8], w: .5, col: '#eef0f1' }, pumps: { at: [[-2.9,-3.4],[2.9,-3.4],[0,-7.4]], n: 2, logo: P },
    shop: { l: -6.6, r: 6.6, b: -17, f: -10.6, h: 4.1, wall: '#3f78bb', trim: '#f1f3f4' } });
  T.panel(-.6,.6,5.6,6.5,.02,'#ffffff',{ cell: P, glow: .8 }); T.sign('PETROLIMEX',1.2,5.6,5.68,.7,.02,'#1d5fb4','#f4f6f8');
  const [x,z] = [8039.5-8057.5,-7659.4+7657], t = kit.site.turn, c = Math.cos(t), s = Math.sin(t);
  T.pylon({ x: c*x-s*z, z: s*x+c*z, w: 1.9, y0: 1.1, y1: 9.3, frame: '#eceeef', turn: Math.PI/2, cell: board(kit,150,640,[['PETROLIMEX',.27,'#f6f6f4','#1d5fb4'],['',.03,'#e8752a','#fff'],['XĂNG RON 95-III',.14,'#1d5fb4','#fff'],['XĂNG E5 RON 92',.14,'#1d5fb4','#fff'],['DO 0,05S-II',.14,'#1d5fb4','#fff'],['',.28,'#f6f6f4','#fff']],'#f6f6f4','petrolimex-mark-c') });
  return T.root;
};
