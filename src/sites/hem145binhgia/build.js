// 628462672968244, 974794914534758, 1336324604468425. Vị trí dọc đường và chiều cao ước theo cửa.
import { row } from '../binhgia.js';

export default kit => {
  const T = row(kit), { box, folding, roller, sign, awning } = T;

  // 628462672968244. Yellow piers and a short black sign perpendicular to the orange fascia.
  box(64, 71, -.25, 3.55, -1.35, -.08, '#f1d56e');
  folding(64.46, 70.54, 2.86, 0, '#94a685');
  box(64, 71, 2.86, 4.13, -.32, .46, '#e59c1e');
  T.at(69.85, 0, 1.08, Math.PI / 2, () => {
    box(-.69, .69, 3.14, 4.04, -.1, 0, '#f7f3eb');
    sign(['BÚN ĐẬU', 'MẮM TÔM HÀ BẮC'], -.65, .65, 3.19, .8, .02, '#342b24', '#fad850');
  });

  // 974794914534758. The pole stands on the south lip, leaving the service lane open.
  T.on([980.96, -1982.92], [984.75, -1984.79], (l, r) => {
    roller(l, r, .08, 2.8, .03, '#e7e2d6');
    awning(l, r, 2.89, 1.1, .06, '#285d98', { drop: .38, rise: .48 });
  });
  T.at(43.2, 0, 1.55, 1.13, () => {
    box(.78, .88, -.15, 3.38, -.06, .06, '#22447c');
    box(-.94, .94, 2.58, 3.32, -.04, .04, '#f0f0ea');
    sign('HẺM 145', -.9, .9, 2.62, .66, .06, '#193975');
  });

  // 1336324604468425. Only the menu line is fully visible below the cropped name.
  box(0, 7, -.24, 4.62, -1, -.04, '#a7d8d9');
  folding(.44, 3.75, 2.65, .01, '#333538');
  roller(4.38, 6.88, .06, 2.7, .02, '#64adca');
  awning(3.65, 7, 2.91, 1.08, .05, '#f9f6e9', { stripe: '#e4e8de', rise: .5 });
  box(3.55, 7, 3.48, 4.68, -.15, .28, '#f8dd42');
  sign('CƠM ĐĨA', 3.84, 6.76, 3.62, .61, .31, '#f8dd42', '#41362a');
  T.stop(0, -.23, 7, -.23, 7, 0, 0, 0);
  T.stop(64, -.23, 71, -.23, 71, 0, 64, 0);
  return T.root;
};
