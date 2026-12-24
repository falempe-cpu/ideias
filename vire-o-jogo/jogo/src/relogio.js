import * as T from 'three';import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';import * as M from './materiais.js';
// Relógio de mesa, só cenário
export function criarRelogio(){
  const Q=Math.PI/2,raiz=new T.Group(),g=new T.Group();raiz.add(g);const add=(geo,m,z=0,p=g)=>{const o=new T.Mesh(geo,m);o.position.z=z;o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const perfil=[[0,-.42],[1.26,-.42],[1.35,-.32],[1.35,.24],[1.31,.36],[1.22,.41],[1.12,.34],[1.12,.2],[0,.2]].map(p=>new T.Vector2(...p));
  const lt=M.latao();lt.side=T.DoubleSide;add(toCreasedNormals(new T.LatheGeometry(perfil,96).rotateX(Q),.5),lt);
  add(new T.CircleGeometry(1.12,72),new T.MeshPhysicalMaterial({map:M.mostrador(),roughness:.5,clearcoat:.4}),.219);
  const v=add(new T.CircleGeometry(1.13,72),M.vidro(),.335);v.castShadow=false;
  const az=M.aco({color:0x243a66,roughness:.25}),pt=(c,l,z,m)=>{const o=new T.Group();o.position.z=z;g.add(o);add(new T.BoxGeometry(l,c+.14,.018),m,0,o).position.y=c/2-.07;return o};
  const hora=pt(.52,.06,.24,az),min=pt(.82,.042,.262,az),seg=pt(.9,.014,.284,new T.MeshPhysicalMaterial({color:0xb3261c,roughness:.4}));hora.rotation.z=-(8+50/60)*Math.PI/6;min.rotation.z=-50*Math.PI/30;
  add(new T.CylinderGeometry(.06,.06,.08,24).rotateX(Q),lt,.27);
  add(new T.BoxGeometry(1.7,.26,.95),M.nogueira(),0,raiz).position.y=.13;
  g.position.set(0,1.22,.06);g.rotation.x=-.62;
  return{raiz,hora(h){hora.rotation.z=-h*Math.PI/6;min.rotation.z=-(h%1)*Math.PI*2},atualizar(t){const s=Math.floor(t);seg.rotation.z=-(s+Math.min(1,(t-s)*8))*Math.PI/30}}
}
