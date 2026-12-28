// 1958823087952275, 1461120827914545, 528051503554510, 8741407472562641, 924041275796252. Biển vàng trên nhà gạch chỉ đọc chắc SAIGON.
// NEW đỏ nằm ở gian thấp trước ngõ. Độ sâu hiên ước theo cửa cuốn.
import { along } from '../tpnorthbuild.js';
export default kit => along(kit,(T,k,l,r)=>{
  const {box,panel}=T, white='#f1f0eb';
  if(k==='hotel'){
    const brick='#77625d';
    box(l,r,-.5,27.6,-.23,0,brick);
    panel(l,r,0,4.1,.04,'#2e2929');
    panel(l+.42,r-.42,4.1,27.6,.05,white,{cell:T.window(brick,{glass:'#495358',frame:'#a99e97',w:.69,h:.68}),su:2.48,sv:3.36});
    for(let y=4;y<27;y+=3.36) box(r-2.4,r,y,y+.19,0,.72,'#737678');
    T.text('SAIGON',-1,4.24,.13,4.6,1.13,'#d7b64f',{on:'#66473d'});
    // Đầu hồi lộ rõ từ phía ngõ.
    T.at(l,0,-6.8,-Math.PI/2,()=>panel(-6.7,6.7,0,27.6,.27,white,{cell:T.window('#6f5b55',{band:'#93857e',glass:'#495358',frame:'#a99e97'}),su:3.35,sv:3.45}));
  } else if(k==='low'){
    T.kerb([[l,0],[r,0]],.34,.85,white,{cell:T.pic.stone([171,162,147])});
    T.stop(l,-.18,r,-.18,r,.18,l,.18);
  } else if(k==='new'){
    T.text('NEW',0,3,.24,r-l,.96,'#bb4252',{on:'#2f3039'});
  } else if(k==='stall'){
    panel(l,r,-.45,3.7,0,'#494842');
    box(l,r,3,3.2,0,.65,'#4c967a');
    for(const x of [l,r]) box(x-.07,x+.07,0,3,0,.12,white);
  } else {
    box(l,r,-.6,4.3,-.38,0,white);
    box(.3,r,4.3,16.5,-.41,0,white);
    box(.3,r,8,16.5,-4.8,-.41,white);
    T.at(.27,0,-2.4,-Math.PI/2,()=>panel(-2.4,2.4,8,16.5,0,white,{cell:T.window('#ecebe6'),su:2.4,sv:2.85}));
    for(const y of [7.5,10.5,13.5,16.5]) box(.3,r,y,y+.18,0,.7,white);
    panel(l,l+5,3,4.26,.08,'#3186b3');
    panel(.3,r,4.3,16.5,.05,white,{cell:T.window('#ececea',{rail:'#bcbcb4'}),su:3.7,sv:3.2});
    panel(l,r,0,3,.06,white,{cell:T.slats('#d9d3bc','#b5ae9e',5)});
    T.text('CHUYÊN HẢI SẢN - CƠM GIA ĐÌNH',2.5,3,.08,r-l-5,1.26,'#f3cf42',{on:'#3186b3'});
    box(l,r,2.72,2.95,0,1.37,'#e3dfd9');
  }
});
