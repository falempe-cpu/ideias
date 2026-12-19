REFS = [
 ("fronteiras-com-outras-skills.md", "Fronteiras com outras skills (tabela completa)", "Tabela movida do SKILL.md original. Leia quando o pedido tocar outra skill (petição, parecer, despacho, revisão de mérito, estilo, apresentação) para saber quem faz o quê.", [(38,47)]),
 ("diagnostico-rapido.md", "Diagnóstico rápido (modo avaliação)", "Texto movido do SKILL.md original. Leia quando o usuário pedir \"avalie\", \"analise\" ou \"o que melhoraria\" sem pedir a reescrita.", [(67,75)]),
 ("regras-de-redacao-simples.md", "Regras de redação: perfis de leitor, linguagem simples e linguagem inclusiva", "Texto movido do SKILL.md original (seções \"Perfis de leitor por tipo de peça\", \"Linguagem simples\" e \"Linguagem inclusiva de gênero\"). Leia em toda revisão ou elaboração, antes de reescrever frases. Parâmetros numéricos e métricas continuam em `linguagem-simples.md`; detalhes de flexão de gênero em `linguagem-inclusiva.md`.", [(159,170),(173,285)]),
 ("titulos-e-recursos-visuais.md", "Títulos, critério SARA e recursos visuais", "Texto movido do SKILL.md original (seções \"Títulos e subtítulos\", \"Critério SARA\", \"Recursos visuais\" e a tabela de materialização de cada recurso por meio, da seção \"Formato de entrega\"). Leia quando for criar títulos, síntese, tabelas, linhas do tempo, caixas, prints ou fluxogramas.", [(286,379),(103,118)]),
 ("padrao-visual-por-origem.md", "Padrão visual, acessibilidade e padrões por origem da peça", "Texto movido do SKILL.md original (seção \"Padrão visual e acessibilidade\"). Leia quando a entrega for .docx ou PDF, junto com `tipografia.md`, e para aplicar o padrão do TCE-ES/ECP, do texto ao cidadão em tela ou do escritório.", [(380,434)]),
 ("numeracao-e-convencoes-oficiais.md", "Numeração e convenções de redação oficial", "Texto movido do SKILL.md original (seções \"Numeração\" e \"Convenções de redação oficial\"). Leia ao numerar a peça e, em ato administrativo, ao conferir datas, tratamento, fecho e assinatura; detalhes em `redacao-oficial.md`.", [(435,459)]),
]
TEMPLATE = '''---
name: visual-law
description: "Aplica linguagem simples e Visual Law como camada de comunicação sobre peças jurídicas e administrativas (despachos, petições, pareceres, notas técnicas, ofícios): síntese na primeira página, títulos informativos, tabelas, linhas do tempo, encaminhamentos claros e nota de revisão, sem alterar fundamentos, pedidos, valores, datas ou ressalvas. Use somente quando o pedido atual contiver a frase 'use visual law' ou 'use legal design' (qualquer capitalização), por exemplo 'use visual law nesse despacho' ou 'use legal design na inicial'. Não use por pedidos de revisar, melhorar, humanizar ou reescrever, nem porque o documento é jurídico ou longo, nem quando 'visual law' aparece só como assunto. Não substitui revisor-senior (mérito, competência, riscos), humanizador-portugues ou jusmanizer (estilo e traços de IA), construir-peticao (redação com estratégia) nem despacho-administrativo (arquitetura do despacho)."
---

{{6-37}}
Quem faz o quê entre `construir-peticao`, `revisor-senior`, `humanizador-portugues`, `jusmanizer`, `despacho-administrativo`, `redigir-parecer`, `construtor-de-apresentacoes` e `metacognitivo`: tabela em [references/fronteiras-com-outras-skills.md](references/fronteiras-com-outras-skills.md). Visual-law entra sempre depois da redação, como camada de comunicação, e não substitui a revisão de mérito.

{{49-66}}

### Diagnóstico rápido (modo avaliação)

Teste dos 20 segundos, checklist em três grupos (estrutura e redação, ruído visual, design) e tabela de no máximo dez linhas ordenada por impacto, fechando com as três mudanças de maior ganho, sem reescrever a peça. Passo a passo completo em [references/diagnostico-rapido.md](references/diagnostico-rapido.md).

{{76-93}}

{{94-102}}

Como cada recurso (síntese, sumário, etiqueta, caixas, tabelas, linha do tempo, fluxograma) se materializa em Markdown e em Word/PDF: tabela em [references/titulos-e-recursos-visuais.md](references/titulos-e-recursos-visuais.md). Não prometa um recurso que o meio não renderiza; em dúvida, use tabela ou lista.

{{120-158}}

Perfis de leitor por tipo de peça (despacho, petição, parecer, ofício, texto ao cidadão) e o que cada um precisa ver na primeira tela: [references/regras-de-redacao-simples.md](references/regras-de-redacao-simples.md).

## Regras de redação e de forma (resumo)

O texto integral destas regras foi para references/. Leia o arquivo indicado antes de aplicar a camada correspondente.

- **Linguagem simples** — simplificação lexical e sintática, nunca de conteúdo: uma ideia por frase (15 a 20 palavras; acima de 40, dividir), ordem direta, voz ativa, regra antes da exceção, frases afirmativas, nominalizações desfeitas, um conceito com um só nome, siglas por extenso na primeira vez, fórmulas burocráticas e latinismos de erudição trocados, termos técnicos mantidos e explicados, parágrafos curtos por tipo de peça. Linguagem inclusiva com parcimônia, sem presumir gênero pelo nome. → [references/regras-de-redacao-simples.md](references/regras-de-redacao-simples.md)
- **Títulos e recursos visuais** — títulos que antecipam conteúdo, critério SARA, até três níveis; recurso visual só quando reduz esforço (teste: removido, o leitor perde algo?); marginália, prints de prova, não decorar, rótulo e fonte em tabelas, não duplicar, a versão revisada não fica maior que a original. → [references/titulos-e-recursos-visuais.md](references/titulos-e-recursos-visuais.md)
- **Padrão visual e acessibilidade** — preservar o padrão institucional, uma serifada e no máximo uma sem serifa, negrito como único destaque, escala de cinza em peça protocolada, nada transmitido só por cor; padrões do TCE-ES/ECP, do texto ao cidadão em tela e do escritório (Sitka Text + Segoe UI). → [references/padrao-visual-por-origem.md](references/padrao-visual-por-origem.md) e `references/tipografia.md`
- **Numeração e redação oficial** — numerar só o que ajuda a citar, algarismos arábicos, até três níveis; em ato administrativo, datas, tratamento, fecho e assinatura no padrão. → [references/numeracao-e-convencoes-oficiais.md](references/numeracao-e-convencoes-oficiais.md)

{{460-484}}

Sem essa nota a entrega fica incompleta: é ela que permite ao usuário conferir que nada mudou por baixo.

{{487-511}}

## Referências por tipo de peça: o que ler e quando

| Arquivo | Conteúdo | Leia quando |
|---|---|---|
| [references/fronteiras-com-outras-skills.md](references/fronteiras-com-outras-skills.md) | quem faz o quê entre as skills vizinhas | o pedido tocar outra skill |
| [references/regras-de-redacao-simples.md](references/regras-de-redacao-simples.md) | perfis de leitor, linguagem simples, linguagem inclusiva | em toda revisão ou elaboração |
| [references/titulos-e-recursos-visuais.md](references/titulos-e-recursos-visuais.md) | títulos, SARA, recursos visuais, materialização por meio | ao montar a camada visual |
| [references/padrao-visual-por-origem.md](references/padrao-visual-por-origem.md) | padrão visual, tabelas, acessibilidade, padrões TCE-ES/ECP, cidadão em tela e escritório | a entrega for .docx ou PDF |
| [references/numeracao-e-convencoes-oficiais.md](references/numeracao-e-convencoes-oficiais.md) | numeração; datas, tratamento, fecho, assinatura | ao numerar e em ato administrativo |
| [references/diagnostico-rapido.md](references/diagnostico-rapido.md) | teste dos 20 segundos e checklist de avaliação | o pedido for só avaliar |
| [references/fundamentos.md](references/fundamentos.md) | base científica e limites da evidência | precisar justificar uma escolha ou explicar Legal Design |
| [references/linguagem-simples.md](references/linguagem-simples.md) | métricas, Flesch-PT, índices, CorPop, teste com leitores (seção 8) | leitor leigo, pedido de índices ou justificativa da simplificação |
| [references/linguagem-inclusiva.md](references/linguagem-inclusiva.md) | flexão de cargos, formas duplas, termos genéricos | a peça nomear pessoas por cargo ou se dirigir a grupo |
| [references/redacao-oficial.md](references/redacao-oficial.md) | Parte 2 do Manual do STJ como padrão supletivo; checklist de completude | a peça for ato administrativo |
| [references/tipografia.md](references/tipografia.md) | regras completas de tipografia e cor | a entrega for .docx ou PDF e em toda peça do escritório |
| [references/despacho.md](references/despacho.md) | o que a camada visual acrescenta a um despacho | o documento for despacho |
| [references/peticao.md](references/peticao.md) | petições em contexto adversarial; modelos de quadros | o documento for petição |
| [references/parecer-nota-tecnica.md](references/parecer-nota-tecnica.md) | parecer, nota técnica, informação | o documento for um desses |
| [references/oficio.md](references/oficio.md) | ofícios, comunicações externas, memorandos | o documento for um desses |
| [references/memorial-visual.md](references/memorial-visual.md) | estrutura do deck, rastreabilidade, fraseologia de juntada | for produzir o Memorial Visual dos Fatos |
| [references/exemplos.md](references/exemplos.md) | despacho completo antes e depois, com nota de revisão | precisar calibrar o resultado esperado |
| [assets/modelo-peticao-escritorio.docx](assets/modelo-peticao-escritorio.docx) | modelo-base de petição do escritório, com estilos e blocos configurados | for gerar petição do escritório em .docx |
'''
