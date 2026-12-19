# Petições

Cobre: petição inicial, contestação, réplica, recursos, embargos, manifestações incidentais.

Nesta skill, a petição já existe (redigida pelo advogado ou por `construir-peticao`). Visual-law organiza a apresentação. Não redige do zero, não escolhe tese, não reordena pedidos.

Em peças do escritório, aplicar também `references/tipografia.md` (Sitka Text + Segoe UI, versalete, hifenização, kerning, acabamento de tabelas). Petição criada do zero em .docx parte de `assets/modelo-peticao-escritorio.docx`.

## Leitor

Juiz ou assessor, lendo em tela (PJe, e-Proc, Projudi), com dezenas de peças por dia, muitas vezes apoiado por resumo automatizado. Em até uma tela ele precisa saber:

- quem pede e contra quem;
- o que pede;
- por quê, em uma frase;
- qual o valor;
- se há urgência a decidir agora.

Peça que exige rolar três telas para descobrir o pedido perde o leitor.

## O que não muda em contexto adversarial

Além das regras gerais de preservação, em petições:

- ordem e conteúdo dos pedidos (principal, subsidiário, alternativo, sucessivo);
- valor da causa;
- endereçamento, qualificação, fecho, data, assinatura, número da OAB;
- requerimentos de prova, "protesta provar por todos os meios", reserva de direito, prequestionamento, pedido de gratuidade, opção por audiência de conciliação;
- escolhas estilísticas estratégicas do advogado (bloco de preliminar documental antes do mérito, escada de pedidos, números memoráveis do laudo): reorganizar a apresentação sem desfazer a arquitetura;
- tom adversarial: nenhum quadro comparativo pode admitir fato controvertido. Em contestação, cada linha de "alegação × resposta" é refutação, nunca concordância parcial não autorizada.

Se a organização visual sugerir mover um pedido, fundir dois fundamentos ou cortar um "protesta", isso vai para a Nota de revisão como sugestão com possível efeito jurídico. Não aplicar.

## Estrutura preferencial

### Cabeçalho

Endereçamento, número do processo, partes. Sem numeração. Sem alteração. Nomes das partes na qualificação em versalete (peças do escritório).

Opcionalmente, antes ou logo após a qualificação, uma faixa de metadados em tabela de uma linha, quando a peça tiver atributo que o juízo precisa ver antes de tudo:

| Ação | Prioridade | Tutela de urgência |
|---|---|---|
| Indenizatória | Idoso 80+ | Requerida |

Usar só as colunas que existirem no caso (prioridade legal, tutela, segredo de justiça, prevenção). Sem atributo especial, dispensar a faixa.

Alternativa à faixa: **etiqueta de margem**, quadro pequeno na margem esquerda, à altura do endereçamento, com até três atributos ("PRIORIDADE · IDOSO", "TUTELA DE URGÊNCIA", "JUSTIÇA GRATUITA"). Ocupa menos altura e não empurra a qualificação para baixo. Regras de forma em `references/tipografia.md`. Usar a faixa ou a etiqueta, nunca as duas; o atributo aparece também no corpo.

### Síntese (primeira página)

Até oito linhas, ou quadro curto, logo após a qualificação. Duas formas equivalentes; escolher uma:

**Forma 1 — quadro de elementos:**

| Elemento | Conteúdo |
|---|---|
| Quem | [autor] contra [réu] |
| O que pede | [pedido principal em uma frase] |
| Por quê | [causa de pedir em uma frase] |
| Valor | R$ [x] |
| Urgência | [tutela de urgência pedida? sim/não, e o que] |

**Forma 2 — quadro-resumo em prosa mínima**, uma célula com rótulo lateral:

| | |
|---|---|
| **Resumo** | [3 a 5 linhas: o fato central, a falha do réu, o que se pede. Sem adjetivo, sem tese.] |
| **Tutela de urgência** | [o que se pede liminarmente, uma frase] |
| **Valor da causa** | R$ [x] |

**Forma 3 — três perguntas**, em tabela de três colunas, seguida de uma linha com valor e urgência:

| O que originou a demanda | Qual o fundamento jurídico | O que se pede |
|---|---|---|
| [o fato central, até 30 palavras] | [a norma ou a tese central, em uma frase] | [o pedido principal, em uma frase] |

Valor da causa: R$ [x] · Tutela de urgência: [requerida / não requerida]

É a forma mais rápida de escanear. Usar quando cada resposta couber em até 30 palavras; se alguma coluna pedir mais, usar a Forma 1.

Adaptação por peça, em qualquer das três formas:

- contestação: "o que o autor alega × por que não procede × o que a defesa pede";
- recurso: "o que a decisão disse × onde errou × o que se pede";
- réplica: "o que a defesa sustenta × por que não se sustenta × o que se mantém".

A síntese substitui o parágrafo introdutório narrativo. Não coexistir com ele.

### Sumário

Petição com 10 páginas ou mais, ou com mais de cinco seções de nível 1, leva sumário automático logo após a síntese: níveis 1 e 2, com hiperlinks, mesma numeração arábica dos títulos. O PDF protocolado sai com marcadores gerados pelos títulos, para que o juiz navegue pela peça no PJe. Peça curta não leva sumário. Forma em `references/tipografia.md`.

### Tutela de urgência

Se houver, aparece logo após a síntese, em bloco próprio. Os dois requisitos ganham quadro de duas linhas, com o rótulo na primeira coluna:

| | |
|---|---|
| **Probabilidade do direito** | [os elementos concretos que a demonstram, com referência documental] |
| **Perigo da demora** | [o dano concreto da espera, com referência documental] |

O quadro torna os requisitos impossíveis de ignorar; o conteúdo de cada célula vem do original, sem reforço adjetivo. Não enterrar a tutela no meio dos fundamentos.

### Fatos

- Numerados, em ordem cronológica.
- Cada fato aponta o documento que o comprova: (Doc. 3), (fls. 45).
- Quando as datas decidem (prescrição, prazo, mora, cadeia de eventos), usar linha do tempo em tabela:

| Data | Evento | Documento |
|---|---|---|
| 12/03/2024 | Contratação | Doc. 1 |
| 05/07/2024 | Primeira cobrança indevida | Doc. 4 |
| 20/08/2024 | Negativação | Doc. 6 |

  Em .docx, a linha do tempo pode ganhar a versão gráfica (seta com marcadores, rótulos alternados) de `references/tipografia.md`, mantendo a tabela ou os fatos numerados como equivalente textual.

- Rotular o status: fatos incontroversos, fatos alegados, fatos comprovados por documento. Não misturar.
- Parágrafos de até 6 linhas na página; acima de 8, dividir por fato (critério em `references/linguagem-simples.md`).
- Print de prova: recortado, com destaque, legenda com fonte ("Figura 1 — Tela do aplicativo com a cobrança de 05/07/2024 (Doc. 4, fl. 2)") e uma linha de descrição no corpo. O texto não contorna o print em parágrafo justificado estreito: a imagem fica em linha própria.

**Dados da operação** (ações bancárias, consignado, contratos): concentrar os números do contrato controvertido em uma tabela única, no início dos fatos, em vez de espalhá-los pela narrativa:

| Contrato | Início dos descontos | Valor total | Parcela | Quantidade |
|---|---|---|---|---|
| [n.] | [mm/aaaa] | R$ [x] | R$ [y] | [n] |

Adaptar as colunas ao caso (benefício, NB, DER e motivo do indeferimento em previdenciário; cláusula, vigência e multa em contratual).

### Provas

Com mais de cinco documentos, tabela documento × fato que comprova. Ajuda o juiz e a IA judicial a localizar a prova sem reler os fatos.

| Doc. | O que é | O que comprova |
|---|---|---|
| 1 | Contrato de [x] | Existência da relação e cláusula [y] |
| 4 | Fatura de julho/2024 | Cobrança do valor de R$ [z] |

Quando a prova for visual (assinatura divergente, tela, mensagem), aplicar as regras de prints da SKILL.md: recorte, destaque, legenda com fonte, descrição textual.

### Fundamentos

- Título tradicional em caixa alta + subtítulo informativo, numerados em algarismos arábicos (seção "3. DO DIREITO", fundamento "3.1"):

  **3.1 DA INEXIGIBILIDADE DO DÉBITO**
  *A cobrança não corresponde a nenhum serviço contratado*

- Cada título passa no critério SARA da SKILL.md; o que falha em Relevância ganha o subtítulo informativo.

- Um argumento por bloco. Regra, fato, incidência, consequência.
- Jurisprudência: identificação completa (tribunal, órgão, número, relator, data) e a ratio em uma ou duas frases. Sem colagem de ementas longas. O adversário confere; o juiz não lê ementas de vinte linhas. Ementa transcrita nunca fica em caixa alta (converter, com registro na Nota de revisão).
- **Uma ementa forte e selecionada, não cinco medianas.** Um julgado por fundamento em destaque; os demais, se necessários, em referência de uma linha (tribunal, classe, número, relator, data).
- Julgado decisivo pode ir em **bloco de duas colunas**, sem bordas, com sombreamento leve na coluna esquerda:

| Coluna esquerda (cerca de 30% da largura) | Coluna direita |
|---|---|
| Identificação curta em Segoe UI ("TJES · Apelação Cível · 2025") e a ratio em uma ou duas frases, na fonte de título | Trecho da ementa que decide a questão, em caixa normal, em Sitka Text 1 pt abaixo do corpo, seguido da identificação completa entre parênteses |

  O bloco se lê da esquerda para a direita: primeiro o que o tribunal decidiu, depois a prova disso. É a única tabela usada como layout admitida na peça. Um bloco por fundamento, no máximo.
- Julgado ou súmula sem bloco próprio pode receber caixa lateral de identificação ("STJ · Súmula 479"), nas condições da SKILL.md: conteúdo redundante com o corpo, uma por página. Bloco e caixa lateral não se somam para o mesmo julgado.
- Quadro regra × efeito quando a norma tiver consequência prática que o juiz precisa enxergar de imediato (ex.: CDC art. 42, parágrafo único: cobrança indevida → devolução em dobro).

### Valores

Tabela com origem de cada número. Memória de cálculo em anexo, referenciada.

| Parcela | Valor | Base |
|---|---|---|
| Restituição em dobro | R$ [x] | CDC art. 42, p. único; cálculo Doc. 9 |
| Dano moral | R$ [y] | Parâmetro do TJ[UF], [precedente] |
| Total | R$ [z] | |

**Repetição do indébito**: quando o pedido envolver devolução em dobro, a planilha mostra as três colunas — competência, valor descontado, valor em dobro — e fecha com linha de total em negrito:

| Competência | Desconto | Em dobro |
|---|---|---|
| 03/2024 | R$ 396,00 | R$ 792,00 |
| ... | ... | ... |
| **Total** | **R$ [x]** | **R$ [2x]** |

Não alterar valor. Se a soma não fechar, ou se o valor por extenso divergir do numérico, apontar na Nota de revisão, não corrigir.

### Pedidos

- Numerados, com a escada visível: principal, subsidiário, alternativo. A natureza do pedido fica nomeada no próprio item ("Pedido subsidiário, se rejeitado o item 1:").
- Forma: numerais destacados (Segoe UI 14 a 16 pt) à esquerda e filete fino cinza entre os itens. Implementar com a numeração automática do Word, com fonte própria do número, não com tabela.
- Requerimentos processuais (citação, provas, gratuidade, honorários, opção pela audiência de conciliação) separados dos pedidos de mérito, em bloco próprio, com letras (a, b, c) e sem numeral destacado.
- Um pedido por item. Não fundir.
- Manter a ordem original.

### Memorial Visual dos Fatos

Em caso com cronologia extensa, muitos valores ou prova volumosa, oferecer o Memorial Visual dos Fatos como anexo (`references/memorial-visual.md`), com a fraseologia de juntada no corpo da peça. Nunca produzir sem aceite do usuário.

## Por tipo de peça

### Petição inicial

Síntese vira "resumo da demanda". Tutela de urgência antes dos fatos, se pedida. Pedidos ao final, em escada.

### Contestação

Preliminares antes do mérito, cada uma com subtítulo informativo. Quadro "alegação do autor × resposta" só quando cada linha for refutação. Documentos do autor atacados em bloco próprio ("Os documentos do autor não provam o que ele afirma"). Pedidos na ordem do original (extinção, improcedência, subsidiários).

### Réplica

Tabela "tese da defesa × por que não se sustenta", uma linha por tese. Não repetir a inicial; remeter a ela.

### Recurso

Admissibilidade em quadro no início: tempestividade (data da intimação, prazo, data do protocolo), preparo (guia, Doc.), cabimento, dialeticidade. A tempestividade é o caso típico da linha do tempo gráfica (sentença → intimação → protocolo). Depois, "o que a decisão disse × onde errou", um bloco por capítulo impugnado. Pedido de reforma ou anulação em uma frase. Prequestionamento explícito e intocado.

### Embargos de declaração

Uma página, se possível: qual o vício (omissão, contradição, obscuridade, erro material), onde está (trecho da decisão), o que se pede. Sem rediscutir o mérito.

### Manifestações incidentais

O que se pede, por quê, prazo. Uma página quando possível. Sem síntese separada se a peça inteira já é a síntese.

## Cuidados de forma

- Sem cores em petições: PJe e impressão em preto e branco. Sombreamento cinza claro em cabeçalho e total de tabela é o teto; cinza escuro em rodapé, filetes e etiqueta de margem. Hierarquia por negrito, versalete, caixa alta pontual e estrutura. Política completa de cor em `references/tipografia.md`.
- Grifo colorido dentro do texto corrido (frase em negrito vermelho, termo em laranja) não se usa, nem em petição nem em documento extrajudicial.
- Tabelas na largura da página, sem células mescladas, com o acabamento de `references/tipografia.md` (bordas mínimas, sombreamento sutil).
- Fluxograma raramente cabe em petição; preferir linha do tempo em tabela ou na versão gráfica.
- Compatibilidade com leitura automatizada: títulos claros, parágrafos numerados, pedidos identificáveis, sem texto em imagem (prints de prova sempre com descrição textual).
- Termos com efeito processual permanecem: prescrição, decadência, litispendência, preclusão, coisa julgada, tutela de urgência. Explicar, se preciso, sem substituir.
- Contagem de páginas: a versão revisada não pode ficar maior que a original. Se a síntese e as tabelas somarem, cortar narrativa duplicada, nunca fundamento.
