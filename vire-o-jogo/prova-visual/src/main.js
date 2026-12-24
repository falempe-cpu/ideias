import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as M from './materiais.js';import {criarRelogio} from './relogio.js';import {criarPos} from './pos.js';import * as S from './som.js';
const $=i=>document.getElementById(i),LIM=11,PW=3.3,LN=.6,TOPO=.62,PH=TOPO+LN*8+.16,TRI=.085,calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V='verde',A='amarela',R='vermelha',ZON=[V,V,V,V,V,V,A,A,R,R,A,A,A,A,A,A];
const DEF=[['modulo1','Módulo 1, focado',3,V],['reuniao','Reunião da equipe',2,A],['roteiro','Roteiro da turma',1,V],['modulo2','Adiantar módulo 2',3,null],['relatorio','Relatório semanal',2,V],['emails','E-mails e mensagens',1,A]];
const hora=i=>{const m=(i<8?480:540)+i*30;return `${m/60|0}h${m%60?'30':''}`};
let fala=$('fala').firstElementChild;const dizer=t=>{fala.textContent=t};
async function comecar(){
  await Promise.all([document.fonts.load('700 40px Barlow'),document.fonts.load('500 40px Barlow')]);
  const cv=$('cena');const r=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace;r.autoClear=false;
  const cena=new T.Scene();cena.background=new T.Color(0x120c08);cena.environment=M.estudio(r);cena.environmentIntensity=.42;
  const cam=new T.PerspectiveCamera(28,1,3,70),pos=criarPos(r);
  // luz de estúdio
  const sol=new T.DirectionalLight(0xffe6c8,2.45);sol.position.set(-7,11,-6);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:32});sol.shadow.radius=6;sol.shadow.bias=-.0004;sol.shadow.normalBias=.03;cena.add(sol);
  const cheia=new T.DirectionalLight(0xa9c4ee,.55);cheia.position.set(8,6,7);cena.add(cheia);
  const add=(g,m,x,y,z,p=cena)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const nog=M.nogueira();nog.map.repeat.set(3,3);nog.bumpMap.repeat.set(3,3);const mesa=add(new T.PlaneGeometry(44,44).rotateX(-Math.PI/2),nog,0,0,0);mesa.castShadow=false;
  // agenda aberta
  const ag=new T.Group();cena.add(ag);const LAR=PW*2+.12;add(new RoundedBoxGeometry(LAR+.34,.09,PH+.3,4,.04),M.couro(),0,.045,0,ag);
  const papel=new T.MeshPhysicalMaterial({color:0xe9dcc4,roughness:.85});const pagX=[-(PW/2+.03),PW/2+.03];
  pagX.forEach((x,i)=>{for(let k=0;k<4;k++)add(new T.BoxGeometry(PW-.02*k,.018,PH-.015*k),papel,x,.1+k*.018,0,ag);
    const t=M.pagina(i?'Tarde':'Manhã',i?13:8,ZON.slice(i*8,i*8+8),TOPO,LN,PW,PH);const p=add(new T.PlaneGeometry(PW-.07,PH-.05).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({map:t,roughness:.8}),x,.166,0,ag);p.castShadow=false});
  for(let i=0;i<9;i++){const a=add(new T.TorusGeometry(.13,.022,10,28),M.latao(),0,.16,-PH/2+.45+i*(PH-.9)/8,ag)}
  const YB=.17+.15;const casa=(i,n)=>{const c=i<8?0:1,l=i%8;return new T.Vector3(ag.position.x+pagX[c]+.21,YB,ag.position.z-PH/2+TOPO+(l+n/2)*LN)};
  const alvo=add(new T.BoxGeometry(1,.02,1),new T.MeshBasicMaterial({color:0xffe2a0,transparent:true,opacity:.75}),0,0,0);alvo.castShadow=false;alvo.visible=false;
  // blocos
  const bordo=M.bordo(),BW=PW-.66;const blocos=DEF.map(([id,nome,n,z])=>{const g=new T.Group(),h=n*LN-TRI;const m=new T.Mesh(new RoundedBoxGeometry(BW,.3,h,4,.05),bordo);m.castShadow=m.receiveShadow=true;g.add(m);
    const t=new T.Mesh(new T.PlaneGeometry(BW-.1,h-.06).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({map:M.rotulo(nome,n,BW-.1,h-.06),transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}));t.position.y=.153;g.add(t);
    for(const s of[-1,1]){const f=new T.Mesh(new T.BoxGeometry(.05,.306,h-.09),lat);f.position.x=s*(BW/2-.03);f.castShadow=true;g.add(f)}
    cena.add(g);return{id,nome,n,z,g,casa:-1,origem:new T.Vector3(),v:new T.Vector3(),an:null}});
  const rel=criarRelogio();cena.add(rel.raiz);
  // lápis e caneca, para dar escala e profundidade
  const lap=new T.Group();const mt=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.45,clearcoat:.4,...o});for(const[r1,r2,l,x,m]of[[.09,.09,2.6,0,mt(0x274a56)],[.092,.092,.2,-1.4,M.latao()],[.085,.085,.16,-1.57,mt(0xb8604f,{clearcoat:0,roughness:.9})],[.025,.09,.3,1.45,mt(0xdcae78,{clearcoat:0})],[.002,.026,.09,1.64,mt(0x222222)]]){add(new T.CylinderGeometry(r1,r2,l,m===1?24:6).rotateZ(-Math.PI/2),m,x,.09,0,lap)}cena.add(lap);
  const can=new T.Group();const pf=[[0,0],[.52,0],[.6,.06],[.62,.9],[.6,.94],[.56,.9],[.54,.12],[0,.1]].map(p=>new T.Vector2(...p));add(new T.LatheGeometry(pf,56),M.louca(),0,0,0,can);add(new T.CircleGeometry(.555,48).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({color:0x1e0d06,roughness:.08,clearcoat:1}),0,.78,0,can);const as=add(new T.TorusGeometry(.27,.065,14,32,Math.PI*1.1),M.louca(),.6,.48,0,can);as.rotation.z=-Math.PI*.55;cena.add(can);
  // faíscas do acerto perfeito
  const NF=70,fp=new Float32Array(NF*3),fv=[];const fg=new T.BufferGeometry();fg.setAttribute('position',new T.BufferAttribute(fp,3));const fm=new T.PointsMaterial({color:new T.Color(4,2.4,.9),size:.07,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false});const fa=new T.Points(fg,fm);fa.frustumCulled=false;cena.add(fa);let fvida=0;
  const faisca=b=>{if(calmo)return;fvida=1;for(let i=0;i<NF;i++){const l=i%2?1:-1,e=Math.random();const p=b.g.position;fp[i*3]=p.x+(i%4<2?(e-.5)*BW:l*BW/2);fp[i*3+1]=p.y;fp[i*3+2]=p.z+(i%4<2?l*(b.n*LN)/2:(e-.5)*b.n*LN);fv[i]=[(fp[i*3]-p.x)*.7+(Math.random()-.5),1.5+Math.random()*2.2,(fp[i*3+2]-p.z)*.9+(Math.random()-.5)]}};
  // enquadramento
  const vista={p:new T.Vector3(),q:new T.Vector3()},ini={},perto={};let retrato=true,W=1,H=1,qual=true,manual=false;
  function enquadrar(pts,dir,in4){const alvoP=new T.Vector3(),b=new T.Box3().setFromPoints(pts);b.getCenter(alvoP);let d=20;const c=cam.clone();c.aspect=W/H;c.updateProjectionMatrix();const d0=dir.clone().normalize();
    for(let k=0;k<30;k++){c.position.copy(alvoP).addScaledVector(d0,d);c.lookAt(alvoP);c.updateMatrixWorld();let x0=9,x1=-9,y0=9,y1=-9;for(const p of pts){const v=p.clone().project(c);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}
      const ax=-1+2*in4[3]/W,bx=1-2*in4[1]/W,ay=-1+2*in4[2]/H,by=1-2*in4[0]/H;const e=Math.max((x1-x0)/(bx-ax),(y1-y0)/(by-ay));const hh=Math.tan(cam.fov*Math.PI/360)*d,ex=new T.Vector3().setFromMatrixColumn(c.matrixWorld,0),ey=new T.Vector3().setFromMatrixColumn(c.matrixWorld,1);
      alvoP.addScaledVector(ex,((x0+x1)-(ax+bx))/2*hh*c.aspect*.8).addScaledVector(ey,((y0+y1)-(ay+by))/2*hh*.8);d*=1+(e-1)*.8}
    return{p:alvoP.clone().addScaledVector(d0,d),q:alvoP}}
  const cantos=(x,z,w,h,y=0)=>[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>new T.Vector3(x+a*w/2,y,z+b*h/2));
  function arrumar(){W=innerWidth;H=innerHeight;retrato=W/H<1.05;cam.aspect=W/H;cam.updateProjectionMatrix();const dp=Math.min(devicePixelRatio||1,qual?2:1.25);r.setPixelRatio(dp);r.setSize(W,H,false);pos.tamanho(W*dp|0,H*dp|0,qual);
    let bx,bz;if(retrato){ag.position.set(0,0,0);bx=0;bz=PH/2+.42;rel.raiz.position.set(0,0,-PH/2-1.35);can.position.set(2.75,0,-PH/2-1.5);lap.position.set(-2.55,0,-PH/2-1);lap.rotation.y=.95}else{ag.position.set(0,0,0);bx=6.7;bz=-1.95;rel.raiz.position.set(-5.2,0,-.9);can.position.set(-6.1,0,2.2);lap.position.set(-4.4,0,2.3);lap.rotation.y=1.15}
    let ac=[bz,bz];blocos.forEach((b,i)=>{const c=i<3?0:1;b.origem.set(bx+(c?1:-1)*(BW/2+.11),.151,ac[c]+(b.n*LN)/2);ac[c]+=b.n*LN+.07;if(b.casa<0&&!b.an&&b!==pego)b.g.position.copy(b.origem);else if(b.casa>=0)b.g.position.copy(casa(b.casa,b.n))});
    const pts=[...cantos(0,0,LAR+.3,PH+.2),...cantos(bx,bz+1.9,BW*2+.3,3.9)];const o=rel.raiz.position;pts.push(new T.Vector3(o.x-1.5,1.3,o.z),new T.Vector3(o.x+1.4,1.3,o.z),new T.Vector3(o.x,2.35,o.z-.7));
    Object.assign(ini,enquadrar(pts,retrato?new T.Vector3(0,2.7,1):new T.Vector3(0,1.75,1),[retrato?70:64,8,retrato?116:98,8]));
    const cr=new T.Vector3(o.x+.25,1.3,o.z);const pr=[-1,1].flatMap(a=>[-1,1].map(b=>cr.clone().add(new T.Vector3(a*1.6+.1,b*1.3,-b*.85))));Object.assign(perto,enquadrar(pr,new T.Vector3(0,1.05,1),[80,12,130,12]));
    if(!vista.ok){vista.p.copy(ini.p);vista.q.copy(ini.q);vista.ok=1}}
  // regras
  let pego=null,abrir=0,abAlvo=0,verRel=false,feito=false,tremor=0,brilho=0,sel=null,jogando=false;
  const total=()=>blocos.reduce((s,b)=>s+(b.casa>=0?b.n:0),0);
  const livre=(i,n,b)=>{if(i<0||i>15||(i<8&&i+n>8)||i+n>16)return false;return !blocos.some(o=>o!==b&&o.casa>=0&&i<o.casa+o.n&&o.casa<i+n)};
  function casaDe(p,n){const lx=p.x-ag.position.x,lz=p.z-ag.position.z;for(let c=0;c<2;c++)if(Math.abs(lx-pagX[c])<PW/2+.03){const l=Math.round((lz+PH/2-TOPO)/LN-n/2);if(l>=-1&&l<=9-n)return c*8+Math.min(8-n,Math.max(0,l))}return -1}
  const conta=()=>{const t=total();$('conta').textContent=`${t} de ${LIM} casas`;$('conta').classList.toggle('cheia',t>=LIM)};
  const anim=(b,para,dur,arco,fim,giro=0)=>{b.an={de:b.g.position.clone(),para:para.clone(),t:0,dur,arco,fim,giro,rx:b.g.rotation.x,rz:b.g.rotation.z}};
  const voltar=b=>anim(b,b.origem,.42,.5,()=>S.tocar('pegar'));
  function soltar(b,i){
    b.casa=-1;
    if(i<0||!livre(i,b.n,b)){const ch=b.g.position.clone();ch.y=i>=0?YB+.3:.151;const dentro=i>=0;anim(b,ch,.13,0,()=>{S.tocar('fora');dizer(dentro?'Esse horário já está ocupado. O bloco voltou para a mesa.':'O bloco caiu fora da agenda e voltou para a mesa. Tente de novo.');voltar(b)});conta();return'fora'}
    const est=total()+b.n>LIM,p=casa(i,b.n);if(!est)b.casa=i;
    anim(b,p,.15,0,()=>{
      if(est){S.tocar('falha');tremor=1;dizer(`Passou do limite: seriam ${total()+b.n} casas. Sem folga, o primeiro imprevisto derruba algo importante. Qual bloco pode esperar?`);anim(b,b.origem,.75,1.7,()=>S.tocar('encaixe'),Math.PI*2);return}
      const zs=ZON.slice(i,i+b.n),todos=zs.every(z=>z===b.z);
      if(todos){S.tocar('perfeito');brilho=1;faisca(b);dizer(b.z===V?`Encaixe perfeito. Tarefa que pede concentração, no melhor horário do Júnior.`:`Encaixe perfeito. Esta tarefa cabe bem na energia média.`)}
      else{S.tocar('encaixe');dizer(!b.z?'Coube, mas adiantar o módulo 2 pode tirar o lugar do que vence nesta semana.':zs.includes(R)?'Coube, mas Júnior está sem energia nesse horário.':b.z===V?'Coube, mas esta tarefa pede concentração. Júnior rende mais das 8h às 11h.':'Coube, mas ocupou o melhor horário do Júnior com uma tarefa mais leve.')}
      conta();conferir()});return est?'falha':'ok'}
  function conferir(){const ok=blocos.every(b=>b.z?b.casa>=0&&ZON.slice(b.casa,b.casa+b.n).every(z=>z===b.z):b.casa<0);if(ok&&!feito){feito=true;setTimeout(()=>{verRelogio(true);dizer('Agenda pronta: 9 casas planejadas e 7 livres para o que aparecer. Você dominou o tempo.')},calmo?300:1100)}}
  function verRelogio(v){if(v===verRel)return;verRel=v;abAlvo=v?1:0;S.tocar('corte');$('relogio').textContent=v?'Voltar à agenda':'Ver relógio';if(v)dizer('Por dentro, cada engrenagem depende da outra. A agenda também.');else dizer(feito?'Agenda pronta. Você ainda pode mover os blocos.':'Arraste um bloco para a agenda.')}
  // toque e mouse
  const raio=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),-1),m2=new T.Vector2(),ponto=new T.Vector3(),desl=new T.Vector3(),meta=new T.Vector3();let ini0=null;
  const mira=e=>{m2.set(e.clientX/W*2-1,1-e.clientY/H*2);raio.setFromCamera(m2,cam)};
  function pegar(b,x,z){pego=b;b.an=null;b.antes=b.casa;b.casa=-1;meta.copy(b.g.position);meta.y=.85;S.tocar('pegar');conta();cv.classList.add('pegando')}
  cv.addEventListener('pointerdown',e=>{if(!jogando||pego)return;mira(e);const o=raio.intersectObjects([...blocos.map(b=>b.g),rel.raiz],true)[0];
    if(verRel){verRelogio(false);return}
    if(!o)return;let x=o.object;while(x.parent&&x.parent!==cena)x=x.parent;if(x===rel.raiz){verRelogio(true);return}const b=blocos.find(b=>b.g===x);
    if(sel&&!b){return}if(b){pl.constant=-o.point.y;raio.ray.intersectPlane(pl,ponto);desl.copy(b.g.position).sub(ponto);desl.y=0;if(e.pointerType==='touch')desl.z-=.35;cv.setPointerCapture(e.pointerId);ini0=[e.clientX,e.clientY];pegar(b);pl.constant=-.6}});
  cv.addEventListener('pointermove',e=>{if(!pego)return;mira(e);if(raio.ray.intersectPlane(pl,ponto)){meta.x=ponto.x+desl.x;meta.z=ponto.z+desl.z}});
  const larga=e=>{if(!pego)return;const b=pego;pego=null;alvo.visible=false;cv.classList.remove('pegando');
    b.g.position.x=meta.x;b.g.position.z=meta.z;
    if(e.type==='pointercancel'){b.antes>=0?soltar(b,b.antes):voltar(b);return}soltar(b,casaDe(meta,b.n))};
  cv.addEventListener('pointerup',larga);cv.addEventListener('pointercancel',larga);
  // teclado
  DEF.forEach(([id,nome,n],k)=>{const bt=document.createElement('button');let i=0;const rot=()=>bt.textContent=`${nome}, ${n/2} h: ${hora(i)}`.replace('.',',');rot();const b=blocos[k];
    const mostra=()=>{alvo.visible=true;alvo.scale.set(BW,1,n*LN);alvo.position.copy(casa(i,n));alvo.position.y=.2};
    bt.onfocus=mostra;bt.onblur=()=>alvo.visible=false;bt.onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1,ArrowRight:8,ArrowLeft:-8}[e.key];if(!d)return;e.preventDefault();let j=i;do j+=d;while(j>=0&&j<16&&j<8&&j+n>8);if(j>=0&&j+n<=16)i=j;rot();mostra()};
    bt.onclick=()=>{if(jogando&&!b.an&&!pego)soltar(b,i)};$('teclado').append(bt)});
  $('comecar').onclick=()=>{S.iniciar();jogando=true;$('abre').hidden=true;$('fala').hidden=false;dizer('Comece pela tarefa que mais pede concentração. Em que horário ela fica melhor?')};
  $('relogio').onclick=()=>verRelogio(!verRel);
  let som=true;$('som').onclick=()=>{som=!som;S.alternar(som);$('som').textContent=som?'Som ligado':'Som desligado';$('som').setAttribute('aria-pressed',som)};
  const efeitos=v=>{qual=v;arrumar();$('efeitos').textContent=v?'Efeitos: alto':'Efeitos: leve';$('efeitos').setAttribute('aria-pressed',v)};$('efeitos').onclick=()=>{manual=true;efeitos(!qual)};
  addEventListener('resize',arrumar);document.addEventListener('visibilitychange',()=>S.pausar(document.hidden));cv.addEventListener('webglcontextlost',e=>{e.preventDefault();$('erro').hidden=false});cv.addEventListener('webglcontextrestored',()=>$('erro').hidden=true);
  arrumar();
  // laço
  let ant=performance.now(),tt=0,quad=0,soma=0,lentos=0;const v3=new T.Vector3(),velS=new T.Vector2(),ps0=new T.Vector2();let ativo0=null;
  function quadro(agora){requestAnimationFrame(quadro);const real=(agora-ant)/1000,dt=Math.min(.05,real);ant=agora;tt+=dt;const seg=k=>1-Math.exp(-k*dt);
    if(!manual&&qual&&!document.hidden&&real<1){soma+=real;if(++quad===45){lentos=soma/45>.034?lentos+1:0;quad=soma=0;if(lentos>1)efeitos(false)}}
    let ativo=pego;
    if(pego){const b=pego,p=b.g.position,ax=p.x,az=p.z;p.lerp(meta,seg(calmo?40:24));const vx=(p.x-ax)/Math.max(dt,.001),vz=(p.z-az)/Math.max(dt,.001);if(!calmo){b.g.rotation.z+=(T.MathUtils.clamp(-vx*.018,-.28,.28)-b.g.rotation.z)*seg(12);b.g.rotation.x+=(T.MathUtils.clamp(vz*.018,-.28,.28)-b.g.rotation.x)*seg(12)}
      const i=casaDe(meta,b.n),ok=i>=0&&livre(i,b.n,b);alvo.visible=i>=0;if(i>=0){alvo.scale.set(BW,1,b.n*LN);alvo.position.copy(casa(i,b.n));alvo.position.y=.19;alvo.material.color.set(ok?0xffe2a0:0xa83a28)}}
    for(const b of blocos)if(b.an){const a=b.an;ativo=ativo||b;a.t=Math.min(1,a.t+dt/a.dur);const e=a.arco?a.t*a.t*(3-2*a.t):a.t*a.t;b.g.position.lerpVectors(a.de,a.para,e);b.g.position.y+=Math.sin(Math.PI*a.t)*a.arco;b.g.rotation.x=a.rx*(1-e)+(calmo?0:a.giro*e);b.g.rotation.z=a.rz*(1-e);if(a.t>=1){b.g.rotation.set(0,0,0);b.an=null;a.fim&&a.fim()}}
    abrir+=(abAlvo-abrir)*seg(calmo?30:3.2);rel.atualizar(tt,abrir,()=>{if(verRel)S.tocar('tique')});
    const d=verRel?perto:ini,k=seg(calmo?60:3);vista.p.lerp(d.p,k);vista.q.lerp(d.q,k);cam.position.copy(vista.p);
    if(!calmo){cam.position.x+=Math.sin(tt*.35)*.09;cam.position.y+=Math.sin(tt*.27)*.05;if(tremor>0){cam.position.x+=Math.sin(tt*70)*.05*tremor;tremor=Math.max(0,tremor-dt*3)}}cam.lookAt(vista.q);cam.updateMatrixWorld();
    if(fvida>0){fvida=Math.max(0,fvida-dt*1.5);for(let i=0;i<NF;i++){fv[i][1]-=6*dt;for(let j=0;j<3;j++)fp[i*3+j]+=fv[i][j]*dt;if(fp[i*3+1]<.05)fp[i*3+1]=.05}fg.attributes.position.needsUpdate=true}fm.opacity=fvida;
    brilho=Math.max(0,brilho-dt*1.4);
    // foco e desfoque
    const L=pos.lente,dist=v3.copy(verRel?rel.raiz.position:ag.position).setY(verRel?1.4:.2).sub(cam.position).dot(cam.getWorldDirection(new T.Vector3()));L.foco.value+=(dist-L.foco.value)*seg(5);const rl=abrir;L.faixa.value=T.MathUtils.lerp(retrato?2.3:2.2,.75,rl);L.abert.value=T.MathUtils.lerp(5,13,rl)*r.getPixelRatio()/2*1.2;
    L.vel.value.set(0,0);if(ativo){v3.copy(ativo.g.position).project(cam);const sx=v3.x*.5+.5,sy=v3.y*.5+.5;if(ativo===ativo0&&!calmo){velS.set(sx-ps0.x,sy-ps0.y).multiplyScalar(.6*Math.min(2,.0167/Math.max(dt,.004)));if(velS.length()>.09)velS.setLength(.09);L.vel.value.copy(velS)}ps0.set(sx,sy);L.pos.value.copy(ps0);L.raio.value=(BW*.62)/(2*Math.tan(cam.fov*Math.PI/360)*Math.abs(dist))}ativo0=ativo;
    pos.fim.flare.value=(calmo?.3:.42+brilho*.7)*(retrato?.55:1);pos.fim.sol.value.set(retrato?.04:.12,1.0+Math.sin(tt*.3)*.006);pos.fim.t.value=calmo?0:tt%10;pos.fim.fx.value=1;
    if(window.__jogo.desenhar)pos.render(cena,cam);else cena.updateMatrixWorld()}
  requestAnimationFrame(quadro);
  window.__jogo={desenhar:true,sons:S.registro,blocos,total,ponto(o){v3.copy(o).project(cam);return[(v3.x+1)*W/2,(1-v3.y)*H/2]},deBloco(id){return this.ponto(blocos.find(b=>b.id===id).g.position.clone())},deCasa(i,n){return this.ponto(casa(i,n))},ocupado:()=>!!pego||blocos.some(b=>b.an),estado:()=>({abrir,verRel,feito,qual}),forcar(v){manual=true;efeitos(v)}};
}
const lat=M.latao();
comecar().catch(e=>{console.error(e);$('erro').hidden=false});
