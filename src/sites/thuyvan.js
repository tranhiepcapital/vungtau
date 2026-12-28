// The inland side of Thùy Vân (Bãi Sau): shared by the sites thuyvan-*. No import of three here, the page reads the plans too.
// A place on the street is (s, d): s metres along the middle of the carriageway from the foot of Núi Nhỏ to the north, d metres inland from it.
// heights are storeys counted on the photographs x 3.1-3.3 m, because the heights in the map data are wrong here (87 m for Premier Pearl, 61 m for Volga).
const { hypot, atan2, max, min, floor, round, PI, sin, cos } = Math;
const L = [543.4,854.7,583.5,756.1,615.6,673.4,694.4,475.3,709.6,440.2,760.0,312.8,789.3,233.2,942.9,-132.6,960.0,-163.6,995.5,-217.1,1083.8,-353.3,1147.7,-449.9,1232.9,-572.9,1262.9,-617.3,1291.7,-656.8,1295.0,-670.6,1352.2,-752.6,1365.0,-761.9,1423.0,-847.5,1510.6,-969.4,1868.8,-1448.7,1888.0,-1472.7,2231.3,-1868.6];
const on = s => { let i = 0; for (; ; i += 2) { const dx = L[i + 2] - L[i], dz = L[i + 3] - L[i + 1], l = hypot(dx, dz); if (s <= l || i + 5 >= L.length) return [L[i] + dx * s / l, L[i + 1] + dz * s / l]; s -= l; } };
const dir = s => { const a = on(max(s - 9, 0)), b = on(s + 9), l = hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
export const at = (s, d) => { const [x, z] = on(s), [a, b] = dir(s); return [x + b * d, z - a * d]; };
// A plot: x runs north from the middle of its front, z towards the sea, z = 0 is the front.
export function lot({ s: [s0, s1], d: [d0, d1], ...o }) { const s = (s0 + s1) / 2, [x, z] = at(s, d0), [a, b] = dir(s), out = (u, w) => [x + u * a - w * b, z + u * b + w * a]; return { ...o, x, z, a, b, w: s1 - s0, D: d1 - d0, out }; }
const flat = l => l.flat().map(v => round(v * 10) / 10);
export const ringOf = l => flat((l.ring ?? [[-l.w / 2, 0], [l.w / 2, 0], [l.w / 2, -l.D], [-l.w / 2, -l.D]]).map(p => l.out(...p)));
export const area = (s0, s1, d0, d1) => { const l = []; for (let s = s0; s < s1; s += 40) l.push(s); l.push(s1); return flat([...l.map(s => at(s, d0)), ...l.reverse().map(s => at(s, d1))]); };
export function plan(name, [s0, s1], lots, more = {}) {
  const p = at((s0 + s1) / 2, 20), look = at((s0 + s1) / 2, -150);
  return { name, at: p.map(round), r: (s1 - s0) / 2 + 25, up: 45, look: 18, off: [look[0] - p[0], 60, look[1] - p[1]], ride: at((s0 + s1) / 2, -5).map(round), chunk: 2000, lots,
    houses: lots.map(lot).filter(l => l.h).map(l => ({ ring: ringOf(l), h: l.h, wall: l.wall, roof: l.roof ?? '#a9a59c', ...(l.open ? { open: true } : {}) })), ...more };
}

// ---- drawing. Every facade is a stack of storeys: one long picture per storey, so that a wall of fourteen floors is fourteen quads.
export function build(kit, makers) {
  const { THREE: T, site } = kit, soups = new Map(), tone = new Map(), R = kit.random, root = new T.Group(), rgb = h => tone.get(h) ?? (tone.set(h, new T.Color(h).toArray()), tone.get(h));
  const cells = new Map(), once = (k, f) => cells.get(k) ?? (cells.set(k, f()), cells.get(k));
  function draw(l) {
    const base = kit.land(l.x - site.at[0], l.z - site.at[1]), W = l.w / 2, D = l.D, pos = (x, y, z) => { const p = l.out(x, z); return [p[0] - site.at[0], y + base, p[1] - site.at[1]]; };
    function tri(m, p, uv) {
      if (kit.small && m.kind === 'gloss') m = { ...m, kind: 'matt' };       // light: one mesh less per site, and one less in the shadow map
      const k = `${m.kind ?? 'matt'}|${m.glow ?? 0}|${m.fine ? 1 : 0}`; let s = soups.get(k); if (!s) soups.set(k, s = { m, P: [], T: [], C: [] });
      const t = rgb(m.c ?? '#ffffff'), [u0, v0, u1, v1] = m.cell ?? [.5, 0, .5, 0]; p.forEach((q, i) => { s.P.push(...pos(...q)); s.T.push(u0 + (u1 - u0) * uv[i][0], v0 + (v1 - v0) * uv[i][1]); s.C.push(...t); });
    }
    const UV = [[0, 0], [1, 0], [1, 1], [0, 1]], quad = (m, a, b, c, d) => { tri(m, [a, b, c], [UV[0], UV[1], UV[2]]); tri(m, [a, c, d], [UV[0], UV[2], UV[3]]); };
    // wall over the plan line p-q, seen from outside with p on the left; `n` rows of `nx` pictures
    const wall = (m, p, q, y0, y1, n = 1, nx = 1) => { const at = (u, y) => [p[0] + (q[0] - p[0]) * u, y, p[1] + (q[1] - p[1]) * u]; for (let j = 0; j < n; j++) for (let i = 0; i < nx; i++) { const a = y0 + (y1 - y0) * j / n, b = y0 + (y1 - y0) * (j + 1) / n; quad(Array.isArray(m) ? m[(i + j) % m.length] : m, at(i / nx, a), at((i + 1) / nx, a), at((i + 1) / nx, b), at(i / nx, b)); } };
    const flatOf = (m, r, y, up = true) => { const v = r.map(([x, z]) => new T.Vector2(x, z)); for (const t of T.ShapeUtils.triangulateShape(v, [])) { const [a, b, c] = t.map(i => r[i]), turn = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0; tri(m, (turn === up ? [a, b, c] : [a, c, b]).map(([x, z]) => [x, y, z]), [[0, 0], [1, 0], [1, 1]]); } };
    const sides = (x0, x1, z0, z1) => ({ f: [[x0, z1], [x1, z1]], r: [[x1, z1], [x1, z0]], b: [[x1, z0], [x0, z0]], l: [[x0, z0], [x0, z1]] });
    // box; `on` lists the faces: f sea, b back, l south, r north, t top, u underside
    const box = (m, x0, x1, z0, z1, y0, y1, on = 'fblrt') => { const s = sides(x0, x1, z0, z1); for (const k of on) if (s[k]) wall(m, ...s[k], y0, y1); else flatOf(m, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], k === 't' ? y1 : y0, k === 't'); };
    // solid over a ring: `m` (or a function of the edge) in `n` rows
    const solid = (m, r, y0, y1, n = 1, top) => { let A = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; A += p[0] * q[1] - q[0] * p[1]; }); if (A > 0) r = [...r].reverse(); r.forEach((p, i) => { const q = r[(i + 1) % r.length], len = hypot(q[0] - p[0], q[1] - p[1]), e = typeof m === 'function' ? m(len, i, p, q) : [m, 1]; if (e) wall(e[0], p, q, y0, y1, n, e[1]); }); if (top) flatOf(top, r, y1); };
    // balcony or ledge between a line (south to north) and the wall behind it at zb; rail: glass or bars on its edge
    const ledge = (m, path, zb, y, h, rail, rh = .95, close = true) => { const l = close ? [[path[0][0], zb], ...path, [path.at(-1)[0], zb]] : path; for (let i = 0; i + 1 < l.length; i++) { if (hypot(l[i][0] - l[i + 1][0], l[i][1] - l[i + 1][1]) < .02) continue; wall(m, l[i], l[i + 1], y, y + h); if (rail) wall(rail, l[i], l[i + 1], y + h, y + h + rh); }
      for (let i = 0; i + 1 < path.length; i++) { const [a, b] = path[i], [c, d] = path[i + 1]; quad(m, [a, y + h, b], [c, y + h, d], [c, y + h, zb], [a, y + h, zb]); quad(m, [a, y, zb], [c, y, zb], [c, y, d], [a, y, b]); } };
    // windows with a lamp behind the curtain, laid over some of the painted ones; xs: metres from p
    const lit = (p, q, y0, F, n, xs, w, h, up = .9, part = .16) => { const len = hypot(q[0] - p[0], q[1] - p[1]), a = (q[0] - p[0]) / len, b = (q[1] - p[1]) / len, o = .04; for (let j = 0; j < n; j++) for (const x of xs) if (R() < part) { const P = u => [p[0] + a * u - b * o, p[1] + b * u + a * o]; wall({ c: R() < .5 ? '#e6d8b8' : '#dfe0d2', glow: .6 }, P(x + .08), P(x + w - .08), y0 + j * F + up + .08, y0 + j * F + up + h - .08); } };
    (makers[l.id] ?? shops)({ ...l, W, D, R, quad, tri, wall, flat: flatOf, sides: sides(-W, W, -D, 0), at: sides, box, solid, ledge, lit, stick(m, a, b, r) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], n = hypot(dx, dy, dz), h = hypot(dx, dz) > .3 * n ? [dz / hypot(dx, dz), 0, -dx / hypot(dx, dz)] : [1, 0, 0], v = [(dy * h[2] - dz * h[1]) / n, (dz * h[0] - dx * h[2]) / n, (dx * h[1] - dy * h[0]) / n], P = (p, i) => { const t = i * PI * 2 / 3; return p.map((q, k) => q + (h[k] * cos(t) + v[k] * sin(t)) * r); }; for (let i = 0; i < 3; i++) { quad(m, P(a, i), P(a, i + 1), P(b, i + 1), P(b, i)); } }, land: (x, z) => { const p = l.out(x, z); return kit.land(p[0] - site.at[0], p[1] - site.at[1]) - base; }, stop: r => kit.wall(r.flatMap(p => { const q = l.out(...p); return [q[0] - site.at[0], q[1] - site.at[1]]; })), lamp: (x, y, z, r, warm) => kit.lamp(...pos(x, y, z), r, warm), ...paint });
  }
  // ---- pictures, drawn in metres with y upwards
  const pic = (w, h, ppm, f, clear) => kit.paint(Math.ceil(w * ppm), Math.ceil(h * ppm), (c, a, b) => { const r = (x, y, u, v, col) => { c.fillStyle = col; c.fillRect(x * a / w, b - (y + v) * b / h, u * a / w, v * b / h); }; if (clear) c.clearRect(-4, -4, a + 8, b + 8); f(r, c, a, b); });
  const paint = {
    pic, once,
    // window: frame, dark glass with the sky in its upper part, curtain
    win(r, x, y, w, h, frame = '#f4f3ee', glass = '#33434d', n = 2) { r(x, y, w, h, frame); const g = .07, k = (w - g) / n; for (let i = 0; i < n; i++) { r(x + g + i * k, y + g, k - g, h - 2 * g, glass); r(x + g + i * k, y + h * .55, k - g, h * .45 - g, 'rgba(190,215,228,.28)'); if (R() < .5) r(x + g + i * k, y + g, (k - g) * .45, h - 2 * g, 'rgba(225,222,210,.45)'); } },
    // curtain wall: panes w x h of slightly different blues
    panes(r, x, y, w, h, nx, ny, cols, line, t = .06) { r(x, y, w, h, line); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) r(x + w * i / nx + t / 2, y + h * j / ny + t / 2, w / nx - t, h / ny - t, cols[floor(R() * cols.length)]); },
    // letters cut out, lit at night; `up`: one below the other
    letters(text, w, h, fg, { up, font = 'bold', edge, ppm = 26 } = {}) { return { kind: 'cut', glow: .9, cell: once(`L${text}${w}${h}${fg}`, () => kit.paint(Math.ceil(w * ppm), Math.ceil(h * ppm), (c, a, b) => { c.clearRect(-4, -4, a + 8, b + 8); c.textAlign = 'center'; c.textBaseline = 'middle'; const l = up ? [...text] : [text].flat(), H = b / l.length, put = s => { c.font = `${font} ${s}px "Helvetica Neue", Arial, sans-serif`; }; let s = H * (up ? 1.02 : .92); put(s); s *= min(1, a * .98 / max(...l.map(t => c.measureText(t).width))); put(s); l.forEach((t, i) => { if (edge) { c.strokeStyle = edge; c.lineWidth = s * .12; c.strokeText(t, a / 2, H * (i + .54)); } c.fillStyle = fg; c.fillText(t, a / 2, H * (i + .54)); }); })) }; },
    board: (text, w, h, bg, fg, font = 'bold') => ({ glow: .5, cell: once(`B${text}${w}${h}${bg}`, () => kit.sign(text, { w: Math.ceil(w * 34), h: Math.ceil(h * 34), bg, fg, font })) }),
  };
  for (const l of site.lots.map(lot)) draw(l);
  // light: the letters of a group far off are left out (one draw less)
  for (const { m, P, T: t, C } of soups.values()) { const g = new T.BufferGeometry(); [['position', P, 3], ['uv', t, 2], ['color', C, 3]].forEach(([k, a, n]) => g.setAttribute(k, new T.Float32BufferAttribute(a, n))); g.computeVertexNormals(); root.add(kit.mesh(g, '#ffffff', { kind: m.kind ?? 'matt', glow: m.glow ?? 0, fine: !!m.fine || kit.small && m.kind === 'cut', cell: [0, 0, 1, 1] })); }
  return root;
}
// Row of low shops as in the photographs: list of [width share, height, wall, sign | null, board, letters, front 'open' | 'glass' | 'shut', awning | null]
export const shops = B => {
  let x = -B.W; const all = B.list.reduce((s, l) => s + l[0], 0), { wall, box, pic, win } = B;
  for (const [share, h, c, sign, bg, fg, how = 'open', awn] of B.list) {
    const w = B.w * share / all, x1 = x + w, y = B.land(x + w / 2, 0), g = Math.min(3, h - .3), S = B.at(x, x1, -B.D, 0);
    box({ c }, x, x1, -B.D, 0, y - .6, y + h, 'blr'); box({ c: how === 'open' ? '#8b8f8e' : '#a9a7a0' }, x, x1, -B.D, 0, y + h - .1, y + h, 't');
    wall({ cell: pic(w, h, 20, r => { r(0, 0, w, h, c); const n = Math.max(1, Math.round(w / 3.2)); for (let i = 0; i < n; i++) { const a = w * i / n + .15, b = w / n - .3; if (how === 'glass') B.panes(r, a, .15, b, g - .2, 3, 1, ['#4d6470', '#5b7480', '#40555f'], '#dfe2e0', .1); else if (how === 'shut') { r(a, 0, b, g, '#6d7678'); for (let q = .2; q < g; q += .25) r(a, q, b, .05, '#59615f'); } else { r(a, 0, b, g, '#2b2622'); r(a + b * .1, 0, b * .35, g * .38, '#7a4a30'); r(a + b * .55, 0, b * .3, g * .3, '#3f6a78'); r(a, g * .72, b, g * .1, '#c9b48a'); } } for (let f = 4.2; f + 2 < h; f += 3.1) for (let i = 0; i < n; i++) win(r, w * (i + .5) / n - .75, f, 1.5, 1.5, '#eceae2', '#46545c', 2); }) }, ...S.f, y, y + h);
    if (awn) { B.quad({ c: awn }, [x + .1, y + 2.7, 1.9], [x1 - .1, y + 2.7, 1.9], [x1 - .1, y + 3.2, .05], [x + .1, y + 3.2, .05]); B.quad({ c: '#8a8880' }, [x + .1, y + 3.15, .05], [x1 - .1, y + 3.15, .05], [x1 - .1, y + 2.65, 1.9], [x + .1, y + 2.65, 1.9]); }
    if (sign) { const H = Math.min(1.3, Math.max(.9, w * .16)); wall(B.board(sign, w - .5, H, bg, fg), [x + .25, .25], [x1 - .25, .25], y + 3.1, y + 3.1 + H); box({ c: bg }, x + .25, x1 - .25, .02, .24, y + 3.1, y + 3.1 + H, 'lrtu'); }
    x = x1;
  }
};
// Curve between two points as a line of n pieces, bulging by b.
export const bow = (x0, x1, z, b, n = 6) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [x0 + (x1 - x0) * t, z + b * 4 * t * (1 - t)]; });
// Hoarding along the kerb with real printed panels
export const hoarding = (B, panels, h, w, y = 0) => { const n = round(B.w / w); for (let i = 0; i < n; i++) { const a = -B.W + B.w * i / n, b = -B.W + B.w * (i + 1) / n, y0 = B.land((a + b) / 2, 0) - .1; B.wall(panels[i % panels.length], [a, 0], [b, 0], y0, y0 + h + .1); B.wall({ c: '#8d9797' }, [b, -.1], [a, -.1], y0, y0 + h + .1); } B.stop([[-B.W, 0], [B.W, 0], [B.W, -.4], [-B.W, -.4]]); };
