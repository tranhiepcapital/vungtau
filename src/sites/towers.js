// Several real footprints in one landmark: world rings in, walls that face outwards out. Used with tools() at turn 0.
export function towers(T, kit) {
  const [ox, oz] = kit.site.at, { hypot, atan2, max, round } = Math;
  const local = ring => Array.from({ length: ring.length / 2 }, (_, i) => [ring[i * 2] - ox, ring[i * 2 + 1] - oz]);
  // every wall as { w, on(f) }; inside `on`, +x runs to the right seen from outside, +z points outwards, 0 is the middle
  const walls = p => {
    let A = 0; p.forEach(([a, b], i) => { const [c, d] = p[(i + 1) % p.length]; A += a * d - c * b; });
    return p.map(([a, b], i) => { const [c, d] = p[(i + 1) % p.length], s = A > 0 ? 1 : -1, w = hypot(c - a, d - b), ry = atan2(s * (d - b) / w, s * (a - c) / w); return { w, a: [a, b], b: [c, d], on: f => T.at((a + c) / 2, 0, (b + d) / 2, ry, () => f(w)) }; });
  };
  // the ring pushed outwards by d metres
  const out = (p, d) => { const e = walls(p), n = p.length, N = e.map(({ a, b, w }) => { let A = 0; p.forEach(([x, z], i) => { const [u, v] = p[(i + 1) % n]; A += x * v - u * z; }); const s = A > 0 ? 1 : -1; return [s * (b[1] - a[1]) / w, s * (a[0] - b[0]) / w]; });
    return p.map(([x, z], i) => { const m = N[(i + n - 1) % n], q = N[i], k = d / max(.35, 1 + m[0] * q[0] + m[1] * q[1]); return [x + (m[0] + q[0]) * k, z + (m[1] + q[1]) * k]; }); };
  // a shaft whose walls carry one repeated picture su x sv metres
  const shaft = (p, y0, y1, col, cell, su, sv, o = {}) => { T.plan(p, y0, y1, col); for (const [i, e] of walls(p).entries()) if (e.w > (o.least ?? 2.5) && !o.skip?.includes(i)) e.on(w => T.panel(-w / 2, w / 2, y0, y1, .06, '#ffffff', { cell, su, sv, glow: o.glow ?? .2 })); };
  const ledges = (p, y0, y1, step, d, h, col, o) => { for (let y = y0; y <= y1 + .01; y += step) T.plan(p, y, y + h, col, o); };
  const sign = (t, l, r, y, h, z, bg, fg, glow = .8) => T.panel(l, r, y, y + h, z, '#ffffff', { cell: kit.sign(t, { w: round(Math.min(900, max(96, 80 * (r - l) / h))), h: 80, bg, fg, fit: .94 }), glow });
  return { local, walls, out, shaft, ledges, sign };
}
