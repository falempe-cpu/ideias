<!-- Modelo-base da skill reclamacao-administrativa — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->
<!--
CANAL: consumidor.gov.br — empresa CADASTRADA + caso simples.
Estrutura do canal (Passo 4.1 do SKILL.md):
  1. Fatos em ordem cronológica — LIMITE ~3.000 caracteres no campo de texto.
  2. Documentos anexos — ATÉ 5 arquivos.
  3. Pedido claro (resolução pretendida).
Prazo de resposta da empresa: 10 dias. Eficácia: ~80% de acordo.
Tom: factual + objetivo — primeira pessoa do consumidor, sem juridiquês pesado.
Antes de usar: confirmar cadastro da empresa na plataforma; se não cadastrada, ir de Procon.
Reclamação NÃO suspende prescrição (CDC art. 27).
-->

# Reclamação consumidor.gov.br

## Identificação

| Campo | Valor |
|-------|-------|
| **Fornecedor** | {{RAZAO_SOCIAL_EMPRESA}} (CNPJ {{CNPJ_EMPRESA}}, cadastrada na plataforma) |
| **Consumidor(a)** | {{NOME_CONSUMIDOR}} (CPF {{CPF_CONSUMIDOR}}) |
| **Categoria** | {{CATEGORIA_PLATAFORMA}} <!-- usar a árvore de categorias da plataforma — ex.: "Telefonia — cobrança indevida pós-cancelamento" --> |
| **Área / assunto / problema** | {{AREA}} / {{ASSUNTO}} / {{PROBLEMA}} |

## Fatos

<!-- Ordem cronológica estrita, um evento por item, cada fato ancorado no documento
     anexo correspondente. Contar caracteres: o campo da plataforma aceita ~3.000.
     Negrito nos pontos decisivos (datas, valores, confirmações). Sem adjetivação
     emocional — se o relato do cliente vier carregado, reescrever com factualidade. -->

1. Em {{DATA_CONTRATACAO}}, {{FATO_CONTRATACAO}}. <!-- ex.: contratei o serviço X pela empresa Y -->
2. Em **{{DATA_EVENTO_CHAVE}}**, {{FATO_EVENTO_CHAVE}} — protocolo nº {{PROTOCOLO}} (em anexo). <!-- ex.: solicitei o cancelamento; confirmação enviada por e-mail no mesmo dia -->
3. **{{FATO_PROBLEMA}}** <!-- ex.: apesar do cancelamento confirmado, a empresa continuou cobrando R$ {{VALOR}}/mês de {{PERIODO}} ({{N}} faturas) -->
4. {{FATO_PAGAMENTOS_OU_DANO}} <!-- ex.: paguei {{N}} delas acreditando ser pendência anterior — total pago indevidamente: R$ {{TOTAL_PAGO}} (comprovantes em anexo) -->
5. **Tentei resolver** {{FATO_TENTATIVAS}}. <!-- ex.: pelo SAC em {{DATA_1}}, {{DATA_2}} e {{DATA_3}} — atendimentos sem solução -->

## Pedido

<!-- Alíneas curtas e objetivas — a "resolução pretendida" do formulário.
     Fundamentação legal só quando agrega (ex.: CDC art. 42, § único para a
     devolução em dobro, citada no SKILL.md); o restante em linguagem direta. -->

a) {{PEDIDO_A}}; <!-- ex.: cessação imediata das cobranças -->
b) {{PEDIDO_B}}; <!-- ex.: devolução em dobro dos valores pagos indevidamente (R$ {{VALOR_DOBRO}} — CDC art. 42, § único) -->
c) {{PEDIDO_C}}; <!-- ex.: cancelamento definitivo do contrato, confirmado por escrito -->
d) {{PEDIDO_D}}. <!-- ex.: compensação pelos transtornos documentados -->

## Documentos anexos

<!-- MÁXIMO 5 arquivos — se houver mais, consolidar em PDF/zip por tipo. -->

01. {{DOC_01}}
02. {{DOC_02}}
03. {{DOC_03}}
04. {{DOC_04}}
05. {{DOC_05}}

{{LOCAL}}, {{DATA}}.

**{{NOME_CONSUMIDOR}}**, CPF {{CPF_CONSUMIDOR}}

---

## Follow-up estratégico (uso interno — não protocolar)

| Marco | Prazo | Ação |
|-------|-------|------|
| Protocolo | Dia 0 | Guardar número da reclamação: {{PROTOCOLO_PLATAFORMA}} |
| Resposta da empresa | Dia 10 | Avaliar proposta; a plataforma abre prazo para o consumidor comentar e avaliar |
| Sem resolução | Dia {{DIA_DECISAO}} | {{PLANO_B}} <!-- ex.: JEC — a resposta negativa registrada vira prova de resistência --> |

- [ ] Texto dos fatos dentro do limite de ~3.000 caracteres.
- [ ] Nada de admissão prematura que prejudique o judicial (Camada 4 do SKILL.md).
- [ ] Prescrição monitorada: {{DATA_LIMITE_PRESCRICAO}} <!-- CDC art. 27 — não suspensa -->
- [ ] Anti-IA pass aplicado; revisão via dr-claudio-core/revisor-senior.
