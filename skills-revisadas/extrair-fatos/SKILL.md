---
name: extrair-fatos
description: "Transforma um relato bruto (texto livre, áudio transcrito, mensagens do cliente, anotações) em narrativa cronológica numerada, com lacunas e contradições apontadas e cada fato ligado à sua fonte, pronta para peça, parecer ou análise de prova. Use quando o advogado disser \"organiza esses fatos\", \"numera os fatos\", \"monta a cronologia do caso\", \"o relato está confuso\", \"transforma isso em narrativa\". Não use quando o relato ainda não existe (briefing-cliente), para qualificar juridicamente os fatos (redigir-parecer ou construir-peticao), para avaliar a força das provas (analisar-documentos) nem para o dossiê de subsídios que a própria parte entrega ao advogado (pontos-relevantes)."
metadata:
  type: skill
  area: nucleo
  versao: 0.2.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
  precisa_perfil_escritorio: true
  gera_peca_publica: false
  manipula_dados_pessoais: true
  camadas_elicitation_usadas: [T0, T1, T3]
  bundled_resources:
    references: true
    assets: true
    scripts: false
  gera_texto_livre: true
---

# Extrair Fatos

> Transforma relato confuso (do cliente, da testemunha, do advogado depois da consulta) em narrativa limpa, **numerada, cronológica, com cada fato ancorado em data e prova quando possível** — e com as lacunas e contradições explicitamente marcadas em vez de escondidas.

## 1. Quando usar / Quando NÃO usar

**Use quando:**
- Há relato livre (texto, transcrição de áudio, mensagem) que precisa virar narrativa estruturada.
- A peça em construção precisa de "Dos Fatos" bem encadeado.
- Você suspeita de contradições internas no relato e quer mapeá-las antes de avançar.
- Recebeu relato de testemunha e precisa estruturar pra cotejar com outras versões.
- Recebeu transcrição de áudio de WhatsApp/depoimento e quer fato-a-fato numerado.

**NÃO use quando:**
- Não há relato ainda — colete primeiro com [[briefing-cliente]].
- Quer **interpretar** os fatos juridicamente (calificar como negligência, abuso, etc.) → use [[redigir-parecer]] ou [[construir-peticao]].
- Quer só **resumir** sem ordenar cronologicamente → resumo livre não é o foco desta skill.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight)
- **Ação:** carregar perfil do escritório (voz pra narrativa — mais factual ou pouco mais elaborada, conforme o padrão da casa).
- **Decisão:** se perfil ausente → fallback [[configurar-escritorio]] express.

### Passo 2 — Camada 1 (triagem leve)
Uma pergunta:
- "Cola o relato aqui, ou aponta o arquivo. E me diz: é relato **do cliente**, **de testemunha**, ou **anotação do advogado** depois da consulta?"

**Tipo de relato muda o tratamento:**
- **Cliente** → narrativa em 3ª pessoa, voz neutra, fatos como ele relatou (skill não inventa nem julga).
- **Testemunha** → preserva subjetividade da testemunha ("a testemunha relata que…").
- **Anotação do advogado** → já vem mais técnica; skill organiza sem alterar terminologia jurídica.

### Passo 3 — Camada 3 (tática) — Processamento

#### 3.1. Segmentação
- **Ação:** quebrar o texto em **eventos discretos**.
- Cada evento ganha: ação central (verbo), atores envolvidos, data (precisa, aproximada, "antes de X", "depois de Y", desconhecida) e prova/ancoragem mencionada (documento, testemunha, ausência).

#### 3.2. Ordenação cronológica
- **Ação:** ordenar por data.
- **Tratamento de datas vagas:** "no início de 2024", "uns três meses depois", "antes do natal" — skill mantém a vagueza marcada (`~03/2024`, `~3 meses após [evento N]`), nunca chuta data precisa.

#### 3.3. Numeração
- Cada evento ganha número sequencial: 1, 2, 3...
- Sub-eventos relacionados ganham notação 3a, 3b, 3c (sem virar lista IA-pesada).

#### 3.4. Detecção de lacunas
- **Ação:** identificar pontos onde o relato pula:
  - Períodos sem evento entre dois eventos numerados.
  - Eventos mencionados como "depois" mas sem antecedente claro.
  - Referências a documento que não foi descrito.
  - Referências a pessoa que não foi apresentada.

Cada lacuna vira **marca explícita** no resultado: `[LACUNA: período entre 03/2024 e 06/2024 sem evento relatado]`.

#### 3.5. Detecção de contradições
- **Ação:** identificar inconsistências internas:
  - Mesma data com dois eventos incompatíveis.
  - "Cliente nunca contratou" + "cliente assinou contrato no SAC".
  - Atribuição de fala/ação a pessoa em dois momentos incompatíveis.

Cada contradição vira **marca explícita**: `[CONTRADIÇÃO: item 3 diz X, item 7 diz Y]`.

### Passo 3.5 — Anti-IA pass interno
- **Ação:** reler a narrativa aplicando o checklist de [`docs/escrita-humana-juridica.md`](../../docs/escrita-humana-juridica.md).
- **Foco específico desta skill:**
  - Sem qualificação jurídica embutida no fato ("o réu cometeu fraude" — não, isso é interpretação). Use: "o réu enviou e-mail dizendo X" + lacuna/contradição se for o caso.
  - Sem floreios ("ato injurioso", "conduta nefasta"). Use: "o réu disse Y" e deixa a peça depois fazer a qualificação.
  - Sem gerúndios em sequência ("contribuindo, demonstrando, ressaltando").
  - Sem synonym cycling pra parte (mantém "o cliente" ou "o autor" consistente, não rotaciona).
  - Sem voz passiva escondendo agente ("foi-lhe enviado" → "Banco X enviou ao cliente").

### Passo 4 — Entrega
- **Ação:** apresenta:
  - Narrativa numerada cronológica.
  - Quadro de lacunas (lista de itens a investigar/perguntar ao cliente).
  - Quadro de contradições (lista de itens a esclarecer).
  - Sugestão de ação: "Apresenta as lacunas pro cliente na próxima consulta? Posso gerar perguntas direcionadas."

## 3. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Relato bruto | T1 | Sim | "Cola aqui ou aponta o arquivo." | Não prossegue. |
| 2 | Tipo de relato | T1 | Sim | "Do cliente, testemunha ou anotação do advogado?" | Default: "do cliente". |
| 3 | Documentos mencionados | T3 | Opcional | "Lista os documentos que ele cita (se houver)?" | Skill extrai do próprio relato. |
| 4 | Pessoas mencionadas | T3 | Opcional | "Lista das pessoas relevantes além das partes?" | Skill extrai do próprio relato. |

> Esta skill é **enxuta de elicitation**. Não roda T2 (estratégica) nem T4 (risco) — quem faz isso é a skill que chamou esta (briefing-cliente, construir-peticao). Aqui o trabalho é puramente estrutural.

## 4. Outputs

### Saída principal: Narrativa cronológica numerada

- **Formato:** markdown.
- **Origem do template:** `assets/templates/narrativa-base.md`.
- **Estrutura (ToC):**
  1. Cabeçalho (origem do relato: cliente/testemunha/advogado; data da coleta).
  2. Narrativa numerada.
  3. Quadro de lacunas.
  4. Quadro de contradições.
  5. Perguntas sugeridas pra próxima consulta (quando há lacunas).
- **Critério de aceite:**
  - [ ] Todos os eventos numerados sequencialmente.
  - [ ] Datas marcadas como precisas (`03/04/2024`), aproximadas (`~03/2024`) ou ancoradas em outros eventos (`~3 meses após item 2`).
  - [ ] Cada evento mantém **ação central + atores + data + ancoragem em prova** (quando o relato dá esses elementos).
  - [ ] Zero qualificação jurídica embutida ("fraude", "negligência", "abuso"). Apenas fato.
  - [ ] Lacunas explicitamente marcadas (não escondidas).
  - [ ] Contradições explicitamente marcadas (não silenciadas).

### Saídas auxiliares

- **Lista de perguntas direcionadas** pra próxima consulta (quando há lacunas).
- **Diff visual** (se o relato veio com versões/iterações).

## 5. Orquestração

### 5.1 Inputs vindos de outras skills (contrato de entrada)

- `relato_bruto` (de [[briefing-cliente]]): texto coletado em consulta.
- `documento_origem` (de leitura de PDF/áudio transcrito): conteúdo que veio de outro processo.

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| [[configurar-escritorio]] | Fallback (conditional) | 1 | Se perfil ausente |

> Esta skill **não chama outras** no fluxo principal. É uma skill de transformação pura.

### 5.3 Skills que chamam esta

- [[briefing-cliente]] — Passo 4 (paralelo), pra estruturar relato enquanto sondagem segue.
- [[construir-peticao]] — Passo 4 (sequential), pra "Dos Fatos" da peça.
- [[redigir-parecer]] — Passo de fundamentação fática.
- [[analisar-documentos]] — quando o documento contém narrativa (e-mail, ata, depoimento).

## 6. Tratamento de erros e lacunas

| Situação | Camada | Comportamento | Mensagem ao advogado |
|----------|--------|---------------|----------------------|
| Perfil ausente | T0 | Fallback [[configurar-escritorio]] | "Preciso conhecer o escritório. 3 perguntas." |
| Relato vazio ou só cabeçalho | T1 | Pede mais | "O relato só tem [N] linhas. Tem mais conteúdo, ou começo já com isso?" |
| Relato em áudio sem transcrição | T1 | Orientação | "Preciso de texto. Use [serviço de transcrição] e cola aqui." |
| Mais de 50 eventos no relato | T3 | Avisa | "Relato gera narrativa de [N] eventos. Vai ficar denso — quer que eu agrupe sub-eventos sob eventos principais?" |
| Datas todas vagas (sem nenhuma data precisa) | T3 | Sinaliza | "Não há nenhuma data precisa. Cronologia vai ser relativa. Lista de perguntas anexa pra você confirmar com cliente." |
| Relato em 1ª pessoa do cliente | T1 | Converte pra 3ª | "Estou convertendo pra 3ª pessoa ('o cliente relata que...'). Tudo bem?" |
| Contradição grave (mais que duas) | T3 | Marca + alerta | "Identifiquei [N] contradições. Antes de seguir pra peça, vale esclarecer com cliente — listo perguntas." |
| Relato traz qualificação jurídica do cliente ("foi uma fraude") | T3 | Preserva mas marca | Mantém citação do cliente entre aspas + nota "cliente qualifica como 'fraude' (qualificação a confirmar pela tese jurídica)". |
| Documento mencionado sem detalhamento | T3 | Lista pendência | "Item N cita 'o contrato'. Cliente não descreveu qual contrato. Pendente: identificar." |

## 7. Exemplos reais

### Exemplo 1 — Relato de cliente cível-consumidor (caminho feliz)

**Cenário:** Advogado tem anotação que digitou após consulta com o cliente José Pereira (caso do Exemplo 1 de briefing-cliente). O relato veio mais ou menos cronológico mas com lacunas e uma confusão de data.

**Input bruto:**
> "Cliente disse que começou a perceber descontos esquisitos na conta dele no comecinho de 2024, parece que março. Ele ligou no SAC, falou com uma atendente que prometeu resolver, mas a cobrança continuou. Aí ele ligou de novo, em maio acho, com outra atendente. Em algum momento desse meio do ano ele recebeu uma carta da própria gerência prometendo investigar. Nunca recebeu retorno. Tentou um terceiro contato em janeiro de 2026, sem resolução. Em fevereiro de 2026 a cobrança ainda está rolando."

**Diálogo abreviado:**

> [T0] Skill: [carrega perfil]
>
> [T1] Skill: "Tipo do relato?"
> Adv: "Anotação minha depois da consulta com o cliente."
>
> [T3] Skill: [segmenta, ordena, numera, detecta lacunas]
>
> [Passo 3.5] Skill: [anti-IA pass — sem floreios, sem qualificação, factual]
>
> [Passo 4] Skill: "Pronto. 6 eventos, 3 lacunas marcadas, 0 contradições. Lista de 4 perguntas pra próxima consulta."

**Saída final:**

```markdown
# Narrativa cronológica — cliente José Pereira

**Origem:** anotação do advogado após consulta de 02/06/2026.

## Eventos

1. **~03/2024** — Cliente começa a notar descontos não reconhecidos na conta corrente do Banco X.
   - *Prova/ancoragem:* extratos bancários (mencionados pelo cliente).
   - *[LACUNA: valor e descrição do primeiro desconto não detalhados pelo cliente]*

2. **~03/2024 ou pouco depois** — Cliente liga pro SAC do Banco X (1ª vez), atende uma atendente não identificada, que promete "resolver".
   - *Prova/ancoragem:* protocolo SAC (cliente mencionou ter os números em casa).
   - *[LACUNA: nome ou identificação da atendente; teor exato da promessa]*

3. **05/2024 (aproximada)** — Cliente liga pro SAC pela 2ª vez. Atendente diferente. Promessa similar.
   - *Prova/ancoragem:* segundo protocolo.

4. **~06/2024 a 07/2024 (período aproximado)** — Cliente recebe carta da gerência do Banco X prometendo "investigar".
   - *Prova/ancoragem:* a carta (cliente mencionou que tem em casa).
   - *[LACUNA: data exata da carta]*

5. **01/2026** — Cliente faz 3ª tentativa de contato. Sem resolução.
   - *Prova/ancoragem:* terceiro protocolo.

6. **02/2026 — em curso** — Cobrança não reconhecida segue sendo lançada na conta do cliente.
   - *Prova/ancoragem:* extratos mais recentes.

## Quadro de lacunas

| # | Lacuna |
|---|---|
| L1 | Período entre 07/2024 e 12/2025 sem evento relatado (18 meses de silêncio). |
| L2 | Valor exato e descrição do primeiro desconto (item 1). |
| L3 | Identificação das atendentes e teor das promessas (itens 2 e 3). |
| L4 | Data exata da carta da gerência (item 4). |

## Quadro de contradições

Nenhuma identificada.

## Perguntas sugeridas pra próxima consulta

1. Entre 07/2024 e 12/2025, houve algum contato com o banco que não foi mencionado? Algum outro desconto pontual? Tentativa de cancelar conta?
2. Qual o valor do primeiro desconto, e o que vinha escrito na descrição do extrato?
3. Você tem os protocolos do SAC fisicamente? (Pra anexar como prova.)
4. A carta da gerência tem data? Veio por correio comum, AR, ou e-mail?
```

---

### Exemplo 2 — Relato de testemunha com contradição interna

**Cenário:** Advogado trabalhista vai usar testemunha em audiência. Ex-colega do reclamante mandou áudio de 4 minutos pelo WhatsApp. Advogado transcreveu e quer estruturar pra preparar a oitiva.

**Input bruto (resumido):**
> "Eu trabalhei com o João, ele era encarregado. A gente entrava 7h, ia até 18h direto, sem hora de almoço. Bom, na verdade tinha almoço sim, era uns 30 minutos, a gente comia rápido. Mas era pouco. O patrão sempre apertava a gente pra produzir. Em 2023 o João foi mandado embora sem motivo. Ele tava de licença saúde quando isso aconteceu, ele tinha um problema na coluna. Aí ele entrou com ação."

**Diálogo abreviado:**

> [T1] Skill: "Tipo? Testemunha?"
> Adv: "Sim, ex-colega do reclamante."
>
> [T3] Skill: [segmenta — pega que a testemunha contradiz a si mesma sobre hora de almoço]
>
> [Passo 3.5] Skill: [anti-IA pass]
>
> [Passo 4] Skill: "Narrativa pronta. 5 eventos, 1 lacuna, 1 contradição grave (sobre intervalo de almoço — pode comprometer credibilidade da testemunha em audiência)."

**Saída final (trecho):**

```markdown
# Narrativa cronológica — testemunha [nome]

**Origem:** transcrição de áudio WhatsApp recebido em 30/05/2026.
**Voz:** testemunha em 1ª pessoa, preservada (uso de "a testemunha relata que" no cabeçalho de cada bloco).

## Eventos

1. **Período de [data início a confirmar] a [data fim a confirmar]** — A testemunha relata que trabalhou junto com o reclamante João na empresa [a confirmar]. João exercia função de encarregado.
   - *[LACUNA L1: período exato de convivência laboral]*

2. **Período da convivência** — A testemunha relata que a jornada se estendia de 7h às 18h.
   - *[CONTRADIÇÃO C1: em um momento diz "direto, sem hora de almoço" e logo depois diz "tinha almoço sim, era uns 30 minutos". A testemunha precisa esclarecer em audiência se havia intervalo de 30min ou se não havia.]*

3. **Durante a convivência** — A testemunha relata que o patrão "sempre apertava" pra produzir.

4. **2023** — A testemunha relata que o reclamante João foi dispensado.
   - Sub-fato 4a: à época da dispensa, segundo a testemunha, o reclamante estava em licença-saúde por problema na coluna.

5. **Posterior a 4** — A testemunha relata que o reclamante ingressou com ação trabalhista.

## Quadro de contradições

| # | Contradição |
|---|---|
| C1 | Item 2 — testemunha afirma simultaneamente que "não tinha hora de almoço" e que "tinha almoço de 30 minutos". **Em audiência, essa contradição pode ser explorada pela defesa pra abalar credibilidade.** |

## Recomendação ao advogado

Antes da audiência: alinhar com a testemunha a versão consistente sobre intervalo. Se houver intervalo de 30 minutos (o que ainda gera hora-extra residual se a jornada total era 7h-18h sem outro intervalo), enquadrar isso desde a primeira pergunta.
```

## 8. Notas éticas e jurídicas

- **OAB:** narrativa cronológica é apoio técnico. **Não substitui** o exercício crítico do advogado sobre a versão do cliente. A skill **não inventa** fato — quando não há informação, marca lacuna; quando há contradição, marca; nunca preenche por dedução estilizada.
- **LGPD:** o relato pode conter dados sensíveis (saúde, religião, opção política, financeiro). A skill mantém os dados na narrativa porque são necessários pra avaliação. **Anonimização pra peça vem depois** (em construir-peticao, via revisor-senior).
- **Fidelidade ao relato:** a skill **traduz, ordena e marca lacunas/contradições** — não interpreta nem qualifica juridicamente. "Cliente diz que o réu praticou fraude" vira evento citando a fala do cliente entre aspas; **não vira** "o réu cometeu fraude". A qualificação jurídica é trabalho da peça/parecer.
- **Sigilo profissional:** relato é confidencial. Skill opera local. Nada sai do ambiente do advogado.
- **Cara de IA na narrativa:** narrativa cronológica é onde a IA mais facilmente vira ornamental ("restou claro", "evidenciou-se", "demonstrou-se"). Passo 3.5 garante voz factual.

---

## Recursos bundled

- `assets/templates/narrativa-base.md` — esqueleto do output (a popular).
- `references/marcadores-temporais-pt-br.md` — vocabulário pra datas vagas em português ("início do ano", "lá pelo meio", "tempos depois") com tradução pra notação cronológica controlada (a popular).
- `references/qualificacao-jurica-vs-fato.md` — guia de quando uma palavra vira qualificação e deve ser deslocada pra peça (a popular).

## Resiliência de apoios (references/, assets/, scripts/)

Os arquivos citados nesta skill em `references/`, `assets/` e `scripts/` são apoios, não pré-requisitos. Se algum não existir na instalação do usuário:

- **NUNCA** trate a ausência como erro, não recuse a tarefa e não recomende desinstalar o plugin. A skill é autossuficiente: o conhecimento essencial está neste SKILL.md.
- **references/ ou assets/ ausente** → prossiga com o conhecimento embutido nesta skill e gere o conteúdo equivalente do zero, no padrão descrito aqui. Avise em uma linha: "Apoio `<arquivo>` não encontrado — usei o padrão embutido da skill."
- **scripts/ ausente (skills de cálculo)** → faça o cálculo manualmente MOSTRANDO toda a memória de cálculo (cada parcela, fórmula e arredondamento, passo a passo) e sinalize com destaque: "Cálculo feito sem o script determinístico — confira a aritmética antes de usar." Nunca entregue número seco sem a conta aberta.
