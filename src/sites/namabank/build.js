// Blue quadrant, stone return and yellow lettering. Radius, side bays and hidden roof estimated.
import { logoCell } from '../logo.js';
import { front, white, ink } from '../front.js';

export const logos = ['namabank-word-w'];
export default kit => {
  const { root, box, panel, pane, at, plan, pic } = front(kit);
  const gold='#ffcf24', navy='#164069', stone=pic.stone([226,226,219],10,'#b8bdba');
  const rim=[[-8.15,-16],[8,-16],[8,1.35],[-3.8,1.35]];
  const n=kit.small?8:16;
  for(let j=1;j<=n;j++){
    const t=j*Math.PI/(2*n);
    rim.push([-3.8-4.35*Math.sin(t),-3+4.35*Math.cos(t)]);
  }
  plan(rim,-2,13.15,'#dedfdc');
  panel(-.4,8,0,13.1,1.39,white,{cell:stone,su:2});
  for(let i=3;i<rim.length;i++){
    const [x,z]=rim[i], [u,v]=rim[i+1]??[-8.15,-8];
    at(u,0,v,Math.atan2(v-z,x-u),()=>{
      const w=Math.hypot(u-x,v-z);
      panel(0,w,0,3.14,.052,'#a79273');
      panel(0,w,3.14,4.18,.064,navy);
      panel(0,w,7.24,8.34,.067,navy);
      panel(0,w,13.14,14.22,.067,navy);
      for(const [b,h] of [[4.2,3],[8.35,4.75]]){
        panel(0,w,b,b+h,.045,b<5?'#347478':i%3?navy:'#25547c',{glow:.22});
        panel(0,.045,b,b+h,.07,'#7490a3');
        panel(0,w,b+2,b+2.04,.07,ink);
      }
    });
  }
  for(const y of [4.2,8.35]){
    panel(-3.8,-.4,y,y+(y===4.2?3:4.75),1.41,y<5?'#347478':navy,{glow:.26});
    for(const x of [-3,-1.7]) panel(x,x+.05,y,y+3,1.44,'#718aa0');
  }
  for(const y of [4.4,9.2]) pane(3.3,7.6,y,2.6,1.43);
  box(-3.8,8,3.15,4.18,1.35,1.65,gold);
  for(const x of [-3.8,-.1,3.6]){
    const z=1.44;
    panel(x,x+3.55,0,3.13,z,'#bba07e');
    if(!kit.small)for(let y=.3;y<3;y+=.1) panel(x,x+3.55,y,y+.018,z+.02,'#8e795d');
  }
  // Follow the rounded parapet with one continuous name across the facets.
  const [u0,v0,u1,v1]=logoCell(kit,'namabank-word-w','NAM A BANK',{w:760,h:96,bg:navy,fg:gold,fill:[.96,.94]});
  const run=[...rim.slice(3,4+n/2).reverse(),[-.4,1.35]];
  const widths=run.slice(1).map(([x,z],i)=>Math.hypot(x-run[i][0],z-run[i][1]));
  const scale=(u1-u0)/widths.reduce((a,b)=>a+b,0);
  let u=u0;
  widths.forEach((w,i)=>{
    const [x,z]=run[i], [a,b]=run[i+1], end=u+w*scale;
    at(x,0,z,Math.atan2(z-b,a-x),()=>{
      for(const y of [7.25,13.14]){
        box(0,w,y,y+1.08,-.24,.12,navy);
        panel(0,w,y,y+1.08,.14,white,{cell:[u,v0,end,v1],glow:.92});
      }
    });
    u=end;
  });
  at(-8.2,0,-3,-Math.PI/2,()=>{
    for(const x of [-12,-9,-6])for(const y of [5,9]) pane(x,x+2.4,y,2.3,0);
  });
  return root;
};
