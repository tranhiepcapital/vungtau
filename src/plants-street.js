// Apart from plants-models.js, so that the tile workers need no three.js.
// Street tile k -> [mesh, height, crown diameter] in metres. In the tile worker use
// put(STREET[k & 15][0], x, land(x,z), z, streetScale(k, height, diameter)).
// Base scale before fitting the crown to the available space.
export const STREET = [
  ['sao', 18.4, 10.2], ['dau', 16.1, 8.5], ['bang', 10.5, 11.8], ['phuong', 9, 14.8],
  ['muong', 12.7, 11.1], ['xacu', 17.1, 12.6], ['keoPho', 10.3, 9.5], ['cau', 14.6, 7.3],
  ['codau', 9.8, 10.1], ['duaB', 13.3, 9.6], ['su', 6.4, 7.8], ['bangdl', 7.9, 8.7],
  ['keoPho', 10.3, 9], // bằng lăng, shared mesh to keep one draw call
  ['me', 7.7, 7.8],
  ['tung', 13.9, 7.4], // bách tán and thông tỉa tầng on the median of Lê Hồng Phong (690898143663380, 1110892150217425)
  ['thong', 3.6, 3],
];
export function streetScale(k, height, diameter, young = false) {
  const [, h, d] = STREET[k & 15], s = height / h;
  // Small or partial canopy detections used to shrink the trunk into the shop window.
  const scale = diameter > 0 ? .68 * s + .32 * diameter / d : s;
  if (young || (k & 15) >= 13) return scale;
  return Math.max(scale, (k & 15) === 10 ? .65 : Math.min(.92, 8 / h));
}

// Photos at 60 places from the saddle (2024 and 2025): crowns are as wide as the canopy map says and close over the pavement,
// not a ball on a pole. How much wider than its model a crown must be: 0 to 9, for 1 to 1.54.
const BROAD = new Set([0, 1, 2, 3, 4, 5, 6, 11]);
export const broadTree = k => BROAD.has(k & 15);
export const crownStep = (k, diameter, scale) => !broadTree(k) || !(diameter > 0) ? 0
  : Math.min(9, Math.max(0, Math.round((1.25 * diameter / (STREET[k & 15][2] * scale) - 1) / .06)));
export const crownWidth = step => 1 + step * .06;
// A street tree in the tile's list: 100 + pit and kind, then size and width in the fraction. Whoever reads the size alone is off by less than .01.
export const packTree = (kind, scale, step) => 100 + kind + (Math.round(Math.min(scale, 3.9) * 100) * 10 + step) / 4000;
export const treeStep = k => Math.round(k % 1 * 4000) % 10;

// Keep the surveyed roots and pits. The coconut clump is on the park side
// of the crossing (916133160457850), beyond the row of trailing needles.
export function waterfrontTree(x, z, name, scale) {
  if (x < -1395 && x > -1450 && Math.abs(z + 1398 - .7 * (x + 1419)) < 3)
    return ['philao', scale * (name === 'sao' ? 1.28 : .96)];
  if (Math.hypot(x + 1314, z + 1316) < 2) return ['philao', 1.04];
  if (Math.hypot(x + 1162, z + 1206) < 2 || Math.hypot(x + 1146, z + 1186) < 2)
    return ['duaB', x < -1150 ? 1.16 : .97];
  // Araucaria on Hạ Long (548061244641284), pruned round foliage
  // along the shopfronts on Trần Phú (1078067980273171).
  if (Math.hypot(x + 1058, z + 439) < 2 || Math.hypot(x + 1082, z + 418) < 2)
    return ['tung', x < -1070 ? .92 : 1.03];
  if (Math.hypot(x + 1025, z + 3807) < 2 || Math.hypot(x + 1004, z + 3790) < 2)
    return ['keoPho', .83];
  return [name, scale];
}

// Conservative card radius and lowest leaf, in model metres (both meshes).
export const ENVELOPE = {
  sao: [6.3, 6.3], dau: [6, 5.5], bang: [6.2, 3.2], phuong: [8.9, 3.6],
  muong: [6.5, 3.2], xacu: [7.3, 5.8], keoPho: [5.2, 3.6], cau: [4.1, 8],
  codau: [5.5, 1.4], duaB: [5.7, 5.1], su: [4.6, 2.1], bangdl: [4.6, 2.3],
  tung: [4.2, 1.7], thong: [1.9, 1], me: [5, 2.7], philao: [5.9, 2.4], non: [2.6, .6],
};

// A second turn encodes a 1:5 lean away from a tall wall. Test the
// displaced crown at its lower and upper ends before taking more room.
export function fitCrown(scope, x, z, name, s, turn, width) {
  const [radius, low] = ENVELOPE[name], r = radius * s, y = low * s, limit = r * width + .25, away = {};
  let space = scope.room(x, z, y - .5, limit, away);
  if (space < limit && space > 0 && y > 2) {
    const dx = away.x / space, dz = away.z / space;
    const at = d => scope.room(x + d * dx, z + d * dz, y - .5, limit);
    // Cover the narrow leader of tùng and the taller palms too.
    const top = Math.max(2 * r, 13 * s);
    const tilted = Math.min(at(.2 * y), at(.2 * (y + top / 2)), at(.2 * (y + top)));
    if (tilted > space + .2) {
      space = tilted;
      turn = Math.atan2(dz, -dx) + Math.PI * 3;  // local +x points away from the wall
    }
  }
  // Never a pole of leaves: a real crown leans on the house front and hides its upper floor, so a high crown keeps most of its width.
  return [turn, Math.max(y > 2.6 ? Math.min(.62, width) : .08, (space - .25) / r)];
}
