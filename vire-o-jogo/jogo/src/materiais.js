import * as T from 'three';
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// ruído de valor repetível
const P=new Uint8Array(512);{let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;const a=[...Array(256).keys()];for(let i=255;i;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
const rv=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const h=(i,j)=>P[P[(X+i)&255]+((Y+j)&255)]/255;return (h(0,0)*(1-u)+h(1,0)*u)*(1-v)+(h(0,1)*(1-u)+h(1,1)*u)*v};
const fb=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*rv(x,y);x*=2.03;y*=2.03;a*=.5}return s/(1-.5**o)};
function mapas(w,h,fn,rep){const a=tela(w,h),b=tela(w,h),ca=a.getContext('2d'),cb=b.getContext('2d'),A=ca.createImageData(w,h),B=cb.createImageData(w,h);
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const [r,g,bl,rug,alt]=fn(x/w,y/h);A.data[i]=r;A.data[i+1]=g;A.data[i+2]=bl;B.data[i]=alt*255;B.data[i+1]=rug*255;B.data[i+2]=0;A.data[i+3]=B.data[i+3]=255}
  ca.putImageData(A,0,0);cb.putImageData(B,0,0);const t=c=>{const x=new T.CanvasTexture(c);x.wrapS=x.wrapT=T.MirroredRepeatWrapping;x.anisotropy=8;if(rep)x.repeat.set(...rep);return x};const m=t(a),d=t(b);m.colorSpace=T.SRGBColorSpace;return{map:m,roughnessMap:d,bumpMap:d}}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function madeira(esc,cl,w,h,fx,fy,rep){return mapas(w,h,(u,v)=>{const q=fb(u*fx*.5,v*fy*.35,3)*2.2;const anel=.5+.5*Math.sin((u*fx+q)*9);const fibra=fb(u*fx*38,v*fy*1.6,3);const poro=Math.max(0,rv(u*fx*90,v*fy*5)-.76)*3;const k=Math.min(1,Math.max(0,anel*.42+fibra*.62-.08));return[...mix(esc,cl,k).map(c=>c*(1-poro*.4)),.42+fibra*.22+poro*.3,.5+fibra*.3-poro*.5]},rep)}
export const nogueira=()=>new T.MeshPhysicalMaterial({...madeira([44,23,13],[126,76,45],768,768,5,5),bumpScale:1.1,clearcoat:.28,clearcoatRoughness:.38});
export const bordo=()=>new T.MeshPhysicalMaterial({...madeira([190,150,108],[226,196,156],384,384,2,2,[.35,.35]),bumpScale:.6,clearcoat:.45,clearcoatRoughness:.3});
export const couro=()=>new T.MeshPhysicalMaterial({...mapas(384,384,(u,v)=>{const n=fb(u*46,v*46,2),k=Math.abs(n-.5)*2;return[...mix([70,25,18],[112,44,30],n),.5+.25*(1-k),k]},[2,2]),bumpScale:2.2});
const escova=mapas(256,256,(u,v)=>{const n=fb(u*3,v*130,2);return[255,255,255,.55+n*.6,n]});
export const latao=(o={})=>new T.MeshPhysicalMaterial({color:0xe0b264,metalness:1,roughness:.34,envMapIntensity:2.4,roughnessMap:escova.roughnessMap,bumpMap:escova.bumpMap,bumpScale:.15,...o});
export const aco=(o={})=>new T.MeshPhysicalMaterial({color:0xd2d6db,metalness:1,roughness:.24,envMapIntensity:2,...o});
export const louca=()=>new T.MeshPhysicalMaterial({color:0x3a6a78,envMapIntensity:1.6,roughness:.28,clearcoat:.8,clearcoatRoughness:.12,side:T.DoubleSide});
export const vidro=()=>new T.MeshPhysicalMaterial({color:0xffffff,roughness:.03,transparent:true,opacity:.13,envMapIntensity:2.2,depthWrite:false});
const texTela=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t};
const E=170;
function quebrar(x,t,larg){const r=[];let l='';for(const p of t.split(' ')){const n=l?l+' '+p:p;if(x.measureText(n).width>larg&&l){r.push(l);l=p}else l=n}r.push(l);return r}
function caber(x,t,larg,max,linhas,min=22){let f=max,r;do{x.font=`700 ${f}px Barlow`;r=quebrar(x,t,larg)}while((r.length>linhas||r.some(l=>x.measureText(l).width>larg))&&--f>min);return[r,f]}
function papelBase(w,h){const c=tela(w*E,h*E),x=c.getContext('2d');x.fillStyle='#f3e8d3';x.fillRect(0,0,c.width,c.height);for(let i=0;i<w*h*220;i++){x.fillStyle=`rgba(${i%2?'120,90,50':'255,255,255'},.09)`;x.fillRect(Math.random()*c.width,Math.random()*c.height,1+Math.random()*5,1)}x.textBaseline='middle';return[c,x]}
// texto gravado nas peças de madeira
export function rotulo(t,sub,w,h){const c=tela(w*E,h*E),x=c.getContext('2d'),W=c.width-44;x.fillStyle='#2a170b';x.textBaseline='middle';const[r,f]=caber(x,t,W,50,h<.75?1:sub?2:3);let s=[],fs=42;if(sub){x.font=`500 ${fs}px Barlow`;s=quebrar(x,sub,W)}
  const H=r.length*f*1.08+s.length*fs*1.15+(sub?6:0);let y=(c.height-H)/2;x.font=`700 ${f}px Barlow`;for(const l of r){x.fillText(l,22,y+f*.54);y+=f*1.08}y+=6;x.font=`500 ${fs}px Barlow`;for(const l of s){x.fillText(l,22,y+fs*.57);y+=fs*1.15}return texTela(c)}
export function bandeja(t,sub,cor,w,h){const[c,x]=papelBase(w,h),W=c.width-36;const[r,f]=caber(x,t,W,48,2);x.font='500 37px Barlow';const s=quebrar(x,sub,W);x.fillStyle=cor;const H=r.length*f*1.05+s.length*41+26;x.fillRect(0,0,c.width,H);x.fillStyle='#fff8ea';let y=12;x.font=`700 ${f}px Barlow`;for(const l of r){x.fillText(l,18,y+f*.54);y+=f*1.05}x.font='500 37px Barlow';for(const l of s){x.fillText(l,18,y+22);y+=41}return texTela(c)}
export const ZONAS={verde:['#a9c69a','#28492a','Energia alta'],amarela:['#efd68e','#5e4510','Energia média'],vermelha:['#e2a596','#6e2217','Energia baixa']};
export function folhaAgenda(titulo,h0,zonas,topo,linha,larg,alt){
  const e=200,c=tela(larg*e,alt*e),x=c.getContext('2d');const g=x.createLinearGradient(0,0,c.width,0);g.addColorStop(0,'#f4ead7');g.addColorStop(1,'#efe2ca');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);
  for(let i=0;i<5200;i++){x.fillStyle=`rgba(${Math.random()<.5?'120,90,50':'255,255,255'},.09)`;x.fillRect(Math.random()*c.width,Math.random()*c.height,1+Math.random()*5,1)}
  x.fillStyle='#38261a';x.font='700 54px Barlow';x.textBaseline='middle';x.fillText(titulo,24,topo*e*.52);
  zonas.forEach((z,i)=>{const y=(topo+i*linha)*e,H=linha*e;const[cor,tinta,nome]=ZONAS[z];x.fillStyle=cor;x.fillRect(104,y+3,c.width-124,H-6);
    const m=h0*60+i*30;x.fillStyle='#38261a';x.font=(i%2?'500 34px':'700 42px')+' Barlow';x.fillText(i%2?`${m/60|0}h30`:`${m/60}h`,14,y+H/2+2);
    if(i===0||zonas[i-1]!==z){x.fillStyle=tinta;x.font='700 40px Barlow';x.fillText(nome,124,y+H/2+2)}});
  return texTela(c)}
export function quadro(titulo,n,w,h,topo,linha,rot,larg){const[c,x]=papelBase(w,h);x.fillStyle='#38261a';x.font='700 48px Barlow';x.fillText(titulo,26,topo*E*.54);for(let i=0;i<n;i++){const y=(topo+i*linha)*E;x.strokeStyle='rgba(56,38,26,.35)';x.lineWidth=3;x.beginPath();x.moveTo(24,y);x.lineTo(c.width-24,y);x.stroke();x.fillStyle='#38261a';if(larg){const[r,f]=caber(x,rot[i],larg*E,44,2);r.forEach((l,j)=>x.fillText(l,24,y+linha*E*.5+(j-(r.length-1)/2)*f*1.08));continue}x.font=`700 ${rot?66:88}px Barlow`;x.fillText(rot?rot[i]:i+1,rot?24:34,y+linha*E*.53)}return texTela(c)}
export function lista(titulo,itens,feitos,w,h){const[c,x]=papelBase(w,h);x.fillStyle='#38261a';x.font='700 58px Barlow';x.fillText(titulo,40,78);let lf=48;do{x.font=`500 ${lf}px Barlow`}while(itens.some(t=>x.measureText(t).width>c.width-150)&&--lf>24);itens.forEach((t,i)=>{const y=190+i*(c.height-230)/itens.length;x.lineWidth=5;x.strokeStyle='#38261a';x.strokeRect(42,y-24,48,48);x.font=`500 ${lf}px Barlow`;x.fillStyle=feitos.includes(i)?'#5f4b3a':'#38261a';x.fillText(t,118,y+3);if(feitos.includes(i)){x.strokeStyle='#1f5f73';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(52,y);x.lineTo(64,y+14);x.lineTo(94,y-28);x.stroke()}x.strokeStyle='rgba(56,38,26,.2)';x.lineWidth=2;x.beginPath();x.moveTo(40,y+48);x.lineTo(c.width-40,y+48);x.stroke()});return texTela(c)}
// registro de energia: colunas de horário, linhas de dia
export function registro(titulo,cols,dias,w,h,g){const[c,x]=papelBase(w,h),X=v=>v*E;x.fillStyle='#38261a';x.font='700 44px Barlow';x.fillText(titulo,24,X(.36));x.font='700 46px Barlow';cols.forEach((t,i)=>{x.textAlign='center';x.fillText(t,X(g.x0+g.cw*(i+.5)),X(g.y0-.3))});x.textAlign='left';dias.forEach((t,j)=>{const y=X(g.y0+g.lh*j);x.fillText(t,20,y+X(g.lh/2));x.strokeStyle='rgba(56,38,26,.3)';x.lineWidth=2;x.beginPath();x.moveTo(20,y);x.lineTo(c.width-20,y);x.stroke()});x.setLineDash([14,10]);x.lineWidth=5;x.strokeStyle='#1f5563';cols.forEach((_,i)=>x.strokeRect(X(g.x0+g.cw*i)+8,X(g.y0+g.lh*dias.length)+12,X(g.cw)-16,X(g.sl)-20));return texTela(c)}
export function paginas(){const c=tela(512,64),x=c.getContext('2d');x.fillStyle='#e9dfc9';x.fillRect(0,0,512,64);for(let i=0;i<64;i+=2){x.fillStyle=`rgba(110,85,50,${.08+Math.random()*.22})`;x.fillRect(0,i,512,1)}return texTela(c)}
export function conversa(nome,t,w,h){const c=tela(w*E,h*E),x=c.getContext('2d');x.fillStyle='#e9e2d6';x.fillRect(0,0,c.width,c.height);x.fillStyle='#24424c';x.fillRect(0,0,c.width,120);x.textBaseline='middle';x.fillStyle='#fff8ea';x.font='700 50px Barlow';x.fillText(nome,34,64);x.font='500 46px Barlow';const r=quebrar(x,t,c.width-150);x.fillStyle='#fff';x.beginPath();x.roundRect(30,165,c.width-90,r.length*56+44,24);x.fill();x.fillStyle='#22180f';r.forEach((l,i)=>x.fillText(l,56,215+i*56));return texTela(c)}
export function mostrador(){const s=1024,c=tela(s,s),x=c.getContext('2d');const g=x.createRadialGradient(s/2,s/2,60,s/2,s/2,s/2);g.addColorStop(0,'#fbf4e4');g.addColorStop(1,'#eadcc0');x.fillStyle=g;x.fillRect(0,0,s,s);x.translate(s/2,s/2);
  for(let i=0;i<60;i++){x.save();x.rotate(i*Math.PI/30);x.fillStyle='#2a1c12';i%5?x.fillRect(-2,-478,4,20):x.fillRect(-6,-482,12,38);x.restore()}
  x.fillStyle='#2a1c12';x.font='700 104px Barlow';x.textAlign='center';x.textBaseline='middle';for(let i=1;i<13;i++){const a=i*Math.PI/6;x.fillText(i,Math.sin(a)*372,-Math.cos(a)*372+8)}return texTela(c)}
export function estudio(r){const s=new T.Scene();s.background=new T.Color(0x1a1512);const lz=(w,h,p,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);s.add(m)};
  lz(9,5,[-7,7,-5],0xffdfb6,9);lz(4,9,[9,4,2],0xbcd4ff,3);lz(10,2,[0,8,8],0xfff1dc,2.6);lz(2,6,[-9,2,6],0xffc78f,2.5);const p=new T.PMREMGenerator(r),t=p.fromScene(s,.03).texture;p.dispose();return t}

export const ceramica=()=>new T.MeshPhysicalMaterial({color:0x4f7d35,roughness:.3,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.5});
