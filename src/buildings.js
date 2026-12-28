import * as THREE from 'three';
import { facadeUniforms, farMaterial } from './facadeShader.js';
import { shellMesh } from './facadeMesh.js';
import { makeRoofThings } from './facadeRoofs.js';
import { makeDetails } from './facadeDetail.js';
import { Q } from './quality.js';

// The houses that are loaded: per tile one shell (walls and roofs) and the tanks on the roofs; close to the eye real balconies, signs and goods.
export function makeBuildings(ctx, world) {
  const { small, uniforms, land, renderer, camera } = ctx, group = new THREE.Group(), U = facadeUniforms(uniforms, small, world.state), mat = farMaterial(U);
  const near = makeDetails([], land, U, small), tops = makeRoofThings(U, small), shells = new Map(); group.add(near.group, tops.group); group.userData.near = near;
  world.layer({ kind: 'shell', channel: 0, weight: 1, wants: t => t.houses > 0, reach: high => Q.shell[high],
    *add(t, d) { const m = shellMesh(d.shell, mat, t.slot); m.geometry.boundingBox = new THREE.Box3(new THREE.Vector3(t.x - 40, d.shell.lo, t.z - 40), new THREE.Vector3(t.x + t.size + 40, d.shell.hi, t.z + t.size + 40)); m.geometry.boundingSphere = m.geometry.boundingBox.getBoundingSphere(new THREE.Sphere()); shells.set(t.n, m); group.add(m); tops.add(t, d.tops); yield; },
    drop(t) { const m = shells.get(t.n); if (m) { group.remove(m); m.geometry.dispose(); shells.delete(t.n); } tops.drop(t); } });
  world.layer({ kind: 'near', weight: .7, wants: t => t.houses > 0, reach: () => U.uNear.value + 70, add(t, d) { near.add(t.n, d.plan); }, drop(t) { near.drop(t.n); } });
  function update() { const e = U.uEye.value.setFromMatrixPosition(camera.matrixWorld), floor = Math.max(land(e.x, e.z), 0); near.update(e, floor, renderer); tops.update(e, e.y - floor); }
  return { group, update, near, has: t => shells.has(t.n) };
}
