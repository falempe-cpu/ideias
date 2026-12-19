<!-- Modelo-base da skill gerar-contrato — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!-- Saída do MODO REVISÃO (auditoria de minuta recebida da contraparte). Perspectiva: advogado DO CLIENTE, não mediador neutro. Status por cláusula: ✅ Aceitar / 🟡 Negociar / 🔴 Contrapropor / 🚨 Recusar. Cláusula abusiva contra consumidor (CDC art. 51) e leonina = sempre 🔴/🚨 com contraproposta substitutiva. -->

# Auditoria de minuta — {{TIPO_DO_CONTRATO}} recebido de {{CONTRAPARTE}}

**Data:** {{DATA}}
**Cliente:** {{NOME_CLIENTE}} — polo {{PROPONENTE_OU_DESTINATARIO}}
**Prioridades de proteção declaradas:** {{O_QUE_O_CLIENTE_QUER_PROTEGER}} <!-- preço, prazo, sigilo, PI, foro, rescisão... -->

## 1. Resumo

**Sinal global: {{🟢_🟡_🔴}}** ({{LEITURA_EM_1_FRASE}} — ex.: "assinável com 2 alterações críticas + 3 negociações")

{{N_CLAUSULAS}} cláusulas auditadas: {{N_ACEITAR}} ✅ · {{N_NEGOCIAR}} 🟡 · {{N_CONTRAPROPOR}} 🔴 · {{N_RECUSAR}} 🚨

## 2. Tabela cláusula-por-cláusula

| Nº | Cláusula | Status | Motivo | Ação sugerida |
|----|----------|--------|--------|---------------|
| 1 | {{TEMA_CLAUSULA_1}} | {{STATUS_1}} | {{MOTIVO_1}} | {{ACAO_1}} |
| 2 | {{TEMA_CLAUSULA_2}} | {{STATUS_2}} | {{MOTIVO_2}} | {{ACAO_2}} |

<!-- Uma linha por cláusula da minuta — TODAS, inclusive as ✅ (mostra que foram lidas). Motivo curto e factual: "cláusula penal desproporcional + inversão de ônus", "prazo acima do padrão de mercado (3-5 anos)". -->

## 3. Contrapropostas (redação substitutiva)

<!-- Um bloco por cláusula 🔴 ou 🚨 — redação PRONTA pra colar na contraproposta. -->

### Cláusula {{N}} — {{TEMA}}
**Problema:** {{DESCRICAO_DO_DESEQUILIBRIO}} <!-- fundamento quando houver: CDC art. 51 (abusiva), CC art. 413 (penal desproporcional), limites de não-concorrência (prazo + território + atividade). -->

**Redação substitutiva proposta:**
> "{{NOVA_REDACAO_DA_CLAUSULA}}"

## 4. Riscos macro (estrutura do contrato como um todo)

- {{RISCO_MACRO_1}} <!-- ex.: ausência de cláusula LGPD apesar de tratamento de dados; lei aplicável estrangeira; tributário oculto (retenção na fonte, ISS) — sinalizar sem dar parecer tributário. -->
- {{RISCO_MACRO_2}}
- **Cláusulas ausentes que deveriam existir:** {{LISTA}} <!-- ex.: LGPD, limitação de responsabilidade, SLA. -->

## 5. Recomendação acionável

**{{ASSINAR_COMO_ESTA_CONTRAPOR_OU_RECUSAR}}**

{{PLANO}} <!-- 2-4 frases: o que enviar à contraparte, em que ordem negociar, e qual o ponto de ruptura ("se recusarem as cláusulas X e Y, recomendo não assinar — risco assimétrico inaceitável"). -->

---

<!-- Próximos passos sugeridos pela skill: gerar versão executiva de 1 página pro cliente? Agendar lembrete de vigência? Encaminhar contraproposta via fluxo de assinatura digital? -->
