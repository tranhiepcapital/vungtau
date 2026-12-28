import { strips } from '../strips.js';
// The round portico and its nine steps, metres of the turned frame, heights from the ground at `at`.
export const HALL = { x: -3, z: 28, r: 16.65, y: -5.83 }, ROUND = (r, from = 0, to = 48) => Array.from({ length: to - from + 1 }, (_, i) => [HALL.x + r * Math.sin((from + i) * Math.PI / 24), HALL.z + r * Math.cos((from + i) * Math.PI / 24)]);
const steps = [HALL.x - 4.8, HALL.x + 4.8];
// World coordinates in metres, traced from public/data/t. Local +z faces the entrance.
export default {
  garden: [[-36,52,11],[-32,59,16],[-22,55,8],[-29,67,13],[11,55,13],[17,48,9]].flatMap(
    ([x,z,w]) => Array.from({length:Math.ceil(w/1.9)}, (_,i) => [x-w/2+1+i*1.9,z,.3])),
  name: 'Bảo tàng Bà Rịa - Vũng Tàu', at: [-1452.1, -1494.7], turn: -0.615, r: 102, up: 32, look: 6,
  off: [-105, 31, 110], ride: [-1452, -1407.5], reach: 1450, chunk: 500,
  floors: [...strips(0, ROUND(HALL.r, -12, 12), HALL.y), { x: steps, path: [[43, HALL.y], [44.2, HALL.y], [47.9, HALL.y - 1.5]] }],
  houses: [
    { ring: [-1499.91, -1522.35, -1487.79, -1539.5, -1415.92, -1488.73, -1429.19, -1469.94], h: 21, wall: '#ebe8e3', roof: '#bbbcb9' },
    { ring: [-1479.94, -1460.49, -1474.23, -1457.95, -1467.99, -1457.79, -1462.16, -1460.03, -1457.64, -1464.33, -1455.1, -1470.03, -1454.94, -1476.27, -1457.18, -1482.1, -1461.47, -1486.63, -1467.18, -1489.17, -1473.42, -1489.33, -1479.25, -1487.09, -1483.77, -1482.79, -1486.31, -1477.09, -1486.47, -1470.85, -1484.23, -1465.02], h: 15, wall: '#e3e1dc', roof: '#bbbcb9', open: true },
    { ring: [-1470.5, -1501.58, -1444.37, -1483.12, -1457.64, -1464.33, -1483.77, -1482.79], h: 14, wall: '#dddcd7', roof: '#bbbcb9' },
    { ring: [-1459.88, -1514.89, -1452.24, -1520.51, -1440.85, -1521.03, -1430.33, -1509.93, -1433.74, -1496.42], h: 17, wall: '#eeeeeb', roof: '#bbbcb9' },
    { ring: [-1444.46, -1479.51, -1427.89, -1466.58, -1415.82, -1471.52, -1413.8, -1484.79, -1431.77, -1497.48], h: 12, wall: '#ecece7', roof: '#bbbcb9' },
  ],
  clear: [[-1486.97, -1559.73, -1400.39, -1498.58, -1452.8, -1427.85, -1546.74, -1452.59]],
  paved: [[-1493.47, -1514.13, -1432.21, -1470.86, -1463.37, -1426.75, -1539.05, -1449.6]],
};
