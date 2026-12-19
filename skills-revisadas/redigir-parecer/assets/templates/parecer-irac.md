<!-- Modelo-base da skill redigir-parecer — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!-- Saída principal da skill (Bloco 4 da SKILL.md). Voz CONSULTIVA — confiante mas precisa, com fundamento visível. Anti-IA: sem "à luz dos elevados princípios", "resta cristalino"; hedge legítimo OK ("há controvérsia, mas a posição majoritária do STJ é X"), hedge-vício não. Recomendação sempre ACIONÁVEL — nunca "fica a critério do cliente". -->

# Parecer jurídico — {{TEMA_CURTO}}

**Parecerista:** {{NOME_PARECERISTA}}, OAB/{{UF}} {{NUMERO_OAB}}
**Escritório:** {{NOME_ESCRITORIO}}
**Cliente:** {{NOME_CLIENTE}}
**Tipo:** {{PARECER_PUBLICO_OU_INTERNO}} <!-- público = responsabilidade técnica visível + ressalvas formais completas; interno = mais direto. -->
**Data:** {{DATA}}
**Referência:** {{CONSULTA_DE_DD_MM_AAAA}}

## 1. Síntese

{{SINTESE_1_PARAGRAFO}}

**Recomendação:** {{RECOMENDACAO_EM_ATE_5_LINHAS}} <!-- critério de aceite: a recomendação aparece JÁ NA SÍNTESE, visível. -->

## 2. Consulta formulada

{{QUESTAO_CENTRAL_NAS_PALAVRAS_DO_CLIENTE}}

## 3. Fatos relevantes (premissas aceitas)

<!-- Fatos declarados pelo cliente, aceitos como verdadeiros — a limitação fática vai nas ressalvas. Lacunas NÃO são preenchidas por dedução: listar na seção 9. -->

1. {{FATO_1}}
2. {{FATO_2}}

## 4. Questão(ões) jurídica(s)

- **Q1:** {{ENUNCIADO_PRECISO_DA_QUESTAO_1}}
- **Q2:** {{ENUNCIADO_Q2_SE_HOUVER}} <!-- cada sub-questão ganha IRAC próprio na seção 5. -->

## 5. Fundamentação (IRAC por questão)

### Q1 — {{TITULO_DA_QUESTAO}}

**Issue (questão):** {{ENUNCIADO}}

**Rule (norma):** {{FUNDAMENTACAO_JURIDICA}}
<!-- Dispositivos legais + Súmulas/Temas + doutrina, com citação completa e verificada (via pesquisa-juridica e analisar-jurisprudencia — pró E contra, boa-fé). Nunca omitir corrente contrária relevante. -->

**Application (aplicação):** {{SUBSUNCAO_AOS_FATOS}}
<!-- Onde o caso do cliente se enquadra na Rule; onde se distingue. Critério de aceite: NUNCA pular a application. -->

**Conclusion (conclusão):** {{RESPOSTA_A_QUESTAO}}

### Q2 — {{TITULO}} <!-- repetir o bloco IRAC; remover se só há uma questão -->

{{IRAC_Q2}}

## 6. Cenários

<!-- 3 cenários com PROBABILIDADE DECLARADA ("alta", "média", "~N%") + condições. Ver references/cenarios-probabilidade-declarada.md. Cliente decide sob incerteza — 3 cenários honestos valem mais que conclusão única com hedge. -->

### 🟢 Cenário otimista (probabilidade {{PROB_OTIMISTA}})
{{PREMISSAS_FAVORAVEIS_E_CONDICOES}}

### 🟡 Cenário base (probabilidade {{PROB_BASE}})
{{PREMISSAS_RAZOAVEIS_E_FRICCOES_ESPERADAS}} <!-- a recomendação operacional cobre este cenário por default. -->

### 🔴 Cenário pessimista (probabilidade {{PROB_PESSIMISTA}})
{{PREMISSAS_ADVERSAS}} — **Mitigações:** {{MITIGACOES}}

## 7. Recomendação acionável

À luz do exposto, a recomendação é **{{RECOMENDACAO_X}}**, condicionada a:

a) {{CONDICAO_A}};
b) {{CONDICAO_B}};
c) monitoramento de {{EVENTO_C}}.

Se {{CONDICAO}} não se confirmar, considerar **{{ROTA_ALTERNATIVA_Y}}**.

## 8. Eventos a monitorar

- {{TEMA_AFETADO_PL_ADI_AUDIENCIA_PUBLICA}} <!-- com data prevista quando houver. Se nenhum: "Nenhum evento pendente identificado na data deste parecer." -->

## 9. Lacunas informacionais

{{O_QUE_O_CLIENTE_DEVE_FORNECER_PARA_PARECER_DEFINITIVO}} <!-- Se nenhuma: "As premissas fornecidas foram suficientes para a análise." -->

## 10. Ressalvas formais

<!-- Obrigatórias em parecer PÚBLICO (references/ressalvas-formais-parecer-publico.md); em parecer interno, versão reduzida. -->

Este parecer:
- Aborda exclusivamente {{ESCOPO_CONSULTADO}}; outros aspectos não foram analisados (limitação de escopo).
- É válido até {{DATA_OU_EVENTO}} ou até alteração legislativa/jurisprudencial relevante (limitação temporal).
- Aceita como verdadeiras as premissas declaradas pelo cliente, listadas na seção 3 (limitação fática).
- Não vincula decisão judicial futura nem constitui garantia de resultado.

{{LOCAL}}, {{DATA}}.

_{{NOME_PARECERISTA}} — OAB/{{UF}} {{NUMERO_OAB}}_
