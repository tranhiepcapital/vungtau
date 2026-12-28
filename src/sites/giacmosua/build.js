// White house with round balconies over the milk shop "Giấc mơ sữa Vinamilk", and the tan house with tiled gables and paired columns over Guardian.
import { tools } from '../nhathovungtau/build.js';
import { drawLogo } from '../logo.js';
import plan from './plan.js';
export const logos = ['guardian-word-w'];

export default kit => {
  const T = tools(kit, plan.turn), { box, text, slab, quad, cyl, plan: lying } = T, p = kit.paint, n = kit.small ? 8 : 14, tan = '#d6b283', tile = '#bd6a42';
  const glass = p(96, 60, g => { g.fillStyle = '#1c2a38'; g.fillRect(-2, -2, 100, 64); g.fillStyle = '#2f7fc0'; g.fillRect(0, 0, 96, 5); for (const x of [0, 46, 91]) g.fillRect(x, 0, 5, 60); g.fillStyle = '#7e97a6'; g.fillRect(9, 9, 32, 48); g.fillRect(55, 9, 32, 48); });
  // round balconies
  box(-5.3, 0, -.5, 15.5, -6, 0, '#eceeea'); T.panel(-5.1, -.2, 0, 3.2, .04, '#ffffff', { cell: glass, su: 2.4, sv: 3.2, glow: .5 });
  const arc = (r, k = 0) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * i / n; return [-2.65 + Math.cos(a) * r, Math.sin(a) * r * .75 + k]; });
  for (let y = 5.6; y < 15; y += 3.2) { lying(arc(2.65), y - .3, y, '#f7f8f6'); lying(arc(2.7), y - .12, y + .02, '#a08f86'); const a = arc(2.55); for (let i = 0; i < n; i++) { const [x0, z0] = a[i], [x1, z1] = a[i + 1]; for (const h of [.35, .7, 1.05]) T.beam([x0, y + h, z0], [x1, y + h, z1], .05, .05, '#8fa7a0', { fine: h < 1 }); T.beam([x0, y, z0], [x0, y + 1.05, z0], .04, .04, '#8fa7a0', { fine: true }); } box(-3.9, -1.4, y, y + 2.4, 0, .05, '#4e5d66'); }
  for (const x of [-5.1, -.2]) cyl(x, 3.4, 15.5, .9, .2, .2, 8, '#f3f4f1'); lying(arc(2.9), 15.2, 15.5, '#f7f8f6');
  box(-5.6, -.1, 3.3, 5, .1, .4, '#2546a0'); text('Giấc mơ sữa', -3.4, 4.05, .44, 3.9, .75, '#ffffff', { glow: 1 }); T.ball(-3.6, 4.7, .4, .55, .24, .06, '#eef3f7', { n: 12, m: 6 }); box(-5.6, -.1, 2.85, 3.3, .1, .36, '#16285e');
  // blade sign, read by those who ride up
  box(-1.05, -.85, 3.7, 5.5, .3, 2.1, '#1f3a92'); for (const s of [1, -1]) T.at(-.95 + s * .13, 4.6, 1.2, s * Math.PI / 2, () => text(['CỬA HÀNG SỮA', 'Vinamilk'], 0, 0, 0, 1.6, .9, '#ffffff', { px: 240, py: 130, glow: 1 }));

  // tall board of "Trang" between the two houses, read by those who ride down from the hill (467944949450325)
  box(-5.62, -5.4, 3.5, 8.1, .5, 2.3, '#f3f5f7'); box(-5.62, -5.4, .4, 3.4, .5, 1.7, '#1f4f9a'); T.at(-5.38, 0, 1.4, Math.PI / 2, () => { text('Trang', 0, 7.45, .01, 1.6, .85, '#d02a35', { glow: .5 }); text(['CHO THUÊ', 'BÀN GHẾ', 'CHÉN DĨA'], 0, 5.6, .01, 1.65, 2.2, '#2347a8', { px: 220, py: 300, glow: .5 }); });
  box(-7.6, -5.7, 3.35, 4.2, .62, .72, '#f3f5f7'); text('Trang', -6.65, 3.8, .74, 1.5, .5, '#d02a35');

  // tan house: ground floor shop, gallery with paired columns, two tiled gables
  box(-14.6, -5.5, -.5, 7, -10, -1.4, tan); box(-14.6, -5.5, -.5, 3.4, -1.4, .3, tan); T.panel(-14.3, -5.8, 0, 2.7, .34, '#ffffff', { cell: glass, su: 3, sv: 2.7, glow: .7 }); box(-14.7, -5.4, 2.7, 3.2, .3, 1.4, '#c23b34'); box(-14.7, -5.4, 3.2, 4.4, .3, .62, '#d9694a'); T.panel(-14.7, -5.4, 3.2, 4.4, .64, '#ffffff', { glow: .8, cell: p(620, 80, g => { g.fillStyle = '#d9694a'; g.fillRect(-4, -4, 628, 88); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 21px Arial, sans-serif'; g.fillText('sức khỏe và sắc đẹp', 112, 48, 190); if (!drawLogo(kit, g, 'guardian-word-w', [222, 8, 244, 64])) { g.font = 'bold 60px Arial, sans-serif'; g.fillText('guardian', 344, 40, 244); } }) });
  box(-14.6, -5.5, 4.4, 4.6, -1.4, .5, '#e3c79c'); for (const x of [-14.3, -11.9, -11.3, -8.9, -8.3, -5.9]) { cyl(x, 4.6, 6.7, .1, .2, .16, 8, '#e9d3ae'); box(x - .27, x + .27, 6.7, 6.95, -.2, .4, '#c99e68'); } for (let x = -14.2; x < -5.8; x += .42) cyl(x, 4.65, 5.3, .35, .07, .07, 5, '#ead6b4', { fine: true }); box(-14.6, -5.5, 5.3, 5.42, .25, .45, '#e3c79c');
  box(-14.7, -5.4, 6.95, 7.25, -1.4, .6, '#e3c79c'); for (const x of [-13, -10, -7.1]) { const h = x === -10 ? 2.1 : 1.5, r = x === -10 ? 1.9 : 1.35; slab([[x - r, 7.25], [x + r, 7.25], [x, 7.25 + h]], .1, .35, tan); for (const s of [1, -1]) { const A = [x + s * (r + .3), 7.15, .8], B = [x, 7.4 + h, .8], C = [x, 7.4 + h, -4], D = [x + s * (r + .3), 7.15, -4]; quad(...(s > 0 ? [A, D, C, B] : [D, A, B, C]), tile); T.beam(A, B, .12, .2, '#e9d3ae'); } box(x - .3, x + .3, 7.5, 8.2, .35, .4, '#5a4632'); }
  box(-12, -6, 7, 10.6, -9, -4, '#d9bd90'); box(-11, -9.6, 8, 10, -4, -3.95, '#8fa39f'); return T.root;
};
