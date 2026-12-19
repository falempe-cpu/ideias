# Escrita Humana no Português Jurídico Brasileiro

> Como evitar que peças, pareceres, contratos e copy gerados pelas skills do projeto saiam com **cara de IA**. Base: padrões da skill `humanizer` (Anthropic, derivada do guia "Signs of AI writing" da Wikipedia) traduzidos pro contexto jurídico brasileiro.
>
> **Por que importa:** juízes, desembargadores e adversários estão treinando o olho pra detectar texto gerado por IA. Peça "boa demais", "redonda demais", "cheia de cumpre destacar" perde credibilidade — e em alguns tribunais já gerou despachos pedindo declaração de autoria. No marketing jurídico, padrão IA + Prov. 205/2021 = dupla armadilha.

---

## A pergunta do filtro final

Antes de entregar qualquer texto, a skill geradora pergunta a si mesma:

> **"O que faz o texto abaixo soar obviamente gerado por IA?"**

Lista os sinais. Reescreve. **Esse é o anti-IA pass** que toda skill geradora (`construir-peticao`, `redigir-parecer`, `gerar-contrato`, skills de marketing) faz **antes** da entrega — e que o [[revisor-senior]] confere por cima.

---

## Os 3 grupos de padrões

Os 29 sinais da humanizer, no contexto jurídico, se dividem em:

### Grupo 1 — Vícios IA puros (sempre evitar)

Padrões que **não existem no português jurídico de qualidade** e só aparecem em texto gerado. Cortar sem dó.

### Grupo 2 — Jargão jurídico legítimo (manter quando faz sentido)

Coisas que **soam IA por fora** mas são tradição honesta no português jurídico brasileiro. Manter quando o contexto pede. O sinal de problema é **acúmulo** e **uso ornamental**.

### Grupo 3 — Zona cinzenta (decisão por contexto)

Padrões que podem ser virtude ou vício dependendo do tipo de peça e do destinatário (juiz, parte adversa, cliente leigo, leitor de blog).

---

## Grupo 1 — Vícios IA puros no jurídico

### 1.1 Inflar significância e legado

❌ "O instituto da responsabilidade civil **constitui um dos pilares fundamentais** do direito privado brasileiro, **representando uma evolução milenar** do pensamento jurídico, **marcando um momento decisivo** no entendimento das relações sociais."

✅ "Responsabilidade civil: obrigação de reparar dano causado a outrem. Disciplinada pelos arts. 186 e 927 do CC."

> **Bandeira vermelha:** "pilar fundamental", "marco histórico", "evolução milenar", "momento decisivo", "pedra angular", "alicerce", "legado", "transformação paradigmática".

### 1.2 Análises -ndo superficiais

❌ "A jurisprudência consolida-se, **demonstrando** o entendimento dos tribunais, **reforçando** a tese aqui defendida, **ressaltando** a importância do princípio em comento."

✅ "A jurisprudência reforça a tese: STJ AgInt 12345/SP (2024), Súmula 149."

> **Bandeira vermelha:** chuva de gerúndios em sequência ("demonstrando, reforçando, ressaltando, evidenciando, contribuindo, refletindo"). Um por parágrafo é OK. Cinco é IA.

### 1.3 Variação elegante (synonym cycling)

❌ "O autor sofreu o dano. A parte autora teve seu direito violado. O demandante busca a reparação. O requerente postula a indenização. O postulante pleiteia..."

✅ "O autor sofreu o dano e pede reparação."

> **Sinal:** se o texto cita a mesma parte com 4 sinônimos diferentes em 2 parágrafos, é IA tentando "não repetir".

### 1.4 Falsas escalas (false ranges)

❌ "Desde os pretores romanos até os tribunais contemporâneos, do Código de Hamurabi à Constituição Cidadã, do BGB alemão ao CC brasileiro..."

✅ "O instituto evoluiu do direito romano e ganhou redação atual nos arts. 186 e 927 do CC."

### 1.5 Hedge excessivo

❌ "Em que pese a possibilidade de eventual entendimento diverso por parte de alguns operadores do direito, sob certas circunstâncias..."

✅ "Há divergência minoritária no TJSP, mas a posição majoritária do STJ é clara."

### 1.6 Regra de três forçada

❌ "Pedimos que Vossa Excelência **acolha, defira e provimento** ao presente recurso, conferindo **celeridade, eficiência e segurança jurídica**, garantindo **justiça, equidade e razoabilidade** ao caso."

✅ "Pedimos provimento ao recurso pelas razões expostas."

> O jurídico tem trigramas tradicionais ("douta, salutar e necessária"; "egrégio Tribunal"; "data venia") — mas IA empilha trigramas a cada parágrafo. Use 1 quando faz sentido. Nunca dois seguidos.

### 1.7 Tropos de autoridade

❌ "**A questão de fundo, em sua essência,** reside na ponderação entre princípios constitucionais conflitantes."

✅ "A questão é como conciliar o direito à intimidade com o direito à informação."

> **Bandeira vermelha:** "no cerne da questão", "em sua essência", "fundamentalmente, o que se discute", "o que realmente importa".

### 1.8 Atribuições vagas

❌ "Doutrina e jurisprudência amplamente reconhecem que..."
❌ "Não são poucos os juristas que defendem..."
❌ "Tem-se entendido que..."

✅ "Tepedino (Comentários ao CC, 2023) e o STJ no REsp 1.234.567/RS sustentam que..."

> Cite **nome e fonte específica** ou não cite. Atribuição vaga é o pior dos mundos: parece autoridade mas não verifica.

### 1.9 Conclusão positiva genérica

❌ "Diante de todo o exposto, demonstrada está a procedência do pedido, restando claro que o direito assiste à parte autora. Espera-se que Vossa Excelência, em sua sabedoria, profira decisão justa e equânime."

✅ "Pelos fatos e fundamentos expostos, requer-se o provimento do pedido."

### 1.10 Em-dash em excesso

Português jurídico **não usa em-dash com frequência**. Vírgula, dois pontos e parênteses cobrem tudo. Se IA encheu o parágrafo de em-dashes, troca todos.

### 1.11 Lista com cabeçalho em negrito + dois-pontos

❌
> - **Da legitimidade:** A legitimidade ativa é manifesta.
> - **Do interesse:** O interesse processual decorre da resistência da ré.
> - **Do mérito:** No mérito, o direito assiste à autora.

✅
> Estão presentes a legitimidade ativa (o autor é titular do direito violado), o interesse processual (a ré nega a obrigação) e os elementos de mérito (arts. 186 e 927 do CC).

> Em peça processual a estrutura é diferente — usa títulos formais ("I — Dos Fatos", "II — Do Direito") e numera parágrafos. **Esses são tradicionais, não são padrão IA.** O vício é o **bullet com header em negrito** dentro do corpo do texto.

### 1.12 Emoji em qualquer ponto da peça

Nunca em peça processual, parecer ou contrato. Em copy de marketing, **só** quando o brand book do escritório autoriza explicitamente, e com moderação.

### 1.13 Aspas curvas (curly quotes) "..."

Use sempre aspas retas "...". Aspas curvas são sinal típico de geração automática.

### 1.14 Artefatos de chatbot

Nunca em entrega final: "Espero que isso ajude!", "Aqui está sua petição:", "Posso aprofundar em alguma seção?", "Claro!", "Excelente questão!".

### 1.15 Disclaimers de corte de conhecimento

❌ "Embora informações específicas sejam limitadas com base nos dados disponíveis, parece haver entendimento..."

✅ Tirar fora ou substituir por afirmação clara ancorada na fonte que você tem.

### 1.16 Tom sycophantic / servil

❌ "Excelente pergunta, Vossa Excelência. Vossa Excelência está absolutamente correta ao..."

✅ Tom institucional respeitoso, padrão (sem bajulação).

---

## Grupo 2 — Jargão jurídico legítimo (sai falso-positivo na humanizer)

A humanizer original marca como "AI vocabulary" várias palavras que no português jurídico brasileiro **são uso tradicional**. Não trate como vício.

| Palavra/expressão | Status no jurídico BR | Quando vira IA |
|---|---|---|
| `data venia` | Tradicional pra discordar de fundamentação adversa | Quando aparece 4× na mesma peça |
| `egrégio` | Tradicional pra TJ/Tribunal Superior | Quando aparece em peça de 1ª instância falando do juízo |
| `douta`, `douto` | Tradicional pra fundamentação adversa | Quando empilha com "salutar, oportuno, pertinente" |
| `in casu`, `in dubio pro reo`, `pacta sunt servanda` | Tradicional latim técnico | Quando peça tem 6 latinismos em 3 parágrafos só pra impressionar |
| `destarte`, `outrossim`, `não obstante` | Conectivos tradicionais | Quando substitui "assim", "também", "apesar disso" sem ganho semântico |
| `constitui`, `configura`, `caracteriza` | Verbos técnicos legítimos | Quando IA usa pra evitar "é" em frases simples |
| `restará comprovado`, `restou demonstrado` | Tradicional na fase recursal | Quando aparece 12× na mesma peça |
| `denota`, `evidencia`, `demonstra` | Verbos legítimos | Quando vira sufixo de gerúndio em sequência (ver §1.2) |
| `mister`, `imperioso`, `cumpre` | Tradicional | Quando substitui "é preciso", "é importante" toda vez |

**Regra geral:** o jargão jurídico é parte do código profissional. **A diferença entre uso humano e uso IA é a frequência e o propósito.** Advogado humano usa "destarte" quando precisa do conectivo. IA usa porque foi treinada em peças cheias delas e ficou viciada.

---

## Grupo 3 — Zona cinzenta

### 3.1 Voz passiva

Em peça processual, a voz passiva é **norma** em vários momentos: "Restou demonstrado que...", "Verifica-se dos autos que...". Não é vício.

**Vira vício** quando esconde o sujeito sem motivo: ❌ "Foi entendido que o caso é diferente." → ✅ "O STJ entendeu, no REsp X, que o caso é diferente."

### 3.2 Boldface

Em peça processual, **negrito em pedidos e teses principais** é padrão (ajuda a IA judicial e o juiz a captar o pedido na varredura). Não tire.

**Vira vício** quando IA marca em negrito frases aleatórias de fundamentação. Negrito serve pra destacar o que importa lido em diagonal. Use com parcimônia.

### 3.3 Trigramas

Em peça processual e parecer, trigramas honrados são tradição: "douta, salutar e necessária"; "fato, ato e situação". **Use 1-2 vezes na peça inteira, no máximo.** IA tende a empilhar trigramas a cada parágrafo.

### 3.4 Conectivos como "destarte", "outrossim"

Use **um** por seção. Se a skill tem 4 "outrossim" em 6 parágrafos, está IA-pesado. Substitua por "também", "assim", "do mesmo modo".

### 3.5 Citações em latim

Use quando agrega precisão técnica (`pacta sunt servanda`, `in casu`, `iura novit curia`). Não use por ornamentação. Regra prática: **se dá pra dizer em português sem perder precisão, diga em português**.

---

## Aplicação por tipo de saída

### Peça processual (inicial, contestação, recurso)

| Diretriz | Aplicação |
|---|---|
| Tom | Institucional, respeitoso, técnico |
| Voz passiva | Permitida na medida tradicional ("verifica-se", "restou demonstrado") |
| Latim | Quando agrega precisão; nunca ornamental |
| Trigramas | 1-2 na peça inteira |
| Negrito | Pedidos e teses principais |
| Síntese executiva | OBRIGATÓRIA no início (1 parágrafo) — pensada pra IA judicial |
| Bandeira vermelha #1 | Frases como "constitui um dos pilares fundamentais", "restou cristalino", "mister se faz consignar" |
| Bandeira vermelha #2 | Gerúndios em sequência (ressaltando, evidenciando, contribuindo) |
| Bandeira vermelha #3 | Atribuição vaga ("doutrina amplamente reconhece") sem citar |

### Parecer jurídico

| Diretriz | Aplicação |
|---|---|
| Tom | Formal mas mais analítico que peça |
| Voz | Pode usar "entendo" / "este parecerista entende" em conclusões |
| Estrutura | IRAC (Issue, Rule, Application, Conclusion) — clara |
| Trigramas | Quase nunca |
| Hedge | Apropriado quando há real divergência ("há controvérsia na doutrina"); mas com nome+fonte |
| Bandeira vermelha | Conclusão genérica positiva ("a empresa pode prosperar nesta operação") sem cenários concretos |

### Contrato

| Diretriz | Aplicação |
|---|---|
| Tom | Operacional, preciso, neutro |
| Voz passiva | Comum em cláusulas dispositivas |
| Trigramas | Nunca em cláusulas — risco de ambiguidade interpretativa |
| Boldface | Apenas em títulos de cláusulas e penalidades |
| Bandeira vermelha #1 | Adjetivos avaliativos ("excelente serviço", "qualidade superior") — sai do registro |
| Bandeira vermelha #2 | "Em conformidade com" usado 6× — substitua por "conforme" |

### Copy de marketing jurídico (família Marketing Jurídico)

**Atenção dupla:** anti-IA + Provimento 205/2021. Vícios IA frequentemente colidem com vedações éticas.

| Padrão IA | Por que é problema ético também |
|---|---|
| "Profissional renomado" | Pode caracterizar autopromoção vedada |
| "Casos de sucesso" | Vedado expor cliente sem autorização + risco de garantia de resultado |
| "Excelência, qualidade e expertise" | Trigrama + adjetivos avaliativos vedados |
| "Especialista em" sem título OAB | Vedação direta de uso indevido de "especialista" |
| "Defenderemos seus direitos com determinação" | Pode soar como captação ativa vedada |
| Emojis 🚀💼⚖️ em headline | Brand-dependente, mas geralmente fora do registro institucional |

**Regra de copy:**
1. Fala como gente. Curtas + longas. Sem "elevação ornamental".
2. Educa. Não promete resultado.
3. Cita fato, não predicado. ❌ "Atuação especializada e dedicada" → ✅ "12 anos atuando exclusivamente em previdenciário."
4. Sem trigramas elevados.
5. Voz da marca (do brand book) sobrepõe-se a essas diretrizes quando conflitarem — exceto pelas vedações Prov. 205, que são piso ético.

---

## Anti-IA pass — checklist operacional

Toda skill geradora roda esta varredura **antes** de entregar (e [[revisor-senior]] confere por cima):

### Léxico
- [ ] Sem "constitui um dos pilares", "marca um momento", "evolução milenar".
- [ ] Sem "no cerne da questão", "em sua essência", "fundamentalmente reside".
- [ ] Sem "doutrina amplamente reconhece" sem citação específica.
- [ ] Sem "restou cristalino", "mister se faz consignar" empilhados.
- [ ] Latim só quando agrega precisão; máximo 2-3 na peça toda.
- [ ] Conectivos pomposos ("destarte", "outrossim") — máximo 1 por seção.

### Estrutura
- [ ] Sem chuva de gerúndios em sequência.
- [ ] Sem synonym cycling pra parte/objeto.
- [ ] Sem trigramas empilhados (1-2 no máximo na peça inteira).
- [ ] Sem listas com header bold + dois pontos no corpo (peças formais usam numeração tradicional).
- [ ] Sem em-dash gratuito.
- [ ] Aspas retas, não curvas.

### Conteúdo
- [ ] Atribuições têm nome + fonte específica.
- [ ] Sem conclusão positiva genérica ("o futuro reserva sucessos").
- [ ] Sem hedge encadeado ("em que pese, eventualmente, sob certas circunstâncias").
- [ ] Sem disclaimers IA ("baseado nas informações disponíveis").
- [ ] Sem artefatos de chatbot ("espero que ajude", "claro!", "excelente questão").

### Voz
- [ ] Variação de comprimento de frase (curtas + longas misturadas).
- [ ] Sentenças têm dono — voz ativa quando o sujeito importa.
- [ ] Sem sycophantic ("Vossa Excelência está absolutamente correta").
- [ ] Texto cabe na voz do escritório (de `escritorio.md`).

### Marketing (adicional, quando aplicável)
- [ ] Sem adjetivos avaliativos sobre o escritório ("renomado", "diferenciado", "excelência").
- [ ] Sem garantia de resultado, implícita ou explícita.
- [ ] Sem exposição de cliente real (caso, nome, foto) sem autorização documentada.
- [ ] Sem "especialista" sem título OAB compatível.

### Pergunta final do anti-IA pass

Skill se pergunta: **"O que faz o texto abaixo soar obviamente gerado por IA?"**

Lista 2-3 sinais remanescentes. Reescreve. Entrega.

---

## Como aplicar isso no SKILL.md

### Em skills geradoras (`construir-peticao`, `redigir-parecer`, `gerar-contrato`, skills de copy)

No bloco 2 (Fluxo passo a passo), no passo **anterior ao revisor-senior**, adicione:

> ### Passo X.5 — Anti-IA pass interno
> Antes de mandar pro revisor, reler o texto e aplicar o checklist de `escrita-humana-juridica.md`. Se gerou trigrama empilhado, hedge encadeado, conclusão genérica, conserto antes.

No bloco 8 (Notas éticas), reforçar que peça com cara de IA tem custo de credibilidade no tribunal.

### No revisor-senior

Ele tem bloco dedicado de anti-IA pass. Roda independente do que a skill geradora fez — segunda camada de defesa.

### Em skills NÃO geradoras (analisar, calcular, configurar)

Não precisa do anti-IA pass — a saída é estruturada (tabela, dado, configuração), não texto livre. Pode ignorar este doc.

---

## Referência

Base: skill [`anthropic-skills:humanizer`](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (Anthropic / WikiProject AI Cleanup).

Adaptação pro português jurídico brasileiro: experiência prática + Provimento 205/2021 do CFOAB.
