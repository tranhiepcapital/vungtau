// Workshop tool, not part of the site: composes public/tex/trees/atlas.webp from the CC0 pictures in SOURCES.txt.
// compose(img) takes loaded pictures by name and returns { colour, alpha }, two opaque 2048 px canvases.
import { ATLAS as R } from './plants-models.js';

const S = 2048;
let seed = 7;
const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
const canvas = (w, h = w) => Object.assign(document.createElement('canvas'), { width: w, height: h });

// Cuts one leaf out of a sheet and turns it upright, stem at the bottom.
function cut(col, alp, [x, y, w, h], turn = 0) {
  const k = col.width / 1024, a = canvas(w, h), g = a.getContext('2d', { willReadFrequently: true });
  g.drawImage(col, x * k, y * k, w * k, h * k, 0, 0, w, h);
  if (alp) {
    const m = canvas(w, h), q = m.getContext('2d', { willReadFrequently: true }); q.drawImage(alp, x * k, y * k, w * k, h * k, 0, 0, w, h);
    const A = q.getImageData(0, 0, w, h).data, d = g.getImageData(0, 0, w, h);
    for (let i = 0; i < A.length; i += 4) d.data[i + 3] = A[i];
    g.putImageData(d, 0, 0);
  }
  if (!turn) return a;
  const side = turn % 180 !== 0, b = canvas(side ? h : w, side ? w : h), t = b.getContext('2d');
  t.translate(b.width / 2, b.height / 2); t.rotate(turn * Math.PI / 180); t.drawImage(a, -w / 2, -h / 2);
  return b;
}

export function compose(img) {
  const out = canvas(S), g = out.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingQuality = 'high';
  const boxed = (name, f) => {
    const [x, y, w, h] = R[name], c = canvas(w, h), q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.lineCap = 'round';
    f(q, w, h); g.drawImage(c, x, y);
  };
  // one leaf: foot at (x, y), pointing along `a` (0 = up); darkens what is already below it
  const leaf = (q, s, x, y, a, len, wide = 1, look = '') => {
    const w = len * s.width / s.height * wide;
    q.save(); q.translate(x, y); q.rotate(a);
    q.globalCompositeOperation = 'source-atop'; q.shadowColor = 'rgba(8,16,4,.75)'; q.shadowBlur = len * .11; q.shadowOffsetX = len * .03; q.shadowOffsetY = len * .05;
    q.filter = look || 'none'; q.drawImage(s, -w / 2, -len, w, len);
    q.globalCompositeOperation = 'source-over'; q.shadowColor = 'transparent'; q.drawImage(s, -w / 2, -len, w, len);
    q.restore();
  };
  const stem = (q, pts, w, col) => { q.strokeStyle = col; q.lineWidth = w; q.beginPath(); q.moveTo(...pts[0]); q.quadraticCurveTo(...pts[1], ...pts[2]); q.stroke(); };
  const along = (p, t) => { const [a, b, c] = p, u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1], Math.atan2(2 * u * (b[0] - a[0]) + 2 * t * (c[0] - b[0]), -(2 * u * (b[1] - a[1]) + 2 * t * (c[1] - b[1])))]; };
  const look = (b0, b1, sat = 1, hue = 0) => `brightness(${rnd(b0, b1).toFixed(2)}) saturate(${sat}) hue-rotate(${(hue + rnd(-7, 7)).toFixed(0)}deg)`;

  const L22 = [[20, 30, 270, 440], [390, 30, 250, 440], [730, 30, 240, 440], [30, 520, 260, 480], [390, 520, 250, 480], [690, 520, 260, 480]].map(b => cut(img.set22, img.set22a, b));
  const isl = [[20, 20, 130, 390], [160, 20, 190, 390], [355, 30, 140, 345], [510, 40, 150, 330], [690, 20, 150, 395], [20, 630, 170, 385], [210, 590, 160, 430], [410, 610, 160, 410]].map(b => cut(img.isl, img.isla, b));
  const L23 = [[20, 30, 460, 270], [530, 30, 480, 270], [20, 370, 460, 270], [530, 370, 480, 270], [20, 700, 460, 280], [530, 700, 470, 280]].map(b => cut(img.set23, img.set23a, b, -90));
  const L24 = [[40, 10, 270, 325], [380, 10, 280, 325], [720, 10, 270, 325], [40, 345, 270, 325], [380, 345, 280, 325], [720, 345, 280, 325]].map(b => cut(img.set24, img.set24a, b));
  const twig = [[110, 50, 160, 430], [390, 60, 200, 430], [790, 60, 200, 430], [100, 560, 210, 430], [490, 560, 180, 420], [750, 540, 210, 470]].map(b => cut(img.set05, img.set05a, b));
  const jac = [[165, 20, 850, 460, -90], [0, 330, 430, 380, -90], [250, 600, 774, 410, 90]].map(([x, y, w, h, t]) => cut(img.jac, img.jaca, [x, y, w, h], t));
  const peri = cut(img.peri, null, [0, 0, 1024, 1024]), pd = peri.getContext('2d').getImageData(0, 0, 1024, 1024);
  for (let i = 0; i < pd.data.length; i += 4) pd.data[i + 3] = Math.min(255, Math.max(0, (Math.max(pd.data[i], pd.data[i + 1], pd.data[i + 2]) - 14) * 9));
  peri.getContext('2d').putImageData(pd, 0, 0);
  const flower = [cut(peri, null, [290, 245, 250, 260]), cut(peri, null, [810, 610, 185, 180])], pLeaf = [cut(peri, null, [325, 810, 295, 200], -130), cut(peri, null, [610, 805, 275, 210], -130), cut(peri, null, [150, 225, 115, 210], 180)];
  const petal = cut(peri, null, [335, 245, 90, 125]);
  const fern = [[80, 100, 130, 870], [310, 20, 150, 760], [550, 20, 120, 500], [520, 520, 120, 470], [720, 100, 130, 820]].map(b => cut(img.fern, img.ferna, b));
  const weed = [[30, 310, 250, 340], [500, 380, 150, 245], [490, 610, 280, 340], [330, 120, 200, 240]].map(b => cut(img.shrub, img.shruba, b));

  // bark strips run the full height, so they can repeat along a trunk
  const strip = (i, im, w, h, f) => { g.save(); g.beginPath(); g.rect(i * 128, 0, 128, S); g.clip(); g.filter = f; for (let y = 0; y < S; y += h) for (let x = 0; x < 128; x += w) g.drawImage(im, i * 128 + x, y, w, h); g.restore(); };
  strip(0, img.palm, 128, 256, 'brightness(.8) saturate(.75)'); strip(1, img.camphor, 256, 256, 'brightness(.72) saturate(.6)');
  strip(2, img.willow, 256, 256, 'brightness(1.5) saturate(.6)'); strip(3, img.smooth, 256, 256, 'brightness(.62) saturate(.55)');

  boxed('frond', (q, w, h) => {                          // coconut frond: about 120 narrow leaflets a side, foot at the left
    const m = h / 2, n = 118;
    for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
      const t = i / (n - 1), x = 60 + t * (w - 130), a = (1.12 - t * .75) + rnd(-.07, .07), len = Math.min((m - 5) / Math.sin(a), 132) * Math.min(1, .55 + t * 3) * (1 - .5 * t ** 5) * rnd(.72, 1);
      const ex = x + Math.cos(a) * len, ey = m + side * Math.sin(a) * len, wd = rnd(6.2, 8.6), nx = -Math.sin(a) * wd, ny = side * Math.cos(a) * wd, l = rnd(19, 31), hue = rnd(76, 96);
      const mx = x + (ex - x) * .45, my = m + (ey - m) * .45, gr = q.createLinearGradient(x, m, ex, ey);
      gr.addColorStop(0, `hsl(${hue - 10} 45% ${l * .75}%)`); gr.addColorStop(.3, `hsl(${hue} 52% ${l}%)`); gr.addColorStop(.88, `hsl(${hue - 6} 50% ${l + 5}%)`); gr.addColorStop(1, `hsl(${rnd(38, 60)} 42% 40%)`);
      q.fillStyle = gr; q.beginPath(); q.moveTo(x, m); q.quadraticCurveTo(mx + nx, my + ny, Math.min(ex, w - 3), ey); q.quadraticCurveTo(mx - nx * .7, my - ny * .7, x, m); q.fill();
      q.strokeStyle = `hsla(${hue - 14} 45% ${l + 20}% / .55)`; q.lineWidth = 1; q.beginPath(); q.moveTo(x, m); q.lineTo(ex, ey); q.stroke();
    }
    q.fillStyle = '#a39a4e'; q.beginPath(); q.moveTo(0, m - 9); q.lineTo(w - 70, m - 1.5); q.lineTo(w - 70, m + 1.5); q.lineTo(0, m + 9); q.fill();
  });
  boxed('bang', (q, w, h) => {                           // sea almond: rosettes of big blunt leaves, one or two already red
    const c = [[w * .5, h * .56, 1], [w * .27, h * .72, .72], [w * .75, h * .74, .72]];
    for (const [x, y] of c) stem(q, [[w / 2, h], [w / 2, h * .8], [x, y]], 9, '#6d5f49');
    for (const [x, y, s] of [c[1], c[2], c[0]]) for (const [n, len, b] of [[8, 225, .72], [7, 190, .95], [5, 130, 1.18]]) for (let i = 0, o = rnd(6); i < n; i++) {
      const a = o + i / n * 6.283 + rnd(-.2, .2), red = rnd() < .02, fit = Math.min(1, (Math.sin(a) > 0 ? w - x : x) / Math.abs(Math.sin(a) * len * s + 1e-3), (Math.cos(a) > 0 ? y : h - y) / Math.abs(Math.cos(a) * len * s + 1e-3));
      leaf(q, L22[red ? 0 : [1, 2, 4, 5][rnd(4) | 0]], x, y, a, len * s * fit * .97, rnd(.75, 1.15), red ? `hue-rotate(-62deg) saturate(1.5) brightness(${rnd(.75, 1)})` : look(b * .72, b * .94, .95, -2));
    }
  });
  const branchy = (set, { n = 7, side = 9, len = 88, bright = [.6, 1], sat = 1, hue = 0, wide = [.7, 1.1], woody = '#5d5038', spread = 1.15, end = true, pick = () => rnd(set.length) | 0 }) => (q, w, h) => {
    for (let k = 0; k < n; k++) {                        // a fan of shoots, back ones darker
      const f = n > 1 ? (k * 3 % n) / (n - 1) - .5 : 0, L = h * rnd(.72, .86) * (1 - Math.abs(f) * .3), a = f * spread * 2, p = [[w / 2, h - 2], [w / 2 + Math.sin(a * .5) * L * .5, h - Math.cos(a * .5) * L * .5], [w / 2 + Math.sin(a) * L * .78, h - Math.cos(a) * L - 6]];
      p[2][0] = Math.min(Math.max(p[2][0], len * .55), w - len * .55); p[2][1] = Math.max(p[2][1], len * .75);
      stem(q, p, 5, woody);
      for (let i = 0; i < side; i++) {
        const t = .22 + .76 * i / side, [x, y, d] = along(p, t), s = i % 2 ? 1 : -1, b = bright[0] + (bright[1] - bright[0]) * (k / n * .7 + rnd(.3));
        leaf(q, set[pick()], x, y, d + s * rnd(.65, 1.25), len * rnd(.8, 1.1) * (1 - t * .2), rnd(...wide), look(b * .92, b * 1.08, sat, hue));
      }
      if (end) { const [x, y, d] = along(p, 1); leaf(q, set[pick()], x, y, d + rnd(-.2, .2), len * .72, 1, look(bright[1], bright[1] * 1.1, sat, hue)); }
    }
  };
  boxed('rungA', branchy(isl, { n: 8, side: 11, len: 104, bright: [.62, 1.12], sat: 1.05, hue: 8, pick: () => [0, 1, 1, 3, 6, 6, 5, 2][rnd(8) | 0] }));
  boxed('rungB', branchy(L23.concat(L24), { n: 8, side: 11, len: 92, bright: [.4, .74], sat: .85, hue: -8 }));
  boxed('la', branchy(twig, { n: 8, side: 8, len: 128, bright: [.55, .95], sat: 1, hue: 4, wide: [.9, 1.2] }));
  boxed('phuong', (q, w, h) => {                         // flame tree: feathery double-pinnate leaves
    const p = [[.5, 1, 0, .98], [.5, .98, -.62, .78], [.5, .98, .62, .78], [.5, .9, -1.15, .5], [.5, .9, 1.15, .5]];
    for (const [i, k] of [3, 4, 1, 2, 0].entries()) leaf(q, jac[k === 0 ? 0 : k < 3 ? 2 : 1], p[k][0] * w, p[k][1] * h, p[k][2], p[k][3] * h, 1.05, look(.72 + i * .07, .8 + i * .07, 1.1, 14));
  });
  boxed('su', (q, w, h) => {                             // frangipani: long leaves in a whorl, white flowers with a yellow eye
    const x = w / 2, y = h * .54; stem(q, [[x, h], [x, h * .8], [x, y]], 22, '#8d877a');
    for (const [n, len, b] of [[11, 268, .62], [9, 235, .85], [6, 165, 1.05]]) for (let i = 0, o = rnd(6); i < n; i++) {
      const a = o + i / n * 6.283 + rnd(-.15, .15); leaf(q, isl[[0, 6, 1][i % 3]], x, y, a, Math.min(len, (Math.cos(a) < 0 ? h - y : y) / Math.max(Math.abs(Math.cos(a)), .3), x / Math.max(Math.abs(Math.sin(a)), .3)) * .97, .8, look(b * .95, b * 1.12, 1, 10));
    }
    for (let i = 0; i < 9; i++) {
      const a = rnd(6.28), r = Math.sqrt(rnd()) * 74, fx = x + Math.cos(a) * r, fy = y - 18 + Math.sin(a) * r * .85, z = rnd(17, 22), o = rnd(6);
      for (let k = 0; k < 5; k++) { q.save(); q.translate(fx, fy); q.rotate(o + k * 1.2566); q.shadowColor = 'rgba(20,25,10,.5)'; q.shadowBlur = 4; const gr = q.createRadialGradient(0, 0, 1, 0, 0, z); gr.addColorStop(0, '#f3b423'); gr.addColorStop(.3, '#f8dc7c'); gr.addColorStop(.52, '#fbf8ee'); gr.addColorStop(1, '#f3f1ea'); q.fillStyle = gr; q.beginPath(); q.ellipse(z * .1, -z * .52, z * .34, z * .54, .25, 0, 7); q.fill(); q.restore(); }
    }
  });
  boxed('giay', (q, w, h) => {                           // bougainvillea: papery bracts in threes over small leaves
    branchy(L24, { n: 7, side: 9, len: 58, bright: [.36, .62], sat: .9, hue: -6, woody: '#5b4a35' })(q, w, h);
    for (let i = 0; i < 175; i++) {
      const a = rnd(-1.25, 1.25), r = h * (.3 + .62 * Math.sqrt(rnd())), x = Math.min(Math.max(w / 2 + Math.sin(a) * r * .82, 26), w - 26), y = Math.min(Math.max(h - Math.cos(a) * r - 6, 26), h - 26), o = rnd(6), b = rnd(.7, 1.08);
      for (let k = 0; k < 3; k++) leaf(q, petal, x, y, o + k * 2.094, rnd(20, 27), 1.05, `hue-rotate(8deg) saturate(1.55) brightness(${(b * rnd(.88, 1.1)).toFixed(2)})`);
    }
  });
  boxed('philao', (q, w, h) => {                         // casuarina: hanging bunches of thread-like twigs, foot at the top of the hang
    for (let k = 0; k < 11; k++) {
      const f = (k * 4 % 11) / 10 - .5, p = [[w / 2, h], [w / 2 + f * w * .5, h * .62], [w / 2 + f * w * .84, h * (.14 + Math.abs(f) * .22 + rnd(.1))]]; stem(q, p, 3.4, '#5b4f3d');
      for (let i = 0; i < 74; i++) {
        const [x, y, d] = along(p, .1 + .9 * i / 74), s = i % 2 ? 1 : -1, a = d + s * rnd(.12, .75), len = rnd(50, 104) * (1.05 - i / 150), l = 20 + k * 1.3 + rnd(12);
        q.strokeStyle = `hsl(${rnd(74, 98)} ${rnd(20, 33)}% ${l}%)`; q.lineWidth = rnd(1.7, 2.7); q.beginPath(); q.moveTo(x, y);
        q.quadraticCurveTo(x + Math.sin(a) * len * .5, y - Math.cos(a) * len * .5, Math.min(Math.max(x + Math.sin(a + s * .25) * len, 3), w - 3), Math.max(y - Math.cos(a + s * .25) * len, 3)); q.stroke();
      }
    }
  });
  boxed('dense', (q, w, h) => {                          // closed clump of small leaves for distant crowns and hedges
    for (let i = 0; i < 620; i++) {
      const a = rnd(6.28), r = Math.sqrt(rnd()) * (.42 + .05 * Math.sin(a * 5 + 1) + .03 * Math.sin(a * 11)), x = w / 2 + Math.cos(a) * r * w, y = h / 2 + Math.sin(a) * r * h, k = i / 620;
      const v = i % 3 ? isl[[0, 1, 6, 3][i % 4]] : L24[i % 6]; leaf(q, v, x, y, a + 1.57 + rnd(-.9, .9), rnd(34, 50), 1, i % 3 ? look(.7 + k * .5, .82 + k * .55, 1.05, 10) : look(.42 + k * .36, .52 + k * .38, .85, -8));
    }
  });
  const tuft = (boxes, f, n) => (q, w, h) => { for (let i = 0; i < n; i++) { const b = boxes[i % boxes.length], c = cut(img[f[0]], img[f[1]], b), s = rnd(.8, 1) * h * f[2] / b[3], x = w / 2 + (n > 1 ? (i * 2 % n / (n - 1) - .5) * w * .5 : 0); q.save(); q.translate(x, h + 3); q.scale(rnd() < .5 ? s : -s, s); q.filter = `brightness(${rnd(1.25, 1.8).toFixed(2)}) saturate(.95)`; q.drawImage(c, -b[2] / 2, -b[3]); q.restore(); } };
  boxed('coA', (q, w, h) => {                            // lawn: thin blades, a few of them dry
    for (let i = 0; i < 95; i++) {
      const x = w * (.5 + rnd(-.36, .36)), a = (x / w - .5) * 1.1 + rnd(-.45, .45), len = h * rnd(.4, .93), ex = Math.min(Math.max(x + Math.sin(a) * len * .8, 3), w - 3), ey = h - Math.cos(a) * len, b = rnd(1.6, 3), l = 24 + i * .2 + rnd(9), dry = rnd() < .1;
      const gr = q.createLinearGradient(x, h, ex, ey); gr.addColorStop(0, `hsl(78 42% ${l * .6}%)`); gr.addColorStop(1, dry ? `hsl(50 42% ${l + 14}%)` : `hsl(${rnd(74, 92)} 48% ${l + 5}%)`);
      q.fillStyle = gr; q.beginPath(); q.moveTo(x - b, h); q.quadraticCurveTo(x + Math.sin(a) * len * .25 - b, h - len * .6, ex, ey); q.quadraticCurveTo(x + Math.sin(a) * len * .25 + b, h - len * .6, x + b, h); q.fill();
    }
  });
  boxed('coB', tuft([[60, 365, 170, 170], [560, 385, 170, 170], [700, 670, 170, 340], [300, 380, 170, 160]], ['berm', 'berma', .9], 7));
  boxed('weed', (q, w, h) => { for (let i = 0; i < 15; i++) { const a = rnd(-1.25, 1.25); leaf(q, weed[i % weed.length], w / 2 + a * 20, h - 6 - rnd(h * .32), a, h * rnd(.32, .5), .85, look(.6, .95, .95, 6)); } });
  const bed = (hue, sat, b) => (q, w, h) => {
    for (let i = 0; i < 44; i++) leaf(q, pLeaf[i % 2], w / 2 + rnd(-.36, .36) * w, h - rnd(h * .42), rnd(-1.2, 1.2), rnd(44, 66), .8, look(.6, 1, 1, 0));
    for (let i = 0; i < 24; i++) { const s = flower[i % 2], x = w / 2 + rnd(-.4, .4) * w, z = rnd(32, 46); leaf(q, s, x, h * .62 - rnd(h * .42) + Math.abs(x / w - .5) * h * .4 + z / 2, rnd(-.4, .4), z, rnd(.7, 1), `hue-rotate(${hue}deg) saturate(${sat}) brightness(${(b * rnd(.88, 1.1)).toFixed(2)})`); }
  };
  boxed('hoaA', bed(12, 1.25, 1)); boxed('hoaB', bed(98, 2.1, 1.35));
  boxed('fern', (q, w, h) => { for (let i = 0; i < 13; i++) { const a = (i * 5 % 13 / 12 - .5) * 2.7; leaf(q, fern[i % 5], w / 2, h, a, Math.min(h * .97, w * .5 / Math.max(Math.abs(Math.sin(a)), .1)), 1.3, look(.8, 1.35, 1, -4)); } });

  // colour spreads into the empty parts, so small mip levels keep green edges
  const src = g.getImageData(0, 0, S, S), col = canvas(S), cq = col.getContext('2d', { willReadFrequently: true }), alp = canvas(S), aq = alp.getContext('2d');
  cq.fillStyle = '#4a5a2c'; cq.fillRect(0, 0, S, S); cq.imageSmoothingQuality = 'high';
  for (const [x, y, w, h] of Object.values(R)) for (const b of [64, 32, 16, 8, 4, 2, 1]) {
    const c = canvas(w, h), q = c.getContext('2d'); if (b > 1) q.filter = `blur(${b}px)`; q.drawImage(out, x, y, w, h, 0, 0, w, h); q.filter = 'none';
    for (let i = 0; i < (b > 1 ? 4 : 0); i++) q.drawImage(c, 0, 0);
    cq.save(); cq.beginPath(); cq.rect(x, y, w, h); cq.clip(); cq.drawImage(c, x, y); cq.restore();
  }
  cq.drawImage(out, 0, 0);
  const a = aq.createImageData(S, S); for (let i = 0; i < a.data.length; i += 4) { a.data[i] = a.data[i + 1] = a.data[i + 2] = src.data[i + 3]; a.data[i + 3] = 255; }
  aq.putImageData(a, 0, 0);
  return { colour: col, alpha: alp };
}
