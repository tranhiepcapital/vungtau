// Turns an outline or a winding way into `floors` for floors.js: narrow strips across x, each running along z in the frame of the landmark (turned by `turn`).
// Points [x, z] are metres from `at` along the world axes. `y`: a number, or a function (x, z) of the same metres; heights count from the ground at `at`.
const turned = turn => { const c = Math.cos(turn), s = Math.sin(turn); return { to: ([x, z]) => [x * c - z * s, x * s + z * c], from: (u, v) => [u * c + v * s, v * c - u * s] }; };

export function strips(turn, outline, y, { wide = 1, long = 1 } = {}) {
  const { to, from } = turned(turn), p = outline.map(to), us = p.map(q => q[0]), lo = Math.min(...us), n = Math.ceil((Math.max(...us) - lo) / wide), w = (Math.max(...us) - lo) / n, all = [];
  const cut = u => { const l = []; for (let k = 0; k < p.length; k++) { const [a, b] = p[k], [c, d] = p[(k + 1) % p.length]; if (a > u !== c > u) l.push(b + (d - b) * (u - a) / (c - a)); } return l.sort((a, b) => a - b); };
  for (let i = 0; i < n; i++) {
    // a strip reaches as far as the outline does anywhere on its width, so that slanting edges leave no gaps between two floors
    const u = lo + (i + .5) * w, cuts = cut(u); for (const e of [cut(u - w * .49), cut(u + w * .49)]) if (e.length === cuts.length) e.forEach((v, k) => { cuts[k] = k & 1 ? Math.max(cuts[k], v) : Math.min(cuts[k], v); });
    for (let k = 0; k + 1 < cuts.length; k += 2) {
      const [a, b] = [cuts[k], cuts[k + 1]]; if (b - a < .05) continue;
      const m = typeof y === 'number' ? 1 : Math.ceil((b - a) / long);
      all.push({ x: [lo + i * w, lo + (i + 1) * w], path: Array.from({ length: m + 1 }, (_, j) => { const v = a + (b - a) * j / m; return [v, typeof y === 'number' ? y : y(...from(u, v))]; }) });
    }
  }
  return all;
}
// The two edges of a way of half-width h along points [x, z, ...].
export function edges(way, h) {
  const side = s => way.map((p, i) => { const a = way[Math.max(i - 1, 0)], b = way[Math.min(i + 1, way.length - 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] + s * h * (b[1] - a[1]) / l, p[1] - s * h * (b[0] - a[0]) / l]; });
  return [side(1), side(-1)];
}
// A sloping way through points [x, z, y]; the height runs straight from point to point.
export function way(turn, points, h, o = { wide: .5 }) {
  const [a, b] = edges(points, h), y = (x, z) => {
    let best = Infinity, r = 0;
    for (let i = 0; i + 1 < points.length; i++) { const [p, q, g] = points[i], [c, d, e] = points[i + 1], t = Math.min(1, Math.max(0, ((x - p) * (c - p) + (z - q) * (d - q)) / ((c - p) ** 2 + (d - q) ** 2))), m = Math.hypot(x - p - (c - p) * t, z - q - (d - q) * t); if (m < best) { best = m; r = g + (e - g) * t; } }
    return r;
  };
  return strips(turn, [...a, ...b.reverse()], y, o);
}
// For build.js: thin walls along the edges of a raised floor at height y, wherever the ground beside it lies more than `gap` lower (the scooter would dive under the floor there).
// `land` and `wall` are those of the kit (or of tools), `open(x, z)` leaves a gap, e.g. for steps.
export function brink(ring, y, land, wall, { open, gap = .5 } = {}) {
  for (let i = 0; i < ring.length; i++) {
    const [a, b] = ring[i], [c, d] = ring[(i + 1) % ring.length], l = Math.hypot(c - a, d - b), n = Math.max(1, Math.round(l)), u = (c - a) / l * .06, v = (d - b) / l * .06, deep = t => { const x = a + (c - a) * t, z = b + (d - b) * t; return y - Math.min(land(x + v * 10, z - u * 10), land(x - v * 10, z + u * 10)) > gap && !open?.(x, z); }; let from = -1;
    for (let k = 0; k <= n; k++) {
      const on = k < n && deep((k + .5) / n); if (on && from < 0) from = k; if (on || from < 0) continue;
      const p = [a + (c - a) * from / n, b + (d - b) * from / n], q = [a + (c - a) * k / n, b + (d - b) * k / n]; wall([p[0] + v, p[1] - u, q[0] + v, q[1] - u, q[0] - v, q[1] + u, p[0] - v, p[1] + u]); from = -1;
    }
  }
}
