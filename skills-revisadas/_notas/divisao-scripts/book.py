REFS = [
 ("extraction.md", "Extraction, cost estimate and large-book access (Steps 2, 2.5, 2.6)", "Moved verbatim from the original SKILL.md. Read before running the extractor, before quoting the cost estimate, and whenever the book exceeds ~50k tokens.", [(127,236)]),
 ("chapter-template.md", "Chapter summaries: budget matrix and template (Step 7)", "Moved verbatim from the original SKILL.md. Read before writing any chapter file (also used by the Update / Fold-in workflow).", [(335,415)]),
 ("supporting-files.md", "Supporting files: glossary, patterns, cheatsheet (Step 8)", "Moved verbatim from the original SKILL.md. Read before writing glossary.md, patterns.md and cheatsheet.md, or when merging them in an update.", [(418,448)]),
 ("master-skill-template.md", "Master SKILL.md template for the generated skill (Step 9)", "Moved verbatim from the original SKILL.md. Read before writing the generated skill's SKILL.md.", [(451,518)]),
 ("cleanup-and-report.md", "Cleanup and final report (Step 10)", "Moved verbatim from the original SKILL.md. Read at the end of a conversion or update.", [(534,586)]),
 ("update-fold-in.md", "Update / Fold-in workflow (Mode 4)", "Moved verbatim from the original SKILL.md. Read when the run is an update of an existing skill.", [(589,635)]),
]
TEMPLATE = '''---
name: book-to-skill
description: "Converte livros e documentos (PDF, EPUB, DOCX, HTML, Markdown, texto, RTF, MOBI/AZW com Calibre) em uma skill de agente estruturada, extraindo frameworks, modelos mentais, princípios, técnicas e antipadrões em SKILL.md, capítulos sob demanda, glossário, padrões e cheatsheet; também só analisa o livro ou incorpora novas fontes a uma skill de livro já existente. Use quando Fábio disser 'transforma este livro em skill', 'cria uma base de conhecimento do livro X', 'analisa este PDF antes de virar skill' ou 'acrescenta este capítulo novo à skill do livro'. Não use para criar ou ajustar uma skill de procedimento que não nasce de um livro (use skill-creator), nem para estudar o assunto em conversa sem gerar arquivos (use aprendizagem-acelerada)."
---

{{6-126}}

## Step 2 — Extract text from the source documents

Locate `scripts/extract.py` in the skill roots above and run it on `INPUT_PATHS` with `--mode <BOOK_TYPE> --install-missing ask`. It writes `<tempdir>/book_skill_work/full_text.txt` and `metadata.json`. The exact locator script, the `--check` preflight and the outputs are in [references/extraction.md](references/extraction.md).

## Step 2.5 — Pre-flight cost estimate

Before any generation, show the user sources, size, estimated input/output tokens and time, and wait for confirmation ("analyze only" switches to Mode 2). Do not hardcode prices: quote the current rate and label it an estimate. Template and formulas: [references/extraction.md](references/extraction.md).

## Step 2.6 — REPL-style access for large books (> 50k tokens)

Above ~50k tokens, probe `full_text.txt` with `wc`, `grep -n` and `sed -n` (or bounded `Read`) instead of loading it whole; this keeps cost proportional to the output. Commands in [references/extraction.md](references/extraction.md).

---

{{239-334}}

## Step 7 — Generate chapter summaries

The per-chapter budget depends on `BOOK_TYPE` and `DEPTH` (from 800–1,200 tokens for text/reference up to 2,000–3,000 for technical/study). Study depth is earned with content (a worked example, expanded "How", a failure-mode note), not padding. Write one `chapters/ch<NN>-<slug>.md` per chapter, emphasis adapted to `BOOK_TYPE`. Before writing, read [references/chapter-template.md](references/chapter-template.md) for the full budget matrix and the chapter template.

---

## Step 8 — Generate supporting files

Write `glossary.md` (alphabetical, `**Term** — definition (Ch N)`, max 1,500 tokens), `patterns.md` (when to use, how, trade-offs; max 2,000 tokens) and `cheatsheet.md` (the author's judgment: decision rules, trees, trade-off matrices, thresholds, tells; max 1,200 tokens). Formats and priorities: [references/supporting-files.md](references/supporting-files.md).

---

## Step 9 — Generate the master SKILL.md

Keep the generated SKILL.md body under 4,000 tokens with the most important content first, since compaction truncates from the end. Use the template in [references/master-skill-template.md](references/master-skill-template.md) (core frameworks, chapter index, topic index, supporting files, scope and limits).

---

{{521-533}}

## Step 10 — Cleanup and report

Remove the `book_skill_work` temp folder and report files, sizes, usage and how to reload the skill. Script and report template: [references/cleanup-and-report.md](references/cleanup-and-report.md).

---

## Update / Fold-in Workflow

Read the existing skill's indexes and files, decide per section whether new content revises an existing chapter or becomes a new one (numbered after the highest existing chapter), update chapter files with the Step 7 template, merge glossary, patterns and cheatsheet, regenerate the master SKILL.md, then run Step 9.5 and Step 10. Full workflow: [references/update-fold-in.md](references/update-fold-in.md).

---

## Reference files

| File | Read when |
|---|---|
| [references/extraction.md](references/extraction.md) | running the extractor, estimating cost, or probing a book over ~50k tokens |
| [references/chapter-template.md](references/chapter-template.md) | writing or updating any chapter file |
| [references/supporting-files.md](references/supporting-files.md) | writing or merging glossary, patterns and cheatsheet |
| [references/master-skill-template.md](references/master-skill-template.md) | writing the generated SKILL.md |
| [references/cleanup-and-report.md](references/cleanup-and-report.md) | finishing a run |
| [references/update-fold-in.md](references/update-fold-in.md) | the run is Mode 4 (update an existing skill) |

---

{{638-648}}
'''
