// Trilha e efeitos sintetizados na hora: nada é baixado.
let ctx,saida,musica,ruido;export const registro=[];
let ligado=true,relogioMus=0,passo=0,timer;
export function iniciar(){
  if(ctx){ctx.resume();return}
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  ctx=new C();
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.connect(ctx.destination);
  saida=ctx.createGain();saida.gain.value=ligado?.9:0;saida.connect(comp);
  const n=ctx.sampleRate*2;ruido=ctx.createBuffer(1,n,ctx.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  // sala: reverberação curta
  const L=ctx.sampleRate*1.9,imp=ctx.createBuffer(2,L,ctx.sampleRate);
  for(let c=0;c<2;c++){const x=imp.getChannelData(c);for(let i=0;i<L;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}
  const rev=ctx.createConvolver();rev.buffer=imp;const rg=ctx.createGain();rg.gain.value=.3;rev.connect(rg).connect(saida);
  musica=ctx.createGain();musica.gain.value=.34;musica.connect(saida);musica.connect(rev);saida.rev=rev;
  relogioMus=ctx.currentTime+.2;timer=setInterval(agenda,120);
}
export function alternar(v){ligado=v;if(ctx)saida.gain.setTargetAtTime(v?.9:0,ctx.currentTime,.03)}
export function pausar(p){if(ctx)p?ctx.suspend():ctx.resume()}
const hz=m=>440*2**((m-69)/12);
function tom(f,t,dur,g,{tipo='sine',ate,dest=saida,ataque=.004,sala=0}={}){
  const o=ctx.createOscillator(),a=ctx.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(ate)o.frequency.exponentialRampToValueAtTime(ate,t+dur);
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+ataque);if(dest===musica)a.gain.exponentialRampToValueAtTime(g*.22,t+dur*.8);a.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(a).connect(dest);if(sala){const s=ctx.createGain();s.gain.value=sala;a.connect(s).connect(saida.rev)}o.start(t);o.stop(t+dur+.02)}
function sopro(t,dur,g,f,q=1,tipo='bandpass',f2){
  const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),a=ctx.createGain();s.buffer=ruido;s.loop=true;b.type=tipo;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+dur);b.Q.value=q;
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.003);a.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(b).connect(a).connect(saida);s.start(t,Math.random());s.stop(t+dur+.02)}
const madeira=(t,g=1)=>{tom(190,t,.12,.5*g,{ate:95});tom(430,t,.06,.22*g,{ate:310});tom(1130,t,.03,.1*g);sopro(t,.035,.4*g,2300,.8)};
const sons={
  pegar(t){tom(620,t,.05,.1,{ate:760});sopro(t,.05,.12,3200,1)},
  encaixe(t){madeira(t);tom(196,t,.3,.08,{sala:.4})},
  perfeito(t){madeira(t,1.1);[74,78,81,86].forEach((m,i)=>{const s=t+i*.055;tom(hz(m),s,1.5,.13,{sala:.6});tom(hz(m)*2.76,s,.5,.035,{sala:.5})})},
  falha(t){tom(120,t,.4,.6,{ate:46});sopro(t,.14,.45,700,.7);[0,.07,.13,.21].forEach((d,i)=>sopro(t+d,.05,.2-.03*i,1900-250*i,1.4));tom(hz(53),t+.05,.55,.11,{tipo:'triangle',ate:hz(50),sala:.5})},
  fora(t){tom(135,t,.14,.42,{ate:80});sopro(t,.05,.2,900,.7);sopro(t+.08,.22,.1,1400,.6,'bandpass',500)},
  mensagem(t){[0,.16].forEach(d=>{tom(172,t+d,.11,.22,{tipo:'triangle'});sopro(t+d,.1,.07,420,2)});tom(1318,t+.34,.5,.09,{sala:.4});tom(1760,t+.44,.7,.08,{sala:.4})},
  alarme(t){for(let i=0;i<14;i++){const d=Math.floor(i/7)*.75+(i%7)*.055;tom(2350,t+d,.12,.1);tom(3120,t+d+.02,.1,.06)}},
  pagina(t){sopro(t,.55,.2,900,.7,'bandpass',2600);sopro(t+.12,.35,.12,2600,1.2);madeira(t+.75,.3)},
  sapo(t){tom(1480,t,.09,.09);tom(2210,t,.16,.05,{sala:.4});madeira(t,.22)},
  voltar(t){sopro(t,2.1,.16,300,.8,'bandpass',3400);for(let i=0;i<22;i++){const d=2.1*Math.sqrt(i/22);sopro(t+d,.014,.12,4400,3);tom(2300-i*30,t+d,.014,.03)}tom(hz(50),t+2.1,2.4,.2,{sala:.6});tom(hz(69),t+2.12,2.4,.1,{sala:.7});tom(hz(78),t+2.2,2.4,.08,{sala:.7})},
  pronto(t){[62,69,74,78,81].forEach((m,i)=>tom(hz(m),t+i*.09,2.2,.12,{sala:.7}))}
};
export function tocar(n){registro.push({som:n,t:performance.now()});if(registro.length>400)registro.shift();if(ctx&&ctx.state==='running')sons[n](ctx.currentTime)}
// Trilha: Ré maior, 76 bpm, piano elétrico suave e baixo
const acordes=[[50,57,61,64,66],[47,54,57,62,66],[43,55,59,62,69],[45,52,59,61,64]],mel=[78,-1,76,-1,-1,73,-1,-1,74,-1,-1,69,71,-1,-1,-1,73,-1,71,-1,-1,69,-1,-1,66,-1,69,-1,-1,-1,-1,-1];
function agenda(){if(ctx.state!=='running')return;if(relogioMus<ctx.currentTime)relogioMus=ctx.currentTime+.05;const c=60/76/2;
  while(relogioMus<ctx.currentTime+.4){const k=passo%32,a=acordes[k>>3],t=relogioMus,o={dest:musica,ataque:.015};
    if(k%8===0){tom(hz(a[0]-12),t,c*8,.24,o);a.slice(1).forEach((m,i)=>tom(hz(m),t+i*.02,c*8.4,.09,{...o,ataque:.05}))}
    else if(k%2===0)tom(hz(a[1+(k/2)%4]+12),t,c*3,.055,o);
    if(mel[k]>0&&(passo>>5)%2)tom(hz(mel[k]),t,c*4,.12,o);
    passo++;relogioMus+=c}}
