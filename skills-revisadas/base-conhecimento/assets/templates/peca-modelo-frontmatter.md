<!-- Modelo-base da skill base-conhecimento — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!-- Esqueleto do arquivo gerado pelo sub-fluxo 2.1 (ingestão de modelo de peça). Salvo em ~/.claude/plugins/config/dr-claudio/base/peticoes-modelo/<area>/<tipo>/<slug>.md. REGRA BLOQUEANTE: o corpo entra SEMPRE anonimizado (LGPD) — nomes → [AUTOR]/[RECLAMADA], CPF/CNPJ → [CPF]/[CNPJ], endereços → [ENDERECO]. Ver references/anonimizacao-automatica-regex.md. -->

---
tipo: {{TIPO_PECA}} # inicial | contestacao | recurso | parecer | contrato-honorarios | ...
area: {{AREA}} # trabalhista | previdenciario | consumidor | familia | ...
sub_area: {{SUB_AREA}}
tese_central: {{SLUG_DA_TESE}} # slug da tese no catálogo (base/teses/) — cria vínculo cruzado
tribunal_uso_original: {{TRIBUNAL_OU_VARA}}
resultado: {{ganha_perdida_em-curso_desconhecido}}
data_decisao_original: {{AAAA-MM-DD_OU_NA}}
tags: [{{TAG_1}}, {{TAG_2}}, {{TAG_3}}] # tags livres pra indexação e busca
vinculos:
  teses: [{{SLUGS_DE_TESES}}]
  jurisprudencia: [{{SLUGS_DE_DECISOES}}]
autoria: {{ESCRITORIO_OU_ATRIBUICAO_EXTERNA}} # registrar atribuição se veio de parceiro/consultoria
data_cadastro: {{AAAA-MM-DD}}
versao: {{1.0}}
anonimizada: true # OBRIGATÓRIO true — a skill bloqueia salvar com dados crus
---

# {{TITULO_DO_MODELO}} — {{TIPO_E_TESE_EM_1_LINHA}}

> Peça anonimizada — modelo de referência da base do escritório.
> Substituir as variáveis `[X]` pelos dados do caso real antes de usar.
> {{OBSERVACAO_DE_USO}} <!-- ex.: "usada com êxito em improcedência total — ver resultado no frontmatter". -->

## Mapa de variáveis do modelo

| Variável | O que substituir |
|----------|------------------|
| [AUTOR] / [RECLAMANTE] | nome completo da parte autora |
| [RECLAMADA] / [REU] | razão social/nome da parte contrária |
| [CPF] / [CNPJ] | documentos das partes |
| [ENDERECO] | endereços |
| [COMARCA] / [VARA] | juízo de destino |
| {{VARIAVEIS_ESPECIFICAS}} | {{DESCRICAO}} |

## Corpo do modelo (anonimizado)

{{CORPO_DA_PECA_ANONIMIZADA}}
<!-- Peça completa com a estrutura original preservada (endereçamento, qualificação, fatos, fundamentação, pedidos, valor da causa, fecho) e TODOS os identificadores substituídos por variáveis [X]. -->

## Notas de reuso

- **Quando este modelo se aplica:** {{CONTEXTO_DE_USO}}
- **Quando NÃO se aplica:** {{DISTINCOES}}
- **Pontos a adaptar sempre:** {{PONTOS_DE_ADAPTACAO}} <!-- ex.: valores, CCT vigente, jurisprudência a atualizar via pesquisa-juridica. -->
