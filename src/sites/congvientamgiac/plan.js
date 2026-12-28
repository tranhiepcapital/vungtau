// The triangle between Quang Trung, Ba Cu and Lê Lợi, and the lawn with the old French house on the other side of Ba Cu.
// Outlines from OSM 220617816 and 220753335; positions of trees and signs measured from the photographs named in build.js.
const at = [-1040, -1105], X = ([x, z]) => [x - at[0], z - at[1]];
// World metres, convex, clear of the carriageways.
export const plaza = [-994, -1013, -959.2, -1016, -955.9, -970, -960.1, -969.2, -969.8, -977.9, -979.1, -990.9];
export const park = [-1089.2, -1137.7, -1085.4, -1146.7, -1003.1, -1200.5, -964.5, -1180, -959.2, -1016, -994, -1013, -1081.5, -1124.6];
export const walk = [-1012.4, -1024.6, -1074.9, -1109.6, -1085.8, -1127.6, -1081.5, -1124.6, -1002, -1022.9];
const open = [-1023.4, -1036.7, -1049.7, -1070.9, -1075, -1103.1, -1072.1, -1105.4, -1046.7, -1073.2, -1020.5, -1038.9];
export const lawn = [-1060, -1182.4, -1105.7, -1156.2, -1115.4, -1160.6, -1162.6, -1200.9, -1142, -1219.8, -1103, -1217];
export const bed = [-1012.2, -1094.6, 7.5];
export const house = { l: [-1102.6, -1216.7], r: [-1083.4, -1200.5], ring: [-1083.4, -1200.5, -1102.6, -1216.7, -1090.9, -1230.3, -1071.7, -1214.2] };
export const cafe = { l: [-1088, -1141.2], r: [-1087.2, -1136.8] };
const inside = (p, x, z) => { let r = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > z !== p[j + 1] > z && x < (p[j] - p[i]) * (z - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) r = !r; return r; };
// d metres inland from the edge of the park, t metres north from its south-west corner, along Quang Trung
const edge = (t, d) => [-994 - .617 * t + .787 * d, -1013 - .787 * t - .617 * d];
const trees = [], put = (p, s, kind, tone = .5) => trees.push([...X(p), s, null, kind, kind === 'me' ? -.9 : 0, tone]);
// Seen from the road, south to north: big sea almonds and coconuts in front, then the open lawn, then almonds again.
for (const [t, d, s, k] of [[2, 2.5, .8, 'bang'], [6, .8, 1.02, 'duaB'], [12, 4, .84, 'bang'], [24, 2, .92, 'duaA'], [27, 1.4, 1.08, 'duaB'], [48, 2.5, .9, 'duaB'], [97, 2, .82, 'bang'], [116, 3.5, .84, 'bang'], [136, 2.5, .8, 'bang']]) put(edge(t, d), s, k, .62);
// Spreading banyans, close enough for the crowns to meet; none on the lawn before the round bed.
for (let j = 0; j < 20; j++) for (let i = 0; i < 20; i++) {
  const n = Math.imul(i * 73 + j * 151 + 7, 2654435761) >>> 0, a = (n & 255) / 255, b = (n >>> 8 & 255) / 255, c = (n >>> 16 & 255) / 255, t = 4 + i * 8.6 + a * 3, d = 6 + j * 8.6 + b * 3, p = edge(t, d);
  if (!inside(park, ...p) || t > 53 && t < 92 && d < 58 || Math.hypot(p[0] - bed[0], p[1] - bed[1]) < 14 || trees.some(q => q[4] !== 'me' && Math.hypot(q[0] - p[0] + at[0], q[1] - p[1] + at[1]) < 5.5)) continue;
  if (['r', 'l'].some(k => Math.hypot(p[0] - cafe[k][0], p[1] - cafe[k][1]) < 5) || !inside(park, p[0] - 2, p[1]) || !inside(park, p[0] + 2, p[1])) continue;
  put(p, 1.22 + c * .4, 'me', .36 + b * .2);
}
// 630873649270578, 1806947846833972. Tán cây sát đường Lê Lợi.
for (let i=0;i<15;i++) {
  const p=[-966.6+i*.34,-1177+i*11];
  const near=trees.find(q=>Math.hypot(q[0]+at[0]-p[0],q[1]+at[1]-p[1])<5);
  if (near) { near[2]=1.84; near[6]=.32; }
  else put(p,1.78,'me',.32);
}
// 630873649270578, 1806947846833972. Hàng me thấp hơn phía trong,
// lấp khoảng trống giữa các tán dầu, chừa lối đi dọc mép đường.
for (const p of [[-965.6,-1179],[-965,-1161],[-964.5,-1140],[-968,-1006],[-966,-995],[-962,-984]]) {
  if (trees.every(([u,v])=>Math.hypot(u+at[0]-p[0],v+at[1]-p[1])>4))
    put(p,1.55,'me',.36);
}
// Younger trees on the Lê Lợi side of the square, and the tall ones on the lawn of the old house.
for (const [x, z, s] of [[-962.5, -1010, .62], [-961.6, -1000, .7], [-960.8, -990, .6], [-960.2, -981, .55]]) put([x, z], s*1.94, 'dau', .42);
for (const [x, z, s, k] of [[-1141.4, -1186.1, .86, 'dau'], [-1143.7, -1192.2, .9, 'dau'], [-1129.8, -1183, .92, 'dau'], [-1131.8, -1190.1, .84, 'dau'], [-1151.6, -1212, .8, 'dau'], [-1140.1, -1209, .8, 'dau'], [-1157.4, -1202, 1, 'duaB'],
  [-1133.2, -1200, 1.45, 'tung'], [-1127.8, -1196.1, 1.35, 'tung'], [-1140.9, -1214.3, 1.3, 'tung'], [-1121, -1213, 1.5, 'me'], [-1113, -1207, 1.35, 'me'], [-1074, -1187, 1.4, 'me'], [-1080, -1178, 1.3, 'me']]) put([x, z], s, k, .6);
export default {
  name: 'Công viên Tam Giác, Đường Sách', at, r: 150, up: 12, look: 4, off: [-70, 40, 60], ride: [-1080, -1105], chunk: 400, reach: 330,
  houses: [{ ring: house.ring, h: 9.8, wall: '#e4e6e1', roof: '#d8683f' },
    { ring: [...cafe.r, ...cafe.l, cafe.l[0] + 4, cafe.l[1] - .7, cafe.r[0] + 4, cafe.r[1] - .7], h: 3.3, wall: '#26282a', roof: '#3a3c3e' }],
  // `open`: pavement before the lawn, bare in the photographs; the map has a kiosk there and trees were guessed.
  clear: [plaza, park, walk, open, [-1127.6, -1178, -1118, -1168.5, -1104.5, -1177.5, -1118.4, -1190.5]], paved: [plaza, park, walk, lawn], garden: trees,
};
