// The meshes of the houses: one shell per tile, made from the arrays of facadeShell.js.
import * as THREE from 'three';
export { terrace, onRoof } from './facadeShell.js';

// Small things leave no mark in a shadow map that covers more than `half` metres each way: draw nothing there.
export function shadowOnlyWithin(mesh, half) {
  mesh.onBeforeShadow = (r, o, c, s, g) => { if (s.right > half) g.setDrawRange(0, 0); };
  mesh.onAfterShadow = (r, o, c, s, g) => g.setDrawRange(0, Infinity);
}
export function shellMesh(d, material, slot) {
  const g = new THREE.InstancedBufferGeometry(), at = (name, a, s, norm) => { const b = new THREE.BufferAttribute(a, s, norm); b.onUpload(freed); g.setAttribute(name, b); return b; };
  at('position', d.pos, 3); at('normal', d.nor, 4, true); at('aC', d.col, 4, true); at('aW', d.w, 4); at('aI', d.inf, 4).gpuType = THREE.IntType;
  g.setAttribute('aSlot', new THREE.InstancedBufferAttribute(new Float32Array([slot]), 1)); g.instanceCount = 1;
  const ix = new THREE.BufferAttribute(d.index, 1); ix.onUpload(freed); g.setIndex(ix); g.userData.shadow = d.shadow;
  const mesh = new THREE.Mesh(g, material); mesh.castShadow = mesh.receiveShadow = true;
  mesh.onBeforeShadow = (r, o, c, s, g) => g.setDrawRange(0, g.userData.shadow);
  mesh.onAfterShadow = (r, o, c, s, g) => g.setDrawRange(0, Infinity);
  return mesh;
}
// Lets go of the vertices of still meshes once the graphics card has them; `again` sends those that were drawn before once more. A generator: one mesh at a time.
export function* lean(group, again) {
  const all = []; group.traverse(o => { if (o.isMesh && !o.isBatchedMesh) all.push(o); });
  for (const { geometry: g } of all) {
    let n = 0; g.boundingSphere ?? g.computeBoundingSphere();
    for (const a of [g.index, ...Object.values(g.attributes)]) if (a?.isBufferAttribute && !a.isInstancedBufferAttribute && a.usage === THREE.StaticDrawUsage && !Object.hasOwn(a, 'onUploadCallback') && a.array.length) { a.onUpload(freed); if (again) a.needsUpdate = true; n++; }
    if (n) yield;
  }
}
export function freed() { this.array = new this.array.constructor(0); }      // the graphics card has its copy; `count` stays as it was
