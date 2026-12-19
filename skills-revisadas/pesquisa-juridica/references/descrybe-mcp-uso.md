# MCP Descrybe — status e regras de uso

> Referência do Passo 1 (Camada 0) e do bloco de busca do `pesquisa-juridica`.
> Compartilhado com [[analisar-jurisprudencia]] (cópia espelho em `analisar-jurisprudencia/references/`).

---

## O que estabelece

**Status atual: base de direito AMERICANO.** O MCP Descrybe (ferramentas `search_cases_by_concept`,
`search_case_text`, `find_case_from_reference`, `search_laws_and_rules` etc.) consulta jurisprudência e
legislação dos **Estados Unidos**. Não há, hoje, base brasileira compatível conectada.

Consequência direta:

| Situação | Uso do Descrybe |
|---|---|
| Buscar jurisprudência brasileira sobre um tema | ❌ Nunca — caminho é a **fonte primária BR**: portais de jurisprudência dos tribunais, Painel de Precedentes Qualificados (STJ), portal de Repercussão Geral (STF), DJe |
| Mapear correntes majoritária/minoritária no Brasil | ❌ Nunca |
| Pesquisa de direito comparado pedida pelo advogado (elemento americano no caso) | ⚠️ Complementar, com rótulo explícito de que a fonte é dos EUA |
| Base BR compatível vier a ser conectada | Rever este arquivo antes de mudar o fluxo |

**Caminho principal de busca (sempre):** fontes primárias brasileiras + a base do escritório via [[base-conhecimento]].

## Como aplicar nesta skill

1. **Camada 0:** a skill define o caminho de busca como fontes primárias BR + base do escritório; o Descrybe só entra se o caso tem componente de direito americano **e** o advogado pediu comparação.
2. Resultado do Descrybe, quando usado, nunca entra no quadro de correntes (majoritária/minoritária) — correntes são fenômeno da jurisprudência **brasileira**; material americano vai em seção separada rotulada "direito comparado (EUA)".
3. Lacuna de jurisprudência BR sobre o tema → o quadro declara a lacuna ("sem decisões diretas no tribunal-alvo") e alarga pra tribunais aderentes — **não** se tapa lacuna com case law americano.
4. Ferramenta indisponível ou pedindo autenticação → seguir sem ela; o fluxo principal não depende do MCP.

## Armadilhas

- **Contaminar o ranqueamento:** decisão americana não tem força 0-5 na escala da skill — ela está fora da escala.
- **"Traduzir" um holding americano como se fosse corrente brasileira** — o erro mais grave possível nesta skill.
- **Usar o Descrybe porque as fontes BR deram trabalho.** Dificuldade de busca não muda a jurisdição do caso.
- **Esquecer de rever este arquivo** quando o roadmap conectar base brasileira — o status aqui é o interruptor do fluxo.
