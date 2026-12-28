// Seen: rough stone footing with a cream coping, brick coloured fence with thin posts and here and there a honeycomb bay, second stone wall behind low trees, pale block of four storeys with arched grey-blue shades, blank gable with a relief (a grey panel over an ochre block), yellow link between them.
// Guessed: heights and the depth of the terrace, what the relief shows, the rear. The gate lies outside the pictures and is not built.
import { yard } from '../yardwall.js';

export default kit => {
  const T = yard(kit), { root, box, panel, run, pic, face, side, land } = T, brick = '#97614d';
  const cell = i => i%9 === 4 ? pic.brick(brick,'#7c3f2e',true) : pic.brick(brick,'#7c3f2e',false);
  // the wall bends with the road at both ends
  run([[-24,0],[0,0],[40,0],[58,.2]],{ base: 1.15, stone: pic.rubble(), cap: '#e5c79a', fence: 1.02, bay: 1.65, cell, post: { w: .2, h: .16, col: '#a4705a', cap: '#c98a66' } });
  run([[-22,-6],[8,-6],[57,-6]],{ base: 2.7, stone: pic.rubble(), cap: '#b5afa4', bay: 5 });
  // main block, its front turned a little from the street
  const y = land(30,-12), W = 47.1, a = Math.atan2(-4.7,46.9);
  const bay = kit.paint(256,256,g => { g.fillStyle = '#f3efe8'; g.fillRect(-4,-4,264,264); g.fillStyle = '#e7a95c'; g.fillRect(-4,34,30,222); g.fillStyle = '#4e5c68'; g.fillRect(40,92,176,84); g.fillStyle = '#8598a5'; g.fillRect(40,92,176,30); g.fillStyle = '#f6f4ef'; for (let i=0;i<5;i++) g.fillRect(38+i*44,90,5,88); g.fillRect(38,120,180,4);
    g.fillStyle = '#8fa4b1'; g.beginPath(); g.moveTo(28,94); g.quadraticCurveTo(36,30,128,26); g.quadraticCurveTo(220,30,228,94); g.closePath(); g.fill(); g.strokeStyle = '#738997'; g.lineWidth = 3; for (let i=1;i<7;i++) { g.beginPath(); g.moveTo(128,26); g.lineTo(28+i*28.6,94); g.stroke(); } g.fillStyle = '#d9d4ca'; g.fillRect(-4,-4,264,16); g.fillRect(-4,214,264,8); });
  T.at(9,y,-14.5,a,() => {
    box(0,W,-1,13.4,-12.2,0,'#f1ede6'); face(0,W,.3,13.1,.03,bay,4.3,3.2); side(-12.2,0,.3,13.1,W+.03,1,bay,4,3.2); side(-12.2,0,.3,13.1,-.03,-1,bay,4,3.2);
    box(-.5,W+.5,13.3,13.62,-12.8,1,'#8fa3b0');
  });
  // gable with one sloping roof and a relief
  const q = land(2,-12); T.slab([[-2,q-1],[5.4,q-1],[5.4,q+10.7],[-2,q+9.5]],-18.5,-10.4,'#efece6'); T.beam([-2.4,q+9.56,-14.4],[5.8,q+10.88,-14.4],8.9,.24,'#9aa9b2');
  for (const [l,r,h,k,c,z] of [[.3,3.1,6.2,8.2,'#dcc08a',.1],[.65,2.75,7.1,9.6,'#b9c0c6',.16],[1,2.4,4.7,6.2,'#d9b995',.1]]) box(l,r,q+h,q+k,-10.4,-10.4+z,c);
  // link with open galleries
  for (let f=0;f<3;f++) { box(5.4,9.6,q+f*3,q+f*3+1.1,-19,-14.6,'#e9b96f'); box(5.4,9.6,q+f*3+2.8,q+f*3+3,-19,-14.4,'#f1ede6'); }
  return root;
};
