// 1435583470903130, 1763544564517633. The ochre sign is too oblique to read.
import { street } from '../streetfront.js';
export default kit => {
  const { box, panel, slats, pack } = street(kit);
  box(-7.1, 7.1, -.4, 4, -3.75, 0, '#bdbbae');
  box(-7.2, 7.2, 4, 4.18, -3.85, .47, '#595951');
  for (const [l, r, col] of [[-6.9, -3, '#888b84'], [-2.8, 1.3, '#b7b29b']]) {
    panel(l, r, .05, 3.42, .02, '#ffffff', { cell: slats(col, '#757469', 6), sv: 2 });
    box(l, r, 3.42, 3.55, 0, .18, '#66665c', { fine: true });
  }
  for (let x = -2.75; x < 1.3; x += .22)
    box(x, x + .045, .05, 3.55, .04, .09, '#d8d0b7', { fine: true });
  panel(1.52, 6.95, 0, 3, .02, '#393932');
  box(1.45, 7.1, 2.94, 3.95, 0, .21, '#bb8a43');
  box(1.45, 7.1, 2.91, 3, .21, .25, '#733d2b');
  box(1.35, 7.1, 3.93, 4.04, 0, 1, '#514840');
  return pack();
};
