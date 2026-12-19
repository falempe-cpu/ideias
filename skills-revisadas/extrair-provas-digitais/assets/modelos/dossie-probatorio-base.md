<!-- Modelo-base da skill extrair-provas-digitais — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!--
COMO USAR:
- Substituir todos os {{placeholders}} pelos dados das provas qualificadas (Passos 4 a 6 da SKILL.md).
- Blocos [SE ...] são condicionais — manter só quando aplicável; remover o marcador.
- Estrutura obrigatória (Passo 6 da SKILL.md): índice numerado + qualificação de
  cada prova (tipo, data, partícipes, descrição, admissibilidade, cadeia de
  custódia, ata notarial, transcrição) + conclusão + recomendações.
- Prova ilícita (ex.: gravação de conversa alheia sem participação nem consentimento)
  NÃO entra no dossiê — registrar a exclusão e o motivo.
- Critérios de aceite: cada prova com contexto; admissibilidade verificada; cadeia
  de custódia quando crítico; ata notarial recomendada quando aplicável; anti-IA pass.
- Tom: factual e objetivo — "Doc. 03: print do WhatsApp em DD/MM, conversa X × Y,
  confirma Z", nunca "relevantes elementos probatórios a corroborar a tese".
-->

# Dossiê Probatório — {{NOME_CLIENTE}} × {{PARTE_CONTRARIA}}

**Data de montagem:** {{DATA_MONTAGEM}}
**Responsável:** {{ADVOGADO_RESPONSAVEL}}
**Caso:** {{RESUMO_CASO_1_LINHA}}
**Período coberto pelas provas:** {{DATA_INICIAL}} a {{DATA_FINAL}}

## 1. Índice

| Doc. | Tipo | Data | Conteúdo | Crítico? |
|------|------|------|----------|----------|
| {{NUM_1}} | {{TIPO_1}} | {{DATA_1}} | {{CONTEUDO_1}} | {{SIM_NAO_1}} |
| {{NUM_2}} | {{TIPO_2}} | {{DATA_2}} | {{CONTEUDO_2}} | {{SIM_NAO_2}} |
| {{NUM_N}} | {{TIPO_N}} | {{DATA_N}} | {{CONTEUDO_N}} | {{SIM_NAO_N}} |

## 2. Qualificação das provas

<!-- Um bloco por prova. Para provas em série homogênea (ex.: 4 faturas), um bloco conjunto. -->

### Doc. {{NUM_DOC}} — {{TIPO_PROVA}} — {{DATA_PROVA}} — {{PARTICIPES}}

- **Descrição contextualizada:** {{DESCRICAO_1_PARAGRAFO}} <!-- o que a prova mostra, em que contexto, o que confirma -->
- **Modo de obtenção:** {{MODO_OBTENCAO}} <!-- print pelo cliente / backup oficial WhatsApp .html / PDF do e-mail com cabeçalhos / gravação pelo próprio interlocutor / comprovante bancário -->
- **Admissibilidade:** {{ANALISE_ADMISSIBILIDADE}} <!-- CPC art. 369 (todos os meios legais) + art. 411 (autenticidade de documento eletrônico); gravação por interlocutor: lícita — Tema 237 STF; ver references/tema-237-stf-gravacao.md e references/marco-civil-prova-digital.md -->
- **Cadeia de custódia:** {{CADEIA_CUSTODIA}} <!-- hash SHA-256 do arquivo + metadados (data de criação/EXIF) + local de preservação do original -->
- [SE crítico] **Ata notarial:** {{STATUS_ATA}} <!-- recomendada / já lavrada (tabelionato + data) — ver references/ata-notarial-prova-digital.md -->
- [SE áudio/vídeo] **Transcrição literal:** {{REFERENCIA_TRANSCRICAO}} <!-- anexo nº + pontos relevantes com timecode -->
- **Fato que comprova:** {{FATO_COMPROVADO}} <!-- amarrar ao item da narrativa: "confirma o fato N dos fatos da inicial" -->

### Doc. {{NUM_DOC_2}} — {{TIPO_PROVA_2}} — {{DATA_PROVA_2}} — {{PARTICIPES_2}}

{{QUALIFICACAO_DOC_2}}

## 3. [SE houver] Provas excluídas do dossiê

<!-- Registrar toda prova entregue pelo cliente e NÃO juntada, com o motivo -->

| Item | Motivo da exclusão |
|------|--------------------|
| {{ITEM_EXCLUIDO}} | {{MOTIVO}} <!-- ex.: prova ilícita — gravação de conversa alheia sem participação (CF art. 5º, X e LVI); risco de litigância de má-fé --> |

## 4. Riscos probatórios identificados

- [SE aplicável] {{RISCO_1}} <!-- print sem metadados / sem ata notarial em peça crítica — risco de impugnação -->
- [SE aplicável] {{RISCO_2}} <!-- conversa parcial de WhatsApp — parte contrária pode pedir a íntegra -->
- [SE aplicável] {{RISCO_3}} <!-- áudio com sinais de edição — vulnerável à perícia -->

## 5. Conclusão

{{CONCLUSAO_OBJETIVA}} <!-- amarração final: "As provas dos Docs. X-Y comprovam o fato Z da narrativa (item N da inicial)" — uma frase por fato central -->

## 6. Recomendações e pendências

- [ ] [SE aplicável] Ata notarial dos Docs. {{DOCS_ATA}} — orçamento estimado R$ {{ORCAMENTO_ATA}}.
- [ ] [SE aplicável] Declaração de veracidade assinada pelo cliente (modelo `declaracao-veracidade-prints-base.md`) — Doc. {{NUM_DECLARACAO}}.
- [ ] [SE aplicável] Pedido de exibição de documentos da parte contrária (CPC art. 396): {{DOCUMENTOS_A_EXIBIR}}.
- [ ] {{OUTRA_PENDENCIA}} <!-- ex.: extrato bancário com identificador da transação, backup oficial .html da conversa -->
