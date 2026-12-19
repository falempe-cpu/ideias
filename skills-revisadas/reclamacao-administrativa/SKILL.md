---
name: reclamacao-administrativa
description: "Redige reclamação administrativa do consumidor ao consumidor.gov.br, Procon, Banco Central, ANS, Anatel, Anac ou Senacon, com tom e estrutura de cada órgão, chance real de resolução por canal e plano de acompanhamento. Use quando o advogado disser \"faz a reclamação no consumidor.gov.br\", \"registra no Procon\", \"reclamação no Bacen/ANS/Anatel/Anac\", \"tentar resolver antes de ir à Justiça\". Não use para peça judicial (acao-indenizatoria-consumo e as demais peças de consumo), para decidir se vale a via administrativa (viabilidade-acao-consumidor) nem para requerimento ao TCE-ES (peticao-administrativa)."
metadata:
  type: skill
  area: consumidor
  versao: 0.1.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/revisor-senior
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

# Reclamação Administrativa Consumerista

> Antes do JEC, o consumidor.gov.br resolve em 10 dias o que demoraria 6 meses na audiência. Esta skill escolhe o canal certo e escreve a reclamação certa.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Caso simples passível de resolução administrativa.
- Pré-judicial (esgotar via administrativa antes).
- Paralelo ao judicial (gerar pressão regulatória).

**NÃO use quando:**
- Urgência absoluta → pula direto pra tutela judicial.
- Caso já em juízo com decisão.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- Perfil + análise prévia do caso.

### Passo 2 — Camada 1 (triagem)
- "Setor: telecom / banco / saúde / aéreo / energia / e-com / outro?"
- "Canal preferido: consumidor.gov.br / Procon / órgão setorial / Senacon?"

### Passo 3 — Camada 2 (estratégico)
- "Empresa está cadastrada no consumidor.gov.br? (verifica)"
- "Caso é técnico (setorial) ou genérico (Procon)?"
- "Reclamação isolada ou paralela ao judicial?"

### Passo 4 — Camada 3 (tática) — Estrutura por canal

#### 4.1. consumidor.gov.br
- **Quando**: empresa cadastrada + caso simples.
- **Estrutura**:
  1. Fatos cronologicamente (limite ~3.000 caracteres).
  2. Documentos anexos (até 5 arquivos).
  3. Pedido claro (resolução pretendida).
- **Prazo resposta empresa**: 10 dias.
- **Eficácia**: ~80% acordo.
- **Tom**: factual + objetivo.

#### 4.2. Procon (estadual)
- **Quando**: empresa não-cadastrada no consumidor.gov.br ou caso complexo.
- **Estrutura**:
  1. Qualificação consumidor + fornecedor.
  2. Fatos.
  3. Direito violado (CDC artigos específicos).
  4. Pedido (resolução + multa administrativa se cabível).
- **Prazo**: 30-90 dias.
- **Eficácia**: média.
- **Bonus**: pode gerar multa administrativa pra empresa.

#### 4.3. Bacen
- **Quando**: bancos + descumprimento de norma Bacen (Res. 4.949/2021 — sigilo, cobrança, conta).
- **Estrutura**: formulário online + descrição.
- **Prazo**: 60-90 dias.
- **Eficácia**: média-alta (Bacen pode aplicar multas robustas).

#### 4.4. ANS
- **Quando**: plano de saúde + descumprimento Lei 9.656.
- **Estrutura**: formulário + provas + indicação da Resolução violada.
- **Prazo**: 30-60 dias.
- **Eficácia**: média-alta.

#### 4.5. Anatel
- **Quando**: telecom + descumprimento Regulamento de Direitos.
- **Estrutura**: formulário + provas.
- **Prazo**: 30-90 dias.
- **Eficácia**: média.

#### 4.6. Anac
- **Quando**: aéreo + descumprimento Res. 400/2016.
- **Estrutura**: formulário Anac + comprovantes.
- **Prazo**: 30-60 dias.
- **Eficácia**: média.

#### 4.7. Senacon (Secretaria Nacional do Consumidor)
- **Quando**: violação coletiva, recidiva confirmada, dano sistêmico.
- **Estrutura**: formulário Senacon.
- **Eficácia**: alta pra empresa (multa robusta) — baixa pra resolução individual.

### Passo 5 — Camada 4 (riscos)
- ⚠️ **Reclamação administrativa não suspende prescrição** — atenção CDC 27.
- ⚠️ **Reclamação descuidada** pode prejudicar judicial (admissão prematura, narrativa frágil).
- ⚠️ **Reclamação simultânea em vários canais** pode ser vista como excesso.

### Passo 6 — Anti-IA pass interno
- "Vem o consumidor, mui respeitosamente, expor e ao final requerer" → "A consumidora vem expor e requerer o que se segue."

### Passo 7 — Entrega
- Reclamação pronta no formato do canal escolhido.
- Lista de documentos a anexar.
- Cronograma de follow-up.
- Decisão sobre paralelo judicial ou esperar resposta.

## 3. Inputs

| # | Input | Camada | Obrig.? |
|---|-------|--------|---------|
| 1 | Setor | T1 | Sim |
| 2 | Canal pretendido | T1 | Recomendado |
| 3 | Empresa no consumidor.gov.br | T2 | Sim |
| 4 | Caso (fatos + provas) | T2 | Sim |
| 5 | Pleito | T2 | Sim |

## 4. Outputs

### Saída principal: Reclamação administrativa estruturada

- **Formato:** markdown adaptado ao canal.
- **Estrutura:** específica por órgão.

**Critério:**
- [ ] Canal correto.
- [ ] Tom adequado.
- [ ] Fatos cronológicos.
- [ ] CDC + Súmula citados quando cabível.
- [ ] Provas listadas.
- [ ] Anti-IA pass aplicado.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills

- `analise_caso` (de skills de análise).
- `diagnostico_estrategico` (de [[viabilidade-acao-consumidor]]).
- `dossie_probatorio` (de [[extrair-provas-digitais]]).

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| `dr-claudio-core/configurar-escritorio` | Fallback | 1 | Se perfil ausente |
| `dr-claudio-core/revisor-senior` | Sequential | 7 | Pra revisão final |

### 5.3 Skills que chamam esta

- [[viabilidade-acao-consumidor]] (Passo final — quando admin é via principal).
- Invocação direta.

## 6. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Empresa não-cadastrada consumidor.gov | Pula pra Procon |
| Setor sem agência reguladora própria | Procon + Senacon |
| Tom emocional do cliente | Reescreve com factualidade |

## 7. Exemplos reais

### Exemplo 1 — Reclamação consumidor.gov.br (Ana — telecom)

**Saída final:**

```markdown
# Reclamação consumidor.gov.br

**Fornecedor:** Operadora Y (CNPJ XX, cadastrada)
**Consumidora:** Ana Souza (CPF YY)
**Categoria:** Telefonia — cobrança indevida pós-cancelamento

## Fatos

1. Em 03/2023, contratei a linha telefônica nº (11) 9XXXX-XXXX pela Operadora Y.

2. Em **15/06/2025**, solicitei o cancelamento — protocolo nº ABC-1234 (em anexo). A confirmação de cancelamento foi enviada por **e-mail** (em anexo) no mesmo dia.

3. **Apesar do cancelamento confirmado**, a Operadora continuou cobrando mensalidades — R$ 89,90/mês — de **julho/2025 a fevereiro/2026** (8 faturas).

4. **Paguei 4 delas** (jul, ago, set, out/2025) acreditando ser pendência anterior — total pago indevidamente: **R$ 359,60** (comprovantes em anexo).

5. As 4 faturas seguintes (nov/2025 a fev/2026) **não paguei** — Operadora segue cobrando + telefonemas recorrentes (gravações em anexo).

6. **Tentei resolver** pelo SAC em 18/07, 22/08 e 14/11/2025 — atendimentos sem solução.

## Pedido

a) **Cessação imediata** das cobranças;
b) **Devolução em dobro** dos valores pagos indevidamente (R$ 719,20 — CDC art. 42 §único);
c) **Cancelamento definitivo** do contrato confirmado;
d) **Compensação** pelos transtornos (telefonemas recorrentes, estresse).

## Documentos Anexos
01. Protocolo de cancelamento.
02. E-mail de confirmação.
03. Faturas pagas.
04. Faturas não-pagas.
05. Gravações de cobrança (em zip).

São Paulo, 09/06/2026.
**Ana Souza**, CPF YY
```

### Exemplo 2 — Reclamação ANS (negativa de cobertura)

**Saída final:**

```markdown
# Reclamação Administrativa — ANS

**Operadora:** Operadora Z (CNPJ XX)
**Beneficiária:** Maria Souza (CPF YY) — Plano coletivo, contrato nº ...

## Descumprimento Identificado

**Lei 9.656/98 art. 35-C + Resolução ANS nº 465/2021** — **negativa de cobertura indevida** em quadro oncológico.

## Fatos

1. Sou beneficiária do plano da Operadora Z desde 02/2020 (6 anos de vínculo ativo).

2. Em 12/05/2026, recebi diagnóstico de câncer de mama (CID C50) — laudo da Dra. K, CRM XX (Doc. 02).

3. A oncologista prescreveu o medicamento Y (Doc. 03 — receita + justificativa técnica), **fundamentando**: tratamentos no rol da ANS já tentados sem sucesso; necessidade clínica imediata.

4. Em 28/05/2026, solicitei autorização à Operadora — **negada em 02/06/2026** com fundamento exclusivo: "não consta no rol ANS" (Doc. 04 — resposta).

5. **A negativa contraria:**
   a) Lei 14.454/2022 (rol ANS exemplificativo condicionado: prescrição médica fundamentada + eficácia comprovada + ausência de alternativa no rol) + EREsp 1.886.929;
   b) Lei 9.656 art. 35-C — urgência médica;
   c) Resolução ANS 465/2021 — cobertura obrigatória de tratamento oncológico.

## Pedidos

a) Determinação à Operadora de **cobertura imediata** do medicamento Y + tratamento adjacente.
b) **Aplicação de multa administrativa** pela negativa em quadro grave (RN ANS 489/2022).
c) **Auditoria do procedimento** da Operadora em casos similares (recidiva).

## Documentos Anexos
[lista numerada]

## Em Paralelo
Informo que está sendo ajuizada **ação judicial com tutela de urgência** (CPC 300 + Lei 9.656 art. 35-C). Esta reclamação ANS busca **registro do descumprimento regulatório** + multa aplicável à Operadora.

São Paulo, 09/06/2026.
**Maria Souza**, CPF YY
```

## 8. Notas éticas e jurídicas

- **CDC art. 4º:** Política Nacional de Relações de Consumo.
- **Lei 13.460/2017:** carta de serviços públicos (administrativo).
- **CDC art. 27:** prescrição **não** suspensa por administrativa.
- **LGPD:** dados pessoais.
- **Cara de IA:** reclamação é factual, direta.

---

## Recursos bundled
- `assets/modelos/reclamacao-consumidor-gov-br-base.md` (a popular).
- `assets/modelos/reclamacao-procon-base.md` (a popular).
- `assets/modelos/reclamacao-bacen-base.md` (a popular).
- `assets/modelos/reclamacao-ans-base.md` (a popular).
- `assets/modelos/reclamacao-anatel-base.md` (a popular).
- `assets/modelos/reclamacao-anac-base.md` (a popular).
- `references/canais-administrativos-consumidor.md` (a popular).
- `references/orgaos-setoriais-poderes.md` (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
