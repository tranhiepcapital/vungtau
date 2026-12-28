import * as THREE from 'three';

const CELL = 4, key = (i, j) => (i + 5000) * 10000 + j + 5000;

// Bakes landmark meshes into world-space triangles, hashed on the ground plane, for quick floor and wall lookups.
// Transparent things (light beams, water jets, glass) are left out.
export function makeSolids(groups) {
  const tris = [], both = [], cells = new Map(), v = new THREE.Vector3(), m = new THREE.Matrix4();
  const bake = (mesh, matrix) => {
    const p = mesh.geometry.attributes.position, ix = mesh.geometry.index, n = ix ? ix.count : p.count;
    const two = [mesh.material].flat().some(q => q.side !== THREE.FrontSide);
    for (let i = 0; i + 2 < n; i += 3) {
      const id = both.length;
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let k = 0; k < 3; k++) {
        v.fromBufferAttribute(p, ix ? ix.getX(i + k) : i + k).applyMatrix4(matrix); tris.push(v.x, v.y, v.z);
        x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); z0 = Math.min(z0, v.z); z1 = Math.max(z1, v.z);
      }
      both.push(two);
      for (let a = Math.floor(x0 / CELL); a <= Math.floor(x1 / CELL); a++) for (let b = Math.floor(z0 / CELL); b <= Math.floor(z1 / CELL); b++) {
        const c = key(a, b); cells.has(c) ? cells.get(c).push(id) : cells.set(c, [id]);
      }
    }
  };
  const collect = g => {
    if (g.name === 'beam') return;
    if (g.isMesh && ![g.material].flat().some(q => q.transparent)) {
      if (g.isInstancedMesh) for (let i = 0; i < g.count; i++) { g.getMatrixAt(i, m); bake(g, m.premultiply(g.matrixWorld)); }
      else bake(g, g.matrixWorld);
    }
    g.children.forEach(collect);
  };
  for (const g of groups) { g.updateWorldMatrix(true, true); collect(g); }
  const T = new Float32Array(tris); tris.length = 0;

  // Highest surface at (x, z) that is not above y; -Infinity when there is none.
  function floor(x, y, z) {
    let best = -Infinity;
    for (const id of cells.get(key(Math.floor(x / CELL), Math.floor(z / CELL))) ?? []) {
      const o = id * 9, ax = T[o], az = T[o + 2], ux = T[o + 3] - ax, uz = T[o + 5] - az, wx = T[o + 6] - ax, wz = T[o + 8] - az, det = ux * wz - uz * wx;
      if (Math.abs(det) < 1e-9) continue;
      const s = ((x - ax) * wz - (z - az) * wx) / det, t = (ux * (z - az) - uz * (x - ax)) / det;
      if (s < 0 || t < 0 || s + t > 1) continue;
      const h = T[o + 1] + s * (T[o + 4] - T[o + 1]) + t * (T[o + 7] - T[o + 1]);
      if (h <= y && h > best) best = h;
    }
    return best;
  }

  // First surface met going level from (x, y, z) along the unit direction (dx, dz): { distance, nx, nz } or null.
  function wall(x, y, z, dx, dz, far) {
    let best = null, dist = far;
    const ex = x + dx * far, ez = z + dz * far;
    for (let a = Math.floor(Math.min(x, ex) / CELL); a <= Math.floor(Math.max(x, ex) / CELL); a++) for (let b = Math.floor(Math.min(z, ez) / CELL); b <= Math.floor(Math.max(z, ez) / CELL); b++)
      for (const id of cells.get(key(a, b)) ?? []) {
        const o = id * 9, ay = T[o + 1];
        if (Math.min(ay, T[o + 4], T[o + 7]) > y || Math.max(ay, T[o + 4], T[o + 7]) < y) continue;
        const ux = T[o + 3] - T[o], uy = T[o + 4] - ay, uz = T[o + 5] - T[o + 2], wx = T[o + 6] - T[o], wy = T[o + 7] - ay, wz = T[o + 8] - T[o + 2];
        const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, facing = nx * dx + nz * dz;
        if (Math.abs(facing) < 1e-9 || facing > 0 && !both[id]) continue;
        const px = T[o] - x, py = ay - y, pz = T[o + 2] - z, t = (px * nx + py * ny + pz * nz) / facing;
        if (t < 0 || t >= dist) continue;
        const qx = dx * t - px, qy = -py, qz = dz * t - pz, nn = nx * nx + ny * ny + nz * nz;
        const s = ((qy * wz - qz * wy) * nx + (qz * wx - qx * wz) * ny + (qx * wy - qy * wx) * nz) / nn;
        const r = ((uy * qz - uz * qy) * nx + (uz * qx - ux * qz) * ny + (ux * qy - uy * qx) * nz) / nn;
        if (s < 0 || r < 0 || s + r > 1) continue;
        const l = Math.hypot(nx, nz) * (facing > 0 ? -1 : 1);
        dist = t; best = { distance: t, nx: nx / l, nz: nz / l };
      }
    return best;
  }
  return { floor, wall, count: both.length };
}
