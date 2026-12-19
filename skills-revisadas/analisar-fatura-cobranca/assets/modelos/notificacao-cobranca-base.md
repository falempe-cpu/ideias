<!-- Modelo-base da skill analisar-fatura-cobranca — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelos dados do relatório de cobrança indevida.
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Uso típico (Passo 6 da SKILL.md): notificação pré-judicial ao fornecedor exigindo
  cessação da cobrança + restituição, com prazo — passo anterior a Procon/JEC.
- Enviar com comprovação de recebimento (AR, e-mail com confirmação, protocolo).
- A notificação também documenta a ciência inequívoca do fornecedor — relevante
  para afastar alegação futura de engano justificável (EAREsp 676.608/RS).
-->

# NOTIFICAÇÃO EXTRAJUDICIAL — COBRANÇA INDEVIDA

**Notificante:** {{NOME_CLIENTE}}, CPF {{CPF_CLIENTE}}, {{ENDERECO_CLIENTE}} [SE com advogado: , neste ato representado(a) por {{NOME_ADVOGADO}}, OAB/{{UF_OAB}} nº {{NUMERO_OAB}}].

**Notificado(a):** {{RAZAO_SOCIAL_FORNECEDOR}}, CNPJ {{CNPJ_FORNECEDOR}}, {{ENDERECO_FORNECEDOR}}.

**Referência:** {{IDENTIFICACAO_RELACAO}} <!-- contrato/linha/conta/cartão nº ... -->

{{CIDADE}}, {{DATA}}.

## 1. Da cobrança impugnada

1. {{CONTEXTO_RELACAO}} <!-- contratação ou cancelamento: data, protocolo, documento -->

2. {{DESCRICAO_COBRANCA_INDEVIDA}} <!-- o que está sendo cobrado, desde quando, por qual canal -->

| Competência / data | Descrição | Valor (R$) | Situação |
|--------------------|-----------|------------|----------|
| {{DATA_1}} | {{DESCRICAO_1}} | {{VALOR_1}} | {{PAGA_OU_NAO_PAGA}} |
| {{DATA_2}} | {{DESCRICAO_2}} | {{VALOR_2}} | {{PAGA_OU_NAO_PAGA}} |
| **Total cobrado** | | **{{TOTAL_COBRADO}}** | |
| **Total pago indevidamente** | | **{{TOTAL_PAGO}}** | |

3. {{TENTATIVAS_ANTERIORES}} <!-- protocolos de reclamação, SAC, datas — provam ciência do fornecedor -->

## 2. Do fundamento

4. {{FUNDAMENTACAO_JURIDICA_RESUMIDA}} <!-- conforme references/ da skill: cobrança sem lastro contratual + CDC art. 42, §único (repetição em dobro) + EAREsp 676.608/RS (Corte Especial STJ — fatos pós-30/03/2021, engano justificável é ônus do fornecedor); ver references/repeticao-dobrada-earesp-676608.md -->

## 3. Das exigências

Diante do exposto, o(a) Notificante EXIGE que o(a) Notificado(a), no prazo de **{{PRAZO_RESPOSTA}}** <!-- ex.: 10 dias úteis --> contados do recebimento desta:

a) **CESSE imediatamente** toda e qualquer cobrança relativa a {{OBJETO_COBRANCA}};

b) [SE houve pagamento] **RESTITUA** os valores pagos indevidamente — R$ {{TOTAL_PAGO}} —, devidamente atualizados; <!-- registrar que, judicialmente, o pleito será em dobro — CDC art. 42, §único -->

c) [SE risco de negativação] **ABSTENHA-SE** de inscrever o(a) Notificante em cadastros de proteção ao crédito (SPC, Serasa e congêneres) em razão dos valores impugnados;

d) [SE aplicável] **CANCELE** {{PROVIDENCIA_CADASTRAL}}; <!-- inscrição já efetivada, fatura futura agendada -->

e) Responda formalmente e por escrito no canal indicado ao final.

## 4. Das consequências do não atendimento

Decorrido o prazo sem atendimento integral, serão adotadas as medidas cabíveis:

- [SE aplicável] Reclamação perante {{ORGAO_ADMINISTRATIVO}}; <!-- Procon, consumidor.gov.br, agência reguladora do setor -->
- Ajuizamento de ação com pedidos de declaração de inexigibilidade, **repetição em dobro** dos valores pagos (CDC art. 42, §único + EAREsp 676.608/RS), {{DEMAIS_PLEITOS}} e multa cominatória para cessação das cobranças.

Fica desde já registrado que a presente notificação dá ao(à) Notificado(a) **ciência inequívoca** da impugnação — a manutenção da cobrança após seu recebimento afasta qualquer alegação de engano justificável.

## 5. Canal de resposta

{{CANAL_RESPOSTA}} <!-- e-mail e endereço para resposta -->

Atenciosamente,

{{NOME_SIGNATARIO}}
[SE com advogado: OAB/{{UF_OAB}} nº {{NUMERO_OAB}}]

**Anexos:** {{LISTA_ANEXOS}} <!-- faturas impugnadas, comprovantes de pagamento, protocolos de reclamação, [SE aplicável] procuração -->
