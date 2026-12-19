<!-- Modelo-base da skill analisar-documentos — esqueleto de partida, NÃO é peça pronta. A skill preenche os campos {{...}} com os dados do caso e o padrão do escritório. -->

<!-- Saída principal da skill (Bloco 4 da SKILL.md). Anti-IA: análise sóbria e factual — sem "demonstra-se claramente", sem trigramas avaliativos, sem conclusão genérica. Força é sempre EM RELAÇÃO À TESE declarada. -->

# Análise probatória — {{APELIDO_DO_CASO}}

**Data:** {{DATA}}
**Área provável:** {{AREA}}
**Polo:** {{ATIVO_OU_PASSIVO}}
**Documentos analisados:** {{N_TOTAL}} ({{N_CLIENTE}} do cliente + {{N_CONTRAPARTE}} da contraparte)

## 1. Resumo executivo

{{SINAL}} **{{CONCLUSAO_EM_1_FRASE}}**
<!-- Sinal global: 🟢 conjunto sustenta a tese / 🟡 sustenta com lacunas / 🔴 não sustenta. O sinal DEVE ser compatível com a análise abaixo (critério de aceite). -->

{{SINTESE_NUMERICA}} <!-- ex.: "N documentos analisados, X com força alta/média favorável, Y a não juntar, Z provas a produzir." -->

## 2. Tese ancorada

{{TESE}} <!-- A tese declarada pelo advogado na T1 — critério de calibragem de toda a análise. -->

## 3. Tabela documento × força

<!-- Ordenar por força DECRESCENTE. Cada linha: tipo, data, forma, admissibilidade (✅/⚠️/🚨), força (🟢 alta / 🟡 média / 🟠 baixa / 🔴 inversa) e justificativa FACTUAL. -->

| # | Documento | Tipo/Data | Forma | Adm. | Força | Justificativa |
|---|-----------|-----------|-------|------|-------|---------------|
| 1 | {{DOC_1}} | {{TIPO_DATA_1}} | {{FORMA_1}} | {{ADM_1}} | {{FORCA_1}} | {{JUSTIFICATIVA_1}} |
| 2 | {{DOC_2}} | {{TIPO_DATA_2}} | {{FORMA_2}} | {{ADM_2}} | {{FORCA_2}} | {{JUSTIFICATIVA_2}} |

## 4. Análise de conjunto

- **O conjunto sustenta a tese?** {{SIM_COM_LACUNA_PARCIALMENTE_NAO}}
- **Contradições internas:** {{CONTRADICOES_OU_NENHUMA_IDENTIFICADA}}
- **Sequência probatória encadeada:** {{CADEIA}} <!-- cada elo do evento tem prova? onde está o buraco? -->
- **Início de prova material:** {{PRESENTE_AUSENTE_NA}} <!-- relevante quando a ação admite testemunhal complementar. -->

## 5. Pontos de atenção (Camada 4)

<!-- Pelo menos 1 ponto OU a justificativa "sem sinais detectados" (critério de aceite). Sinais: prova ilícita (🚨 não juntar — CF art. 5º, LVI; gravação por interlocutor é admissível, STF Tema 237); dado sensível dispensável (LGPD — anonimizar/segredo de justiça, CPC art. 189); manipulação aparente (🚨 má-fé); sigilo de terceiro; cadeia de custódia digital rompida. Ver references/admissibilidade-prova-cf-cpc.md, references/lgpd-em-juntada-de-prova.md e references/prova-digital-cadeia-custodia.md. -->

### {{SINAL_1}} {{TITULO_PONTO_1}}
{{DESCRICAO_E_RECOMENDACAO_1}}

## 6. Estratégia probatória

1. **Documento-âncora:** {{DOC_ANCORA}} — {{POR_QUE_SUSTENTA_O_CASO_SOZINHO}}.
2. **Ordem de juntada:** {{ORDEM}} <!-- quais documentos contextualizam os demais. -->
3. **Em audiência:** {{PLANO_DE_AUDIENCIA}} <!-- o que fazer se o adversário atacar o conjunto. -->

<!-- Estratégia deve ser ACIONÁVEL, não genérica (critério de aceite). -->

## 7. Provas a produzir

| # | Prova | Quem produz | Custo/prazo estimado | O que destrava |
|---|-------|-------------|----------------------|----------------|
| 1 | {{PROVA_1}} | {{CLIENTE_PERITO_ADVOGADO}} | {{CUSTO_PRAZO_1}} | {{LACUNA_QUE_FECHA_1}} |

<!-- Opções: testemunhal, pericial, prova emprestada (CPC art. 372), exibição de documento (CPC arts. 396-404), ata notarial. -->

## 8. Documentos a NÃO juntar

| Documento | Motivo |
|-----------|--------|
| {{DOC_EXCLUIDO_1}} | {{MOTIVO_1}} <!-- irrelevante / prejudicial / contraproducente / ilícito / dado sensível dispensável --> |

---

<!-- SAÍDA AUXILIAR — JSON consumível por construir-peticao (manter no fim do relatório ou entregar à parte):
```json
{
  "tese": "{{TESE}}",
  "documentos": [
    {"nome": "{{DOC_1}}", "forca": "{{alta|media|baixa|inversa}}", "admissibilidade": "{{ok|discutivel|inadmissivel}}", "juntar": true}
  ],
  "provas_a_produzir": ["{{PROVA_1}}"]
}
``` -->
