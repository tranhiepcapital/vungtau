// Where the sun really stands over Vũng Tàu (10.35 N, 107.08 E) at an hour of Vietnamese time, today.
// Winter: it rises in the south-east, passes south of the zenith and sets in the south-west. May to July it passes north.
const RAD = Math.PI / 180, LAT = 10.35 * RAD, EAST = 107.08;
export const today = () => { const q = new URLSearchParams(globalThis.location?.search).get('date'), d = q ? Date.parse(q) : Date.now() + 7 * 36e5; return Math.floor((Number.isNaN(d) ? Date.now() : d) / 864e5); };   // ?date=2026-06-21
// Unit vector to the sun: x east, y up, z south.
export function sunAt(hour, day = today()) {
  const n = day - 10957.5 + (hour - 7) / 24, g = (357.529 + .98560028 * n) * RAD, q = 280.459 + .98564736 * n;
  const l = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, e = 23.439 * RAD;
  const dec = Math.asin(Math.sin(e) * Math.sin(l)), ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / RAD;
  const H = ((280.46061837 + 360.98564736629 * n + EAST - ra) % 360) * RAD, c = Math.cos(dec), s = Math.sin(dec);
  return [-c * Math.sin(H), Math.sin(LAT) * s + Math.cos(LAT) * c * Math.cos(H), Math.sin(LAT) * c * Math.cos(H) - Math.cos(LAT) * s];
}
