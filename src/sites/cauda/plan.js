// Bến tàu Cầu Đá (the old hydrofoil terminal) on Hạ Long: silver wave roofs, terrace, the covered pier and the long pier with the pilot boats and the Côn Đảo ferry.
import { strips } from '../strips.js';
const wall = '#aeb3b6', roof = '#c3c8ca', R = (...l) => l.flatMap(([x, z]) => [x, z]);
// The quay: a level deck, metres from `at`. The road meets it on the east side.
export const QUAY = [[-10.5, -66], [-16, -64.5], [-19, -34], [-52, -27], [-80.5, -31], [-81, 1], [-75, 9.3], [-35, 12], [-35.6, 20.7], [-33, 24], [-28, 27], [-22, 28], [-19, 24.8], [-11.4, 33.2], [-1.4, 44], [3, 44], [2, 24], [-6, 20], [-10.4, 9], [-10.4, -6], [-4.6, -20], [-1, -36], [2, -66]];
export default {
  floors: strips(0, QUAY, .06),
  name: 'Bến tàu Cầu Đá', at: [-1250, -232], r: 75, up: 24, look: 4, off: [46, 30, 92], ride: [-1233, -199], reach: 900,
  houses: [
    { ring: R([-1262.9, -216.8], [-1276.6, -210.6], [-1287, -230], [-1284.9, -247.8], [-1270, -231]), h: 12, wall, roof },
    { ring: R([-1257, -250.6], [-1270, -231], [-1284.9, -247.8], [-1270.2, -260.8]), h: 12, wall, roof },
    { ring: R([-1284.9, -228.5], [-1305.5, -232.4], [-1302, -254], [-1282, -250]), h: 12, wall, roof },
    { ring: R([-1250.5, -262.6], [-1246, -294.6], [-1261.7, -296.5], [-1266.4, -265]), h: 11, wall, roof },
  ],
  clear: [R([-1242, -300], [-1262, -300], [-1268, -266], [-1332, -266], [-1332, -190], [-1284, -200], [-1262, -196], [-1249, -186], [-1244, -214], [-1258, -222], [-1258, -240], [-1248, -254])],
};
