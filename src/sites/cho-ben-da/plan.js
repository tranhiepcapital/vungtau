// Chợ Bến Đá, 526 Trần Phú (OSM way 259759824 hall, 259759825 market ground).
const HALL = [-1773.2, -4752.9, -1744, -4772.1, -1732.3, -4754.6, -1761.5, -4735.4], GROUND = [-1782.3, -4749.2, -1747.4, -4777.6, -1728.8, -4750.3, -1774.5, -4726.8];
// The hall floor lies level, 1.4 m above the ground at `at`: flush with the street front, on a plinth behind, where nine steps go down.
export const TURN = -.99;
const floors = [{ x: [-10.6, 10.6], path: [[-17.7, 1.4], [17.6, 1.4]] }, { x: [-1.6, 1.6], path: [[-21, -1.95], [-17.6, 1.4]] }];
export default { turn: TURN, floors, chunk: 96, name: 'Chợ Bến Đá', at: [-1752.8, -4753.8], r: 34, up: 14, look: 4, off: [-34, 11, 20], ride: [-1777.1, -4716.2], houses: [{ ring: HALL, h: 5, wall: '#8f8a80', roof: '#a9adb0', rise: 2.4, open: true }], clear: [GROUND], paved: [GROUND], ground: GROUND };
