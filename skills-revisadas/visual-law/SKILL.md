---
name: visual-law
description: "Aplica linguagem simples e Visual Law como camada de comunicação sobre peças jurídicas e administrativas (despachos, petições, pareceres, notas técnicas, ofícios): síntese na primeira página, títulos informativos, tabelas, linhas do tempo, encaminhamentos claros e nota de revisão, sem alterar fundamentos, pedidos, valores, datas ou ressalvas. Use somente quando o pedido atual contiver a frase 'use visual law' ou 'use legal design' (qualquer capitalização), por exemplo 'use visual law nesse despacho' ou 'use legal design na inicial'. Não use por pedidos de revisar, melhorar, humanizar ou reescrever, nem porque o documento é jurídico ou longo, nem quando 'visual law' aparece só como assunto. Não substitui revisor-senior (mérito, competência, riscos), humanizador-portugues ou jusmanizer (estilo e traços de IA), construir-peticao (redação com estratégia) nem despacho-administrativo (arquitetura do despacho)."
---

# Visual Law e Legal Design para peças jurídicas e administrativas

## Regra de acionamento

Aplicar estas instruções somente quando a solicitação atual do usuário contiver a frase **use visual law** ou a frase **use legal design**, sem distinção entre maiúsculas e minúsculas. As duas frases são equivalentes e acionam exatamente o mesmo comportamento.

Se esta skill for carregada e a solicitação não contiver uma das frases, ignorar tudo o que segue e atender ao pedido normalmente. Não aplicar só porque o usuário pediu para revisar, melhorar ou reescrever, porque o documento é jurídico ou longo, porque linguagem simples parece conveniente, ou porque "visual law" ou "legal design" apareceu como referência sem comando.

## Finalidade

Melhorar compreensão, navegação e apresentação da peça. Visual Law é camada de comunicação. Não é autorização para mexer no mérito.

A skill não deve:

- reduzir a precisão jurídica;
- alterar a estratégia sem avisar;
- mudar o alcance de fundamentos, conclusões ou pedidos;
- transformar a peça em apresentação comercial;
- usar elementos visuais decorativos;
- infantilizar a comunicação institucional;
- deixar a peça maior do que era.

Aplicar três camadas, nesta ordem (correspondem ao método 3E: Enxugar, Estruturar, Evidenciar):

1. **Linguagem simples** (enxugar): texto claro, direto, compreensível.
2. **Arquitetura da informação** (estruturar): conteúdo organizado pela necessidade de quem lê e decide.
3. **Visual Law** (evidenciar): recurso visual só onde reduz esforço de compreensão.

Por que as regras existem (sistemas 1 e 2, memória de trabalho, fluência, teoria SARA) e até onde a evidência vai: `references/fundamentos.md`. Ler quando precisar justificar uma escolha ao usuário. Não prometer aumento de procedência: o ganho demonstrado é de compreensão e de credibilidade percebida.

## Fronteiras com outras skills
Quem faz o quê entre `construir-peticao`, `revisor-senior`, `humanizador-portugues`, `jusmanizer`, `despacho-administrativo`, `redigir-parecer`, `construtor-de-apresentacoes` e `metacognitivo`: tabela em [references/fronteiras-com-outras-skills.md](references/fronteiras-com-outras-skills.md). Visual-law entra sempre depois da redação, como camada de comunicação, e não substitui a revisão de mérito.

Ordem recomendada quando combinadas: `construir-peticao` → `visual-law` → `revisor-senior`. Em despachos: `despacho-administrativo` → `visual-law`.

Se a solicitação misturar Visual Law com pedido de revisão de mérito ("use visual law e veja se a tese se sustenta"), aplicar visual-law e, ao final, indicar que a revisão de mérito cabe ao `revisor-senior` ou ao `metacognitivo`. Não fazer as duas coisas em silêncio.

## Modos de trabalho

### Revisão de peça pronta

1. Ler a peça inteira antes de mexer.
2. Identificar leitor, questão central, resultado pretendido e dados que merecem destaque (ver "Organização inicial").
3. Preservar fatos, fundamentos, provas, datas, valores, ressalvas, conclusões e pedidos.
4. Separar ajustes de comunicação de mudanças que possam afetar a estratégia.
5. Entregar conforme o pedido:
   - se o usuário disse "avalie", "analise", "o que melhoraria": entregar o diagnóstico rápido (seção seguinte), sem reescrever;
   - se colou a peça com "use visual law" e nada mais: aplicar e entregar a versão revisada, pronta para conferência;
   - se pediu as duas coisas: diagnóstico curto e versão revisada.
6. Fechar com a Nota de revisão (ver seção própria).

### Diagnóstico rápido (modo avaliação)

Teste dos 20 segundos, checklist em três grupos (estrutura e redação, ruído visual, design) e tabela de no máximo dez linhas ordenada por impacto, fechando com as três mudanças de maior ganho, sem reescrever a peça. Passo a passo completo em [references/diagnostico-rapido.md](references/diagnostico-rapido.md).

### Elaboração do zero

1. Identificar destinatário, tipo de documento e finalidade.
2. Identificar qual decisão, providência ou resposta se pretende obter.
3. Organizar fatos, documentos, normas, conclusões e encaminhamentos.
4. Redigir já com linguagem simples e hierarquia visual.
5. Marcar entre colchetes toda informação não fornecida: `[número do processo]`, `[prazo]`. Não preencher lacuna relevante por suposição.

Se a peça nova for **petição**, a redação cabe a `construir-peticao`; esta skill entra como camada final sobre o resultado. Se a peça for **parecer**, a redação cabe a `redigir-parecer`. Se for **despacho**, a redação cabe a `despacho-administrativo`. Ofícios e notas técnicas curtas podem ser redigidos diretamente aqui.

### Memorial Visual dos Fatos (anexo)

Terceiro modo: produzir o **Memorial Visual dos Fatos**, deck em PDF juntado como documento à petição, contendo apenas os fatos do processo em organização visual, com rastreabilidade de cada dado à sua fonte. Regras completas em `references/memorial-visual.md`. Só produzir quando o usuário pedir o memorial ou aceitar a oferta; a skill pode oferecê-lo quando o caso tiver cronologia extensa, muitos valores ou prova documental volumosa.

### Avaliação com leitores e inspeção (opcional)

Para texto dirigido ao cidadão, material de curso ou informação crítica (edital, formulário, convocação), a skill pode oferecer um roteiro de teste com 3 a 5 leitores do público-alvo (perguntas, grifo ou teste de Cloze) e a inspeção por duas pessoas. Regras em `references/linguagem-simples.md`, seção 8. Só montar o roteiro quando o usuário pedir ou aceitar a oferta. A skill não simula o resultado de teste com leitores.

## Formato de entrega

| Como a peça chegou | Como devolver |
|---|---|
| Arquivo .docx | .docx, preservando modelo, fonte e cabeçalho do original. Ler `/mnt/skills/public/docx/SKILL.md` e `references/tipografia.md` antes de gerar. |
| Texto colado ou PDF | Markdown no chat; ao final, oferecer .docx se o usuário quiser protocolar ou imprimir. |
| Pedido de elaboração do zero | Markdown; oferecer .docx. Petição do escritório em .docx parte de `assets/modelo-peticao-escritorio.docx` (editar o XML pelo fluxo de edição da skill docx), em vez de montar estilos do zero. |
| Memorial Visual dos Fatos | PDF (deck), conforme `references/memorial-visual.md`. |

Como cada recurso (síntese, sumário, etiqueta, caixas, tabelas, linha do tempo, fluxograma) se materializa em Markdown e em Word/PDF: tabela em [references/titulos-e-recursos-visuais.md](references/titulos-e-recursos-visuais.md). Não prometa um recurso que o meio não renderiza; em dúvida, use tabela ou lista.

## Preservação da substância jurídica

### Não alterar silenciosamente

Não retirar, reduzir ou modificar: fundamento jurídico, ressalva, condição, exceção, fato relevante, pedido, conclusão, referência documental, dado probatório, valor, data, prazo, atribuição de responsabilidade.

Reorganizar é permitido. Sumir é proibido. Se um trecho parecer redundante, conferir se ele carrega uma ressalva ou um efeito processual antes de cortar (por exemplo, "protesta provar por todos os meios", prequestionamento, reserva de direito).

Verbos que obrigam, permitem ou proíbem não se trocam entre si: "deve" impõe obrigação; "pode" confere faculdade ou atribuição; "não pode" proíbe ou restringe. "Poderá apresentar" não vira "apresente", e "deverá" não vira "recomenda-se". O mesmo vale para "requisito" × "solicito" e "determino" × "proponho".

Destaque em citação: se a camada visual puser negrito dentro de trecho citado, indicar ao final da citação que o destaque não é do original ("grifei", "destaquei" ou "grifo nosso"). Destaque que já estava no original recebe "grifo no original" quando houver risco de confusão. Sem essa indicação, o destaque altera a citação.

### Não aumentar o grau de certeza

Distinguir e manter distintos: alegação da parte, fato comprovado, informação constante de documento, inferência, ponto controvertido, conclusão proposta, decisão já tomada.

Não converter alegação em fato comprovado. Não apresentar como certa uma conclusão que ainda dependa de prova, de manifestação de outra unidade ou de decisão da autoridade competente. Tabelas e quadros tendem a "endurecer" o conteúdo; por isso, rotular as colunas com o status correto ("alegado pelo autor", "consta do documento", "comprovado às fls.").

### Mudanças com possível efeito jurídico

Sinalizar separadamente, na Nota de revisão, qualquer sugestão que possa implicar: reconhecimento de valor incontroverso, confissão, renúncia, preclusão, alteração ou reordenação de pedido, limitação de defesa, desistência, aceitação de responsabilidade, retirada de fundamento, redução do alcance de uma conclusão.

Só incorporar essas mudanças após autorização expressa do usuário.

Divergências internas do original (soma que não fecha, valor numérico diferente do valor por extenso, data inconsistente entre seções) são apontadas na Nota de revisão, nunca corrigidas por conta própria: escolher qual versão vale é decisão do autor da peça. O mesmo vale para termo impreciso ou frase ambígua: apontar as leituras possíveis na Nota de revisão, sem escolher uma.

## Organização inicial do conteúdo

Antes de reescrever, responder:

1. Quem lê e quem decide?
2. O que está sendo submetido à análise?
3. Qual é a questão central?
4. Qual resultado se pretende?
5. Quais fatos e documentos sustentam a conclusão?
6. Quais pontos permanecem controvertidos?
7. Quais riscos, limites ou condições precisam ficar expressos?
8. Quais dados merecem destaque visual (datas, valores, prazos, responsáveis, unidades, documentos, etapas, requisitos, pedidos, providências)?

Perfis de leitor por tipo de peça (despacho, petição, parecer, ofício, texto ao cidadão) e o que cada um precisa ver na primeira tela: [references/regras-de-redacao-simples.md](references/regras-de-redacao-simples.md).

## Regras de redação e de forma (resumo)

O texto integral destas regras foi para references/. Leia o arquivo indicado antes de aplicar a camada correspondente.

- **Linguagem simples** — simplificação lexical e sintática, nunca de conteúdo: uma ideia por frase (15 a 20 palavras; acima de 40, dividir), ordem direta, voz ativa, regra antes da exceção, frases afirmativas, nominalizações desfeitas, um conceito com um só nome, siglas por extenso na primeira vez, fórmulas burocráticas e latinismos de erudição trocados, termos técnicos mantidos e explicados, parágrafos curtos por tipo de peça. Linguagem inclusiva com parcimônia, sem presumir gênero pelo nome. → [references/regras-de-redacao-simples.md](references/regras-de-redacao-simples.md)
- **Títulos e recursos visuais** — títulos que antecipam conteúdo, critério SARA, até três níveis; recurso visual só quando reduz esforço (teste: removido, o leitor perde algo?); marginália, prints de prova, não decorar, rótulo e fonte em tabelas, não duplicar, a versão revisada não fica maior que a original. → [references/titulos-e-recursos-visuais.md](references/titulos-e-recursos-visuais.md)
- **Padrão visual e acessibilidade** — preservar o padrão institucional, uma serifada e no máximo uma sem serifa, negrito como único destaque, escala de cinza em peça protocolada, nada transmitido só por cor; padrões do TCE-ES/ECP, do texto ao cidadão em tela e do escritório (Sitka Text + Segoe UI). → [references/padrao-visual-por-origem.md](references/padrao-visual-por-origem.md) e `references/tipografia.md`
- **Numeração e redação oficial** — numerar só o que ajuda a citar, algarismos arábicos, até três níveis; em ato administrativo, datas, tratamento, fecho e assinatura no padrão. → [references/numeracao-e-convencoes-oficiais.md](references/numeracao-e-convencoes-oficiais.md)

## Nota de revisão (obrigatória)

Toda entrega termina com uma nota fora da peça, neste formato:

```
NOTA DE REVISÃO (não integra a peça)

1. Ajustes de comunicação aplicados
   [lista curta: síntese, títulos, tabelas, fórmulas substituídas, numeração, tipografia]

2. Sugestões com possível efeito jurídico, NÃO aplicadas, aguardando autorização
   [cada uma com: o que mudaria, por que, qual o risco] ou "nenhuma"

3. Divergências e imprecisões encontradas no original, NÃO corrigidas
   [soma que não fecha, número × extenso, datas inconsistentes, termo impreciso ou frase ambígua com as leituras possíveis] ou "nenhuma"

4. Lacunas marcadas no texto
   [campos entre colchetes que o usuário precisa preencher; gênero ou hierarquia a confirmar] ou "nenhuma"

5. Índices de leiturabilidade antes → depois (SÓ quando o usuário pedir)
   [Flesch-PT, média de palavras por frase, frase mais longa, TTR; ver references/linguagem-simples.md]
```

O item 5 só entra quando o usuário pedir os índices; sem pedido, a nota termina no item 4.

Sem essa nota a entrega fica incompleta: é ela que permite ao usuário conferir que nada mudou por baixo.

## Checklist antes de entregar

1. A primeira página responde: o que é, o que se pede, o que decidir?
2. Cada recurso visual reduz esforço? Removido, o leitor perde algo?
3. Conferido item a item contra o original: nenhum fundamento, pedido, valor, data, prazo, ressalva, condição ou referência documental mudou ou sumiu?
4. O grau de certeza é o mesmo do original? Alegação continua alegação?
5. Ressalvas, condições e exceções estão junto da conclusão, não escondidas antes? Nas frases, a regra vem antes da exceção?
6. Valores conferidos: número × extenso batem? Somas fecham? Divergência apontada na Nota de revisão, não corrigida?
7. A peça não ficou maior que a original?
8. Funciona em preto e branco?
9. Tipografia conferida: hifenização ativada no texto justificado e desligada nos títulos? Kerning ligado? Entrelinha 1,15 a 1,25? Recuo de primeira linha ou espaço entre parágrafos, nunca os dois? Nenhuma ementa ou bloco longo em caixa alta? Nenhum sublinhado? Negrito e itálico nunca juntos? Cor conforme a política?
10. Prints com recorte, destaque, legenda com fonte e descrição textual?
11. Numeração só onde ajuda a citar, em algarismos arábicos? Títulos passam no critério SARA, em até três níveis? Peça longa com sumário?
12. Frases na ordem direta, com sujeito e verbo no início? Nenhuma frase acima de 40 palavras sem motivo?
13. Cada conceito tem um único nome na peça inteira? Pronomes e "o mesmo / referido / supracitado" trocados pelo substantivo?
14. Siglas por extenso na primeira ocorrência e sem "sopa de letrinhas"? Latinismos de erudição cortados e termos técnicos explicados na primeira vez?
15. Negações acumuladas desfeitas? Nominalizações desfeitas? Nenhum verbo técnico trocado (opor, impetrar, interpor)?
16. Nota de revisão presente e completa? Índices só se pedidos?
17. Verbos de comando intactos (deve, pode, não pode, requisito, solicito, determino, proponho)? Destaque inserido em citação marcado com "grifei"?
18. Um só tipo de destaque na peça? Tabelas de dados com fonte e, quando for o caso, título numerado? Listas na ordem certa (importância, alfabética, data ou cronológica)?
19. Em ato administrativo: numeração de parágrafos preservada e remissões conferidas? Datas no padrão? Tratamento uniforme e fecho correto? Assinatura acompanhada de texto na última página?
20. Flexão de gênero só onde o gênero é conhecido? Termo genérico mantido na peça inteira? Responsável ainda nomeado nos encaminhamentos?
21. O primeiro parágrafo entra no assunto? Nenhum parágrafo de uma frase só sem motivo? Termos imprecisos apontados na Nota?
22. Texto ao cidadão em tela no padrão próprio (à esquerda, sem serifa, linha curta)?
23. Completude: a peça responde a tudo o que o leitor pode perguntar? (lista de 13 perguntas em `references/redacao-oficial.md`; o que faltar vai para a Nota, não para o texto)

## Referências por tipo de peça: o que ler e quando

| Arquivo | Conteúdo | Leia quando |
|---|---|---|
| [references/fronteiras-com-outras-skills.md](references/fronteiras-com-outras-skills.md) | quem faz o quê entre as skills vizinhas | o pedido tocar outra skill |
| [references/regras-de-redacao-simples.md](references/regras-de-redacao-simples.md) | perfis de leitor, linguagem simples, linguagem inclusiva | em toda revisão ou elaboração |
| [references/titulos-e-recursos-visuais.md](references/titulos-e-recursos-visuais.md) | títulos, SARA, recursos visuais, materialização por meio | ao montar a camada visual |
| [references/padrao-visual-por-origem.md](references/padrao-visual-por-origem.md) | padrão visual, tabelas, acessibilidade, padrões TCE-ES/ECP, cidadão em tela e escritório | a entrega for .docx ou PDF |
| [references/numeracao-e-convencoes-oficiais.md](references/numeracao-e-convencoes-oficiais.md) | numeração; datas, tratamento, fecho, assinatura | ao numerar e em ato administrativo |
| [references/diagnostico-rapido.md](references/diagnostico-rapido.md) | teste dos 20 segundos e checklist de avaliação | o pedido for só avaliar |
| [references/fundamentos.md](references/fundamentos.md) | base científica e limites da evidência | precisar justificar uma escolha ou explicar Legal Design |
| [references/linguagem-simples.md](references/linguagem-simples.md) | métricas, Flesch-PT, índices, CorPop, teste com leitores (seção 8) | leitor leigo, pedido de índices ou justificativa da simplificação |
| [references/linguagem-inclusiva.md](references/linguagem-inclusiva.md) | flexão de cargos, formas duplas, termos genéricos | a peça nomear pessoas por cargo ou se dirigir a grupo |
| [references/redacao-oficial.md](references/redacao-oficial.md) | Parte 2 do Manual do STJ como padrão supletivo; checklist de completude | a peça for ato administrativo |
| [references/tipografia.md](references/tipografia.md) | regras completas de tipografia e cor | a entrega for .docx ou PDF e em toda peça do escritório |
| [references/despacho.md](references/despacho.md) | o que a camada visual acrescenta a um despacho | o documento for despacho |
| [references/peticao.md](references/peticao.md) | petições em contexto adversarial; modelos de quadros | o documento for petição |
| [references/parecer-nota-tecnica.md](references/parecer-nota-tecnica.md) | parecer, nota técnica, informação | o documento for um desses |
| [references/oficio.md](references/oficio.md) | ofícios, comunicações externas, memorandos | o documento for um desses |
| [references/memorial-visual.md](references/memorial-visual.md) | estrutura do deck, rastreabilidade, fraseologia de juntada | for produzir o Memorial Visual dos Fatos |
| [references/exemplos.md](references/exemplos.md) | despacho completo antes e depois, com nota de revisão | precisar calibrar o resultado esperado |
| [assets/modelo-peticao-escritorio.docx](assets/modelo-peticao-escritorio.docx) | modelo-base de petição do escritório, com estilos e blocos configurados | for gerar petição do escritório em .docx |
