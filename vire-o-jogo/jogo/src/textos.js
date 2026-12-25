// Conteúdo da segunda-feira. Páginas do livro entre parênteses nos comentários.
export const LIVRO='https://www.fabiovargassouza.com.br/vire-o-jogo/';
export const ANTES=['Renegociar com o fornecedor','Fechar o módulo 1','Confirmar os instrutores','Relatório semanal','Reservar a sala'];
export const DIAS=[null,'Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira'];
export const DEPOIS=['Relatório semanal','Levantamento da Juliana','Renegociar com o fornecedor','Avançar no módulo 1','Confirmar os instrutores'];
export const ABERTURA=[ // p. 11-12
 'São 18h de segunda-feira. Júnior coordena um projeto de capacitação e tinha planejado cinco ações para hoje.',
 'Logo cedo, Juliana, sua chefe, pediu um levantamento urgente. Ele entregou no prazo, mas ficou sem almoço.',
 'Depois abriu os e-mails. Quando percebeu, duas horas tinham ido embora. Das cinco ações, só uma foi feita.'];
export const TIPOS=[['importante','Importante','Tem prazo e traz resultado','#1f5563'],['urgente','Urgente','Surgiu agora e não espera','#9c2f1f'],['virou','Importante que virou urgente','O prazo chegou','#8a5312'],['secundaria','Secundária','Não traz resultado para você','#55504a']]; // p. 26-28
export const TAREFAS=[
 ['Fechar o módulo 1 do curso, para sexta','importante','Tem prazo e decide o resultado do projeto. É aqui que seu tempo rende mais.','Há prazo até sexta, e o projeto depende disso. Olhe de novo.'],
 ['Levantamento que Juliana pediu agora, para logo após o almoço','urgente','Surgiu agora e não pode esperar. Usa a folga do dia, sem tomar o lugar do que importa.','Dava para planejar isso ontem? E dá para deixar para amanhã?'],
 ['Arrumar a mesa','secundaria','Dá sensação de avanço, mas não entrega nada do projeto. Pode esperar.','Se ficar para amanhã, o que o projeto perde?'],
 ['Relatório semanal que vence hoje e nem foi iniciado','virou','Era importante e tinha prazo. Ficou para a última hora e virou urgente.','Este relatório é de toda semana. Ele nasceu urgente ou ficou urgente?'],
 ['Montar a apresentação do Davi','secundaria','A prioridade é do Davi. Ao aceitar, Júnior troca a dele pela do colega.','Quem ganha com essa entrega: o projeto do Júnior ou o Davi?'],
 ['Confirmar os instrutores até quarta','importante','Sem instrutor, não há turma. Feita no prazo, ela nem chega a virar urgência.','Ainda há dois dias de prazo. E sem instrutor, o que acontece com a turma?'],
 ['Reunião sem pauta','secundaria','Sem pauta e sem decisão prevista, ela só consome tempo.','O que mudaria no projeto se Júnior não fosse?'],
 ['Caminhada de 30 minutos','importante','Saúde também é resultado. O importante não vem só do trabalho.','Nem toda tarefa importante vem do trabalho. O que esta sustenta?']];
export const SEIS=[ // p. 22-25
 ['arquivo','Reorganizar o arquivo morto','Pendente há meses',0,'O arquivo morto está pendente há meses, e nada parou por isso.'],
 ['fornecedor','Renegociar o prazo com o fornecedor','Sem isso, o curso não abre',1],
 ['capa','Escolher a cor da capa','Rápido e agradável',0,'Escolher a capa é agradável, mas não muda o resultado.'],
 ['modulo','Fechar o módulo 1','Conteúdo da primeira aula',1],
 ['instrutores','Confirmar os instrutores','Sem eles, não há turma',1],
 ['grupo','Responder ao grupo','38 mensagens novas',0,'O grupo parece urgente, mas nenhuma das 38 mensagens depende do Júnior.']];
export const ORDEM=[['modulo','Fechar o módulo 1','Importante, para sexta'],['levantamento','Levantamento da Juliana','Urgente, pedido agora'],['fornecedor','Conversa com o fornecedor','Importante e difícil: o sapo'],['relatorio','Relatório semanal','Virou urgente, vence hoje']];
export const CERTA=['relatorio','levantamento','fornecedor','modulo']; // p. 30 e 33
export const DAVI=[ // p. 29
 ['Estou bem cheio hoje, mas me manda o que você já tem que eu vejo se consigo encaixar até o fim do dia.',0,'Parece gentil, mas é um sim adiado. Davi vai contar com isso, e Júnior também vai se cobrar.'],
 ['Davi, desta vez não consigo. Hoje tenho três entregas do projeto e, se eu pegar a sua, uma delas não sai.',1,'Um não claro, com motivo e sem grosseria. Davi já pode procurar outra saída, e as prioridades do Júnior ficam de pé.'],
 ['Claro, Davi. Eu uso o horário do almoço para montar e te devolvo pronto logo no começo da tarde.',0,'Júnior troca a prioridade dele pela do Davi e perde a pausa do almoço.'],
 ['Não responder agora e torcer para ele resolver isso com outra pessoa do setor.',0,'Evita o desconforto, mas Davi fica esperando. O pedido volta mais tarde, já com pressa.']];

/* ---------- terça: energia ---------- */
export const ABRE_TERCA=[ // p. 39-41
 'Terça-feira. Miguel trabalha ao lado do Júnior. De manhã ele se arrasta, e só no meio da tarde embala.',
 'Em casa, continua no computador até as 20h. Dorme quase às 2h, vai trabalhar cansado e se culpa pelo que não terminou.',
 'Falta tempo ao Miguel? Hoje você olha para outra coisa: a energia dele.'];
export const HORARIOS=['8h-10h','10h-12h','13h-15h','15h-18h'],REGISTRO=['BSBA','BABA','SSBA'],NIVEL={B:['Baixa',0xd9826c,.08],S:['Média',0xe6c44e,.18],A:['Alta',0x86b866,.3]}; // p. 45
export const ERRO_NOBRE=['Esse é o horário nobre do Júnior, não o do Miguel. Olhe em que coluna a energia alta se repete.','A energia foi alta aqui em só um dos três dias. Procure o que se repete.','Este é o ponto mais baixo do Miguel nos três dias.'];
export const ZONAS=[['verde','Zona verde: 15h às 18h','Energia alta','#2f6b3a'],['amarela','Zona amarela: 10h às 12h','Energia média','#80600f'],['vermelha','Zona vermelha: 13h às 15h','Energia baixa','#9c2f1f']]; // p. 45-47
export const NA_ZONA=[
 ['Analisar os dados da turma piloto','verde','Análise pede a cabeça no melhor momento.','Um erro aqui compromete o projeto. Que horário reduz esse risco?'],
 ['Responder a e-mails simples','amarela','Pede alguma atenção, mas não a melhor hora do dia.','É uma tarefa simples, mas ainda pede leitura e resposta. Nem o melhor horário, nem o pior.'],
 ['Conferir a lista de presença','vermelha','É mecânica. Cabe na energia baixa.','É só conferir nome por nome. Vale gastar um horário melhor com isso?'],
 ['Escrever a proposta do módulo 2','verde','Criar do zero pede energia alta.','É preciso criar do zero. Quando Miguel está mais afiado?'],
 ['Fazer uma pausa de verdade','vermelha','A zona vermelha é o momento de recuperar energia.','Em que momento o corpo mais pede para parar?'],
 ['Reunião de rotina da equipe','amarela','Dá para participar bem sem gastar a zona verde.','Ele precisa participar, mas não criar nada difícil. Qual zona basta?']];
export const PAUSA=[ // p. 73-76
 ['Tomar mais um café na mesa e seguir na mesma tarefa, porque parar agora só atrasaria tudo.',0,'O café disfarça o cansaço, mas não faz o papel da pausa. A energia continua baixa.'],
 ['Ficar dez minutos na cadeira vendo as redes sociais, sem pensar em nada do trabalho.',0,'Parece descanso, mas a tela continua ocupando a atenção.'],
 ['Caminhar dez minutos no jardim com um colega e deixar o celular guardado na gaveta.',1,'Junta movimento, companhia, natureza e distância das telas. É a pausa que mais recupera.'],
 ['Esperar o fim do dia para descansar direito, já que dez minutos não fazem diferença.',0,'Pouco é melhor que nada. Pausas pequenas e frequentes funcionam.']];
export const COCHILO=[[10,'Ele mal pegaria no sono. O tempo de adormecer também conta.'],[25,'Sobram cerca de 20 minutos de sono. Miguel acorda antes da inércia do sono, aquela moleza de quem dormiu demais.'],[45,'Passa do ponto. Depois de uns 20 minutos dormindo, ele acorda mais lento do que estava.'],[60,'Uma hora traz a inércia do sono: o cérebro demora a voltar, e a tarde vai embora.']]; // p. 71-72
export const NOITE=[['telas','Desligar as telas','Celular, TV e computador'],['jantar','Última refeição','Jantar em casa'],['agua','Último copo de água','Para não acordar à noite']],NOITE_CERTA=['jantar','agua','telas']; // p. 68
export const STRESS=[['agudo','Estresse agudo','Tem começo e fim','#1f5563'],['cronico','Estresse crônico','Volta sempre e se acumula','#9c2f1f']]; // p. 49-55
export const SITUACOES=[
 ['Trânsito pesado todos os dias','cronico','Volta todo dia e desgasta aos poucos, às vezes sem a pessoa notar.','Quando esse estresse termina?'],
 ['Primeira palestra em público','agudo','Assusta, mas passa. Na segunda vez, costuma ser mais fácil.','Depois da palestra, esse estresse continua?'],
 ['Duas chefias que dão ordens contrárias','cronico','Enquanto ninguém resolver, ele se repete toda semana.','Isso acontece uma vez ou toda semana?'],
 ['Véspera de uma prova','agudo','Tem data para acabar e pode até ajudar a render.','O que acontece com esse estresse depois da prova?']];
export const FEITO_TERCA=['Horário nobre: 15h às 18h','Pausa longe das telas','Cochilo de 25 minutos','Noite na regra 3-2-1','Estresse crônico na mira'];

/* ---------- quarta: tempo ---------- */
export const LISTA_RUIM=['Responder ao grupo','Reenviar o link da sala','Assinar a lista de ontem','Trocar a data do convite','Mandar as fotos para Davi','Cobrar os crachás','Refazer o cartaz','Ligar para o suporte','Imprimir 30 apostilas','Corrigir um certificado','Achar outro projetor','Fechar a planilha de hoje'];
export const ABRE_QUARTA=[
 'Quarta-feira, 8h20. Júnior acabou de escrever a lista do dia: doze itens.',
 'Ele começa pelos mais fáceis. Às 11h, já riscou cinco. Nenhum fez o projeto andar.',
 'Falta tempo ou falta plano? Volte com ele para as 8h20.'];
export const ERROS=['Doze itens em um dia','Começa pelo mais fácil','Só tem urgências','Itens sem horário','Foi feita hoje, às 8h20']; // p. 86-88
export const CONSERTOS=[['calendario','Levar para o calendário'],['numerar','Numerar por prioridade'],['duas','Lista geral para tudo, diária com 3'],['vespera','Fazer na noite anterior'],['importante','Incluir o que é importante']],CONSERTO_CERTO=['duas','numerar','importante','calendario','vespera'];
const V='verde',A='amarela',R='vermelha';
export const CASAS=[V,V,V,V,V,V,A,A,R,R,A,A,A,A,A,A],LIMITE=11; // p. 31, 45 e 95
export const BLOCOS=[['modulo1','Módulo 1, focado',3,V],['reuniao','Reunião da equipe',2,A],['roteiro','Roteiro da turma',1,V],['modulo2','Adiantar módulo 2',3,null],['relatorio','Relatório semanal',2,V],['emails','E-mails e mensagens',1,A]];
export const SOBRAS={instrutores:['instrutores','Cobrar os instrutores',1,A],davi:['davi','Apresentação do Davi',2,A]};
export const IMPREVISTOS=[['Juliana precisa de números para a diretoria',3],['A sala da turma ficou sem projetor',2]];
export const PARAR=[ // p. 90-92
 ['Acabaram os 30 minutos que Júnior reservou para os e-mails. Restam seis mensagens comuns.',[['Parar. Elas ficam para o próximo horário de e-mails',1,'Aqui manda o relógio. Sem um limite, o e-mail se espalha e ocupa o dia todo.'],['Continuar até zerar a caixa de entrada',0,'São mensagens comuns. Se o tempo não mandar, os e-mails tomam o lugar das prioridades.']]],
 ['O tempo do bloco focado acabou. Falta uma página para fechar a parte do módulo que era a meta de hoje.',[['Parar. O tempo acabou, e a página fica para outro dia',0,'Aqui o combinado era outro: terminar aquela parte. Falta pouco, e a meta é importante.'],['Fazer uma pausa e abrir outro bloco para terminar',1,'Aqui manda a meta. Ele recupera a energia, abre mais um bloco e conclui.']]]];
export const CAIXAS=[['agora','Resolver agora','Leva menos de 5 minutos','#2f6b3a'],['delegar','Delegar','Outra pessoa pode fazer','#1f5563'],['agendar','Sinalizar e agendar','Só ele faz, e demora','#80600f'],['decidir','Decidir hoje','Já foi aberto antes','#8a5312'],['apagar','Apagar','Não pede nada','#55504a']]; // p. 62-63
export const EMAILS=[
 ['Confirmar presença na reunião de sexta','agora','Leva um minuto. Responder já é mais rápido do que voltar depois.','Quanto tempo leva essa resposta?'],
 ['Parecer que só Júnior pode dar: 40 minutos','agendar','Só ele pode dar, e demora. Marca como importante e reserva um horário.','Outra pessoa pode fazer? E dá para fazer em cinco minutos?'],
 ['Promoção de material de escritório','apagar','Não pede decisão nem resposta. Apagar também resolve.','O que acontece se ele nunca responder?'],
 ['Enviar a lista de inscritos, que está com a assistente','delegar','A assistente já tem a lista. Júnior só encaminha.','Quem já tem essa informação na mão?'],
 ['Convite que Júnior já abriu duas vezes e deixou para depois','decidir','Duas vezes é o limite. Agora ele responde ou apaga.','Vale abrir este e-mail pela terceira vez sem resolver?']];
export const METRICA=[ // p. 89
 ['Na sexta eu aviso se as 12 páginas do módulo ficaram prontas ou se vou precisar de mais prazo.',0,'Isso mostra só o resultado, e no fim. Se algo atrasar, já será tarde para corrigir.'],
 ['Vou escrever 4 páginas por dia, de hoje até sexta. No fim de cada dia, você vê se estou no ritmo.',1,'São 12 páginas em três dias. Contar 4 por dia mostra, desde hoje, se ele está na direção certa.'],
 ['Vou trabalhar no módulo todos os dias até sexta e conto para você como as coisas estão andando.',0,'Trabalhar todo dia é bom, mas não mostra se o ritmo basta para terminar na sexta.']];
export const FEITO_QUARTA=['Lista curta, feita na véspera','Agenda com folga','E-mails com hora para acabar','Caixa de entrada resolvida','Meta de 4 páginas por dia'];

export const CONVITE=[null,['Prioridade é só o começo','O livro completa o ciclo: energia para render, tempo com folga e foco para terminar o que importa.'],['Você já tem metade do ciclo','Prioridade e energia já estão na mesa. O livro completa com tempo e foco.'],['Falta uma peça do ciclo','Prioridade, energia e tempo já estão na mesa. O livro completa com o foco.'],['Você percorreu o ciclo','Prioridade, energia, tempo e foco já estão na mesa. O livro aprofunda cada um deles.'],['A semana virou','Agora é a sua vez. O livro acompanha você nos quatro componentes, com o tempo que o jogo não tem.']];
export const SEGREDOS={sapo:'Você achou o sapo. Se houver dois para comer, comece pelo mais feio e mais gordo.',semaforo:'Você achou o semáforo. Verde, amarela e vermelha: são as três zonas de energia do dia.',ampulheta:'Você achou a ampulheta. Pela Lei de Parkinson, o trabalho cresce até ocupar todo o tempo que você dá a ele.',tomate:'Você achou o tomate. Em italiano, tomate é “pomodoro”. A técnica ganhou esse nome por causa de um cronômetro de cozinha como este.',montanha:'Você achou a montanha. Um escalador contou que o melhor não é chegar ao topo, e sim viver a subida. O livro diz: curta o processo.'};

/* ---------- quinta: foco ---------- */
export const PAGINA_QUINTA=['Escrever o módulo','Ver as mensagens','Voltar ao módulo','Olhar as notícias','Voltar ao módulo','Responder ao grupo','Voltar ao módulo'];
export const ABRE_QUINTA=[
 'Quinta-feira, 8h. Júnior tem uma hora e meia só para o módulo 1. O texto está aberto, e o celular está ao lado.',
 'Às 9h30, ele já viu as mensagens, leu notícias e respondeu ao grupo. Do módulo, saiu um parágrafo.',
 'Tempo ele tinha. Faltou foco. Volte com ele para as 8h.'];
export const PASTAS=[['projetos','Projetos','Tem prazo para acabar','#1f5563'],['areas','Áreas da vida','Acompanha sempre, sem data final','#2f6b3a'],['deposito','Depósito','Ainda não tem uso','#80600f']]; // p. 65-67
export const INFORMACOES=[
 ['Pesquisa para o módulo 1, que vence amanhã','projetos','Tem uso e tem prazo. Fica junto do projeto.','Essa informação serve a algo com prazo?'],
 ['Carteira de vacinação dos filhos','areas','Família é responsabilidade de longo prazo. Fica guardada onde ele sabe achar.','Cuidar dos filhos tem data para acabar?'],
 ['Citação bonita que ele viu hoje','deposito','Pode servir um dia, mas ainda não tem uso. No depósito, ela não ocupa a cabeça.','Júnior já sabe onde vai usar essa frase?'],
 ['Contrato da plataforma, para assinar até o dia 30','projetos','Há uma entrega e uma data. É projeto.','Procure a data. O que ela indica?'],
 ['Manual da geladeira','areas','A casa não tem prazo final. O manual fica à mão para quando precisar.','A casa é um projeto que termina ou algo de que se cuida sempre?']];
export const METAS=[ // p. 120-122
 ['Avançar bastante no módulo',0,'Quanto é bastante? Sem um número, ele não sabe se chegou lá.'],
 ['Terminar o curso inteiro hoje',0,'A meta é clara, mas não cabe no tempo. Uma meta impossível desanima antes de começar.'],
 ['Escrever 4 páginas até as 9h30',1,'Clara e possível: ele sabe quanto fazer e quando terminar.']];
export const PREPARO=['Onde fica o celular?','O que fica na tela?','E o barulho da sala?','E se faltar vontade?'];
export const AMBIENTE=[['aviao','Em modo avião, sobre a mesa','Mesmo em modo avião, só ver o celular já distrai.'],['fone','Fone que bloqueia ruído',''],['adiantar','Outra tarefa, para adiantar','Com outra tarefa aberta, a atenção se divide entre as duas.'],['porque','Escrever por que isso importa',''],['gaveta','Guardado, longe da vista',''],['so','Só o módulo, sem avisos','']],AMBIENTE_CERTO=['gaveta','so','fone','porque']; // p. 121, 132 e 136
export const POMODOROS=[ // [passo concluído até aqui, situação, respostas] p. 58, 127-138
 [0,'1º pomodoro. Aos dez minutos, bate a vontade de ver as mensagens.',[['Dar só uma olhada rápida',0,'A olhada é rápida, mas a volta demora. Depois de se distrair, a mente pode levar mais de 20 minutos para retomar.'],['Dizer “daqui a pouco eu vejo”',1,'Adiar funciona melhor do que proibir. Se a vontade voltar, ele repete a frase.'],['Lutar para não pensar nisso',0,'Quanto mais ele tenta não pensar, mais pensa.']]],
 [0,'Ainda no 1º pomodoro, Júnior lembra que uma conta vence hoje.',[['Anotar no papel e voltar',1,'No papel, a conta não se perde e deixa de ocupar a cabeça dele.'],['Pagar logo, são dois minutos',0,'Dois minutos no banco, mais o tempo de voltar ao texto. A conta pode esperar o fim do bloco.'],['Guardar de cabeça até o fim',0,'O que fica pendente na cabeça continua pedindo atenção.']]],
 [1,'Fim do 1º pomodoro. São cinco minutos de pausa.',[['Emendar com o próximo',0,'O foco também cansa. Sem a pausa, o próximo pomodoro rende menos.'],['Ver as redes sem levantar',0,'As redes enchem a cabeça de novidade. A mente não descansa.'],['Levantar e beber água',1,'Uma pausa simples e sem tela. A mente descansa e volta pronta.']]],
 [2,'2º pomodoro. O celular toca na gaveta. É a escola do filho, um dos números que Júnior liberou.',[['Deixar tocar e ligar depois',0,'Ele liberou esse número justamente porque pode ser sério.'],['Atender a ligação',1,'Proteger o foco não é se isolar. Era um recado rápido, e ele volta ao texto.'],['Responder que está ocupado',0,'Nem sempre dá para adiar. Este número foi liberado porque pode ser sério.']]],
 [4,'3º pomodoro. Falta o trecho mais chato do módulo, e o tédio aparece.',[['Perguntar para que ele serve',1,'Achar o propósito e algo novo no trecho traz a vontade de volta.'],['Trocar por algo mais leve',0,'O trecho chato vai continuar lá, e recomeçar custa mais.'],['Escrever qualquer coisa',0,'Júnior teria de refazer tudo amanhã, no dia da entrega.']]]];
export const PASSOS=['1º pomodoro','Pausa','2º pomodoro','Pausa','3º pomodoro'];
export const RETOMAR=[ // p. 140-141
 ['Reler o parágrafo até entrar',0,'Ele já tentou duas vezes. Insistir só aumenta o cansaço.'],
 ['Abrir as redes para arejar',0,'As redes trazem mais distração, e fica ainda mais difícil voltar.'],
 ['Lavar a caneca e tentar de novo',1,'Uma tarefa mecânica descansa a atenção. Depois, ele volta. E um foco menor ainda é melhor do que nenhum.'],
 ['Encerrar, porque o dia já era',0,'Ainda dá para aproveitar. Um foco menor é melhor do que nenhum.']];
export const JUNTAR=[['da','Dá para juntar','Uma delas é automática','#2f6b3a'],['uma','Uma de cada vez','As duas pedem atenção','#80600f'],['nunca','Nunca','Põe vidas em risco','#8a2f1f']]; // p. 109-112
export const DUPLAS=[
 ['Escrever o módulo e participar da reunião','uma','As duas pedem a cabeça inteira. Alternar entre elas custa tempo e traz erros.','Alguma das duas ele faz sem pensar?'],
 ['Lavar a louça e ouvir um audiolivro','da','Lavar a louça é quase automático. Só perde um trecho ou outro.','Lavar a louça exige que ele pense?'],
 ['Dirigir e responder a uma mensagem','nunca','Aqui o preço não é só perder tempo. Pode ser um acidente.','O que acontece se a atenção falhar por dois segundos?'],
 ['Ver um filme e ler um relatório','uma','Os dois disputam a mesma atenção, e nenhum fica bem entendido.','Dá para entender bem os dois ao mesmo tempo?'],
 ['Caminhar no parque e ouvir um podcast','da','A caminhada segue sozinha, e a atenção fica com o podcast.','Qual das duas ele faz no automático?']];
export const DESAFIO=[ // p. 122
 ['Preciso estudar o método antes. Entrego na quarta ou, se for para amanhã, passamos a quem já domina?',1,'Ele foi honesto sobre a própria capacidade e ofereceu duas saídas. Com mais prazo, a tarefa vira um bom desafio.'],
 ['Pode deixar comigo. Eu viro a noite, aprendo esse método sozinho e amanhã cedo entrego a análise.',0,'Sem dormir e sem dominar o método, o risco de erro é grande. E o módulo também vence amanhã.'],
 ['Essa parte de estatística não é comigo. Melhor procurar outra pessoa da equipe para fazer isso.',0,'Pode até ser verdade, mas a resposta não ajuda Juliana a resolver o problema.']];
export const FEITO_QUINTA=['Informação no lugar certo','Meta clara: 4 páginas','Celular longe da vista','Três pomodoros protegidos','Prazo combinado com Juliana'];

/* ---------- sexta: o ciclo completo ---------- */
export const PAGINA_SEXTA=['Revisar o módulo 1','Dar um feedback difícil','Apresentar o piloto','Reunião da equipe','E-mails e mensagens','Conferir a presença','Relatório mensal','Arquivo morto','Reunião sem pauta'];
export const ABRE_SEXTA=[
 'Quinta-feira, 17h. Antes de ir embora, Júnior planeja a sexta. Nove tarefas disputam o dia.',
 'O módulo 1 vence amanhã. A diretoria espera a apresentação do piloto. E há um feedback difícil, que ele vem adiando.',
 'Prioridade, energia, tempo e foco: agora valem os quatro juntos. O jogo não vai dizer que técnica usar.'];
// [id, nome, casas, zonas em que rende, detalhe]; sem zona = não entra na sexta
export const BLOCOS_SEXTA=[['relatorio','Relatório mensal',2,null,'1 hora, daqui a 2 semanas'],['modulo','Revisar o módulo 1',3,V,'1,5 horas, prazo: sexta'],['feedback','Feedback difícil',1,V],['pauta','Reunião sem pauta',2,null,'1 hora, convite'],['emails','E-mails e mensagens',1,A],['piloto','Apresentar o piloto',2,V],['arquivo','Arquivo morto',2,null,'1 hora, organizar'],['presenca','Conferir a presença',1,'vermelha amarela'],['reuniao','Reunião da equipe',2,A]];
export const PORQUE_FORA={relatorio:'O relatório vence em duas semanas: fica na lista geral, com data.',pauta:'Reunião sem pauta: dá para recusar o convite.',arquivo:'O arquivo morto não traz resultado nenhum nesta semana.'};
export const AGENDA_SEXTA={feedback:0,modulo:1,piloto:4,reuniao:6,presenca:8,emails:10}; // usada por quem retoma sem agenda guardada
export const LEVAR=[ // p. 120-136
 ['m1','Meta: deixar o módulo ótimo','“Ótimo” não diz quando parar.'],['cel','Celular na gaveta',''],['p1','Pausa só se cansar','Quando o cansaço aparece, o foco já caiu.'],['m2','Meta: revisar as 12 páginas',''],['g','Grupo aberto, sem som','Mesmo sem som, cada aviso na tela chama a atenção.'],['p2','Pausa de 5 minutos a cada 25',''],['tela','Só o módulo na tela',''],['p3','Notícias na hora da pausa','Notícia enche a cabeça em vez de descansar.']],LEVAR_CERTO=['cel','m2','p2','tela'];
// [hora, situação, respostas, blocos novos para a agenda] p. 29, 48, 97 e 143
export const SURPRESAS=[
 [8+5/6,'8h50. Um colega avisa: o grupo de mensagens não para de apitar.',[['Olhar logo, pode ser sério',0,'Urgência de verdade chega por ligação ou por alguém na porta. O grupo pode esperar.'],['Deixar para o bloco de mensagens',1,'As mensagens já têm horário. A melhor hora do dia continua com as prioridades.'],['Sair do grupo de uma vez',0,'O problema não é o grupo, é a hora. Ele já reservou um bloco para isso.']]],
 [9+2/3,'9h40. O sistema cai por uma hora, no meio da manhã. Vai faltar tempo para terminar a revisão do módulo.',[['Entregar o módulo sem terminar a revisão',0,'O módulo é prioridade do dia. O imprevisto muda o horário, não a importância.'],['Terminar a revisão em casa, à noite',0,'A agenda tem folga justamente para a noite continuar livre.'],['Passar o resto da revisão para a folga',1,'Ele muda o horário e mantém a prioridade. A agenda não quebra: ela se ajusta.']],[['resto1','Revisão: parte 1',1],['resto2','Revisão: parte 2',1]],'Ponha as duas partes da revisão em horários livres.'],
 [10+5/6,'10h50. Juliana precisa de números para a diretoria ainda hoje. É uma hora de trabalho.',[['Aceitar e usar a folga da agenda',1,'É urgente, é importante e cabe. A folga existe para isso.'],['Cancelar a reunião da equipe',0,'Ainda há horários livres. Não é preciso derrubar um compromisso.'],['Dizer que hoje não dá',0,'O pedido é real e tem prazo hoje. E a agenda tem espaço.']],[['numeros','Números da diretoria',2]],'Ache uma hora livre para os números da diretoria.'],
 [14,'14h. Davi volta a pedir ajuda e insiste. A turma dele começa em meia hora, e falta a lista de presença. Só Júnior tem o arquivo.',[['Dizer não, como na segunda',0,'Na segunda, Davi queria passar o trabalho dele. Agora ele depende de algo que só Júnior tem.'],['Ir até lá e resolver tudo por ele',0,'Davi só precisa do arquivo. O resto continua sendo trabalho dele.'],['Enviar o arquivo, são dois minutos',1,'Quando a pessoa insiste, vale pensar de novo. Desta vez, dois minutos destravam uma turma inteira.']]],
 [16.75,'Fim da tarde. Tudo o que estava na agenda foi entregue, e ainda sobra um tempo.',[['Adiantar o relatório mensal',0,'Ele vence em duas semanas. Preencher cada minuto é voltar a ser ocupado, em vez de produtivo.'],['Encerrar o dia e descansar',1,'O tempo que sobra também é resultado. Produtividade serve para isto: ter vida fora do trabalho.'],['Abrir os e-mails mais uma vez',0,'Os e-mails já tiveram a hora deles. Abrir de novo só traz trabalho para segunda.']]]];
export const FEITO_SEXTA=['Feedback dado, logo cedo','Módulo 1 entregue','Piloto apresentado','Diretoria atendida','Fim do dia com energia'];
export const COMPONENTES=[null,'prioridade','energia','tempo','foco'];
