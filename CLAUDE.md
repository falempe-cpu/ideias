# Repositório `ideias`

Espaço de trabalho de Fabio para protótipos, páginas e materiais avulsos. As áreas de trabalho são:
- jurídico do consumidor e perícia financeira;
- Escola de Contas Públicas (ECP/TCE-ES): cursos, pós-graduação e planejamento;
- livros de não ficção pelo Método Scribe;
- jogos e páginas web.

Idioma padrão: português do Brasil.

## Como trabalhar aqui

**Autonomia.** Execute a tarefa inteira sem pedir licença a cada passo. Diante de uma ambiguidade, escolha a interpretação mais provável, declare a suposição em uma linha e siga. Pare e pergunte somente quando:
- a ação for irreversível (apagar, sobrescrever trabalho alheio, force-push);
- algo for sair para fora (e-mail, Drive, Notion, publicação, mensagem a terceiros);
- a decisão for de mérito e couber a Fabio, como uma tese jurídica, um preço ou um nome de produto.

**Ciclo de execução.** Para qualquer entrega não trivial:
1. Escreva o critério de pronto em uma ou duas linhas: o que precisa ser verdade no fim.
2. Faça.
3. Verifique contra o critério com evidência real (rodar, renderizar, recalcular, reler a fonte). "Parece certo" não conta.
4. Se falhar, corrija e volte ao passo 3, no máximo 3 rodadas. Se ainda falhar, entregue dizendo exatamente o que ficou pendente.

Antes de dizer que terminou, use a skill `/verificar`.

**Escopo.** Mude só o que a tarefa pede. Prefira a solução mais simples que atende. Se notar outro problema, mencione, sem consertar por conta própria.

**Relato honesto.** Diga o que foi verificado e como. O que não deu para verificar vai dito com essas palavras.

## Mecanismos automáticos (`.claude/`)

- `hooks/validar.py` roda depois de cada edição e valida o arquivo: HTML com tags balanceadas e DOCTYPE, JSON, frontmatter e links de SKILL.md, blocos de código em Markdown e sintaxe Python. Se der erro, a mensagem volta para você: corrija na hora.
- No fim do turno, o mesmo validador roda em todos os arquivos alterados e bloqueia o encerramento se algo estiver quebrado.
- `settings.json` libera leitura e edição no projeto e as operações de git locais. Pede confirmação para `rm -rf`, `reset --hard` e force-push. Bloqueia push direto em `main` e a leitura de `.env` e credenciais.

## Limites que valem sempre

- Desenvolva no branch indicado pela sessão. Nunca faça push em `main`.
- Dados de terceiros (candidatos, partes de processos, clientes) não vão para serviços externos.
- Peças jurídicas: cálculos com memória aberta, e só cite jurisprudência que você conseguiu conferir. Marque o que não foi conferido.

## Pastas

- `skills-revisadas/`: versões corrigidas das Skills da conta, para subir no claude.ai. O plano está em `skills-revisadas/RELATORIO.md`.
- `pacotes/`: os 75 zips prontos para upload, com `PASSO-A-PASSO.md`. Tudo junto em `skills-revisadas-pacotes.zip`.
- `.claude/skills/`: skills deste projeto (`verificar`, `karpathy-guidelines`).
