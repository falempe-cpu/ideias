---
name: pericia-core
description: "Núcleo da perícia financeira: método, classificação de lançamentos, estrutura do parecer, datação normativa, gate de viabilidade, cálculo determinístico e prova real; pergunta quem assina (perito ou o próprio advogado) e roteia para pericia-cartao-credito, pericia-conta-garantida, pericia-emprestimo-financiamento e pericia-quesitos. Acione quando o pedido falar em perícia, pericial, perito ou laudo (\"faz a perícia desse contrato\", \"preciso de um laudo\", \"monta o parecer pericial\") ou quando a skill for chamada pelo nome. Menções isoladas a fatura, juros, encargos, revisional, cálculo ou cobrança indevida pertencem a analisar-fatura-cobranca, analisar-contrato-consumo e calcular-valores-consumo; na dúvida, prefira essas."
---

# Perícia financeira — núcleo

## Gate de ativação — verificar antes de tudo

Só opere se uma destas for verdadeira:

1. A mensagem contém "perícia", "pericial", "perito" ou "laudo".
2. O usuário chamou esta skill pelo nome.
3. Você foi acionado por um satélite `pericia-*` dentro de um trabalho já iniciado.

Nenhuma verdadeira: NÃO execute. Responda em uma linha — "Isso parece trabalho
de perícia. Confirma que quer a [[pericia-core]]?" — e pare. Não analise, não
peça documentos, não calcule.

## O que esta skill é

Apura, demonstra e quantifica. Não decide.

A qualificação de um encargo como abusivo é matéria de direito, reservada ao
Juízo. O parecer identifica o que foi cobrado, sob que critério, e o que
resultaria de critério diverso. Nunca afirma que algo "é abusivo" — afirma que
"a taxa praticada foi X e a taxa média divulgada pelo BACEN para a modalidade
no mesmo período foi Y".

## Antes de começar: quem assina

Pergunte uma vez, no início, e registre:

- **Perito ou assistente técnico habilitado assina** → o documento é *parecer
  técnico contábil*, invoca o art. 472 do CPC e leva CRC/CNPC no fecho.
- **O próprio advogado assina** → o documento é *memorial de cálculo da parte*.
  Não use a expressão "parecer técnico pericial", não invoque o art. 472 e não
  monte bloco de assinatura de perito.

Nunca preencha nome, CRC ou número de registro. Deixe sempre em branco, para
preenchimento por quem assume a responsabilidade técnica.

## Fluxo

1. **Identificar produto e rotear** para o satélite (ver Roteamento).
2. **Levantar documentos** conforme o checklist do satélite. Registrar o que
   falta — a lacuna vira ressalva, não impede o trabalho.
3. **Datar a operação** e fixar as normas vigentes (ver Datação normativa).
4. **Classificar todos os lançamentos** (ver Classificação).
5. **Reconstruir a conta** com o motor de cálculo do satélite.
6. **Rodar a prova real.** Sem ela o trabalho não sai.
7. **Aplicar o gate de viabilidade.**
8. **Redigir** conforme `references/estrutura-parecer.md`.

## Datação normativa — obrigatório

Antes de escolher qualquer regra, fixe a data de cada operação e só então
selecione a norma vigente naquele momento. Aplicar norma revogada, ou norma
posterior a fato pretérito, destrói o parecer inteiro.

Consulte `references/vigencia-normativa.md`. Aquele arquivo tem data de
verificação declarada: se estiver vencida, confira em fonte primária antes de
citar. Nunca cite redação de norma de memória.

## Gate de viabilidade — obrigatório

O parecer precisa poder concluir que **não há diferença apurável**.

Se a reconstrução não encontrar distorção relevante, diga isso e recomende
composição. Um trabalho que sempre encontra crédito a favor de quem contratou
não é perícia, é advocacia disfarçada de número — e é desmontado no primeiro
contraditório técnico, com sucumbência para o cliente.

Sinais de que o resultado não se sustenta:
- a tese exige excluir integralmente os juros remuneratórios;
- a tese exige afastar tributo (IOF, IR);
- o "ganho" apurado vem de dupla contagem ou de erro de classificação;
- a diferença some quando se aplica a taxa média em vez de zerar encargo.

## Cálculo determinístico — obrigatório

**Nunca faça aritmética financeira em texto livre.** Todo número que entra no
parecer sai de script, e o script fica anexo ao trabalho.

Regra prática: se um valor apareceu numa frase sem ter saído de uma execução,
ele não pode ir para o documento.

Dados externos (taxa média BACEN, índices de correção, SELIC) são buscados ou
fornecidos, nunca lembrados. Registre no parecer o código da série e a data da
consulta.

## Classificação de lançamentos

Toda linha de fatura ou extrato recebe uma natureza. A classificação é o que
sustenta a segregação entre incontroverso e controvertido.

| Natureza | Tratamento | Razão |
|---|---|---|
| Compra, saque, utilização de crédito | Integra o devido | Contraprestação efetiva |
| Pagamento | Abate o devido | Imputação — CC art. 354 |
| Tributo (IOF, IR na fonte) | Integra o devido | Devido por lei; não se afasta em revisional |
| Juros remuneratórios | Controvertido | Sujeito a recálculo, não a exclusão |
| Juros de mora e multa | Controvertido | Cai só se descaracterizada a mora |
| Tarifa e seguro | Verificar caso a caso | Depende de pactuação e de venda casada |
| Parcela de refinanciamento | **Neutralizar** | Principal já computado na origem |
| Estorno e crédito | Reduz o devido | — |

### Neutralização de refinanciamento

Quando a instituição credita um saldo e o reapresenta parcelado, as parcelas
não são dívida nova. Computá-las junto com as compras de origem duplica o
principal.

Neutralize as parcelas e mantenha as compras. Mas **declare no parecer que
neutralização não é exclusão de encargo** — é medida contra dupla contagem. Sem
essa frase, o assistente da outra parte dirá que você "excluiu principal".

Os juros embutidos no refinanciamento não aparecem em rubrica própria e por
isso escapam da decomposição. Extraia-os pela taxa implícita (Price) e some-os
ao controvertido, em item separado.

## Prova real — obrigatório

A reconstrução tem de fechar contra o valor que a instituição efetivamente
cobra, sem resíduo:

```
consumo faturado e não pago
  + encargos lançados no período
  − principal de refinanciamento ainda não refaturado
  = saldo cobrado na última fatura
```

Se não fechar, há lançamento omitido, duplicado ou mal classificado. **Não
prossiga com diferença aberta.** Investigue até zerar ou registre a diferença
como ressalva expressa, com valor e hipótese de origem.

A prova real é o que distingue um parecer auditável de uma planilha de
alegações. Ela vai no corpo do documento.

## Limitações obrigatórias

Todo parecer traz seção própria com, no mínimo:

- documentos não disponibilizados (contrato, faturas faltantes, extratos);
- cálculos identificados mas não executados por falta de dado externo;
- necessidade de conferência das normas e precedentes em fonte primária;
- ressalva de que a qualificação jurídica cabe ao Juízo.

Omitir limitação conhecida é falha técnica, não zelo comercial.

## Roteamento

| Produto | Satélite |
|---|---|
| Cartão de crédito, cartão consignado (RMC), private label | [[pericia-cartao-credito]] |
| Cheque especial, conta garantida, capital de giro, floor plan | [[pericia-conta-garantida]] |
| CCB, consignado, financiamento de veículo, empréstimo pessoal | [[pericia-emprestimo-financiamento]] |
| Quesitos e impugnação de laudo | [[pericia-quesitos]] |

O satélite herda este núcleo. Não repita aqui o que é específico de produto.

## Fronteiras

Não invada e não seja invadido:

- **[[analisar-fatura-cobranca]]** — cobrança pontual indevida, lançamento não
  reconhecido. Não é recálculo de encargos.
- **[[analisar-contrato-consumo]]** — abusividade de cláusula em geral.
- **[[calcular-valores-consumo]]** — dano moral e repetição de indébito.
  Recebe os números deste parecer, não os produz.
- **[[construir-peticao]]** — a peça. Recebe o parecer pronto, inclusive o
  valor incontroverso exigido pelo art. 330, § 2º do CPC.
- **[[redigir-parecer]]** — parecer jurídico em IRAC. Coisa diferente. Se o
  usuário quer opinião jurídica e não apuração contábil, é lá.
