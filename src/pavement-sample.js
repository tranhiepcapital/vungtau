// (7 obstructed). Count by eye in roughly 10 m centred on each front.
// Signed shops overrepresented. Columns: views, bikes, kerb vehicles,
// views with umbrella, standing board, door pots. Repeat views possible.
// Ba Cu and Lê Lợi: about 22/29 end-on (60–90° to kerb), rest oblique
// or parallel. Paint by eye: 21 dark, 5 white/silver, 2 red, 1 unclear.
// Meals: stools, low tables, carts. Grocers: cases, coolers. Repair: tyres.
const counts = {
  meals: [14, 28, 1, 2, 3, 3], grocery: [6, 9, 0, 3, 1, 1],
  repair: [9, 24, 2, 0, 1, 1], shop: [16, 35, 3, 0, 2, 2], home: [17, 3, 2, 0, 0, 6],
  'Ba Cu': [6, 15, 1, 0, 1, 0], 'Lê Lợi': [6, 14, 1, 1, 1, 0],
  'Lê Hồng Phong': [4, 7, 1, 0, 0, 0], 'Trương Công Định': [6, 12, 0, 0, 0, 3],
  'Hoàng Hoa Thám': [5, 6, 0, 1, 0, 1], 'Nguyễn An Ninh': [5, 5, 2, 0, 0, 1],
  'Phan Chu Trinh': [6, 8, 2, 0, 0, 2], 'Thống Nhất': [3, 4, 0, 2, 0, 2],
  'Trần Phú': [6, 10, 1, 1, 0, 2], 'Võ Thị Sáu': [6, 8, 0, 0, 3, 1],
  'Đường 3 Tháng 2': [5, 1, 0, 0, 1, 1], 'Lý Thường Kiệt': [4, 9, 0, 0, 1, 0]
};

// Small street samples: blend with the city rate instead of treating a zero as a ban.
export function frontage(type, street) {
  const [n, bikes, , shade, board, pot] = counts[type], row = counts[street];
  const local = row ? (row[1] + 8) / (row[0] + 5) / (99 / 62) : 1;
  const rate = (count, i) => count && row ? (count + row[i]) / (n + row[0]) : count / n;
  return { bikes: bikes / n * local, shade: rate(shade, 3), board: rate(board, 4), pot: rate(pot, 5) };
}

// Phạm Hồng Thái, 22 June 2025: parked cars per 60 m from the photos, held to two a side to spare weak computers (up to seven were counted), [to x, north kerb, south kerb]. A row without gaps is about ten, and one place in five or so is refused later (mouths of lanes, junctions), hence / 8.
// The north kerb at x -245 to -178 was behind a building fence and x -112 to -73 has no photo: both follow their neighbours.
const HONG_THAI = [[-706, 0, 0], [-599, 2, 1], [-548, 0, 2], [-498, 1, 2], [-443, 1, 2], [-371, 2, 2], [-245, 2, 2], [-178, 2, 1], [-112, 2, 1.5], [-73, 2, 1.5], [-36, 2, 0], [1e5, 2, 3]];

// side: 1 to the right of the street as it is drawn on the map, -1 to its left
export function bayChance(street, fallback, x, side = 1) {
  if (street === 'Phạm Hồng Thái') return HONG_THAI.find(r => x < r[0])[side > 0 ? 2 : 1] / 8;      // drawn from Lê Lợi eastwards: the right is the south
  // 2088894078231634, 548919344842390, 1012817677352493: nearly empty by Paradise.
  // 606717375262811 and 635339292149198: occasional cars by the shops.
  if (street === 'Nguyễn An Ninh') {
    if (x >= 1690 && x < 2230) return .035;
    if (x >= 1310 && x < 1620) return .14;
  }
  // Rough count on the 11 comparison photos that show the near kerb: about 10 parked vehicles, one in the first 40 m or so of each view.
  // .22 is chosen to look like that, not computed from it.
  if (street === 'Lê Hồng Phong') return .22;
  // None by the kerb in the six views counted, a handful in the 17 comparison photos; kept low so that boards stay in sight.
  if (street === 'Trương Công Định') return .08;
  // 1233210475000353, 3948109042114748, 1426150312156376, 1740238070178527, 986546103561667.
  if (street === 'Thùy Vân' && x >= 690 && x < 1140) return x < 920 ? .18 : .08;
  const row = counts[street];
  return row ? (row[2] + 1) / (row[0] + 8) * 3 : fallback;
}

// Where the pictured shop could be matched to one door, prefer the visible
// arrangement. Anchor to metres and trade, independent of spelling and tile id.
const observed = [
  [-660, -956, 1, { shade: '#dc739a', pots: true, bikes: 2 }], // 1087565275850663
  [231, 772, 0, { bikes: 6, table: true }],                   // 598957425888022
  [-90, -345, 1, { pots: true, table: true, bikes: 0 }],      // 1227024611898638
  [1347, -2769, 0, { bikes: 5 }],                            // 1291129705640834
  [1831, -2723, 2, { bikes: 1 }],                            // 420939831092995
  [-402, -396, 5, { bikes: 3 }]                              // 1612764052957946
];
export const arrangement = (x, z, trade) => observed.find(([u, v, t]) => t === trade && Math.abs(x - u) < 1 && Math.abs(z - v) < 1)?.[3];
