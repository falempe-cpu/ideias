---
name: gerar-contrato
description: >
  Redige contrato novo (honorários, prestação de serviço, locação, compra e
  venda, NDA, distribuição, sociedade) a partir de cláusulas-núcleo e das
  variáveis do caso, no padrão do escritório, ou audita minuta recebida cláusula
  por cláusula (aceitar, negociar, contrapropor, recusar) com redação
  substitutiva. Checa cláusulas abusivas (CDC), tabela de honorários da OAB,
  LGPD, cláusula penal e foro, e passa pelo revisor-senior. Use quando o
  advogado disser "redige um contrato de", "minuta de contrato", "contrato de
  honorários", "revisa essa minuta", "o que aceito e o que mudo nesse contrato".
  Não use para apontar abusividade em contrato de consumo a favor do consumidor,
  com vistas a ação (analisar-contrato-consumo), para uma leitura rápida de
  riscos e prioridades de negociação sem redigir (analise-critica-de-contratos),
  para opinião formal sobre a operação (redigir-parecer) nem para peça
  processual (construir-peticao).
metadata:
  type: skill
  area: nucleo
  versao: 0.3.0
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

# Gerar Contrato

> Contrato montado a partir de **cláusulas-núcleo reutilizáveis** (do escritório) + variáveis do caso, no padrão da casa. Marca cláusulas abusivas, dispara LGPD quando há tratamento de dados, confere tabela mínima OAB em honorários, passa por revisão sênior antes da entrega.

Você redige como advogado de uma das partes, nunca como mediador neutro: escreve a favor do cliente, dentro dos limites legais e éticos.

## 1. Quando usar / Quando não usar

**Use quando:**
- Elaborar contrato típico (prestação de serviço, honorários, locação, compra-venda, distribuição, termo de confidencialidade, NDA, autorização de uso de imagem).
- Adaptar minuta-padrão pra caso específico.
- Revisar contrato recebido pra contraproposta (modo revisão).
- Cliente apresentou minuta da contraparte e quer saber o que aceitar / mudar / vetar.

**Não use quando:**
- A demanda é petição → use [[construir-peticao]].
- A demanda é parecer sobre minuta **sem redigir/contrapropor** → use [[redigir-parecer]].
- Contrato de consumo a ser atacado em favor do consumidor (abusividade, juros, tarifas, com vistas a ação) → use analisar-contrato-consumo.
- Só uma leitura rápida de riscos e prioridades de negociação, sem redação → analise-critica-de-contratos atende.
- É carta/notificação extrajudicial (não-contratual) — skill futura `redigir-notificacao`.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight silenciosa)
- **Ação:** carrega perfil (voz, posicionamento, padrão de assinatura, tabela seccional cadastrada).
- **Ação:** detecta área e tipo de contrato pela fala inicial.
- **Decisão:**
  - Perfil ausente → fallback [[configurar-escritorio]].
  - Tipo detectado mas ausente do banco de cláusulas → registra pra Passo 6 (skill propõe estrutura nova).

### Passo 2 — Camada 1 (triagem)
Duas perguntas:

1. "Modo **geração** (cliente pediu, você redige), ou **revisão** (você recebeu minuta da contraparte e quer avaliar)?"
2. "Tipo de contrato? (honorários, prestação de serviço, locação, compra-venda, NDA, sociedade, distribuição, outro)"

Sub-fluxos:
- **Geração** → Passos 3-9 normais.
- **Revisão** → Passos 3-9 com inversão de perspectiva — não monta contrato, **audita** o recebido cláusula por cláusula com sugestões de aceitar/contrapropor/recusar.

### Passo 3 — Camada 2 (estratégico)

**Modo geração:**
- "Partes? (cliente + contraparte, com qualificação básica)"
- "Objeto em 1-2 frases?"
- "Posição do cliente: **proponente** (quem oferece) ou **destinatário** (quem aceita)? Isso muda quem assume riscos por default."

**Modo revisão:**
- "Cola a minuta."
- "Quem é o cliente nessa minuta? Polo proponente ou destinatário?"
- "O que o cliente quer **proteger** prioritariamente? (preço, prazo, qualidade, sigilo, propriedade intelectual, foro, rescisão)"

**Showback:**
> Modo: …
> Tipo: …
> Partes: …
> Objeto: …
> Posição cliente: …
> "Confirma?"

### Passo 4 — Camada 3 (tática) — Coleta de variáveis

**Modo geração** — variáveis essenciais por tipo de contrato. Se existir `assets/clausulas/<tipo>/variaveis.md` (banco de cláusulas do escritório), a skill consulta pra saber o que pedir; senão, usa a lista abaixo. Exemplos:

- **Honorários:** valor (fixo, êxito, hora, híbrido), forma de pagamento, escopo dos serviços, sucumbência, cláusula penal por inadimplemento, hipóteses de renúncia/substabelecimento.
- **Prestação de serviço B2B:** valor, prazo, escopo, SLA, propriedade intelectual de entregáveis, confidencialidade, cláusula penal, rescisão.
- **Locação residencial:** aluguel, prazo, fiador/seguro/caução, índice de reajuste, vistoria.
- **NDA:** definição de informação confidencial, prazo, exceções, foro, penalidade.

### Passo 5 — Camada 3 (continuação) — Cláusulas especiais

Pergunta direcionada por sinal:

- "Há **dados pessoais sensíveis** envolvidos (saúde, financeiro, comportamento)? — vai precisar de cláusula LGPD específica."
- "Há **propriedade intelectual** gerada na execução? — quem fica com titularidade?"
- "Há **arbitragem ou foro especial** que o cliente prefere?"
- "Há **exclusividade**? Em que extensão?"

### Passo 6 — Camada 4 (risco e edge cases)

**Sempre verifica:**

- 🚨 **Cláusula abusiva (CDC art. 51)** — modo geração: skill **não** propõe cláusula abusiva contra consumidor; modo revisão: marca pra contraposta.
- 🚨 **Honorários abaixo da tabela mínima da seccional** — configura aviltamento de honorários, vedado pelo Estatuto da Advocacia e pelo Código de Ética e Disciplina da OAB (confira o dispositivo vigente antes de citar; ver [references/tabela-honorarios-oab-por-seccional.md](references/tabela-honorarios-oab-por-seccional.md)). Skill **não** gera.
- ⚠️ **LGPD em cláusula de tratamento de dados** — sem base legal declarada, sem finalidade clara, sem direitos do titular = não-conformidade.
- ⚠️ **Cláusula penal desproporcional** — em B2B pode ser válida como heurística de prática contratual do escritório (sem tema repetitivo específico — juiz pode reduzir equitativamente via CC art. 413); em B2C limitada por equidade (CC art. 413 + CDC). Ver [[analisar-jurisprudencia]] pra jurisprudência atual.
- ⚠️ **Foro abusivo** — eleição de foro contra consumidor / hipossuficiente.
- ⚠️ **Cláusula de não-concorrência** — limites de tempo, território e atividade; sem isso é abusiva.
- ⚠️ **Estatuto da Advocacia: cláusula de honorários** — vedações específicas (renúncia genérica, condição puramente potestativa).
- ⚠️ **Tributário oculto** — contrato pode gerar obrigação tributária não-discutida (responsabilidade solidária, retenção na fonte, ISS).

### Passo 7 — Montagem

- **Ação:** parte de [assets/templates/contrato-base.md](assets/templates/contrato-base.md) e, se o escritório já tiver banco de cláusulas (`assets/clausulas/<tipo>/` ou base-conhecimento), seleciona as cláusulas-núcleo de lá:
  - `01-qualificacao.md`
  - `02-objeto.md`
  - `03-preco-pagamento.md`
  - `04-prazo.md`
  - `05-obrigacoes-partes.md`
  - `06-confidencialidade.md` (quando aplicável)
  - `07-propriedade-intelectual.md` (quando aplicável)
  - `08-lgpd.md` (sempre que há dado pessoal)
  - `09-rescisao.md`
  - `10-clausula-penal.md`
  - `11-foro-arbitragem.md`
  - `12-disposicoes-finais.md`
- **Ação:** preenche variáveis com os dados do Passo 4.
- **Ação:** se há cláusula especial não-prevista no banco, propõe redação nova marcando como "cláusula customizada — revisar com cuidado".

**Modo revisão:** em vez de montar, gera **tabela cláusula-por-cláusula** com status:
- ✅ **Aceitar** — cláusula padrão, sem prejuízo ao cliente.
- 🟡 **Negociar** — aceitável com ajuste de redação.
- 🔴 **Contrapropor** — proposta de redação substitutiva.
- 🚨 **Recusar** — abusiva ou inaceitável.

### Passo 7.5 — Anti-IA pass interno
- **Ação:** reler aplicando [references/escrita-humana-juridica.md](references/escrita-humana-juridica.md).
- **Foco específico de contrato:**
  - Sem adjetivos avaliativos ("excelente serviço", "qualidade superior", "melhor esforço razoável") — sai do registro contratual.
  - "Em conformidade com" usado 6×? Substitua por "conforme".
  - Sem trigramas em cláusulas — risco de ambiguidade interpretativa.
  - Sem "salvo melhor juízo" / "ressalvada eventual interpretação diversa" em cláusula — contrato precisa de definição firme.
  - Sem voz passiva escondendo agente em cláusula obrigacional ("o pagamento será efetuado" → "o Contratante pagará").

### Passo 8 — Revisão sênior
- Invoca [[revisor-senior]] com tipo "contrato" — revisor confere cláusulas abusivas, LGPD, tabela OAB, padrão do escritório.

### Passo 9 — Entrega
- Contrato em markdown (+ .docx via `anthropic-skills:docx`).
- Relatório do revisor.
- Checklist de assinaturas/anexos.
- Sugestões de próximos passos:
  - "Encaminhar pra cliente revisar?"
  - "Vou agendar lembrete pra renovação/vigência?" (chama `/schedule`)
  - "Quer que eu gere uma versão executiva (1 página) pra cliente entender antes de assinar?"

## 3. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Modo (geração/revisão) | T1 | Sim | "Gerar novo ou revisar minuta?" | Default: geração. |
| 2 | Tipo de contrato | T1 | Sim | "Tipo?" (lista 8 mais comuns) | Menu reduzido. |
| 3 | Partes + qualificação | T2 | Sim | "Partes e qualificações básicas?" | Não prossegue. |
| 4 | Objeto | T2 | Sim | "Objeto em 1-2 frases?" | Não prossegue. |
| 5 | Posição cliente | T2 | Sim | "Proponente ou destinatário?" | Pergunta. |
| 6 | Variáveis essenciais por tipo | T3 | Sim | (lista do banco de cláusulas) | Aceita defaults marcados pra revisão. |
| 7 | Cláusulas especiais (IP, exclusividade, sigilo, LGPD) | T3 | Adaptativa | (quando sinal) | Pula. |
| 8 | Verificações T4 | T4 | Auto | (cross-check) | Pausa em red flag. |
| 9 | Tabela seccional cadastrada | T0 | Inferido | (do perfil) | Sem checagem de mínimo. |
| 10 | Minuta a revisar (modo revisão) | T2 | Sim | "Cola minuta." | Não prossegue. |

## 4. Outputs

### Saída principal (modo geração): Contrato completo

- **Formato:** markdown estruturado (+ .docx opcional).
- **Origem dos blocos:** [assets/templates/contrato-base.md](assets/templates/contrato-base.md) + banco de cláusulas do escritório, quando houver + variáveis preenchidas.
- **Estrutura (ToC):**
  1. Cabeçalho (tipo de contrato + nome curto).
  2. Qualificação das partes.
  3. Considerandos (quando aplicável).
  4. Cláusula 1 — Objeto.
  5. Cláusula 2 — Preço e pagamento.
  6. Cláusula 3 — Prazo.
  7. Cláusula 4 — Obrigações.
  8. Cláusula 5 — Confidencialidade (quando aplicável).
  9. Cláusula 6 — LGPD (quando há dado pessoal).
  10. Cláusula 7 — Propriedade intelectual (quando aplicável).
  11. Cláusula 8 — Rescisão.
  12. Cláusula 9 — Cláusula penal.
  13. Cláusula 10 — Foro / arbitragem.
  14. Cláusula 11 — Disposições finais.
  15. Local, data e assinaturas.
- **Critério de aceite:**
  - [ ] Qualificação completa de cada parte (PF: nome, CPF, profissão, estado civil, endereço; PJ: razão, CNPJ, sede, representante).
  - [ ] Cláusula LGPD presente se há dado pessoal.
  - [ ] Cláusula penal proporcional (B2B simétrico: até 25%; B2C: limitada).
  - [ ] Foro coerente (sem foro abusivo contra consumidor/hipossuficiente).
  - [ ] Tabela seccional respeitada se for contrato de honorários.
  - [ ] Anti-IA pass aplicado.
  - [ ] Revisor sênior consultado.

### Saída principal (modo revisão): Tabela de auditoria

- **Formato:** markdown.
- **Estrutura:**
  1. Resumo (sinal verde/amarelo/vermelho global + nº de cláusulas auditadas).
  2. Tabela cláusula-por-cláusula (status, motivo, ação sugerida).
  3. Contrapropostas (redação substitutiva pra cláusulas 🔴 e 🚨).
  4. Riscos macro (estrutura do contrato como um todo).
  5. Recomendação acionável (assinar como está, contrapor, recusar).

### Saídas auxiliares

- **Versão executiva** (1 página) pra cliente entender — opcional.
- **Checklist de assinaturas + anexos** (documentos a coletar antes de firmar).
- **Sugestão de lembrete** pra renovação/vigência.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills (contrato de entrada)

- `tipo_contrato` (de [[briefing-cliente]] na sugestão de aceitação): slug.
- `partes_qualificadas` (de [[briefing-cliente]]): qualificação pronta.
- `decisao_aceite` (de [[briefing-cliente]]): "cliente aceito, gerar contrato de honorários".
- `tabela_seccional` (de [[base-conhecimento]]): valores mínimos por área.

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| [[configurar-escritorio]] | Fallback (cond.) | 1 | Se perfil ausente |
| [[analisar-jurisprudencia]] | Conditional | 6 | Em cláusula B2B com cláusula penal alta — mapeia jurisprudência atual sobre redução equitativa (CC art. 413) |
| [[revisor-senior]] | Sequential (sempre) | 8 | Sempre antes da entrega |
| `anthropic-skills:docx` | Conditional | 9 | Se cliente quer .docx |
| `mcp__plugin_commercial-legal_DocuSign__*` | Conditional | 9 | Se há fluxo de assinatura digital — quando MCP DocuSign ativo |

### 5.3 Skills que chamam esta

- [[briefing-cliente]] — Passo 8 (sequential), quando cliente aceito → contrato de honorários.
- [[redigir-parecer]] — Passo 11, quando parecer recomenda nova operação → contrato a redigir.
- Skills de satélites em contratos especializados (ex: `dr-claudio-empresarial/contrato-societario`).
- Invocação direta do advogado.

## 6. Tratamento de erros e lacunas

| Situação | Camada | Comportamento | Mensagem ao advogado |
|----------|--------|---------------|----------------------|
| Perfil ausente | T0 | Fallback | "Preciso conhecer o escritório." |
| Tipo de contrato fora do catálogo | T1 | Propõe estrutura nova | "Não tenho cláusulas-núcleo de `<tipo>` no banco. Posso propor estrutura — mas com warning de 'cláusula customizada' em cada bloco." |
| Honorários abaixo da tabela mínima | T4 | 🚨 Bloqueante | "Honorário `<X>%` está abaixo do mínimo da tabela OAB/`<seccional>` (`<Y>%`). Isso configura aviltamento vedado pela OAB. Ajusta?" |
| Cláusula abusiva contra consumidor | T4 | 🚨 Bloqueante | "A cláusula `<descrição>` é abusiva (CDC art. 51 `<inciso>`). Recuso gerar. Posso propor versão conforme?" |
| LGPD: tratamento de dado sem base legal declarada | T4 | ⚠️ Pede esclarecimento | "Contrato envolve tratamento de `<dado>`. Qual base legal (LGPD art. 7)? Consentimento, execução de contrato, legítimo interesse, etc.?" |
| Cláusula penal acima de 25% em B2B | T4 | ⚠️ Confirma | "Cláusula penal de `<X>%` está acima do teto-conforto (heurística de prática contratual do escritório — sem tema repetitivo específico). Em B2B simétrico pode ser válida, mas o juiz pode reduzir equitativamente (CC art. 413) se desproporcional ao prejuízo. Confirma?" |
| Foro eleito contra consumidor | T4 | 🚨 Recusa | "Foro `<X>` é abusivo contra consumidor (CDC art. 51, IV). Vou propor foro do domicílio do consumidor." |
| Cláusula de não-concorrência sem limites | T4 | ⚠️ Recusa | "Sem prazo + território + atividade definidos, cláusula é abusiva. Confirme limites." |
| Tributário oculto | T4 | ⚠️ Sinaliza | "Esse contrato pode gerar obrigação de retenção na fonte / ISS. Quer que isso seja explicitado em cláusula?" |
| Minuta recebida com cláusula leonina (modo revisão) | T4 | 🚨 Marca contrapropor | "Cláusula N é desequilibrada gravemente. Contraproposta substitutiva em anexo." |
| Cliente é PJ que não tem representante claro | T2 | Pede | "Quem assina pela PJ? Sócio-administrador, procurador?" |

## 7. Exemplos

Honorários por êxito (geração) e auditoria de NDA com cláusula abusiva (revisão): casos completos em [references/exemplos.md](references/exemplos.md). Leia quando precisar do diálogo por camadas e do formato da saída preenchido.

## 8. Notas éticas e jurídicas

- **OAB (Estatuto da Advocacia e Código de Ética e Disciplina):** honorários abaixo da tabela mínima da seccional configuram aviltamento vedado; confira o dispositivo vigente na fonte oficial antes de citar. Skill **não** gera contrato abaixo. Cliente pode acordar valor maior livremente.
- **CDC (Lei 8.078):** cláusula abusiva contra consumidor é nula (art. 51). Skill **não** propõe. Em modo revisão, marca pra contrapor.
- **LGPD (Lei 13.709):** quando há tratamento de dado, cláusula LGPD é obrigatória — finalidade, base legal, direitos do titular, encarregado (DPO), transferência internacional se aplicável.
- **Tributário:** skill sinaliza obrigações tributárias possíveis (retenção, ISS, IR) — **não dá parecer tributário**. Quando relevante, sugere envolver tributarista.
- **Sigilo:** minuta recebida em modo revisão é confidencial. Skill opera local. Não envia pra fora.
- **Vedação de patrocínio infiel:** em contrato bipartite, advogado representa **uma** das partes. Skill assume papel de "advogado do cliente" e não de "mediador neutro" — escreve em favor do cliente, dentro dos limites legais e éticos.
- **Cara de IA em contrato:** "considerando-se que o presente instrumento", "em estrita observância", "com vistas à plena efetividade dos termos ora ajustados" — corta. Cláusula precisa ser **operacional**, não ornamental.

---

## Recursos

- [assets/templates/contrato-base.md](assets/templates/contrato-base.md): esqueleto contratual. Use no Passo 7 (geração).
- [assets/templates/auditoria-minuta.md](assets/templates/auditoria-minuta.md): esqueleto da auditoria. Use no Passo 7 (revisão).
- `assets/clausulas/<tipo>/`: banco de cláusulas-núcleo por tipo (honorários por êxito e fixo, prestação de serviço B2B, locação residencial, NDA, compra e venda, distribuição). Ainda não populado nesta versão; enquanto não existir, use o contrato-base e a base do escritório e marque cláusula nova como "cláusula customizada — revisar com cuidado".
- [references/clausulas-abusivas-cdc.md](references/clausulas-abusivas-cdc.md): catálogo de cláusulas vedadas com fundamento. Leia no Passo 6.
- [references/lgpd-em-contratos.md](references/lgpd-em-contratos.md): modelo de cláusula LGPD por base legal. Leia quando houver dado pessoal.
- [references/tabela-honorarios-oab-por-seccional.md](references/tabela-honorarios-oab-por-seccional.md): como usar as tabelas mínimas. Leia em contrato de honorários.
- [references/teto-clausula-penal-jurisprudencia.md](references/teto-clausula-penal-jurisprudencia.md): limites práticos de cláusula penal (B2B, B2C). Leia no Passo 6.
- [references/escrita-humana-juridica.md](references/escrita-humana-juridica.md): checklist anti-IA. Leia no Passo 7.5.
- [references/exemplos.md](references/exemplos.md): exemplos completos.

Se algum apoio não existir na instalação, siga com o conhecimento deste SKILL.md e avise em uma linha qual arquivo faltou.
