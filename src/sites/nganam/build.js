// 1073475034270189 (Nov 2024): bare circle inside white blocks with blue chevrons,
// curved Chin Chin billboard, pink neighbour, red Viettel, black and yellow phone shop,
// café beneath HDBank, blue glazed bank (jewellery shop: see kimminhvang), Highlands below Kim Minh.
// Estimated corner setbacks, floors, billboard sizes, barrier count and backs.
// Small print, changing promotions and phone numbers omitted.
import { logoCell } from '../logo.js';
import { tools } from '../nhathovungtau/build.js';

export const logos = ['viettel-word-w', 'tgdd-full-w', 'bidv-full-w'];
export default kit => {
  const T = tools(kit), { at, box, panel, beam, land } = T;
  const white = '#ffffff', metal = '#575a5c', fine = { fine: true };
  const chevrons = kit.paint(180, 56, g => {
    g.fillStyle = '#114493'; g.fillRect(-2, -2, 184, 60);
    g.fillStyle = '#e4edf3';
    for (const x of [6, 96]) {
      g.beginPath();
      for (const [u,v] of [[0,0],[42,0],[78,28],[42,56],[0,56],[35,28]]) g.lineTo(x+u,v);
      g.fill();
    }
  });
  const N = 36, R = 7.55;
  T.cyl(0,-.45,.14,0,R,R,N,'#938b7e');
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, x = R*Math.sin(a), z = R*Math.cos(a);
    at(x,land(x,z)+.12,z,a,() => {
      box(-.65,.65,-.34,.25,-.18,.21,'#e2dfd6');
      box(-.64,.64,.25,.36,-.13,.13,'#faf8ee');
      box(-.57,.57,.39,.8,-.04,.04,'#4e94b9');
      panel(-.55,.55,.41,.78,.05,white,{ cell: chevrons, glow:.22 });
      for (const u of [-.43,.43]) box(u-.025,u+.025,.33,.55,-.07,-.02,metal,fine);
    });
  }
  T.stop(...kit.site.clear[0].map((v,i) => v-kit.site.at[i%2]));
  const ink = '#26212a', red = '#bd1a35';
  const sign = (s,bg,fg=white,h=106) => kit.sign(s,{ bg,fg,h,w:620,fit:.94 });
  const kim = kit.paint(640,270,g => {
    g.fillStyle='#fffaf0'; g.fillRect(-2,-2,644,274);
    g.fillStyle='#ce592c'; g.fillRect(0,155,640,120);
    g.font='900 73px Arial'; g.fillStyle='#23222a';
    g.fillText('KIM',160,70); g.fillText('NGÂN',160,140);
    g.font='bold 40px Arial'; g.fillStyle=white; g.fillText('LIÊN HỆ QUẢNG CÁO',75,226);
    g.strokeStyle='#ce592c'; g.lineWidth=26;
    for(const x of [436,526]) { g.beginPath(); g.moveTo(x+70,0); g.lineTo(x,61); g.lineTo(x+85,154); g.stroke(); }
  });
  const fascia = [
    sign(['CHIN','CHIN'],white,ink,215), null, null,
    sign(['CHASAN','COFFEE & TEA'],'#796957','#b1d887',162),
    logoCell(kit,'bidv-full-w','BIDV',{ bg:'#006560',h:106,w:620,fill:[.9,.8] }), sign('HIGHLANDS COFFEE',ink),
  ];
  const hd = sign(['HDBank','Cam kết lợi ích cao nhất'],red,white,240);
  const minh = sign('KIM MINH',white,'#b78b50',156);
  // Split a continuous sign across the facets, preserving the letter widths.
  kit.site.houses.forEach(({ring,h,wall,roof},j) => {
    const p = [];
    for(let k=0;k<ring.length;k+=2) p.push([ring[k]-206,ring[k+1]+1978]);
    const y = land(...p[1]), count = [4,3,2,1,4,5][j];
    const lens = p.slice(0,count).map(([x,z],k) => Math.hypot(x-p[k+1][0],z-p[k+1][1]));
    const total = lens.reduce((a,b)=>a+b);
    T.plan(p,y-1,y+h,wall);
    T.plan(p,y+h,y+h+.22,roof);
    if(j===1) {
      at(6,y,-43,.55,()=>{
        box(-4.5,4.5,9.95,14.4,-3,3,'#c1dcac');
        box(-4.7,4.7,14.35,14.67,-3.2,3.2,'#e5efd5');
        panel(-3.8,3.8,11.2,13.9,3.05,'#346564',{kind:'gloss'});
        for(let i=-3;i<=3;i++) box(i-.04,i+.04,11.2,14,3.06,3.12,'#def1e5',fine);
      });
    }
    if(j===0) {
      at(-7.7,y,-31.8,.54,() => {
        for(let b=4;b<13;b+=3.35){
          box(-2.8,2.8,b,b+3.35,-1,.22,'#e7c4bd');
          panel(-2.5,2.5,b+.8,b+2.75,.25,'#384248');
          box(-2.85,2.85,b,b+.78,.2,1.1,'#e2bbb8');
        }
        box(-2.7,2.7,3.7,5.6,.25,1.12,'#f3eeea');
      });
    }
    let offset = 0;
    lens.forEach((w,k) => {
      const [x,z]=p[k], [u,v]=p[k+1];
      at((x+u)/2,y,(z+v)/2,Math.atan2(z-v,u-x),() => {
        const L=-w/2, B=w/2;
        const wrap = (cell,b,t,d=.21) => {
          const [a,r,c,s]=cell, step=(c-a)/total;
          panel(L,B,b,t,d,white,{cell:[a+offset*step,r,a+(offset+w)*step,s],glow:.73});
        };
        const glass = (b,t,col) => {
          const n=Math.ceil(w/1.55);
          for(let i=0;i<n;i++){
            const q=L+i*w/n;
            panel(q,q+w/n,b,t,.04,i%3===1?'#426678':col,{kind:'gloss',glow:.19});
            box(q,q+.062,b,t,.05,.11,metal,fine);
          }
          box(L,B,t-.14,t,.04,.13,ink);
        };
        glass(.12,3.65,'#2d4046');
        box(L,B,3.56,3.77,0,.79,j===2?'#ecb653':metal);
        if(j===4) {
          for(let b=5.5;b<h-1;b+=3.25) glass(b,Math.min(h,b+3.24),'#155884');
        }
        if(j===0){
          box(L,B,4,14,0,.025,white);
          glass(8,10,'#34414a');
          if(k===2) panel(L,B,4.1,7.9,.21,white,{cell:fascia[j],glow:.45});
          box(L,B,10,17.3,0,.19,metal);
          wrap(kim,10,17.3);
        } else if(j===1||j===2){
          box(L,B,3.7,h,0,.15,j===1?red:ink);
          const cell={w:512,h:Math.round(512*(h-4.8)/w),fill:[.84,.6]};      // the logo keeps its shape on every facet
          panel(L,B,4.4,h-.4,.17,white,{cell:j===1?logoCell(kit,'viettel-word-w','viettel store',{...cell,bg:red}):logoCell(kit,'tgdd-full-w','thegioididong',{...cell,bg:ink,fg:'#ffa82a'}),glow:.82});
          if(j===1 && k===1){
            const ad=kit.paint(512,128,g=>{
              g.fillStyle='#1e222b';g.fillRect(-2,-2,516,132);
              g.fillStyle=white;g.font='25px Arial';g.fillText('iPhone 16 Pro',24,74);
              g.fillStyle='#898d8a';g.font='900 90px Arial';g.fillText('PRO',247,98);
              g.fillStyle='#e8dfcc';g.fillRect(218,57,250,9);
            });
            box(L,B,10.16,11.82,-.16,.05,ink);
            panel(L,B,10.16,11.82,.06,white,{cell:ad,glow:.62});
          }
          if(j===2) for(const b of [3.7,h]) box(L,B,b,b+.22,0,.24,'#ffa522');
        } else if(j===3){
          box(L,B,3.74,5.54,-.15,.14,'#765848');
          T.quad([L,2.8,2.05],[B,2.8,2.05],[B,3.61,.24],[L,3.61,.24],'#a39878',{kind:'cut'});
          box(L,B,2.53,2.8,2,2.08,'#92866c');
          for(const x of [L+.22,B-.22]) box(x-.18,x+.18,-.25,3.65,0,.38,'#efda9d');
          panel(L,B,3.8,5.5,.18,white,{cell:fascia[j],glow:.4});
          box(L,B,5.6,13,-.8,-.6,metal);
          panel(L,B,5.6,13,-.58,white,{cell:hd,glow:.6});
          for(const xx of [L+.2,B-.2]) beam([xx,4,-3],[xx,12,-.8],.14,.14,metal);
        } else if(j===4) wrap(fascia[j],14.8,17.4);
        else {
          box(L,B,3.76,5.56,0,.18,ink);
          wrap(fascia[j],3.78,5.55);
          wrap(minh,5.57,10.2);
        }
        if(j===0||j===3) for(let a=L+.5;a<B;a+=1.8)
          beam([a,j===0?17:12.8,0],[a,j===0?17.8:13.6,1],.065,.09,metal,fine);
      });
      offset+=w;
    });
  });
  return T.root;
};
