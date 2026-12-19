<!-- Modelo-base da skill recurso-consumidor — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
TIPO: Apelação — Justiça Comum (Passo 4.2 do SKILL.md).
Prazo: 15 dias úteis (CPC art. 1.003). Preparo: custas — sem preparo = deserto.
Matérias: amplas (fato e direito).
Estrutura: petição de interposição ao juízo de 1º grau + razões dirigidas ao Tribunal.
Antes de redigir: [[calcular-prazo]] obrigatório (Passo 1 do SKILL.md).
Tom: confronto direto + técnico — cada capítulo da sentença atacado nominalmente.
-->

# Apelação — {{APELIDO_CASO}}

## Petição de interposição

EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DE DIREITO DA {{VARA}} DA COMARCA DE {{COMARCA}} — {{UF}}

**Processo nº** {{NUMERO_PROCESSO}}

**{{NOME_APELANTE}}**, já qualificado(a) nos autos da ação em epígrafe que move em face de **{{NOME_APELADO}}**, inconformado(a) com a r. sentença de {{DATA_SENTENCA}}, vem, por seu(sua) advogado(a), interpor **APELAÇÃO**, com fundamento no CPC, requerendo o recebimento do recurso e a remessa das razões anexas ao Egrégio {{TRIBUNAL}}.

Requer, ainda, a juntada do comprovante de preparo (Doc. 01). [SE gratuidade] {{JUSTIFICATIVA_GRATUIDADE}}

{{LOCAL}}, {{DATA}}.

**{{NOME_ADVOGADO}}** — OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

## Razões de apelação

EGRÉGIO {{TRIBUNAL}} — COLENDA CÂMARA

**Apelante:** {{NOME_APELANTE}}
**Apelado(a):** {{NOME_APELADO}}
**Origem:** {{VARA}} da Comarca de {{COMARCA}} — Processo nº {{NUMERO_PROCESSO}}

### I. Tempestividade

Tempestiva. Publicação da sentença em {{DATA_PUBLICACAO}}. Prazo de 15 dias úteis (CPC art. 1.003). Protocolo em {{DATA_PROTOCOLO}}, dentro do prazo. <!-- conferido por [[calcular-prazo]] -->

### II. Preparo

Anexo o comprovante do preparo — R$ {{VALOR_PREPARO}} (Doc. 01). [SE gratuidade] {{FUNDAMENTO_DISPENSA_PREPARO}}

### III. Síntese do processo e da sentença

{{SINTESE}}
<!-- 2-4 parágrafos: o que se pediu, o que a sentença decidiu capítulo a capítulo,
     e exatamente quais capítulos são objeto do recurso. Se sucumbência parcial,
     dizer o que NÃO se recorre. -->

### IV. Das razões de reforma

<!-- Um subitem por capítulo atacado. Padrão de cada subitem:
     (a) o que a sentença decidiu (transcrição curta do trecho decisivo);
     (b) por que está errado — tese com fundamentação conforme references/ da skill
         e as teses selecionadas em [[analisar-jurisprudencia]];
     (c) a prova dos autos que sustenta a reforma (Doc./fls.). -->

#### IV.1. {{TITULO_TESE_1}}

{{DESENVOLVIMENTO_TESE_1}}
<!-- fundamentação conforme references/ da skill e teses selecionadas -->

#### IV.2. {{TITULO_TESE_2}}

{{DESENVOLVIMENTO_TESE_2}}

[SE houver mais capítulos] 
#### IV.3. {{TITULO_TESE_3}}

{{DESENVOLVIMENTO_TESE_3}}

### V. Pedido

Ante o exposto, requer:

a) O **conhecimento** do recurso (tempestividade + preparo comprovados);
b) O **provimento** da apelação para **reformar a sentença** nos capítulos impugnados, com {{RESULTADO_PRETENDIDO}}; <!-- ex.: procedência do dano moral em R$ {{VALOR}}; majoração da condenação -->
c) [SE subsidiário] Subsidiariamente, {{PEDIDO_SUBSIDIARIO}};
d) A {{ONUS_SUCUMBENCIAIS}}. <!-- redistribuição de custas e honorários conforme o novo resultado -->

Termos em que pede deferimento.

{{LOCAL}}, {{DATA}}.

**{{NOME_ADVOGADO}}** — OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

<!-- CHECKLIST INTERNO (não protocolar) — critérios de aceite do SKILL.md:
[ ] Tempestividade conferida por calcular-prazo.
[ ] Preparo confirmado (sem preparo = deserto).
[ ] Cada ponto da sentença objeto do recurso foi atacado nominalmente.
[ ] Fundamentação sem citação inventada — só o validado por analisar-jurisprudencia.
[ ] Anti-IA pass aplicado.
[ ] Revisor sênior consultado.
-->
