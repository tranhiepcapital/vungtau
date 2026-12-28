// Flat collision against building outlines and tree trunks, hashed into 16 m cells.
const CELL = 16, key = (i, j) => i * 100003 + j;

export function inside(ring, x, z) {
  let odd = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const zi = ring[i + 1], zj = ring[j + 1];
    if (zi > z !== zj > z && x < (ring[j] - ring[i]) * (z - zi) / (zj - zi) + ring[i]) odd = !odd;
  }
  return odd;
}

// Houses, trunks and posts come and go with their tile: add(id, buildings, trees, posts) and drop(id). posts: flat [x, z, radius, ...]
export function makeCollider(buildings = [], trees = [], posts = []) {
  const rings = new Map(), poles = new Map(), tiles = new Map();
  // `boxes`: outlines of parked vehicles; they stop who moves but are not indoors.
  function add(id, buildings, trees, posts = [], boxes = []) {
    const used = [], put = (map, i, j, ...v) => { const k = key(i, j), l = map.get(k); l ? l.push(...v) : map.set(k, v); used.push(map, k); };
    const own = new Set();
    for (const ring of boxes.length ? buildings.map(b => b[2]).concat(boxes) : buildings.map(b => b[2])) {
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; own.add(ring);
      for (let i = 0; i < ring.length; i += 2) { x0 = Math.min(x0, ring[i]); x1 = Math.max(x1, ring[i]); z0 = Math.min(z0, ring[i + 1]); z1 = Math.max(z1, ring[i + 1]); }
      for (let i = Math.floor((x0 - 1) / CELL); i <= Math.floor((x1 + 1) / CELL); i++)
        for (let j = Math.floor((z0 - 1) / CELL); j <= Math.floor((z1 + 1) / CELL); j++) put(rings, i, j, ring);
    }
    const post = (x, z, r) => { const p = [x, z, r]; own.add(p); put(poles, Math.floor(x / CELL), Math.floor(z / CELL), p); };
    for (let i = 0; i < trees.length; i += 3) post(trees[i], trees[i + 1], .25);
    for (let i = 0; i < posts.length; i += 3) post(posts[i], posts[i + 1], posts[i + 2]);
    tiles.set(id, { used, own });
  }
  function drop(id) {
    const t = tiles.get(id); if (!t) return; tiles.delete(id);
    for (let i = 0; i < t.used.length; i += 2) { const l = t.used[i].get(t.used[i + 1])?.filter(v => !t.own.has(v)); if (l?.length) t.used[i].set(t.used[i + 1], l); else t.used[i].delete(t.used[i + 1]); }
  }
  if (buildings.length || trees.length || posts.length) add('start', buildings, trees, posts);

  const indoors = (x, z) => { const l = rings.get(key(Math.floor(x / CELL), Math.floor(z / CELL))); if (l) for (const r of l) if (!r.soft && inside(r, x, z)) return true; return false; };
  const within = (x, z) => { const l = rings.get(key(Math.floor(x / CELL), Math.floor(z / CELL))); if (l) for (const r of l) if (inside(r, x, z)) return true; return false; };

  // Moves p = {x, z} by (dx, dz), sliding along whatever is in the way. Never ends inside a building.
  function move(p, dx, dz, radius = .4) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / .2));
    for (let s = 0; s < n; s++) {
      let x = p.x + dx / n, z = p.z + dz / n;
      for (let pass = 0; pass < 3; pass++) {
        const ci = Math.floor(x / CELL), cj = Math.floor(z / CELL);
        let moved = false;
        for (const r of rings.get(key(ci, cj)) ?? []) for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
          const ex = r[i] - r[j], ez = r[i + 1] - r[j + 1], l = ex * ex + ez * ez;
          if (!l) continue;
          const t = Math.min(Math.max(((x - r[j]) * ex + (z - r[j + 1]) * ez) / l, 0), 1);
          const ox = x - r[j] - ex * t, oz = z - r[j + 1] - ez * t, d = Math.hypot(ox, oz);
          if (d >= radius || d < 1e-6) continue;
          x += ox / d * (radius - d); z += oz / d * (radius - d); moved = true;
        }
        for (let i = ci - 1; i <= ci + 1; i++) for (let j = cj - 1; j <= cj + 1; j++) for (const t of poles.get(key(i, j)) ?? []) {
          const ox = x - t[0], oz = z - t[1], d = Math.hypot(ox, oz), min = radius + t[2];
          if (d >= min || d < 1e-6) continue;
          x += ox / d * (min - d); z += oz / d * (min - d); moved = true;
        }
        if (!moved) break;
      }
      if (within(x, z) && !within(p.x, p.z)) return;       // whoever is already inside may leave
      p.x = x; p.z = z;
    }
  }
  // Distance to the nearest wall that rises into the crown. Only tile
  // workers request this, after adding their neighbours' footprints.
  let heights;
  function room(x, z, low, radius, away) {
    heights ??= new Map(buildings.map(([h, , ring]) => [ring, h]));
    let best = radius * radius;
    for (let a = Math.floor((x - radius) / CELL); a <= Math.floor((x + radius) / CELL); a++)
      for (let b = Math.floor((z - radius) / CELL); b <= Math.floor((z + radius) / CELL); b++)
        for (const r of rings.get(key(a, b)) ?? []) {
          if (heights.get(r) < low || r.soft) continue;
          for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
            const u = r[i] - r[j], v = r[i + 1] - r[j + 1], dx = x - r[j], dz = z - r[j + 1];
            const t = Math.min(1, Math.max(0, (dx * u + dz * v) / (u * u + v * v || 1)));
            const d = (dx - t * u) ** 2 + (dz - t * v) ** 2;
            if (d >= best) continue;
            best = d;
            if (away) { away.x = dx - t * u; away.z = dz - t * v; }
          }
        }
    return Math.sqrt(best);
  }
  return { move, indoors, add, drop, room };
}
