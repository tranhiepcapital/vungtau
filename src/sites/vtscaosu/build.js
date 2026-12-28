// Seen: rough stone footing with a brick coloured fence up to the junction and the traffic board with an eye and a steering wheel; then stone with grey concrete posts and panels cast in a leaf pattern under dense trees;
// grey board CAO SU HOTEL with the frame letters FITA on it, brick gate pillars with black boards, coffee board on the corner. Guessed: heights, what stands behind the trees. The upper line of the traffic board and the small print are left out.
import { yard } from '../yardwall.js';
import { street } from '../vothisau.js';
export default kit => {
  const T = yard(kit), { box, panel, pic, sign, text, stop } = T, { wall, on } = street(T, kit), brick = '#97614d';
  wall(1030, 1096, 11.9, { base: 1.15, stone: pic.rubble(), cap: '#e5c79a', fence: 1.02, bay: 1.65, cell: i => pic.brick(brick, '#7c3f2e', i % 9 === 4), post: { w: .2, h: .16, col: '#a4705a', cap: '#c98a66' } });
  on(1089, 1095.4, 11.2, (l, r) => {
    const eye = kit.paint(384, 288, g => { g.fillStyle = '#dfeef5'; g.fillRect(-3, -3, 390, 294); g.fillStyle = '#49a3c7'; g.fillRect(-3, 158, 390, 134); g.strokeStyle = '#17678c'; g.lineWidth = 4; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(192, 150); g.lineTo(i * 35, 236); g.stroke(); } g.fillStyle = '#eef6f8'; g.strokeStyle = '#3e4a54'; g.lineWidth = 5; g.beginPath(); g.moveTo(26, 150); g.quadraticCurveTo(192, -40, 358, 150); g.quadraticCurveTo(192, 300, 26, 150); g.fill(); g.stroke(); g.strokeStyle = '#20262c'; g.lineWidth = 15; g.beginPath(); g.arc(192, 138, 66, 0, 7); g.stroke(); g.fillStyle = '#20262c'; g.beginPath(); g.moveTo(122, 122); g.lineTo(262, 122); g.lineTo(204, 158); g.lineTo(202, 204); g.lineTo(182, 204); g.lineTo(180, 158); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = 'bold 25px Arial'; g.fillText('CẨN THẬN KHI ĐI - CHÚ Ý KHI LÁI', 192, 274, 368); });
    T.at(0, 0, 0, -.5, () => { panel(l, r, 2.1, 6.4, 0, '#ffffff', { cell: eye }); box(l, r, 2.05, 6.45, -.08, -.02, '#8c9aa0'); for (const x of [l + 1, 0, r - 1]) box(x - .06, x + .06, -.3, 2.2, -.14, -.02, '#8c9aa0'); });
  });
  // concrete panels cast in a leaf pattern
  const leaf = kit.paint(256, 128, g => { g.fillStyle = '#8f9088'; g.fillRect(-3, -3, 262, 134); g.fillStyle = '#2f3a2c'; g.fillRect(8, 20, 240, 88); g.fillStyle = '#c9cac2'; g.fillRect(-3, 60, 262, 6); for (let i = 0; i < 9; i++) for (const y of [40, 86]) { const x = 22 + i * 27; g.beginPath(); g.ellipse(x - 6, y, 4.5, 17, .5, 0, 7); g.ellipse(x + 6, y, 4.5, 17, -.5, 0, 7); g.fill(); g.fillRect(x - 13, y - 21, 26, 3); } });
  const old = { base: .8, stone: pic.rubble(), cap: '#a3a49b', fence: 1.25, bay: 3.1, cell: () => leaf, post: { w: .3, h: .12, col: '#a6a79e', cap: '#b9bab2' } };
  wall(1110, 1130, 11.4, old); wall(1157.5, 1298, 11.9, old);
  // 533243932911668, 525322380486810. Bỏ bảng quảng cáo ở góc cổng.
  wall(1130, 1136, 11.4, old);
  on(1146, 1157.5, 9.2, (l, r) => { box(l, r - .8, -.5, .55, -.35, .1, '#5a5a56'); box(l, r - .8, .55, 2.35, -.3, 0, '#686f78'); text('CAO SU HOTEL', 1.55, 1.48, .09, 6.3, 1.34, '#f4f5f3', { glow: .7 }); panel(l + .6, r - 1.4, .68, .86, .03, '#c9cdce'); text('FITA', r - 3.4, 2.85, -.1, 2.4, .95, '#eceeed', { glow: .7 }); for (const x of [l, r-.98]) box(x,x+.18,-.4,2.35,-2.65,-.3,'#686f78');
    stop(l,-2.65,r-.8,-2.65,r-.8,.1,l,.1); });
  for (const s of [1136.9, 1145.4]) on(s - .45, s + .45, 11.6, (l, r) => { box(l, r, -.5, 2.7, -.4, .4, '#8a4a38'); panel(l + .08, r - .08, .9, 2.3, .42, '#d7e0d4'); box(l, r, 2.9, 4.2, -.1, .1, '#25282a'); panel(l + .1, r - .1, 3.5, 3.6, .11, '#d8dadb'); panel(l + .1, r - .1, 3.25, 3.35, .11, '#d8dadb'); T.post(0, 0, .5); });
  // 965983222024423. Tường trắng và hộp kỹ thuật, bảng hồng không rõ chữ.
  wall(1141, 1165, -13, { base: 2.35, col: '#dfded7', cap: '#b9b8b5', bay: 4, fence: 0,
    post: { w: .32, h: .18, col: '#eeede8' } });
  on(1147, 1150, -11.6, () => {
    box(-.75,.75,0,1.9,-.6,.3,'#eaece9');
    panel(-.65,.65,.25,1.8,.32,'#c4cbc9');
    T.at(0,0,.4,1.2, () => {
      box(-.05,.05,0,3.6,-.1,0,'#646967');
      panel(-.65,.65,2.5,3.5,.02,'#c5235a');
      panel(-.55,.55,2.8,3,.04,'#f8e4e8');
    });
    T.post(0,0,.8);
  });
  return T.root;
};
