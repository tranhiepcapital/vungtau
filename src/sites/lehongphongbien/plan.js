const MALIBU = [1315.8, -1159.1, 1305.8, -1166.1, 1298.2, -1176.6, 1287.7, -1187.1, 1309.3, -1211.3, 1351.9, -1178.6, 1333.4, -1154.6];
const SLAB = [1294, -1187.4, 1309.6, -1206.2, 1347.6, -1178, 1332, -1158.4, 1318, -1165.6];
const CATLINH = [1409.4, -1082.5, 1428.9, -1108, 1445.6, -1095.4, 1426, -1069.9];
const RIBS = [1347.8, -968.4, 1320.6, -991.2, 1371.9, -1051.6, 1399.1, -1028.8];
const WHITE = [1329.7, -1014.2, 1315.8, -1025.4, 1349.9, -1067, 1363.8, -1055.7];
const PHUCDAT = [1272.7, -1199.3, 1259.5, -1208.5, 1274.9, -1230.1, 1288, -1220.8];
const VILLA = [1216.8, -1170, 1225.1, -1180.4, 1238.4, -1169.6, 1230, -1159.3];
const SHEDS = [[1243.6, -1166.1, 1269.4, -1145.2, 1263.6, -1138, 1237.8, -1159], [1269.9, -1144.8, 1290, -1128.4, 1284.2, -1121.3, 1264, -1137.7], [1290.4, -1128.1, 1313.6, -1109.2, 1307.8, -1102.1, 1284.6, -1121]];
export const RINGS = { MALIBU, SLAB, CATLINH, RIBS, WHITE, PHUCDAT, VILLA, SHEDS };
export const OLD_WALL = [1512.4, -995.6, 1454.1, -1041.1];
const AT = [1340, -1100], pave = [[1262, -1152], [1282, -1135.5], [1289, -1130], [1303, -1118.6], [1334, -1092.6], [1343, -1085], [1352, -1077.5]];
export default {
  name: 'Lê Hồng Phong đầu biển', at: AT, turn: 0, r: 130, up: 112, look: 40, off: [-190, 40, -110], ride: [1282, -1149], reach: 1900, chunk: 800,
  houses: [
    { ring: MALIBU, h: 18, wall: '#8b929b', roof: '#a9abac' }, { ring: SLAB, h: 64, wall: '#cfd0cf', roof: '#a9abac' }, { ring: CATLINH, h: 66, wall: '#dfe2e3', roof: '#c9cbcb' },
    { ring: RIBS, h: 108, wall: '#53677c', roof: '#b9c0c6' }, { ring: WHITE, h: 38, wall: '#eef0f0', roof: '#cfd0cf' }, { ring: PHUCDAT, h: 24, wall: '#ece4cd', roof: '#c9c3b2' },
    { ring: VILLA, h: 8, wall: '#eceae4', roof: '#3f5f94' }, ...SHEDS.map(ring => ({ ring, h: 5, wall: '#4b4a44', roof: '#77797a' })),
  ],
  // the first ring: the south pavement, where casuarinas stand and no broad trees
  clear: [[1232, -1172, 1402, -1032, 1395, -1023, 1225, -1163], MALIBU, CATLINH, RIBS, WHITE, PHUCDAT, VILLA, [1213, -1161.5, 1225.1, -1181, 1238.6, -1170, 1223.8, -1152.7], [1254.3, -1084.2, 1241.9, -1110.9, 1231.1, -1150.7, 1243.6, -1166.1, 1314, -1108.9, 1287.1, -1075.8, 1259.9, -1079.6]],
  garden: [...pave.map(([x, z], i) => [x - AT[0], z - AT[1], .62 + .1 * (i % 3), null, 'philao', 0]), [1284 - AT[0], -1190.5 - AT[1], .72, null, 'duaB', 0], [1292 - AT[0], -1183 - AT[1], .66, null, 'duaB', 0], [1299 - AT[0], -1175 - AT[1], .72, null, 'duaB', 0], [1306 - AT[0], -1169 - AT[1], .66, null, 'duaB', 0],
    // casuarinas past the glass tower and across the road, 625675676789913 and 1337194573955606; distances by eye
    ...[[1397, -1048, .95], [1402.5, -1043.8, .85], [1423, -1060, .95], [1429, -1055.5, .8]].map(([x, z, s]) => [x - AT[0], z - AT[1], s, null, 'philao', 0]),
    // Indian almond trees along the old wall opposite, 662702766649193
    [1503.3 - AT[0], -997.0 - AT[1], 0.95, null, 'bang', 0], [1497.0 - AT[0], -1001.9 - AT[1], 1.1, null, 'bang', 0], [1490.7 - AT[0], -1006.8 - AT[1], 0.9, null, 'bang', 0], [1484.4 - AT[0], -1011.7 - AT[1], 1.05, null, 'bang', 0], [1478.1 - AT[0], -1016.6 - AT[1], 0.95, null, 'bang', 0], [1471.8 - AT[0], -1021.6 - AT[1], 1.1, null, 'bang', 0], [1465.5 - AT[0], -1026.5 - AT[1], 0.9, null, 'bang', 0], [1459.2 - AT[0], -1031.4 - AT[1], 1, null, 'bang', 0], [1452.9 - AT[0], -1036.3 - AT[1], 0.95, null, 'bang', 0]],
};
