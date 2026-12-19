<!-- Modelo-base da skill gerar-contrato — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!-- Esqueleto contratual GENÉRICO (modo geração). As cláusulas-núcleo por tipo vêm de assets/clausulas/<tipo>/ — este esqueleto define a ORDEM e a moldura. Bloqueios T4: nunca cláusula abusiva contra consumidor (CDC art. 51); honorários nunca abaixo da tabela mínima da seccional (Lei 8.906 art. 41); cláusula LGPD obrigatória quando há dado pessoal. Anti-IA: cláusula operacional, sem ornamento; voz ativa em obrigação ("o Contratante pagará", não "o pagamento será efetuado"). -->

# {{TIPO_DO_CONTRATO}} — {{NOME_CURTO_DO_INSTRUMENTO}}

## Qualificação das partes

**{{PAPEL_PARTE_1}}** (ex.: CONTRATANTE): {{QUALIFICACAO_1}}
<!-- PF: nome, nacionalidade, estado civil, profissão, CPF, RG, endereço · PJ: razão social, CNPJ, sede, representante legal (nome, cargo, CPF). Qualificação completa é critério de aceite. -->

**{{PAPEL_PARTE_2}}** (ex.: CONTRATADA): {{QUALIFICACAO_2}}

As partes celebram o presente instrumento, que se regerá pelas cláusulas seguintes.

## Considerandos {{QUANDO_APLICAVEL}}

CONSIDERANDO que {{CONTEXTO_1}};
CONSIDERANDO que {{CONTEXTO_2}};
<!-- Remover a seção quando não agregar — considerandos são contexto interpretativo, não obrigação. -->

## Cláusula 1ª — Objeto

1.1. {{OBJETO_EM_1_2_FRASES}} <!-- de assets/clausulas/<tipo>/02-objeto.md — escopo delimitado: o que está incluído E o que está excluído. -->
1.2. {{ESCOPO_DETALHADO_OU_ANEXO}}

## Cláusula 2ª — Preço e forma de pagamento

2.1. {{VALOR_E_MODALIDADE}} <!-- fixo / êxito / hora / híbrido. Honorários advocatícios: conferir tabela mínima da seccional (references/tabela-honorarios-oab-por-seccional.md) — abaixo do mínimo a cláusula é nula, a skill NÃO gera. -->
2.2. {{FORMA_E_DATAS_DE_PAGAMENTO}}
2.3. {{REAJUSTE_E_INDICE_SE_HOUVER}}
2.4. Em caso de atraso: {{ENCARGOS_MORATORIOS}}.

## Cláusula 3ª — Prazo e vigência

3.1. {{PRAZO_DETERMINADO_OU_INDETERMINADO}}, com início em {{DATA_INICIO}}{{E_TERMINO}}.
3.2. {{RENOVACAO_SE_HOUVER}}

## Cláusula 4ª — Obrigações das partes

4.1. O(A) {{PARTE_1}} obriga-se a: {{OBRIGACOES_1}} <!-- lista objetiva, verificável -->
4.2. O(A) {{PARTE_2}} obriga-se a: {{OBRIGACOES_2}}

## Cláusula 5ª — Confidencialidade {{QUANDO_APLICAVEL}}

5.1. {{DEFINICAO_DE_INFORMACAO_CONFIDENCIAL_EXCECOES_E_PRAZO}} <!-- remover a cláusula se não aplicável e renumerar. -->

## Cláusula 6ª — Proteção de dados pessoais (LGPD) {{SEMPRE_QUE_HA_DADO_PESSOAL}}

6.1. {{FINALIDADE_DO_TRATAMENTO}}
6.2. Base legal: {{BASE_LEGAL_LGPD_ART_7}} <!-- consentimento / execução de contrato / legítimo interesse / obrigação legal — sem base legal declarada = não-conformidade (alerta T4). Ver references/lgpd-em-contratos.md. -->
6.3. Direitos do titular e canal de atendimento: {{DIREITOS_E_CANAL}}
6.4. {{ENCARREGADO_DPO_E_TRANSFERENCIA_INTERNACIONAL_SE_APLICAVEL}}

## Cláusula 7ª — Propriedade intelectual {{QUANDO_APLICAVEL}}

7.1. {{TITULARIDADE_DOS_ENTREGAVEIS_E_LICENCAS}} <!-- remover se não aplicável. -->

## Cláusula 8ª — Rescisão

8.1. Hipóteses de rescisão: {{HIPOTESES}} <!-- imotivada com aviso prévio de N dias / por inadimplemento / por justa causa contratual. -->
8.2. Efeitos da rescisão: {{EFEITOS}} <!-- pagamentos pro rata, devolução de materiais, sobrevivência de confidencialidade/LGPD. -->

## Cláusula 9ª — Cláusula penal

9.1. {{PENALIDADE_E_BASE}} <!-- Proporcional: B2B simétrico até 25% (teto-conforto — o juiz pode reduzir equitativamente, CC art. 413); B2C limitada por equidade (CC art. 413 + CDC). Ver references/teto-clausula-penal-jurisprudencia.md. -->

## Cláusula 10ª — Foro {{OU_ARBITRAGEM}}

10.1. As partes elegem o foro da Comarca de {{COMARCA}}/{{UF}}. <!-- NUNCA foro abusivo contra consumidor/hipossuficiente (CDC art. 51, IV) — nesse caso, foro do domicílio do consumidor. Arbitragem: câmara, sede, idioma, nº de árbitros. -->

## Cláusula 11ª — Disposições finais

11.1. {{INDEPENDENCIA_DAS_CLAUSULAS}}
11.2. {{COMUNICACOES_ENTRE_AS_PARTES}}
11.3. {{ALTERACOES_SOMENTE_POR_ADITIVO_ESCRITO}}

E, por estarem justas e contratadas, as partes firmam o presente em {{N_VIAS}} vias de igual teor.

{{CIDADE}}, {{DATA}}.

___________________________________
**{{PARTE_1}}** — {{NOME_E_CPF_CNPJ}}

___________________________________
**{{PARTE_2}}** — {{NOME_E_CPF_CNPJ}}

___________________________________
Testemunha 1 — {{NOME_CPF}}

___________________________________
Testemunha 2 — {{NOME_CPF}}

<!-- CHECKLIST antes da entrega (critérios de aceite): [ ] qualificação completa; [ ] cláusula LGPD se há dado pessoal; [ ] cláusula penal proporcional; [ ] foro não-abusivo; [ ] tabela seccional respeitada (honorários); [ ] anti-IA pass; [ ] revisor-senior consultado. Cláusula sem núcleo no banco = marcar "cláusula customizada — revisar com cuidado". -->
