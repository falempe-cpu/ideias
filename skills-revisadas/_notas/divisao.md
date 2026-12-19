# Divisão das skills grandes em SKILL.md enxuto + references/

Frente: as 9 skills com SKILL.md acima de 28 KB. Cada pasta original foi copiada inteira (`cp -r`) para `skills-revisadas/<name>/`; o SKILL.md foi refeito e o excedente foi para `references/`. Nenhum arquivo de references/ que já existia foi alterado (visual-law e juiz já tinham references/; os novos arquivos têm nomes diferentes, e o script de montagem recusa sobrescrever).

| skill | bytes antes | SKILL.md depois | arquivos de references (novos) |
|---|---|---|---|
| designer-de-jogos-aprendizagem | 58.682 | 15.727 | processo-dna, adaptar-jogo-comercial, gamificacao-burke, conducao-e-processamento, entregas-e-padrao-visual, modelos, repertorio-jogos, repertorio-gamificacao, rotas-complementares |
| visual-law | 47.828 | 20.218 | regras-de-redacao-simples, titulos-e-recursos-visuais, padrao-visual-por-origem, numeracao-e-convencoes-oficiais, diagnostico-rapido, fronteiras-com-outras-skills (+11 que já existiam, intactos) |
| despacho-administrativo | 46.375 | 18.893 | anexo-a-modelos-por-tipo, anexo-b-contexto-ecp-tce-es, anexo-c-exemplo-antes-depois, forma, ciclo-de-aprendizado |
| fabrica-de-cursos-moodle-ecp | 31.173 | 11.921 | h5p-e-objetos-interativos, gerador-mbz, restauracao-e-piloto, fatos-do-ava |
| book-to-skill | 31.056 | 16.445 | extraction, chapter-template, supporting-files, master-skill-template, cleanup-and-report, update-fold-in |
| juiz | 30.542 | 20.302 | duas-lentes, momentos-processuais, inputs-e-orquestracao, erros-e-lacunas, exemplos (+3 que já existiam, intactos) |
| escrita-cientifica | 28.778 | 13.160 | voz-do-fabio, estrutura-por-secao, citacoes-apa-abnt, perfil-revista-simetria |
| video-web-ecp | 28.754 | 13.605 | roteiro-e-plano, construcao-de-capitulos, temas-ecp, provedor-voz-edge-tts |
| morin-codigo-persuasao | 28.661 | 16.387 | elementos-e-catalisadores, padroes-prontos, indices-e-glossario |

Todos os SKILL.md ficaram abaixo de 20 KB (20.480 bytes). visual-law (20,2 KB) e juiz (20,3 KB) ficaram no limite: o núcleo dessas duas (preservação da substância e nota de revisão; fluxo de 11 passos e compromissos de imparcialidade) foi mantido inteiro de propósito. Se quiser chegar a 15 KB, o próximo candidato em visual-law é o checklist de 23 itens, e em juiz são os passos 8 a 10 (dispositivo, calibragem e devolutiva).

## Método

1. Montagem por script (`_notas/divisao-scripts/build.py` + um arquivo de especificação por skill). A especificação diz quais faixas de linhas do original vão para cada arquivo de references/ e quais ficam no SKILL.md. O texto movido é copiado por faixa de linhas, sem edição. Cada arquivo novo de references/ começa com um título e uma linha dizendo de onde o texto veio e quando ler.
2. No SKILL.md ficam: para que serve, fluxo de trabalho, regras centrais, formato de saída, checklist e um índice de references/ com "leia quando". Onde uma seção foi para references/, deixei no lugar um resumo de 2 a 5 linhas com o link.
3. Verificação de perda:
   - o `build.py` lista as linhas não vazias do original que não foram transpostas literalmente para nenhum arquivo novo. Em todas as skills sobraram apenas o frontmatter (reescrito), separadores `---`, cabeçalhos que eu reescrevi e as listas de referências que viraram tabela;
   - o `heads.py` lista os cabeçalhos `##` e `###` do original e confere se cada um aparece em algum arquivo novo (SKILL.md ou references/). Resultado: 286 de 287 encontrados. O único que falta é `0. Abertura (sempre, na primeira resposta)` em designer-de-jogos-aprendizagem, que foi renomeado de propósito para `0. Abertura (na primeira resposta)`.
4. Validação: `python3 /home/user/ideias/.claude/hooks/validar.py` saiu com código 0 em todos os SKILL.md e nos references/*.md novos.

As edições de forma feitas depois da montagem (tirar a ênfase gritada, ajustes de 1 a 7 frases por skill) não estão nas especificações: se rodar o `build.py` de novo, elas precisam ser refeitas. Em book-to-skill, essas edições estão em `book_post.py`.

## Por skill

**designer-de-jogos-aprendizagem.** Ficaram no SKILL.md: introdução, §0 Abertura, §1 Roteador, o checklist §10 e as salvaguardas §11.8, além de três seções novas: fluxo por rota (resumo de D.N.A., adaptação, gamificação, rotas complementares e condução, com os dois pontos de parada), formato de saída (núcleo fixo da §6) e o mapa §→arquivo, para que as remissões internas (§2, §8.3, §11.4…) continuem válidas. Para references/ foram §2, §3, §4, §5, §6 (sem o núcleo), §7, §8, §9 e §11.1–11.7. Description reescrita, com os limites em relação a acabamento-de-jogos, fabrica-de-cursos-moodle-ecp e planejamento-estrategico-ecp.

**visual-law.** Ficaram no SKILL.md: regra de acionamento, finalidade, modos, formato de entrega, preservação da substância jurídica, organização inicial, nota de revisão e checklist. Para references/ foram: perfis de leitor + linguagem simples + linguagem inclusiva; títulos + SARA + recursos visuais + a tabela recurso × meio; padrão visual e padrões por origem; numeração e convenções oficiais; diagnóstico rápido; tabela de fronteiras. No SKILL.md entrou um resumo das regras de redação e de forma. A lista "Referências por tipo de peça" virou tabela com "leia quando" e agora cobre os arquivos antigos e os novos. A description mantém a trava de acionamento ('use visual law' / 'use legal design'), sem caixa alta.

**despacho-administrativo.** Os anexos A, B e C foram para references/ inteiros. "Forma" e a Volta 2 do ciclo de revisão também foram, com resumo no SKILL.md. "Aprendizados acumulados" ficou no SKILL.md, porque é o lugar onde o ciclo de aprendizado grava as regras novas. Description com os limites em relação a peticao-administrativa, redigir-parecer e visual-law. Tirei "Use sempre" e reescrevi as duas frases "Nunca converter…" com o motivo.

**fabrica-de-cursos-moodle-ecp.** Ficaram no SKILL.md: regras de segurança no AVA, portões G0–G4, padrão de curso, padrão de redação, conferência (§7) e como relatar. Para references/ foram §5/§5-A, §6, §8/§9 e §10/§11. Entrou uma tabela "etapa → arquivo". As regras de segurança continuam como limites, sem caixa alta e com o motivo.

**book-to-skill** (skill de terceiros, em inglês). O corpo continua em inglês. A description passou para o português, com frases do Fábio e os limites em relação a skill-creator e aprendizagem-acelerada. Os passos 2, 2.5, 2.6, 7, 8, 9 e 10 e o fluxo de atualização foram para references/, com resumo de cada passo no SKILL.md. "CRITICAL", "do NOT" e "FIRST/END" foram reescritos em caixa normal, também nos arquivos movidos (única exceção à cópia literal: só a forma da ênfase mudou). README, CHANGELOG, testes e scripts foram copiados sem alteração. Removi as pastas `__pycache__` que surgiram na cópia.

**juiz.** Ficaram no SKILL.md: compromissos, os 11 passos inteiros, modos de saída, critério de aceite e notas éticas. Para references/ foram §4 (duas lentes, com resumo), quadro da §5 (com resumo), §7 + §9, §10 e §11. A seção "Resiliência de apoios" foi reescrita em um parágrafo, sem o "**NUNCA**", com a mesma regra. Description sem "GATE/SOMENTE/NÃO", mantendo a trava de comando de julgamento e os limites em relação a revisor-senior, metacognitivo, construir-peticao e pesquisa-juridica. Os campos `metadata` foram mantidos.

**escrita-cientifica.** Ficaram no SKILL.md: regras invioláveis, diagnóstico, modos, linguagem científica (inclui a tabela de força das afirmações), trabalho com fontes, entrega, integração e checagem final. Para references/ foram as marcas e os deslizes da voz do Fábio, a estrutura por seção, as citações APA/ABNT e o perfil da Simetria. Description com os limites em relação a orquestra-de-artigo e construtor-de-apresentacoes.

**video-web-ecp.** Ficaram no SKILL.md: o fluxo, as paradas, ambiente, fases 2.1–2.3, 2.5, 3 e 4 e os ajustes. Para references/ foram 1.1/1.2 (roteiro e plano, com resumo das três regras), 2.4 (construção de capítulos) e os anexos A e B. Description com os limites em relação a construtor-de-apresentacoes e HeyGen. O crédito MIT ficou no SKILL.md.

**morin-codigo-persuasao.** Ficaram no SKILL.md: como usar, tese, seis estímulos, processo em 4 passos, estrutura narrativa, NeuroScore, cheatsheet, antipadrões e escopo e limites. Para references/ foram §4/§5 (elementos e catalisadores), §7 (templates) e §11–§13 (índices e glossário). Os termos CLAIMS, PAIN e GAIN ficaram em maiúsculas porque são nomes do método, não ênfase.

## Conteúdo descartado

Nenhum conteúdo de domínio foi descartado. Saíram somente:
- descriptions antigas, todas reescritas;
- a lista de referências de visual-law, que virou tabela com o mesmo conteúdo, em forma mais curta;
- o texto da seção "Referências" de despacho-administrativo, que virou tabela;
- o texto de "Resiliência de apoios" de juiz, condensado com a mesma regra.
