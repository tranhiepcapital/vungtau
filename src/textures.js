// Textures whose contents live only on the graphics card.
import * as THREE from 'three';

// Drop the page's copy once the card has it (large pictures would otherwise stay in memory twice).
export const freeAfterUpload = t => { t.onUpdate = () => { t.onUpdate = null; t.image = { ...t.image, data: null }; }; return t; };

// Storage without contents; filled later with `write`.
export function empty(renderer, t) { t.source.dataReady = false; t.needsUpdate = true; renderer.initTexture(t); return t; }

// Copies a block of numbers into a texture at x, y (and layer), without touching the rest.
const at = new THREE.Vector3();
export function write(renderer, dst, data, w, h, x, y, layer = 0) {
  const src = new THREE.DataTexture(data, w, h, dst.format, dst.type); renderer.copyTextureToTexture(src, dst, null, at.set(x, y, layer)); src.dispose();
}
// Puts a decoded picture into one layer.
export function writePicture(renderer, dst, image, layer) { const src = new THREE.Texture(image); renderer.copyTextureToTexture(src, dst, null, at.set(0, 0, layer)); src.dispose(); }
