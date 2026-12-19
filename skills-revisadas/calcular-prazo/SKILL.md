---
name: calcular-prazo
description: "Calcula prazo processual brasileiro em dias úteis com feriados nacionais, estaduais e municipais, suspensões de expediente, recesso forense (20/12 a 20/01) e regras por tribunal, por script determinístico com memória de cálculo; devolve data fatal, contagem detalhada e prazo interno sugerido (D-3 úteis). Use quando o advogado disser \"qual o prazo\", \"fui intimado em tal data\", \"até quando posso recorrer\", \"data fatal da contestação\", \"quando vence\", \"vai dar tempo?\". Não use para prescrição ou decadência (prazo material: em consumo, viabilidade-acao-consumidor verifica a prescrição do CDC art. 27)."
metadata:
  type: skill
  area: nucleo
  versao: 0.2.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
  precisa_perfil_escritorio: true
  gera_peca_publica: false
  manipula_dados_pessoais: false
  camadas_elicitation_usadas: [T0, T1, T3]
  bundled_resources:
    references: true
    assets: false
    scripts: true
  gera_texto_livre: false
---

# Calcular Prazo Processual

> Data fatal calculada certo **na primeira vez**, com feriados nacionais + estaduais + municipais do seu tribunal, recesso forense e prazo interno sugerido (D-3 úteis) pra você não viver no limite. Cálculo determinístico via `scripts/` — não delegado pro raciocínio do LLM.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Advogado precisa saber prazo final pra recorrer, contestar, manifestar, embargar.
- Há dúvida sobre se a contagem é em dias úteis ou corridos.
- O caso envolve recesso forense, feriado local ou suspensão de expediente.
- O advogado quer agendar lembrete antes da data fatal.
- Outra skill (`construir-peticao`) precisa do prazo em paralelo.

**NÃO use quando:**
- Trata-se de prazo material (prescrição/decadência).
- O advogado quer mapa completo de prazos de um processo do começo ao fim → skill futura `mapear-prazos-processo`.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight silenciosa)
- **Ação:** carrega perfil do escritório (`escritorio.md`) pra pegar o tribunal padrão e os juízos preferidos.
- **Ação:** verifica se há tabela de feriados local em `~/.claude/plugins/config/dr-claudio/base/feriados-<tribunal>.json`.
- **Decisão:**
  - Se perfil ausente → fallback [[configurar-escritorio]] modo express.
  - Se feriados do tribunal ausentes → carrega defaults (CNJ + nacional) e marca pra perguntar específicos quando relevante.

### Passo 2 — Camada 1 (triagem)
Duas perguntas (ou uma, se a fala inicial já entregou ambas):

1. "Qual a **data da intimação ou publicação**? (formato DD/MM/AAAA)"
2. "Que **tipo de prazo**? (contestação CPC 15 dias úteis, recurso de apelação, agravo, embargos, manifestação, outro)"

**Caminho rápido:** se o advogado já disse "fui intimado em 28/05 e quero saber o prazo de contestação" → pula a coleta, vai direto pro Passo 3.

### Passo 3 — Camada 3 (tática) — Cálculo determinístico
- **Ação:** invoca `scripts/calcular_prazo.py` com argumentos: data de intimação, tipo de prazo, tribunal, modo de contagem (úteis/corridos).
- **Script aplica:**
  - Regra CPC (úteis) ou específica (corridos quando aplicável — ex: prazos administrativos).
  - Exclusão de feriados nacionais.
  - Exclusão de feriados estaduais e municipais do tribunal-alvo.
  - Suspensões de expediente registradas.
  - Recesso forense (20/12 a 20/01).
  - Início da contagem no primeiro dia útil **subsequente** à intimação.
- **Saída do script:** JSON com `data_fatal`, `dias_uteis_decorridos`, `tabela_dia_a_dia` (cada dia entre intimação e data fatal com status), `notas` (eventos especiais aplicados).

### Passo 4 — Camada 3 (continuação) — Validação humana
Antes de devolver, skill faz cross-check em casos de risco:

- **Prazo em zona crítica** (5 dias úteis ou menos): destaca em vermelho.
- **Prazo já vencido pela conta**: para imediatamente, alerta, sugere ações (embargos de declaração, restituição, justa causa).
- **Calendário do tribunal desatualizado** (mais de 6 meses sem revisão): avisa que pode haver feriados novos não capturados.
- **Caso de transição CPC** (decisões publicadas perto da virada de regime processual): avisa pra cliente conferir.

### Passo 5 — Entrega
- Data fatal em destaque.
- Tabela de contagem dia-a-dia.
- Prazo interno sugerido (D-3 úteis).
- Próximos passos:
  - "Agendar lembrete via `/schedule` em [data D-3]?"
  - "Encaminhar pra [[construir-peticao]] agora?"

## 3. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Data intimação/publicação | T1 | Sim | "Qual a data?" | Não prossegue. |
| 1b | Data da **juntada** do AR/mandado aos autos | T1 | **Obrigatória em citação postal** (e por oficial) | "Foi citação por carta? Então o termo inicial é a data da **juntada do AR aos autos** (CPC art. 231, I) — qual foi?" | Não prossegue — usar a data da citação geraria prazo errado. |
| 2 | Tipo de prazo | T1 | Sim | "Que tipo?" (lista 8 mais comuns) | Lista reduzida. |
| 3 | Tribunal/comarca | T0/T1 | Recomendado | (do perfil; pergunta se não bate com o caso) | Default: do perfil. Se ausente, pergunta. |
| 4 | Modo de contagem | T1 | Opcional | (default por tipo) "Dias úteis ou corridos?" | Default: úteis (CPC). |
| 5 | Suspensões locais conhecidas | T3 | Opcional | "Tem suspensão de expediente que você lembra no período?" | Skill usa só o que está cadastrado. |
| 6 | Processo (referência) | T3 | Opcional | "Quer vincular a um processo específico?" | Pula. |

## 4. Outputs

### Saída principal: Tabela de contagem + data fatal

- **Formato:** markdown estruturado.
- **Origem do template:** gerado pelo script + apresentação padrão.
- **Estrutura (ToC):**
  1. Resumo (data intimação, tipo de prazo, **data fatal em destaque**).
  2. Tabela dia-a-dia (data, dia da semana, status: útil/feriado/recesso/suspensão, contador).
  3. Notas (eventos especiais aplicados — recesso, feriado local, suspensão).
  4. Prazo interno sugerido (D-3 úteis).
  5. Próximos passos.
- **Critério de aceite:**
  - [ ] Data fatal em destaque (negrito + dia da semana).
  - [ ] Pelo menos 1 evento de calendário considerado e exibido na tabela (mesmo que seja "nenhum no período").
  - [ ] Prazo interno calculado.
  - [ ] Notas explicam cada exclusão de dia.

### Saídas auxiliares

- **JSON estruturado** com o resultado do script — consumível por outras skills (ex: `construir-peticao` lê `data_fatal` e usa no Passo 9).
- **Sugestão de lembrete agendável** (data + texto pronto pra `/schedule`).
- **Alerta de prazo vencido** (quando aplicável).

## 5. Orquestração

### 5.1 Inputs vindos de outras skills (contrato de entrada)

- `data_intimacao` (de [[construir-peticao]] quando chamada em paralelo no Passo 2): data ISO 8601.
- `tipo_prazo` (idem): "contestacao_cpc", "apelacao", "agravo", "embargos", "manifestacao", "outro".
- `tribunal` (idem ou do perfil): slug ("trt-2", "tjsp", "trf-3").

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| [[configurar-escritorio]] | Fallback (conditional) | 1 | Se perfil ausente |

Esta skill **não chama outras** no fluxo principal. É skill terminal.

### 5.3 Skills que chamam esta

- [[construir-peticao]] — Passo 2 (parallel), quando há prazo correndo.
- [[redigir-parecer]] — quando parecer envolve análise de prazo recursal.
- [[briefing-cliente]] — Camada 4, quando há sinal de prazo material/processual.
- Skills de satélite (ex: `dr-claudio-trabalhista/defesa-empregador`) — quando há prazo da peça.
- Invocação direta do advogado.

## 6. Tratamento de erros e lacunas

| Situação | Camada | Comportamento | Mensagem ao advogado |
|----------|--------|---------------|----------------------|
| Perfil ausente | T0 | Fallback express | "Preciso conhecer o tribunal padrão. 3 perguntas." |
| Calendário do tribunal não cadastrado | T0 | Carrega defaults + pergunta | "Não tenho calendário específico do `<tribunal>`. Usei feriados nacionais. Você confirma feriados locais do período?" |
| Data de intimação fora de range razoável | T1 | Confirma | "Você quis dizer 2026 ou 2025?" |
| Tipo de prazo desconhecido | T1 | Lista 8 mais comuns | "Não reconheci esse tipo. Você quis dizer um destes?" |
| Prazo já vencido pela conta | T3 | ⚠️ Para imediatamente | "Esse prazo venceu em DD/MM (há N dias úteis). Confirma a data de intimação? Se vencido: considerar embargos/restituição/justa causa." |
| Prazo em zona crítica (≤5 dias úteis) | T3 | 🚨 Destaque | "ATENÇÃO: faltam apenas N dias úteis. Recomendo agendar lembrete agora." |
| Calendário desatualizado | T3 | Avisa | "Calendário do `<tribunal>` foi atualizado pela última vez em DD/MM. Pode haver feriado/suspensão novo. Confirme contra publicação oficial." |
| Recesso forense atravessando | T3 | Marca explicitamente na tabela | "Período inclui recesso forense (20/12-20/01). Contagem fica suspensa nesse intervalo." |
| Mais de uma intimação no caso | T3 | Pergunta | "Você se refere à intimação de DD/MM ou DD/MM?" |
| Caso de transição CPC | T3 | Avisa | "Decisão publicada perto da virada de regime. Confira manualmente." |

## 7. Exemplos reais

### Exemplo 1 — Contestação CPC após citação por carta

**Cenário:** Advogado de cível em Belo Horizonte. Cliente citado por carta; o **AR foi juntado aos autos em 03/06/2026**.

**Diálogo abreviado:**

> [T0] Skill: [carrega perfil — tribunal padrão TJMG comarca BH]
>
> [T1] Skill: "Data e tipo?"
> Adv: "Cliente citado por carta. Contestação CPC."
> Skill: "Citação postal: o termo inicial é a data da **juntada do AR aos autos** (CPC art. 231, I), não a data em que o cliente recebeu a carta. Qual a data da juntada?"
> Adv: "AR juntado em 03/06/2026."
>
> [T3] Skill: [chama `scripts/calcular_prazo.py --data 2026-06-03 --tipo contestacao_cpc --tribunal tjmg-bh`]
>
> Script devolve:
> - Início: 04/06/2026 (1º dia útil após a juntada do AR)
> - 15 dias úteis
> - Exclusões: feriado de Corpus Christi (04/06/2026 — primeiro dia já cai em feriado, então começa em 05/06)
> - Data fatal: 25/06/2026 (quinta)
>
> [Passo 4] Skill: ✅ Prazo OK. Sem zona crítica. Calendário TJMG atualizado em 03/2026.
>
> [Passo 5] Skill: "Data fatal: **25/06/2026 (quinta-feira)**. Prazo interno sugerido: 22/06/2026 (segunda)."

**Saída final (trecho):**

```markdown
## Resumo
- Citação por carta — **juntada do AR aos autos: 03/06/2026 (quarta-feira)** (termo inicial — CPC art. 231, I)
- Tipo: Contestação CPC (15 dias úteis, art. 335 CPC)
- Tribunal: TJMG — Comarca de Belo Horizonte

# 📅 Data fatal: 25/06/2026 (quinta-feira)

## 🟡 Prazo interno sugerido: 22/06/2026 (segunda-feira)

## Tabela de contagem

| Data | Dia | Status | Útil acumulado |
|------|-----|--------|----------------|
| 04/06/2026 | quinta | ❌ Feriado (Corpus Christi) | 0 |
| 05/06/2026 | sexta | ✅ Útil | 1 |
| 06/06/2026 | sábado | ❌ Não-útil | 1 |
| 07/06/2026 | domingo | ❌ Não-útil | 1 |
| 08/06/2026 | segunda | ✅ Útil | 2 |
| ... | ... | ... | ... |
| 25/06/2026 | quinta | ✅ Útil (15º) | 15 |

## Notas
- Em citação postal, o termo inicial é a data da **juntada do AR aos autos** (CPC art. 231, I). Contagem em dias úteis, excluído o dia do começo e incluído o do vencimento (CPC art. 224).
- Corpus Christi (04/06/2026) é feriado nacional móvel — excluído.
- Sem outros eventos no período.

## Próximos passos
- Agendar lembrete em 22/06/2026? (responde "sim" e disparo `/schedule`)
- Encaminhar pra `construir-peticao` agora?
```

---

### Exemplo 2 — Apelação atravessando recesso forense

**Cenário:** Advogado intimado em 15/12/2026 de sentença de 1º grau. Quer prazo de apelação.

**Diálogo abreviado:**

> [T1] Skill: "Data e tipo?"
> Adv: "Sentença publicada 15/12/2026, recurso de apelação."
>
> [T3] Skill: [script roda]
>
> [Passo 4] Skill: ⚠️ "Recesso forense (20/12/2026 a 20/01/2027) atravessa o prazo. Vou marcar explicitamente."
>
> [Passo 5] Skill: "Data fatal: **05/02/2027 (sexta-feira)**."

**Saída final (trecho):**

```markdown
## Resumo
- Publicação da sentença: 15/12/2026 (terça)
- Tipo: Apelação (15 dias úteis, art. 1.003 §5º CPC)
- Tribunal: TJSP

# 📅 Data fatal: 05/02/2027 (sexta-feira)

## Tabela (resumida)

| Data | Status | Útil acumulado |
|------|--------|----------------|
| 16/12/2026 | ✅ Útil (1º) | 1 |
| 17/12/2026 | ✅ Útil (2º) | 2 |
| 18/12/2026 | ✅ Útil (3º) | 3 |
| 19/12/2026 | ❌ Não-útil (sábado) | 3 |
| 20/12/2026 | ⏸️ Recesso (suspende) | 3 |
| ... | ... | 3 |
| 20/01/2027 | ⏸️ Recesso (último dia suspenso) | 3 |
| 21/01/2027 | ✅ Útil (4º) | 4 |
| ... | ... | ... |
| 05/02/2027 | ✅ Útil (15º) | 15 |

## Notas
- Recesso forense **suspende** a contagem (CPC art. 220) entre 20/12/2026 e 20/01/2027.
- 19/12/2026 é **sábado** (dia não-útil comum — ainda fora do recesso).
- Contagem retoma em 21/01/2027 (1º dia útil pós-recesso).

## Próximos passos
- Agendar lembrete em 02/02/2027 (D-3 úteis)?
```

## 8. Notas éticas e jurídicas

- **Instrumento de apoio:** o cálculo é instrumento técnico. A decisão de protocolo e a responsabilidade pelo cumprimento do prazo **são integralmente do advogado**. Sempre conferir contra publicação oficial.
- **Determinismo:** o cálculo é feito por script, não por raciocínio do LLM. Isso reduz risco de erro aritmético — mas não elimina risco de calendário desatualizado ou regra processual nova.
- **Atualização do calendário:** feriados nacionais são estáveis; estaduais e municipais mudam. A skill avisa quando o calendário do tribunal tem mais de 6 meses sem revisão.
- **Casos de transição:** quando o caso atravessa virada de regime processual (CPC novo/antigo, novo procedimento), a skill alerta — mas a interpretação final é do advogado.
- **Privacidade:** cálculo é local. Nenhum dado processual sai do ambiente.

---

## Recursos bundled

- `scripts/calcular_prazo.py` — script Python determinístico que faz o cálculo (✅ implementado, stdlib apenas). **Contrato:**
  - Input: `--intimacao DD-MM-AAAA --prazo-dias N [--tipo {uteis|corridos}] [--feriados arquivo.json] [--sem-recesso]`.
  - Output: JSON com `data_inicio_contagem`, `data_fatal`, `prazo_interno_sugerido` (D-3 úteis), `dias_contados`, `feriados_considerados`, `notas`, `aviso`.
  - Feriados nacionais (fixos + móveis via computus) calculados internamente; feriados estaduais/municipais devem ser passados via `--feriados` (a skill monta o arquivo a partir de `~/.claude/plugins/config/dr-claudio/base/feriados-<tribunal>.json`).
- `scripts/README.md` — contrato e dependências dos scripts.
- `references/tipos-de-prazo-cpc.md` — catálogo de tipos de prazo com fundamento legal (a popular).
- `references/recesso-forense-2026-2027.md` — datas do recesso por tribunal (a popular, atualização periódica).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
