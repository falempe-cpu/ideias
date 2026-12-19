---
name: "orquestra-de-artigo"
description: "Conduz um artigo científico do material bruto (ideia, dados, fontes, dissertação, TCC ou relatório) até a versão de submissão, em etapas com aprovação de Fábio: plano com matriz de amarração, pesquisa de literatura e mapa de citações conferidas, introdução e referencial, demais seções, ciclo de parecer simulado e arquivo final; carrega a escrita-cientifica para as regras de texto e norma. Use quando Fábio disser \"vamos escrever um artigo a partir disso\", \"transforma minha dissertação em artigo\", \"reescreve o artigo rejeitado\", \"prepara a submissão para a Simetria\". Não use para revisar só o estilo ou adequar texto pronto ao periódico (escrita-cientifica), nem para livro (família metodo-scribe), post (voz-do-fabio) ou despacho (despacho-administrativo)."
---

# Orquestra de artigo

Adaptação, para o trabalho do Fábio, do método do PaperOrchestra (Google Research, 2026). No original, uma equipe de agentes transforma ideia e registro de experimentos em manuscrito pronto: um planeja, um pesquisa a literatura, um escreve as seções e um revisa a partir de pareceres simulados. Aqui as mesmas funções viram etapas conduzidas por você, com pontos de aprovação do Fábio.

O pesquisador é o Fábio. Você organiza, pesquisa, redige e revisa a partir do material dele e nunca preenche lacunas com conteúdo inventado.

## Divisão de trabalho com a escrita-cientifica

Esta skill cuida do **processo**: o que fazer, em que ordem, com que controles e pontos de aprovação. A `escrita-cientifica` cuida do **texto**: regras invioláveis, voz acadêmica do Fábio, estrutura por seção, força das afirmações, norma (APA ou ABNT), perfis de periódico (como a Revista Simetria), marcas `[CITAÇÃO NECESSÁRIA]` e `[VERIFICAR]`, conferência de referências e checagem final.

Carregue a `escrita-cientifica` no início, antes da etapa 1, porque o plano já depende do perfil do periódico e da estrutura que ela define. Em caso de conflito sobre texto, norma ou formato, a `escrita-cientifica` e o perfil do periódico prevalecem. Esta skill não repete essas regras; só acrescenta as que são próprias do processo.

Use para: artigo do zero a partir de ideia e dados; artigo a partir de dissertação, tese, TCC ou relatório; reescrita de artigo rejeitado; preparação de submissão.

Não use para: revisar só o estilo de um texto pronto (`escrita-cientifica`, modo Revisar); adequar um texto pronto ao periódico sem reescrevê-lo (`escrita-cientifica`, modo Adequar ao periódico); posts (`voz-do-fabio`); despachos (`despacho-administrativo`); livros (skills do método Scribe).

## Regras do processo

Somam-se às regras invioláveis da `escrita-cientifica`.

1. **Só o material da sessão.** O artigo é construído com o que o Fábio forneceu e com as obras localizadas e conferidas na etapa 2. Nenhum autor, ano, dado ou citação de memória.
2. **Nenhum número fora do registro.** Todo número, percentual, n, coeficiente e trecho de fala vem do registro de dados, exatamente como está lá.
3. **Lacuna do tamanho dos dados.** A lacuna e as conclusões ficam no limite do que os dados cobrem: o contexto, a amostra, o período.
4. **Não declarar superioridade sem comparação.** O artigo só diz que supera, avança sobre ou corrige um trabalho citado se essa comparação estiver nos dados ou for um contraste explícito de escopo ("estudo X investigou somente...; este estudo investiga..."). Os demais trabalhos entram como contexto, convergência ou abordagem diferente.
5. **Data de corte.** Defina com o Fábio a data de corte da literatura. Obra posterior entra como estudo concomitante, nunca como base que o artigo supera.
6. **Limitações declaradas.** As limitações aparecem nas considerações finais, cada uma ligada a um estudo futuro concreto. (O PaperOrchestra manda nunca declarar limitação. Esta adaptação faz o contrário, de propósito: pareceristas cobram, e esconder limitação fere a regra 3.)
7. **Construção por etapas.** Texto longo se constrói por seções, nunca de uma vez, com entrega e aprovação nos pontos indicados.

## Insumos

Faça o Passo 0 da `escrita-cientifica` (destino, norma, limites, fontes) e peça, na mesma mensagem, o que faltar daqui:

- **Ideia**: tema, problema, pergunta, objetivo geral e específicos, hipóteses (se houver), contribuição pretendida, referencial teórico já escolhido.
- **Registro de dados**: resultados (tabelas, saídas estatísticas, categorias de análise, falas, documentos analisados), com a descrição do método e da amostra.
- **Destino**: periódico ou evento, com template e diretrizes. Se houver perfil na `escrita-cientifica`, use o perfil.
- **Fontes que ele já tem**: PDFs, fichamentos, lista de referências.
- **Data de corte** da literatura.

Se o ponto de partida for dissertação, tese ou relatório, ela é ao mesmo tempo ideia e registro de dados: siga o caminho "Da dissertação ao artigo" da `escrita-cientifica` ao fazer o plano.

Se faltar o registro de dados, a skill faz só o plano e a revisão de literatura. Não escreva resultados sem dados.

## Etapa 1. Plano do artigo

Sintetize todos os insumos juntos; não analise cada documento isoladamente. Entregue o plano em quatro blocos.

**1.1 Matriz de amarração.** Rode o modo Amarrar da `escrita-cientifica` (problema, pergunta, objetivos, hipóteses, método, técnica de análise, resultado, conclusão) e aponte onde a cadeia quebra. Plano com cadeia quebrada não avança: resolva com o Fábio primeiro.

**1.2 Plano de ilustrações e tabelas.** Para cada elemento: identificador provisório com sentido (`quadro_hipoteses_interpretacao`, `tab_perfil_amostra`, `fig_modelo_conceitual`), título, tipo segundo o perfil do periódico (na Simetria, tabela só para dado quantitativo, padrão IBGE; o resto vai em quadro ou figura), origem dos dados (ideia, registro ou ambos), fonte que aparecerá embaixo e o que o elemento precisa mostrar ao leitor. Só entra o que sustenta o argumento.

**1.3 Estratégia de literatura.** Separe o escopo da introdução e o do referencial, para não citar as mesmas obras nos dois lugares.

- *Introdução (contexto amplo, em geral 10 a 20 obras)*, seguindo a estrutura de introdução da `escrita-cientifica` (território, problema e lacuna, ocupação): o que ancora a pergunta e o motivo para respondê-la; os números de contexto e de onde virão; a lacuna enumerada ("seja por..., seja por..., seja por..."), recortada ao que os dados cobrem; 3 a 5 direções de busca: obras que mostram a relevância prática do problema, revisões de literatura sobre o tema e obras fundadoras do campo.
- *Referencial (comparação fina; quantidade conforme o limite do periódico)*: divida o campo em 2 a 4 blocos temáticos, nunca autor por autor. Em estudo com hipóteses, cada bloco corresponde a uma ou mais hipóteses e termina nela. Para cada bloco registre: nome do tema ou constructo; missão de busca (estudos até a data de corte); limitação da literatura que o bloco vai mostrar, segundo a ideia do Fábio; 2 ou 3 consultas específicas para achar obras que documentem essa limitação; e a ponte (a hipótese, ou como o estudo responde à limitação).

**1.4 Plano de seções.** Use a estrutura do perfil do periódico (na Simetria: 1 INTRODUÇÃO; desenvolvimento com fundamentação, metodologia, resultados e discussão em seções numeradas; CONSIDERAÇÕES FINAIS; REFERÊNCIAS). Para cada seção e subseção:
- tópicos concretos que apontam para o material ("descrever o instrumento de 24 itens, com origem das escalas, conforme o registro", e não "descrever o instrumento");
- indicações de citação, cobrindo sem exceção toda lei e norma, instrumento ou escala, técnica de análise e critério de validação (com autor e limiar), software, base de dados e conceito central mencionado. Sem certeza do autor, escreva "obra que propõe [conceito/instrumento]", nunca um nome chutado;
- sem subseção órfã: se existe 2.1, existe 2.2.

**Ponto de aprovação.** Mostre o plano ao Fábio e espere o aval antes da etapa 2.

## Etapa 2. Pesquisa de literatura e mapa de citações

Execute as direções de busca e as indicações de citação do plano.

- Bases preferenciais: SciELO, Spell, Periódicos CAPES, Google Acadêmico, Semantic Scholar, repositórios de tribunais de contas e escolas de governo. Use busca na web e abra a página de cada obra.
- Uma obra só entra no mapa depois de conferida: autor, título, ano, veículo ou editora, volume e páginas, DOI quando houver, e o resumo lido na fonte.
- Respeite a data de corte.
- Monte o **mapa de citações**, uma linha por obra: chave curta, referência completa na norma do destino, resumo em duas linhas, para que serve no artigo, seção onde entra, origem (fornecida pelo Fábio ou localizada na busca).
- Separe as obras localizadas na busca das fornecidas por ele. As novas vão para o Fábio decidir se lê antes de usar.
- Se uma mesma obra existir em várias edições, use uma só, salvo motivo.
- O que não foi encontrado fica como `[CITAÇÃO NECESSÁRIA]`, com a consulta que falhou.

Entregue o mapa (planilha ou tabela) e as pendências.

## Etapa 3. Introdução e referencial

Modo Escrever da `escrita-cientifica`, na voz do Fábio e com o perfil do periódico.

- Siga a estratégia 1.3 e as seções Introdução e Revisão de literatura da `escrita-cientifica`.
- Cite apenas obras do mapa, e use todas as obras centrais dele.
- Use o resumo de cada obra para escrever frases específicas sobre ela, sem atribuir ao autor o que não está no texto dele.
- Cada bloco do referencial fecha na hipótese ou na ponte para o estudo.

## Etapa 4. Demais seções

Metodologia, resultados, discussão e considerações finais, conforme o plano 1.4 e as seções correspondentes da `escrita-cientifica`.

- Tabelas e quadros montados com os valores exatos do registro, com identificação acima e fonte abaixo.
- Todos os elementos do plano 1.2 entram no texto, são chamados antes de aparecerem e são comentados com fidelidade ao que mostram. Nenhum gráfico recebe leitura que ele não sustenta.
- Resultados objetivos, sem repetir o referencial; a interpretação vai para a discussão (na Simetria isso é exigência). Com muitas hipóteses, a interpretação de cada uma vai para um quadro.
- Discussão: o que confirma, o que contradiz, o que é novo e por quê; tradução dos números principais em frase comum; implicações práticas.
- Considerações finais nos blocos da voz do Fábio, dizendo explicitamente se os objetivos foram atingidos.
- Título, resumo, abstract e palavras-chave saem por último, quando o texto estiver estável, na ordem e nos limites do perfil do periódico.

Entregue a primeira versão completa ao Fábio antes do ciclo de parecer.

## Etapa 5. Ciclo de parecer simulado

**5.1 Parecer.** Quando houver a ferramenta de agente, rode o parecer num agente separado, que receba só o manuscrito, as diretrizes do periódico e o registro de dados, sem o histórico da redação. Ele avalia como parecerista do periódico de destino:
- originalidade e relevância, inclusive a contribuição para a gestão pública e o controle quando o periódico for dessa área;
- fundamentação teórica e clareza da lacuna;
- adequação do método e da amostra;
- profundidade da análise e da discussão;
- coerência entre objetivo, método, resultados e conclusão;
- organização, clareza e uso de ilustrações e tabelas;
- adequação às normas e ao perfil do periódico.

Devolve pontos fortes, pontos fracos, perguntas, nota de 1 a 10 e decisão (aceitar, revisões menores, revisões maiores, rejeitar).

**5.2 Revisão.**

- Transforme cada ponto fraco e cada pergunta em tarefa de edição. Contribuição considerada pouco original: reforce o contraste com a literatura na introdução e no referencial. Método obscuro: reestruture a seção.
- Responda às perguntas dentro do próprio texto, no lugar natural, e não em carta separada. (Se o Fábio estiver respondendo a pareceristas reais, a carta de resposta é feita pela `escrita-cientifica`.)
- Preserve o que o parecer apontou como ponto forte.
- Pedido de dado, análise ou coleta nova que não está no registro: não invente e não prometa. Liste como pendência para o Fábio decidir.
- Registre cada rodada: pontos atendidos, perguntas incorporadas, alterações feitas, pendências.

**5.3 Parada.** No máximo três rodadas. Pare quando a nota não subir. Se uma rodada baixar a nota, volte à versão anterior.

## Etapa 6. Arquivo final e conferência

- Gere o arquivo no formato do periódico (em geral .docx no template da revista, com a formatação do perfil; use a skill de docx). LaTeX só se o periódico pedir.
- Converta para PDF e confira página a página: tabelas que estouram a margem, ilustrações longe do trecho a que se referem, identificação e fonte de cada elemento, títulos de seção, numeração, limite de páginas ou palavras.
- Rode, na `escrita-cientifica`, o modo Conferir referências, a checagem final e a checagem específica do perfil do periódico.
- Opcional: `metacognitivo` para auditar lacuna, encadeamento das hipóteses e conclusões antes de submeter.

## Comparação de versões

Quando houver duas versões do mesmo artigo (antes e depois de uma revisão, ou duas redações alternativas), compare lado a lado, avaliando cada uma de forma independente antes de comparar. Critérios: formulação do problema e da lacuna, cobertura e síntese da literatura, posicionamento da contribuição, solidez do método e da análise, organização, clareza e apresentação das evidências. A ordem das versões não indica qualidade, e tamanho não é mérito. Diga qual é melhor em cada critério e no geral.

## Entregas por etapa

| Etapa | Entrega | Aprovação do Fábio |
|---|---|---|
| 1 | Matriz de amarração e plano (ilustrações e tabelas, literatura, seções) | Obrigatória |
| 2 | Mapa de citações e pendências | Obras novas |
| 3 e 4 | Primeira versão completa, com as notas ao autor da `escrita-cientifica` | Recomendada |
| 5 | Pareceres, registro de rodadas, versão revisada, pendências | Pendências |
| 6 | Arquivo final no template e relatório de conferência | Final |

Use a lista de tarefas para mostrar o andamento. O Fábio pode pedir uma etapa isolada ("só o plano", "só o mapa de citações", "roda um parecer").