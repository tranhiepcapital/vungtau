import * as THREE from 'three';

// One 2048 px sheet for every sign, plate, banner, flag and leaf. Cells are counted in units of 128 px.
export const U = 16, PX = 128;
export const SIGN = { noEntry: 0, noParking: 1, noStop: 2, stop: 3, limit40: 4, limit50: 5, giveWay: 6, crossroad: 7, children: 8, crossing: 9, parking: 10, bus: 11, oneWay: 12, keepRight: 13, slow: 14, noTruck: 15 };
export const at = (x, y) => (y * U + x) / 255;
export const signAt = i => at(i % 8 * 2, i >> 3 << 1);
export const NAMEPLATE = at(0, 4), bannerAt = i => at(i % 2 * 8, 7 + (i >> 1)), pennantAt = i => at(i * 2, 11), boardAt = i => at(4 + i * 2, 4);
export const FLAG = at(8, 11), LEAF = at(8, 13), BLOOM = at(10, 13), BLADE = at(12, 13), OFFER = at(14, 13), CART = at(8, 15), DANGER = at(12, 15), GLASS = at(13, 15), BUS = at(14, 15);

const RED = '#c4161c', BLUE = '#1557ae', YEL = '#ffd21f', INK = '#15171a';

export function makeAtlas() {
  const c = document.createElement('canvas'); c.width = c.height = U * PX;
  const g = c.getContext('2d'), P = Math.PI;
  const rnd = n => Math.abs(Math.sin(n * 12.9898 + 4.1) * 43758.5453) % 1;
  const cell = (x, y, w, h, fn) => { g.save(); g.translate(x * PX, y * PX); g.beginPath(); g.rect(0, 0, w * PX, h * PX); g.clip(); fn(w * PX, h * PX); g.restore(); };
  const disc = (r, col) => { g.beginPath(); g.arc(128, 128, r, 0, P * 2); g.fillStyle = col; g.fill(); };
  const poly = (p, col) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fillStyle = col; g.fill(); };
  const text = (s, x, y, size, col, max, weight = 700) => { g.font = `${weight} ${size}px Arial, "Helvetica Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y, max); };
  const line = (p, w, col, cap = 'butt') => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.lineWidth = w; g.strokeStyle = col; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); };
  const ring = (inner = '#f7f7f4') => { disc(124, '#f4f4f0'); disc(119, RED); disc(90, inner); };
  const warn = (down) => { const p = down ? [6, 22, 250, 22, 128, 236] : [6, 234, 250, 234, 128, 20], q = down ? [48, 46, 208, 46, 128, 188] : [48, 210, 208, 210, 128, 68]; poly(p, RED); poly(q, down ? '#f7f7f4' : YEL); };
  const walker = (x, y, s, col) => {
    g.beginPath(); g.arc(x, y - 46 * s, 10 * s, 0, 7); g.fillStyle = col; g.fill();
    line([x, y - 34 * s, x - 2 * s, y], 15 * s, col, 'round'); line([x - 2 * s, y, x + 17 * s, y + 24 * s, x + 18 * s, y + 46 * s], 9 * s, col, 'round'); line([x - 2 * s, y, x - 10 * s, y + 24 * s, x - 24 * s, y + 42 * s], 9 * s, col, 'round');
    line([x, y - 30 * s, x + 20 * s, y - 8 * s], 7 * s, col, 'round'); line([x, y - 30 * s, x - 18 * s, y - 8 * s], 7 * s, col, 'round');
  };
  const arrow = (x, y, a, l, col) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.fillRect(-13, -l / 2 + 40, 26, l - 40); poly([-42, -l / 2 + 48, 0, -l / 2 - 8, 42, -l / 2 + 48], col); g.restore(); };
  const square = col => { g.beginPath(); g.roundRect(8, 8, 240, 240, 16); g.fillStyle = '#f4f4f0'; g.fill(); g.beginPath(); g.roundRect(16, 16, 224, 224, 11); g.fillStyle = col; g.fill(); };
  const SIGNS = [
    () => { disc(124, '#f4f4f0'); disc(119, RED); g.fillStyle = '#f7f7f4'; g.fillRect(40, 104, 176, 48); },
    () => { ring(BLUE); line([64, 64, 192, 192], 26, RED); },
    () => { ring(BLUE); line([64, 64, 192, 192], 26, RED); line([192, 64, 64, 192], 26, RED); },
    () => { const o = r => Array.from({ length: 16 }, (_, i) => 128 + r * (i % 2 ? Math.sin : Math.cos)(P / 8 + (i >> 1) * P / 4)); poly(o(126), '#f4f4f0'); poly(o(119), RED); text('STOP', 128, 132, 78, '#fff', 200, 800); },
    () => { ring(); text('40', 128, 134, 112, INK, 150, 800); },
    () => { ring(); text('50', 128, 134, 112, INK, 150, 800); },
    () => warn(true),
    () => { warn(); line([128, 104, 128, 200], 22, INK); line([88, 160, 168, 160], 11, INK); },
    () => { warn(); walker(108, 160, .85, INK); walker(150, 166, .7, INK); },
    () => { square(BLUE); poly([128, 36, 222, 212, 34, 212], '#f7f7f4'); walker(128, 146, 1.02, INK); },
    () => { square(BLUE); text('P', 128, 136, 190, '#fff', 200, 800); },
    () => { square(BLUE); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(56, 52, 144, 142, 16); g.fill(); g.fillRect(70, 190, 28, 22); g.fillRect(158, 190, 28, 22); g.fillStyle = BLUE; g.fillRect(70, 74, 116, 62); disc(0, BLUE); g.beginPath(); g.arc(82, 164, 11, 0, 7); g.arc(174, 164, 11, 0, 7); g.fill(); },
    () => { square(BLUE); arrow(128, 128, 0, 180, '#fff'); },
    () => { disc(124, '#f4f4f0'); disc(119, BLUE); arrow(128, 128, P * .75, 170, '#fff'); },
    () => { warn(); text('CHẬM', 128, 184, 44, INK, 104, 800); },
    () => { ring(); g.fillStyle = INK; g.fillRect(62, 98, 74, 52); g.fillRect(140, 114, 46, 36); for (const x of [84, 116, 166]) { g.beginPath(); g.arc(x, 156, 13, 0, 7); g.fill(); } line([64, 64, 192, 192], 16, RED); },
  ];
  SIGNS.forEach((fn, i) => cell(i % 8 * 2, i >> 3 << 1, 2, 2, fn));
  cell(0, 4, 4, 1, (w, h) => { g.fillStyle = '#e8eef3'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f7fc4'; g.fillRect(6, 6, w - 12, h - 12); });      // street name plate; the real name is laid over it near the eye (facadeDetail.js)
  const BANNERS = [
    [RED, '#ffe14a', 'CHÀO MỪNG QUÝ KHÁCH ĐẾN VŨNG TÀU', ''], ['#0a6aa8', '#fff', 'GIỮ GÌN BIỂN XANH, SẠCH, ĐẸP', ''], ['#f3efe4', '#6b2f16', 'ĂN CHÍN, UỐNG SÔI', 'Giữ vệ sinh nơi công cộng'], ['#e2571e', '#fff', 'KHÔNG XẢ RÁC RA BIỂN', 'Vì thành phố xanh, sạch, đẹp'],
    [RED, '#ffe14a', 'CHÚC MỪNG NĂM MỚI 2027', ''], ['#17784a', '#fff', 'ĐỘI MŨ BẢO HIỂM', 'Khi đi mô tô, xe gắn máy'], ['#f7c51d', '#7c1410', 'VŨNG TÀU', 'Thành phố biển'], ['#5a2a80', '#fff', 'AN TOÀN KHI TẮM BIỂN', 'Chú ý cờ báo và người cứu hộ'],
  ];
  BANNERS.forEach(([bg, ink, a, b], i) => cell(i % 2 * 8, 7 + (i >> 1), 8, 1, (w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = ink; g.globalAlpha = .55; g.lineWidth = 4; g.strokeRect(12, 11, w - 24, h - 22); g.globalAlpha = 1;
    text(a, w / 2, b ? 48 : 67, b ? 56 : 62, ink, w - 70, 800); if (b) text(b, w / 2, 96, 29, ink, w - 120, 600);
  }));
  const PENNANTS = [[RED, '#ffe14a', ['CHÀO', 'NĂM', 'MỚI']], ['#0a76ad', '#fff', ['VŨNG', 'TÀU', 'BIỂN', 'GỌI']], ['#f0b71c', '#7c1410', ['LỄ', 'HỘI', 'BIỂN']], ['#178060', '#fff', ['PHỐ', 'BIỂN', 'XANH']]];
  PENNANTS.forEach(([bg, ink, words], i) => cell(i * 2, 11, 2, 5, (w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.globalAlpha = .28; g.fillStyle = '#fff';
    for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, h - 150 + k * 40); for (let x = 0; x <= w; x += 8) g.lineTo(x, h - 150 + k * 40 + Math.sin(x * .025 + k) * 16); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.globalAlpha = .16; }
    g.globalAlpha = 1; words.forEach((t, k) => text(t, w / 2, 90 + k * 92, 76, ink, w - 36, 800));
  }));
  cell(8, 11, 3, 2, (w, h) => {                          // the national flag: star radius is a fifth of the width
    g.fillStyle = '#d3131b'; g.fillRect(0, 0, w, h);
    poly(Array.from({ length: 10 }, (_, k) => { const r = w / 5 * (k % 2 ? .382 : 1), a = -P / 2 + k * P / 5; return [w / 2 + r * Math.cos(a), h / 2 + r * Math.sin(a)]; }).flat(), '#ffe512');
  });
  // Generic trade only. No price, phone or guessed shop name.
  ['QUÁN ĂN', 'SỬA XE', 'NƯỚC', 'TẠP HÓA', 'TRÁI CÂY', 'HẢI SẢN'].forEach((label, i) => cell(4 + i * 2, 4, 2, 2, (w, h) => {
    g.fillStyle = [YEL, BLUE, '#87362a', RED, '#1e6833', BLUE][i]; g.fillRect(0, 0, w, h);
    const ink = i ? '#fff7df' : RED;
    g.strokeStyle = ink; g.lineWidth = 6; g.strokeRect(9, 9, w - 18, h - 18);
    const words = label.split(' ');
    words.forEach((word, j) => text(word, w / 2, words.length === 1 ? 128 : 82 + j * 101, 84, ink, 218, 900));
  }));
  // leaves: a clump of small blades with light and dark sides, on nothing
  const leaf = (x, y, a, l, w, col, rib) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .45, -w, l, 0); g.quadraticCurveTo(l * .45, w, 0, 0); g.fillStyle = col; g.fill(); line([0, 0, l * .9, 0], 1.6, rib); g.restore(); };
  const clump = (n, l, w, hue, seed) => (W, H) => {
    for (let i = 0; i < 9; i++) line([W / 2, H, W / 2 + (rnd(i + seed) - .5) * W * .7, H * (.2 + rnd(i * 3 + seed) * .4)], 4, '#4b3b26', 'round');
    for (let i = 0; i < n; i++) {
      const r = Math.sqrt(rnd(i * 1.7 + seed)) * .40, a = rnd(i * 2.3 + seed) * 6.28, x = W / 2 + Math.cos(a) * r * W, y = H * .48 + Math.sin(a) * r * H * .94;
      const v = i / n * 20 + rnd(i * 5.1) * 12; leaf(x, y, rnd(i * 7.7 + seed) * 6.28, l * (.7 + rnd(i * 9.1) * .5), w, `hsl(${hue + rnd(i * 3.3) * 22},${42 + rnd(i) * 18}%,${16 + v}%)`, `hsla(${hue},40%,58%,.4)`);
    }
  };
  cell(8, 13, 2, 2, clump(260, 34, 12, 88, 3));
  cell(10, 13, 2, 2, (W, H) => {
    clump(120, 32, 12, 95, 11)(W, H);
    for (let i = 0; i < 230; i++) {                     // bougainvillea: papery bracts in threes
      const r = Math.sqrt(rnd(i * 1.3 + 40)) * .42, a = rnd(i * 2.9 + 40) * 6.28, x = W / 2 + Math.cos(a) * r * W, y = H * .47 + Math.sin(a) * r * H * .95, t = rnd(i * 4.4) * 6;
      for (let k = 0; k < 3; k++) leaf(x, y, t + k * 2.09, 13, 8, `hsl(${318 + rnd(i * 6.1) * 14},${70 + rnd(i) * 16}%,${38 + rnd(i * 8.3) * 24}%)`, 'rgba(255,220,240,.35)');
    }
  });
  cell(12, 13, 2, 2, (W, H) => { for (let i = 0; i < 70; i++) { const a = -P / 2 + (rnd(i * 1.9) - .5) * 2.3; leaf(W / 2 + (rnd(i * 3.7) - .5) * 40, H, a, H * (.55 + rnd(i * 5.3) * .4), 11, `hsl(${84 + rnd(i) * 24},${40 + rnd(i * 2) * 16}%,${18 + rnd(i * 8.9) * 26}%)`, 'rgba(225,235,150,.4)'); } });
  cell(14, 13, 2, 2, (W, H) => {                         // back wall of a door shrine
    const q = g.createRadialGradient(W / 2, H * .5, 10, W / 2, H * .5, W * .7); q.addColorStop(0, '#d8301c'); q.addColorStop(1, '#5e0b08'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#f2c04a'; g.lineWidth = 7; g.strokeRect(14, 14, W - 28, H - 28); g.fillStyle = '#f2c04a'; g.fillRect(64, 54, 128, 150); g.fillStyle = '#a31410'; g.fillRect(74, 64, 108, 130); text('福', 128, 130, 92, '#ffd45e', 100);
  });
  cell(8, 15, 4, 1, (w, h) => {
    g.fillStyle = RED; g.fillRect(0, 0, w, h);
    for (const y of [14, h - 14]) line([10, y, w - 10, y], 6, YEL);
    for (let x = 32; x < w; x += 64) poly([x - 21, 64, x, 38, x + 21, 64, x, 90], YEL);
  });
  cell(12, 15, 1, 1, (w, h) => { g.fillStyle = YEL; g.fillRect(0, 0, w, h); poly([72, 10, 40, 62, 62, 62, 50, 96, 90, 46, 66, 46], RED); text('NGUY HIỂM', 64, 112, 20, INK, 118, 800); });
  cell(13, 15, 1, 1, (w, h) => {                         // food behind glass: loaves, herbs, trays
    g.fillStyle = '#2c2a27'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(8 + i % 9 * 14, 34 + (i / 9 | 0) * 14, 11, 6, .5, 0, 7); g.fillStyle = `hsl(${28 + rnd(i) * 10},62%,${40 + rnd(i * 3) * 22}%)`; g.fill(); }
    for (let i = 0; i < 60; i++) { g.fillStyle = `hsl(${[100, 8, 45][i % 3] + rnd(i) * 16},58%,${32 + rnd(i * 2) * 26}%)`; g.fillRect(6 + rnd(i * 4) * 112, 84 + rnd(i * 6) * 34, 10, 7); }
  });
  cell(14, 15, 2, 1, (w, h) => { g.fillStyle = BLUE; g.fillRect(0, 0, w, h); text('TRẠM XE BUÝT', w / 2, 66, 34, '#fff', w - 16, 700); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.flipY = false;
  return t;
}
