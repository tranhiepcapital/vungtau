// 738880468659091, 3949872111941375, 1687867795938745. Ước lượng gian phía sau, độ dốc mái và chiều cao tầng.
import { tools } from '../nhathovungtau/build.js';
import plan from './plan.js';
export default kit => {
  const T = tools(kit, plan.turn), { box, quad, panel, at } = T;
  const white = '#f5f4ed', stone = '#d7d6cf', slate = '#3b424f';
  const window = kit.paint(96, 160, g => {
    g.fillStyle = '#31404e'; g.fillRect(0, 0, 96, 160);
    g.fillStyle = '#788b98'; g.fillRect(6, 7, 84, 146);
    g.fillStyle = '#36414c'; g.fillRect(45, 0, 6, 160); g.fillRect(0, 40, 96, 5);
    g.fillStyle = '#2a3138';
    for (let i=0; i<96; i+=8) g.fillRect(i, 106, 3, 54);
    g.fillRect(0, 104, 96, 6);
  });
  box(-13.4, 16.3, -.6, 22.1, -12.6, 0, white);
  for (const y of [5, 5.65, 21.5, 22.1]) box(-13.6, 16.65, y, y+.27, -12.8, .38, stone);
  function facade(l, r, count) {
    const w = (r-l)/count;
    panel(l, r, 0, 4.9, .03, '#423b36');
    for (let i=0; i<count; i++) {
      const x = l + (i+.5)*w, balcony = i%3 === 1;
      box(x-w/2, x-w/2+.36, -.3, 21.5, 0, .26, stone);
      for (let k=0; k<5; k++) {
        const y = 6.04 + k*3.1, a = balcony ? 1.09 : .56;
        panel(x-a, x+a, y, y+2.48, .05, '#ffffff', { cell: window });
        box(x-a-.14, x+a+.14, y-.18, y, 0, balcony ? .86 : .19, white);
        if (balcony) {
          box(x-a, x+a, y+.8, y+.89, .76, .83, slate);
          for (let j=-4; j<=4; j++) box(x+j*.25, x+j*.25+.04, y, y+.82, .76, .81, slate, { fine: true });
        }
      }
      if (balcony) {
        box(x-1.33, x+1.33, 22.3, 24.9, -1, .09, white);
        panel(x-.78, x+.78, 22.5, 24.46, .11, '#ffffff', { cell: window });
      }
    }
  }
  facade(-13.4, 16.3, 9);
  at(16.3, 0, 0, Math.PI/2, () => facade(0, 12.6, 3));
  const edge = [[-13.4,0],[16.3,0],[16.3,-12.6],[-13.4,-12.6]];
  const top = edge.map(([x,z]) => [x<0 ? x+1.2 : x-1.2, 25.4, z ? z+1.2 : -1.2]);
  edge.forEach(([x,z], i) => {
    const j = (i+1)%4, [a,b] = edge[j];
    quad([x,22.35,z], [a,22.35,b], top[j], top[i], slate);
  });
  quad(...top, slate);
  return T.pack();
};
