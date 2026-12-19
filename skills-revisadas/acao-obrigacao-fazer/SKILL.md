---
name: acao-obrigacao-fazer
description: "Petição inicial de consumo cujo pedido central é obrigar o fornecedor a fazer ou deixar de fazer algo: entregar produto, restabelecer serviço, religar luz, água ou telefone, devolver bem, excluir negativação indevida, abster-se de cobrança, com tutela específica (CPC art. 497), tutela de urgência e multa diária (CPC art. 537), sobre construir-peticao. Use quando o advogado disser \"obrigar a empresa a\", \"ação para restabelecer o serviço\", \"tirar o nome do SPC/Serasa\", \"ação para entregar o produto\", \"liminar para religar\". Não use quando o pedido central for indenização, mesmo com obrigação de fazer acessória (acao-indenizatoria-consumo), nem no Juizado Especial (acao-juizado-especial)."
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

# Ação de Obrigação de Fazer Consumerista (Wrapper)

> Quando o cliente precisa que algo aconteça (entrega, religação, exclusão de cadastro) — não só dinheiro. Wrapper com foco em tutela específica CPC 497 + astreintes proporcionais.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Pleito principal é **obrigação positiva ou negativa** (fazer ou não-fazer).
- Restabelecimento de serviço.
- Entrega de produto contratado.
- Exclusão de inscrição indevida.
- Religação de luz, água, telefonia.
- Devolução de bem indevidamente retido.

**NÃO use quando:**
- Pleito principal é indenizatório → [[acao-indenizatoria-consumo]].
- Bancário específico (revisional, SPC) → se instalado, use o satélite futuro `dr-claudio-consumidor-bancario`; senão, prossiga com esta skill em modo genérico.
- Saúde (negativa cobertura) → se instalado, use `dr-claudio-consumidor-saude/acao-negativa-cobertura` (plugin futuro); senão, prossiga com esta skill genérica.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Carrega contexto (análises, dossiê).
- Fallback configurar-escritorio.

### Passo 2 — Camada 1 (triagem)
- "Obrigação: **fazer** (positiva) ou **não-fazer** (negativa)?"
- "Tutela de urgência?"

### Passo 3 — Camada 2 (estratégico)
- "Que ato concreto exige?"
- "Há **prazo** específico (urgência da obrigação)?"
- "Multa cominatória sugerida (proporcional ao valor + capacidade do réu)?"
- "Há **dano material/moral acessório**?"

### Passo 4 — Camada 3 (tática) — Payload pro core

Wrapper monta payload focado em tutela específica:

```yaml
payload_construir_peticao:
  tipo_peca: acao_obrigacao_fazer_consumidor
  area: consumidor
  partes: <consumidor + fornecedor>
  obrigacao:
    natureza: fazer|nao_fazer
    descricao_concreta: <ato específico — "religar conta nº ..." / "cancelar inscrição em ...">
    prazo: <horas, dias>
    pena_descumprimento: <multa diária>
  pedidos:
    tutela_urgencia: <quando aplicável>
    obrigacao_principal: <descrita acima>
    multa_cominatoria: <astreintes — CPC 537>
    perdas_e_danos: <subsidiária se obrigação se tornar impossível>
    dano_moral_acessorio: <se há>
  fundamentacao_pre_injetada:
    teses_consumeristas:
      - id: tutela_especifica_cpc_497
        titulo: "Tutela específica para obrigação de fazer/não-fazer"
        norma_ancora: "CPC art. 497"
      - id: inversao_onus
        titulo: "Inversão do ônus probatório"
        norma_ancora: "CDC art. 6º, VIII"
      - id: aplicabilidade_cdc
        titulo: "Aplicabilidade do CDC"
        sumula: <Súmula específica do setor>
      - id: astreintes_proporcionais
        titulo: "Multa cominatória proporcional"
        norma_ancora: "CPC art. 537"
        criterio: "Proporcionalidade ao valor + capacidade econômica + caráter persuasivo (não-confiscatório)"
  valor_causa: <valor da obrigação + DM acessório>
```

### Passo 5 — Camada 4 (riscos)
- 🚨 **Obrigação impossível** — converte em perdas e danos.
- ⚠️ **Astreintes desproporcionais** — risco de revisão judicial (CPC 537 §1º).
- ⚠️ **Tutela negada** — risco de demora; verificar fumus + periculum.
- ⚠️ **Pedido genérico** ("obrigar a cumprir contrato") — juiz pode entender inepta. Sempre **descrever ato concreto**.

### Passo 6 — Invocação do core
- `dr-claudio-core/construir-peticao` com payload.

### Passo 7 — Ajustes finais consumerista-específicos
- **Pedido subsidiário de conversão em perdas e danos** (caso obrigação se torne impossível).
- **Pedido de ofícios** quando necessário (ex: pra cadastros — Serasa/SPC).
- **Pedido de gratuidade**.
- **Inversão do ônus**.

### Passo 8 — Anti-IA pass (via core) + revisor + entrega.

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Natureza obrigação | T1 | Sim |
| 2 | Tutela | T1 | Sim |
| 3 | Ato concreto | T2 | Sim |
| 4 | Prazo | T2 | Sim |
| 5 | Multa sugerida | T2 | Sim |
| 6 | Dano acessório | T2 | Cond. |

## 4. Outputs

### Saída principal: Ação obrigação de fazer consumerista

- **Formato:** markdown + .docx.
- **Origem:** `assets/modelos/acao-obrigacao-fazer-consumo-base.md`.

**Critério:**
- [ ] Obrigação descrita concretamente.
- [ ] Tutela com tríade CPC 300.
- [ ] Multa fundamentada.
- [ ] Pedido subsidiário (conversão).
- [ ] Anti-IA pass aplicado.
- [ ] Revisor consultado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `analise_caso` (das skills de análise).
- `dossie_provas` (de [[extrair-provas-digitais]]).
- `memorial_calculo` (de [[calcular-valores-consumo]] — pra DM acessório).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| **`dr-claudio-core/construir-peticao`** | **Sequential (wrapper)** | **6** | **Sempre** |
| `dr-claudio-core/revisor-senior` | Sequential (via core) | 8 | Sempre |

### 5.3 Skills que chamam esta

- [[viabilidade-acao-consumidor]] (quando obrigação é pleito principal).
- Invocação direta.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Obrigação impossível | Converte em perdas e danos |
| Astreintes excessivas | Avisa risco de revisão |
| Pedido genérico | Reescreve com ato concreto |
| Sem urgência demonstrável | Não pede tutela; pede julgamento antecipado |

## 7. Exemplos reais

### Exemplo 1 — Pedro (cartão clonado — obrigação de não-fazer)

**Cenário:** Pedro precisa que banco **se abstenha** de cobrar + **não inscreva** no SPC.

**Saída final (trecho — pedidos):**

```markdown
DOS PEDIDOS

a) **CONCESSÃO DA TUTELA DE URGÊNCIA** para determinar:

   1. À Ré que **se abstenha de cobrar** do Autor o valor de R$ 2.480,00 (lançamento de "ESTAB DESCONHECIDO LTDA" em 04/06/2026), até decisão final;
   2. À Ré que **se abstenha de inscrever** o Autor nos cadastros de proteção ao crédito (SPC, Serasa, CCF/Bacen) em razão do referido lançamento;
   3. **Multa diária de R$ 1.000,00** em caso de descumprimento (CPC art. 537);

b) **No mérito**, a **DECLARAÇÃO DE INEXIGIBILIDADE** do lançamento de R$ 2.480,00 (Doc. 01 — fatura), por se tratar de operação **não realizada** pelo Autor;

c) **A condenação da Ré à OBRIGAÇÃO DE NÃO FAZER** — abster-se permanentemente de cobrar o referido valor e de inscrever o Autor em qualquer cadastro de inadimplentes por este motivo, sob pena de **multa diária de R$ 1.000,00**;

d) **Subsidiariamente**, **conversão em perdas e danos** caso a Ré já tenha realizado a inscrição: indenização proporcional ao período + dano moral;

e) **A condenação ao DANO MORAL ACESSÓRIO** de **R$ 6.000,00** (banda média STJ — fraude bancária pós-Súmula 479);

f) **Gratuidade da justiça** + inversão do ônus probatório;

g) **Pedido de exibição** pelo Ré dos registros de segurança da transação (CPC 396).

Dá-se à causa o valor de **R$ 8.480,00** (R$ 2.480 + R$ 6.000).
```

### Exemplo 2 — Não-entrega de produto e-commerce

**Cenário:** Cliente Joana comprou eletrodoméstico no e-commerce X em 03/2026 — pagou R$ 4.890 à vista. Prazo prometido: 15 dias úteis. Hoje (09/06/2026) já passou 95 dias úteis. Comércio dribla — sem entrega, sem estorno.

**Saída final (trecho):**

```markdown
DOS FATOS

3. Em 15/03/2026, a Autora adquiriu junto à Ré, via plataforma e-com, um eletrodoméstico modelo XY pelo valor de **R$ 4.890,00** — pagamento integral via PIX no ato (Doc. 02 — comprovante + Doc. 03 — pedido nº ...).

4. O **prazo de entrega prometido** foi de **15 dias úteis**, conforme termos da compra (Doc. 03).

5. **Decorridos 95 dias úteis** (até 09/06/2026), o produto **não foi entregue**. Tentativas de resolução pelo SAC, WhatsApp da empresa e ouvidoria foram **infrutíferas** (Docs. 04-06 — registros).

DO DIREITO

### Do Defeito do Serviço (CDC art. 14 + 35)

6. A Ré, na condição de fornecedora de produto adquirido online, responde **objetivamente** pelos defeitos do serviço (CDC art. 14) + descumprimento da oferta (CDC art. 35).

7. **CDC art. 35** dispõe:
   > "Se o fornecedor de produtos ou serviços recusar cumprimento à oferta, apresentação ou publicidade, o consumidor poderá, alternativamente e à sua livre escolha:
   > I — exigir o cumprimento forçado da obrigação, nos termos da oferta, apresentação ou publicidade;
   > II — aceitar outro produto ou prestação de serviço equivalente;
   > III — rescindir o contrato, com direito à restituição de quantia eventualmente antecipada, monetariamente atualizada, e a perdas e danos."

### Da Escolha da Autora

8. **Decorridos 95 dias úteis sem entrega**, a Autora **opta pela rescisão** (CDC art. 35, III) — restituição integral + perdas e danos + dano moral pelo descaso.

DOS PEDIDOS

a) **Tutela de urgência** para determinar à Ré, em **48 horas**:
   1. A **restituição integral** do valor de R$ 4.890,00, devidamente atualizado (INPC desde 15/03/2026);
   2. **Multa diária** de R$ 500,00 em caso de descumprimento;

b) No mérito:
   1. Rescisão do contrato com **restituição integral** de R$ 4.890,00, monetariamente atualizada desde o pagamento + juros de mora (CDC art. 35, III — restituição simples corrigida; a repetição em dobro do art. 42 §único não se aplica a devolução de preço em rescisão, pois pressupõe cobrança indevida paga);
   2. **DANO MATERIAL** complementar de R$ 600,00 (telefonemas, gasto de tempo) — Doc. 07;
   3. **DANO MORAL** de **R$ 5.000,00** (banda média e-com não-entrega + tempo decorrido + descaso da Ré documentado);

c) **Gratuidade** (Autora desempregada) + inversão do ônus.

Dá-se à causa o valor de **R$ 10.490,00** — **JEC**.
```

## 8. Notas éticas e jurídicas

- **CPC art. 497:** tutela específica.
- **CPC art. 537:** astreintes — proporcionais e revisáveis.
- **CDC art. 35:** descumprimento de oferta.
- **CDC art. 6º, VIII:** inversão ônus.
- **Súmula 410 STJ:** astreintes — exigibilidade.
- **Cara de IA:** ato concreto, prazo concreto, multa fundamentada.

---

## Recursos bundled
- `assets/modelos/acao-obrigacao-fazer-consumo-base.md` (a popular).
- `references/cpc-497-tutela-especifica.md` (a popular).
- `references/cpc-537-astreintes.md` (a popular).
- `references/cdc-35-descumprimento-oferta.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
