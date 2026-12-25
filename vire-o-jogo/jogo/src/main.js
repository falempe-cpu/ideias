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
  topo(dia,cab);P.limpar();const N5=tipos.length===5,lado=tipos.length===4,w=lado||N5?3.2:6.6,h=lado?2.9:1.75,pilha=tipos.map(()=>0),Hz=lado?6:(N5?3:tipos.length)*(h+.27);
  const pos=lado?[[-1.68,1.45],[1.68,1.45],[-1.68,4.5],[1.68,4.5]]:N5?tipos.map((_,i)=>[i===4?0:i%2?1.68:-1.68,h/2+(i>>1)*(h+.27)]):tipos.map((_,i)=>[0,h/2+i*(h+.27)]);tipos.forEach(([,t,s,c],i)=>P.folha(w,h,M.bandeja(t,s,c,w,h),...pos[i]));P.alvos=pos.map(([x,z])=>({x,z,w,h}));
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
      if(a===alvo){P.dica(null);atual.solta=false;atual.alvo=a;const q=pilha[a]++;await vai(atual,lado?V(x,z-h/2+1.58+q*.42,YP-.1+q*.13):V(N5?x:x+(q%2?1.55:-1.55),z-h/2+1.23,YP-.1),{dur:.24,arco:.35,esc:.52});S.tocar(tent?'encaixe':'perfeito');if(!tent)P.festejar({g:atual.g,w:2.8,h:.9});soma+=fator[Math.min(tent,2)];await dizer(certo);break}
      tent++;await vai(atual,V(x,z,YP),{dur:.18,arco:0});devolver(atual,'falha');if(tent>=2)P.dica(P.alvos[alvo]);await dizer(tent>=2?`${dica} A bandeja certa está iluminada.`:dica)}
  }
  pontuar(k,vale*soma/N);await painel(fecho);
}
const classificar=()=>bandejas({dia:1,cab:'1 de 5: Qual o tipo?',tipos:X.TIPOS,tarefas:X.TAREFAS,k:1,vale:3,intro:'<h2>Que tipo de tarefa é esta?</h2><p>São 8h de novo, e oito tarefas chegam à mesa do Júnior.</p><p>Arraste cada uma para a bandeja certa.</p>',
  fecho:'<h2>Nem tudo que grita é importante</h2><p>As importantes trazem os maiores resultados. As urgentes consomem o tempo delas. As secundárias só ocupam.</p><p>E a importante que fica para depois vira urgente.</p>'});
/* ---------- quadro numerado, usado em 2 e 4 ---------- */
function montarQuadro(titulo,n,dados,lin0,rot,larg){
  P.limpar();const W=larg?6.7:5,L=larg?1.02:1.4,TP=.75,H=TP+n*L+.1,CW=3.3,CH_=larg?.9:1.26,PX=larg?1.58:.62,LP=CH_+.1;P.folha(W,H,M.quadro(titulo,n,W,H,TP,L,rot,larg),0,H/2);P.alvos=[...Array(n)].map((_,i)=>({x:PX,z:TP+L*(i+.5),w:CW,h:CH_}));
  const ps=dados.map(([id,t,s])=>P.peca(id,t,s,CW,CH_)),vagas=Array(n).fill(null),lugar=i=>V(P.alvos[i].x,P.alvos[i].z,YP);
  P.fase(r=>{ps.forEach((p,i)=>{const c=i%2,l=i>>1;p.origem.copy(r?V((c?1:-1)*1.7,H+.32+CH_/2+l*LP):V(W/2+2.6+c*3.4,lin0+l*(LP+.06)));if(p.alvo<0&&!p.an)p.g.position.copy(p.origem)});return r?[-3.4,3.4,0,H+.25+Math.ceil(ps.length/2)*LP]:[-W/2-.2,W/2+7.7,0,H]});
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
/* ---------- quarta ---------- */
async function listaRuim(){
  topo(3,'1 de 5: A lista');P.rel.hora(8+1/3);const q=montarQuadro('O que há de errado nesta lista?',5,X.CONSERTOS,.6,X.ERROS,2.7);
  await painel('<h2>Conserte a lista</h2><p>A lista do Júnior tem cinco erros comuns.</p><p>Ponha cada conserto ao lado do erro que ele resolve.</p>',[['Consertar','forte']]);
  for(let tent=0;;tent++){await q.vez();const mas=q.vagas.filter((p,i)=>p.id!==X.CONSERTO_CERTO[i]);
    if(!mas.length){S.tocar('perfeito');q.vagas.forEach(P.festejar);pontuar(12,4*fator[Math.min(tent,2)]);await dizer('A lista geral guarda tudo. A do dia leva só três prioridades, numeradas, com horário e escritas na noite anterior.');return}
    for(const p of mas){q.tira(p);devolver(p,'falha')}await quieto();const i=X.CONSERTO_CERTO.findIndex((c,k)=>q.vagas[k]?.id!==c);
    await dizer(tent?`Os certos ficaram. Uma ajuda: para “${X.ERROS[i].toLowerCase()}”, o conserto é “${X.CONSERTOS.find(c=>c[0]===X.CONSERTO_CERTO[i])[1].toLowerCase()}”.`:'Os certos ficaram. Leia cada erro que sobrou e pergunte: o que faltou aqui?')}
}
let agendaAtual;
const hhmm=i=>{const t=(i<8?480:540)+i*30;return`${t/60|0}h${t%60?'30':''}`};
// agenda de 16 casas: proxima() espera um bloco cair em horário livre e devolve {b,i,tecla}, {b,seria} se passou do limite ou {fim}
function mesaAgenda(cabeca,limite){
  P.limpar();const ag=agendaAtual=P.agenda(X.CASAS),LW=2.64,nz=b=>b.n*.6-.085,bs=[];
  P.alvos=X.CASAS.map((_,i)=>{const v=ag.pos(i,1);return{x:v.x,z:v.z,w:LW,h:.6}});
  const dispor=()=>P.fase(r=>{const y=[0,0];for(const b of bs.filter(b=>b.solta)){const c=y[0]<=y[1]?0:1,h=nz(b);b.origem.copy(r?V((c?1:-1)*1.42,ag.fim+.3+y[c]+h/2):V(5.4+c*2.85,.5+y[c]+h/2));y[c]+=h+.12;if(b.casaI<0&&!b.an)b.g.position.copy(b.origem)}const m=Math.max(...y);return r?[-3.6,3.6,0,m?ag.fim+.3+m:ag.fim]:[-3.6,9.7,0,Math.max(ag.fim+(m>2?0:.7),.5+m)]});
  const total=()=>bs.reduce((s,b)=>s+(b.casaI>=0?b.n:0),0),conta=()=>{$('conta').textContent=limite?`${cabeca}: ${total()} de ${limite} casas`:cabeca},livre=(i,n,eu)=>!bs.some(b=>b!==eu&&b.casaI>=0&&i<b.casaI+b.n&&b.casaI<i+n);
  P.ev.mira=(b,x,z)=>{const i=ag.casaDe(x,z,b.n);if(i<0||!livre(i,b.n,b))return null;const v=ag.pos(i,b.n);return{x:v.x,z:v.z,w:LW,h:nz(b),y:.2}};
  const q={bs,ag,LW,total,conta,livre,bom:b=>X.CASAS.slice(b.casaI,b.casaI+b.n).every(z=>(b.z||'').split(' ').includes(z)),
    junta(l){const n=l.map(([id,nome,n,z,sub])=>Object.assign(P.peca(id,nome,n>1?sub||`${n/2} hora${n>2?'s':''}`.replace('.',','):'',LW,n*.6-.085),{n,z,casaI:-1}));bs.push(...n);dispor();return n},
    fixa(b,i){b.casaI=b.alvo=i;b.solta=false;b.origem.copy(ag.pos(i,b.n));b.g.position.copy(b.origem)},dispor,
    async proxima(){
      // teclado: cada toque leva o bloco para o próximo horário livre
      teclas(bs.filter(b=>b.solta).map(b=>[`${b.texto}: próximo horário`,()=>{let i=b.casaI+1;while(i<16&&((i%8)+b.n>8||!livre(i,b.n,b)))i++;joga(i<16?{b,i,tecla:1}:{b,i:-2})}]));
      for(;;){
        P.ev.toqueAlvo=()=>{};P.ev.toque=b=>joga({b,i:-2});P.ev.soltar=b=>joga({b,i:ag.casaDe(b.g.position.x,b.g.position.z,b.n)});
        const{b,i,tecla,fim}=await jogada();if(fim)return{fim};
        if(i===-2){b.casaI=b.alvo=-1;P.casa(b);conta();await quieto();continue}
        if(i<0){b.casaI=b.alvo=-1;conta();fora(b);await quieto();continue}
        if(!livre(i,b.n,b)){b.casaI=b.alvo=-1;conta();fora(b);await dizer('Esse horário já está ocupado. O bloco voltou para a mesa.');continue}
        b.casaI=-1;const seria=total()+b.n;await vai(b,ag.pos(i,b.n),{dur:.15,arco:0});
        if(limite&&seria>limite){b.alvo=-1;devolver(b,'falha');conta();return{b,seria}}
        b.casaI=b.alvo=i;conta();return{b,i,tecla}}}};
  conta();return q}
const estourou=seria=>`Passou do limite: seriam ${seria} casas. Sem folga, o primeiro imprevisto derruba algo importante. Qual bloco pode esperar?`;
async function montarAgenda(){
  topo(3,'2 de 5: A agenda');P.rel.hora(8.5);const so=['instrutores','davi'].filter(k=>E.volta[k]),q=mesaAgenda('2 de 5',X.LIMITE),{bs,ag,LW,total,livre,bom}=q;q.junta([...X.BLOCOS,...so.map(k=>X.SOBRAS[k])]);
  const adia=so.length>1?['relatorio','davi']:[];
  await painel(`<h2>Monte o dia do Júnior</h2><p>Arraste os blocos para a agenda. Ele rende mais de manhã, e imprevistos sempre aparecem: planeje no máximo 11 das 16 casas.</p>${so.length?`<p>${so.length>1?'Duas sobras da segunda voltaram: cobrar os instrutores e a apresentação do Davi. Agora não cabe tudo, e um bloco terá de ficar para quinta.':so[0]==='davi'?'Uma sobra da segunda voltou: a apresentação do Davi.':'Uma sobra da segunda voltou: cobrar os instrutores.'}</p>`:''}`,[['Montar a agenda','forte']]);
  let erros=0;
  for(;;){
    const{b,i,tecla,seria}=await q.proxima();if(seria){erros++;await dizer(estourou(seria));continue}
    const zs=X.CASAS.slice(i,i+b.n);let msg;
    if(bom(b)){S.tocar('perfeito');P.festejar(b);msg=b.z==='verde'?'Encaixe perfeito. Tarefa que pede concentração, no melhor horário do Júnior.':'Encaixe perfeito. Esta tarefa cabe bem na energia média.'}
    else{S.tocar('encaixe');msg=!b.z?'Coube, mas adiantar o módulo 2 pode tirar o lugar do que vence nesta semana.':zs.includes('vermelha')?'Coube, mas Júnior está sem energia nesse horário.':b.z==='verde'?'Coube, mas esta tarefa pede concentração. Júnior rende mais das 8h às 11h.':'Coube, mas ocupou o melhor horário do Júnior com uma tarefa mais leve.'}
    const falta=bs.filter(x=>x.z&&x.casaI<0),pronto=!bs.some(x=>!x.z&&x.casaI>=0)&&falta.length<=(adia.length?1:0)&&falta.every(x=>adia.includes(x.id));
    if(!pronto){await dizer(msg);continue}
    const trocar=bs.filter(x=>x.casaI>=0&&!bom(x));
    if(trocar.length){if(!tecla)erros++;await dizer(erros>1?'Quase. Das 8h às 11h ficam módulo 1, relatório e roteiro. Os outros blocos vão para as casas amarelas.':`Tudo coube, mas ${trocar.length>1?'estas tarefas rendem':'esta tarefa rende'} mais em outro horário: ${trocar.map(x=>x.texto.replace(', focado','')).join(', ')}. Tente trocar.`);continue}
    E.volta.quinta=falta[0]?.texto||'';pontuar(13,4*fator[Math.min(erros,2)]);await dizer(`${msg} A agenda está pronta: ${total()} casas planejadas e ${16-total()} livres.${falta.length?` ${falta[0].texto} fica para quinta.`:''}`);break}
  // o teste: dois imprevistos ocupam as casas livres
  teclas([]);const vagas=X.CASAS.map((_,i)=>i).filter(i=>livre(i,1));
  for(const[t,n]of X.IMPREVISTOS){S.tocar('mensagem');await pausa(350);const usadas=vagas.splice(0,n);for(const i of usadas){const p=P.peca('imp'+i,'Imprevisto','',LW,.515);p.solta=false;p.alvo=i;p.origem.copy(ag.pos(i,1));p.g.position.copy(p.origem).setY(3);await vai(p,p.origem,{dur:.28,arco:0});S.tocar('encaixe')}
    await dizer(`${t}. Isso toma ${n===3?'uma hora e meia':'uma hora'}: ${usadas.map(hhmm).join(', ').replace(/, ([^,]*)$/,' e $1')}. Coube na folga.`)}
  await painel('<h2>A folga salvou o dia</h2><p>Dois imprevistos chegaram, e nenhuma prioridade caiu. É a regra do 70/30: planeje 70% do tempo e deixe 30% livre.</p>');
}
async function pararOuSeguir(){
  let soma=0;for(const[n,[caso,ops]]of X.PARAR.entries()){topo(3,`3 de 5: situação ${n+1} de 2`);P.limpar();P.rel.hora(n?9.5:14.5);P.ampulhetaGrande(0,2.6,2);P.fase(r=>r?[-2.3,2.3,0,4.4]:[-3.4,3.4,0,4.8]);teclas([]);S.tocar('alarme');
    let l=ops;for(let tent=0;;tent++){const d=l[await painel(`${n?'':'<h2>Para ou continua?</h2>'}<p>${caso}</p><p>O que Júnior faz agora?</p>`,l.map(o=>[o[0],'fala']),{baixo:true})];if(d[1]){S.tocar('perfeito');soma+=2*fator[tent];await dizer(d[2]);break}
      l=l.filter(o=>o!==d);S.tocar('falha');P.tremer();await dizer(d[2])}}
  pontuar(14,soma);await painel('<h2>Quem manda: o relógio ou a meta?</h2><p>Para tarefas que se espalham, como e-mails, manda o relógio. Para o que é importante e tem uma entrega, manda a meta.</p>');
}
const cincoEmails=()=>(P.rel.hora(15),bandejas({dia:3,cab:'4 de 5: Os e-mails',item:'e-mail',tipos:X.CAIXAS,tarefas:X.EMAILS,k:15,vale:4,intro:'<h2>Cinco e-mails, cinco destinos</h2><p>É a hora que Júnior reservou para a caixa de entrada.</p><p>Leve cada e-mail para o destino certo.</p>',
  fecho:'<h2>Abriu, decidiu</h2><p>Menos de cinco minutos: resolva. Outra pessoa pode fazer: delegue. Só você, e demora: agende. E abra cada e-mail no máximo duas vezes.</p>'}));
const direcao=()=>(P.rel.hora(16.5),dialogo({dia:3,cab:'5 de 5: Na direção certa?',nome:'Juliana',fala:'Como eu acompanho se o módulo de 12 páginas fica pronto na sexta?',k:16,vale:4,ops:X.METRICA,intro:'<h2>Juliana quer acompanhar</h2><p>O módulo tem 12 páginas e vence na sexta. Hoje é quarta: contando com hoje, são três dias de trabalho.</p>',perg:'<h2>O que Júnior responde a Juliana?</h2>'}));
/* ---------- quinta ---------- */
// pergunta no painel até acertar; devolve o fator de pontos
async function escolher(html,ops,depois=''){let l=ops;for(let tent=0;;tent++){const d=l[await painel(html,l.map(o=>[o[0],'fala']),{baixo:true})];if(d[1]){S.tocar('perfeito');await dizer(d[2]+depois);return fator[Math.min(tent,2)]}
  l=l.filter(o=>o!==d);S.tocar('falha');P.tremer();await dizer(d[2]+' Tente outra resposta.')}}
const pastas=()=>bandejas({dia:4,cab:'1 de 6: Informação demais',item:'item',tipos:X.PASTAS,tarefas:X.INFORMACOES,k:17,vale:3,intro:'<h2>Muita informação, pouca atenção</h2><p>Antes de se concentrar, Júnior esvazia a caixa de entrada. Cinco coisas ficaram soltas ali.</p><p>Guarde cada uma no lugar certo.</p>',
  fecho:'<h2>Cada coisa no seu lugar</h2><p>É o método I.P.A.D.: tudo entra no Inbox, a caixa de entrada, e depois vai para Projetos, Áreas ou Depósito.</p><p>Guardada no lugar certo, a informação sai da cabeça.</p>'});
async function preparar(){
  topo(4,'2 de 6: A meta');porLivro(pagina('Das 8h às 9h30',['Meta: ?','Celular: ?','Tela: ?','Barulho: ?','Motivo: ?'],[]),true);const f1=await escolher('<h2>Prepare o bloco de foco</h2><p>Júnior reservou uma hora e meia para o módulo. Primeiro, a meta. Qual delas ajuda mais?</p>',X.METAS);
  topo(4,'2 de 6: O ambiente');const q=montarQuadro('Antes de começar',4,X.AMBIENTE.map(a=>[a[0],a[1]]),.6,X.PREPARO,2.7);
  await painel('<h2>Agora, o ambiente</h2><p>Escolha uma resposta para cada pergunta da folha. Duas peças vão sobrar: elas parecem ajudar, mas atrapalham.</p>',[['Preparar','forte']]);
  for(let tent=0;;tent++){await q.vez();const mas=q.vagas.filter((p,i)=>p.id!==X.AMBIENTE_CERTO[i]);
    if(!mas.length){S.tocar('perfeito');q.vagas.forEach(P.festejar);pontuar(18,2*f1+2*fator[Math.min(tent,2)]);await dizer('Longe da vista, sem avisos, sem ruído e com um bom motivo. É mais fácil afastar a distração antes do que resistir a ela depois.');return}
    for(const p of mas){q.tira(p);devolver(p,'falha')}await quieto();const porque=mas.map(p=>X.AMBIENTE.find(a=>a[0]===p.id)[2]).filter(Boolean).join(' ');await dizer(porque||'As peças certas ficaram. Leia de novo as perguntas que sobraram.')}
}
async function pomodoros(){
  P.limpar();P.tomateGrande(-1.75,2.5,1.75);const tex=n=>M.lista('Bloco de foco',X.PASSOS,[...Array(n).keys()],3.1,3.7),fl=P.folha(3.1,3.7,tex(0),1.65,2.2);P.fase(r=>r?[-3.2,3.4,.2,4.2]:[-3.4,3.6,0,4.6]);teclas([]);topo(4,'3 de 6: Três pomodoros');
  await painel('<h2>Proteja três pomodoros</h2><p>São 25 minutos de foco e 5 de pausa, três vezes. Mas o mundo não para enquanto Júnior escreve.</p><p>Ajude quando algo tentar tirar a atenção dele. Aqui o tempo passa sozinho.</p>',[['Começar','forte']],{baixo:true});
  let soma=0;const N=X.POMODOROS.length;for(const[n,[feito,caso,ops]]of X.POMODOROS.entries()){topo(4,`3 de 6: situação ${n+1} de ${N}`);P.rel.hora(8+[10,18,25,42,72][n]/60);if(feito){fl.trocar(tex(feito));S.tocar(n===2?'alarme':'pagina')}else S.tocar('encaixe');soma+=await escolher(`<p>${caso}</p><p>O que Júnior faz agora?</p>`,ops)}
  fl.trocar(tex(5));S.tocar('pronto');P.rel.hora(9.5);pontuar(19,4*soma/N);await painel('<h2>Quatro páginas prontas</h2><p>Foco não é ignorar o mundo. É decidir antes o que pode interromper e deixar o resto para depois.</p>',undefined,{baixo:true});
}
async function retomar(){
  topo(4,'4 de 6: O foco fugiu');P.limpar();P.rel.hora(10.5);P.canecaGrande(0,2.1,2.3);P.fase(r=>r?[-2.3,2.3,.2,4]:[-3.4,3.4,0,4.6]);teclas([]);
  pontuar(20,3*await escolher('<h2>O foco não voltou</h2><p>São 10h30. Júnior tentou retomar o texto duas vezes, mas a cabeça está em outro lugar.</p><p>O que Júnior faz agora?</p>',X.RETOMAR));
}
const juntar=()=>(P.rel.hora(11),bandejas({dia:4,cab:'5 de 6: Dá para fazer junto?',item:'dupla',tipos:X.JUNTAR,tarefas:X.DUPLAS,k:21,vale:3,intro:'<h2>Dá para fazer junto?</h2><p>Para ganhar tempo, Júnior pensa em fazer duas coisas de uma vez. Às vezes, funciona.</p><p>Separe as cinco duplas.</p>',
  fecho:'<h2>Uma tarefa difícil por vez</h2><p>Quando duas tarefas pedem atenção, a mente não faz as duas. Ela pula de uma para a outra e paga por cada troca.</p>'}));
const acimaDaConta=()=>(P.rel.hora(15),dialogo({dia:4,cab:'6 de 6: Acima da conta',nome:'Juliana',fala:'Preciso de uma análise estatística das turmas para amanhã. Você faz?',k:22,vale:3,ops:X.DESAFIO,intro:'<h2>Mais um pedido da Juliana</h2><p>Júnior nunca fez uma análise dessas. O desafio certo ajuda o foco. O desafio grande demais trava.</p>',perg:'<h2>“Preciso de uma análise estatística para amanhã. Você faz?”</h2><p>O que Júnior responde?</p>'}));
/* ---------- sexta ---------- */
async function planejar(){
  topo(5,'');P.rel.hora(17);const q=mesaAgenda('1 de 3',X.LIMITE),{bs,total,bom}=q;q.junta(X.BLOCOS_SEXTA);const por=id=>bs.find(b=>b.id===id),nomes=l=>l.map(b=>b.texto).join(', ');
  await painel('<h2>Planeje a sexta</h2><p>Decida o que entra, o que fica de fora e em que horário. O limite continua: 11 das 16 casas.</p><p>Quando terminar, toque em “Agenda pronta”.</p>',[['Planejar','forte']]);
  $('pronto').hidden=false;P.reenquadrar();$('pronto').onclick=()=>{if(resolver&&!P.ocupado()&&$('fala').hidden&&$('painel').hidden)joga({fim:1})};
  for(let erros=0;;){
    const{b,seria,fim}=await q.proxima();if(seria){await dizer(estourou(seria));continue}
    if(!fim){S.tocar('encaixe');continue}
    const falta=bs.filter(x=>x.z&&x.casaI<0),sobra=bs.filter(x=>!x.z&&x.casaI>=0),zona=bs.filter(x=>x.z&&x.casaI>=0&&!bom(x)),sapo=por('feedback').casaI>Math.min(por('modulo').casaI,por('piloto').casaI);let msg='';
    if(sobra.length)msg=sobra.map(x=>X.PORQUE_FORA[x.id]).join(' ');
    else if(falta.some(x=>x.z==='verde'))msg=erros?`Falta algo que pesa muito: ${nomes(falta.filter(x=>x.z==='verde'))}.`:'Falta uma das três tarefas que mais pesam nesta sexta. O que Júnior não pode deixar de entregar?';
    else if(falta.length)msg=`Ainda cabe mais. O que a equipe espera de Júnior neste dia? ${erros?`Falta: ${nomes(falta)}.`:''}`;
    else if(zona.length)msg=erros?'As três tarefas difíceis ficam das 8h às 11h. Reunião e e-mails, nas casas amarelas. Conferir a presença, à tarde.':`Tudo o que importa entrou, mas o horário pode melhorar: ${nomes(zona)}. Quanta energia cada tarefa pede?`;
    else if(sapo)msg='Quase. Entre as três difíceis, qual Júnior vem adiando? Comece por ela.';
    if(msg){erros++;S.tocar('falha');P.tremer();await dizer(msg.trim());continue}
    $('pronto').hidden=true;P.reenquadrar();E.agenda=Object.fromEntries(bs.filter(x=>x.casaI>=0).map(x=>[x.id,x.casaI]));S.tocar('perfeito');bs.filter(x=>x.z==='verde').forEach(P.festejar);pontuar(23,12*fator[Math.min(erros,2)]);
    await dizer(`O mais difícil vem primeiro, o que é leve fica para depois, e sobram ${16-total()} casas livres. É um bom plano.`);
    await dizer('O relatório vai para a lista geral, com data. O arquivo pode esperar. E o convite sem pauta recebe um não gentil.');return}
}
async function levar(){
  amanhecer();P.rel.hora(8.5);topo(5,'2 de 3: Antes de se concentrar');const q=montarQuadro('Bloco do módulo 1',4,X.LEVAR.map(a=>[a[0],a[1]]),.6,['Primeira escolha','Segunda escolha','Terceira escolha','Quarta escolha'],2.7);
  await painel('<h2>Sexta, 8h30</h2><p>O feedback já foi. Agora vem a revisão do módulo.</p><p>Escolha as quatro peças que vão proteger esse bloco. A ordem não conta.</p>',[['Escolher','forte']]);
  for(let tent=0;;tent++){await q.vez();const mas=q.vagas.filter(p=>!X.LEVAR_CERTO.includes(p.id));
    if(!mas.length){S.tocar('perfeito');q.vagas.forEach(P.festejar);pontuar(24,6*fator[Math.min(tent,2)]);await dizer('Uma meta clara, uma tela só, o celular longe e pausas com hora marcada. O bloco está protegido.');return}
    for(const p of mas){q.tira(p);devolver(p,'falha')}await quieto();await dizer(mas.map(p=>X.LEVAR.find(a=>a[0]===p.id)[2]).join(' ')+(tent?' O bloco precisa de uma meta, um lugar para o celular, uma tela e uma regra de pausa.':''))}
}
async function oDia(){
  topo(5,'');const guardada=E.agenda||X.AGENDA_SEXTA,q=mesaAgenda('3 de 3: O dia acontece',0);for(const b of q.junta(X.BLOCOS_SEXTA.filter(b=>b[0]in guardada)))q.fixa(b,guardada[b.id]);q.dispor();teclas([]);
  await painel('<h2>O dia acontece</h2><p>O plano está pronto. Agora vêm as surpresas.</p>',[['Começar o dia','forte']],{baixo:true});
  let soma=0;const N=X.SURPRESAS.length;for(const[n,[h,caso,ops,novos,pede]]of X.SURPRESAS.entries()){
    $('conta').textContent=`3 de 3: surpresa ${n+1} de ${N}`;P.rel.hora(h);S.tocar('mensagem');soma+=await escolher(`<p>${caso}</p><p>O que Júnior faz agora?</p>`,ops);if(!novos)continue;
    const l=q.junta(novos);await dizer(pede);while(l.some(b=>b.casaI<0)){const{b}=await q.proxima();if(b.casaI>=0){S.tocar('perfeito');P.festejar(b)}await quieto()}
    for(const b of l)q.fixa(b,b.casaI);q.dispor();teclas([]);$('conta').textContent=`3 de 3: surpresa ${n+1} de ${N}`;await dizer(n===1?'A revisão continua no mesmo dia, só que em outro horário.':`Os números ficam para as ${hhmm(l[0].casaI)}, e nada precisou sair da agenda.`)}
  pontuar(25,12*soma/N);
}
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
  if(r==='Escolher o dia'){const d=await painel('<h2>Que dia você quer jogar?</h2>',[['Segunda: prioridades'],['Terça: energia'],['Quarta: tempo'],['Quinta: foco'],['Sexta: tudo junto']],{baixo:true});if(d){E.fase=FIM[d];E.dia=d+1;E.fim=false;for(const k in E.pts)if(k>E.fase)delete E.pts[k];salvar();await abrirLivro(l);return}r=''}
  if(tem&&r.startsWith('Continuar')){await abrirLivro(l);amanhecer();return}
  E={fase:0,dia:1,fim:false,pts:{},volta:{},plano:E.plano||{}};salvar();await abrirLivro(l);topo(1,'18h');
  for(const t of X.ABERTURA)await painel(`<p>${t}</p>`,undefined,{baixo:true});
  await painel('<h2>E se você pudesse recomeçar este dia?</h2><p>Na capa do livro, o relógio anda ao contrário. Aqui também.</p>',[['Voltar para as 8h','forte']],{baixo:true});
  S.tocar('voltar');await new Promise(f=>P.transicao(2.2,k=>{P.luz(k);const h=18-10*k;P.rel.hora(h);$('conta').textContent=`${Math.floor(h)}h`},f));l.trocar(pagina('Segunda-feira',X.ANTES,[]));$('conta').textContent='8h';await pausa(500);
}
async function abreTerca(){P.tema(2);amanhecer();topo(2,'8h');porLivro(pagina('Terça-feira',X.FEITO_TERCA.map(()=>'?'),[]),true);for(const t of X.ABRE_TERCA)await painel(`<p>${t}</p>`,undefined,{baixo:true})}
async function abreQuarta(){P.tema(3);P.luz(1);P.rel.hora(8+1/3);topo(3,'8h20');porLivro(pagina('Quarta-feira',X.LISTA_RUIM,[]),true);for(const t of X.ABRE_QUARTA)await painel(`<p>${t}</p>`,undefined,{baixo:true})}
async function abreQuinta(){P.tema(4);amanhecer();topo(4,'8h');porLivro(pagina('Quinta-feira',X.PAGINA_QUINTA,[1,3,5]),true);const t=[...X.ABRE_QUINTA];if(E.volta.quinta)t[0]+=` O bloco que ficou de ontem, ${E.volta.quinta.toLowerCase().replace('davi','Davi')}, já tem horário: às 11h.`;for(const x of t)await painel(`<p>${x}</p>`,undefined,{baixo:true})}
async function abreSexta(){P.tema(5);P.luz(.55);P.rel.hora(17);topo(5,'Na véspera, 17h');porLivro(pagina('Para sexta-feira',X.PAGINA_SEXTA,[]),true);for(const x of X.ABRE_SEXTA)await painel(`<p>${x}</p>`,undefined,{baixo:true})}
async function resultado(dia){
  const{feitos,ate:hf,max,prox}=DIA[dia];porLivro(pagina(X.DIAS[dia],feitos,[0,1,2,3,4]),true);await new Promise(f=>P.transicao(1.6,k=>{P.luz(1-k*.75);P.rel.hora(8+(hf-8)*k)},f));S.tocar('pronto');topo(dia,hf+'h');
  let s=0;for(let k=FIM[dia-1]+1;k<=FIM[dia];k++)s+=E.pts[k]||0;const p=Math.round(s),nivel=p>=max*.8?'Jogo virado':p>=max*.5?'Virada em andamento':'Ocupado, ainda não produtivo';
  const v=[];let cab=`<h2>${nivel}</h2><p class="pontos">${p} de ${max}</p>`;if(dia===1){v.push('No primeiro dia, Júnior fez uma das cinco ações. Desta vez, cuidou das duas urgências e das três prioridades, e saiu às 17h.');if(E.volta.instrutores)v.push('Os instrutores ficaram fora da sua primeira escolha. Eles voltam na quarta, como urgência.');if(E.volta.davi)v.push('Seu primeiro impulso foi aceitar o pedido do Davi. Ele volta na quarta e ocupa uma hora.')}
  else if(dia===2)v.push('Miguel não ganhou nenhuma hora a mais. Só pôs cada tarefa no horário certo e passou a recuperar a energia que gastava.','E você: em que horário rende mais? O que costuma colocar nele?');
  else if(dia===3)v.push('O dia teve dois imprevistos, e as prioridades ficaram de pé. A folga não é tempo perdido: é o que protege o plano.','E você: quanto do seu dia fica livre? O que sairia da sua agenda?');
  else if(dia===4)v.push('Júnior terminou as quatro páginas às 9h30. O que mudou foi o que ele deixou longe da mesa.','E você: o que mais tira seu foco? Onde fica seu celular quando precisa se concentrar?');
  else{v.push('Na segunda original, Júnior fez uma de cinco tarefas e terminou esgotado. Nesta sexta, entregou as três prioridades, atendeu a diretoria e ainda sobrou energia.');
    // a semana inteira só aparece para quem jogou todos os dias
    if([...Array(25)].every((_,i)=>E.pts[i+1]!==undefined)){const soma=(a,b)=>{let t=0;for(let k=a;k<=b;k++)t+=E.pts[k];return t},tot=Math.round(soma(1,25)),c=[1,2,3,4].map(d=>[X.COMPONENTES[d],soma(FIM[d-1]+1,FIM[d])/DIA[d].max]).sort((a,b)=>b[1]-a[1]);
      cab=`<h2>${tot>=80?'Jogo virado':tot>=50?'Virada em andamento':'Semana ocupada, ainda não produtiva'}</h2><p class="pontos">${tot} de 100</p>`;v.unshift(`Você completou a semana. Só a sexta valeu ${p} de ${max}.${c[0][1]-c[3][1]>.05?` Seu ponto forte foi ${c[0][0]}. Vale rever ${c[3][0]}.`:''}`)}
    v.push('E você: prioridade, energia, tempo ou foco. Qual deles mais falta na sua semana?')}
  return painel(`${cab}${v.map(t=>`<p>${t}</p>`).join('')}`,[['Montar meu plano','forte'],...(prox?[[`Seguir para a ${prox}`]]:[])],{baixo:true});
}
async function plano(){
  topo('Seu amanhã','');const c=E.plano;const val=k=>esc(c[k]||'');
  const texto=()=>{const n=[c.p1,c.p2,c.p3].map(x=>(x||'').trim());return['Meu plano para amanhã','',...n.map((t,i)=>t&&`${i+1}. ${t}${c.sapo===String(i+1)?' (meu sapo: começo por aqui)':''}`),c.hora&&`Meu horário nobre: ${c.hora}`,c.folga&&`Livre para imprevistos: ${c.folga}`,c.foco&&`Na hora do foco, meu celular fica: ${c.foco}`,c.papeis&&`Papéis da minha vida que isso atende: ${c.papeis}`,c.obst&&`O que pode atrapalhar: ${c.obst}`,c.saida&&`Se acontecer, eu vou: ${c.saida}`,c.evitar&&`Urgência que posso evitar: ${c.evitar}`,c.nao&&`Vou dizer não a: ${c.nao}`].filter((x,i)=>x||i===1).join('\n')};
  const f=painel(`<h2>Agora, o seu dia</h2><p>No fim de amanhã, que três coisas você quer ter realizado?</p>
<label for="p1">Primeira</label><input id="p1" maxlength="90" autocomplete="off" value="${val('p1')}"><label for="p2">Segunda</label><input id="p2" maxlength="90" autocomplete="off" value="${val('p2')}"><label for="p3">Terceira</label><input id="p3" maxlength="90" autocomplete="off" value="${val('p3')}">
<label for="sapo">Qual delas é o seu sapo?</label><select id="sapo"><option value="">Escolher</option><option value="1">A primeira</option><option value="2">A segunda</option><option value="3">A terceira</option></select>
${E.fase>5?`<label for="hora">Em que horário você rende mais?</label><input id="hora" maxlength="40" autocomplete="off" value="${val('hora')}">`:''}${E.fase>11?`<label for="folga">Que horário vai ficar livre para imprevistos?</label><input id="folga" maxlength="40" autocomplete="off" value="${val('folga')}">`:''}${E.fase>16?`<label for="foco">Onde vai ficar seu celular na hora do foco?</label><input id="foco" maxlength="60" autocomplete="off" value="${val('foco')}">`:''}${E.fase>22?`<label for="papeis">Que papéis da sua vida essas três atendem? Por exemplo: profissional, mãe, estudante.</label><input id="papeis" maxlength="90" autocomplete="off" value="${val('papeis')}"><label for="obst">O que pode atrapalhar?</label><input id="obst" maxlength="90" autocomplete="off" value="${val('obst')}"><label for="saida">Se acontecer, o que você vai fazer?</label><input id="saida" maxlength="90" autocomplete="off" value="${val('saida')}">`:''}<label for="evitar">Que urgência você pode evitar? (opcional)</label><input id="evitar" maxlength="90" autocomplete="off" value="${val('evitar')}"><label for="nao">A que você precisa dizer não? (opcional)</label><input id="nao" maxlength="90" autocomplete="off" value="${val('nao')}">
<p id="aviso" role="status"></p>`,[['Copiar meu plano','forte'],['Terminar']],{validar:i=>{if(i)return true;const t=texto(),a=$('aviso');if(!c.p1?.trim()){a.textContent='Escreva pelo menos a primeira.';$('p1').focus();return false}
    const ok=()=>a.textContent='Plano copiado. Cole nas suas notas ou mande para você mesmo.',nao=()=>{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.append(x);x.select();let r=false;try{r=document.execCommand('copy')}catch{}x.remove();r?ok():a.textContent='Não consegui copiar neste aparelho. Tire uma foto da tela para guardar.'};
    navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(ok,nao):nao();return false}});
  $('sapo').value=c.sapo||'';for(const k of['p1','p2','p3','sapo','hora','folga','foco','papeis','obst','saida','evitar','nao'])if($(k))$(k).oninput=e=>{c[k]=e.target.value;salvar()};
  await f;
}
async function convite(){
  topo('Vire o Jogo','');E.fim=true;salvar();P.luz(1);const t=X.CONVITE[E.dia];porLivro(pagina('',[],[]),false);tocarAbre();
  const f=painel(`<h2>${t[0]}</h2><p>${t[1]}</p><div class="acoes"><a href="${X.LIVRO}" target="_blank" rel="noopener">Conhecer o livro Vire o Jogo</a></div>`,[['Voltar ao início']],{baixo:true});
  await f;
}
// FIM[d]: número do último desafio de cada dia
const FIM=[0,5,11,16,22,25],DIA=[null,
  {fs:[classificar,soTres,oSapo,aOrdem,pedidoDavi],feitos:X.DEPOIS,ate:17,max:15,prox:'terça'},
  {fs:[horarioNobre,zonas,pausaBoa,cochilo,noite,estresse],abre:abreTerca,feitos:X.FEITO_TERCA,ate:18,max:15,prox:'quarta'},
  {fs:[listaRuim,montarAgenda,pararOuSeguir,cincoEmails,direcao],abre:abreQuarta,feitos:X.FEITO_QUARTA,ate:17,max:20,prox:'quinta'},
  {fs:[pastas,preparar,pomodoros,retomar,juntar,acimaDaConta],abre:abreQuinta,feitos:X.FEITO_QUINTA,ate:17,max:20,prox:'sexta'},
  {fs:[planejar,levar,oDia],abre:abreSexta,feitos:X.FEITO_SEXTA,ate:17,max:30}];
async function partida(){
  await abertura();
  for(;;){const d=DIA[E.dia],i0=FIM[E.dia-1];if(E.fase<=i0&&d.abre)await d.abre();else{P.tema(E.dia);amanhecer()}
    for(let i=E.fase-i0;i<d.fs.length;i++)await d.fs[i]();
    if(!await resultado(E.dia))break;E.dia++;salvar()}
  await plano();await convite()}
/* ---------- início ---------- */
async function comecar(){
  await Promise.all(['700 40px Barlow','500 40px Barlow'].map(f=>document.fonts.load(f)));P=criarPalco($('cena'));
  P.ev.podePegar=()=>!!resolver&&$('fala').hidden&&$('painel').hidden;P.ev.toqueSapo=(sinal='sapo')=>{if(resolver&&$('fala').hidden&&$('painel').hidden&&!P.ocupado()){S.tocar(sinal==='sapo'?'sapo':'encaixe');dizer(X.SEGREDOS[sinal])}};
  const guarda=f=>(...a)=>{if(resolver&&$('fala').hidden&&$('painel').hidden)f(...a)};let alvoF=()=>{};Object.defineProperty(P.ev,'toqueAlvo',{get:()=>alvoF,set:f=>{alvoF=guarda(f)}});
  P.margens(r=>{const seg=$('seguro').offsetHeight+14+($('pronto').hidden?0:$('pronto').offsetHeight+4),b=!$('painel').hidden&&$('painel').className==='baixo';return b?r?[8,Math.min(innerHeight*.66,caixa.offsetHeight+24),8]:[Math.min(innerWidth*.55,Math.max(caixa.offsetWidth+36,Math.min(innerWidth*.45,440))),14,8]:[8,seg,8]});
  let som=true;$('som').onclick=()=>{som=!som;S.alternar(som);$('som').setAttribute('aria-pressed',som)};
  P.aoEfeitos(v=>$('efeitos').setAttribute('aria-pressed',v));$('efeitos').onclick=()=>P.efeitos(!P.qual,true);
  document.addEventListener('visibilitychange',()=>S.pausar(document.hidden));$('cena').addEventListener('webglcontextlost',e=>{e.preventDefault();$('erro').hidden=false});$('cena').addEventListener('webglcontextrestored',()=>$('erro').hidden=true);
  window.__jogo={P,S,estado:()=>E,livre:()=>!!resolver&&!P.ocupado()&&P.parada(),deCasa:(i,n)=>P.tela(agendaAtual.pos(i,n)),deAlvo:i=>P.tela(new T.Vector3(P.alvos[i].x,YP,P.alvos[i].z)),dePeca:id=>P.tela((id==='sapo'?P.sapo:P.pecas.find(p=>p.id===id)).g.position)};
  P.ligar();for(;;)await partida();
}
comecar().catch(e=>{console.error(e);$('erro').hidden=false});
