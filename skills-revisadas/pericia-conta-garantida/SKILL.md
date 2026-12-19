---
name: pericia-conta-garantida
description: "Perícia em crédito rotativo em conta corrente (cheque especial, conta garantida, capital de giro rotativo, floor plan): remonta o saldo dia a dia, apura números devedores pelo método hamburguês, extrai a taxa praticada, identifica o critério de cálculo por aderência, isola o efeito da capitalização e entrega parecer com planilha auditável. Acione quando o pedido falar em perícia, pericial, perito ou laudo sobre conta corrente (\"perícia no cheque especial\", \"laudo da conta garantida\"), quando chamada pelo nome ou pela pericia-core. Menção isolada a cheque especial, limite, saldo devedor, extrato, juros ou revisional pertence a analisar-contrato-consumo, analisar-fatura-cobranca e calcular-valores-consumo; na dúvida, prefira essas."
---

# Perícia em conta garantida e cheque especial

## Gate de ativação — verificar antes de tudo

Só opere se uma destas for verdadeira:

1. A mensagem contém "perícia", "pericial", "perito" ou "laudo".
2. O usuário chamou esta skill pelo nome.
3. Você foi acionado por [[pericia-core]] dentro de um trabalho já iniciado.

Nenhuma verdadeira: NÃO execute. Responda em uma linha — "Isso parece trabalho
de perícia. Confirma que quer a [[pericia-conta-garantida]]?" — e pare. Não
analise, não peça extratos, não calcule.

## Herança

Esta skill herda [[pericia-core]]: classificação de lançamentos, datação
normativa, gate de viabilidade, cálculo determinístico, prova real, estrutura
do parecer e limitações obrigatórias. Leia o núcleo antes. O que está abaixo é
só o que é específico de crédito rotativo em conta.

A diferença estrutural em relação aos outros dois satélites: aqui não há
fatura mensal fechada nem parcela fixa. O saldo muda todo dia, e os juros
incidem sobre o saldo de cada dia. **A unidade de apuração é o dia, não o mês.**
Trabalhar com saldo médio mensal é aproximação, e aproximação não sobrevive a
contraditório técnico.

---

## Passo 0 — Produto, titular e credor

**Produto.** Confirme que é limite rotativo vinculado a conta corrente. Se há
parcela fixa e prazo definido, é operação fechada: vá para
[[pericia-emprestimo-financiamento]]. Se o crédito está em cartão, vá para
[[pericia-cartao-credito]].

**Titular.** Define o regime aplicável e é o passo mais esquecido. Cheque
especial de pessoa física atrai o CDC sem controvérsia. Conta garantida e
capital de giro de pessoa jurídica não: a aplicação do CDC depende da
qualificação da empresa como destinatária final do crédito, o que a
jurisprudência trata de forma restritiva. Isso muda o arsenal de teses
disponíveis, e supor o contrário compromete a peça que vier depois.

Registre a qualificação no parecer e deixe a discussão jurídica para
[[construir-peticao]].

**Credor.** Mesmo teste do núcleo: integra o SFN? Consulte o cadastro do BACEN.

## Passo 1 — Checklist documental

Essencial:
- **Extratos de conta corrente de todo o período, dia a dia.** Não serve
  resumo mensal, não serve demonstrativo consolidado. O método exige o saldo de
  cada dia, e um mês faltando arruína a cadeia inteira.
- Demonstrativo de débito ou saldo devedor final apresentado pela instituição.

Desejável, e cuja falta vira ressalva:
- Contrato de abertura de crédito **e todos os aditivos de renovação**. O limite
  costuma ser renovado periodicamente, e a taxa muda a cada renovação.
- Comprovantes de encargos debitados, discriminados por natureza.

Sem contrato, o trabalho ainda é possível: a taxa se extrai dos próprios
lançamentos, pelos números devedores. Sem extrato completo, não é.

## Passo 2 — Reconstrução

Use `scripts/reconstruir_hamburgues.py`. Nunca some à mão.

```bash
python3 scripts/reconstruir_hamburgues.py caso.json
python3 scripts/reconstruir_hamburgues.py caso.json --dias    # timeline diária
python3 scripts/reconstruir_hamburgues.py --autoteste         # antes de confiar
```

O JSON traz `saldo_inicial`, `limite`, `movimentos` (data e valor, sinal
negativo para débito), `encargos_lancados` (data, natureza e valor) e
`saldo_final_cobrado`. Opcionalmente `taxa_contratada_mes`, `periodos_taxa`
para contratos com taxa variável por faixa de datas, e `cenarios` com a taxa
média do BACEN.

As datas de apuração são deduzidas dos lançamentos de juros: sem ao menos um
lançamento de `juros_remuneratorios`, o script recusa a rodar, porque não há
como saber quando a instituição fecha o período.

O autoteste tem âncora conferível à mão, regressão sobre caso sintético e prova
real negativa. **Se falhar, o motor regrediu — não use em trabalho real até
corrigir.**

### Convenções do motor, que vão declaradas no parecer

- Taxa diária = taxa mensal dividida por 30, na convenção bancária. Um mês de
  31 dias custa 31/30 da taxa mensal.
- Movimentos entram no saldo **durante** o dia. Encargos debitados entram ao
  **final** do dia da apuração, de modo que o juros apurado não rende juros no
  próprio período em que foi apurado.
- IOF e tarifas permanecem no saldo durante o recálculo. Só os juros são
  reapurados. Expurgar tributo do saldo é erro que a outra parte explora.

## Passo 3 — Números devedores e taxa apurada

Números devedores é a soma dos saldos devedores de cada dia do período. É a
base do método hamburguês e o que torna a apuração auditável: qualquer perito
refaz a conta com a mesma tabela.

Daí sai o achado mais forte deste produto:

```
taxa apurada = juros lançados × 30 / números devedores
```

É a taxa que a conta revela, não a que o contrato declara. Divergência entre as
duas é achado objetivo, aritmético, e não comporta réplica retórica. Apure
período a período: taxa que oscila entre apurações indica renovação contratual
não informada, encargo embutido ou erro de lançamento.

## Passo 4 — Identificar o critério praticado

Antes de recalcular, é preciso saber **como** a instituição calculou. O script
testa três critérios contra os juros efetivamente lançados:

| Critério | O que faz |
|---|---|
| `hamburgues_simples` | Juros sobre os saldos diários, sem incorporação ao saldo |
| `mensal_composto` | Mesma apuração, com incorporação do juros ao saldo na data de apuração |
| `diario_composto` | Incorporação diária |

O que reproduz os lançamentos é a premissa validada do recálculo. Se nenhum
reproduz, há duas explicações possíveis, e distingui-las é essencial:

**A taxa informada não é a praticada.** Se a taxa apurada do Passo 3 é estável
entre os períodos mas diverge da contratada, o teste falhou porque foi rodado
com a taxa errada — e essa divergência é justamente o achado principal do
trabalho. Rode de novo informando a taxa apurada em `taxa_contratada_mes`, para
identificar o critério, e leve a divergência entre praticada e contratada para
o item 10 do parecer.

**A premissa está errada de fato.** Se a taxa apurada oscila entre períodos sem
aditivo que explique, ou se nenhum critério fecha nem à taxa apurada, então o
período, a base ou os lançamentos estão errados, ou há encargo não declarado.
**Não prossiga assim** — o recálculo seria comparação entre a conta do banco e
uma conta imaginária.

Essa validação é o que separa este trabalho de uma planilha de alegações. Ela
vai no corpo do parecer, com os três números.

## Passo 5 — Isolar o efeito da capitalização

O script calcula os juros sob incorporação e sem incorporação **à mesma taxa**.
A diferença é o efeito puro da capitalização, sem contaminação da discussão de
taxa.

Isso importa porque as duas teses têm destinos distintos. A capitalização
depende de pactuação expressa e do regime do credor, matéria em que a
jurisprudência está consolidada e costuma favorecer a instituição no SFN. A
taxa excessiva depende de demonstração em concreto. Somar as duas num número só
impede o Juízo de acolher uma e rejeitar a outra, e entrega ao assistente da
outra parte o argumento de que o cálculo é indivisível.

Apresente separado. Sempre.

## Passo 6 — Pontos atacáveis

Percorra todos. Cada um vira subitem do item 10 do parecer, com norma, teste e
consequência. Consulte `references/normas-conta-garantida.md` e confira a
vigência em fonte primária antes de citar.

1. **Taxa apurada acima da taxa contratada.** O achado do Passo 3.
2. **Taxa apurada acima da média de mercado.** Confronte com a série do BACEN
   da modalidade correta — cheque especial PF e conta garantida PJ são séries
   distintas, com taxas muito distintas.
3. **Limite de taxa do cheque especial.** Há teto regulamentar para o produto
   desde 2020. Confirme redação, alcance e vigência antes de invocar, e aplique
   só ao período posterior à entrada em vigor.
4. **Tarifa por disponibilização de limite.** Cobrança regulamentada e
   condicionada. Verifique a base de incidência e o período.
5. **Capitalização.** O número isolado do Passo 5. Aplique antes o teste de
   pactuação expressa.
6. **Excesso sobre o limite.** O script aponta os dias e o maior excesso.
   Verifique se houve taxa diferenciada sobre o excedente e se o excesso foi
   autorizado ou apenas tolerado.
7. **Comissão de permanência**, nas operações anteriores à sua extinção.
   Regime e datas estão no núcleo. Verifique cumulação vedada.
8. **Encargos de inadimplência.** Regime do núcleo, com atenção à data.
9. **Renovações não informadas.** Taxa que muda entre apurações sem aditivo
   correspondente.

## Passo 7 — Recálculo

Reconstrua a conta como deveria ter evoluído: aplique o encargo revisado dia a
dia, deixe os pagamentos e créditos na data em que ocorreram e siga. **Não
recalcule sobre o saldo final.** Num rotativo esse erro é ainda mais grave que
no cartão, porque cada dia de saldo menor reduz a base de todos os dias
seguintes.

Apure a diferença e proponha a compensação. Havendo pagamento em excesso,
entregue o número a [[calcular-valores-consumo]], que cuida de repetição.

## Prova real

Aqui ela é documental e independe de qualquer modelo de taxa:

```
saldo inicial
  +/− movimentos do período
  − encargos debitados
  = saldo cobrado pela instituição
```

Se não fechar, há movimento omitido, duplicado ou mal lançado — quase sempre
extrato faltando. Não prossiga com diferença aberta.

Note que são duas verificações distintas e ambas obrigatórias: a prova real
confere se os **lançamentos** foram todos capturados; o teste de aderência do
Passo 4 confere se o **critério de cálculo** foi corretamente identificado. Uma
não substitui a outra.

## Saída

Parecer nos doze itens de `pericia-core/references/estrutura-parecer.md`, mais:

- planilha com a evolução diária do saldo, os números devedores por período de
  apuração e as tabelas dos cenários de recálculo;
- o JSON de entrada e a saída do script, como anexo de rastreabilidade.

O documento fecha com bloco de assinatura em branco. Nome, CRC e CNPC nunca são
preenchidos por esta skill.
