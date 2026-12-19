<!-- Modelo-base da skill reclamacao-administrativa — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
CANAL: BACEN (bancos e instituições financeiras) — formulário online + descrição.
Quando usar: descumprimento de norma do Banco Central (Res. 4.949/2021 — sigilo,
cobrança, conta), tarifas irregulares, encerramento de conta, portabilidade.
Prazo típico de resposta: 60-90 dias. Eficácia: média-alta (BACEN pode aplicar
multas robustas à instituição).
Importante: o BACEN atua na fiscalização regulatória — não devolve valores nem
arbitra indenização individual. O ressarcimento vem da via judicial ou de acordo.
Tom: factual, objetivo. Reclamação NÃO suspende prescrição (CDC art. 27).
-->

# Reclamação Administrativa — BACEN

## Identificação

| Campo | Valor |
|-------|-------|
| **Cliente** | {{NOME_CONSUMIDOR}}, CPF {{CPF_CONSUMIDOR}} |
| **Contato** | {{EMAIL_CONSUMIDOR}} / {{TELEFONE_CONSUMIDOR}} |
| **Instituição financeira** | {{RAZAO_SOCIAL_INSTITUICAO}}, CNPJ {{CNPJ_INSTITUICAO}} |
| **Relação** | {{TIPO_RELACAO}} <!-- conta corrente / cartão / empréstimo / consignado / financiamento / investimento --> — {{IDENTIFICADOR_CONTA_CONTRATO}} |
| **Categoria do problema** | {{CATEGORIA}} <!-- cobrança/tarifa indevida / descumprimento de norma de relacionamento / sigilo / encerramento de conta / portabilidade / fraude --> |
| **Protocolos prévios (SAC/ouvidoria)** | {{PROTOCOLOS_PREVIOS}} <!-- o BACEN espera tentativa prévia na ouvidoria da instituição --> |

## Norma descumprida

{{NORMA_BACEN_DESCUMPRIDA}}
<!-- Indicar a norma do Banco Central violada — ex.: Res. 4.949/2021 (citada no
     SKILL.md para sigilo, cobrança e conta) — conforme references/ da skill.
     Se o dispositivo exato não foi confirmado no atendimento, descrever a conduta
     e o dever descumprido, deixando o enquadramento para o BACEN. -->

## Descrição dos fatos

<!-- Cronologia estrita, um evento por item, ancorado em documento.
     Valores sempre discriminados: competência, rubrica e montante. -->

1. {{FATO_RELACAO}} <!-- ex.: mantenho conta corrente na agência {{AGENCIA}} desde {{DATA}} (Doc. 01) -->
2. {{FATO_PROBLEMA}} <!-- ex.: a instituição passou a debitar tarifa "{{RUBRICA}}" de R$ {{VALOR}} a partir de {{COMPETENCIA}}, sem contratação (Doc. 02 — extratos) -->
3. {{FATO_TENTATIVA_SAC}} <!-- reclamação no SAC em {{DATA}}, protocolo {{PROTOCOLO}}, resposta: {{RESPOSTA}} -->
4. {{FATO_TENTATIVA_OUVIDORIA}} <!-- ouvidoria em {{DATA}}, protocolo {{PROTOCOLO_OUVIDORIA}}, resposta: {{RESPOSTA}} -->
5. {{FATO_DESFECHO}} <!-- situação atual: débitos persistem, total de R$ {{TOTAL}}, sem estorno -->

## Pedido

a) {{PEDIDO_PRINCIPAL}}; <!-- ex.: apuração do descumprimento e determinação de correção da conduta -->
b) {{PEDIDO_CORRETIVO}}; <!-- ex.: cessação dos débitos da rubrica {{RUBRICA}} -->
c) Aplicação das medidas fiscalizatórias e sanções administrativas cabíveis.

<!-- NÃO pedir ao BACEN devolução em dobro ou dano moral — pleitos judiciais.
     [SE paralelo judicial] Informar o ajuizamento em seção "Em paralelo". -->

## Documentos anexos

01. {{DOC_01}} <!-- comprovante da relação contratual -->
02. {{DOC_02}} <!-- extratos / faturas com os lançamentos questionados -->
03. {{DOC_03}} <!-- protocolos SAC -->
04. {{DOC_04}} <!-- protocolo e resposta da ouvidoria -->
05. {{DOC_05}} <!-- outros comprovantes pertinentes -->

{{LOCAL}}, {{DATA}}.

**{{NOME_CONSUMIDOR}}**, CPF {{CPF_CONSUMIDOR}}
[SE representado] p.p. {{NOME_ADVOGADO}}, OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

## Follow-up estratégico (uso interno — não protocolar)

| Marco | Prazo | Ação |
|-------|-------|------|
| Protocolo BACEN | Dia 0 | Guardar protocolo: {{PROTOCOLO_BACEN}} |
| Resposta da instituição | {{PRAZO_RESPOSTA}} | Avaliar; resposta escrita vira prova documental |
| Sem resolução | Dia {{DIA_DECISAO}} | {{PLANO_B}} <!-- ex.: consumidor.gov.br (se cadastrada) ou JEC/Justiça Comum para ressarcimento --> |

- [ ] Prescrição monitorada: {{DATA_LIMITE_PRESCRICAO}} <!-- CDC art. 27 — não suspensa por esta via -->
- [ ] Pleitos indenizatórios reservados à via judicial (esta via é regulatória).
- [ ] Anti-IA pass aplicado; revisão via dr-claudio-core/revisor-senior.
