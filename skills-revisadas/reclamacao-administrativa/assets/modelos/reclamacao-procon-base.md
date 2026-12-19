<!-- Modelo-base da skill reclamacao-administrativa — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
CANAL: PROCON (estadual/municipal) — empresa não cadastrada no consumidor.gov.br
ou caso complexo.
Estrutura do canal (Passo 4.2 do SKILL.md):
  1. Qualificação do consumidor + fornecedor.
  2. Fatos.
  3. Direito violado (CDC — artigos específicos).
  4. Pedido (resolução + multa administrativa, se cabível).
Prazo típico: 30-90 dias. Eficácia: média. Bônus: pode gerar multa administrativa.
Tom: factual, um grau mais formal que o consumidor.gov.br.
Reclamação NÃO suspende prescrição (CDC art. 27).
-->

# Reclamação Administrativa — PROCON {{UF_OU_MUNICIPIO}}

## 1. Qualificação

### Consumidor(a)

| Campo | Valor |
|-------|-------|
| **Nome** | {{NOME_CONSUMIDOR}} |
| **CPF** | {{CPF_CONSUMIDOR}} |
| **Endereço** | {{ENDERECO_CONSUMIDOR}} |
| **Contato** | {{EMAIL_CONSUMIDOR}} / {{TELEFONE_CONSUMIDOR}} |

### Fornecedor

| Campo | Valor |
|-------|-------|
| **Razão social** | {{RAZAO_SOCIAL_EMPRESA}} |
| **CNPJ** | {{CNPJ_EMPRESA}} |
| **Endereço** | {{ENDERECO_EMPRESA}} <!-- se desconhecido: "a diligenciar" — o PROCON localiza pelo CNPJ --> |
| **Ramo** | {{RAMO_ATIVIDADE}} |

## 2. Fatos

<!-- Cronologia estrita, um evento por item, cada fato ancorado em documento.
     Valores e datas em negrito nos pontos decisivos. -->

1. Em {{DATA_CONTRATACAO}}, {{FATO_CONTRATACAO}} (Doc. 01).
2. {{FATO_EVENTO_CHAVE}} <!-- o evento que origina a reclamação, com protocolo quando houver -->
3. {{FATO_PROBLEMA}} <!-- a conduta da empresa: cobrança, negativa, defeito, descumprimento de oferta -->
4. {{FATO_DANO}} <!-- o prejuízo concreto: valores pagos, serviço sem funcionar, negativação -->
5. {{FATO_TENTATIVAS}} <!-- tentativas de resolução direta, com datas e protocolos -->

## 3. Direito violado

<!-- Indicar os artigos específicos do CDC aplicáveis ao caso, conforme a análise
     do atendimento e as references/ da skill (canais-administrativos-consumidor.md).
     Um parágrafo curto por dispositivo: qual conduta viola qual artigo. -->

{{FUNDAMENTACAO_CDC}}
<!-- ex. de formato: "A conduta descrita nos itens 3-4 viola o CDC art. {{ART}},
     porque {{SUBSUNCAO_EM_UMA_FRASE}}." Repetir por dispositivo. Não inventar
     artigo que não tenha sido confirmado na análise do caso. -->

## 4. Pedido

a) {{PEDIDO_RESOLUCAO}}; <!-- a resolução concreta: estorno, cancelamento, entrega, religação -->
b) {{PEDIDO_COMPLEMENTAR}}; <!-- ex.: retratação por escrito, baixa de negativação -->
c) Instauração de processo administrativo e aplicação de **multa administrativa** ao fornecedor, se assim entender o órgão. <!-- [SE cabível] — bônus estratégico desta via -->

## 5. Documentos anexos

01. {{DOC_01}}
02. {{DOC_02}}
03. {{DOC_03}}
04. {{DOC_04}}
05. {{DOC_05}}

{{LOCAL}}, {{DATA}}.

**{{NOME_CONSUMIDOR}}**, CPF {{CPF_CONSUMIDOR}}
[SE representado] p.p. {{NOME_ADVOGADO}}, OAB/{{UF_OAB}} nº {{NUMERO_OAB}}

---

## Follow-up estratégico (uso interno — não protocolar)

| Marco | Prazo | Ação |
|-------|-------|------|
| Protocolo PROCON | Dia 0 | Guardar nº do processo/CIP: {{PROTOCOLO_PROCON}} |
| Audiência de conciliação / resposta | {{PRAZO_RESPOSTA}} | Preparar cliente; avaliar proposta |
| Sem resolução | Dia {{DIA_DECISAO}} | {{PLANO_B}} <!-- ex.: JEC — a CIP sem acordo é prova de resistência --> |

- [ ] Prescrição monitorada: {{DATA_LIMITE_PRESCRICAO}} <!-- CDC art. 27 — não suspensa por esta via -->
- [ ] Nada de admissão prematura que prejudique eventual judicial (Camada 4 do SKILL.md).
- [ ] Anti-IA pass aplicado; revisão via dr-claudio-core/revisor-senior.
