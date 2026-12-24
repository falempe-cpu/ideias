// Testa as jogadas com arrastar de verdade: node teste.mjs [pasta para capturas]
import {createRequire} from 'module';import {fileURLToPath} from 'url';const require=createRequire(import.meta.url);const {chromium}=require('playwright');
const url=new URL('./prova-visual.html',import.meta.url).href,dir=process.argv[2];let ruim=0;const ok=(n,c,x='')=>{console.log(c?'ok  ':'ERRO',n,x);if(!c)ruim++};
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const nova=async(nome,w,h,opt={},alto=false)=>{const c=await b.newContext({viewport:{width:w,height:h},...opt});const p=await c.newPage();p.nome=nome;p.on('pageerror',e=>ok(nome+' sem erro de código',false,e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))ok('sem acesso à rede',false,r.url())});
  await p.addInitScript(()=>{const o=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...a){if(d===this.context.destination&&!window.__an){window.__an=this.context.createAnalyser();__an.fftSize=32768;o.call(this,__an)}return o.call(this,d,...a)}});
  await p.goto(url);await p.waitForFunction('window.__jogo',null,{timeout:30000});await p.evaluate(v=>__jogo.forcar(v),alto);if(!dir)await p.evaluate('__jogo.desenhar=false');await p.click('#comecar');return p};
const calma=p=>p.waitForFunction('!__jogo.ocupado()',null,{timeout:20000});
const foto=async(p,n)=>{if(!dir)return;await p.evaluate(()=>{__jogo.desenhar=false});await p.waitForTimeout(150);await p.screenshot({path:`${dir}/${p.nome}-${n}.png`});await p.evaluate(()=>{__jogo.desenhar=true})};
const arrastar=async(p,id,destino,meio)=>{await calma(p);const de=await p.evaluate(i=>__jogo.deBloco(i),id);await p.mouse.move(...de);await p.mouse.down();
  // corrige a paralaxe do bloco erguido até o destaque chegar ao destino
  let [x,y]=destino;await p.mouse.move(x,y,{steps:4});if(meio)await foto(p,meio);await p.mouse.up();await calma(p);return p.evaluate(i=>({casa:__jogo.blocos.find(b=>b.id===i).casa,fala:document.querySelector('#fala p').textContent,sons:__jogo.sons.map(s=>s.som).filter(s=>s!=='tique'&&s!=='pegar'),conta:document.querySelector('#conta').textContent}),id)};
const casa=(p,i,n)=>p.evaluate(([i,n])=>__jogo.deCasa(i,n),[i,n]);
async function partida(nome,w,h,opt,alto){const p=await nova(nome,w,h,opt,alto);await p.waitForTimeout(500);let r;
  r=await arrastar(p,'modulo1',[w*.5,h*.12]);ok(nome+' errar o alvo devolve o bloco',r.casa<0&&r.sons.at(-1)==='fora');
  r=await arrastar(p,'modulo1',await casa(p,0,3),'arrasto');ok(nome+' acerto perfeito',r.casa===0&&r.sons.at(-1)==='perfeito',`casa ${r.casa}`);await foto(p,'perfeito');
  r=await arrastar(p,'roteiro',await casa(p,1,1));ok(nome+' horário ocupado recusa',r.casa<0&&r.sons.at(-1)==='fora',`casa ${r.casa}`);
  r=await arrastar(p,'relatorio',await casa(p,3,2));ok(nome+' relatório',r.casa===3,`casa ${r.casa}`);
  r=await arrastar(p,'modulo2',await casa(p,8,3));ok(nome+' tentação cabe com aviso',r.casa===8&&r.sons.at(-1)==='encaixe',`casa ${r.casa}`);
  r=await arrastar(p,'reuniao',await casa(p,12,2));ok(nome+' reunião',r.casa===12,`casa ${r.casa}, ${r.conta}`);
  r=await arrastar(p,'roteiro',await casa(p,5,1));ok(nome+' 11 casas ainda valem',r.casa===5&&r.conta.startsWith('11'),r.conta);
  r=await arrastar(p,'emails',await casa(p,6,1));ok(nome+' 12 casas falham',r.casa<0&&r.sons.includes('falha')&&r.conta.startsWith('11'),r.fala);await foto(p,'falha');
  r=await arrastar(p,'modulo2',[w*.5,h*.12]);r=await arrastar(p,'emails',await casa(p,6,1));ok(nome+' 9 casas',r.conta.startsWith('9'),r.conta);
  await p.waitForFunction('__jogo.estado().verRel&&__jogo.estado().abrir>.995',null,{timeout:25000});ok(nome+' agenda pronta abre o relógio',(await p.textContent('#fala p')).startsWith('Agenda pronta'));
  if(dir){await p.waitForTimeout(alto?6000:2500);await foto(p,'relogio')}await p.context().close()}
async function teclado(){const p=await nova('teclado',390,844,{reducedMotion:'reduce'});await p.focus('#teclado button');await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');await calma(p);ok('teclado encaixa às 8h30',await p.evaluate(()=>__jogo.blocos[0].casa)===1);
  const larg=await p.evaluate(()=>document.documentElement.scrollWidth);ok('sem rolagem lateral',larg<=390);await p.context().close()}
async function som(){const p=await nova('som',390,844);const r=await p.evaluate(async()=>{const s=await new Promise(r=>setTimeout(r,2500)),d=new Float32Array(__an.fftSize);__an.getFloatTimeDomainData(d);let m=0,q=0;for(const v of d){m=Math.max(m,Math.abs(v));q+=v*v}return{estado:__an.context.state,tempo:__an.context.currentTime,pico:m,rms:Math.sqrt(q/d.length)}});ok('trilha soa sem distorcer',r.estado==='running'&&r.rms>.005&&r.pico<1,JSON.stringify(r));
  // sincronia: o som sai no quadro em que o bloco toca a agenda
  const t=await p.evaluate(()=>new Promise(res=>{const b=__jogo.blocos[0];const bt=document.querySelector('#teclado button');let y;const n=__jogo.sons.length;bt.click();(function q(){if(__jogo.sons.length>n)res({y:b.g.position.y,t:performance.now()-__jogo.sons.at(-1).t});else requestAnimationFrame(q)})()}));ok('som no contato',Math.abs(t.y-.32)<.001,JSON.stringify(t));
  const pk=await p.evaluate(async()=>{await new Promise(r=>setTimeout(r,350));const d=new Float32Array(__an.fftSize);__an.getFloatTimeDomainData(d);return Math.max(...d.map(Math.abs))});ok('acerto não distorce',pk<1,pk.toFixed(2));await p.context().close()}
if(dir){const cenas=async(nome,w,h,opt)=>{const p=await nova(nome,w,h,opt,true),L=v=>p.evaluate(v=>{__jogo.desenhar=v},v);await L(false);await p.waitForTimeout(400);
    await arrastar(p,'relatorio',await casa(p,3,2));const de=await p.evaluate(()=>__jogo.deBloco('modulo1')),ate=await casa(p,0,3);await p.mouse.move(...de);await p.mouse.down();await L(true);await p.mouse.move(ate[0]+20,ate[1]+40);await p.waitForTimeout(150);await foto(p,'arrasto');await p.mouse.move(...ate);await p.waitForTimeout(700);await p.mouse.up();await calma(p);await foto(p,'perfeito');
    await L(false);await p.click('#relogio');await p.waitForFunction('__jogo.estado().abrir>.999');await p.waitForTimeout(1500);await L(true);await p.waitForTimeout(700);await foto(p,'relogio');await p.context().close()};
  await Promise.all([cenas('celular',390,844,{hasTouch:true}),cenas('computador',1280,720,{})])}
else{await Promise.all([partida('celular',390,844,{hasTouch:true}),partida('computador',1280,720,{}),teclado()]);await som()}
await b.close();console.log(ruim?`${ruim} falha(s)`:'tudo certo');process.exit(ruim?1:0);
