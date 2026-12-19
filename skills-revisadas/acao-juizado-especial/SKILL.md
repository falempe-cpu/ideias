---
name: acao-juizado-especial
description: "Petição inicial de consumo no Juizado Especial Cível (Lei 9.099/95): adapta a peça ao rito (até 20 salários mínimos sem advogado, de 20 a 40 com advogado; sem perícia complexa; conciliação; pedido líquido; recurso só inominado), sobre construir-peticao. Use quando o advogado disser \"entra no JEC\", \"Juizado Especial\", \"ação de pequeno valor\", \"rito da 9.099\". Não use acima de 40 salários mínimos, com perícia complexa indispensável ou autor pessoa jurídica fora das hipóteses legais (acao-indenizatoria-consumo ou acao-obrigacao-fazer); se ainda não decidiu entre JEC e Justiça Comum, use antes viabilidade-acao-consumidor e calcular-valores-consumo; recurso inominado é com recurso-consumidor."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/construir-peticao
    - dr-claudio-core/revisor-senior
  precisa_perfil_escritorio: true
  gera_peca_publica: true
  manipula_dados_pessoais: true
  camadas_elicitation_usadas: [T0, T1, T2, T3, T4]
  bundled_resources:
    references: true
    assets: true
    scripts: false
  gera_texto_livre: true
---

# Ação no Juizado Especial Cível (Wrapper)

> JEC é rito enxuto, oral, rápido. Inicial JEC é a inicial mais curta + objetiva possível — mas precisa todos os elementos. Esta skill adapta o wrapper genérico ao rito da Lei 9.099/95.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Pleito até 40 SM (~R$ 60.720 em 2026 — valor do SM vigente: conferir no ano do ajuizamento).
- Caso documental, sem perícia complexa.
- Cliente quer rito mais célere.

**NÃO use quando:**
- Pleito > 40 SM.
- Perícia complexa indispensável (médica, contábil de massa).
- Cliente é PJ não-microempresa.
- Litisconsórcio complexo.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil + análises prévias.
- Verifica valor da causa < 40 SM (chama [[calcular-valores-consumo]] se preciso).

### Passo 2 — Camada 1 (triagem)
- "Confirma JEC (não Justiça Comum)?"
- "Cliente vai sem advogado (< 20 SM) ou com advogado?"

### Passo 3 — Camada 2 (estratégico)
- "Pleitos consolidados?"
- "Tutela?"
- "Foro: domicílio do consumidor (Lei 9.099 art. 4º)?"

### Passo 4 — Camada 3 (tática) — Adaptações JEC

#### 4.1. Características JEC
- **Inicial enxuta** — fatos cronológicos diretos, pedidos certos.
- **Sem custas** (1ª instância) — recurso inominado paga.
- **Audiência una** — instrução + julgamento.
- **Princípios** (Lei 9.099 art. 2º): simplicidade, oralidade, informalidade, economia, celeridade.
- **Conciliação prioritária** (Lei 9.099 art. 21).
- **Pleitos limitados**: max 40 SM (40 × R$ 1.518 = R$ 60.720 em 2026).
- **Provas**: documentais + testemunhal (até 3) + perícia técnica simplificada.

#### 4.2. Payload pro core

```yaml
payload_construir_peticao:
  tipo_peca: acao_jec
  area: consumidor
  rito_especifico: lei_9099_1995
  partes: <consumidor + fornecedor>
  fatos_estruturados: <cronológico curto>
  pedidos: <consolidados>
  fundamentacao_pre_injetada:
    teses_consumeristas:
      - <Súmulas STJ aplicáveis>
      - <EAREsp 676.608/RS se cabível>
    teses_jec:
      - id: competencia_jec
        titulo: "Competência do JEC"
        norma_ancora: "Lei 9.099/95 art. 3º"
      - id: foro_consumidor
        titulo: "Foro do domicílio do consumidor"
        norma_ancora: "Lei 9.099/95 art. 4º"
  valor_causa: <até 40 SM>
  estilo_redacao:
    voz: "padrão JEC — enxuta e direta"
    limite_paginas: 8
```

### Passo 5 — Camada 4 (riscos JEC-específicos)
- 🚨 **Valor > 40 SM** = incompetência absoluta.
- 🚨 **Cliente JEC vem sem advogado < 20 SM**: ainda assim a skill pode redigir, mas avisa.
- ⚠️ **Tutela JEC**: cabe, mas com critério (cuidado com inversão da urgência pelo réu).
- ⚠️ **Perícia complexa**: JEC tem perícia simplificada — se caso exige perícia complexa, JEC não é via.
- ⚠️ **Litisconsórcio**: possível mas limitado.

### Passo 6 — Invocação do core
- `dr-claudio-core/construir-peticao`.

### Passo 7 — Ajustes finais JEC
- **Endereçamento ao JEC competente** (não Vara Cível).
- **Síntese de 1 parágrafo** (juiz JEC lê rápido).
- **Pedidos numerados e diretos**.
- **Rol de testemunhas** (até 3) já indicado.
- **Documentos** numerados.
- **Pedido de gratuidade** (raramente necessário — JEC já é gratuito 1ª inst).
- **Dispensa de procuração** se cliente comparece pessoalmente (< 20 SM).

### Passo 8 — Anti-IA pass (via core) + revisor + entrega.

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Valor < 40 SM | T0 | Sim |
| 2 | Com/sem advogado | T1 | Sim |
| 3 | Pleitos | T2 | Sim |
| 4 | Tutela | T2 | Opcional |
| 5 | Foro | T2 | Recomendado |

## 4. Outputs

### Saída principal: Inicial JEC consumerista

- **Formato:** markdown + .docx (rito JEC).
- **Origem:** `assets/modelos/inicial-jec-base.md`.
- **Extensão alvo:** até 8 páginas.

**Critério:**
- [ ] Valor < 40 SM.
- [ ] Inicial enxuta.
- [ ] Endereçamento JEC.
- [ ] Pedidos diretos.
- [ ] Rol testemunhas.
- [ ] Anti-IA pass aplicado.
- [ ] Revisor consultado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `analise_caso` (das skills de análise).
- `memorial_calculo` (de [[calcular-valores-consumo]] — confirma valor < 40 SM).
- `diagnostico_via` (de [[viabilidade-acao-consumidor]] — confirma JEC como via).
- `dossie_provas` (de [[extrair-provas-digitais]]).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| [[calcular-valores-consumo]] | Sequential (cond.) | 1 | Pra confirmar < 40 SM |
| **`dr-claudio-core/construir-peticao`** | **Sequential (wrapper)** | **6** | **Sempre** |
| `dr-claudio-core/revisor-senior` | Sequential (via core) | 8 | Sempre |

### 5.3 Skills que chamam esta

- [[viabilidade-acao-consumidor]] (Passo final — quando JEC é via).
- [[acao-indenizatoria-consumo]] (orientação — quando se identifica JEC).
- Invocação direta.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Valor > 40 SM | Sugere [[acao-indenizatoria-consumo]] (Justiça Comum) |
| Perícia complexa | Sugere Justiça Comum |
| Cliente sem advogado < 20 SM | Redige inicial pra cliente protocolar |
| Empresa contestar competência JEC | Prevê argumentação — a opção pelo JEC é faculdade do autor (Lei 9.099 art. 3º) |

## 7. Exemplos reais

### Exemplo 1 — Inicial JEC enxuta (Ana — telecom — pleitos R$ 9.193)

**Saída final completa:**

```markdown
EXMO. SR. JUIZ DO JUIZADO ESPECIAL CÍVEL CENTRAL DE SÃO PAULO/SP

**ANA SOUZA**, brasileira, solteira, atendente, CPF YY, RG ZZ, residente em Rua XX nº NN, São Paulo/SP, CEP CCCC, vem propor

**AÇÃO DE OBRIGAÇÃO DE NÃO FAZER C/C DECLARATÓRIA E INDENIZATÓRIA**

em face de **OPERADORA Y S.A.**, CNPJ XX, com sede em RR, pelos fatos e fundamentos a seguir.

## I — DOS FATOS

1. A Autora contratou plano de telefonia da Ré em 03/2023 (Doc. 01).

2. **Em 15/06/2025**, solicitou o cancelamento — protocolo ABC-1234 (Doc. 02) — confirmado por e-mail (Doc. 03).

3. **Apesar do cancelamento**, a Ré continuou cobrando 8 mensalidades de R$ 89,90 (Doc. 04).

4. A Autora **pagou 4 delas indevidamente** (jul-out/2025, total R$ 359,60) acreditando ser pendência. As 4 seguintes (nov/2025 a fev/2026) não pagou.

5. **Cobrança recorrente** por WhatsApp + ligações pós-reclamação formalizada (Docs. 05-08 — áudios).

## II — DO DIREITO

6. **Aplicabilidade do CDC** (Súmula 297 STJ — relação de consumo).

7. **Inversão do ônus** (CDC art. 6º, VIII) — hipossuficiência demonstrada + verossimilhança das alegações.

8. **Repetição em dobro** (CDC art. 42 §único + EAREsp 676.608/RS, Corte Especial STJ) — fatos pós-30/03/2021 + sem engano justificável (Ré foi expressamente notificada).

9. **Dano moral configurado** — cobrança recorrente pós-cancelamento formalizado = parâmetro consolidado STJ R$ 5.000-10.000.

## III — DOS PEDIDOS

a) **TUTELA DE URGÊNCIA** para cessar imediatamente toda cobrança contra a Autora — multa diária R$ 500,00;

b) **No mérito**:
   1. Declaração de **inexigibilidade** das faturas pós-cancelamento (R$ 359,60 não-pagas);
   2. Devolução **em dobro** dos R$ 359,60 pagos = **R$ 719,20** + INPC desde os pagamentos + juros 1% a.m.;
   3. **Dano moral** de **R$ 8.000,00**;
   4. **Obrigação de não fazer** consistente em cessar permanentemente cobranças, sob pena de R$ 500,00/dia;

c) Inversão do ônus probatório (CDC 6º VIII);

d) Exibição pela Ré dos registros do protocolo nº ABC-1234 (CPC 396).

## IV — DAS PROVAS

- **Documental**: Docs. 01-08 (em anexo).
- **Testemunhal**: até 3 testemunhas (rol em anexo).

## V — VALOR DA CAUSA

R$ 9.193,48 (nove mil cento e noventa e três reais e quarenta e oito centavos) — competência JEC (< 40 SM).

São Paulo, 09/06/2026.
[Assinatura — Adv. nome — OAB]
```

### Exemplo 2 — Atraso aéreo (cliente sozinho — < 20 SM)

**Cenário:** Cliente Rafael, atraso de 6h em voo doméstico — pleito direto no JEC sem advogado (< 20 SM). Skill produz inicial pra ele protocolar.

**Saída final (trecho):**

```markdown
EXMO. SR. JUIZ DO JUIZADO ESPECIAL CÍVEL DE GUARULHOS/SP

**RAFAEL SOUZA**, brasileiro, casado, engenheiro, CPF YY, residente em ..., propõe

**AÇÃO INDENIZATÓRIA**

em face de **CIA AÉREA Y**, CNPJ XX, com sede em ...

## I — FATOS

1. Em 12/05/2026, o Autor adquiriu passagem Guarulhos-Recife pelo voo nº 2345, com horário de partida às 18h00 (Doc. 01).

2. **O voo atrasou em 6 horas** — partida apenas às 00h00 do dia 13/05/2026 (Doc. 02 — comprovante chegada).

3. **A Ré não ofereceu** alimentação, hospedagem ou transporte — exigíveis pela Resolução 400/2016 da Anac art. 27 + 28 (Doc. 03 — protocolo SAC sem resposta).

4. O Autor estava viajando **para casamento de irmã** (Doc. 04 — convite) — perdeu cerimônia em razão do atraso.

## II — DIREITO

5. **Aplicabilidade do CDC** (CDC arts. 2º e 3º — relação de consumo no transporte aéreo doméstico) + **Resolução 400/2016 ANAC**.

6. **Dano moral configurado**: atraso > 4 horas em voo doméstico + descaso da Ré + perda de evento familiar → parâmetro STJ R$ 5.000-12.000.

## III — PEDIDOS

a) **Dano material**: R$ 320,00 (gastos com alimentação + transporte por conta própria — Docs. 05-07);

b) **Dano moral**: **R$ 8.000,00** (atraso prolongado + perda de cerimônia familiar);

c) Inversão do ônus probatório (CDC 6º VIII).

## IV — VALOR DA CAUSA
**R$ 8.320,00** — JEC (< 20 SM = dispensa advogado).

São Paulo, 09/06/2026.
**Rafael Souza**, CPF YY
(comparecimento pessoal — Lei 9.099/95 art. 9º)
```

## 8. Notas éticas e jurídicas

- **Lei 9.099/95:** rito JEC.
- **Lei 9.099/95 art. 3º:** competência 40 SM.
- **Lei 9.099/95 art. 9º:** dispensa advogado < 20 SM.
- **Competência do JEC:** opção do autor (Lei 9.099 art. 3º) — não é competência absoluta.
- **Cara de IA:** inicial JEC é enxuta + objetiva.

---

## Recursos bundled
- `assets/modelos/inicial-jec-base.md` (a popular).
- `references/lei-9099-95-jec-detalhada.md` (a popular).
- `references/competencia-jec-opcao-autor.md` (a popular).
- `references/res-400-anac-aereo.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
