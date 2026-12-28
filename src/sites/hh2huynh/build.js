// Đoán: phía sau.
import { shops } from '../hh2.js';

export default kit => {
  const { box, panel, art, cloth, awn, room, stools, pack } = shops(kit), fine = {}, W = '#ffffff', serif = 'Georgia, "Times New Roman", serif', mint = '#8fc3a8';
  const inside = room(['#a8352c', '#c9a24a', '#8d9294', '#d9d5cc', '#5d7f6a']);
  box(-7.2, 6, -.4, 3.9, -5.6, -3.4, '#cfe0d4'); box(-7.2, 6, 3.1, 3.9, -3.4, -.1, '#dfe5de'); box(-7.2, -7.05, -.4, 3.9, -3.4, -.1, '#d9dcd4'); box(5.85, 6, -.4, 3.9, -3.4, -.1, '#e6e6e0'); panel(-7, 5.8, 0, 3.1, -3.35, W, { cell: inside, su: 4.3, sv: 3.1, glow: .7 }); box(-7.2, 6, -.4, .1, -3.4, .1, '#a9524a');
  for (const [x, c] of [[-7.2, mint], [-6.6, W], [-2.6, W], [-1.9, mint], [1.6, mint], [2.3, W], [5.55, mint]]) box(x, x + .45, -.3, 3.1, -.5, -.05, c);
  box(-7.2, 6, 3.75, 5.6, -.3, 0, '#c7b52a');
  art(-7.2, -.1, 3.8, 5.55, .03, '#efdf2e', (g, t, w, H) => { g.fillStyle = '#2f6b45'; g.beginPath(); g.ellipse(36, H * .5, 27, 22, 0, 0, 7); g.fill(); g.fillStyle = '#e9e6da'; g.beginPath(); g.ellipse(36, H * .5, 21, 16, 0, 0, 7); g.fill(); t('PHỞ', .33, .5, .34, .8, '#b3182a', '900', serif); t('Huỳnh Anh', .76, .4, .42, .52, '#1f7a4c', 'bold', serif); t('19 HOÀNG HOA THÁM, TP VŨNG TÀU', .76, .82, .44, .17, '#22304f'); }, { glow: .7 });
  art(-.1, 1.95, 3.8, 5.55, .03, '#efdf2e', (g, t) => { t('BÚN BÒ', .5, .3, .84, .38, '#27539a'); t('GIÒ HEO', .5, .72, .84, .38, '#27539a'); }, { glow: .7 });
  art(2, 6, 3.75, 5.5, .06, '#efdf2e', (g, t) => { t('HỦ TIẾU', .33, .36, .6, .5, '#b3182a', '900', serif); t('BÒ KHO', .8, .22, .32, .26, '#27539a'); t('SƯỜN BÒ', .8, .5, .32, .26, '#27539a'); t('BÁNH MÌ BÒ KHO', .42, .82, .76, .27, '#22304f'); }, { glow: .7 });
  const st = cloth('#e9eeec', '#5d9aa8', 6); awn(-7.4, -1.1, 3.7, .05, 3.15, 1.7, st); awn(-1, 2, 3.7, .05, 3.2, 1.5, st); awn(2, 6.8, 3.65, .08, 3.1, 1.8, cloth('#eceeea', '#d9dcd6', 6));
  art(-7.4, -1.1, 2.72, 3.15, 1.72, '#e9ecea', (g, t) => { t('PHỞ BÒ', .2, .53, .24, .82, '#b98fa0'); t('HỦ TIẾU SƯỜN', .66, .53, .46, .82, '#2f95b8'); }, { h: 40 }); art(-1, 2, 2.78, 3.2, 1.52, '#e9ecea', (g, t) => t('PHỞ BÒ', .62, .53, .5, .82, '#b3405a'), { h: 40 }); art(2, 6.8, 2.68, 3.1, 1.82, '#e9ecea', (g, t) => t('HỦ TIẾU SƯỜN', .47, .53, .78, .84, '#2f95b8'), { h: 40 });
  box(3, 5, .1, .95, .1, .8, '#e6d83a'); box(3.05, 4.95, .95, 2.1, .15, .75, '#a8352c'); panel(3.1, 4.9, 1.05, 1.9, .77, W, { cell: inside, glow: .9 }); art(3, 5, 2.1, 2.4, .8, '#e6d83a', (g, t) => t('PHỞ - BÚN BÒ', .5, .52, .84, .7, '#b3182a'), { h: 32 }); art(3, 5, .15, .9, .82, '#e6d83a', (g, t) => { t('PHỞ', .5, .3, .5, .42, '#b3182a'); t('HỦ TIẾU', .5, .74, .7, .36, '#27539a'); }, { h: 56 });
  const post = kit.paint(28, 128, g => { g.fillStyle = '#eceae2'; g.fillRect(-3, -3, 34, 134); g.save(); g.translate(14, 64); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 21px "Helvetica Neue", Arial, sans-serif'; g.fillStyle = '#22304f'; g.fillText('HUỲNH ANH', 0, 0); g.restore(); }); for (const x of [-7, 5.95]) { box(x, x + .4, .1, 2.1, 1.1, 1.4, '#eceae2'); panel(x, x + .4, .1, 2.1, 1.42, W, { cell: post, glow: .4 }); }
  for (const [x, z] of [[-5.6, -.9], [-3.8, -1.2], [-1, -.8], [.6, -1.1]]) { box(x - .5, x + .5, .7, .75, z - .35, z + .35, '#c3c8c6'); box(x - .04, x + .04, .1, .7, z - .04, z + .04, '#777', fine); stools([[x - .75, z], [x + .75, z], [x, z + .6]], '#c02530', .45); }
  for (const x of [-6, -3, 0, 4.4]) { box(x, x + .05, 5.5, 6.2, -.1, -.05, '#3a3d40', fine); box(x - .2, x + .2, 6.15, 6.3, 0, .3, '#2a2d30', fine); } kit.lamp(-4, 3, .8, 6); kit.lamp(4, 3, 1, 6);
  return pack();
};
