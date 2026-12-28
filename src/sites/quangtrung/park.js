// Park plans and fountain position from OSM (see park-plan.js, fountain 221424404).
// Open stone parapet, two-tone paving, leaning coconut palms and carved stone:
// solid granite wall and stone benches near Royal Hotel. The stonework,
// dolphins, plant spacing and beach access points are interpretations.
import { section } from './park-plan.js';

export function park(kit) {
  const { THREE: T, land, mesh, random: rand, site, paint, post, wall } = kit;
  const root = new T.Group(), [X,Z] = site.at, { PI, sin, cos, hypot, ceil } = Math;
  const V = (x,y,z) => new T.Vector3(x,y,z), up = V(0,1,0);
  const point = (x,z,dy=0) => V(x,land(x,z)+dy,z);
  const at = (p,y) => p.clone().addScaledVector(up,y);
  const add = (g, c, p, opts) => {
    const m = mesh(g,c,opts);
    if (p) m.position.copy(p);
    root.add(m);
    return m;
  };
  const cube = new T.BoxGeometry(), stone = new T.IcosahedronGeometry(1), leaf = new T.OctahedronGeometry(1);
  const oval = (g,c,p,x,y,z,opts) => {
    const m = add(g,c,p,opts); m.scale.set(x,y,z); return m;
  };
  const wood = new T.CylinderGeometry(.75,1,1,5,1,true);
  function limb(a,b,r,c,opts) {
    const v = b.clone().sub(a);
    const m = oval(wood,c,a.clone().lerp(b,.5),r,v.length(),r,opts);
    m.quaternion.setFromUnitVectors(up,v.normalize());
  }
  // Box faces in Three order. The curb base is buried and pier ends meet stone.
  function block(faces) {
    const g=new T.BoxGeometry();
    g.setIndex(faces.flatMap(i=>Array.from(g.index.array.slice(i*6,i*6+6))));
    return g;
  }
  const pier=block([0,1,4,5]);
  // Only close the ends at street corners and beach openings.
  const beams = [false,true].map(curb=>[0,1,2,3].map(ends=>
    block([0,1,2,3,4,5].filter(i=>i<2 ? ends & (1<<i) : !curb || i!==3))));
  function bar(g,a,b,h,d,c) {
    const v = b.clone().sub(a), m = oval(g,c,a.clone().lerp(b,.5),v.length()+.04,h,d);
    m.rotation.order = 'YXZ';
    m.rotation.y = Math.atan2(-v.z,v.x);
    m.rotation.z = Math.atan2(v.y,hypot(v.x,v.z));
  }
  // One paving panel spans the path, 14 rows by 8 columns, with fan-shaped grooves.
  const slabs = paint(224,160,(g,w,h) => {
    g.fillStyle = '#a38772'; g.fillRect(-3,-3,w+6,h+6);
    for (let i=0; i<14; i++) for (let j=0; j<8; j++) {
      const x=i*16,y=j*20;
      g.fillStyle = i < 2 || i === 13 ? '#b8a690' : i < 5 || j < 2 ? '#dec28a' : '#c6937f';
      g.fillRect(x,y,15.3,19.3);
      g.strokeStyle = '#553a222f';
      for(let r=4;r<16;r+=4) { g.beginPath(); g.arc(x,y+19,r,-PI/2,0); g.stroke(); }
    }
  });
  const checker = paint(160,96,(g,w,h) => {
    g.fillStyle = '#ac9e92'; g.fillRect(-3,-3,w+6,h+6);
    for(let x=0;x<10;x++) for(let y=0;y<6;y++) {
      g.fillStyle = x%2===0 && y%2===0 ? '#665d5c' : '#e4d7bd';
      g.fillRect(16*x,16*y,15,15);
    }
  });
  const frond = paint(256,96,(g,w,h) => {
    g.fillStyle = '#a1ab52'; g.fillRect(0,h/2-1,w,3);
    for(let i=0;i<57;i++) for(const side of [-1,1]) {
      const x=i*4, l=(.5+.5*sin(i/57*PI))*(27+rand()*19);
      g.fillStyle=['#86a242','#79933c','#648331','#567034'][i%4];
      g.beginPath(); g.moveTo(x,48); g.lineTo(x+7,48); g.lineTo(x+21,l*side+48);
      g.lineTo(x+9,l*side*.7+48); g.fill();
    }
  });
  // Reuse twelve curved leaf strips. The visible leaflets are cut out of the
  // atlas rather than modelled individually on every palm.
  const leaves = Array.from({length:12},(_,i) => {
    const g = new T.PlaneGeometry(1,1,2,1), a=g.attributes.position;
    for(let j=0;j<a.count;j++){
      const t=a.getX(j)+.5, v=a.getY(j);
      a.setXYZ(j,t*(i<9 ? 3.8 : 2.3), (2.9+i*.25)*t-(i<9 ? 4.8 : 2.1)*t*t + v*.4, v*1.55);
    }
    g.computeVertexNormals();
    return g;
  });
  function coconut(p) {
    const h = 6+rand()*7, lean = (rand()-.65)*5;
    const bend = at(p,h*.52); bend.x+=lean*.74;
    const crown = at(p,h); crown.x+=lean; crown.z+=rand()*1.8-.9;
    limb(at(p,-.18),bend,.26,'#8a7762');
    limb(bend,crown,.195,'#968369');
    post(p.x,p.z,.23);
    const spin=rand()*PI, scale=.8+rand()*.45;
    leaves.forEach((g,i)=>{
      const m=add(g,i<5?'#bacb9c':'#eff8d7',crown,{kind:'cut',cell:frond});
      m.rotation.y=spin+i*2.4; m.scale.setScalar(scale);
    });
    oval(leaf,'#666328',crown,.5,.55,.5);
  }
  const globe = new T.SphereGeometry(.225,5,3);
  function lantern(p) {
    limb(p,at(p,3.55),.09,'#305548');
    oval(cube,'#446254',at(p,.27),.31,.56,.31);
    for(const s of [-1,0,1]){
      const q=at(p,s?3.3:3.65); q.z+=s*.53;
      if (s) limb(at(p,2.8),q,.052,'#375b4e');
      add(globe,'#fff4ce',q,{glow:1});
    }
    post(p.x,p.z,.16);
  }
  const marble=['#dad5c4','#c1b8a7','#dac6af','#beaa92'];
  function sculpture(p,i) {
    const c=marble[i%4];
    oval(cube,'#9d9185',at(p,.12),1.8,.34,1.65);
    // Small abstractions of shells, sails and waves, on individual stone plinths.
    for (let k=0;k<3;k++){
      const q=at(p,.82+k*.43); q.x+=sin(i+k)*.24;
      const m=oval(stone,c,q,.74-k*.11,.83,.39+k*.08);
      m.rotation.set(k*.42,i+k*.76,k*.5-.6);
    }
    post(p.x,p.z,.87);
  }

  function panel(a,b,c,d,cell) {
    const g = new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute([a,b,c,d].flatMap(v=>v.toArray()),3));
    g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));
    g.setIndex([0,1,2,0,2,3]); g.computeVertexNormals();
    add(g,'#ffffff',null,{cell});
  }
  // Join straight runs between grade changes. Keep every paving and collision edge.
  function run(pos,first,end,out,y,h,d,c,ends=3) {
    const a=at(pos(first,out),y), b=at(pos(end,out),y);
    for(let j=first+1;j<end;j++){
      const q=pos(j,out), t=(j-first)/(end-first);
      if(at(q,y).distanceTo(a.clone().lerp(b,t))>.035){
        run(pos,first,j,out,y,h,d,c,ends & 2);
        run(pos,j,end,out,y,h,d,c,ends & 1);
        return;
      }
    }
    bar(beams[Number(out!==0)][ends],a,b,h,d,c);
  }
  let dist=0, nextPalm=4, nextLight=12, nextStone=24;
  for(let i=1;i<section.length;i++){
    const a=section[i-1], b=section[i], L=hypot(b.x-a.x,b.z-a.z), count=ceil(L/3.2);
    const quay=i>=24, step=L/count, lerp=(x,y,t)=>x+(y-x)*t;
    function pos(t,out) {
      const w=out===0?0:lerp(a.w,b.w,t)+out;
      return point(lerp(a.x,b.x,t)-X+w*lerp(a.nx,b.nx,t),lerp(a.z,b.z,t)-Z+w*lerp(a.nz,b.nz,t),.13);
    }
    const sample=(j,out)=>pos(j/count,out), first=+[3,9,13,16,19,23,25].includes(i);
    run(sample,0,count,-.01,-.13,.28,.14,'#bda994');
    if(first<count){
      run(sample,first,count,0,.89,.16,.48,'#cbbeaa');
      if(!quay) run(sample,first,count,0,-.14,1.22,.44,'#a2917e');
      else for(let j=first;j<count;){
        const red=j%11===3;
        let end=j+1;
        while(end<count && (end%11===3)===red) end++;
        run(sample,j,end,0,.11,1.45,.46,red?'#985958':'#bea78c',(j===first?2:0)+(end===count?1:0));
        j=end;
      }
    }
    for (let j=0; j<count; j++){
      const t=j/count, u=(j+1)/count;
      const p=pos(t,0), q=pos(u,0), r=pos(t,-.01), s=pos(u,-.01);
      panel(p,r,s,q,quay ? checker : slabs);
      // Breaks in the low masonry open to the beach instead of fencing it in.
      if(j>=first){
        if(quay) {
          if (j%10===4) {
            const seat = at(pos(t,-1.82),.46);
            const yaw = Math.atan2(a.z-b.z,b.x-a.x);
            oval(cube,'#c5b79e',seat,1.96,.13,.58).rotation.y=yaw;
            for(const k of [-.67,.67]) {
              const foot=at(seat,-.26);
              foot.x+=k*cos(yaw); foot.z-=k*sin(yaw);
              oval(cube,'#a0907d',foot,.16,.46,.48).rotation.y=yaw;
              post(foot.x,foot.z,.34);
            }
          }
        } else {
          oval(pier,'#b1a08a',at(p,.63),.34,.43,.34);
        }
        const dx=(q.x-p.x)*.21/step, dz=(q.z-p.z)*.21/step;
        wall([p.x-dz,p.z+dx,q.x-dz,q.z+dx,q.x+dz,q.z-dx,p.x+dz,p.z-dx]);
      }
      if (i<=15 && dist>=nextPalm) {
        coconut(at(pos(t,1.15+rand()*1.1),-.13)); nextPalm=dist+5+rand()*5;
        if(dist+3<nextStone && rand()<.38 && i<14) coconut(at(pos(t,4.2),-.13));
      }
      if(i<=16 && dist>=nextLight && dist+4>=nextPalm) { lantern(at(pos(t,.45),-.13)); nextLight=dist+29; }
      if(i<=14 && dist>=nextStone) {
        const c=at(pos(t,4),-.13);
        sculpture(c,i+j);
        nextStone=dist+27;
      }
      dist+=step;
    }
  }

  // The circular pool at OSM 221424404. Three dolphins rise in a spiral.
  const pool=point(-975.4-X,-870-Z);
  add(new T.CylinderGeometry(4.3,4.5,.9,32),'#baa991',at(pool,.18));
  add(new T.CylinderGeometry(3.96,3.96,.06,32),'#439f9d',at(pool,.63),{kind:'gloss',glow:.18});
  post(pool.x,pool.z,4.28);
  for(let k=0;k<3;k++){
    const angle=k*2*PI/3, blue='#678789';
    const swim=(u,h,d=0)=>{
      const v=at(pool,h);
      v.x+=cos(angle)*u-sin(angle)*d;
      v.z+=sin(angle)*u+cos(angle)*d;
      return v;
    };
    const dolphin = new T.CatmullRomCurve3([swim(.42,.7),swim(.56,1.44),swim(.68,2.3),swim(1.22,3.04),swim(1.88,3.23)]);
    const body = new T.TubeGeometry(dolphin,8,1,5,false);
    const {position}=body.attributes;
    for(let j=0;j<=8;j++){
      const t=j/8, centre=dolphin.getPointAt(t), radius=.088+.29*sin(PI*t*.88)*t**.48;
      for(let l=0;l<=5;l++){
        const n=j*6+l, p=new T.Vector3().fromBufferAttribute(position,n);
        p.lerp(centre,1-radius); position.setXYZ(n,p.x,p.y,p.z);
      }
    }
    body.computeVertexNormals(); add(body,blue);
    oval(stone,blue,swim(1.87,3.22),.25,.26,.25);
    limb(swim(1.92,3.18),swim(2.37,3.12),.105,blue);
    for(const sign of [-1,1]){
      const fin=oval(leaf,blue,swim(.97,2.36,sign*.35),.17,.08,.46);
      fin.rotation.set(sign*.45,-angle,0,'YXZ');
      const tail=oval(leaf,blue,swim(.45,.84,sign*.27),.14,.07,.36);
      tail.rotation.set(sign*.35,-angle,0,'YXZ');
    }
    const jet = new T.QuadraticBezierCurve3(swim(2.32,3.12),swim(3.06,3.1),swim(3.42,.66));
    add(new T.TubeGeometry(jet,6,.027,3,false),'#cceced',null,{glow:.3});
  }
  return root;
}
