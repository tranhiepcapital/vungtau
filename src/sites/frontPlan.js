// Local x runs along the frontage, +z points to the street. Face in degrees as in fronts_hand.
// Keep the same outline for collisions, far geometry and suppression of mapped houses.
export const rect = (l, r, b, f) => [[l, b], [r, b], [r, f], [l, f]];
export function frontage(name, at, face, ride, masses, clear, look = 5) {
  const turn = (90 - face) * Math.PI / 180, c = Math.cos(turn), s = Math.sin(turn);
  const ring = p => p.flatMap(([x, z]) => [at[0] + c*x + s*z, at[1] - s*x + c*z]);
  const houses = masses.map(([outline, h, wall, roof = wall]) => ({ ring: ring(outline), h, wall, roof }));
  return { name, at, turn, ride, houses, clear: clear.map(ring), paved: clear.map(ring),
    chunk: 200, reach: 650, r: 48, look, up: Math.max(0, ...houses.map(h => h.h)) + 2, off: [s*32, look+3, c*32] };
}
// Small spots, in the world, that take away one yard wall each: its middle [x, z]. For corners that stand open in the photos.
export const spots = (...at) => at.map(([x, z]) => [x - .3, z - .3, x + .3, z - .3, x + .3, z + .3, x - .3, z + .3]);
