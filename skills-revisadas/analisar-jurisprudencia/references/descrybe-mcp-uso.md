# MCP Descrybe — status e regras de uso

> Referência do Passo 1 (Camada 0) e do Passo 4.1 do `analisar-jurisprudencia`.
> Compartilhado com [[pesquisa-juridica]] (cópia espelho em `pesquisa-juridica/references/`).

---

## O que estabelece

**Status atual: base de direito AMERICANO.** O MCP Descrybe (ferramentas `search_cases_by_concept`,
`find_case_from_reference`, `get_case_summary` etc.) consulta jurisprudência e legislação dos **Estados Unidos**.
Não há, hoje, base brasileira compatível conectada.

Consequência direta:

| Situação | Uso do Descrybe |
|---|---|
| Verificar citação de tribunal brasileiro | ❌ Nunca — caminho é a **fonte primária BR** (site do tribunal, DJe, painel de precedentes, consulta processual) |
| Buscar jurisprudência brasileira | ❌ Nunca |
| Caso com elemento de direito americano (contrato internacional, e-discovery, direito comparado solicitado pelo advogado) | ⚠️ Complementar, com rótulo explícito de que a fonte é dos EUA |
| Base BR compatível vier a ser conectada no futuro | Rever este arquivo antes de mudar o fluxo |

**Caminho principal de verificação (sempre):** inteiro teor na fonte primária brasileira — sites dos tribunais,
Diário de Justiça eletrônico, Painel de Precedentes Qualificados (STJ), portal de Repercussão Geral (STF).

## Como aplicar nesta skill

1. **Camada 0:** a skill registra o caminho de verificação como fonte primária BR; o Descrybe só entra se o próprio caso tem componente de direito americano **e** o advogado pediu.
2. Se o Descrybe for usado (hipótese excepcional), todo resultado sai rotulado: "fonte: base de direito americano (Descrybe) — sem valor de precedente no Brasil; uso apenas comparativo".
3. Jamais preencher lacuna de jurisprudência BR com resultado americano "parecido" — lacuna declarada vale mais que analogia exótica.
4. Se a ferramenta pedir autenticação ou não responder, seguir sem ela — o fluxo principal não depende do MCP.

## Armadilhas

- **Alucinação assistida por ferramenta:** achar caso americano com tese parecida e "traduzir" como se houvesse precedente BR equivalente. É o erro mais grave possível nesta skill.
- **Citar case law americano em peça brasileira sem pedido do advogado.** Direito comparado é decisão estratégica do advogado, não default da ferramenta.
- **Assumir que o MCP "deve ter" base BR** porque responde em português. A língua da interface não muda a base.
- **Esquecer de rever este arquivo** quando o roadmap conectar base brasileira — o status aqui é o interruptor do fluxo.
