// 1680288576164070, 900537908875935, 1115439889917459, 554377250784454
// and 1307630907264293. The Palm Villa, Hương Biển, painted walls, steel
// rails and lamps. Estimated shop depths, alignment, interiors and spacing.
import { tools } from '../nhathovungtau/build.js';
import { along, length, lots } from './plan.js';

export default function build(kit) {
  const T=tools(kit),{at,box,beam,cyl,ball,quad,land}=T;
  const [X,Z]=kit.site.at;
  const point=(s,d)=>{
    const [x,z,t]=along(s,d);
    return [x-X,land(x-X,z-Z),z-Z,t];
  };
  const white='#f7f3e6', dark='#26434b', metal='#6c8583';
  const rail=(p,q,h,w,c)=>beam([p[0],p[1]+h,p[2]],[q[0],q[1]+h,q[2]],w,w,c);
  // Open waterfront railing and paved strip.
  let last;
  for(let s=908;s<length;s+=2.4) {
    const p=point(s,10.2), q=point(s,7.1);
    if(last){
      const [a,b]=last;
      const v=r=>[r[0],r[1]+.17,r[2]];
      quad(v(a),v(b),v(q),v(p),'#d3caba',{kind:'cut'});
      rail(a,p,.18,.32,'#c9c1aa');
      rail(a,p,.65,.055,dark); rail(a,p,1.13,.072,dark);
      rail(b,q,.17,.13,'#e8e0c7');
    }
    cyl(p[0],p[1]-.24,p[1]+1.24,p[2],.066,.066,6,dark);
    last=[p,q];
  }
  // Steel lanterns along the seaward edge, with gaps at the access lanes.
  for(let s=8;s<length;s+=37){
    if(s>733&&s<789)continue;
    const [x,y,z,t]=point(s,8.3);
    const close=kit.roads?.some(([,w,path])=>{
      for(let i=2;i<path.length;i+=2){
        const a=path[i-2],b=path[i-1],dx=path[i]-a,dz=path[i+1]-b;
        const u=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));
        if(Math.hypot(a+u*dx-x,b+u*dz-z)<w/2+.55)return true;
      }
      return false;
    });
    if(close)continue;
    at(x,y,z,t,()=>{
      cyl(0,-.4,7.3,0,.103,.064,8,metal);
      cyl(0,0,.6,0,.19,.16,8,dark);
      beam([0,7.3,0],[0,8.2,1.1],.11,.11,metal);
      beam([0,8.2,1.1],[0,8.6,2.3],.1,.1,metal);
      box(-.19,.19,8.49,8.65,1.97,2.78,dark);
      box(-.16,.16,8.45,8.49,2,2.75,'#ffe7bf',{glow:1});
    });
    kit.post(x,z,.16);
    kit.lamp?.(x+Math.sin(t)*2.4,y+8.45,z+Math.cos(t)*2.4,7,true);
  }
  function sign(text,w,y,z,bg,fg) {
    const cell=kit.sign(text,{bg,fg,w:640,h:86});
    quad([-w/2,y,z],[w/2,y,z],[w/2,y+1.15,z],[-w/2,y+1.15,z],white,{cell,glow:.58});
  }
  for(const [i,{x,z,w,d,h,turn}] of lots.entries()){
    at(x-X,land(x-X,z-Z),z-Z,turn,()=>{
      const b=w/2, f=d/2;
      box(-b,b,-3,h,-f,f-4,'#dddcd3');
      box(-b,b,-1,.19,-f,f+1,'#bcad99');
      box(-b,b,.2,3.45,f-4,f-3.95,'#2d3437',{glow:.11});
      for(let j=0;j<=4;j++){
        const a=(w-.45)*(j/4-.5);
        box(a-.22,a+.22,0,3.7,f-.53,f,i?'#965846':'#515554');
      }
      if(i===0){
        box(-b,b,3.45,3.95,-f,f+.4,white);
        box(-b,b,4,7,-f,f-1.3,'#edf0ea');
        for(let j=0;j<9;j++){
          const a=-12+j*3;
          box(a-1.37,a+1.37,4.2,6.85,f-1.32,f-1.2,'#49575d',{kind:'gloss',glow:.35});
          box(a-.08,a+.08,4,7,f-1.15,f-.95,white);
        }
        box(-b,b,7,7.55,-f,f-.45,white);
        box(-b,b,3.55,4.65,f,f+.45,white);
        sign('THE PALM VILLA',10,3.54,f+.49,white,'#554532');
      }else{
        box(-b,b,3.5,4.8,-f,f+.3,'#9f4645');
        sign('HƯƠNG BIỂN',10,3.58,f+.34,'#a13e3e',white);
        for(let j=-6;j<=6;j+=3){
          cyl(j,.22,1,f-2,.09,.09,6,metal);
          cyl(j,1,1.1,f-2,.68,.68,10,'#f3d7a3');
          for(const k of [-1,1])box(j+k-.22,j+k+.22,.18,.57,f-2.2,f-1.8,'#2256b2');
        }
      }
    });
  }
  return T.root;
}
