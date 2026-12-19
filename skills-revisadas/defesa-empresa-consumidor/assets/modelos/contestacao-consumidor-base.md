<!-- Modelo-base da skill defesa-empresa-consumidor — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelo payload do Passo 4 da SKILL.md.
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Regra crítica: TODO pleito da inicial deve ser impugnado especificamente —
  pleito não-enfrentado gera presunção de veracidade (CPC art. 344).
- [SE JEC]: não cabe reconvenção — usar PEDIDO CONTRAPOSTO (Lei 9.099 art. 31);
  testemunhas até 3 (art. 34); ausência do preposto à audiência = revelia (art. 20).
- Critérios de aceite: cada pleito enfrentado; preliminares argumentadas; súmulas
  pró-empresa citadas; documento por argumento; anti-IA pass; revisor consultado.
-->

EXMO(A). SR(A). JUIZ(A) DE DIREITO DA {{VARA_OU_JEC}} DA COMARCA DE {{COMARCA}}/{{UF}}

**Processo nº {{NUMERO_PROCESSO}}**

**{{RAZAO_SOCIAL_RE}}**, CNPJ {{CNPJ_RE}}, com sede em {{ENDERECO_RE}}, por seu(sua) advogado(a) (procuração/substabelecimento anexo), nos autos da ação que lhe move **{{NOME_AUTOR}}**, vem apresentar

**CONTESTAÇÃO**

pelos fundamentos a seguir.

## I — DA TEMPESTIVIDADE

1. {{DEMONSTRACAO_TEMPESTIVIDADE}} <!-- data da citação/audiência + termo final calculado via dr-claudio-core/calcular-prazo -->

## II — [SE houver] DAS PRELIMINARES

<!-- Manter só as aplicáveis, cada uma com fundamento e documento -->

### II.1. [SE aplicável] Da prescrição / decadência

2. {{TESE_PRESCRICAO}} <!-- CDC art. 27 (prescrição 5 anos) ou CDC art. 26 (decadência: 90 dias produto durável, 30 dias não-durável) — verificar interrupções antes de alegar -->

### II.2. [SE aplicável] Da ilegitimidade passiva

3. {{TESE_ILEGITIMIDADE}} <!-- terceirizado, fornecedor indireto — com prova documental -->

### II.3. [SE aplicável] Da incompetência do juízo

4. {{TESE_INCOMPETENCIA}}

### II.4. [SE aplicável] Da inépcia da inicial

5. {{TESE_INEPCIA}}

## III — DO MÉRITO

<!-- Um bloco por pleito da inicial — impugnação específica, ancorada em documento -->

### III.1. Do pleito de {{PLEITO_1}}

6. {{VERSAO_DA_RE_SOBRE_OS_FATOS}} <!-- com Docs. da empresa: logs, registros, comunicações -->
7. {{REFUTACAO_PLEITO_1}} <!-- tese defensiva aplicável, conforme references/ da skill -->

### III.2. Do pleito de {{PLEITO_2}}

8. {{REFUTACAO_PLEITO_2}}

### III.3. Das teses defensivas aplicáveis

<!-- Manter só as selecionadas no payload; fundamentar cada uma com prova -->

- [SE aplicável] **Ausência de defeito do produto/serviço** — {{APLICACAO_AUSENCIA_DEFEITO}} <!-- CDC art. 12, §3º + 14, §3º -->
- [SE aplicável] **Engano justificável afasta a repetição dobrada** — {{APLICACAO_ENGANO_JUSTIFICAVEL}} <!-- CDC art. 42, §único (exceção) + EAREsp 676.608/RS (Corte Especial STJ) — exige prova robusta da Ré; ver references/engano-justificavel-earesp-676608.md -->
- [SE aplicável] **Preexistência de negativação legítima** — {{APLICACAO_SUMULA_385}} <!-- Súmula 385 STJ; ver references/sumula-385-stj-pro-empresa.md -->
- [SE aplicável] **Mero dissabor não enseja dano moral** — {{APLICACAO_MERO_DISSABOR}} <!-- construção jurisprudencial consolidada do STJ, sem súmula específica; ver references/mero-dissabor-pro-empresa.md -->
- [SE aplicável] **Culpa exclusiva do consumidor** — {{APLICACAO_CULPA_EXCLUSIVA}} <!-- CDC art. 14, §3º, II -->
- [SE aplicável] **Fortuito externo** — {{APLICACAO_FORTUITO_EXTERNO}} <!-- CDC art. 14, §3º, II + Súmula 479 STJ a contrário -->

### III.4. [SE aplicável] Da modulação subsidiária do dano moral

9. Subsidiariamente, caso reconhecido o dano moral, requer-se a **modulação** ao mínimo da banda STJ ({{FAIXA_MINIMA}}), em razão de: {{FATORES_MODULACAO}} <!-- ausência de dolo, cessação espontânea, restituição oferecida -->

## IV — [SE aplicável] DA PROPOSTA DE COMPOSIÇÃO

10. A Ré oferece composição (CPC art. 334): {{TERMOS_COMPOSICAO}} <!-- valores, prazos, quitação ampla, geral e irrestrita -->

## V — [SE JEC e aplicável] DO PEDIDO CONTRAPOSTO

11. {{PEDIDO_CONTRAPOSTO}} <!-- Lei 9.099 art. 31 — no JEC não cabe reconvenção; na Justiça Comum, reconvenção em peça própria -->

## VI — DAS PROVAS

- **Documental**: Docs. {{RANGE_DOCS}} (em anexo — um documento por argumento).
- [SE aplicável] **Testemunhal**: {{ROL_TESTEMUNHAS}} <!-- no JEC: até 3 — Lei 9.099 art. 34 -->
- [SE aplicável] **Pericial**: {{OBJETO_PERICIA}}
- [SE aplicável] **Exibição** de documentos pelo(a) Autor(a): {{DOCUMENTOS_A_EXIBIR}} (CPC art. 396).

## VII — DOS PEDIDOS

a) [SE preliminares] O acolhimento das preliminares, com a extinção do feito ({{FUNDAMENTO_EXTINCAO}});

b) [SE composição] O acolhimento da composição apresentada, com homologação e quitação ampla;

c) No mérito, a **IMPROCEDÊNCIA TOTAL** dos pedidos;

d) **Subsidiariamente**:
   1. {{PEDIDO_SUBSIDIARIO_1}}; <!-- ex.: afastamento da repetição dobrada — restituição simples como teto -->
   2. {{PEDIDO_SUBSIDIARIO_2}}; <!-- ex.: modulação do dano moral ao mínimo da banda STJ -->

e) [SE indícios] A impugnação da **gratuidade da justiça** concedida ao(à) Autor(a) ({{INDICIOS_CAPACIDADE}});

f) A condenação do(a) Autor(a) em custas e **honorários sucumbenciais** (CPC art. 85); <!-- suprimir se JEC — Lei 9.099 art. 55 -->

g) A produção das provas indicadas no item VI.

Nestes termos, pede deferimento.

{{CIDADE}}, {{DATA}}.

{{NOME_ADVOGADO}}
OAB/{{UF_OAB}} nº {{NUMERO_OAB}}
