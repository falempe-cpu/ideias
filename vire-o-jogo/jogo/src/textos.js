// Conteúdo da segunda-feira. Páginas do livro entre parênteses nos comentários.
export const LIVRO='https://www.fabiovargassouza.com.br/vire-o-jogo/';
export const ANTES=['Renegociar com o fornecedor','Fechar o módulo 1','Confirmar os instrutores','Relatório semanal','Reservar a sala'];
export const DIAS=[null,'Segunda-feira','Terça-feira'];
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
