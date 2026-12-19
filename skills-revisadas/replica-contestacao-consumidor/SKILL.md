---
name: replica-contestacao-consumidor
description: "Réplica do consumidor à contestação da empresa (CPC art. 351, 15 dias úteis): rebate validade de contrato e assinatura, ausência de defeito, mero dissabor, Súmula 385 STJ, engano justificável, culpa do consumidor, cláusula limitativa e prescrição mal aplicada, sobre construir-peticao. Use quando o advogado disser \"réplica\", \"impugnar a contestação\", \"responder a defesa da empresa\", \"manifestação sobre a contestação\". Não use para a contestação da empresa (defesa-empresa-consumidor), para a inicial (acao-indenizatoria-consumo), para recurso (recurso-consumidor) nem para réplica fora do consumo (construir-peticao)."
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

# Réplica à Contestação Consumerista

> Empresa contesta com playbook previsível. Esta skill mapeia cada argumento + traz refutação ancorada em Súmula STJ + inversão do ônus + responsabilidade objetiva.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Empresa apresentou contestação em ação consumerista.
- Prazo de réplica (15 dias úteis — CPC art. 351).

**NÃO use quando:**
- Outra peça processual.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil + inicial + contestação.
- [[calcular-prazo]] tempestividade.

### Passo 2 — Camada 1 (triagem)
- "Cola contestação. Data ciência."

### Passo 3 — Camada 2 (estratégico)
- "Argumentos identificados na contestação?"
- "Documentos novos da empresa?"

### Passo 4 — Camada 3 (tática) — Catálogo de argumentos típicos

| Argumento empresa | Resposta consolidada |
|------------------|----------------------|
| "Não houve defeito do serviço" | CDC art. 14 — responsabilidade objetiva + ônus da empresa demonstrar excludente |
| "Engano justificável afasta dobrada" | Empresa precisa **provar robustamente** (EAREsp 676.608/RS + doutrina STJ) — alegação não basta |
| "Mero dissabor" (tese jurisprudencial STJ — sem súmula específica) | Caso específico apresenta agravantes (vulnerabilidade, repetição, exposição) |
| "Preexistência (Súmula 385)" | Inscrição preexistente é **legítima**? Verifica se ela própria é objeto de outra ação |
| "Cláusula contratual permite" | CDC art. 51 — cláusula abusiva é nula |
| "Culpa exclusiva do consumidor" | CDC art. 14 §3º, II — ônus da empresa |
| "Fortuito externo" | Súmula 479 STJ — fraude bancária é fortuito interno (responsabilidade) |
| "Prescrição consumada" | Verificar CDC art. 27 (5 anos) + protocolos interruptivos |
| "Decadência" | CDC art. 26 — 30/90 dias só pra **vício** (não defeito); contagem a partir da ciência do vício |
| "Reclamação não-formal" | CDC art. 26 §2º, I — reclamação comprovada pelo canal disponível **obsta** a decadência |
| "Cliente é PJ não-consumidor" | Teoria finalista mitigada (jurisprudência consolidada STJ) — vulnerabilidade demonstrada por fato concreto |
| "Tutela é descabida" | Reafirma fumus + periculum |
| "Valor causa errado" | Justifica memorial |

### Passo 5 — Estrutura da peça

1. Identificação + tempestividade.
2. Síntese.
3. **Preliminares apresentadas pela empresa — refutadas**.
4. **Mérito** — refutação ponto a ponto.
5. Documentos novos justificados (CPC 435) quando há.
6. **Pedidos**.

### Passo 6 — Invocação do core
- `dr-claudio-core/construir-peticao` (modo réplica).

### Passo 7 — Anti-IA pass interno + revisor + entrega.

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Contestação | T1 | Sim |
| 2 | Data ciência | T1 | Sim |
| 3 | Inicial | T2 | Sim |
| 4 | Argumentos identificados | T2 | Sim |
| 5 | Documentos novos | T2 | Cond. |

## 4. Outputs

### Saída principal: Réplica consumerista

- **Formato:** markdown + .docx.
- **Origem:** `assets/modelos/replica-consumidor-base.md`.

**Critério:**
- [ ] Cada argumento empresa enfrentado.
- [ ] Súmula STJ pra cada refutação.
- [ ] Documento novo justificado.
- [ ] Anti-IA pass aplicado.
- [ ] Revisor consultado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `contestacao_empresa` (do advogado).
- `inicial_protocolada` (de wrappers).
- `analises_consumerista` (de skills de análise).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| `dr-claudio-core/calcular-prazo` | Sequential | 1 | Tempestividade |
| **`dr-claudio-core/construir-peticao`** | **Sequential (wrapper)** | **6** | Sempre |
| `dr-claudio-core/revisor-senior` | Sequential (via core) | 7 | Sempre |

### 5.3 Skills que chamam esta

- Wrappers de ação (Passo 8 — sugerem após contestação).
- Invocação direta.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Prazo vencido | 🚨 Alerta |
| Contestação genérica | Refuta item por item + pede má-fé |
| Tema vinculante contra | Distinguishing fático |

## 7. Exemplos reais

### Exemplo 1 — Réplica Ana × engano justificável da operadora

**Cenário:** Operadora alegou "engano justificável por falha técnica" (Exemplo 1 da defesa-empresa). Ana refuta.

**Saída final (trecho):**

```markdown
## III — DO MÉRITO

### III.1. Do alegado "engano justificável" — Afastamento

8. A Ré sustenta que houve "engano justificável" caracterizado por suposta falha sistêmica — para afastar a aplicação da repetição em dobro (EAREsp 676.608/RS — Corte Especial STJ).

9. **Não procede**. O entendimento consolidado pela Corte Especial do STJ no EAREsp 676.608/RS é claro:
   > "A repetição em dobro é cabível **sempre que o pagamento indevido tiver ocorrido**, independentemente da natureza do elemento volitivo do fornecedor."

10. A modulação **só afasta a dobrada em hipóteses excepcionais de erro material isolado**, demonstrado com **prova robusta**. A Ré:
   a) **Não comprovou tecnicamente** a "falha sistêmica" alegada — limitou-se a documento interno auto-produzido (Doc. 04 da contestação);
   b) **Não corrigiu o problema em tempo razoável** — manteve as cobranças por **8 meses consecutivos**;
   c) **Não atendeu às 3 reclamações** formais da Autora antes do ajuizamento (Docs. 05-07 da inicial).

11. A natureza **estrutural e recorrente** da cobrança afasta o caráter "isolado" exigido pela modulação — caracteriza, ao contrário, **falha sistêmica massiva** com presunção de má-fé pela inação (CDC art. 39).

### III.2. Da "composição" oferecida — Análise

12. A Ré ofereceu R$ 1.908,40 a título de "ressarcimento integral".

13. **A proposta não atende ao direito da Autora**, especialmente:
   a) Pleito de **repetição dobrada** = R$ 719,20 + correção + juros (não R$ 408,40);
   b) Pleito de **dano moral** = R$ 8.000,00 (não R$ 1.500,00);
   c) Manutenção das cobranças por 8 meses **caracteriza dolo eventual**, não falha pontual.

14. A Autora **rejeita a composição** e mantém os pleitos da inicial integralmente.

### III.3. Do dano moral — Refutação do "mero dissabor"

15. A Ré invoca a tese do mero dissabor (construção jurisprudencial consolidada do STJ — sem súmula específica) — mero aborrecimento não enseja dano moral.

16. **Não procede**. O caso da Autora **não é mero aborrecimento** — apresenta agravantes claros:
   a) **Cobrança recorrente** durante **8 meses consecutivos** (não evento isolado);
   b) **Telefonemas de cobrança intimidatórios** documentados (Docs. 05-08 — áudios);
   c) **3 reclamações formais ignoradas** antes do ajuizamento;
   d) **Reincidência demonstrada** da Ré em registros Anatel.

17. A jurisprudência consolidada do STJ distingue **mero dissabor** (1 cobrança equivocada com correção imediata) de **cobrança vexatória pós-reclamação** — situação que enseja dano moral configurado.

## IV — DOS PEDIDOS

a) Acolhimento integral dos pleitos da inicial;
b) Improcedência da composição oferecida pela Ré;
c) Reconhecimento da **má-fé processual** (CPC art. 80, II) — fundamentação descurada quanto à robustez do engano justificável;
d) Manutenção dos pleitos: repetição dobrada R$ 719,20 + dano moral R$ 8.000 + obrigação de não fazer.
```

### Exemplo 2 — Réplica Maria × negativa de cobertura

**Cenário:** Operadora Z contestou alegando "cláusula contratual exclui medicamento não-listado no rol ANS". Maria refuta.

**Saída final (trecho):**

```markdown
### III.1. Da alegada "cláusula contratual de exclusão" — Nulidade

8. A Ré sustenta que a cláusula 14.3 do contrato (exclusão de "tratamentos não-listados no rol ANS") justifica a negativa.

9. **Não procede**. A **Lei 14.454/2022** (que incluiu o §13 no art. 10 da Lei 9.656/98) firmou o **rol exemplificativo condicionado**: a cobertura de procedimento não-listado é devida quando há prescrição médica fundamentada + eficácia comprovada + ausência de alternativa terapêutica no rol. Registre-se que o EREsp 1.886.929 (Corte Especial STJ, 2022) havia firmado o rol em regra taxativo com mitigações — quadro superado pelo critério legal expresso da Lei 14.454/2022.

10. **No caso da Autora** os requisitos legais estão **demonstrados**:
   a) Prescrição médica fundamentada (Doc. 02 — laudo oncologista);
   b) Tratamentos rol já tentados sem sucesso (Doc. 03);
   c) Medicamento Y aprovado Anvisa + eficácia em literatura (Doc. 04);
   d) Não-experimental — uso clínico desde 2022.

11. Aplicada a Lei 14.454/2022, a cláusula 14.3 é **abusiva no caso concreto** (CDC art. 51, IV) — confronta direito fundamental à saúde + critério legal expresso.

### III.2. Do reajuste por faixa etária — Refutação

[refutação adicional sobre cláusula 18 — Tema 952]

### III.3. Da gravidade do quadro — Afastamento de "mero dissabor"

12. A Ré subsidiariamente requer modulação do dano moral invocando "mero dissabor" (tese jurisprudencial do STJ).

13. **Não procede**. **Negativa de cobertura em paciente oncológico** com **risco de progressão da doença** é a antítese de "mero aborrecimento". É **angústia documentável** + **risco à vida** = dano moral configurado **in re ipsa**.

14. Mantém-se o pleito de R$ 30.000,00 a título de dano moral.

## IV — DOS PEDIDOS

a) Aplicação da **Lei 14.454/2022 (art. 10 §13 da Lei 9.656/98) + EREsp 1.886.929** com determinação de cobertura integral;
b) Procedência da indenização por dano moral R$ 30.000;
c) Manutenção da multa diária de R$ 5.000 pra cumprimento da tutela.
```

## 8. Notas éticas e jurídicas

- **CPC art. 351:** prazo réplica.
- **CPC art. 435:** documento novo.
- **CPC art. 80:** má-fé.
- **CPC art. 927:** precedentes vinculantes.
- **Cara de IA:** confronto técnico direto.

---

## Recursos bundled
- `assets/modelos/replica-consumidor-base.md` (a popular).
- `references/argumentos-tipicos-empresa-consumidor.md` (a popular).
- `references/sumulas-stj-pro-consumidor-replica.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
