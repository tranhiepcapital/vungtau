import { street } from './streetfront.js';

export function along(kit, draw) {
  const T = street(kit);
  for (const [type,p,q] of kit.site.lines) {
    const y = T.land(...T.local([(p[0]+q[0])/2,(p[1]+q[1])/2]));
    T.on(p,q,(l,r)=>draw(T,type,l,r),y);
  }
  for(const {ring,h,roof} of kit.site.houses){
    const p=[];
    for(let i=0;i<ring.length;i+=2) p.push(T.local(ring.slice(i,i+2)));
    const y=h+T.land(...p[0]), vertices=p.map(([x,z])=>T.V(x,y,z));
    for(let i=2;i<p.length;i++) T.tris([vertices[0],vertices[i],vertices[i-1]],roof);
  }
  return T.root;
}

export function gate(T,l,r) {
  T.box(l,r,-.5,2.8,-.25,0,'#50392c');
  T.panel(l,r,0,2.8,.02,'#ffffff',{cell:T.slats('#714e36','#302821',7),su:1.4,sv:2.8});
  for (const x of [l,0,r]) T.box(x-.09,x+.09,-.4,2.95,-.3,.08,'#39332c');
  T.stop(l,-.25,r,-.25,r,.08,l,.08);
}
