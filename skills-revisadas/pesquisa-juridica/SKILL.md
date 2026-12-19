---
name: pesquisa-juridica
description: >
  Pesquisa o estado da jurisprudência sobre uma tese: busca súmulas, Temas
  repetitivos, acórdãos, doutrina e legislação, classifica por força, separa
  corrente majoritária, minoritária e dissidências, aponta lacunas e devolve um
  quadro ranqueado com ordem de citação para a peça ou o parecer, tudo marcado
  como conferido em fonte primária ou "a conferir". Use quando o advogado disser
  "o que o STJ entende sobre", "tem Tema repetitivo sobre", "mapeia a
  jurisprudência sobre", "tem súmula sobre", "doutrina sobre", "qual a corrente
  majoritária". Não use para analisar decisões que o advogado já tem (analisar-
  jurisprudencia); para colher ementas literais de tribunais pelo navegador no
  JurisprudênciaIA, use jurisprudencia-ia, cujas fichas esta skill pode
  consolidar. Não use para calcular prazo (calcular-prazo).
metadata:
  type: skill
  area: nucleo
  versao: 0.3.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
  precisa_perfil_escritorio: false
  gera_peca_publica: false
  manipula_dados_pessoais: false
  camadas_elicitation_usadas: [T0, T1, T2, T3, T4]
  bundled_resources:
    references: true
    assets: true
    scripts: false
  gera_texto_livre: true
---

# Pesquisa Jurídica

> Busca consolidada em jurisprudência, súmulas e doutrina, com **ranqueamento de relevância e força** — sem entregar 50 ementas pro advogado filtrar na mão. Citações conferidas em fonte primária (portais dos tribunais / DJe).

Esta skill não inventa jurisprudência nem doutrina. Toda decisão listada traz tribunal, número, relator e data e um status: conferida em fonte primária ou "a conferir pelo advogado". O que não puder ser localizado não entra no quadro como se existisse. Se você não tem acesso de busca aos portais nesta sessão, diga isso e entregue um roteiro de busca (termos, filtros, portais) em vez de resultados presumidos.

## 1. Quando usar / Quando não usar

**Use quando:**
- Advogado precisa encontrar precedentes pra ancorar uma tese específica.
- Quer mapear **corrente jurisprudencial atual** sobre um tema (majoritária vs minoritária).
- Quer Súmula / Tese repetitiva aplicável.
- Pré-petição, quando precisa "saber o que vai citar".
- Pré-parecer, quando precisa mapear o estado da arte de uma questão.
- Quer encontrar **doutrina** sobre tema específico (autores reconhecidos).

**Não use quando:**
- Já tem as decisões e quer **analisá-las** → use [[analisar-jurisprudencia]].
- Está calculando prazo → use [[calcular-prazo]].
- Quer organizar uma decisão que já achou no banco do escritório → use [[base-conhecimento]] sub-fluxo 3.
- Quer colher ementas literais em 90+ tribunais pelo navegador, no JurisprudênciaIA → use jurisprudencia-ia; depois traga as fichas para cá se precisar do quadro de correntes.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight silenciosa)
- **Ação:** carrega perfil (área primária, tribunal de referência, posicionamento doutrinário).
- **Ação:** define o caminho de busca/verificação: **fonte primária** (portais de jurisprudência dos tribunais, painel de repetitivos STJ/STF, DJe) + base do escritório [[base-conhecimento]]. O MCP Descrybe cobre base de direito **americano** — só entra como verificação complementar quando houver base BR compatível (hoje não há).
- **Decisão:**
  - Perfil ausente → opcional aqui (esta skill não exige perfil pra rodar, mas usa pra calibrar relevância).

### Passo 2 — Camada 1 (triagem)
Duas perguntas (ou menos, se fala inicial já entregou):

1. "Qual o **tema/tese** que você quer pesquisar? (descreva em 1-2 frases)"
2. "**Foco da busca**: apenas jurisprudência, jurisprudência + súmulas, jurisprudência + doutrina, ou todos os 4 (jurisprudência + súmulas + doutrina + legislação relacionada)?"

### Passo 3 — Camada 2 (contexto)
Duas perguntas refinadoras:

- "**Tribunal-alvo** (onde a peça vai)? (STJ, STF, TJ-X, TRT-Y, TRF-Z, qualquer)"
- "**Janela temporal**? (últimos 5 anos, últimos 10, sem limite, ou específica)"

Opcionalmente:
- "Tem **decisão âncora** que você quer usar como ponto de partida? (skill busca casos similares e correntes a partir dela)"

**Showback:**
> Tema: …
> Foco: jurisprudência + súmulas + doutrina
> Tribunal-alvo: …
> Janela: …
> "Confirma? Posso buscar?"

### Passo 4 — Camada 3 (tática) — Busca consolidada

**Skill orienta busca em fontes primárias brasileiras (caminho principal). O Descrybe MCP fica como verificação complementar quando houver base BR compatível — hoje não há:**

#### 4.1. Busca por conceito
- **Fonte:** portais de jurisprudência dos tribunais (STJ, STF, TRFs, TJs) + jurisprudência unificada CJF.
- **Filtros aplicados:**
  - Tribunal-alvo + tribunais superiores (sempre busca os superiores também, pra trazer Temas vinculantes mesmo quando alvo é regional).
  - Janela temporal.
- **Devolve:** lista ranqueada por relevância — **com orientação ao advogado de conferir o inteiro teor na fonte antes de citar**.

#### 4.2. Busca textual
- **Fonte:** busca por trechos literais nos mesmos portais.
- **Quando usar:** quando o advogado citou expressões específicas no tema.

#### 4.3. Súmulas e Temas repetitivos
- **Fonte:** painel de precedentes qualificados do STJ + repercussão geral do STF + súmulas nos sites oficiais.
- **Devolve:** Súmulas + Temas STJ/STF + Súmulas TST/STF vinculantes aplicáveis.

#### 4.4. Decisão âncora (se fornecida)
- **Fonte:** pesquisa de decisões posteriores que citaram a âncora (portais dos tribunais).
- **Devolve:** rede de decisões posteriores que citaram a âncora — útil pra ver como ela foi tratada (reafirmada, distinguida, overruled).

#### 4.5. Doutrina (quando o foco inclui)
- **Ferramenta:** atualmente, busca em base local de doutrina catalogada no escritório (via [[base-conhecimento]]) + (futuro) integração com base externa.
- **Fallback:** lista autores reconhecidos da área conforme catalogados no perfil + advogado revisa.

### Passo 5 — Consolidação e ranqueamento

Skill recebe resultados de 4.1-4.5 e:

#### 5.1. Deduplica
- Mesma decisão aparecendo em múltiplas buscas → mantém uma só.

#### 5.2. Classifica por força (mesma escala de [[analisar-jurisprudencia]])
- 🟢 5 — Súmula vinculante / Lei
- 🟢 4 — Tema repetitivo / ADI/ADC
- 🟢 3 — Súmula simples / IRDR
- 🟡 2 — Acórdão Tribunal Superior
- 🟡 1 — Acórdão TJ/TRF/TRT
- 🟠 0 — Decisão monocrática/1ª instância

#### 5.3. Separa correntes
- Identifica **majoritária** (frequência + tribunal superior alinhado).
- Identifica **minoritária** (existe mas pouco aderente).
- Identifica **dissidências relevantes** (decisões isoladas em casos análogos).

#### 5.4. Ranqueia
Critério composto:
- Força (peso 40%).
- Aderência ao tema-alvo (peso 30%).
- Vitalidade (peso 20% — decisão recente + sem overruling).
- Aderência ao tribunal-alvo (peso 10%).

### Passo 6 — Lacunas e oportunidades

Skill responde:

- **Há Tema repetitivo cobrindo o tema?** → maior força, citar primeiro.
- **Há Súmula?** → mesma lógica.
- **Há tese inédita no STJ/STF a aguardar?** (Tema afetado, audiência convocada) → relevante pra parecer/peça.
- **Há lacuna em determinado tribunal-alvo?** (ex: STJ se manifesta, mas TRT-2 não tem precedente específico) → estratégia.

### Passo 6.5 — Anti-IA pass interno
- **Ação:** reler a consolidação aplicando [references/escrita-humana-juridica.md](references/escrita-humana-juridica.md).
- **Foco específico:**
  - Sem "entendimento pacífico", "consolidação de longa data", "evolução natural da jurisprudência" — substitua por números: "Súmula desde 2008, reafirmada em N acórdãos posteriores, 0 overrulings".
  - Sem trigramas avaliativos ("clara, consolidada e atual").
  - Atribuição precisa em **toda** decisão citada (tribunal + relator + número + data).

### Passo 7 — Entrega

Quadro consolidado:
- **Resumo da tese pesquisada.**
- **Súmulas e Temas vinculantes aplicáveis.**
- **Corrente majoritária** (top 3-5 decisões mais fortes, com ementa curta + ratio + link/referência).
- **Corrente minoritária** (se houver — 1-2 decisões + por que existe).
- **Dissidências relevantes** (se houver).
- **Doutrina relevante** (autores + obras + páginas quando catalogadas).
- **Lacunas e oportunidades.**
- **Sugestões de uso** (ordem de citação na peça, sequência argumentativa).

Próximos passos sugeridos:
- "Encaminhar pra [[analisar-jurisprudencia]] em modo aprofundado nos top 3?"
- "Cadastrar 2-3 mais fortes em [[base-conhecimento]]?"
- "Encaminhar resultado pra [[construir-peticao]] ou [[redigir-parecer]] que você estava montando?"

## 3. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Tema/tese | T1 | Sim | "Tema em 1-2 frases?" | Não prossegue. |
| 2 | Foco | T1 | Sim | "Jurisprudência só, ou + súmulas/doutrina/lei?" | Default: jurisprudência + súmulas. |
| 3 | Tribunal-alvo | T2 | Recomendado | "Onde vai a peça?" | Busca todos. |
| 4 | Janela temporal | T2 | Recomendado | "Período?" | Default: 5 anos. |
| 5 | Decisão âncora | T2 | Opcional | "Tem decisão de partida?" | Pula análise de rede. |
| 6 | Posicionamento doutrinário do escritório | T0 | Inferido | (do perfil) | Neutro. |

## 4. Outputs

### Saída principal: Quadro consolidado de pesquisa

- **Formato:** markdown estruturado.
- **Origem do template:** [assets/templates/quadro-pesquisa.md](assets/templates/quadro-pesquisa.md).
- **Estrutura (ToC):**
  1. Tese pesquisada (1-2 frases).
  2. Parâmetros da busca (foco, tribunal-alvo, janela).
  3. Súmulas e Temas vinculantes (se há).
  4. Corrente majoritária (top 3-5).
  5. Corrente minoritária (se há).
  6. Dissidências (se há).
  7. Doutrina (se há e foco incluiu).
  8. Lacunas e oportunidades.
  9. Sugestões de uso (ordem de citação).
- **Critério de aceite:**
  - [ ] Cada decisão citada tem: tribunal + relator + número + data + ementa curta + ratio.
  - [ ] Súmulas e Temas listados antes de acórdãos.
  - [ ] Corrente majoritária com sinal de força (3-5 estrelas).
  - [ ] Cada citação conferida em fonte primária — inteiro teor no site do tribunal/DJe (ou marcada como "a conferir pelo advogado").
  - [ ] Atribuição precisa — sem "doutrina amplamente reconhece" sem nome.

### Saídas auxiliares

- **JSON estruturado** consumível por [[construir-peticao]] e [[redigir-parecer]].
- **Lista de decisões "fortes-para-cadastrar"** — top decisões que valem catalogar via [[base-conhecimento]].
- **Alertas de eventos pendentes** — Tema afetado, audiência pública convocada, ADI tramitando que afeta o tema.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills (contrato de entrada)

- `tese_pesquisa` (de [[construir-peticao]] Passo 4 quando há lacuna jurisprudencial, ou [[redigir-parecer]] Passo 4): tema.
- `tribunal_alvo` (idem ou perfil): slug.
- `decisao_ancora` (de [[analisar-jurisprudencia]] quando aponta lacuna): decisão de partida.

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| [[configurar-escritorio]] | Fallback (cond.) | 1 | Se perfil ausente E o advogado quiser calibragem |
| Busca em fontes primárias BR (portais dos tribunais, painel de repetitivos, DJe) | Parallel | 4.1-4.4 | Sempre — caminho principal |
| MCP Descrybe (verificação complementar) | Conditional | 4.1-4.4 | Somente quando houver base BR compatível (hoje não há — base americana) |
| [[base-conhecimento]] | Conditional | 4.5 | Pra consultar doutrina e decisões catalogadas do escritório |

### 5.3 Skills que chamam esta

- [[construir-peticao]] — quando há lacuna jurisprudencial detectada no Passo 4.
- [[redigir-parecer]] — Passo 4 (parallel), pra mapear estado da arte da questão.
- [[analisar-jurisprudencia]] — quando análise revela necessidade de buscar correntes adicionais.
- [[analisar-documentos]] — pra Súmulas sobre admissibilidade de prova.
- Invocação direta do advogado.

## 6. Tratamento de erros e lacunas

| Situação | Camada | Comportamento | Mensagem ao advogado |
|----------|--------|---------------|----------------------|
| Fontes primárias inacessíveis no momento | T0 | Modo degradado | "Sem acesso aos portais dos tribunais agora. Vou buscar só em [[base-conhecimento]] do escritório. Resultado limitado — confira tudo em fonte primária antes de citar." |
| Tema muito amplo | T1 | Decompõe | "Tema amplo demais — vou buscar mais que 100 resultados. Quer refinar (ex: focar em segmento X)?" |
| Tema muito específico | T1 | Avisa | "Tema muito específico — pode trazer pouco ou nada. Posso buscar tema próximo (`<sugestão>`)?" |
| Tribunal-alvo sem precedentes | T4 | Alarga + sinaliza | "Sem decisões diretas no `<tribunal-alvo>`. Trouxe decisões dos superiores + tribunais regionais aderentes pra ancorar." |
| Súmula encontrada mas em revisão | T4 | ⚠️ Sinaliza | "Súmula `<N>` está com proposta de revisão em curso (Comissão de Jurisprudência STJ, 03/2026). Pondere ao citar." |
| Tema afetado pendente | T4 | ⚠️ Sinaliza | "Tema `<N>` afetado pelo STJ, julgamento previsto pra `<data>`. Pode mudar entendimento — relevante pra parecer/peça." |
| Corrente majoritária e minoritária equilibradas | Passo 5 | Marca | "Divisão jurisprudencial relevante — `<N>%` da amostra adere à corrente A, `<M>%` à corrente B. Recomendo discutir as duas em peça/parecer." |
| Citação textual entre aspas pedida | T4 | Sempre coteja contra o inteiro teor da fonte primária | (silencioso quando OK) "Atenção: trecho citado pelo advogado não bate com texto da decisão. Verifique fonte." |
| Decisão "perfeita" muito antiga | Passo 5 | ⚠️ Vitalidade | "Decisão `<X>` parece ideal mas é de `<ano>`. Verifico vitalidade buscando decisões posteriores que a citam antes de ranquear no topo." |

## 7. Exemplos

Pesquisa pré-petição em previdenciário e pesquisa exploratória com divisão jurisprudencial. Os números de decisões dos exemplos, salvo os indicados no topo do arquivo, são ilustrativos: casos completos em [references/exemplos.md](references/exemplos.md). Leia quando precisar do diálogo por camadas e do formato da saída preenchido.

## 8. Notas éticas e jurídicas

- **Não inventar:** nenhuma decisão, súmula, Tema, autor ou obra entra no quadro sem ter sido localizada. Sem acesso de busca na sessão, entregue roteiro de busca, não resultados presumidos.
- **Verificação:** toda decisão entregue ao advogado deve ser conferida em **fonte primária** (portal do tribunal / DJe, com leitura do inteiro teor). O MCP Descrybe (base americana) só entra como verificação complementar quando houver base BR compatível — hoje não há. Decisão não conferida é marcada explicitamente "a conferir".
- **Boa-fé processual:** skill **não** omite corrente contrária relevante. Em pesquisa "pró tese", ainda assim apresenta minoritária se ela for argumentavelmente relevante.
- **Atribuição precisa:** cada decisão e cada autor doutrinário citados com identificação completa (tribunal/relator/número/data; autor/obra/página). Skill bloqueia atribuição vaga ("doutrina amplamente reconhece").
- **Citações textuais entre aspas:** sempre cotejadas contra o inteiro teor obtido na fonte primária. Aspas exigem fidelidade absoluta.
- **Responsabilidade técnica:** a pesquisa é instrumento. Decisão de qual usar, em que ordem, com que ênfase — é do advogado. O ranqueamento da skill é sugestão, não imposição.
- **Sigilo:** consultas em bases externas são feitas com termos genéricos do tema, sem dados do cliente. Caso do cliente nunca sai do ambiente local.
- **Cara de IA na consolidação:** "evolução histórica do entendimento", "consolidação pacífica", "tese reiterada de longa data" — corta. Substitui por: "Súmula desde AAAA, reafirmada em N acórdãos posteriores".

---

## Recursos

- [assets/templates/quadro-pesquisa.md](assets/templates/quadro-pesquisa.md): esqueleto da saída. Use no Passo 7.
- [references/correntes-jurisprudenciais-classificacao.md](references/correntes-jurisprudenciais-classificacao.md): como nomear majoritária, minoritária e dissidências. Leia no Passo 5.3.
- [references/tribunais-superiores-vs-regionais.md](references/tribunais-superiores-vs-regionais.md): força e contexto por tipo de tribunal. Leia no Passo 5.2.
- [references/descrybe-mcp-uso.md](references/descrybe-mcp-uso.md): status do MCP Descrybe (base americana, só complementar). Leia se alguém sugerir usá-lo.
- [references/escrita-humana-juridica.md](references/escrita-humana-juridica.md): checklist anti-IA. Leia no Passo 6.5.
- [references/exemplos.md](references/exemplos.md): exemplos completos (com aviso sobre números ilustrativos).

Se algum apoio não existir na instalação, siga com o conhecimento deste SKILL.md e avise em uma linha qual arquivo faltou.
