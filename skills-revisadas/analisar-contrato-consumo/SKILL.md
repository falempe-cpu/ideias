---
name: analisar-contrato-consumo
description: "Laudo técnico de contrato de consumo (B2C) do lado do consumidor: bancário (CCB, financiamento, cartão), telecom, plano de saúde, seguro, e-commerce e varejo. Identifica cláusulas abusivas (CDC art. 51), juros e capitalização (Súmula 539 STJ), tarifas (Tema 958), multas, exclusões de cobertura, e prioriza os pontos atacáveis para ação ou notificação. Use quando o advogado disser \"analisa esse contrato do consumidor\", \"tem cláusula abusiva aqui?\", \"revisa o contrato do banco/plano/operadora\", \"contrato de adesão\". Não use para uma fatura ou cobrança específica (analisar-fatura-cobranca), para contrato entre empresas ou para redigir ou contrapor minuta (gerar-contrato; para leitura rápida de riscos de negociação, analise-critica-de-contratos), para recalcular a operação com planilha pericial (pericia-core) nem para a opinião formal ao cliente (redigir-parecer)."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/analisar-documentos
    - dr-claudio-core/pesquisa-juridica
  precisa_perfil_escritorio: true
  gera_peca_publica: false
  manipula_dados_pessoais: true
  camadas_elicitation_usadas: [T0, T1, T2, T3, T4]
  bundled_resources:
    references: true
    assets: true
    scripts: false
  gera_texto_livre: true
---

# Analisar Contrato Consumerista

> Contrato de adesão consumerista é frequentemente um caldeirão de cláusulas abusivas embutidas. Esta skill mapeia sistematicamente onde estão as nulidades, prioriza por impacto e prepara o ataque.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Contrato consumerista (B2C) precisa de revisão técnica.
- Cliente quer pleitear nulidades de cláusulas + restituição.
- Diagnóstico pré-petição de revisional.

**NÃO use quando:**
- Contrato comercial (B2B) — não é CDC.
- Fatura isolada → [[analisar-fatura-cobranca]].
- Já há análise feita pelo Procon — só revisar inputs.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil do escritório + contrato anexado.
- Verifica se cliente é consumidor (PF + destinatário final — CDC art. 2º).

### Passo 2 — Camada 1 (triagem)
- "Tipo de contrato (banco/financiamento/cartão/telecom/saúde/seguro/varejo/e-com/outro)?"
- "Cliente já tem cópia integral?"
- "Data assinatura + vigência?"

### Passo 3 — Camada 2 (estratégico)
- "Objetivo: nulidade total / revisão de cláusulas específicas / só identificar abusos?"
- "Cliente quer manter o contrato (revisão) ou romper (nulidade + restituição)?"
- "Há histórico de **negociações alteradas**? (cláusulas modificadas, aditivos)?"

### Passo 4 — Camada 3 (tática) — Análise técnica por categoria

#### 4.1. Cláusulas abusivas (CDC art. 51)
- **Exclusão/limitação de responsabilidade** (51, I) — nula.
- **Renúncia a direito** (51, I) — nula.
- **Obrigação iníqua/desvantagem exagerada** (51, IV).
- **Inversão do ônus probatório contra consumidor** (51, VI) — nula.
- **Eleição de foro** que dificulte defesa (CDC art. 51, IV + CPC art. 63 §3º).
- **Variação unilateral do preço** (51, X + XIII) — nula.
- **Cancelamento unilateral pelo fornecedor** sem reciprocidade — nula.
- **Multas desproporcionais** (51, IV) — reduzíveis judicialmente (Tema 158 STJ).

#### 4.2. Juros e encargos (bancário/financiamento)
- **Capitalização mensal** — exige pactuação expressa (Súmula 539 STJ). Sem isso → simples.
- **Comissão de permanência cumulada** — vedada se com correção + juros remuneratórios + moratórios (Súmula 472 STJ). Instituto extinto pela Res. CMN 4.558/2017 — relevante só pra contratos anteriores; em contratos novos, verificar encargos moratórios cumulados abusivos.
- **Tarifas embutidas** — TAC/TEC (vedadas em contratos pós-30/04/2008 — Súmulas 565/566 STJ), registro de gravame, avaliação de bem (Tema 958 STJ).
- **Custo Efetivo Total (CET)** — deve estar destacado (Res. 3.517 CMN).
- **IOF financiado** — abusivo se cumulado sem destaque.

#### 4.3. Cláusulas específicas por setor

**Plano de saúde (Lei 9.656/1998):**
- Cláusula limitativa de tratamento → confronto com Súmula 608 STJ + Lei 14.454/2022 (rol exemplificativo condicionado: prescrição médica fundamentada + eficácia comprovada + ausência de alternativa no rol) + EREsp 1.886.929.
- Reajuste por faixa etária pra 59+ → Tema 952 STJ.
- Negativa de cobertura urgente/oncologia → Lei 9.656 art. 35-C.
- Carência abusiva.

**Telecom:**
- Multa fidelidade desproporcional (proporcional ao período restante — Anatel).
- Cobrança por serviço não solicitado → CDC art. 39, III.
- Reajuste por IST/IGP-M sem cláusula expressa.

**Cartão de crédito:**
- Juros revolventes (atualmente limitados pela Lei 14.690/2023 — verificar atualidade).
- Anuidade não-informada.
- Autocontratação (parcelamento automático sem opção).

**Financiamento de veículo:**
- Alienação fiduciária — verificar registro.
- Tarifa de avaliação do bem (Tema 958 — abusiva em alguns cenários).
- Seguro embutido obrigatório (venda casada — CDC art. 39, I).

### Passo 5 — Camada 4 (riscos)
- 🚨 **Cliente é PJ ou destino intermediário** — pode não ser CDC (teoria finalista mitigada — jurisprudência consolidada STJ).
- ⚠️ **Contrato vencido / extinto** — só cabem efeitos retroativos limitados pela prescrição (CDC art. 27 = 5 anos).
- ⚠️ **Cláusula que já foi judicialmente validada** em demanda anterior — coisa julgada.
- ⚠️ **Renegociação posterior** que confirma cláusulas — pode purgar a abusividade (cuidado).
- ⚠️ **Contratos pré-Lei 14.690/2023** (cartão revolvente) seguem regime antigo.

### Passo 6 — Anti-IA pass interno
- "Identificou-se ressalva no que tange à comissão de permanência" → "Comissão de permanência cumulada com juros + correção — Súmula 472 STJ veta. Cláusula 8.3, nula."

### Passo 7 — Priorização

Cada achado classificado em:
- 🔴 **Crítico** (cláusula manifestamente nula + alto impacto financeiro).
- 🟠 **Alto** (provável nulidade + impacto médio).
- 🟡 **Médio** (zona cinzenta jurisprudencial).
- 🟢 **Baixo** (legal mas onerosa — só fundamento auxiliar).

### Passo 8 — Entrega
- Laudo contratual estruturado.
- Tabela de cláusulas atacáveis por prioridade.
- Súmulas/Temas STJ aplicáveis citados.
- Sugestão de próximos passos:
  - "Calcular impacto financeiro? (chama [[calcular-valores-consumo]])"
  - "Buscar acordo extrajudicial?"
  - "Ajuizar revisional? (chama wrapper específico — bancário/saúde)"

## 3. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Contrato | T0 | Sim | (anexo) | Pergunta. |
| 2 | Tipo de contrato | T1 | Sim | "Bancário/telecom/saúde/...?" | Pergunta. |
| 3 | Data + vigência | T1 | Sim | "Quando assinou? Vigência?" | Pergunta. |
| 4 | Objetivo | T2 | Sim | "Nulidade total / revisão?" | Pergunta. |
| 5 | Aditivos | T2 | Opcional | "Há aditivos?" | Pula. |
| 6 | Status (vigente/extinto) | T2 | Sim | "Contrato ativo?" | Pergunta. |

## 4. Outputs

### Saída principal: Laudo Contratual

- **Formato:** markdown estruturado + tabela.
- **Estrutura:**
  1. Identificação do contrato (partes, data, valor, vigência).
  2. Aplicabilidade do CDC (justificativa).
  3. **Tabela de cláusulas atacáveis** (cláusula × tipo de abusividade × Súmula/Tema × prioridade × impacto financeiro estimado).
  4. Análise detalhada por cláusula crítica.
  5. Súmulas/Temas STJ aplicáveis.
  6. Recomendação de estratégia.
- **Critério de aceite:**
  - [ ] Aplicabilidade CDC justificada.
  - [ ] Cada cláusula com fundamento normativo.
  - [ ] Súmulas STJ citadas com texto da tese.
  - [ ] Priorização objetiva.
  - [ ] Anti-IA pass aplicado.

### Saídas auxiliares
- Lista de documentos complementares a solicitar (CET, planilha de juros, evolução do saldo).
- Sugestão de próximos passos.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `contrato_pdf` (do advogado).
- `perfil_cliente` (de `dr-claudio-core/briefing-cliente`).
- `analise_documental_basica` (de [[analisar-documentos]] do core — quando contrato é parte de acervo maior).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| `dr-claudio-core/analisar-documentos` | Sequential (cond.) | 4 | Pra extração de texto se PDF mal escaneado |
| `dr-claudio-core/pesquisa-juridica` | Conditional | 4 | Pra atualidade de Súmulas STJ |

### 5.3 Skills que chamam esta

- `dr-claudio-consumidor-bancario/analisar-cedula-credito` (especialização — herda análise base).
- `dr-claudio-consumidor-saude/analisar-negativa-cobertura` (idem).
- [[viabilidade-acao-consumidor]] (Passo 4 — análise contratual integra diagnóstico).
- [[acao-indenizatoria-consumo]] (wrapper — Passo 1 carrega análise).
- Invocação direta.

## 6. Tratamento de erros e lacunas

| Situação | Camada | Comportamento | Mensagem ao advogado |
|----------|--------|---------------|----------------------|
| Cliente é PJ não-vulnerável | T1 | 🚨 Sinaliza | "Cliente é PJ — teoria finalista mitigada (jurisprudência consolidada STJ). CDC só se vulnerabilidade demonstrada. Confirma?" |
| Contrato sem cópia integral | T1 | Roda parcial | "Análise limitada às cláusulas disponíveis. Solicitar cópia completa." |
| Contrato pré-CDC (1990) | T2 | Avisa | "Contrato pré-CDC. Regime aplicável é CC/1916 — análise diversa." |
| Cláusula já validada judicialmente | T4 | Avisa | "Cláusula X foi validada em ação anterior — coisa julgada limita pleito." |
| Renegociação posterior | T4 | Pondera | "Houve renegociação em DD/MM. Risco de purga da abusividade nas cláusulas originais." |
| Prescrição quinquenal vencida | T4 | Avisa | "CDC art. 27 — 5 anos. Cláusulas vencidas há mais que isso podem ter pleito limitado." |

## 7. Exemplos reais

### Exemplo 1 — CCB bancária (financiamento de veículo)

**Cenário:** João financiou veículo em 06/2024 — R$ 60.000 em 48 parcelas de R$ 1.890. Suspeita de juros abusivos + tarifas embutidas. Anexou CCB.

**Diálogo abreviado:**

> [T0] Skill: [carrega CCB]
>
> [T1] Skill: "Bancário (CCB). Data 06/2024. Cliente PF — consumidor (CDC art. 2º)."
>
> [T2] Adv: "Objetivo: revisional + restituição."
>
> [Passo 4] Skill identifica:
> - Cláusula 5.1 — Juros remuneratórios de **3,2% ao mês** (CET informado: 51,8% a.a.).
> - Cláusula 5.2 — Capitalização **mensal expressa** ✅ (Súmula 539 — pactuação OK).
> - Cláusula 6.1 — **TAC (Tarifa Abertura Crédito) R$ 1.250** + **Tarifa de avaliação do bem R$ 480**.
> - Cláusula 7.4 — **Seguro Prestamista R$ 3.480** embutido + carta dizendo "facultativo".
> - Cláusula 12 — **Encargos moratórios cumulados abusivos** (juros remuneratórios + moratórios + multa + correção cumulados em caso de mora).
>
> [Passo 7] Skill prioriza:
> - 🔴 **Encargos moratórios cumulados (cl. 12)** — cumulação abusiva de encargos da mora (CDC art. 51, IV + jurisprudência STJ). Cláusula nula.
> - 🔴 **Seguro embutido (cl. 7.4)** — venda casada (CDC art. 39, I + Tema 972 STJ). R$ 3.480 a restituir.
> - 🔴 **TAC R$ 1.250 (cl. 6.1)** — TAC/TEC vedadas em contratos pós-30/04/2008 (Súmulas 565/566 STJ). R$ 1.250 a restituir.
> - 🟠 **Tarifa avaliação (cl. 6.1)** — Tema 958 STJ: abusiva quando não-fundamentada em avaliação efetiva. R$ 480 atacável.
> - 🟡 Juros 3,2% a.m. — STJ admite acima da SELIC pra instituição financeira. Atacável só se taxa média de mercado (Bacen) for substancialmente inferior.

**Saída final (trecho — tabela):**

```markdown
# Laudo Contratual — CCB Banco X / João Silva

**Contrato:** CCB nº ... | 06/2024 | Veículo Y | R$ 60.000 em 48× R$ 1.890

## Aplicabilidade do CDC
✅ Aplica (Súmula 297 STJ — CDC aplicável à instituição financeira). Cliente PF destinatário final.

## Cláusulas Atacáveis

| Cláusula | Tipo de abusividade | Norma/Súmula | Prioridade | Impacto |
|---|---|---|---|---|
| 12 — Encargos moratórios cumulados | Cumulação abusiva de encargos da mora (juros + multa + correção + moratórios) | CDC art. 51, IV + jurisprudência STJ | 🔴 Crítico | ~R$ 4.200 |
| 7.4 — Seguro Prestamista embutido | Venda casada (CDC 39, I + Tema 972 STJ) | Tema 972 STJ | 🔴 Crítico | R$ 3.480 |
| 6.1 — TAC R$ 1.250 | TAC/TEC vedadas em contratos pós-30/04/2008 | Súmulas 565/566 STJ | 🔴 Crítico | R$ 1.250 |
| 6.1 — Tarifa avaliação do bem | Cobrada sem demonstrar avaliação efetiva | Tema 958 STJ | 🟠 Alto | R$ 480 |
| 5.1 — Juros 3,2% a.m. | Acima da taxa média Bacen (verificar) | Súmula 596 STF + jurisprudência STJ | 🟡 Médio | A apurar |

## Impacto Financeiro Estimado
- Crítico + Alto: ~R$ 9.410 a restituir + redução das parcelas vincendas.
- Se procedente revisão de juros: estimativa de mais R$ 6.000-12.000.

## Sugestão de Estratégia
1. **Acordo extrajudicial** com o banco — apresentar laudo + pleito de R$ 9.410 + recálculo. Prazo: 30 dias.
2. **Se recusado**, ajuizar **revisional bancária** (chama `dr-claudio-consumidor-bancario/acao-revisional-bancaria`).
3. Pleitos: nulidade das cláusulas + restituição dobrada (CDC 42 §único) + recálculo parcelas vincendas.
4. Pré-cálculo via [[calcular-valores-consumo]].
```

### Exemplo 2 — Plano de saúde com cláusula limitativa

**Cenário:** Maria, segurada plano X há 6 anos, foi diagnosticada com câncer (CID C50). Médico prescreveu tratamento com medicamento Y — não-listado no rol ANS. Contrato tem cláusula 14.3 excluindo "tratamentos experimentais e não-listados no rol ANS".

**Saída final (trecho — análise específica):**

```markdown
# Laudo Contratual — Plano de Saúde Operadora Z / Maria Souza

**Contrato:** Plano coletivo empresarial | 02/2020 (6 anos) | Categoria executiva
**Aplicabilidade CDC:** ✅ Súmula 608 STJ — CDC aplicável a planos de saúde, salvo os administrados por entidades de autogestão.

## Cláusula Analisada

### 14.3 — "Excluem-se da cobertura tratamentos experimentais e procedimentos não-listados no rol ANS vigente."

**Análise:**

1. A cláusula **isolada** tem aparência de licitude — Lei 9.656/98 prevê rol ANS como referência.

2. **Mas** a **Lei 14.454/2022** (que incluiu o §13 no art. 10 da Lei 9.656/98) firmou o **rol exemplificativo condicionado**: cobertura devida fora do rol quando houver (a) prescrição médica fundamentada; (b) eficácia comprovada (Conitec ou evidências científicas); (c) ausência de alternativa terapêutica no rol. Antes dela, o **EREsp 1.886.929** (Corte Especial STJ, j. 06/2022) firmara o rol em regra taxativo com mitigações — quadro superado pelo critério legal expresso.

3. **No caso da Maria:**
   - (a) Prescrição médica fundamentada (Doc. 02 — laudo oncologista);
   - (b) Tratamentos no rol já tentados sem sucesso (Doc. 03);
   - (c) Medicamento Y aprovado pela Anvisa + literatura específica (Doc. 04);
   - (d) Não é experimental — está em uso clínico desde 2022.

4. **Conclusão:** Cláusula 14.3, **aplicada ao caso da Maria, é abusiva** (CDC art. 51, IV — desvantagem exagerada). Confronto direto com a Lei 14.454/2022.

## Outras Cláusulas Analisadas

| Cláusula | Status |
|---|---|
| 14.1 — Procedimentos sem indicação clínica | ✅ Lícita |
| 14.2 — Cirurgia estética não-reparadora | ✅ Lícita (com ressalva pra pós-mastectomia) |
| 18 — Reajuste anual IPCA + 5% | ⚠️ Verificar — pode confrontar Resolução ANS |
| 22 — Carência 180 dias | ✅ Lícita (Lei 9.656) — mas Maria já cumpriu |

## Sugestão de Estratégia

1. **Notificação extrajudicial** à operadora apresentando: prescrição médica + literatura + Lei 14.454/2022 + EREsp 1.886.929. Prazo 5 dias úteis.

2. **Se mantida a negativa**: ajuizar acao-negativa-cobertura (do plugin futuro `dr-claudio-consumidor-saude`; enquanto não instalado, use [[acao-obrigacao-fazer]] genérica) com:
   - **Tutela de urgência** (urgência oncológica — Lei 9.656 art. 35-C);
   - **Tese central**: Súmula 608 STJ + Súmula 597 STJ + Lei 14.454/2022 + EREsp 1.886.929;
   - **Dano moral** (negativa em quadro grave — parâmetro STJ R$ 8-20k);
   - **Pleito de cobertura integral** + multa diária.

3. Cliente em **JEC se prejuízo até 40 SM**, ou Justiça Comum.
```

## 8. Notas éticas e jurídicas

- **CDC art. 51:** rol exemplificativo de cláusulas abusivas.
- **CDC art. 6º, VIII:** inversão do ônus probatório em favor do consumidor.
- **Súmula 297 STJ:** CDC aplica a instituição financeira.
- **Súmula 608 STJ:** CDC aplica a plano de saúde, salvo autogestão.
- **Lei 14.454/2022 + EREsp 1.886.929:** rol ANS exemplificativo condicionado (critérios legais do art. 10 §13 da Lei 9.656/98).
- **Súmulas 565/566 STJ:** TAC/TEC vedadas em contratos pós-30/04/2008.
- **Súmula 539 STJ:** capitalização mensal exige pactuação expressa.
- **Súmula 472 STJ:** comissão de permanência veda cumulação.
- **Tema 958 STJ:** TAC + tarifa avaliação — análise caso a caso.
- **Tema 972 STJ:** venda casada de seguro prestamista — restituição dobrada.
- **LGPD:** dados financeiros e médicos são sensíveis.
- **Sigilo profissional:** absoluto.
- **Cara de IA:** análise técnica + cláusula numerada + fundamento direto. Sem "vislumbra-se possível abusividade".

---

## Recursos bundled
- `assets/modelos/laudo-contratual-base.md` (a popular).
- `assets/modelos/notificacao-extrajudicial-base.md` (a popular).
- `references/cdc-art-51-clausulas-abusivas.md` (a popular).
- `references/sumulas-stj-bancario.md` (a popular).
- `references/sumulas-stj-saude.md` (a popular).
- `references/tema-958-tarifas-bancarias.md` (a popular).
- `references/lei-14454-rol-ans-eresp-1886929.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
