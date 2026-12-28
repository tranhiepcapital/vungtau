// The lake side was cleared of its houses before 10 November 2024: from Phan Chu Trinh to the white house at 268 one looks over the grass and the lake to Núi Nhỏ.
import { site, strip, block } from '../vothisau.js';
export const TILE_HOUSE = [96.7,732.2,95.4,736,86.1,732.6,87.5,728.7];
export default site('Bờ hồ Bàu Trũng', 120, -20, 170, { by: 'vtsleki',
  houses: [
    { ring: TILE_HOUSE, h: 6.3, rise: 1.7, wall: '#efede1', roof: '#a84b36' },
    { ring: block(265, 279, -13, -26), h: 5.9, wall: '#dfded3', roof: '#919995' },
    { ring: block(263, 270, 12, 25), h: 21, wall: '#d3d0ca', roof: '#bbbcb7' },
    { ring: block(281.6, 287.6, -14.6, -30), h: 16.4, wall: '#bfe3cf', roof: '#dfeee4' }],
  clear: [block(264, 281, -9, -28), block(249, 271, 7.5, 25), block(281.6, 287.6, -9.6, -14.6), ...strip(9, 262, -6.6, -49)], paved: strip(12, 258, -6.8, -12.2, 41), up: 5,
  trees: [178, 192, 206, 220].map((s, i) => [s, -13.2, .42 + .03 * (i % 3), 'duaA']),
});
