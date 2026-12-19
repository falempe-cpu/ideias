<!-- Modelo-base da skill recurso-consumidor — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
TIPO: Recurso Especial — STJ (Passo 4.3 do SKILL.md).
GATE CRÍTICO ANTES DE ABRIR ESTE MODELO — Súmula 203 STJ: NÃO cabe REsp contra
acórdão de Turma Recursal de JEC. Confirmar que o acórdão vem de TRIBUNAL DE
JUSTIÇA (apelação em rito comum). Se Turma Recursal: abandonar este modelo
(alternativas: RE, embargos, reclamação/pedido de uniformização).
Prazo: 15 dias úteis. Preparo obrigatório.
Pressupostos (CF art. 105, III): violação de lei federal e/ou divergência
jurisprudencial + prequestionamento (Súmulas 282/356 STF e 211 STJ).
Risco: Tema repetitivo vinculante do STJ contra a tese → não conhecimento;
verificar via [[analisar-jurisprudencia]] e references/temas-repetitivos-consumidor.md.
-->

# Recurso Especial — {{APELIDO_CASO}}

## Petição de interposição

EXCELENTÍSSIMO(A) SENHOR(A) DESEMBARGADOR(A) {{PRESIDENTE_OU_VICE}} DO EGRÉGIO {{TRIBUNAL_ORIGEM}}

**Processo nº** {{NUMERO_PROCESSO}} — Apelação nº {{NUMERO_APELACAO}}

**{{NOME_RECORRENTE}}**, nos autos em epígrafe em face de **{{NOME_RECORRIDO}}**, vem interpor **RECURSO ESPECIAL** ao Superior Tribunal de Justiça, com fundamento no art. 105, III, {{ALINEAS}}, da Constituição Federal, requerendo o processamento e a remessa das razões anexas, após o juízo de admissibilidade.

Junta o comprovante de preparo (Doc. 01).

{{LOCAL}}, {{DATA}}.

**{{NOME_ADVOGADO}}** — OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

## Razões de recurso especial

COLENDO SUPERIOR TRIBUNAL DE JUSTIÇA

**Recorrente:** {{NOME_RECORRENTE}}
**Recorrido(a):** {{NOME_RECORRIDO}}
**Acórdão recorrido:** {{IDENTIFICACAO_ACORDAO}} — {{ORGAO_JULGADOR}} do {{TRIBUNAL_ORIGEM}}

### I. Pressupostos de admissibilidade

#### I.1. Cabimento — origem em Justiça Comum

O acórdão recorrido provém de **{{ORGAO_JULGADOR}} do {{TRIBUNAL_ORIGEM}}** (apelação em ação de rito comum) — e não de Turma Recursal de JEC, hipótese em que o REsp seria incabível (Súmula 203 STJ). <!-- se não conseguir escrever este parágrafo com verdade, o recurso não existe — parar aqui -->

#### I.2. Tempestividade

Tempestivo. Publicação do acórdão em {{DATA_PUBLICACAO}}. Prazo de 15 dias úteis. Protocolo em {{DATA_PROTOCOLO}}. <!-- conferido por [[calcular-prazo]] -->

#### I.3. Preparo

Anexo o comprovante — R$ {{VALOR_PREPARO}} (Doc. 01). [SE gratuidade] {{FUNDAMENTO_DISPENSA}}

#### I.4. Prequestionamento

A matéria — {{QUESTAO_FEDERAL}} — foi suscitada em {{PECA_ONDE_SUSCITADA}} e expressamente apreciada pelo acórdão recorrido ({{FLS_TRECHO}}). **Prequestionamento atendido** (Súmula 211 STJ). <!-- se a questão não foi apreciada: embargos de declaração ANTES deste recurso -->

#### I.5. Esgotamento e ausência de óbices

{{VERIFICACAO_OBICES}} <!-- registrar: matéria não demanda reexame de prova nem interpretação de cláusula
     contratual em si; não há Tema repetitivo vinculante contrário (conferido por analisar-jurisprudencia) -->

### II. Da violação de lei federal (art. 105, III, "a", CF)

<!-- Um subitem por dispositivo violado. Padrão: (a) o que o acórdão decidiu
     (transcrição do trecho); (b) o dispositivo de lei federal violado e a
     interpretação correta; (c) a subsunção ao caso. -->

#### II.1. {{DISPOSITIVO_VIOLADO_1}} — {{TITULO_TESE_1}}

{{DESENVOLVIMENTO_TESE_1}}
<!-- fundamentação conforme references/ da skill e teses validadas por analisar-jurisprudencia -->

[SE segunda violação]
#### II.2. {{DISPOSITIVO_VIOLADO_2}} — {{TITULO_TESE_2}}

{{DESENVOLVIMENTO_TESE_2}}

[SE alínea "c"]
### III. Da divergência jurisprudencial (art. 105, III, "c", CF)

{{COTEJO_ANALITICO}}
<!-- Identificar o acórdão paradigma (tribunal diverso, com fonte de publicação),
     transcrever os trechos divergentes lado a lado e demonstrar a identidade
     fática entre os casos. Cotejo analítico é requisito formal — sem ele o
     recurso não sobe. Paradigma anexado como Doc. {{N_DOC_PARADIGMA}}. -->

### IV. Pedido

Ante o exposto, requer:

a) O **conhecimento** do recurso (origem em Justiça Comum + tempestividade + preparo + prequestionamento);
b) O **provimento**, para {{RESULTADO_PRETENDIDO}}; <!-- reformar o acórdão com {{CONSEQUENCIA_CONCRETA}} -->
c) [SE cabível] Honorários recursais (CPC art. 85, § 11).

Termos em que pede deferimento.

{{LOCAL}}, {{DATA}}.

**{{NOME_ADVOGADO}}** — OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

<!-- CHECKLIST INTERNO (não protocolar) — critérios de aceite do SKILL.md:
[ ] GATE Súmula 203 STJ verificado: acórdão de TJ, não de Turma Recursal.
[ ] Tempestividade conferida por calcular-prazo; preparo comprovado.
[ ] Prequestionamento demonstrado com indicação de fls.
[ ] Nenhum Tema repetitivo vinculante contra a tese (analisar-jurisprudencia consultado).
[ ] Se alínea "c": cotejo analítico completo + paradigma anexado.
[ ] Anti-IA pass aplicado; revisor sênior consultado.
-->
