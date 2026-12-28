// Yellow plaster, arch profile and white/red coping:
// Aerial views of the paths, grassy point and two ruined buildings:
// Cliff and shoreline follow OSM ways 305605428 and 269739594. The precise
// position of the gate at the steps, colours, masonry and heights are estimates.
import { cliff, coast } from './shore.js';

export default function build(kit) {
  const { THREE: T, mesh, site: { at: [X,Z] }, land, random: rand, paint } = kit;
  const { sin, cos, PI, hypot, max, ceil, floor } = Math;
  const root = new T.Group();
  root.position.set(-X,0,-Z);
  const ground = (x,z) => land(x-X,z-Z);
  const cube = new T.BoxGeometry(), stone = new T.IcosahedronGeometry(1);
  function place(parent,g,col,x,y,z,w,h,d,opts) {
    const m = mesh(g,col,opts);
    m.position.set(x,y,z); m.scale.set(w,h,d); parent.add(m);
    return m;
  }
  const box = (p,c,x,y,z,w,h,d,o) => place(p,cube,c,x,y,z,w,h,d,o);
  function frame(x,z,a) {
    const g = new T.Group();
    g.position.set(x,ground(x,z),z); g.rotation.y = a; root.add(g);
    const world = (u,v) => [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)];
    const wall = (u,v,w,d) => kit.wall([[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([i,j]) => {
      const [px,pz] = world(u+i*w/2,v+j*d/2);
      return [px-X,pz-Z];
    }));
    return { g, world, wall };
  }
  // Layers of paint worn down by salt spray. All the textures are drawn here.
  function plaster(base, worn, marks) {
    const cell = paint(512,384,(c,w,h) => {
      c.fillStyle = base; c.fillRect(-2,-2,w+4,h+4);
      for (let i=0;i<2650;i++) {
        const x=rand()*w, y=rand()*h, k=rand()**5;
        c.globalAlpha=.03+rand()*.14;
        c.fillStyle=rand()<.48?'#524035':'#fffae7';
        c.fillRect(x,y,1+13*k,1+32*k);
      }
      for(let i=0;i<120;i++) {
        const x=rand()*w, y=rand()<.4?rand()*h:h-rand()**3*40;
        c.fillStyle=worn; c.globalAlpha=.55;
        for(let j=0;j<13;j++) c.fillRect(x+rand()*18,y+rand()*10,rand()*8,rand()*6);
      }
      if(marks) {
        c.strokeStyle='#334039'; c.lineWidth=3; c.globalAlpha=.52;
        for(let j=0;j<5;j++) {
          const x=32+j*37,y=97+rand()*86;
          c.beginPath(); c.moveTo(x,y); c.bezierCurveTo(x+rand()*36,y-135*rand(),x+77,y+127*rand(),x-6,y+3);
          c.quadraticCurveTo(x+74,y-33,x+35,y+46); c.stroke();
        }
      }
    });
    return {cell};
  }
  const Ochre = plaster('#dfac37','#fff4c7',false), mural = plaster('#d5a644','#eedbb5',true);
  const lime = plaster('#bfbaa4','#807563',false), cream='#ece0c8', red='#8e3e28';
  const { g: gate, wall } = frame(X,Z,1.0);
  for (const side of [-1,1]) {
    const x = side*1.29;
    box(gate,'white',x,1.04,0,.58,3.12,.56,Ochre);
    box(gate,cream,side*1.016,1.11,0,.085,2.43,.58);
    for (const y of [.22,1.38,2.55]) {
      box(gate,'#c3943d',x,y,0,.64,.09,.62);
      box(gate,cream,x,y+.06,0,.65,.038,.625);
    }
    box(gate,'white',side*3.77,.74,0,4.4,3.38,.36,mural);
    box(gate,red,side*3.77,2.43,0,4.4,.11,.42);
    box(gate,cream,side*3.77,2.52,0,4.4,.085,.46);
    box(gate,'#b19870',side*3.77,-.03,0,4.4,.48,.45);
    wall(side*3.48,0,5,.54);
  }
  // Curved lintel with a shallow central rise, a white reveal and tiled cap.
  for (let i=0;i<24;i++) {
    const u=(i+.5)/12-1, x=1.61*u, rise=.19*(1+cos(PI*u))*.5;
    for (const [y,h,d,col] of [[2.36,.125,.52,cream],[2.49,.16,.55,'#c59539'],[2.595,.08,.64,red],[2.665,.08,.67,cream]]) {
      box(gate,col,x,y+rise,0,.145,h,d).rotation.z=-.19*PI/3.22*sin(PI*u);
    }
  }
  box(gate,'white',0,.019,-.6,3.5,.34,2.4,lime);
  for(let i=0;i<25;i++) {
    const z=.79+i*.43, [x0,z0]=[X+sin(1)*z,Z+cos(1)*z];
    box(gate,'white',0,ground(x0,z0)-.09,z,2.28,.36,.445,lime);
  }
  // Rubble along the foot of the wall, with a clear passage between the posts.
  for(let j=0;j<180;j++){
    const side=j%2?1:-1, u=side*(1.24+rand()*3.45), v=-.34-rand()**2*.94;
    const h=ground(X+u*cos(1)+v*sin(1),Z-u*sin(1)+v*cos(1));
    const k=.023+.116*rand()**2;
    const fragment=place(gate,stone,['#ab6443','#837368','#b29778','#d7c6ac'][j%4],u,h+.045,v,k*1.6,k*.82,k,{fine:true});
    fragment.rotation.set(rand(),rand()*3,rand());
  }
  // Low terraces north of the gate occupy the former generic hotel footprint.
  const {g: lodge,wall: stop}=frame(117,1561,-.54);
  for(const [x,z,w,d] of [[0,0,18,12],[4,-11,9,10],[-4,10,12,7]]){
    box(lodge,'white',x,1.2,z,w,6,d,lime);
    box(lodge,cream,x,4.2,z,w+.9,.33,d+.9);
    for(const side of [-1,1]) {
      box(lodge,'#ae5839',x,z===0?4.98:4.92,z+side*d/4,w+1,.21,d*.61).rotation.x=side*.32;
      for(let u=-w/2+1.55;u<w/2-.7;u+=2.6){
        box(lodge,'#475956',x+u,2.63,z+side*(d*.5+.02),1.8,1.84,.12);
        box(lodge,cream,x+u,3.61,z+side*(d*.5+.1),2.15,.1,.37);
      }
    }
    stop(x,z,w,d);
  }
  const crag = (x,z,w,h,d,col,base=ground(x,z)) => {
    const m=place(root,stone,col,x,base,z,w,h,d);
    m.rotation.set(rand()*.45-.22,rand()*1.15+.1,rand()*.65-.33);
  };
  function trace(line, step, visit) {
    for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1], dx=line[i][0]-x, dz=line[i][1]-z;
      const n=ceil(hypot(dx,dz)/step);
      for(let k=0;k<n;k++) visit(x+dx*k/n,z+dz*k/n);
    }
  }
  const rock=['#645549','#817160','#493f3a','#726658','#967e68'];
  const tone = list => list[floor(rand()*list.length)];
  for(const line of [coast,cliff]) trace(line,2.1,(x,z)=>{
    const outer=line===coast;
    for(let j=0;j<5;j++){
      const u=x+(rand()-.5)*13,v=z+(rand()-.5)*12;
      const size=(outer?1.6:2.7)*(.24+rand());
      crag(u,v,size*1.4,size*(outer ? .5 : .93),size*.81,tone(rock),ground(u,v)-size*.18);
    }
  });
  // Dirt and scree on the former service track. The DEM is shared with the
  // vehicle physics. Subdivide the ribbons so they follow the 10 m grid.
  const track=paint(256,256,(c,w,h)=>{
    c.fillStyle='#c0a379'; c.fillRect(-2,-2,w+4,h+4);
    for(let i=0;i<1550;i++){
      c.fillStyle=rand()<.5?'#806e54':'#f0d49d'; c.globalAlpha=rand()*.55;
      c.fillRect(rand()*w,rand()*h,1+rand()*5,1+rand()*3);
    }
  });
  function path(line,width){
    const pts=[], P=[], UV=[], I=[];
    trace(line,1.25,(x,z)=>pts.push([x,z]));
    pts.push(line.at(-1));
    for(let i=0;i<pts.length;i++){
      const [x,z]=pts[i], [a,b]=pts[max(0,i-1)], [c,d]=pts[Math.min(i+1,pts.length-1)];
      const n=width/hypot(c-a,d-b);
      for(let j=-1;j<=1;j++){
        const r=j*n*(.53+rand()*.055), u=x+(d-b)*r, v=z-(c-a)*r;
        P.push(u,ground(u,v)+.085,v); UV.push(.5+j*.5,(i%8<4?i%4:4-i%4)/4);
        const k=i*3+j+1;
        if(i && j<1) I.push(k-3,k,k+1,k-3,k+1,k-2);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(P,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));
    g.setIndex(I); g.computeVertexNormals();
    root.add(mesh(g,'#ffffff',{kind:'cut',cell:track}));
  }

  for(const [kind,w,p] of kit.roads) {
    const x=p[0]+X,z=p[1]+Z;
    if(x<35||x>105||z<1570||z>1780||w>4||kind==='steps') continue;
    const line=Array.from({length:p.length/2},(_,i)=>[p[2*i]+X,p[2*i+1]+Z]);
    // Đường dịch vụ nối tới tim Hạ Long. Dừng lớp đất ở mép ngoài vỉa hè.
    if (kind==='service' && hypot(line.at(-1)[0]-130.6,line.at(-1)[1]-1497)<.5) line.pop();
    path(line,w);
  }
  path([[72,1656],[69,1667],[76,1693],[75,1712],[73.6,1731.4]],1.55);
  // Walls of the old lookout. Roofs have fallen in, narrow windows remain.
  function ruin(x,z,w,d,h){
    const {g,wall}=frame(x,z,-.29);
    box(g,'white',0,.01,0,w,.35,d,lime);
    for(const s of [-1,1]){
      box(g,'white',s*w/2,.28,0,.36,1.38,d,lime);
      wall(s*w/2,0,.35,d);
      for(let i=0;i<=6;i++){
        const v=(i/6-.5)*d, height=h*(rand()<.7?1:.56);
        box(g,'white',s*w/2,height/2,v,.46,height,.54,lime);
        if(i<6 && height===h) box(g,'white',s*w/2,h-.19,v+d/12,.5,.4,d/6,lime);
      }
      for(const side of [-1,1]){
        box(g,'white',side*(w/4+.6),h*.38,s*d/2,w*.5-1.2,h*.8,.39,lime);
        wall(side*(w/4+.6),s*d/2,w*.5-1.2,.39);
      }
    }
    box(g,'white',0,h,0,w+.35,.38,d*.4,lime);
  }
  ruin(72.1,1756,13,19.7,4.8);
  ruin(61.4,1779.6,12.4,13.4,2.6);
  // Scrub and windswept low growth leave the centre path open.
  for(let i=0;i<88;i++){
    const z=1598+rand()*156,x=(i%2?39+rand()*4:92+rand()*7);
    if(z>1706&&x<46) continue;
    for(let j=0;j<5;j++){
      const u=x+rand()*4,v=z+rand()*5;
      crag(u,v,1.2,.42+rand()*.51,1.1,tone(['#6a7733','#788447','#496331','#62712e']));
    }
  }
  // A single warm trail light, back from the stone arch. Leave the point dark.
  const lx=84,lz=1579,ly=ground(lx,lz);
  box(root,'#44493c',lx,ly+1.65,lz,.105,3.4,.105);
  box(root,'#ffebbb',lx,ly+3.37,lz,.34,.32,.34,{glow:1});
  box(root,'#485343',lx,ly+3.57,lz,.47,.09,.47);
  kit.lamp?.(lx-X,ly+3.37,lz-Z,5,true);
  kit.post(lx-X,lz-Z,.13);
  return root;
}
