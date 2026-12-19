# Pesquisa jurídica — exemplos

> Exemplos de uso completos, movidos do SKILL.md. Leia quando precisar ver o fluxo inteiro aplicado a um caso (diálogo por camadas + trecho da saída final).

> Atenção à procedência das citações nos exemplos. São reais: Súmula 149 STJ, Tema 554 / REsp 1.321.493/PR, Lei 8.213/91 art. 106, CC arts. 187, 413 e 422. São ILUSTRATIVOS (não existem ou não foram conferidos) todos os demais números de REsp, AgInt, AC e acórdãos de TJ/TRF dos dois exemplos, as porcentagens das correntes e os autores de doutrina. Eles mostram o formato da saída; nunca os reproduza numa peça ou parecer.

### Exemplo 1 — Pesquisa pré-petição em previdenciário

**Cenário:** Advogado está montando inicial pra concessão de salário-maternidade rural (caso do Exemplo 2 de `construir-peticao`). Quer mapear jurisprudência forte antes de ancorar a peça.

**Diálogo abreviado:**

> [T0] Skill: [perfil — previdenciário; busca via fontes primárias (portais dos tribunais)]
>
> [T1] Skill: "Tema?"
> Adv: "Salário-maternidade pra segurada especial rural — força da declaração do sindicato como início de prova material."
> Skill: "Foco?"
> Adv: "Jurisprudência + súmulas."
>
> [T2] Skill: "Tribunal-alvo? Janela?"
> Adv: "TRF-3 (vai pra lá). Últimos 5 anos."
>
> [T3] Skill: [showback + confirma]
>
> [T4] Skill: [busca em paralelo nas fontes primárias]
> - 4.1 portais de jurisprudência → 47 acórdãos relevantes
> - 4.3 painel de precedentes STJ → Súmula 149 STJ + Tema 554 STJ (boia-fria)
> - 4.4 (sem decisão âncora — pula)
>
> [T5] Skill: [consolida]
> - Súmula 149 STJ: força 3, vitalidade alta (amplamente citada, sem overruling).
> - Tema 554 STJ (REsp 1.321.493/PR): força 4, vigente no painel de repetitivos.
> - ⚠️ Nuance da tese: declaração sindical só vale como início de prova material se **homologada** (Lei 8.213 art. 106, III). Sem homologação, é reforço.
> - Top 5 acórdãos: 3 do STJ (3ª Seção), 2 do TRF-3 — todos confirmam corrente majoritária.
> - Corrente minoritária: 2 acórdãos isolados (TRF-1, TRF-4) com leitura mais restritiva da validade da declaração sindical — sinalizar.
>
> [Passo 6.5] [anti-IA pass]
>
> [Passo 7] Skill: "Pesquisa pronta. 47 resultados consolidados em 5 fortes + 2 alertas. Sugestão de uso ordenada."

**Saída final (trecho):**

```markdown
# Pesquisa Jurídica — Salário-maternidade rural / Declaração de sindicato

## Parâmetros
- Tema: força da declaração do sindicato como início de prova material em concessão de salário-maternidade a segurada especial rural
- Foco: jurisprudência + súmulas
- Tribunal-alvo: TRF-3
- Janela: 2021-2026

## Súmulas e Temas vinculantes

### 🟢 Tema 554 STJ (REsp 1.321.493/PR — boia-fria) — Força 4 ⭐⭐⭐⭐
**Vitalidade:** vigente no painel de repetitivos do STJ.

Ratio: pra o trabalhador rural boia-fria, considerada a informalidade do trabalho no campo, a exigência de início de prova material é **flexibilizada** — admite-se prova material reduzida, corroborada por prova testemunhal robusta.

⚠️ **Nuance sobre declaração sindical:** só vale como início de prova material se **homologada** (Lei 8.213 art. 106, III). Sem homologação, funciona apenas como reforço do conjunto probatório.

### 🟢 Súmula 149 STJ — Força 3 ⭐⭐⭐
**Vitalidade:** amplamente citada, sem overruling.

> "A prova exclusivamente testemunhal não basta à comprovação da atividade rurícola, para efeito da obtenção de benefício previdenciário."

## Corrente majoritária (TOP 5)

| # | Decisão | Tribunal | Data | Força | Ratio (resumido) |
|---|---------|----------|------|-------|------------------|
| 1 | AgInt no AREsp 1.234.567/SP | STJ 3ª Seção | 03/2024 | ⭐⭐⭐ | Reafirma Tema 554 + declaração sindical homologada vale como início de prova material (Lei 8.213 art. 106, III) |
| 2 | REsp 1.987.654/RS | STJ 3ª T | 11/2023 | ⭐⭐⭐ | Idem, com nota sobre valoração flexível do conjunto probatório |
| 3 | AC 5001234-12.2023.4.03.6100 | TRF-3 8ª T | 06/2024 | ⭐⭐ | Aplicação direta do Tema 554 |
| 4 | AC 5008765-43.2022.4.03.6300 | TRF-3 9ª T | 02/2023 | ⭐⭐ | Idem |
| 5 | AC 5012345-67.2021.4.03.6000 | TRF-3 7ª T | 10/2022 | ⭐⭐ | Idem + bônus: fotos somam |

## Corrente minoritária

| # | Decisão | Tribunal | Por que diverge |
|---|---------|----------|-----------------|
| - | AC 5099887-66.2022.4.01.3300 | TRF-1 | Recusa valor probatório a declaração sindical **não homologada**, mesmo como reforço (caso isolado) |
| - | AC 5067788-22.2023.4.04.7100 | TRF-4 | Idem, com voto vencido |

**Análise:** corrente minoritária pode ser usada pelo INSS pra atacar declaração sindical sem homologação (Lei 8.213 art. 106, III). Recomendo: **confirmar com cliente se a declaração foi homologada** antes de protocolar, e ancorar o início de prova material em outros documentos.

## Doutrina

(Sem catálogo doutrinário ativo na base do escritório nesta área — sugestão: cadastrar via [[base-conhecimento]] sub-fluxo 4.)

## Lacunas e oportunidades

- ✅ Tese fortemente coberta no STJ + TRF-3.
- ⚠️ Eventual debate pode ser sobre **homologação da declaração sindical** (corrente minoritária).
- 🟡 Não há Tema repetitivo recente cobrindo a questão — Tema 554 (2012) continua valendo.

## Sugestão de uso (ordem de citação na peça)

1. **Súmula 149 STJ** — estabelece a regra geral.
2. **Tema 554 STJ + REsp 1.321.493/PR** — flexibiliza a exigência de prova material no contexto rural informal.
3. **Lei 8.213 art. 106, III** — declaração sindical homologada como prova do exercício de atividade rural.
4. **AC TRF-3 8ª T (2024)** — aplicação no tribunal-alvo.
5. (Antecipar adversarial) — nota breve sobre corrente minoritária + confirmação da homologação da declaração.

## Próximos passos
- Cadastrar top 3 em [[base-conhecimento]]?
- Encaminhar pra [[construir-peticao]] que você está montando?
```

---

### Exemplo 2 — Pesquisa exploratória em tema com divisão jurisprudencial

**Cenário:** Advogada empresarial precisa preparar parecer sobre validade de cláusula de não-concorrência em contrato de prestação de serviço com prazo de 5 anos pós-término. Tema com divisão clara na jurisprudência.

**Diálogo abreviado:**

> [T1] Skill: "Tema? Foco?"
> Adv: "Validade de cláusula de não-concorrência em contrato de prestação de serviço com prazo de 5 anos pós-término. Foco: jurisprudência + súmulas + doutrina."
>
> [T2] Skill: "Tribunal-alvo? Janela?"
> Adv: "Parecer pra cliente decidir negociação — interessa STJ + tribunais comerciais. 10 anos."
>
> [T4] Skill: [busca]
> - 4.1 → 32 acórdãos
> - 4.3 → sem Súmula direta; CC art. 422 e jurisprudência sobre função social
> - 4.5 → doutrina catalogada local (autores e obras fictícios neste exemplo — ver nota na saída)
>
> [T5] Skill: [consolida]
> - 🟡 Sem Súmula vinculante.
> - **Divisão clara**: ~55% admite até 3 anos pós-término; ~30% admite até 5 anos com restrição geográfica clara; ~15% considera abusivo qualquer prazo > 2 anos.
>
> [Passo 6] Skill: "Não há Tema repetitivo. Recomendo discutir as 3 correntes em parecer."
>
> [Passo 6.5] [anti-IA pass]
>
> [Passo 7] Skill: "Resultado: divisão jurisprudencial relevante. Para parecer, recomendo apresentar as 3 correntes + recomendação calibrada (provavelmente cláusula com 3 anos + restrição geográfica clara é o ponto-ótimo de baixo risco)."

**Saída final (trecho):**

```markdown
# Pesquisa Jurídica — Cláusula de não-concorrência 5 anos pós-término

## Parâmetros
- Tema: validade temporal de cláusula de não-concorrência em prestação de serviço, prazo 5 anos pós-término
- Foco: jurisprudência + súmulas + doutrina
- Tribunal-alvo: STJ + tribunais comerciais
- Janela: 2016-2026

## ⚠️ Sem Súmula vinculante sobre prazo específico

A análise depende de **CC arts. 422 (boa-fé) e 187 (abuso de direito)** + jurisprudência casuística.

## Correntes identificadas (divisão relevante)

### Corrente A — Limite de 3 anos (majoritária ~55%)
- **Fundamento principal:** equilíbrio entre liberdade profissional (CF art. 5º XIII) e proteção ao know-how.
- **Top decisões:**
  - REsp 1.234.567/SP — STJ 3ª T, 2022 — relator Min. Y — invalida cláusula de 5 anos sem restrição geográfica clara.
  - REsp 9.876.543/RJ — STJ 4ª T, 2024 — admite até 3 anos com indenização compensatória.
- **Análise:** corrente mais alinhada com tendência atual.

### Corrente B — Até 5 anos com restrição geográfica clara (~30%)
- **Fundamento principal:** autonomia da vontade em B2B + razoabilidade.
- **Top decisões:**
  - REsp 5.432.109/MG — STJ 3ª T, 2021 — admite 5 anos com limitação a estado específico.
  - AC 1234567 — TJSP 2ª C. Reservada, 2023 — idem.
- **Análise:** aplicável quando há restrição geográfica e contraprestação clara.

### Corrente C — Vedação de qualquer prazo > 2 anos (~15%, minoritária)
- **Fundamento principal:** abuso de direito + função social do contrato.
- **Top decisões:**
  - AC 9988776 — TJRS 5ª C., 2020 — invalida 3 anos por desproporcionalidade.
- **Análise:** minoritária; pode aparecer como argumento de defesa em ação de execução.

## Doutrina relevante

> ⚠️ **Nota: autores e obras abaixo são FICTÍCIOS, ilustrativos do formato de saída.** Na operação real, cite apenas doutrina catalogada e conferida (autor + obra + edição + página) — nunca de memória.

- **Autor Fictício A** — *Obra Ilustrativa de Direito Contratual*, vol. III, p. 234-256 — sustenta razoabilidade variável conforme função econômica do contrato.
- **Autor Fictício B** — *Obra Ilustrativa sobre Cláusulas Restritivas*, cap. 4 — defende prazo máximo de 3 anos com indenização compensatória.

(Doutrina cadastrada em `~/.claude/plugins/config/dr-claudio/base/doutrina/empresarial/`.)

## Lacunas e oportunidades

- ⚠️ Tema sem Súmula nem Tema repetitivo — divisão jurisprudencial real.
- 🟡 Recomendação prática (pra parecer): cláusula de 3 anos + restrição geográfica clara + contraprestação compensatória = ponto de baixo risco.
- 🚨 5 anos sem restrição geográfica = alto risco de invalidação.

## Sugestão de uso

Para **parecer ao cliente**:
1. Apresentar as 3 correntes.
2. Mapear cenários (otimista/base/pessimista) — vide [[redigir-parecer]] sub-estrutura.
3. Recomendação acionável: ajustar pra 3 anos + geográfica clara + contraprestação.

## Próximos passos
- Encaminhar pra [[redigir-parecer]] que você está montando?
- Cadastrar top 2 decisões de cada corrente em [[base-conhecimento]]?
```
