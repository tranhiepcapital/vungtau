// 3084702188358719, 1084434667050682, 487005551105715, 3485596308242563,
// 9736342286401005: three-globe lights, sail-shaped arms, stone benches,
// parapet then metal rail, facades and Ô Cấp sign. 1408910347126518,
// white arcades, palm avenue and lamps on the way to the cape.
// Heights, intervals, finishes, exact wall breaks and night colors are estimates.
import { tools } from '../commercial.js';
import { frame } from './route.js';

const { cos, sin, PI, hypot, max, min } = Math;
const iron = '#273d40', gold = '#bb9864', milk = '#fff8d3', light = { glow: 1 }, fine = { fine: true };

export default function coast(kit) {
  const { T, R, grp, box, cyl, face } = tools(kit);
  const { site, land, mesh, post } = kit, [X,Z] = site.at, root = grp(null);
  const rod = new T.CylinderGeometry(1, 1, 1, 6, 1, true), up = new T.Vector3(0,1,0);
  const globe = new T.SphereGeometry(1, 6, 4);
  const local = (s,o) => {
    const [x,z] = frame(s).at(o);
    return [x-X,z-Z];
  };
  function ball(p,x,y,z,r,c,opt) {
    const m = mesh(globe,c,opt); m.scale.setScalar(r); m.position.set(x,y,z); p.add(m);
  }
  function bar(p,a,b,r,c,opt) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a));
    const m = mesh(rod,c,opt); m.scale.set(r,v.length(),r);
    m.position.set(...a).addScaledVector(v,.5);
    m.quaternion.setFromUnitVectors(up,v.normalize()); p.add(m);
  }
  // Check side streets as well as the main carriageway before adding obstacles.
  const roads = kit.roads.filter(([type])=>!['footway','path','steps','pedestrian'].includes(type));
  function free(x,z,gap) {
    return roads.every(([,w,p])=>{
      for (let i=2;i<p.length;i+=2) {
        const a=p[i-2], b=p[i-1], dx=p[i]-a, dz=p[i+1]-b;
        const t=min(1,max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));
        if (hypot(x-a-t*dx,z-b-t*dz)<w/2+gap) return false;
      }
      return true;
    });
  }
  // The concrete coping rests on a tapered apron. Keep each bay tangent to
  // the bend and follow the actual terrain at its ends.
  const rock = kit.small ? new T.OctahedronGeometry(1) : new T.IcosahedronGeometry(1);
  function bay(s,t,metal) {
    const offset = s<280 ? 9.2 : 10.35;
    const [x,z]=local(s,offset), [a,b]=local(t,offset);
    if (!free(x,z,.6)||!free(a,b,.6)||!free((x+a)/2,(z+b)/2,.65)) return;
    const y=land(x,z)+.18, y2=land(a,b)+.18, len=hypot(a-x,b-z);
    const g=grp(root,x,y,z,Math.atan2(z-b,a-x));
    const dy=y2-y;
    if(metal) {
      for(const h of [.12,.94]) bar(g,[0,h,0],[len,h+dy,0],.044,iron);
      const n=Math.ceil(len/.24);
      for(let j=0;j<n;j++) {
        const u=j/n;
        box(g,j ? .042 : .11,j ? .81 : 1,.055,u*len,u*dy+(j ? .12 : 0),0,iron,j?fine:undefined);
      }
    } else {
      const slab = (w,h,d,base,color) => {
        const item=box(g,w,h,d,len/2,base,0,color);
        const pos=item.geometry.attributes.position;
        for(let i=0;i<pos.count;i++) pos.setY(i,pos.getY(i)+dy*(.5+pos.getX(i)/w));
        item.geometry.computeVertexNormals();
      };
      slab(len+.08,2.15,.55,-1.35,'#b8b8ae');
      slab(len+.095,.12,.68,.80,'#858988');
      if(Math.floor(s/5)%4===0) box(g,.53,1.65,.78,0,-.65,0,'#835948');
      for(let j=1;j<6;j++) face(g,.045,.16,len*j/6,.61+j*dy/6,-.287,PI,'#73766b',fine);
    }
    // Granite below the coping, down the seaward slope only.
    if (s>790 && s<2210) for (let j=0;j<3;j++) {
      const [rx,rz]=local(s+j*1.6,12.4+1.9*R());
      const ry=land(rx,rz);
      if (ry>y-.7) continue;
      const m=mesh(rock,j===0?'#746c62':'#5a5954',fine);
      m.position.set(rx,ry,rz); m.scale.set(.9+R(),.6+R()*.45,1+R());
      m.rotation.set(.23*R(),R()*3,.38*R()); root.add(m);
    }
    const u=(b-z)/len*.28,v=(x-a)/len*.28;
    kit.wall([x+u,z+v,a+u,b+v,a-u,b-v,x-u,z-v]);
  }
  for(const [a,b] of site.walls) {
    const n=Math.ceil((b-a)/5);
    for(let i=0;i<n;i++) bay(a+(b-a)*i/n,a+(b-a)*(i+1)/n,a>=2118);
    for(let s=a+19;s<b-6;s+=46) {
      const [x,z]=local(s,s<280?8:9.27);
      if(!free(x,z,1.1)) continue;
      const g=grp(root,x,land(x,z),z,frame(s).angle);
      box(g,1.9,.105,.52,0,.56,0,'#b59478');
      for(const u of [-.68,.68]) box(g,.18,.68,.44,u,-.12,0,'#8e8175');
      post(x,z,.44);
    }
  }
  // Hàng rào hướng biển và tường trắng phía núi, s2260.
  if (site.start===2220) {
    for(let s=2260;s<2295;s+=5) bay(s,s+5,true);
    for(let s=2262;s<2286;s+=3) {
      const [x,z]=local(s,-9.8), [u,v]=local(s+3,-9.8);
      if(!free(x,z,1)||!free(u,v,1)) continue;
      const g=grp(root,x,land(x,z),z,Math.atan2(z-v,u-x)), len=hypot(u-x,v-z);
      box(g,len+.03,3.1,.24,len/2,-.6,0,'#f4f4ee');
      box(g,len+.05,.14,.34,len/2,2.5,0,'#e3e4df');
      kit.wall([x,z,u,v,u+.16,v-.2,x+.16,z-.2]);
    }
  }
  // 1683863162500640, 640801878922001, 1701237067453349. Breaks leave gates and temple models clear.
  const spans = [[1064,1152,2.2],[1276,1289,3],[1396,1458,2.7],[1469,1511,2.1],
    [1533,1559,1.8],[1916,1974,2.6],[2181,2198,2.3],[2325,2334,2.2]];
  let stone;
  for (const [start,end,h] of spans) {
    const a=max(site.start,start), b=min(site.end,end);
    if (b<=a) continue;
    stone ??= kit.paint(192,144,g=>{
      g.fillStyle='#b5b4a7'; g.fillRect(0,0,192,144);
      for (let j=0;j<12;j++) for(let i=-j%2*10;i<192;) {
        const w=11+Math.floor(R()*16), v=86+Math.floor(R()*45);
        g.fillStyle='rgb('+v+','+(v+1)+','+(v-5)+')';
        g.fillRect(i,12*j,w-1,11); i+=w;
      }
    });
    const n=Math.ceil((b-a)/4.5);
    for(let j=0;j<n;j++) {
      const [x,z]=local(a+(b-a)*j/n,-9.95), [u,v]=local(a+(b-a)*(j+1)/n,-9.95);
      const len=hypot(u-x,v-z), y=land(x,z), dy=land(u,v)-y;
      if(!free(x,z,1.5)||!free(u,v,1.5)) continue;
      const g=grp(root,x,y,z,Math.atan2(z-v,u-x));
      const slope=m=>{
        const p=m.geometry.attributes.position;
        for(let i=0;i<p.count;i++) p.setY(i,p.getY(i)+dy*(.5+p.getX(i)/len));
      };
      slope(box(g,len+.03,h+1.3,.34,len/2,-1.3,0,'#767570'));
      slope(face(g,len,h+.6,len/2,h/2-.3,.18,0,'#ffffff',{cell:stone}));
      for(const top of [h,h+.76]) slope(box(g,len+.03,.14,.39,len/2,top,0,'#d3cfc0'));
      for(let i=0;i<11;i++) {
        const x=len*i/11, base=h+dy*i/11;
        if(i && kit.small) face(g,.13,.8,x,base+.4,.08,0,'#bab9b0');
        else box(g,i ? .105 : .27,.8,i ? .15 : .29,x,base,0,'#bab9b0');
      }
      const dx=.18*(v-z)/len,dz=.18*(x-u)/len;
      kit.wall([x+dx,z+dz,u+dx,v+dz,u-dx,v-dz,x-dx,z-dz]);
    }
  }
  // Đáy cột nằm dưới nền, đáy đế bị che. Giữ nắp trên.
  function pole(g,r0,r1,h,y,c,n) {
    const geo=new T.CylinderGeometry(r1,r0,h,kit.small?5:n);
    geo.setIndex(Array.from(geo.index.array.subarray(0,geo.groups[2].start)));
    geo.clearGroups();
    const m=mesh(geo,c);
    m.position.y=y+h/2;
    g.add(m);
  }
  function lamp(s,o,vintage) {
    const [x,z]=local(s,o);
    if(!free(x,z,.56)) return;
    const y=land(x,z), g=grp(root,x,y,z,frame(s).angle);
    const c = vintage ? iron : s<2800 ? '#44535a' : '#909897';
    const height=vintage?4.6:8.7;
    pole(g,.115,.069,height+.32,-.2,c,7);
    pole(g,.26,.14,.93,.05,c,8);
    post(x,z,.21);
    if(vintage) {
      // The two side globes must read separately along the road.
      g.rotation.y += PI/2;
      if(!kit.small) for(const h of [.28,.87,3.68]) cyl(g,.17,.17,.06,0,h,0,gold,fine,8);
      for(const side of [-1,1]) {
        bar(g,[0,3.65,0],[side*.58,4.06,0],.047,c);
        bar(g,[side*.58,4.06,0],[side*.58,4.36,0],.055,c);
        ball(g,side*.58,4.49,0,.24,milk,light);
      }
      ball(g,0,4.88,0,.24,milk,light);
      kit.lamp?.(x,y+4.6,z,5.8,true);
    } else {
      const side=-Math.sign(o), span=2.2*side;
      bar(g,[0,8,0],[0,8.6,span],.051,c);
      bar(g,[0,8.62,0],[0,8.6,span],.03,c);
      box(g,.29,.11,1.12,0,8.43,span*.79,'#ffe3a6',light);
      if(s<2800) {
        bar(g,[0,8,0],[0,8.38,-side],.044,c);
        for(let i=1;i<5;i++) bar(g,[0,8+.12*i,i*span/5],[0,8.6,i*span/5],.02,c,fine);
      }
      if(Math.floor(s/36)%3===0) {
        box(g,.04,1.96,.68,0,3.6,side*.5,'#bd3730');
        bar(g,[0,5.6,0],[0,5.6,side*.88],.022,iron);
      }
      kit.lamp?.(x+1.8*side*sin(frame(s).angle),y+8.4,z+1.8*side*cos(frame(s).angle),8,true);
    }
  }
  for(let s=18;s<3710;s+=36) {
    if(s<site.start||s>=site.end) continue;
    if(site.walls.some(([a,b])=>s>=a&&s<b)) lamp(s,s<280?7:8.34,true);
    if(s>=530 && (s<1691||s>1780&&s<2201||s>2230&&s<2781||s>2820&&s<3641)) lamp(s+9,-8.15,false);
    if(s>=2800) lamp(s,8.2,false);
  }
  // Avenue of date palms outside the resort. One alpha-cut frond is used
  // with many different inclinations, so the fan has depth from the road.
  if(site.start===2220) {
    const frond=kit.paint(256,112,(g,w,h)=>{
      g.lineCap='round';
      g.strokeStyle='#a69d54'; g.lineWidth=3; g.beginPath(); g.moveTo(2,h/2); g.lineTo(w-3,h/2); g.stroke();
      for(const side of [-1,1]) for(let i=0;i<60;i++) {
        const t=i/60,x=17+t*220,y=side*(.5+.5*sin(t*PI))*(38+12*R());
        g.strokeStyle=['#546826','#779043','#72833c','#364d2b'][Math.floor(R()*4)];
        g.lineWidth=4; g.beginPath();g.moveTo(x,h/2);
        g.quadraticCurveTo(x+12,h/2+y*.83,min(w-2,x+40-26*t),h/2+y);
        g.stroke();
      }
    });
    const leaf=new T.PlaneGeometry(1,1,kit.small?2:3,1).translate(.5,0,0).rotateX(-PI/2);
    const pos=leaf.attributes.position;
    for(let j=0;j<pos.count;j++) pos.setY(j,.29*sin(PI*pos.getX(j)));
    leaf.computeVertexNormals();
    const leaves=kit.small?18:24;
    for(const side of [1,-1]) for(let s=side>0?2390:2444;s<(side>0?2570:2532);s+=7.5) {
      const [x,z]=local(s,side*9.2);
      if(!free(x,z,1)) continue;
      const y=land(x,z), h=3.8+1.1*R(), g=grp(root,x,y,z,R()*PI);
      pole(g,.31,.24,h,0,'#796750',8); post(x,z,.31);
      const ring=new T.CylinderGeometry(.25,.32,.27,kit.small?5:7,1,true);
      for(let j=0;j<9;j++) {
        const m=mesh(ring,'#76563a',fine);
        m.position.y=h-.3*j+.135; g.add(m);
      }
      for(let j=0;j<leaves;j++) {
        const m=mesh(leaf,'#ffffff',{kind:'cut',cell:frond});
        m.scale.set(2.8+R(),3,1.32); m.rotation.set(0,j*2.4,-.88+1.84*j/(leaves-1),'YZX');
        m.position.set(0,h+j*.025,0); g.add(m);
      }
    }
  }
  const board=(p,text,w,h,y,z,bg,fg)=>face(p,w,h,0,y,z,0,'#ffffff',{
    cell:kit.sign(text,{w:512,h:96,bg,fg}),glow:.62
  });
  // 1701237067453349, 1208990137496921: biển xanh hai dòng ở cổng, dưới chữ trên mái.
  if(site.start===2220) {
    const [x,z]=local(2314,-9.6), g=grp(root,x,land(x,z),z,frame(2314).angle-1.34);
    const blue='#497da6', red='#792d35';
    box(g,.09,3.3,.09,0,0,0,iron);
    post(x,z,.1);
    box(g,2.28,1.08,.1,0,2.35,0,blue);
    for(const [text,w,y] of [['NHÀ KHÁCH',1.7,3.14],['HƯƠNG PHONG',2.16,2.65]])
      face(g,w,.43,0,y,.06,0,'#ffffff',{cell:kit.sign(text,{w:320,h:68,bg:blue,fg:red})});
  }
  if(site.start===690) {
    const [x,z]=local(1248,-9.9), g=grp(root,x,land(x,z),z,frame(1248).angle+.6);
    for(const dx of [-1.45,1.45]) cyl(g,.058,.058,2.6,dx,0,0,iron);
    box(g,3.6,1.32,.12,0,1.3,0,'#9f3328');
    board(g,'Ô CẤP',3.56,.97,1.79,.07,'#a52322','#ffde5b');
    board(g,'NHÀ HÀNG',2.3,.32,2.42,.07,'#a52322','#fffef4');
  }
  for(const {s,w,h,d,title,wall,edge,trim} of site.houses) {
    const [x,z]=local(s,edge), f=frame(s);
    const levels=[-w/2,0,w/2].map(u=>{const [a,b]=f.at(edge,u);return land(a-X,b-Z);});
    const g=grp(root,x,max(...levels),z,f.angle);
    const ivory='#fff9ec', glass={kind:'gloss',glow:.07};
    const tower=s===99, arcade=s===2402;
    const base=4.3, n=max(1,Math.round((h-base)/3.25)), step=(h-base)/n;
    const columns=Math.round(w/(tower?2.5:3.6)), span=w/columns;
    box(g,w,h+7,d,0,-7,-d/2,wall);
    box(g,w+.4,.26,d+.42,0,h,-d/2,ivory);
    for(let k=0;k<n;k++) {
      const y=base+k*step;
      box(g,w+.24,.18,d+.82,0,y,-d/2+.32,ivory);
      if(tower) {
        for(const side of [-1,1]) box(g,.08,step*.68,d,side*(w/2+.028),y+.48,-d/2,trim,glass);
      }
      for(let j=0;j<columns;j++) {
        const u=(j+.5)*span-w/2;
        const lit=R()<.24;
        face(g,span*(tower ? .992 : .78),step*.67,u,y+step*.5,.04,0,lit?'#998572':trim,
          lit?{kind:'gloss',glow:.69}:glass);
        box(g,.066,step*.67,.06,u,y+step*.165,.069,ivory,fine);
        if(!tower) {
          box(g,span,.78,.07,u,y+.18,.6,'#697979',glass);
          box(g,span,.065,.11,u,y+.95,.6,ivory);
        }
      }
    }
    for(let j=0;j<columns;j++) {
      const u=(j+.5)*span-w/2;
      face(g,span-.1,3,u,1.81,.03,0,j%2?'#28515d':'#254254',glass);
      box(g,.18,base,.45,u-span/2,0,.18,ivory);
      if(arcade) {
        for(let k=0;k<10;k++) {
          const a=k*PI/10,b=(k+1)*PI/10, p=t=>[u+span*.5*cos(t),2.1+1.42*sin(t),.41];
          bar(g,p(a),p(b),.17,ivory);
        }
      }
    }
    box(g,w,.21,1.75,0,3.52,.83,trim);
    if(title) {
      box(g,w,1.24,.2,0,3.18,1.6,trim);
      board(g,title,min(w-.3,13),1.2,3.8,1.715,trim,ivory);
    }
    if(tower) {
      box(g,11,2.24,.24,0,h+.08,-.2,trim);
      board(g,title,10.9,2.13,h+1.2,-.058,trim,ivory);
    }
    for(let j=0;j<columns;j++) box(g,.65,.04,.18,(j+.5)*span-w/2,3.43,1,milk,light);
  }
  return root;
}
