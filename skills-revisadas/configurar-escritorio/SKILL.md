---
name: configurar-escritorio
description: >
  Cria ou atualiza o perfil do escritório que todas as skills Dr. Cláudio
  (núcleo, consumidor e satélites) leem antes de gerar algo: identidade, sócios
  e OAB, áreas, voz editorial, pedidos e requerimentos padrão, honorários,
  padrões de qualidade e nível do revisor, juízos preferidos e onde ficam a
  jurisprudência e os modelos do escritório. Tem modo completo, atualização e
  express (3 perguntas, quando outra skill não acha o perfil). Use quando o
  advogado disser "configurar escritório", "setup", "primeira vez",
  "personalizar Dr. Cláudio", "atualizar perfil", "definir a voz do
  escritório". Não use para cadastrar teses, modelos ou decisões
  (base-conhecimento) nem para imitar a voz de um advogado específico numa peça
  (voz-da-dra-fabia, voz-do-dr-danilo).
metadata:
  type: skill
  area: nucleo
  versao: 0.3.0
  autor: Raphael Cardoso
  dependencias: []
  precisa_perfil_escritorio: false
  gera_peca_publica: false
  manipula_dados_pessoais: true
  camadas_elicitation_usadas: [T1, T2, T3]
  bundled_resources:
    references: true
    assets: true
    scripts: false
  gera_texto_livre: false
---

# Configurar Escritório

Onboarding do escritório. Cria o perfil que as outras skills da família Dr. Cláudio leem antes de gerar qualquer coisa, para falar na voz do advogado e aplicar os padrões da casa (pedidos, honorários, nível de revisão, fontes de jurisprudência e modelos).

**Onde o perfil fica** (depende do ambiente):
- Claude Code (disco persistente): `~/.claude/plugins/config/dr-claudio/escritorio.md`, mais `preferencias.md` e `base/`.
- claude.ai ou Cowork (sem disco persistente): arquivo `perfil-escritorio-dr-claudio.md` salvo no Google Drive (via conector) ou entregue ao advogado para ele subir nos arquivos do Projeto. Versões antigas do plugin gravavam `perfil-escritorio-dr-claudio.txt` na raiz do Drive; ao atualizar, leia esse arquivo e migre o conteúdo.

As skills consumidoras procuram nessa mesma ordem. Antes de criar, procure um perfil existente para não sobrescrever.

## 1. Quando usar / Quando não usar

**Use quando:**
- É a primeira vez usando a família Dr. Cláudio (o perfil ainda não existe).
- O advogado quer atualizar voz, juízos preferidos ou padrões editoriais.
- Outra skill detectou ausência do perfil e ofereceu o **modo express**.
- O escritório mudou de área, voz ou estrutura societária e o perfil precisa refletir isso.

**Não use quando:**
- A demanda é construir banco de teses/modelos/jurisprudência → use [[base-conhecimento]].
- O perfil já existe e está atualizado — invoque `/dr-claudio:status` pra mostrar o estado.
- O pedido é escrever uma peça na voz de um advogado específico → voz-da-dra-fabia ou voz-do-dr-danilo.

## 2. Fluxo passo a passo

### Passo 1 — Camada 1 (triagem)
Pergunta uma vez:
- "É a **primeira vez** configurando, **atualizando perfil existente**, ou rodando **express** (chamada por outra skill, só o mínimo)?"

Três sub-fluxos:
- **Primeira vez** → fluxo completo (Passos 2-6).
- **Atualização** → carrega perfil existente, mostra diff, pergunta o que mudar.
- **Express** → 3 perguntas mínimas (Passo 2 reduzido), retorna controle pra skill que chamou.

### Passo 2 — Camada 2 (estratégico)

**Modo completo — pergunta em 3 turnos:**

**Turno 1 — Identidade:**
- "Nome do escritório (como aparece em peça)?"
- "Sócios responsáveis e OAB?"
- "Cidade-sede e seccional principal?"

**Turno 2 — Áreas de atuação:**
- "Áreas **primárias** (onde o escritório resolve a maior parte dos casos)?"
- "Áreas **secundárias** (atuação eventual)?"
- "Áreas que vocês **não atendem** (pra evitar conflito de interesse e desviar lead errado)?"

**Turno 3 — Posicionamento:**
- "O escritório tem posicionamento declarado em relação a algum tema? (ex: defesa do consumidor, advocacia empresarial preventiva, previdenciário pra trabalhador rural)"
- "Hierarquia de valor declarada: técnico/sênior, acessível/transparente, agressivo/litigante, conciliador/negociador, especialista/boutique, generalista/full-service?"

**Modo express — pergunta apenas:**
1. Nome do escritório.
2. Área primária.
3. Voz preferida (formal-técnica / acessível-direta / mista).

E pula pro Passo 5.

### Passo 3 — Camada 2 (estratégico, continuação) — Voz editorial

**Turno 4 — Voz na escrita:**
- "Que voz você quer nas peças? Opções:
  - **Formal-técnica clássica** (latim moderado, conectivos pomposos, registro institucional alto).
  - **Formal moderna** (formal mas direta, pouco latim, conectivos comuns).
  - **Acessível-direta** (formal só onde a tradição exige, vocabulário simples no resto).
  - **Mista** (peça processual em formal moderna; comunicação com cliente em acessível).
- "Tem um trecho de peça real do escritório que você quer que o Dr. Cláudio leia como referência? (cola aqui ou aponta arquivo)"

### Passo 4 — Camada 3 (tático)

**Turno 5 — Padrões editoriais:**
- Modelo de cabeçalho preferido (formato do endereçamento).
- Estrutura preferida de "Dos Fatos" (numerada cronológica, narrativa contínua, mista).
- Política de pedidos (sempre subsidiário + principal, só principal, varia por caso).
- Citação jurisprudencial (ementa completa, trecho + referência, só referência).
- Trigramas tradicionais que o escritório **usa** ("douta, salutar e oportuna") ou **evita**.
- Latim — quanto/quando.

- Expressões que o escritório sempre usa (ex.: abre com "Egrégio Juízo") e o que nunca quer ver nas peças (ex.: latinismo excessivo, pedidos não numerados).

**Turno 6 — Operacional:**
- Juízos preferidos (varas/comarcas onde o escritório tem prática, calendário forense aplicável).
- Convênios e tabelas de honorários da seccional.
- Padrão de assinatura (advogado + OAB + endereço).
- Tamanho da equipe que vai usar o Dr. Cláudio (sozinho, pequena, média).

**Turno 7 — Pedidos e cláusulas padrão:**
- "Que pedidos o escritório sempre inclui, seja qual for o caso?" (ex.: honorários de sucumbência, correção e juros, produção de todas as provas, juntada de documentos).
- "Requerimentos finais padrão?" (ex.: intimação exclusiva em nome de determinado advogado, gratuidade para certos clientes).
- "Percentual padrão de honorários que vocês pedem?" (ex.: 20% sobre a condenação).

**Turno 8 — Qualidade e revisão:**
- "Quais os erros que mais aparecem em peças, do escritório ou da concorrência?" (vira ponto de atenção do revisor-senior).
- "O revisor deve ser conservador (só o claramente errado) ou exigente (tudo que pode melhorar)?" Padrão: exigente.
- Padrão de formatação (fonte, espaçamento, cabeçalho com logo).

**Turno 9 — Repositórios do escritório:**
- "Onde ficam as jurisprudências, teses e decisões validadas?" (Google Drive, com nome da pasta; pasta local ou servidor, com acesso pedido na hora; trazidas na conversa; ainda sem repositório). Pode haver mais de uma fonte.
- "Tem modelos de petição para usar como referência de estrutura e identidade visual? Onde?" (Drive, pasta local, anexar quando precisar, não tem).
Esses campos alimentam construir-peticao (fonte de jurisprudência e modelos) e revisor-senior (nível e pontos de atenção).

### Passo 5 — Geração e gravação
- **Ação:** monta o perfil a partir das respostas usando [assets/templates/escritorio-template.md](assets/templates/escritorio-template.md) e mostra ao advogado para revisão antes de gravar ("Está correto? Quer ajustar algo antes de salvar?").
- **Ação (claude.ai/Cowork):** salva `perfil-escritorio-dr-claudio.md` no Google Drive pelo conector, ou entrega o arquivo para o advogado subir no Projeto. Confirme onde ficou.
- **Ação (Claude Code):** cria a estrutura inicial em `~/.claude/plugins/config/dr-claudio/`:
  ```
  escritorio.md
  preferencias.md
  base/
    teses/        (vazio, prontas pra [[base-conhecimento]] popular)
    peticoes-modelo/
    jurisprudencia/
    glossario.md  (template inicial)
  ```
- **Ação:** mostra resumo do perfil pro advogado revisar.

### Passo 6 — Confirmação e próximos passos
- Adv aprova ou pede ajuste de campo específico.
- Skill sugere:
  - "Quer rodar [[base-conhecimento]] agora pra começar a alimentar teses e modelos do escritório?"
  - "Os seguintes satélites estão disponíveis pras suas áreas: `dr-claudio-<x>`, `dr-claudio-<y>`. Quer instalar?"

## 3. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Modo (novo/atualização/express) | T1 | Sim | "Primeira vez, atualização ou express?" | Default: assume primeira vez. |
| 2 | Nome do escritório | T2 | Sim | "Nome como aparece em peça?" | Não prossegue. |
| 3 | Sócios e OAB | T2 | Sim | "Sócios responsáveis e número OAB?" | Aceita 1 sócio, pede pra completar depois. |
| 4 | Cidade-sede e seccional | T2 | Sim | "Cidade-sede e seccional principal?" | Não prossegue. |
| 5 | Áreas primárias | T2 | Sim | "Onde vocês atuam mais?" | Não prossegue. |
| 6 | Áreas secundárias | T2 | Opcional | "Áreas de atuação eventual?" | Pula. |
| 7 | Áreas que não atende | T2 | Opcional | "Áreas que vocês evitam?" | Pula. |
| 8 | Posicionamento declarado | T2 | Opcional | "Tem posicionamento público sobre algum tema?" | Pula. |
| 9 | Hierarquia de valor | T2 | Recomendado | "Como o escritório se posiciona? (técnico, acessível, agressivo, conciliador, boutique)" | Default: técnico moderno. |
| 10 | Voz editorial | T3 | Sim | "Que voz nas peças?" (4 opções) | Default: formal moderna. |
| 11 | Amostra de peça real | T3 | Opcional | "Cola um trecho de peça do escritório?" | Pula — voz vem das escolhas anteriores. |
| 12 | Modelo de cabeçalho | T3 | Recomendado | "Tem padrão de cabeçalho?" | Usa padrão neutro CPC. |
| 13 | Estrutura de "Dos Fatos" | T3 | Opcional | "Como costuma organizar fatos?" | Default: numerada cronológica. |
| 14 | Política de pedidos | T3 | Opcional | "Padrão de pedidos?" | Default: principal + subsidiário quando aplicável. |
| 15 | Padrão de citação | T3 | Opcional | "Como cita jurisprudência?" | Default: trecho + referência completa. |
| 16 | Trigramas usados/evitados | T3 | Opcional | "Tem trigrama tradicional que vocês usam?" | Pula. |
| 17 | Uso de latim | T3 | Opcional | "Quanto latim?" | Default: só quando agrega precisão. |
| 18 | Juízos preferidos | T3 | Recomendado | "Varas/comarcas onde mais atuam?" | Lista vazia, ajusta no uso. |
| 19 | Tabela seccional | T3 | Opcional | "Você tem tabela de honorários da seccional pra referenciar?" | Pula. |
| 20 | Padrão de assinatura | T3 | Recomendado | "Padrão de assinatura no rodapé?" | Default: nome + OAB. |
| 21 | Expressões preferidas e vedadas | T3 | Opcional | "Algo que sempre usa? Algo que nunca quer ver?" | Pula. |
| 22 | Pedidos e requerimentos padrão | T3 | Recomendado | "Que pedidos sempre inclui?" | Lista vazia; construir-peticao pergunta caso a caso. |
| 23 | Honorários padrão | T3 | Recomendado | "Percentual de honorários que costuma pedir?" | Pergunta na peça. |
| 24 | Erros recorrentes a vigiar | T3 | Opcional | "Erros que mais aparecem?" | Pula. |
| 25 | Nível do revisor | T3 | Recomendado | "Conservador ou exigente?" | Exigente. |
| 26 | Formatação | T3 | Opcional | "Padrão de formatação?" | Padrão neutro. |
| 27 | Repositório de jurisprudência e de modelos | T3 | Recomendado | "Onde ficam jurisprudência e modelos?" | "Trazer na conversa". |

> **Modo express** pula direto pros inputs 2, 5, 10 (3 perguntas). Os outros são preenchidos com defaults sensatos e marcados pra preenchimento posterior.

## 4. Outputs

### Saída principal: perfil do escritório (`escritorio.md` no Claude Code; `perfil-escritorio-dr-claudio.md` no Drive ou Projeto)

- **Formato:** markdown com frontmatter YAML + seções.
- **Origem do template:** [assets/templates/escritorio-template.md](assets/templates/escritorio-template.md).
- **Estrutura (ToC):**
  1. Identidade (nome, sócios, OAB, sede).
  2. Áreas de atuação (primárias, secundárias, vedadas).
  3. Posicionamento.
  4. Hierarquia de valor.
  5. Voz editorial (com amostra opcional).
  6. Padrões editoriais (cabeçalho, fatos, pedidos, citação, trigramas, latim).
  7. Padrões operacionais (juízos, tabela, assinatura, equipe).
  8. Pedidos e requerimentos padrão, honorários.
  9. Qualidade e revisão (erros a vigiar, nível do revisor, formatação).
  10. Repositórios (jurisprudência e teses; modelos de petição).
  11. Metadados (versão do perfil, data, autor).
- **Critério de aceite:**
  - [ ] Frontmatter YAML válido.
  - [ ] Identidade completa.
  - [ ] Voz editorial definida (mesmo que default).
  - [ ] Pelo menos 1 área primária.
  - [ ] Versão e data de atualização registradas.

### Saídas auxiliares

- **`preferencias.md`** — preferências operacionais editáveis pelo advogado a qualquer momento (sem precisar rodar a skill de novo): cor de destaque visual nos relatórios, formato de data preferido, etc.
- **`base/`** — estrutura inicial pronta pra `base-conhecimento` popular.
- **Resumo do perfil** apresentado ao advogado pra confirmação.
- **Sugestão de satélites** pras áreas declaradas.

## 5. Orquestração

### 5.1 Inputs vindos de outras skills (contrato de entrada)

- Quando chamada em **modo express por outra skill**: recebe o `nome_da_skill_chamadora` pra customizar a mensagem ("[skill] precisa do perfil pra continuar — 3 perguntas rápidas") e o tipo de demanda mínimo pra sugerir defaults sensatos.

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| [[base-conhecimento]] | Sequential | 6 | Se advogado aceita popular agora |

### 5.3 Skills que chamam esta

- **Todas as outras skills do núcleo Dr. Cláudio** chamam esta como fallback condicional no Passo 1 (Camada 0). Em modo express se for fallback automático; em modo completo se for invocação direta do advogado.
- Skills de satélites (`dr-claudio-<nicho>`) — mesma lógica.

## 6. Tratamento de erros e lacunas

| Situação | Camada | Comportamento | Mensagem ao advogado |
|----------|--------|---------------|----------------------|
| Diretório `~/.claude/plugins/config/dr-claudio/` não existe | T0 | Cria | (silencioso) |
| Ambiente sem disco persistente e sem conector do Drive | T0 | Entrega o arquivo | "Não consigo gravar aqui. Baixe o perfil e suba nos arquivos do Projeto; as skills vão lê-lo de lá." |
| Perfil antigo `.txt` encontrado no Drive | T1 | Migra | "Achei um perfil antigo (.txt). Migro para o formato novo mantendo as respostas?" |
| Perfil existente e advogado escolheu "primeira vez" | T1 | Avisa + confirma | "Já existe perfil de DD/MM/AAAA. Sobrescrever ou ir pra atualização?" |
| Modo express mas alguns inputs do default não fazem sentido | T2 | Pula com warning | "Marquei [campo] pra preencher depois. Roda configurar-escritorio completo quando puder." |
| Voz editorial conflita com trigramas escolhidos | T3 | Conflito ético-editorial | "Voz 'acessível-direta' com trigramas pomposos tende a soar incongruente. Confirma?" |
| Sem áreas primárias informadas | T2 | Não prossegue | "Sem área primária, não dá pra calibrar. Pelo menos 1 área." |
| Amostra de peça colada tem cara de IA pesada | T3 | Avisa | "A amostra que você colou tem padrões IA-pesados (ver o guia de escrita humana jurídica do revisor-senior). Posso calibrar a voz pelo conteúdo intencional, ignorando esses vícios?" |
| Áreas declaradas têm satélite disponível mas não instalado | Passo 6 | Sugere | "Pras áreas X, Y existem satélites. Rodar `/plugin install dr-claudio-x`?" |

## 7. Exemplos

Setup express disparado por construir-peticao e setup completo de escritório novo, com o arquivo gravado, estão em [references/exemplos.md](references/exemplos.md).

## 8. Notas éticas e jurídicas

- **OAB:** o perfil pode conter referências à hierarquia de valor e posicionamento. Skill **não** permite redação que possa ser interpretada como auto-promoção vedada (Prov. 205) — quando o advogado descreve a "marca" do escritório, a skill traduz pra atributos operacionais úteis às outras skills, não pra slogan.
- **LGPD:** o perfil contém dados pessoais do(s) advogado(s) (nome, OAB, endereço). Fica no diretório local do advogado ou no Drive/Projeto dele; a skill não envia o perfil a nenhum outro lugar.
- **Sigilo:** se o advogado colar amostra de peça real, a skill **avisa** que o conteúdo será lido pra calibrar voz e sugere remover dados de cliente antes (CPF, nome, dados sensíveis). Idealmente, peça anonimizada.
- **Responsabilidade:** o perfil é instrumento de calibração. Decisão final de voz, estratégia e padrão **é do escritório**. Skill propõe defaults sensatos, não impõe.

---

## Recursos

- [assets/templates/escritorio-template.md](assets/templates/escritorio-template.md): esqueleto do perfil. Use no Passo 5.
- [assets/templates/preferencias-template.md](assets/templates/preferencias-template.md): preferências operacionais editáveis à mão. Use no Passo 5 (Claude Code).
- [assets/templates/glossario-template.md](assets/templates/glossario-template.md): glossário inicial da base.
- [references/exemplos-voz.md](references/exemplos-voz.md): as 4 vozes editoriais aplicadas ao mesmo trecho. Leia no Passo 3 para mostrar as opções.
- [references/exemplos.md](references/exemplos.md): exemplos completos.

Se algum apoio não existir na instalação, siga com o conhecimento deste SKILL.md e avise em uma linha qual arquivo faltou.
