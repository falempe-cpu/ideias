---
name: recurso-consumidor
description: "Recursos em ação de consumo: recurso inominado (Turma Recursal do JEC), apelação, embargos de declaração, recurso especial e extraordinário, com checagem de admissibilidade (tempestividade, preparo, prequestionamento, repetitivos de consumo), sobre construir-peticao. Use quando o advogado disser \"recorrer da sentença de consumo\", \"recurso inominado\", \"apelação no caso do consumidor\", \"embargos de declaração\", \"REsp de consumo\". Não use para recurso fora do Direito do Consumidor (construir-peticao), para contrarrazões quando a decisão foi favorável (construir-peticao) nem para calcular o prazo recursal sozinho (calcular-prazo)."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/construir-peticao
    - dr-claudio-core/calcular-prazo
    - dr-claudio-core/revisor-senior
    - dr-claudio-core/analisar-jurisprudencia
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

# Recurso Consumerista

> Cada instância tem rito próprio. RI no JEC é rápido. Apelação na Justiça Comum mais ampla. REsp exige distinguishing. Skill adapta + alerta admissibilidade.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Sentença/acórdão consumerista desfavorável.
- Embargos de declaração.
- REsp/RE com repercussão demonstrada.

**NÃO use quando:**
- Decisão favorável (foco em contrarrazões).
- Outra área do Direito.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil + decisão recorrida + histórico.
- [[calcular-prazo]] obrigatório.

### Passo 2 — Camada 1 (triagem)
- "Tipo: RI / Apelação / REsp / RE / embargos?"
- "Cola decisão + data publicação."

### Passo 3 — Camada 2 (estratégico)
- "Pontos da decisão a recorrer."
- "REsp: distinção fática vs Tema repetitivo? Prequestionamento?"
- "RE: questão constitucional + repercussão geral?"
- "Preparo?"

### Passo 4 — Camada 3 (tática) — Estrutura por tipo

#### 4.1. Recurso Inominado (RI — Turma Recursal JEC)
- **Prazo**: 10 dias (Lei 9.099/95 art. 42).
- **Preparo**: custas (ao contrário da 1ª instância).
- **Matérias**: amplo — qualquer ponto fático ou jurídico.
- **Não cabem matérias de fato controvertidas que exijam dilação** (Lei 9.099/95 art. 38).

#### 4.2. Apelação (Justiça Comum)
- **Prazo**: 15 dias úteis (CPC art. 1.003).
- **Preparo**: custas.
- **Matérias**: amplo.

#### 4.3. REsp
- 🚨 **GATE CRÍTICO — Súmula 203 STJ: NÃO cabe REsp contra acórdão de Turma Recursal de JEC.** Da decisão de Turma Recursal cabem apenas: RE (questão constitucional com repercussão geral), embargos de declaração e reclamação/pedido de uniformização (divergência com jurisprudência dominante do STJ). Como o contencioso consumerista roda majoritariamente no JEC, este é o **alerta de admissibilidade nº 1** — confirme SEMPRE se o acórdão vem de Tribunal de Justiça (cabe REsp) ou de Turma Recursal (não cabe).
- **Prazo**: 15 dias úteis.
- **Pressupostos** (CF art. 105, III):
  - Violação literal de lei federal.
  - Divergência jurisprudencial específica.
  - **Prequestionamento** (Súmula 282/356 STF + 211 STJ).
- **Riscos**: precedente vinculante STJ contra → não-conhecimento.

#### 4.4. RE (STF)
- **Repercussão geral** (CF art. 102, III, §3º).
- **Constitucional**.
- **Prequestionamento**.

#### 4.5. Embargos
- **Prazo**: 5 dias (CPC 1.023).
- Curto, dirigido (omissão, contradição, obscuridade, erro material).
- Cuidado protelatórios (CPC 1.026 §2º — multa 2-10% do valor).

### Passo 5 — Camada 4 (riscos)
- 🚨 Prazo vencido.
- 🚨 **REsp contra acórdão de Turma Recursal — incabível (Súmula 203 STJ).** Verificar a origem da decisão ANTES de redigir.
- 🚨 RI/Apelação sem preparo = deserto.
- 🚨 REsp sem prequestionamento.
- 🚨 REsp contra Tema vinculante STJ.
- 🚨 Embargos protelatórios.

### Passo 6 — Invocação do core
- `dr-claudio-core/construir-peticao` (modo recurso por instância).

### Passo 7 — Anti-IA pass interno + revisor + entrega.

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Tipo | T1 | Sim |
| 2 | Decisão | T1 | Sim |
| 3 | Data publicação | T1 | Sim |
| 4 | Pontos a recorrer | T2 | Sim |
| 5 | Prequestionamento | T2 | Cond. |
| 6 | Preparo | T2 | Sim |

## 4. Outputs

### Saída principal: Recurso consumerista

- **Formato:** markdown + .docx.
- **Origem:** `assets/modelos/<tipo>-consumidor-base.md`.

**Critério:**
- [ ] Tempestividade.
- [ ] Preparo confirmado.
- [ ] Cada ponto atacado.
- [ ] REsp: pressupostos consolidados.
- [ ] Anti-IA pass aplicado.
- [ ] Revisor consultado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `decisao_recorrida` (do advogado).
- `inicial_protocolada` (de wrappers consumeristas).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| `dr-claudio-core/calcular-prazo` | Sequential | 1 | Tempestividade |
| `dr-claudio-core/analisar-jurisprudencia` | Conditional | 4 | Em REsp/RE — verifica precedentes |
| **`dr-claudio-core/construir-peticao`** | **Sequential (wrapper)** | **6** | Sempre |
| `dr-claudio-core/revisor-senior` | Sequential (via core) | 7 | Sempre |

### 5.3 Skills que chamam esta

- Wrappers consumeristas (Passo final — sugerem após sentença desfavorável).
- Invocação direta.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Prazo vencido | 🚨 Alerta crítico |
| Sem preparo | 🚨 Alerta — recurso deserto |
| REsp sem prequestionamento | Orienta abandonar/refazer |
| Embargos protelatórios | 🚨 Risco multa |

## 7. Exemplos reais

### Exemplo 1 — RI Turma Recursal pra Ana (sentença JEC denegou dano moral)

**Cenário:** Sentença JEC procedeu repetição dobrada mas julgou improcedente o dano moral aplicando a tese do mero dissabor. Ana recorre.

**Saída final (trecho):**

```markdown
RAZÕES DE RECURSO INOMINADO

[Endereçamento à Turma Recursal Cível Central de São Paulo]

## I. TEMPESTIVIDADE
Tempestivo. Publicação sentença 04/06/2026. Prazo 10 dias (Lei 9.099/95 art. 42). Protocolo dentro do prazo.

## II. PREPARO
Anexo: comprovante do **preparo** (custas) — R$ 459,67 (Doc. 01).

## III. SÍNTESE
A sentença julgou procedente a repetição dobrada (R$ 719,20) mas **denegou o dano moral** aplicando a tese do mero dissabor (construção jurisprudencial consolidada do STJ — sem súmula específica). Tal entendimento não se sustenta — o caso apresenta agravantes que caracterizam dano moral configurado.

## IV. DAS RAZÕES DE REFORMA

### IV.1. A sentença aplicou a tese do mero dissabor de modo inadequado ao caso concreto

8. A tese do mero dissabor (construção jurisprudencial consolidada do STJ — sem súmula específica) **NÃO se aplica** a situações que apresentam:
   a) **Repetição reiterada** do dano (não evento isolado);
   b) **Cobrança vexatória** documentada;
   c) **Negligência da fornecedora** após reclamação formalizada.

9. **No caso concreto**:
   a) Cobrança por **8 meses consecutivos** (Doc. 04 dos autos);
   b) **3 reclamações formais ignoradas** (Docs. 05-07);
   c) Telefonemas de cobrança intimidatórios (Docs. 08-11 — áudios);
   d) Reincidência demonstrada (Doc. 12 — registros Anatel).

10. A jurisprudência **uníssona** das Turmas Recursais distingue **mero dissabor** (evento isolado) de **cobrança recorrente vexatória** (configura dano moral).

### IV.2. Parâmetros consolidados STJ — Negativa de aplicação

11. O STJ consolidou parâmetro de **R$ 3.000-10.000** para casos similares (jurisprudência consolidada das Turmas do STJ).

12. A sentença ao denegar **completamente** o dano moral incorreu em erro de subsunção — caso preenche todos os requisitos do dano moral consumerista pós-reclamação ignorada.

## V. PEDIDO

a) Conhecimento do recurso por tempestividade + preparo;
b) **REFORMA da sentença** com:
   1. Procedência do dano moral em **R$ 8.000,00** (banda alta STJ — agravantes do caso);
   2. **Manutenção** da repetição dobrada já reconhecida;

c) **Subsidiariamente**, procedência em valor que o juízo entender adequado dentro da banda STJ (R$ 3.000 mínimo).

(Obs.: sem pedido de honorários contra a Recorrida — no JEC, honorários de sucumbência só incidem contra o **recorrente vencido**, Lei 9.099 art. 55.)

São Paulo, 09/06/2026.
[Adv. Ana Souza — OAB]
```

### Exemplo 2 — REsp pelo consumidor (Súmula 385 STJ mal-aplicada)

**Cenário:** Ação de dano moral por negativação indevida promovida por banco, em rito comum. O TJ-SP negou o dano moral aplicando a Súmula 385 STJ (negativação preexistente afasta indenização) — mas a única inscrição "preexistente" do consumidor havia sido **declarada ilegítima** por sentença transitada em julgado em outra ação, o que afasta o pressuposto da súmula. Consumidor recorre ao STJ.

**Saída final (trecho):**

```markdown
## I. PRESSUPOSTOS — CONHECIMENTO DO RESP

### I.1. Cabimento — origem em Justiça Comum
O acórdão recorrido provém de **Câmara de Direito Privado do TJ-SP** (apelação em ação de rito comum) — e não de Turma Recursal de JEC, hipótese em que o REsp seria **incabível** (Súmula 203 STJ).

### I.2. Tempestividade
Tempestivo. Publicação acórdão 28/06/2026. Prazo 15 dias úteis (CPC 1.003). Protocolo dentro do prazo.

### I.3. Preparo
Anexo: comprovante de R$ 2.847,20 (Doc. 01).

### I.4. Prequestionamento
A matéria — inaplicabilidade da Súmula 385 STJ quando a inscrição preexistente não é legítima — foi suscitada nos embargos de declaração em 05/2026 (Doc. 02) e apreciada pelo acórdão recorrido (Doc. 03 — fls. 214-219). **Prequestionamento atendido** (Súmula 211 STJ).

### I.5. Violação de Lei Federal — Súmula 385 STJ aplicada fora da hipótese de incidência

8. A Súmula 385 STJ pressupõe inscrição preexistente **legítima**: "Da anotação irregular em cadastro de proteção ao crédito, não cabe indenização por dano moral, quando preexistente legítima inscrição, ressalvado o direito ao cancelamento."

9. O acórdão recorrido aplicou a súmula ignorando que a única inscrição anterior do Recorrente foi **declarada ilegítima por sentença transitada em julgado** (Doc. 04 — certidão do processo nº ...), o que afasta o pressuposto fático do enunciado.

10. Configurada **negativa de vigência** ao CDC art. 14 (responsabilidade objetiva do fornecedor) e ao CDC art. 43 (cadastros de consumo) — o Recorrente não possuía inscrição legítima preexistente e a negativação promovida pelo banco Recorrido era a única mácula válida em seu nome.

### I.6. Divergência jurisprudencial

11. O acórdão recorrido **diverge** de acórdão do TJ-RS (Doc. 05 — cotejo analítico anexo): caso idêntico em que se afastou a Súmula 385 por ilegitimidade da inscrição preexistente, com condenação da instituição financeira em dano moral.

## II. PEDIDO

a) Conhecimento do REsp (violação de lei federal + divergência + prequestionamento + origem em Justiça Comum);
b) **REFORMA do acórdão** com condenação do banco Recorrido ao pagamento de dano moral pela negativação indevida (banda STJ R$ 5.000-20.000);
c) Honorários recursais (CPC 85 §11).
```

## 8. Notas éticas e jurídicas

- **Lei 9.099/95 art. 42:** prazo RI 10 dias.
- **Lei 9.099/95 art. 55:** no JEC, honorários só contra o recorrente vencido.
- **Súmula 203 STJ:** não cabe REsp contra acórdão de Turma Recursal de JEC.
- **CPC art. 1.003:** prazos comuns.
- **Súmula 211 STJ + 282 STF:** prequestionamento.
- **CPC art. 927:** precedentes vinculantes.
- **CPC art. 1.026 §2º:** embargos protelatórios — multa.
- **Cara de IA:** recurso é confronto direto + técnico.

---

## Recursos bundled
- `assets/modelos/ri-consumidor-base.md` (a popular).
- `assets/modelos/apelacao-consumidor-base.md` (a popular).
- `assets/modelos/resp-consumidor-base.md` (a popular).
- `assets/modelos/embargos-consumidor-base.md` (a popular).
- `references/prazos-recursais-consumidor.md` (a popular).
- `references/temas-repetitivos-consumidor.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
