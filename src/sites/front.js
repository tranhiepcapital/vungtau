import { tools } from './nhathovungtau/build.js';

export const white = '#f5f4ef', ink = '#282931';
export function front(kit) {
  const T = tools(kit, kit.site.turn), { panel, box } = T;
  // Metal frames around alternating curtain and reflected sky strips.
  const glass = kit.paint(192, 144, g => {
    g.fillStyle = '#292e35'; g.fillRect(-3,-3,198,150);
    for (let i = 0; i < 4; i++) {
      const x = 4 + i*47;
      g.fillStyle = ['#82959f','#70818b','#546977','#84969e'][i]; g.fillRect(x,4,43,136);
      g.fillStyle = '#d9dad741';
      for (let j = 1; j < 8; j++) g.fillRect(x+j*5,5,2,134);
      g.fillStyle = '#22263855'; g.fillRect(x,100,43,40);
    }
  });
  const pane = (l,r,y,h,z,glow=.35) => panel(l,r,y,y+h,z,white,{ cell: glass, glow });
  const sign = (text,l,r,y,h,z,bg,fg=white) => {
    const w = Math.min(960, Math.max(128, Math.round(96*(r-l)/h)));
    panel(l,r,y,y+h,z,'#ffffff',{ cell: kit.sign(text,{w,h:96,bg,fg,fit:.96}), glow:.85 });
  };
  const rail = (l,r,y,z,h,col) => {
    for (const a of [y+.08,y+h]) box(l,r,a-.04,a+.04,z-.04,z+.04,col);
    const n = Math.ceil((r-l)/(kit.small ? .27 : .15));
    for (let i=0;i<=n;i++) {
      const x = l+(r-l)*i/n;
      panel(x-.022,x+.022,y,y+h,z,col);
    }
  };
  const arch = (x,w,y,h) => Array.from({length:13}, (_,i) => [x-w*Math.cos(i*Math.PI/12)/2,y+h*Math.sin(i*Math.PI/12)]);
  return { ...T, pane, sign, rail, arch };
}
