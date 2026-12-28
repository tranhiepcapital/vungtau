import { tools } from '../nhathovungtau/build.js';
import plan, { glass } from './plan.js';
export default kit => {
  const T = tools(kit, plan.turn), { box, panel, quad, at } = T;
  const wall = '#dedacc', iron = '#383833';
  box(-3.4, 3.4, -.5, 7.8, -9, 0, wall);
  box(-3.55, 3.65, 7.8, 8.08, -9, .35, '#55534b');
  box(-3.4, 4.35, 3.82, 4.13, -9, .95, '#eee9dc');
  function frontage(l, r, side = false) {
    panel(l, r, .05, 3.7, .03, '#292c30');
    for (let x = l + .85; x < r; x += 2) {
      panel(x - .49, x + .49, 4.35, 6.87, .04, '#52605d');
      box(x - .58, x + .58, 6.87, 7, 0, .16, '#c1beae');
      box(x - .07, x + .07, 4.35, 6.87, 0, .08, wall, { fine: true });
    }
    for (const y of [4.2, 4.96, 5.13]) box(l, r, y, y + .07, .86, .94, iron);
    for (let x = l; x < r; x += kit.small ? .42 : .21)
      box(x, x + .045, 4.12, 5.15, .87, .92, iron, { fine: x % 1 > .55 });
    // Hai mặt bạt gặp nhau trên đường chéo ở góc.
    const hem = x => side ? x - .46*(r-x)/(r-l) : x + .45*(x-l)/(r-l);
    const seam = x => side ? x + .89*(r-x)/(r-l) : x - .90*(x-l)/(r-l);
    for (let i = 0; i < 32; i++) {
      const a = l + (r-l)*i/32, b = l + (r-l)*(i+1)/32, c = i%2 ? '#545d68' : '#c5c3b9';
      quad([hem(a), 2.76, 1.4], [hem(b), 2.76, 1.4], [seam(b), 3.64, .05], [seam(a), 3.64, .05], c);
      panel(hem(a), hem(b), 2.45, 2.76, 1.4, c);
    }
    for (const x of [l+.12, r-.15]) box(x-.09, x+.09, -.3, 3.8, .1, .32, wall);
  }
  frontage(-3.4, 4.35);
  at(3.4, 0, 0, Math.PI/2, () => frontage(-.94, 9, true));
  const dx = glass.at[0]-plan.at[0], dz = glass.at[1]-plan.at[1], c = Math.cos(plan.turn), s = Math.sin(plan.turn);
  at(dx*c-dz*s, kit.land(dx,dz), dx*s+dz*c, Math.PI, () => {
    box(-10, 10, -.6, 14, -17, 0, '#88cdc0');
    for (const y of [0, 3.6, 7, 10.4]) {
      panel(-9.9, 9.9, y+.2, y+2.94, .03, y < 4 ? '#364849' : '#679894');
      box(-10, 10, y+3, y+3.47, 0, .43, y < 4 ? '#505958' : '#a2dacf');
      at(-10, 0, 0, -Math.PI/2, () => {
        panel(-16.9, -.1, y+.2, y+2.94, .03, y < 4 ? '#364849' : '#679894');
        box(-17, 0, y+3, y+3.47, 0, .43, y < 4 ? '#505958' : '#a2dacf');
      });
      for (let x=-9; x<=9; x+=2) box(x, x+.08, y, y+3, 0, .1, '#b5c7c0', { fine: true });
    }
  });
  return T.pack();
};
