// Mesa em 3D, câmera, luz e arrasto. Não conhece as regras do jogo.
import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as M from './materiais.js';import {criarRelogio} from './relogio.js';import {criarPos} from './pos.js';import * as S from './som.js';import CAPA from './arte/capa.webp';
export const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
export const YT=.13,YP=.29; // altura do papel e da peça encaixada
export function criarPalco(cv){
  const r=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace;r.autoClear=false;
  const cena=new T.Scene();cena.background=new T.Color(0x120c08);cena.environment=M.estudio(r);const cam=new T.PerspectiveCamera(28,1,3,70),pos=criarPos(r);
  const sol=new T.DirectionalLight(0xffe6c8,2.45);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-11,right:12,top:12,bottom:-11,near:1,far:34});sol.shadow.radius=6;sol.shadow.bias=-.0004;sol.shadow.normalBias=.03;cena.add(sol,sol.target);sol.target.position.set(1,0,3);
  const cheia=new T.DirectionalLight(0xa9c4ee,.55);cheia.position.set(8,6,9);cena.add(cheia);
  const manha={c:new T.Color(0xffe6c8),p:new T.Vector3(-6,11,-3)},noite={c:new T.Color(0xff9a52),p:new T.Vector3(9,6.2,-3)};let dia=0;
  function luz(d){dia=d;sol.color.lerpColors(noite.c,manha.c,d);sol.position.lerpVectors(noite.p,manha.p,d);sol.position.y+=Math.sin(Math.PI*d)*3;sol.intensity=1.75+.7*d;cheia.intensity=.75-.2*d;cena.environmentIntensity=.27+.15*d}
  const add=(g,m,x=0,y=0,z=0,p=cena)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const nog=M.nogueira();nog.map.repeat.set(3,3);nog.bumpMap.repeat.set(3,3);add(new T.PlaneGeometry(50,50).rotateX(-Math.PI/2),nog).castShadow=false;
  const latao=M.latao(),bordo=M.bordo(),couro=M.couro();
  // cenário
  const rel=criarRelogio();cena.add(rel.raiz);
  const can=new T.Group();add(new T.LatheGeometry([[0,0],[.52,0],[.6,.06],[.62,.9],[.6,.94],[.56,.9],[.54,.12],[0,.1]].map(p=>new T.Vector2(...p)),56),M.louca(),0,0,0,can);add(new T.CircleGeometry(.555,48).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({color:0x1e0d06,roughness:.08,clearcoat:1}),0,.78,0,can);add(new T.TorusGeometry(.27,.065,14,32,Math.PI*1.1),M.louca(),.6,.48,0,can).rotation.z=-Math.PI*.55;cena.add(can);
  // sapo de cerâmica
  const sapo=(()=>{const g=new T.Group(),v=M.ceramica(),cl=new T.MeshPhysicalMaterial({color:0xd9cf95,roughness:.3,clearcoat:1}),pr=new T.MeshPhysicalMaterial({color:0x0c0a07,roughness:.05,clearcoat:1}),am=new T.MeshPhysicalMaterial({color:0xe3a92c,roughness:.15,clearcoat:1});
    const b=(m,x,y,z,a,h,c,rz=0,ry=0)=>{const o=add(new T.SphereGeometry(1,36,24),m,x,y,z,g);o.scale.set(a,h,c);o.rotation.set(0,ry,rz);return o};
    b(v,0,.4,-.08,.56,.4,.6);b(v,0,.55,.32,.46,.3,.36);b(cl,0,.34,.34,.42,.25,.35);
    for(const s of[-1,1]){b(v,s*.27,.82,.34,.17,.17,.16);b(am,s*.29,.84,.42,.115,.115,.1);b(pr,s*.295,.85,.495,.075,.038,.035);b(v,s*.52,.27,-.2,.2,.27,.4,0,s*.35);b(v,s*.6,.06,.2,.2,.06,.27,0,s*.5);b(v,s*.34,.2,.42,.1,.22,.12,s*.2);b(v,s*.4,.05,.6,.15,.05,.16);b(pr,s*.08,.66,.655,.016,.012,.012);for(let i=0;i<3;i++)b(v,s*(.3+i*.1),.045,.74,.04,.04,.05)}
    const bo=add(new T.TorusGeometry(.4,.014,8,40,Math.PI),pr,0,.53,.3,g);bo.rotation.set(Math.PI/2-.1,0,0);bo.scale.set(1.12,.95,1);for(const[x,y,z]of[[.2,.74,-.2],[-.15,.78,-.05],[-.3,.66,-.3],[.05,.73,-.4]])b(v,x,y,z,.05,.035,.05);cena.add(g);return g})();
  const pecaSapo={id:'sapo',g:sapo,w:1.3,h:1.3,origem:new T.Vector3(),alvo:-1,an:null,solta:true,base:0};
  // semáforo das três zonas de energia (terça)
  const semaforo=(()=>{const g=new T.Group(),pt=new T.MeshPhysicalMaterial({color:0x1b1f22,metalness:.5,roughness:.35,clearcoat:.8});add(new T.CylinderGeometry(.42,.5,.12,40),pt,0,.06,0,g);add(new T.CylinderGeometry(.07,.07,.5,20),latao,0,.35,0,g);const cx=new T.Group();cx.position.set(0,1.25,0);cx.rotation.x=-.55;g.add(cx);add(new RoundedBoxGeometry(.62,1.55,.4,5,.1),pt,0,0,0,cx);[[0xd8362a,.48],[0xf0b429,0],[0x3fae54,-.48]].forEach(([c,y])=>{const l=add(new T.SphereGeometry(.18,28,20),new T.MeshPhysicalMaterial({color:c,emissive:c,emissiveIntensity:.55,roughness:.15,clearcoat:1}),0,y,.17,cx);l.scale.z=.6;const v=add(new T.CylinderGeometry(.22,.22,.18,28,1,true,0,Math.PI),pt,0,y,.27,cx);v.material=pt;v.rotation.set(Math.PI/2,Math.PI/2,0,'XYZ')});g.visible=false;cena.add(g);return g})();
  // ampulheta (quarta): a grande, já sem areia em cima, marca o fim do tempo
  function criarAmpulheta(vazia){const g=new T.Group(),am=new T.MeshPhysicalMaterial({color:0xd9a860,roughness:.95}),vd=M.vidro(),pf=[[.0,0],[.4,.03],[.42,.2],[.3,.42],[.05,.6],[.3,.78],[.42,1],[.4,1.17],[0,1.2]].map(p=>new T.Vector2(...p)),cx=new T.Group();
    for(const y of[.06,1.44])add(new T.CylinderGeometry(.55,.55,.12,40),bordo,0,y,0,cx);for(let i=0;i<3;i++){const a=i*Math.PI*2/3+.5;add(new T.CylinderGeometry(.035,.035,1.32,14),latao,Math.cos(a)*.46,.75,Math.sin(a)*.46,cx)}
    const v=add(new T.LatheGeometry(pf,40),vd,0,.15,0,cx);v.castShadow=false;add(new T.LatheGeometry([[0,.02],[.36,.04],[.37,.18],[vazia?.24:.16,vazia?.36:.28],[0,vazia?.5:.36]].map(p=>new T.Vector2(...p)),36),am,0,.15,0,cx);if(!vazia)add(new T.LatheGeometry([[0,.62],[.26,.8],[.36,.95],[0,.97]].map(p=>new T.Vector2(...p)),36),am,0,.15,0,cx);
    cx.rotation.x=-.75;cx.position.set(0,.42,.3);g.add(cx);return g}
  const ampulheta=criarAmpulheta(false);ampulheta.visible=false;cena.add(ampulheta);
  function ampulhetaGrande(x,z,esc){const o=criarAmpulheta(true);o.position.set(x,0,z);o.scale.setScalar(esc);grupo.add(o);ampulheta.visible=rel.raiz.visible=false;return o}
  // tomate (quinta): o cronômetro de cozinha que deu nome ao pomodoro
  function criarTomate(){const g=new T.Group(),ge=new T.SphereGeometry(.6,64,44),a=ge.attributes.position,q=new T.Vector3();
    for(let i=0;i<a.count;i++){q.fromBufferAttribute(a,i);const f=Math.atan2(q.z,q.x),r=Math.hypot(q.x,q.z)/.6,k=1+.022*Math.cos(f*5+Math.sin(f*2)*.5)*r;a.setXYZ(i,q.x*k*1.08,q.y*.8-(q.y>0?.16*Math.exp(-r*r*9):0),q.z*k*1.08)}ge.computeVertexNormals();
    const pele=new T.MeshPhysicalMaterial({color:0xb3200f,roughness:.3,clearcoat:.8,clearcoatRoughness:.15}),verde=new T.MeshPhysicalMaterial({color:0x3f6b2a,roughness:.6}),creme=new T.MeshPhysicalMaterial({color:0xf6e9cf,roughness:.6}),cx=new T.Group();cx.position.y=.52;cx.rotation.x=.12;g.add(cx);add(ge,pele,0,0,0,cx);
    add(new T.TorusGeometry(.665,.012,10,72).rotateX(Math.PI/2),latao,0,0,0,cx);for(let i=0;i<30;i++){const m=add(new T.BoxGeometry(.014,i%5?.05:.1,.014),creme,0,0,0,cx),f=i*Math.PI/15;m.position.set(Math.cos(f)*.672,i%5?-.055:-.08,Math.sin(f)*.672);m.castShadow=false}
    for(let i=0;i<6;i++){const f=i*Math.PI/3,l=add(new T.SphereGeometry(.17,16,10),verde,Math.cos(f)*.21,.385,Math.sin(f)*.21,cx);l.scale.set(1.7,.16,.4);l.rotation.set(0,-f,.1,'YXZ')}add(new T.CylinderGeometry(.03,.045,.2,12),verde,.01,.46,0,cx).rotation.z=-.2;return g}
  const tomate=criarTomate();tomate.visible=false;cena.add(tomate);
  function tomateGrande(x,z,esc){const o=criarTomate();o.position.set(x,0,z);o.scale.setScalar(esc);grupo.add(o);tomate.visible=false;return o}
  function canecaGrande(x,z,esc){const o=can.clone();o.position.set(x,0,z);o.scale.setScalar(esc);grupo.add(o);can.visible=false;return o}
  // montanha (sexta): o escalador do livro gosta é da subida
  const montanha=(()=>{const g=new T.Group(),ge=new T.ConeGeometry(.66,1.25,14,7).toNonIndexed(),a=ge.attributes.position,cor=new Float32Array(a.count*3);
    for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),r=Math.hypot(x,z),f=Math.atan2(z,x),k=1+(.09*Math.sin(f*3+y*4)+.1*Math.sin(f*5-y*9))*Math.min(1,r*3);a.setXYZ(i,x*k,y,z*k);const t=i-i%3,n=(a.getY(t)+a.getY(t+1)+a.getY(t+2))/3>.12+.09*Math.sin(f*4);cor.set(n?[.9,.92,.95]:[.17,.15,.14],i*3)}
    ge.setAttribute('color',new T.BufferAttribute(cor,3));ge.computeVertexNormals();add(new T.CylinderGeometry(.74,.78,.1,48),bordo,0,.05,0,g);add(ge,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.85,flatShading:true}),0,.72,0,g);
    add(new T.CylinderGeometry(.014,.014,.42,8),latao,0,1.5,0,g);const b=add(new T.PlaneGeometry(.26,.16),new T.MeshPhysicalMaterial({color:0xc23a1e,side:T.DoubleSide,roughness:.7}),.14,1.62,0,g);b.rotation.x=-.5;g.rotation.x=.12;return g})();montanha.visible=false;cena.add(montanha);
  // agenda de 16 casas: 8h às 12h e 13h às 17h
  const AG={PW:3.3,LN:.6,TOPO:.62,PH:5.58,z0:.77};
  function agenda(zonas){const{PW,LN,TOPO,PH}=AG,g=new T.Group(),px=[-(PW/2+.03),PW/2+.03];g.position.set(0,0,PH/2+.15);add(new RoundedBoxGeometry(PW*2+.46,.09,PH+.3,4,.04),M.couro(),0,.045,0,g);
    const papel=new T.MeshPhysicalMaterial({color:0xe9dcc4,roughness:.85});px.forEach((x,i)=>{for(let k=0;k<4;k++)add(new T.BoxGeometry(PW-.02*k,.018,PH-.015*k),papel,x,.1+k*.018,0,g);add(new T.PlaneGeometry(PW-.07,PH-.05).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({map:M.folhaAgenda(i?'Tarde':'Manhã',i?13:8,zonas.slice(i*8,i*8+8),TOPO,LN,PW,PH),roughness:.8}),x,.166,0,g).castShadow=false});
    for(let i=0;i<9;i++)add(new T.TorusGeometry(.13,.022,10,28),latao,0,.16,-PH/2+.45+i*(PH-.9)/8,g);grupo.add(g);
    return{fim:PH+.3,pos:(i,n)=>new T.Vector3(px[i<8?0:1]+.21,.32,AG.z0+(i%8+n/2)*LN),casaDe(x,z,n){const c=x<0?0:1;if(Math.abs(x-px[c]-.21)>PW/2+.1)return-1;const l=(z-AG.z0)/LN-n/2;if(l<-.8||l>8-n+.8)return-1;return c*8+Math.max(0,Math.min(8-n,Math.round(l)))}}}
  // o livro: capa com dobradiça na lombada
  const texCapa=new T.TextureLoader().load(CAPA);texCapa.colorSpace=T.SRGBColorSpace;texCapa.anisotropy=8;
  let livroObj=null;const texPag=M.paginas();
  function livro(tex,aberto=false){const W=4,H=6,E=.62,g=new T.Group(),bco=new T.MeshPhysicalMaterial({color:0xddd9d0,roughness:.95}),frente=new T.MeshPhysicalMaterial({map:texCapa,color:0xf0f0f0,roughness:.6,clearcoat:.15,clearcoatRoughness:.4});
    add(new T.BoxGeometry(W,.05,H),bco,0,.025,0,g);add(new T.BoxGeometry(.05,E,H),bco,-W/2+.025,E/2,0,g);const lado=new T.MeshPhysicalMaterial({map:texPag,roughness:.9});add(new T.BoxGeometry(W-.12,E-.1,H-.12),lado,.01,E/2,0,g);
    const pag=add(new T.PlaneGeometry(W-.14,H-.14).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({map:tex,roughness:.85}),.01,E-.045,0,g);pag.castShadow=false;
    const dob=new T.Group();dob.position.set(-W/2,E-.02,0);g.add(dob);add(new T.BoxGeometry(W,.05,H),bco,W/2,0,0,dob);const f=add(new T.PlaneGeometry(W,H).rotateX(-Math.PI/2),frente,W/2,.0265,0,dob);f.castShadow=false;
    const gira=k=>{dob.rotation.z=(Math.PI+.14)*k};gira(aberto?1:0);g.position.set(0,0,3.1);grupo.add(g);livroObj={g,gira,trocar(t){pag.material.map.dispose();pag.material.map=t;pag.material.needsUpdate=true}};return livroObj}
  let relMovel=rel;
  function despertador(x,z,esc){const o=criarRelogio();o.raiz.position.set(x,0,z);o.raiz.scale.setScalar(esc);grupo.add(o.raiz);rel.raiz.visible=false;relMovel=o;return o}
  function bloco(texto,cor,w,alt,h,x,z){const g=new T.Group();add(new RoundedBoxGeometry(w,alt,h,3,.04),new T.MeshPhysicalMaterial({color:cor,roughness:.5,clearcoat:.5}),0,alt/2,0,g);const t=add(new T.PlaneGeometry(w-.04,h-.04).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({map:M.rotulo(texto,'',w-.04,h-.04),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}),0,alt+.003,0,g);t.castShadow=false;g.position.set(x,YT,z);grupo.add(g)}
  // peças e alvos da fase
  let temaAtual=1,pecas=[],alvos=[],extras=[],grupo=new T.Group();cena.add(grupo);
  const descarta=o=>o.traverse(m=>{if(m.isMesh){m.geometry.dispose();for(const x of[].concat(m.material))if(![latao,bordo,couro].includes(x)){if(x.map!==texCapa&&x.map!==texPag)x.map?.dispose();x.dispose()}}});
  function limpar(){ev.mira=null;descarta(grupo);cena.remove(grupo);grupo=new T.Group();cena.add(grupo);pecas=[];alvos=[];extras=[];livroObj=null;ampulheta.visible=temaAtual===3;tomate.visible=temaAtual===4;can.visible=true;relMovel=rel;rel.raiz.visible=true;pecaSapo.an=null;pecaSapo.alvo=-1;pecaSapo.g.scale.setScalar(1)}
  function peca(id,texto,sub,w,h){const g=new T.Group();add(new RoundedBoxGeometry(w,.3,h,4,.05),bordo,0,0,0,g);const t=add(new T.PlaneGeometry(w-.14,h-.06).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({map:M.rotulo(texto,sub,w-.14,h-.06),transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}),0,.153,0,g);t.castShadow=false;for(const s of[-1,1])add(new T.BoxGeometry(.05,.306,h-.09),latao,s*(w/2-.03),0,0,g);
    grupo.add(g);const p={id,texto,sub,g,w,h,origem:new T.Vector3(),alvo:-1,an:null,solta:true,base:.151};pecas.push(p);return p}
  function folha(w,h,tex,x,z){const g=new T.Group();add(new RoundedBoxGeometry(w+.24,.08,h+.24,4,.035),couro,0,.04,0,g);const f=add(new T.PlaneGeometry(w,h).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({map:tex,roughness:.8}),0,YT-.045,0,g);f.castShadow=false;for(const s of[-1,1]){add(new T.BoxGeometry(w+.1,.05,.045),latao,0,.1,s*(h/2+.02),g);add(new T.BoxGeometry(.045,.05,h+.1),latao,s*(w/2+.02),.1,0,g)}g.position.set(x,0,z);grupo.add(g);const o={g,w,h,trocar(t){f.material.map.dispose();f.material.map=t;f.material.needsUpdate=true}};extras.push(o);return o}
  function celular(tex,w,h){const g=new T.Group();add(new RoundedBoxGeometry(w+.22,.2,h+.3,6,.09),new T.MeshPhysicalMaterial({color:0x15171a,metalness:.7,roughness:.25,clearcoat:1}),0,.1,0,g);const t=add(new T.PlaneGeometry(w,h).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.35,roughness:.12,clearcoat:1}),0,.203,0,g);t.castShadow=false;grupo.add(g);return g}
  const brilhoAlvo=add(new T.BoxGeometry(1,.02,1),new T.MeshBasicMaterial({color:0xffe2a0,transparent:true,opacity:.5,depthWrite:false}));brilhoAlvo.castShadow=false;brilhoAlvo.visible=false;
  const dica=add(new T.BoxGeometry(1,.02,1),new T.MeshBasicMaterial({color:0xffc552,transparent:true,opacity:.5,depthWrite:false}));dica.castShadow=false;dica.visible=false;
  const cobrir=(o,a,y=YT+.02)=>{o.visible=!!a;if(a){o.position.set(a.x,a.y??y,a.z);o.scale.set(a.w,1,a.h)}};
  // faíscas
  const NF=70,fp=new Float32Array(NF*3),fv=[],fg=new T.BufferGeometry();fg.setAttribute('position',new T.BufferAttribute(fp,3));const fm=new T.PointsMaterial({color:new T.Color(4,2.4,.9),size:.07,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}),fa=new T.Points(fg,fm);fa.frustumCulled=false;cena.add(fa);let fvida=0,tremor=0,clarao=0;
  function festejar(p){clarao=1;if(calmo)return;fvida=1;const c=p.g.position;for(let i=0;i<NF;i++){const l=i%2?1:-1,e=Math.random()-.5,b=i%4<2;const dx=b?e*p.w:l*p.w/2,dz=b?l*p.h/2:e*p.h;fp.set([c.x+dx,c.y,c.z+dz],i*3);fv[i]=[dx*.7+Math.random()-.5,1.5+Math.random()*2.2,dz*.9+Math.random()-.5]}}
  // enquadramento
  const vis={p:new T.Vector3(),q:new T.Vector3()},fim={p:new T.Vector3(),q:new T.Vector3()};let W=1,H=1,retrato=true,teto=2,qual=true,manual=false,pronto=false,dispor=()=>[-3.4,3.4,0,6.4],margens=()=>[8,14,8];
  function enquadrar(pts,dir,ins){const q=new T.Vector3();new T.Box3().setFromPoints(pts).getCenter(q);let d=20;const c=cam.clone(),d0=dir.normalize();for(let k=0;k<44;k++){c.position.copy(q).addScaledVector(d0,d);c.lookAt(q);c.updateMatrixWorld();let x0=9,x1=-9,y0=9,y1=-9;for(const p of pts){const v=p.clone().project(c);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}
      const ax=-1+2*ins[3]/W,bx=1-2*ins[1]/W,ay=-1+2*ins[2]/H,by=1-2*ins[0]/H,e=Math.max((x1-x0)/(bx-ax),(y1-y0)/(by-ay)),hh=Math.tan(cam.fov*Math.PI/360)*d;q.addScaledVector(new T.Vector3().setFromMatrixColumn(c.matrixWorld,0),((x0+x1)-(ax+bx))/2*hh*c.aspect*.8).addScaledVector(new T.Vector3().setFromMatrixColumn(c.matrixWorld,1),((y0+y1)-(ay+by))/2*hh*.8);d=T.MathUtils.clamp(d*T.MathUtils.clamp(1+(e-1)*.8,.75,1.35),11,60)}
    fim.q.copy(q);fim.p.copy(q).addScaledVector(d0,d)}
  function arrumar(){W=innerWidth;H=innerHeight;retrato=W/H<1.05;cam.aspect=W/H;cam.updateProjectionMatrix();const dp=Math.min(devicePixelRatio||1,teto);r.setPixelRatio(dp);r.setSize(W,H,false);pos.tamanho(W*dp|0,H*dp|0,qual);reenquadrar()}
  // dispor(retrato) posiciona a fase e devolve o retângulo útil [x0,x1,z0,z1]
  function reenquadrar(){const[x0,x1,z0,z1]=dispor(retrato);
    if(retrato){rel.raiz.position.set(0,0,z0-1.35);can.position.set(2.65,0,z0-1.5);pecaSapo.casa=[-2.55,z0-1.05,.45]}else{rel.raiz.position.set(x0-1.8,0,z0+1.6);can.position.set(x0-2.7,0,z0+4.7);pecaSapo.casa=[x0-1.2,z0+4.2,.35]}
    for(const o of[semaforo,ampulheta,tomate,montanha])o.position.set(pecaSapo.casa[0],0,pecaSapo.casa[1]);if(!pecaSapo.emJogo){sapo.position.set(pecaSapo.casa[0],0,pecaSapo.casa[1]);sapo.rotation.y=pecaSapo.casa[2]}
    const pts=[];for(const x of[retrato?x0:x0-3,x1])for(const z of[z0,z1])pts.push(new T.Vector3(x,.1,z));pts.push(new T.Vector3(0,0,z0-(retrato?1:.2)));if(retrato){const m=3.45;pts.push(new T.Vector3(-m,0,z0+1),new T.Vector3(m,0,z0+1))}
    enquadrar(pts,retrato?new T.Vector3(0,2.7,1):new T.Vector3(0,1.75,1),[document.querySelector('header').offsetHeight-14,...margens(retrato)]);if(!pronto){vis.p.copy(fim.p);vis.q.copy(fim.q);pronto=true}}
  function fase(f){dispor=f;reenquadrar()}
  // movimento das peças
  const mover=(p,para,{dur=.4,arco=.5,giro=0,esc=1,fim}={})=>{p.an={de:p.g.position.clone(),para:para.clone(),t:0,dur,arco,fim,giro,esc,e0:p.g.scale.x,rx:p.g.rotation.x,rz:p.g.rotation.z}};
  const casa=p=>mover(p,p.origem,{dur:.42,fim:()=>S.tocar('pegar')});
  // toque
  const raio=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),-1),m2=new T.Vector2(),ponto=new T.Vector3(),desl=new T.Vector3(),meta=new T.Vector3();let pego=null,ini=null;const ev={podePegar:()=>true,pegar(){},soltar(){},toque(){},toqueAlvo(){},toqueSapo(){},toqueLivro(){}};
  const mira=e=>{m2.set(e.clientX/W*2-1,1-e.clientY/H*2);raio.setFromCamera(m2,cam)},raizDe=o=>{while(o&&!o.userData.raiz&&o.parent!==grupo&&o.parent!==cena)o=o.parent;return o};
  const alvoEm=(x,z,folga=.25)=>{let m=-1,md=9e9;alvos.forEach((a,i)=>{if(a.off)return;const dx=Math.abs(x-a.x),dz=Math.abs(z-a.z);if(dx<a.w/2+folga&&dz<a.h/2+folga){const d=dx+dz;if(d<md){md=d;m=i}}});return m};
  cv.addEventListener('pointerdown',e=>{if(pego)return;mira(e);const todas=[...pecas.filter(p=>p.g.visible),pecaSapo,{g:semaforo,sinal:'semaforo'},{g:ampulheta,sinal:'ampulheta'},{g:tomate,sinal:'tomate'},{g:montanha,sinal:'montanha'},...(livroObj?[{g:livroObj.g,livro:true}]:[])].filter(p=>p.g.visible),o=raio.intersectObjects(todas.map(p=>p.g),true)[0],rz=o&&raizDe(o.object),p=todas.find(p=>p.g===rz);ini=[e.clientX,e.clientY];
    if(p?.livro)ev.toqueLivro();else if(p?.sinal)ev.toqueSapo(p.sinal);else if(p&&(p!==pecaSapo||p.emJogo)&&p.solta&&!p.an&&ev.podePegar(p)){pl.constant=-o.point.y;raio.ray.intersectPlane(pl,ponto);desl.copy(p.g.position).sub(ponto);desl.y=0;if(e.pointerType==='touch')desl.z-=.3;cv.setPointerCapture(e.pointerId);pego=p;p.antes=p.alvo;meta.copy(p.g.position);meta.y=p.base+.7;pl.constant=-.6;S.tocar('pegar');cv.classList.add('pegando');ev.pegar(p)}
    else if(p===pecaSapo&&!p.emJogo)ev.toqueSapo();else if(!p||!p.solta){pl.constant=-YT;if(raio.ray.intersectPlane(pl,ponto)){const a=alvoEm(ponto.x,ponto.z,0);if(a>=0)ev.toqueAlvo(a)}}});
  cv.addEventListener('pointermove',e=>{if(!pego)return;mira(e);if(raio.ray.intersectPlane(pl,ponto)){meta.x=ponto.x+desl.x;meta.z=ponto.z+desl.z}});
  const larga=e=>{if(!pego)return;const p=pego;pego=null;brilhoAlvo.visible=false;cv.classList.remove('pegando');if(e.type==='pointercancel'){casa(p);p.alvo=-1;return}if(Math.hypot(e.clientX-ini[0],e.clientY-ini[1])<8){ev.toque(p);return}p.g.position.x=meta.x;p.g.position.z=meta.z;ev.soltar(p,alvoEm(meta.x,meta.z))};
  cv.addEventListener('pointerup',larga);cv.addEventListener('pointercancel',larga);
  let ant=performance.now(),tt=0,quad=0,soma=0,lentos=0,trans=null,contar=false,aoEfeitos=()=>{};const v3=new T.Vector3(),dir=new T.Vector3(),vel=new T.Vector2(),ps=new T.Vector2();let at0=null;
  function quadro(agora){requestAnimationFrame(quadro);const real=Math.max(0,agora-ant)/1000,dt=Math.min(.05,real);ant=agora;tt+=dt;const seg=k=>1-Math.exp(-k*dt);
    if(contar&&!manual&&qual&&!document.hidden&&real<.5&&tt>4){soma+=real;if(++quad===60){lentos=soma/60>.042?lentos+1:0;quad=soma=0;if(lentos>1){lentos=0;if(teto>1.6){teto=1.6;arrumar()}else efeitos(false)}}}
    if(trans){trans.t=Math.min(1,trans.t+dt/trans.dur);const e=trans.t*trans.t*(3-2*trans.t);trans.f(e);if(trans.t>=1){const f=trans.fim;trans=null;f&&f()}}
    let ativo=pego;const todas=[...pecas,pecaSapo];
    if(pego){const p=pego.g,ax=p.position.x,az=p.position.z;p.position.lerp(meta,seg(calmo?40:24));const vx=(p.position.x-ax)/Math.max(dt,.001),vz=(p.position.z-az)/Math.max(dt,.001);if(!calmo){p.rotation.z+=(T.MathUtils.clamp(-vx*.018,-.28,.28)-p.rotation.z)*seg(12);p.rotation.x+=(T.MathUtils.clamp(vz*.018,-.28,.28)-p.rotation.x)*seg(12)}const i=alvoEm(meta.x,meta.z);cobrir(brilhoAlvo,ev.mira?ev.mira(pego,meta.x,meta.z):alvos[i])}
    for(const p of todas)if(p.an){const a=p.an;ativo=ativo||p;a.t=Math.min(1,a.t+dt/a.dur);const e=a.arco?a.t*a.t*(3-2*a.t):a.t*a.t;p.g.position.lerpVectors(a.de,a.para,e);p.g.position.y+=Math.sin(Math.PI*a.t)*a.arco;p.g.rotation.x=a.rx*(1-e)+(calmo?0:a.giro*e);p.g.rotation.z=a.rz*(1-e);p.g.scale.setScalar(a.e0+(a.esc-a.e0)*e);if(a.t>=1){p.g.rotation.x=p.g.rotation.z=0;p.an=null;a.fim&&a.fim()}}
    rel.atualizar(tt);if(relMovel!==rel)relMovel.atualizar(tt);if(dica.visible)dica.material.opacity=calmo?.5:.35+.2*Math.sin(tt*4);
    const k=seg(calmo?60:5);vis.p.lerp(fim.p,k);vis.q.lerp(fim.q,k);cam.position.copy(vis.p);if(!calmo){cam.position.x+=Math.sin(tt*.35)*.09;cam.position.y+=Math.sin(tt*.27)*.05;if(tremor>0){cam.position.x+=Math.sin(tt*70)*.05*tremor;tremor=Math.max(0,tremor-dt*3)}}cam.lookAt(vis.q);cam.updateMatrixWorld();
    if(fvida>0){fvida=Math.max(0,fvida-dt*1.5);for(let i=0;i<NF;i++){fv[i][1]-=6*dt;for(let j=0;j<3;j++)fp[i*3+j]+=fv[i][j]*dt;if(fp[i*3+1]<.05)fp[i*3+1]=.05}fg.attributes.position.needsUpdate=true}fm.opacity=fvida;clarao=Math.max(0,clarao-dt*1.4);
    const L=pos.lente,dist=v3.copy(vis.q).sub(cam.position).dot(cam.getWorldDirection(dir));L.foco.value=dist;L.faixa.value=1.9;L.abert.value=6*r.getPixelRatio()/2*1.2;L.vel.value.set(0,0);
    if(ativo){v3.copy(ativo.g.position).project(cam);const sx=v3.x*.5+.5,sy=v3.y*.5+.5;if(ativo===at0&&!calmo){vel.set(sx-ps.x,sy-ps.y).multiplyScalar(.6*Math.min(2,.0167/Math.max(dt,.004)));if(vel.length()>.09)vel.setLength(.09);L.vel.value.copy(vel)}ps.set(sx,sy);L.pos.value.copy(ps);L.raio.value=ativo.w*.62/(2*Math.tan(cam.fov*Math.PI/360)*dist)}at0=ativo;
    const F=pos.fim;F.flare.value=((calmo?.3:.42+clarao*.7)+(1-dia)*.25)*(retrato?.55:1);F.sol.value.set(T.MathUtils.lerp(.95,retrato?.04:.12,dia),1);F.t.value=calmo?0:tt%10;
    if(api.desenhar)pos.render(cena,cam);else cena.updateMatrixWorld()}
  function efeitos(v,m){if(m){manual=true;teto=2}qual=v;arrumar();aoEfeitos(v)}
  const api={desenhar:true,livro,despertador,bloco,tema(d){temaAtual=d;sapo.visible=d===1;semaforo.visible=d===2;ampulheta.visible=d===3;tomate.visible=d===4;montanha.visible=d===5},tomateGrande,canecaGrande,agenda,ampulhetaGrande,T,cena,rel,sapo:pecaSapo,ev,limpar,peca,folha,celular,fase,mover,casa,festejar,luz,efeitos,arrumar,reenquadrar,get alvos(){return alvos},set alvos(v){alvos=v},get pecas(){return pecas},get retrato(){return retrato},get qual(){return qual},get teto(){return teto},
    tremer(){tremor=1},dica(a){cobrir(dica,a)},transicao(dur,f,fim){trans={t:0,dur:calmo?.05:dur,f,fim}},contar(){contar=true},aoEfeitos(f){aoEfeitos=f},margens(f){margens=f},parada:()=>vis.p.distanceTo(fim.p)<.08,ocupado:()=>!!pego||!!trans||[...pecas,pecaSapo].some(p=>p.an),tela(v){const q=v.clone().project(cam);return[(q.x+1)*W/2,(1-q.y)*H/2]}};
  luz(0);return Object.assign(api,{ligar(){arrumar();addEventListener('resize',arrumar);requestAnimationFrame(quadro)}});
}
