# Dossiê do caso — {{apelido do caso: cliente × contraparte, tema}}

> Template da saída principal da skill `briefing-cliente` (Passo 7).
> Preencher todas as seções; quando não houver conteúdo, escrever a justificativa
> ("nenhum sinal detectado", "cliente não indicou testemunhas") — seção vazia sem
> justificativa reprova no critério de aceite.

**Data do briefing:** {{DD/MM/AAAA}}
**Modo:** {{presencial | retrospectivo}}
**Responsável:** {{advogado que conduziu}}
**Área provável:** {{ex: consumidor — cobrança indevida}}

---

## 1. Identificação

- **Cliente:** {{PF: nome, CPF, idade, profissão, estado civil, endereço, contato ·
  PJ: razão social, CNPJ, atividade, representante legal e cargo}}
- **Contraparte:** {{nome/razão, CPF/CNPJ se conhecido, ou "a identificar"}}
- **Terceiros relevantes:** {{fiador, corresponsável, tomador de serviço, plano de saúde... ou "nenhum identificado"}}

## 2. Demanda declarada

{{O que o cliente veio buscar, nas palavras dele — 1 a 3 frases.
Registrar também expectativa irreal, se declarada, com a orientação dada.
Ex: "Cessar cobrança + devolver valores + 'quero que o gerente seja punido'
(orientado: punição do gerente não é objeto possível desta ação)."}}

## 3. Narrativa cronológica

{{Colada da saída de [[extrair-fatos]] — eventos numerados, datas precisas/aproximadas,
ancoragem em prova, lacunas [LACUNA] e contradições [CONTRADIÇÃO] marcadas.}}

1. **{{data}}** — {{evento}}
2. **{{data}}** — {{evento}}

## 4. Quadro de documentos

| Status | Documento | Observação |
|---|---|---|
| Em mãos | {{ex: extratos 03/2024-05/2026}} | {{já digitalizado?}} |
| Em casa/escritório | {{ex: protocolos SAC}} | {{cliente trará até DD/MM}} |
| A produzir | {{ex: notificação extrajudicial via AR}} | {{quem providencia}} |
| Inexistente | {{ex: contrato — cliente nega ter assinado}} | {{impacto probatório}} |

## 5. Testemunhas

| Nome | Relação com os fatos | Disposição em depor | Contato |
|---|---|---|---|
| {{nome ou "—"}} | {{o que presenciou}} | {{sim/não/a confirmar}} | {{tel/email}} |

{{Se não houver: "Cliente não indicou testemunhas. Fatos sustentam-se em prova documental."}}

## 6. Pontos de atenção (Camada 4)

{{Um bloco por sinal detectado no Passo 6. Se nada: "Nenhum sinal detectado nos
cross-checks de área vedada, conflito de interesse, dados sensíveis, escopo e prazo."}}

- **Área vedada:** {{caso cai em área que o escritório não atende? roteamento oferecido}}
- **Conflito de interesse:** {{resultado do cross-check — ver `references/sinais-conflito-interesse.md`}}
- **Prazo material:** {{prescrição/decadência estimada + data-limite a confirmar}}
- **Risco na narrativa:** {{admissão de conduta problemática, contradição grave, expectativa irreal}}
- **Lacunas críticas:** {{o que falta pra viabilizar a tese}}

## 7. Recomendação de próximo passo

**Decisão sugerida:** {{aceitar | aceitar mediante condição | declinar | indicar colega}}

**Justificativa:** {{2-4 frases: força da tese, prova disponível, risco, fit com o escritório.}}

**Se aceitar:**
- [ ] Contrato de honorários ({{proposta — ex: 30% êxito + custas, ref. tabela seccional}}) → [[gerar-contrato]]
- [ ] {{Peça com prazo? encaminhar [[construir-peticao]] até DD/MM}}
- [ ] Coletar pendências da seção 6 antes da próxima consulta

**Se declinar:**
- [ ] Carta de declinatória ({{com indicação pra: ...}}) → [[gerar-contrato]] tipo declinatória
- [ ] Registrar recusa no histórico do escritório (motivo + data)

## 8. Anexo — dados pessoais sensíveis identificados (revisão LGPD)

> Ver protocolo em `references/lgpd-em-briefing.md`. Dados ficam completos no dossiê
> (necessários à avaliação); a marcação abaixo orienta a anonimização **na peça**.

| # | Dado | Titular | Essencial pra tese? | Tratamento na peça |
|---|---|---|---|---|
| 1 | {{ex: diagnóstico médico}} | {{cliente / terceiro}} | {{sim/não}} | {{manter fundamentado / anonimizar / omitir}} |

{{Se nenhum: "Nenhum dado sensível (art. 5º, II, LGPD) identificado no relato."}}
