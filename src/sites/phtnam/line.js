// Centre line of Phạm Hồng Thái between Giáo xứ Tân Châu and Hẻm 179. s = metres from Lê Lợi, d = metres south of the centre line.
const R = [[-352.9, -3302.8], [-326.4, -3314.7], [-277.2, -3339.4], [-258.6, -3349.1], [-236.4, -3360.4], [-190.6, -3383.6], [-142.9, -3407]], S0 = 424.45;
export function spot(s, d) {
  let t = s - S0;
  for (let i = 0; ; i++) {
    const [a, b] = R[i], [c, e] = R[i + 1], L = Math.hypot(c - a, e - b);
    if (t > L && i < R.length - 2) { t -= L; continue; }
    const x = (c - a) / L, z = (e - b) / L; return [a + x * t - z * d, b + z * t + x * d];
  }
}
// strip from s0 to s1, d0 to d1, as a flat ring
export const strip = (s0, s1, d0, d1) => [spot(s0, d0), spot(s1, d0), spot(s1, d1), spot(s0, d1)].flat();
