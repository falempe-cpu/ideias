# Analisar documentos — exemplos

> Exemplos de uso completos, movidos do SKILL.md. Leia quando precisar ver o fluxo inteiro aplicado a um caso (diálogo por camadas + trecho da saída final).

### Exemplo 1 — Análise de prova trabalhista (Súmula 338 TST aplicada)

**Cenário:** Continuação do Exemplo 1 de `construir-peticao` — contestação trabalhista, indústria. Advogada lista os documentos.

**Diálogo abreviado:**

> [T0] Skill: [perfil carregado, satélite trabalhista instalado, detecta área]
>
> [T1] Skill: "Cola lista e tese."
> Adv: "Cartão de ponto integral 03/2023-05/2025, contrato CLT, PPP, LTCAT, recibos 25 holerites, 5 declarações de testemunhas. Tese: improcedência total — não há horas extras, não há insalubridade, dispensa regular."
>
> [T2] Skill: "Polo passivo. Documentos da contraparte no conjunto?"
> Adv: "Nenhum."
> Skill: [showback do diagnóstico]
>
> [T3 + satélite] Skill: [analisa cada documento; satélite trabalhista injeta critério da Súmula 338 TST sobre integridade do cartão]
>
> [T4] Skill: [silencioso — sem sinais ativados]
>
> [Passo 5] Skill: [análise de conjunto — robusta]
> [Passo 7] Skill: [estratégia + lacuna: ata notarial confirmando integridade do PPP seria bônus]
> [Passo 7.5] Skill: [anti-IA pass]
>
> [Passo 8] Skill: "🟢 Conjunto sustenta a tese. 35 documentos analisados, 28 com força alta ou média favorável, 7 documentos a NÃO juntar (irrelevantes). 1 prova adicional sugerida: ata notarial da integridade do cartão de ponto eletrônico."

**Saída final (trecho):**

```markdown
## Resumo executivo
🟢 **Conjunto sustenta a tese de improcedência total.**

35 documentos analisados. 28 com força alta/média favorável à defesa, 7 a NÃO juntar.

## Tabela documento × força

| # | Documento | Forma | Adm. | Força | Justificativa |
|---|-----------|-------|------|-------|---------------|
| 1 | Cartão de ponto integral 03/2023-05/2025 | Eletrônico íntegro | ✅ | 🟢 ALTA | Súmula 338 TST: cartão íntegro neutraliza alegação de horas extras. **Documento-âncora.** |
| 2 | PPP + LTCAT atualizado | Original | ✅ | 🟢 ALTA | Afasta adicional de insalubridade (NR-15 + Lei 8.213). |
| 3 | Contrato CLT | Original assinado | ✅ | 🟡 MÉDIA | Estabelece função (encarregado), salário e jornada contratual. Suporta tese se cotejado com cartão. |
| 4 | 25 holerites | Cópia simples | ✅ | 🟡 MÉDIA | Confirma salário recebido. Pode ser cotejado com pedidos. |
| 5-9 | Declarações de testemunhas | Original | ⚠️ | 🟡 MÉDIA | Admissibilidade OK, mas testemunha pode ser arrolada e ouvida — prova oral é mais forte. Considerar transformar em arrolamento. |
| ... | ... | ... | ... | ... | ... |

## Análise de conjunto
✅ Suporta tese sem lacuna grave.
- Sequência probatória encadeada: contrato (vínculo) → cartão (jornada) → holerites (remuneração) → PPP+LTCAT (condições) → testemunhal (contexto).
- Sem contradição interna identificada.

## Estratégia probatória
1. **Documento-âncora:** Cartão de ponto eletrônico. Sustenta isoladamente toda a tese de jornada.
2. **Ordem de juntada:** começar pelo contrato (contextualiza) → cartão (impacto) → holerites → PPP/LTCAT → declarações.
3. **Em audiência:** se autoria do cartão for impugnada, requerer perícia. Resultado favorável quase garantido se sistema for íntegro.

## Provas a produzir
- **Ata notarial** da integridade do sistema eletrônico de ponto (custo médio, alto valor probatório, blindagem contra impugnação).
- **Arrolamento de testemunhas** (substituir declarações escritas por depoimento — mais forte).

## Documentos a NÃO juntar
- 5 holerites de período fora do contrato (2018-2019) — irrelevantes, sugerem confusão.
- 2 declarações de testemunhas com linguagem repetitiva (parecem feitas em série) — risco de fragilizar credibilidade do conjunto.
```

---

### Exemplo 2 — Conjunto com prova ilícita identificada (red flag)

**Cenário:** Cliente trouxe documentos pra ação por assédio moral contra ex-empregador. Inclui gravação de áudio de reunião onde o chefe agride verbalmente o cliente — gravação feita pelo cliente sem ciência dos outros presentes.

**Diálogo abreviado:**

> [T1] Skill: "Lista e tese."
> Adv: "Áudio de reunião (chefe agredindo verbalmente — pra dar peso na narrativa), 3 e-mails do chefe com tom agressivo, prontuário psiquiátrico do cliente, 4 declarações de colegas. Tese: dano moral por assédio."
>
> [T2] Skill: "Polo ativo. Pergunta-chave sobre o áudio: cliente estava presente na reunião gravada?"
> Adv: "Sim, ele estava."
>
> [T3 + T4] Skill: [analisa]
>
> [T4 — Red flag] Skill: 🚨 "Áudio: como o cliente é interlocutor (estava presente), gravação **é admissível** segundo o STF (Tema 237). ✅ OK, não é ilícita.
>
> ⚠️ **Mas:** prontuário psiquiátrico — dado sensível LGPD. Pode ser usado, mas:
> 1. Pedir juntada **em segredo de justiça**.
> 2. Anonimizar dados de terceiros mencionados no prontuário (nome do médico não é tão sensível, mas diagnósticos de comorbidades não-relacionadas devem ser ocultados).
> 3. Considerar usar **laudo pericial** futuro em vez do prontuário direto (médico-perito recebe o prontuário, emite laudo focado no que interessa)."
>
> [Passo 7.5] Skill: [anti-IA pass]
>
> [Passo 8] Skill: "🟡 Conjunto sustenta tese com ajustes. Áudio é admissível (não é ilícito). Prontuário precisa de cuidado LGPD — sugestão de segredo de justiça + perícia."

**Saída final (trecho):**

```markdown
## Pontos de atenção (Camada 4)

### ✅ Áudio de reunião — admissível
Cliente foi interlocutor da gravação (estava presente). Segundo STF Tema 237, gravação por um dos participantes sem ciência dos demais é admissível como prova. **Pode juntar.**

### ⚠️ Prontuário psiquiátrico — dado sensível LGPD
Documento essencial pra demonstrar o nexo causal entre assédio e abalo psíquico. Mas contém:
- Dados sensíveis do próprio cliente (admissível com seu consentimento expresso).
- Possíveis dados sensíveis de terceiros mencionados em anotações médicas (familiares, contexto de vida).

**Recomendações:**
1. Pedir juntada **em segredo de justiça** (CPC art. 189, II).
2. Anonimizar referências a terceiros não-essenciais antes de juntar.
3. **Alternativa preferível:** juntar atestado/relatório médico focado no nexo causal, mantendo prontuário completo apenas pra perícia (médico-perito recebe, emite laudo).

### Estratégia recomendada
Caminho A — prontuário completo em segredo de justiça (mais força probatória, mais exposição LGPD).
Caminho B — atestado + perícia futura (mais conservador, exposição mínima, retarda definição do mérito).

**Esta decisão é estratégica e fica com o advogado.**
```
