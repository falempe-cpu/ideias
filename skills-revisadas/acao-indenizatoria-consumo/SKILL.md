---
name: acao-indenizatoria-consumo
description: "Petição inicial consumerista na Justiça Comum com pedidos cumulados: declaração de inexigibilidade, repetição do indébito em dobro (CDC art. 42 par. único; EAREsp 676.608/RS para fatos após 30/03/2021), dano material, dano moral e tutela. Aplica a tese de consumo (inversão do ônus, CDC art. 6º VIII; foro do consumidor; súmulas do STJ) e usa construir-peticao como motor e revisor-senior no fim. É a peça-âncora do polo do consumidor. Use quando o advogado disser \"ação indenizatória de consumo\", \"inicial contra a operadora/loja/banco\", \"ação por cobrança indevida\", \"ajuizar pelo consumidor\". Não use quando o pedido central for obrigar a empresa a fazer ou parar algo (acao-obrigacao-fazer), quando a ação for no Juizado Especial (acao-juizado-especial), para defender a empresa (defesa-empresa-consumidor) nem antes de decidir a via (viabilidade-acao-consumidor)."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/construir-peticao
    - dr-claudio-core/revisor-senior
    - dr-claudio-consumidor-core/analisar-contrato-consumo
    - dr-claudio-consumidor-core/analisar-fatura-cobranca
    - dr-claudio-consumidor-core/calcular-valores-consumo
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

# Ação Indenizatória Consumerista (Wrapper-Âncora)

> Skill âncora do nicho consumidor. Cobre indenizatórias genéricas que não cabem em wrappers específicos (revisional bancária, negativa cobertura saúde). Wrapper sobre construir-peticao com tese consumerista padrão pré-injetada.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Caso indenizatório consumerista geral (telecom, aéreo, e-com, varejo, energia).
- Pleitos cumulativos (declaratória + repetição + dano material + dano moral).
- Valor da causa permite Justiça Comum ou JEC adaptável.

**NÃO use quando:**
- Pleito principal é obrigação de fazer → [[acao-obrigacao-fazer]].
- Especialização JEC necessária → [[acao-juizado-especial]].
- Defesa empresa → [[defesa-empresa-consumidor]].
- Sub-nicho específico (satélites — plugins futuros):
  - Bancário/revisional → se instalado, use `dr-claudio-consumidor-bancario/acao-revisional-bancaria`; senão, prossiga com esta skill em modo genérico.
  - Saúde/cobertura → se instalado, use `dr-claudio-consumidor-saude/acao-negativa-cobertura`; senão, prossiga com esta skill em modo genérico (ou [[acao-obrigacao-fazer]] se o pleito central for cobertura).

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Carrega perfil + análises prévias:
  - Análise de contrato (de [[analisar-contrato-consumo]]).
  - Análise de fatura (de [[analisar-fatura-cobranca]]).
  - Dossiê probatório (de [[extrair-provas-digitais]]).
  - Memorial de cálculo (de [[calcular-valores-consumo]]).
- Fallback configurar-escritorio.

### Passo 2 — Camada 1 (triagem)
- "Confirma os pleitos consolidados? (declaratória + repetição + DM)"
- "Vara cível ou JEC?"

### Passo 3 — Camada 2 (estratégico)
- "Tutela de urgência (cessar cobrança, impedir negativação)?"
- "Cliente requer gratuidade?"
- "Foro: domicílio consumidor (CDC art. 101, I) ou outro?"

### Passo 4 — Camada 3 (tática) — Payload pro core

Wrapper monta payload com tese consumerista:

```yaml
payload_construir_peticao:
  tipo_peca: acao_indenizatoria_consumo
  area: consumidor
  partes:
    autor: <consumidor com qualificação completa>
    reu: <fornecedor + CNPJ + endereço>
  fatos_estruturados: <narrativa cronológica via extrair-fatos do core>
  pedidos:
    principais:
      - declaratoria_inexigibilidade: <valor>
      - repeticao_dobrada: <valor — EAREsp 676.608/RS>
      - dano_material: <valor>
      - dano_moral: <valor — banda STJ>
      - tutela_urgencia: <quando aplicável>
    multa_cominatoria: <quando há obrigação>
    gratuidade: <quando solicitada>
  fundamentacao_pre_injetada:
    teses_consumeristas:
      - id: aplicabilidade_cdc
        titulo: "Aplicabilidade do CDC"
        norma_ancora: "CDC art. 2º + 3º"
        sumula: "Súmula 297 STJ (banco) ou 608 STJ (saúde, salvo autogestão) ou específica"
        aplicacao_caso: <descrição>
      - id: inversao_onus
        titulo: "Inversão do ônus probatório"
        norma_ancora: "CDC art. 6º, VIII"
        aplicacao_caso: <hipossuficiência demonstrada>
      - id: responsabilidade_objetiva
        titulo: "Responsabilidade objetiva do fornecedor"
        norma_ancora: "CDC art. 14"
        aplicacao_caso: <descrição>
      - id: repeticao_dobrada_earesp_676608
        titulo: "Repetição em dobro (EAREsp 676.608/RS — Corte Especial STJ)"
        norma_ancora: "CDC art. 42 §único"
        precedente: "EAREsp 676.608/RS (Corte Especial STJ)"
        aplicacao_caso: <fato pós-30/03/2021 + sem engano justificável>
      - id: dano_moral_parametrizado
        titulo: "Dano moral conforme parâmetro STJ"
        sumula_relevante: <específica por sub-nicho>
        aplicacao_caso: <calibragem fina>
  valor_causa: <do memorial de cálculo>
  juizo_competente: "<comarca do domicílio do consumidor — CDC art. 101, I>"
  documentos_anexos: <dossiê de extrair-provas-digitais>
```

### Passo 5 — Camada 4 (riscos consumerista-específicos)
- 🚨 **Prescrição CDC 27** vencida (5 anos).
- 🚨 **PJ disfarçado de consumidor** — teoria finalista mitigada (jurisprudência consolidada STJ).
- ⚠️ **Tese do mero dissabor** (construção jurisprudencial consolidada do STJ — sem súmula específica) — pleito de DM por mero dissabor.
- ⚠️ **Súmula 385 STJ** — DM negativação com preexistente.
- ⚠️ **Sucumbência recíproca** se super-pedir pedidos líquidos (repetição/dano material — CPC art. 86). Pra dano moral, a **Súmula 326 STJ** afasta o risco: condenação em valor inferior ao pedido NÃO gera sucumbência recíproca.
- ⚠️ **Foro de eleição abusivo** afastado (CDC art. 51, IV + CPC art. 63 §3º).

### Passo 6 — Invocação do core
- `dr-claudio-core/construir-peticao` com payload.
- Core: camadas + anti-IA + revisor.

### Passo 7 — Ajustes finais consumerista-específicos
- **Pedido de gratuidade da justiça** (CF 5º LXXIV + CPC 98).
- **Inversão do ônus probatório** explícita (CDC 6º VIII).
- **Pedido de exibição de documentos** (CPC 396) pra forçar fornecedor a apresentar contrato + log.
- **Pedido de produção de prova testemunhal/pericial** quando aplicável.
- **Inscrição em órgão regulador** simultânea (registro).

### Passo 8 — Entrega
- Petição inicial pronta + dossiê probatório.
- Memorial de cálculo anexo.
- Próximos passos:
  - Protocolo via PJe.
  - Acompanhamento de tutela (se há).

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Análises prévias | T0 | Sim |
| 2 | Pleitos confirmados | T1 | Sim |
| 3 | JEC × Comum | T1 | Sim |
| 4 | Tutela | T2 | Opcional |
| 5 | Gratuidade | T2 | Recomendado |
| 6 | Foro | T2 | Recomendado |

## 4. Outputs

### Saída principal: Petição indenizatória consumerista

- **Formato:** markdown + .docx.
- **Origem:** `assets/modelos/acao-indenizatoria-consumo-base.md`.
- **Estrutura:** endereçamento + partes + síntese + fatos + direito (Súmulas STJ aplicáveis) + pedidos + valor da causa + provas.

**Critério:**
- [ ] CDC aplicabilidade fundamentada.
- [ ] Súmulas STJ específicas citadas.
- [ ] EAREsp 676.608/RS invocado quando repetição dobrada.
- [ ] Inversão ônus pleiteada.
- [ ] Gratuidade quando aplicável.
- [ ] Anti-IA pass aplicado.
- [ ] Revisor-senior consultado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `analise_contrato` (de [[analisar-contrato-consumo]]).
- `analise_fatura` (de [[analisar-fatura-cobranca]]).
- `dossie_provas` (de [[extrair-provas-digitais]]).
- `memorial_calculo` (de [[calcular-valores-consumo]]).
- `diagnostico_via` (de [[viabilidade-acao-consumidor]]).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| [[analisar-contrato-consumo]] | Fallback (cond.) | 1 | Se análise contratual ausente |
| [[analisar-fatura-cobranca]] | Fallback (cond.) | 1 | Se análise fatura ausente |
| [[calcular-valores-consumo]] | Sequential | 1 | Pra memorial |
| [[extrair-provas-digitais]] | Sequential | 1 | Pra dossiê |
| **`dr-claudio-core/construir-peticao`** | **Sequential (núcleo do wrapper)** | **6** | **Sempre** |
| `dr-claudio-core/revisor-senior` | Sequential (via core) | 6 | Sempre |

### 5.3 Skills que chamam esta

- [[viabilidade-acao-consumidor]] (Passo final — quando via é judicial).
- Invocação direta.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Análises ausentes | Fallback obrigatório (roda análises antes) |
| Prescrição vencida | 🚨 Inviável |
| Pleito > 40 SM + cliente quer JEC | Aponta limitação + sugere [[acao-juizado-especial]] |
| Sub-nicho específico identificado | Sugere wrapper especializado (-bancario / -saude) |

## 7. Exemplos reais

### Exemplo 1 — Ação consolidada Ana (telecom — recorrente)

**Cenário:** Ana — pleitos consolidados pós-falha do consumidor.gov.br. Valor R$ 9.193 → JEC.

**Saída final (trecho — pedidos):**

```markdown
DOS PEDIDOS

Diante de todo o exposto, requer a Autora:

a) **A concessão da gratuidade da justiça** (CF art. 5º LXXIV + CPC art. 98), tendo em vista a hipossuficiência econômica declarada (declaração em anexo);

b) **A inversão do ônus probatório** em favor da Autora (CDC art. 6º, VIII), tendo em vista a hipossuficiência técnica + verossimilhança das alegações (provas robustas em anexo);

c) **A DECLARAÇÃO DE INEXIGIBILIDADE** das faturas referentes ao período posterior ao cancelamento (15/06/2025), no valor total de R$ 359,60;

d) **A CONDENAÇÃO da Ré ao pagamento, em dobro, dos valores indevidamente pagos pela Autora** entre julho e outubro de 2025, no valor de R$ 719,20 — devidamente atualizados desde os pagamentos + juros de mora (fatos pós-ago/2024: taxa legal da Lei 14.905/2024; anteriores: 1% a.m. — CC art. 406) (CDC art. 42 §único + EAREsp 676.608/RS, Corte Especial STJ — fatos posteriores a 30/03/2021 e sem engano justificável demonstrado pela Ré, sendo presumida a má-fé);

e) **A CONDENAÇÃO da Ré ao pagamento de INDENIZAÇÃO POR DANOS MORAIS** no valor de **R$ 8.000,00** (oito mil reais), considerando: (i) cobrança recorrente por 8 meses; (ii) telefonemas de cobrança após reclamações formalizadas; (iii) reincidência da Ré documentada em registros Anatel — parâmetro consolidado pelo STJ em casos similares de cobrança vexatória pós-reclamação;

f) **A OBRIGAÇÃO DE NÃO FAZER** consistente em **cessar imediatamente** qualquer cobrança da Autora, com **multa diária de R$ 500,00** em caso de descumprimento (CPC art. 537);

g) **A EXIBIÇÃO** pela Ré dos registros de atendimento da Autora, especialmente o protocolo nº ABC-1234 (15/06/2025) e suas tratativas internas (CPC art. 396);

h) A condenação da Ré em **honorários sucumbenciais** de 20% sobre o valor da condenação (CPC art. 85);

i) A produção de **todas as provas em direito admitidas**, especialmente:
   1. Documental (já anexa);
   2. Pericial em sistema da Ré (se contestada a configuração do cancelamento);
   3. Testemunhal (rol em anexo).

Dá-se à causa o valor de **R$ 9.193,48** (nove mil cento e noventa e três reais e quarenta e oito centavos), conforme memorial em anexo (Doc. 19).

São Paulo, 09/06/2026.
[Assinatura, OAB]
```

### Exemplo 2 — Ação contra concessionária de energia (corte indevido)

**Cenário:** Cliente Roberto, idoso (72 anos), teve energia cortada após erro de leitura. Ficou 4 dias sem luz. Casa tinha medicamentos refrigerados.

**Saída final (trecho — direito):**

```markdown
DO DIREITO

### Da Responsabilidade Objetiva do Fornecedor

7. A relação entre o Autor e a Concessionária Ré é tipicamente **consumerista** (CDC art. 2º + 3º + Súmula 391 STJ — CDC aplica a concessionária de serviço público), aplicando-se integralmente a responsabilidade objetiva do art. 14 do CDC.

### Do Corte Indevido — Súmula 412 STJ e Diretrizes ANEEL

8. A Concessionária procedeu ao corte de energia em 14/05/2026, alegando débito de R$ 1.847,90 referente a "consumo apurado em medição extraordinária". Tal medição **foi feita unilateralmente**, sem notificação prévia e sem oportunidade de contestação pelo consumidor (Doc. 02 — fatura).

9. A jurisprudência do STJ, consolidada na **Súmula 412**, é cristalina:
   > "É inadmissível a interrupção do fornecimento de energia elétrica por débitos pretéritos do consumidor; o corte só é admissível para débitos atuais e em estrita observância do procedimento estabelecido em normas administrativas."

### Da Vulnerabilidade Agravada — Consumidor Idoso

10. O Autor tem **72 anos**, é diabético insulinodependente (CID E10) e mantém em sua residência medicamentos sob refrigeração (insulina — Docs. 03-04 — receituários + atestado endocrinologista).

11. A vulnerabilidade do **idoso consumidor** é agravada pela **Lei 10.741/2003 — Estatuto do Idoso** (art. 3º + 96, II), exigindo proteção especial nas relações de consumo.

12. **A interrupção do serviço essencial** (energia elétrica), em residência de idoso com necessidades médicas refrigeradas, configura **dano moral in re ipsa** — independe de prova específica de sofrimento, presumindo-se a lesão à dignidade da pessoa humana.

### Do Dano Moral

13. Conforme parâmetro consolidado pelo STJ, **corte indevido de serviço essencial a consumidor vulnerável** enseja dano moral entre R$ 5.000 e R$ 15.000 — calibrável pela banda alta em razão dos agravantes do caso concreto (vulnerabilidade do idoso, risco médico real, duração de 4 dias).

DOS PEDIDOS

a) Gratuidade da justiça (idoso, aposentado);
b) Inversão do ônus probatório (CDC 6º, VIII);
c) **DECLARAÇÃO DE INEXIGIBILIDADE** do débito de R$ 1.847,90;
d) **CONDENAÇÃO** ao pagamento de **dano material** de **R$ 480,00** (perda de medicamentos refrigerados — receitas de reposição em anexo);
e) **CONDENAÇÃO** ao pagamento de **dano moral** de **R$ 12.000,00** (banda alta STJ — corte indevido + idoso + risco médico);
f) **MULTA DIÁRIA** de R$ 1.000,00 em caso de nova interrupção indevida;
g) Honorários sucumbenciais (CPC 85).
```

## 8. Notas éticas e jurídicas

- **Wrapper sobre core:** notas éticas do `construir-peticao` se aplicam (Prov. 205, LGPD, sigilo).
- **CDC art. 101, I:** foro do domicílio do consumidor.
- **CDC art. 6º, VIII:** inversão do ônus.
- **EAREsp 676.608/RS (Corte Especial STJ):** repetição dobrada pós-30/03/2021.
- **Súmula 297 STJ:** banco e CDC.
- **Súmula 391 STJ:** concessionária pública e CDC.
- **Súmula 608 STJ:** CDC aplica a plano de saúde, salvo autogestão.
- **Súmula 412 STJ:** corte indevido.
- **CPC art. 86:** sucumbência recíproca (pedidos líquidos).
- **Súmula 326 STJ:** condenação de DM inferior ao pedido não gera sucumbência recíproca.
- **Lei 14.905/2024:** desde ago/2024, juros legais = Selic deduzida do IPCA (CC art. 406, nova redação).
- **Cara de IA:** peça consumerista é direta, factual.

---

## Recursos bundled
- `assets/modelos/acao-indenizatoria-consumo-base.md` (a popular).
- `references/cdc-art-6-VIII-inversao-onus.md` (a popular).
- `references/repeticao-dobrada-earesp-676608.md` (a popular).
- `references/foro-cdc-101-I.md` (a popular).
- `references/sumulas-stj-consumidor-vinculantes.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
