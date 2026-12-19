# Revisor sênior — exemplos

> Exemplos de uso completos, movidos do SKILL.md. Leia quando precisar ver o fluxo inteiro aplicado a um caso (diálogo por camadas + trecho da saída final).

### Exemplo 1 — Revisão limpa de contestação trabalhista (saída de construir-peticao)

**Cenário:** Contestação gerada pela [[construir-peticao]] na sequência do Exemplo 1 daquela skill. Vem direto pro revisor antes do advogado ver.

**Diálogo abreviado:**

> [T0] Skill: [carrega perfil — escritório SP, voz formal técnica]
>
> [T1] Skill: "Recebi a contestação trabalhista. Vou rodar varredura técnica, editorial, anti-IA e ética."
>
> [Passo 3] Skill: ✅ Técnico OK. ✅ Competência, partes, pedidos e fundamentação batem.
> [Passo 4] Skill: ⚠️ Editorial: encontrei 2 trigramas redundantes em III.3 ("douto, salutar e necessário entendimento"). Sugiro: "douto entendimento."
> [Passo 5] Skill: 🚨 Anti-IA: encontrei 4 gerúndios em sequência em III.2 ("ressaltando, evidenciando, contribuindo, demonstrando"). Reescrevi:
>   Antes: "A prova ressalta a versão da Ré, evidenciando ausência de horas extras, contribuindo para o afastamento das pretensões, demonstrando a improcedência."
>   Depois: "A prova confirma a versão da Ré: não há horas extras. As pretensões devem ser afastadas."
> [Passo 6] Skill: ✅ Ético OK. Sem garantia, sem exposição, sem captação.
>
> [Passo 7-8] Skill: "Sinal: 🟡 Amarelo. 2 ajustes editoriais + 1 anti-IA aplicado. Pronto pra revisão final tua."

**Saída final (trecho do relatório):**
> ### Pontos OK
> - Endereçamento correto (Vara do Trabalho).
> - Pedidos hierárquicos sem contradição.
> - Fundamentação ancorada em prova documental + Súmulas TST 338 e 109.
>
> ### Ajustes recomendados (2)
> 1. III.3 §2: "douto, salutar e necessário entendimento" → "douto entendimento".
> 2. III.2 §1: reescrita de chuva de gerúndios (aplicada).
>
> ### Red flags
> Nenhuma.
>
> ### Próximos passos
> Reler os 2 ajustes editoriais. Se OK, protocolar até 18/06/2026.

---

### Exemplo 2 — Revisão de peça externa com red flag ético

**Cenário:** Advogado cola uma inicial que ele escreveu em outro plugin/manualmente, pedindo "passa pelo Dr. Cláudio antes de eu mandar". Peça tem qualidade técnica boa mas inclui frase de captação implícita ("nosso escritório, líder em previdenciário, tem dezenas de casos vitoriosos como o seu").

**Diálogo abreviado:**

> [T0] Skill: [carrega perfil]
> [T1] Skill: "Recebi inicial previdenciária. Rodando varreduras."
>
> [Passo 3] Skill: ✅ Técnico OK em maior parte. ⚠️ Item II.4: cita Súmula 149 STJ sem trecho da ementa. Sugiro complemento.
> [Passo 4] Skill: ✅ Editorial OK.
> [Passo 5] Skill: ⚠️ Anti-IA: 1 trigrama empilhado em I.2, 1 conclusão genérica em final ("aguarda-se decisão justa e equânime"). 2 ajustes sugeridos.
> [Passo 6] Skill: 🚨 RED FLAG. Frase em I.1: "nosso escritório, líder em previdenciário, tem dezenas de casos vitoriosos como o seu" — viola Prov. 205/2021 (auto-promoção, garantia indireta de resultado, captação). Não protocole sem reescrever.
>
> [Passo 7-8] Skill: "Sinal: 🔴 Vermelho. 1 red flag ética bloqueia entrega. Proposta de reescrita: 'A Autora busca a concessão do salário-maternidade rural com base na Lei 8.213/91, art. 11, §1º, e Súmula 149 STJ.'"

**Saída final (trecho):**
> ### 🚨 Red flag — Ético (Prov. 205/2021 CFOAB)
>
> Trecho I.1: "nosso escritório, líder em previdenciário, tem dezenas de casos vitoriosos como o seu"
>
> **Violações identificadas:**
> 1. Auto-promoção ("líder em previdenciário") — vedada em peça processual.
> 2. Garantia indireta de resultado ("casos vitoriosos como o seu") — vedação direta.
> 3. Captação implícita — pode ser interpretada como mercantilização da advocacia.
>
> **Proposta de reescrita:** [neutra, focada no caso da cliente]
>
> **Recomendação:** não protocole sem reescrever este trecho. O risco de representação à OAB é real.
