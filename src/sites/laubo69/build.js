// Seen: long green iron fence, green fascia LẨU BÒ 69 LÊ LAI on a deep canopy; yellow board of number 102 over a railed terrace; Tý Ròm with a green folding gate and a Tiger board;
// black shed and green board 118 CAFE with teal parasols; HOP CAFÉ under a beige awning. Guessed: depths, what stands under the canopy.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, quad, sign, text, on, bars, cyl, stop, pack } = street(kit), dark = '#24282a';
  const ribs = kit.paint(64, 32, g => { g.fillStyle = '#ffffff'; g.fillRect(-2, -2, 68, 36); g.fillStyle = '#00000030'; for (let x = 0; x < 64; x += 8) g.fillRect(x, -2, 3, 36); });
  const iron = (l, r) => { panel(l, r, -.4, 2.5, 0, '#3f8a68', { cell: ribs, su: 1.8, sv: 3 }); panel(-r, -l, -.4, 2.5, 0, '#3f8a68'); stop(l, -.1, r, -.1, r, .05, l, .05); };
  iron(-11, 26); on([215.18, -1531.84], [210.6, -1523], (l, r) => { panel(l, r, -.4, 2.4, -.6, '#b3a184', { cell: ribs, su: 9, sv: .7 }); }); on([210.2, -1522.2], [187.49, -1478.61], iron);
  // canopy with the long green fascia
  const board = kit.paint(900, 128, g => {
    g.fillStyle = '#148246'; g.fillRect(-4, -4, 908, 136); g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const x of [0, 450]) { g.fillStyle = '#f2f4ee'; g.fillRect(x + 12, 22, 74, 82); g.fillStyle = '#4a4a44'; g.beginPath(); g.ellipse(x + 49, 58, 24, 16, 0, 0, 7); g.fill(); g.fillRect(x + 30, 66, 6, 24); g.fillRect(x + 62, 66, 6, 24); g.fillRect(x + 18, 42, 16, 14); g.fillStyle = '#f7e23a'; g.font = 'bold 50px "Helvetica Neue", Arial, sans-serif'; g.fillText('LẨU BÒ 69 LÊ LAI', x + 266, 46, 340); g.fillStyle = '#ffffff'; g.font = 'bold 22px "Helvetica Neue", Arial, sans-serif'; g.fillText('Phở Bò - Lẩu Bò - Chuyên các món về bò', x + 266, 98, 340); }
  });
  box(-7, 27, 4, 5.4, -3.2, -3, '#148246'); panel(-7, 27, 4, 5.4, -2.98, white, { cell: board, su: 17, sv: 1.5, glow: .35 }); box(26.8, 27, 4, 5.4, -16, -3, '#148246'); box(-7, -6.8, 4, 5.4, -16, -3, '#148246');
  quad([-7, 5.3, -3.2], [27, 5.3, -3.2], [27, 6.2, -16], [-7, 6.2, -16], '#77827f'); quad([27, 4.2, -3.2], [-7, 4.2, -3.2], [-7, 5, -16], [27, 5, -16], '#2f3634'); for (const x of [-6, 5, 16, 26]) for (const z of [-3.4, -15.6]) cyl(x, -.4, 5, z, .09, .09, 6, '#5c6664'); panel(-7, 27, -.4, 4.2, -15.8, '#59605c');
  // number 102
  box(-28.4, -12, -.6, 3.2, -9, -.6, dark); box(-28.4, -12, 3.2, 6.6, -9, -4.6, '#3a3f42'); box(-28.6, -11.8, 3.15, 3.4, -9, .8, '#4e5557'); panel(-28.2, -12.2, 3.4, 4.4, -.6, white, { cell: bars('#5b6265', 8), kind: 'cut', su: 2.4, sv: 1 }); panel(-28, -12.4, 3.9, 6.3, -4.55, '#1f2426', { glow: .2 }); panel(-28, -12.4, .1, 2.9, -.55, '#191c1d', { glow: .3 });
  const crab = kit.paint(240, 260, g => { g.fillStyle = '#e8d62c'; g.fillRect(-3, -3, 246, 266); g.fillStyle = '#b3201f'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(120 + s * 60, 34, 30, 15, s * .5, 0, 7); g.fill(); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b3201f'; g.font = 'bold 86px "Times New Roman", serif'; g.fillText('LẨU', 120, 104, 210); g.font = 'bold 44px "Times New Roman", serif'; g.fillText('CUA ĐỒNG', 120, 176, 214); g.fillStyle = '#2c2a22'; g.font = 'bold 30px "Times New Roman", serif'; g.fillText('102 Thống Nhất', 120, 228, 210); });
  box(-20, -17.2, 4.1, 7.1, -.5, -.3, '#8a8f8f'); panel(-20, -17.2, 4.1, 7.1, -.27, white, { cell: crab, glow: .45 }); sign(['BÁNH CUỐN NÓNG'], -24.8, -21.4, 1.7, 1, -.45, '#e8d62c', '#b3201f'); sign('PHỞ BÒ', -17.4, -15.4, .7, 1.4, -.45, '#d8b41e', '#b3201f'); for (const x of [-27.6, -20.6, -12.6]) cyl(x, -.4, 3.2, .6, .05, .05, 5, '#5b6265');
  // Tý Ròm
  box(-37, -29.6, -.6, 3.3, -8, -.6, '#d3d8d4'); const fold = kit.paint(96, 96, g => { g.fillStyle = '#1f6b41'; g.fillRect(-3, -3, 102, 102); g.strokeStyle = '#7fc79c'; g.lineWidth = 2; for (let x = -96; x < 96; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 96, 96); g.moveTo(x + 96, 0); g.lineTo(x, 96); g.stroke(); } }); panel(-36.6, -30, .05, 2.6, -.55, white, { cell: fold, su: 2.2, sv: 2.6 });
  sign('QUÁN LẨU TÝ RÒM', -36.8, -29.8, 2.65, .7, -.4, '#1d1f20', '#f2b81e'); quad([-37.2, 3.3, .9], [-29.4, 3.3, .9], [-29.4, 3.7, -.6], [-37.2, 3.7, -.6], '#3a3e40');
  const tiger = kit.paint(400, 200, g => { g.fillStyle = '#e9edf0'; g.fillRect(-3, -3, 406, 206); g.fillStyle = '#1b3f9a'; g.beginPath(); g.moveTo(-3, -3); g.lineTo(190, -3); g.lineTo(130, 206); g.lineTo(-3, 206); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e8862a'; g.font = 'bold 44px "Times New Roman", serif'; g.fillText('Tiger', 72, 160, 116); g.beginPath(); g.ellipse(78, 70, 26, 44, .2, 0, 7); g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 5; for (let y = 40; y < 108; y += 14) { g.beginPath(); g.moveTo(60, y); g.lineTo(98, y + 5); g.stroke(); } g.fillStyle = '#1b3f9a'; g.font = 'bold 26px Arial, sans-serif'; g.fillText('QUÁN LẨU', 280, 46, 190); g.font = 'bold 66px Arial, sans-serif'; g.fillText('TÝ RÒM', 280, 106, 210); });
  box(-37, -30.4, 3.8, 6.6, -.7, -.5, '#8a8f8f'); panel(-37, -30.4, 3.8, 6.6, -.47, white, { cell: tiger, glow: .35 });
  // black shed, 118 Cafe and parasols
  quad([-64, 4.4, .4], [-44, 4.4, .4], [-44, 5.4, -16], [-64, 5.4, -16], '#3b4042'); quad([-44, 4.38, .4], [-64, 4.38, .4], [-64, 5.38, -16], [-44, 5.38, -16], '#1e2223'); panel(-64, -44, -.4, 4.8, -15.8, '#232829'); for (const x of [-63.6, -54, -44.4]) { box(x - .08, x + .08, -.4, 4.5, .1, .26, dark); box(x - .08, x + .08, -.4, 5, -15.7, -15.5, dark); } panel(-54, -44.4, -.3, 1.7, .1, '#5c8a72', { cell: ribs, su: 1.6, sv: 2 });
  box(-65, -58.4, 4.5, 6.6, .1, .3, '#1f5a3c'); sign('118 CAFE', -65, -58.4, 4.5, 2.1, .33, '#1f5a3c', '#e9efe6'); quad([-66, 3, 1.5], [-54.4, 3, 1.5], [-54.4, 3.5, .1], [-66, 3.5, .1], '#2f8a5c');
  for (const x of [-50.5, -55.8, -61, -66.6, -72]) { cyl(x, -.3, 2.5, 1.9, .05, .05, 5, '#5b6265'); cyl(x, 2.2, 2.9, 1.9, 1.8, .04, 6, '#2f8c84'); }
  // Hop Café
  box(-82, -72.4, -.6, 3.4, -5, -.6, '#2b2826'); quad([-82.2, 3.2, 1.6], [-72.2, 3.2, 1.6], [-72.2, 3.9, -.8], [-82.2, 3.9, -.8], '#cbb58c'); panel(-82.2, -72.2, 2.85, 3.2, 1.61, '#b89f73'); text('HOP CAFÉ', -77.4, 1.95, -.52, 4.4, .8, '#e6e2da', { glow: .6 }); panel(-81.6, -72.8, .1, 1.9, -.54, '#171716', { glow: .35 });
  return pack();
};
