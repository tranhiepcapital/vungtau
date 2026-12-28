// Widths were measured on photos laid flat on the ground (camera height checked against lane dashes and zebra stripes), good to about half a metre.
// scripts/streets_real.mjs gives every road of world.json its row: road = [class, width, line, row + 1]; roads without a photo have no fourth number.
// Where data/raw/paving.json knows the pavement (scripts/paving.mjs), that counts, not `pave`.
//   on    [name, half, x0, x1, z0, z1]: half 1 = one of two one-way halves, 2 = side lane of such a street, 0 = the whole street
//   w     carriageway, metres (of the half); a house closer than that keeps the road narrower there. 0: as mapped
//   mid   centre line: 0 none, 1 yellow dashes, 2 two solid yellow, 3 two dashed yellow
//   lane  white dashes: two-way streets, metres from the centre (0 none); halves, number of lanes
//   park  yellow corners of parking bays; edge  white line along the kerb
//   low   height of the clipped hedge where it is not .6 m: then flowers stand in it instead of round bushes (690898143663380)
//   med   what grows between the halves: 1 clipped hedge, 2 dark shrubs with round bushes, 3 yellow-green hedge, 4 lawn, 5 no kerb but a low steel fence, 6 a dark hedge round yellow-green shrubs
//   pave  0 mixed, 1 red brick, 2 beige with every fourth tile dark, 3 dark and beige chequered, 4 grey concrete, 5 ochre with a red band
//   coast 1 on the steep roads round the hills: roads.js levels the ground under them
//   kerbs 1: cars stand along both kerbs of a two-way street narrower than 11 m (how many: bayChance in pavement-sample.js)
//   plain 1: no invented bins, shelters, bollards, pots or stalls; only what stands in the photos (saves draw calls)
//   lamp  0 as before, 1 single grey mast, 2 double grey mast between the halves, 3 light blue mast, 4 green globes and masts, 5 grey sea front mast with a boat arm; twin: cream posts with two globes instead of the green ones
const avenues = new Set(['Võ Nguyên Giáp', 'Võ Văn Kiệt', 'Đường 3 Tháng 2', 'Đường 2 Tháng 9', 'Thùy Vân']);
const waterfront = new Set(['Quang Trung', 'Trần Phú', 'Hạ Long', 'Thùy Vân']);
const centre = new Set(['Ba Cu', 'Lê Lợi', 'Trương Công Định', 'Nguyễn An Ninh', 'Lê Hồng Phong', 'Võ Thị Sáu']);
const worn = new Set(['Phạm Hồng Thái']);      // dark asphalt, as in the centre
const all = [-1e5, 1e5, -1e5, 1e5];
export const REAL = [
  { on: ['Lê Lợi', 0, -1e5, 1e5, -1e5, -3300], w: 9.5, mid: 1, pave: 1, lamp: 4 },
  { on: ['Lê Lợi', 0, ...all], w: 9.5, mid: 1, pave: 1, lamp: 1 },
  { on: ['Trần Hưng Đạo', 0, ...all], w: 9, mid: 1, pave: 3, lamp: 4, twin: true },
  { on: ['Quang Trung', 1, ...all], w: 10, lane: 3, park: 1, edge: 1, med: 4, pave: 2, lamp: 5 },
  { on: ['Quang Trung', 0, -1200, 1e5, -1e5, 1e5], w: 15.5, mid: 1, lane: 3.6, park: 1, pave: 2, lamp: 5 },
  { on: ['Quang Trung', 0, -1e5, -1340, -1e5, 1e5], w: 16, mid: 2, lane: 4, park: 1, pave: 2, lamp: 5 },   // solid pair at the west end only (938250934878445)
  { on: ['Quang Trung', 0, ...all], w: 16, mid: 1, lane: 4, park: 1, pave: 2, lamp: 5 },
  { on: ['Thùy Vân', 0, -1e5, 1e5, 60, 1e5], w: 22, mid: 3, lane: 3.6, park: 1, pave: 3, lamp: 5 },
  { on: ['Thùy Vân', 0, ...all], w: 22, mid: 3, lane: 4, park: 1, pave: 3, lamp: 5 },
  { on: ['Trương Công Định', 0, 60, 330, -2250, -1690], w: 9.5, mid: 1, edge: 1, pave: 3, lamp: 1 },
  { on: ['Trương Công Định', 0, ...all], w: 9.5, mid: 1, edge: 1, pave: 1, lamp: 1 },
  { on: ['Trương Công Định', 1, ...all], w: 0, lane: 1, med: 2, pave: 4, lamp: 1 },
  { on: ['Ba Cu', 0, -1e5, -1000, -1e5, 1e5], w: 10, mid: 1, pave: 3, lamp: 1, buried: true },
  { on: ['Ba Cu', 0, ...all], w: 10, mid: 1, pave: 1, lamp: 1, buried: true },
  { on: ['Thống Nhất', 1, ...all], w: 10.5, lane: 3, edge: 1, med: 1, pave: 4, lamp: 2 },
  { on: ['Thống Nhất', 0, ...all], w: 8.5, mid: 1, pave: 1, lamp: 4 },
  { on: ['Lê Hồng Phong', 1, ...all], w: 10, lane: 3, park: 1, med: 1, low: .4, pave: 2, lamp: 2 },
  { on: ['Nguyễn An Ninh', 1, ...all], lowShrubs: true, w: 10, lane: 3, park: 1, med: 3, pave: 4, lamp: 4, lampStep: 30 },
  { on: ['Bình Giã', 0, ...all], w: 11, mid: 1, pave: 4.5, lamp: 1, plain: 1 },
  { on: ['Võ Thị Sáu', 0, -1e5, 1e5, -60, 1e5], w: 12, mid: 2, lane: 3.4, park: 1, pave: 1, lamp: 1 },
  { on: ['Võ Thị Sáu', 0, ...all], w: 12, mid: 1, lane: 3.4, park: 1, pave: 1, lamp: 1 },
  { on: ['Hoàng Hoa Thám', 0, ...all], w: 11.5, mid: 2, lane: 3.6, park: 1, pave: 3, lamp: 3 },
  { on: ['Hoàng Hoa Thám', 1, -1e5, 262, -1e5, 1e5], w: 0, lane: 2, med: 5, poles: true, pave: 3, lamp: 3 },       // ảnh 9/11/2024: hai vạch vàng và cọc nhựa đỏ, không bó vỉa
  { on: ['Hoàng Hoa Thám', 1, ...all], w: 0, lane: 2, med: 3, pave: 3, lamp: 3 },
  { on: ['Phạm Hồng Thái', 0, ...all], w: 10, mid: 1, kerbs: 1, pave: 1, lamp: 1 },
  { on: ['Nam Kỳ Khởi Nghĩa', 0, ...all], w: 0, mid: 1, pave: 1, lamp: 1 },      // no photo: as its neighbours
  { on: ['Phan Chu Trinh', 0, -40, 1e5, 600, 1e5], w: 10, mid: 1, lane: 3.4, park: 1, pave: 4, lamp: 1 },
  { on: ['Phan Chu Trinh', 0, ...all], w: 8.5, mid: 1, pave: 4, lamp: 1 },
  { on: ['Hạ Long', 0, ...all], coast: 1, w: 14, mid: 2, lane: 3.6, pave: 2, lamp: 5 },
  { on: ['Hạ Long', 1, ...all], lowShrubs: true, w: 0, lane: 2, med: 3, pave: 2, lamp: 5 },
  { on: ['Trần Phú', 0, -2150, 1e5, -1900, 1e5], coast: 1, w: 14.5, mid: 1, lane: 3.6, pave: 2, lamp: 5 },
  { on: ['Trần Phú', 0, ...all], coast: 1, w: 9, mid: 1, pave: 1, lamp: 1 },
  // Three lanes and a hedge about two metres wide: 1226558992344102, 680319975042726, 738195765364301, June 2025.
  { on: ['Đường 30 Tháng 4', 1, -1e5, 1350, -5000, 1e5], w: 12, lane: 3, edge: 1, med: 1, pave: 4, lamp: 4 },
  { on: ['Đường 30 Tháng 4', 1, 8150, 1e5, -1e5, 1e5], w: 0, lane: 3, edge: 1, med: 3, pave: 4, lamp: 2 },
  { on: ['Đường 30 Tháng 4', 1, ...all], w: 0, lane: 2, edge: 1, med: 5, pave: 4, lamp: 1 },
  { on: ['Đường 3 Tháng 2', 1, ...all], w: 7, lane: 2, edge: 1, med: 3, lowShrubs: true, pave: 5, lamp: 2 },
  { on: ['Đường 3 Tháng 2', 2, ...all], w: 5, lane: 1, edge: 1, med: 3, lowShrubs: true, pave: 5, verge: true, wires: true, globes: true, lampStep: 36 },
  { on: ['Đường 2 Tháng 9', 1, ...all], w: 0, lane: 3, edge: 1, med: 3, pave: 4, lamp: 2 },
  { on: ['Đường 2 Tháng 9', 2, ...all], w: 6.5, lane: 1, med: 4, pave: 4, verge: true, globes: true },
  { on: ['Võ Nguyên Giáp', 1, ...all], w: 0, lane: 2, edge: 1, med: 1, pave: 1, lamp: 2 },
  { on: ['Võ Nguyên Giáp', 2, ...all], w: 0, lane: 1, med: 4, pave: 1, verge: true, wires: true },
  { on: ['Nguyễn Thái Học', 1, ...all], w: 12, lane: 3, edge: 1, med: 6, pave: 1, lamp: 4, twin: true },
  // The short one-way forks at Lê Hồng Phong diverge too much for the parallel-road test.
  { on: ['Nguyễn Văn Trỗi', 0, -445, -425, -2460, -2432], w: 0, half: 1, lane: 1, fork: true },
  // The centre of Võ Văn Kiệt is a single two-way road with narrow shoulders.
  { on: ['Võ Văn Kiệt', 0, ...all], w: 12, mid: 1, lane: 4.2, shoulder: true, lamp: 1 },
  { on: ['Võ Văn Kiệt', 1, ...all], w: 0, lane: 2, med: 4, lamp: 2 },
].map((r, i) => ({ mid: 0, lane: 0, park: 0, edge: 0, med: 0, half: r.on[1], central: centre.has(r.on[0]), avenue: avenues.has(r.on[0]), ...r, id: i + 1 }));
export const realOf = id => REAL[id - 1];
// The same for the shader, four numbers a row: centre line, lane, bits (1 parking, 2 edge line, 4 fork, 8 darker asphalt, 16 grass verge, 32 shoulder, 64 dark surface, 128 Trần Phú bends, 256 Hạ Long cape), pavement + 8 x median.
export const REAL_ROWS = [[0, 0, 0, 0], ...REAL.map(r => [r.mid, r.lane, r.park + 2 * r.edge + (r.fork ? 4 : 0) + ((r.central || r.avenue || waterfront.has(r.on[0]) || worn.has(r.on[0])) ? 8 : 0) + (r.verge ? 16 : 0) + (r.shoulder ? 32 : 0) + (r.on[0] === 'Võ Văn Kiệt' ? 64 : 0) + (r.on[0] === 'Trần Phú' ? 128 : r.on[0] === 'Hạ Long' ? 256 : 0), r.pave + 8 * r.med]), [0, 0, 0, 0]];      // the last row marks the boxes of junctions (roads.js)
