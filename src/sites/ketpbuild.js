import { front } from './front.js';
export function coast(kit) {
  // Gộp kè, nắp tường và biển vào một lưới không đổ bóng ở cả hai mức.
  const T=front(Object.create(kit,{mesh:{value:(g,c,o)=>kit.mesh(g,c,{...o,kind:'cut'})}})), cell=T.pic.stone([166,157,139],28,'#786f62');
  for(const line of kit.site.lines) {
    T.kerb(line,.36,.78,'#ffffff',{cell});
    T.kerb(line,.41,.08,'#b4ab9b',{y:.78,down:0});
    const [[x,z],[u,v]]=line, k=.18/Math.hypot(u-x,v-z), a=(v-z)*k,b=(x-u)*k;
    T.stop(x+a,z+b,u+a,v+b,u-a,v-b,x-a,z-b);
  }
  return T;
}
