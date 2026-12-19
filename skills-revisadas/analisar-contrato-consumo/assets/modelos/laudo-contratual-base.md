<!-- Modelo-base da skill analisar-contrato-consumo — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelos achados da análise (Passos 4 a 7 da SKILL.md).
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Estrutura obrigatória (Bloco 4 da SKILL.md): identificação do contrato +
  aplicabilidade do CDC + tabela de cláusulas atacáveis + análise detalhada por
  cláusula crítica + súmulas/temas STJ aplicáveis + recomendação de estratégia.
- Priorização: Crítico (nula + alto impacto) / Alto / Médio (zona cinzenta) / Baixo.
- Critérios de aceite: CDC justificado; cada cláusula com fundamento normativo;
  súmulas STJ com texto da tese; priorização objetiva; anti-IA pass.
- Tom: análise técnica, cláusula numerada, fundamento direto — sem "vislumbra-se".
-->

# Laudo Contratual — {{TIPO_CONTRATO}} {{FORNECEDOR}} / {{NOME_CLIENTE}}

**Data da análise:** {{DATA_ANALISE}}
**Responsável:** {{ADVOGADO_RESPONSAVEL}}

## 1. Identificação do contrato

| Campo | Valor |
|-------|-------|
| **Contratante (cliente)** | {{NOME_CLIENTE}} — CPF/CNPJ {{CPF_CNPJ_CLIENTE}} |
| **Fornecedor** | {{FORNECEDOR}} — CNPJ {{CNPJ_FORNECEDOR}} |
| **Tipo de contrato** | {{TIPO_CONTRATO}} <!-- bancário / financiamento / cartão / telecom / saúde / seguro / varejo / e-commerce --> |
| **Nº / identificação** | {{NUMERO_CONTRATO}} |
| **Data de assinatura** | {{DATA_ASSINATURA}} |
| **Vigência / status** | {{VIGENCIA_STATUS}} <!-- vigente / extinto — se extinto, checar prescrição CDC art. 27 (5 anos) --> |
| **Valor / prestações** | {{VALOR_E_PARCELAS}} |
| **Aditivos / renegociações** | {{ADITIVOS}} <!-- renegociação posterior pode purgar abusividade — registrar risco --> |

## 2. Aplicabilidade do CDC

{{JUSTIFICATIVA_CDC}} <!-- consumidor destinatário final (CDC art. 2º) + fornecedor (art. 3º) + súmula do setor: 297 STJ (instituição financeira), 608 STJ (plano de saúde, salvo autogestão), 391 STJ (concessionária). Se cliente PJ: teoria finalista mitigada — vulnerabilidade demonstrada? -->

## 3. Tabela de cláusulas atacáveis

<!-- Uma linha por achado. TODO achado com fundamento normativo. Ordenar por prioridade. -->

| Cláusula | Tipo de abusividade | Norma / Súmula / Tema | Prioridade | Impacto estimado (R$) |
|----------|---------------------|------------------------|------------|------------------------|
| {{NUM_CLAUSULA}} — {{RESUMO}} | {{TIPO_ABUSIVIDADE}} | {{FUNDAMENTO}} | {{PRIORIDADE}} | {{IMPACTO}} |
| … | … | … | … | … |

**Impacto financeiro total estimado (Crítico + Alto):** R$ {{IMPACTO_TOTAL}}

## 4. Análise detalhada — cláusulas críticas

<!-- Um bloco por cláusula Crítica ou Alta. Transcrever o texto da cláusula. -->

### Cláusula {{NUM_CLAUSULA_CRITICA}} — "{{TEXTO_DA_CLAUSULA}}"

1. **O que dispõe:** {{DESCRICAO_OBJETIVA}}
2. **Por que é abusiva:** {{FUNDAMENTACAO_JURIDICA}} <!-- fundamentação conforme references/ da skill (cdc-art-51-clausulas-abusivas.md, sumulas-stj-bancario.md, sumulas-stj-saude.md, tema-958-tarifas-bancarias.md, lei-14454-rol-ans-eresp-1886929.md) e teses aplicáveis ao setor -->
3. **Aplicação ao caso concreto:** {{APLICACAO_CASO_DOC}} <!-- ancorar em documento: fatura, CET, laudo médico -->
4. **Consequência pretendida:** {{NULIDADE_OU_REVISAO}} + {{EFEITO_FINANCEIRO}}

### Cláusula {{NUM_CLAUSULA_CRITICA_2}} — "{{TEXTO_DA_CLAUSULA_2}}"

{{ANALISE_CLAUSULA_2}}

## 5. Cláusulas analisadas e consideradas lícitas

| Cláusula | Conteúdo | Status |
|----------|----------|--------|
| {{NUM}} | {{RESUMO}} | Lícita [SE ressalva: — {{RESSALVA}}] |

## 6. Súmulas e Temas STJ aplicáveis ao caso

<!-- Listar somente os que sustentam achados deste laudo, com o texto da tese — ver references/ da skill -->

- {{SUMULA_OU_TEMA_1}}: {{TEXTO_TESE_1}}
- {{SUMULA_OU_TEMA_2}}: {{TEXTO_TESE_2}}

## 7. Riscos e ressalvas

- [SE PJ] {{RISCO_TEORIA_FINALISTA}} <!-- CDC condicionado à vulnerabilidade demonstrada -->
- [SE contrato extinto] {{RISCO_PRESCRICAO}} <!-- CDC art. 27 — 5 anos -->
- [SE renegociação] {{RISCO_PURGA_ABUSIVIDADE}}
- [SE cláusula já judicializada] {{RISCO_COISA_JULGADA}}
- {{OUTROS_RISCOS}}

## 8. Documentos complementares a solicitar

- [ ] {{DOC_COMPLEMENTAR_1}} <!-- ex.: CET destacado, planilha de evolução do saldo, extrato de tarifas -->
- [ ] {{DOC_COMPLEMENTAR_2}}

## 9. Recomendação de estratégia

1. {{ESTRATEGIA_1}} <!-- ex.: acordo extrajudicial com o laudo + pleito de restituição — prazo -->
2. {{ESTRATEGIA_2}} <!-- ex.: notificação extrajudicial (assets/modelos/notificacao-extrajudicial-base.md) -->
3. {{ESTRATEGIA_3}} <!-- ex.: ajuizar — indicar wrapper adequado + pré-cálculo via calcular-valores-consumo -->
