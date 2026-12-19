<!-- Modelo-base da skill base-conhecimento — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!-- Esqueleto do sub-fluxo 2.2 (cadastrar tese). Salvo em ~/.claude/plugins/config/dr-claudio/base/teses/<area>/<slug>.md. Formato IRAC compacto: Issue, Rule, Application, Distinções. -->

---
slug: {{SLUG_DA_TESE}}
area: {{AREA}}
natureza: {{defensiva_ofensiva_processual_mista}}
tags: [{{TAG_1}}, {{TAG_2}}]
vinculos:
  peticoes_modelo: [{{SLUGS_DE_PECAS_ONDE_FOI_USADA}}]
  jurisprudencia: [{{SLUGS_DE_DECISOES_QUE_SUSTENTAM}}]
resultado_historico: {{GANHA_N_VEZES_PERDIDA_N_VEZES_OU_SEM_HISTORICO}}
data_cadastro: {{AAAA-MM-DD}}
versao: {{1.0}}
---

# Tese: {{NOME_DA_TESE}}

## Issue — que questão esta tese responde

{{ISSUE}} <!-- 1-2 frases: a questão jurídica exata. Ex.: "Cartão de ponto com marcações uniformes vale como prova de jornada?" -->

## Rule — fundamento

- **Norma:** {{NORMA_ANCORA}} <!-- artigo de lei/CF -->
- **Súmula/Tema:** {{SUMULA_OU_TEMA}} <!-- só o que o advogado forneceu ou o que foi verificado em fonte primária — sem inventar número -->
- **Doutrina:** {{AUTOR_OBRA_PAGINA_OU_NA}} <!-- atribuição precisa; nunca "doutrina amplamente reconhece" -->

## Application — aplicação típica

{{APPLICATION}}
<!-- Como a tese se aplica nos casos comuns do escritório: o encadeamento fato → norma → conclusão, em 3-6 frases. Incluir o padrão de prova que costuma acompanhar. -->

## Distinções — quando a tese NÃO se aplica

- {{DISTINCAO_1}} <!-- cenário fático em que a tese falha ou vira contra -->
- {{DISTINCAO_2}}

## Contra-argumentos conhecidos e rebates

| Contra-argumento da parte adversa | Rebate do escritório |
|-----------------------------------|----------------------|
| {{CONTRA_1}} | {{REBATE_1}} |

## Histórico de uso

| Caso (anonimizado) | Peça | Resultado | Data |
|--------------------|------|-----------|------|
| {{APELIDO_CASO}} | {{SLUG_DA_PECA_MODELO}} | {{RESULTADO}} | {{DATA}} |

<!-- Atualizar o histórico a cada reuso — é o que transforma a tese em ativo do escritório. -->
