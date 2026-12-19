<!-- Modelo-base da skill viabilidade-acao-consumidor — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
SAÍDA: Diagnóstico estratégico em ~1 página (Passo 6 do SKILL.md).
Estrutura obrigatória (Bloco 4 do SKILL.md):
  1. Síntese do caso  2. Via recomendada + fundamento  3. Plano B
  4. Cronograma estimado  5. Pleitos prováveis  6. Estimativa de custos
  7. Próximo passo concreto.
Critérios de aceite: via justificada por critério OBJETIVO (matriz do Passo 5);
plano B previsto; cronograma realista; Anti-IA pass aplicado.
Tom: decisão direta + fundamento numérico — nada de "considera-se prudente a
via mais adequada às circunstâncias".
-->

# Diagnóstico Estratégico — {{CLIENTE}} × {{FORNECEDOR}}

**Data:** {{DATA}} | **Responsável:** {{ADVOGADO_RESPONSAVEL}}

## 1. Síntese do caso

{{SINTESE}}
<!-- 2-4 frases: setor, tipo de problema, valor estimado do pleito, urgência.
     Ex.: "Cobrança recorrente pós-cancelamento. Pleito estimado: ~R$ 9.200." -->

| Variável de decisão | Leitura do caso |
|---------------------|-----------------|
| **Setor** | {{SETOR}} <!-- banco / saúde / telecom / aéreo / varejo / e-com --> |
| **Valor pleiteado** | R$ {{VALOR_ESTIMADO}} ({{ACIMA_OU_ABAIXO}} do teto de 40 SM do JEC) |
| **Urgência / dano contínuo** | {{URGENCIA}} <!-- se sim: puxa pra judicial com tutela --> |
| **Tentativa prévia com o fornecedor** | {{TENTATIVA_PREVIA}} <!-- protocolos, datas --> |
| **Complexidade probatória** | {{COMPLEXIDADE}} <!-- documental × perícia (perícia puxa pra Justiça Comum) --> |
| **Hipossuficiência do cliente** | {{HIPOSSUFICIENCIA}} <!-- puxa pra JEC / gratuidade --> |
| **Prescrição (CDC art. 27 — 5 anos)** | limite estimado: {{DATA_LIMITE_PRESCRICAO}} |
| **Decadência (CDC art. 26 — 30/90 dias, se vício)** | {{ANALISE_DECADENCIA}} <!-- reclamação comprovada obsta — § 2º, I --> |
| **Empresa no consumidor.gov.br** | {{CADASTRO_PLATAFORMA}} |
| **Disposição do cliente (audiência/tempo)** | {{DISPOSICAO_CLIENTE}} |

## 2. Via recomendada: **{{VIA_RECOMENDADA}}**

<!-- Nomear a via sem hedging: consumidor.gov.br / Procon / órgão setorial
     (Bacen, ANS, Anatel, Anac) / JEC / Justiça Comum / acordo extrajudicial /
     híbrida (fases). Se híbrida, descrever as fases como no Exemplo 1 do SKILL.md. -->

### Fundamento

{{FUNDAMENTO_VIA}}
<!-- 3-5 bullets ancorados na matriz do Passo 4: tempo, custo, eficácia da via
     para este setor, valor × teto do JEC, urgência × prazo administrativo.
     Lembrete da matriz: vias administrativas NÃO geram dano moral — só obrigação
     corretiva; se o dano moral é parte relevante do pleito, dizer isso aqui. -->

### Por que não {{VIA_DESCARTADA_1}}?

- {{MOTIVO_DESCARTE_1}} <!-- critério objetivo: valor acima/abaixo do teto, urgência, perícia, custo -->

### Por que não {{VIA_DESCARTADA_2}}?

- {{MOTIVO_DESCARTE_2}}

## 3. Plano B

**Se {{GATILHO_PLANO_B}}** <!-- ex.: sem resolução em 15 dias na via administrativa --> → {{VIA_PLANO_B}}.

{{DETALHE_PLANO_B}}
<!-- 1-2 frases: o que muda, o que aproveitar da fase anterior (a recusa
     registrada vira prova de resistência na via judicial). -->

## 4. Cronograma estimado

| Marco | Prazo | Ação |
|-------|-------|------|
| Dia 0 | {{DATA_D0}} | {{ACAO_D0}} <!-- ex.: protocolar consumidor.gov.br + reclamação setorial --> |
| Dia {{D1}} | {{DATA_D1}} | {{ACAO_D1}} <!-- ex.: resposta da empresa na plataforma --> |
| Dia {{D2}} | {{DATA_D2}} | {{ACAO_D2}} <!-- ex.: decisão — aceitar acordo ou seguir pra JEC --> |
| Dia {{D3}} | {{DATA_D3}} | {{ACAO_D3}} <!-- ex.: protocolo judicial --> |
| Dia {{D4}} | {{DATA_D4}} | {{ACAO_D4}} <!-- ex.: audiência una --> |

## 5. Pleitos prováveis

- {{PLEITO_1}} <!-- ex.: repetição do indébito (avaliar dobra) — R$ {{VALOR}} -->
- {{PLEITO_2}} <!-- ex.: declaratória de inexigibilidade — R$ {{VALOR}} -->
- {{PLEITO_3}} <!-- ex.: dano moral — faixa R$ {{FAIXA}} -->
- {{PLEITO_4}} <!-- ex.: obrigação de fazer/não fazer + multa cominatória -->

## 6. Estimativa de custos

| Item | Valor |
|------|-------|
| Honorários ({{MODALIDADE_HONORARIOS}}) | {{ESTIMATIVA_HONORARIOS}} <!-- conforme contrato do escritório — perfil configurar-escritorio --> |
| Custas | {{CUSTAS}} <!-- JEC: zero até 1ª instância; Justiça Comum: {{PERCENTUAL}}; gratuidade se hipossuficiente --> |
| Custo do cliente em tempo | {{CUSTO_TEMPO}} <!-- ex.: 1 audiência presencial -->|

## 7. Próximo passo concreto

**{{QUANDO}}**: {{ACAO_IMEDIATA}}. <!-- uma ação executável hoje, com a skill a chamar —
     ex.: "Hoje: protocolar no consumidor.gov.br + Anatel (chama [[reclamacao-administrativa]])." -->

---

<!-- CHECKLIST INTERNO (não entregar ao cliente sem conferir):
[ ] Via justificada por critério objetivo da matriz — não por intuição.
[ ] Plano B previsto com gatilho claro.
[ ] Prescrição/decadência verificadas — se vencidas, alerta crítico ANTES de tudo.
[ ] Valor × teto do JEC conferido (40 SM; até 20 SM dispensa advogado — Lei 9.099/95).
[ ] Cronograma realista para a comarca/órgão.
[ ] Anti-IA pass aplicado.
-->
