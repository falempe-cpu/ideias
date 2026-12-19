<!-- Modelo-base da skill reclamacao-administrativa — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
CANAL: ANATEL (telecom) — formulário oficial + provas.
Quando usar: descumprimento do Regulamento Geral de Direitos do Consumidor de
Serviços de Telecomunicações (cobrança indevida, cancelamento não efetivado,
qualidade do serviço, fidelização abusiva).
Prazo típico de resposta: 30-90 dias. Eficácia: média.
Pré-requisito prático: já ter protocolo de reclamação na operadora — a ANATEL
cobra a tentativa prévia junto à prestadora.
Tom: factual, objetivo. Reclamação administrativa NÃO suspende prescrição (CDC art. 27).
-->

# Reclamação Administrativa — ANATEL

## Identificação

| Campo | Valor |
|-------|-------|
| **Consumidor(a)** | {{NOME_CONSUMIDOR}}, CPF {{CPF_CONSUMIDOR}} |
| **Contato** | {{EMAIL_CONSUMIDOR}} / {{TELEFONE_CONSUMIDOR}} |
| **Prestadora** | {{RAZAO_SOCIAL_EMPRESA}}, CNPJ {{CNPJ_EMPRESA}} |
| **Serviço** | {{TIPO_SERVICO}} <!-- móvel / fixo / banda larga / TV por assinatura --> |
| **Linha / contrato** | {{NUMERO_LINHA_CONTRATO}} |
| **Categoria do problema** | {{CATEGORIA}} <!-- cobrança indevida / cancelamento não efetivado / qualidade / fidelização / portabilidade --> |
| **Protocolos prévios na operadora** | {{PROTOCOLOS_SAC}} <!-- obrigatório: a ANATEL exige tentativa prévia --> |

## Descumprimento identificado

{{DESCUMPRIMENTO_REGULAMENTO}}
<!-- Apontar a obrigação do Regulamento de Direitos descumprida, conforme
     references/ da skill (orgaos-setoriais-poderes.md). Se o dispositivo exato
     não foi confirmado no atendimento, descrever a conduta e deixar o
     enquadramento técnico para a agência. -->

## Fatos

<!-- Cronologia estrita, um evento por item, ancorado em documento.
     Se cobrança indevida: identificar competências, valores e o que foi pago. -->

1. Em {{DATA_CONTRATACAO}}, contratei {{DESCRICAO_SERVICO}} junto à prestadora (Doc. 01).
2. {{FATO_PROBLEMA}} <!-- ex.: solicitei cancelamento em {{DATA}}, protocolo {{PROTOCOLO}}, com confirmação em anexo -->
3. {{FATO_PERSISTENCIA}} <!-- ex.: cobranças de R$ {{VALOR_MENSAL}} continuaram de {{MES_INICIO}} a {{MES_FIM}} ({{N}} faturas) -->
4. {{FATO_PAGAMENTOS}} <!-- ex.: paguei {{N}} faturas, total de R$ {{TOTAL_PAGO}} (comprovantes em anexo) -->
5. {{FATO_TENTATIVAS}} <!-- atendimentos SAC com data e protocolo, todos sem solução -->

## Pedido

a) {{PEDIDO_PRINCIPAL}}; <!-- ex.: cessação imediata das cobranças + baixa definitiva do contrato -->
b) {{PEDIDO_RESSARCIMENTO}}; <!-- ex.: devolução dos valores pagos indevidamente — R$ {{TOTAL_PAGO}} -->
c) Registro do descumprimento regulatório e adoção das providências administrativas cabíveis pela ANATEL.

<!-- [SE paralelo judicial] Informar em seção própria que há ação judicial em curso/ajuizamento,
     e que esta reclamação busca o registro regulatório (pressão + histórico de recidiva). -->

## Documentos anexos

01. {{DOC_01}} <!-- contrato / comprovante de contratação -->
02. {{DOC_02}} <!-- protocolo de cancelamento + confirmação -->
03. {{DOC_03}} <!-- faturas questionadas -->
04. {{DOC_04}} <!-- comprovantes de pagamento -->
05. {{DOC_05}} <!-- protocolos SAC / gravações -->

{{LOCAL}}, {{DATA}}.

**{{NOME_CONSUMIDOR}}**, CPF {{CPF_CONSUMIDOR}}
[SE representado] p.p. {{NOME_ADVOGADO}}, OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

## Follow-up estratégico (uso interno — não protocolar)

| Marco | Prazo | Ação |
|-------|-------|------|
| Protocolo ANATEL | Dia 0 | Guardar protocolo: {{PROTOCOLO_ANATEL}} |
| Resposta da prestadora | {{PRAZO_RESPOSTA}} | Avaliar; registrar histórico (útil como prova de recidiva) |
| Sem resolução | Dia {{DIA_DECISAO}} | {{PLANO_B}} <!-- ex.: consumidor.gov.br em paralelo ou JEC --> |

- [ ] Prescrição monitorada: {{DATA_LIMITE_PRESCRICAO}} <!-- CDC art. 27 — não suspensa por esta via -->
- [ ] Anti-IA pass aplicado.
- [ ] Revisão final via dr-claudio-core/revisor-senior.
