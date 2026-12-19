---
name: defesa-empresa-consumidor
description: "Contestação do fornecedor (polo passivo) em ação de consumo: inexistência de defeito, engano justificável (afasta a dobra do EAREsp 676.608/RS), Súmula 385 STJ (negativação preexistente), mero dissabor, ônus da prova, culpa exclusiva do consumidor ou de terceiro, modulação do dano moral, sobre construir-peticao. Use quando o advogado disser \"defesa da empresa\", \"contestar ação do consumidor\", \"somos réus numa ação de consumo\", \"contestação da operadora/loja/banco\". Não use no polo do consumidor (acao-indenizatoria-consumo e demais peças do consumidor), para réplica (replica-contestacao-consumidor) nem para recurso (recurso-consumidor)."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/construir-peticao
    - dr-claudio-core/revisor-senior
    - dr-claudio-core/calcular-prazo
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

# Defesa Empresa Consumerista (Wrapper)

> Polo passivo no consumidor é defesa de massa — escritórios contenciosos defendem bancos, telecoms, planos, e-coms. Esta skill estrutura contestação com tese empresarial pré-injetada.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Empresa foi reclamada em ação consumerista.
- Prazo de contestação ativo.

**NÃO use quando:**
- Polo ativo → wrappers do consumidor (genérico ou específicos).
- Réplica → [[replica-contestacao-consumidor]].

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil + inicial reclamante.
- [[calcular-prazo]].

### Passo 2 — Camada 1 (triagem)
- "Cola inicial."
- "Data audiência/citação."

### Passo 3 — Camada 2 (estratégico)
- "Pleitos contestados + tese defensiva por pleito."
- "Documentos da empresa disponíveis."
- "Preliminares (prescrição, ilegitimidade, incompetência, conexão)."

### Passo 4 — Camada 3 (tática) — Payload com tese pró-empresa

```yaml
payload_construir_peticao:
  tipo_peca: contestacao_consumidor
  area: consumidor
  preliminares:
    - prescricao_cdc_27 (5 anos)
    - prescricao_decadencia_cdc_26 (90 dias produto durável, 30 dias não-durável)
    - ilegitimidade_passiva (terceirizados, fornecedores indiretos)
    - incompetencia_juizo
    - inepcia_inicial
  merito:
    refutacao_por_pleito:
      - pleito: <descrição>
        argumento_principal: <descaracterização>
        sumula_aplicavel: <ex: 387, 385>
        documentos: <Docs.>
  teses_pro_empresa:
    - id: ausencia_defeito
      titulo: "Ausência de defeito do produto/serviço"
      norma_ancora: "CDC art. 12 §3º + 14 §3º"
      provas: <logs, registros, comunicações>
    - id: engano_justificavel
      titulo: "Engano justificável afasta repetição dobrada"
      norma_ancora: "CDC art. 42 §único — exceção"
      precedente: "EAREsp 676.608/RS (Corte Especial STJ) — modulação"
    - id: sumula_385
      titulo: "Preexistência de negativação legítima"
      sumula: "Súmula 385 STJ"
    - id: mero_dissabor
      titulo: "Mero dissabor não enseja dano moral"
      fundamento: "Tese do mero dissabor (construção jurisprudencial consolidada do STJ — sem súmula específica)"
    - id: culpa_exclusiva_consumidor
      titulo: "Culpa exclusiva do consumidor"
      norma_ancora: "CDC art. 14 §3º, II"
    - id: fato_de_terceiro
      titulo: "Fortuito externo afasta responsabilidade"
      norma_ancora: "CDC art. 14 §3º, II + Súmula 479 STJ a contrário"
  pedidos_de_improcedencia:
    - improcedencia_total
    - subsidiariamente: modular DM
    - apreciar conciliação
```

### Passo 5 — Camada 4 (riscos)
- 🚨 **Documentos defensivos ausentes** = defesa frágil.
- 🚨 **Prescrição mal-alegada** — verificar interrupções.
- ⚠️ **Falta impugnação específica** = revelia parcial (CPC 344).
- ⚠️ **Conta com EAREsp 676.608/RS a favor do consumidor** — engano justificável precisa de prova robusta.
- ⚠️ **Súmula 297 + 608 + 391** dificultam afastar CDC.
- 🚨 **JEC: ausência do preposto à audiência = revelia** (Lei 9.099 art. 20) — risco nº 1 da defesa de massa em Juizado.

### Passo 6 — Invocação do core
- `dr-claudio-core/construir-peticao` com payload.

### Passo 7 — Ajustes finais empresariais
- **Rol de testemunhas** (no JEC: até 3 — Lei 9.099 art. 34).
- **Pedido de perícia** quando aplicável.
- **Pedido de exibição** de documentos do consumidor.
- **Reconvenção** se há danos sofridos pela empresa — atenção: no JEC **não cabe reconvenção**; cabe **pedido contraposto** (Lei 9.099 art. 31).
- **Pedido de gratuidade contestada** quando há indícios.

### Passo 8 — Anti-IA pass (via core) + revisor + entrega.

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Inicial | T1 | Sim |
| 2 | Data citação | T1 | Sim |
| 3 | Pleitos contestados | T2 | Sim |
| 4 | Tese por pleito | T2 | Sim |
| 5 | Documentos | T2 | Sim |
| 6 | Preliminares | T2 | Recomendado |

## 4. Outputs

### Saída principal: Contestação consumerista

- **Formato:** markdown + .docx.
- **Origem:** `assets/modelos/contestacao-consumidor-base.md`.

**Critério:**
- [ ] Cada pleito enfrentado (sem revelia parcial).
- [ ] Preliminares argumentadas.
- [ ] Súmulas pró-empresa citadas.
- [ ] Documento por argumento.
- [ ] Anti-IA pass aplicado.
- [ ] Revisor consultado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `inicial_reclamante` (do advogado).
- `acervo_empresa` (do escritório).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| `dr-claudio-core/calcular-prazo` | Sequential | 1 | Tempestividade |
| **`dr-claudio-core/construir-peticao`** | **Sequential (wrapper)** | **6** | **Sempre** |
| `dr-claudio-core/revisor-senior` | Sequential (via core) | 8 | Sempre |

### 5.3 Skills que chamam esta

- Invocação direta após citação.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Prazo vencido | 🚨 Alerta crítico |
| Documentos ausentes | Avalia acordo |
| Pleito é procedente claramente | Pondera composição |

## 7. Exemplos reais

### Exemplo 1 — Defesa da operadora telecom (caso Ana, do lado da empresa)

**Cenário:** Operadora Y precisa contestar a ação da Ana (Exemplo 1 das demais skills). Cenário difícil — pleitos são robustos. Defesa busca **modular DM** + alegar **engano justificável parcial**.

**Saída final (trecho — mérito):**

```markdown
## III — DO MÉRITO

### III.1. Da alegada "cobrança indevida pós-cancelamento"

8. A Autora alega cancelamento em 15/06/2025 — protocolo nº ABC-1234.

9. A Ré **reconhece o protocolo** mas esclarece que houve **falha sistêmica no processamento**: o protocolo foi registrado mas a baixa do plano foi **interrompida em 14/06/2025** por falha técnica documentada (Doc. 04 — registro interno + Doc. 05 — comunicação ao SAC posterior).

10. Tal **falha técnica** não configura má-fé — trata-se de **engano justificável** demonstrado por documento, afastando a aplicação da repetição dobrada (CDC art. 42 §único — exceção reconhecida no EAREsp 676.608/RS, Corte Especial STJ).

11. A Ré **se prontifica** a:
   a) Reconhecer a inexigibilidade das parcelas pós-cancelamento;
   b) **Restituir simples** dos valores pagos: R$ 359,60 + atualização;
   c) Cessar todas as cobranças (já efetivado em 04/06/2026, Doc. 06).

### III.2. Da modulação do dano moral

12. **Não há dano moral configurado** — a situação descrita pela Autora caracteriza **mero dissabor cotidiano** decorrente de falha administrativa. A jurisprudência consolidada do STJ (construção jurisprudencial — sem súmula específica) é firme: mero aborrecimento do cotidiano, sem repercussão relevante na esfera de dignidade do consumidor, não enseja indenização por dano moral.

13. **Subsidiariamente**, caso o juízo entenda configurado dano moral, requer **modulação** ao mínimo da banda STJ — R$ 1.500-3.000 — em razão de:
   a) Cobrança decorrente de falha técnica, não de conduta dolosa;
   b) Cessação espontânea após receber a inicial;
   c) Restituição imediata oferecida.

### III.3. Da composição

14. A Ré **oferece composição** nos seguintes termos (CPC art. 334):
   - Restituição simples de R$ 359,60 + correção INPC + juros 0,5% a.m. = R$ 408,40;
   - **R$ 1.500,00** a título de "**ressarcimento integral**" por todos os pleitos;
   - Confirmação do cancelamento + manutenção da retirada de qualquer cobrança;
   - **Total: R$ 1.908,40** — pagamento em 5 dias após homologação.

15. Tal composição **encerra o litígio** com **quitação ampla, geral e irrestrita**.

## IV — DAS PROVAS

- Documental: Docs. 02-06 (já anexados).
- Testemunhal: até 2 testemunhas (CTI + supervisor SAC).

## V — PEDIDOS

a) Acolhimento da composição apresentada;

b) **Subsidiariamente**, no julgamento:
   1. Aplicação de **engano justificável** afastando repetição dobrada (CDC 42 §único + modulação do EAREsp 676.608/RS);
   2. Restituição **simples** + correção como pleito máximo;
   3. **Improcedência do dano moral** ou modulação ao mínimo da banda STJ;
   4. **Improcedência da multa cominatória** pra cessação (já cessada).

c) Em qualquer caso, condenação da Autora em honorários sucumbenciais proporcionais.
```

### Exemplo 2 — Defesa de e-com (não-entrega — Joana)

**Cenário:** E-com X precisa defender ação da Joana (Exemplo 2 de obrigação-fazer) — não-entrega de R$ 4.890. Defesa: alegar **fortuito externo** (transportadora parceira inadimplente) + propor restituição imediata pra encerrar litígio.

**Saída final (trecho):**

```markdown
## III — DO MÉRITO

### III.1. Da Realidade da Operação

8. A Ré reconhece a compra realizada pela Autora em 15/03/2026 — R$ 4.890,00 — produto modelo XY, pedido nº ... (Doc. 01).

9. **A Ré encaminhou o produto à transportadora T LTDA** em 22/03/2026 (Doc. 02 — comprovante de envio + nota fiscal de transporte).

10. **A transportadora T LTDA entrou em recuperação judicial em 04/2026** (Doc. 03 — publicação) — paralisou operações sem comunicação adequada aos contratantes (Doc. 04 — comunicação interna).

### III.2. Do Fortuito Externo Parcial

11. Caracterizada **falha de terceiro alheio ao processo de venda** — situação atípica que justifica análise temperada da responsabilidade da Ré.

12. **A Ré agiu prontamente assim que tomou ciência**:
   a) Em 25/04/2026 acionou seguro do envio (Doc. 05);
   b) Em 05/2026 iniciou processo de **localização do produto** em galpões da T LTDA (Doc. 06);
   c) **Sem sucesso até a presente data** — produto extraviado.

### III.3. Da Composição Imediata

13. A Ré, reconhecendo a frustração da Autora e a impossibilidade prática de entrega, **oferece composição completa**:

   a) **Restituição integral** de R$ 4.890,00 — pagamento imediato via PIX;
   b) **Correção monetária** INPC desde 15/03/2026;
   c) **Compensação adicional** de **R$ 2.000,00** a título de "ressarcimento extraordinário";
   d) **Total: ~R$ 7.250,00** — pagamento em 5 dias úteis após homologação;
   e) Quitação ampla, geral e irrestrita do litígio.

14. **A Ré observa** que tal proposta **excede** a obrigação puramente contratual + dano material (R$ 4.890 + R$ 600 alegado = R$ 5.490) — representa reconhecimento da frustração da Autora e compromisso reputacional da Ré.

## IV — DOS PEDIDOS

a) **Acolhimento da composição** (CPC art. 334);

b) **Subsidiariamente**:
   1. Procedência apenas do pleito de **restituição simples** + correção;
   2. **Improcedência do pleito de tutela** com astreintes (impossibilidade material de entrega — produto extraviado);
   3. **Modulação** do dano moral pra mínimo da banda STJ (R$ 2.000-3.000) em razão de:
      - Fortuito externo (transportadora);
      - Boa-fé da Ré (acionou seguros, tentou localização);
      - Oferta composiitva imediata após citação.

c) Condenação proporcional em sucumbência.
```

## 8. Notas éticas e jurídicas

- **CPC art. 344:** revelia parcial em pleito não-impugnado.
- **CPC art. 334:** audiência de conciliação.
- **CDC art. 14 §3º:** excludentes da responsabilidade.
- **CDC art. 42 §único + EAREsp 676.608/RS (Corte Especial STJ):** engano justificável modula dobrada.
- **Tese do mero dissabor:** construção jurisprudencial consolidada do STJ (sem súmula específica).
- **Lei 9.099 arts. 20, 31 e 34:** revelia por ausência do preposto, pedido contraposto e testemunhas no JEC.
- **Súmula 385 STJ:** preexistente legítima.
- **Cara de IA:** defesa empresarial é técnica + composição quando viável.

---

## Recursos bundled
- `assets/modelos/contestacao-consumidor-base.md` (a popular).
- `references/onus-prova-consumidor-pro-empresa.md` (a popular).
- `references/mero-dissabor-pro-empresa.md` (a popular).
- `references/sumula-385-stj-pro-empresa.md` (a popular).
- `references/engano-justificavel-earesp-676608.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
