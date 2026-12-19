---
name: pericia-emprestimo-financiamento
description: "Perícia em operação de crédito fechada (CCB, consignado, financiamento de veículo, empréstimo pessoal): decompõe o valor financiado, extrai a taxa efetivamente praticada, remonta a tabela de amortização, trata cadeias de refinanciamento, apura o saldo correto de quitação antecipada e entrega parecer com planilha auditável. Acione quando o pedido falar em perícia, pericial, perito ou laudo sobre empréstimo ou financiamento (\"perícia na CCB\", \"laudo do financiamento do carro\"), quando chamada pelo nome ou pela pericia-core. Menção isolada a empréstimo, consignado, parcela, juros, tarifa ou revisional pertence a analisar-contrato-consumo, analisar-fatura-cobranca e calcular-valores-consumo; na dúvida, prefira essas."
---

# Perícia em empréstimo e financiamento

## Gate de ativação — verificar antes de tudo

Só opere se uma destas for verdadeira:

1. A mensagem contém "perícia", "pericial", "perito" ou "laudo".
2. O usuário chamou esta skill pelo nome.
3. Você foi acionado por [[pericia-core]] dentro de um trabalho já iniciado.

Nenhuma verdadeira: NÃO execute. Responda em uma linha — "Isso parece trabalho
de perícia. Confirma que quer a [[pericia-emprestimo-financiamento]]?" — e
pare. Não analise, não peça contrato, não calcule.

## Herança

Esta skill herda [[pericia-core]]: classificação de lançamentos, datação
normativa, gate de viabilidade, cálculo determinístico, prova real, estrutura
do parecer e limitações obrigatórias. Leia o núcleo antes. O que está abaixo é
só o que é específico de operação fechada.

A diferença estrutural em relação ao cartão: aqui não há conta que evolui mês a
mês conforme o uso. Há um valor entregue numa data, um custo pactuado e um
fluxo de parcelas fixado na origem. O trabalho não é reconstruir uma conta, é
**provar que o fluxo cobrado não decorre do que foi pactuado**.

---

## Passo 0 — Produto, credor e modalidade

Três definições antes de qualquer número. Errar qualquer uma compromete o
parecer inteiro.

**Produto.** Confirme que é operação fechada. Cartão consignado com RMC não é
empréstimo, por mais que o desconto em folha se pareça com parcela — vá para
[[pericia-cartao-credito]]. Cheque especial e conta garantida vão para
[[pericia-conta-garantida]]. Arrendamento mercantil tem regime próprio e não
está coberto aqui: registre como fora de escopo.

**Credor.** Mesmo teste do núcleo: integra o SFN? Consulte o cadastro do BACEN,
não presuma pelo nome. Correspondente bancário e fintech que originam operação
em nome de instituição autorizada não são o credor — o credor é quem consta da
cédula.

**Modalidade.** É o que define contra qual série do BACEN a taxa será
comparada, e é onde mais se erra. Consignado INSS, consignado público,
consignado privado, financiamento de veículo PF, crédito pessoal não consignado
— cada um tem série própria e taxas médias muito distintas. Comparar um
consignado com a série de crédito pessoal infla artificialmente a diferença e
entrega ao assistente da outra parte o argumento que derruba o trabalho.

Registre no parecer o código da série, a modalidade e a data da consulta.

## Passo 1 — Checklist documental

Essencial:
- Contrato ou cédula, com o quadro-resumo: valor liberado, valor financiado,
  taxa mensal e anual, prazo, valor da parcela, CET.
- Comprovante de crédito em conta, que revela o valor **efetivamente recebido**.
  É o documento que costuma contradizer o quadro-resumo.

Desejável, e cuja falta vira ressalva:
- Demonstrativo de evolução do saldo devedor.
- Extrato de pagamentos, com datas.
- Para consignado: contracheque ou extrato do benefício, e o histórico de
  averbações.
- Contratos anteriores, quando houve refinanciamento.

Sem contrato, o trabalho ainda é possível a partir do valor creditado, do valor
e do número das parcelas: a taxa se extrai do fluxo. Mas a ausência do
instrumento impede afirmar o que foi pactuado, e essa limitação vai expressa.

## Passo 2 — Decompor o valor financiado

Este é o passo que define o caso. Separe:

| Componente | Tratamento |
|---|---|
| Valor líquido creditado ao mutuário | Incontroverso |
| IOF | Tributo, integra o devido — não se afasta em revisional |
| Tarifa de cadastro, avaliação, registro | Controvertido, caso a caso |
| Seguro prestamista e assemelhados | Controvertido, caso a caso |
| Saldo de contrato anterior quitado | Ver Cadeia de refinanciamentos |

A soma é o valor financiado, e é sobre ele que os juros correm.

**O custo embutido cobra juros sobre si mesmo.** Uma tarifa de R$ 900 num
contrato de 48 meses a 2,25% ao mês não custa R$ 900: custa a tarifa mais os
juros que ela gera ao longo de todo o prazo. Quantifique os dois valores em
separado no parecer. É a diferença entre pedir a devolução de uma tarifa e
demonstrar o que ela efetivamente custou.

## Passo 3 — Reconstrução

Use `scripts/reconstruir_emprestimo.py`. Nunca some à mão.

```bash
python3 scripts/reconstruir_emprestimo.py caso.json
python3 scripts/reconstruir_emprestimo.py caso.json --tabela   # tabela completa
python3 scripts/reconstruir_emprestimo.py --autoteste          # antes de confiar
```

O JSON de entrada traz `operacao` (valor líquido, custos financiados, prazo,
parcela, taxa contratada, sistema), `cenarios` (taxa média do BACEN) e,
opcionalmente, `saldo_devedor_informado`. O script devolve a composição do
financiado, três taxas distintas, o teste do duodécuplo, a tabela de
amortização, o saldo correto de quitação, os cenários de recálculo e a prova
real.

O autoteste tem três blocos: âncoras conferíveis à mão contra a fórmula da
Price e do SAC, regressão sobre um caso completo e uma prova real negativa, que
precisa reprovar um saldo inflado. **Se falhar, o motor regrediu — não use em
trabalho real até corrigir.**

O caso de regressão é sintético, construído para o teste. Não é caso real
conferido contra contrato, e não serve de referência sobre prática de mercado.

### As três taxas

O script devolve três, e confundi-las é erro comum:

- **Taxa sobre o valor financiado** — o que a instituição efetivamente cobra
  pelo dinheiro. É a que se compara com a taxa contratada.
- **Taxa sobre o valor líquido** — o custo real de quem recebeu. Aproxima o CET
  e é a que se compara com o CET informado no contrato.
- **Taxa contratada** — a declarada no quadro-resumo.

Quando a parcela cobrada não decorre da taxa contratada aplicada ao valor
financiado, há custo não explicado. Investigue antes de concluir: costuma ser
carência, arredondamento de prazo, tarifa não declarada ou taxa efetivamente
praticada acima da informada. Só a última é tese; as outras têm explicação
legítima e afirmá-las sem checar destrói a credibilidade do parecer.

## Passo 4 — Pontos atacáveis

Percorra todos. Cada um vira subitem do item 10 do parecer, com norma, teste e
consequência. Consulte `references/normas-emprestimo.md` e confira a vigência
em fonte primária antes de citar.

1. **Divergência entre taxa praticada e taxa contratada.** O teste do script.
   Quando existe, é o ponto mais forte do trabalho, porque é aritmético e não
   comporta réplica retórica.
2. **Taxa praticada acima da média de mercado.** Confronte com a série do BACEN
   da modalidade correta, na data da contratação. Súmula 382/STJ exige
   demonstração de abusividade em concreto: excesso pequeno não sustenta tese.
3. **Capitalização.** Aplique o teste do duodécuplo antes de discutir. Se a
   taxa anual contratada supera doze vezes a mensal, a capitalização está
   expressamente pactuada e atacá-la tende a falhar. Redirecione o esforço para
   a taxa e para as tarifas.
4. **Tarifas.** Cadastro tem tratamento distinto de avaliação do bem e de
   registro do contrato. Para as duas últimas, o ponto de fato é se o serviço
   foi efetivamente prestado e comprovado — não a existência da cláusula.
5. **Seguro prestamista.** O ataque é a ausência de liberdade de escolha da
   seguradora, não a contratação em si. Levante se houve oferta de alternativa.
6. **Custo do custo.** Os juros incidentes sobre as tarifas e seguros
   embutidos, quantificados em separado.
7. **CET informado × CET apurado.** Divergência relevante indica custo não
   declarado.
8. **Quitação antecipada.** Compare o saldo cobrado com o valor presente das
   parcelas vincendas. Cobrar a soma bruta das vincendas é cobrar juros ainda
   não incorridos.
9. **Encargos de mora.** Regime do núcleo, com atenção à data.
10. **Sistema de amortização.** Verifique se o sistema aplicado corresponde ao
    contratado. A tese de que a Price é anatocismo por natureza está
    consolidada em sentido contrário: não a levante como tese central.

## Passo 5 — Recálculo e cenários

O script devolve os cenários já calculados. No parecer, apresente-os como
hipóteses de recálculo, nunca como conclusão. A escolha do critério é do Juízo,
e um parecer que apresenta um único número como "o valor correto" está
decidindo no lugar dele.

Apure as diferenças e proponha a compensação. Havendo pagamento em excesso,
entregue o número a [[calcular-valores-consumo]], que cuida de repetição.

## Cadeia de refinanciamentos

O padrão mais comum em consignado, e o que mais engana. Cada refinanciamento
quita o contrato anterior e devolve um troco ao mutuário. O valor de face do
novo contrato não é dinheiro novo: é, em boa parte, saldo rolado.

Reconstrua a cadeia inteira e separe, em cada elo, quanto foi liberado de fato
ao mutuário e quanto apenas migrou. O principal para fins de perícia é a soma
dos valores efetivamente recebidos, não a soma das faces. Sem isso, o parecer
duplica principal — que é o mesmo erro que a neutralização de refinanciamento
evita no cartão.

**Limitação declarada do motor:** o script apura um contrato por vez. Para uma
cadeia, rode um caso por elo e consolide, registrando a consolidação como
memória de cálculo própria e a ausência de automação como ressalva.

## Consignado

Três especificidades:

**Margem.** Verifique se a averbação respeitava o limite vigente **na data de
cada contratação**. Os percentuais mudaram várias vezes e diferem por espécie
de benefício. Não cite percentual de memória: confira a norma vigente naquela
data.

**Teto de taxa.** Para benefícios do INSS há teto fixado por ato próprio,
revisto periodicamente. Operação contratada acima do teto vigente na data é
achado objetivo e forte. Confirme o teto da data, não o atual.

**Desconto em folha não é garantia de regularidade.** O desconto prova o
pagamento, não a licitude do encargo. E prova a data exata de cada pagamento, o
que torna a reconstrução mais confiável do que em qualquer outro produto.

## Financiamento de veículo

**Tarifas são o núcleo do caso.** Avaliação do bem e registro do contrato
concentram a maior parte dos achados. O teste é a comprovação da prestação do
serviço.

**Busca e apreensão em curso muda a urgência, não o método.** O parecer serve
para demonstrar o valor incontroverso. Não opine sobre purgação, integralidade
ou consequências processuais: é matéria de direito, e vai para
[[construir-peticao]].

**Não confunda com arrendamento mercantil.** Regime, terminologia e
jurisprudência são outros. Fora de escopo aqui.

## Saída

Parecer nos doze itens de `pericia-core/references/estrutura-parecer.md`, mais:

- planilha com a tabela de amortização completa, célula a célula, e as tabelas
  dos cenários de recálculo;
- o JSON de entrada e a saída do script, como anexo de rastreabilidade.

O documento fecha com bloco de assinatura em branco. Nome, CRC e CNPC nunca são
preenchidos por esta skill.
