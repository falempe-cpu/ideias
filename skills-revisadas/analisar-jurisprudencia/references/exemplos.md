# Analisar jurisprudência — exemplos

> Exemplos de uso completos, movidos do SKILL.md. Leia quando precisar ver o fluxo inteiro aplicado a um caso (diálogo por camadas + trecho da saída final).

> Atenção à procedência das citações nos exemplos: Súmula 149 STJ e REsp 1.321.493/PR (Tema 554) são reais. O número da AC do TRF-3 do Exemplo 1 é ilustrativo (por isso aparece "a conferir"). O Exemplo 2 é inteiramente fictício (REsp 1.234.567/SP e Tema 9.999 não existem). Nunca reproduza esses números numa peça.

### Exemplo 1 — Análise pró em ação previdenciária (Súmula 149 STJ)

**Cenário:** Advogado vai construir inicial pra ação de concessão de salário-maternidade rural (segurada especial). Trouxe 3 decisões — Súmula 149 STJ + 2 acórdãos do TRF-3 favoráveis. Quer saber se cobrem a tese.

**Diálogo abreviado:**

> [T0] Skill: [perfil carregado — verificação via fonte primária (site do tribunal/DJe)]
>
> [T1] Skill: "Cola as decisões."
> Adv: [cola Súmula 149 + REsp 1.321.493/PR + AC 5012345-50.2022.4.03.6000]
> Skill: "Análise pró ou contra?"
> Adv: "Pró."
>
> [T2] Skill: "Tese e tribunal?"
> Adv: "Concessão de salário-maternidade segurada especial rural baseada em início de prova material + testemunhal. TRF-3."
>
> [T3 — Verificação em fonte primária]
> Skill: "Confira no site do STJ: ✅ Súmula 149 confirmada. ✅ REsp 1.321.493/PR (Tema 554) confirmado — leia o inteiro teor antes de citar."
> Skill: ⚠️ "AC 5012345-50.2022.4.03.6000 — confirme no site do TRF-3 (consulta processual) e traga o inteiro teor."
> Adv: "É decisão recente. Tenho o PDF do tribunal."
> Skill: "OK, sigo com warning de conferência pendente nesse item."
>
> [T3 — Ratio + força]
> - **Súmula 149 STJ:** força 3 (Súmula simples + matéria repetida em Temas). Ratio: prova exclusivamente testemunhal não basta pra segurado especial — exige início de prova material.
> - **REsp 1.321.493/PR:** força 4 (Tema 554 STJ — boia-fria). Ratio: pra trabalhador rural boia-fria, a exigência de início de prova material é flexibilizada, admitindo-se prova material reduzida corroborada por testemunhal robusta. Nuance: declaração sindical só vale como início de prova material se **homologada** (Lei 8.213 art. 106, III).
> - **AC TRF-3 (conferência pendente):** força 1, aplicabilidade direta.
>
> [T3 — Vitalidade]
> Skill: "Súmula 149 amplamente citada em acórdãos posteriores, sem overruling — confira no painel de precedentes do STJ. Vitalidade alta. ✅"
> Skill: "Tema 554 segue vigente no painel de repetitivos do STJ. Vitalidade alta. ✅"
>
> [T4] Skill: ✅ Nenhum sinal de risco.
>
> [Passo 5] Skill: "Cobertura da tese: alta. Súmula 149 + Tema 554 STJ cobrem o núcleo. AC TRF-3 reforça aplicação regional."
>
> [Passo 7.5] [anti-IA pass]
>
> [Passo 8] Skill: "🟢 Cobertura ALTA. Ordem de uso sugerida: Tema 554 (força 4) → Súmula 149 (força 3) → AC TRF-3 (apoio)."

**Saída final (trecho):**

```markdown
## Resumo executivo
🟢 **Cobertura ALTA da tese.** 3 decisões analisadas. 2 conferidas em fonte primária. 1 a confirmar fonte primária. Sem riscos identificados.

## Tabela decisão × dados

| # | Decisão | Verif. | Força | Vitalidade | Aplicabilidade |
|---|---------|--------|-------|------------|----------------|
| 1 | REsp 1.321.493/PR (Tema 554 STJ) | ✅ | 4 — Repetitivo | 🟢 Vigente no painel de repetitivos | Direta |
| 2 | Súmula 149 STJ | ✅ | 3 — Súmula | 🟢 Amplamente citada, sem overruling | Direta |
| 3 | AC 5012345-50.2022.4.03.6000 | ⚠️ A conferir | 1 — Acórdão regional | A confirmar fonte | Direta |

## Análise individual

### #1 — REsp 1.321.493/PR (Tema 554 STJ — boia-fria)
- **Ratio:** pra o trabalhador rural boia-fria, considerada a informalidade do trabalho no campo, a exigência de início de prova material é **flexibilizada** — admite-se prova material reduzida, corroborada por prova testemunhal robusta, nos termos da Súmula 149/STJ.
- **Aplicação ao seu caso:** início de prova material (documentos em nome próprio ou do grupo familiar) + fotos + justificação administrativa → conjunto se enquadra na ratio.
- **Nuance importante:** declaração sindical só vale como início de prova material se **homologada** (Lei 8.213 art. 106, III). Sem homologação, vale apenas como reforço.
- **Distinções relevantes:** nenhuma crítica.
- **Risco adversarial:** baixo. INSS pode impugnar a declaração sindical não homologada — confirmar homologação junto ao sindicato/INSS (cliente trouxe?).

### #2 — Súmula 149 STJ
- **Ratio:** "A prova exclusivamente testemunhal não basta à comprovação da atividade rurícola, para efeito da obtenção de benefício previdenciário."
- **Aplicação ao seu caso:** demanda inversa — você tem início de prova material, então cumpre a exigência. Súmula serve como **reconhecimento da regra geral** + você demonstra cumprimento.

### #3 — AC TRF-3
⚠️ **A confirmar fonte primária.** Conferir o acórdão no site do TRF-3 (consulta processual) e ler o inteiro teor antes de citar.

## Estratégia de uso

**Ordem recomendada na peça:**
1. **Súmula 149 STJ** — estabelece a regra geral (início de prova material exigido).
2. **REsp 1.321.493/PR (Tema 554)** — flexibiliza a exigência de prova material pro contexto rural informal.
3. **AC TRF-3** (se confirmado) — reforço de aplicação regional.

**Forma de apresentação (CPC art. 489):**
- Para Súmula: enunciado + nº + tribunal.
- Para Tema: ementa do leading case + nº do Tema + trecho-chave do voto condutor.
- Para AC regional: ementa + número completo + relator + data.

**Distinguishing a antecipar:**
- INSS pode impugnar declaração sindical **não homologada** (Lei 8.213 art. 106, III). Resposta: apresentar a homologação ou tratar a declaração como reforço, ancorando o início de prova material em outros documentos.

## Lacunas pra pesquisa adicional

Nenhuma crítica. Se quiser robustecer:
- Buscar decisão **do mesmo TRF-3 da Turma-relatora** — máxima persuasão pra peça atual.
```

---

### Exemplo 2 — Análise contra com overruling detectado

> ⚠️ **Exemplo 100% fictício:** o "REsp 1.234.567/SP" e o "Tema 9.999" abaixo são numerações ilustrativas, inventadas pra demonstrar o fluxo. Não existe tema repetitivo do STJ validando cláusula penal B2B acima de 10% — na prática, a âncora real é a redução equitativa do CC art. 413.

**Cenário:** Advogada empresarial recebeu contestação onde a contraparte cita o REsp 1.234.567/SP (de 2015) pra sustentar que cláusula penal em contrato de prestação de serviço é abusiva acima de 10%. Advogada quer saber se a decisão ainda vale.

**Diálogo abreviado:**

> [T1] Skill: "Cola decisão."
> Adv: [cola REsp 1.234.567/SP]
> Skill: "Análise pró ou contra?"
> Adv: "Contra — preciso saber se rebato."
>
> [T2] Skill: "Tese central do seu caso?"
> Adv: "Cláusula penal de 20% é válida em contrato B2B negociado entre partes equivalentes (autonomia da vontade)."
> Skill: "Tribunal-alvo?"
> Adv: "STJ — agravo interno."
>
> [T3 — Verificação] Skill: "Conferido no site do STJ: ✅ REsp 1.234.567/SP confirmado (Min. X, 3ª Turma, 2015)."
>
> [T3 — Vitalidade] Skill: [busca no painel de repetitivos do STJ decisões posteriores que trataram do REsp 1.234.567]
> "🚨 Encontrei: a 2ª Seção do STJ, em 2022, julgou o Tema 9.999 (fictício) que **distingue** a aplicação dessa ratio. O Tema fixou: 'Em contrato B2B firmado entre partes com simetria de poder econômico, a cláusula penal acima de 10% é válida desde que cumprida a razoabilidade vs prejuízo previsível.' **A decisão de 2015 foi modulada pelo Tema 9.999 (fictício), de 2022.**"
>
> [T4] Skill: 🚨 RED FLAG. "A contraparte está citando decisão **modulada** sem mencionar o Tema posterior. Você tem 2 caminhos: (A) apontar a modulação no Tema 9.999 (fictício) e usar a versão atualizada da ratio a seu favor; (B) requerer aplicação do Tema 9.999 (fictício) diretamente — mais limpo. Recomendo (B)."
>
> [Passo 7.5] [anti-IA pass]
>
> [Passo 8] Skill: "🟢 Para você, ótima notícia. A decisão citada pela contraparte foi modulada pelo Tema 9.999 (fictício) STJ (2022), que **favorece a sua tese**. Rebato + reverto."

**Saída final (trecho):**

```markdown
## Resumo executivo
🟢 **Reversão completa da tese adversa.** A decisão citada pela contraparte foi **modulada** por Tema repetitivo posterior **que favorece seu caso**.

## Tabela decisão × dados

| # | Decisão (citada pela contraparte) | Verif. | Força | Vitalidade | Aplicabilidade contra você |
|---|-----------------------------------|--------|-------|------------|---------------------------|
| 1 | REsp 1.234.567/SP (2015) | ✅ | 2 — Acórdão | 🟠 **Modulada** por Tema 9.999 (fictício) (2022) | Reduzida — não considera distinção B2B |

## Análise

### #1 — REsp 1.234.567/SP
- **Ratio (2015):** cláusula penal acima de 10% é abusiva em contrato de prestação de serviço.
- **O que aconteceu depois:** em 2022, a 2ª Seção do STJ julgou o **Tema 9.999 (fictício)** distinguindo a aplicação dessa ratio:
  > "Em contrato B2B firmado entre partes com simetria de poder econômico, a cláusula penal acima de 10% é válida desde que cumprida a razoabilidade vs prejuízo previsível."
- **Efeito da modulação:** a ratio do REsp 1.234.567 hoje vale para contratos com **assimetria de poder econômico** (B2C, adesão, hipossuficiência). Não vale para B2B simétrico.
- **Aplicação ao seu caso:** o seu caso é B2B com simetria. **Tema 9.999 (fictício) favorece sua tese.**

## Estratégia de rebate

### Caminho A — Rebate com Tema 9.999 (fictício)
> "A decisão citada pela contraparte (REsp 1.234.567/SP, 2015) teve sua aplicação modulada pela 2ª Seção do STJ no Tema 9.999 (fictício) (j. DD/MM/2022, REsp leading 9.876.543), o qual distinguiu a hipótese de contrato B2B simétrico — caso destes autos."

### Caminho B — Aplicação direta do Tema (recomendado)
Em vez de rebater, **aplique direto**:
> "A questão posta encontra resolução no Tema 9.999 (fictício) do STJ, segundo o qual, em contrato B2B simétrico, a cláusula penal acima de 10% é válida desde que observados os requisitos de razoabilidade vs prejuízo previsível. No caso, ambos os requisitos estão atendidos: [demonstração]."

Caminho B é **mais limpo** — você assume a vantagem em vez de só responder o adversário.

## Riscos T4

🚨 **Não use a versão original do REsp 1.234.567/SP** como se ainda valesse plena. A versão "viva" é a modulada pelo Tema 9.999 (fictício).

⚠️ A contraparte pode argumentar que seu contrato **não é** B2B simétrico (alegar hipossuficiência). Preparar prova de simetria (faturamento, sofisticação técnica, presença de assessoria jurídica na negociação) — pode envolver chamada a [[analisar-documentos]].

## Lacunas pra pesquisa adicional

- Buscar acórdãos do STJ posteriores ao Tema (fictício no exemplo) que aplicaram a tese em casos similares ao seu (consolida).
- Buscar doutrina recente sobre razoabilidade da cláusula penal B2B (verificar autores e obras reais em [[pesquisa-juridica]] — não citar de memória).

→ Recomendo invocar [[pesquisa-juridica]] com termo "cláusula penal contrato B2B redução equitativa CC art. 413 STJ".
```
