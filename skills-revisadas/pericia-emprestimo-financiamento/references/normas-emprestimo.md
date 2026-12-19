# Normas — empréstimo e financiamento

> **Verificado até:** conhecimento de maio/2026, sem consulta a fonte primária.
> Antes de citar qualquer item abaixo em documento que será protocolado,
> confira redação e vigência no sítio oficial (BACEN, Planalto, STJ, STF).
> Este arquivo orienta o raciocínio; não é fonte.

Complementa `pericia-core/references/vigencia-normativa.md`, que traz o que é
comum a todos os produtos: capitalização no SFN, taxa de juros, encargos de
inadimplência, tributos e processo. **Leia aquele primeiro.** Aqui está só o
que é próprio de operação fechada.

## Como usar

Mesma regra do núcleo: fixe a data da contratação e selecione a norma vigente
naquela data. Em cadeia de refinanciamentos, cada elo tem a sua data e pode
estar sob regra distinta do elo seguinte.

---

## Capitalização — teste aplicável aqui

| Referência | Conteúdo |
|---|---|
| Súmula 539/STJ | Capitalização com periodicidade inferior a um ano admitida em contratos celebrados após 31/03/2000, desde que expressamente pactuada |
| Súmula 541/STJ | Previsão de taxa anual superior ao duodécuplo da mensal é suficiente para caracterizar a pactuação expressa |

O teste do duodécuplo está automatizado no motor de cálculo. Se a anual supera
doze vezes a mensal, a tese de capitalização tende a falhar — e insistir nela
consome a credibilidade que seria útil nos pontos aritméticos.

## Taxa de juros

| Referência | Conteúdo |
|---|---|
| Súmula 530/STJ | Não comprovada a taxa pactuada, aplica-se a taxa média de mercado da modalidade, salvo se a cobrada for mais vantajosa ao devedor |
| Res. CMN 3.517/2007 | Obrigatoriedade de informação do Custo Efetivo Total (CET) |

A Súmula 530 é a razão de a ausência de contrato não inviabilizar o trabalho.
Ela também é o motivo de a escolha da série do BACEN precisar estar certa: a
taxa média da modalidade errada é premissa errada.

## Tarifas

| Referência | Conteúdo |
|---|---|
| Res. CMN 3.518/2007 | Disciplina a cobrança de tarifas; base da vedação de TAC e TEC a partir de 30/04/2008 |
| Res. CMN 3.919/2010 | Consolida a disciplina de tarifas em operações com pessoas físicas |
| Tema 618/STJ | Tarifa de cadastro admitida no início do relacionamento |
| Tema 958/STJ | Tarifa de avaliação do bem e despesa de registro do contrato — validade condicionada à efetiva prestação do serviço e à comprovação |

O ponto atacável em avaliação e registro é de fato, não de direito: houve
serviço, e há prova dele? Peça o laudo de avaliação e o comprovante de
registro. A ausência é o achado.

## Seguro

| Referência | Conteúdo |
|---|---|
| Tema 972/STJ | Venda casada caracterizada quando não há liberdade de escolha da seguradora |

Ataque a ausência de alternativa, não a contratação. Seguro prestamista
livremente escolhido é serviço regular.

## Quitação e amortização antecipada

| Referência | Conteúdo |
|---|---|
| CDC art. 52, § 2º | Liquidação antecipada com redução proporcional dos juros |
| Res. CMN 3.516/2007 | Veda a cobrança de tarifa por liquidação antecipada |

Redução proporcional significa trazer as parcelas vincendas a valor presente
pela taxa do contrato. Cobrar a soma bruta das vincendas, ou aplicar desconto
arbitrado pela instituição, é cobrar juros ainda não incorridos. O motor
calcula o valor presente e a diferença.

## Mora e revisional

| Referência | Conteúdo |
|---|---|
| Súmula 380/STJ | A simples propositura da revisional não inibe a caracterização da mora |
| Súmula 381/STJ | Nos contratos bancários é vedado ao julgador conhecer de ofício da abusividade das cláusulas |

A Súmula 381 é a razão prática de o parecer precisar discriminar cada ponto:
o que não for postulado não será apreciado.

## Consignado

| Referência | Conteúdo |
|---|---|
| Lei 10.820/2003 | Consignação em folha para empregados regidos pela CLT |
| Lei 8.213/1991, art. 115 | Descontos em benefício previdenciário |

**Margem consignável e teto de taxa mudaram várias vezes**, diferem por espécie
de benefício e são fixados por atos infralegais revistos com frequência. Não
cite percentual nem teto de memória em hipótese alguma: localize o ato vigente
na data da contratação. Este é o item deste arquivo com maior risco de estar
desatualizado.

## Financiamento com alienação fiduciária

| Referência | Conteúdo |
|---|---|
| Dec.-Lei 911/1969 | Regime da alienação fiduciária em garantia; alterado pela Lei 13.043/2014 |
| Súmula 72/STJ | Comprovação da mora é imprescindível à busca e apreensão |
| Súmula 245/STJ | A notificação para comprovar a mora dispensa a indicação do valor do débito |
| Tema 722/STJ | Purgação da mora e integralidade da dívida — confirmar o alcance atual |

Nada disso é objeto do parecer técnico. Está aqui para que o perito reconheça o
contexto processual e não invada matéria de direito. A tese vai para
[[construir-peticao]].

## Arrendamento mercantil — fora de escopo

Leasing tem regime, terminologia e jurisprudência próprios, incluindo a
discussão sobre VRG antecipado. Esta skill não o cobre. Registre como fora de
escopo em vez de improvisar.
