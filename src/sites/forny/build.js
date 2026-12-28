// Forny (white boards over brown awnings, a tall beige house with louvred walls and a mint side), Thẩm mỹ Ngọc Huệ (dark red board over the whole front), hairdresser Tuyền.
import { tools } from '../nhathovungtau/build.js';
import plan from './plan.js';

export default kit => {
  const T = tools(kit, plan.turn), { box, text, quad } = T, p = kit.paint, F = .6;
  const inside = p(96, 60, g => { g.fillStyle = '#15171a'; g.fillRect(-2, -2, 100, 64); g.fillStyle = '#2c3035'; g.fillRect(6, 8, 38, 50); g.fillRect(52, 8, 38, 50); g.fillStyle = '#5a5145'; g.fillRect(12, 34, 20, 20); g.fillRect(62, 30, 14, 24); });
  const louvre = (c, d) => p(48, 32, g => { g.fillStyle = c; g.fillRect(-2, -2, 52, 36); g.fillStyle = d; for (const y of [3, 19]) { g.fillRect(3, y, 19, 10); g.fillRect(26, y, 19, 10); } });
  const shop = (a, b, awning, trim) => { T.panel(a + .15, b - .15, 0, 2.9, F + .03, '#ffffff', { cell: inside, su: 2.4, sv: 2.9, glow: .5 }); quad([a, 2.55, F + 2.3], [b, 2.55, F + 2.3], [b, 3.35, F + .05], [a, 3.35, F + .05], awning); quad([b, 2.55, F + 2.3], [a, 2.55, F + 2.3], [a, 3.35, F + .05], [b, 3.35, F + .05], awning); box(a, b, 2.2, 2.56, F + 2.28, F + 2.32, trim); };
  const forny = (x, y) => { text('Forny', x - .55, y + .15, F + .92, 2.5, 1.15, '#b5455a', { glow: .9 }); text(['With', 'Nuts'], x + 1.35, y + .1, F + .92, 1, 1, '#c46a78', { px: 110, py: 110, glow: .9 }); };

  box(-26.5, -22, -.5, 15.9, -16, F, '#e8d9bd'); T.panel(-26, -23.4, 5.9, 15, F + .03, '#ffffff', { cell: louvre('#e9d6b2', '#8d7a58'), su: 1.3, sv: .75 }); box(-23.2, -22.7, 3, 15.9, F, F + .25, '#f1efe9'); T.panel(-22.7, -22.05, 5.9, 15, F + .03, '#ffffff', { cell: louvre('#8fd3bd', '#5c9a87'), su: .65, sv: .75 });
  box(-26.5, -22, 3.3, 5.8, F, F + .88, '#f3f4f3'); forny(-24.2, 4.5); shop(-26.5, -22, '#7d5850', '#f1efec');
  box(-22, -17, -.5, 13, -14, F, '#d9d8d3'); box(-22, -17, 3.3, 5.8, F, F + .88, '#f3f4f3'); box(-22, -17, 5.8, 9.2, F, F + .7, '#6b6c70'); T.ball(-19.4, 7.5, F + .7, 1.1, .8, .12, '#c9cac8', { n: 12, m: 6 }); forny(-19.4, 4.5); shop(-22, -17, '#66605e', '#f1efec');
  for (const x of [-21, -18.9]) box(x, x + 1.2, 10, 11.6, F, F + .04, '#46525a');
  box(-17, -12.3, -.5, 10.4, -14, F, '#d8d2c9'); box(-17, -12.3, 3.3, 9.6, F, F + .6, '#6a1424'); text('THẨM MỸ', -14.6, 8.6, F + .64, 2.4, .7, '#f0e6e2', { glow: .9 }); text('Ngọc Huệ', -14.6, 7.6, F + .64, 3.9, 1.15, '#e3c169', { glow: .9 }); for (let i = 0; i < 4; i++) box(-16.4 + i, -15.7 + i, 4.5, 4.95, F + .6, F + .63, '#e6cfc6'); shop(-17, -12.3, '#5f5a58', '#c8202c'); text('Phun Xăm Phong Thủy', -14.65, 2.38, F + 2.34, 4.2, .34, '#f2d74a', { glow: .9 });
  box(-12.3, -7.9, -.5, 7.2, -12, F, '#e8e6e0'); box(-12.3, -7.9, 3.3, 6.5, F, F + .4, '#c9bf3c'); box(-12.3, -7.9, 3.3, 3.65, F + .4, F + .43, '#2d3f8f'); text('UỐN TÓC VÀ TRANG ĐIỂM', -10.1, 6.05, F + .45, 3.9, .42, '#2d3f8f', { glow: .9 }); text('Tuyền', -9.5, 4.95, F + .45, 2.5, 1.15, '#c43a4e', { glow: .9 }); shop(-12.3, -7.9, '#7fa3a3', '#dfe04a');
  for (const y of [7.2, 10.4]) box(y < 8 ? -12.3 : -17, y < 8 ? -7.9 : -12.3, y, y + .25, -12, F + .15, '#cfcac0');
  kit.lamp(-20, 3, F + 1.6, 5, true); return T.root;
};
