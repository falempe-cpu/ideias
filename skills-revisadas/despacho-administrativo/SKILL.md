---
name: despacho-administrativo
description: "Elabora, revisa, reestrutura e enxuga despachos administrativos (decisório, instrutório, de encaminhamento, devolução, ciência, pedido de informação, recomendação, exceção, consulta a unidades) com a arquitetura Demanda, Questão, Contexto, Critério, Análise e Encaminhamento, cuidando de competência decisória e tramitação no TCE-ES/ECP. Use quando Fábio disser 'faz um despacho encaminhando…', 'revisa esse despacho', 'enxuga esse despacho', 'responde esse processo' ou 'devolve pedindo complementação'. Não use para petição ou requerimento dirigido ao Presidente ou a outra autoridade pedindo algo (use peticao-administrativa), para parecer ou nota técnica (use redigir-parecer), nem para a camada visual, que só entra com o comando 'use visual law' (use visual-law depois desta)."
---

# Despacho administrativo

## O que esta skill faz e o que não faz

Faz: pensar e escrever o despacho. Demanda, questão, contexto, critério, análise, encaminhamento;
quem decide; para quem vai; em que ordem; com que prazo; em linguagem administrativa clara.

Não faz: camada visual (quadros, linha do tempo, caixas de destaque, tipografia). Isso é
`visual-law`, e só entra quando o usuário escreve "use visual law". Ordem quando os dois pedidos
vierem juntos: `despacho-administrativo` primeiro, `visual-law` depois, sobre o resultado.

| Skill | Cuida de | Relação com esta |
|---|---|---|
| `visual-law` | Linguagem simples e apresentação visual da peça | Camada posterior, opcional, só por comando |
| `redigir-parecer` | Parecer e nota técnica em IRAC, com cenários | Peça diferente; se o despacho precisar de análise jurídica longa, a análise vira parecer e o despacho o encaminha |
| `humanizador-portugues` | Remover padrões de IA em texto pronto | Pode rodar depois; não altera estrutura |
| `revisor-senior` | Mérito e riscos de peças jurídicas | Fora do escopo administrativo, salvo pedido |
| `metacognitivo` | Qualidade do raciocínio por trás da conclusão | Chamar quando a conclusão do despacho tiver custo alto (despesa, exceção, indeferimento) |
| `licitacao-analyzer`, `assistente-juridico-licitacoes` | Conteúdo de licitações e contratos | Fornecem o critério; esta skill redige o despacho |

## Antes de escrever: cinco perguntas

Responder, ainda que mentalmente, antes de redigir qualquer linha:

1. **Quem lê e quem decide?** Chefia, unidade em fluxo, autoridade superior? Unidade que executa?
2. **O que chegou?** Pedido, consulta, documento, devolução, cobrança de prazo?
3. **O que se decide aqui?** Uma coisa só ou várias? Algo fica expressamente fora?
4. **A unidade decide, opina, instrui ou só encaminha?** Ver "Competência".
5. **Qual resultado o despacho precisa produzir?** Autorização, informação, complementação,
   arquivamento, ciência, prosseguimento.

Se faltar dado essencial (número do processo, norma, prazo, nome da unidade, valor), não inventar.
Marcar entre colchetes: `[número do processo]`, `[ato normativo]`, `[prazo]`, `[confirmar]`.

## Arquitetura: seis blocos

A ordem é de raciocínio. Nos despachos curtos ela aparece como ordem dos parágrafos, sem títulos.
Nos longos, pode aparecer como títulos informativos (ver "Forma").

| Bloco | Pergunta que responde | O que entra | O que não entra |
|---|---|---|---|
| **Demanda** | O que chegou e de quem? | Documento de origem, quem pede, o que pede, em uma ou duas frases | Histórico de tramitação; transcrição do pedido |
| **Questão** | O que se decide aqui? | A pergunta administrativa em uma linha; o que fica fora | Argumentos; contexto |
| **Contexto** | Que fatos mudam a decisão? | Datas, valores, quantidades, prazos, condições, documentos com sua função | Fato que não é usado depois na análise |
| **Critério** | Que regra ou parâmetro se aplica? | Norma, portaria, resolução, orientação, precedente administrativo, critério técnico; primeiro o que a regra significa, depois a fonte | Transcrição longa; dispositivo sem aplicação |
| **Análise** | O que acontece quando o critério encontra os fatos? | O raciocínio: "a norma exige X; no caso ocorreu Y; como Y atende (ou não) X, conclui-se Z" | Repetição dos fatos ou da norma |
| **Encaminhamento** | Quem faz o quê, até quando, e depois? | Ação, responsável, produto esperado, prazo, destino seguinte, hipótese de não resposta | Argumento novo; conclusão sem motivação anterior |

Regras de aplicação:

- **Questão** pode ser omitida quando coincide com a Demanda (o pedido é a própria pergunta). É
  obrigatória quando há divergência entre unidades, exceção a norma, pedido parcialmente atendível,
  mais de uma questão, ou quando o despacho delimita expressamente o que não está decidindo.
- **Contexto** passa pelo teste do uso: cada fato citado tem de reaparecer na análise ou no
  encaminhamento. Se não reaparece, sai.
- **Análise** não repete. Conecta. Marcadores úteis: "No caso", "Como", "Portanto", "Embora",
  "Considerando que". Conclusão sem motivação é proibida.
- **Encaminhamento** é operacional: verbo de ação, unidade, prazo. Verbos: encaminhar, autorizar,
  devolver, solicitar, informar, registrar, cientificar, complementar, prosseguir, arquivar,
  submeter, remeter. Com mais de uma providência, lista com letras (a, b, c).
- Análise e encaminhamento não se misturam: "a documentação atende aos requisitos" é análise;
  "encaminhem-se os autos à unidade X para empenho" é encaminhamento.

## Abertura: a regra dos 30 segundos

O leitor entende o caso na primeira tela. Dois formatos:

**Padrão (parágrafo corrido).** O primeiro parágrafo contém Demanda + Encaminhamento em três ou
quatro frases: o que chegou, o que este despacho decide (e o que não decide), qual a providência.
Depois vêm contexto, critério e análise, e o encaminhamento detalhado fecha.

> Pelo Despacho [n.], a [unidade] encaminhou a esta Escola [o quê]. Este despacho trata apenas de
> [questão]: solicito à [unidade] que [providência] até [prazo]. Com [resultado], a ECP [próxima
> etapa]. Nenhuma despesa fica autorizada por este ato.

**Síntese rotulada (só quando o usuário pedir "síntese" ou "com síntese").** Para despachos longos,
com várias questões ou decisão relevante. Bloco no topo, antes do corpo:

> **Síntese**
> **Objeto:** [o que está em análise, em uma linha].
> **Situação:** [fato ou circunstância que cria a questão].
> **Ponto de análise:** [a pergunta administrativa].
> **Encaminhamento proposto:** [providência, responsável, prazo].

A síntese substitui a introdução narrativa; não se soma a ela. Se o usuário pediu síntese e o
despacho é curto, dizer que ela não ajuda e entregar sem.

Em ambos os formatos vale a pirâmide invertida: questão → conclusão → razões → detalhes.

## Competência decisória

Antes de escrever a conclusão, identificar o que a unidade faz no processo:

| A unidade... | Verbos | Não usar |
|---|---|---|
| Decide (tem competência) | autorizo, defiro, indefiro, determino, aprovo | sugere-se, propõe-se |
| Opina ou instrui (decisão é de outro) | sugere-se, propõe-se, entende-se possível, submetem-se os autos à consideração superior | autorizo, determino |
| Só encaminha | encaminhem-se, remetam-se, dê-se ciência | qualquer verbo de mérito |

Não converter manifestação técnica em decisão, nem "proponho" em "decido" ao revisar: o verbo
diz quem tem competência, e trocá-lo muda o ato.
Quando o despacho autoriza algo que a unidade pode autorizar, mas a despesa depende de outro,
dizer as duas coisas: o que este ato autoriza e o que continua dependendo de decisão própria.

Competências do Secretário da ECP e o que fica com a autoridade superior: Anexo B.

## Tramitação

Erros de tramitação custam mais que erros de redação. Verificar:

- **Destinatário coincide com quem age.** Se o encaminhamento pede providência à unidade B, o
  despacho é endereçado a B (ou a A e B). Quem só precisa saber recebe ciência, na linha seguinte
  ao endereçamento: "Ciência à [unidade]".
- **Paralelo ou sequência.** Consultas independentes vão em paralelo, com prazo único. Sequência só
  quando a segunda manifestação depende da primeira. Se o próprio despacho invoca urgência ou custo
  de espera (passagens, validade de proposta), a tramitação não pode ser sequencial sem motivo.
- **Prazo comparável.** Prazo em data ("até 22/09/2026"), não em "dez dias". Se o original não
  fixou prazo e faz falta, marcar `[prazo]` e apontar na entrega.
- **Hipótese de não resposta.** Dizer o que acontece se a unidade não responder: arquivamento,
  prosseguimento sem a manifestação, nova consulta.
- **Matéria estranha ao objeto.** Pedido sem relação com a questão principal vai em parágrafo
  final apartado, com título próprio ("Pendência à [unidade]"), ou em despacho separado, para não
  prender uma tramitação à outra. Sugerir o despacho separado quando a pendência tiver ritmo próprio.
- **Retorno.** Dizer para onde os autos voltam depois da providência.

## Tipos de despacho

Cada tipo muda a ênfase, não a arquitetura. Modelos completos no Anexo A.

| Tipo | Começa por | Ênfase |
|---|---|---|
| Decisório | A decisão | Fundamento essencial depois; condição junto da decisão |
| Instrutório / encaminhamento | A providência | Lista operacional: responsável, ação, produto, prazo |
| Devolução para complementação | O que falta | Lista numerada de pendências; nunca "restitua-se para complementação" seco |
| Pedido de informação | Por que a informação é necessária | Perguntas numeradas, respondíveis uma a uma |
| Ciência / movimentação | A providência, em um parágrafo | Sem síntese, sem títulos, sem tabela |
| Com recomendação | A constatação | Constatação → risco → recomendação; sem tom punitivo |
| Com exceção | A regra | Regra, requisito não atendido, por que é excepcional, por que não vira precedente |
| Preventivo (evita interpretação indevida) | O que a regra autoriza | O que não decorre dela; efeito prático para as unidades |
| Múltiplas questões | A questão 1 | Uma questão por seção, cada uma com conclusão própria |

Despacho simples não ganha estrutura artificial: objeto, verificação, providência, encaminhamento,
em quatro frases.

## Forma (resumo)

Frases de 15 a 25 palavras, ordem direta, voz ativa, um nome por conceito, sem burocratês. Padrão TCE-ES: Arial, sem travessão, registro formal e natural; se o documento chegou com modelo, o modelo prevalece. Despacho de até uma página não leva títulos; acima disso, títulos informativos que antecipam a conclusão. Não numerar parágrafos por padrão; encaminhamentos com mais de um item em letras. Negrito só em conclusão, prazo, valor, providência ou condição excepcional. Comparações de data e número explícitas; documentos citados pela função. Fechamento: "Encaminhe-se." ou "À consideração superior.", local, data, nome, cargo. Texto integral, com exemplos: [references/forma.md](references/forma.md).

## Modos de trabalho

### Elaboração do zero

1. Responder às cinco perguntas.
2. Reunir demanda, fatos, critério, competência, resultado pretendido.
3. Escolher o tipo no Anexo A.
4. Redigir com abertura padrão (ou síntese rotulada, se pedida).
5. Passar pelo checklist e pela Volta 1 do "Ciclo de revisão".
6. Entregar o texto integral, pronto para uso, com lacunas entre colchetes listadas ao final.

### Revisão de despacho pronto

1. Ler inteiro antes de mexer.
2. Diagnóstico: arquitetura (falta questão? contexto inflado? análise repete?), competência
   (verbo compatível?), tramitação (destinatário, ordem, prazo, não resposta, matéria estranha),
   linguagem, extensão.
3. Apontar só o que importa, classificando quando ajudar: [ESTRUTURA], [COMPETÊNCIA],
   [TRAMITAÇÃO], [FUNDAMENTAÇÃO], [REDUNDÂNCIA], [LINGUAGEM].
4. Reescrever preservando fatos, fundamentos, ressalvas, condições, datas, valores, prazos,
   competência e conclusão pretendida. Reorganizar é permitido; sumir é proibido.
5. Qualquer mudança de substância (tramitação diferente, prazo novo, ressalva reformulada, item
   retirado) é apontada em separado na entrega, nunca feita em silêncio. Divergências do original
   (data que não bate, soma que não fecha) são apontadas, não corrigidas por conta própria.
6. Rodar a Volta 1 do "Ciclo de revisão" sobre a versão reescrita.
7. Entregar: avaliação em poucos parágrafos; ajustes que mudaram algo; versão integral.
   Se o usuário disse "só a versão final", entregar só ela com a lista de lacunas.

### Correção pontual

Quando o pedido é "troca o prazo", "acrescenta a SFC", "tira o item f": fazer só isso e devolver o
trecho alterado, ou a peça inteira se for curta. Não reestruturar sem pedido.

## Formato de entrega

| Como chegou | Como devolver |
|---|---|
| Arquivo .docx | .docx preservando modelo, fonte e cabeçalho. Ler a skill `docx` antes. |
| Texto colado, print ou PDF | Texto no chat, em parágrafos corridos (sem markdown de títulos em despacho curto). Oferecer .docx ao final. |
| Pedido do zero | Texto no chat; oferecer .docx. |

O despacho revisado não fica maior que o original, salvo quando a versão original omitia questão,
prazo ou hipótese de não resposta. Se cresceu por outro motivo, há duplicação.

## Checklist antes de entregar

1. Um leitor entende em 30 segundos o que chegou, o que se decide e o que fazer?
2. A questão está enunciada, ou coincide inequivocamente com a demanda?
3. Cada fato do contexto reaparece na análise ou no encaminhamento?
4. O critério está claro e é aplicado, não só citado?
5. A análise mostra por que a regra leva à conclusão, sem repetir fatos nem norma?
6. Os verbos respeitam quem decide?
7. Destinatário = quem age? Ciência a quem só precisa saber? Paralelo onde as consultas são independentes?
8. Prazos em data, com hipótese de não resposta?
9. Matéria estranha ao objeto está apartada?
10. Nada inventado: normas, datas, valores, competências, manifestações de outras unidades?
11. Sem travessão, sem burocratês, sem negrito em excesso, sem título genérico?
12. Lacunas entre colchetes listadas na entrega?
13. Os "Aprendizados acumulados" que tratam deste tipo de despacho foram aplicados?

## Ciclo de revisão

Duas voltas: uma dentro de cada despacho, outra entre despachos. Não existe gabarito que diga se
um despacho está certo. Os sinais disponíveis são a leitura simulada de quem recebe e as correções
do Fábio.

### Volta 1: dentro do despacho (antes de entregar)

Vale para elaboração do zero e revisão. Não vale para correção pontual.

1. **Rascunho.** Versão completa, já passada pelo checklist.
2. **Sonda pelo destinatário.** Reler o despacho no papel de cada unidade endereçada e da que
   recebe ciência, respondendo por ela: o que preciso fazer? até quando? com que documento? o que
   eu perguntaria de volta? Cada pergunta de volta indica uma falha: falta prazo, produto,
   critério ou responsável.
3. **Sonda pela autoridade.** Reler no papel de quem decide (ou do controle interno): a conclusão
   decorre da análise? o verbo cabe na competência? há afirmação sem fonte nos autos?
4. **Composição.** Corrigir só o que as sondas apontaram. Não acrescentar seção nem argumento
   para "reforçar". Se a correção aumentou o texto sem responder a uma pergunta das sondas,
   desfazer.
5. **Limite.** No máximo duas rodadas. O que continuar em dúvida vai para a entrega como ponto a
   confirmar, nunca como texto inventado.

A sonda é interna. Na entrega, mencionar só o que ela mudou de substância ou deixou em aberto,
junto com as lacunas.

### Volta 2: entre despachos (aprendizado)

Quando Fábio corrigir um despacho entregue ou validar um padrão: separe correção do caso de regra, redija a regra em uma linha com a origem, ofereça a inclusão em "Aprendizados acumulados" e só registre com o sim dele. Conflito com regra do corpo da skill é apontado, não registrado como exceção. Passo a passo e limites em [references/ciclo-de-aprendizado.md](references/ciclo-de-aprendizado.md).

## Aprendizados acumulados

Regras extraídas de correções e validações do Fábio. Prevalecem sobre os modelos do Anexo A e
sobre as regras gerais de forma quando tratam do mesmo caso. Cedem às seções "Competência
decisória" e "Antes de escrever".

- Despacho que reporta à SEGAFI a estimativa de despesa para atender eventos segue o padrão do
  Despacho 31392/2026: endereçamento só à SEGAFI; quadro "EM SÍNTESE" sem número (despesa
  estimada, saldo dos itens, disponibilidade orçamentária e decisão); títulos numerados a partir
  de 1 (estrutura validada pelo Cerimonial; itens e total; saldo dos itens e empenhos com número,
  elemento de despesa e saldo; encaminhamento em tabela Responsável × Providência × Quando);
  assinam o Secretário da ECP e o fiscal do contrato. Origem: Protocolo 17309/2026, 2026.
- A assinatura do Secretário nos despachos é "Fábio Vargas Souza". Origem: correção do Fábio,
  dez/2026.

## Regra de ouro

O melhor despacho não é o mais curto nem o mais sofisticado. É aquele em que o destinatário
responde sem esforço: o que aconteceu, qual é o problema, por que esta é a solução, o que devo
fazer agora.

## Referências

| Arquivo | Leia quando |
|---|---|
| [references/anexo-a-modelos-por-tipo.md](references/anexo-a-modelos-por-tipo.md) — Anexo A: modelos por tipo (simples, instrutório, decisório, devolução, pedido de informação, recomendação, exceção, preventivo, múltiplas questões, consulta a unidades, síntese rotulada) | for redigir do zero (passo 3 da elaboração) ou reestruturar um despacho de tipo definido |
| [references/anexo-b-contexto-ecp-tce-es.md](references/anexo-b-contexto-ecp-tce-es.md) — Anexo B: unidades com que a ECP tramita, atos normativos, competências do Secretário, siglas, fluxos típicos, parecer × despacho | o despacho envolver unidades, normas ou competências do TCE-ES |
| [references/anexo-c-exemplo-antes-depois.md](references/anexo-c-exemplo-antes-depois.md) — Anexo C: despacho real anonimizado, antes e depois, com diagnóstico | precisar calibrar o resultado esperado, sobretudo em consulta a unidades |
| [references/forma.md](references/forma.md) — regras completas de forma | for redigir ou revisar a linguagem e a apresentação |
| [references/ciclo-de-aprendizado.md](references/ciclo-de-aprendizado.md) — Volta 2 do ciclo de revisão | Fábio corrigir ou validar um despacho |

Linguagem simples, fórmulas a evitar, tipografia e camada visual: `visual-law` e suas referências.
