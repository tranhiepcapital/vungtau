import { route } from './route.js';
const {hypot, atan2} = Math;
const line = [0];
for(let i=1;i<route.length;i++) line.push(line.at(-1)+hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]));
export const length=line.at(-1);
export function along(s,offset=0) {
  const i=line.findIndex((k,i)=>i && k>=s);
  const [a,b]=route[i-1], [x,z]=route[i], l=line[i]-line[i-1];
  const dx=(x-a)/l, dz=(z-b)/l;
  return [a+dx*(s-line[i-1])+dz*offset, b+dz*(s-line[i-1])-dx*offset,atan2(-dz,dx)];
}
const lot=(s,side,w,d,h)=>{
  const [x,z,yaw]=along(s,side*(11+d/2)), turn=yaw+(side<0 ? Math.PI : 0);
  const c=Math.cos(turn),t=Math.sin(turn);
  const ring=[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([a,b])=>[x+a*c*w/2+b*t*d/2,z-a*t*w/2+b*c*d/2]);
  return {x,z,turn,w,d,h,ring,wall:'#eee8db',roof:'#b6ac97'};
};
export const lots=[lot(760,1,27,13,7.5),lot(946,-1,16,12,4)];
const ribbon=(a,b,d,e)=>{
  const p=[];
  for(let i=a;i<=b;i+=4) p.push(i);
  return [...p.flatMap(i=>along(i,d).slice(0,2)),...p.reverse().flatMap(i=>along(i,e).slice(0,2))];
};
export default {
  name:'Bãi Dâu',at:[-2523,-3688],r:765,up:11,look:3,off:[-99,48,147],
  ride:along(924).slice(0,2),chunk:220,houses:lots,
  clear:[ribbon(904,1304,7,14),ribbon(742,778,7,24),ribbon(936,956,-8,-23)],
};
