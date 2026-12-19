<!-- Modelo-base da skill replica-contestacao-consumidor — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
TIPO: Réplica à contestação em ação consumerista.
Prazo: 15 dias úteis (CPC art. 351) — conferir por [[calcular-prazo]].
Estrutura obrigatória (Passo 5 do SKILL.md):
  1. Identificação + tempestividade  2. Síntese  3. Preliminares refutadas
  4. Mérito ponto a ponto  5. Documentos novos justificados (CPC art. 435)  6. Pedidos.
Método: mapear CADA argumento da contestação contra o catálogo do Passo 4 do
SKILL.md (mero dissabor, engano justificável, Súmula 385, cláusula abusiva,
culpa do consumidor, fortuito, prescrição/decadência) — nenhum argumento fica
sem enfrentamento. Se contestação genérica: refutar item por item + avaliar má-fé.
Tom: confronto técnico direto.
-->

# Réplica — {{APELIDO_CASO}}

EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DE DIREITO DA {{VARA_OU_JUIZADO}} DE {{COMARCA}} — {{UF}}

**Processo nº** {{NUMERO_PROCESSO}}

**{{NOME_AUTOR}}**, já qualificado(a) nos autos da ação que move em face de **{{NOME_REU}}**, vem, por seu(sua) advogado(a), apresentar **RÉPLICA** à contestação, nos termos que seguem.

## I. Tempestividade

Tempestiva. Intimação para manifestação em {{DATA_INTIMACAO}}. Prazo de 15 dias úteis (CPC art. 351). Protocolo em {{DATA_PROTOCOLO}}, dentro do prazo. <!-- conferido por [[calcular-prazo]] -->

## II. Síntese

{{SINTESE}}
<!-- 2-3 parágrafos: o que a inicial pediu, o que a contestação alegou (lista
     dos argumentos identificados na Camada 2) e o roteiro desta réplica.
     Encerrar afirmando que nenhum argumento da defesa se sustenta. -->

## III. Das preliminares — refutação

<!-- Um subitem por preliminar arguida. Se não houver: "A contestação não arguiu
     preliminares" e suprimir os subitens. -->

### III.1. {{PRELIMINAR_1}}

{{REFUTACAO_PRELIMINAR_1}}
<!-- Padrão: (a) o que a Ré alegou; (b) por que não procede; (c) fundamento —
     conforme references/ da skill (argumentos-tipicos-empresa-consumidor.md e
     sumulas-stj-pro-consumidor-replica.md) e o catálogo do Passo 4 do SKILL.md. -->

[SE houver segunda preliminar]
### III.2. {{PRELIMINAR_2}}

{{REFUTACAO_PRELIMINAR_2}}

## IV. Do mérito — refutação ponto a ponto

<!-- Um subitem por argumento da contestação, na ordem em que apresentados.
     Padrão de cada subitem:
     (a) reproduzir com fidelidade o argumento da Ré (com fls./Doc. da contestação);
     (b) "Não procede." + refutação ancorada em Súmula/precedente do catálogo
         do SKILL.md — critério de aceite: Súmula STJ (ou fundamento consolidado)
         para CADA refutação;
     (c) amarrar na prova concreta dos autos (Docs. da inicial).
     Verificar sempre: inversão do ônus + responsabilidade objetiva (CDC art. 14)
     — quem tinha de provar a excludente era a Ré. -->

### IV.1. {{ARGUMENTO_EMPRESA_1}} — Afastamento

{{REFUTACAO_MERITO_1}}
<!-- fundamentação conforme references/ da skill e o catálogo de respostas do Passo 4 -->

### IV.2. {{ARGUMENTO_EMPRESA_2}} — Afastamento

{{REFUTACAO_MERITO_2}}

[SE houver mais argumentos]
### IV.3. {{ARGUMENTO_EMPRESA_3}} — Afastamento

{{REFUTACAO_MERITO_3}}

[SE a Ré ofereceu proposta de acordo na contestação]
### IV.{{N}}. Da "composição" oferecida — análise

{{ANALISE_PROPOSTA}}
<!-- comparar a proposta com cada pleito da inicial; registrar aceitação ou
     rejeição expressa e o porquê, número a número -->

[SE a Ré juntou documentos novos]
## V. Dos documentos juntados pela Ré

{{MANIFESTACAO_DOCUMENTOS_RE}}
<!-- impugnar especificamente: autenticidade, conteúdo ou força probatória —
     documento interno auto-produzido não prova excludente -->

[SE o Autor junta documentos novos]
## VI. Dos documentos novos do Autor (CPC art. 435)

{{JUSTIFICATIVA_DOCUMENTOS_NOVOS}}
<!-- justificar a juntada tardia: fato novo ou contraprova ao alegado na contestação -->

## VII. Dos pedidos

Ante o exposto, requer:

a) O acolhimento integral dos pleitos da inicial, rejeitados os argumentos da contestação;
b) {{PEDIDO_ESPECIFICO}}; <!-- ex.: rejeição das preliminares; desconsideração dos documentos impugnados -->
c) [SE contestação genérica ou alegação sem prova] O reconhecimento da má-fé processual (CPC art. 80, {{INCISO}});
d) {{PEDIDO_PROBATORIO}}. <!-- ex.: julgamento antecipado, ou especificação de provas -->

Termos em que pede deferimento.

{{LOCAL}}, {{DATA}}.

**{{NOME_ADVOGADO}}** — OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

<!-- CHECKLIST INTERNO (não protocolar) — critérios de aceite do SKILL.md:
[ ] Tempestividade conferida por calcular-prazo.
[ ] CADA argumento da contestação enfrentado — nenhum sem resposta.
[ ] Súmula/fundamento consolidado para cada refutação — sem citação inventada.
[ ] Documento novo justificado (CPC art. 435), quando houver.
[ ] Tema vinculante contra? Distinguishing fático desenvolvido.
[ ] Anti-IA pass aplicado; revisor sênior consultado.
-->
