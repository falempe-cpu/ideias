---
name: pericia-quesitos
description: "Formula quesitos periciais por produto e por polo, com triagem antes do protocolo; responde quesitos; impugna laudo contrário (premissa, aderência, prova real, datação normativa, excesso de função) e prepara quesitos complementares, em matéria financeira. Acione quando o pedido falar em quesito, perícia, pericial, perito ou laudo (\"formula os quesitos\", \"responde os quesitos do juízo\", \"impugna esse laudo\"), quando chamada pelo nome ou pela pericia-core. Menção isolada a prova, prazo, manifestação, contestação ou recurso pertence a construir-peticao, analisar-documentos e calcular-prazo. Para sugerir quesitos dentro do dossiê da parte ao advogado, use pontos-relevantes."
---

# Quesitos e impugnação de laudo

## Gate de ativação — verificar antes de tudo

Só opere se uma destas for verdadeira:

1. A mensagem contém "perícia", "pericial", "perito", "laudo" ou "quesito".
2. O usuário chamou esta skill pelo nome.
3. Você foi acionado por [[pericia-core]] dentro de um trabalho já iniciado.

Nenhuma verdadeira: NÃO execute. Responda em uma linha — "Isso parece trabalho
de perícia. Confirma que quer a [[pericia-quesitos]]?" — e pare. Não formule
quesito, não leia laudo, não sugira estratégia.

Este satélite tem um gatilho a mais que os demais — "quesito" — porque a
palavra não pertence a nenhuma outra skill do conjunto e não gera conflito.

## Herança

Esta skill herda [[pericia-core]]: datação normativa, gate de viabilidade,
cálculo determinístico, prova real e limitações obrigatórias. Leia o núcleo
antes.

Ela é a única do conjunto que não produz cálculo. Produz **perguntas** e
**crítica**. Mas depende inteiramente dos outros satélites: um quesito só vale
a pena se algum motor souber responder, e uma impugnação só se sustenta se
vier com o cálculo alternativo pronto.

---

## Os quatro modos

Identifique o modo antes de qualquer coisa. Perguntar em qual deles se está é
melhor do que supor, porque a saída de cada um é diferente.

| Modo | Quando | Saída |
|---|---|---|
| **Formular** | Perícia deferida, prazo para quesitos correndo | Rol selecionado e revisado |
| **Responder** | Você atua como perito ou assistente | Respostas objetivas, com memória |
| **Impugnar** | Laudo contrário juntado | Manifestação técnica com cálculo |
| **Complementar** | Laudo respondido de forma incompleta | Quesitos de esclarecimento |

## Regra que governa todos os modos

**O perito apura. O Juízo qualifica.**

Quesito que pergunta se algo é abusivo, ilegal, nulo ou devido não será
respondido, ou será respondido com excesso de função — e resposta obtida com
excesso de função é frágil, mesmo quando favorece você.

Traduza toda tese jurídica na pergunta de fato que a sustenta:

| Em vez de perguntar | Pergunte |
|---|---|
| Os juros são abusivos? | Qual a taxa praticada e qual a média divulgada pelo BACEN para a modalidade no período? |
| Houve anatocismo? | Os juros lançados foram incorporados ao saldo e compuseram a base do período seguinte? Qual a diferença em relação ao cálculo sem incorporação? |
| A tarifa é indevida? | Há nos autos comprovação da efetiva prestação do serviço correspondente? |
| A cobrança é ilegal? | Qual norma o perito considerou vigente na data do lançamento? |

A coluna da direita produz prova. A da esquerda produz um quesito indeferido.

## Modo 1 — Formular

### Passo 1: rode a sua reconstrução primeiro

Antes de escolher um único quesito, apure o caso com o satélite do produto.

Quesito cuja resposta você não conhece é aposta feita com o nome do cliente. E
o gate de viabilidade do núcleo vale aqui inteiro: se a sua apuração não
encontrou diferença relevante, o quesito vai devolver isso em juízo, por
escrito, contra você.

### Passo 2: selecione, não despeje

Consulte `references/banco-de-quesitos.md`. Os blocos seguem uma cadeia
deliberada: documentos, critério praticado, prova real, quantificação por
produto, hipótese alternativa.

A ordem tem função. Um quesito de quantificação protocolado antes do de
identificação de critério será respondido com a premissa do perito, não com a
sua.

Vinte quesitos bem escolhidos valem mais que oitenta. Rol inflado convida à
resposta genérica e dilui os que importam.

### Passo 3: adapte ao caso

Os quesitos do banco são gerais por construção. Insira período, número de
folhas, cláusula, valores — quesito ancorado em documento específico é muito
mais difícil de responder evasivamente.

### Passo 4: triagem antes do protocolo

```bash
python3 scripts/revisar_quesitos.py meus_quesitos.txt
python3 scripts/revisar_quesitos.py --autoteste
```

O script sinaliza pergunta jurídica dirigida ao perito, quesito composto,
formulação sugestiva, pedido de opinião pessoal e quesito vago.

**É triagem heurística, não veredito.** Ele lê padrões de texto, não entende o
caso. "Sem apontamento" não significa que o quesito presta — significa que
nenhum padrão conhecido apareceu. Leia todos de qualquer forma.

Ainda assim vale rodar: o defeito que ele pega é o que custa caro, porque um
quesito indeferido não volta.

## Modo 2 — Responder

Estrutura de cada resposta, invariável:

```
QUESITO N — [transcrição literal]
RESPOSTA: [objetiva, na primeira linha]
FUNDAMENTAÇÃO: [como se chegou lá, com a fonte do dado]
REFERÊNCIA: [item da planilha ou anexo]
```

A resposta objetiva vem primeiro. Fundamentação antes da resposta obriga quem
lê a garimpar, e quem lê é o juiz.

Três regras:

**Responda o que foi perguntado.** Nada além. Quesito mal formulado se responde
apontando o defeito, não reformulando a pergunta em favor de quem a fez.

**Não responda pergunta de direito.** Se o quesito pede qualificação jurídica,
registre que a matéria excede o exame técnico e responda o que houver de
apurável nele.

**Não é apurável é resposta legítima.** Quando o documento necessário não está
nos autos, diga isso, indique qual documento seria necessário e siga. Estimar
para não deixar em branco é o pior desfecho possível.

## Modo 3 — Impugnar

Siga `references/roteiro-impugnacao.md`, na ordem em que está.

A ordem importa porque os primeiros itens derrubam o laudo inteiro e os últimos
discutem centavos. Começar pela aritmética é o erro mais comum: sinaliza que
não se encontrou defeito de método e transforma a manifestação em disputa de
arredondamento.

O ponto central: **impugnação não é discordância, é demonstração**. Uma
manifestação que afirma equívoco sem apresentar o cálculo alternativo é
descartada, e o descarte é motivado. Rode a reconstrução no satélite do produto
antes de escrever uma linha.

## Modo 4 — Complementar

Bloco 9 do banco de quesitos. Alvos:

- quesito não respondido, ou respondido sem conclusão;
- método não demonstrado;
- valor apresentado sem memória de cálculo;
- documento dos autos não examinado;
- norma aplicada sem indicação da vigência na data.

Quesito respondido como "prejudicado" merece exame: às vezes o prejuízo é real,
às vezes é fuga. Distingua antes de insistir.

## Fronteiras

- **[[construir-peticao]]** — a manifestação, a inicial, o recurso. Esta skill
  entrega o conteúdo técnico; a peça é lá. Prazo processual também.
- **[[analisar-documentos]]** — valor probatório dos documentos em geral. Aqui
  o objeto é o laudo e os quesitos, não o acervo.
- **[[analisar-jurisprudencia]]** — precedentes. Quesito não cita precedente.
- Os três satélites de produto — todo cálculo. Esta skill nunca calcula: ela
  aciona quem calcula.

## Saída

Depende do modo:

- **Formular** — rol numerado, pronto para protocolo, com o relatório da
  triagem anexado para a sua conferência.
- **Responder** — respostas na estrutura acima, com referência à planilha.
- **Impugnar** — manifestação técnica nos oito itens do roteiro.
- **Complementar** — rol de quesitos de esclarecimento, cada um indicando o
  item do laudo a que se refere.

Em qualquer modo, quando o produto se destina a assinatura de perito ou
assistente técnico, o bloco de assinatura fecha em branco. Nome, CRC e CNPC
nunca são preenchidos por esta skill.
