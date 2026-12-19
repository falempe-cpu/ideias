---
name: pericia-cartao-credito
description: "Perícia em cartão de crédito comum, private label e consignado (RMC): reconstrói a conta, separa consumo de encargo, apura valor incontroverso e controvertido, extrai a taxa implícita do parcelamento de fatura, recalcula pelo método EVO (composto ou a juros simples) contra o método tradicional e entrega parecer com planilha auditável. Acione quando o pedido falar em perícia, pericial, perito ou laudo sobre cartão (\"perícia na fatura do cartão\", \"laudo do RMC\"), quando chamada pelo nome ou pela pericia-core. Menção isolada a cartão, fatura, rotativo, juros ou revisional pertence a analisar-fatura-cobranca, analisar-contrato-consumo e calcular-valores-consumo; na dúvida, prefira essas."
---

# Perícia em cartão de crédito

## Gate de ativação — verificar antes de tudo

Só opere se uma destas for verdadeira:

1. A mensagem contém "perícia", "pericial", "perito" ou "laudo".
2. O usuário chamou esta skill pelo nome.
3. Você foi acionado por [[pericia-core]] dentro de um trabalho já iniciado.

Nenhuma verdadeira: NÃO execute. Responda em uma linha — "Isso parece trabalho
de perícia. Confirma que quer a [[pericia-cartao-credito]]?" — e pare. Não
analise, não peça faturas, não calcule.

## Herança

Esta skill herda [[pericia-core]]: classificação de lançamentos, datação
normativa, gate de viabilidade, cálculo determinístico, prova real, estrutura
do parecer e limitações obrigatórias. Leia o núcleo antes. O que está abaixo é
só o que é específico de cartão.

---

## Passo 0 — Identificar o credor. Sem isso, nada.

É o passo que decide o regime jurídico inteiro. Errá-lo invalida o trabalho.

Extraia o credor da fatura e verifique se integra o Sistema Financeiro Nacional
no cadastro do BACEN. **Consulte; não presuma pelo nome.** Instituições de
pagamento e administradoras de varejo com marca conhecida frequentemente não
integram o SFN.

| Regime | Capitalização composta | Consequência |
|---|---|---|
| **A — Administradora ligada a instituição financeira** | Autorizada (MP 2.170-36/2001, art. 5º) | Não se discute capitalização. Ataca-se taxa e observância das Resoluções do CMN. |
| **B — Administradora fora do SFN** | Não autorizada por essa via | Recálculo a juros simples é tese central. Ver "Regime B". |
| **C — Cartão consignado (RMC)** | Regime próprio | Ver seção RMC. |

Cuidado com a Súmula 283/STJ. Ela diz que administradoras de cartão são
instituições financeiras para efeito de afastar a Lei de Usura. Não converte
toda administradora em integrante do SFN, e ler assim é erro comum que a outra
parte explora.

## Passo 1 — Checklist documental

Essencial:
- Faturas de **todo** o período discutido, sem lacuna. A cadeia de saldos entre
  meses consecutivos precisa fechar; buraco no meio inviabiliza a prova real.
- Comprovantes de pagamento, com data e valor.

Desejável, e cuja falta vira ressalva:
- Contrato de adesão e condições gerais.
- Extrato de conta, quando o débito da fatura ocorre em conta corrente.
- Para RMC: contrato, autorização de desconto e histórico de margem.

O trabalho é possível só com as faturas. A fatura traz taxa, encargos, CET e
identificação do credor. Registre a ausência do contrato como limitação e siga.

## Passo 2 — Extração e classificação

Cada linha recebe uma natureza. Rubricas típicas e para onde vão:

| Rubrica na fatura | Natureza |
|---|---|
| Compras, saques, compra internacional | `compra` / `saque` |
| IOF compra internacional | `iof_compra` — tributo, integra o devido |
| IOF base de rotativo, IOF adicional, IOF base parc. de fatura | `iof_financiamento` — tributo, integra o devido |
| Juros rotativo, juros atraso rotativo, juros não pagamento mínimo, juros atraso parc. fatura | `juros_remuneratorios` |
| Mora | `juros_mora` |
| Multa de atraso | `multa` |
| Anuidade, tarifa de avaliação emergencial, 2ª via, tarifa de saque | `tarifa` |
| Seguro, proteção, assistência | `seguro` |
| Parcelamento de fatura, postagem parc. de fatura | `parcela_refin` — **neutralizar** |
| Ajuste crédito parc., estorno, acerto de juros | `ajuste` / `credito_encargo` |
| Pagamento efetuado | `pagamento` |

**IOF é tributo e não se afasta em revisional.** Vale para o de compra e para o
de financiamento — mesma natureza, mesmo tratamento. Excluir um e manter o
outro é incoerência interna que a outra parte explora, e já apareceu em
apuração real.

**Compra parcelada pelo lojista não é financiamento do emissor.** Não gera
encargo; entra como consumo, parcela a parcela, no mês em que é faturada.
Levante também as parcelas contratadas ainda não faturadas: elas integram o
incontroverso.

**Convenção de lançamento para o recálculo.** Cada linha de fatura é um ciclo.
Nela entram:
- as compras impressas naquela fatura;
- o pagamento feito **contra aquela fatura**, com a data, mesmo que ele
  apareça impresso na fatura seguinte;
- os encargos **gerados pelo atraso daquela fatura**, mesmo que só apareçam
  impressos na fatura seguinte.

`total_cobrado` é o total impresso. Informe também `vencimento` e
`pagamento_minimo` sempre que existirem: o regime a juros simples precisa
deles para dividir o ciclo nos dias de atraso e para saber quando há multa.
Lançado fora dessa convenção, o script acusa que a cadeia do banco não
reproduz os totais impressos.

**Tarifa ou seguro contestado** recebe `"expurgar": true` no lançamento. Sai da
reconstrução no próprio mês e o efeito se propaga para os meses seguintes
(livro, pp. 142 e 214). O fundamento jurídico do expurgo é do advogado.

## Passo 3 — Reconstrução

Use `scripts/reconstruir_conta.py`. Nunca some à mão.

```bash
python3 scripts/reconstruir_conta.py caso.json
python3 scripts/reconstruir_conta.py --autoteste   # antes de confiar no motor
```

O JSON de entrada tem `faturas` (com `periodo`, `total_cobrado`,
`lancamentos`), `parcelas_futuras` e `refinanciamentos`. O script devolve
incontroverso, decomposição por natureza, taxa implícita do refinanciamento,
controvertido total e prova real. Havendo a chave `recalculo`, roda também o
recálculo revisado do Passo 5 ou, com `"regime": "simples"`, o do Regime B.

O autoteste roda contra quatro referências:
- um caso real conferido lançamento a lançamento (CAIXA);
- um caso didático;
- o exemplo do capítulo 3.5 do livro (EVO composto com mora, multa e
  parcelamento);
- os Casos 04 e 05 do capítulo 4 (EVO a juros simples e MQJS).

**Se ele falhar, o motor regrediu — não use em trabalho real até corrigir.**

### Parcelamento de fatura

Na **apuração** (incontroverso e prova real), quando a instituição credita o
saldo e o reapresenta parcelado, as parcelas são neutralizadas, porque o
principal já está nas compras de origem. Mas os juros embutidos não têm rubrica
própria e escapariam da decomposição. Extraia-os pela taxa implícita da Price e
some ao controvertido, em item separado do parecer. A taxa implícita também é a
prova da taxa que foi cobrada no parcelamento.

Em caso real, um parcelamento de R$ 12.441,78 em 7 × R$ 2.284,54 escondia
R$ 3.550,00 de juros a 6,70% ao mês, valor que nenhuma rubrica de fatura
revelava.

No **recálculo**, o parcelamento é refeito dentro do EVO (Passo 5 e regime a
juros simples). Cada parcelamento em `refinanciamentos` informa:

| Campo | O que é |
|---|---|
| `fatura_parcelada` | Período da fatura cujo saldo foi parcelado |
| `base` | `"fatura_integral"` quando a fatura inteira foi parcelada e as faturas anteriores estão no caso: parcela-se o saldo reconstruído (livro, Caso 05 e cap. 3.5). `"valor_do_banco"` quando faltam as faturas anteriores: parcela-se o valor que o banco usou (livro, p. 142 e Caso 06) |
| `entrada` | Parcela antecipada já paga. Sai do valor parcelado e o prazo cai uma parcela (p. 142). Não a repita como `parcela_refin` |
| `taxa_revisada` | Taxa para refazer as parcelas. No regime composto, a taxa média da modalidade parcelamento (ou `taxa_parcelamento` no recálculo) |

Para que a parcela revisada substitua a do banco nas faturas seguintes,
lance cada parcela como `parcela_refin`. Se houver mais de um parcelamento,
indique a qual pertence com `"refin"` (o `id` ou o `periodo` do parcelamento).

## Passo 4 — Pontos atacáveis

Percorra todos. Cada um vira subitem do item 10 do parecer, com norma, teste e
consequência.

1. **Taxa de juros × taxa média de mercado.** Confronte, mês a mês, com a série
   do BACEN para a modalidade correspondente. Busque a série; nunca use taxa de
   memória. Registre no parecer o código da série e a data da consulta.
2. **Rotativo sobre valor já parcelado.** Vedado pela Res. CMN 4.549/2017, art.
   2º, § 2º. Coexistindo rubricas de rotativo e de parcelamento na mesma
   fatura, verifique a base de cálculo de cada uma.
3. **Parcelamento em condições piores que o rotativo.** O art. 2º da mesma
   Resolução exige condição mais vantajosa. Compare a taxa implícita apurada
   com as taxas de rotativo do período.
4. **Rotativo além de 30 dias.** O art. 1º limita o rotativo até o vencimento
   da fatura subsequente.
5. **Encargos de inadimplência.** Limitados a juros remuneratórios sobre a
   parcela vencida, multa e mora, pela norma vigente à data — atenção à
   sucessão 4.558/2017 → 4.655/2018 → 4.882/2020.
6. **Taxa de mora do parcelamento acima da taxa do próprio parcelamento.**
   Apareceu em caso real como "juros atraso parc. fat. 9,30%" sobre operação
   contratada a 6,70%.
7. **Descaracterização da mora.** Reconhecida abusividade nos encargos da
   normalidade, caem multa e juros moratórios (Tema 28/STJ).
8. **Limitação legal do total de juros e encargos.** Previsão de 2024 para
   rotativo e parcelamento. Pode ser a tese mais forte quando o encargo
   acumulado é alto em relação ao principal. **Confirme redação e vigência em
   fonte primária antes de invocar.**
9. **Tarifas e seguros.** Verifique pactuação, informação adequada e venda
   casada.

## Passo 5 — Recálculo pelo método EVO

O nome é de Aguiais e Nascimento (*Perícia em Operações de Cartão de Crédito*,
IBCAPPA, 2022). A ideia é simples e a diferença de resultado não é.

**Premissa.** O encargo de cada mês incide sobre a base que teria existido se a
taxa revisada tivesse sido praticada desde o primeiro mês. Corrigido o mês 1, o
saldo que entra no mês 2 é menor; corrigido o mês 2, menor ainda o do mês 3. A
reconstrução propaga.

**O contraste.** O método tradicional aplica a taxa revisada sobre a base que o
banco usou — base que já carrega o encargo excessivo dos meses anteriores.
Recalcula o preço sem corrigir a quantidade. Por isso apura menos.

Este passo é o **regime composto** (Regime A, credor do SFN, cap. 3 do livro).
Para credor fora do SFN, use a seção seguinte.

Sequência:

1. Total revisado da fatura = saldo revisado do mês anterior **+** consumo e
   tributo do mês, já sem as tarifas e seguros expurgados, **+** parcelas
   revisadas.
2. Saldo financiado = total revisado **−** pagamento feito contra a fatura
   **−** valor parcelado, se houver.
3. Juros do rotativo revisados = saldo financiado × taxa média da modalidade.
   Havendo dias de incidência, aplique *pro rata die* (taxa ÷ 30 × dias), que é
   como a instituição calcula.
4. Nos ciclos em que o banco cobrou mora e multa, recalcule as duas sobre o
   **total revisado da fatura**: mora de 1% ao mês *pro rata* e multa de 2%
   (livro, pp. 77–82). A base menor reduz também a mora e a multa.
5. Incorpore ao saldo os juros, a mora e a multa revisados e siga para o mês
   seguinte. **Mora e multa entram no saldo revisado** quando a mora não é
   descaracterizada. Deixá-las de fora encolhe a base do EVO e infla a
   diferença, e é o primeiro ponto que o assistente da outra parte ataca.
6. Diferença = encargo cobrado − encargo revisado, mês a mês, com a coluna
   acumulada para a compensação (CC, art. 368).

**Parcelamento dentro do EVO** (cap. 3.5 e p. 142). O parcelamento não é tratado
à parte: o valor parcelado sai do saldo reconstruído, a parcela é refeita pela
Price à taxa média do parcelamento, com o prazo restante, e a parcela revisada
substitui a do banco nas faturas seguintes. No exemplo do livro, a fatura de
R$ 1.784,19 parcelada em 6 × R$ 536,52 vira R$ 1.383,12 em 6 × R$ 299,19.

Ilustração de três meses, com compra de R$ 1.000,00, pagamento de R$ 200,00 por
mês, taxa cobrada de 12% a.m. e taxa revisada de 5% a.m.:

| | base mês 1 | base mês 2 | base mês 3 | encargo devido |
|---|---|---|---|---|
| EVO | 800,00 | 640,00 | 472,00 | **95,60** |
| Tradicional | 800,00 | 696,00 | 579,52 | 103,78 |

Cobrado: R$ 249,06. Diferença pelo EVO: R$ 153,46. Pelo tradicional:
R$ 145,28. Em nove meses de rotativo com saldo alto, o mesmo efeito escala.

Rode os dois e leve o confronto ao parecer:

```bash
python3 scripts/reconstruir_conta.py caso.json   # com a chave "recalculo"
```

```json
"recalculo": {
  "regime": "composto",
  "taxa_revisada": 0.0204,
  "taxas_por_periodo": {"Jun/2025": 0.0211},
  "taxa_parcelamento": 0.0150,
  "dias_por_periodo": {"Jun/2025": 38},
  "fonte_taxa": "BACEN/SGS serie 0000 — consulta em 00/00/0000",
  "descaracterizar_mora": false
}
```

Três cuidados, e nenhum é dispensável:

- **Demonstre, não afirme.** O parecer mostra as duas apurações e explica por
  que a base de incidência de cada mês seria menor. Entregar só o número maior
  convida a impugnação.
- **O resultado não é automático.** Se a taxa revisada for próxima da praticada,
  ou se houver amortização relevante, a distância entre os métodos encolhe — e o
  gate de viabilidade do [[pericia-core]] continua valendo: o recálculo tem de
  poder concluir que não há diferença apurável.
- **Mora e multa não caem por padrão.** São recalculadas sobre a base revisada,
  e a diferença que sobra (só o efeito da base menor) vai em item separado do
  parecer. Caem inteiras apenas com `descaracterizar_mora`, e só quando a
  abusividade dos encargos da normalidade estiver demonstrada (Tema 28/STJ).

O IOF é mantido pelo valor cobrado, embora a base revisada seja menor. Registre
isso como ressalva no parecer.

O script alerta quando a cadeia do banco não reproduz o total impresso de uma
fatura. Na maioria das vezes é lançamento fora da convenção do Passo 2; nos
demais, estorno ou evento fora do modelo. Resolva antes de levar o número ao
parecer.

Apure as diferenças e proponha a compensação mês a mês (CC, art. 368), que o
script já entrega na coluna acumulada. Se houver pagamento em excesso, entregue
o número a [[calcular-valores-consumo]], que cuida de repetição.

## Regime B — EVO a juros simples (credor fora do SFN)

Base: capítulo 4 do livro (Casos 04 a 06). Use quando o Passo 0 concluir que a
administradora não integra o SFN. Rode com `"regime": "simples"`.

**A taxa.** O livro usa a taxa legal dos arts. 591 e 406 do Código Civil, pela
SELIC acumulada no mês (série SGS 4390), ou 1% ao mês como alternativa, conforme
a estratégia do advogado (pp. 195–197 e 246). Registre a escolha em `base_taxa`.
O livro é de 2022: pela datação normativa do [[pericia-core]], confira em fonte
primária a taxa legal vigente na data de cada ciclo antes de usá-la.

**A base de cálculo sem juros** (pp. 206–207 e 216):

```
base = total da fatura − pagamento − encargos não pagos
```

- O pagamento quita primeiro os encargos (CC, art. 354).
- O encargo não pago fica acumulado à parte e **não rende juros**.
- Quando o pagamento é feito depois do vencimento, o ciclo se divide: antes do
  pagamento a base é o total menos os encargos; depois, a fórmula acima
  (pp. 217–220). Por isso o vencimento e a data do pagamento são obrigatórios.

**Os encargos da inadimplência.** Juros compensatórios *pro rata* sobre a base;
juros de mora (`mora_mes`) sobre a mesma base, quando a estratégia os incluir; e
multa de 2% sobre o total da fatura quando não há pagamento, quando ele fica
abaixo do mínimo ou quando é feito com atraso. Com a SELIC, o livro não soma
mora à parte, porque a SELIC já a contém (pp. 217–218): por isso `mora_mes` é
zero por padrão neste regime.

**O parcelamento pelo MQJS** (método de quitação a juros simples, Prof. Alceu
Pacheco, pp. 230–233):

```
PMT = PV × (1 + i·n) ÷ [n + i·n·(n−1)/2]
```

A prestação coincide com a de Gauss; a diferença está nos saldos
intermediários. A prova real leva cada parcela ao valor futuro a juros simples
e confere a soma com o montante simples do valor parcelado; o script a imprime.
Nos parcelamentos sucessivos, as parcelas pagas são compensadas e o saldo é
parcelado de novo pelo prazo que resta (Caso 06).

**IOF** mantido pelo valor cobrado. O livro registra que a revisão do tributo é
matéria da Justiça Federal (nota 174).

No parecer, quando o credor estiver fora do SFN, reserve um tópico próprio
para a capitalização composta indevida, com a fórmula da Price ao lado do
recálculo a juros simples (livro, seção 4.7).

## Cartão consignado (RMC)

Regime próprio, com três armadilhas:

**Não tem parcelas.** É cartão de crédito pós-pago, não empréstimo. Afirmar que
o desconto em folha é "parcela de empréstimo" é erro técnico grave e destrói a
credibilidade da peça. O desconto é pagamento do mínimo da fatura.

**A Res. CMN 4.549/2017 não se aplica** — art. 4º exclui expressamente cartões
com pagamento por consignação. Não invoque as regras de rotativo e parcelamento
dela nesses casos.

**A tese usual é a conversão** em empréstimo consignado comum, com recálculo
pela taxa média da modalidade consignado, muito inferior. A conversão usa Price
sobre o saque, não o motor do Passo 5; o EVO serve à revisão que mantém a
natureza de cartão. O ponto de fato a
demonstrar é a ausência de utilização do cartão para compras: se houve apenas
saque, a operação foi empréstimo travestido de cartão. Levante o histórico de
compras — ele é a prova.

## Saída

Parecer nos doze itens de `pericia-core/references/estrutura-parecer.md`, mais:

- planilha com memória de cálculo célula a célula, auditável pelo perito do
  juízo e pela outra parte;
- o JSON de entrada e a saída do script, como anexo de rastreabilidade;
- a tabela de compensação mês a mês (encargo cobrado, encargo devido,
  diferença mensal e acumulada), no formato do quadro de resultados do livro;
- para cada parcelamento refeito, a parcela do banco, a revisada e a diferença
  por parcela, com a prova real quando o regime for a juros simples.

O documento fecha com bloco de assinatura em branco. Nome, CRC e CNPC nunca são
preenchidos por esta skill.
