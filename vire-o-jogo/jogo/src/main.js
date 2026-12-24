import * as T from 'three';import * as M from './materiais.js';import {criarPalco,YP} from './palco.js';import * as S from './som.js';import * as X from './textos.js';
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),CH='vire-o-jogo-1';
let E={fase:0,pts:{},volta:{},plano:{}};try{const s=JSON.parse(localStorage.getItem(CH));if(s&&s.pts)E={...E,...s}}catch{}
const salvar=()=>{try{localStorage.setItem(CH,JSON.stringify(E))}catch{}};
const V=(x,z,y=.151)=>new T.Vector3(x,y,z),fator=[1,.6,.3],pausa=ms=>new Promise(r=>setTimeout(r,ms));
let P,resolver=null;
/* ---------- textos na tela ---------- */
const caixa=$('painel').firstElementChild;
function dizer(t,bt='Continuar'){return new Promise(res=>{$('fala').firstElementChild.textContent=t;$('seguir').textContent=bt;$('fala').hidden=false;$('seguir').onclick=()=>{$('fala').hidden=true;res()}})}
// botoes: [texto, classe]; devolve o índice escolhido
function painel(html,botoes=[['Continuar','forte']],{baixo=false,validar}={}){return new Promise(res=>{caixa.innerHTML=html;const a=document.createElement('div');a.className='acoes';botoes.forEach(([t,c],i)=>{const b=document.createElement('button');b.textContent=t;b.className=c||'';b.onclick=()=>{if(validar&&validar(i)===false)return;$('painel').hidden=true;$('painel').className='';P.reenquadrar();res(i)};a.append(b)});caixa.append(a);$('painel').className=baixo?'baixo':'';$('painel').hidden=false;caixa.scrollTop=0;P.reenquadrar()})}
function teclas(l){$('teclado').replaceChildren(...l.map(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(resolver&&!P.ocupado()&&$('fala').hidden&&$('painel').hidden)f()};return b}))}
const topo=(t,s)=>{$('titulo').textContent=t;$('conta').textContent=s};
/* ---------- interação: uma jogada por vez ---------- */
const jogada=()=>new Promise(r=>{resolver=r});
const joga=v=>{const r=resolver;resolver=null;r&&r(v)};
const vai=(p,para,o)=>new Promise(r=>P.mover(p,para,{...o,fim:r}));
const fora=p=>{P.mover(p,p.g.position.clone().setY(p.base),{dur:.13,arco:0,esc:p.g.scale.x,fim:()=>{S.tocar('fora');P.casa(p)}})};
const devolver=(p,som)=>{S.tocar(som);if(som==='falha')P.tremer();P.mover(p,p.origem,{dur:.7,arco:1.5,giro:som==='falha'?Math.PI*2:0,fim:()=>S.tocar('encaixe')})};
const quieto=async()=>{while(P.ocupado())await pausa(30)};
const pontuar=(k,v)=>{E.pts[k]=v;E.fase=k;salvar()};
/* ---------- 1. tipo de tarefa ---------- */
async function classificar(){
  topo('Segunda-feira','1 de 5: Qual o tipo?');P.limpar();const w=3.2,h=2.9,pilha=[0,0,0,0];
  const pos=[[-1.68,1.45],[1.68,1.45],[-1.68,4.5],[1.68,4.5]];X.TIPOS.forEach(([,t,s,c],i)=>P.folha(w,h,M.bandeja(t,s,c,w,h),...pos[i]));P.alvos=pos.map(([x,z])=>({x,z,w,h}));
  let atual;const mao=r=>r?V(0,7.2):V(6.7,3);
  P.fase(r=>{if(atual){atual.origem.copy(mao(r));if(atual.alvo<0&&!atual.an)atual.g.position.copy(atual.origem)}return r?[-3.4,3.4,0,8.1]:[-3.4,9.5,0,6.1]});
  await painel('<h2>Que tipo de tarefa é esta?</h2><p>São 8h de novo, e oito tarefas chegam à mesa do Júnior.</p><p>Arraste cada uma para a bandeja certa.</p>',[['Começar','forte']]);
  let soma=0;
  for(const[n,[t,tipo,certo,dica]]of X.TAREFAS.entries()){
    topo('Segunda-feira',`1 de 5: tarefa ${n+1} de 8`);atual=P.peca('t'+n,t,'',5.4,1.7);atual.origem.copy(mao(P.retrato));atual.g.position.copy(atual.origem).add(new T.Vector3(P.retrato?0:4,.2,P.retrato?4:0));P.mover(atual,atual.origem,{dur:.45,arco:.15,fim:()=>S.tocar('encaixe')});
    const alvo=X.TIPOS.findIndex(x=>x[0]===tipo);teclas(X.TIPOS.map(([,nome],i)=>[`${t}: ${nome}`,()=>joga({a:i})]));
    for(let tent=0;;){
      P.ev.soltar=(p,a)=>a<0?fora(p):joga({a});P.ev.toqueAlvo=a=>{if(!P.ocupado())joga({a})};P.ev.toque=p=>P.casa(p);
      const{a}=await jogada(),[x,z]=pos[a];
      if(a===alvo){P.dica(null);atual.solta=false;atual.alvo=a;await vai(atual,V(x,z-h/2+1.58+pilha[a]*.42,YP-.1+pilha[a]*.13),{dur:.24,arco:.35,esc:.52});pilha[a]++;S.tocar(tent?'encaixe':'perfeito');if(!tent)P.festejar({g:atual.g,w:2.8,h:.9});soma+=fator[Math.min(tent,2)];await dizer(certo);break}
      tent++;await vai(atual,V(x,z,YP),{dur:.18,arco:0});devolver(atual,'falha');if(tent>=2)P.dica(P.alvos[alvo]);await dizer(tent>=2?`${dica} A bandeja certa está iluminada.`:dica)}
  }
  pontuar(1,3*soma/8);await painel('<h2>Nem tudo que grita é importante</h2><p>As importantes trazem os maiores resultados. As urgentes consomem o tempo delas. As secundárias só ocupam.</p><p>E a importante que fica para depois vira urgente.</p>');
}
/* ---------- quadro numerado, usado em 2 e 4 ---------- */
function montarQuadro(titulo,n,dados,lin0){
  P.limpar();const W=5,L=1.4,TP=.75,H=TP+n*L+.1,CW=3.3,CH_=1.26;P.folha(W,H,M.quadro(titulo,n,W,H,TP,L),0,H/2);P.alvos=[...Array(n)].map((_,i)=>({x:.62,z:TP+L*(i+.5),w:CW,h:CH_}));
  const ps=dados.map(([id,t,s])=>P.peca(id,t,s,CW,CH_)),vagas=Array(n).fill(null),lugar=i=>V(P.alvos[i].x,P.alvos[i].z,YP);
  P.fase(r=>{ps.forEach((p,i)=>{const c=i%2,l=i>>1;p.origem.copy(r?V((c?1:-1)*1.7,H+.95+l*1.36):V(5.1+c*3.4,lin0+l*1.42));if(p.alvo<0&&!p.an)p.g.position.copy(p.origem)});return r?[-3.4,3.4,0,H+.25+Math.ceil(ps.length/2)*1.36]:[-2.7,10.2,0,H]});
  const tira=p=>{const i=vagas.indexOf(p);if(i>=0)vagas[i]=null;p.alvo=-1};
  const poe=(p,i)=>{tira(p);const o=vagas[i];if(o){tira(o);P.casa(o)}vagas[i]=p;p.alvo=i;P.mover(p,lugar(i),{dur:.17,arco:0,fim:()=>{S.tocar('encaixe');if(vagas.every(Boolean)&&vagas.every(q=>!q.an))joga({})}})};
  const toque=p=>{if(p.alvo>=0){tira(p);P.casa(p)}else{const i=vagas.indexOf(null);i<0?P.casa(p):poe(p,i)}};
  return{ps,vagas,tira,async vez(){await quieto();if(vagas.every(Boolean))return;P.ev.toqueAlvo=()=>{};P.ev.soltar=(p,a)=>{if(a<0){tira(p);fora(p)}else poe(p,a)};P.ev.toque=toque;teclas(ps.map(p=>[p.texto,()=>toque(p)]));await jogada();await quieto()}}
}
/* ---------- 2. só três ---------- */
async function soTres(){
  topo('Segunda-feira','2 de 5: Só três');const q=montarQuadro('As três do dia',3,X.SEIS,.72),boas=X.SEIS.filter(s=>s[3]).map(s=>s[0]);
  await painel('<h2>Escolha só três</h2><p>Poucas tarefas geram a maior parte do resultado. Pergunte: se Júnior pudesse fazer só uma coisa hoje, qual seria? E depois, quais outras duas?</p><p>Leve três peças para a folha. A ordem ainda não conta.</p>',[['Escolher','forte']]);
  for(let tent=0;;tent++){await q.vez();const mas=q.vagas.filter(p=>!boas.includes(p.id));if(!tent&&!q.vagas.some(p=>p.id==='instrutores')){E.volta.instrutores=1;salvar()}
    if(!mas.length){S.tocar('perfeito');q.vagas.forEach(P.festejar);pontuar(2,3*fator[Math.min(tent,2)]);await dizer('Essas três sustentam o projeto. Escolher também é decidir o que não será feito hoje.');return}
    for(const p of mas){q.tira(p);devolver(p,'falha')}await quieto();const porque=mas.map(p=>X.SEIS.find(s=>s[0]===p.id)[4]).join(' ');await dizer(tent?'O curso só abre com três coisas: fornecedor com novo prazo, módulo 1 pronto e instrutores confirmados.':porque+' O que faria o curso não acontecer?')}
}
/* ---------- 3. o sapo ---------- */
async function oSapo(){
  topo('Segunda-feira','3 de 5: Qual é o sapo?');P.limpar();const s=P.sapo,c=[['fornecedor','Conversa difícil com o fornecedor','É uma das três do dia'],['arquivo','Reorganizar o arquivo morto','Chato e demorado']].map(([id,t,sub],i)=>{const p=P.peca(id,t,sub,3.25,2.5);p.solta=false;p.g.position.copy(V(i?1.7:-1.7,1.35));return p});
  P.alvos=c.map(p=>({x:p.g.position.x,z:p.g.position.z,w:p.w,h:p.h,y:.32}));s.emJogo=true;s.base=0;
  P.fase(r=>{s.origem.copy(r?V(0,4.5,0):V(6,1.7,0));if(!s.an&&s.alvo<0){s.g.position.copy(s.origem);s.g.rotation.y=0;s.g.scale.setScalar(1.15)}return r?[-3.4,3.4,0,5.6]:[-3.4,7.4,-.4,4]});
  const voltaS=()=>P.mover(s,s.origem,{dur:.45,esc:1.15,fim:()=>S.tocar('sapo')});
  await painel('<h2>Coma primeiro o sapo</h2><p>Sapo é a tarefa importante que a gente evita por ser difícil ou desagradável. Feita logo cedo, ela tira um peso do dia.</p><p>Júnior está evitando estas duas. Ponha o sapo na que ele deve encarar primeiro.</p>',[['Pegar o sapo','forte']]);
  teclas(c.map((p,i)=>[p.texto,()=>joga({a:i})]));
  for(let tent=0;;tent++){P.ev.toque=voltaS;P.ev.soltar=(p,a)=>{if(a<0)P.mover(p,p.g.position.clone().setY(0),{dur:.13,arco:0,esc:1.15,fim:()=>{S.tocar('fora');voltaS()}});else joga({a})};P.ev.toqueAlvo=a=>{if(!P.ocupado())joga({a})};
    const{a}=await jogada();s.alvo=a;await vai(s,new T.Vector3(P.alvos[a].x+.95,.3,P.alvos[a].z+.55),{dur:.25,arco:.4,esc:.85});
    if(!a){S.tocar('sapo');S.tocar('perfeito');P.festejar({g:s.g,w:1.4,h:1.4});pontuar(3,3*fator[Math.min(tent,2)]);await dizer('É desagradável e está entre as três. Esse é o sapo que vale comer cedo.');break}
    S.tocar('falha');P.tremer();s.alvo=-1;voltaS();await quieto();await dizer('O arquivo é chato, mas não está entre as três do dia. Nem todo sapo merece prioridade.')}
  s.emJogo=false;s.alvo=-1;s.g.scale.setScalar(1);
}
/* ---------- 4. a ordem ---------- */
async function aOrdem(){
  topo('Segunda-feira','4 de 5: Em que ordem?');const q=montarQuadro('A ordem do dia',4,X.ORDEM,1.6);
  await painel('<h2>O que vem primeiro?</h2><p>O dia tem duas urgências, um sapo e mais uma tarefa importante.</p><p>Ponha as quatro peças na ordem em que Júnior deve fazer.</p>',[['Ordenar','forte']]);
  for(let tent=0;;tent++){await q.vez();const mas=q.vagas.filter((p,i)=>p.id!==X.CERTA[i]);
    if(!mas.length){S.tocar('perfeito');q.vagas.forEach(P.festejar);pontuar(4,3*fator[Math.min(tent,2)]);await dizer('Primeiro, o que virou urgente. Depois, a urgência nova. Então o sapo e as outras importantes.');break}
    for(const p of mas){q.tira(p);devolver(p,'falha')}await quieto();await dizer(tent?'A ordem é: importante que virou urgente, urgente, sapo e, por fim, a outra importante.':'As peças certas ficaram. Comece pelo prazo que vence hoje, siga com o que acabou de surgir e só então vá para o sapo.')}
  const r=await painel('<h2>Qual destas urgências dava para evitar?</h2><p>Quando uma urgência aparece, vale perguntar isso.</p>',[['O relatório semanal'],['O levantamento da Juliana']]);
  await dizer(r?'O levantamento surgiu na hora. Já o relatório é de toda semana: feito com antecedência, ele nem viraria urgência.':'Isso. Ele é de toda semana. Feito com antecedência, nem viraria urgência.');
}
/* ---------- 5. o pedido do Davi ---------- */
async function pedidoDavi(){
  topo('Segunda-feira','5 de 5: O pedido');P.limpar();P.celular(M.conversa('Davi','Você monta minha apresentação? É rapidinho.',3.3,4.6),3.3,4.6).position.set(0,0,2.5);P.fase(r=>r?[-2.5,2.5,0,5]:[-3.4,4,0,5]);teclas([]);S.tocar('mensagem');
  await painel('<h2>Chegou uma mensagem</h2><p>Davi é um colega querido. Mas, quando alguém empurra uma tarefa, empurra também a prioridade dela.</p><p>Respire cinco segundos antes de responder.</p>',[['Responder','forte']],{baixo:true});
  const ja=new Set();
  for(let tent=0;;tent++){const l=X.DAVI.filter((_,i)=>!ja.has(i));const i=await painel('<h2>“Você monta minha apresentação? É rapidinho.”</h2><p>O que Júnior responde?</p>',l.map(d=>[d[0],'fala']),{baixo:true}),d=l[i];
    if(d[1]){S.tocar('perfeito');pontuar(5,3*fator[Math.min(tent,2)]);await dizer(d[2]+' Se ele insistir, aí sim vale repensar.');return}
    if(!tent&&d[0].startsWith('Claro')){E.volta.davi=1;salvar()}ja.add(X.DAVI.indexOf(d));S.tocar('falha');P.tremer();await dizer(d[2]+' Tente outra resposta.')}
}
/* ---------- abertura e fim ---------- */
let folhaLista;function porLista(tit,itens,ok){P.limpar();folhaLista=P.folha(5.6,6.2,M.lista(tit,itens,ok,5.6,6.2),0,3.2);P.fase(r=>r?[-3.4,3.4,0,6.4]:[-3.4,5,0,6.4]);teclas([])}
async function abertura(){
  P.luz(0);P.rel.hora(18);topo('Vire o Jogo','');porLista('Segunda-feira',X.ANTES,[4]);
  const tem=E.fase>0&&E.fase<6;
  const r=await painel(`<h1 class="capa">Vire o Jogo</h1><h2>A semana do Júnior</h2><p>Um dia que deu errado, e você no lugar dele. Cinco desafios, cerca de oito minutos.</p><p>Baseado no livro de Fábio Vargas Souza.</p>`,tem?[['Continuar de onde parei','forte'],['Começar do início']]:[['Jogar','forte']],{baixo:true});
  S.iniciar();P.contar();if(tem&&!r){P.luz(1);P.rel.hora(8);return}
  E={fase:0,pts:{},volta:{},plano:E.plano||{}};salvar();topo('Segunda-feira','18h');
  for(const t of X.ABERTURA)await painel(`<p>${t}</p>`,undefined,{baixo:true});
  await painel('<h2>E se você pudesse recomeçar este dia?</h2>',[['Voltar para as 8h','forte']],{baixo:true});
  S.tocar('voltar');await new Promise(f=>P.transicao(2.2,k=>{P.luz(k);const h=18-10*k;P.rel.hora(h);$('conta').textContent=`${Math.floor(h)}h`},f));folhaLista.trocar(M.lista('Segunda-feira',X.ANTES,[],5.6,6.2));$('conta').textContent='8h';await pausa(500);
}
async function resultado(){
  porLista('Segunda-feira',X.DEPOIS,[0,1,2,3,4]);await new Promise(f=>P.transicao(1.6,k=>{P.luz(1-k*.75);P.rel.hora(8+9*k)},f));S.tocar('pronto');topo('Segunda-feira','17h');
  const p=Math.round([1,2,3,4,5].reduce((s,k)=>s+(E.pts[k]||0),0)),nivel=p>=12?'Jogo virado':p>=8?'Virada em andamento':'Ocupado, ainda não produtivo';
  const v=[];if(E.volta.instrutores)v.push('Os instrutores ficaram fora da sua primeira escolha. No dia a dia, eles voltariam na quarta como urgência.');if(E.volta.davi)v.push('Seu primeiro impulso foi aceitar o pedido do Davi. Essa hora faria falta na quarta.');
  await painel(`<h2>${nivel}</h2><p class="pontos">${p} de 15</p><p>No primeiro dia, Júnior fez uma das cinco ações. Desta vez, cuidou das duas urgências e das três prioridades, e saiu às 17h.</p>${v.map(t=>`<p>${t}</p>`).join('')}`,[['Montar meu plano','forte']],{baixo:true});
}
async function plano(){
  topo('Seu amanhã','');const c=E.plano;const val=k=>esc(c[k]||'');
  const texto=()=>{const n=[c.p1,c.p2,c.p3].map(x=>(x||'').trim());return['Meu plano para amanhã','',...n.map((t,i)=>t&&`${i+1}. ${t}${c.sapo===String(i+1)?' (meu sapo: começo por aqui)':''}`),c.evitar&&`Urgência que posso evitar: ${c.evitar}`,c.nao&&`Vou dizer não a: ${c.nao}`].filter((x,i)=>x||i===1).join('\n')};
  const f=painel(`<h2>Agora, o seu dia</h2><p>No fim de amanhã, que três coisas você quer ter realizado?</p>
<label for="p1">Primeira</label><input id="p1" maxlength="90" autocomplete="off" value="${val('p1')}"><label for="p2">Segunda</label><input id="p2" maxlength="90" autocomplete="off" value="${val('p2')}"><label for="p3">Terceira</label><input id="p3" maxlength="90" autocomplete="off" value="${val('p3')}">
<label for="sapo">Qual delas é o seu sapo?</label><select id="sapo"><option value="">Escolher</option><option value="1">A primeira</option><option value="2">A segunda</option><option value="3">A terceira</option></select>
<label for="evitar">Que urgência você pode evitar? (opcional)</label><input id="evitar" maxlength="90" autocomplete="off" value="${val('evitar')}"><label for="nao">A que você precisa dizer não? (opcional)</label><input id="nao" maxlength="90" autocomplete="off" value="${val('nao')}">
<p id="aviso" role="status"></p>`,[['Copiar meu plano','forte'],['Terminar']],{validar:i=>{if(i)return true;const t=texto(),a=$('aviso');if(!c.p1?.trim()){a.textContent='Escreva pelo menos a primeira.';$('p1').focus();return false}
    const ok=()=>a.textContent='Plano copiado. Cole nas suas notas ou mande para você mesmo.',nao=()=>{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.append(x);x.select();let r=false;try{r=document.execCommand('copy')}catch{}x.remove();r?ok():a.textContent='Não consegui copiar neste aparelho. Tire uma foto da tela para guardar.'};
    navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(ok,nao):nao();return false}});
  $('sapo').value=c.sapo||'';for(const k of['p1','p2','p3','sapo','evitar','nao'])$(k).oninput=e=>{c[k]=e.target.value;salvar()};
  await f;
}
async function convite(){
  topo('Vire o Jogo','');E.fase=6;salvar();
  const f=painel(`<h2>Prioridade é só o começo</h2><p>O livro completa o ciclo: energia para render, tempo com folga e foco para terminar o que importa.</p><div class="acoes"><a href="${X.LIVRO}" target="_blank" rel="noopener">Conhecer o livro Vire o Jogo</a></div>`,[['Jogar de novo']],{baixo:true});
  await f;E={fase:0,pts:{},volta:{},plano:E.plano};salvar();
}
async function partida(){await abertura();const fs=[classificar,soTres,oSapo,aOrdem,pedidoDavi];for(let i=E.fase;i<5;i++)await fs[i]();await resultado();await plano();await convite()}
/* ---------- início ---------- */
async function comecar(){
  await Promise.all(['700 40px Barlow','500 40px Barlow'].map(f=>document.fonts.load(f)));P=criarPalco($('cena'));
  P.ev.podePegar=()=>!!resolver&&$('fala').hidden&&$('painel').hidden;P.ev.toqueSapo=()=>{if(resolver&&$('fala').hidden&&$('painel').hidden&&!P.ocupado()){S.tocar('sapo');dizer('Você achou o sapo. Se houver dois para comer, comece pelo mais feio e mais gordo.')}};
  const guarda=f=>(...a)=>{if(resolver&&$('fala').hidden&&$('painel').hidden)f(...a)};let alvoF=()=>{};Object.defineProperty(P.ev,'toqueAlvo',{get:()=>alvoF,set:f=>{alvoF=guarda(f)}});
  P.margens(r=>{const seg=$('seguro').offsetHeight+14,b=!$('painel').hidden&&$('painel').className==='baixo';return b?r?[8,Math.min(innerHeight*.66,caixa.offsetHeight+24),8]:[Math.min(innerWidth*.45,440),14,8]:[8,seg,8]});
  let som=true;$('som').onclick=()=>{som=!som;S.alternar(som);$('som').setAttribute('aria-pressed',som)};
  P.aoEfeitos(v=>$('efeitos').setAttribute('aria-pressed',v));$('efeitos').onclick=()=>P.efeitos(!P.qual,true);
  document.addEventListener('visibilitychange',()=>S.pausar(document.hidden));$('cena').addEventListener('webglcontextlost',e=>{e.preventDefault();$('erro').hidden=false});$('cena').addEventListener('webglcontextrestored',()=>$('erro').hidden=true);
  window.__jogo={P,S,estado:()=>E,livre:()=>!!resolver&&!P.ocupado()&&P.parada(),deAlvo:i=>P.tela(new T.Vector3(P.alvos[i].x,YP,P.alvos[i].z)),dePeca:id=>P.tela((id==='sapo'?P.sapo:P.pecas.find(p=>p.id===id)).g.position)};
  P.ligar();for(;;)await partida();
}
comecar().catch(e=>{console.error(e);$('erro').hidden=false});
