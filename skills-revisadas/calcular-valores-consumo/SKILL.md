---
name: calcular-valores-consumo
description: "Cálculo determinístico, por script e com memória de cálculo aberta, dos valores de uma causa de consumo: repetição do indébito simples ou em dobro (CDC art. 42; EAREsp 676.608/RS), correção, juros (Lei 14.905/2024 ou regime anterior), faixa de dano moral por sub-nicho calibrada pela jurisprudência do STJ, valor da causa e enquadramento no JEC (até 40 salários mínimos) ou na Justiça Comum. Use quando o advogado disser \"quanto pedir de dano moral\", \"calcula a repetição em dobro\", \"valor da causa\", \"memorial de cálculo\", \"cabe no JEC?\". Não use para decidir se a ação é viável ou qual a via (viabilidade-acao-consumidor), para identificar a cobrança indevida (analisar-fatura-cobranca) nem para perícia contábil que recalcula contrato, taxa ou amortização (pericia-core e satélites)."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/calcular-prazo
  precisa_perfil_escritorio: true
  gera_peca_publica: false
  manipula_dados_pessoais: true
  camadas_elicitation_usadas: [T0, T1, T2, T3, T4]
  bundled_resources:
    references: true
    assets: true
    scripts: true
  gera_texto_livre: true
---

# Calcular Valores Consumeristas

> Pleito consumerista mal-calculado é problema duplo: sub-pedir = perda de valor; super-pedir = sucumbência + má-fé. Esta skill dá o valor certo.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Definir valor da causa.
- Memorial pra inicial.
- Avaliação pré-acordo.
- Cálculo de execução pós-sentença.

**NÃO use quando:**
- Análise de admissibilidade jurídica → respectivas skills.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil + dados do caso.
- Verifica `scripts/calcular_valores_consumo.py`.

### Passo 2 — Camada 1 (triagem)
- "Pleitos: repetição / dano moral / obrigação de fazer / declaratória?"

### Passo 3 — Camada 2 (estratégico)
- "Valor cobrado/pago indevidamente?"
- "Período (data início → data atualização)?"
- "Tipo de dano moral (negativação, negativa saúde, telecom, aéreo)?"
- "Há repetição dobrada (EAREsp 676.608/RS — fato pós 30/03/2021)?"

### Passo 4 — Camada 3 (tática) — Cálculo via script

```
scripts/calcular_valores_consumo.py
  --valor-cobrado <R$>
  --valor-pago <R$>
  --data-pagamento <DD/MM/AAAA>
  --data-atualizacao <DD/MM/AAAA>
  --tipo-pleito repeticao|declaratoria|dano-moral|obrigacao-fazer
  --repeticao-dobrada-aplicavel true|false  (EAREsp 676.608/RS)
  --tipo-dano-moral negativacao|saude|telecom|aereo|cobranca-vexatoria|outro
  --indice IPCA|INPC  (default IPCA — índice legal desde a Lei 14.905/2024)
  --juros taxa-legal-14905|1aoMes  (default taxa-legal-14905 — CC art. 406, red. Lei 14.905/2024: Selic deduzida do IPCA, fatos pós-ago/2024; 1aoMes pra fatos anteriores)
```

#### Saída do script
- Repetição (simples ou dobrada).
- Correção monetária aplicada.
- Juros até a data de atualização.
- **Dano moral sugerido** com 3 cenários (mínimo, médio, máximo da banda STJ).
- Valor da causa consolidado.
- Decisão JEC × Justiça Comum (até 40 SM atualizado).

#### Parâmetros de dano moral por sub-nicho (STJ consolidado em 2026)

| Sub-nicho | Faixa STJ | Mediana | Observação |
|-----------|-----------|---------|------------|
| Negativação indevida (cadastros) | R$ 5.000 - 20.000 | R$ 10.000 | Súmula 385 + Tema 922 — pondera se preexiste registro |
| Negativa cobertura saúde — eletiva | R$ 5.000 - 15.000 | R$ 8.000 | Quadro clínico + duração |
| Negativa cobertura saúde — urgência/oncologia | R$ 10.000 - 30.000 | R$ 18.000 | Lei 9.656 art. 35-C |
| Plano de saúde — descredenciamento | R$ 3.000 - 10.000 | R$ 5.000 | jurisprudência STJ + normas ANS (verificar numeração) |
| Telecom — corte indevido serviço essencial | R$ 5.000 - 15.000 | R$ 8.000 | Súmula 412 STJ |
| Telecom — cobrança vexatória recorrente | R$ 3.000 - 10.000 | R$ 5.000 | Pondera quantidade ligações |
| Aéreo — overbooking | R$ 3.000 - 10.000 | R$ 6.000 | jurisprudência STJ (verificar numeração de eventual tema) |
| Aéreo — atraso/cancelamento até 4h | R$ 1.500 - 5.000 | R$ 3.000 | jurisprudência consolidada STJ (sem súmula específica) — mero dissabor abaixo |
| Aéreo — atraso/cancelamento >4h | R$ 4.000 - 12.000 | R$ 7.000 | Res. 400 Anac |
| Aéreo — extravio bagagem | R$ 3.000 - 8.000 | R$ 5.000 | voo doméstico: CDC puro; internacional: Convenção de Montreal (Tema 210 STF) |
| Bancário — fraude com restituição parcial | R$ 5.000 - 15.000 | R$ 8.000 | Súmula 479 STJ |
| Bancário — devolução cheque sem fundos por culpa banco | R$ 5.000 - 12.000 | R$ 7.500 | Súmula 388 STJ |
| Bancário — desconto indevido conta-salário | R$ 5.000 - 15.000 | R$ 8.000 | Tema 1.085 STJ |
| Cobrança simples indevida sem repercussão | Mero dissabor | — | construção jurisprudencial consolidada do STJ (sem súmula específica) — não cabe |
| E-commerce — não-entrega | R$ 2.000 - 8.000 | R$ 4.000 | Pondera valor produto + tempo |
| E-commerce — vício produto + recusa troca | R$ 3.000 - 10.000 | R$ 5.000 | CDC art. 18 |
| Concessionária energia — corte indevido | R$ 5.000 - 15.000 | R$ 8.000 | Súmula 412 STJ |

Parâmetros são **ajustados por** (calibragem fina):
- ⬆️ Idoso, criança, doente grave (vulnerabilidade agravada).
- ⬆️ Empresa reincidente (multas Procon, várias ações).
- ⬆️ Conduta dolosa demonstrada (ex: cobrança após reclamação formal).
- ⬇️ Cliente já com problemas creditícios prévios (Súmula 385).
- ⬇️ Resolução parcial pela empresa pós-reclamação.

### Passo 5 — Camada 4 (riscos)
- 🚨 **Super-pedir pedidos líquidos** (repetição/dano material) = sucumbência recíproca (CPC art. 86). Pra dano moral, a **Súmula 326 STJ** afasta o risco: condenação em valor inferior ao pedido NÃO gera sucumbência recíproca.
- 🚨 **Valor causa > 40 SM** atira pra Justiça Comum (custas + complexidade).
- ⚠️ **Tese do mero dissabor** (construção jurisprudencial consolidada do STJ — sem súmula específica) — DM não cabe.
- ⚠️ **Súmula 385** — preexiste negativação legítima → reduz/exclui dano moral.

### Passo 6 — Entrega
- Memorial de cálculo.
- Decisão JEC × Justiça Comum.
- 3 cenários de dano moral (mínimo, médio, máximo) com fundamento STJ.

### Passo 7 — Anti-IA pass interno
- "Estima-se valor de dano moral em quantia compatível com o caso" → "Dano moral sugerido: R$ 8.000 (mediana STJ pra corte indevido — Súmula 412)."

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Pleitos | T1 | Sim |
| 2 | Valor cobrado/pago | T2 | Sim |
| 3 | Período | T2 | Sim |
| 4 | Tipo dano moral | T2 | Cond. |
| 5 | EAREsp 676.608/RS aplicável | T2 | Sim |

## 4. Outputs

### Saída principal: Memorial de cálculo + valor da causa

- **Formato:** markdown + tabela.
- **Estrutura:** dados, cálculo, 3 cenários de dano moral, valor da causa, decisão JEC × Comum.

**Critério:**
- [ ] Cálculo determinístico via script.
- [ ] Banda STJ explicitada.
- [ ] Cenários hierarquizados.
- [ ] Anti-IA pass aplicado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `analise_cobranca` (de [[analisar-fatura-cobranca]]).
- `analise_contrato` (de [[analisar-contrato-consumo]]).
- `dossie_probatorio` (de [[extrair-provas-digitais]]).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| `scripts/calcular_valores_consumo.py` | Sequential | 4 | Sempre |
| `dr-claudio-core/calcular-prazo` | Conditional | 4 | Pra prescrição CDC 27 |

### 5.3 Skills que chamam esta

- [[acao-indenizatoria-consumo]] (wrapper — define valor da causa).
- [[acao-juizado-especial]] (idem).
- [[acao-obrigacao-fazer]] (idem — dano moral acessório).
- Wrappers dos satélites.
- Invocação direta.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Super-pedir manifesto | Avisa risco sucumbência |
| Valor difícil de provar | Sugere 3 cenários |
| Tese do mero dissabor incidente | Recusa pleito de DM |
| Súmula 385 incidente | Reduz/exclui DM com explicação |

## 7. Exemplos reais

### Exemplo 1 — Memorial Ana (telecom)

**Cenário:** Continuação da Ana — pleito de repetição + dano moral.

**Saída final:**

```markdown
# Memorial de Cálculo — Ana × Operadora Y

## Repetição (CDC art. 42 §único + EAREsp 676.608/RS, Corte Especial STJ)

**EAREsp 676.608/RS aplicável:** ✅ Fatos pós 30/03/2021. Sem engano justificável demonstrado.

| Pagamento indevido | Data | Valor | Em dobro |
|-------------------|------|-------|----------|
| Jul/2025 | 10/07/2025 | R$ 89,90 | R$ 179,80 |
| Ago/2025 | 10/08/2025 | R$ 89,90 | R$ 179,80 |
| Set/2025 | 10/09/2025 | R$ 89,90 | R$ 179,80 |
| Out/2025 | 10/10/2025 | R$ 89,90 | R$ 179,80 |
| **Subtotal repetição** | | **R$ 359,60** | **R$ 719,20** |

### Correção + juros até 09/06/2026
> **Nota de regime (Lei 14.905/2024):** fatos posteriores a ago/2024 — correção pelo IPCA (índice legal default) + juros pela taxa legal (CC art. 406, nova redação: Selic deduzida do IPCA).
- IPCA acumulado: ~6,8% → R$ 768,21
- Juros pela taxa legal (Lei 14.905/2024) desde os pagamentos (~10 meses média): ~R$ 65,67
- **Total atualizado**: **R$ 833,88**

## Declaratória de Inexigibilidade
- Parcelas Nov/2025 a Fev/2026 = R$ 359,60 (declarar inexigível).

## Dano Moral — 3 Cenários

**Tipo:** Telecom — cobrança vexatória recorrente após reclamação formalizada (Doc. 02).
**Banda STJ:** R$ 3.000 - 10.000 / mediana R$ 5.000.
**Calibragem fina:**
- ⬆️ Cobrança recorrente por 8 meses (não foi caso isolado).
- ⬆️ Empresa reincidente (Anatel — múltiplos registros).
- ⬇️ Ana resolveu administrativamente antes (atenuação leve).

| Cenário | Valor | Fundamento |
|---------|-------|------------|
| Mínimo | R$ 4.000 | Mediana − 20% (atenuação) |
| **Médio** | **R$ 6.000** | Mediana + agravantes |
| Máximo | R$ 9.000 | Banda alta — agravantes robustos |

**Recomendado:** pleitear R$ 8.000 (perto do máximo) — espaço pra negociação na audiência JEC.

## Valor da Causa

R$ 833,88 (repetição) + R$ 359,60 (declaratória) + R$ 8.000 (dano moral) = **R$ 9.193,48**.

## Decisão JEC × Justiça Comum

✅ **JEC** (Valor < 40 SM = R$ 60.720 em 2026 — valor do SM vigente: conferir no ano do ajuizamento). Lei 9.099/95.

Como valor < 20 SM (R$ 30.360), **dispensa advogado** — mas Ana pode optar por ter um. Atenção: no JEC **não há condenação em honorários de sucumbência em 1º grau** (Lei 9.099 art. 55), salvo litigância de má-fé — honorários só em grau recursal, contra o recorrente vencido.
```

### Exemplo 2 — Memorial Maria (negativa saúde)

**Cenário:** Maria — negativa cobertura medicamento Y oncológico. Pleito: cobertura + dano moral.

**Saída final:**

```markdown
# Memorial de Cálculo — Maria × Operadora Z

## Pleitos
- Obrigação de fazer: cobertura do medicamento Y.
- Multa cominatória: R$ 2.000/dia.
- Dano moral.

## Cobertura — Valor da Obrigação
- Custo do tratamento (12 ciclos × R$ 28.000) = R$ 336.000.
- Cobertura imediata, sem pagamento prévio pela Maria.
- **Valor estimado da obrigação**: R$ 336.000 (compõe valor da causa).

## Dano Moral

**Tipo:** Negativa cobertura urgência/oncologia.
**Banda STJ:** R$ 10.000 - 30.000 / mediana R$ 18.000.
**Calibragem fina:**
- ⬆️⬆️ Quadro oncológico grave (vulnerabilidade extrema).
- ⬆️ Negativa formal sem fundamento médico-técnico (Doc. 03).
- ⬆️ Operadora reincidente (3 ações nos últimos 6 meses).
- ⬆️ Risco de progressão da doença pela demora.

| Cenário | Valor | Fundamento |
|---------|-------|------------|
| Mínimo | R$ 18.000 | Mediana |
| **Médio** | **R$ 24.000** | Mediana + agravantes |
| Máximo | R$ 35.000 | Banda alta + reincidência demonstrada |

**Recomendado:** pleitear **R$ 30.000** — espaço pra reduzir em sentença se necessário.

## Valor da Causa
R$ 336.000 (obrigação) + R$ 30.000 (DM) + reembolso eventual = ~R$ 380.000.

## Decisão JEC × Justiça Comum
🚨 **Justiça Comum obrigatória** — valor > 40 SM (R$ 60.720).

Adicional: complexidade médica + necessidade de perícia médica recomendam Justiça Comum independentemente do valor.
```

## 8. Notas éticas e jurídicas

- **CDC art. 42 §único:** repetição dobrada.
- **EAREsp 676.608/RS (Corte Especial STJ):** modulação 30/03/2021.
- **CDC art. 27:** prescrição 5 anos.
- **Tese do mero dissabor:** construção jurisprudencial consolidada do STJ (sem súmula específica).
- **Súmula 385 STJ:** negativação preexistente.
- **CPC art. 86:** sucumbência recíproca (pedidos líquidos).
- **Súmula 326 STJ:** condenação de DM inferior ao pedido não gera sucumbência recíproca.
- **Lei 14.905/2024:** desde ago/2024, juros legais = Selic deduzida do IPCA (CC art. 406, nova redação) e IPCA como índice default de correção.
- **Lei 9.099 art. 55:** sem honorários de sucumbência em 1º grau no JEC (salvo má-fé).
- **Cara de IA:** memorial é numérico + factual.

---

## Recursos bundled
- `scripts/calcular_valores_consumo.py` (a popular).
- `scripts/README.md` — contrato do script.
- `assets/modelos/memorial-calculo-consumidor-base.md` (a popular).
- `references/parametros-dano-moral-stj-consumidor.md` (a popular).
- `references/mero-dissabor-jurisprudencia-stj.md` (a popular).
- `references/sumula-385-stj-preexistencia.md` (a popular).
- `references/repeticao-dobrada-earesp-676608.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
