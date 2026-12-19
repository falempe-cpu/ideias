# Notas: família Método Scribe e skills de humanização

Origem: `~/.claude/plugins/synced/a8ff23ec-…_5d82b724-…/`. Nada foi alterado lá. Saída em `/home/user/ideias/skills-revisadas/<nome>/`. Todas as 12 pastas passam no `validar.py` (código 0).

## Tabela de ações

| Skill | Situação encontrada | Ação recomendada |
|---|---|---|
| estrutura-de-livro-metodo-scribe | solta = plugin (idênticas, 30,8 KB) | manter a canônica revisada (solta); remover a duplicata do plugin metodo-scribe |
| introducao-de-livro | solta = plugin (idênticas) | manter a canônica revisada (agora com a variante ELDES); remover a duplicata do plugin metodo-scribe |
| introducao-metodo-eldes | só solta; sobrepõe-se a introducao-de-livro | **desativar**; conteúdo integral preservado em `introducao-de-livro/references/metodo-eldes.md` |
| primeira-escrita-no-scribe | diferentes (solta 4,7 KB, plugin 2,9 KB) | manter a canônica fundida; remover a duplicata do plugin metodo-scribe |
| editor-de-livro | idênticas | manter a canônica revisada; remover a duplicata do plugin metodo-scribe |
| conclusao-de-livro | idênticas | manter a canônica revisada; remover a duplicata do plugin metodo-scribe |
| titulo-de-livro | idênticas | manter a canônica revisada; remover a duplicata do plugin metodo-scribe |
| especialista-em-descricao-de-livro | idênticas | manter a canônica revisada; remover a duplicata do plugin metodo-scribe |
| bio-do-autor | idênticas | manter a canônica revisada; remover a duplicata do plugin metodo-scribe |
| scqa-writing-framework | idênticas | manter a canônica revisada; remover a duplicata do plugin metodo-scribe |
| textos-humanos | diferentes (solta 4,5 KB, plugin 3,7 KB) | manter a canônica fundida; remover a duplicata do plugin metodo-scribe |
| humanizador-portugues | diferentes (solta 9,4 KB, plugin 20,1 KB) | manter a canônica fundida; remover a duplicata do plugin metodo-scribe |
| jusmanizer | só solta, 25,9 KB | manter a canônica revisada (dividida em SKILL.md + references/) |
| humanizer (inglês, terceiros) | só solta | **desativar**, ou manter só para texto em inglês (ver abaixo) |

Sobre o plugin `metodo-scribe`: todas as 11 skills dele existem também soltas, e hoje cada uma aparece duas vezes na lista de skills (`metodo-scribe:x` e `x`), disputando o mesmo pedido. Duas saídas equivalentes: (a) desativar o plugin `metodo-scribe` inteiro e ficar com as soltas, que são as que Fabio vinha aprimorando (as versões soltas de primeira-escrita, textos-humanos e humanizador são as mais novas); ou (b) manter o plugin e remover as soltas. Recomendo (a), porque textos-humanos e humanizador-portugues não são só de livro e ficam melhor fora de um plugin de livro. Se escolher (b), substitua o conteúdo do plugin pelas pastas revisadas e atualize o README dele (ele fala em "29 padrões" e lista o humanizador como redator, o que deixou de valer).

## A cadeia Scribe depois da revisão

estrutura → introdução → primeira escrita (um capítulo por vez) → editor → conclusão → título / descrição comercial / bio. Cada description agora diz a etapa, frases reais de pedido e para qual irmã mandar quando não é a etapa dela. Cada SKILL.md tem um parágrafo "Lugar na cadeia Scribe" e indica o próximo passo. scqa-writing-framework ficou fora da cadeia de livro (conteúdo curto: thread, artigo, relatório).

Ponte que faltava: o outline interno da estrutura (gancho, tese, apoio, histórias, aprendizado, retomada, transição) e as cinco seções da primeira escrita (história, tese, ideias centrais, resumo, gancho) não se conversavam. Acrescentei o mapeamento em primeira-escrita-no-scribe.

## Humanização: fronteiras mutuamente exclusivas

| Pedido | Skill |
|---|---|
| Revisar texto existente, não jurídico, em português | humanizador-portugues |
| Revisar texto existente jurídico (peça, parecer, comunicado de escritório) | jusmanizer |
| Escrever texto novo (post, artigo, e-mail informal, newsletter) | textos-humanos |
| Edição editorial de capítulo de livro (estrutura, corte, clareza) | editor-de-livro |
| Texto em inglês | humanizer, se mantido |

As três descriptions citam umas às outras no "não use".

## Por skill

### estrutura-de-livro-metodo-scribe (30.832 → 8.637 B no SKILL.md + 23.724 B em references)
- Description "Você é um agente…" trocada por o que faz / quando / quando não.
- SKILL.md: papel, objetivo, por que importa, filosofia e "o que evitar", frase de abertura, posicionamento, fluxo de 10 passos (cada passo aponta a referência), conduta de editor estratégico, regra de ouro, próximo passo.
- references/etapa-1-brainstorm.md: objetivo, regras, os três modelos com todas as perguntas, estacionamento de ideias, quantidade de capítulos.
- references/etapa-2-sumario.md: tabela de conteúdos, o que é a tese, exemplos, modelo (agora em bloco de código).
- references/etapa-3-outline-interno.md: os sete elementos, template operacional, crítica ao outline tradicional, dois níveis de profundidade, como reagir ao excesso de detalhe, regra de profundidade com exemplos.
- references/revisao-e-entrega.md: critérios de revisão geral e por capítulo, template final completo, checklist final.
- Descartado: só a numeração solta ("2.", "3."…) e a seção "Visão geral do processo", absorvida no fluxo.

### primeira-escrita-no-scribe (solta 4.763 / plugin 2.896 → 6.686 B)
- Base: versão solta (passo 0, tamanhos por seção, checklist, marca [FORA DO MATERIAL DE BASE]).
- Exclusivo do plugin incorporado: "escreva com o meu estilo, como se fosse eu"; o exemplo da regressão educação/renda (quando quebrar a regra da frase curta); tom "alegre"; "use metáforas e histórias"; "se incluir algo além do material de base, cite a fonte"; o hook como "história curta, pergunta forte ou situação de dor".
- Novo: mapeamento outline → capítulo; o porquê de um capítulo por turno e da lista de estilo.
- Ajuste: a marca virou "[FORA DO MATERIAL DE BASE: confirmar fonte]" (sem travessão).

### textos-humanos (solta 4.559 / plugin 3.754 → 4.907 B)
- Base: versão solta (escopo, exceção de honestidade factual, processo).
- Exclusivo do plugin incorporado: "a maioria das pessoas reconhece texto de IA na hora"; "é a marca registrada de texto gerado por IA"; "ritmo importa mais que sofisticação"; o exemplo "Para fazer X, é importante entender que…"; "prefira parágrafos curtos".
- Conflito resolvido: hashtag ("em qualquer hipótese" no plugin, "a não ser que peça" na solta) ficou como na solta.
- "PROIBIDO" em caixa alta virou lista "O que não usar".

### humanizador-portugues (solta 9.377 / plugin 20.144 → 7.806 B + 15.511 B em references/padroes.md)
- Base do SKILL.md: versão solta (regras de prioridade, passo 0 com dois registros, nota de edição).
- Exclusivo do plugin incorporado: o catálogo completo dos 29 padrões, com todos os exemplos antes/depois (references/padroes.md, com os códigos A1 a D9 da versão solta); a seção "Personalidade e alma" (agora restrita ao modo informal); a lista detalhada da calibração de voz; a "voz padrão"; o padrão 19, aspas curvas (marcado como fraco).
- Correções: o exemplo do padrão 14 (travessão) tinha perdido os travessões no "Antes" e ficou igual ao "Depois"; reconstruído. A "regra absoluta" do fim do plugin estava corrompida ("travessão (, ,)") e foi substituída pela regra da versão solta. Os exemplos 2 e 5 do catálogo trazem fonte e data que não estavam no original; acrescentei aviso de que o "Depois" só ilustra a forma e que não se inventa fonte.
- Descartado deliberadamente: (1) o menu "Olá! O que você gostaria de fazer? … escrever um texto novo do zero?", porque fazia o humanizador também escrever texto novo, o que colide com textos-humanos; (2) o link promocional "Clique aqui pra falar com o Tedson…" (WhatsApp de terceiro), que o modelo era instruído a mostrar em toda resposta; (3) os gatilhos de escrita ("escreve um post", "escreve um artigo") da description do plugin, que agora são de textos-humanos.
- Formato de saída: padrão = versão final + nota de 2 a 4 linhas (versão solta); rascunho e auditoria (formato do plugin) só quando o usuário pedir.

### jusmanizer (25.862 → 10.858 B + 17.160 B em references/catalogo-j01-j26.md)
- O texto já era bom; mudou a forma. SKILL.md mantém: por que o texto de IA soa assim, como trabalhar, voz por tipo de texto, o que devolver, índice de J01 a J26 em uma linha cada, as regras exclusivas do jurídico J27 a J32 na íntegra, quando não agir, detector, fontes.
- references/catalogo-j01-j26.md: grupos A a E inteiros, sem cortes.
- Description: deixa claro que é só para texto jurídico já escrito; não jurídico vai para humanizador-portugues; texto novo para textos-humanos ou a skill de redação da peça; mérito e estratégia para revisor-senior.
- `scripts/jusmanizer.py` e `LICENSE` copiados sem alteração; `license: MIT` e `metadata` preservados no frontmatter.

### introducao-de-livro (8.373 → 9.324 B + 5.995 B em references/metodo-eldes.md)
- Sete partes mantidas; emojis ✅/❌ e caixa alta removidos; exemplos preservados.
- Novo: insumos mínimos antes de escrever (vindos do ELDES) e aviso para não inventar credenciais.
- introducao-metodo-eldes comparada: mesmo objetivo e mesmos gatilhos, com grande sobreposição (gancho, autoridade, desejo, transição). Exclusivo dela: as letras L (legitimar/contexto) e S (storytelling em seis atos), os 12 elementos (incluindo mapa da jornada, identificação do público e exercício inicial), a adaptação de tom e a lista de perguntas. Tudo isso foi para `references/metodo-eldes.md`, com acentuação restaurada. Recomendação: desativar a skill separada.

### editor-de-livro, conclusao-de-livro, titulo-de-livro (conteúdo preservado, forma reorganizada)
- Descriptions reescritas; texto convertido de linhas soltas para Markdown; emojis e caixa alta removidos.
- editor: acrescentada a guarda de não acrescentar fatos e a conferência das cinco seções Scribe. Retirado só o "Nunca o contrário." depois da lista de prioridades (redundante).
- conclusao: acrescentado "não invente bônus, site ou comunidade" e pedir só o que falta.
- titulo: acrescentado não inventar volume de busca quando não houver acesso a Amazon ou Google, e versão enxuta se o usuário pedir.

### especialista-em-descricao-de-livro (21.596 → 10.461 B + 6.633 B em references/modelos-e-exemplos.md)
- SKILL.md: missão, princípio, estrutura de seis blocos, regras, o que evitar, distância editorial, três pilares, regra do corte, parágrafos, perguntas, entregas, checklist e testes.
- references: exemplos de cada bloco, exemplos das regras, os cinco erros comentados, os dois modelos preenchíveis, os três testes com exemplo.
- Fundido (não perdido): a seção 22, "Prompt mestre", repetia as seções 4 a 18; o que era próprio dela ("não escreva como autor apaixonado pela própria obra") está em "Distância editorial".
- Dois exemplos usavam travessão; viraram vírgula.

### bio-do-autor (19.618 → 10.127 B + 7.884 B em references/modelos-e-exemplos.md)
- SKILL.md: objetivo, princípio e regra de ouro, coleta de informações, seleção, autoridade sem exagero, casos específicos, tom, erros, processo, checklist, entrega.
- references: estrutura frase a frase com modelos e exemplos, template, tamanhos, exemplos de casos especiais, exemplo de saída completo.
- Fundido: a seção 22 (lista de perguntas) repetia a seção 5 e virou uma lista só; a seção 23 ("prompt interno") ficou como "orientação interna".

### scqa-writing-framework (1.182 → 2.022 B)
- Traduzido para português (a description estava em inglês e não dizia quando não usar). Conteúdo integral. Acrescentado o encaixe com textos-humanos.

## Recomendação sobre o humanizer (inglês)

A description dele ("Remove signs of AI-generated writing from text. Use when editing or reviewing text…") não fala de idioma e por isso concorre com humanizador-portugues e jusmanizer em todo pedido de revisão. Ele é de terceiros (blader/humanizer 2.3.0) e serviu de base para o jusmanizer.

- Se Fabio não revisa texto em inglês com frequência: **desativar**.
- Se revisa: manter e restringir a description, por exemplo: "Removes signs of AI-generated writing from English text only. For Portuguese, use humanizador-portugues (non-legal) or jusmanizer (legal)." Como a skill é de terceiros, essa edição se perde a cada atualização; outra razão para preferir desativar.

## Pendências

- Aplicar as remoções e desativações da tabela (não fiz nada em ~/.claude).
- Se o plugin metodo-scribe for mantido, atualizar o README dele.
- Teste de disparo: conferir, com uma ou duas frases reais por skill, se a skill certa dispara depois da troca (especialmente "revisa esse capítulo", que fica entre editor-de-livro e humanizador-portugues).
