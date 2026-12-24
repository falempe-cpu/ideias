import * as T from 'three';import * as M from './materiais.js';import {criarPalco,YP} from './palco.js';import * as S from './som.js';import * as X from './textos.js';
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),CH='vire-o-jogo-2';
let E={fase:0,dia:1,fim:false,pts:{},volta:{},plano:{}};try{const s=JSON.parse(localStorage.getItem(CH));if(s&&s.pts)E={...E,...s}}catch{}
const salvar=()=>{try{localStorage.setItem(CH,JSON.stringify(E))}catch{}};
const V=(x,z,y=.151)=>new T.Vector3(x,y,z),fator=[1,.6,.3],pausa=ms=>new Promise(r=>setTimeout(r,ms));
let P,resolver=null;
/* ---------- textos na tela ---------- */
const caixa=$('painel').firstElementChild;
function dizer(t,bt='Continuar'){return new Promise(res=>{$('fala').firstElementChild.textContent=t;$('seguir').textContent=bt;$('fala').hidden=false;$('seguir').onclick=()=>{$('fala').hidden=true;res()}})}
// botoes: [texto, classe]; devolve o índice escolhido
function painel(html,botoes=[['Continuar','forte']],{baixo=false,validar}={}){return new Promise(res=>{caixa.innerHTML=html;const a=document.createElement('div');a.className='acoes';botoes.forEach(([t,c],i)=>{const b=document.createElement('button');b.textContent=t;b.className=c||'';b.onclick=()=>{if(validar&&validar(i)===false)return;$('painel').hidden=true;$('painel').className='';P.reenquadrar();res(i)};a.append(b)});caixa.append(a);$('painel').className=baixo?'baixo':'';$('painel').hidden=false;caixa.scrollTop=0;P.reenquadrar()})}
function teclas(l){$('teclado').replaceChildren(...l.map(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(resolver&&!P.ocupado()&&$('fala').hidden&&$('painel').hidden)f()};return b}))}
const topo=(t,s)=>{$('titulo').textContent=typeof t==='number'?X.DIAS[t]:t;$('conta').textContent=s};
/* ---------- interação: uma jogada por vez ---------- */
const jogada=()=>new Promise(r=>{resolver=r});
const joga=v=>{const r=resolver;resolver=null;r&&r(v)};
const vai=(p,para,o)=>new Promise(r=>P.mover(p,para,{...o,fim:r}));
const fora=p=>{P.mover(p,p.g.position.clone().setY(p.base),{dur:.13,arco:0,esc:p.g.scale.x,fim:()=>{S.tocar('fora');P.casa(p)}})};
const devolver=(p,som)=>{S.tocar(som);if(som==='falha')P.tremer();P.mover(p,p.origem,{dur:.7,arco:1.5,giro:som==='falha'?Math.PI*2:0,fim:()=>S.tocar('encaixe')})};
const quieto=async()=>{while(P.ocupado())await pausa(30)};
const pontuar=(k,v)=>{E.pts[k]=v;E.fase=k;salvar()};
/* ---------- bandejas: separar tarefas por tipo ---------- */
async function bandejas({dia,cab,tipos,tarefas,intro,fecho,k,vale,item='tarefa'}){
  topo(dia,cab);P.limpar();const lado=tipos.length===4,w=lado?3.2:6.6,h=lado?2.9:1.75,pilha=tipos.map(()=>0),Hz=lado?6:tipos.length*(h+.27);
  const pos=lado?[[-1.68,1.45],[1.68,1.45],[-1.68,4.5],[1.68,4.5]]:tipos.map((_,i)=>[0,h/2+i*(h+.27)]);tipos.forEach(([,t,s,c],i)=>P.folha(w,h,M.bandeja(t,s,c,w,h),...pos[i]));P.alvos=pos.map(([x,z])=>({x,z,w,h}));
  let atual;const mao=r=>r?V(0,Hz+1.2):V(6.7,Hz/2);
  P.fase(r=>{if(atual){atual.origem.copy(mao(r));if(atual.alvo<0&&!atual.an)atual.g.position.copy(atual.origem)}return r?[-3.4,3.4,0,Hz+2.1]:[-3.4,9.5,0,Math.max(Hz,5)]});
  await painel(intro,[['Começar','forte']]);
  let soma=0;const N=tarefas.length;
  for(const[n,[t,tipo,certo,dica]]of tarefas.entries()){
    topo(dia,`${cab.split(':')[0]}: ${item} ${n+1} de ${N}`);atual=P.peca('t'+n,t,'',5.4,1.7);atual.origem.copy(mao(P.retrato));atual.g.position.copy(atual.origem).add(new T.Vector3(P.retrato?0:4,.2,P.retrato?4:0));P.mover(atual,atual.origem,{dur:.45,arco:.15,fim:()=>S.tocar('encaixe')});
    const alvo=tipos.findIndex(x=>x[0]===tipo);teclas(tipos.map(([,nome],i)=>[`${t}: ${nome}`,()=>joga({a:i})]));
    for(let tent=0;;){
      P.ev.soltar=(p,a)=>a<0?fora(p):joga({a});P.ev.toqueAlvo=a=>{if(!P.ocupado())joga({a})};P.ev.toque=p=>P.casa(p);
      const{a}=await jogada(),[x,z]=pos[a];
      if(a===alvo){P.dica(null);atual.solta=false;atual.alvo=a;const q=pilha[a]++;await vai(atual,lado?V(x,z-h/2+1.58+q*.42,YP-.1+q*.13):V(x+(q%2?1.55:-1.55),z-h/2+1.23,YP-.1),{dur:.24,arco:.35,esc:.52});S.tocar(tent?'encaixe':'perfeito');if(!tent)P.festejar({g:atual.g,w:2.8,h:.9});soma+=fator[Math.min(tent,2)];await dizer(certo);break}
      tent++;await vai(atual,V(x,z,YP),{dur:.18,arco:0});devolver(atual,'falha');if(tent>=2)P.dica(P.alvos[alvo]);await dizer(tent>=2?`${dica} A bandeja certa está iluminada.`:dica)}
  }
  pontuar(k,vale*soma/N);await painel(fecho);
}
const classificar=()=>bandejas({dia:1,cab:'1 de 5: Qual o tipo?',tipos:X.TIPOS,tarefas:X.TAREFAS,k:1,vale:3,intro:'<h2>Que tipo de tarefa é esta?</h2><p>São 8h de novo, e oito tarefas chegam à mesa do Júnior.</p><p>Arraste cada uma para a bandeja certa.</p>',
  fecho:'<h2>Nem tudo que grita é importante</h2><p>As importantes trazem os maiores resultados. As urgentes consomem o tempo delas. As secundárias só ocupam.</p><p>E a importante que fica para depois vira urgente.</p>'});
/* ---------- quadro numerado, usado em 2 e 4 ---------- */
function montarQuadro(titulo,n,dados,lin0,rot){
  P.limpar();const W=5,L=1.4,TP=.75,H=TP+n*L+.1,CW=3.3,CH_=1.26;P.folha(W,H,M.quadro(titulo,n,W,H,TP,L,rot),0,H/2);P.alvos=[...Array(n)].map((_,i)=>({x:.62,z:TP+L*(i+.5),w:CW,h:CH_}));
  const ps=dados.map(([id,t,s])=>P.peca(id,t,s,CW,CH_)),vagas=Array(n).fill(null),lugar=i=>V(P.alvos[i].x,P.alvos[i].z,YP);
  P.fase(r=>{ps.forEach((p,i)=>{const c=i%2,l=i>>1;p.origem.copy(r?V((c?1:-1)*1.7,H+.95+l*1.36):V(5.1+c*3.4,lin0+l*1.42));if(p.alvo<0&&!p.an)p.g.position.copy(p.origem)});return r?[-3.4,3.4,0,H+.25+Math.ceil(ps.length/2)*1.36]:[-2.7,10.2,0,H]});
  const tira=p=>{const i=vagas.indexOf(p);if(i>=0)vagas[i]=null;p.alvo=-1};
  const poe=(p,i)=>{tira(p);const o=vagas[i];if(o){tira(o);P.casa(o)}vagas[i]=p;p.alvo=i;P.mover(p,lugar(i),{dur:.17,arco:0,fim:()=>{S.tocar('encaixe');if(vagas.every(Boolean)&&vagas.every(q=>!q.an))joga({})}})};
  const toque=p=>{if(p.alvo>=0){tira(p);P.casa(p)}else{const i=vagas.indexOf(null);i<0?P.casa(p):poe(p,i)}};
  return{ps,vagas,tira,async vez(){await quieto();if(vagas.every(Boolean))return;P.ev.toqueAlvo=()=>{};P.ev.soltar=(p,a)=>{if(a<0){tira(p);fora(p)}else poe(p,a)};P.ev.toque=toque;teclas(ps.map(p=>[p.texto,()=>toque(p)]));await jogada();await quieto()}}
}
/* ---------- 2. só três ---------- */
async function soTres(){
  topo(1,'2 de 5: Só três');const q=montarQuadro('As três do dia',3,X.SEIS,.72),boas=X.SEIS.filter(s=>s[3]).map(s=>s[0]);
  await painel('<h2>Escolha só três</h2><p>Poucas tarefas geram a maior parte do resultado. Pergunte: se Júnior pudesse fazer só uma coisa hoje, qual seria? E depois, quais outras duas?</p><p>Leve três peças para a folha. A ordem ainda não conta.</p>',[['Escolher','forte']]);
  for(let tent=0;;tent++){await q.vez();const mas=q.vagas.filter(p=>!boas.includes(p.id));if(!tent&&!q.vagas.some(p=>p.id==='instrutores')){E.volta.instrutores=1;salvar()}
    if(!mas.length){S.tocar('perfeito');q.vagas.forEach(P.festejar);pontuar(2,3*fator[Math.min(tent,2)]);await dizer('Essas três sustentam o projeto. Escolher também é decidir o que não será feito hoje.');return}
    for(const p of mas){q.tira(p);devolver(p,'falha')}await quieto();const porque=mas.map(p=>X.SEIS.find(s=>s[0]===p.id)[4]).join(' ');await dizer(tent?'O curso só abre com três coisas: fornecedor com novo prazo, módulo 1 pronto e instrutores confirmados.':porque+' O que faria o curso não acontecer?')}
}
/* ---------- 3. o sapo ---------- */
async function oSapo(){
  topo(1,'3 de 5: Qual é o sapo?');P.limpar();const s=P.sapo,c=[['fornecedor','Conversa difícil com o fornecedor','É uma das três do dia'],['arquivo','Reorganizar o arquivo morto','Chato e demorado']].map(([id,t,sub],i)=>{const p=P.peca(id,t,sub,3.25,2.5);p.solta=false;p.g.position.copy(V(i?1.7:-1.7,1.35));return p});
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
  topo(1,'4 de 5: Em que ordem?');const q=montarQuadro('A ordem do dia',4,X.ORDEM,1.6);
  await painel('<h2>O que vem primeiro?</h2><p>O dia tem duas urgências, um sapo e mais uma tarefa importante.</p><p>Ponha as quatro peças na ordem em que Júnior deve fazer.</p>',[['Ordenar','forte']]);
  for(let tent=0;;tent++){await q.vez();const mas=q.vagas.filter((p,i)=>p.id!==X.CERTA[i]);
    if(!mas.length){S.tocar('perfeito');q.vagas.forEach(P.festejar);pontuar(4,3*fator[Math.min(tent,2)]);await dizer('Primeiro, o que virou urgente. Depois, a urgência nova. Então o sapo e as outras importantes.');break}
    for(const p of mas){q.tira(p);devolver(p,'falha')}await quieto();await dizer(tent?'A ordem é: importante que virou urgente, urgente, sapo e, por fim, a outra importante.':'As peças certas ficaram. Comece pelo prazo que vence hoje, siga com o que acabou de surgir e só então vá para o sapo.')}
  const r=await painel('<h2>Qual destas urgências dava para evitar?</h2><p>Quando uma urgência aparece, vale perguntar isso.</p>',[['O relatório semanal'],['O levantamento da Juliana']]);
  await dizer(r?'O levantamento surgiu na hora. Já o relatório é de toda semana: feito com antecedência, ele nem viraria urgência.':'Isso. Ele é de toda semana. Feito com antecedência, nem viraria urgência.');
}
/* ---------- 5. o pedido do Davi ---------- */
async function dialogo({dia,cab,nome,fala,intro,perg,ops,k,vale,errou}){
  topo(dia,cab);P.limpar();P.celular(M.conversa(nome,fala,3.3,4.6),3.3,4.6).position.set(0,0,2.5);P.fase(r=>r?[-2.5,2.5,0,5]:[-3.4,4,0,5]);teclas([]);S.tocar('mensagem');
  await painel(intro,[['Responder','forte']],{baixo:true});const ja=new Set();
  for(let tent=0;;tent++){const l=ops.filter((_,i)=>!ja.has(i));const i=await painel(perg,l.map(d=>[d[0],'fala']),{baixo:true}),d=l[i];
    if(d[1]){S.tocar('perfeito');pontuar(k,vale*fator[Math.min(tent,2)]);await dizer(d[2]);return}
    errou?.(tent,d);ja.add(ops.indexOf(d));S.tocar('falha');P.tremer();await dizer(d[2]+' Tente outra resposta.')}
}
const pedidoDavi=()=>dialogo({dia:1,cab:'5 de 5: O pedido',nome:'Davi',fala:'Você monta minha apresentação? É rapidinho.',k:5,vale:3,ops:X.DAVI.map(d=>d[1]?[d[0],1,d[2]+' Se ele insistir, aí sim vale repensar.']:d),
  intro:'<h2>Chegou uma mensagem</h2><p>Davi é um colega querido. Mas, quando alguém empurra uma tarefa, empurra também a prioridade dela.</p><p>Respire cinco segundos antes de responder.</p>',perg:'<h2>“Você monta minha apresentação? É rapidinho.”</h2><p>O que Júnior responde?</p>',
  errou:(tent,d)=>{if(!tent&&d[0].startsWith('Claro')){E.volta.davi=1;salvar()}}});
/* ---------- terça ---------- */
async function horarioNobre(){
  topo(2,'1 de 6: Horário nobre');P.limpar();const W=6.7,H=5.35,g={x0:.85,cw:1.45,y0:1.15,lh:.95,sl:1.15};P.folha(W,H,M.registro('Energia do Miguel em três dias',X.HORARIOS,['Seg','Ter','Qua'],W,H,g),0,H/2);
  const cx=i=>-W/2+g.x0+g.cw*(i+.5);X.REGISTRO.forEach((l,j)=>[...l].forEach((n,i)=>{const[t,c,a]=X.NIVEL[n];P.bloco(t,c,g.cw-.16,a,g.lh-.16,cx(i),g.y0+g.lh*(j+.5))}));
  const zs=g.y0+g.lh*3+g.sl/2;P.alvos=X.HORARIOS.map((_,i)=>({x:cx(i),z:zs,w:g.cw-.1,h:g.sl-.1}));const p=P.peca('nobre','Horário nobre','',1.36,1);
  P.fase(r=>{p.origem.copy(r?V(0,H+1.05):V(5.6,zs));if(p.alvo<0&&!p.an)p.g.position.copy(p.origem);return r?[-3.4,3.4,0,H+1.8]:[-3.4,7,0,H]});
  await painel('<h2>Quando Miguel rende mais?</h2><p>Por três dias, ele anotou a própria energia: baixa, média ou alta.</p><p>Ponha a peça no horário em que a energia alta mais se repete.</p>',[['Ver o registro','forte']]);
  teclas(X.HORARIOS.map((h,i)=>[`Horário nobre: ${h}`,()=>joga({a:i})]));
  for(let tent=0;;){P.ev.toque=q=>P.casa(q);P.ev.soltar=(q,a)=>a<0?fora(q):joga({a});P.ev.toqueAlvo=a=>{if(!P.ocupado())joga({a})};const{a}=await jogada();p.alvo=a;await vai(p,V(cx(a),zs,YP),{dur:.18,arco:0});
    if(a===3){P.dica(null);S.tocar('perfeito');P.festejar(p);pontuar(6,2.5*fator[Math.min(tent,2)]);await dizer('Das 15h às 18h, a energia foi alta nos três dias. Júnior rende de manhã, e Miguel, à tarde. Copiar a rotina do outro não funciona.');return}
    tent++;p.alvo=-1;devolver(p,'falha');if(tent>1)P.dica(P.alvos[3]);await dizer(X.ERRO_NOBRE[a]+(tent>1?' A coluna certa está iluminada.':''))}
}
const zonas=()=>(P.rel.hora(10),bandejas({dia:2,cab:'2 de 6: Cada tarefa na sua zona',tipos:X.ZONAS,tarefas:X.NA_ZONA,k:7,vale:2.5,intro:'<h2>Cada tarefa na sua zona</h2><p>Agora Miguel conhece os próprios horários. Falta usar cada um para a tarefa certa.</p><p>Arraste as seis tarefas para as zonas.</p>',
  fecho:'<h2>A energia muda. A agenda acompanha.</h2><p>Verde para o que exige mais. Amarela para o que exige um pouco. Vermelha para o mecânico e para a pausa.</p>'}));
const pausaBoa=()=>(P.rel.hora(13.5),dialogo({dia:2,cab:'3 de 6: A pausa',nome:'Miguel',fala:'São 13h30 e não consigo ler nem um parágrafo. Tenho dez minutos.',k:8,vale:2.5,ops:X.PAUSA,intro:'<h2>Miguel está na zona vermelha</h2><p>Insistir na tarefa não vai devolver a energia dele. Uma boa pausa pode ajudar.</p>',perg:'<h2>Que pausa recupera mais?</h2>'}));
async function cochilo(){
  topo(2,'4 de 6: O cochilo');P.limpar();const d=P.despertador(0,2.5,1.65);d.hora(13);P.fase(r=>r?[-2.4,2.4,.2,3.6]:[-3.4,3.4,0,4.4]);teclas([]);let m0=0;const ja=new Set();
  for(let tent=0;;tent++){const l=X.COCHILO.filter(c=>!ja.has(c[0]));const[m,porque]=l[await painel(tent?'<h2>Quantos minutos, então?</h2>':'<h2>Dá tempo de um cochilo</h2><p>São 13h e há uma sala tranquila. Para daqui a quantos minutos Miguel ajusta o despertador?</p>',l.map(c=>[c[0]+' minutos']),{baixo:true})];
    await new Promise(f=>P.transicao(.9,k=>d.hora(13+(m0+(m-m0)*k)/60),f));m0=m;S.tocar('alarme');await pausa(500);if(m===25){S.tocar('perfeito');pontuar(9,2.5*fator[Math.min(tent,2)]);await dizer(porque);return}
    ja.add(m);S.tocar('falha');P.tremer();await dizer(porque+' Tente outro tempo.')}
}
async function noite(){
  topo(2,'5 de 6: A noite');P.rel.hora(19);P.luz(.2);const q=montarQuadro('Miguel vai deitar às 22h',3,X.NOITE,1.2,['19h','20h','21h']);
  await painel('<h2>O sono começa antes da cama</h2><p>Miguel quer deitar às 22h. O livro sugere parar três coisas antes: uma com 3 horas de antecedência, outra com 2 e outra com 1.</p><p>Ponha cada peça no horário-limite.</p>',[['Montar a noite','forte']]);
  for(let tent=0;;tent++){await q.vez();const mas=q.vagas.filter((p,i)=>p.id!==X.NOITE_CERTA[i]);
    if(!mas.length){S.tocar('perfeito');q.vagas.forEach(P.festejar);pontuar(10,2.5*fator[Math.min(tent,2)]);await dizer('É a regra 3-2-1: comer até 3 horas antes de deitar, beber água até 2 horas antes e largar as telas 1 hora antes.');return}
    for(const p of mas){q.tira(p);devolver(p,'falha')}await quieto();await dizer(tent?'A ordem é: refeição às 19h, água às 20h e telas às 21h.':'Pense no corpo: a digestão é o que mais demora. Já a tela atrapalha até a última hora.')}
}
const estresse=()=>(amanhecer(),bandejas({dia:2,cab:'6 de 6: Que estresse esgota?',item:'situação',tipos:X.STRESS,tarefas:X.SITUACOES,k:11,vale:2.5,intro:'<h2>Que estresse esgota?</h2><p>Miguel também anda estressado. Mas existem dois tipos, e só um deles vai minando a energia sem parar.</p><p>Separe as quatro situações.</p>',
  fecho:'<h2>Comece pelo que se repete</h2><p>O agudo passa e pode fazer você crescer. O crônico se acumula. Listar os seus é o primeiro passo para achar o que dá para mudar.</p>'}));
/* ---------- abertura e fim ---------- */
const pagina=(tit,itens,ok)=>M.lista(tit,itens,ok,3.86,5.86);
function porLivro(tex,aberto){P.limpar();const l=P.livro(tex,aberto);P.fase(r=>r?[aberto?-2.9:-2.4,aberto?2.9:2.4,0,6.3]:[-6.3,3,0,6.3]);teclas([]);P.ev.toqueLivro=()=>{};return l}
// com a capa fechada, tocar no livro vale pelo primeiro botão do painel
const tocarAbre=()=>{P.ev.toqueLivro=()=>{if(!$('painel').hidden)caixa.querySelector('.acoes a,.acoes button').click()}};
const abrirLivro=l=>{const escurece=E.fase===0;P.ev.toqueLivro=()=>{};S.tocar('pagina');return new Promise(f=>P.transicao(1.3,k=>{l.gira(k);if(escurece)P.luz(1-k)},f))};
const amanhecer=()=>{P.luz(1);P.rel.hora(8)};
async function abertura(){
  P.tema(1);P.luz(1);P.rel.hora(18);topo('Vire o Jogo','');const l=porLivro(pagina('Segunda-feira',X.ANTES,[4]),false);tocarAbre();
  const tem=E.fase>0&&!E.fim,bs=[...(tem?['Continuar de onde parei','Começar do início']:['Abrir o livro']),'Escolher o dia'];
  let r=bs[await painel(`<h2>A semana do Júnior</h2><p>${tem?'Sua partida está guardada.':'Um dia que deu errado, e você no lugar dele. Toque no livro para abrir.'}</p>`,bs.map((b,i)=>[b,i?'':'forte']),{baixo:true})];
  S.iniciar();P.contar();
  if(r==='Escolher o dia'){const d=await painel('<h2>Que dia você quer jogar?</h2>',[['Segunda: prioridades'],['Terça: energia']],{baixo:true});if(d){E.fase=5;E.dia=2;E.fim=false;for(const k in E.pts)if(k>5)delete E.pts[k];salvar();await abrirLivro(l);return}r=''}
  if(tem&&r.startsWith('Continuar')){await abrirLivro(l);amanhecer();return}
  E={fase:0,dia:1,fim:false,pts:{},volta:{},plano:E.plano||{}};salvar();await abrirLivro(l);topo(1,'18h');
  for(const t of X.ABERTURA)await painel(`<p>${t}</p>`,undefined,{baixo:true});
  await painel('<h2>E se você pudesse recomeçar este dia?</h2><p>Na capa do livro, o relógio anda ao contrário. Aqui também.</p>',[['Voltar para as 8h','forte']],{baixo:true});
  S.tocar('voltar');await new Promise(f=>P.transicao(2.2,k=>{P.luz(k);const h=18-10*k;P.rel.hora(h);$('conta').textContent=`${Math.floor(h)}h`},f));l.trocar(pagina('Segunda-feira',X.ANTES,[]));$('conta').textContent='8h';await pausa(500);
}
async function abreTerca(){P.tema(2);amanhecer();topo(2,'8h');porLivro(pagina('Terça-feira',X.FEITO_TERCA.map(()=>'?'),[]),true);for(const t of X.ABRE_TERCA)await painel(`<p>${t}</p>`,undefined,{baixo:true})}
async function resultado(dia){
  const [de,ate,feitos]=dia===1?[1,5,X.DEPOIS]:[6,11,X.FEITO_TERCA];porLivro(pagina(X.DIAS[dia],feitos,[0,1,2,3,4]),true);const hf=dia===1?17:18;await new Promise(f=>P.transicao(1.6,k=>{P.luz(1-k*.75);P.rel.hora(8+(hf-8)*k)},f));S.tocar('pronto');topo(dia,hf+'h');
  let s=0;for(let k=de;k<=ate;k++)s+=E.pts[k]||0;const p=Math.round(s),nivel=p>=12?'Jogo virado':p>=8?'Virada em andamento':'Ocupado, ainda não produtivo';
  const v=[];if(dia===1){v.push('No primeiro dia, Júnior fez uma das cinco ações. Desta vez, cuidou das duas urgências e das três prioridades, e saiu às 17h.');if(E.volta.instrutores)v.push('Os instrutores ficaram fora da sua primeira escolha. No dia a dia, eles voltariam na quarta como urgência.');if(E.volta.davi)v.push('Seu primeiro impulso foi aceitar o pedido do Davi. Essa hora faria falta na quarta.')}
  else v.push('Miguel não ganhou nenhuma hora a mais. Só pôs cada tarefa no horário certo e passou a recuperar a energia que gastava.','E você: em que horário rende mais? O que costuma colocar nele?');
  return painel(`<h2>${nivel}</h2><p class="pontos">${p} de 15</p>${v.map(t=>`<p>${t}</p>`).join('')}`,dia===1?[['Montar meu plano','forte'],['Seguir para a terça']]:[['Montar meu plano','forte']],{baixo:true});
}
async function plano(){
  topo('Seu amanhã','');const c=E.plano;const val=k=>esc(c[k]||'');
  const texto=()=>{const n=[c.p1,c.p2,c.p3].map(x=>(x||'').trim());return['Meu plano para amanhã','',...n.map((t,i)=>t&&`${i+1}. ${t}${c.sapo===String(i+1)?' (meu sapo: começo por aqui)':''}`),c.hora&&`Meu horário nobre: ${c.hora}`,c.evitar&&`Urgência que posso evitar: ${c.evitar}`,c.nao&&`Vou dizer não a: ${c.nao}`].filter((x,i)=>x||i===1).join('\n')};
  const f=painel(`<h2>Agora, o seu dia</h2><p>No fim de amanhã, que três coisas você quer ter realizado?</p>
<label for="p1">Primeira</label><input id="p1" maxlength="90" autocomplete="off" value="${val('p1')}"><label for="p2">Segunda</label><input id="p2" maxlength="90" autocomplete="off" value="${val('p2')}"><label for="p3">Terceira</label><input id="p3" maxlength="90" autocomplete="off" value="${val('p3')}">
<label for="sapo">Qual delas é o seu sapo?</label><select id="sapo"><option value="">Escolher</option><option value="1">A primeira</option><option value="2">A segunda</option><option value="3">A terceira</option></select>
${E.fase>5?`<label for="hora">Em que horário você rende mais?</label><input id="hora" maxlength="40" autocomplete="off" value="${val('hora')}">`:''}<label for="evitar">Que urgência você pode evitar? (opcional)</label><input id="evitar" maxlength="90" autocomplete="off" value="${val('evitar')}"><label for="nao">A que você precisa dizer não? (opcional)</label><input id="nao" maxlength="90" autocomplete="off" value="${val('nao')}">
<p id="aviso" role="status"></p>`,[['Copiar meu plano','forte'],['Terminar']],{validar:i=>{if(i)return true;const t=texto(),a=$('aviso');if(!c.p1?.trim()){a.textContent='Escreva pelo menos a primeira.';$('p1').focus();return false}
    const ok=()=>a.textContent='Plano copiado. Cole nas suas notas ou mande para você mesmo.',nao=()=>{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.append(x);x.select();let r=false;try{r=document.execCommand('copy')}catch{}x.remove();r?ok():a.textContent='Não consegui copiar neste aparelho. Tire uma foto da tela para guardar.'};
    navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(ok,nao):nao();return false}});
  $('sapo').value=c.sapo||'';for(const k of['p1','p2','p3','sapo','hora','evitar','nao'])if($(k))$(k).oninput=e=>{c[k]=e.target.value;salvar()};
  await f;
}
async function convite(){
  topo('Vire o Jogo','');E.fim=true;salvar();P.luz(1);const t=E.fase>5;porLivro(pagina('',[],[]),false);tocarAbre();
  const f=painel(`<h2>${t?'Você já tem metade do ciclo':'Prioridade é só o começo'}</h2><p>${t?'Prioridade e energia já estão na mesa. O livro completa com tempo e foco.':'O livro completa o ciclo: energia para render, tempo com folga e foco para terminar o que importa.'}</p><div class="acoes"><a href="${X.LIVRO}" target="_blank" rel="noopener">Conhecer o livro Vire o Jogo</a></div>`,[['Voltar ao início']],{baixo:true});
  await f;
}
const DIA1=[classificar,soTres,oSapo,aOrdem,pedidoDavi],DIA2=[horarioNobre,zonas,pausaBoa,cochilo,noite,estresse];
async function partida(){
  await abertura();let seguir=1;if(E.dia!==2){for(let i=E.fase;i<5;i++)await DIA1[i]();seguir=await resultado(1)}
  if(seguir){E.dia=2;salvar();if(E.fase<6)await abreTerca();else{P.tema(2);amanhecer()}for(let i=E.fase-5;i<6;i++)await DIA2[i]();await resultado(2)}
  await plano();await convite()}
/* ---------- início ---------- */
async function comecar(){
  await Promise.all(['700 40px Barlow','500 40px Barlow'].map(f=>document.fonts.load(f)));P=criarPalco($('cena'));
  P.ev.podePegar=()=>!!resolver&&$('fala').hidden&&$('painel').hidden;P.ev.toqueSapo=sinal=>{if(resolver&&$('fala').hidden&&$('painel').hidden&&!P.ocupado()){S.tocar(sinal?'encaixe':'sapo');dizer(sinal?'Você achou o semáforo. Verde, amarela e vermelha: são as três zonas de energia do dia.':'Você achou o sapo. Se houver dois para comer, comece pelo mais feio e mais gordo.')}};
  const guarda=f=>(...a)=>{if(resolver&&$('fala').hidden&&$('painel').hidden)f(...a)};let alvoF=()=>{};Object.defineProperty(P.ev,'toqueAlvo',{get:()=>alvoF,set:f=>{alvoF=guarda(f)}});
  P.margens(r=>{const seg=$('seguro').offsetHeight+14,b=!$('painel').hidden&&$('painel').className==='baixo';return b?r?[8,Math.min(innerHeight*.66,caixa.offsetHeight+24),8]:[Math.min(innerWidth*.45,440),14,8]:[8,seg,8]});
  let som=true;$('som').onclick=()=>{som=!som;S.alternar(som);$('som').setAttribute('aria-pressed',som)};
  P.aoEfeitos(v=>$('efeitos').setAttribute('aria-pressed',v));$('efeitos').onclick=()=>P.efeitos(!P.qual,true);
  document.addEventListener('visibilitychange',()=>S.pausar(document.hidden));$('cena').addEventListener('webglcontextlost',e=>{e.preventDefault();$('erro').hidden=false});$('cena').addEventListener('webglcontextrestored',()=>$('erro').hidden=true);
  window.__jogo={P,S,estado:()=>E,livre:()=>!!resolver&&!P.ocupado()&&P.parada(),deAlvo:i=>P.tela(new T.Vector3(P.alvos[i].x,YP,P.alvos[i].z)),dePeca:id=>P.tela((id==='sapo'?P.sapo:P.pecas.find(p=>p.id===id)).g.position)};
  P.ligar();for(;;)await partida();
}
comecar().catch(e=>{console.error(e);$('erro').hidden=false});
