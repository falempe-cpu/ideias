<!-- Modelo-base da skill acao-indenizatoria-consumo — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelos dados do caso (payload do Passo 4 da SKILL.md).
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Estrutura obrigatória (Bloco 4 da SKILL.md): endereçamento + partes + síntese +
  fatos + direito (Súmulas STJ aplicáveis) + pedidos + valor da causa + provas.
- Critérios de aceite: CDC aplicabilidade fundamentada; Súmulas STJ específicas;
  EAREsp 676.608/RS quando repetição dobrada; inversão do ônus pleiteada; gratuidade
  quando aplicável; anti-IA pass; revisor-senior.
- Tom: peça consumerista é direta e factual — sem floreio.
-->

EXMO(A). SR(A). JUIZ(A) DE DIREITO DA {{VARA_OU_JEC}} DA COMARCA DE {{COMARCA}}/{{UF}}
<!-- foro do domicílio do consumidor — CDC art. 101, I; ver references/foro-cdc-101-I.md -->

**{{NOME_AUTOR}}**, {{NACIONALIDADE}}, {{ESTADO_CIVIL}}, {{PROFISSAO}}, CPF {{CPF_AUTOR}}, RG {{RG_AUTOR}}, residente e domiciliado(a) em {{ENDERECO_AUTOR}}, {{CIDADE_AUTOR}}/{{UF_AUTOR}}, CEP {{CEP_AUTOR}}, por seu(sua) advogado(a) (procuração anexa), vem propor

**{{NOME_DA_ACAO}}** <!-- ex.: AÇÃO DECLARATÓRIA DE INEXIGIBILIDADE C/C REPETIÇÃO DE INDÉBITO E INDENIZAÇÃO POR DANOS MORAIS [SE tutela: COM PEDIDO DE TUTELA DE URGÊNCIA] -->

em face de **{{RAZAO_SOCIAL_REU}}**, CNPJ {{CNPJ_REU}}, com sede em {{ENDERECO_REU}}, pelos fatos e fundamentos a seguir.

## I — SÍNTESE DA DEMANDA

{{SINTESE_1_PARAGRAFO}} <!-- 3-5 linhas: quem, o quê, quando, pleitos centrais -->

## II — DA GRATUIDADE DA JUSTIÇA [SE aplicável]

1. {{FUNDAMENTO_GRATUIDADE}} <!-- hipossuficiência econômica — CF art. 5º, LXXIV + CPC art. 98; declaração em anexo -->

## III — DOS FATOS

<!-- Narrativa cronológica, eventos numerados, cada fato ancorado em documento (Doc. nº) -->

2. {{FATO_1_DATA_EVENTO_DOC}}
3. {{FATO_2_DATA_EVENTO_DOC}}
4. {{FATO_3_DATA_EVENTO_DOC}}
5. {{FATO_N}}

## IV — DO DIREITO

### IV.1. Da aplicabilidade do CDC

6. {{TESE_APLICABILIDADE_CDC}} <!-- CDC arts. 2º e 3º + súmula do setor: Súmula 297 STJ (banco), 391 STJ (concessionária), 608 STJ (plano de saúde, salvo autogestão) — ver references/sumulas-stj-consumidor-vinculantes.md -->

### IV.2. Da inversão do ônus probatório

7. {{TESE_INVERSAO_ONUS}} <!-- CDC art. 6º, VIII — hipossuficiência + verossimilhança; ver references/cdc-art-6-VIII-inversao-onus.md -->

### IV.3. Da responsabilidade objetiva do fornecedor

8. {{TESE_RESPONSABILIDADE_OBJETIVA}} <!-- CDC art. 14 — defeito do serviço aplicado ao caso concreto -->

### IV.4. [SE repetição dobrada] Da repetição em dobro do indébito

9. {{TESE_REPETICAO_DOBRADA}} <!-- CDC art. 42, §único + EAREsp 676.608/RS (Corte Especial STJ): fatos pós-30/03/2021 + ausência de engano justificável (ônus do fornecedor) — ver references/repeticao-dobrada-earesp-676608.md -->

### IV.5. Do dano moral

10. {{TESE_DANO_MORAL}} <!-- parâmetro STJ do sub-nicho + calibragem fina do memorial de calcular-valores-consumo; atenção à Súmula 385 STJ quando negativação preexistente -->

### IV.6. [SE outras teses] {{TITULO_TESE_ADICIONAL}}

11. {{FUNDAMENTACAO_JURIDICA_ADICIONAL}} <!-- fundamentação conforme references/ da skill e teses selecionadas no payload -->

## V — [SE tutela] DA TUTELA DE URGÊNCIA

12. {{FUNDAMENTO_TUTELA}} <!-- tríade CPC art. 300: probabilidade do direito + perigo de dano + reversibilidade; ato concreto pedido (cessar cobrança, impedir negativação) -->

## VI — DOS PEDIDOS

Diante do exposto, requer o(a) Autor(a):

a) [SE aplicável] **A concessão da gratuidade da justiça** (CF art. 5º, LXXIV + CPC art. 98);

b) **A inversão do ônus probatório** em favor do(a) Autor(a) (CDC art. 6º, VIII);

c) [SE tutela] **A concessão da tutela de urgência** para {{ATO_CONCRETO_TUTELA}}, sob pena de multa diária de R$ {{MULTA_DIARIA}} (CPC art. 537);

d) **A DECLARAÇÃO DE INEXIGIBILIDADE** de {{OBJETO_DECLARATORIA}}, no valor de R$ {{VALOR_DECLARATORIA}};

e) [SE repetição] **A CONDENAÇÃO da Ré à repetição do indébito, {{SIMPLES_OU_EM_DOBRO}}**, no valor de R$ {{VALOR_REPETICAO}}, atualizado desde os pagamentos + juros de mora ({{REGIME_JUROS}}) <!-- fatos pós-ago/2024: taxa legal da Lei 14.905/2024; anteriores: 1% a.m. — CC art. 406 -->;

f) [SE dano material] **A CONDENAÇÃO da Ré ao pagamento de dano material** de R$ {{VALOR_DANO_MATERIAL}} ({{DESCRICAO_DANO_MATERIAL_DOC}});

g) **A CONDENAÇÃO da Ré ao pagamento de INDENIZAÇÃO POR DANOS MORAIS** no valor de **R$ {{VALOR_DANO_MORAL}}** ({{JUSTIFICATIVA_CALIBRAGEM}}); <!-- Súmula 326 STJ: condenação inferior ao pedido não gera sucumbência recíproca -->

h) [SE obrigação] **A OBRIGAÇÃO DE {{FAZER_OU_NAO_FAZER}}** consistente em {{ATO_CONCRETO_OBRIGACAO}}, com multa diária de R$ {{MULTA_OBRIGACAO}} em caso de descumprimento (CPC art. 537);

i) **A EXIBIÇÃO** pela Ré de {{DOCUMENTOS_A_EXIBIR}} (CPC art. 396); <!-- contrato, logs, protocolos -->

j) A condenação da Ré em **honorários sucumbenciais** de {{PERCENTUAL_HONORARIOS}}% (CPC art. 85);

k) A produção de **todas as provas em direito admitidas**, especialmente:
   1. Documental (Docs. {{RANGE_DOCS}}, em anexo — dossiê probatório);
   2. [SE aplicável] Pericial ({{OBJETO_PERICIA}});
   3. [SE aplicável] Testemunhal (rol em anexo).

## VII — DO VALOR DA CAUSA

Dá-se à causa o valor de **R$ {{VALOR_CAUSA}}** ({{VALOR_CAUSA_EXTENSO}}), conforme memorial de cálculo em anexo (Doc. {{NUM_DOC_MEMORIAL}}). <!-- do memorial de calcular-valores-consumo -->

Nestes termos, pede deferimento.

{{CIDADE}}, {{DATA}}.

{{NOME_ADVOGADO}}
OAB/{{UF_OAB}} nº {{NUMERO_OAB}}
