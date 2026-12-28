import { hotels } from '../phanchutrinh.js';
import { grand, blue, shop } from './plan.js';

export default kit => {
  const { T, walls, house, pane, put, board } = hotels(kit);
  const white = '#f2f3ef', grey = '#d2dee2';
  for (const [ring,h,c] of [[blue,14.3,grey],[grand,23.5,white]]) {
    const p = house(ring,h,c,pane(c,22,25),6.8,3.25,{skip:[0],rise:0});
    walls(p)[0].on(w => {
      const a = w/2;
      T.panel(-a,a,0,3.8,.04,'#343f43');
      for (const x of [-a+.14,a-.14]) T.box(x-.14,x+.14,0,4,0,.64,c);
      for (let y=4;y<h-3;y+=3.25) {
        T.panel(-a+.18,a-.18,y,y+2.8,.06,'#647b89');
        for (const x of [-a/3,a/3]) T.box(x-.06,x+.06,y,y+2.8,.07,.14,white,{fine:true});
        T.box(-a,a,y+2.8,y+3.25,0,.76,c);
        if (ring===grand && y>4) T.box(-a,a,y,y+.87,.72,.8,'#c4d1d7');
      }
      if (ring===grand) {
        T.box(-a,a,3.4,4.5,0,.96,white);
        put(-a,a,3.45,4.45,.99,board(256,48,white,[['3H GRAND HOTEL',128,25,29,'#24477b']]),.55);
      }
    });
  }
  const small = house(shop,13.8,grey,pane(grey,26,30),4,3.2,{skip:[0],rise:0});
  walls(small)[0].on(w => {
    T.panel(-w/2,w/2,0,3,.06,'#35464a');
    put(-w/2,w/2,3,3.9,.1,board(240,44,'#215b38',[['TẠP HÓA MINH CHÂU',120,23,24]]),.4);
    for (const y of [4,7.2,10.4]) {
      T.panel(-w/2,w/2,y,y+2.8,.06,'#728d94');
      T.box(-w/2,w/2,y,y+.45,0,.5,white);
    }
  });
  // 1745763452876058 và 572461825268501. Cột giàn phía sau dãy mái thấp.
  const steel = '#88888a';
  T.at(22.5,0,-2,0,() => {
    for (const side of [-1,1]) {
      T.beam([side*1.3,7,0],[side*.32,23.5,0],.13,.13,steel);
      T.box(side*.4-.1,side*.4+.1,21,23.8,-.14,.14,steel);
      for (let j=0;j<4;j++) T.beam([side*(1.3-j*.23),7+4*j,0],
        [-side*(1.07-j*.23),11+4*j,0],.09,.09,steel,{fine:true});
    }
  });
  return T.root;
};
