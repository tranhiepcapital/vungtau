// Where brandSigns.js hangs the real boards of a chain, the guessed or read lettering of that front is left out, and so are the balconies and rain hoods that would stick through a board.
import FRONTS from './brand-fronts.json';
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]/g, '');
export function quietBrands(plan, fronts = FRONTS) {
  for (const b of plan) for (const [X, Z, nx, nz, width, boards, name] of fronts) {
    if (Math.abs(X - b.cx) > 90 || Math.abs(Z - b.cz) > 90) continue;
    const same = q => name && plain(q.text ?? '').replace('vinmart', 'winmart').includes(name);          // the same shop, put next door by the map
    for (const w of b.walls) {
      const at = t => [w.a[0] + (w.e[0] - w.a[0]) * t - X, w.a[1] + (w.e[1] - w.a[1]) * t - Z], near = t => Math.hypot(...at(t)) < 22;
      w.fronts?.forEach((f, u) => { if (f?.signs.some(same) && near((u + .5) / w.units)) { f.signs = f.signs.filter(q => !same(q)); f.colors = -1; } });
      if (w.boards) { w.boards = w.boards.filter(q => !(same(q) && near(q.t))); if (!w.boards.length) delete w.boards; }
      if (w.nx * nx + w.nz * nz < .85) continue;
      const on = t => { const [x, z] = at(t), s = x * nz - z * nx; return Math.abs(x * nx + z * nz) < 2.5 && s > -.4 && s < width + .4; };
      w.fronts?.forEach((f, u) => { if (f && on((u + .5) / w.units)) { f.signs = []; f.colors = -1; } });
      if (w.boards) { w.boards = w.boards.filter(q => !on(q.t)); if (!w.boards.length) delete w.boards; }
      w.looks?.forEach((l, u) => { if (l?.board && on((u + .5) / w.units)) delete l.board; });
      const L = Math.hypot(w.e[0] - w.a[0], w.e[1] - w.a[1]), x = s => ((X + nz * s - w.a[0]) * (w.e[0] - w.a[0]) + (Z - nx * s - w.a[1]) * (w.e[1] - w.a[1])) / L;
      if (Math.abs(at(0)[0] * nx + at(0)[1] * nz) < 2.5 + L * .5) for (const { k, b: q } of boards) if (k !== 'pole' && k !== 'blade' && k !== 'roof') { const e = [x(q[0]), x(q[1])].sort((m, n) => m - n); if (e[1] > 0 && e[0] < L) (w.boarded ??= []).push([...e, q[2], q[3]]); }
    }
  }
}
