// A brush that measures in metres, y upwards from the pavement: a shopfront is painted by hand as one picture.
export const GREY = '#565963';
// The game's light makes paint stronger than in the photographs: take a third of the colour out.
export const soft = (col, k = .3) => { if (!/^#.{6}$/.test(col)) return col; const v = [1, 3, 5].map(i => parseInt(col.slice(i, i + 2), 16)), g = v[0] * .3 + v[1] * .59 + v[2] * .11; return '#' + v.map(a => Math.round(a + (g - a) * k).toString(16).padStart(2, '0')).join(''); };
export function brush(c, H, q) {
  const b = {
    c, q,
    r(x, y, w, h, col) { c.fillStyle = soft(col); c.fillRect(x * q, (H - y - h) * q, w * q, h * q); return b; },
    poly(p, col) { c.fillStyle = soft(col); c.beginPath(); p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * q, (H - y) * q)); c.closePath(); c.fill(); return b; },
    line(p, col, w = .05) { c.strokeStyle = soft(col); c.lineWidth = w * q; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * q, (H - y) * q)); c.stroke(); return b; },
    box(x, y, w, h, col, t = .05) { c.strokeStyle = soft(col); c.lineWidth = t * q; c.strokeRect(x * q, (H - y - h) * q, w * q, h * q); return b; },
    oval(x, y, r, k, col) { c.fillStyle = soft(col); c.beginPath(); c.ellipse(x * q, (H - y) * q, r * q, k * q, 0, 0, 7); c.fill(); return b; },
    // darker towards the ceiling (or, upside down, towards the floor)
    shade(x, y, w, h, top = .5, low = 0) { const g = c.createLinearGradient(0, (H - y - h) * q, 0, (H - y) * q); g.addColorStop(0, `rgba(0,0,0,${top})`); g.addColorStop(1, `rgba(0,0,0,${low})`); c.fillStyle = g; c.fillRect(x * q, (H - y - h) * q, w * q, h * q); return b; },
    // x, y: middle of the letters; max: widest they may be; edge: outline
    text(t, x, y, h, col, { max = 99, font = 'bold', face = '"Helvetica Neue", Arial, sans-serif', turn = 0, edge, thick = .08 } = {}) {
      c.save(); c.translate(x * q, (H - y) * q); c.rotate(-turn); c.font = `${font} ${h * 1.36 * q}px ${face}`; const k = Math.min(1, max * q / c.measureText(t).width);
      c.scale(k, 1); c.textAlign = 'center'; c.textBaseline = 'alphabetic'; if (edge) { c.strokeStyle = soft(edge); c.lineJoin = 'round'; c.lineWidth = thick * 2 * q; c.strokeText(t, 0, h * q / 2); } c.fillStyle = soft(col); c.fillText(t, 0, h * q / 2); c.restore(); return b;
    },
    column(t, x, y, step, h, col) { [...t].forEach((k, i) => b.text(k, x, y - i * step, h, col)); return b; },
    shutter(x, y, w, h, col, dark = 'rgba(0,0,0,.22)', step = .11) { b.r(x, y, w, h, col); for (let v = y + step; v < y + h; v += step) b.r(x, v - .03, w, .03, dark); return b.shade(x, y, w, h, .28); },
    // folding gate: upright bars and crossing slats
    gate(x, y, w, h, back, bar, step = .2) {
      b.r(x, y, w, h, back); c.save(); c.beginPath(); c.rect(x * q, (H - y - h) * q, w * q, h * q); c.clip();
      for (const v of [.12, .5, .88]) for (let u = x; u < x + w; u += step) b.line([[u, y + h * v - .2], [u + step, y + h * v + .2]], bar, .02).line([[u, y + h * v + .2], [u + step, y + h * v - .2]], bar, .02);
      for (let u = x; u <= x + w; u += step) b.r(u - .025, y, .05, h, bar); c.restore(); return b;
    },
    glass(x, y, w, h, nx, ny, frame = '#e8ebea', pane = '#46545c', t = .06) {
      b.r(x, y, w, h, pane).poly([[x + w * .15, y], [x + w * .5, y], [x + w * .8, y + h], [x + w * .45, y + h]], 'rgba(255,255,255,.09)').shade(x, y, w, h, .3);
      for (let i = 0; i <= nx; i++) b.r(x + w * i / nx - t / 2, y, t, h, frame); for (let i = 0; i <= ny; i++) b.r(x, y + h * i / ny - t / 2, w, t, frame); return b;
    },
    // a dark open hall with rows of tables, a few lamps and something lit at the back
    hall(x, y, w, h, back, wood, lamp, seed = 1) {
      const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; b.r(x, y, w, h, back).r(x, y + h * .3, w, h * .3, 'rgba(255,255,255,.05)');
      for (let u = x + .4; u < x + w - .5; u += 1.1 + rnd()) { b.r(u, y + h * .34, .7, .5 + rnd() * .5, ['#54606a', '#6d4b3b', '#3f5a55', '#7c705d'][rnd() * 4 | 0]); }
      for (let u = x + .3; u < x + w - 1; u += 1.5 + rnd() * .5) b.r(u, y + .68, .85, .06, wood).r(u + .4, y + .08, .05, .6, wood).r(u - .28, y + .05, .05, .85, wood).r(u - .28, y + .42, .34, .05, wood).r(u + 1.08, y + .05, .05, .85, wood).r(u + .8, y + .42, .3, .05, wood);
      for (let u = x + .5; u < x + w; u += 1.2 + rnd()) b.oval(u, y + h * (.78 + rnd() * .1), .07, .07, lamp); return b.shade(x, y, w, h, .6, .1);
    },
    plants(x, w, y, h, seed = 3) { const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; for (let i = 0; i < w * 45; i++) b.oval(x + rnd() * w, y + rnd() * h * .92, .05 + rnd() * .07, .03 + rnd() * .06, ['#2f5a2c', '#41732f', '#5d8f3a', '#24451f', '#7ba648'][rnd() * 5 | 0]); return b; },
  };
  return b;
}
// kit.paint in metres: q dots to the metre
export const painter = kit => (w, h, q, draw) => ({ w, h, cell: kit.paint(Math.round(w * q), Math.round(h * q), c => draw(brush(c, h, q))) });
export const part = ({ w, h, cell: [a, b, c, d] }, x, y, u, v) => [a + (c - a) * x / w, b + (d - b) * y / h, a + (c - a) * (x + u) / w, b + (d - b) * (y + v) / h];
