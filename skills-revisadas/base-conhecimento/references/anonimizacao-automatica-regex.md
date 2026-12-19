# Anonimização automática — padrões de detecção e substituição

> Referência do Passo de anonimização do `base-conhecimento` (input condicional nº 6 e trava LGPD:
> "sem anonimização, não salvo"). Padrões pra detectar dados de cliente em peças/contratos antes de virarem modelo.

---

## O que estabelece

Duas camadas, nesta ordem:

1. **Identificadores estruturados** — detectáveis por regex com alta precisão (tabela abaixo).
2. **Nomes e contexto** — não há regex confiável pra nome próprio; a detecção é semântica (o modelo lê e marca), com confirmação do advogado antes de salvar.

| Dado | Padrão (regex) | Substituição |
|---|---|---|
| CPF | `\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b` | `[CPF]` |
| CNPJ | `\b\d{2}\.?\d{3}\.?\d{3}/?\d{4}-?\d{2}\b` | `[CNPJ]` |
| Processo (padrão CNJ) | `\b\d{7}-?\d{2}\.?\d{4}\.?\d\.?\d{2}\.?\d{4}\b` | `[Nº PROCESSO]` |
| Telefone BR | `\(?\b\d{2}\)?\s?9?\d{4}[- ]?\d{4}\b` | `[TELEFONE]` |
| E-mail | `[\w.+-]+@[\w-]+\.[\w.]+` | `[E-MAIL]` |
| CEP | `\b\d{5}-?\d{3}\b` | `[CEP]` |
| OAB | `OAB[/ ]?[A-Z]{2}\s?n?º?\s?\d{2,6}` | `[OAB]` (manter a do próprio escritório se o advogado quiser) |
| Placa de veículo | `\b[A-Z]{3}-?\d[A-Z0-9]\d{2}\b` | `[PLACA]` |
| Conta/agência | `\bag(ência|\.)?\s?\d{3,5}\b.{0,20}\bc(onta|/c|\.)?\s?\d{4,12}-?\d?\b` (caso a caso) | `[DADOS BANCÁRIOS]` |

**Nomes e entidades (camada semântica):** partes, testemunhas, empresas, endereços → substituição por papel
processual: `AUTOR`, `RÉ`, `RECLAMANTE`, `TESTEMUNHA 1`, `[EMPRESA]`, `[ENDEREÇO]`. Consistência obrigatória:
o mesmo titular recebe o mesmo marcador no documento inteiro.

## Como aplicar nesta skill

1. Rodar as regex sobre o texto e montar a **lista de achados** (dado → marcador proposto).
2. Passar a camada semântica: nomes, apelidos, cargos identificadores ("o único gerente da filial X" identifica tanto quanto o nome).
3. Apresentar o diff ao advogado no formato do Passo de confirmação: "Detectei dados de cliente real: … Vou anonimizar antes de salvar. Confirma?"
4. Só salvar após confirmação — a trava é bloqueante (LGPD): detectou e não anonimizou, não cataloga.
5. Falso-positivo apontado pelo advogado (ex.: número que parecia CPF mas é código interno) → remover do diff e seguir.

## Armadilhas

- **Confiar só na regex.** CPF sem pontuação no meio de tabela, nome composto, dado sensível narrado em prosa ("portador de …") passam batido — a camada semântica não é opcional.
- **Anonimizar demais.** Datas, valores e teses são o que dá utilidade ao modelo — o alvo é o **identificador**, não o conteúdo jurídico.
- **Perder a consistência de marcadores.** "AUTOR" no parágrafo 3 e "J.S." no parágrafo 40 deixam o modelo confuso e reidentificável por cruzamento.
- **Esquecer metadados e frontmatter.** O nome do cliente adora sobreviver no título do arquivo, no frontmatter e no nome de anexo citado — varrer tudo, não só o corpo.
