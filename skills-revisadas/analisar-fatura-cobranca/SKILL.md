---
name: analisar-fatura-cobranca
description: "Analisa fatura ou cobrança de consumo (telecom, energia, água, cartão, plano de saúde, e-commerce): cobrança indevida, duplicada, após cancelamento, serviço não contratado, reajuste sem aviso, tarifa indevida, fraude bancária (Súmula 479 STJ), e decide entre restituição simples e em dobro (CDC art. 42 par. único; EAREsp 676.608/RS, que dispensa prova de má-fé para fatos após 30/03/2021, salvo engano justificável). Use quando o advogado disser \"cobrança que o cliente não reconhece\", \"fatura duplicada\", \"cobraram depois do cancelamento\", \"a conta de luz veio errada\". Não use para o contrato inteiro (analisar-contrato-consumo), para chegar ao valor final da causa (calcular-valores-consumo) nem para perícia ou laudo de cartão, cheque especial ou empréstimo (pericia-cartao-credito, pericia-conta-garantida, pericia-emprestimo-financiamento)."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/analisar-documentos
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

# Analisar Fatura/Cobrança Consumerista

> Cobrança indevida é o pão-com-manteiga do consumerista. A pergunta-chave: **cabe repetição dobrada (CDC 42 §único)** ou só restituição simples? Esta skill decide com método.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Cliente recebeu cobrança que não reconhece.
- Fatura duplicada/repetida.
- Cobrança após cancelamento.
- Serviço não-contratado.
- Reajuste sem aviso prévio.

**NÃO use quando:**
- Análise contratual integral → [[analisar-contrato-consumo]].
- Inscrição indevida em SPC/Serasa → se instalado, use `dr-claudio-consumidor-bancario/inscricao-indevida-spc` (satélite futuro); senão, prossiga com esta skill + [[acao-indenizatoria-consumo]] em modo genérico.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil + faturas anexadas.

### Passo 2 — Camada 1 (triagem)
- "Setor (telecom/energia/água/cartão/saúde/e-com/outro)?"
- "Cobrança: **fatura indevida** / **duplicada** / **valor superior** / **serviço não-contratado** / **mantida após cancelamento**?"
- "Cliente **pagou** ou só recebeu cobrança?"

### Passo 3 — Camada 2 (estratégico)
- "Valor cobrado x valor devido (se há contratação base)?"
- "Período da cobrança indevida (única ou repetida)?"
- "Cliente tentou resolver com fornecedor? Há protocolo?"
- "Há prova documental (faturas, contratos, mensagens)?"

### Passo 4 — Camada 3 (tática) — Cálculo restituição

#### 4.1. Decidir entre simples × dobrada (EAREsp 676.608/RS — Corte Especial STJ)

**EAREsp 676.608/RS (Corte Especial STJ, 2021) — tese:**

> "A repetição em dobro, prevista no art. 42, parágrafo único, do CDC, é cabível **sempre que o pagamento indevido tiver ocorrido**, **independentemente da natureza do elemento volitivo do fornecedor** (dolo ou culpa)."

> Modulação: tese aplicável a fatos posteriores a 30/03/2021 (data da publicação).

**Resumo prático:**
- Fatos posteriores a 30/03/2021 → **dobrada** quase sempre (só não cabe se **engano justificável** demonstrado pelo fornecedor — ônus dele).
- Fatos anteriores → analisar má-fé (regime antigo — Súmula 159 STJ).

**Engano justificável** (exceção que afasta dobrada):
- Erro material isolado de sistema com correção imediata.
- Cobrança em duplicidade por erro de bancos em data idêntica.

#### 4.2. Cálculo

| Componente | Cálculo |
|------------|---------|
| Valor cobrado indevidamente | R$ X |
| **Se pagou**: repetição (simples ou dobrada) | R$ X × 1 ou × 2 |
| Correção monetária | INPC/IPCA desde pagamento |
| Juros de mora (1% a.m. — CC art. 406; fatos pós-ago/2024: taxa legal da Lei 14.905/2024) | desde citação ou desde pagamento (se má-fé) |
| **Dano moral** se aplicável | parâmetros STJ (vide adiante) |

#### 4.3. Dano moral por tipo de cobrança

| Tipo | Parâmetro STJ |
|------|---------------|
| Cobrança vexatória (insulto, telefonemas excessivos, exposição) | R$ 5.000-15.000 |
| Cobrança simples indevida sem repercussão | Mero dissabor (não cabe — construção jurisprudencial consolidada do STJ, sem súmula específica) |
| Cobrança recorrente após reclamação formalizada | R$ 3.000-10.000 |
| Negativação indevida em SPC/Serasa (handoff bancário) | R$ 5.000-20.000 |
| Corte indevido de serviço essencial (luz, água, telefone) | R$ 8.000-20.000 |

### Passo 5 — Camada 4 (riscos)
- 🚨 **Prescrição** — CDC art. 27 (5 anos). Pra cobrança vencida há +5 anos: pleito limitado.
- ⚠️ **Inscrição já cancelada** — pleito de dano moral fica enfraquecido (mas não inviabiliza).
- ⚠️ **Súmula 385 STJ** (negativação preexistente legítima) — afeta dano moral em alguns cenários.
- ⚠️ **Engano justificável demonstrado** — afasta dobrada (cobrança 1× com correção apenas).
- ⚠️ **Cliente pagou e usou serviço** — cuidado com enriquecimento sem causa do consumidor.

### Passo 6 — Entrega
- Relatório de cobrança indevida.
- Cálculo de restituição (simples ou dobrada).
- Recomendação:
  - "Resolver no Procon? (chama [[reclamacao-administrativa]])"
  - "Ajuizar JEC? (chama [[acao-juizado-especial]])"
  - "Ajuizar Justiça Comum se valor > 40 SM?"

### Passo 7 — Anti-IA pass interno
- "Vislumbra-se possível cobrança indevida com sugestão de devolução" → "Cobrança indevida confirmada: R$ 1.247 sem fundamento contratual. Restituição em dobro: R$ 2.494."

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Faturas | T0 | Sim |
| 2 | Setor | T1 | Sim |
| 3 | Tipo cobrança | T1 | Sim |
| 4 | Pagou? | T1 | Sim |
| 5 | Valor + período | T2 | Sim |
| 6 | Provas documentais | T2 | Sim |
| 7 | Protocolo reclamação | T2 | Recomendado |

## 4. Outputs

### Saída principal: Relatório de cobrança indevida

- **Formato:** markdown + tabela.
- **Estrutura:**
  1. Identificação (cliente, fornecedor, contrato base).
  2. Descrição da cobrança indevida.
  3. Análise de engano justificável (EAREsp 676.608/RS).
  4. **Cálculo de restituição** (simples × dobrada).
  5. Dano moral aplicável.
  6. Recomendação de via.

**Critério:**
- [ ] Decisão simples × dobrada justificada.
- [ ] Cálculo numérico.
- [ ] EAREsp 676.608/RS aplicado (com data).
- [ ] Anti-IA pass aplicado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `faturas_pdf` (do advogado).
- `contrato_base` (de [[analisar-contrato-consumo]] — se há).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| `dr-claudio-core/analisar-documentos` | Sequential (cond.) | 4 | Pra extração se PDF mal escaneado |

### 5.3 Skills que chamam esta

- [[viabilidade-acao-consumidor]] (sub-fluxo).
- [[acao-indenizatoria-consumo]] (Passo 1 — carrega análise).
- [[acao-juizado-especial]] (idem).
- [[reclamacao-administrativa]] (idem).
- Invocação direta.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Cliente não pagou | Só pleito de declaratória de inexigibilidade — sem repetição. |
| Cobrança >5 anos | Avisa prescrição CDC 27 |
| Engano justificável robusto | Restituição simples + correção |
| Súmula 385 incidente | Modula dano moral |
| Inscrição já cancelada | Quantifica dano moral menor |

## 7. Exemplos reais

### Exemplo 1 — Telecom cobrou plano cancelado por 8 meses

**Cenário:** Cliente Ana cancelou plano de telefone em 06/2025 (protocolo + e-mail confirmando). Operadora continuou cobrando faturas mensais — R$ 89,90 × 8 meses = R$ 719,20. Ana **pagou** as 4 primeiras (acreditando ser pendência). Depois descobriu. Agora quer restituição + dano moral.

**Saída final (trecho):**

```markdown
# Relatório de Cobrança Indevida — Ana Souza × Operadora Y

## Cobrança Identificada

**Plano cancelado:** Telefonia Y em **15/06/2025** (Doc. 02 — protocolo + Doc. 03 — confirmação).
**Cobranças posteriores ao cancelamento:**

| Mês | Valor | Status |
|-----|-------|--------|
| Jul/25 | R$ 89,90 | Paga (Doc. 04) |
| Ago/25 | R$ 89,90 | Paga (Doc. 04) |
| Set/25 | R$ 89,90 | Paga (Doc. 04) |
| Out/25 | R$ 89,90 | Paga (Doc. 04) |
| Nov/25 | R$ 89,90 | Não-paga |
| Dez/25 | R$ 89,90 | Não-paga |
| Jan/26 | R$ 89,90 | Não-paga |
| Fev/26 | R$ 89,90 | Não-paga |
| **Total cobrado** | **R$ 719,20** | |
| **Total pago** | **R$ 359,60** | |
| **A cobrar** | **R$ 359,60** | |

## Análise de Engano Justificável (EAREsp 676.608/RS)

❌ **Não há engano justificável** — operadora foi notificada com protocolo formal de cancelamento (Doc. 02). Continuação da cobrança por 8 meses indica **falha sistêmica**, não erro isolado. Fato posterior a 30/03/2021.

✅ **Aplica repetição dobrada (CDC art. 42 §único + EAREsp 676.608/RS, Corte Especial STJ).**

## Cálculo de Restituição

| Item | Valor |
|------|-------|
| Repetição dobrada das parcelas pagas (R$ 359,60 × 2) | **R$ 719,20** |
| Declaratória de inexigibilidade das parcelas não-pagas | (R$ 359,60 não a pagar) |
| Correção monetária INPC desde os pagamentos | a apurar |
| Juros desde os pagamentos (má-fé presumida — fatos pós-ago/2024: taxa legal da Lei 14.905/2024) | a apurar |
| **Dano moral** (cobrança recorrente após reclamação formalizada — parâmetro STJ R$ 5-10k) | **R$ 6.000** |
| **Total estimado** | **~R$ 9.200 (ver memorial de [[calcular-valores-consumo]])** |

## Recomendação de Via

1. **Notificação extrajudicial** — prazo 10 dias úteis pra acordo.
2. **Reclamação administrativa simultânea** no consumidor.gov.br (Anatel responde em ~10 dias).
3. **Se sem resposta**, ajuizar **JEC** (valor < 40 SM → competência JEC, pode dispensar advogado se < 20 SM).
4. Pleitos: repetição dobrada + declaratória inexigibilidade + dano moral + multa diária pra paralisar cobrança.
```

### Exemplo 2 — Cartão de crédito com lançamento que cliente não reconhece

**Cenário:** Pedro recebeu fatura de cartão com lançamento de R$ 2.480 em compra que não fez (em estabelecimento desconhecido). Contestou junto ao banco, banco recusou estorno alegando "compra com chip e senha". Pedro insiste — não foi ele. Quer ressarcimento.

**Saída final (trecho):**

```markdown
# Relatório — Pedro Lima × Banco X (Cartão Cl)

## Lançamento Contestado

**Compra:** R$ 2.480 em "ESTAB DESCONHECIDO LTDA" em 04/06/2026.
**Fatura:** vencimento 10/07/2026.
**Status:** Pedro **não pagou** + contestou via canal do banco (protocolo nº ... — Doc. 02).
**Posição do banco:** "Compra com chip e senha — sem estorno." (Doc. 03 — resposta).

## Análise

### Ônus probatório (CDC 6º, VIII + Súmula 479 STJ)

A **Súmula 479 STJ** é categórica:
> "As instituições financeiras respondem objetivamente pelos danos gerados por fortuito interno relativo a fraudes e delitos praticados por terceiros no âmbito de operações bancárias."

E o **CDC art. 14** estabelece responsabilidade **objetiva** do fornecedor por defeito do serviço.

**Aplicado ao caso:**
- Banco alega "chip e senha" — mas a alegação por si não exclui fraude (clonagem, vazamento de senha, captura);
- **Ônus probatório é do banco** demonstrar segurança real da transação;
- Sistema do banco deve ter **mecanismo antifraude** — falha do sistema = defeito do serviço (responsabilidade objetiva).

### Decisão simples × dobrada

⚠️ **Pedro não pagou** — então **não cabe repetição** (não houve pagamento indevido). O pleito é **declaratório de inexigibilidade** + dano material (em caso de débito já lançado em SPC futuro) + **dano moral pelas tentativas de cobrança após contestação**.

## Pleitos

| Pleito | Fundamento |
|--------|------------|
| Declaratória de inexigibilidade da compra de R$ 2.480 | CDC art. 14 + Súmula 479 STJ |
| Obrigação de **não fazer** — abstenção de inscrição SPC/Serasa | Tutela específica CPC 497 |
| Tutela de urgência (alta probabilidade de negativação imediata) | CPC 300 |
| Dano moral — R$ 5.000-8.000 (estresse + risco de negativação) | STJ |

## Recomendação

1. **Notificação extrajudicial** + reclamação Bacen — prazo 10 dias.
2. **Se sem resposta em 5 dias**, ajuizar **obrigação de fazer + declaratória + dano moral** (chama [[acao-obrigacao-fazer]]).
3. **Tutela de urgência** pra impedir negativação enquanto pendente o processo.
4. Valor da causa: R$ 2.480 + R$ 8.000 (DM) = R$ 10.480 → **JEC** (até 40 SM = ~R$ 60k).
```

## 8. Notas éticas e jurídicas

- **CDC art. 42 §único:** repetição em dobro.
- **EAREsp 676.608/RS (Corte Especial STJ):** modulação 30/03/2021 — má-fé presumida pós-data.
- **Súmula 159 STJ:** regime antigo de má-fé (pré-EAREsp 676.608/RS).
- **Tese do mero dissabor:** construção jurisprudencial consolidada do STJ (sem súmula específica) — não cabe dano moral.
- **Súmula 479 STJ:** banco responde objetivamente por fraude.
- **CDC art. 27:** prescrição quinquenal.
- **CDC art. 6º, VIII:** inversão ônus.
- **LGPD:** dados financeiros sensíveis.
- **Cara de IA:** análise factual + numérica.

---

## Recursos bundled
- `assets/modelos/relatorio-cobranca-indevida-base.md` (a popular).
- `assets/modelos/notificacao-cobranca-base.md` (a popular).
- `references/repeticao-dobrada-earesp-676608.md` (a popular).
- `references/sumula-479-stj-fraude-bancaria.md` (a popular).
- `references/parametros-dano-moral-cobranca.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
