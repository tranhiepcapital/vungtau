// Căn hộ Sơn Thịnh 2, the olive concrete towers behind the hotels at the south end of Thùy Vân. Rings and heights from public/data/t.
const MAIN = [507.5, 722.6, 477.3, 712.4, 477.7, 711, 466.3, 707.1, 476.9, 676.4, 518.6, 690.5];
const SIDE = [493.3, 671.4, 508.8, 677.2, 505.5, 686.1, 499.5, 684, 500.7, 680.9, 497.5, 679.7, 496.4, 682.8, 489.9, 680.4];
const MID = [518, 685, 516.4, 689.8, 505.5, 686.1, 509.7, 674.9, 512.7, 683.2];
const LOW = [481, 671.1, 482.4, 667.2, 479.7, 666.2, 484.4, 654.7, 486.8, 655.6, 488.5, 650.9, 499.6, 654.7, 489.8, 680.7, 476.9, 676.4, 468, 702.1, 461.6, 699.9, 459.3, 693.7, 460.3, 689.8, 457.6, 689, 454.8, 681.6, 460.1, 683.6, 461.1, 680.9, 466.5, 683, 470.9, 671.3, 465.6, 669.2, 466.8, 665.9];
export const RINGS = { MAIN, SIDE, MID, LOW };
// Hai vách trước tháp trên tia nhìn 1095681279248655, ô 8_20.
export const FRONT = [
  [557.8,643.3, 563.3,626.2, 568,627.8, 561.5,644.6, 567.9,647, 566.4,650.4, 557,647],
  [568,630.3, 572.3,632.1, 566.4,646.1, 562,644.2],
];
const wall = '#786556', roof = '#8a8478';
export default {
  name: 'Căn hộ Sơn Thịnh 2', at: [487, 690], turn: 0, r: 45, up: 45, look: 35, off: [150, 30, -120], ride: [665, 548], reach: 1100, chunk: 400,
  houses: [...FRONT.map((ring,i) => ({ ring, h: i ? 30.6 : 37.6, wall, roof })), { ring: MAIN, h: 84.4, wall, roof }, { ring: SIDE, h: 55.7, wall, roof }, { ring: MID, h: 52.9, wall, roof }, { ring: LOW, h: 58.5, wall, roof }],
  clear: [],
};
