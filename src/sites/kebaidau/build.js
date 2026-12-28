// 1952531431914096, 1789654015159282, 530427893300345. Kè đá, bụi cây,
// biển tím sau miệng lối vào. Không suy thêm chữ bị khuất.
import { coast } from '../ketpbuild.js';
export default kit=>{
  const T=coast(kit);
  const x=-2955-kit.site.at[0], z=-4853-kit.site.at[1];
  T.at(x,T.land(x,z),z,2.13,()=>{
    for(const x of [-3,3]) T.box(x-.07,x+.07,-.3,3.3,-.1,.1,'#acaba4');
    T.sign('SAIGON',-3.4,3.4,2.38,1.05,.12,'#57477d');
  });
  return T.root;
};
