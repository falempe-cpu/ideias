# Gerador do MBZ (§6)

Texto integral da §6 do SKILL.md original: insumos e kits, como trazer os textos para o disco, formato do arquivo, o que copiar do modelo e os detalhes que fazem a restauração funcionar.

## 6. Gerador do MBZ

### Insumos

1. **Backup-modelo sem usuários** de um curso do AVA que já tenha Livro, Página, Questionário com questões, H5P, fórum Avisos, enquete, Certificado Simples e um emblema. O modelo usado foi o backup do curso de teste 2023. Peça o arquivo ao usuário; se o AVA tiver sido atualizado, peça um backup novo.
2. **Textos validados**, convertidos em um `curso.json` com: etapas (título, objetivo, capítulos, resumo, exercício antes e depois da resposta, 10 questões), prova final e capítulos do guia.
3. **Kit de referência** (`kit-fabrica-de-cursos-ecp.zip`): `parse.py` (textos → `curso.json`), `h5pgen.py` (pacotes H5P), `gen.py` (MBZ), um `curso.json` de exemplo, os H5P e o backup-modelo. Se o kit estiver anexado ou no Projeto, adapte os scripts. Se não estiver, reescreva-os seguindo esta seção. Os scripts têm trechos específicos do curso de exemplo (nomes, emblemas, texto do certificado): revise cada um.
4. **Segundo kit** (`kit-curso-auditores-20261206.zip`), mais novo: `build.py` (Claude Docs em XML e em PDF → `curso.json` e H5P), `gen2.py` (MBZ, já com sumário e descrição separados e os campos do catálogo), `check.py` (a conferência da seção 7), `h5pgen.py` e o backup-modelo. Prefira este kit como ponto de partida.

### Como trazer os textos validados para o disco

Resultados pequenos de ferramenta chegam só no contexto e não viram arquivo. Para documentos do Claude Docs, a leitura em XML ou a exportação em Markdown só é gravada em disco quando o resultado é grande (acima de uns 45 KB). Para um documento pequeno, exporte em PDF (sempre grande) e extraia com `pdftotext -layout`, ou junte os textos em um documento maior. Confira a conversão inteira de pelo menos uma etapa, lendo o resultado.

Na exportação em PDF, informe o id da aba do documento, e não o id do nó. Se precisar da estrutura (títulos, listas, tabelas, negrito), leia o PDF com `pymupdf` em vez de `pdftotext`:

- tamanho da fonte: 16,5 = título de nível 2; 13,5 = nível 3; 12 = corpo;
- negrito: `flags & 16`;
- listas: recuo x de 54 a 66 = item numerado; x a partir de 66 = item com marcador;
- tabelas: monte pelas posições das linhas (agrupe por y e por x). O `find_tables` quebra células com mais de uma linha;
- junte os blocos de um mesmo parágrafo que o negrito separou (distância vertical de até 19,5) e os parágrafos que continuam na página seguinte; retire o cabeçalho de tabela repetido na virada de página;
- conserte negritos partidos entre linhas e endereços quebrados no meio.

No XML do Claude Docs, uma palavra em itálico pode vir partida em vários nós depois de edições. Una os itálicos vizinhos antes de converter em `*…*`, senão o DragText quebra.

### Formato do arquivo

- `.mbz` é um `tar.gz` (formato USTAR). O primeiro membro é `.ARCHIVE_INDEX`: primeira linha `Moodle archive file index. Count: N`; depois, uma linha por entrada, com tabulações: `caminho\tf\ttamanho\tmtime` para arquivos e `caminho/\td\t0\t?` para pastas.
- Raiz: `moodle_backup.xml`, `questions.xml`, `files.xml`, `files/<2 letras>/<sha1>`, `badges.xml`, `gradebook.xml`, `completion.xml`, `groups.xml`, `outcomes.xml`, `roles.xml`, `scales.xml`, `grade_history.xml`, `course/`, `sections/section_<id>/`, `activities/<tipo>_<cmid>/`.
- Cada atividade tem `module.xml`, `<tipo>.xml`, `inforef.xml`, `grades.xml`, `roles.xml`, `calendar.xml`, `competencies.xml`, `filters.xml`, `grade_history.xml`.
- Os ids são livres, desde que únicos e coerentes entre os arquivos. A restauração remapeia todos.

### O que copiar do modelo e o que gerar

- **Copiar e ajustar** (trocar seção e restrições): fórum Avisos, enquete, certificado (com as imagens de fundo em `files.xml`). No certificado, reescrever o texto da frente, o verso, o nome do curso e as horas.
- **Copiar como estão**: arquivos triviais da raiz e de `course/` (inscrições, filtros, papéis).
- **Gerar do zero**: Livros, Páginas, H5P, Questionários, `questions.xml`, `files.xml`, `badges.xml`, seções, `course/course.xml` (a partir do modelo), `course/inforef.xml` (sem `fileref`), `course/contentbank.xml` vazio e o bloco `<contents>` mais as configurações de seção e de atividade em `moodle_backup.xml` (duas por item: `_included` 1 e `_userinfo` 0).

### Detalhes que fazem a restauração funcionar

- **Livro:** capítulos com `pagenum`, `subchapter` 0, `title`, `content` (HTML escapado), `contentformat` 1. Use `numbering` 0 quando o título já traz o número. Anexos do capítulo: `component` mod_book, `filearea` chapter, `itemid` = id do capítulo, e link `@@PLUGINFILE@@/arquivo.pdf` no HTML.
- **Página de exercício:** o enunciado, a orientação de escrever fora do AVA e a resposta dentro de `<details><summary>Ver a resposta comentada</summary>…</details>`. Página e Livro aceitam esse HTML.
- **H5P:** o pacote entra em `files.xml` com `component` mod_h5pactivity, `filearea` package, `itemid` 0, mais a entrada de pasta (`filename` ".", tamanho 0, hash `da39a3ee5e6b4b0d3255bfef95601890afd80709`, sem arquivo físico).
- **Questões:** para cada questionário, duas categorias no contexto do próprio questionário (`contextlevel` 70, `contextinstanceid` = cmid): `top` e a padrão, filha de `top`, com as questões. Mantenha as duas categorias do contexto do curso que vêm no modelo. O `inforef.xml` do questionário lista as suas duas categorias.
- **Questão de múltipla escolha:** `single` 1 e `shuffleanswers` 1 na questão (sem isso o embaralhamento do questionário não vale), `fraction` 1.0000000 na correta, `feedback` em cada alternativa.
- **Questionário formativo:** `preferredbehaviour` immediatefeedback, `attempts_number` 0, uma questão por página, opções de revisão 69904, `completionminattempts` 1, `completion` 2.
- **Prova final:** deferredfeedback, 3 tentativas, `grademethod` 1, `grade` 10, `sumgrades` = número de questões, `gradepass` 7 no item de nota, e no `module.xml` `completion` 2, `completiongradeitemnumber` 0, `completionpassgrade` 1.
- **Restrições:** JSON em `<availability>`, no formato `{"op":"&","showc":[true,…],"c":[…]}`. Condições usadas: `{"type":"completion","cm":<cmid>,"e":1}`, `{"type":"grade","id":<item de nota>,"min":70}` e `{"type":"days","d":"5"}`, que é um plugin próprio do AVA.
- **Notas:** em `gradebook.xml`, troque a agregação do curso de 11 para 13 (Natural). Em cada `grades.xml`, `weightoverride` 1 e `aggregationcoef2` 1 para a prova e 0 para testes e H5P. O certificado imprime a nota do curso, que precisa ser igual à da prova.
- **Emblemas:** em `badges.xml`, critério tipo 0 (geral, método 1) e critério tipo 1 (atividades, método 1 = todas), com parâmetros `module_<cmid>`. Imagens `f1.png` (100 px), `f2.png` (35 px) e `f3.png` (512 px), `component` badges, `filearea` badgeimage, `itemid` = id do emblema, no contexto do curso. Essas imagens não entram em nenhum `inforef`.
- **Curso:** nome, nome breve, data de início e `visible` 0. O `summary` (Sumário do curso) leva o conteúdo programático: a lista dos módulos com os capítulos. O campo `descricao` leva o objetivo, em um parágrafo. Nunca grave o mesmo texto nos dois: o catálogo mostraria o objetivo duas vezes e ficaria sem conteúdo programático.
- **Campos personalizados do curso:** `instrutor`; `carga_horaria` (HH:MM); `descricao`; `modalidade` (1 = a distância); `publico_alvo` (1 = público em geral, 2 = jurisdicionados, 3 = servidores do TCEES); `tipo` (1 = público, 2 = fechado); `destaque_portal` 0; `localizacao` (3 = evento externo); `exibir_datas`; e `exibir_no_catalogo` = 2 (Não) até o lançamento (1 = Sim).
- A categoria não vai no MBZ. Ela é a do curso vazio em que o arquivo é restaurado.
- Retire nomes de autores e ids de usuários dos arquivos copiados do modelo.
