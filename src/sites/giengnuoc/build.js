// Seen: CỬA HÀNG TỨ HẢI, peach walls with brick bands, three upper storeys,
// barred windows, interrupted railings, striped awnings, hardware and street plates.
// Estimated heights, rear wing, roof depth and stock. Illegible address and numbers left out.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T=tools(kit,kit.site.turn), {box,panel,at,quad}=T;
  const cream='#ffe2b7', rail='#dddcd4', white='#ffffff', fine={fine:true};
  const brick=kit.paint(128,96,g=>{
    g.fillStyle='#b18c72'; g.fillRect(-2,-2,132,100);
    g.fillStyle='#eed5b5';
    for(let i=0;i<6;i++) for(let j=-1;j<4;j++) g.fillRect(j*32+16*(i%2),16*i,31,15);
  });
  const cloth=kit.paint(128,64,g=>{
    g.fillStyle='#f6f6e8'; g.fillRect(-2,-2,132,68);
    g.fillStyle='#6884aa';
    for(let i=0;i<8;i++) g.fillRect(i*16,0,8,64);
  });
  const sign=kit.paint(512,440,g=>{
    g.fillStyle='#fffefa';g.fillRect(-2,-2,516,444); g.textAlign='center';
    const line=(s,y,n,c)=>{g.fillStyle=c;g.font='bold '+n+'px Georgia,serif';g.fillText(s,256,y,494);};
    line('CỬA HÀNG',102,79,'#d3a21c');line('TỨ HẢI',251,137,'#b5564c');
    line('ĐIỆN, ĐIỆN GIA DỤNG, PHỤ KIỆN NƯỚC,',305,30,'#213b70');
    line('KHÓA, ĐỒNG HỒ, DỤNG CỤ CẦM TAY',348,30,'#213b70');
    g.fillStyle='#16367d';g.fillRect(0,372,512,68);
  });
  box(5.25,13.8,-1,14.6,-9.5,-5,cream);
  // 1088987266445361: mái ngang, hai góc ban công lượn về phía hông.
  const curve=(r,side)=>Array.from({length:7},(_,i)=>{
    const a=i*Math.PI/12;
    return [side*(3.6+r*Math.sin(a)),-1.65+r*Math.cos(a)];
  });
  const lip=r=>[...curve(r,-1).reverse(),...curve(r,1),[3.6+r,-4],[-3.6-r,-4]];
  const body=[...curve(1.65,-1).reverse(),...curve(1.65,1),[5.25,-9.5],[-5.25,-9.5]];
  T.plan(body.map(([x,z])=>[x,z>-9.5?z-.92:z]),-1,14.6,cream);
  T.plan(body,13.4,14.58,cream);
  T.plan(lip(1.94),14.51,14.85,cream);
  const leaves=T.pic.leaves([86,122,48],260,'#c98a4a');
  for(const l of [5.35,9.55]) {
    for(const x of [l+.1,l+4.1]) box(x-.13,x+.13,3.4,14.4,-4.95,-3.9,'#d8b48c');
    for(const y of [3.6,7.2,10.8]) {
      panel(l+.3,l+3.9,y,y+3,-4.95,'#5d4a40'); panel(l+1.2,l+3,y+.2,y+2.4,-4.9,'#39302d',{kind:'gloss',glow:.18});
      box(l,l+4.2,y-.25,y+.12,-5.05,-3.6,cream); box(l,l+4.2,y+.12,y+.6,-3.75,-3.6,cream);
      box(l,l+4.2,y+.95,y+1.03,-3.7,-3.62,rail); for(let k=0;k<9;k++) box(l+.3+k*.45,l+.36+k*.45,y+.6,y+1,-3.69,-3.63,rail,fine);
      if(y>7) for(let k=0;k<4;k++) T.crown(l+.6+k,y+1,-3.6,.6,.5,.4,9,.6,leaves,white,fine);
    }
    box(l+.2,l+4,-.3,2.9,-5.05,-4.9,'#3e3833',{glow:.2}); quad([l,2.6,-2.6],[l+4.2,2.6,-2.6],[l+4.2,3.2,-4.9],[l,3.2,-4.9],l<6?'#5f8d80':'#c9c6ba',{kind:'cut'});
  }
  for(const y of [3.6,7,10.4,13.5]){
    T.plan(lip(2.1),y-.25,y+.1,cream);
    if(y<13) for(const side of [-1,1]){
      const pts=curve(2.04,side);
      for(let i=1;i<pts.length;i++){
        const [x,z]=pts[i-1],[u,v]=pts[i];
        for(const h of [.43,.84]) T.beam([x,y+h,z],[u,y+h,v],.055,.055,rail,fine);
      }
    }
  }
  const face=(front=false)=>{
    const left=front?-3.6:-4.75, right=front?3.6:3.1, edge=front ? .4 : .1;
    box(-5.2,5.2,-.3,3.7,-1.1,-.85,'#433733',{glow:.19});
    for(const x of (front?[-4.6,0,4.6]:[-4.6,0,3])) box(x-.17,x+.17,-.5,13.6,-1.2,-.35,cream);
    for(const y of [3.6,7,10.4,13.5]){
      if(!front) box(-4.75,3.1,y-.24,y+.12,-1.05,.19,cream);
      panel(left,right,y-.21,y+.04,front ? .46:.2,'#c49183',{cell:brick,su:1.75});
    }
    for(const x of [-2.35,2.35]){
      for(const y of [3.75,7.15,10.55]){
        box(x-1.16,x+1.16,y+.64,y+2.44,-.95,-.73,'#535c5c',{kind:'gloss',glow:.22});
        for(let k=-7;k<=7;k++) box(x+k*.15-.016,x+k*.15+.016,y+.65,y+2.45,-.73,-.65,rail,fine);
        for(let k=0;k<=5;k++) box(x-1.15,x+1.15,y+.67+k*.35,y+.71+k*.35,-.7,-.65,rail,fine);
        for(let k=0;k<4;k++) box(Math.max(x-2,left),Math.min(x+2,right),y+.32+.2*k,y+.35+.2*k,edge-.04,edge,rail);
        for(let k=-2;k<=2;k++) if(x+k>left&&x+k<right) box(x+k-.023,x+k+.023,y,y+.95,edge-.05,edge+.02,rail);
      }
      quad([x-2.24,2.72,1.7],[x+2.24,2.72,1.7],[x+2.24,3.4,0],[x-2.24,3.4,0],white,{cell:cloth,kind:'cut',su:1.55});
      panel(x-2.24,x+2.24,2.51,2.73,1.7,white,{cell:cloth,su:1.55});
      for(let i=0;i<6;i++) {
        const a=x-1.9+i*.67;
        box(a,a+.44,.0,.3+(i*5%4)*.17,-.7,-.2+(i%2)*.3,['#3b5c94','#d9dad4','#a8483e','#7f8a72','#cbb98f','#5b5f63'][i],fine);
      }
    }
    for(const x of (front?[-4.3,0,4.3]:[-4.6,0,3])) box(x-.51,x+.51,3.7,7,-.95,.13,white,{cell:brick});
  };
  // 1088987266445361: wrap the projecting balcony lips and cloth around the corner.
  const arc = (i, r, y) => [-5.25 - r*Math.sin(i*Math.PI/12), y, r*Math.cos(i*Math.PI/12)];
  for(let i=0;i<6;i++) {
    const band=(r,y,h,col,opt)=>quad(arc(i+1,r,y),arc(i,r,y),arc(i,r,y+h),arc(i+1,r,y+h),col,opt);
    quad(arc(i+1,1.7,2.72),arc(i,1.7,2.72),arc(i,.01,3.4),arc(i+1,.01,3.4),white,{cell:cloth,kind:'cut'});
    band(1.7,2.51,.22,white,{cell:cloth});
  }
  face(true);
  at(-5.25,0,-4.75,-Math.PI/2,()=>{
    face();
    panel(-4.7,-.12,2.47,2.86,1.72,white,{cell:kit.sign('CỬA HÀNG TỨ HẢI',{fg:'#ac433a',bg:white})});
  });
  box(-2.15,.91,6.61,9.37,.45,.57,'#dedbcd');
  panel(-2.15,.91,6.61,9.37,.58,white,{cell:sign,glow:.39});
  T.cyl(-6,-.35,3.4,1.1,.05,.05,8,'#3f9259'); T.post(-6,1.1,.12);
  for(const [a,s,y] of [[0,'NGUYỄN AN NINH',2.94],[-Math.PI/2,'PHẠM HỒNG THÁI',2.5]])
    at(-6,y,1.1,a,()=>{
      box(0,1.36,0,.43,-.04,.04,'#203e91');
      panel(.01,1.35,.01,.42,.05,white,{cell:kit.sign(['ĐƯỜNG',s],{bg:'#183987',h:166}),glow:.28});
    });
  return T.root;
};
