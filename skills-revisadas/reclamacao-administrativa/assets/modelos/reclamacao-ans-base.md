<!-- Modelo-base da skill reclamacao-administrativa — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
CANAL: ANS (planos de saúde) — formulário + provas + indicação da Resolução violada.
Quando usar: descumprimento da Lei 9.656/98 (negativa de cobertura, prazos de
atendimento, reajuste, cancelamento unilateral, rede credenciada).
Prazo típico de resposta: 30-60 dias. Eficácia: média-alta.
Atenção: em urgência médica, a via administrativa NÃO substitui a tutela judicial —
avaliar paralelo (ver Exemplo 2 do SKILL.md). Reclamação NÃO suspende prescrição (CDC art. 27).
Dados de saúde são sensíveis (LGPD) — anexar somente o necessário à demonstração.
-->

# Reclamação Administrativa — ANS

## Identificação

| Campo | Valor |
|-------|-------|
| **Beneficiário(a)** | {{NOME_CONSUMIDOR}}, CPF {{CPF_CONSUMIDOR}} |
| **Contato** | {{EMAIL_CONSUMIDOR}} / {{TELEFONE_CONSUMIDOR}} |
| **Operadora** | {{RAZAO_SOCIAL_OPERADORA}}, CNPJ {{CNPJ_OPERADORA}} — registro ANS {{REGISTRO_ANS}} |
| **Plano / contrato** | {{TIPO_PLANO}} <!-- individual/familiar, coletivo por adesão, coletivo empresarial --> — contrato nº {{NUMERO_CONTRATO}} |
| **Vínculo desde** | {{DATA_INICIO_VINCULO}} |
| **Categoria do problema** | {{CATEGORIA}} <!-- negativa de cobertura / prazo de atendimento / reajuste / cancelamento unilateral / rede credenciada --> |

## Descumprimento identificado

{{DESCUMPRIMENTO_IDENTIFICADO}}
<!-- Indicar o dispositivo da Lei 9.656/98 e a Resolução ANS violada, conforme
     references/ da skill e a análise feita no atendimento. A indicação da norma
     é requisito de eficácia desta via (Passo 4.4 do SKILL.md) — mas não inventar:
     se não confirmada, descrever a conduta e o dever descumprido. -->

## Fatos

<!-- Cronologia estrita, um evento por item, ancorado em documento.
     Em negativa de cobertura: prescrição médica fundamentada + data do pedido +
     data e teor exato da negativa são o núcleo probatório. -->

1. Sou beneficiário(a) do plano da operadora desde {{DATA_INICIO_VINCULO}}, com mensalidades em dia (Doc. 01).
2. {{FATO_INDICACAO_MEDICA}} <!-- ex.: em {{DATA}}, recebi diagnóstico de {{QUADRO_CLINICO}} — laudo do(a) Dr(a). {{MEDICO}}, CRM {{CRM}} (Doc. 02) -->
3. {{FATO_SOLICITACAO}} <!-- ex.: em {{DATA}}, solicitei autorização para {{PROCEDIMENTO_MEDICAMENTO}} (Doc. 03 — prescrição + justificativa técnica) -->
4. {{FATO_NEGATIVA}} <!-- ex.: negativa em {{DATA}}, com fundamento exclusivo "{{TEOR_NEGATIVA}}" (Doc. 04 — resposta por escrito; se verbal, exigir por escrito antes) -->
5. {{FATO_TENTATIVAS}} <!-- protocolos de reanálise/SAC/ouvidoria da operadora, com datas -->

## Pedidos

a) {{PEDIDO_PRINCIPAL}}; <!-- ex.: determinação à operadora de cobertura imediata de {{PROCEDIMENTO_MEDICAMENTO}} -->
b) {{PEDIDO_SANCIONATORIO}}; <!-- ex.: aplicação das sanções administrativas cabíveis pela negativa indevida -->
c) {{PEDIDO_COMPLEMENTAR}}. <!-- ex.: apuração de recidiva da operadora em casos similares -->

[SE paralelo judicial]
## Em paralelo

Informo que {{STATUS_ACAO_JUDICIAL}}. <!-- ex.: está sendo ajuizada ação com tutela de urgência — esta reclamação busca o registro do descumprimento regulatório e a sanção administrativa aplicável --> 

## Documentos anexos

01. {{DOC_01}} <!-- comprovante de vínculo e adimplência -->
02. {{DOC_02}} <!-- laudo / relatório médico -->
03. {{DOC_03}} <!-- prescrição + justificativa técnica -->
04. {{DOC_04}} <!-- negativa por escrito -->
05. {{DOC_05}} <!-- protocolos de tentativa de resolução -->

{{LOCAL}}, {{DATA}}.

**{{NOME_CONSUMIDOR}}**, CPF {{CPF_CONSUMIDOR}}
[SE representado] p.p. {{NOME_ADVOGADO}}, OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

## Follow-up estratégico (uso interno — não protocolar)

| Marco | Prazo | Ação |
|-------|-------|------|
| Protocolo ANS (NIP) | Dia 0 | Guardar protocolo: {{PROTOCOLO_ANS}} |
| Resposta da operadora | {{PRAZO_RESPOSTA}} | Avaliar; negativa mantida vira prova de resistência |
| Sem resolução | Dia {{DIA_DECISAO}} | {{PLANO_B}} <!-- ex.: judicial com tutela — em urgência, NÃO esperar este prazo --> |

- [ ] [SE urgência médica] Tutela judicial acionada em paralelo — administrativo não substitui.
- [ ] Prescrição monitorada: {{DATA_LIMITE_PRESCRICAO}} <!-- CDC art. 27 — não suspensa por esta via -->
- [ ] Dados sensíveis de saúde limitados ao necessário (LGPD).
- [ ] Anti-IA pass aplicado; revisão via dr-claudio-core/revisor-senior.
