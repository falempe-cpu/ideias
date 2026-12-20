# Como subir as Skills revisadas no claude.ai

São **75 arquivos .zip**, um por skill, em três pastas. Cada zip contém a pasta da skill com o `SKILL.md` e os arquivos auxiliares, no formato que o claude.ai aceita para upload.

Onde fica no claude.ai: **Configurações → Capacidades → Skills**. É ali que você sobe um zip e ativa, desativa ou apaga as skills e os plugins. Se o menu tiver outro nome na sua versão, procure "Skills" nas configurações.

**Regra geral para substituir:** se o claude.ai recusar o upload porque já existe uma skill com o mesmo nome, apague (ou desative) a antiga e suba de novo. Nunca deixe duas com o mesmo nome ativas.

---

## Passo 1 — Pasta `1-soltas` (40 skills)

Suba cada zip, substituindo a skill de mesmo nome. A numeração segue a prioridade:

| Zips | O que são |
|---|---|
| 01 | licitacao-analyzer, corrigida pela Lei 14.133 (a mais urgente) |
| 02–10 | As 9 skills grandes que foram divididas em SKILL.md + references/ |
| 11–40 | Descriptions reescritas (corpo igual) |

## Passo 2 — Pasta `2-metodo-scribe` (11 skills)

1. **Desative o plugin `metodo-scribe`.**
2. Suba os 11 zips, na ordem da cadeia: estrutura → introdução → primeira escrita → editor → conclusão → título → descrição → bio → SCQA → humanizador → textos humanos.
3. Se ainda existirem cópias soltas antigas com esses nomes, elas são substituídas pelo upload (regra geral acima).
4. Opcional: apague `introducao-metodo-eldes`. O conteúdo dela foi para dentro de `introducao-de-livro`.

## Passo 3 — Pasta `3-dr-claudio` (24 skills)

1. **Desative os plugins `dr-claudio-core` e `dr-claudio-consumidor-core`.** Os 24 zips cobrem os dois plugins inteiros.
2. **Apague as 9 cópias soltas antigas:** construir-peticao, revisor-senior, analisar-documentos, analisar-jurisprudencia, configurar-escritorio, analisar-contrato-consumo, analisar-fatura-cobranca, calcular-valores-consumo, replica-contestacao-consumidor.
3. Suba os 24 zips. A ordem segue o fluxo de trabalho: configurar-escritorio primeiro, depois as ferramentas do núcleo e por fim as peças de consumo.
4. Na primeira conversa, rode `configurar-escritorio`. Ela recupera o perfil do escritório do local antigo, tanto o do Drive quanto o do plugin.

**Limitação conhecida:** 16 dessas skills (as que mudaram só a description) têm alguns links `../../docs/` que só funcionavam dentro do plugin. A skill roda normalmente; só aquele arquivo de apoio não abre.

## Passo 4 — Limpeza opcional

| Item | Recomendação |
|---|---|
| Plugin marketing-juridico-claude | Mantenha como está, ou desative inteiro se você não estiver no curso. Não tem zip aqui |
| humanizer (inglês) | Desative, a menos que você revise textos em inglês |
| teach-me | Desative: ensina só em inglês e árabe |
| modern-web-design | Apague uma das duas cópias idênticas |

## Passo 5 — Teste rápido

Em uma conversa nova, mande cada frase abaixo e confira se dispara a skill indicada:

| Frase | Skill esperada |
|---|---|
| "analisa esse edital" | licitacao-analyzer |
| "revisa esse capítulo" | editor-de-livro (não humanizador-portugues) |
| "humaniza esse texto" | humanizador-portugues |
| "revisa essa petição" | revisor-senior (não jusmanizer) |
| "busca jurisprudência sobre X" | pesquisa-juridica ou jurisprudencia-ia |
| "faz uma inicial de consumo no juizado" | acao-juizado-especial |

Se alguma disparar errado, me diga a frase e qual skill respondeu, que eu ajusto a description.
