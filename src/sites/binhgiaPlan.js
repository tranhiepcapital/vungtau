// Frame of the landmarks on Bình Giã: x runs to the right along the house fronts as seen from the road, z out to the road.
export const frame = (at, dir) => {
  const l = Math.hypot(...dir), a = dir[0] / l, b = dir[1] / l, w = (x, z) => [at[0] + a * x - b * z, at[1] + b * x + a * z].map(v => Math.round(v * 10) / 10);
  return { at, turn: Math.atan2(-b, a), w, box: (l, r, k, f) => [...w(l, k), ...w(r, k), ...w(r, f), ...w(l, f)] };
};
