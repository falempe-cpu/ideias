---
name: briefing-cliente
description: "Conduz a entrevista do caso novo com o cliente (ou a simula a partir do relato do advogado) e gera o dossiê do caso: partes, fatos, documentos, objetivo, conflito de interesse, dados sensíveis e lacunas, pronto para alimentar peça, parecer ou análise de prova. Use quando o advogado disser \"atender cliente novo\", \"primeira consulta\", \"fazer o briefing\", \"anamnese jurídica\", \"tenho um caso novo, me ajuda a entender\", \"o que preciso perguntar ao cliente\". Não use quando o relato já existe e só precisa virar narrativa numerada (extrair-fatos); em causa de consumo, depois do briefing a escolha da via (Procon, JEC, Justiça Comum) é com viabilidade-acao-consumidor."
metadata:
  type: skill
  area: nucleo
  versao: 0.2.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/extrair-fatos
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

# Briefing de Cliente

> Entrevista estruturada que extrai do cliente o que importa pra ação — sem deixar passar fato relevante, sem perder tempo com o que não vai pro processo, e com triagem de conflito de interesse e dados sensíveis embutida.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Primeira consulta com cliente novo, com cliente na tela.
- O advogado já fez a consulta presencial e quer **estruturar** o relato bruto.
- Re-entrevista de cliente antigo pra fato novo do processo.
- Cliente trouxe demanda confusa e o advogado precisa entender se é caso pra litígio, consultoria ou rejeição.
- Triagem rápida de lead antes de aceitar (vai pra família Comercial depois).

**NÃO use quando:**
- Você já tem narrativa estruturada e só quer numerá-la cronologicamente → use [[extrair-fatos]].
- A demanda é redigir peça já com tudo levantado → use [[construir-peticao]].
- Cliente quer parecer jurídico formal sobre questão hipotética → use [[redigir-parecer]].

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- **Ação:** carregar perfil do escritório (áreas atendidas, áreas vedadas, posicionamento).
- **Ação:** detectar **modo** pela fala inicial do advogado — "vou atender", "atendi", "cliente trouxe".
- **Decisão:** se perfil ausente → fallback [[configurar-escritorio]] modo express.

### Passo 2 — Camada 1 (triagem)
Duas perguntas:
- "É consulta **presencial** (cliente vai estar com você) ou **retrospectivo** (você já atendeu, quer estruturar o que coletou)?"
- "Tem **alguma identificação inicial** do tema? (área provável, palavra-chave, tipo de demanda)"

Sub-fluxos:
- **Presencial** → Passos 3-7 com perguntas pensadas pra serem feitas ao cliente.
- **Retrospectivo** → Passos 3-7 com perguntas direcionadas ao advogado.

### Passo 3 — Camada 2 (contexto estratégico)

**Identificação:**
- Quem é o cliente? (PF/PJ, nome, qualificação básica)
- Quem é a contraparte? (se já se sabe)
- Qual a **demanda** declarada pelo cliente? ("o que ele veio buscar")

**Showback de diagnóstico inicial:**
> Cliente: …
> Contraparte: …
> Demanda declarada: …
> Área provável: …

"Confirma? Posso seguir pro relato detalhado?"

### Passo 4 — Camada 3 (tática) — Relato livre + sondagem

**Modo presencial — instrução pro advogado:**
> "Deixe o cliente contar o caso do começo ao fim **sem interromper**. Anote por tópicos. Quando ele terminar, cole aqui o que coletou."

**Modo retrospectivo — instrução direta:**
> "Me conta o caso. Pode ser bagunçado — eu estruturo."

**Adv apresenta o relato.**

Skill faz **sondagens dirigidas** pela área detectada (chama satélite se instalado):

- **Cível/consumidor:** "Quando foi o primeiro contato com o problema?", "Cliente já tentou solução administrativa?", "Existe contrato escrito?"
- **Trabalhista:** "Qual a função, jornada e salário?", "Houve rescisão? Como?", "Reclamado é quem? Tomador final?"
- **Família:** "Há união estável formal?", "Tem filhos? Idades?", "Bens partilhar?"
- **Previdenciário:** "Tipo de benefício pleiteado?", "Tem CNIS?", "Houve indeferimento administrativo?"
- **Empresarial:** "Atividade da empresa?", "Operação isolada ou recorrente?", "Contraparte é parceiro habitual?"

**Skill chama [[extrair-fatos]] em paralelo** pra começar a estruturar narrativa cronológica enquanto a sondagem segue.

### Passo 5 — Camada 3 (continuação) — Documentos e provas

- "Que documentos o cliente **tem em mãos**?" (lista bruta)
- "Que documentos ele **disse que tem em casa/escritório** mas não trouxe?"
- "Que documentos seriam **úteis** mas o cliente disse que não existem?" (importante — define se há prova produzir)
- "Há testemunhas? Disposição em depor?"

### Passo 6 — Camada 4 (risco e edge cases)

Ativadas **apenas se sinais** apareceram. Skill faz cross-check silencioso entre o que o cliente disse e:

- **Áreas vedadas do escritório** (do `escritorio.md`) → se o caso cai em área vedada, sinaliza e oferece roteamento (indicação pra outro escritório).
- **Conflito de interesse** → se contraparte foi cliente do escritório (cross-check com base/clientes-historico/), pausa pra decisão da banca.
- **Dados sensíveis em excesso** → cliente revelou dado de terceiro (CPF familiar, dado médico não-essencial) → sinaliza pra anonimização posterior na peça.
- **Demanda fora de escopo jurídico** → cliente quer reparação por sofrimento que não tem amparo (ou tem amparo mas em outra área inacessível ao escritório) → orientação franca.
- **Prazo material já correndo** (prescrição/decadência prestes a vencer) → urgência.
- **Conflito ético na narrativa** (cliente admite conduta que pode caracterizar crime, fraude ou ato que comprometa a tese) → marca pra revisão estratégica antes de aceitar caso.

### Passo 7 — Geração do dossiê
- **Ação:** consolida resultado:
  - **Narrativa cronológica numerada** (vinda de [[extrair-fatos]]).
  - **Quadro de partes** (cliente, contraparte, terceiros relevantes).
  - **Lista de documentos** classificada (em mãos / em casa / a produzir / inexistente).
  - **Lista de testemunhas**.
  - **Pontos de atenção** (do Passo 6 — lacunas, riscos, decisões pendentes).
  - **Recomendação de próximo passo** (aceitar caso, declinar, indicar, contratar mediante condição).

### Passo 7.5 — Anti-IA pass interno
- **Ação:** reler a narrativa gerada aplicando o checklist de [`docs/escrita-humana-juridica.md`](../../docs/escrita-humana-juridica.md).
- **Foco:** narrativa deve soar como descrição honesta de fato, não como peça embelezada. Sem "restou comprovado", sem "configura-se claramente", sem trigramas. Voz neutra, factual, ancorada em dia/lugar/pessoa.

### Passo 8 — Entrega
- **Ação:** apresenta dossiê em formato estruturado.
- **Próximos passos sugeridos:**
  - Se caso aceitável → "Quer redigir contrato de honorários? (chama [[gerar-contrato]] tipo honorários)"
  - Se caso aceitável e há prazo → "Quer agendar lembrete e começar peça? (encaminha pra [[construir-peticao]])"
  - Se há lacunas críticas → "Lista de informações faltantes pra coletar antes da próxima consulta."
  - Se caso recusável → "Carta de declinatória educada (chama [[gerar-contrato]] tipo declinatória)."

## 3. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Modo (presencial/retrospectivo) | T1 | Sim | "Cliente na tela ou já atendeu?" | Default: retrospectivo. |
| 2 | Identificação inicial do tema | T1 | Opcional | "Tem ideia do tema?" | Detecta no relato. |
| 3 | Identificação do cliente | T2 | Sim | "Quem é? PF/PJ? Qualificação básica?" | Não prossegue — sem qualificação, sem dossiê. |
| 4 | Contraparte | T2 | Opcional | "Já se sabe a contraparte?" | Pode emergir no relato. |
| 5 | Demanda declarada | T2 | Sim | "O que ele veio buscar?" | Não prossegue. |
| 6 | Relato livre | T3 | Sim | (presencial: instrução; retrospectivo: pergunta direta) | Não prossegue — sem relato, sem briefing. |
| 7 | Documentos em mãos | T3 | Sim | "Documentos que ele já trouxe?" | Aceita "nenhum" e segue. |
| 8 | Documentos em casa | T3 | Recomendado | "Documentos que ele disse ter mas não trouxe?" | Pula. |
| 9 | Documentos a produzir | T3 | Opcional | "Documentos úteis que não existem?" | Skill levanta sozinha na sondagem. |
| 10 | Testemunhas | T3 | Opcional | "Há testemunhas? Disposição em depor?" | Pula. |
| 11 | Cross-check áreas vedadas | T4 | Auto | (silencioso vs perfil) | — |
| 12 | Cross-check conflito interesse | T4 | Auto | (silencioso vs base) | — |
| 13 | Dados sensíveis terceiros | T4 | Auto + confirma | (detectado) "Esse dado de terceiro é essencial?" | Pula. |
| 14 | Decisão final (aceitar/declinar/condicionar) | Decisão | Sim | (apresenta diagnóstico, pede decisão) | Não prossegue. |

## 4. Outputs

### Saída principal: Dossiê do caso (markdown estruturado)

- **Formato:** markdown.
- **Origem do template:** `assets/templates/dossie-caso.md`.
- **Estrutura (ToC):**
  1. Identificação (cliente, contraparte, terceiros).
  2. Demanda declarada.
  3. Narrativa cronológica numerada (vinda de [[extrair-fatos]]).
  4. Quadro de documentos (em mãos / em casa / a produzir / inexistente).
  5. Testemunhas.
  6. Pontos de atenção (T4).
  7. Recomendação de próximo passo.
  8. Anexo: dados pessoais sensíveis identificados (lista pra revisão LGPD na peça).
- **Critério de aceite:**
  - [ ] Cliente qualificado (PF: nome, CPF, profissão, estado civil; PJ: razão, CNPJ, representante).
  - [ ] Narrativa cronológica (ainda que com lacunas marcadas).
  - [ ] Documentos classificados em pelo menos 2 das 4 categorias.
  - [ ] Pontos de atenção registrados ou justificativa "nenhum sinal detectado".
  - [ ] Recomendação de próximo passo clara.

### Saídas auxiliares

- **Lista de informações faltantes** pra coletar antes da próxima consulta.
- **Sinalização de conflito de interesse** (quando detectado).
- **Sinalização de áreas vedadas** (quando o caso cai fora do escopo do escritório).
- **Sugestão de honorários** (quando há tabela seccional cadastrada no perfil).

## 5. Orquestração

### 5.1 Inputs vindos de outras skills (contrato de entrada)

- `perfil_escritorio` (de [[configurar-escritorio]]): áreas atendidas/vedadas, posicionamento.
- `base_clientes_historico` (de [[base-conhecimento]] quando existir): pra cross-check de conflito de interesse.
- `tabela_honorarios` (de [[base-conhecimento]]): pra sugestão de honorários.

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| [[configurar-escritorio]] | Fallback (conditional) | 1 | Se perfil ausente |
| [[extrair-fatos]] | Parallel | 4 | Sempre — começa a estruturar enquanto sondagem segue |
| `dr-claudio-<nicho>` (satélite) | Conditional | 4 | Se satélite da área detectada está instalado — injeta sondagens específicas |
| [[gerar-contrato]] | Sequential (sugestão) | 8 | Se advogado decide aceitar e quer contrato de honorários |
| [[construir-peticao]] | Sequential (sugestão) | 8 | Se advogado decide aceitar e há prazo correndo |

### 5.3 Skills que chamam esta

- Invocação direta do advogado em consulta nova.
- Skills de família **Captação** (`captar-djen`) quando uma publicação detectada gera lead novo que precisa ser briefado.
- Skills de família **Comercial** (futuro) pra qualificação inicial antes do pipeline.

## 6. Tratamento de erros e lacunas

| Situação | Camada | Comportamento | Mensagem ao advogado |
|----------|--------|---------------|----------------------|
| Perfil do escritório ausente | T0 | Fallback [[configurar-escritorio]] | "Preciso conhecer o escritório. 3 perguntas." |
| Caso cai em área vedada | T4 | 🚨 Sinaliza | "Esse caso é de [área], que está nas áreas que vocês não atendem. Quer roteiro de declinatória ou indicação?" |
| Conflito de interesse detectado | T4 | 🚨 Pausa | "Contraparte [X] foi cliente do escritório no caso [Y]. Pausa pra decisão da banca antes de seguir." |
| Cliente sem CPF/CNPJ informado | T2 | Pede | "Sem qualificação completa, dossiê fica incompleto. Tem o documento dele?" |
| Relato incoerente/contraditório | T3 | Marca + pergunta | "Identifiquei contradição entre item 3 e item 7. Pode esclarecer?" |
| Cliente revela admissão de fraude/crime | T4 | 🚨 Pausa estratégica | "Cliente admitiu [conduta]. Antes de aceitar o caso, vale revisão estratégica — pode comprometer tese ou ter implicações éticas." |
| Cliente quer resultado impossível ("eu quero que ele vá preso") | T4 | Orientação franca | "Esse resultado não está no nosso alcance. Posso registrar a expectativa e orientar sobre o que **é** alcançável." |
| Prazo material correndo | T4 | ⚠️ Urgência | "Prescrição/decadência pode estar próxima. Vamos confirmar a data exata antes de qualquer coisa." |
| Cliente entrega documento com dado sensível de terceiro | T4 | Sinaliza | "Documento [X] contém CPF/dado médico de terceiro não-parte. Anote pra anonimizar na peça." |

## 7. Exemplos reais

### Exemplo 1 — Consulta retrospectiva consumidor (caminho feliz)

**Cenário:** Advogado de cível-consumidor já atendeu cliente. Quer estruturar pra avaliar se vale entrar.

**Diálogo abreviado:**

> [T0] Skill: [carrega perfil — escritório SP, cível/consumidor é área primária]
>
> [T1] Skill: "Presencial ou retrospectivo? Tema?"
> Adv: "Retrospectivo. Cobrança indevida por banco."
>
> [T2] Skill: "Cliente?"
> Adv: "PF, José Pereira, 52a, professor, casado."
> Skill: "Contraparte?"
> Adv: "Banco X."
> Skill: "Demanda declarada?"
> Adv: "Quer que o banco pare de cobrar e devolva o que pagou. Ele acha que pode ter dano moral."
> Skill: Diagnóstico inicial ✅
>
> [T3] Skill: "Me conta o caso."
> Adv: [conta — desconto indevido em conta corrente desde 2024, ligações de cobrança, recusa do banco em explicar]
> Skill: [chama extrair-fatos em paralelo] [sondagem cível] "Tem contrato de qualquer serviço com o banco? Tentativa de SAC/ouvidoria? Inscrição em SPC/Serasa?"
> Adv: "Cliente nunca contratou esse serviço, fez SAC 3× sem resolução, sem negativação até agora."
>
> [T3 — docs] Skill: "Documentos?"
> Adv: "Em mãos: extratos. Em casa: protocolos de SAC. A produzir: prova de tentativa amigável (envio AR). Inexistentes: contrato (porque ele jura nunca ter assinado)."
>
> [T4] Skill: [cross-checks silenciosos — sem conflito, sem área vedada, sem dado sensível em excesso] ✅
>
> [Passo 7] Skill: [gera dossiê]
> [Passo 7.5] Skill: [anti-IA pass — narrativa OK, factual, sem floreios]
>
> [Passo 8] Skill: "Caso aceitável. Tese forte (cobrança indevida + CDC art. 42). Possível dano moral se houver negativação ou exposição. Recomendação: aceitar, propor honorários por êxito 30% + custas. Quer que eu chame [[gerar-contrato]] tipo honorários?"
> Adv: "Sim."

**Saída final (trecho do dossiê):**
```markdown
## Identificação
- Cliente: José Pereira, PF, CPF a confirmar, 52 anos, professor, casado.
- Contraparte: Banco X.

## Demanda declarada
Cessar cobrança indevida + devolução de valores + (possível) dano moral.

## Narrativa cronológica
1. 03/2024 — Primeiro desconto não reconhecido na conta corrente do cliente.
2. 04/2024 — Cliente liga pro SAC (1ª vez), protocolo nº [a confirmar]. Banco diz que "vai apurar".
3. ...

## Documentos
| Status | Documento |
|---|---|
| Em mãos | Extratos 03/2024 a 05/2026 |
| Em casa | Protocolos SAC (3) |
| A produzir | Notificação extrajudicial via AR |
| Inexistente | Contrato (cliente alega nunca ter assinado) |

## Pontos de atenção
- Sem negativação SPC/Serasa até o momento — fortalece tese de cobrança indevida mas reduz pedido de dano moral.
- Tentativa amigável documental (AR) é recomendável **antes** do ajuizamento.

## Recomendação
Aceitar. Honorários sugeridos: 30% êxito + custas (alinhado com tabela OAB/SP).
```

---

### Exemplo 2 — Consulta presencial com conflito de interesse detectado

**Cenário:** Advogada trabalhista (polo passivo, defesa de empresa) recebe cliente novo querendo ajuizar reclamatória contra ex-empregadora. Cliente está na sala.

**Diálogo abreviado:**

> [T0] Skill: [carrega perfil — escritório só atende polo passivo trabalhista]
>
> [T1] Skill: "Presencial. Tema?"
> Adv: "Cliente quer reclamatória trabalhista contra ex-empregadora."
>
> [T4 — IMEDIATO] Skill: 🚨 "Perfil do escritório indica atuação **apenas em polo passivo trabalhista** (defesa de empresa). Esse cliente quer estar no polo **ativo** — caso fora do escopo. Posso te ajudar com:
> 1. Roteiro de declinatória educada agora mesmo, com indicação pra escritório parceiro.
> 2. Ou seguir com briefing pra entender se há alguma adaptação (consultoria trabalhista pra empregador que vai dispensar — mudança de foco)."
>
> Adv: "Vamos com a opção 1. Carta de declinatória."
>
> Skill: "Encaminho pra [[gerar-contrato]] tipo declinatória, com indicação. Tem escritório parceiro de referência?"
> Adv: "Sim, Dr. Pedro Costa."
> Skill: [encaminha pra gerar-contrato]

**Saída final:**
Não há dossiê completo — caso encerrado em T4 com declinatória. Skill registrou no histórico do escritório:
```markdown
## Caso recusado em briefing inicial
- Data: 2026-06-05
- Motivo: fora do escopo (polo ativo trabalhista)
- Ação: declinatória + indicação pra Dr. Pedro Costa
```

## 8. Notas éticas e jurídicas

- **OAB:** o briefing **não substitui** consulta jurídica formal — é instrumento de organização do que foi conversado. Se a recomendação final é declinatória, o escritório tem dever de orientar com clareza (indicação a colega ou informação sobre auto-defesa via Defensoria, quando aplicável).
- **Sigilo profissional:** todo conteúdo do briefing é confidencial. **Mesmo em caso recusado**, o sigilo continua. Skill não envia nada pra fora do ambiente local.
- **LGPD:** dados pessoais sensíveis identificados ficam marcados no anexo do dossiê pra **anonimização posterior** na peça (não na consulta, onde precisam estar completos pra avaliação).
- **Conflito de interesse:** detecção é apoio à decisão, não decisão automática. **Decisão final de aceitar ou não o caso é da banca.**
- **Cara de IA na narrativa:** dossiê pode parecer relatório técnico (e é), mas a narrativa cronológica precisa soar como observação honesta de fato. Sem floreios, sem "restou demonstrado", sem trigramas. Passo 7.5 garante isso.

---

## Recursos bundled

- `assets/templates/dossie-caso.md` — esqueleto do dossiê (a popular).
- `assets/templates/sondagens-por-area.md` — banco de perguntas dirigidas por área (cível, trabalhista, família, previdenciário, empresarial) usado no Passo 4 (a popular).
- `references/sinais-conflito-interesse.md` — guia de detecção e protocolo de decisão (a popular).
- `references/lgpd-em-briefing.md` — como tratar dados sensíveis revelados em consulta (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
