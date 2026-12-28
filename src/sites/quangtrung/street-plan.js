import { route, inland } from './route.js';

// OSM carries the divided section as two 10.5 m roads. North of the merge
// the single road is 14 m wide. Leave the building-side footway to the city.
export const join = route.findIndex(([x, z]) => inland.some(([a, b]) => x === a && z === b));
const opposite = inland.findIndex(([x, z]) => x === route[join][0] && z === route[join][1]);
function edge(points, gap) {
  return points.map(([x, z], i) => {
    const [a, b] = points[Math.max(i - 1, 0)], [c, d] = points[Math.min(i + 1, points.length - 1)];
    const k = gap / Math.hypot(c - a, d - b);
    return [x + (d - b) * k, z - (c - a) * k];
  });
}
const divided = route.slice(0, join + 1), north = route.slice(join);
const curb = (points, radius) => [...edge(points, radius - .5), ...edge(points, radius + 2.95).reverse()].flat();
export const streetClear = [
  curb(divided, 5.25), curb(north, 7),
  [...divided, ...inland.slice(0, opposite).reverse()].flat(),
];
