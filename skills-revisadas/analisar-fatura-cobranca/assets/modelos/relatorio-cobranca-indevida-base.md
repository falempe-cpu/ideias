<!-- Modelo-base da skill analisar-fatura-cobranca — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelos dados da análise (Passos 4 a 6 da SKILL.md).
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Estrutura obrigatória (Bloco 4 da SKILL.md): identificação + descrição da cobrança
  indevida + análise de engano justificável (EAREsp 676.608/RS) + cálculo de
  restituição (simples × dobrada) + dano moral aplicável + recomendação de via.
- Critérios de aceite: decisão simples × dobrada justificada; cálculo numérico;
  EAREsp 676.608/RS aplicado com data; anti-IA pass.
- Tom: análise factual e numérica — sem "vislumbra-se possível cobrança indevida".
-->

# Relatório de Cobrança Indevida — {{NOME_CLIENTE}} × {{FORNECEDOR}}

**Data da análise:** {{DATA_ANALISE}}
**Responsável:** {{ADVOGADO_RESPONSAVEL}}
**Setor:** {{SETOR}} <!-- telecom / energia / água / cartão / saúde / e-commerce / outro -->

## 1. Identificação

| Campo | Valor |
|-------|-------|
| **Cliente** | {{NOME_CLIENTE}} — CPF {{CPF_CLIENTE}} |
| **Fornecedor** | {{FORNECEDOR}} — CNPJ {{CNPJ_FORNECEDOR}} |
| **Relação base** | {{CONTRATO_OU_CONTA}} <!-- contrato/linha/conta/cartão + status: vigente/cancelado (data + protocolo) --> |
| **Tipo de cobrança impugnada** | {{TIPO_COBRANCA}} <!-- fatura indevida / duplicada / valor superior / serviço não-contratado / mantida após cancelamento --> |
| **Cliente pagou?** | {{PAGOU_SIM_NAO_PARCIAL}} |

## 2. Descrição da cobrança indevida

{{NARRATIVA_CURTA}} <!-- 1-2 parágrafos: o que foi cobrado, desde quando, por qual canal, com Docs. -->

| Competência / data | Valor (R$) | Status | Doc. |
|--------------------|------------|--------|------|
| {{DATA_1}} | {{VALOR_1}} | {{PAGA_OU_NAO}} | {{DOC_1}} |
| {{DATA_2}} | {{VALOR_2}} | {{PAGA_OU_NAO}} | {{DOC_2}} |
| **Total cobrado** | **{{TOTAL_COBRADO}}** | | |
| **Total pago** | **{{TOTAL_PAGO}}** | | |
| **Cobrado e não pago** | **{{TOTAL_NAO_PAGO}}** | | |

## 3. Análise de engano justificável (EAREsp 676.608/RS)

<!-- Tese da Corte Especial STJ: repetição em dobro cabível sempre que houver pagamento
     indevido, independentemente do elemento volitivo — modulação: fatos pós-30/03/2021.
     Exceção: engano justificável DEMONSTRADO pelo fornecedor (ônus dele).
     Ver references/repeticao-dobrada-earesp-676608.md -->

- **Fatos posteriores a 30/03/2021?** {{SIM_NAO_DATA}}
- **Há engano justificável demonstrável pelo fornecedor?** {{ANALISE_ENGANO}} <!-- ex.: fornecedor notificado com protocolo formal — cobrança mantida por N meses indica falha sistêmica, não erro isolado -->
- **Conclusão:** {{APLICA_DOBRADA_OU_SIMPLES}} <!-- se fatos pré-30/03/2021: regime antigo — má-fé, Súmula 159 STJ -->

## 4. Cálculo de restituição

<!-- Se cliente NÃO pagou: não cabe repetição — só declaratória de inexigibilidade. -->

| Item | Valor (R$) |
|------|------------|
| [SE pagou] Repetição {{SIMPLES_OU_DOBRADA}} ({{TOTAL_PAGO}} × {{FATOR}}) | {{VALOR_REPETICAO}} |
| [SE há valores não pagos] Declaratória de inexigibilidade | ({{TOTAL_NAO_PAGO}} — não a pagar) |
| Correção monetária ({{INDICE}}) desde os pagamentos | {{VALOR_CORRECAO}} |
| Juros de mora ({{REGIME_JUROS}}) <!-- fatos pós-ago/2024: taxa legal da Lei 14.905/2024; anteriores: 1% a.m. — CC art. 406 --> | {{VALOR_JUROS}} |
| **Total de restituição atualizado** | **{{TOTAL_RESTITUICAO}}** |

## 5. Dano moral aplicável

- **Tipo:** {{TIPO_DANO_MORAL}} <!-- ver tabela de parâmetros do Passo 4.3 da SKILL.md e references/parametros-dano-moral-cobranca.md -->
- **Parâmetro STJ:** {{FAIXA_STJ}}
- **Calibragem fina:** {{AGRAVANTES_E_ATENUANTES}} <!-- vulnerabilidade agravada, reincidência, cobrança pós-reclamação formal; Súmula 385 STJ se preexistente -->
- **Valor sugerido:** R$ {{VALOR_DM_SUGERIDO}} [SE não cabe: registrar "mero dissabor — não cabe DM (construção jurisprudencial consolidada do STJ)"]

## 6. Riscos e ressalvas

- [SE aplicável] Prescrição — CDC art. 27 (5 anos): {{ANALISE_PRESCRICAO}}
- [SE aplicável] Súmula 385 STJ (negativação preexistente): {{IMPACTO_385}}
- {{OUTROS_RISCOS}} <!-- ex.: cliente pagou e usou o serviço — enriquecimento sem causa -->

## 7. Recomendação de via

1. {{VIA_1}} <!-- ex.: notificação extrajudicial (assets/modelos/notificacao-cobranca-base.md) — prazo N dias úteis -->
2. {{VIA_2}} <!-- ex.: reclamação administrativa simultânea — Procon / consumidor.gov.br -->
3. {{VIA_3}} <!-- ex.: JEC se valor < 40 SM (acao-juizado-especial) ou Justiça Comum -->
4. **Pleitos sugeridos:** {{PLEITOS}} <!-- repetição + declaratória + DM + multa para cessar cobrança -->
5. **Encaminhamento de cálculo:** memorial completo via calcular-valores-consumo.
