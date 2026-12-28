// Vui Hotel & Apartment (85A) and the white house at 162. Seen by night, trip of 18/5/2025: narrow brown-grey tower whose window bays are outlined in warm light, brown disc with yellow "Vui" and
// "Hotel & Apartment" under it, black bulb-edged board "Vui Hotel & Apartment" at the kerb; at 162 white panels with a long outside stair lit from below and an oval lamp. Guessed: the number of floors, the backs, colours by day.
import { hotels } from '../phanchutrinh.js';
import { VUI, CHIIC, BAR } from './plan.js';

export default kit => {
  const H = hotels(kit), { T, front, blade, board, put, house, stand, lamp } = H, glowy = '#ffe9b0', yellow = '#ffe21f';
  stand(VUI, p => { const c = '#8d7f74'; house(VUI, 26, c, H.pane(c, 24, 34), 3.6, 3.2, { y0: 7 });
    front(p, w => { T.panel(-w / 2, w / 2, 7.2, 26, .07, '#ffffff', { cell: H.pic(96, 64, '#7a4a38', ['#d8d2c8', 10, 8, 76, 46], ['#4b555c', 14, 12, 32, 38], ['#59646b', 50, 12, 32, 38]), su: w, sv: 3.13, glow: .3 });
      for (let i = 1; i < 6; i++) { const y = 7.2 + i * 3.13; T.box(-w / 2, w / 2, y - .5, y + .1, 0, .8, '#6b3f30'); T.box(-w / 2, w / 2, y + .1, y + .2, .7, .85, glowy, { glow: 1 }); if (i > 1) for (const s of [-1, 1]) T.box(s * w / 2 - .06, s * w / 2 + .06, y - 3, y, .7, .82, glowy, { glow: 1 }); }
      T.put(new kit.THREE.CylinderGeometry(1.35, 1.35, .3, 18).rotateX(Math.PI / 2).translate(0, 7.2, .5), '#5b3521', { glow: .3 }); T.text('Vui', 0, 7.2, .7, 2.2, 1.7, yellow, { glow: 1 }); T.text('Hotel & Apartment', 0, 5.2, .5, w - .3, .85, yellow, { glow: 1 }); T.box(-w / 2, w / 2, 4.6, 6, 0, .4, '#2c2523');
      put(-w / 2 + .3, w / 2 - .3, 0, 3.8, .08, H.lit, .4); lamp(0, 3.6, 1.5, 6);
      const cell = board(200, 280, '#1a1512', [['Vui', 100, 62, 92, '#e7b36a'], ['Hotel', 100, 140, 44, '#e7b36a'], ['&', 100, 184, 34, '#e7b36a'], ['Apartment', 100, 232, 38, '#e7b36a']], g => { g.strokeStyle = '#fff1c4'; g.lineWidth = 12; g.strokeRect(6, 6, 188, 268); });
      const x = w / 2 - .3; T.box(x - .1, x + .1, 0, 3, 1.2, 1.4, '#4a4642'); blade(x, 3, 5.7, 1.9, cell, '#1a1512', 1, .3); blade(x, 2.1, 2.9, 1.6, board(160, 80, '#1fa99a', [['HOTEL', 80, 42, 48]]), '#e9efee', 1, .4); lamp(x, 4, 2, 4); }); });
  stand(CHIIC, p => { const c = '#e6e6e4', dark = '#3c4148'; T.plan(p, 6, 20, c); T.plan(p, -1, 6, '#cfcfcd'); T.plan(H.out(p, .15), 20, 21, '#f4f4f2'); front(p, w => { T.panel(-w / 2, w / 2, 6.6, 19.8, .06, '#ffffff', { cell: H.pic(64, 64, c, [dark, 6, 10, 22, 40], [dark, 38, 10, 20, 40]), su: w, sv: 3.3, glow: .2 }); T.box(-w / 2, w / 2, 5.8, 6.2, -.1, 1.6, dark);
      for (let i = 0; i < 10; i++) T.box(-w / 2 + i * w / 10, -w / 2 + (i + 1) * w / 10, 3.1 - i * .3, 3.3 - i * .3, .3, 1.5, '#5a5f66'); T.beam([-w / 2, 3, 1.6], [w / 2, 0, 1.6], .1, .3, dark); for (let i = 0; i < 5; i++) T.box(-w / 2 + .4 + i * w / 5, -w / 2 + .7 + i * w / 5, 2.7 - i * .6, 2.8 - i * .6, 1.6, 1.7, '#fff2cf', { glow: 1 });
      const o = new kit.THREE.CylinderGeometry(.75, .75, .22, 18).scale(1.5, 1, 1).rotateX(Math.PI / 2).translate(0, 5, 2.2); T.put(o, '#ffffff', { glow: 1 }); lamp(0, 4.6, 2.4, 7, false); }); });
  stand(BAR, p => {
    T.plan(p,-1,4.2,'#d9d5ce');
    front(p,w => {
      const a = w/2;
      put(-a,a,0,2.65,.1,H.lit,.5);
      // Chưa đọc rõ chữ trong vòng sáng.
      const neon = board(240,64,'#253caa',[],g => {
        g.strokeStyle = '#ca58d8'; g.lineWidth = 5; g.strokeRect(4,4,232,56);
        g.strokeStyle = '#85caff'; g.beginPath(); g.ellipse(120,34,54,23,0,0,7); g.stroke();
        g.fillStyle = '#fd648a'; g.fillRect(83,45,74,4);
      });
      put(-a,a,2.65,4,.16,neon,1);
      blade(-a+.2,2.65,3.95,1.25,neon,'#253caa',1);
      lamp(0,3,1,4,false);
    });
  });
  return T.root;
};
