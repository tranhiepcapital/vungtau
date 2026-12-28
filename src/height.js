// Height of the terrain exactly as drawn: every 10 m square is two triangles.
export function makeHeight({ x0, z0, nx, nz, step }, h) {
  return (x, z) => {
    const u = Math.min(Math.max((x - x0) / step, 0), nx - 1.001), v = Math.min(Math.max((z - z0) / step, 0), nz - 1.001);
    const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * nx + i;
    return a + b < 1 ? h[k] + (h[k + 1] - h[k]) * a + (h[k + nx] - h[k]) * b
      : h[k + nx + 1] + (h[k + nx] - h[k + nx + 1]) * (1 - a) + (h[k + 1] - h[k + nx + 1]) * (1 - b);
  };
}

// Normal at a grid point, weighted by the six triangles that meet there.
export function normalAtNode({ nx, nz, step }, h, i, j, out) {
  const at = (a, b) => h[Math.min(Math.max(b, 0), nz - 1) * nx + Math.min(Math.max(a, 0), nx - 1)], c = at(i, j), e = at(i + 1, j), w = at(i - 1, j), s = at(i, j + 1), n = at(i, j - 1), sw = at(i - 1, j + 1), ne = at(i + 1, j - 1);
  const x = -(2 * (e - c) + 2 * (c - w) + (s - sw) + (ne - n)), z = -(2 * (s - c) + 2 * (c - n) + (sw - w) + (e - ne)), y = 6 * step, l = Math.hypot(x, y, z);
  out[0] = x / l; out[1] = y / l; out[2] = z / l; return out;
}
// The same between the points, as the graphics card blends it.
export function makeNormal(grid, h) {
  const { x0, z0, nx, nz, step } = grid, A = [0, 0, 0], B = [0, 0, 0], C = [0, 0, 0];
  return (x, z, out) => {
    const u = Math.min(Math.max((x - x0) / step, 0), nx - 1.001), v = Math.min(Math.max((z - z0) / step, 0), nz - 1.001), i = u | 0, j = v | 0; let a = u - i, b = v - j;
    if (a + b < 1) { normalAtNode(grid, h, i, j, A); normalAtNode(grid, h, i + 1, j, B); normalAtNode(grid, h, i, j + 1, C); }
    else { normalAtNode(grid, h, i + 1, j + 1, A); normalAtNode(grid, h, i, j + 1, B); normalAtNode(grid, h, i + 1, j, C); a = 1 - a; b = 1 - b; }
    for (let k = 0; k < 3; k++) out[k] = A[k] * (1 - a - b) + B[k] * a + C[k] * b;
    return out;
  };
}
