// Seen: white gable with gilded leaves, blue tiled awning and COFFEE BMT; the dark board with 190 over Spa Thu Dương 39; yellow boards of BÁNH KHỌT 18 VŨNG TÀU under a small tiled gable; upright tan slats and a neon ring.
// The name of the slatted café could not be read whole and is left out. Guessed: depths, back walls.
import { row } from '../binhgia.js';

export default kit => {
  const T = row(kit), { box, panel, pane, sign, at, roller, folding, board, word, awning, quad } = T, white = '#e6edf3';
  const gable = (l, r, y, rise, z, out, wall, roof, back = -8) => { const m = (l + r) / 2; T.tris([T.V(l, y, z), T.V(r, y, z), T.V(m, y + rise, z)], wall); quad([r + .3, y - .1, z + out], [r + .3, y - .1, back], [m, y + rise + .1, back], [m, y + rise + .1, z + out], roof, { cell: T.tile, su: 2.4, sv: 2.4 }); quad([l - .3, y - .1, back], [l - .3, y - .1, z + out], [m, y + rise + .1, z + out], [m, y + rise + .1, back], roof, { cell: T.tile, su: 2.4, sv: 2.4 }); T.beam([l - .3, y, z + out], [m, y + rise + .2, z + out], .25, .3, '#f6f7f4'); T.beam([r + .3, y, z + out], [m, y + rise + .2, z + out], .25, .3, '#f6f7f4'); };
  // coffee BMT
  box(0, 7.6, -.5, 7.6, -16, -1.4, white); for (const x of [0, 7.1]) box(x, x + .5, 0, 7.6, -1.4, 0, '#d3dfeb'); box(0, 7.6, 4, 4.3, -1.4, .2, '#f4f6f4'); T.rail(.5, 7.1, 4.3, 0, .9, '#ffffff'); for (const x of [2.4, 5]) T.cyl(x, 4.3, 7.6, -.2, .18, .16, 8, '#f6f7f4'); pane(.8, 3.6, 4.5, 2.6, -1.35); pane(4.1, 6.9, 4.5, 2.6, -1.35);
  gable(0, 7.6, 7.6, 2.4, 0, .4, '#eef2f4', '#8f918c'); panel(2, 5.6, 7.75, 9.4, .06, '#ffffff', { cell: kit.paint(180, 82, g => { g.clearRect(0, 0, 180, 82); g.fillStyle = '#c69a3c'; for (const s of [1, -1]) for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(90 + s * (16 + i * 16), 48 + i * 6, 12, 5, s * (-.7 + i * .3), 0, 7); g.fill(); } g.beginPath(); g.ellipse(90, 24, 7, 17, 0, 0, 7); g.fill(); }), kind: 'cut' });
  box(.5, 7.1, 0, 3.2, -1.3, -1.2, '#2c2e30', { glow: .3 }); pane(3.4, 7, .2, 2.6, -1.1); quad([0, 3, 1.6], [7.6, 3, 1.6], [7.6, 4.1, 0], [0, 4.1, 0], '#2f5f9a', { cell: T.tile, su: 2.4, sv: 1.2 });
  board(.2, 4.2, 2.35, 1, 1.75, '#ecebe4', (g, w, h) => { g.strokeStyle = '#26282a'; g.lineWidth = 6; g.beginPath(); g.arc(w * .14, h / 2, h * .34, 0, 7); g.stroke(); word(g, 'F', w * .14, h * .52, h * .4, '#26282a', { style: 'italic bold', font: 'Georgia, serif' }); word(g, 'coffee BMT', w * .6, h * .52, h * .5, '#26282a', { w: w * .66 }); });
  // Spa Thu Dương 39
  at(7.7, 0, -.5, 0, () => {
    box(0, 5.7, -.5, 5.4, -15, 0, '#cfd8de'); folding(.3, 2.6, 2.4, .05, '#5a6468'); box(2.8, 5.4, 0, 2.5, 0, .05, '#2c3136', { glow: .3 });
    board(0, 5.7, 3.7, 2.2, .3, '#6d8494', (g, w, h) => { word(g, '190', w * .2, h * .45, h * .5, '#dfe9ee', { font: 'Georgia, serif', edge: '#33505f', line: 8 }); word(g, 'Uốn - Ép - Nhuộm', w * .68, h * .35, h * .22, '#eef3f4', { style: 'italic bold', font: 'Georgia, serif', w: w * .56 }); word(g, 'GỘI - MÔI - MI', w * .66, h * .72, h * .2, '#26343c', { w: w * .5 }); });
    awning(0, 5.7, 3, 1.2, .05, '#8b5046', { drop: .1 }); board(0, 5.7, 2.5, .85, 1.3, '#c4343c', (g, w, h) => { g.fillStyle = '#2f8a6a'; g.fillRect(w * .62, -4, w * .4, h + 8); word(g, 'Spa Thu Dương 39', w * .31, h * .48, h * .44, '#fff4d8', { style: 'italic bold', font: 'Georgia, serif', w: w * .56 }); word(g, 'Gội đầu dưỡng sinh', w * .81, h * .5, h * .3, '#fff4d8', { style: 'italic', w: w * .34 }); });
  });
  // BÁNH KHỌT 18
  at(13.5, 0, 0, 0, () => {
    const l = 0, r = 5.5; box(l, r, -.5, 6.6, -18, -.2, '#e2c98f'); box(.3, 5.2, 4.4, 6.6, -.22, -.1, '#caa66a'); gable(.4, 5.1, 6.6, 1.7, -.2, .6, '#b98a5a', '#a8503a', -7);
    box(.2, 5.3, 0, 2.7, -.2, -.1, '#3c3226', { glow: .4 }); box(.2, 1.3, .05, 1.5, .1, .5, '#d8c23a'); panel(.25, 1.25, .1, 1.45, .52, '#ffffff', { cell: kit.sign(['BÁNH KHỌT', '18'], { w: 128, h: 172, bg: '#e2cc3a', fg: '#a82a26' }) });
    awning(l, r, 2.6, 1.2, -.1, '#e9d98a', { text: 'BÁNH KHỌT 18 VŨNG TÀU', fg: '#b3262a', drop: .6, rise: .3 });
    board(l, r, 3, .55, .5, '#e6d23c', (g, w, h) => word(g, 'BÁNH KHỌT 18 VŨNG TÀU', w / 2, h * .54, h * .66, '#1f6a44', { w: w * .92 })); board(l, r, 3.6, 1.6, .5, '#f0dc4c', (g, w, h) => { word(g, 'BÁNH KHỌT', w * .4, h * .24, h * .28, '#1f6a44', { w: w * .7 }); word(g, '18 VŨNG TÀU', w * .42, h * .62, h * .44, '#c42a26', { w: w * .8 }); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w * .9, h * .48, h * .3, 0, 7); g.fill(); g.fillStyle = '#e0a83a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(w * .9 + h * .16 * Math.cos(i * 1.26), h * .48 + h * .16 * Math.sin(i * 1.26), h * .08, 0, 7); g.fill(); } });
  });
  // slatted café
  at(19.1, 0, 0, 0, () => {
    const slat = kit.paint(128, 96, g => { g.fillStyle = '#c9b486'; g.fillRect(-3, -3, 134, 102); for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#a8926450' : '#e0cda0'; g.fillRect(i * 12.8, -3, 9, 102); g.fillStyle = '#5f5038'; g.fillRect(i * 12.8 + 9, -3, 3, 102); } });
    box(0, 6.4, -.5, 7.6, -12, -.1, '#cfc09a'); panel(0, 6.4, 3.4, 7.2, .05, '#ffffff', { cell: slat, su: 2.1, sv: 3.8 }); box(0, 6.4, 7.2, 7.7, -.1, .3, '#d9cba6'); box(0, 6.4, 0, 3, -.1, .02, '#1d1a18', { glow: .15 }); awning(0, 6.4, 3, .64, .05, '#302e30', { drop: .22, rise: .3 });
    // 1143956447384591. Chỉ thấy rõ hai chữ cuối.
    T.text('RO', 2.45, 3.38, .16, 2.65, 1.72, '#f5f5eb');
    panel(4.2, 5.6, 1.3, 2.7, .72, '#ffffff', { cell: kit.paint(128, 128, g => { g.clearRect(0, 0, 128, 128); g.strokeStyle = '#e2c83a'; g.lineWidth = 5; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.stroke(); g.strokeStyle = '#ff5aa8'; g.lineWidth = 6; g.beginPath(); g.moveTo(30, 60); g.quadraticCurveTo(60, 30, 98, 52); g.moveTo(34, 82); g.quadraticCurveTo(66, 60, 96, 78); g.stroke(); }), kind: 'cut', glow: 1.4 });
  });

  // 1686873278925202, 1717805959165958. Hiên tôn xanh liền cổng lưới.
  T.on([1182.78, -2101.08], [1185.28, -2114.57], (l, r) => {
    box(l, 0, -.16, 3.46, -.27, 0, '#a5aba2');
    panel(l + .14, -.18, .07, 2.87, .08, '#3e3d35');
    awning(l, 0, 2.96, 1.56, .06, '#789695', { rise: .28, drop: .55 });
    for (const x of [l, 0]) {
      box(x, x + .1, -.2, 2.96, 1.45, 1.57, '#70766c');
      T.post(x + .05, 1.51, .06);
    }
    T.stop(l, 0, 0, 0, 0, .1, l, .1);
  });

  T.post(-14.65, 21.05, .16);
  // 1717805959165958. Hàng rào lưới ở khúc cua, quán có mái xanh bên cạnh.
  T.on([1179.68, -2092.96], [1182.72, -2100.94], (l, r) => {
    T.rail(l, r, .2, 0, 2.2, '#dbdbca');
    for (const x of [l, 0, r]) box(x - .06, x + .06, -.2, 2.5, -.1, .08, '#eceada');
    T.stop(l, -.1, r, -.1, r, .1, l, .1);
  });

  // 1143956447384591. Góc Nguyễn Trọng Quản: cửa kéo sát tường, không có bạt lớn.
  T.on([1169.6, -2075.3], [1175.4, -2080.3], (l, r) => {
    box(l, r, -.3, 4.4, -7.1, 0, '#edece4');
    roller(l + .26, -.18, .03, 2.75, .05, '#adb2ac');
    folding(.18, r - .26, 2.75, .05, '#a6aca6');
    box(l, r, 2.85, 3.24, 0, .32, '#f4f1e4');
    box(l + .26, -.18, 3.28, 4.2, 0, .12, '#faf8ee');
    box(.18, r - .26, 3.28, 4.2, 0, .12, '#345473');
  });
  // 943859071182627. Façade on the long edge, not the wall facing the side street.
  T.on([1154.3, -2062.54], [1164.78, -2069.55], (l, r) => {
    for (const x of [l, 0]) roller(x + .2, x + r - .2, .08, 2.8, .04, '#dbdcd2');
    awning(l, r, 3, .54, .05, '#f2eee5', { rise: .38 });
    box(l, r, 3.48, 4.24, -.21, 0, '#f5f3ea');
  });
  return T.root;
};
