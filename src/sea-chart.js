// What the sea shader has to know about the shore. Pure numbers, worked out in a worker.
const smoothstep = (x, a, b) => { x = Math.min(Math.max((x - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
const F32 = new Float32Array(1), U32 = new Uint32Array(F32.buffer);
const half = v => { F32[0] = v; const u = U32[0], e = (u >> 23 & 255) - 112, s = u >> 16 & 32768; return e < 1 ? s : e > 30 ? s | 31743 : s | e << 10 | u >> 13 & 1023; };

// Sea bed for the shader: height, metres from the waterline (sea +, land -), how open the shore is to the south-east swell, and how much open water lies around.
export function chart({ nx, nz, step }, h) {
  const n = nx * nz, d = new Float32Array(n).fill(1e9), at = (i, j) => h[Math.min(Math.max(j, 0), nz - 1) * nx + Math.min(Math.max(i, 0), nx - 1)];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, y = h[k] - .05, sea = y < 0, gx = (at(i + 1, j) - at(i - 1, j)) / 2, gz = (at(i, j + 1) - at(i, j - 1)) / 2;
    if ([at(i + 1, j), at(i - 1, j), at(i, j + 1), at(i, j - 1)].some(v => v - .05 < 0 !== sea)) d[k] = Math.min(Math.abs(y) / Math.max(Math.hypot(gx, gz), .02), 1) * step;
  }
  for (let turn = 0; turn < 4; turn++) for (let b = 0; b < nz; b++) for (let a = 0; a < nx; a++) { // distance spreads out from the waterline
    const i = turn & 1 ? nx - 1 - a : a, j = turn & 2 ? nz - 1 - b : b, k = j * nx + i;
    const u = Math.min(i ? d[k - 1] : 1e9, i < nx - 1 ? d[k + 1] : 1e9), v = Math.min(j ? d[k - nx] : 1e9, j < nz - 1 ? d[k + nx] : 1e9), q = step * step * 2 - (u - v) ** 2;
    d[k] = Math.min(d[k], q > 0 ? (u + v + Math.sqrt(q)) / 2 : Math.min(u, v) + step);
  }
  for (let k = 0; k < n; k++) if (h[k] - .05 >= 0) d[k] = -d[k];
  let e = new Float32Array(n); const D = (i, j) => d[Math.min(Math.max(j, 0), nz - 1) * nx + Math.min(Math.max(i, 0), nx - 1)];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const gx = D(i + 4, j) - D(i - 4, j), gz = D(i, j + 4) - D(i, j - 4); e[j * nx + i] = smoothstep((gx * .8 + gz * .6) / (Math.hypot(gx, gz) || 1), 0, .75); }
  const blur = (a, r) => { for (const [s, along, across] of [[1, nx, nz], [nx, nz, nx]]) { const o = new Float32Array(n); for (let v = 0; v < across; v++) { const b = v * (s === 1 ? nx : 1); let sum = 0; const g = i => a[b + Math.min(Math.max(i, 0), along - 1) * s]; for (let i = -r; i <= r; i++) sum += g(i); for (let i = 0; i < along; i++) { o[b + i * s] = sum / (2 * r + 1); sum += g(i + r + 1) - g(i - r); } } a = o; } return a; };
  e = blur(blur(e, 6), 6); const open = blur(blur(Float32Array.from(d, v => v > 0 ? 1 : 0), 28), 28); const soft = blur(d, 2), F = half, px = new Uint16Array(n * 4);
  for (let k = 0; k < n; k++) { const w = smoothstep(Math.abs(d[k]), 5, 40); px.set([F(h[k]), F(d[k] + (soft[k] - d[k]) * w), F(e[k]), F(smoothstep(open[k], .22, .42))], k * 4); }
  return px;
}
