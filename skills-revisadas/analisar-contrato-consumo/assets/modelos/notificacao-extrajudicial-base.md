<!-- Modelo-base da skill analisar-contrato-consumo — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelos achados do laudo contratual.
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Uso típico (Passo 8 da SKILL.md): tentativa de acordo extrajudicial antes do
  ajuizamento — apresentar achados do laudo + exigências + prazo de resposta.
- Enviar com comprovação de recebimento (AR, e-mail com confirmação, protocolo) —
  a prova do envio integra o dossiê e demonstra a tentativa de solução amigável.
- Tom: firme e técnico, sem ameaça vazia — cada exigência ancorada em fundamento.
-->

# NOTIFICAÇÃO EXTRAJUDICIAL

**Notificante:** {{NOME_CLIENTE}}, CPF/CNPJ {{CPF_CNPJ_CLIENTE}}, {{ENDERECO_CLIENTE}}, neste ato representado(a) por {{NOME_ADVOGADO}}, OAB/{{UF_OAB}} nº {{NUMERO_OAB}} (procuração anexa).

**Notificado(a):** {{RAZAO_SOCIAL_FORNECEDOR}}, CNPJ {{CNPJ_FORNECEDOR}}, {{ENDERECO_FORNECEDOR}}.

**Referência:** {{IDENTIFICACAO_CONTRATO}} <!-- tipo + número do contrato + data de assinatura -->

{{CIDADE}}, {{DATA}}.

## 1. Dos fatos

1. {{FATO_1}} <!-- contratação: data, objeto, valor -->
2. {{FATO_2}} <!-- o problema identificado, com referência a cláusula e documento -->
3. {{FATO_3}} <!-- tentativas anteriores de solução, se houve: protocolos, SAC -->

## 2. Das irregularidades identificadas

<!-- Uma linha por achado do laudo contratual — só os que sustentam as exigências -->

| # | Cláusula / cobrança | Irregularidade | Fundamento | Valor envolvido (R$) |
|---|---------------------|----------------|------------|-----------------------|
| 1 | {{CLAUSULA_1}} | {{IRREGULARIDADE_1}} | {{FUNDAMENTO_1}} | {{VALOR_1}} |
| 2 | {{CLAUSULA_2}} | {{IRREGULARIDADE_2}} | {{FUNDAMENTO_2}} | {{VALOR_2}} |

4. {{FUNDAMENTACAO_JURIDICA_RESUMIDA}} <!-- 1-2 parágrafos, conforme references/ da skill e laudo contratual — sem transcrição integral de julgados -->

## 3. Das exigências

Diante do exposto, o(a) Notificante EXIGE que o(a) Notificado(a), no prazo de **{{PRAZO_RESPOSTA}}** <!-- ex.: 10 dias úteis --> contados do recebimento desta:

a) {{EXIGENCIA_1}}; <!-- ex.: revisão/exclusão da cláusula X com recálculo das parcelas -->
b) {{EXIGENCIA_2}}; <!-- ex.: restituição de R$ ..., devidamente atualizada -->
c) [SE aplicável] {{EXIGENCIA_3}}; <!-- ex.: apresentação de documentos — CET, planilha de evolução do saldo -->
d) Manifestação formal e por escrito sobre os itens acima, no endereço/e-mail indicado ao final.

## 4. Das consequências do não atendimento

Decorrido o prazo sem atendimento integral, o(a) Notificante adotará as medidas cabíveis, entre elas:

- [SE aplicável] Reclamação perante {{ORGAO_ADMINISTRATIVO}}; <!-- Procon, consumidor.gov.br, órgão regulador do setor -->
- Ajuizamento de ação judicial para {{PROVIDENCIA_JUDICIAL}}, com pedido de {{PLEITOS_PRINCIPAIS}}, custas e honorários; <!-- conforme estratégia do laudo -->
- {{OUTRA_CONSEQUENCIA}}.

Esta notificação interrompe qualquer alegação futura de inércia do(a) Notificante e constitui o(a) Notificado(a) em mora quanto às providências exigidas.

## 5. Canal de resposta

Respostas devem ser dirigidas a: {{CANAL_RESPOSTA}} <!-- e-mail e endereço do escritório -->

Atenciosamente,

{{NOME_ADVOGADO}}
OAB/{{UF_OAB}} nº {{NUMERO_OAB}}
{{CONTATO_ESCRITORIO}}

**Anexos:** {{LISTA_ANEXOS}} <!-- procuração; cópia do contrato; comprovantes; [SE aplicável] laudo contratual resumido -->
