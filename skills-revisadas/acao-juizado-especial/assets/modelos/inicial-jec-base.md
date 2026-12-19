<!-- Modelo-base da skill acao-juizado-especial — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelos dados do caso.
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Rito Lei 9.099/95: inicial ENXUTA e direta — alvo de até 8 páginas.
- Regras do Passo 7 da SKILL.md: endereçamento ao JEC (não Vara Cível); síntese de
  1 parágrafo; pedidos numerados e diretos; rol de testemunhas (até 3 — Lei 9.099
  art. 34) já indicado; documentos numerados; valor da causa até 40 SM.
- [SE cliente sem advogado < 20 SM]: adaptar fecho — comparecimento pessoal
  (Lei 9.099/95 art. 9º), assinatura do próprio autor, sem procuração.
- Critérios de aceite: valor < 40 SM; inicial enxuta; endereçamento JEC; pedidos
  diretos; rol de testemunhas; anti-IA pass; revisor consultado.
-->

EXMO(A). SR(A). JUIZ(A) DO JUIZADO ESPECIAL CÍVEL {{IDENTIFICACAO_JEC}} DE {{COMARCA}}/{{UF}}
<!-- foro do domicílio do consumidor — Lei 9.099/95 art. 4º -->

**{{NOME_AUTOR}}**, {{NACIONALIDADE}}, {{ESTADO_CIVIL}}, {{PROFISSAO}}, CPF {{CPF_AUTOR}}, RG {{RG_AUTOR}}, residente em {{ENDERECO_AUTOR}}, {{CIDADE_AUTOR}}/{{UF_AUTOR}}, CEP {{CEP_AUTOR}}, [SE com advogado: por seu(sua) advogado(a) (procuração anexa),] vem propor

**{{NOME_DA_ACAO}}** <!-- ex.: AÇÃO DECLARATÓRIA C/C INDENIZATÓRIA [SE tutela: COM PEDIDO DE TUTELA DE URGÊNCIA] -->

em face de **{{RAZAO_SOCIAL_REU}}**, CNPJ {{CNPJ_REU}}, com sede em {{ENDERECO_REU}}, pelos fatos e fundamentos a seguir.

## SÍNTESE

{{SINTESE_1_PARAGRAFO}} <!-- obrigatória e única: juiz de JEC lê rápido — quem, o quê, quando, o que pede -->

## I — DOS FATOS

<!-- Cronologia curta e direta, cada fato com Doc. nº — sem retórica -->

1. {{FATO_1_DATA_EVENTO_DOC}}

2. {{FATO_2_DATA_EVENTO_DOC}}

3. {{FATO_3_DATA_EVENTO_DOC}}

4. {{FATO_N}}

## II — DO DIREITO

<!-- Fundamentação enxuta: 1 parágrafo por tese, sem transcrições longas -->

5. **Competência do JEC** — {{FUNDAMENTO_COMPETENCIA}}. <!-- Lei 9.099/95 art. 3º — valor até 40 SM; opção do autor. Ver references/competencia-jec-opcao-autor.md -->

6. **Aplicabilidade do CDC** — {{FUNDAMENTO_CDC}}. <!-- CDC arts. 2º e 3º + súmula STJ do setor, conforme references/ da skill -->

7. **Inversão do ônus probatório** — {{FUNDAMENTO_INVERSAO}}. <!-- CDC art. 6º, VIII — hipossuficiência + verossimilhança -->

8. [SE repetição dobrada] **Repetição em dobro** — {{FUNDAMENTO_REPETICAO}}. <!-- CDC art. 42, §único + EAREsp 676.608/RS (Corte Especial STJ) — fatos pós-30/03/2021, sem engano justificável -->

9. [SE dano moral] **Dano moral** — {{FUNDAMENTO_DANO_MORAL}}. <!-- parâmetro STJ do sub-nicho, com calibragem do memorial -->

10. [SE outras teses] {{FUNDAMENTACAO_JURIDICA_ADICIONAL}} <!-- fundamentação conforme references/ da skill e teses selecionadas -->

## III — DOS PEDIDOS

a) [SE tutela] **TUTELA DE URGÊNCIA** para {{ATO_CONCRETO_TUTELA}}, sob pena de multa diária de R$ {{MULTA_DIARIA}};

b) **No mérito**:
   1. {{PEDIDO_1}}; <!-- ex.: declaração de inexigibilidade de R$ ... -->
   2. {{PEDIDO_2}}; <!-- ex.: devolução em dobro de R$ ... + correção + juros -->
   3. {{PEDIDO_3}}; <!-- ex.: dano moral de R$ ... -->
   4. [SE obrigação] {{PEDIDO_OBRIGACAO}}, sob pena de R$ {{MULTA_OBRIGACAO}}/dia;

c) Inversão do ônus probatório (CDC art. 6º, VIII);

d) [SE aplicável] Exibição pela Ré de {{DOCUMENTOS_A_EXIBIR}} (CPC art. 396).

<!-- Não incluir pedido de honorários sucumbenciais: no JEC não há condenação em 1º grau (Lei 9.099 art. 55, salvo má-fé). Gratuidade raramente necessária — 1ª instância já é sem custas. -->

## IV — DAS PROVAS

- **Documental**: Docs. {{RANGE_DOCS}} (numerados, em anexo).
- **Testemunhal**: até 3 testemunhas (Lei 9.099/95 art. 34):

| # | Nome | CPF | O que presenciou |
|---|------|-----|------------------|
| 1 | {{TESTEMUNHA_1}} | {{CPF_T1}} | {{FATO_T1}} |
| 2 | {{TESTEMUNHA_2}} | {{CPF_T2}} | {{FATO_T2}} |
| 3 | {{TESTEMUNHA_3}} | {{CPF_T3}} | {{FATO_T3}} |

## V — DO VALOR DA CAUSA

Dá-se à causa o valor de **R$ {{VALOR_CAUSA}}** ({{VALOR_CAUSA_EXTENSO}}) — competência do JEC ({{ENQUADRAMENTO_SM}}). <!-- indicar "< 40 SM" e, se < 20 SM, registrar a dispensa de advogado — Lei 9.099/95 arts. 3º e 9º; SM vigente conferido no ano do ajuizamento -->

Nestes termos, pede deferimento.

{{CIDADE}}, {{DATA}}.

[SE com advogado]
{{NOME_ADVOGADO}}
OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

[SE sem advogado — pleito < 20 SM]
**{{NOME_AUTOR}}**, CPF {{CPF_AUTOR}}
(comparecimento pessoal — Lei 9.099/95 art. 9º)
