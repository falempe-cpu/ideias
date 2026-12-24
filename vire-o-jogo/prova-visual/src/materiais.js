import * as T from 'three';
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// ruído de valor repetível
const P=new Uint8Array(512);{let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;const a=[...Array(256).keys()];for(let i=255;i;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
const rv=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const h=(i,j)=>P[P[(X+i)&255]+((Y+j)&255)]/255;return (h(0,0)*(1-u)+h(1,0)*u)*(1-v)+(h(0,1)*(1-u)+h(1,1)*u)*v};
const fb=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*rv(x,y);x*=2.03;y*=2.03;a*=.5}return s/(1-.5**o)};
function mapas(w,h,fn,rep){const a=tela(w,h),b=tela(w,h),ca=a.getContext('2d'),cb=b.getContext('2d'),A=ca.createImageData(w,h),B=cb.createImageData(w,h);
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const [r,g,bl,rug,alt]=fn(x/w,y/h);A.data[i]=r;A.data[i+1]=g;A.data[i+2]=bl;B.data[i]=alt*255;B.data[i+1]=rug*255;B.data[i+2]=0;A.data[i+3]=B.data[i+3]=255}
  ca.putImageData(A,0,0);cb.putImageData(B,0,0);const t=c=>{const x=new T.CanvasTexture(c);x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=8;if(rep)x.repeat.set(...rep);return x};const m=t(a),d=t(b);m.colorSpace=T.SRGBColorSpace;return{map:m,roughnessMap:d,bumpMap:d}}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function madeira(esc,cl,w,h,fx,fy,rep){return mapas(w,h,(u,v)=>{const q=fb(u*fx*.5,v*fy*.35,3)*2.2;const anel=.5+.5*Math.sin((u*fx+q)*9);const fibra=fb(u*fx*38,v*fy*1.6,3);const poro=Math.max(0,rv(u*fx*90,v*fy*5)-.76)*3;const k=Math.min(1,Math.max(0,anel*.42+fibra*.62-.08));return[...mix(esc,cl,k).map(c=>c*(1-poro*.4)),.42+fibra*.22+poro*.3,.5+fibra*.3-poro*.5]},rep)}
export const nogueira=()=>new T.MeshPhysicalMaterial({...madeira([44,23,13],[126,76,45],768,768,5,5),bumpScale:1.1,clearcoat:.28,clearcoatRoughness:.38});
export const bordo=()=>new T.MeshPhysicalMaterial({...madeira([190,150,108],[226,196,156],384,384,2,2,[.35,.35]),bumpScale:.6,clearcoat:.45,clearcoatRoughness:.3});
export const couro=()=>new T.MeshPhysicalMaterial({...mapas(384,384,(u,v)=>{const n=fb(u*46,v*46,2),k=Math.abs(n-.5)*2;return[...mix([70,25,18],[112,44,30],n),.5+.25*(1-k),k]},[2,2]),bumpScale:2.2});
const escova=mapas(256,256,(u,v)=>{const n=fb(u*3,v*130,2);return[255,255,255,.55+n*.6,n]});
export const latao=(o={})=>new T.MeshPhysicalMaterial({color:0xe0b264,metalness:1,roughness:.34,envMapIntensity:2.4,roughnessMap:escova.roughnessMap,bumpMap:escova.bumpMap,bumpScale:.15,...o});
export const aco=(o={})=>new T.MeshPhysicalMaterial({color:0xd2d6db,metalness:1,roughness:.24,envMapIntensity:2,...o});
export const esmalte=()=>new T.MeshPhysicalMaterial({color:0xb3261c,roughness:.38,clearcoat:.7,clearcoatRoughness:.2,side:T.DoubleSide});
export const louca=()=>new T.MeshPhysicalMaterial({color:0x3a6a78,envMapIntensity:1.6,roughness:.28,clearcoat:.8,clearcoatRoughness:.12,side:T.DoubleSide});
export const vidro=()=>new T.MeshPhysicalMaterial({color:0xffffff,roughness:.03,transparent:true,opacity:.13,envMapIntensity:2.2,depthWrite:false});
const texTela=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t};
export const ZONAS={verde:['#a9c69a','#28492a','Energia alta'],amarela:['#efd68e','#5e4510','Energia média'],vermelha:['#e2a596','#6e2217','Energia baixa']};
export function pagina(titulo,h0,zonas,topo,linha,larg,alt){
  const e=200,c=tela(larg*e,alt*e),x=c.getContext('2d');const g=x.createLinearGradient(0,0,c.width,0);g.addColorStop(0,'#f4ead7');g.addColorStop(1,'#efe2ca');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);
  for(let i=0;i<5200;i++){x.fillStyle=`rgba(${Math.random()<.5?'120,90,50':'255,255,255'},.09)`;x.fillRect(Math.random()*c.width,Math.random()*c.height,1+Math.random()*5,1)}
  x.fillStyle='#38261a';x.font='700 54px Barlow';x.textBaseline='middle';x.fillText(titulo,24,topo*e*.52);
  zonas.forEach((z,i)=>{const y=(topo+i*linha)*e,H=linha*e;const[cor,tinta,nome]=ZONAS[z];x.fillStyle=cor;x.fillRect(104,y+3,c.width-124,H-6);
    const m=h0*60+i*30;x.fillStyle='#38261a';x.font=(i%2?'500 34px':'700 42px')+' Barlow';x.fillText(i%2?`${m/60|0}h30`:`${m/60}h`,14,y+H/2+2);
    if(i===0||zonas[i-1]!==z){x.fillStyle=tinta;x.font='700 40px Barlow';x.fillText(nome,124,y+H/2+2)}});
  return texTela(c)}
export function rotulo(nome,casas,w,h){const e=200,c=tela(w*e,h*e),x=c.getContext('2d');x.fillStyle='#2a170b';x.textBaseline='middle';let f=52;x.font=`700 ${f}px Barlow`;while(x.measureText(nome).width>c.width-44)x.font=`700 ${--f}px Barlow`;
  if(casas===1)x.fillText(nome,22,c.height/2+3);else{x.fillText(nome,22,c.height/2-20);x.font='500 38px Barlow';x.fillText(`${casas/2} hora${casas>2?'s':''}`.replace('.',','),22,c.height/2+30)}return texTela(c)}
export function mostrador(){const s=1024,c=tela(s,s),x=c.getContext('2d');const g=x.createRadialGradient(s/2,s/2,60,s/2,s/2,s/2);g.addColorStop(0,'#fbf4e4');g.addColorStop(1,'#eadcc0');x.fillStyle=g;x.fillRect(0,0,s,s);x.translate(s/2,s/2);
  for(let i=0;i<60;i++){x.save();x.rotate(i*Math.PI/30);x.fillStyle='#2a1c12';i%5?x.fillRect(-2,-478,4,20):x.fillRect(-6,-482,12,38);x.restore()}
  x.fillStyle='#2a1c12';x.font='700 104px Barlow';x.textAlign='center';x.textBaseline='middle';for(let i=1;i<13;i++){const a=i*Math.PI/6;x.fillText(i,Math.sin(a)*372,-Math.cos(a)*372+8)}return texTela(c)}
export function estudio(r){const s=new T.Scene();s.background=new T.Color(0x1a1512);const lz=(w,h,p,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);s.add(m)};
  lz(9,5,[-7,7,-5],0xffdfb6,9);lz(4,9,[9,4,2],0xbcd4ff,3);lz(10,2,[0,8,8],0xfff1dc,2.6);lz(2,6,[-9,2,6],0xffc78f,2.5);const p=new T.PMREMGenerator(r),t=p.fromScene(s,.03).texture;p.dispose();return t}
