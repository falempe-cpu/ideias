---
name: viabilidade-acao-consumidor
description: "Diagnóstico estratégico do caso de consumo antes de agir: escolhe a via (consumidor.gov.br, Procon, Bacen, ANS, Anatel, Anac, JEC, Justiça Comum ou acordo), confere prescrição e decadência (CDC arts. 26 e 27), pesa probabilidade, valor, custo e tempo e propõe caminho principal e plano B. Use quando o advogado disser \"vale a pena entrar com ação?\", \"JEC ou Justiça Comum?\", \"Procon ou direto na Justiça?\", \"qual o primeiro passo nesse caso de consumo?\". Não use para análise técnica do contrato ou da fatura (analisar-contrato-consumo, analisar-fatura-cobranca), para o cálculo dos valores (calcular-valores-consumo) nem para redigir a peça ou a reclamação já escolhida."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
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

# Viabilidade de Ação Consumerista — Diagnóstico Estratégico

> Cliente quer "entrar com ação". Antes disso: a via certa pode ser o **consumidor.gov.br** (resolve em 10 dias, gratuito) e não o JEC. Esta skill decide com método.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Caso consumerista pra **diagnóstico de via**.
- Dúvida entre administrativo × judicial.
- Dúvida entre JEC × Justiça Comum.
- Avaliação custo-benefício de acordo extrajudicial.

**NÃO use quando:**
- Já há decisão tomada sobre via — só executar.
- Análise técnica específica de contrato/fatura → respectivas skills.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil + carrega análises prévias se há.

### Passo 2 — Camada 1 (triagem)
- "Setor (banco/saúde/telecom/aéreo/varejo/e-com/outro)?"
- "Tipo de problema (cobrança indevida / negativa / defeito produto / inscrição indevida / contrato abusivo)?"
- "Valor envolvido (estimado)?"
- "Urgência (cliente está sofrendo dano contínuo)?"

### Passo 3 — Camada 2 (estratégico)
- "Cliente já tentou resolver com fornecedor? Há protocolo?"
- "Há **liminar/tutela** necessária (corte de serviço, negativação iminente, urgência médica)?"
- "Cliente é hipossuficiente economicamente?"
- "Há **risco de prescrição** (CDC 27 = 5 anos; específicas diferentes)?"
- "Há **risco de decadência** (CDC art. 26: 30 dias produto/serviço **não-durável**, 90 dias **durável** — contados da ciência do vício)? Essencial em vício de produto/serviço — a reclamação comprovada ao fornecedor **obsta** a decadência (CDC art. 26 §2º, I)."
- "Cliente tem **disponibilidade** pra ir em audiência?"

### Passo 4 — Camada 3 (tática) — Matriz de vias

#### 4.1. Vias administrativas

| Via | Quando usar | Tempo | Custo | Eficácia |
|-----|-------------|-------|-------|----------|
| **consumidor.gov.br** | Empresa cadastrada + caso simples | 10 dias | Zero | Alta (~80% resolvido) |
| **Procon** | Estadual; empresa não no consumidor.gov | 30-90 dias | Zero | Média |
| **Bacen** | Bancos — descumprimento de norma Bacen | 60-90 dias | Zero | Média-alta (multas pra banco) |
| **ANS** | Plano de saúde — descumprimento Lei 9.656 | 30-60 dias | Zero | Média-alta |
| **Anatel** | Telecom — descumprimento regulamento | 30-90 dias | Zero | Média |
| **Anac** | Aéreo — descumprimento Res. 400/2016 | 30-60 dias | Zero | Média |

**Quando administrativo é o caminho:**
- Caso simples (cobrança indevida, contestação cartão).
- Sem urgência judicial.
- Cliente quer evitar litigância.
- Risco: vias administrativas **não geram dano moral** — só obrigação corretiva.

#### 4.2. Vias judiciais

| Via | Quando usar | Limites | Custo cliente |
|-----|-------------|---------|---------------|
| **JEC (Lei 9.099/95)** | Até 40 SM (~R$ 60k em 2026) | Até 20 SM: dispensa advogado | Gratuito até 1ª instância |
| **Justiça Comum** | > 40 SM, complexidade probatória alta | Pleitos > 40 SM, perícia complexa | Custas + sucumbência |
| **Ação coletiva** (ACP) | Múltiplos consumidores afetados | Legitimados específicos (MP, associação) | Compartilhado |

**JEC é via ideal quando:**
- Pleito ≤ 40 SM.
- Caso documental (sem perícia complexa).
- Empresa litiga muito (acordo provável na audiência).
- Cliente disposto a ir 1× em audiência.

**Justiça Comum quando:**
- Pleito > 40 SM.
- **Perícia complexa** (engenharia, médica complexa, contábil de massa).
- **Múltiplas teses** que exigem instrução ampla.
- Cliente quer **execução robusta** (Justiça Comum tem cumprimento mais consolidado).

#### 4.3. Acordo extrajudicial

**Quando faz sentido:**
- Empresa tem programa de mediação (cartões, planos, bancos).
- Pleito < R$ 5k — acordo + 30-50% é boa relação custo-benefício.
- Cliente prioriza tempo sobre valor.
- Risco probatório alto pra o consumidor.

**Quando não faz sentido:**
- Pleito robusto + provas sólidas + dano moral relevante.
- Cliente tem disposição pra litigar.
- Tema vinculante STJ favorável.

### Passo 5 — Camada 4 (riscos e decisão)

**Critérios de decisão integrados:**

| Variável | Peso |
|----------|------|
| Valor pleiteado | Alto |
| Probabilidade de procedência | Alto |
| Urgência | Alto (puxa pra judicial com tutela) |
| Hipossuficiência | Médio (puxa pra JEC) |
| Complexidade probatória | Médio (puxa pra Justiça Comum) |
| Disponibilidade do cliente | Médio |
| Posição da empresa em acordos | Médio |

**Output da matriz**: ordem de prioridade — administrativa primeiro × judicial primeiro × acordo primeiro.

### Passo 6 — Entrega

- Diagnóstico estratégico em 1 página.
- **Via recomendada** (com fundamento).
- **Plano B** (se via principal falhar).
- Cronograma estimado.
- Pleitos prováveis.
- Estimativa de honorários (se contratual).

### Passo 7 — Anti-IA pass interno
- "Diante do panorama, considera-se prudente a adoção da via mais adequada às circunstâncias" → "Via recomendada: **consumidor.gov.br** + reclamação Bacen em paralelo. Se sem resolução em 15 dias, JEC."

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Setor | T1 | Sim |
| 2 | Tipo problema | T1 | Sim |
| 3 | Valor | T1 | Sim |
| 4 | Urgência | T1 | Sim |
| 5 | Tentativa prévia | T2 | Sim |
| 6 | Liminar necessária | T2 | Cond. |
| 7 | Hipossuficiência | T2 | Recomendado |
| 8 | Prescrição/decadência | T2 | Sim |

## 4. Outputs

### Saída principal: Diagnóstico estratégico

- **Formato:** markdown.
- **Estrutura:**
  1. Síntese do caso.
  2. **Via recomendada** + fundamento.
  3. **Plano B**.
  4. Cronograma estimado.
  5. Pleitos prováveis (lista).
  6. Estimativa de custos.
  7. Próximo passo concreto.

**Critério:**
- [ ] Via justificada por critério objetivo.
- [ ] Plano B previsto.
- [ ] Cronograma realista.
- [ ] Anti-IA pass aplicado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `briefing_cliente` (de `dr-claudio-core/briefing-cliente`).
- `analise_contratual` (de [[analisar-contrato-consumo]]).
- `analise_cobranca` (de [[analisar-fatura-cobranca]]).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |

### 5.3 Skills que chamam esta

- Invocação direta (caso típico — primeiro passo do consumidor).
- `dr-claudio-core/briefing-cliente` (Passo final — direciona caminho).
- Wrappers (Passo 3 — confirma via antes de construir peça).

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Perfil ausente | Fallback |
| Caso > 40 SM com cliente querendo JEC | Aponta limitação + sugere Justiça Comum |
| Prescrição/decadência vencida | 🚨 Avisa |
| Cliente PJ disfarçado de consumidor | Avalia aplicabilidade CDC (teoria finalista mitigada — jurisprudência consolidada STJ) |

## 7. Exemplos reais

### Exemplo 1 — Cobrança telecom indevida (caso Ana — recorrente)

**Cenário:** Ana, cobrança indevida pós-cancelamento de telecom. Pleito ~R$ 9,2 mil (repetição + dano moral — ver memorial de [[calcular-valores-consumo]]). Quer agir.

**Saída final:**

```markdown
# Diagnóstico Estratégico — Ana × Operadora Y

## Síntese
Cobrança recorrente pós-cancelamento. Pleito estimado: ~R$ 9.200 (ver memorial).

## Via Recomendada: **Híbrida**

### Fase 1 (paralela, 0-15 dias)
1. **consumidor.gov.br** — operadora Y está cadastrada. Resposta em 10 dias úteis.
2. **Anatel** — paralelo (registro de descumprimento + multa pra operadora).

**Probabilidade de resolução**: 60-70% (operadora Y tem histórico de acordo nessa via).

### Fase 2 (se Fase 1 falhar)
3. **JEC** — valor (~R$ 9,2 mil) < 40 SM. Audiência uma. Custo zero pra cliente.

## Por que não Justiça Comum?
- Caso documental, sem perícia.
- Empresa litigante massa — costuma acordar.
- Valor cabe no JEC.

## Por que não acordo extrajudicial?
- Já houve tentativa direta (protocolo de cancelamento ignorado).
- Empresa precisa de pressão administrativa ou judicial.

## Pleitos Prováveis
- Repetição dobrada R$ 719,20.
- Declaratória inexigibilidade R$ 359,60.
- Dano moral R$ 5.000-8.000.
- Multa cominatória pra cessar cobrança.

## Cronograma
- Dia 0: protocolar consumidor.gov.br + reclamação Anatel.
- Dia 10: resposta consumidor.gov.br.
- Dia 15: decisão de seguir pra JEC ou aceitar acordo.
- Dia 30: protocolo JEC.
- Dia 90: audiência una.

## Custos Estimados
- Honorários (modalidade êxito 20%): R$ 1.300 (se ganhar R$ 6.500 — cenário conservador).
- Custas JEC: zero.
- Cliente vai em 1 audiência presencial.

## Próximo Passo
**Hoje**: protocolar no consumidor.gov.br + Anatel. (Chama [[reclamacao-administrativa]].)
```

### Exemplo 2 — Negativa de cobertura urgente (oncologia — Maria)

**Cenário:** Maria, plano de saúde negou medicamento Y pra câncer (continuação do Ex. 2 de analisar-contrato-consumo). Urgência médica. Pleito estimado: cobertura + R$ 15-30k dano moral.

**Saída final:**

```markdown
# Diagnóstico Estratégico — Maria × Operadora Z

## Síntese
Negativa de medicamento Y (oncologia). Quadro grave. Pleito: cobertura imediata + dano moral.

## Via Recomendada: **Judicial Direta — Justiça Comum**

### Fase 1 (mesmo dia)
1. **Notificação extrajudicial** à operadora — 24h pra revisar (Lei 9.656 art. 35-C).
2. **Reclamação simultânea ANS** (registro).

### Fase 2 (24h após notificação se mantida negativa)
3. **Justiça Comum** com **tutela de urgência liminar** (chama [[acao-obrigacao-fazer]]; se instalado o plugin futuro `dr-claudio-consumidor-saude`, use acao-negativa-cobertura — senão, prossiga com a obrigação de fazer genérica).

## Por que não JEC?
- **Valor da causa ~R$ 380.000 >> teto de 40 SM** — motivo mais simples: o pleito não cabe no JEC.
- Urgência médica grave — tutela de urgência mais robusta na Justiça Comum.
- Operadora é grande — defesa será robusta — complexidade da causa indica Justiça Comum.
- Cumprimento de tutela mais célere na 1ª Vara Cível regular.

## Por que não consumidor.gov.br/Procon?
- **Urgência impede** — administrativo demora demais. Cliente não pode esperar 10 dias.

## Por que não acordo extrajudicial?
- Já notificou. Não há margem moral — direito é manifestamente do cliente. Cabe pleito robusto.

## Pleitos Prováveis
- Cobertura integral do medicamento Y + tratamento adjacente.
- Multa diária R$ 2.000-5.000 por descumprimento.
- Dano moral R$ 15.000-30.000 (negativa em quadro grave).
- Reembolso do que Maria pagou particular se houve.

## Cronograma
- Hoje: notificação + reclamação ANS.
- Amanhã: protocolo Justiça Comum com tutela.
- 3-5 dias: deferimento da tutela (probabilidade > 85%).
- 30 dias: contestação operadora.
- 90 dias: sentença.

## Custos Estimados
- Honorários modalidade fixa: R$ 5.000-10.000 + 20% êxito.
- Custas: ~1% do valor (gratuidade possível se hipossuficiente).

## Próximo Passo
**Hoje**: notificação extrajudicial enviada por e-mail + correios + reclamação ANS.
```

## 8. Notas éticas e jurídicas

- **CDC art. 27:** prescrição 5 anos.
- **CDC art. 26:** decadência — 30 dias (não-durável) / 90 dias (durável), da ciência do vício; reclamação comprovada obsta (§2º, I).
- **Lei 9.099/95:** JEC — até 40 SM (até 20 dispensa advogado).
- **Lei 9.656 art. 35-C:** urgência médica.
- **Teoria finalista mitigada (jurisprudência consolidada STJ):** PJ e CDC.
- **LGPD:** dados sensíveis.
- **Sigilo profissional.**
- **Cara de IA:** decisão direta + fundamento numérico.

---

## Recursos bundled
- `assets/modelos/diagnostico-estrategico-base.md` (a popular).
- `references/matriz-vias-consumidor.md` (a popular).
- `references/consumidor-gov-br-fluxo.md` (a popular).
- `references/lei-9099-jec-detalhada.md` (a popular).
- `references/prescricao-cdc-27.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
