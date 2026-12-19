<!-- Modelo-base da skill acao-obrigacao-fazer — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelos dados do caso (payload do Passo 4 da SKILL.md).
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Regra de ouro da skill: a obrigação DEVE ser descrita como ATO CONCRETO
  ("religar a unidade consumidora nº ...", "cancelar a inscrição no cadastro ...").
  Pedido genérico ("cumprir o contrato") gera risco de inépcia.
- Critérios de aceite: obrigação concreta; tutela com tríade CPC 300; multa
  fundamentada e proporcional (CPC 537); pedido subsidiário de conversão em perdas
  e danos; anti-IA pass; revisor consultado.
-->

EXMO(A). SR(A). JUIZ(A) DE DIREITO DA {{VARA_OU_JEC}} DA COMARCA DE {{COMARCA}}/{{UF}}

**{{NOME_AUTOR}}**, {{NACIONALIDADE}}, {{ESTADO_CIVIL}}, {{PROFISSAO}}, CPF {{CPF_AUTOR}}, RG {{RG_AUTOR}}, residente em {{ENDERECO_AUTOR}}, {{CIDADE_AUTOR}}/{{UF_AUTOR}}, CEP {{CEP_AUTOR}}, por seu(sua) advogado(a) (procuração anexa), vem propor

**AÇÃO DE OBRIGAÇÃO DE {{FAZER_OU_NAO_FAZER}}** {{CUMULACOES}} <!-- ex.: C/C DECLARATÓRIA E INDENIZATÓRIA — COM PEDIDO DE TUTELA DE URGÊNCIA -->

em face de **{{RAZAO_SOCIAL_REU}}**, CNPJ {{CNPJ_REU}}, com sede em {{ENDERECO_REU}}, pelos fatos e fundamentos a seguir.

## I — SÍNTESE DA DEMANDA

{{SINTESE_1_PARAGRAFO}} <!-- incluir desde já o ato concreto exigido e o prazo pretendido -->

## II — DOS FATOS

1. {{FATO_1_DATA_EVENTO_DOC}}
2. {{FATO_2_DATA_EVENTO_DOC}}
3. {{FATO_3_DATA_EVENTO_DOC}}
4. {{FATO_N}} <!-- registrar tentativas de solução extrajudicial: protocolos, SAC, notificação -->

## III — DO DIREITO

### III.1. Da aplicabilidade do CDC

5. {{TESE_APLICABILIDADE_CDC}} <!-- CDC arts. 2º e 3º + súmula STJ do setor, conforme references/ da skill -->

### III.2. Da tutela específica da obrigação de {{FAZER_OU_NAO_FAZER}}

6. {{TESE_TUTELA_ESPECIFICA}} <!-- CPC art. 497 — tutela específica; ver references/cpc-497-tutela-especifica.md -->

7. [SE descumprimento de oferta] {{TESE_CDC_35}} <!-- CDC art. 35 — alternativas do consumidor (cumprimento forçado / equivalente / rescisão com restituição); ver references/cdc-35-descumprimento-oferta.md -->

### III.3. Da inversão do ônus probatório

8. {{TESE_INVERSAO_ONUS}} <!-- CDC art. 6º, VIII -->

### III.4. Da multa cominatória proporcional

9. {{TESE_ASTREINTES}} <!-- CPC art. 537 — proporcionalidade ao valor + capacidade econômica do réu + caráter persuasivo (não-confiscatório); exigibilidade: Súmula 410 STJ; ver references/cpc-537-astreintes.md -->

### III.5. [SE dano acessório] Do dano material e/ou moral acessório

10. {{TESE_DANO_ACESSORIO}} <!-- fundamentação conforme references/ da skill e memorial de calcular-valores-consumo -->

## IV — [SE tutela] DA TUTELA DE URGÊNCIA

11. **Probabilidade do direito**: {{FUMUS}} <!-- prova documental que sustenta -->
12. **Perigo de dano ou risco ao resultado útil**: {{PERICULUM}} <!-- urgência concreta: serviço essencial, prazo, negativação iminente -->
13. **Reversibilidade da medida**: {{REVERSIBILIDADE}} <!-- CPC art. 300, §3º -->

## V — DOS PEDIDOS

a) [SE tutela] **CONCESSÃO DA TUTELA DE URGÊNCIA** para determinar à Ré que, no prazo de {{PRAZO_CUMPRIMENTO}}:
   1. {{ATO_CONCRETO_1}}; <!-- descrever o ato exato — nº de conta, contrato, cadastro, produto -->
   2. [SE mais de um ato] {{ATO_CONCRETO_2}};
   3. Sob pena de **multa diária de R$ {{MULTA_DIARIA}}** (CPC art. 537);

b) **No mérito**, a confirmação da tutela e a **CONDENAÇÃO da Ré à OBRIGAÇÃO DE {{FAZER_OU_NAO_FAZER}}** consistente em {{ATO_CONCRETO_DEFINITIVO}}, no prazo de {{PRAZO_DEFINITIVO}}, sob pena de multa diária de R$ {{MULTA_DEFINITIVA}};

c) **Subsidiariamente**, caso a obrigação se torne impossível, a **CONVERSÃO EM PERDAS E DANOS** (CPC art. 499), no valor de R$ {{VALOR_CONVERSAO}}, sem prejuízo da multa já vencida;

d) [SE declaratória] A **DECLARAÇÃO DE INEXIGIBILIDADE** de {{OBJETO_DECLARATORIA}};

e) [SE dano acessório] A **CONDENAÇÃO da Ré** ao pagamento de dano {{MATERIAL_E_OU_MORAL}} de R$ {{VALOR_DANO_ACESSORIO}} ({{JUSTIFICATIVA_PARAMETRO}});

f) [SE cadastros] A expedição de **OFÍCIOS** a {{ORGAOS_CADASTROS}} para {{PROVIDENCIA_OFICIO}}; <!-- ex.: Serasa/SPC — exclusão da inscrição -->

g) [SE aplicável] **Gratuidade da justiça** (CF art. 5º, LXXIV + CPC art. 98);

h) **Inversão do ônus probatório** (CDC art. 6º, VIII);

i) [SE aplicável] **Exibição** pela Ré de {{DOCUMENTOS_A_EXIBIR}} (CPC art. 396);

j) Condenação da Ré em **honorários sucumbenciais** (CPC art. 85); <!-- suprimir se JEC — Lei 9.099 art. 55 -->

k) Produção de todas as provas em direito admitidas (documental — Docs. {{RANGE_DOCS}}; [SE aplicável] testemunhal, rol em anexo).

## VI — DO VALOR DA CAUSA

Dá-se à causa o valor de **R$ {{VALOR_CAUSA}}** ({{VALOR_CAUSA_EXTENSO}}). <!-- valor da obrigação + dano acessório, conforme memorial -->

Nestes termos, pede deferimento.

{{CIDADE}}, {{DATA}}.

{{NOME_ADVOGADO}}
OAB/{{UF_OAB}} nº {{NUMERO_OAB}}
