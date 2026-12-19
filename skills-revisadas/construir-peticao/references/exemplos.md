# Construir petição — exemplos

> Exemplos de uso completos, movidos do SKILL.md. Leia quando precisar ver o fluxo inteiro aplicado a um caso (diálogo por camadas + trecho da saída final).

> Os números de processo, datas e nomes dos exemplos são ilustrativos. Súmula 149 do STJ e Lei 8.213/91 são reais; ainda assim, confira qualquer citação em fonte primária antes de usar numa peça.

### Exemplo 1 — Contestação trabalhista de empregador médio porte (caminho feliz, com satélite)

**Cenário:** Advogada do polo passivo defende uma indústria de médio porte (40 funcionários) contra reclamatória de ex-encarregado pedindo horas extras (alegada jornada 7h-22h), insalubridade, dano moral por assédio e equiparação. Empresa tem cartão de ponto, contrato, PPP, LTCAT. Prazo de 15 dias úteis desde 28/05/2026.

**Diálogo abreviado (mostrando as camadas):**

> **[T0] Skill:** [silenciosamente carrega perfil — escritório paulista, voz formal técnica; detecta `dr-claudio-trabalhista` instalado]
>
> **[T1] Skill:** "Que tipo de peça? Há prazo correndo?"
> **Advogada:** "Contestação trabalhista, prazo desde 28/05."
> **[T1] Skill:** [chama `calcular-prazo` em paralelo] "Anotado. Trabalhista, polo passivo?"
> **Adv:** "Sim."
>
> **[T2] Skill:** "Quem é o cliente? Qual o objetivo? Tem restrição forte?"
> **Adv:** "Indústria, polo passivo. Objetivo: improcedência total, mitigação se cair. Não tenho gravação do assédio."
> **[T2] Skill:** Showback:
> > Tipo: Contestação trabalhista
> > Polo: Passivo
> > Objetivo: Improcedência (mitigar se cair)
> > Restrição: Sem gravação (assédio)
> > Prazo: 18/06/2026 (do calcular-prazo)
> >
> > Confirma?
> **Adv:** "Confirma."
>
> **[T3] Skill:** "Me conta o caso. Que documentos você tem?"
> **Adv:** [conta] "Cartão de ponto integral, contrato, PPP com LTCAT, recibos."
> **[T3] Skill:** [chama `analisar-documentos` em paralelo, satélite trabalhista injeta perguntas] "Tem testemunhas? Há registro de horas extras pagas em algum período?"
> **Adv:** [responde]
>
> **[T4] Skill:** [sem sinais ativados — pula Camada 4]
>
> **[Passo 6] Skill:** "Três caminhos:
> **A** — Improcedência total ancorada em cartão + PPP + LTCAT (do satélite trabalhista). Risco baixo, impacto alto.
> **B** — A + reconvenção por litigância de má-fé. Risco médio, pode irritar juiz.
> **C** — A + subsidiário de compensação. Conservador."
> **Adv:** "Vamos A."
>
> **[Passo 7] Skill:** [redige usando `assets/modelos/contestacao-base.md` + `references/trabalhista.md` do satélite]
>
> **[Passo 8] Skill:** [chama `revisor-senior`]
>
> **[Passo 9] Skill:** "Peça pronta. Relatório do revisor (3 ajustes leves aplicados). Checklist de 15 provas. Data fatal 18/06, lembrete sugerido em 13/06."

**Saída final (trecho da síntese executiva):**
> "Trata-se de reclamatória trabalhista em que o reclamante, ex-encarregado, pleiteia horas extras, adicional de insalubridade, dano moral por assédio e equiparação salarial. A defesa demonstrará, por prova documental íntegra e contemporânea (cartão de ponto, PPP com LTCAT, contrato e recibos), que (a) inexistem horas extras impagas, (b) não há exposição a agente insalubre, (c) o assédio alegado não encontra base fática..."

---

### Exemplo 2 — Inicial previdenciária rural (caso complexo, todas as camadas + edge case)

**Cenário:** Advogado autônomo, escritório de previdenciário. Cliente é segurada especial rural (45 anos, 22 anos de contribuição), INSS negou salário-maternidade por "ausência de prova". Há justificação administrativa indeferida + declaração de sindicato + fotos. Sem prazo crítico (prazo judicial 5 anos). Cliente revela na conversa que **também recebe BPC pelo filho deficiente** — possível conflito com benefício previdenciário concorrente.

**Diálogo abreviado:**

> **[T0] Skill:** [carrega perfil — escritório de previdenciário interior SP, detecta `dr-claudio-previdenciario` instalado]
>
> **[T1] Skill:** "Que tipo de peça? Há prazo correndo?"
> **Adv:** "Inicial previdenciária, salário-maternidade rural negado. Sem prazo crítico."
>
> **[T2] Skill:** "Cliente, posição, objetivo?"
> **Adv:** "Segurada especial rural, 45 anos. Objetivo: concessão + retroativos desde o nascimento."
> **[T2] Skill:** Showback do diagnóstico, pede confirmação.
>
> **[T3] Skill:** "Me conta o caso e os documentos. (satélite previdenciário injeta:) Tem CNIS? Trabalho rural de que tipo? Tem declaração do sindicato?"
> **Adv:** "Agricultora familiar, sem CNIS porque é segurada especial. Tenho declaração do sindicato, fotos das atividades, justificação administrativa indeferida. Ah, e a cliente também recebe BPC pelo filho com deficiência."
> **[T3] Skill:** [chama `analisar-documentos` em paralelo: 'Declaração do sindicato é início de prova material — Súmula 149 STJ.']
>
> **[T4] Skill:** ⚠️ "Detectei um sinal: a cliente recebe BPC pelo filho. **Salário-maternidade rural é benefício previdenciário, BPC é assistencial — eles podem ser cumulativos**, mas vamos confirmar que não há indícios de fraude documental no BPC que possam contaminar o novo pedido. Você tem o processo do BPC à mão?"
> **Adv:** "Tenho, BPC ativo, regular, concedido em 2018."
> **[T4] Skill:** "Sem risco de cumulação indevida. Vou seguir, citando a Lei 8.213 e a regularidade do BPC no contexto."
>
> **[Passo 6] Skill:** "Caminho único viável: ação ordinária com pedido de concessão + retroativos + juros e correção. Tese principal: **Lei 8.213/91 art. 11 §1º + Súmula 149 STJ** + jurisprudência consolidada do TRF-3 sobre segurada especial. Subsidiário: nulidade do indeferimento administrativo. (do satélite previdenciário). Topa?"
> **Adv:** "Topo."
>
> **[Passo 7] Skill:** [redige usando `assets/modelos/inicial-base.md` + `references/previdenciario.md` do satélite — teses específicas de segurado especial]
>
> **[Passo 8] Skill:** [chama `revisor-senior` — sinaliza um trecho que pode ser visto como exposição do cliente; reescreve em tom neutro]
>
> **[Passo 9] Skill:** "Peça pronta. Provas a juntar: 14 itens. Sem prazo crítico, mas sugiro audiência testemunhal agendada em até 30 dias pra fortalecer."

**Saída final (trecho do "Do Direito"):**
> "II.1. Da segurada especial e do início de prova material. A Lei 8.213/91, art. 11, §1º, reconhece como segurado especial o produtor rural em regime de economia familiar. A jurisprudência consolidada do STJ (Súmula 149) admite a prova testemunhal **desde que ancorada em início de prova material**. No caso, a Autora apresenta: (i) declaração do Sindicato dos Trabalhadores Rurais; (ii) fotografias datadas das atividades rurais; (iii) registros contemporâneos de comercialização em feira local..."
