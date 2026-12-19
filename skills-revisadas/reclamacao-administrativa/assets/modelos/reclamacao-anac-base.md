<!-- Modelo-base da skill reclamacao-administrativa — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
CANAL: ANAC (setor aéreo) — formulário oficial + comprovantes.
Quando usar: descumprimento da Resolução ANAC 400/2016 (atraso, cancelamento,
overbooking, extravio, assistência material negada).
Prazo típico de resposta: 30-60 dias. Eficácia: média.
Tom: factual, técnico, sem carga emocional — Anti-IA pass obrigatório antes da entrega.
Lembrete crítico: reclamação administrativa NÃO suspende a prescrição (CDC art. 27).
-->

# Reclamação Administrativa — ANAC

## Identificação

| Campo | Valor |
|-------|-------|
| **Passageiro(a)** | {{NOME_CONSUMIDOR}}, CPF {{CPF_CONSUMIDOR}} |
| **Contato** | {{EMAIL_CONSUMIDOR}} / {{TELEFONE_CONSUMIDOR}} |
| **Companhia aérea** | {{RAZAO_SOCIAL_EMPRESA}}, CNPJ {{CNPJ_EMPRESA}} |
| **Voo** | {{NUMERO_VOO}} — {{ORIGEM}} → {{DESTINO}} |
| **Data do voo** | {{DATA_VOO}} |
| **Localizador / bilhete** | {{LOCALIZADOR}} |
| **Categoria do problema** | {{CATEGORIA}} <!-- atraso / cancelamento / preterição (overbooking) / extravio ou avaria de bagagem / assistência material negada / reembolso / remarcação --> |

## Descumprimento identificado

{{DESCUMPRIMENTO_RES_400}}
<!-- Indicar o dispositivo da Resolução ANAC 400/2016 violado, conforme references/
     da skill (orgaos-setoriais-poderes.md) e o enquadramento feito no atendimento.
     Não inventar artigo: se o dispositivo exato não foi confirmado, descrever a
     conduta e deixar o enquadramento para a ANAC. -->

## Fatos

<!-- Ordem cronológica estrita, um evento por item, cada fato ancorado em documento.
     Datas e horários precisos — em aéreo, horário importa (limites de atraso). -->

1. Em {{DATA_COMPRA}}, adquiri passagem para o voo {{NUMERO_VOO}} ({{ORIGEM}} → {{DESTINO}}), com partida prevista para {{DATA_HORA_PREVISTA}} (Doc. 01).
2. {{FATO_PROBLEMA}} <!-- ex.: voo cancelado às {{HORA}} sem comunicação prévia de 72h; atraso de {{N}} horas; bagagem não localizada no desembarque -->
3. {{FATO_ASSISTENCIA}} <!-- registrar se a companhia ofereceu (ou negou) comunicação, alimentação, acomodação e transporte — e a partir de qual hora -->
4. {{FATO_TENTATIVA_RESOLUCAO}} <!-- protocolos de SAC/balcão, datas, respostas recebidas -->
5. {{FATO_DESFECHO}} <!-- situação atual: reembolso não efetuado, bagagem não devolvida em {{N}} dias, etc. -->

## Pedido

a) {{PEDIDO_PRINCIPAL}}; <!-- ex.: reembolso integral em {{PRAZO}}; devolução/indenização da bagagem; efetivação da reacomodação -->
b) {{PEDIDO_SECUNDARIO}}; <!-- ex.: ressarcimento das despesas de assistência material não prestada, conforme comprovantes -->
c) Apuração do descumprimento regulatório pela ANAC, com as providências administrativas cabíveis.

<!-- [SE paralelo judicial] Acrescentar seção "Em paralelo" informando o ajuizamento,
     deixando claro que esta reclamação busca o registro regulatório do descumprimento. -->

## Documentos anexos

<!-- Lista numerada, um documento por linha, na ordem citada nos fatos. -->

01. {{DOC_01}} <!-- bilhete / comprovante de compra -->
02. {{DOC_02}} <!-- cartão de embarque / comprovante de comparecimento -->
03. {{DOC_03}} <!-- protocolos de atendimento -->
04. {{DOC_04}} <!-- comprovantes de despesas (alimentação, hospedagem, transporte) -->
05. {{DOC_05}} <!-- RIB — registro de irregularidade de bagagem, se extravio/avaria -->

{{LOCAL}}, {{DATA}}.

**{{NOME_CONSUMIDOR}}**, CPF {{CPF_CONSUMIDOR}}
[SE representado] p.p. {{NOME_ADVOGADO}}, OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

## Follow-up estratégico (uso interno — não protocolar)

| Marco | Prazo | Ação |
|-------|-------|------|
| Protocolo | Dia 0 | Guardar número de protocolo ANAC: {{PROTOCOLO_ANAC}} |
| Resposta da companhia | {{PRAZO_RESPOSTA}} | Avaliar proposta; registrar recusa |
| Sem resolução | Dia {{DIA_DECISAO}} | Decidir: {{PLANO_B}} <!-- ex.: JEC via wrapper judicial; ver diagnóstico de viabilidade-acao-consumidor --> |

- [ ] Prescrição monitorada: {{DATA_LIMITE_PRESCRICAO}} <!-- CDC art. 27 — a reclamação administrativa NÃO suspende -->
- [ ] Anti-IA pass aplicado.
- [ ] Revisão final via dr-claudio-core/revisor-senior.
