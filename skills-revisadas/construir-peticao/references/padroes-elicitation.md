# Padrões de Elicitation em Camadas

> Como uma skill jurídica extrai contexto do advogado **sem virar formulário** e **sem deixar passar o que importa**. Este é o padrão canônico que vale pra qualquer skill do projeto.

---

## Por que isso importa

Skills jurídicas falham por dois extremos opostos:

- **Sub-elicitação:** a skill assume contexto que não tem e produz peça/parecer genérico. O advogado descarta.
- **Sobre-elicitação:** a skill abre um questionário gigante. O advogado fecha a janela na pergunta 4.

O padrão certo está no meio: **camadas adaptativas**. A skill vai descendo do geral pro específico, parando quando tem contexto suficiente pro nível de qualidade exigido. Cada camada tem propósito distinto e gatilho de saída próprio.

## As 5 camadas

### Camada 0 — Pre-flight (silenciosa)

Antes da primeira pergunta visível, a skill carrega tudo que já está disponível:

- Perfil do escritório (`~/.claude/plugins/config/dr-claudio/escritorio.md`).
- Base de conhecimento do escritório (teses, modelos, jurisprudência preferida).
- Estado de instalação dos satélites (`dr-claudio-<nicho>`).
- Pista de área a partir da fala livre inicial do advogado.

**Por quê:** boa parte da "pergunta" já está respondida no ambiente. Perguntar coisa que dá pra inferir é falta de respeito com o tempo do advogado.

**Gatilho de saída:** sempre executa. É o piso.

---

### Camada 1 — Triagem (1-2 perguntas)

O suficiente pra rotear o fluxo. Duas perguntas tipo:

- Que **tipo de demanda** é essa? (peticionar, opinar, analisar, calcular, redigir contrato)
- Há **urgência**? (prazo correndo, audiência marcada, decisão recente)

**Por quê:** define qual sub-fluxo da skill vai rodar e se outras skills precisam ser pré-chamadas em paralelo (ex: `calcular-prazo` se há prazo).

**Gatilho de saída:** assim que o tipo de demanda e a janela de tempo estão claros.

---

### Camada 2 — Contexto estratégico (2-3 perguntas)

Aqui a skill entende o **porquê** antes de coletar o **como**.

- Qual o **objetivo principal**? (concessão, defesa, anulação, reforma, prevenção)
- Quem é o **cliente** e qual posição na ação?
- Qual a **restrição central** percebida? (prova fraca, jurisprudência hostil, prazo curto, capacidade do cliente)

**Por quê:** estratégia precede conteúdo. Sem o porquê, qualquer texto gerado é "ChatGPT que escreve petição" — bonito e inútil. A camada estratégica também antecipa **distinções fáticas** que vão importar na próxima camada.

**Gatilho de saída:** assim que dá pra propor 2-3 caminhos estratégicos com tradeoffs.

---

### Camada 3 — Tática (3-5 perguntas, caso-específicas)

Agora que sabemos QUE tipo e POR QUE, perguntamos o COMO.

- **Síntese do caso** — relato livre do advogado, sem amarrar.
- **Documentos disponíveis** — lista bruta, sem cobrar organização.
- **Jurisprudência já trazida** — opcional, se o advogado quiser ancorar tese específica.
- Perguntas adaptadas pela área (se previdenciário: tempo de contribuição, atividades, CNIS; se trabalhista: jornada, função, vínculos).

**Por quê:** essa camada é específica do trabalho. As 3 anteriores valem pra qualquer skill. Esta varia conforme o tipo de demanda.

**Gatilho de saída:** dá pra começar a produzir a saída principal sem chutar fato relevante.

---

### Camada 4 — Risco e edge cases (condicional)

Não roda sempre. Ativada apenas se a Camada 0-3 levantou sinais:

- **Conflito de interesse** aparente (cliente vs cliente histórico do escritório).
- **Dado pessoal sensível** desnecessário (CPF de terceiro, saúde, religião).
- **Risco ético OAB** (Prov. 205/2021 — captação, garantia de resultado, exposição de cliente).
- **Jurisprudência hostil recente** (mudança de entendimento contra a tese).
- **Prazo já vencido ou prestes a vencer**.

**Por quê:** a maioria dos casos não precisa. Quando precisa, é caro errar. Perguntar sempre vira fricção; nunca perguntar vira liability.

**Gatilho de saída:** sinais endereçados (ajustar pedido, anonimizar, propor caminho alternativo, alertar).

---

## Princípios transversais às camadas

### 1. Adaptive questioning

Próxima pergunta depende da resposta anterior. Nunca questionário rígido. Se o advogado já entregou 80% do contexto da Camada 2 na fala inicial, pule pra Camada 3.

> **Exemplo:** advogado diz "Inicial previdenciária, segurada especial rural, 22 anos contribuindo, INSS negou salário-maternidade por ausência de prova". Skill **não pergunta** "qual o tipo de peça?" nem "qual o objetivo?" — já tem. Vai direto pra Camada 3 perguntando documentos.

### 2. Micro-briefing

1 a 3 perguntas por turno. Nunca despeje formulário gigante. Mesmo na Camada 3 (mais densa), agrupe por tema e quebre em 2-3 turnos.

### 3. Showback intermediário

Depois de cada camada (exceto Camada 0), apresente síntese curta e peça confirmação **antes de avançar**. Custa 1 turno e evita 5 retrabalhos.

> **Exemplo:** ao final da Camada 2, mostre um quadro:
> ```
> Tipo: Contestação trabalhista
> Polo: Passivo (empregador)
> Objetivo: Improcedência total
> Restrição central: Sem gravação de áudio
> Prazo: 18/06/2026 (18 dias úteis)
> ```
> "Está certo isso? Posso seguir pra coleta detalhada?"

### 4. Aceitar "não sei"

Nunca trave o advogado por falta de dado. Ofereça caminho alternativo:

- "Não sei a data exata" → "Tudo bem, vou marcar como aproximada e sinalizar pra você confirmar antes do protocolo."
- "Não tenho a decisão original" → "Posso seguir com o que tem; vou apontar essa lacuna no relatório final."

### 5. Defer optional

Perguntas opcionais que **não bloqueiam** a saída devem ser deferidas pro final, com "se quiser aprofundar". Isso reduz fricção sem perder a opção.

### 6. Orquestração silenciosa (em paralelo)

Algumas respostas viram chamadas a outras skills que rodam **em background** enquanto a próxima camada de pergunta acontece:

- Resposta "prazo correndo desde 28/05" → chama `calcular-prazo` em paralelo.
- Resposta "tenho cartão de ponto íntegro" → chama `analisar-documentos` em paralelo.
- Resposta "tenho 3 decisões do TRF favoráveis" → chama `analisar-jurisprudencia` em paralelo.

Quando a skill chega no momento de produzir a saída, os resultados já estão na mão.

---

## Anti-padrões (não fazer)

❌ **Formulário grande** — "Por favor responda: tipo, área, cliente, contraparte, objetivo, documentos, jurisprudência, prazo, restrições, ..." → advogado fecha.

❌ **Pergunta sem propósito** — "Qual o CEP do cliente?" sem necessidade real → desgasta.

❌ **Repetir o que o advogado já disse** — confirma uma vez, não duas.

❌ **Travar por opcional** — "Preciso do CNIS pra continuar" quando o relato já basta pra triagem.

❌ **Não mostrar síntese** — pular direto da pergunta pra produção final → advogado descobre erro depois.

❌ **Mesma camada toda hora** — usar Camada 4 (risco) em toda skill mesmo sem sinal → vira teatro de compliance.

---

## Mapa rápido por tipo de skill

| Tipo de skill | C0 | C1 | C2 | C3 | C4 |
|---|---|---|---|---|---|
| **Peticionar** (construir-peticao) | ✅ | ✅ | ✅ | ✅ denso | ✅ se sinais |
| **Opinar** (redigir-parecer) | ✅ | ✅ | ✅ | ✅ | ✅ se sinais |
| **Calcular** (calcular-prazo) | ✅ | ✅ leve | — | ✅ leve | — |
| **Analisar** (analisar-jurisprudencia) | ✅ | ✅ leve | ✅ | ✅ | ✅ se sinais |
| **Configurar** (configurar-escritorio) | — | ✅ | ✅ | ✅ | — |
| **Extrair** (extrair-fatos) | ✅ | ✅ leve | — | ✅ | — |
| **Briefar** (briefing-cliente) | ✅ | ✅ | ✅ | ✅ denso | ✅ se sinais |

Skills mais complexas (peticionar, opinar) percorrem todas as camadas. Skills auxiliares (calcular, extrair) pulam as estratégicas.

---

## Como aplicar isso no SKILL.md

No bloco **Fluxo passo a passo** do TEMPLATE_SKILL.md, cada passo identifica em que camada ele opera. No bloco **Inputs esperados**, a tabela tem uma coluna `Camada` com T0/T1/T2/T3/T4.

Ver exemplo aplicado em `familias/dr-claudio/dr-claudio-core/skills/construir-peticao/SKILL.md`.
