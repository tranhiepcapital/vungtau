import { shore } from './shore.js';
// The street, park and shopfronts share the same local origin and texture atlas.
import { fronts } from './fronts.js';
import { yard } from './yards.js';
import { park } from './park.js';
import { street } from './street.js';

export default function build(kit) {
  const group = new kit.THREE.Group();
  group.add(street(kit), fronts(kit), yard(kit), park(kit), shore(kit));
  return group;
}
