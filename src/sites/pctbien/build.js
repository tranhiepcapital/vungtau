// 1097078901965263 thấy ba nhịp ban công và cửa mái. 575890951516821
// thấy sảnh tối dưới tháp kem. Nhịp cửa sườn và mặt sau ước lượng.
import { hotels } from '../phanchutrinh.js';
import { coast, novena, office, wing } from './plan.js';

export default kit => {
  const { T, local, walls, face, pane, bay, board, put } = hotels(kit);
  const ivory = '#f5f3ec', cream = '#eee1c9', glass = '#37454c';
  const tower = local(coast), hotel = local(novena);
  T.plan(tower, -1, 37, cream);
  face(tower, 6, 36.6, pane(cream, 31, 36), 5.8, 3.4);
  walls(tower)[0].on(w => {
    const a = w / 2;
    T.panel(-a,a,0,5.9,.09,glass);
    for (let i=0; i<=6; i++) {
      const x = (w-.6)*i/6-a+.3;
      T.box(x-.27,x+.27,0,6,.1,.65,cream);
    }
    T.box(-a,a,5.8,6.1,0,1,ivory);
    put(-a+1,-a+11,3.6,5.4,.7,board(280,50,'#283744',[['THE COAST HOTEL',140,26,28]]),.4);
  });
  T.plan(hotel,-1,14,ivory);
  T.plan(hotel,14,16.4,'#494955');
  walls(hotel)[0].on(w => {
    const a = w/2;
    T.panel(-a,a,0,3.8,.05,'#302b2a');
    for (const x of [-a+.25, -.35, .35, a-.25]) T.box(x-.14,x+.14,0,3.9,0,.75,ivory);
    const cell = bay(ivory,'#9eb7c0','#424950');
    for (const x of [-5,0,5]) {
      for (const y of [3.9,7.2,10.5]) {
        put(x-2,x+2,y,y+3.3,.08,cell,.16);
        T.box(x-2,x+2,y-.22,y,0,1.05,ivory);
        T.box(x-2,x+2,y,y+.77,.97,1.04,'#bed0d5');
        T.box(x-2,x+2,y+.77,y+.83,.94,1.07,glass,{fine:true});
      }
      T.box(x-1,x+1,14,16,.02,.4,ivory);
      T.panel(x-.6,x+.6,14.1,15.6,.43,'#829098');
    }
    T.box(-a,a,13.8,14.1,0,.74,ivory);
    put(-2.35,2.35,4,5.08,1.1,board(270,60,'#302538',[
      ['NOVENA',86,31,37,'#ec5865'],['HOTEL',214,31,31,'#ffe089'],
    ]),.75);
  });
  const hall = local(office), block = local(wing);
  T.plan(hall,-1,4.2,'#eee0af');
  T.plan(hall,4.2,4.4,'#ac5042');
  walls(hall)[0].on(w => {
    T.panel(-w*.39,w*.39,0,3,.06,'#71817d');
    put(-w*.45,w*.45,3.1,4.1,.1,board(320,46,'#942e34',[['TRỤ SỞ KHU PHỐ 2',160,24,29,'#ffeab0']]),.28);
  });
  T.plan(block,-1,21,ivory);
  face(block,4,20.5,pane(ivory,17,25),5.6,3.3,{skip:[0]});
  walls(block)[0].on(w => {
    T.panel(-w/2,w/2,0,4,.08,glass);
    T.panel(-w/2,w/2,4,20.5,.08,ivory,{cell:bay(ivory,'#afbdc7'),su:3.9,sv:3.3});
  });
  return T.root;
};
