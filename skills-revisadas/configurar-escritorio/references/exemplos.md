# Configurar escritório — exemplos

> Exemplos de uso completos, movidos do SKILL.md. Leia quando precisar ver o fluxo inteiro aplicado a um caso (diálogo por camadas + trecho da saída final).

> Nomes de escritórios, advogadas e números de OAB são fictícios.

### Exemplo 1 — Setup express disparado por construir-peticao

**Cenário:** Advogada experiente em previdenciário tenta construir uma inicial; o Dr. Cláudio detecta ausência de perfil e dispara configurar-escritorio em modo express.

**Diálogo abreviado:**

> [T0 — automático] construir-peticao detectou perfil ausente. Chama configurar-escritorio modo express.
>
> [T1] Skill: "Pra continuar a inicial, preciso conhecer o escritório em 3 perguntas. (Pode rodar `/dr-claudio:setup` depois pro perfil completo.)"
>
> "1. Nome do escritório como aparece em peça?"
> Adv: "Maria Silva Advocacia."
>
> "2. Área primária? (a que mais vai sair em peças)"
> Adv: "Previdenciário."
>
> "3. Voz preferida? (formal-técnica clássica / formal moderna / acessível-direta / mista)"
> Adv: "Formal moderna."
>
> Skill: [grava perfil mínimo + flag pra completar] "Perfil mínimo salvo. Voltando pra inicial."
>
> [controle volta pra construir-peticao]

**Saída final (escritorio.md gravado):**
```markdown
---
nome: Maria Silva Advocacia
versao_perfil: 0.1-express
data_criacao: 2026-06-05
modo: express
campos_pendentes: [socios_oab, sede, areas_secundarias, posicionamento, hierarquia_valor, padroes_editoriais, juizos_preferidos]
---

# Maria Silva Advocacia

## Áreas
- Primária: previdenciário

## Voz editorial
- Formal moderna

> Perfil em modo express. Rode `/dr-claudio:setup` pra completar.
```

---

### Exemplo 2 — Setup completo, escritório novo

**Cenário:** Escritório recém-formado (3 sócias) decide adotar Dr. Cláudio. Rodam `/dr-claudio:setup`. Sócia condutora é trabalhista (polo passivo).

**Diálogo abreviado:**

> [T1] Skill: "Primeira vez, atualização ou express?"
> Adv: "Primeira vez, escritório novo."
>
> [T2 — Turno 1] Skill: "Nome, sócios + OAB, sede?"
> Adv: "Silva, Costa & Reis Advogadas. Maria Silva OAB/SP 123456, Joana Costa OAB/SP 234567, Paula Reis OAB/SP 345678. São Paulo, OAB/SP."
>
> [T2 — Turno 2] Skill: "Áreas primárias, secundárias, vedadas?"
> Adv: "Primária: trabalhista polo passivo (defesa de empresa). Secundária: cível empresarial. Não atendemos: criminal, família, previdenciário."
>
> [T2 — Turno 3] Skill: "Posicionamento? Hierarquia de valor?"
> Adv: "Defesa empresarial preventiva. Hierarquia: técnico, sênior, boutique."
>
> [T3 — Turno 4] Skill: "Voz editorial? Tem amostra de peça?"
> Adv: "Formal moderna. Cola amostra de contestação trabalhista de 2024."
> Skill: [analisa amostra] "Calibrado: conectivos diretos, 1 latim por peça (`in casu` quando agrega), trigramas raros."
>
> [T3 — Turno 5] Skill: "Padrões editoriais — cabeçalho, fatos, pedidos, citação?"
> Adv: [responde]
>
> [T3 — Turno 6] Skill: "Juízos preferidos, tabela seccional, padrão de assinatura?"
> Adv: [responde, indica TRT-2 como referência principal]
>
> [Passo 5] Skill: "Perfil completo gravado. Resumo:" [mostra arquivo]
>
> [Passo 6] Skill: "Próximos passos:
>   • Rodar [[base-conhecimento]] pra catalogar 5-10 contestações modelo do escritório?
>   • Instalar `dr-claudio-trabalhista` — vai injetar súmulas TST e jurisprudência consolidada na sua área primária?"
> Adv: "Os dois."

**Saída final (escritorio.md gravado):**
```markdown
---
nome: Silva, Costa & Reis Advogadas
socios:
  - {nome: Maria Silva, oab: SP-123456}
  - {nome: Joana Costa, oab: SP-234567}
  - {nome: Paula Reis, oab: SP-345678}
sede: São Paulo
seccional: OAB/SP
versao_perfil: 0.1
data_criacao: 2026-06-05
modo: completo
---

# Silva, Costa & Reis Advogadas

## Identidade
3 sócias, sede em São Paulo, vinculadas à OAB/SP.

## Áreas
- Primária: trabalhista polo passivo (defesa de empresa)
- Secundária: cível empresarial
- Vedadas: criminal, família, previdenciário

## Posicionamento
Defesa empresarial preventiva.

## Hierarquia de valor
Técnico • Sênior • Boutique

## Voz editorial
Formal moderna. Conectivos diretos. Latim só quando agrega precisão (1-2 por peça). Trigramas tradicionais quase ausentes (no máximo 1 na peça inteira).

## Padrões editoriais
- Cabeçalho: padrão TRT-2 (endereçamento à Vara do Trabalho competente)
- Estrutura "Dos Fatos": numerada cronológica
- Política de pedidos: principal + subsidiário em causas complexas; só principal em causas simples
- Citação: trecho de ementa + referência completa
- Trigramas tradicionais: raros
- Latim: 1-2 por peça (`in casu`, `pacta sunt servanda` quando aplicável)

## Padrões operacionais
- Juízos preferidos: Varas do Trabalho de São Paulo capital, TRT-2
- Tabela seccional: OAB/SP 2026
- Padrão de assinatura: nome + OAB/SP + endereço escritório
```
