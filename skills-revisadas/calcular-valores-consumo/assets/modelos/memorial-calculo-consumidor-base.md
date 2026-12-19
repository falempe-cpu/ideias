<!-- Modelo-base da skill calcular-valores-consumo — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pela saída de scripts/calcular_valores_consumo.py.
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Estrutura obrigatória (Bloco 4 da SKILL.md): dados + cálculo + 3 cenários de dano
  moral + valor da causa + decisão JEC × Justiça Comum.
- Critérios de aceite: cálculo determinístico via script; banda STJ explicitada;
  cenários hierarquizados; anti-IA pass.
- Se o script não existir: cálculo manual com TODA a memória aberta + aviso destacado.
- Tom: memorial é numérico e factual, sem floreio.
-->

# Memorial de Cálculo — {{NOME_CLIENTE}} × {{FORNECEDOR}}

**Data do cálculo:** {{DATA_CALCULO}}
**Pleitos calculados:** {{LISTA_PLEITOS}} <!-- repetição / declaratória / dano moral / obrigação de fazer -->

## 1. Dados de entrada

| Campo | Valor |
|-------|-------|
| **Valor cobrado indevidamente** | R$ {{VALOR_COBRADO}} |
| **Valor efetivamente pago** | R$ {{VALOR_PAGO}} |
| **Período** | {{DATA_INICIO}} a {{DATA_ATUALIZACAO}} |
| **Repetição dobrada aplicável?** | {{SIM_NAO}} <!-- EAREsp 676.608/RS — fato pós-30/03/2021 + sem engano justificável --> |
| **Tipo de dano moral** | {{TIPO_DM}} <!-- negativação / saúde / telecom / aéreo / cobrança vexatória / outro --> |
| **Índice de correção** | {{INDICE}} <!-- IPCA default — índice legal desde a Lei 14.905/2024 --> |
| **Regime de juros** | {{REGIME_JUROS}} <!-- taxa legal Lei 14.905/2024 (fatos pós-ago/2024) ou 1% a.m. (anteriores — CC art. 406) --> |

## 2. [SE repetição] Repetição do indébito (CDC art. 42, §único)

**EAREsp 676.608/RS (Corte Especial STJ):** {{JUSTIFICATIVA_DOBRADA}} <!-- aplicável/não + data dos fatos + engano justificável — ver references/repeticao-dobrada-earesp-676608.md -->

| Pagamento indevido | Data | Valor (R$) | {{SIMPLES_OU_EM_DOBRO}} (R$) |
|--------------------|------|------------|------------------------------|
| {{PARCELA_1}} | {{DATA_1}} | {{VALOR_1}} | {{VALOR_1_CALC}} |
| {{PARCELA_2}} | {{DATA_2}} | {{VALOR_2}} | {{VALOR_2_CALC}} |
| **Subtotal repetição** | | **{{SUBTOTAL_BASE}}** | **{{SUBTOTAL_REPETICAO}}** |

### Correção + juros até {{DATA_ATUALIZACAO}}

- Correção ({{INDICE}} acumulado {{PERCENTUAL_CORRECAO}}): R$ {{VALOR_CORRIGIDO}}
- Juros ({{REGIME_JUROS}}, desde {{TERMO_INICIAL_JUROS}}): R$ {{VALOR_JUROS}}
- **Repetição atualizada:** **R$ {{TOTAL_REPETICAO_ATUALIZADA}}**

## 3. [SE declaratória] Declaratória de inexigibilidade

- Valores cobrados e não pagos: R$ {{TOTAL_INEXIGIVEL}} (declarar inexigíveis — não compõem restituição).

## 4. [SE obrigação de fazer] Valor da obrigação

- {{DESCRICAO_OBRIGACAO}}: R$ {{VALOR_OBRIGACAO}} <!-- ex.: custo do tratamento/produto/serviço — compõe o valor da causa -->

## 5. [SE dano moral] Dano moral — 3 cenários

**Tipo:** {{TIPO_DM_DETALHADO}}
**Banda STJ:** R$ {{FAIXA_MIN}} - {{FAIXA_MAX}} / mediana R$ {{MEDIANA}} <!-- tabela por sub-nicho do Passo 4 da SKILL.md; ver references/parametros-dano-moral-stj-consumidor.md -->
**Calibragem fina:** <!-- agravantes elevam; Súmula 385 e resolução parcial reduzem -->
- {{FATOR_CALIBRAGEM_1}}
- {{FATOR_CALIBRAGEM_2}}

| Cenário | Valor (R$) | Fundamento |
|---------|------------|------------|
| Mínimo | {{DM_MINIMO}} | {{FUNDAMENTO_MINIMO}} |
| **Médio** | **{{DM_MEDIO}}** | {{FUNDAMENTO_MEDIO}} |
| Máximo | {{DM_MAXIMO}} | {{FUNDAMENTO_MAXIMO}} |

**Recomendado pleitear:** R$ {{DM_RECOMENDADO}} — {{JUSTIFICATIVA_RECOMENDACAO}} <!-- Súmula 326 STJ: condenação inferior ao pedido de DM não gera sucumbência recíproca -->

[SE mero dissabor] **Dano moral não recomendado** — {{JUSTIFICATIVA_MERO_DISSABOR}} <!-- construção jurisprudencial consolidada do STJ, sem súmula específica; ver references/mero-dissabor-jurisprudencia-stj.md -->

## 6. Valor da causa

| Componente | Valor (R$) |
|------------|------------|
| [SE repetição] Repetição atualizada | {{TOTAL_REPETICAO_ATUALIZADA}} |
| [SE declaratória] Inexigibilidade | {{TOTAL_INEXIGIVEL}} |
| [SE obrigação] Valor da obrigação | {{VALOR_OBRIGACAO}} |
| [SE dano moral] Dano moral pleiteado | {{DM_RECOMENDADO}} |
| **VALOR DA CAUSA** | **R$ {{VALOR_CAUSA}}** |

## 7. Decisão JEC × Justiça Comum

- Teto do JEC: 40 SM = R$ {{TETO_40SM}} ({{ANO_REFERENCIA}} — valor do SM vigente: conferir no ano do ajuizamento).
- **Conclusão:** {{JEC_OU_COMUM}} <!-- se < 20 SM, registrar dispensa de advogado (Lei 9.099 art. 9º); no JEC não há honorários de sucumbência em 1º grau (Lei 9.099 art. 55, salvo má-fé); perícia complexa recomenda Justiça Comum independentemente do valor -->

## 8. Premissas e ressalvas

1. Cálculo gerado por `scripts/calcular_valores_consumo.py` (determinístico) em {{DATA_CALCULO}}. <!-- se manual: aviso destacado "Cálculo feito sem o script determinístico — confira a aritmética antes de usar" + memória aberta -->
2. [SE aplicável] Risco de sucumbência recíproca em pedidos líquidos super-pedidos (CPC art. 86): {{ANALISE_SUPERPEDIDO}}
3. [SE aplicável] Prescrição — CDC art. 27 (5 anos): {{ANALISE_PRESCRICAO}}
4. {{OUTRAS_PREMISSAS}}
