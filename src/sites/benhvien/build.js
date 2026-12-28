// 27 đường 2 Tháng 9. VOV and Ngày Nay March 2022, Đại biểu Nhân dân
// Dec 2023, Wikimedia Bệnh viện Đa khoa Vũng Tàu, Long Châu: angular
// inpatient wings, gridded centre, pink ends, red letters, four low
// pavilions, blue walk and round booth. Guessed rear, heights and gates.
// Left out small notices and the date-dependent health authority line.
import { tools } from '../nhathovungtau/build.js';

export default (kit) => {
  const T = tools(kit, kit.site.turn),
    { at, box, panel, cyl, beam, plan } = T;
  const peach = '#d7a687',
    white = '#eeeef0',
    grey = '#697986',
    fine = { fine: true };
  const window = kit.paint(160, 120, (g) => {
    g.fillStyle = white;
    g.fillRect(-2, -2, 164, 124);
    for (let i = 0; i < 4; i++) {
      g.fillStyle = i % 2 ? '#496172' : '#324959';
      g.fillRect(7 + 37 * i, 24, 34, 65);
    }
    g.fillStyle = '#afbdc4';
    g.fillRect(6, 68, 148, 4);
    g.fillStyle = '#d9dfe3';
    g.fillRect(6, 82, 148, 6);
  });
  const curtain = kit.paint(80, 192, (g) => {
    g.fillStyle = '#6895a1';
    g.fillRect(-2, -2, 84, 196);
    g.fillStyle = '#467280';
    g.fillRect(5, 5, 69, 121);
    g.fillStyle = '#e0e6e6';
    g.fillRect(0, 0, 5, 192);
    g.fillRect(0, 0, 80, 5);
    g.fillRect(0, 123, 80, 4);
  });
  const glazing = { kind: 'gloss', cell: curtain, su: 1.3, sv: 3.7, glow: 0.26 };
  const edge = [
    [-41, -9],
    [-25, -9],
    [-7, 5],
    [-2.5, 8],
    [0, 10],
    [2.5, 8],
    [7, 5],
    [25, -9],
    [41, -9],
    [41, -25],
    [-41, -25],
  ];
  plan(edge, 9, 43.8, white);
  plan(edge, 43.8, 44.35, grey);
  box(-14, 14, 44.35, 48.5, -24, -14, white);
  edge.forEach(([x, z], i) => {
    const [a, b] = edge[(i + 1) % edge.length],
      w = Math.hypot(a - x, b - z);
    at(x, 0, z, Math.atan2(z - b, a - x), () => {
      if (i === 2 || i === 5) box(0, w, 9, 43.8, 0, 0.57, peach);
      else if (i === 3 || i === 4) panel(0, w, 9, 43.7, 0.07, '#aaa296', glazing);
      else {
        panel(0, w, 9, 41.4, 0.08, '#ffffff', { cell: window, su: 4, sv: 3.6, glow: 0.14 });
        for (let j = 1; j <= 9; j++) {
          const y = 9 + j * 3.6;
          box(0, w, y - 0.24, y, 0, 0.7, white);
          if (i < 8) box(0, w, y - 0.86, y - 0.77, 0.1, 0.47, grey, fine);
        }
        box(0, w, 9, 9.55, 0, 0.9, grey);
      }
    });
  });
  for (const x of [-41, 41]) box(x - 1, x + 1, 9, 44.6, -25, -8, peach);
  // Outpatient lobby, glazed recesses between the projecting bays
  box(-52, 59, -1, 9, -33, 21, white);
  box(-58, 10, -1, 9.1, 18, 32, peach);
  for (let i = 0; i < 4; i++) {
    const x = -52 + i * 16;
    box(x - 6, x + 6, -1, 9.6, 30, 33.6, peach);
    panel(x - 2, x + 2, 0.45, 8.3, 33.68, '#ffffff', glazing);
    box(x - 6.2, x + 6.2, 9.6, 9.86, 29, 34, white);
    if (i < 3) panel(x + 6, x + 10, 0.2, 8.5, 32.08, '#ffffff', glazing);
  }
  box(1, 46, -0.8, 9.9, 20, 31.95, peach);
  panel(2, 46, 0.2, 7.73, 32.05, '#ffffff', glazing);
  box(2, 46, 9.9, 10.25, 24, 32.6, white);
  panel(46, 59, 0.2, 8.6, 21.1, '#ffffff', { cell: window, su: 4, sv: 4 });
  const name = kit.sign('BỆNH VIỆN VŨNG TÀU', { bg: peach, fg: '#b61720', w: 896, h: 120, font: '900', fit: 0.99 });
  panel(5, 25, 7.75, 10.02, 32.13, '#ffffff', { cell: name, glow: 0.62 });
  box(4, 30, 4.2, 4.63, 32, 37, grey);
  for (let x = 5; x <= 30; x += 6) cyl(x, 0, 4.2, 36, 0.14, 0.14, 8, grey);
  // Pedestrian cover leading to the gate. The service lane passes on its left.
  for (let j = 0; j < 6; j++) {
    const p = (i) => [18.4 - 2.75 * Math.cos((i * Math.PI) / 6), 3.4 + Math.sin((i * Math.PI) / 6)];
    const [x, y] = p(j),
      [a, b] = p(j + 1);
    T.quad([x, y, 90], [a, b, 90], [a, b, 36], [x, y, 36], '#28689e', { kind: 'cut', glow: 0.15 });
    for (let z = 36; z <= 90; z += 6) beam([x, y, z], [a, b, z], 0.105, 0.13, '#8daabe');
  }
  for (let z = 36; z <= 90; z += 6)
    for (const x of [15.65, 21.15]) {
      cyl(x, 0, 3.4, z, 0.105, 0.105, 6, grey);
      T.post(x, z, 0.14);
    }
  cyl(17, -0.5, 1.1, 96, 2, 2, 20, peach);
  cyl(17, 1.1, 2.7, 96, 1.93, 1.93, 20, '#506978', { glow: 0.3 });
  cyl(17, 2.7, 3.55, 96, 2.42, 2.42, 24, white);
  for (let j = 0; j < 8; j++)
    cyl(17 + 1.96 * Math.sin((j * Math.PI) / 4), 1, 2.7, 96 + 1.96 * Math.cos((j * Math.PI) / 4), 0.08, 0.08, 6, white);
  T.post(17, 96, 2);
  box(-4, 3, -0.5, 3.3, 94.8, 96, '#512f28');
  const board = kit.sign(['BỆNH VIỆN VŨNG TÀU', 'VUNG TAU HOSPITAL'], { bg: '#512f28', fg: white, w: 512, h: 138 });
  panel(-3.8, 2.8, 1, 2.8, 96.06, '#ffffff', { cell: board, glow: 0.35 });
  T.stop(-4, 94.8, 3, 94.8, 3, 96, -4, 96);
  for (const x of [3, 26]) {
    for (let i = 0; i < 7; i++)
      for (const s of [-1, 1]) beam([x + i * 0.35, 0.12, 96], [x + i * 0.35 + s * 0.38, 1.6, 96], 0.065, 0.07, grey);
    T.stop(x, 95.8, x + 2.5, 95.8, x + 2.5, 96.2, x, 96.2);
  }
  // Clipped island beside the covered walk and open-sided parking shelters.
  for (let j = 0; j < 4; j++) {
    const x = 35 + j * 8;
    box(x - 3.25, x + 3.25, 3.1, 3.36, 42, 85, '#92b6b7');
    for (let z = 44; z < 86; z += 8) {
      cyl(x, 0, 3.1, z, 0.1, 0.1, 6, grey);
      T.post(x, z, 0.11);
    }
  }
  return T.root;
};
