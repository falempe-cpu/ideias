# Diagnóstico das skills fora das três frentes de reescrita

Escopo: 43 skills do inventário, excluídas a família metodo-scribe e humanização, os plugins dr-claudio-core e dr-claudio-consumidor-core (e cópias soltas) e o grupo c (designer-de-jogos-aprendizagem, visual-law, despacho-administrativo, fabrica-de-cursos-moodle-ecp, book-to-skill, juiz, escrita-cientifica, video-web-ecp, morin-codigo-persuasao).

Método: leitura do frontmatter e das seções iniciais de cada SKILL.md, lista de títulos, contagem de palavras gritadas (SEMPRE, NUNCA, MUST, NEVER, CRÍTICO, OBRIGATÓRIO, IMPORTANTE, JAMAIS, PROIBIDO em maiúsculas, no corpo e na description), busca por referência a modelos antigos (nenhuma encontrada), por papéis inflados ("Você é um ... com 20 anos de experiência"), por instruções de perguntar antes de agir e por referências a skills inexistentes.

Descriptions novas: `descricoes.json` (35 skills). As 8 marcadas "manter" não estão no arquivo.

Legenda de "gritos": número de palavras em caixa alta da lista acima no arquivo inteiro.

| skill | plugin | KB | problema(s) | ação recomendada |
|---|---|---|---|---|
| teach-me | 2b37e3a1-… (repositório inteiro de terceiro, 3,8 MB) | 15,6 | Skill de terceiro (MIT) só para inglês e árabe; Fábio trabalha em português. A pasta sincronizada é o repositório completo (installers, site, evals, chatgpt-edition), peso inútil. Sobrepõe aprendizagem-acelerada e a skill nativa `learn`. | desativar (description nova só se quiser manter) |
| acabamento-de-jogos | acabamento-de-jogos | 13,8 | Description boa, mas sem "quando não usar" (threejs-*, phaser, fabrica-de-cursos-moodle-ecp). Corpo bem escrito, 0 gritos. "Uma pergunta por vez" no briefing de 9 itens pode alongar; já tem opção "padrão", aceitável. | só description |
| acervo | acervo | 12,9 | Gatilho só por "/acervo" na description; faltam as frases de busca/arquivo. Colide com rito-pico, cuja description captura "guarda isso no meu acervo". Corpo claro, IDs fixos do Drive, 0 gritos. | só description |
| analise-critica-de-contratos | analise-critica-de-contratos | 1,5 | Prompt colado, não skill: papel inflado ("20 anos de experiência"), placeholder `[DEFINIR]` no corpo, sem frontmatter útil de gatilho, emojis de prioridade. Conflita com gerar-contrato (modo "revisão de minuta recebida") e analisar-contrato-consumo. | só description agora; depois fundir com gerar-contrato (modo revisão) ou reescrever o corpo como skill curta |
| analise-de-titulos-pos | analise-de-titulos-pos | 4,3 | Description no infinitivo, sem frases de gatilho. Corpo em seções GRITADAS de título (CONTEXTO, OBJETIVO…), pede anexos antes de olhar o que já veio. Edital específico de uma turma: requisitos podem ficar desatualizados no próximo edital. Envolve dados de candidatos. | só description; ao abrir novo edital, mover critérios para references/edital-AAAA.md |
| aprendizagem-acelerada | aprendizagem-acelerada | 8,5 | Description boa; falta apontar vizinhas (teach-me, skills de livro, fabrica-de-cursos). 0 gritos. | só description |
| assessor-de-competencias | assessor-de-competencias | 6,2 | Description começa com "Você é" e descreve persona, não tarefa nem gatilho. 2 gritos (OBRIGATÓRIO, SOMENTE). Corpo sem títulos Markdown, "metodologia metodológica", formato de saída rígido ("exatamente como abaixo"). | só description; enxugar corpo quando houver tempo |
| assistente-juridico-licitacoes | assistente-juridico-licitacoes | 4,3 | Description "Você é…". Corpo tem a seção "Prompt Final Estruturado" que repete tudo o que vem antes (resto de prompt de chat). Conflito direto com licitacao-analyzer. | só description + enxugar corpo (cortar o prompt final duplicado) |
| chamoun-style | chamoun-style | 2,8 | Estilo convertido em skill; description em inglês sem dizer o que o estilo é, então Fábio não lembra de chamá-lo. Gatilho por nome exato é correto (evita disparo acidental). | só description |
| como-decidir | como-decidir | 12,6 | Description completa, com fronteira para metacognitivo. Bem estruturada, 0 gritos. | manter |
| construtor-de-apresentacoes | construtor-de-apresentacoes | 17,5 | "Use SEMPRE… mesmo que não mencione" e "NÃO use" na description: gatilho largo que puxa qualquer pedido de slide. Papel "consultor sênior". Referência ao caminho `/mnt/skills/public/pptx/SKILL.md`, que só existe no claude.ai (no Code a skill é `pptx`). Perto do teto de tamanho. Sobrepõe pptx, powerpoint, Gamma e video-web-ecp. | só description; trocar o caminho fixo por "skill pptx" ao enxugar |
| criador-de-agentes | criador-de-agentes | 6,0 | Description boa; falta fronteira com skill-creator, prompt-master e sabatina. "Uma pergunta por vez" é o método (justificado). | só description |
| fabio-mentor-produtivo-style | fabio-mentor-produtivo-style | 3,1 | Igual a chamoun-style; risco de confusão com voz-do-fabio (ambas "voz do Fábio"). | só description |
| fogg-micro-habitos | fogg-micro-habitos | 9,8 | Description diz o que é, não quando Fábio usaria; sem vizinhas (greene, peters, como-decidir). | só description |
| greene-maestria | greene-maestria | 14,1 | Mesmo padrão das bases de livro: sem frases de gatilho, sem vizinhas. | só description |
| jurisprudencia-ia | jurisprudencia-ia | 15,1 | Description com "PESQUISA SOZINHA", "LITERAL", "Use SEMPRE"; 1 grito no corpo. Cita a skill "ELIS", que não existe no inventário (referência morta, em 4 trechos). Sobrepõe pesquisa-juridica e analisar-jurisprudencia (dr-claudio-core): três skills para "busca jurisprudência". | só description; no corpo, tornar a ELIS opcional ou remover |
| licitacao-analyzer | licitacao-analyzer | 9,8 | "Use este skill SEMPRE que o usuário mencionar" + lista enorme de palavras: dispara até em pedido de impugnação. Legislação desatualizada na description: Lei 8.666/93 e 10.520/02 revogadas desde 30/12/2023 e "tomada de preços" extinta na Lei 14.133 (o corpo já trata 8.666 como regime de transição). Papel "Você é um especialista…", títulos com emoji, "CRÍTICO". | só description; revisar a tabela de legislação no corpo |
| arte-no-canva | marketing-juridico-claude | 4,8 | Plugin de terceiro (RPC Educação, Raphael Cardoso). Description adequada e restrita ao fluxo do curso. | manter |
| banca-de-conteudo | marketing-juridico-claude | 6,7 | "Faz um conteúdo / carrossel sobre X" colide com voz-do-fabio. Plugin de terceiro: edição local é sobrescrita na próxima atualização. | só description (ou desativar o plugin, ver abaixo) |
| controladoria | marketing-juridico-claude | 2,8 | Corpo diz "[A CONSTRUIR: o painel ainda não existe no plugin]": a skill promete algo que não entrega. | manter a description; tratar como não funcional até o autor publicar o painel |
| edicao-de-video | marketing-juridico-claude | 17,8 | "Faz um vídeo sem rosto", "transforma em vídeo animado" colidem com video-web-ecp. | só description |
| informativo-diario | marketing-juridico-claude | 4,0 | "Me dá pautas" é próprio do curso; sem conflito relevante. | manter |
| linha-editorial | marketing-juridico-claude | 5,0 | Gatilhos específicos ("roda a linha editorial"). | manter |
| protocolo | marketing-juridico-claude | 4,1 | "Protocola" pode ser lido como protocolo processual, mas a description fala de post; risco baixo. Limite de publicação ("só com o sim") é um limite real e correto. | manter |
| rito-pico | marketing-juridico-claude | 5,5 | Description captura "guarda isso no meu acervo", que é a frase da skill acervo. | só description |
| rotinas | marketing-juridico-claude | 5,7 | "O que tem para eu aprovar" é genérico, mas o corpo restringe à caixa do curso. | manter |
| trava-oab | marketing-juridico-claude | 3,4 | "Use sempre antes de entregar conteúdo que possa ir a público": dispara em qualquer texto público, inclusive institucional. Útil também para posts de Fábio (voz-do-fabio). | só description |
| uso-do-plano | marketing-juridico-claude | 4,7 | Gatilhos claros. Tem script e liga linha de status. | manter |
| metacognitivo | metacognitivo | 15,1 | "Use SEMPRE", "Use TAMBÉM sem pedido explícito", "NÃO use": acionamento proativo em qualquer conclusão de custo real tende a disparar demais e alongar respostas. Corpo excelente, 1 grito. Aponta para pesquisa-juridica em vez de jurisprudencia-ia; não aponta sabatina nem como-decidir. | só description (proatividade virou oferta em uma linha) |
| orquestra-de-artigo | orquestra-de-artigo | 13,6 | Description sem "quando usar" nem vizinhas; o corpo já tem a divisão com escrita-cientifica. 0 gritos. | só description |
| pericia-core | pericia-core | 8,0 | Gate de ativação justificado (evita roubar pedidos do dr-claudio-consumidor-core), mas escrito em caixa alta ("GATE DE ATIVAÇÃO", "APENAS", "NÃO", "NÃO execute"). Muitas seções "— obrigatório" no título. Sintaxe `[[skill]]` não é padrão de skill (funciona só como texto). | só description; no corpo, trocar "obrigatório" nos títulos por uma frase de porquê |
| pericia-cartao-credito | pericia-cartao-credito | 18,7 | Mesmo gate gritado. 373 linhas, quase no teto de 20 KB; regime B (juros simples) e RMC caberiam em references/. | só description + enxugar corpo (mover regime B e RMC para references/) |
| pericia-conta-garantida | pericia-conta-garantida | 11,0 | Mesmo gate gritado. | só description |
| pericia-emprestimo-financiamento | pericia-emprestimo-financiamento | 11,7 | Mesmo gate gritado. | só description |
| pericia-quesitos | pericia-quesitos | 8,2 | Mesmo gate gritado; sobreposição parcial com pontos-relevantes (que também sugere quesitos). | só description |
| peters-inteligencia-pragmatica | peters-inteligencia-pragmatica | 20,7 | Description boa, mas "planejar objetivos" colide com planejamento-estrategico-ecp e pm-okrs. Acima de 20 KB (as 6 habilidades poderiam ir para references/). | só description; enxugar corpo opcional |
| peticao-administrativa | peticao-administrativa | 16,3 | Description boa; faltam frases reais de pedido e a vizinha assistente-juridico-licitacoes. 296 linhas, modelos longos poderiam ir para references/. | só description |
| planejamento-estrategico-ecp | planejamento-estrategico-ecp | 6,2 | "Use SEMPRE que mencionar planejamento, planejar…": captura qualquer "vamos planejar", inclusive pessoal. Papel "assessor sênior". "SEMPRE ofereça" no formato de saída. 3 gritos. | só description |
| pontos-relevantes | pontos-relevantes | 9,1 | "Use SEMPRE", "NUNCA de instrução", "NÃO use" na description. Corpo bom, 1 grito. Não aponta pericia-*. | só description |
| sabatina | sabatina | 12,4 | Description boa e restrita a pedido explícito; falta fronteira com metacognitivo e como-decidir. | só description |
| voz-da-dra-fabia | voz-da-dra-fabia | 14,3 | Description boa, mas não diz que a voz é de defesa (devedor), o que a separa de Danilo (credor). | só description |
| voz-do-dr-danilo | voz-do-dr-danilo | 18,0 | Idem, lado do credor; perto do teto (amostras de referência poderiam ir para references/). | só description |
| voz-do-fabio | voz-do-fabio | 5,9 | "Use SEMPRE", "NÃO use", "NUNCA" no corpo; 2 gritos. Cita personas "Curinga, Léo, Bia ou Paula", sem skill correspondente no inventário (referência morta). Colide com banca-de-conteudo e com os dois estilos nomeados. | só description; remover a menção às personas no corpo |

Achados gerais

- Nenhuma skill do escopo cita modelo antigo (Claude 3, Sonnet, GPT).
- Os gritos estão concentrados nas descriptions ("Use SEMPRE", "NÃO use", gates em caixa alta), não nos corpos. Trocar a description resolve a maior parte do efeito sobre o roteamento.
- Roteiros de "pense passo a passo" não apareceram. O padrão limitante mais comum é o papel inflado em prompts antigos colados como skill (analise-critica-de-contratos, assessor-de-competencias, assistente-juridico-licitacoes, licitacao-analyzer, planejamento-estrategico-ecp, construtor-de-apresentacoes).
- "Perguntar antes de agir": aparece em analise-de-titulos-pos (pedir anexos), assessor-de-competencias (perguntar o cargo), pericia-core (quem assina) e jurisprudencia-ia (papel). Só o de pericia-core e o de jurisprudencia-ia mudam o resultado e se justificam; os outros podem virar "se não estiver no pedido".

## Pares em conflito

| Par ou grupo | Onde colide | Como a nova description separa |
|---|---|---|
| licitacao-analyzer × assistente-juridico-licitacoes | Ambas disparam com "edital", "licitação". | analyzer = auditar documento e achar irregularidade; assistente = redigir impugnação, recurso, contrarrazões. |
| analise-critica-de-contratos × gerar-contrato (modo revisão de minuta) × analisar-contrato-consumo | "Analisa esse contrato". | crítica = contrato empresarial ou civil, com negociação; consumo = consumidor e bancário; gerar-contrato = redigir novo. Candidato a fusão com gerar-contrato. |
| jurisprudencia-ia × pesquisa-juridica × analisar-jurisprudencia | "Busca jurisprudência". | jurisprudencia-ia = coleta literal no site; analisar = ler decisão em mãos; pesquisa-juridica = doutrina, legislação e quadro de correntes. A frente b deve apontar de volta para jurisprudencia-ia. |
| metacognitivo × sabatina × como-decidir | "Isso faz sentido?", "me ajuda a pensar". | metacognitivo = auditar conclusão pronta; sabatina = ideia vaga, só a pedido; como-decidir = escolha entre alternativas. |
| voz-do-fabio × fabio-mentor-produtivo-style × chamoun-style × banca-de-conteudo | "Escreve um post". | voz-do-fabio é a padrão para Fábio; estilos só por nome; banca só para o advogado do curso com a pasta meu-marketing-juridico. |
| voz-da-dra-fabia × voz-do-dr-danilo | Ambas cobrança bancária no cível. | Fábia = defesa do devedor, investigativa; Danilo = credor, sóbrio e curto. |
| greene-maestria × fogg-micro-habitos × peters-inteligencia-pragmatica × como-decidir | "Como eu faço para…", "estou travado". | Greene = carreira e vocação; Fogg = hábito; Peters = objetivo → plano → execução; Duke/Dobelli = decisão. |
| peters-inteligencia-pragmatica × planejamento-estrategico-ecp × pm-okrs | "Vamos planejar". | Peters = objetivo pessoal ou de projeto; ECP = institucional da escola; pm-okrs = OKRs de produto/equipe. |
| aprendizagem-acelerada × teach-me × learn (nativa) | "Me ensina X". | aprendizagem-acelerada em português; teach-me só inglês ou árabe. |
| acervo × rito-pico | "Guarda isso no meu acervo". | Frase retirada da rito-pico; acervo só a pedido explícito. |
| edicao-de-video × video-web-ecp | "Faz um vídeo animado". | edicao = vídeo do advogado do curso; video-web-ecp = vídeo-aula da ECP a partir de texto. |
| construtor-de-apresentacoes × pptx × powerpoint × Gamma | "Faz slides". | construtor = conteúdo e roteiro; pptx gera o arquivo; retirado o "Use SEMPRE". |
| pericia-* × analisar-fatura-cobranca × analisar-contrato-consumo × calcular-valores-consumo | Juros, fatura, revisional. | Gate mantido (palavra perícia, perito, laudo, quesito), sem caixa alta; empate vai para as skills do dr-claudio-consumidor-core. |
| pericia-quesitos × pontos-relevantes | Sugestão de quesitos. | quesitos = peça técnica para protocolo; pontos-relevantes = dossiê da parte ao advogado. |
| analise-de-titulos-pos × assessor-de-competencias × planejamento-estrategico-ecp | Mundo ECP. | Objetos distintos (candidato, cargo, portfólio); descriptions apontam umas às outras. |

## Sugestões de desativação

- teach-me: só inglês e árabe, terceiro, 3,8 MB de repositório sincronizado; coberta por aprendizagem-acelerada e pela skill nativa `learn`.
- analise-critica-de-contratos: prompt de 1,5 KB com placeholder; o modo revisão de minuta de gerar-contrato cobre o caso. Desativar depois de confirmar que gerar-contrato faz a negociação em três níveis, ou fundir o checklist de "cláusulas ausentes" nele.
- assistente-juridico-licitacoes ou licitacao-analyzer: manter as duas só se Fábio redige peças de licitação; se o uso real for auditoria na ECP, desativar a assistente.
- Plugin marketing-juridico-claude (11 skills): produto de curso de terceiro, voltado ao advogado aluno, com a pasta meu-marketing-juridico. Se Fábio não estiver fazendo o curso agora, desativar o plugin inteiro tira 11 descriptions do roteamento e elimina as colisões com voz-do-fabio, acervo e video-web-ecp. Editar as descriptions localmente é paliativo: a próxima atualização do plugin sobrescreve. A controladoria ainda nem tem o painel.
- chamoun-style e fabio-mentor-produtivo-style: estilos do claude.ai convertidos em skill; se Fábio já usa os Estilos nativos do app, as skills são redundantes.
- Duplicatas soltas de skills de plugin (fora do meu escopo, mas visíveis na lista): as cópias soltas de dr-claudio-core e dr-claudio-consumidor-core e da família metodo-scribe aparecem duas vezes no roteamento; a frente b e a frente a devem decidir qual manter.
