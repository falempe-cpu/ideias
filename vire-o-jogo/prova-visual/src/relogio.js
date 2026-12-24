import * as T from 'three';import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';import * as M from './materiais.js';
const Q=Math.PI/2;
// sólido de revolução em fatia, com as faces do corte fechadas
function fatia(perfil,ini,len,mat,corte){const g=new T.Group(),pts=[...perfil,perfil[0]].map(p=>new T.Vector2(...p));
  let l=new T.LatheGeometry(pts,Math.ceil(len/Math.PI*48),ini,len);l.rotateX(Q);l=toCreasedNormals(l,.5);const m=new T.Mesh(l,mat);mat.side=T.DoubleSide;g.add(m);
  for(const f of[ini,ini+len]){const s=new T.ShapeGeometry(new T.Shape(perfil.map(p=>new T.Vector2(...p)))),a=s.attributes.position;for(let i=0;i<a.count;i++){const r=a.getX(i),h=a.getY(i);a.setXYZ(i,r*Math.sin(f),-r*Math.cos(f),h)}s.computeVertexNormals();g.add(new T.Mesh(s,corte))}
  return g}
function engrenagem(R,n,e,mat,raios=5){const s=new T.Shape(),p=.055;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,d=Math.PI*2/n;[[0,R-p],[.22,R-p],[.36,R+p*.7],[.6,R+p*.7],[.74,R-p]].forEach(([k,r],j)=>{const x=Math.cos(a+d*k)*r,y=Math.sin(a+d*k)*r;i||j?s.lineTo(x,y):s.moveTo(x,y)})}
  const r1=R*.3,r2=R*.72;if(R>.18)for(let i=0;i<raios;i++){const a=i/raios*Math.PI*2+.16,b=(i+1)/raios*Math.PI*2-.16,h=new T.Path();h.absarc(0,0,r2,a,b,false);h.absarc(0,0,r1,b-.12,a+.12,true);h.closePath();s.holes.push(h)}
  const g=new T.ExtrudeGeometry(s,{depth:e,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:10});const m=new T.Mesh(g,mat);const o=new T.Group();o.add(m);
  const eixo=new T.Mesh(new T.CylinderGeometry(.035,.035,.3,16).rotateX(Q),M.aco());o.add(eixo);return o}
function espiral(r0,r1,v){const p=[];for(let i=0;i<=v*28;i++){const t=i/(v*28),a=t*v*Math.PI*2;p.push(new T.Vector3(Math.cos(a)*(r0+(r1-r0)*t),Math.sin(a)*(r0+(r1-r0)*t),0))}return new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),v*40,.008,5),M.aco({color:0x4d6fa8}))}
export function criarRelogio(){
  const raiz=new T.Group(),g=new T.Group();raiz.add(g);const lt=M.latao(),corte=M.esmalte();
  const caixa=[[1.2,-.42],[1.26,-.42],[1.35,-.32],[1.35,.24],[1.31,.36],[1.22,.41],[1.12,.34],[1.12,.26],[1.2,.24]],disco=[[.05,.16],[1.19,.16],[1.19,.215],[.05,.215]],tex=M.mostrador();
  const fundo=M.latao({color:0xb88a45,roughness:.5});
  const parte=(ini,len,th0,th)=>{const p=new T.Group();p.add(fatia(caixa,ini,len,lt,corte),fatia(disco,ini,len,fundo,corte));
    const uv=new T.CircleGeometry(1.12,72,th0,th);const d=new T.Mesh(uv,new T.MeshPhysicalMaterial({map:tex,roughness:.5,clearcoat:.4}));d.position.z=.219;p.add(d);
    const v=new T.Mesh(new T.CircleGeometry(1.13,72,th0,th),M.vidro());v.position.z=.335;p.add(v);v.userData.vidro=1;return p};
  g.add(parte(Math.PI,Q*3,Q,Q*3));const cunha=parte(Q,Q,0,Q);g.add(cunha);
  // placa traseira fixa, com os furos do mecanismo
  const placa=new T.Mesh(new T.CylinderGeometry(1.195,1.195,.1,96).rotateX(Q),M.latao({color:0xc9a566,roughness:.42}));placa.position.z=-.36;g.add(placa);
  for(let a=0;a<3;a++)for(let i=0;i<10+a*7;i++){const t=i/(10+a*7)*Math.PI*2,R=.5+a*.29,m=new T.Mesh(new T.TorusGeometry(.085,.004,5,24),fundo);m.position.set(Math.cos(t)*R,Math.sin(t)*R,-.308);g.add(m)}
  // mecanismo
  const mec=new T.Group();g.add(mec);const e1=engrenagem(.42,28,.06,M.latao()),e2=engrenagem(.3,20,.06,M.latao({color:0xe6bd72})),e3=engrenagem(.2,13,.06,M.aco(),4);
  e1.position.set(0,0,-.02);e2.position.set(.72*Math.cos(.87),.72*Math.sin(.87),-.02);e3.position.set(e2.position.x+.5*Math.cos(2.75),e2.position.y+.5*Math.sin(2.75),-.02);mec.add(e1,e2,e3);
  const pin=engrenagem(.12,9,.07,M.aco());pin.position.set(e2.position.x,e2.position.y,-.13);mec.add(pin);
  const bal=new T.Group();bal.add(new T.Mesh(new T.TorusGeometry(.23,.024,10,48),M.latao()));for(const a of[0,Q]){const b=new T.Mesh(new T.BoxGeometry(.44,.03,.02),M.latao());b.rotation.z=a;bal.add(b)}const mola=espiral(.04,.15,5);mola.position.z=.05;bal.add(mola);bal.position.set(.86,.27,.08);mec.add(bal);
  const rubi=new T.MeshPhysicalMaterial({color:0xc20d2c,roughness:.08,clearcoat:1,emissive:0x50000c});for(const[x,y,z]of[[e2.position.x,e2.position.y,.2],[bal.position.x,bal.position.y,.16],[e3.position.x,e3.position.y,.2]]){const s=new T.Mesh(new T.SphereGeometry(.045,20,12),rubi);s.scale.z=.6;s.position.set(x,y,z-.07);mec.add(s)}
  for(const[x,y]of[[.18,1.04],[1.05,.55],[.78,.86],[1.05,.06]]){const p=new T.Mesh(new T.CylinderGeometry(.05,.05,.05,18).rotateX(Q),M.aco());p.position.set(x,y,-.29);const f=new T.Mesh(new T.BoxGeometry(.08,.012,.01),M.aco({color:0x30343a}));f.position.set(x,y,-.263);mec.add(p,f)}
  // ponteiros
  const pt=(c,l,z,m)=>{const o=new T.Group(),h=new T.Mesh(new T.BoxGeometry(l,c+.14,.018),m);h.position.y=c/2-.07;o.add(h);o.position.z=z;g.add(o);return o};const az=M.aco({color:0x243a66,roughness:.25});
  const hora=pt(.52,.06,.24,az),min=pt(.82,.042,.262,az),seg=pt(.9,.014,.284,new T.MeshPhysicalMaterial({color:0xb3261c,roughness:.4}));hora.rotation.z=-(8+50/60)*Math.PI/6;min.rotation.z=-50*Math.PI/30;
  const cubo=new T.Mesh(new T.CylinderGeometry(.06,.06,.08,24).rotateX(Q),lt);cubo.position.z=.27;g.add(cubo);
  const luz=new T.PointLight(0xffc98a,0,3,1.6);luz.position.set(.42,.5,.95);g.add(luz);
  // base
  const base=new T.Mesh(new T.BoxGeometry(1.7,.26,.95,1,1,1),M.nogueira());base.position.set(0,.13,0);raiz.add(base);
  g.position.set(0,1.22,.06);g.rotation.x=-.62;
  raiz.traverse(o=>{if(o.isMesh){o.castShadow=!o.userData.vidro;o.receiveShadow=true}});
  let ultimo=-1;
  return{raiz,g,cunha,atualizar(t,ab,tique){const s=Math.floor(t*2);if(s!==ultimo){ultimo=s;tique&&tique()}const f=s+Math.min(1,(t*2-s)*7);const a=f*.11;e1.rotation.z=a;e2.rotation.z=-a*28/20+.08;pin.rotation.z=e2.rotation.z;e3.rotation.z=a*28/13+.1;bal.rotation.z=Math.sin(t*Math.PI*2)*1.9;mola.scale.setScalar(1+Math.sin(t*Math.PI*2)*.09);seg.rotation.z=-f*Math.PI/60;
    const k=ab*ab*(3-2*ab);cunha.position.set(k*.6,k*.6,k*.35);cunha.rotation.set(-k*.12,k*.3,-k*.08);luz.intensity=k*1.5}}
}
