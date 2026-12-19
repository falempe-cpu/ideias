# Método de análise

O objetivo não é encontrar o maior número de pontos. É encontrar os que resistem ao perito e ao advogado adversário — e saber dizer quanto vale cada um.

## 1. Inventário

Liste todo documento dos autos com: página do PDF, ID, emissor, data de emissão, data de referência do conteúdo (nem sempre coincidem), assinado ou não, unilateral ou bilateral.

Liste todo documento em poder da parte que não está nos autos. Documentos regulatórios (extratos oficiais, demonstrativos exigidos por órgão regulador, comunicações formais) valem mais que qualquer outra prova porque o adversário não pode negar-lhes autoria.

Para cada valor que a peça adversária adota, anote a **fonte declarada** (o que o memorial diz que usou) e vá conferir se a fonte diz aquilo, naquela data.

## 2. Os cinco cruzamentos que mais rendem

### 2.1 Data declarada × data real
O memorial diz "saldo em 17/03/2025 = X". Vá ao documento-fonte e encontre X. Em que data X aparece? Se aparece em 19/05/2025, o memorial retroagiu 63 dias e cobrou encargos duas vezes sobre esse período.

Sinal de alerta: memoriais com opção "retroagir" ou "aplicar desde" nos parâmetros; valores que batem ao centavo com documentos de data posterior; contagem de dias que, feita para trás, chega exatamente na data-base declarada.

### 2.2 O que há dentro do "principal"
Antes de aceitar um valor como principal, decomponha-o. Pergunte: contém juros futuros (somatório de parcelas vincendas)? Contém multa (parcela × 1,02)? Contém juros de inadimplência já lançados? Se sim, qualquer encargo novo sobre esse valor é encargo sobre encargo.

Teste: divida parcelas consecutivas. Razão constante igual a 1/(1+i) indica valor presente descontado. Valores iguais em todas as parcelas indicam somatório nominal.

### 2.3 Coerência interna dos documentos regulatórios
Se há dois documentos oficiais do mesmo emissor em datas diferentes, aplique a taxa contratual ao primeiro pelo intervalo até o segundo. Se chegam perto (< 2–3%), os dois são coerentes entre si e o documento adotado pelo adversário é que destoa. Esse teste transforma "eu discordo do critério" em "o próprio emissor mantém dois critérios e escolheu o maior".

### 2.4 Critério declarado × critério executado
Todo memorial declara parâmetros. Refaça a conta pelo parâmetro declarado. "k inteiro = 13 meses" calculado sobre 13,87 meses é erro autoevidente, pequeno em valor e grande em efeito sobre a credibilidade do memorial.

Compare também o modelo com o objeto: memorial que diz "não há amortizações" aplicado a operação em 36 parcelas está usando o template errado.

### 2.5 Originação
Reconstitua a operação a partir das condições declaradas. Valor presente das parcelas à taxa declarada = quanto? Bate com o que foi creditado mais os encargos discriminados? Diferença residual sugere encargo embutido não informado. Mas verifique antes a hipótese inocente (período de carência maior no primeiro intervalo, convenção de dias).

## 3. Auditoria — o que derrubou achados em casos anteriores

Antes de dar um achado por bom, submeta-o a estes testes. Cada um corresponde a um erro real cometido e corrigido.

| Teste | O erro que ele pega |
|---|---|
| **As grandezas são comparáveis?** | Comparar valor presente (R$ 133 mil) com somatório bruto (R$ 170 mil) e dizer que "a dívida diminuiu". Métricas diferentes não se opõem; o que se opõe é a escolha de uma delas. |
| **Contradigo a mim mesmo?** | Afirmar que o valor é de 11/06 e, três parágrafos depois, que "saltou R$ 18 mil em 17 dias" a partir de 15/03. Se o valor é de junho, o intervalo é de 88 dias. |
| **O lançamento altera o saldo?** | Lançamentos pareados (crédito e débito de igual valor, mesma data) são reclassificação interna. Não é multa embutida, não é cobrança. |
| **A soma de duas taxas dá a terceira?** | 5,11% + 1% = 6,11%. Se a comissão de permanência é 6,11% e o memorial cobra 5,11% + 1%, não há duplicação da taxa — há só o problema da base e da cumulação com multa. |
| **O saldo rotativo subiu por uso?** | Cheque especial, cartão, conta garantida: sem os extratos do período, crescimento de saldo é inconclusivo. Peça os extratos antes de afirmar "sem lastro". |
| **O pagamento "oculto" já está no saldo?** | Variação de campo entre dois documentos pode ser pagamento já registrado em terceiro documento. Some todos os pagamentos e compare com o campo consolidado antes de afirmar omissão. |
| **Qual o melhor argumento contrário?** | "O documento é meramente informativo de liquidação antecipada, não é o saldo da dívida vencida." Se o argumento é bom, ele vai para a seção de riscos, não para o silêncio. |

## 4. Classificação

Depois da auditoria, cada achado sobrevivente recebe:

**Grupo:** aritmética verificável (qualquer pessoa confere em minutos) ou dependente de tese (é argumento, ainda que forte).

**Peso:**
- *Alto* — sustenta outros achados, ou vale mais de ~10% do excesso total, ou é questão processual de efeito imediato (honorários em duplicidade).
- *Médio* — valor relevante mas alcance depende de interpretação.
- *Baixo* — valor pequeno; entra porque é verificação imediata ou porque completa o quadro.

**Reflexo em reais**, estimado, com remissão à linha do dimensionamento.

**Página** dos autos onde o leitor confere.

## 5. Dimensionamento em hipóteses

Nunca entregue um número só. O advogado precisa saber quanto sobrevive se a tese cair e quanto pode oferecer como incontroverso.

Sempre quatro hipóteses, da mais próxima ao critério do adversário para a mais conservadora:

1. Mesmos critérios do adversário, corrigida só a base.
2. Idem, sem a rubrica processualmente impugnável em separado (honorários embutidos).
3. Sem essa rubrica e com o capital efetivamente recebido menos pagamentos, no objeto principal — **com a ressalva** de que mistura grandezas se os pagamentos foram apropriados como juros.
4. Só correção monetária — com a fórmula aberta e, se o índice não estiver disponível, tabela de fatores plausíveis em vez de número inventado.

Abra a conta linha a linha em bloco monoespaçado. Mantenha deliberadamente as rubricas impugnáveis à parte (multa, honorários) na hipótese 1 e diga que é um piso, não um teto.

Recalcule tudo por script. Registre a memória de cálculo no próprio documento.

## 6. O que fazer com o que não se sabe

- Índice de correção não disponível → fórmula + fatores plausíveis + "o perito substitui pelo oficial".
- Extratos de um período faltando → lacuna explícita na seção "o que posso providenciar", com a parte assumindo o compromisso.
- Existência de contrato assinado incerta → seção de riscos, com o que muda e o que não muda se ele aparecer.
- Aplicabilidade de regime jurídico (CDC a cooperativa, por exemplo) → mencionar como dúvida ("li que existe discussão sobre… não sei avaliar o estado atual") e sugerir que os argumentos não dependam exclusivamente dele.
- Dado pessoal da parte que não pode ser verificado (cargo, renda) → escrever a partir dos documentos e sinalizar na resposta para a parte conferir.
