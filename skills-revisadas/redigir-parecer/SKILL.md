---
name: redigir-parecer
description: >
  Redige parecer jurídico, memorando ou nota técnica para cliente em estrutura
  IRAC (questão, norma, aplicação, conclusão), com três cenários de
  probabilidade declarada, recomendação acionável e ressalvas formais; avisa
  quando a análise honesta contraria o que o cliente quer. Use quando o advogado
  disser "fazer parecer", "opinião jurídica", "legal opinion", "meu cliente quer
  saber se pode", "memorando jurídico", "nota técnica para o cliente", "due
  diligence opinion". Não use para peça processual (construir-peticao), contrato
  ou revisão de minuta com contraproposta (gerar-contrato), laudo de abusividade
  em contrato de consumo (analisar-contrato-consumo), diagnóstico de qual via
  seguir numa causa de consumo (viabilidade-acao-consumidor), análise pontual de
  uma decisão (analisar-jurisprudencia) nem para atacar o raciocínio de uma tese
  (metacognitivo).
metadata:
  type: skill
  area: nucleo
  versao: 0.3.0
  autor: Raphael Cardoso
  dependencias:
    - dr-claudio-core/configurar-escritorio
    - dr-claudio-core/analisar-jurisprudencia
    - dr-claudio-core/analisar-documentos
    - dr-claudio-core/pesquisa-juridica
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

# Redigir Parecer

> Parecer estruturado em IRAC: questão jurídica → base normativa → aplicação ao caso → recomendação. Com **cenários** (otimista, base, pessimista) e recomendação **acionável** — o cliente sai com decisão pra tomar, não com texto pra arquivar.

## 1. Quando usar / Quando não usar

**Use quando:**
- Cliente formula consulta jurídica formal (vai assinar, vai pagar honorários de parecer).
- Necessidade interna do escritório de opinar sobre risco/oportunidade antes de agir.
- Memorando pra área jurídica interna de empresa-cliente.
- Due diligence concentrada em ponto jurídico específico.
- Cliente quer **decidir** sobre operação (contratar X, demandar Y, aceitar acordo Z).

**Não use quando:**
- A demanda é **peticionar** → use [[construir-peticao]].
- A demanda é redigir **contrato** → use [[gerar-contrato]].
- É análise pontual de **uma decisão** sem virar parecer formal → use [[analisar-jurisprudencia]].
- É só **calcular prazo/valor** → use [[calcular-prazo]] / calcular-valores-consumo (consumo).
- É laudo de abusividade de contrato de consumo → use analisar-contrato-consumo; é decidir a via numa causa de consumo → use viabilidade-acao-consumidor.
- É testar a solidez de um raciocínio ou tese → use metacognitivo.

## 2. Fluxo passo a passo

### Passo 1 — Camada 0 (pre-flight silenciosa)
- **Ação:** carrega perfil (voz, áreas, posicionamento, padrão de assinatura do parecerista).
- **Ação:** detecta área provável.
- **Decisão:**
  - Se perfil ausente → fallback [[configurar-escritorio]] express.
  - Se área tem satélite → prepara invocação no Passo 4.

### Passo 2 — Camada 1 (triagem)
Duas perguntas:

1. "Qual a **questão central** que o cliente quer responder? (1 frase)"
2. "Parecer **público** (cliente vai mostrar pra terceiros — sócios, banco, contraparte, regulador) ou **interno** (uso exclusivo na decisão)?"

> **Por quê isso muda tudo:** parecer público é redigido com responsabilidade técnica visível (assinatura, OAB, ressalvas formais). Parecer interno pode ser mais direto e exploratório.

### Passo 3 — Camada 2 (contexto estratégico)
Duas a três perguntas:

- "Qual é o **cliente** e qual o **interesse declarado**? (sócio único, grupo familiar, área jurídica interna de empresa, fundo de investimento, regulador)"
- "Quais **fatos relevantes** conhecidos? (resumo)"
- "Qual o **horizonte de decisão** do cliente? (vai assinar até quando? operação tem data?)"

**Showback intermediário:**
> Questão central: …
> Tipo: parecer público | interno
> Cliente: …
> Horizonte de decisão: …
> "Confirma? Posso seguir pra fundamentação?"

### Passo 4 — Camada 3 (tática) — Pesquisa e análise

Skill executa em **paralelo**:

- Chama [[pesquisa-juridica]] com a questão central pra trazer Súmulas, Temas, doutrina relevante.
- Chama [[analisar-jurisprudencia]] sobre as decisões mais relevantes encontradas (ratio, força, vitalidade, distinções).
- Se há documentos do cliente (contrato, comunicação, estatuto): chama [[analisar-documentos]].
- Se satélite da área instalado: consulta-o pra teses dominantes e práticas consagradas.

**Saída intermediária:** "Mapeamento da questão" — quadro com:
- Norma central aplicável.
- Corrente majoritária + corrente minoritária (se houver).
- Súmula/Tema vinculante (se houver).
- Doutrina relevante.
- Lacunas (questões que doutrina/jurisprudência não respondem definitivamente).

### Passo 5 — Camada 4 (risco e edge cases)

**Sempre verifica:**
- ⚠️ **Conflito de interesse** — cliente tem interesse oposto a outro cliente histórico do escritório?
- ⚠️ **Parecer "favorável" forçado** — cliente pediu opinião que confirme decisão já tomada (parecer-tarefa). Skill **não** distorce — escreve o que vê, e oferece ao advogado a opção de declinar elaboração se a única conclusão honesta é contrária ao interesse.
- ⚠️ **Matéria com regulamentação iminente** (PL em tramitação, ADI pendente) — recomendação fica condicionada.
- ⚠️ **Posicionamento doutrinário declarado do escritório** (do perfil) conflita com tese mais favorável ao cliente — skill marca pra decisão do parecerista (advogado).
- ⚠️ **Conclusão depende de informação que cliente não forneceu** — skill lista lacunas e **não** preenche por dedução.

### Passo 6 — Análise jurídica (IRAC)

Skill estrutura a fundamentação em IRAC, **uma vez por questão** (se há sub-questões, cada uma ganha seu próprio IRAC):

- **Issue (Questão):** enunciado preciso da questão jurídica.
- **Rule (Norma):** dispositivos legais + Súmulas/Temas + doutrina aplicável. Citação completa com fonte.
- **Application (Aplicação):** como a Rule incide nos fatos do cliente. Onde o caso se enquadra; onde se distingue.
- **Conclusion (Conclusão):** resposta à questão.

### Passo 7 — Cenários

Diferencial do parecer (vs peça): **3 cenários** mapeados:

- **🟢 Cenário otimista** — premissas favoráveis confirmadas, caminho desimpedido. Probabilidade declarada ("alta", "média-alta", "baixa-média") + condições pra que se materialize.
- **🟡 Cenário base** — premissas razoáveis, caminho com fricções esperadas. Recomendação operacional cobre este cenário por default.
- **🔴 Cenário pessimista** — premissas adversas, mudança jurisprudencial, novo regulamento, conduta hostil da contraparte. Mitigações sugeridas.

> **Por quê:** cliente decide sob incerteza. Mostrar três cenários é mais honesto que conclusão única com hedge.

### Passo 8 — Recomendação acionável

Não é "fica a critério do cliente decidir". É:

> "À luz do exposto, a recomendação é **X**, condicionada a (a) confirmação de [premissa], (b) revisão de [cláusula/conduta] e (c) monitoramento de [evento]. Se [condição] não se confirmar, considerar **Y** como rota alternativa."

Skill propõe + advogado parecerista revisa + aprova.

### Passo 9 — Ressalvas formais
Padrão pra parecer público:

- Limitação de escopo (apenas o que foi consultado).
- Limitação temporal (válido até DD/MM/AAAA ou até alteração legislativa/jurisprudencial relevante).
- Limitação fática (premissas declaradas pelo cliente foram aceitas como verdadeiras).
- Não vinculação a decisão judicial futura.

### Passo 9.5 — Anti-IA pass interno
- **Ação:** reler o parecer aplicando o checklist de [references/escrita-humana-juridica.md](references/escrita-humana-juridica.md).
- **Foco específico de parecer:**
  - Parecer é onde o "constitui um dos pilares fundamentais" e o "à luz dos princípios" mais aparecem. Substitua por afirmação concreta com fundamento.
  - **Hedge legítimo** em parecer: "há controvérsia doutrinária, mas a posição majoritária do STJ é X" — OK.
  - **Hedge IA-vício**: "em que pese a possibilidade de eventual entendimento diverso por parte de alguns operadores, sob certas circunstâncias" — corta.
  - Conclusão genérica positiva ("o cliente tem amparo legal pra prosperar nesta empreitada") — substitui por: "a recomendação é A, condicionada a B".
  - Trigramas avaliativos ("clara, fundada e segura") — fora.

### Passo 10 — Revisão sênior
- Invoca [[revisor-senior]] (revisão técnica + editorial + anti-IA + ética).

### Passo 11 — Entrega
- Parecer completo em markdown (e .docx se solicitado).
- Sinal verde/amarelo/vermelho global de viabilidade da recomendação.
- Sugere próximos passos:
  - Reunião com cliente pra apresentar?
  - Se cenário pessimista é o provável → carta de declinatória ao cliente?
  - Se recomendação envolve nova operação → encaminhar pra [[gerar-contrato]]?

## 3. Inputs esperados

| # | Input | Camada | Obrig.? | Como perguntar | Se faltar |
|---|-------|--------|---------|----------------|-----------|
| 1 | Questão central | T1 | Sim | "Qual a questão em 1 frase?" | Não prossegue. |
| 2 | Tipo (público/interno) | T1 | Sim | "Público ou interno?" | Default: interno. |
| 3 | Cliente e interesse | T2 | Sim | "Quem é o cliente e qual o interesse?" | Não prossegue. |
| 4 | Fatos relevantes | T2 | Sim | "Fatos conhecidos?" | Aceita "mínimos" + lista lacunas. |
| 5 | Horizonte de decisão | T2 | Recomendado | "Até quando precisa decidir?" | Default: 30 dias. |
| 6 | Documentos do caso | T3 | Opcional | "Tem contrato, estatuto, e-mails?" | Pula análise documental. |
| 7 | Posicionamento doutrinário cliente | T3 | Opcional | "Cliente tem preferência por alguma corrente?" | Skill apresenta neutramente. |
| 8 | Confidencialidade especial | T4 | Cond. | "Há sigilo bancário/fiscal/médico envolvido?" | Padrão. |
| 9 | Possível conflito de interesse | T4 | Auto | (cross-check) | Pausa se detectar. |

## 4. Outputs

### Saída principal: Parecer jurídico em IRAC

- **Formato:** markdown (e .docx via skill `docx` se cliente quer documento formal).
- **Origem do template:** [assets/templates/parecer-irac.md](assets/templates/parecer-irac.md).
- **Estrutura (ToC):**
  1. Cabeçalho institucional (escritório, parecerista + OAB, cliente, data, referência).
  2. Síntese (1 parágrafo + recomendação destacada).
  3. Consulta formulada.
  4. Fatos relevantes (premissas aceitas).
  5. Questão(ões) jurídica(s).
  6. Fundamentação (IRAC por questão).
  7. Cenários (otimista, base, pessimista).
  8. Recomendação acionável.
  9. Ressalvas formais.
  10. Assinatura.
- **Critério de aceite:**
  - [ ] Cabeçalho identifica parecerista + OAB.
  - [ ] Síntese contém recomendação visível em ≤5 linhas.
  - [ ] Cada questão tem IRAC completo (não pula application).
  - [ ] 3 cenários mapeados com probabilidade declarada.
  - [ ] Recomendação é acionável (não "fica a critério").
  - [ ] Ressalvas formais presentes em parecer público.
  - [ ] Anti-IA pass aplicado.

### Saídas auxiliares

- **Sumário executivo** (1 página) — versão curta da síntese + recomendação + cenários, pra cliente que não vai ler o parecer todo.
- **Lista de lacunas informacionais** — o que cliente deveria fornecer pra parecer ser definitivo.
- **Lista de eventos a monitorar** (Tema pendente, PL em tramitação, audiência pública convocada).

## 5. Orquestração

### 5.1 Inputs vindos de outras skills (contrato de entrada)

- `questao_central` (do advogado direto): string.
- `documentos_caso` (de [[briefing-cliente]] ou direto): array de docs.
- `fatos_estruturados` (de [[extrair-fatos]]): narrativa numerada (opcional).
- `perfil_escritorio`: voz consultiva + padrão de assinatura do parecerista.

### 5.2 Skills que esta chama

| Skill chamada | Padrão | Passo | Condição |
|---|---|---|---|
| [[configurar-escritorio]] | Fallback (cond.) | 1 | Se perfil ausente |
| [[pesquisa-juridica]] | Parallel | 4 | Sempre |
| [[analisar-jurisprudencia]] | Parallel | 4 | Sobre decisões trazidas/encontradas |
| [[analisar-documentos]] | Conditional | 4 | Se há documentos do cliente |
| `dr-claudio-<nicho>` (satélite) | Conditional | 4 | Se satélite da área instalado |
| [[revisor-senior]] | Sequential (sempre) | 10 | Sempre antes da entrega |
| `anthropic-skills:docx` | Conditional | 11 | Se cliente quer .docx formal |

### 5.3 Skills que chamam esta

- [[briefing-cliente]] — quando demanda é consultiva, não litigiosa.
- Invocação direta do advogado.
- Skills de satélites em opiniões setoriais específicas (ex: `dr-claudio-empresarial/parecer-due-diligence`).

## 6. Tratamento de erros e lacunas

| Situação | Camada | Comportamento | Mensagem ao advogado |
|----------|--------|---------------|----------------------|
| Perfil ausente | T0 | Fallback | "Preciso conhecer o parecerista e o escritório." |
| Questão central muito ampla | T1 | Decompõe | "A pergunta é ampla. Posso quebrar em sub-questões?" |
| Fatos insuficientes | T2 | Aceita + lista lacunas | "Vou opinar com o que tem, marcando premissas e listando informações faltantes." |
| Cliente pediu parecer-tarefa (resultado pré-decidido) | T4 | ⚠️ Marca pra parecerista | "A análise honesta aponta direção [X], que pode não ser o que o cliente esperava. Você decide se entrega assim, reformula escopo, ou declina." |
| Matéria com regulação iminente | T4 | Condiciona | "PL N tramitando, parecer fica condicionado." |
| Tema STJ/STF afetado pendente | T4 | Condiciona | "Tema [N] afetado, julgamento previsto pra MM/AAAA. Recomendação atual + cenários se Tema mudar." |
| Conflito de interesse detectado | T4 | 🚨 Pausa | "Detectei possível conflito. Decisão da banca antes de seguir." |
| Cenário pessimista é o mais provável | Passo 7 | Recomendação muda tom | "Cenário pessimista (probabilidade alta). Recomendação: não realizar a operação como proposta + alternativas." |
| Conclusão honesta seria contrária ao interesse do cliente | Passo 8 | Marca + advogado decide | "Não vou suavizar. Você decide se entrega, reformula ou declina o trabalho." |

## 7. Exemplos

Cláusula penal B2B (parecer interno) e parecer cuja recomendação contraria o desejo do cliente: casos completos em [references/exemplos.md](references/exemplos.md). Leia quando precisar do diálogo por camadas e do formato da saída preenchido.

## 8. Notas éticas e jurídicas

- **Não inventar fundamento:** súmulas, Temas, acórdãos e doutrina do parecer vêm de pesquisa-juridica/analisar-jurisprudencia com status de conferência, ou do material do cliente. Sem fonte conferida, a citação fica marcada "a conferir" e não sustenta sozinha a conclusão.
- **OAB Estatuto + Código de Ética:** parecer assinado tem responsabilidade técnica. Skill **não** distorce análise pra agradar cliente. Se o resultado honesto é contrário ao interesse expresso, skill marca pro parecerista decidir.
- **Vedação de garantia de resultado:** parecer trabalha com **cenários e probabilidades declaradas**, não com certezas. "Vai dar certo" é vedado; "cenário otimista com probabilidade alta sob as premissas X e Y" é honesto.
- **Sigilo profissional:** parecer contém estratégia, riscos, vulnerabilidades do cliente. Skill opera local. Não vai pra fora.
- **LGPD:** parecer pode citar dado pessoal sensível (saúde, financeiro). Quando é parecer público, anonimizar dados sensíveis dispensáveis.
- **Boa-fé:** parecer não pode esconder jurisprudência contrária relevante. Skill chama [[analisar-jurisprudencia]] em modo dual (pró + contra).
- **Cara de IA em parecer:** parecer ornamental ("à luz dos elevados princípios", "resta cristalino", "evidencia-se em sua essência") perde credibilidade técnica. Voz consultiva é confiante mas precisa, com fundamento visível.

---

## Recursos

- [assets/templates/parecer-irac.md](assets/templates/parecer-irac.md): esqueleto IRAC. Use no Passo 6.
- [assets/templates/parecer-sumario-executivo.md](assets/templates/parecer-sumario-executivo.md): versão de 1 página. Use no Passo 11, se pedirem.
- [references/cenarios-probabilidade-declarada.md](references/cenarios-probabilidade-declarada.md): quando declarar alta, média ou baixa e como ancorar. Leia no Passo 7.
- [references/ressalvas-formais-parecer-publico.md](references/ressalvas-formais-parecer-publico.md): biblioteca de ressalvas por tipo de parecer. Leia no Passo 9.
- [references/parecer-tarefa-protocolo.md](references/parecer-tarefa-protocolo.md): protocolo para quando a análise honesta contraria o desejo do cliente. Leia no Passo 5.
- [references/escrita-humana-juridica.md](references/escrita-humana-juridica.md): checklist anti-IA. Leia no Passo 9.5.
- [references/exemplos.md](references/exemplos.md): exemplos completos.

Se algum apoio não existir na instalação, siga com o conhecimento deste SKILL.md e avise em uma linha qual arquivo faltou.
